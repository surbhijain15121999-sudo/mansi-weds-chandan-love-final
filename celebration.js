const card=new Image();
card.src='celebration.png';
const panel=document.querySelector('#celebration'),page=panel.querySelector('canvas'),brush=page.getContext('2d');
const sound=document.querySelector('#sound'),track=document.querySelector('audio');
let busy=false,active=false,timer;
function updateSound(){
 sound.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" style="display:block;margin:auto" aria-hidden="true" fill="currentColor"><path d="'+(track.paused?'M4 2L14 8 4 14Z':'M3 2h4v12H3zM9 2h4v12H9z')+'"/></svg>';
 sound.setAttribute('aria-label',track.paused?'Play music':'Pause music');
}
let userPaused=false;
updateSound();
track.onplaying=()=>{track.dataset.started='yes';updateSound()};
track.onpause=updateSound;
function startMusic(){
 if(!userPaused&&track.paused)track.play().catch(updateSound)
}
sound.onclick=()=>{
 userPaused=!track.paused;
 if(userPaused)track.pause();else startMusic()
};
startMusic();
for(const type of ['pointerdown','touchstart','touchend','keydown','click']){
 document.addEventListener(type,e=>{
  if(!sound.contains(e.target)&&!active)startMusic()
 },{capture:true,passive:true})
}
const parts=[0,1,2,3,3,5,6,7,8].map(n=>{
 const im=new Image(); im.src='b'+n+'.png';return im
});
document.fonts.load('20px GreatVibes').catch(()=>{});
const artReady=Promise.all(parts.map(im=>im.decode())).then(()=>true,()=>false);
function music(t){
 const b=brush;
 const y=u=>569-24*Math.sin(u*5.8)+9*u+6*u*Math.sin(t*3-u*6);
 b.strokeStyle='#dc8818';b.fillStyle='#c9750c';b.lineWidth=.88;
 for(let i=-2;i<=2;i++){
  b.beginPath();
  for(let j=0;j<=100;j++){
   const u=j/100;b.lineTo(332+132*u,y(u)+i*(2+6*u))
  }
  b.stroke()
 }
 for(let i=0;i<4;i++){
  const u=(t*.27+i/4)%1;
  b.save();b.globalAlpha*=Math.min(1,u*9,(1-u)*9);
  b.translate(332+132*u,y(u)+5*Math.sin(i*4));
  b.rotate(.28*Math.sin(t*2+i));b.scale(.68+u*.54,.68+u*.54);
  b.beginPath();b.ellipse(0,0,4.2,2.8,-.4,0,7);b.fill();
  b.lineWidth=1.6;b.beginPath();b.moveTo(3,-1);b.lineTo(3,-16);
  if(i%2){b.lineTo(13,-19);b.lineTo(13,-4);b.stroke();b.beginPath();b.ellipse(10,-3,4,2.8,-.4,0,7);b.fill()}
  else{b.bezierCurveTo(4,-11,12,-13,9,-6);b.stroke()}
  b.restore()
 }
}
function reveal(){
 const b=brush,begin=performance.now();let last=-100;
 function render(now){
  if(!active)return;
  requestAnimationFrame(render);if(now-last<32)return;last=now;
  const t=(now-begin)/1000;
  const speed=1.25, entrance=t*speed;
  // Preserve one real second between the gramophone and countdown.
  const followUp=entrance-(speed-1);
  function rise(delay,draw,h=19){
   const f=Math.min(1,((delay>=7.85?followUp:entrance)-delay)/.72);if(f<=0)return;
   b.save();b.globalAlpha=f*f*(3-2*f);b.translate(0,h*(1-f)**3);draw();b.restore()
  }
  b.setTransform(1024/453,0,0,2043/904,0,0);
  b.drawImage(parts[0],0,0,453,904);
  const gust=p=>.066*Math.sin(1.78*p)+.022*Math.sin(2.94*p+.6)+.01*Math.sin(.81*p);
  rise(0,()=>{
   // Only the outer floral borders lean. Both edges meet the fixed envelope at their stems.
   const e=parts[1];
   b.translate(11.04,-1);b.scale(342.4/791,347.61/800);
   // Keep the envelope fixed, with a continuous pivot at each vertical edge.
   for(const [x,w,axis,phase] of [[0,139,139,t],[139,496,0,0],[635,156,635,t-.24]]){
    b.save();
    if(axis){
     const lean=gust(phase)*.51;
     b.translate(axis,0);b.transform(1,lean,0,1,0,0);b.translate(-axis,0)
    }
    b.drawImage(e,x,0,w,800,x,0,w,800);b.restore()
   }
  });
  rise(.78,()=>b.drawImage(parts[2],161.76,172.02,278.43,371.24));
  const rows=[0,224,276,345,484,550,800];
  rows.slice(0,-1).forEach((y,i)=>rise(1.42+i*.24,()=>{
   if(i===4){
    b.font='20px GreatVibes, cursive';b.textAlign='center';b.fillStyle='#bd7104';
    b.fillText('and',301,419);return
   }
   const source=i===3?5:i===5?3:i;
   const h=rows[source+1]-rows[source];
   const top=i===3?345:i===5?545:y;
   b.drawImage(parts[8],0,rows[source],533,h,216.29,248.42+top*.317565,169.37,h*.317565)
  },9));
  function flower(n,x,y,w,h,angle,ox,oy,iw,ih){
   b.translate(x+w/2,y+h/2);b.rotate(angle*Math.PI/180);
   b.translate(0,h*.27);b.rotate(gust(t-(n-3)*.24)*1.5);b.translate(-w/2,-h*.77);
   b.beginPath();b.rect(0,0,w,h);b.clip();b.drawImage(parts[n],ox,oy,iw,ih)
  }
  rise(2.92,()=>flower(3,5.51,360.93,125.98,118.57,-5.63,0,-242.11,326.89,651.95));
  rise(4.96,()=>flower(4,309.67,593.58,107.13,100.83,17.89,-150.91,-141.42,277.98,554.4));
  rise(3.24,()=>b.drawImage(parts[5],10.96,371.1,270.19,396.16));
  rise(4.7,()=>{b.translate(258.82,530.34);b.rotate(-.2575);b.drawImage(parts[6],-32.03,-33.02,64.06,66.04)});
  rise(5.75,()=>music(t-5.75/speed),0);
  rise(5.25,()=>b.drawImage(parts[7],246.62,530.34,138.77,190.1));
  b.setTransform(2,0,0,2,0,0);
  [[123,495,84,38],[105,535,121,49],[120,586,94,22],[154,608,25,18],[116,626,99,36],[0,891,512,77],[0,968,512,53.5]].forEach(([x,y,w,h],i)=>rise(i<5?3.77+i*.19:7.85+(i-5)*.78,()=>b.drawImage(card,x*2,y*2,w*2,h*2,x,i===5?y-24:i===6?y-16:y,w,h),9))
  invitationExtras(followUp)
 }
 render(begin)
}
function connectLogo(logo,mark){
 const shine=document.createElement('canvas');shine.width=1026;shine.height=2048;
 const pen=shine.getContext('2d');pen.drawImage(mark,110,245,770,646,110,245,770,646);
 pen.globalCompositeOperation='source-in';pen.fillStyle='#fffde1';pen.fillRect(0,0,1026,2048);
 shine.id='shine';shine.hidden=true;main.append(shine);
 document.addEventListener('click',event=>{
  if(!active&&!main.hidden&&!logo.contains(event.target)&&!sound.contains(event.target))logo.click()
 });
 logo.onclick=event=>{
  event.preventDefault();if(busy)return;busy=true;
  shine.hidden=false;
  timer=setTimeout(async()=>{
   try{await card.decode()}catch{busy=false;track.pause();shine.hidden=true;location.href=card.src;return}
   if(!busy)return;
   invitationExtras(0);showDetailsLink();active=true;history.pushState({open:true},'','#invitation');
   main.hidden=true;panel.hidden=false;shine.hidden=true;window.scrollTo(0,0);
   panel.append(sound);panel.focus({preventScroll:true});if(await artReady)reveal();else {brush.drawImage(card,0,0);
   brush.drawImage(card,777,953,154,91,777,813,154,91);
   brush.drawImage(card,777,813,154,91,777,953,154,91);
   brush.drawImage(parts[0],0,650,401,108,0,1680,1024,256);brush.drawImage(card,0,1782,1024,154,0,1734,1024,154);brush.drawImage(card,0,1936,1024,107,0,1904,1024,107);brush.drawImage(parts[0],0,784,401,16,0,2011,1024,32);invitationExtras(10)}
  },900);
 };
 window.addEventListener('popstate',event=>{
  if(event.state?.open&&active){showEvents(!!event.state.details);return}
  hideEvents();
  clearTimeout(timer);active=busy=false;panel.hidden=true;shine.hidden=true;main.hidden=false;
 });
}
