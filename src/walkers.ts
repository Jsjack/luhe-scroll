import * as T from 'three';
import {footRoute} from './routes';

// Parts share instance batches. Legs pivot from the hips, sleeves from the shoulders.
export function walkers(scene:T.Scene){
 const route=footRoute(),length=route.getLength(),count=68;
 const root=new T.Object3D(),part=new T.Object3D(),p=new T.Vector3(),ahead=new T.Vector3();
 const material=new T.MeshLambertMaterial();
 function batch(geometry:T.BufferGeometry,n:number){
  const mesh=new T.InstancedMesh(geometry,material,n);
  mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  scene.add(mesh);return mesh
 }
 const cylinder=(top:number,bottom:number,height:number)=>new T.CylinderGeometry(top,bottom,height,8);
 const robe=batch(cylinder(.18,.29,.77),count),face=batch(new T.SphereGeometry(.145,8,6),count);
 const cap=batch(cylinder(.11,.166,.11),count),legs=batch(cylinder(.075,.07,.46).translate(0,-.23,0),count*2);
 const arms=batch(cylinder(.092,.073,.41).translate(0,-.205,0),count*2);
 const colors=['#43526b','#8a5842','#636d57','#aa8257','#7c7165','#864835'];
 const shade=batch(new T.CircleGeometry(1,12).rotateX(-Math.PI/2),count);
 shade.material=new T.MeshBasicMaterial({color:0x746952,transparent:true,opacity:.24,depthWrite:false});
 const starts=Array.from({length:count},(_,i)=>(i+.24*Math.sin(i*13.5))/count);
 for(let i=0;i<count;i++){
  const c=new T.Color(colors[i%colors.length]);robe.setColorAt(i,c);face.setColorAt(i,new T.Color('#ba9476'));cap.setColorAt(i,new T.Color('#494237'));
  for(let k=0;k<2;k++){legs.setColorAt(i*2+k,new T.Color('#524a40'));arms.setColorAt(i*2+k,c)}
 }
 const put=(mesh:T.InstancedMesh,i:number,x:number,y:number,z:number,rotation=0)=>{
  part.position.set(x,y,z);part.rotation.set(rotation,0,0);part.updateMatrix();
  mesh.setMatrixAt(i,part.matrix.premultiply(root.matrix))
 };
 return (time:number)=>{
  for(let i=0;i<count;i++){
   const dir=i%2===0?1:-1,speed=dir===1?1.08:.96;
   const u=T.MathUtils.euclideanModulo(starts[i]+dir*time*speed/length,1);
   route.getPointAt(u,p);route.getTangentAt(u,ahead);
   const heading=Math.atan2(ahead.x,ahead.z)+(dir<0?Math.PI:0);
   // Each direction keeps its own side, including on the bridges.
   root.position.set(p.x+Math.cos(heading)*.43,p.y,p.z-Math.sin(heading)*.43);
   root.rotation.set(0,heading,0);root.updateMatrix();
   const step=time*speed*(6.3+(i%4)*.17)+i*1.37,swing=Math.sin(step),bounce=.026*(1-Math.cos(2*step));
   put(robe,i,0,.82+bounce,0);put(face,i,0,1.35+bounce,.02);put(cap,i,0,1.49+bounce,.012);
   for(let side=0;side<2;side++){
    const sign=2*side-1;
    put(legs,i*2+side,sign*.115,.458,0,sign*swing*.54);
    put(arms,i*2+side,sign*.185,1.12+bounce,0,-sign*swing*.41)
   }
   part.rotation.set(0,0,0);part.position.copy(root.position);part.position.x+=.16;part.position.y+=.019;
   part.scale.set(.39,1,.24);part.updateMatrix();shade.setMatrixAt(i,part.matrix);part.scale.set(1,1,1)
  }
  for(const mesh of [robe,face,cap,legs,arms,shade])mesh.instanceMatrix.needsUpdate=true
 }
}
