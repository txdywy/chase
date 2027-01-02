// Original US 1970 Mighty Maverick 6414: light green Spectraflame,
// wide painted white roof stripe, original body-color power bulge,
// blacked-out nose, orange printed tail marks, integral black wing,
// zinc side pipes and a real rear-hinged hood over molded cast engine.
import{SHAPES12N,WHEELS12N,features12n}from'./road12n.js?v=6';import{coupeBay}from'./road13.js?v=5';import{parts26}from'./road26f.js?v=4';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
const key='vintage-6414-us-lightgreen',base=SHAPES12N.mightymav,{cap:_cap,...C0}=base.cabin;
const S={...base,eliteCompactLOD:true,cabin:{...C0,periodSeat:true,sideOpen:true,glassTint:null},trimming:['#17181b','#24262b',true]};
const W={...WHEELS12N.mightymav,count:5,width:.040,lip:.028,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.44,2],tone:'#c5c7c0',cap:'#d7d8d1'};
const white=lin('#f2efe4'),charcoal=lin('#1a1c1b'),orange=lin('#d4662c'),cast=lin('#c7c9c2'),clear=lin('#b6b9b2');
function tidy(ctx,kit){const{g,G,hero,paint,PAINT}=ctx,keep=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]),y=g.v[k+1],f=Math.floor(g.v[k+16]+1e-5),a=g.v.slice(k+6,k+9);return (f===0&&((x>.79&&d>1.60&&d<1.83&&y>.834)||(x<.137&&d>4.30&&y>.605&&y<.705&&([[.012,.012,.013],[.86,.86,.84]].some(c=>c.every((v,j)=>Math.abs(v-a[j])<1e-5))))||(x>.78&&d>1.19&&d<3.02&&y>.145&&y<.245)))||((f===1||f===2)&&[.82,.82,.80].every((c,h)=>Math.abs(c-a[h])<1e-5));}))continue;keep.push(...q);}g.i=keep;
 const map=new Map(),verts=[],ix=[];for(const j of g.i){let n=map.get(j);if(n===undefined){n=verts.length/STRIDE;map.set(j,n);for(let k=0;k<STRIDE;k++)verts.push(g.v[j*STRIDE+k]);}ix.push(n);}g.v=verts;g.i=ix;g.n=verts.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]),y=g.v[k+1],f=Math.floor(g.v[k+16]+1e-5),a=g.v.slice(k+6,k+9);if(g.v[k+9]===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=clear[j];g.v[k+11]=.48;}
  if(g.v[k+9]===K.LIGHT||g.v[k+9]===K.LENS){const c=d<.25?charcoal:orange;for(let j=0;j<3;j++)g.v[k+6+j]=c[j];g.v[k+9]=K.COLOR;g.v[k+10]=.47;g.v[k+11]=.02;g.v[k+12]=.22;}
  // Offset the original painted marks and trim over the plated panel.
  if(f===0&&d>4.27&&x>.34&&x<.77&&y>.588&&y<.738&&g.v[k+5]>.36&&(g.v[k+9]===K.COLOR||g.v[k+9]===K.METAL)&&![cast,paint].some(c=>c.every((q,j)=>Math.abs(q-g.v[k+6+j])<1e-5))){for(let j=0;j<3;j++)g.v[k+j]+=g.v[k+3+j]*.018;}
  // US original headlights are blacked out; keep the surrounding zinc.
  if(f===0&&d<.22&&Math.hypot(x-.668,y-.604)<.100&&g.v[k+9]===K.METAL){for(let j=0;j<3;j++)g.v[k+6+j]=charcoal[j];g.v[k+9]=K.COLOR;g.v[k+10]=.58;g.v[k+11]=.03;g.v[k+12]=.16;}
  // The original power bulge is body colored, not a separate black RLC
  // hood treatment. Its tiny black intake mouth remains dark.
  if((f===0||f===7)&&d>.34&&d<1.10&&y>.75&&x<.255&&[.008,.009,.011].every((q,j)=>Math.abs(a[j]-q)<1e-5)&&!(d<.374&&g.v[k+5]<-.40)){for(let j=0;j<3;j++)g.v[k+6+j]=paint[j];for(let j=0;j<4;j++)g.v[k+9+j]=PAINT[j];}
  // Original V8 beneath the working lid was one cast zinc piece. Remove
  // the donor retool's painted valve covers, red terminals and dark wires
  // only inside the engine aperture, leaving body paint around its edge.
  if(hero&&f===0&&d>.34&&d<1.33&&y>.46&&x<.43&&[K.COLOR,K.RUBBER,K.METAL].includes(g.v[k+9])){for(let j=0;j<3;j++)g.v[k+6+j]=cast[j];g.v[k+9]=K.METAL;g.v[k+10]=.37;g.v[k+11]=.67;g.v[k+12]=.24;}
 }
}
// The moulded blade rolls over at the leading edge. Both swept supports
// terminate inside it, including at the high trailing edge.
function originalWing(ctx,kit,start){
 const {g,G,dz,hero,close,hi}=ctx,jet=[.008,.009,.011],finish=kit.C(.26,.04,.58);
 const keep=g.i.slice(0,start);
 for(let i=start;i<g.i.length;i+=3){
  const tri=g.i.slice(i,i+3);
  if(!tri.every(j=>{
   const k=j*STRIDE;
   return g.v[k+2]-G.z0>3.90&&g.v[k+1]>.94&&jet.every((c,h)=>Math.abs(g.v[k+6+h]-c)<1e-6);
  }))keep.push(...tri);
 }
 g.i=keep;
 const blade=hi?[[4.150,1.246,1.293,1.302],[4.154,1.264,1.286,1.313],
  [4.168,1.278,1.282,1.322],[4.204,1.28,1.284,1.329],[4.30,1.28,1.295,1.342],
  [4.470,1.28,1.314,1.362],[4.522,1.278,1.321,1.366],[4.541,1.266,1.327,1.361],
  [4.548,1.248,1.338,1.351]]:[[4.15,1.26,1.287,1.317],[4.30,1.28,1.295,1.342],[4.54,1.26,1.325,1.364]];
 g.loft(blade.map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:12})),
  {seg:hero?48:close?32:hi?20:12,sub:1,c:jet,m:finish});
 const stations=[[.928,3.93,4.32,.054],[.967,3.956,4.337,.043],
  [1.02,4.046,4.385,.036],[1.09,4.125,4.425,.034],[1.16,4.174,4.456,.033],
  [1.24,4.209,4.486,.032],[1.309,4.226,4.502,.033],[1.337,4.37,4.504,.036]];
 for(const x of [-.56,.56]){
  const first=g.n;
  // Loft along the height axis, rotating positions and normals together.
  g.loft(stations.map(([y,a,b,w])=>({x,z:y,w,bot:-b,top:-a,e:5})),
   {seg:hero?24:close?16:hi?12:8,sub:1,c:jet,m:finish});
  for(let j=first;j<g.n;j++){
   const k=j*STRIDE,v=g.v;
   [v[k+1],v[k+2]]=[v[k+2],dz(-v[k+1])];
   [v[k+4],v[k+5]]=[v[k+5],-v[k+4]];
  }
 }
}
function features(kit){const donor=features12n(kit).mightymav,{C,grid,range}=kit,mat=C(.51,.03,.24);return{[key]:ctx=>{
 const{g,G,hero,close,hi,screen,dz,stern,blob,twin}=ctx,start=g.i.length;donor(ctx);originalWing(ctx,kit,start);
 // US 6414: the original plated tail panel spans the entire rear, with
 // narrow orange outer markings on top of it, not the modern painted
 // fascia and fictional registration plate of the 2012 release.
 twin(()=>blob(stern,[[0,.535,.778],[.65,.535,.778],[.765,.546,.765],[.80,.581,.730]],cast,kit.CHROME,.018,{n:hero?32:close?18:9,across:hero?7:4,r0:0,r1:.020,rim:hi?[.005,cast,kit.CHROME,.020]:null}));
 // Small cast lock detail in the original central tail panel.
 blob(stern,[[-.029,.626,.682],[-.021,.621,.687],[.021,.621,.687],[.029,.626,.682]],lin('#51564e'),kit.C(.37,.48,.21),.026,{n:10,across:3,r0:.012,r1:.012});

 // Original US wide painted white racing stripe on the body-color roof.
 for(const s of[-1,1])grid(g,range(hero?34:close?19:hi?10:5,u=>[0,.285].map(w=>{const p=screen(1,u,w);return[s*p[0],p[1]+.009,p[2]];})),white,mat,s<0);
 if(!hero)tidy(ctx,kit);
 // Original five-spoke medium/large redlines: no retool tyre words.
 const{hoop}=parts26(kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.020,.001],[r-.022,.004],[r-.036,.004],[r-.038,.001]]:[[r-.022,.003],[r-.036,.003]],[.72,.016,.020],kit.enamel,hi?undefined:10);}
}};}
function addPipes(ctx,kit){const{g,dz,hi,close,hero}=ctx;kit.pair(g,()=>g.loft([[1.22,.082,.202,.239],[1.31,.126,.192,.271],[1.51,.134,.190,.278],[2.75,.134,.190,.278],[2.94,.117,.196,.265],[3.02,.067,.210,.245]].map(([d,w,bot,top])=>({x:.856,z:dz(d),w,bot,top,e:5})),{seg:hero?18:close?12:hi?8:5,sub:1,c:cast,m:kit.METAL}));}
// Add the real original flat zinc rocker pipe after cleanup, and retain
// the proven rear-hinged hood mechanism from the exact casting family.
export const pack={shapes:{[key]:S},wheels:{[key]:W},features:kit=>{const f=features(kit)[key];return{[key]:ctx=>{f(ctx);if(!ctx.hero)addPipes(ctx,kit);}};},openers:(kit,api)=>({[key]:(ctx,parts)=>{coupeBay(kit,api,{LID:1.410,EDGE:d=>.630+.060*Math.max(0,Math.min(1,d/1.3)),half:.630,high:.890,lip:9,D:.010,Y:-.135,start:.076,shelf:.010,also:(x,y,d,ctx)=>d>.350&&d<1.075&&Math.abs(x)<.24&&y>ctx.bonnet(d,x)[1]-.020})(ctx,parts);tidy(ctx,kit);addPipes(ctx,kit);}})};
