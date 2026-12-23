const k=document.querySelector(".kulah"),s=document.querySelector(".ses"),a=document.querySelector(".alan");
let n=0,son=0;
function kac(){const t=Date.now();if(t-son<450)return;son=t;n++;
 if(n%6==0){k.classList.remove("g");k.style.setProperty("--r","0deg");s.textContent=s.dataset.tamam;son=t+1600;return}
 const bos=a.clientWidth-k.offsetWidth,kr=k.getBoundingClientRect(),ar=a.getBoundingClientRect(),orta=kr.left+kr.width/2-ar.left;
 const sag=orta<a.clientWidth/2,x=sag?bos*(.8+Math.random()*.2):bos*Math.random()*.2,yon=sag?-1:1;s.classList.toggle("sag",!sag);
 const r=[yon*24,yon*34,180+yon*14,yon*16][n%4];
 k.style.setProperty("--x",x+"px");k.style.setProperty("--r",r+"deg");k.classList.add("g");s.textContent=s.dataset.kac}
k.addEventListener("pointerenter",e=>e.pointerType=="mouse"&&kac());k.addEventListener("click",kac);
const d=document.querySelector("dialog"),v=d.querySelector("video");
document.querySelector(".izle").addEventListener("click",e=>{if(!d.showModal)return;e.preventDefault();d.showModal();v.play()});
d.addEventListener("close",()=>v.pause());d.addEventListener("click",e=>{if(e.target!=v)d.close()});
const c=document.querySelector(".kar");c.querySelector("input").addEventListener("input",e=>c.style.setProperty("--p",e.target.value+"%"));
if(!matchMedia("(prefers-reduced-motion:reduce)").matches){const o=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:"200px"});document.querySelectorAll("video[loop]").forEach(x=>o.observe(x))}
