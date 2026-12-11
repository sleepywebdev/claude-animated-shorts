import * as THREE from "three";

/**
 * Reusable procedural water surface.
 * Wave motion is a deterministic sum of authored directional waves, evaluated
 * from absolute timeline time so frames can be reproduced independently.
 * Lighting is not baked into the water colour: the scene's real sun, shadow map
 * and dynamic environment map determine its response.
 */
export function createWaterSurface({size=240,segments=160,waveScale=1,speedScale=1,environmentMap=null}={}) {
  const geometry=new THREE.PlaneGeometry(size,size,segments,segments);
  geometry.rotateX(-Math.PI/2);
  const positions=geometry.attributes.position;
  const basePositions=positions.array.slice();
  const colors=[];
  const near=new THREE.Color("#777d70"), middle=new THREE.Color("#626b60"), deep=new THREE.Color("#46534e");
  const colour=new THREE.Color();
  for(let i=0;i<positions.count;i++){
    const z=basePositions[i*3+2], t=THREE.MathUtils.clamp((size*.5-z)/size,0,1);
    if(t<.48) colour.copy(near).lerp(middle,t/.48);
    else colour.copy(middle).lerp(deep,(t-.48)/.52);
    colors.push(colour.r,colour.g,colour.b);
  }
  geometry.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
  const material=new THREE.MeshPhysicalMaterial({
    color:"#ffffff",vertexColors:true,transparent:true,opacity:.82,depthWrite:false,
    roughness:.16,metalness:0,clearcoat:.72,clearcoatRoughness:.12,
    envMap:environmentMap,envMapIntensity:.85,side:THREE.DoubleSide
  });
  const mesh=new THREE.Mesh(geometry,material);
  mesh.name="WaterSurface"; mesh.receiveShadow=true; mesh.castShadow=false;

  const waves=[
    {x:.92,z:.38,wavelength:15,amplitude:.20,speed:.72},
    {x:-.34,z:.94,wavelength:8.2,amplitude:.075,speed:1.05},
    {x:.58,z:-.81,wavelength:4.4,amplitude:.025,speed:1.38}
  ];
  for(const w of waves){const n=Math.hypot(w.x,w.z);w.x/=n;w.z/=n;}

  const rippleGeometry=new THREE.RingGeometry(.16,.22,48);
  rippleGeometry.rotateX(-Math.PI/2);
  const ripples=[];
  function addRipple(point,strength=1,time=0){
    const mat=new THREE.MeshBasicMaterial({color:"#d9ffff",transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false});
    const ring=new THREE.Mesh(rippleGeometry,mat);
    ring.position.set(point.x,point.y+.035,point.z);
    ring.scale.setScalar(Math.max(.65,strength));
    ring.userData={startTime:time,strength};
    ring.renderOrder=3; mesh.parent?.add(ring); ripples.push(ring); return ring;
  }
  function update(timeSeconds,{waveIntensity=waveScale,waveSpeed=speedScale}={}){
    const t=timeSeconds*waveSpeed;
    for(let i=0;i<positions.count;i++){
      const x=basePositions[i*3],z=basePositions[i*3+2];
      let height=0;
      for(const w of waves){
        const k=Math.PI*2/w.wavelength;
        const phase=(x*w.x+z*w.z)*k-t*w.speed;
        height+=Math.sin(phase)*w.amplitude;
      }
      positions.setY(i,height*waveIntensity);
    }
    positions.needsUpdate=true; geometry.computeVertexNormals(); geometry.computeBoundingSphere();
    for(let i=ripples.length-1;i>=0;i--){
      const ring=ripples[i],age=Math.max(0,timeSeconds-ring.userData.startTime),duration=2.2;
      if(age>=duration){ring.parent?.remove(ring);ring.material.dispose();ripples.splice(i,1);continue;}
      const p=age/duration,scale=ring.userData.strength*(.7+p*5.2);
      ring.scale.set(scale,scale,scale);ring.material.opacity=.68*(1-p)**1.5;
    }
  }
  function dispose(){
    for(const ring of ripples){ring.parent?.remove(ring);ring.material.dispose();}
    ripples.length=0;geometry.dispose();material.dispose();rippleGeometry.dispose();
  }
  return {mesh,material,update,addRipple,dispose};
}