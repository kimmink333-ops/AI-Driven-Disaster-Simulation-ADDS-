import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export function createActors(g){const {person,box,mesh}=g;const player=person(-20,140,0x9ba84d);box(.57,.09,.32,0xd6ddd3,0,1.05,0,player.b);mesh(new T.SphereGeometry(.21,12,8,0,Math.PI*2,0,Math.PI/2),0xe4e6de,0,1.69,0,player.b);person(-24,46,0xb88c35);person(24,13,0xb88c35);const patients=[person(24,-23,0x627e91,true),person(7,-70,0x9b7968,true)];
return {player,patients};}
