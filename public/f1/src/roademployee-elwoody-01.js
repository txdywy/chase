// 2001 Mattel Christmas gift, Elwoody. Independent physical edition, not
// the orange/white 2002 boxed 54509. Period casting photographed from all
// directions; the employee car has plated gold hood, roof and tailgate.
import {pack as donor} from './road100-mid-a.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
const key='employee-2001-54509',old='hundred-54509',base=donor.shapes[old],gold='#c4a557';
const shape={...base,front:.94,length:5.47,body:[
 [0,.64,.64,.83],[.07,.71,.73,.90],[.25,.77,.82,.94],[.58,.83,.88,.96],[.94,.86,.92,.96],
 [1.31,.89,.94,.95],[1.72,.90,.95,.94],[2.16,.91,.94,.94],[2.62,.89,.94,.95],[3.17,.86,.94,.97],[3.73,.83,.94,.98],
 [4.18,.79,.96,.98],[4.48,.75,.95,.97],[4.78,.70,.94,.94],[5.10,.65,.91,.90],[5.40,.61,.85,.85],[5.47,.57,.78,.82]],
 roof:[[1.84,.95],[2.02,1.15],[2.17,1.31],[2.31,1.39],[2.50,1.43],[3.19,1.43],[3.68,1.41],[4.02,1.37],[4.21,1.30],[4.38,1.12],[4.55,.82]],
 cabin:{...base.cabin,a:1.77,b:2.31,c:4.17,d:4.54,door:3.08,quarter:3.88,paint:gold,cap:gold,plated:true,chrome:true,margin:[.90,.84]},
 lid:{start:.135,end:1.68,half:d=>.48+.15*Math.min(1,d/.58),c:gold,m:[.14,.90,.50]},
 trimming:['#f4eee0','#f4eee0',true],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.025*Math.exp(-Math.pow(x/.33,2))*Math.min(1,d/.16)*Math.max(0,Math.min(1,(1.75-d)/.29));},
 hem:(d,o)=>d>3.50&&d<4.66?.16:Math.max(.16,o),floor:()=>.16
};
const goldTone={...donor.wheels[old],count:12,holes:[.083,.009,1],wall:undefined,tone:'#b69b50',cap:'#d0b46d',dish:.012,width:.020};
const GOLD=lin(gold);
const features=kit=>({[key]:(ctx)=>{
 const {g,G,hi,hero,twin,dz,paint,PAINT,bonnet,side,prow,stern,line,blob}=ctx;
 const {shop}=clubTools(kit),{rod,box,lamp,drum}=shop(ctx),{C,CHROME,METAL,LENS,LIGHT,grid,range,tint}=kit;
 const chrome=lin('#c7c7c4'),fin=lin('#ab172d'),red=lin('#c92632'),black=lin('#151519'),ice=lin('#ebede6'),satin=C(.46,.05,.22),grille=C(.75,.05,.16);
 blob(prow,[[-.01,.29,.58],[.24,.29,.63],[.52,.30,.64],[.68,.34,.60]],black,grille,.020,{n:hi?20:10,across:4,r0:0,r1:.018,rim:[.018,chrome,CHROME,.015]});
 // Original custom Buick grille with deep individual chromed teeth.
 for(let j=-10;j<=10;j++){if(!hi&&j%2)continue;const x=j*.059;
  line(prow,[[x,.29],[x,.60-.11*(x/.63)**2]],.018,chrome,CHROME,.046);}
 twin(()=>{
  lamp([.72,.738,.17],[.05,0,-1],.082,{c:ice,m:LENS,out:.018,bucket:.026});
  // Separate chrome lower wrap, as depicted in the 2002 sibling and
  // original 2001 card. It must surround the real vertical teeth.
  const bumper=[[-.015,.09],[.014,.10],[.048,.075],[.074,.027],[.078,.004]];
  grid(g,range(hi?24:10,t=>bumper.map(([dy,l])=>prow(.81*t,.245+dy,l))),chrome,CHROME,true);
  // Deep wraparound fin horns; original two horizontal bullet lamps per side.
  const rows=[[3.28,.10,.82,.90],[3.72,.15,.83,.94],[4.15,.17,.84,1.005],[4.53,.19,.80,1.025],[4.92,.16,.72,1.00],[5.24,.12,.67,.93],[5.48,.08,.66,.875],[5.58,.012,.78,.835]];
  g.loft(rows.map(([d,w,b,t])=>({x:.76,z:dz(d),w,bot:b,top:t,e:4})),{seg:hero?20:hi?12:8,sub:1,c:paint,m:PAINT});
  for(const [y,d] of [[.83,5.48],[.67,5.38]]){
    rod([[.78,y,d-.16],[.78,y,d+.018]],.061,chrome,CHROME,hi?12:6);
    g.loft([{x:.78,z:dz(d+.012),w:.112,bot:y-.052,top:y+.052,e:3},{x:.78,z:dz(d+.10),w:.075,bot:y-.035,top:y+.035,e:3},{x:.78,z:dz(d+.16),w:.004,bot:y-.002,top:y+.002,e:3}],{seg:hi?14:8,sub:1,c:red,m:LIGHT});
  }
  line(stern,[[.08,.24],[.61,.25],[.80,.30]],.045,chrome,CHROME,.027,true);
  if(hi){
   line(side,[[1.82,.88],[1.87,.42],[3.30,.42],[3.36,.88]],.007,tint(paint,.25),satin,.012,true);
   line(side,[[3.03,.85],[3.17,.85]],.014,chrome,CHROME,.025);
   const arcs=[[.34,.57],[.79,.75],[1.35,.77],[1.91,.68],[2.41,.60],[2.92,.54],[3.37,.40]];
   line(side,arcs,.018,GOLD,CHROME,.026,true);
   line(side,[[.36,.25],[1.83,.24],[2.66,.25],[3.36,.28],[4.6,.27],[5.31,.26]],.017,chrome,CHROME,.018,true);
  }
 });
 // Actual gold central tailgate (not decorative wood or a substitute surfboard).
 for(let i=0;i<g.v.length;i+=STRIDE){const v=g.v,d=v[i+2]-G.z0,x=Math.abs(v[i]),y=v[i+1];
  if(v[i+16]===0&&v[i+9]===K.COLOR&&d>4.64&&x<.64&&y>.57&&(v[i+4]>.45||v[i+5]>.35)){
    for(let j=0;j<3;j++)v[i+6+j]=GOLD[j];v[i+10]=.14;v[i+11]=.90;v[i+12]=.5;
  }
 }
}});
const openers=(kit,api)=>({[key]:(ctx,parts)=>{
 const {g,bonnet,G}=ctx,{box,rod,drum,form}=api.tools(ctx),{C,CHROME,METAL,pair}=kit,edge=1.67,ey=bonnet(edge,0)[1],D=.79;
 const copper=lin('#c9aa65'),grey=lin('#777979'),black=lin('#242426'),red=lin('#b12e31'),m=C(.22,.65,.38);
 api.lid(ctx,parts,{outline:[[0,.135],[.49,.15],[.58,.38],[.64,1.44],[.62,edge],[0,edge]],hinge:[7,0,ey-.014,edge],floor:.315,narrow:.59,from:.20,depth:.055,lining:[copper,m],ribs:[[.015,[[.12,.34],[.48,.40],[.47,edge-.15],[.12,edge-.12]]]]});
 // Color the actual mobile lid as plated gold; leave the chassis, wings and
 // separately modeled motor fixed when it is raised.
 for(let i=0;i<g.v.length;i+=STRIDE){const v=g.v;if(v[i+16]>6.9&&v[i+16]<7.1&&v[i+9]===K.COLOR){for(let j=0;j<3;j++)v[i+6+j]=GOLD[j];v[i+10]=.14;v[i+11]=.90;v[i+12]=.5;}}
 box(0,.34,D,1.14,.05,1.28,black,C(.62,.08,.21));box(0,.465,D,.44,.27,.73,grey,METAL);
 pair(g,()=>{form(.24,[[D-.34,.17,.54,.62],[D-.28,.19,.58,.66],[D+.28,.19,.58,.66],[D+.35,.15,.54,.62]],copper,CHROME,{e:6,seg:16});for(let i=0;i<5;i++)rod([[.205+i*.024,.667,D-.25],[.205+i*.024,.667,D+.25]],.007,grey,METAL,5);
  for(let j=0;j<4;j++)rod([[.27,.55,D-.22+j*.14],[.42,.44,D-.23+j*.14],[.44,.35,D-.18+j*.14]],.017,grey,METAL,6);});
 box(0,.62,D,.29,.12,.46,red,C(.36,.18,.50));drum([0,.705,D],'y',[[.05,0],[.18,0],[.18,.027],[.165,.051],[.01,.051]],copper,CHROME,24);
 box(0,.51,.29,.83,.28,.065,black,C(.56,.06,.18));for(let i=-6;i<=6;i++)box(i*.057,.53,.251,.009,.21,.021,grey,METAL);
}});
export const pack={shapes:{[key]:shape},wheels:{[key]:{...goldTone,front:{...goldTone,front:undefined}}},features,openers};
