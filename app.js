const app=document.querySelector('#app')
const stages=['启蒙起步','学过 1–2 年','能读英文小书']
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
let wrongAttempts,skipSeen
const player=new Audio()
player.preload='auto'
player.setAttribute('playsinline','')
let playback=0,primed=false,effects
const upcoming=new Map()
try{historyRows=JSON.parse(localStorage.getItem(key)||'[]')}
catch{storageError='无法读取本机历史，请检查浏览器存储权限。'}
function unlock(){
  if(mute)return
  if(!primed&&!player.src){
    primed=true
    player.src='data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=='
    player.play().catch(e=>{if(e.name!=='AbortError')console.warn('首次朗读需再次点按',e)})
  }
  const Context=window.AudioContext||window.webkitAudioContext
  if(!Context)return
  if(!audio){
    audio=new Context()
    effects=audio.createGain()
    effects.connect(audio.destination)
  }
  if(audio.state!=='running')audio.resume().catch(e=>console.warn('音效未解锁',e))
}
document.addEventListener('touchend',unlock,{capture:true,passive:true})
document.addEventListener('click',e=>{
  unlock()
  if(e.target.closest('button:not(#sound):not(#skip):not([data-answer]):not(.review):not(#listen):not(#speed)'))play('tap')
},true)
const tunes={tap:[659],soft:[392,330],win:[523,659,784],finish:[523,659,784,988,1047]}
function play(kind){
  if(mute||!audio)return
  const bright=kind==='win'||kind==='finish'
  tunes[kind].forEach((f,i)=>{
    const t=audio.currentTime+i*(kind==='finish' ? .135 : .095)
    const filter=audio.createBiquadFilter()
    filter.type='lowpass'
    filter.frequency.value=bright?4200:1900
    filter.connect(effects)
    function partial(ratio,volume,duration,attack){
      const o=audio.createOscillator(),g=audio.createGain()
      o.frequency.value=f*ratio
      g.gain.setValueAtTime(0,t)
      g.gain.linearRampToValueAtTime(volume,t+attack)
      g.gain.exponentialRampToValueAtTime(.0001,t+duration)
      o.connect(g).connect(filter)
      o.start(t);o.stop(t+duration)
    }
    partial(1,bright ? .092 : .052,kind==='tap' ? .23 : .54,.009)
    partial(4.01,bright ? .023 : .01,.09,.003)
    partial(2,.014,.18,.006)
    if(bright)partial(3.005,.012,1.05,.035)
  })
}
function stopVoice(){
  playback++
  player.onerror=null
  player.pause()
  if(utterance){window.speechSynthesis.cancel();utterance=null}
}
function prepare(word){
  const path=engine.audioPath(word)
  if(player.getAttribute('src')!==path)player.src=path
  else if(player.error)player.load()
}
function speak(word){
  const msg=document.querySelector('#voiceNote')
  const warn=text=>{if(msg)msg.textContent=text}
  if(mute)return warn('已静音，请先打开右上角声音。')
  stopVoice()
  const id=playback,rate=slow&&locked===false ? .78 : 1
  warn('')
  prepare(word)
  player.currentTime=0
  player.preservesPitch=true
  player.defaultPlaybackRate=player.playbackRate=rate
  const failed=()=>{
    if(id!==playback||mute)return
    stopVoice()
    fallback(word,rate,warn,msg)
  }
  player.onerror=failed
  player.play().catch(failed)
}
function fallback(word,rate,warn,msg){
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)
    return warn('设备不支持朗读，请家长帮忙读。')
  speechSynthesis.cancel()
  utterance=new SpeechSynthesisUtterance(word)
  utterance.lang='en-US'
  utterance.rate=rate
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
    if(mute){
      stopVoice()
      effects?.disconnect()
      effects=null
    }else{
      unlock()
      if(audio&&!effects){effects=audio.createGain();effects.connect(audio.destination)}
      play('tap')
    }
    e.currentTarget.textContent=sound()
    e.currentTarget.setAttribute('aria-pressed',mute)
    const msg=document.querySelector('#voiceNote')
    if(msg)msg.textContent=mute?'已静音，可请家长领读。':''
  }
  if(back)document.querySelector('#back').onclick=()=>{
    if(locked===false&&!confirm('返回首页会结束本次探险，确定吗？'))return
    if(locked===true&&document.querySelector('.options'))return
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
  stopVoice()
  upcoming.clear()
  locked=null
  frame(`<section class="home">
    <img class="hero" src="./trail.svg?v=4" alt="戴探险帽的小狐狸在山间寻宝">
    <h1><span>6 分钟</span>测出孩子的英语词汇量</h1>
    <p class="center"><strong>听力词 + 认读词分开测</strong><br>对标剑桥 / RAZ 级别 · 附陌生词清单</p>
    <h2>① 孩子目前的英语水平</h2>
    <div class="stages">${stages.map((s,i)=>`<button data-stage="${i}" aria-pressed="${stage===i}"><b aria-hidden="true">${['🌱','🌿','🌳'][i]}</b>${s}</button>`).join('')}</div>
    <div class="routes">
      <button data-mode="0"><span>开始完整测评<small>听音 24 题 + 认读 24 题 · 约 6 分钟</small></span><em aria-hidden="true">›</em></button>
      <button data-mode="1"><b aria-hidden="true">🎧</b><span>只测听力词汇<small>24 题</small></span></button>
      <button data-mode="2"><b aria-hidden="true">📖</b><span>只测认读词汇<small>24 题</small></span></button>
    </div>
    <p class="center">5–12 岁 · 免费无广告 · 无需登录 · 记录仅留本机</p>${historyView()}</section>`)
  document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{
    stage=+b.dataset.stage
    document.querySelectorAll('[data-stage]').forEach(x=>x.setAttribute('aria-pressed',x===b))
  })
  document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
    mode=+b.dataset.mode;used=new Set();seen=new Set();results=[null,null];slow=false
    wrongAttempts=0;skipSeen=false
    start(mode===2?1:0)
  })
}
function start(t){
  track=t;answers=[];hints=null
  state=engine.start(stage)
  ask()
}
const assisted=['动作','地点','地貌','城镇','衣物','生活','活动','状态','户外']
function ask(){
  locked=false
  question=upcoming.get(state.level)?.question??engine.draw(words,state.level,used,seen)
  upcoming.clear()
  const {target:w,choices}=question
  used.add(w.word);seen.add(w.category)
  const hint=hints??(w.level>=3||assisted.includes(w.category))
  frame(`<section class="quiz ${track?'read':''}">
    <div class="line"><h2>${track?'📖 看词认物':'🎧 听音寻宝'}</h2><strong>${answers.length+1} / ${engine.length}</strong></div>
    <div class="rail"><div style="width:${(answers.length+1)/engine.length*100}%"></div></div>
    ${track?`<div class="prompt"><small>哪个图和这个词最配？</small><div style="font-size:min(${Math.min(48,490/w.word.length)}px,10vw)">${w.word}</div></div>`:
    `<div class="listen"><button id="listen"><b>📣</b> 点我听单词</button>
    <button id="speed" aria-pressed="${slow}">${slow?'🐢 慢速 0.78×':'🐇 正常语速'}</button></div>
    <div class="parent"><button id="peek" aria-expanded="false">家长领读词 · 点按偷看</button></div>
    <div id="voiceNote" role="status">${mute?'已静音，可请家长领读。':''}</div>`}
    <div class="line"><strong>选一张图片</strong><button id="hint" aria-pressed="${hint}">中文辅助 ${hint?'开':'关'}</button></div>
    <div class="options">${choices.map((a,i)=>`<button data-answer="${i}"><b>${a.emoji}</b><span ${hint?'':'hidden'}>${a.zh}</span></button>`).join('')}</div>
    <button id="skip">不认识 / 跳过　→</button>
    <p class="center" role="status" id="feedback">不会就跳过，不用猜哦！</p></section>`,true)
  if(!track){
    prepare(w.word)
    // 连对或连错可能换档，预抽每个可能档位，答题后只采用命中的一题。
    if(answers.length<engine.length-1)for(const ok of [true,false]){
      const {level}=engine.step(state,ok)
      if(upcoming.has(level))continue
      const next=engine.draw(words,level,used,seen)
      const clip=new Audio(engine.audioPath(next.target.word))
      clip.preload='auto'
      upcoming.set(level,{question:next,clip})
    }
    document.querySelector('#listen').onclick=()=>{if(!locked)speak(w.word)}
    document.querySelector('#speed').onclick=({currentTarget:b})=>{
      if(locked)return
      slow=!slow;b.textContent=slow?'🐢 慢速 0.78×':'🐇 正常语速'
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
  stopVoice()
  const w=question.target,ok=choice===w
  answers.push({word:w.word,level:w.level,ok,skip:!choice})
  state=engine.step(state,ok)
  const feedback=document.querySelector('#feedback')
  if(!choice)skipSeen=true
  if(choice&&!ok)wrongAttempts++
  const remind=!ok&&!skipSeen&&wrongAttempts===2
  feedback.textContent=remind?'不认识直接点「不认识 / 跳过」，测出来会更准哦~':ok?'太棒了，找到宝藏啦！':'没关系，我们继续探险！'
  feedback.className='toast'
  play(ok?'win':'soft')
  if(ok){
    button.classList.add('win')
    for(let i=0;i<22;i++){
      const dot=document.createElement('div')
      dot.className='confetti'
      dot.style.cssText=`left:${Math.random()*98}%;background:hsl(${i*47} 90% 60%);animation-delay:${i*6}ms`
      app.append(dot)
    }
  }
  setTimeout(()=>{
    if(answers.length<engine.length)return ask()
    results[track]={...engine.estimate(answers),answers}
    play('finish')
    if(!mode&&!track){
      locked=null
      frame(`<img class="hero" src="./trail.svg?v=4" alt=""><div class="paper center"><h1>第一关完成啦！</h1><p>接下来只看单词，不听发音。</p><button class="primary" id="next">进入第二关 · 看词认物 →</button></div>`,true)
      document.querySelector('#next').onclick=()=>start(1)
    }else report()
  },remind?2600:ok?720:1000)
}
const band=r=>[350,650,1000].filter(n=>r.value>n).length
const label=b=>`${refs[Math.floor((b-1)/2)][0]} ${b%2?(b===1?'启蒙':'基础'):'进阶'}`
const solid=r=>r.solid?label(r.solid):'尚未连续达标'
const learning=r=>r.learning?label(r.learning):'暂未测到边界'
const point=r=>`约 ${Math.round(r.value/10)*10} 词`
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
    <section class="paper">${results.map((r,i)=>r?`<div class="score"><div class="line"><strong>${i?'📖':'🎧'} ${tracks[i]}词汇</strong><b>${point(r)}</b></div>
      <div class="range">参考范围 ${range(r)} 词</div>
      <div class="rail"><div style="width:${r.hi/15}%;background:linear-gradient(90deg,${i?'#48a9da':'#1ca988'} ${r.lo/r.hi*100}%,${i?'#b1e6ff':'#96e8d3'} 0)"></div></div>
      <div class="badge">稳固掌握 <strong>${solid(r)}</strong></div>
      <div class="badge zone">当前学习区 <strong>${learning(r)}</strong></div>
      <small>正确率 ${r.accuracy}% · 跳过 ${r.skips} 题</small>
      ${previous[i]?`<small>上次 ${range(previous[i])} 词 · ${r.lo>previous[i].hi?'区间上移':r.hi<previous[i].lo?'区间下移':'区间重叠'}</small>`:''}</div>`:`<p>${tracks[i]}词汇 · 未测</p>`).join('')}
      <small>浅色为估算范围 · 满刻度 1,500 词</small></section>
    <section class="paper plan"><strong>🗺️ 试读起点 · 按${results[1]?'认读':'听力暂估'}</strong>
      <p>RAZ ${ref[1]}　·　牛津树 ${ref[2]} 级<br>Khan Academy Kids：${ref[3]}</p>
      <b>${advice()}</b></section>
    <p>各级正确率扣除随机猜中的影响，跳过计零，再按各档词量加权。抽样区间仅供参考，非官方考试成绩。</p>
    <details class="distribution"><summary>估算细节与 8 阶作答分布</summary>
      ${results.map((r,i)=>r?`<table><caption>${tracks[i]} · 标准误约 ${Math.round(r.se)} 词</caption>
      <thead><tr><th>档位</th><th>题数</th><th>答对</th><th>跳过</th><th>掌握率</th><th>贡献词数</th></tr></thead>
      <tbody>${r.stats.map((s,j)=>`<tr><th>Band ${j+1}</th><td>${s.n}</td><td>${s.right}</td><td>${s.skip}</td><td>${s.n||s.inferred?Math.round(s.p*100)+'%'+(s.inferred?'*':''):'—'}</td><td>${Math.round(s.contribution)}</td></tr>`).join('')}</tbody></table>`:'').join('')}
      <p>每档掌握率＝（答对数 − 答错数 ÷ 3）÷ 题数，最低为零。* 表示借用上方最近实测档，最多 96%；— 表示未测高档，不计词数。最高实测档达到 45% 时，仅给下一档留少量误差。</p>
      <p>各档按 ${engine.bands.join('、')} 词加权。参考范围为估计值上下 1.28 倍合并标准误（各档加权方差相加后开方），取整到十位。名义覆盖率 80%，未用真实儿童样本验证。</p>
      <p>从首档连续达到 75% 视为稳固，首个实测达到 30% 但不足 75% 的档位为学习区。剑桥词表内的八档划分及读物建议均非官方换算。</p></details>
    <button class="primary" id="card">保存 PNG 体检卡 ↓</button><div id="preview"></div>
    <h2>📒 本次陌生词小本本 · ${missed.length}</h2>
    <div id="voiceNote" role="status"></div>
    ${missed.map(a=>{
      const w=words.find(x=>x.word===a.word)
      return `<button class="review" data-word="${w.word}">🔊 <span>${w.word} <small>/${w.phonetic}/</small></span><span>${w.zh}<small>${a.skip?'跳过':'再练练'}</small></span></button>`
    }).join('')||'<p>全部找到啦！</p>'}${historyView()}<button class="primary" id="again">再探险一次</button></div>`,true)
  if(missed.length)prepare(missed[0].word)
  document.querySelector('#again').onclick=home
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
    text(`${tracks[i]}词汇    ${r?point(r):'未测'}`,22,y,21)
    if(!r)return
    rect(22,y+12,315,13,'#eee6ce')
    rect(22,y+12,r.hi*.21,13,i?'#afe2ff':'#96e8d3')
    rect(22,y+12,r.lo*.21,13,i?'#48a9da':'#1ca988')
    text(`参考范围 ${range(r)} 词 · 稳固掌握 ${solid(r)}`,22,y+46,13)
    text(`当前学习区 ${learning(r)}`,22,y+66,13)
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
