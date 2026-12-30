const invitationExtras=(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const strip=document.getElementById('actionArt').getContext('2d');
 const hint=document.querySelector('.hint');
 const target=Date.parse('2027-02-12T00:00:00+05:30');
 const clock=document.getElementById('clock'),digits=clock.querySelectorAll('span');
 function tick(){
  const ms=target-Date.now(),seconds=Math.max(0,Math.ceil(ms/1000));
  if(ms<=0){
   clock.hidden=true;
   document.querySelector('#countdown h2').textContent=ms>-86400000?'It’s Our Wedding Day!':'Our Forever Has Begun';

   return
  }
  const units=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
  digits.forEach((el,i)=>{
   const v=String(units[i]).padStart(2,'0');
   if(el.textContent!==v){
    el.textContent=v;
    if(!reduced&&el.animate)el.animate([{opacity:.48,transform:'translateY(-3px)'},{opacity:1,transform:'translateY(0)'}],300)
   }
  })
 }
 tick();setInterval(tick,1000);document.addEventListener('visibilitychange',tick);
 const action=document.getElementById('actionStrip');
 function positionHand(){
  if(panel.hidden)return;
  const box=action.getBoundingClientRect();
  const edge=window.visualViewport?.height ?? innerHeight;
  hint.classList.toggle('docked',!document.getElementById('detailsLink').hidden && box.top+box.height*.308<=edge);
 }
 window.visualViewport?.addEventListener('resize',positionHand);
 new MutationObserver(positionHand).observe(document.getElementById('detailsLink'),{attributes:true,attributeFilter:['hidden']});
 addEventListener('scroll',positionHand,{passive:true});
 addEventListener('resize',positionHand);
 new MutationObserver(positionHand).observe(panel,{attributes:true,attributeFilter:['hidden']});
 const group=document.querySelectorAll("#countdown > *");
 let copied=false;
 return function renderExtras(t){
  if(t<1)copied=false;
  if(copied)return;
  hint.classList.toggle("ready",t>=5.84);
  const progress=Math.max(0,Math.min(1,(t-6.97)/.82));
  for(const child of group)child.style.opacity=progress*progress*(3-2*progress);
  if(detailsLink.hidden !== (t<8.15))detailsLink.hidden=t<8.15;
  if(!copied){strip.drawImage(page,0,1680,1024,363,0,0,1024,363);copied=t>=9.4}
 }
})();
