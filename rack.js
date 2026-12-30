'use strict';
const rack=document.querySelector('.rack');
const touchPrimary=matchMedia('(hover: none) and (pointer: coarse)');
let peeked=-1;
const colors=['كحلي','رمادي','جملي'];
const choices=[...document.querySelectorAll('[data-i]')];
function select(i){
 choices.forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.i)===i)));
 const label=document.querySelector('#selected');
 if(label.textContent!==colors[i]) label.textContent=colors[i];
 document.querySelector('#progress').textContent='0'+(i+1)+' / 03';
}
choices.forEach(button=>{
 const i=Number(button.dataset.i);
 button.addEventListener('click',()=>{
  select(i);
  if(!button.classList.contains('coat')){peeked=-1;rack.dataset.engaged='true'}
 });
 if(button.classList.contains('coat')) button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(hover: hover) and (pointer: fine)').matches)select(i)});
});

const photos=['navy','grey','camel'];
const model=document.querySelector('#model-view');
const modelPhoto=document.querySelector('#model-photo');
let returnFocus;
function showModel(i,trigger){
 returnFocus=trigger;
 document.querySelector('#model-title').textContent='الجاكت '+['الكحلي','الرمادي','الجملي'][i]+' على الموديل';
 modelPhoto.alt=document.querySelector('#model-title').textContent;
 modelPhoto.src='model-'+photos[i]+'.webp';
 model.showModal();
}
document.querySelectorAll('.coat').forEach(button=>{
 let pointerType='';
 button.addEventListener('pointerdown',event=>{pointerType=event.pointerType});
 button.addEventListener('pointercancel',()=>{pointerType=''});
 button.addEventListener('click',event=>{
  const type=event.pointerType||pointerType;
  pointerType='';
  const i=Number(button.dataset.i);
  const byTouch=event.detail!==0 && (type==='touch'||(!type&&touchPrimary.matches));
  if(byTouch&&peeked!==i){
   rack.dataset.engaged='true';
   peeked=i;
   return;
  }
  showModel(i,button);
 });
});
document.querySelector('#view-model').addEventListener('click',event=>{
 const i=Number(document.querySelector('.coat[aria-pressed="true"]').dataset.i);
 showModel(i,event.currentTarget);
});
model.addEventListener('click',event=>{if(event.target===model){const r=model.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)model.close()}});
model.addEventListener('close',()=>returnFocus?.focus({preventScroll:true}));
