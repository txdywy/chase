// Original US apple-green Tri-Baby 6424 from 1970. Same casting family's
// hand-drawn cross sections, but period five-spoke redlines, original clear
// glass and light molded seats, no modern mirrors/lights/plate, true rear
// clamshell over three vertical zinc turbines and US green body extension.
import{SHAPES09K,WHEELS09K,features09k}from'./road09k.js?v=2';import{clubTools}from'./roadclub.js?v=5';import{parts26}from'./road26f.js?v=4';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing}from'./road21forms.js?v=1';
const key='vintage-6424-us-applegreen',base=SHAPES09K.tribaby;
const S={...base,eliteCompactLOD:true,cabin:{...base.cabin,glassTint:null,periodSeat:true},trimming:['#e5ddc1','#cfc5a9',true]};
const W={...WHEELS09K.tribaby,count:5,width:.041,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.42,2],cap:'#d7d8d0',tone:'#c5c6c1'};
const cast=lin('#c1c3bc'),dark=lin('#555753'),clear=lin('#b6b9b1');
function features(kit){const old=features09k(kit).tribaby,{C,grid,range}=kit,{shop}=clubTools(kit);return{[key]:ctx=>{
 const{g,G,hi,close,hero,far,paint,PAINT,bonnet,stern,dz}=ctx,first=g.n;old(ctx);const[a,b]=ctx.frame;
 // Original rear body lid moves around its actual front edge. Mark only
 // the physical cover, not the chassis or three fixed original turbines.
 if(hero)for(let i=a;i<b;i++){let k=i*STRIDE;g.v[k+13]=0;g.v[k+14]=1.04;g.v[k+15]=G.z0+2.40;g.v[k+16]=7.5;}
 // Remove the modern retool's fabricated plate and mirrors. Original
 // closed grille and unpainted cast zinc lower rear panel stay intact.
 // The donor bay's rear partition reaches the floor at .420. Remove
 // its lower vertices too, or the remaining triangles bisect all three ducts.
 const rearWall=(d,x,y)=>d>3.76&&d<3.79&&x<.54&&y>=.419;
 const keep=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]),y=g.v[k+1];const body=g.v[k+9]===K.COLOR&&paint.every((c,h)=>Math.abs(c-g.v[k+6+h])<1e-6),darkBed=g.v[k+9]===K.RUBBER||g.v[k+9]===K.COLOR&&[0,1,2].every(h=>g.v[k+6+h]<.10);return (j>=first&&((x>.770&&d>1.35&&d<1.66&&y>.830)||(j>=a&&x<.145&&d>3.975&&y>.558&&y<.666)))||(j<first&&g.v[k+16]===0&&((body&&((d>2.320+.12*Math.max(0,Math.min(1,(1.10-y)/.55))&&y>.545)||(d>3.15&&y>.435&&x>.49)||(d<.56&&x>.50&&y<.452)))||(darkBed&&d>2.60&&x<.54&&(y>.443||rearWall(d,x,y)))));}))continue;keep.push(...q);}g.i=keep;
 const map=new Map(),verts=[],ix=[];for(const j of g.i){let n=map.get(j);if(n===undefined){n=verts.length/STRIDE;map.set(j,n);for(let k=0;k<STRIDE;k++)verts.push(g.v[j*STRIDE+k]);}ix.push(n);}g.v=verts;g.i=ix;g.n=verts.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){if(g.v[k+9]===K.LIGHT){for(let j=0;j<3;j++)g.v[k+6+j]=cast[j];g.v[k+9]=K.METAL;g.v[k+10]=.37;g.v[k+11]=.70;g.v[k+12]=.25;}if(g.v[k+9]===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=clear[j];g.v[k+11]=.54;}}
 const pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,{box,rod,drum}=shop(ctx),mat=C(.39,.65,.23);
 // Original US version has the green casting extension beneath the rear
 // hatch, a short body-colored strip immediately ahead of the base bumper.
 facing(g,grid)(range(pick(30,18,10,5),u=>{const x=-.78+1.56*u;return[stern(x,.483,.022),stern(x,.517,.020),stern(x,.541,.009)];}),paint,PAINT,[0,0,1]);
 // Rebuild the thin fixed US extension with a smooth straight shoulder
 // below the moving rear wheel arch, rather than leftover clipped teeth.
 ctx.twin(()=>facing(g,grid)(range(pick(18,12,7,4),u=>{const d=3.78+.247*u,top=.535-.024*(1-u);return[ctx.side(d,.432,.007),ctx.side(d,top,.011)];}),paint,PAINT,[1,0,0]));
 // The exposed original one-piece cast engine is not a modern V12 with
 // colored wiring. Three vertical turbine crowns and broad finned channels.
 if(hi){box(0,.685,2.57,1.13,.356,.043,cast,mat);g.loft([[2.59,.82,.431,.535],[2.68,.84,.431,.55],[2.75,1.02,.426,.61],[3.56,1.02,.426,.58],[3.78,.94,.43,.54],[3.94,.83,.43,.52]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:pick(24,16,10,6),sub:1,c:cast,m:kit.METAL});
  for(const x of[-.27,0,.27]){
   // Three individual castings in relief on one fixed zinc bed. Leave a
   // narrow valley between them and round the far ends into the tail shelf.
   const housing=[[2.87,.155,.56,.624],[2.95,.237,.55,.671],[3.03,.252,.54,.677],
    [3.29,.250,.53,.660],[3.58,.241,.51,.639],[3.74,.225,.49,.626],
    [3.81,.204,.48,.616],[3.86,.153,.478,.601],[3.885,.080,.48,.577]];
   g.loft(housing.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:2.65})),
    {seg:pick(24,16,8),sub:1,c:cast,m:mat});
   const n=pick(36,24,12);
   drum([x,.626,2.84],'y',[[.105,-.030],[.119,-.010],[.117,.057],[.108,.080],
    [.104,.098],[.095,.110],[.081,.115],[.070,.112],[.064,.105],[.061,.087]],cast,mat,n);
   drum([x,.626,2.84],'y',[[.061,.087],[.053,.082],[.001,.082]],dark,C(.54,.3,.10),n);
   for(const s of [-1,1]){
    rod([[x+s*.064,.646,2.925],[x+s*.071,.662,3.035],[x+s*.070,.643,3.29],
     [x+s*.064,.624,3.58],[x+s*.057,.610,3.75],[x+s*.047,.593,3.819]],
     .016,cast,mat,pick(12,8,5));
   }
   drum([x,.54,3.867],'z',[[.061,-.026],[.070,.011],[.068,.036],[.060,.046],
    [.049,.046],[.042,.040],[.039,.027],[.001,.027]],cast,mat,pick(24,16,8));
  }
  box(0,.485,3.94,.88,.082,.12,cast,kit.METAL);
 }
 if(!hi){const{hoop}=parts26(kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop({...ctx,hi:true},k,[[r-.019,.003],[r-.035,.003]],[.72,.016,.020],kit.enamel,10);}}
}};}
export const pack={shapes:{[key]:S},wheels:{[key]:W},features,openers:()=>({[key]:()=>{}})};
