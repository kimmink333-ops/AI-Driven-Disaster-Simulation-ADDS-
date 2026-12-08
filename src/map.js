export function buildMap(scene,g){const {box,cyl,car,tent}=g;box(180,.4,220,0x65775d,0,-.25,0);box(17,.08,210,0x454e54,0,.01,0);for(let z=-100;z<100;z+=7)box(.15,.02,3,0xd9d9c9,0,.07,z);for(let x of [-7.6,7.6])box(.14,.02,210,0xcbd0c7,x,.07,0);for(let z=-95;z<95;z+=4){for(let x of [-9,9]){box(.12,.8,.12,0x919c9c,x,.4,z);box(.16,.15,4,0xa4aeae,x,.75,z)}}
let seed=42;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}for(let i=0;i<145;i++){let x=(rand()<.5?-1:1)*(20+rand()*65),z=rand()*200-100;if(z>5&&z<45&&Math.abs(x)<35)continue;let h=3+rand()*5;cyl(.15,.23,h*.65,0x5a5142,x,h*.32,z);for(let j=0;j<3;j++)cyl(0,h*.27*(1-j*.2),h*.65, [0x344b40,0x40594a,0x4b6351][j],x,h*.5+j*h*.23,z,scene,7)}
car(-3,-22,.6,0xb5b8b3);car(3,-28,-.5,0x647f8e);car(-2,-34,1.1,0x9c6655);car(4,13,0,0xe5e6df,true);car(-4,43,0,0x647c79);car(4,-12,0,0xb64b42,true);
tent(16,5);box(12,.08,14,0x899184,-16,.04,33);for(let i=0;i<5;i++)box(.15,1,.15,0xd1b65a,-20+i*2, .5,28);
return rand;}
