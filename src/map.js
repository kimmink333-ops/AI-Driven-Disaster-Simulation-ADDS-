import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export const obstacles=[];
export function canMove(x,z,y=0){return !obstacles.some(b=>y<(b.h??2.5)+.08&&Math.abs(x-b.x)<b.w/2+.28&&Math.abs(z-b.z)<b.d/2+.28)}
export function buildMap(scene,g){const {box,cyl,car,tent}=g;
function solid(w,h,d,c,x,y,z){obstacles.push({x,z,w,d,h});return box(w,h,d,c,x,y,z)}
function sign(label,x,z){const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#233c43';ctx.fillRect(0,0,512,128);ctx.fillStyle='white';ctx.font='bold 44px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,256,64,490);const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tex}));s.position.set(x,4.5,z);s.scale.set(9,2.25,1);scene.add(s)}
box(160,.4,400,0x65775d,0,-.25,0);box(22,.08,390,0x454e54,0,.01,0);
for(let z=-190;z<190;z+=8)for(const x of [-5.5,5.5])box(.13,.02,4,0xd9d9c9,x,.07,z);
for(const x of [-10.5,10.5,-1,1])box(.13,.02,390,0xcbd0c7,x,.07,0);
solid(1.1,.85,202,0xa7aaa5,0,.45,-94);solid(1.1,.85,174,0xa7aaa5,0,.45,108);
for(let z=-185;z<190;z+=5)for(const x of [-12,12]){if(z> -45&&z<160)continue;solid(.2,.8,5,0xa4aeae,x,.4,z)}
function pad(label,x,z,w=22,d=20){box(w,.06,d,0x899184,x,.04,z);sign(label,x,z)}
pad('자원대기소',-24,145);pad('이송차량 대기',24,145);pad('긴급구조통제단',-24,40);tent(-24,40);pad('임시의료소',24,8);tent(24,8);pad('환자집결지',24,-23);pad('의료소 후보지',-24,8);pad('환자 탑승구역',15,22,7,14);
function line(z,label){for(let x=2;x<12;x+=2){cyl(0,.35,.7,0xe98a35,x,.35,z);box(.5,.08,.5,0xe6e2cf,x,.02,z)}sign(label,7,z)}
line(110,'2차 통제선');line(-45,'1차 통제선');sign('비상 회차구간',0,14);
const slope=new T.BufferGeometry();const vertices=[],indices=[];for(let i=0;i<=30;i++){const z=-152+i*4;for(let j=0;j<=5;j++){const x=15+j*4;vertices.push(x,j*.48,z)}}for(let i=0;i<30;i++)for(let j=0;j<5;j++){const a=i*6+j;indices.push(a,a+6,a+1,a+1,a+6,a+7)}slope.setAttribute('position',new T.Float32BufferAttribute(vertices,3));slope.setIndex(indices);slope.computeVertexNormals();const hill=new T.Mesh(slope,new T.MeshStandardMaterial({color:0x91856e,roughness:1,side:T.DoubleSide}));hill.receiveShadow=true;scene.add(hill);
const cars=[[4,-76,.6,0xb5b8b3],[8,-87,-.5,0x647f8e],[4,-99,1.1,0x9c6655],[8,-110,.2,0x888d91],[4,-121,-.4,0x697c75],[8,-132,.8,0x9a8a73],[7,22,0,0xe5e6df,true],[22,145,0,0xe5e6df,true],[27,145,0,0xe5e6df,true],[-24,150,0,0x647c79],[7,-56,0,0xb64b42,true]];
for(const [x,z,a,c,amb] of cars){car(x,z,a,c,amb);obstacles.push({x,z,w:2.1*Math.abs(Math.cos(a))+4.6*Math.abs(Math.sin(a)),d:4.6*Math.abs(Math.cos(a))+2.1*Math.abs(Math.sin(a))})}
sign('사고 현장',7,-95);
let seed=42;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
for(let i=0;i<85;i++){let x=(rand()<.5?-1:1)*(39+rand()*35),z=rand()*370-185,h=3+rand()*5;cyl(.15,.23,h*.65,0x5a5142,x,h*.32,z);cyl(0,h*.32,h,0x40594a,x,h*.8,z,scene,7)}
return rand;}

export function groundHeight(x,z){return z>=-152&&z<=-32&&x>=15?Math.min(2.4,(x-15)*.12):0;}
