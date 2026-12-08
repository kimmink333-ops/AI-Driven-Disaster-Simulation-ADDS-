import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export function createActors(g){const {person,box,mesh}=g;const player=person(-3,38,0x9ba84d);box(.57,.09,.32,0xd6ddd3,0,1.05,0,player.b);mesh(new T.SphereGeometry(.21,12,8,0,Math.PI*2,0,Math.PI/2),0xe4e6de,0,1.69,0,player.b);person(-5,28,0xb88c35);person(13,7,0xb88c35);const patients=[person(14,3,0x627e91,true),person(-4,-19,0x9b7968,true)];
return {player,patients};}
