function scheduleAssistant(){
 if(home.hidden)return
 homeObserver.disconnect()
 setTimeout(showAssistant,5000)
 const frames=Array.from({length:57},(_,i)=>{
  const img=new Image()
  img.src='robot/robot'+String(i).padStart(4,'0')+'.png'
  return img
 })
 const ready=Promise.allSettled(frames.map(img=>img.decode?.()))
 const phrases=[
 ['Проанализируй доходы','Оплати мой телефон','Покажи расходы за месяц','Сколько я накопил?','Найди ближайший банкомат','Проверь мои подписки','Покажи курс доллара'],
 ['Помоги с инвестициями','Сделай перевод','Составь бюджет','Подбери депозит','Покажи мои бонусы','Как накопить на отпуск?','Напомни о платеже']
 ]
 function tape(i){
  const row='<div>'+phrases[i].map(x=>'<b>'+x+'</b>').join('')+'</div>'
  return '<div aria-hidden="true" class="tape '+(i?'front':'')+'">'+row+row+'</div>'
 }
 function showAssistant(){
  const modal=document.createElement('div')
  modal.id='assistant'
  modal.innerHTML=`<div class="panel" role="dialog" aria-modal="true" aria-labelledby="aiTitle">
  <div class="stage"><h2 id="aiTitle">Ваш ИИ-ассистент</h2>${tape(0)}
  <button id="bot" aria-label="Оживить робота"><canvas width="800" height="800"></canvas></button>${tape(1)}</div>
  <div class="actions"><button class="go">Попробовать сейчас</button><button>Позже</button></div></div>`
  const previous=document.activeElement
  const siblings=[...home.children]
  siblings.forEach(el=>el.inert=true)
  home.append(modal)
  const ctx=modal.querySelector('canvas').getContext('2d')
  const bot=modal.querySelector('#bot')
  const actions=modal.querySelector('.actions')
  let running=null,closing=false,accepted=false
  function draw(i){if(!frames[i].naturalWidth)return;ctx.clearRect(0,0,800,800);ctx.drawImage(frames[i],0,0,800,800)}
  if(frames[0].naturalWidth)draw(0)
  else frames[0].onload=()=>draw(0)
  function play(){
   if(running||closing)return running
   running=ready.then(()=>new Promise(resolve=>{
    let start,last=-1
    function tick(now){
     start??=now
     const i=Math.floor((now-start)*.03)
     if(i>=57||closing){resolve();return}
     if(last!==i)draw(last=i)
     requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
   })).finally(()=>running=null)
   return running
  }
  function close(){
   if(closing)return
   closing=true
   modal.classList.remove('open')
   setTimeout(()=>{modal.remove();siblings.forEach(el=>el.inert=false);previous.focus({preventScroll:true})},reduce.matches?0:400)
  }
  bot.onclick=()=>{if(!accepted)play()}
  actions.firstElementChild.onclick=()=>{
   if(accepted||closing)return
   accepted=true;actions.inert=true;bot.focus({preventScroll:true});modal.classList.add('done')
   Promise.all([play(),new Promise(r=>setTimeout(r,330))]).then(close)
  }
  actions.lastElementChild.onclick=close
  modal.onkeydown=e=>{if(e.key==='Escape'&&!accepted)close()}
  requestAnimationFrame(()=>requestAnimationFrame(()=>{modal.classList.add('open');bot.focus({preventScroll:true})}))
 }
}

const homeObserver=new MutationObserver(scheduleAssistant)
homeObserver.observe(home,{attributes:true,attributeFilter:['hidden']})
scheduleAssistant()
