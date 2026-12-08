import * as T from 'three';

import {center,shore,bridges,landing,waterRoute} from './routes';
import {inkTree,shopLetter,shopInterior} from './paint';
import {walkers} from './walkers';
type Point = [number, number, number];
const ink='#544939',wood='#8d6246',paper='#eadbb6',red='#a33f2c';
let seed=7239;
function rand(){ seed=(Math.imul(1664525,seed)+1013904223)>>>0; return seed/4294967296 }
const choose=<V>(xs:V[])=>xs[Math.floor(rand()*xs.length)];
const verts:number[]=[],colors:number[]=[],lines:number[]=[],lineColors:number[]=[];
const paintedDetails:T.Object3D[]=[];
let origin:Point=[0,0,0], angle=0;
function at(p:Point):Point {
  const c=Math.cos(angle),s=Math.sin(angle);
  return [origin[0]+p[0]*c-p[2]*s,origin[1]+p[1],origin[2]+p[0]*s+p[2]*c];
}
function local(p:Point,a:number,draw:()=>void){ const o=origin,r=angle; origin=at(p);angle+=a;draw();origin=o;angle=r }
function tri(a:Point,b:Point,c:Point,color:string,light=1){
 const shade=new T.Color(color).multiplyScalar(light);
 for(const p of [a,b,c]){verts.push(...at(p));colors.push(shade.r,shade.g,shade.b)}
}
function quad(a:Point,b:Point,c:Point,d:Point,col:string,l=1){tri(a,b,c,col,l);tri(a,c,d,col,l)}
function line(a:Point,b:Point,color=ink){
 lines.push(...at(a),...at(b));const c=new T.Color(color);lineColors.push(c.r,c.g,c.b,c.r,c.g,c.b)
}
function box(x:number,y:number,z:number,w:number,h:number,d:number,col:string){
 const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,t=y+h;
 quad([a,y,c],[b,y,c],[b,t,c],[a,t,c],col,.92);quad([a,y,e],[b,y,e],[b,t,e],[a,t,e],col,1);
 quad([a,y,c],[a,y,e],[a,t,e],[a,t,c],col,.8);quad([b,y,c],[b,y,e],[b,t,e],[b,t,c],col,.88);
 quad([a,t,c],[b,t,c],[b,t,e],[a,t,e],col,1.06);
}
function ringBody(x:number,y:number,z:number,r:number,rt:number,h:number,col:string,n=7){
 for(let i=0;i<n;i++){
  const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
  const v=(r:number,h:number,t:number):Point=>[x+r*Math.cos(t),y+h,z+r*Math.sin(t)];
  quad(v(r,0,a),v(r,0,b),v(rt,h,b),v(rt,h,a),col,.91+.12*Math.cos(a));tri([x,y+h,z],v(rt,h,a),v(rt,h,b),col)
 }
}
function person(x:number,y:number,z:number){
 local([x,y,z],rand()*6,()=>{
 const col=choose(['#394865','#746349','#a55038','#636c57','#87745f','#b29168']);
 box(-.13,0,0,.16,.39,.19,ink);box(.13,0,.03,.16,.39,.19,ink);
 ringBody(0,.28,0,.32,.19,.92,col);ringBody(0,1.21,0,.14,.15,.25,'#b38b67');
 ringBody(0,1.44,0,.19,.09,.09,ink);
 ringBody(0,1.50,0,.065,.035,.08,'#824832');
 ringBody(0,.75,0,.255,.248,.045,'#594c3f');
 for(const s of [-1,1]){
  ringBody(s*.17,.84,.045,.085,.095,.28,col);
  ringBody(s*.22,.76,.095,.062,.069,.11,'#b29470');
  box(s*.13,.02,.066,.17,.095,.28,'#46443a');
 }
 line([0,1.42,-.14],[.04,1.06,-.21],'#39332b');
 line([-.20,1.08,0],[-.34,.77,.12]);line([.19,1.1,0],[.31,.85,.18])
 })
}
function roof(w:number,d:number,y:number,h:number,tile:string){
 // Curved pitches and raised corners follow the silhouette of the painted tiled roofs.
 const W=w/2,D=d/2;
 for(const side of [-1,1]){
 const point=(u:number,v:number):Point=>[u*(W-D*.42*(1-v)),y+h*(1-v)**1.65+.38*Math.abs(u)**7*v**2,side*D*v];
 for(let i=0;i<12;i++)for(let j=0;j<5;j++){
 const u=i/6-1,v=j/5;quad(point(u,v),point(u+1/6,v),point(u+1/6,v+.2),point(u,v+.2),tile,.91+v*.11+rand()*.055)
 }
 for(let i=0;i<=Math.ceil(w/.26);i++){
 const u=i/Math.ceil(w/.26)*2-1;
 for(let j=0;j<5;j++)line(point(u,j/5),point(u,(j+1)/5),'#726d5c')
 }
 for(let j=1;j<9;j++)for(let i=0;i<14;i++){const u=i/7-1;if((i+j)%4)line(point(u,j/9),point(u+1/7,j/9),'#817969')}
 for(const u of [-1,1]){
 for(let j=0;j<5;j++){const a=point(u,j/5),b=point(u,(j+1)/5);
 tri([u*W,y+.16,0],a,b,tile,.84);line(a,b,'#514a3e')}
 }
 for(let i=0;i<12;i++)line(point(i/6-1,1),point((i+1)/6-1,1));
 }
 box(0,y+h,0,w-d*.4,.13,.19,'#685e4b');
}
function house(x:number,z:number,w:number,d:number,a:number,important=false){
 local([x,1,z],a,()=>{
 const h=important?3.65:2.55+rand()*.6;
 const tile=important?'#60786a':choose(['#898678','#7e7e72','#9a907c','#9b927b']);
 box(0,0,0,w+.5,.24,d+.4,'#b5a58a');box(0,.24,0,w,h,d,paper);
 for(const side of [-1,1]){
 const face=side*(d/2+.025);
 for(let i=0;i<=4;i++){const px=(i/4-.5)*w;
 box(px,.24,face,.13,h,.14,important?red:wood);
 if(i===4)continue;
 if(i===2){
 box(px+w/8,.24,face,w*.18,h-.48,.13,'#705443');
 box(px+w/8,.24,face+side*.075,.05,h-.48,.05,'#3e4035');continue
 }
 const wx=px+w/8,ww=w*.155;box(wx,.83,face,ww,1.42,.11,'#756655');
 for(let k=-1;k<=1;k++)box(wx+k*ww/3.4,.85,face+side*.075,.042,1.37,.045,'#c2ac85');
 box(wx,1.52,face+side*.072,ww,.06,.06,'#c6af86')
 }
 box(0,h-.19,face,w,.18,.14,red);
 if(!important&&Math.abs(z-shore(x,Math.sign(z)))<14){
  const front=face+side*.78,sw=w*.65;
  const type=Math.round(Math.abs(x))%4;
  const bay=shopInterior(type,w*.38,h*.64);
  bay.position.fromArray(at([-w*.16,.39+h*.32,face+side*.21]));bay.rotation.y=-angle+(side<0?Math.PI:0);
  paintedDetails.push(bay);
  // A shallow covered bay gives wares, hangers and light their own depth.
  for(const px of [-w*.47,w*.47])box(px,.22,front,.105,h-.1,.105,'#714b35');
  box(0,h+.02,face+side*.44,w+.22,.12,1.12,'#766751');
  box(0,h-.48,front,sw,.51,.09,'#2f4779');
  box(0,h-.372,front+side*.054,sw*.78,.255,.014,'#e7dec2');
  for(const px of [-sw*.41,sw*.41])line([px,h+.01,front],[px,h-.18,front],'#4f4230');
  box(-w*.28,.23,front,w*.31,.71,.59,'#8e5640');
  const textiles=['#6a8282','#b28460','#a84535','#65704c'];
  if(type%2){
   for(let n=0;n<4;n++)box(-w*.29,.94+n*.075,front,w*(.22-n*.013),.072,.48,textiles[n%4]);
  }else{
   for(let n=0;n<6;n++){
    const px=-w*.39+(n%3)*.40,pz=front+Math.floor(n/3)*.23-.16;
    ringBody(px,.94,pz,.09,.15,.16,'#a88160',10);ringBody(px,1.1,pz,.15,.075,.12,'#af906a',10)
   }
  }
  for(let n=0;n<4;n++)ringBody(w*(.25+n*.045),.23,front,.13,.16,.38+n%2*.13,'#986d4c');
  for(const px of [-w*.38,w*.38]){line([px,h,face+side*.4],[px,h-.35,face+side*.4]);
   ringBody(px,h-.70,face+side*.4,.14,.18,.34,'#e1b46e',10);ringBody(px,h-.73,face+side*.4,.12,.13,.055,'#866144')}
  if(Math.floor(Math.abs(x))%3!==0){
   const px=w*.405;box(px,h-.01,front+side*.18,.09,.09,.61,wood);
   for(const off of [-.17,.17])line([px+off,h,front+side*.39],[px+off,h-.31,front+side*.39]);
   const tag=shopLetter(Math.round(Math.abs(x))%2?'茶':'布');
   tag.position.fromArray(at([px,h-.72,front+side*.39]));tag.rotation.y=-angle+(side<0?Math.PI:0);paintedDetails.push(tag)
  }
 }
 }
 roof(w+1.25,d+1, h+.23,important?2.3:1.65,tile)
 })
}
function tree(x:number,z:number,size:number){
 const kind=Math.floor(rand()*6),a=rand()*2;
 for(let i=0;i<3;i++){
  const crown=inkTree(kind);crown.scale.set(size*4.75,size*6,1);
  crown.position.set(x,1+size*2.91,z);crown.rotation.y=a+i*Math.PI/3;
  paintedDetails.push(crown)
 }

}
function market(x:number,side:number){
 const z=shore(x,side)+side*4;
 local([x,1.02,z],side===1?Math.PI:0,()=>{
 const width=2.8+rand()*2;
 for(const px of [-width/2,width/2]){
 box(px,0,-.9,.09,2.65,.09,wood);box(px,0,1,.09,2.15,.09,wood)
 }
 const cloth=choose(['#aa7956','#c8ae79','#61797b','#bd9c71']);
 for(let i=0;i<10;i++){
 const a=(i/10-.5)*width,b=a+width/10;
 quad([a,2.64,-1],[b,2.64,-1],[b,2.12,1.18],[a,2.12,1.18],cloth,.93+rand()*.08);
 quad([a,2.12,1.18],[b,2.12,1.18],[b,1.95,1.18],[a,1.95,1.18],cloth);
 }
 box(0,.66,.32,width*.91,.17,.78,wood);
 for(const px of [-1,1])box(px*width*.37,0,.32,.12,.68,.16,wood);
 for(let j=0;j<6;j++){const xx=(j/6-.42)*width;
 ringBody(xx,.83,.32,.17,.21,.14,choose(['#996c45','#af7742','#878460']),10)}
 person(-.3,0,-.41)
 })
}
function dryingLine(x:number,z:number){
 for(const px of [x-1.7,x+1.7])box(px,1,z,.08,2.4,.08,wood);
 const y=(u:number)=>3.39-.18*Math.sin(Math.PI*u);
 for(let i=0;i<12;i++)line([x-1.7+i*3.4/12,y(i/12),z],[x-1.7+(i+1)*3.4/12,y((i+1)/12),z]);
 for(let i=0;i<3;i++){
  const xx=x-1.35+i*.94,yy=y((i+.55)/3.6);
  for(let j=0;j<6;j++){
   const p=(n:number,low:number):Point=>[xx+n*.118,yy-low*(.93+.05*Math.sin(n)),z+.05*Math.sin(n*1.9)+low*.12];
   quad(p(j,0),p(j+1,0),p(j+1,1),p(j,1),['#758b94','#cbb998','#a57962'][i],1+.04*Math.cos(j))
  }
 }
}
function steps(x:number,side:number){
 const z=shore(x,side);
 for(let k=0;k<5;k++)box(x,0,z-side*(k*.42),4.2,1.01-k*.18,.46,'#b6a486');
 for(let j=0;j<5;j++){const xx=x+3.1+rand()*2,zz=z+side*(3.55+rand()*.5);
 ringBody(xx,1,zz,.34,.39,.49,'#ad885b',10);ringBody(xx,1.22,zz,.37,.38,.045,'#705d44',10)}
}
function boat(x:number,z:number,length:number,a:number,kind:'sail'|'canopy'|'skiff'|'pontoon'){
 local([x,.04,z],a,()=>{
 const w=length*(kind==='pontoon'?.145:.124);
 const shape=(u:number):number=>w*(.10+.9*(1-Math.abs(u)**2.7));
 for(let i=0;i<12;i++){
 const u=i/6-1,v=(i+1)/6-1;
 const p=(t:number,s:number,f:number):Point=>[t*length/2,.08+f*(.5+length*.025+.65*Math.abs(t)**4),s*shape(t)*(.62+.38*f)];
 for(const side of [-1,1]){
 quad(p(u,side,0),p(v,side,0),p(v,side,1),p(u,side,1),wood,side===1?1:.82);
 line(p(u,side,1),p(v,side,1));for(const f of [.23,.47,.72])line(p(u,side,f),p(v,side,f),'#68503f');
 if(kind==='sail'&&i>1&&i<10){
  quad(p(u,side,.56),p(v,side,.56),p(v,side,.9),p(u,side,.9),'#6f4b3b')
 }
 }
 quad(p(u,-1,.87),p(v,-1,.87),p(v,1,.87),p(u,1,.87),'#c69e69');line(p(u,-1,.89),p(u,1,.89),'#9e805b')
 }
 const deck=.56+length*.022;
 if(kind==='pontoon')return;
 if(kind==='sail'){
 const H=length*.80;box(0,deck,0,.14,H,.14,wood);
 const sail=(u:number,v:number):Point=>[-length*.25+u*length*(.49-.19*v)+v*length*.09,deck+1.45+v*(H-1.85)+u*.55,(.48-u)*length*.18+.66*Math.sin(u*Math.PI)+.23*Math.sin(v*Math.PI)];
 for(let j=0;j<8;j++)for(let i=0;i<8;i++){
 const u=i/8,v=j/8;quad(sail(u,v),sail(u+.125,v),sail(u+.125,v+.125),sail(u,v+.125),j%2?'#c6a474':'#d1b382');
 line(sail(u,v),sail(u+.125,v),'#806c50')
 }
 line([0,H+deck,0],[length*.48,deck+.55,0]);line([0,H+deck,0],[-length*.46,deck+.4,0]);
 tri([0,H+deck,0],[0,H+deck-.62,0],[1.65,H+deck-.17,.15],red);
 box(-length*.27,deck,0,length*.21,1.32,w*1.16,'#a86245');local([-length*.27,0,0],0,()=>roof(length*.23,w*1.48,deck+1.32,.66,'#7c7667'));
 for(let k=0;k<4;k++){box(length*(.16+k*.052),deck,-w*.74,.065,1.95,.065,wood);
 tri([length*(.16+k*.052),deck+1.95,-w*.74],[length*(.16+k*.052)+.49,deck+1.75,-w*.74],[length*(.16+k*.052),deck+1.36,-w*.74],red)}
 }
 if(kind==='canopy'){
 for(let j=0;j<10;j++){const arc=(i:number,e:number):Point=>[e*length*.24,deck+Math.sin(i*Math.PI/10)*w*.94,Math.cos(i*Math.PI/10)*w*.94];
 quad(arc(j,-1),arc(j,1),arc(j+1,1),arc(j+1,-1),'#ba9b6f',.88+.15*Math.sin(j*.31));line(arc(j,-1),arc(j+1,-1))}
 }
 if(kind==='canopy')for(let k=-3;k<=3;k++)for(let j=0;j<12;j++){
  const section=(n:number):Point=>[k*.076*length,deck+Math.sin(n*Math.PI/12)*w*.96,Math.cos(n*Math.PI/12)*w*.96];
  line(section(j),section(j+1),'#725e40')
 }
 for(const u of [-.34,.32])person(u*length,deck,.1);
 line([length*.32,deck+1,.15],[length*.45,.04,w+1.5],wood)
 })
}
// Moored freighter from the western market passage: high painted bow, eye
// emblem, black strake, cabin matting and spars carried horizontally in port.
function decoratedBerth(x:number,z:number){
 local([x,0,z],0,()=>{
  const beam=1.77,length=14.1;
  const hull=(t:number,side:number,f:number):Point=>{
   const half=beam*(.09+.91*(1-Math.abs(t)**2.65));
   const sheer=.99+.72*Math.abs(t)**3+1.28*Math.max(0,-t)**5;
   return [t*length*.5,f*sheer+.035,side*half*(.68+.32*f)]
  };
  for(let i=0;i<32;i++){
   const u=i/16-1,v=(i+1)/16-1;
   for(const side of [-1,1]){
    for(const [lo,hi,c] of [[0,.27,'#d7c9ab'],[.27,.36,'#975140'],[.36,.55,'#b99571'],[.55,.84,'#413c36'],[.84,.91,'#ebe0c2'],[.91,1,'#9e392f']] as const){
     quad(hull(u,side,lo),hull(v,side,lo),hull(v,side,hi),hull(u,side,hi),u<-.82&&lo<.36?'#b64532':c);
     line(hull(u,side,hi),hull(v,side,hi),'#715b46')
    }
    if(i%4===0)line(hull(u,side,.1),hull(u,side,.54),'#866e55');
    if(i%4===0&&i>4&&i<27){
     quad(hull(u,side,.585),hull(v,side,.585),hull(v,side,.80),hull(u,side,.80),'#e8debd');
     quad(hull(u+.013,side,.62),hull(v-.013,side,.62),hull(v-.013,side,.758),hull(u+.013,side,.758),'#5b493b')
    }
   }
   quad(hull(u,-1,.91),hull(v,-1,.91),hull(v,1,.91),hull(u,1,.91),'#b39467');
   line(hull(u,-1,.917),hull(u,1,.917),'#8f7954')
  }
  for(const side of [-1,1])for(const [r,col] of [[1,'#f3e4c5'],[.52,'#342e2a']] as const){
   const eye=(i:number):Point=>{const theta=i*Math.PI/10;const p=hull(-.762+.042*r*Math.cos(theta),side,.71+.09*r*Math.sin(theta));p[2]+=side*(.02+(1-r)*.02);return p};
   const mid=hull(-.762,side,.71);mid[2]+=side*(.022+(1-r)*.02);
   for(let i=0;i<20;i++)tri(mid,eye(i),eye(i+1),col)
  }
  box(1.8,1.02,0,4.1,1.16,2.04,'#c2ad80');
  for(const side of [-1,1])for(let k=0;k<4;k++){
   const xx=.12+k*.94;
   box(xx,1.23,side*1.04,.72,.72,.06,'#765a42');
   for(let n=0;n<4;n++)box(xx-.32+.2*n,1.22,side*1.085,.043,.74,.04,'#d1b17e')
  }
  const arch=(xx:number,j:number):Point=>[xx,2.17+.53*Math.sin(j*Math.PI/14),1.29*Math.cos(j*Math.PI/14)];
  for(let j=0;j<14;j++){
   quad(arch(-.43,j),arch(4.06,j),arch(4.06,j+1),arch(-.43,j+1),'#bb9a67',.92+.16*Math.sin(j*.22));
   line(arch(-.43,j),arch(4.06,j),'#9f8157');
   for(let k=0;k<9;k++)line(arch(-.41+k*.55,j),arch(-.41+k*.55,j+1),'#796644')
  }
  for(const [mx,height] of [[-2.35,10.8],[3.7,8.9]]){
   ringBody(mx,1.05,0,.122,.059,height,'#8c6c43',10);
   for(const side of [-1,1])line([mx,height+.76,0],[mx-1.6,1.13,side*1.38],'#71614a');
   box(mx,height*.44,0,4.4,.12,.15,'#92744f');
   for(let k=0;k<3;k++)box(mx,height*.44+.12+k*.08,0,4.24-k*.20,.085,.22,'#c8b185');
   for(let k=-1.6;k<=1.61;k+=.8)line([mx+k,height*.44+.06,.13],[mx+k,height*.44+.36,.13],'#82694d');
   tri([mx,height+1.05,0],[mx,height+.64,0],[mx+.94,height+.79,.12],red)
  }
  for(const px of [-4.4,4.8]){
   const dock=shore(x+px,1)-z;
   ringBody(px+.7,1,dock+.2,.115,.1,.58,'#715a41');
   for(let j=0;j<10;j++){const rope=(i:number):Point=>[px+.7*i/10,1.14+.34*i/10-.26*Math.sin(i*Math.PI/10),1.09+(dock-.89)*i/10];
    line(rope(j),rope(j+1),'#70583c')}
  }
  person(-4.7,1.14,.29);person(.25,1.03,-1.26);
  for(let j=0;j<6;j++)ringBody(-2.9+(j%3)*.47,1.07,Math.floor(j/3)*.49+.1,.20,.24,.41,'#aa865a',10)
 })
}
function bridge(x:number){
 const lo=landing(x,-1),hi=landing(x,1),z=(lo+hi)/2,span=hi-lo;
 for(let i=-3;i<=3;i++)boat(x,z+i*span/8,6.5,0,'pontoon');
 local([x,.9,z],0,()=>{
 box(0,0,0,2.8,.29,span,wood);
 for(let i=0;i<=62;i++){let zz=(i/62-.5)*span;line([-1.4,.3,zz],[1.4,.3,zz],'#755c45')}
 for(const side of [-1,1]){box(side*1.38,1.12,0,.09,.12,span,red);
 for(let i=0;i<=16;i++)box(side*1.38,.29,(i/16-.5)*span,.12,.93,.12,red)}
 for(const side of [-1,1]){
 const edge=side*span/2;
 quad([-1.4,.29,edge],[1.4,.29,edge],[1.4,.105,edge+side*.72],[-1.4,.105,edge+side*.72],wood)
 }
 })
}
const painted=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
// Fine pigment mottling follows the geometry rather than the camera.
painted.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 paintPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npaintPosition=position;');
 shader.fragmentShader='varying vec3 paintPosition;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 p=paintPosition;
 float paper=sin(p.x*2.9+p.z*.93)*sin(p.z*3.1+p.y*5.)*.013
           +sin(p.x*17.7+p.y*3.1+p.z*6.2)*.01;
 diffuseColor.rgb*=1.+paper;`)
};
const strokes=new T.LineBasicMaterial({vertexColors:true});
function geometry(positions:number[],cols:number[]){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3));
 return g
}
function flush(parent:T.Object3D,cast=false,receive=false){
 for(const detail of paintedDetails)parent.add(detail);paintedDetails.length=0;
 if(verts.length){
  const g=geometry(verts,colors);g.computeVertexNormals();
  const mesh=new T.Mesh(g,painted);mesh.castShadow=cast;mesh.receiveShadow=receive;parent.add(mesh)
 }
 if(lines.length)parent.add(new T.LineSegments(geometry(lines,lineColors),strokes));
 verts.length=colors.length=lines.length=lineColors.length=0
}
export function makeWorld(scene:T.Scene){
 for(let x=-421;x<421;x+=2){
 // The river ends exactly at the two embankments. Ink washes deepen toward midstream.
 const bands=[0,.06,.17,.82,.94,1],wash=['#dfcba2','#d6c49f','#d9c9a8','#d7c6a2','#dfcba3'];
 const bankMix=(xx:number,u:number)=>T.MathUtils.lerp(shore(xx,-1),shore(xx,1),u);
 for(let k=0;k<wash.length;k++){
 const a=bands[k],b=bands[k+1];
 quad([x,0,bankMix(x,a)],[x+2,0,bankMix(x+2,a)],[x+2,0,bankMix(x+2,b)],[x,0,bankMix(x,b)],wash[k])
 }
 for(const side of [-1,1]){
 const a=shore(x,side),b=shore(x+2,side);
 quad([x,-.1,a],[x+2,-.1,b],[x+2,1,b],[x,1,a],'#ac9576',.95+rand()*.12);
 quad([x,1,a],[x+2,1,b],[x+2,1,side*430],[x,1,side*430],'#dbccaa');
 quad([x,1.004,a+side*.4],[x+2,1.004,b+side*.4],[x+2,1.004,b+side*3],[x,1.004,a+side*3],'#d4c4a5');
 line([x,1,a],[x+2,1,b],'#8b7a60');
 for(let j=0;j<3;j++)line([x+j*.55,.15,a],[x+j*.55,.86,a],'#9d876a');
 }
 }
 // Slender broken strokes echo the river's drawn ribbons.
 for(let i=0;i<3900;i++){
 const x=rand()*284-142,z=center(x)+(rand()-.5)*29,len=.4+rand()**3*4;
 const c=choose(['#c1ad88','#d3c39e','#bca782','#e1d3ac']);
 const bend=rand()*.12+.035;
 for(let j=0;j<6;j++)line([x+j*len/6,.015,z+bend*Math.sin(j*.81)],[x+(j+1)*len/6,.015,z+bend*Math.sin((j+1)*.81)],c)
 }
 flush(scene,false,true);
 for(const s of [-1,1]){
 for(let x=-134;x<136;){const w=4.7+rand()*3.4,d=3.5+rand()*1.8;
 if(!(s===-1&&Math.abs(x+39)<10))house(x,shore(x,s)+s*(6+d/2),w,d,(rand()-.5)*.14);

 if(rand()<.62)tree(x+w*.5,shore(x,s)+s*(5.3+rand()*2),1+rand()*.48);
 flush(scene,true);x+=w+.9+rand()*1.4}
 for(let x=-138;x<139;x+=9.6){
 house(x,shore(x,s)+s*(19+rand()*3),6+rand()*2.7,4.7,rand()*.3-.15);
 tree(x+3,shore(x,s)+s*(26+rand()*9),1.45+rand()*.8);flush(scene,true);
 }
 }
 // A second belt of foliage softens the roofline toward the horizon.
 for(const side of [-1,1])for(let x=-160;x<160;x+=7.5+rand()*4){
 tree(x,shore(x,side)+side*(34+rand()*9),1.3+rand()*1.15);
 if(Math.abs(x)%35<11)flush(scene,true)
 }
 for(const side of [-1,1])for(const x of [-105,-78,-58,-27,-10,9,29,54,68,81,101,124]){
 if(side===1||x%3!==0)market(x+side*2,side)
 }
 for(const x of [-91,-62,-20,18,51,87])steps(x,x>0?-1:1);
 for(const s of [-1,1])for(const px of [-129,-107,-99,-90,-68,-33,14,45,62,99]){
  const pz=shore(px,s)+s*4.85;
  person(px,1,pz);person(px+1.35,1,pz+s*.44);
  if(Math.round(px)%2){
   local([px,1,pz],0,()=>{
    box(0,1.13,-.04,1.88,.045,.045,'#a38052');
    for(const side of [-1,1]){
     line([side*.87,1.13,-.04],[side*.87,.57,.08]);
     ringBody(side*.87,.20,.08,.205,.30,.38,'#ae8c5b',12);
     for(let k=0;k<4;k++)ringBody(side*.87,.23+.085*k,.08,.23+k*.019,.23+k*.019,.017,'#876c49',12)
    }
   })
  }
 }
 house(-39,shore(-39,-1)-8,12,6,0,true);
 for(const x of [-46,-32]){const z=shore(x,-1)-3;box(x,1,z,.21,8,.21,red);quad([x,8.6,z],[x+2.3,8.1,z],[x+2.1,7.2,z],[x,7.7,z],'#c88348')}
 for(const x of [-124,-103,-85,-74,-42,-16,27,57,91])for(const side of [-1,1])dryingLine(x,shore(x,side)+side*13.7);
 for(const x of bridges)bridge(x);
 for(const x of [-129,129])boat(x,shore(x,1)-2,7,0,'canopy');
 decoratedBerth(-104.7,shore(-104.7,1)-2.48);
 for(const x of [-66,-56,-21,53,67,106]){const s=x<0?1:-1;boat(x,shore(x,s)-s*2.2,7.9,.06,'canopy');
 box(x,.8,shore(x,s)-s*.95,6,.24,2.1,'#997858');
 for(const k of [-1,1]){
  const px=x+k*2.25;ringBody(px,1.04,shore(x,s)-s*.45,.105,.09,.42,'#6c5843');
  line([x+k*2.8,.91,shore(x,s)-s*1.66],[px,1.35,shore(x,s)-s*.45],'#665538')
 }}
 flush(scene,true);
 const route=waterRoute(),distance=route.getLength(),point=new T.Vector3(),tangent=new T.Vector3();
 const fleet=Array.from({length:12},(_,i)=>{
  const hull=new T.Group(),body=new T.Group();
  const size=i===0?17:i===4?13:i===8?10:7+(i%3)*.8;
  boat(0,0,size,0,i%4===0?'sail':i%2===0?'canopy':'skiff');
  flush(body);hull.add(body);scene.add(hull);
  // Waterline contact stays flat as the deck pitches. Draw paired broken wake strokes.
  const shadow=new T.Mesh(new T.CircleGeometry(1,32).rotateX(-Math.PI/2),
   new T.MeshBasicMaterial({color:0x665e46,transparent:true,opacity:.25,depthWrite:false}));
  shadow.position.set(.12,.024,.19);shadow.scale.set(size*.51,1,size*.129);hull.add(shadow);
  const wake=new T.Group();
  for(const sign of [-1,1])for(let k=0;k<3;k++){
   const stern=-size*.43-k*.9;
   for(let j=0;j<8;j++){
    const path=(n:number):Point=>[stern-n*.58,.04,sign*(size*.083+k*.17+.18*n+.09*Math.sin(n*.65))];
    if(j!==5)line(path(j),path(j+1),k===0?'#e6dcbb':'#d2c8a9')
   }
  }
  flush(wake);hull.add(wake);
  // The sail casts the same oblique sunlight as the houses. Project its four
  // corners onto the water in world space so the shadow turns with the boat.
  let sailShade:T.Mesh|null=null;
  if(i%4===0){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.BufferAttribute(new Float32Array(12),3));
   g.setIndex([0,1,2,0,2,3]);
   sailShade=new T.Mesh(g,new T.MeshBasicMaterial({color:0x766e55,transparent:true,opacity:.19,depthWrite:false,side:T.DoubleSide}));
   sailShade.frustumCulled=false;scene.add(sailShade)
  }
  const sailPoints=[[-.25,.17], [.24,.17], [.14,.8],[-.16,.8]].map(([u,v])=>new T.Vector3(u*size,v*size,0));
  return {hull,body,wake,sailShade,sailPoints}
 });
 const walk=walkers(scene);
 return (time:number)=>{
  fleet.forEach(({hull,body,wake,sailShade,sailPoints},i)=>{
   const u=(.235+i/fleet.length+time*1.18/distance)%1;
   route.getPointAt(u,point);route.getTangentAt(u,tangent);
   hull.position.copy(point);hull.rotation.y=-Math.atan2(tangent.z,tangent.x);
   body.position.y=-.115+.032*Math.sin(time*1.7+i);
   body.rotation.x=.013*Math.sin(time*.95+i);body.rotation.z=.006*Math.sin(time*1.23+i);
   if(sailShade){
    body.updateWorldMatrix(true,false);
    const attr=sailShade.geometry.getAttribute('position');
    sailPoints.forEach((vertex,k)=>{
     point.copy(vertex).applyMatrix4(body.matrixWorld);
     attr.setXYZ(k,point.x+point.y*36/71,.026,point.z-point.y*46/71)
    });
    attr.needsUpdate=true
   }
   wake.scale.z=1+.065*Math.sin(time*2.2+i)
  });
  walk(time);return fleet[0].hull.position
 }
}
// A fixed orthographic camera registers new 3D details with the western scroll
// section. Each placement is at the foot of an object in source-image pixels.
export function renderMarketFolio(renderer:T.WebGLRenderer){
 const scene=new T.Scene();
 const width=1750,height=640,scale=16,slope=.5;
 const camera=new T.OrthographicCamera(-width/(2*scale),width/(2*scale),height/(2*scale),-height/(2*scale),.1,450);
 camera.position.set(0,110,110*Math.sqrt(3));camera.lookAt(0,0,0);
 scene.add(new T.AmbientLight(0xfff4de,2.4));
 const sun=new T.DirectionalLight(0xffefd1,.78);sun.position.set(-30,60,40);scene.add(sun);
 const item=(x:number,y:number,a:number,size:number,draw:()=>void)=>{
  const group=new T.Group();draw();flush(group);
  for(const child of [...group.children]){
   if(child instanceof T.Mesh&&child.material===painted){
    const edges=new T.EdgesGeometry(child.geometry,32);
    group.add(new T.LineSegments(edges,new T.LineBasicMaterial({color:0x66513a,opacity:.50,transparent:true})))
   }
  }
  group.scale.setScalar(size);group.rotation.y=a;
  group.position.set((x-width/2)/scale,0,(y-height/2)/(scale*slope));
  scene.add(group)
 };
 const pot=(x:number,y:number,z:number,s:number,col:string)=>{
  ringBody(x,y,z,.17*s,.255*s,.22*s,col,14);
  ringBody(x,y+.22*s,z,.255*s,.12*s,.18*s,col,14);
  ringBody(x,y+.40*s,z,.12*s,.15*s,.05*s,col,14);
  ringBody(x,y+.444*s,z,.105*s,.105*s,.012*s,'#63563f',12)
 };
 const hamper=(x:number,y:number,z:number,s:number)=>{
  ringBody(x,y,z,.25*s,.34*s,.45*s,'#b39767',16);
  for(let k=0;k<8;k++)ringBody(x,y+k*.058*s,z,(.25+.011*k)*s,(.25+.011*k)*s,.015*s,'#8d7854',16);
  for(let i=0;i<18;i++){
   const t=i*Math.PI/9;line([x+.25*s*Math.cos(t),y,z+.25*s*Math.sin(t)],[x+.34*s*Math.cos(t),y+.45*s,z+.34*s*Math.sin(t)],'#806c4d')
  }
 };
 const marker=(x:number,y:number,word:string,a:number)=>{
  item(x,y,a,1.04,()=>{
   box(0,2.14,-.18,.07,.075,.50,'#735638');
   for(const px of [-.17,.17])line([px,2.18,0],[px,1.91,0],'#5f5039');
   const face=shopLetter(word);face.position.set(0,1.51,.012);paintedDetails.push(face);
   box(0,1.1,-.037,.61,.82,.072,'#866848')
  })
 };
 // Trade markers project from the timber piers; the original horizontal boards
 // remain in their documented positions.
 marker(1095,425,'茶',-.13);marker(1417,464,'布',-.12);
 const counter=(w:number)=>{
  box(0,.78,0,w,.105,.78,'#ac8059');
  for(const px of [-1,1])for(const pz of [-1,1])box(px*(w/2-.12),0,pz*.26,.09,.79,.08,'#886348');
  line([-w/2,.89,.39],[w/2,.89,.39],ink)
 };
 item(1111,460,-.17,1,()=>{
  counter(2.45);pot(-.75,.88,-.1,.92,'#805641');pot(-.23,.88,0,.7,'#b18d65');
  for(let i=0;i<4;i++){
   const x=.23+(i%2)*.32,z=(i<2?.11:-.19);
   ringBody(x,.88,z,.06,.112,.115,'#d2c6a9',12);ringBody(x,.995,z,.082,.082,.009,'#8b744e',12)
  }
  hamper(1.48,0,-.08,1.06);
  person(-.39,0,-.70)
 });
 item(1471,490,-.22,.97,()=>{
  counter(2.55);
  for(let i=0;i<5;i++){
   const col=['#667f83','#b57857','#887267','#597783','#bda67d'][i];
   box(-.51,.887+i*.075,0,1.09-i*.04,.072,.54,col);
   line([-1+.02*i,.939+i*.075,.27],[-.01-.015*i,.939+i*.075,.27],'#c1b298')
  }
  for(let i=0;i<4;i++)box(.49,.89+i*.073,-.08,.71,.07,.49,i%2?'#988561':'#798477');
  const fabric=(i:number,lower:boolean):Point=>[.11+i*.123,lower?.41+.025*Math.sin(i):.92,.36+(lower?.037*Math.sin(i*2):0)];
  for(let i=0;i<6;i++)quad(fabric(i,false),fabric(i+1,false),fabric(i+1,true),fabric(i,true),'#537783',1+.055*Math.sin(i));
  person(.51,0,-.78);pot(-1.53,0,-.2,1.25,'#a8825e')
 });
 // Painted cargo and lashings at the foot of the original high-prowed ship.
 item(658,421,-.38,1,()=>{
  ringBody(0,0,0,.125,.11,.66,'#7e6545',10);
  for(let k=0;k<3;k++)ringBody(0,.46+k*.05,0,.15,.15,.036,'#aa9567',12);
  for(let i=0;i<60;i++){
   const spiral=(n:number):Point=>[.45+(.09+.004*n)*Math.cos(n*.49),.035,(.09+.004*n)*Math.sin(n*.49)];
   line(spiral(i),spiral(i+1),'#9b8256')
  }
  hamper(.9,0,-.25,.95);hamper(1.48,0,-.22,.8)
 });
 // The boat end of the line is raised at the bow; its opposite end terminates
 // at the hitch above. Write a shallow catenary in registered world space.
 const registration=(x:number,y:number,h:number):Point=>[(x-width/2)/scale,h,((y-height/2)/scale+Math.sqrt(.75)*h)/slope];
 for(let i=0;i<24;i++){
  const rope=(n:number):Point=>{const f=n/24;return registration(680-22*f,343+70*f+9*Math.sin(Math.PI*f),1.8*(1-f)+.56*f)};
  line(rope(i),rope(i+1),'#8d7452')
 }
 flush(scene);
 // A gangplank, bow fenders and a reeved line are aligned to the painted hull.
 item(738,401,.10,.93,()=>{
  for(let i=0;i<3;i++)box(i*.15,0,0,.135,.07,1.46,'#b19165');
  for(let k=0;k<4;k++)box(.15,.07,-.61+k*.38,.46,.045,.045,'#896c49')
 });
 for(const [px,py] of [[721,371],[773,382]]){
  item(px,py,-.20,.82,()=>{
   for(let i=0;i<8;i++)ringBody(0,i*.045,0,.098+.025*Math.sin(i*.45),.10+.025*Math.sin(i*.45),.043,'#a58f67',10);
   line([0,.36,0],[.01,.87,-.08],'#786547')
  })
 }
 // Vary the cargo stored against the quay wall: tied bales, stacked earthenware and matting.
 item(646,442,-.18,.83,()=>{
  for(let k=0;k<3;k++){
   const px=k*.48;box(px,0,0,.45,.33,.66,'#beab82');
   for(const off of [-.14,.14]){
    box(px+off,.336,0,.025,.012,.69,'#7d714d');box(px+off,0,.333,.025,.335,.02,'#7d714d')
   }
  }
  pot(-.42,0,0,.9,'#976f50')
 });
 item(1009,474,-.32,.85,()=>{
  box(0,.34,0,.77,.06,.62,'#9c7952');
  for(const px of [-.29,.29])box(px,0,0,.065,.34,.44,'#896a48');
  hamper(0,.4,0,.9)
 });
 item(576,341,.14,.87,()=>boat(0,0,6.7,0,'canopy'));
 item(1092,484,.85,.97,()=>person(0,0,0));
 item(932,526,-.55,1,()=>{
  person(0,0,0);box(0,1.19,0,2.02,.052,.055,'#967b51');
  for(const px of [-.96,.96]){
   for(const z of [-.14,.14])line([px,1.21,0],[px,.56,z],'#82694a');
   hamper(px,.16,0,.91)
  }
 });
 item(577,494,-.67,.76,()=>{dryingLine(0,0)});
 // Match the print to its source plate without displaying controls or margins.
 const host=renderer.domElement.parentElement!;
 host.style.backgroundImage='url("assets/scroll.jpg")';
 host.style.backgroundSize=(6107/1750*100)+'% 100%';
 host.style.backgroundPosition='0.1148% 0';
 renderer.setClearColor(0x000000,0);renderer.render(scene,camera)
}
