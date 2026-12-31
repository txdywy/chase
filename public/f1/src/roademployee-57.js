// 1989 Employee Holiday '57 Chevy, the original 1984 blackwall casting.
// HCN D1 white and D2 chrome are distinct original physical releases on the
// same metal tool; this is not the low stock 1957 RLC or a later gasser retool.
// The hardtop of 1957 on the shell of roadrlc-tri.js (its fins, the wedge let into the hind wing, hooded lamps, a wide mouth in a loop of plate),
// here with red glass, a hole in the lid and the plated engine that stands in it.
import {trifive,wedge57} from './roadrlc-tri.js?v=5';
import {donorPack} from './road100-donor.js?v=2';
import {five} from './road100-trim.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const wheel={...five,count:5,width:.039,tone:'#c4c5c4',cap:'#aaa9a9',lip:.023,dish:.025,taper:[1.35,.9,1.0,1.47],bright:true,polished:true,caliper:'#3a3838',hub:true};
const x57=trifive('x57',{year:57,up:.015,rake:-.012,r:[.398,.424],wheel,trimming:['#54292d','#341f23'],trim:wedge57});
// Hood cutout and permanently exposed chrome engine. No fictional opening
// feature: the eight individual short chrome velocity stacks are molded.
const engine=(ctx,kit)=>{
 const {twin,hero,close,hi,bonnet}=ctx,{C,CHROME,steel}=kit,{box,rod,drum}=clubTools(kit).shop(ctx),silver=[[.72,.73,.74],C(.24,.62,.62)],y=bonnet(.90,0)[1],n=hero?20:close?13:hi?8:6;
 box(0,y-.140,.900,.54,.32,.57,steel,CHROME);box(0,y+.053,.900,.59,.09,.67,...silver);
 twin(()=>{for(let j=0;j<4;j++){const d=.700+j*.132;drum([.151,y+.099,d],'y',[[.048,-.025],[.048,.132],[.065,.155],[.065,.176],[.054,.176],[.040,.136]],steel,CHROME,n);if(hi)rod([[.24,y,d],[.32,y-.05,d],[.36,y-.10,d+.035]],.019,...silver,8);}});
};
export const pack=donorPack([{pack:x57,car:'x57',after:engine,shape:{sidewall:[.004,.018],columns:12,lid:{start:.570,end:1.240,half:()=>.300,open:.62},cabin:{glassTint:'#b42c36'}},cars:{'employee-1989-57chevy-d1':{},'employee-1989-57chevy-d2':{}}}]);
