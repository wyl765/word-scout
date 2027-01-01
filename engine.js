const engine=(()=>{
  const bands=[150,200,150,150,175,175,250,250]
  const length=24
  function start(stage){
    const level=[1,3,5][stage]
    return {level,origin:level,counts:Array(9).fill(0),recent:[],direction:0,ceilingBand:8,frontierBand:null}
  }
  // 预加载会同时试算两种答案，不修改传入的状态。
  function step(state,ok){
    let {level,origin,direction,ceilingBand,frontierBand}=state
    const counts=state.counts.slice()
    counts[level]++
    let recent=[...state.recent,ok].slice(-3)
    if(!frontierBand){
      const move=recent.filter(x=>!x).length>=2?-1:recent.length===3&&recent.every(Boolean)?1:0
      if(move<0)ceilingBand=Math.min(ceilingBand,level)
      if(move){
        const next=level+move
        if(next<1||next>8||direction===-move){
          frontierBand=move>0?Math.min(8,next):level
        }else{
          level=next
          direction=move
          recent=[]
        }
      }
      if(!frontierBand&&counts.reduce((a,b)=>a+b)>=10)frontierBand=level
      if(!frontierBand)return {...state,level,counts,recent,direction,ceilingBand}
    }
    const f=frontierBand
    const baseline=origin>=3?Math.max(1,Math.min(origin-1,f-1)):0
    // 先补边界和低阶核验，再按样本缺口轮换相邻档。
    const targets=[[f,8],[baseline,4],[f-1,6],[f+1,6]]
    if(f===8)targets.push([6,4])
    // 启蒙入口即便连续猜中，也不跨入第六档。
    const allowed=targets.filter(([b])=>b>=1&&b<=Math.min(8,ceilingBand+1,origin+4))
    const need=allowed.find(([b,n])=>counts[b]<n)
    level=need?need[0]:allowed.sort(([a,x],[b,y])=>counts[a]/x-counts[b]/y)[0][0]
    return {...state,counts,level,frontierBand,ceilingBand}
  }
  function shuffle(pool){
    const a=pool.slice()
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[a[i],a[j]]=[a[j],a[i]]
    }
    return a
  }
  function draw(pool,level,used,seen){
    const free=pool.filter(w=>w.level===level&&!used.has(w.word))
    const fresh=free.filter(w=>!seen.has(w.category))
    const target=shuffle(fresh.length?fresh:free)[0]
    const choices=shuffle(pool.filter(w=>w.level===level&&w.category===target.category))
    return {target,choices}
  }
  function estimate(answers){
    const stats=bands.map((size,i)=>{
      const rows=answers.filter(a=>a.level===i+1)
      const n=rows.length, right=rows.filter(a=>a.ok).length, skip=rows.filter(a=>a.skip).length
      if(!n)return {n,right,skip,size,p:0,variance:0}
      const wrong=n-skip-right
      const p=Math.max(0,Math.min(1,(right-wrong/3)/n))
      // 扣猜后的单题得分为 1、-1/3、0。用半个成功和半个失败
      // 平滑两个矩；半个失败按错答与跳过的平滑比例分配，跳过得零分。
      const errors=wrong+.5*(wrong+.5)/(wrong+skip+1)
      const mean=(right+.5-errors/3)/(n+1)
      const second=(right+.5+errors/9)/(n+1)
      return {n,right,skip,size,p,variance:(second-mean**2)/(n+2)}
    })
    const last=stats.findLastIndex(s=>s.n)
    let value=0,variance=0,solid=0,learning=0
    stats.forEach((s,i)=>{
      if(!s.n&&i<last){
        const above=stats.slice(i+1).find(x=>x.n)
        s.p=Math.min(.96,above.p)
        s.variance=above.variance+.05**2
        s.inferred=true
      }else if(last>=0&&i===last+1&&stats[last].p>=.45){
        s.variance=.05**2
      }
      s.contribution=s.size*s.p
      value+=s.contribution
      variance+=s.size**2*s.variance
      if(solid===i&&s.p>=.75)solid++
      if(s.n&&s.p>=.30&&s.p<.75&&!learning)learning=i+1
    })
    const se=Math.sqrt(variance),round10=x=>Math.round(x/10)*10
    return {value,se,solid,learning,lo:Math.max(0,round10(value-1.28*se)),hi:Math.min(1500,round10(value+1.28*se)),
      accuracy:answers.length?Math.round(100*answers.filter(a=>a.ok).length/answers.length):0,
      skips:answers.filter(a=>a.skip).length,stats}
  }
  const audioPath=word=>`audio/${word.trim().toLowerCase().replace(/\s+/g,'-')}.mp3`
  return {start,step,draw,estimate,audioPath,bands,length}
})()
if(typeof module!=='undefined')module.exports=engine
