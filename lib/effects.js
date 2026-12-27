import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

export default function initEffects() {
  if (window.__carematics) return;
  window.__carematics = true;
  Object.assign(window, { gsap, ScrollTrigger, THREE });
  const onReady = (fn) => setTimeout(fn, 300);
  {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia("(prefers-reduced-motion:reduce)").matches;
$("#cat").insertAdjacentHTML("beforeend","<option>General Surgery</option><option>Plastic &amp; Cosmetic Surgery</option><option>Vascular Surgery</option><option>Ophthalmology &amp; Eye Care</option><option>Urology</option><option>ENT (Ear, Nose &amp; Throat)</option><option>Orthopaedics</option><option>Gynecology &amp; Women\u2019s Health</option><option>Cardiology</option>");
$$("[data-cat]").forEach(a=>a.addEventListener("click",()=>$("#cat").value=a.dataset.cat));
$("#menu").onclick=e=>e.target.setAttribute("aria-expanded",$("nav ul").classList.toggle("open"));$$("nav li a").forEach(a=>a.onclick=()=>$("nav ul").classList.remove("open"));
$("#f").onsubmit=e=>{e.preventDefault();const b=[...new FormData(e.target)].map(x=>x.join(": ")).join("\n");location.href="mailto:contactus@carematicshealth.com?subject=Appointment%20request&body="+encodeURIComponent(b);$("#note").textContent="Send the email that just opened to complete your request. No app opened? Call +91 88005 03243."};
const state={m:0};
(function(){if(!window.THREE)return;let r;try{r=new THREE.WebGLRenderer({canvas:$("#gl"),alpha:true,antialias:true})}catch(e){return}
const small=innerWidth<901,N=small?4500:11000,scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=13;
const R=Math.random,j=a=>(R()-.5)*a,shape=f=>{const a=new Float32Array(N*3);for(let i=0;i<N;i++)a.set(f(i,i/N),i*3);return a};
const shapes=[
shape(i=>{const t=R()*6.283,k=Math.cbrt(R())*.25+.76,x=16*Math.sin(t)**3,y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t),z=j(2)*Math.sqrt(1-k*k*.6);return[x*k*.24,y*k*.24,z*2]}),
shape((i,u)=>{const y=(u-.5)*9,a=y*1.5+(i%2)*Math.PI;if(i%7==0){const q=j(2),b=Math.round(y*3)/3,c=b*1.5;return[Math.cos(c)*2*q,b,Math.sin(c)*2*q]}return[Math.cos(a)*2+j(.25),y+j(.25),Math.sin(a)*2+j(.25)]}),
shape(i=>{const a=j(6.6),b=j(2.2);return i%2?[a,b,j(1.6)]:[b,a,j(1.6)]}),
shape((i,u)=>{const x=(u-.5)*11,d=((x+5.5)%3.6)-1.8,y=Math.abs(d)<.25?3*(1-Math.abs(d)/.25):Math.abs(d-.5)<.25?-1.4*(1-Math.abs(d-.5)/.25):0;return[x+j(.08),y+j(.16),j(.5)]})];
const pos=shapes[0].map(()=>j(30)),col=new Float32Array(N*3),cs=["#ff7420","#b36ade","#4dffd2"].map(c=>new THREE.Color(c));
for(let i=0;i<N;i++){const c=cs[i%3];col.set([c.r,c.g,c.b],i*3)}
const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));g.setAttribute("color",new THREE.BufferAttribute(col,3));
const pts=new THREE.Points(g,new THREE.PointsMaterial({size:small?.07:.055,vertexColors:true,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(pts);
let mx=0,my=0,on=true;addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
new IntersectionObserver(e=>on=e[0].isIntersecting).observe($(".story"));
const size=()=>{const c=$("#gl"),w=c.clientWidth,h=c.clientHeight;r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const m=w<901;pts.position.set(m?0:3.6*Math.min(1,cam.aspect/1.7),m?2.4:.2,0);pts.scale.setScalar(m?.52:.9)};size();addEventListener("resize",size);
(function draw(t){requestAnimationFrame(draw);if(!on)return;const a=Math.min(2,Math.floor(state.m)),f=Math.min(1,Math.max(0,state.m-a)),e=f*f*(3-2*f),A=shapes[a],B=shapes[a+1],burst=Math.sin(e*Math.PI)*1.4;
for(let k=0;k<N*3;k++){const to=A[k]+(B[k]-A[k])*e+Math.sin(k*12.9)*burst;pos[k]+=(to-pos[k])*(still?1:.07)}
g.attributes.position.needsUpdate=true;const beat=still?0:Math.pow(Math.sin(t*.004),10)*.05*(1-Math.min(1,state.m));
pts.rotation.y=still?0:Math.sin(t*.0004)*.45+mx*.7;pts.rotation.x=my*.3;g.scale(1,1,1);cam.position.z=13-beat*8;r.render(scene,cam)})(0)})();
if(!still){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);e.target.addEventListener("animationend",ev=>{if(ev.animationName==="rise")e.target.classList.remove("in")})}}),{threshold:.1});$$(".yc,.yd,.yl li,.yh,.ypanel").forEach(x=>io.observe(x))}
if(window.gsap&&window.ScrollTrigger&&!still){gsap.registerPlugin(ScrollTrigger);document.documentElement.classList.add("js");const ch=$$(".ch");
gsap.to("#bar",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:.3}});
gsap.from(".line span",{yPercent:110,rotate:4,stagger:.13,duration:1.1,delay:1.6,ease:"power4.out"});
gsap.to(state,{m:3,ease:"none",scrollTrigger:{trigger:".story",start:"top top",end:"+=320%",pin:true,scrub:.8},onUpdate(){ch.forEach((c,i)=>gsap.set(c,{autoAlpha:Math.max(0,Math.min(1,(.6-Math.abs(state.m-i))*4)),y:(i-state.m)*70}));$(".prog i").style.transform=`scaleY(${state.m/3})`}})}
  }
  {
(()=>{const n=document.querySelector("nav"),pill=document.querySelector("#pill"),ul=n.querySelector("ul");let y=scrollY;
addEventListener("scroll",()=>{const t=scrollY;n.classList.toggle("tight",t>60);n.classList.toggle("hide",t>y&&t>500&&!ul.classList.contains("open"));y=t},{passive:true});
n.addEventListener("focusin",()=>n.classList.remove("hide"));
ul.querySelectorAll("a").forEach(a=>["pointerenter","focus"].forEach(e=>a.addEventListener(e,()=>{pill.style.cssText=`width:${a.offsetWidth}px;translate:${a.parentNode.offsetLeft}px;opacity:1`})));
ul.addEventListener("pointerleave",()=>pill.style.opacity=0);
})();
  }
  {
(()=>{const b=[...document.querySelectorAll(".feat button")],now=document.querySelector(".now"),c=document.querySelector("#neo"),x=c.getContext("2d"),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let cur=0,timer,seen=false;const pick=i=>{cur=i;b.forEach((e,k)=>e.classList.toggle("on",k===i));now.textContent=b[i].textContent};
const play=()=>{clearInterval(timer);if(!still)timer=setInterval(()=>pick((cur+1)%b.length),3000)};
b.forEach((e,i)=>e.onclick=()=>{pick(i);play()});pick(0);play();
const N=150,P=Array.from({length:N},(_,i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]}),col=["#ff7420","#b36ade","#4dffd2"];
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(c);
(function draw(t){requestAnimationFrame(draw);if(!seen)return;const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2);if(c.width!==Math.round(w*d)){c.width=w*d;c.height=h*d}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
const a=still?0:t*.00025,R=Math.min(w,h)*.38,Q=P.map(([px,py,pz])=>{const X=px*Math.cos(a)-pz*Math.sin(a),Z=px*Math.sin(a)+pz*Math.cos(a),k=1/(1.6-Z*.45);return[w/2+X*R*k*1.5,h/2+py*R*k*1.5,Z]});
x.lineWidth=1;Q.forEach((p,i)=>{const hot=i%b.length===cur;[8,13].forEach(o=>{const q=Q[i+o];if(!q)return;x.globalAlpha=(p[2]+1.3)*.12;x.strokeStyle="#4dffd2";x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()});
x.globalAlpha=hot?1:(p[2]+1.4)*.35;x.fillStyle=hot?"#fff":col[i%3];x.shadowColor=col[i%3];x.shadowBlur=hot?18:0;x.beginPath();x.arc(p[0],p[1],hot?4.5:2.2,0,7);x.fill();x.shadowBlur=0});
x.globalAlpha=.7;[[1.28,.34,.0012,"#ff7420"],[1.14,.5,-.0009,"#b36ade"]].forEach(([r,f,v,k])=>{x.strokeStyle=k;x.lineWidth=2;x.beginPath();const s=still?0:t*v;x.ellipse(w/2,h/2,R*r,R*r*f,v*200,s,s+4.6);x.stroke()});x.globalAlpha=1})(0)})();
  }
  {
if(window.ScrollTrigger){let t;new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(()=>ScrollTrigger.refresh(),300)}).observe(document.querySelector("#reviews"))}
  }
  {
(()=>{const root=document.querySelector("#reviews");let t;
const fit=()=>root.querySelectorAll(".es-review-container").forEach(c=>{const x=c.querySelector(".es-text-shortener")||c.querySelector(".es-review-content-text");if(!x||!x.clientHeight&&x.classList.contains("rv"))return;x.classList.add("rv");
let b=x.nextElementSibling;if(!b||!b.classList.contains("rvb")){b=document.createElement("button");b.type="button";b.className="rvb";b.textContent="Read more";x.after(b);
b.onclick=e=>{e.stopPropagation();b.textContent=x.classList.toggle("open")?"Read less":"Read more"}}
if(!x.classList.contains("open"))b.style.visibility=x.scrollHeight>x.clientHeight+2?"visible":"hidden"});
const later=()=>{clearTimeout(t);t=setTimeout(fit,250)};new MutationObserver(later).observe(root,{childList:true,subtree:true});addEventListener("resize",later)})();
  }
}
