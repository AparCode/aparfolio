/* A restrained, time-based snowfall; no library or image animation. */
(() => {
  const canvas=document.getElementById('snowfall'), ctx=canvas.getContext('2d');
  if(!ctx) return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let flakes=[],width=0,height=0,frame=0,last=0;
  function resize(){
    width=innerWidth;height=innerHeight;const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    const small=width<650 || (navigator.hardwareConcurrency||4)<=2;
    const count=small?26:Math.min(90,Math.floor(width/18));
    flakes=Array.from({length:count},(_,i)=>{const depth=Math.random();return {x:(i+.5)*width/count,y:Math.random()*height,r:.6+depth*1.7,speed:9+depth*24,alpha:.2+depth*.35,phase:Math.random()*Math.PI*2};});
    draw(0,0);
  }
  function draw(dt,time){ctx.clearRect(0,0,width,height);for(const f of flakes){f.y+=f.speed*dt;f.x+=(3+Math.sin(time*.0002+f.phase)*5)*dt;if(f.y>height+8){f.y=-8;f.x=Math.random()*width;}if(f.x>width+8)f.x=-8;ctx.beginPath();ctx.fillStyle=`rgba(255,255,255,${f.alpha})`;ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();}}
  function tick(time){const dt=last?Math.min((time-last)/1000,.05):0;last=time;draw(dt,time);frame=requestAnimationFrame(tick);}
  function sync(){cancelAnimationFrame(frame);last=0;if(!reduced.matches&&!document.hidden)frame=requestAnimationFrame(tick);else draw(0,0);}
  addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);resize();sync();
})();
