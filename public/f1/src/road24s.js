// The 1969 coupe under a white roof, redrawn on the shell of roadpony69.js and set as low as the casting stands. (Its first mesh stays in
// road24b.js for the convention cars and the drag cars that are made from it.) No badges.
import {parts26} from './road26f.js?v=4';
import {shapeC69,partsC69,bayC69,sink} from './roadpony69.js?v=1';
import {WHEELS24B} from './road24b.js?v=3';
const LOW=-.040,S=sink(shapeC69,LOW);
export const pack={
 shapes:{ss69:{...S,cabin:{...S.cabin,paint:'#ece9e3'},trimming:['#d9ccb6','#b7a88f',true]}},
 wheels:{ss69:WHEELS24B.ss69},
 features:kit=>{const {tag}=parts26(kit),{lin}=kit;return {ss69:ctx=>{partsC69({h:LOW,chin:true})(ctx,kit);if(ctx.far)return;
  const y=.392+LOW,z=ctx.stern(0,y)[2];ctx.g.box(0,y,z-.004,.350,.150,.016,kit.tint(ctx.paint,.35),ctx.PAINT);tag(ctx,y,z+.012,1,'CHASE 69',[.012,.012,.013],[.92,.66,.06],.290,.120);void lin;}};},
 openers:(kit,api)=>({ss69:bayC69(kit,api,LOW)}),
};
