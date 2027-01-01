// The winged hardtop of 1969, redrawn on the shell of roadpony69.js and set as low as the casting stands, with red lines in its tyres. (Its first
// mesh stays in road08i.js for the convention car that is made from it.) No badges.
import {parts26} from './road26f.js?v=4';
import {shapeP69,partsP69,bayP69,sink} from './roadpony69.js?v=1';
import {WHEELS08I} from './road08i.js?v=4';
import {rings} from './road100-trim.js?v=1';
const LOW=-.050;
export const pack={
 shapes:{bird69:sink(shapeP69,LOW)},
 wheels:{bird69:WHEELS08I.bird69},
 features:kit=>{const tools=parts26(kit);return {bird69:ctx=>{partsP69({h:LOW})(ctx,kit);rings(ctx,kit,tools);if(ctx.far)return;const y=.750+LOW;tools.tag(ctx,y,ctx.stern(0,y)[2]+.006,1,'BIRD 69',[.012,.012,.013],[.86,.86,.82],.270,.110);}};},
 openers:(kit,api)=>({bird69:bayP69(kit,api,LOW)}),
};
