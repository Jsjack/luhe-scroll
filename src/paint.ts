import * as T from 'three';

const signs=new Map<string,T.MeshBasicMaterial>();
// Horizontal shop boards follow the blue border visible in the source. Only
// the smaller trade markers carry interpretive characters.
export function shopLetter(character:string){
 let material=signs.get(character);
 if(!material){
  const c=document.createElement('canvas');c.width=160;c.height=224;
  const g=c.getContext('2d')!;
  g.fillStyle='#ddc491';g.fillRect(0,0,c.width,c.height);
  g.strokeStyle='#885a41';g.lineWidth=4;g.strokeRect(7,6,146,212);
  g.fillStyle='#3b3428';g.font='122px "Kaiti SC","STKaiti","KaiTi","Songti SC",serif';
  g.textBaseline='middle';g.textAlign='center';g.fillText(character,80,117,136);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  material=new T.MeshBasicMaterial({map,side:T.FrontSide});signs.set(character,material)
 }
 return new T.Mesh(new T.PlaneGeometry(.58,.81),material)
}

const crowns=new Map<number,T.MeshBasicMaterial>();
export function inkTree(kind:number){
 let material=crowns.get(kind);
 if(!material){
  const canvas=document.createElement('canvas');canvas.width=576;canvas.height=640;
  const ctx=canvas.getContext('2d')!;
  let seed=2001+kind*4717;
  const rnd=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
  const palette=[['#394d42','#5b6851','#798263','#89906e'],['#344a4b','#4a6160','#697973','#929785'],['#514c42','#6c6857','#928b6e','#a09b79']][kind%3];
  function limb(x:number,y:number,h:number,a:number,w:number,depth:number){
   const ex=x+Math.sin(a)*h,ey=y-Math.cos(a)*h;
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.sin(a-.18)*h*.6,y-Math.cos(a-.18)*h*.6,ex,ey);
   ctx.strokeStyle=depth<2?'#5a513f':'#574935';ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke();
   if(depth===0){
    for(let i=0;i<48;i++){
     const t=rnd()*Math.PI*2,r=Math.sqrt(rnd()),px=ex+Math.cos(t)*r*27,py=ey+Math.sin(t)*r*15;
     ctx.fillStyle=palette[Math.floor(rnd()*4)];ctx.beginPath();ctx.ellipse(px,py,1.8+rnd()*3.1,1+rnd()*1.7,-.54,0,Math.PI*2);ctx.fill()
    }
    return
   }
   limb(ex,ey,h*(.65+.15*rnd()),a-.37-rnd()*.3,w*.63,depth-1);
   limb(ex,ey,h*(.65+.17*rnd()),a+.34+rnd()*.43,w*.67,depth-1);
   if(depth<3&&rnd()>.45)limb(ex,ey,h*.65,a+(rnd()-.5)*.4,w*.53,depth-1)
  }
  for(let k=0;k<5;k++)limb(281+k*1.4,625,135+18*rnd(),(k-2)*.25,9+7*rnd(),5);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  material=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.38});crowns.set(kind,material)
 }
 return new T.Mesh(new T.PlaneGeometry(1,1),material)
}

// Sample discrete interior bays, preserving the original counters and hanging
// stock behind the modelled posts. Coordinates follow the cropped source plate.
import shopAtlas from './shop-reference.jpg';
const samples=[
 [215,107,304,108,215,160,304,158],
 [320,104,392,115,320,148,392,159],
 [494,134,552,144,494,172,553,185],
 [662,178,701,189,662,207,701,219]
];
let interiorPaint:T.MeshBasicMaterial|undefined;
export function shopInterior(index:number,width:number,height:number){
 if(!interiorPaint){
  const texture=new T.TextureLoader().load(shopAtlas);
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
  interiorPaint=new T.MeshBasicMaterial({map:texture,color:0xf0e6d3})
 }
 const geo=new T.PlaneGeometry(width,height);
 const uv=geo.getAttribute('uv'),coords=samples[index%samples.length];
 for(let i=0;i<4;i++)uv.setXY(i,coords[i*2]/912,1-coords[i*2+1]/257);
 return new T.Mesh(geo,interiorPaint)
}
