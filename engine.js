const engine=(()=>{
  const bands=[350,300,350,500]
  function step({level,streak},ok){
    const sign=ok?1:-1
    const next=streak*sign>0?streak+sign:sign
    return Math.abs(next)===2
      ? {level:Math.max(1,Math.min(4,level+sign)),streak:0}
      : {level,streak:next}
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
      if(!n)return {n,right,skip,size}
      // 四选一只对实际尝试扣除猜中基线，跳过计零。
      const p=Math.max(0,(right-(n-skip)/4)*4/3/n)
      const margin=1.28*Math.sqrt(n*p*(1-p)+0.41)
      return {n,right,skip,size,p,lo:(n*p+.82-margin)/(n+1.64),hi:(n*p+.82+margin)/(n+1.64)}
    })
    let lo=0,hi=0
    stats.forEach((s,i)=>{
      // 未测低阶沿用下一实测档；未测高阶每档将上一档上界减半。
      const above=stats.slice(i).find(x=>x.n)
      if(above){
        lo+=s.size*above.lo
        hi+=s.size*above.hi
      }else{
        const j=stats.map(x=>!!x.n).lastIndexOf(true)
        if(j>=0)hi+=s.size*stats[j].hi/2**(i-j)
      }
    })
    return {lo:Math.max(0,Math.floor(lo/10)*10),hi:Math.min(1500,Math.ceil(hi/10)*10),
      accuracy:Math.round(100*answers.filter(a=>a.ok).length/answers.length),
      skips:answers.filter(a=>a.skip).length,stats}
  }
  const audioPath=word=>`audio/${word.trim().toLowerCase().replace(/\s+/g,'-')}.mp3`
  return {step,draw,estimate,audioPath}
})()
if(typeof module!=='undefined')module.exports=engine
