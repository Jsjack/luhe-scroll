import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {makeWorld,renderMarketFolio} from './world';
import {center} from './routes';

const $=<E extends HTMLElement=HTMLElement>(s:string)=>document.querySelector<E>(s)!;
const canvas=$<HTMLCanvasElement>('canvas'),panel=$<HTMLDialogElement>('#panel');
const capture=new URLSearchParams(location.search).has('capture');
if(capture)document.documentElement.classList.add('capture');
const stops=[
 {x:-114,name:'西岸浮桥',desc:'木板连舟，行人过渡。'},
 {x:-39,name:'临水官署',desc:'旗下重檐，庭前舟楫。'},
 {x:3,name:'潞河行舟',desc:'大帆横江，朱旗映水。'},
 {x:70,name:'沿河市肆',desc:'灰瓦连檐，商旅临河。'},
 {x:115,name:'东津舟渡',desc:'舟桥两接，河街相望。'}
];
let station=2;
const showPanel=(title:string,html:string)=>{
 $('#panel h2').textContent=title;$('#content').innerHTML=html;panel.showModal();
};
$('#help').onclick=()=>showPanel('漫游指南','<p><b>环顾</b>　拖动画面环看，滚轮拉近或拉远。右键拖动可平移，触屏使用双指缩放、平移。</p><p><b>随舟</b>　跟随主帆船行进，可拖动环顾两岸，滚轮调节观察距离。</p><p><b>自由飞行</b>　拖动改变朝向，W / S 向前后飞行，A / D 横移，Q / E 下降与上升。触屏可按住方向键移动。</p><p><b>循卷寻景</b>　点击下方地名到达对应取景点。「归位」恢复当前取景点的初始机位。</p>');
$('#compare').onclick=()=>{showPanel('原画对照','<div class="scrollView"><img src="assets/scroll.jpg" alt="横向展开的潞河督运图局部"></div><p>横向滚动可观赏全卷。三维场景据画意重构。</p>');const img=$<HTMLImageElement>('.scrollView img');const position=()=>{const v=$('.scrollView');if(v)v.scrollLeft=img.width*[.08,.35,.55,.77,.96][station]-v.clientWidth/2};img.onload=position;position()};
$('#close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};

function start(){
 const folio=capture&&new URLSearchParams(location.search).has('folio');
 const renderer=new THREE.WebGLRenderer({canvas,alpha:folio,antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(capture?1:Math.min(devicePixelRatio,1.55));
 if(folio){
  renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  renderMarketFolio(renderer);$('#status').hidden=true;return
 }
 const scene=new THREE.Scene();scene.background=new THREE.Color('#e9dec3');scene.fog=new THREE.FogExp2('#e7dcbf',.009);
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=THREE.PCFShadowMap;
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
 scene.add(new THREE.HemisphereLight(0xfff4df,0xc9b996,1.87));
 const sun=new THREE.DirectionalLight(0xffe7c6,1.15);
 sun.position.set(-36,71,46);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-159,right:159,top:125,bottom:-125,near:.5,far:370});
 sun.position.multiplyScalar(2.1);sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00035;sun.shadow.normalBias=.045;
 scene.add(sun,sun.target);
 const camera=new THREE.PerspectiveCamera(46,1,.14,380);
 const orbit=new OrbitControls(camera,canvas);orbit.minDistance=3;orbit.maxDistance=95;orbit.maxPolarAngle=Math.PI*.482;orbit.enableDamping=false;
 const keys=new Set<string>(),direction=new THREE.Vector3(),right=new THREE.Vector3(),delta=new THREE.Vector3();
 let follow=false,fly=false,yaw=0,pitch=0,pointer:number|null=null,lastX=0,lastY=0,dirty=true;
 const lead=new THREE.Vector3(),previousLead=new THREE.Vector3();
 type Transition={from:THREE.Vector3,to:THREE.Vector3,eye:THREE.Vector3,end:THREE.Vector3,elapsed:number};
 let transition:Transition|null=null;
 const frameView=(target:THREE.Vector3,offset:THREE.Vector3,snap:boolean)=>{
  const end=target.clone().add(offset);
  if(snap){transition=null;orbit.target.copy(target);camera.position.copy(end);orbit.update();return}
  transition={from:orbit.target.clone(),to:target,eye:camera.position.clone(),end,elapsed:0}
 };
 const invalidate=()=>{dirty=true};orbit.addEventListener('change',invalidate);
 const updateMode=()=>{
 orbit.enabled=!fly;orbit.enablePan=!follow;$('#follow').setAttribute('aria-pressed',String(follow));$('#orbit').setAttribute('aria-pressed',String(!fly&&!follow));$('#fly').setAttribute('aria-pressed',String(fly));
 $('#hint').textContent=fly?'拖动转向　·　WASD 移动　·　Q / E 升降':follow?'随舟观岸　·　拖动环顾　·　滚轮缩放':'拖动环顾　·　滚轮缩放　·　WASD 平移';
 $('.touch').hidden=!(fly&&matchMedia('(pointer:coarse)').matches);dirty=true
 };
 const go=(i:number,snap=false)=>{
 station=i;const s=stops[i],z=center(s.x),focusZ=i===1?z-18:i===3?z-12:z;
 const views=[[19,15,26],[12,11,30],[23,15,29],[-23,10,23],[-17,15,-27]];
 follow=false;fly=false;updateMode();
 frameView(new THREE.Vector3(s.x,3.1,focusZ),new THREE.Vector3(...views[i]),snap);
 $('h1').textContent=s.name;$('#desc').textContent=s.desc;
 document.querySelectorAll('.stops button').forEach((b,k)=>b.setAttribute('aria-current',String(k===i)))
 };
 stops.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s.name;b.onclick=()=>go(i);$('.stops').append(b)});
 $('#reset').onclick=()=>go(station);
 $('#follow').onclick=()=>{
 if(follow)return;follow=true;fly=false;updateMode();
 frameView(lead.clone().add(new THREE.Vector3(0,4.7,0)),new THREE.Vector3(-16,8,16),false)
 };
 orbit.addEventListener('start',()=>transition=null);
 $('#fly').onclick=()=>{if(fly)return;follow=false;transition=null;camera.getWorldDirection(direction);yaw=Math.atan2(-direction.x,-direction.z);pitch=Math.asin(direction.y);fly=true;updateMode();canvas.focus()};
 $('#orbit').onclick=()=>{if(follow){follow=false;transition=null;updateMode();return}if(!fly)return;camera.getWorldDirection(direction);orbit.target.copy(camera.position).addScaledVector(direction,12);fly=false;updateMode();orbit.update()};
 canvas.addEventListener('pointerdown',e=>{canvas.focus();if(fly&&pointer===null){pointer=e.pointerId;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(pointer)}});
 canvas.addEventListener('pointermove',e=>{if(!fly||pointer!==e.pointerId)return;
 yaw-=(e.clientX-lastX)*.004;pitch=THREE.MathUtils.clamp(pitch-(e.clientY-lastY)*.004,-1.4,1.4);lastX=e.clientX;lastY=e.clientY;
 camera.rotation.set(pitch,yaw,0,'YXZ');dirty=true});
 canvas.addEventListener('lostpointercapture',()=>pointer=null);
 const allowed=['w','s','a','d','q','e'];
 window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&!panel.open&&allowed.includes(k)){e.preventDefault();keys.add(k)}});
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
 window.addEventListener('blur',()=>keys.clear());panel.addEventListener('close',()=>keys.clear());
 document.querySelectorAll<HTMLButtonElement>('[data-key]').forEach(b=>{b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.key!)};b.onlostpointercapture=()=>keys.delete(b.dataset.key!)});
 const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true};
 new ResizeObserver(resize).observe(canvas);resize();go(2,true);const animateWorld=makeWorld(scene);lead.copy(animateWorld(0));
 const clamp=(v:THREE.Vector3,minY:number)=>{v.x=THREE.MathUtils.clamp(v.x,-140,140);v.z=THREE.MathUtils.clamp(v.z,-65,65);v.y=THREE.MathUtils.clamp(v.y,minY,82)};
 if(capture){
  const boat=new THREE.Vector3(),next=new THREE.Vector3(),heading=new THREE.Vector3();
  (window as Window & {captureFrame?:(second:number)=>void}).captureFrame=(second)=>{
   const moment=second-30;
   boat.copy(animateWorld(moment));
   next.copy(animateWorld(moment+.03));
   heading.subVectors(next,boat).normalize();
   camera.position.copy(boat).addScaledVector(heading,-11).add(new THREE.Vector3(0,8,4));
   orbit.target.copy(boat).addScaledVector(heading,11).add(new THREE.Vector3(0,4,0));
   if(new URLSearchParams(location.search).has('market')){
    // A high, distant lens gives the market the layered profile of the scroll.
    const halfHeight=17.8;
    const plate=new THREE.OrthographicCamera(-halfHeight*camera.aspect,halfHeight*camera.aspect,halfHeight,-halfHeight,.1,360);
    const focus=new THREE.Vector3(-102,1.1,4.4);
    plate.position.copy(focus).add(new THREE.Vector3(18,60,86));plate.lookAt(focus);
    scene.fog=new THREE.FogExp2('#eee4c9',.002);
    renderer.render(scene,plate);return
   }
   camera.lookAt(orbit.target);
   renderer.render(scene,camera);
  };
  (window as Window & {captureFrame?:(second:number)=>void}).captureFrame(0);
  $('#status').hidden=true;
  return
 }
 let prev=performance.now(),worldTime=0,frameCount=0,sampleTime=0;
 document.addEventListener('visibilitychange',()=>{prev=performance.now();keys.clear()});
 renderer.setAnimationLoop((now:number)=>{
 const elapsed=Math.max(0,(now-prev)/1000),dt=Math.min(elapsed,.25);prev=now;
 if(document.hidden||panel.open)return;
 sampleTime+=Math.min(elapsed,.3);frameCount++;
 if(frameCount>=24&&sampleTime>1.6){
  const ratio=renderer.getPixelRatio();
  if(sampleTime/frameCount>.044&&ratio>.76){renderer.setPixelRatio(Math.max(.75,ratio-.2));resize()}
  frameCount=0;sampleTime=0
 }
 worldTime+=dt;previousLead.copy(lead);lead.copy(animateWorld(worldTime));
 if(follow){
  delta.subVectors(lead,previousLead);
  if(transition){transition.to.add(delta);transition.end.add(delta)}
  else{orbit.target.add(delta);camera.position.add(delta);orbit.update()}
 }
 if(transition){
  transition.elapsed+=dt;const t=Math.min(1,transition.elapsed/1.25),ease=t*t*(3-2*t);
  orbit.target.lerpVectors(transition.from,transition.to,ease);camera.position.lerpVectors(transition.eye,transition.end,ease);
  orbit.update();if(t===1)transition=null
 }
 if(keys.size&&!follow){
 transition=null;
 camera.getWorldDirection(direction);right.crossVectors(direction,camera.up).normalize();if(!fly){direction.y=0;direction.normalize()}
 const axis=(a:string,b:string)=>Number(keys.has(a))-Number(keys.has(b));
 delta.copy(direction).multiplyScalar(axis('w','s')).addScaledVector(right,axis('d','a'));if(fly)delta.y+=axis('e','q');
 delta.normalize().multiplyScalar(dt*15);
 if(!fly){const old=orbit.target.clone();orbit.target.add(delta);clamp(orbit.target,.1);delta.subVectors(orbit.target,old)}
 camera.position.add(delta);if(fly)clamp(camera.position,1.65);else orbit.update();dirty=true
 }
 if(!fly&&dirty){delta.copy(orbit.target);clamp(orbit.target,.1);delta.subVectors(orbit.target,delta);camera.position.add(delta);orbit.update()}
 renderer.render(scene,camera);dirty=false
 });
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();$('#status').hidden=false;$('#status').textContent='画面已暂停。请刷新页面重新载入。'});
 $('#status').hidden=true;
}
requestAnimationFrame(()=>setTimeout(()=>{try{start()}catch(e){console.error(e);$('#status').textContent='三维画面加载失败。请在支持 WebGL 2 的浏览器中开启图形加速并刷新。仍可查看原画对照。'}},30))
