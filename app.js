const app=document.querySelector('#app')
const stages=['启蒙起步','学过 1–2 年','能读小章节书']
const modes=['完整双关体检','单测听力','单测认读']
const tracks=['听力','认读']
const refs=[
  ['Pre-A1 Starters','aa–B','1–2','学前 · 听故事'],
  ['A1 Movers','C–E','3–4','幼儿园 · 字母音'],
  ['A2 Flyers','F–I','5–6','一年级 · 分级阅读'],
  ['A2 Key (KET)','J–M','7–9','二年级 · 阅读理解']
]
const key='wordscout-v1'
let historyRows=[],storageError='',stage=0,mode=0,mute=false,audio,slow=false
let track,state,used,seen,answers,question,locked,results,hints,utterance
try{historyRows=JSON.parse(localStorage.getItem(key)||'[]')}
catch{storageError='无法读取本机历史，请检查浏览器存储权限。'}
function play(notes){
  if(mute)return
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  audio??=new Audio()
  if(audio.state==='suspended')audio.resume()
  notes.forEach((f,i)=>{
    const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.105
    o.frequency.value=f
    g.gain.setValueAtTime(.001,t)
    g.gain.exponentialRampToValueAtTime(.085,t+.012)
    g.gain.exponentialRampToValueAtTime(.001,t+.22)
    o.connect(g).connect(audio.destination)
    o.start(t);o.stop(t+.24)
  })
}
function speak(word){
  const msg=document.querySelector('#voiceNote')
  const warn=text=>{if(msg)msg.textContent=text}
  if(mute)return warn('已静音，请先打开右上角声音。')
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)
    return warn('设备不支持朗读，请家长帮忙读。')
  speechSynthesis.cancel()
  utterance=new SpeechSynthesisUtterance(word)
  utterance.lang='en-US'
  utterance.rate=slow && locked===false ? 0.75 : 1
  const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.replace('_','-')==='en-US')
  if(voice)utterance.voice=voice
  utterance.onerror=e=>{
    if(!['canceled','interrupted'].includes(e.error)&&msg?.isConnected)
      warn('暂时没有声音，请家长帮忙读。')
  }
  warn('')
  speechSynthesis.speak(utterance)
}
const sound=()=>mute?'🔇':'🔊'
function frame(body,back=false){
  app.innerHTML=`<header>${back?'<button id="back" aria-label="返回首页">‹</button>':''}<strong>🧭 词探</strong>
    <button id="sound" aria-label="切换静音" aria-pressed="${mute}">${sound()}</button></header>${body}`
  document.querySelector('#sound').onclick=e=>{
    mute=!mute
    if(mute){window.speechSynthesis?.cancel();audio?.suspend()}else play([720])
    e.currentTarget.textContent=sound()
    e.currentTarget.setAttribute('aria-pressed',mute)
    const msg=document.querySelector('#voiceNote')
    if(msg)msg.textContent=mute?'已静音，可请家长领读。':''
  }
  if(back)document.querySelector('#back').onclick=()=>{
    if(locked===false&&!confirm('返回首页会结束本次探险，确定吗？'))return
    if(locked===true&&document.querySelector('.options'))return
    window.speechSynthesis?.cancel()
    home()
  }
  window.scrollTo(0,0)
}
const range=r=>r?`${r.lo}–${r.hi}`:'未测'
function historyView(){
  return `${storageError?`<p>${storageError}</p>`:''}${historyRows.length?`<details class="paper"><summary>我的足迹 · ${historyRows.length} 次</summary>
    ${historyRows.map(r=>`<p>${new Date(r.date).toLocaleDateString('zh-CN')}　听 ${range(r.scores[0])} · 读 ${range(r.scores[1])}</p>`).join('')}</details>`:''}`
}
function home(){
  locked=null
  frame(`<img class="hero" src="./trail.svg" alt="戴探险帽的小狐狸在山间寻宝">
    <h2><i>1</i> 你学到哪儿啦？</h2>
    <div class="stages">${stages.map((s,i)=>`<button data-stage="${i}" aria-pressed="${stage===i}"><b>${['🌱','🌿','🌳'][i]}</b>${s}</button>`).join('')}</div>
    <h2><i>2</i> 选一条探险路线</h2>
    <div class="routes">${modes.map((m,i)=>`<button data-mode="${i}"><b>${['🏆','🎧','📖'][i]}</b><span>${m}<small>${['约 5 分钟 · 听音 15 题 + 认读 15 题','听音寻宝 · 15 题','看词认物 · 15 题'][i]}</small></span><em>›</em></button>`).join('')}</div>
    <p class="center">5–12 岁 · 无需登录 · 记录只留在本机</p>${historyView()}`)
  document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{
    play([660]);stage=+b.dataset.stage
    document.querySelectorAll('[data-stage]').forEach(x=>x.setAttribute('aria-pressed',x===b))
  })
  document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
    mode=+b.dataset.mode;used=new Set();seen=new Set();results=[null,null];slow=false
    play([520,680]);start(mode===2?1:0)
  })
}
function start(t){
  track=t;answers=[];hints=null
  state={level:stage===2||(stage===1&&t===0)?2:1,streak:0}
  ask()
}
const assisted=['动作','地点','地貌','城镇','衣物','生活','活动','状态','户外']
function ask(){
  locked=false
  question=engine.draw(words,state.level,used,seen)
  const {target:w,choices}=question
  used.add(w.word);seen.add(w.category)
  const hint=hints??(w.level>=3||assisted.includes(w.category))
  frame(`<section class="quiz ${track?'read':''}">
    <div class="line"><h2>${track?'📖 看词认物':'🎧 听音寻宝'}</h2><strong>${answers.length+1} / 15</strong></div>
    <div class="rail"><div style="width:${(answers.length+1)/15*100}%"></div></div>
    ${track?`<div class="prompt"><small>哪个图和这个词最配？</small><div style="font-size:min(${Math.min(48,490/w.word.length)}px,10vw)">${w.word}</div></div>`:
    `<div class="listen"><button id="listen"><b>📣</b> 点我听单词</button>
    <button id="speed" aria-pressed="${slow}">${slow?'🐢 慢速 0.75×':'🐇 正常语速'}</button></div>
    <div class="parent"><button id="peek" aria-expanded="false">家长领读词 · 点按偷看</button></div>
    <div id="voiceNote" role="status">${mute?'已静音，可请家长领读。':''}</div>`}
    <div class="line"><strong>选一张图片</strong><button id="hint" aria-pressed="${hint}">中文辅助 ${hint?'开':'关'}</button></div>
    <div class="options">${choices.map((a,i)=>`<button data-answer="${i}"><b>${a.emoji}</b><span ${hint?'':'hidden'}>${a.zh}</span></button>`).join('')}</div>
    <button id="skip">不认识 / 跳过　→</button>
    <p class="center" role="status" id="feedback">不会就跳过，不用猜哦！</p></section>`,true)
  if(!track){
    document.querySelector('#listen').onclick=()=>{if(!locked)speak(w.word)}
    document.querySelector('#speed').onclick=({currentTarget:b})=>{
      if(locked)return
      slow=!slow;b.textContent=slow?'🐢 慢速 0.75×':'🐇 正常语速'
      b.setAttribute('aria-pressed',slow);speak(w.word)
    }
    document.querySelector('#peek').onclick=({currentTarget:b})=>{
      const show=b.getAttribute('aria-expanded')==='false'
      b.textContent=show?`领读：${w.word} · 收起`:'家长领读词 · 点按偷看'
      b.setAttribute('aria-expanded',show)
    }
  }
  document.querySelector('#hint').onclick=({currentTarget:b})=>{
    hints=b.getAttribute('aria-pressed')==='false'
    b.setAttribute('aria-pressed',hints);b.textContent=`中文辅助 ${hints?'开':'关'}`
    document.querySelectorAll('.options span').forEach(x=>x.hidden=!hints)
  }
  document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(choices[b.dataset.answer],b))
  document.querySelector('#skip').onclick=()=>answer(null)
}
function answer(choice,button){
  if(locked)return
  locked=true
  window.speechSynthesis?.cancel()
  const w=question.target,ok=choice===w
  answers.push({word:w.word,level:w.level,ok,skip:!choice})
  state=engine.step(state,ok)
  const feedback=document.querySelector('#feedback')
  feedback.textContent=ok?'太棒了，找到宝藏啦！':'没关系，我们继续探险！'
  feedback.className='toast'
  if(ok){
    play([660,880,1108])
    button.classList.add('win')
    for(let i=0;i<22;i++){
      const dot=document.createElement('div')
      dot.className='confetti'
      dot.style.cssText=`left:${Math.random()*98}%;background:hsl(${i*47} 90% 60%);animation-delay:${i*6}ms`
      app.append(dot)
    }
  }
  setTimeout(()=>{
    if(answers.length<15)return ask()
    results[track]={...engine.estimate(answers),answers}
    play([523,659,784,1047,880,1047])
    if(!mode&&!track){
      locked=null
      frame(`<img class="hero" src="./trail.svg" alt=""><div class="paper center"><h1>第一关完成啦！</h1><p>接下来只看单词，不听发音。</p><button class="primary" id="next">进入第二关 · 看词认物 →</button></div>`,true)
      document.querySelector('#next').onclick=()=>start(1)
    }else report()
  },ok?720:1000)
}
const middle=r=>(r.lo+r.hi)/2
const band=r=>[350,650,1000].filter(n=>middle(r)>n).length
function advice(){
  const [a,b]=results
  if(!a)return '一起指读短句，再单测听力，看看听到时能否认出。'
  if(!b)return '每天听一小段绘本，再单测认读，看看能否认出词形。'
  if(a.lo>b.hi)return '听强读弱：先练 CVC 拼读，再指读熟悉的绘本。'
  if(b.lo>a.hi)return '读强听弱：先听熟悉的故事，听到关键词就指图。'
  return '两项区间重叠，暂不分强弱。每天听读同一本绘本，再用图片复述。'
}
function report(){
  locked=null
  const row={date:Date.now(),scores:results.map(r=>r&&({lo:r.lo,hi:r.hi}))}
  const previous=tracks.map((_,i)=>historyRows.find(h=>h.scores[i])?.scores[i])
  historyRows.unshift(row)
  try{if(!storageError)localStorage.setItem(key,JSON.stringify(historyRows))}
  catch{storageError='本次记录未保存，请检查本机存储空间。'}
  const missed=results.flatMap(r=>r?r.answers.filter(a=>!a.ok):[])
  const ref=refs[band(results[1]||results[0])]
  frame(`<div class="report"><h1>词汇体检报告</h1><p class="center">${new Date(row.date).toLocaleDateString('zh-CN')} · ${modes[mode]}</p>
    <section class="paper">${results.map((r,i)=>r?`<div class="score"><div class="line"><strong>${i?'📖':'🎧'} ${tracks[i]}词汇</strong><b>约 ${range(r)} 词</b></div>
      <div class="rail"><div style="width:${r.hi/15}%;background:linear-gradient(90deg,${i?'#48a9da':'#1ca988'} ${r.lo/r.hi*100}%,${i?'#b1e6ff':'#96e8d3'} 0)"></div></div>
      <small>${refs[band(r)][0]} · 正确率 ${r.accuracy}% · 跳过 ${r.skips} 题</small>
      ${previous[i]?`<small>上次 ${range(previous[i])} 词 · ${r.lo>previous[i].hi?'区间上移':r.hi<previous[i].lo?'区间下移':'区间重叠'}</small>`:''}</div>`:`<p>${tracks[i]}词汇 · 未测</p>`).join('')}
      <small>浅色为估算范围 · 满刻度 1,500 词</small></section>
    <section class="paper plan"><strong>🗺️ 试读起点 · 按${results[1]?'认读':'听力暂估'}</strong>
      <p>RAZ ${ref[1]}　·　牛津树 ${ref[2]} 级<br>Khan Academy Kids：${ref[3]}</p>
      <b>${advice()}</b></section>
    <p>各级正确率扣除随机猜中的影响，跳过计零，再按各档词量加权。抽样区间仅供参考，非官方考试成绩。</p>
    <details><summary>估算细节与各级作答</summary>
      <p>按 350、300、350、500 词分段。校正正确数为（4 × 正确数 − 未跳过题数）÷ 3，最低为 0。除以该档全部题数后用 Wilson 形式（z=1.28）放宽上下界，合计后向外取整到十位。未测低档借用下一实测档，未测高档下界为零、上界比例逐档减半。</p>
      <p>每关仅 15 题，区间未经统计校准。词库参考剑桥阶段编排，非官方原表；按区间中点匹配档位，分级读物仅建议试读，不是官方换算。</p>
      ${results.map((r,i)=>r?`<b>${tracks[i]}</b>${r.stats.map((s,j)=>`<p>L${j+1} · 作答 ${s.n} · 正确 ${s.right} · 跳过 ${s.skip}</p>`).join('')}`:'').join('')}</details>
    <button class="primary" id="card">保存 PNG 体检卡 ↓</button><div id="preview"></div>
    <h2>📒 本次陌生词小本本 · ${missed.length}</h2>
    <div id="voiceNote" role="status"></div>
    ${missed.map(a=>{
      const w=words.find(x=>x.word===a.word)
      return `<button class="review" data-word="${w.word}">🔊 <span>${w.word} <small>/${w.phonetic}/</small></span><span>${w.zh}<small>${a.skip?'跳过':'再练练'}</small></span></button>`
    }).join('')||'<p>全部找到啦！</p>'}${historyView()}<button class="primary" id="again">再探险一次</button></div>`,true)
  document.querySelector('#again').onclick=()=>{window.speechSynthesis?.cancel();home()}
  document.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>speak(b.dataset.word))
  document.querySelector('#card').onclick=()=>card(row,ref)
}
function card(row,ref){
  const c=document.createElement('canvas')
  c.width=1080;c.height=1710
  const g=c.getContext('2d')
  g.scale(3,3)
  function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
  function text(t,x,y,size,color='#214644'){
    g.fillStyle=color;g.font=`bold ${size}px "PingFang SC","Microsoft YaHei",sans-serif`
    g.fillText(t,x,y,320)
  }
  rect(0,0,360,570,'#fffae9')
  rect(0,0,360,104,'#ffcc58')
  text('🧭 词探 · 词汇体检卡',20,50,25)
  text(new Date(row.date).toLocaleDateString('zh-CN'),24,80,14)
  results.forEach((r,i)=>{
    const y=147+i*102
    text(`${tracks[i]}词汇    ${r?'约 '+range(r)+' 词':'未测'}`,22,y,21)
    if(!r)return
    rect(22,y+12,315,13,'#eee6ce')
    rect(22,y+12,r.hi*.21,13,i?'#afe2ff':'#96e8d3')
    rect(22,y+12,r.lo*.21,13,i?'#48a9da':'#1ca988')
    text(`${refs[band(r)][0]} · 正确率 ${r.accuracy}% · 跳过 ${r.skips}`,22,y+49,14)
  })
  rect(15,328,330,174,'#dcf6e7')
  text(`试读 · RAZ ${ref[1]} / 牛津树 ${ref[2]} 级`,25,363,17)
  text(`Khan Academy Kids：${ref[3]}`,25,392,14)
  advice().match(/.{1,20}/gu).forEach((s,i)=>text(s,25,428+24*i,15))
  text('抽样估算，仅供参考 · 非官方考试成绩',22,544,14)
  const url=c.toDataURL('image/png')
  document.querySelector('#preview').innerHTML=`<p>可长按图片保存，或<a download="词探.png" href="${url}">下载图片</a></p><img alt="词汇体检卡" src="${url}">`
  if(!navigator.maxTouchPoints)document.querySelector('#preview a').click()
  document.querySelector('#preview').scrollIntoView({block:'start'})
}
home()
