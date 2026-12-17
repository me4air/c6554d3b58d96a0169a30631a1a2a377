const home=document.querySelector('main')
home.hidden=true
const login=document.createElement('main')
login.id='login'
document.body.prepend(login)
login.innerHTML=`<video id="poster" aria-hidden="true" autoplay muted playsinline preload="auto" src="prelog.mp4" style="pointer-events:none"></video>
<div class="status">18:41<img src="s0.svg" alt=""><img src="s1.svg" alt=""><img src="s2.svg" alt=""><img src="s3.svg" alt=""></div>
<div class="sheet" inert><div class="promo">Подробнее о депозите</div>
<form autocomplete="off" novalidate>
<h1>Вход или регистрация</h1><div style="text-align:center;font-size:14px;color:#006e17">Демо · Введите по одной любой цифре</div>
${['Ваш ИИН','Ваш номер телефона'].map((label,j)=>`<div class="field"><img src="${j?'call':'user'}.svg" alt=""><label><input type="text" maxlength="1" inputmode="numeric" autocomplete="off" enterkeyhint="${j?'done':'next'}" placeholder=" " aria-label="${label}"><em>${label}</em></label><button type="button" aria-label="Очистить поле">×</button></div>`).join('')}
<label class="agree"><input type="checkbox"><div>Я согласен(-на) с <strong>Условиями пользователя и договором</strong></div></label>
<button class="go">Продолжить</button></form></div>`
const sheet=login.querySelector('.sheet'),form=login.querySelector('form'),fields=[...form.querySelectorAll('.field input')]
const intro=login.querySelector('video')
intro.muted=true
intro.addEventListener('error',()=>{intro.poster='poster.png'})
intro.play().catch(()=>{if(login.isConnected) intro.poster='poster.png'})
setTimeout(()=>{sheet.inert=false;sheet.classList.add('ready')},1000)
function digits(s){return s.replace(/^\+7/,'').replace(/\D/g,'')}
function format(s){return s?'+7 ('+s.slice(0,3)+(s.length>3?') '+s.slice(3,6):'')+(s.length>6?' '+s.slice(6,8):'')+(s.length>8?' '+s.slice(8):''):''}
fields.forEach((el,j)=>{
 const wrap=el.closest('.field'),label=wrap.querySelector('em')
 function error(b){el.setAttribute('aria-invalid',String(b));wrap.classList.toggle('bad',b);label.textContent=b?(j?'Введите номер телефона':'Введите ИИН'):el.getAttribute('aria-label')}
 el.oninput=()=>{
 let v=el.value,k=el.selectionStart
 if(j){
 let count=digits(v.slice(0,k)).length
 el.value=digits(v).slice(0,1)
 let pos=count?format(digits(el.value).slice(0,count)).length:Math.min(4,el.value.length)
 el.setSelectionRange(pos,pos)
 }else{el.value=v.replace(/\D/g,'').slice(0,1);let pos=v.slice(0,k).replace(/\D/g,'').length;el.setSelectionRange(pos,pos)}
 if(el.value)error(false)
 }
 el.onkeydown=e=>{if(!j&&e.key==='Enter'){e.preventDefault();fields[1].focus()}}
 wrap.querySelector('button').onmousedown=e=>e.preventDefault()
 wrap.querySelector('button').onclick=()=>{el.value='';error(false);el.focus()}
 el.validate=()=>error(!el.value)
})
form.onsubmit=e=>{e.preventDefault();fields.forEach(f=>f.validate());if(fields.some(f=>!f.value))return
 form.reset();intro.pause();login.remove();home.hidden=false;if(!reduce.matches)home.animate([{opacity:.4,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:250})}
function resize(){const v=window.visualViewport;if(v)sheet.style.bottom=Math.max(0,login.getBoundingClientRect().bottom-v.height-v.offsetTop)+'px'}
window.visualViewport?.addEventListener('resize',resize)
window.visualViewport?.addEventListener('scroll',resize)
