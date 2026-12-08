// X follows the scroll, Y is height above the water, Z runs across the river.
import {CatmullRomCurve3,Vector3} from 'three';
export const bridges=[-114,115] as const;
export const deckHeight=1.19;
export function center(x:number){return 2.6*Math.sin(x*.037)+1.3*Math.cos(x*.068)}
export function shore(x:number,side:number){return center(x)+side*(13+1.5*Math.sin(x*.052+side))}
export function landing(x:number,side:number){return shore(x,side)+side*.85}

function loop(points:Vector3[]){
 const curve=new CatmullRomCurve3(points,true,'centripetal');
 curve.arcLengthDivisions=3200;
 curve.updateArcLengths();
 return curve
}
export function waterRoute(){
 const pts:Vector3[]=[],radius=5.15;
 const add=(x:number,offset:number)=>pts.push(new Vector3(x,0,center(x)+offset));
 for(let x=-90;x<=90;x+=5)add(x,-radius);
 for(let i=1;i<16;i++){const t=Math.PI*i/16;add(90+radius*Math.sin(t),-radius*Math.cos(t))}
 for(let x=90;x>=-90;x-=5)add(x,radius);
 for(let i=1;i<16;i++){const t=Math.PI*i/16;add(-90-radius*Math.sin(t),radius*Math.cos(t))}
 return loop(pts)
}
export function footRoute(){
 const pts:Vector3[]=[];
 for(const side of [-1,1]){
 const [a,b]=side===-1?bridges:[bridges[1],bridges[0]],sign=Math.sign(b-a);
 const sidewalk=(x:number)=>pts.push(new Vector3(x,1,shore(x,side)+side*2.05));
 sidewalk(a+sign*1.1);
 for(let x=a+sign*3;(b-x)*sign>2;x+=sign*4)sidewalk(x);
 sidewalk(b-sign*1.1);
 pts.push(new Vector3(b-sign*.28,1,shore(b,side)+side*1.84));
 pts.push(new Vector3(b,1.02,shore(b,side)+side*1.51));
 pts.push(new Vector3(b,deckHeight,landing(b,side)));
 pts.push(new Vector3(b,deckHeight,shore(b,side)));
 pts.push(new Vector3(b,deckHeight,center(b)));
 pts.push(new Vector3(b,deckHeight,shore(b,-side)));
 pts.push(new Vector3(b,deckHeight,landing(b,-side)));
 pts.push(new Vector3(b,1.02,shore(b,-side)-side*1.51));
 pts.push(new Vector3(b-sign*.28,1,shore(b,-side)-side*1.84));
 }
 return loop(pts)
}
