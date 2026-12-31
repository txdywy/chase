// HHB82, 2021 Gucci 100 collaboration. Same documented '82 Cadillac Seville
// tooling as the red NFT HPM56, but independent physical white finish, bright
// chrome trim, wire-spoke whitewalls, black interior and non-opening sunroof.
import {shapes,wheels,features} from './roadnft-s4.js?v=3';
import {donorPack} from './road100-donor.js?v=2';
import {clubTools} from './roadclub.js?v=5';import {lin,STRIDE} from './mesh.js?v=5';
import {mix} from './road100-trim.js?v=1';import {parts26} from './road26f.js?v=3';
const key='designer-hhb82',base='nft-hpm56';
const oldGold=lin('#f2be4f'),wine=lin('#81142a'),silver=lin('#d7d9db'),edge=lin('#aeb0ae'),black=lin('#222428'),white=lin('#f6f4ed'),ochre=lin('#b4974c'),green=lin('#1c503c'),red=lin('#a81c2a');
const wheel={count:12,lace:1,width:.008,lip:.019,twist:.04,dish:.015,polished:true,bright:true,hub:true,taper:[1.6,1,1,1.4],caliper:'#252628',tone:'#e2e4e6',cap:'#e6e8ea',wall:undefined,holes:undefined};
const pack0={shapes,wheels,features,openers:()=>({})};
const drop=(p,c)=>{const goldMatch=oldGold.every((v,j)=>Math.abs(c[j]-v)<1e-5),wineMatch=wine.every((v,j)=>Math.abs(c[j]-v)<1e-5);// Replace the donor grille ribs and trunk runners before plating.
 if(goldMatch&&p.every(([x,y,d])=>x<.371&&y>.43&&y<.855&&d<.11))return true;
 if(wineMatch&&p.every(([x,y,d])=>d>4.63&&x>.18&&x<.27))return true;
 return (goldMatch||wineMatch)&&p.every(([x,y,d])=>x<.12&&d>4.38&&d<4.59&&y>.63)||wineMatch&&p.every(([x,y,d])=>d>4.15&&y>.64);};
const after=(ctx,kit,tools,first)=>{
 const{g,G,dz,hi,close,hero,paint,PAINT,screen,side,bonnet,prow,stern,twin,line,rail,pane}=ctx,{range,grid,CHROME,METAL,GLASS,LENS,C}=kit;
 const satin=C(.43,.04,.34),plated=C(.16,.95,.42),glass=C(.18,.05,.8);
 // The NFT edition's gold trim and red wine painted trim are not part of HHB82.
 // Recoat only those source feature triangles, keeping chrome bezels, tail lamps
 // and the independently shaped bustle-back panels exactly in place.
 for(let i=first*STRIDE;i<g.v.length;i+=STRIDE){const c=g.v.slice(i+6,i+9);
  if(oldGold.every((v,j)=>Math.abs(c[j]-v)<1e-5)){for(let j=0;j<3;j++)g.v[i+6+j]=silver[j];for(let j=0;j<4;j++)g.v[i+9+j]=CHROME[j];}
  else if(wine.every((v,j)=>Math.abs(c[j]-v)<1e-5)){for(let j=0;j<3;j++)g.v[i+6+j]=edge[j];for(let j=0;j<4;j++)g.v[i+9+j]=METAL[j];}
 }
 // HHB82's tall full-height grille is a series of closely spaced vertical
 // flutes. The NFT tooling's conspicuous horizontal bars are covered by
 // the exact silver fluted face; a dark backing shows between each rib.
 grid(g,range(hi?14:6,u=>range(hi?16:7,v=>prow(mix(-.368,.368,v),mix(.443,.842,u),.037))),black,satin,false);
 for(let j=0;j<(close?27:12);j++){const x=mix(-.353,.353,j/(close?26:11));line(prow,[[x,.448],[x,.835]],close?.0085:.013,silver,CHROME,.041);}
 if(close){
  for(const y of [.461,.632,.827])line(prow,[[-.358,y],[0,y],[.358,y]],.004,edge,METAL,.042);
  twin(()=>{
   line(bonnet,[[.15,.604],[.6,.613],[1.26,.632],[1.595,.661]],.004,edge,METAL,.009);
   line(side,[[3.55,.882],[3.662,.903],[3.921,.918],[4.111,.898],[4.37,.821],[4.658,.693],[4.948,.55]],.006,silver,CHROME,.014);
  });
 }
 // The stock lid has a centered inset dark rectangular sunroof, not a movable
 // mechanism. Its dark glazing and narrow bright moulding are surface-matched.
 const sun=(u,v,l=0)=>{const z=mix(.25,.53,u),x=mix(-.61,.61,v),p=screen(1,z,Math.abs(x));return[p[0]*Math.sign(x),p[1]+.003+l,p[2]];};
 grid(g,range(hi?13:5,u=>range(hi?16:7,v=>sun(u,v))),lin('#171c20'),GLASS,false);
 if(hi){
  const n=close?16:3;
  const edge=[...range(n,t=>sun(0,t,.005)),...range(n,t=>sun(t,1,.005)).slice(1),
   ...range(n,t=>sun(1,1-t,.005)).slice(1),...range(n,t=>sun(1-t,0,.005)).slice(1)];
  g.tube(edge,.009,.009,{sides:close?6:4,c:silver,m:CHROME});
 }
 // RR wire-spoke whitewalls and thin ochre ring, matching the original toy.
 if(hi)for(const k of [0,1]){const r=k?G.rR:G.rF;tools.hoop(ctx,k,[[r-.025,.001],[r-.027,.004],[r-.064,.004],[r-.066,.001]],[.95,.93,.87],kit.enamel);tools.hoop(ctx,k,[[r-.068,.001],[r-.069,.005],[r-.075,.005],[r-.076,.001]],ochre,kit.enamel);}
 // Fine real gold piping moulded at the seat edges and chrome side-window trim.
 if(close){const{shop}=clubTools(kit),{rod}=shop(ctx);twin(()=>{for(const x of [.19,.54])rod([[x,.84,2.35],[x,.89,2.52],[x,.97,2.65],[x,1.11,2.73]],.007,ochre,satin,8);});}
 if(close)twin(()=>{
  const trim=(path,r,c=silver,m=CHROME)=>g.tube(path.map(([d,y])=>{
   const h=Math.min(y,rail(d)[1]-.006),p=pane(d,h);
   return [p[0]+.012,h,dz(d)];
  }),r,r,{sides:hero?8:5,c,m});
  // A bright edge down each side of the B-post and both edges of the fixed quarter light.
  for(const [foot,head] of [[2.674,2.742],[2.777,2.845],[3.389,3.273],[3.464,3.348],[3.705,3.474]]){
   trim([[foot,.985],[(foot+head)/2,1.147],[head,1.31]],.012);
  }
  trim([[1.78,.991],[2.36,.987],[2.74,.987],[3.419,.987],[3.705,.993]],.011);
  trim([[1.797,1.009],[2.245,1.305],[2.304,1.322],[2.812,1.323],[3.431,1.314]],.01);
  const crest=pane(3.786,1.174);
  g.lathe([crest[0]+.021,1.174,dz(3.786)],[[.054,-.009],[.052,.004],[.043,.01],[.001,.012]],{axis:'x',segs:hero?20:10,c:ochre,m:plated});
  // Chrome luggage runners follow the break in the rear deck.
  const runner=range(19,u=>bonnet(mix(4.17,5.098,u),mix(.423,.412,u),.013));
  g.tube(runner,.021,.009,{sides:6,c:silver,m:CHROME});
 });
 // Number-plate surrounds and lettering are physical white/gold plates.
 const {letters}=clubTools(kit);
 for(const [f,y,l,dir] of [[prow,.319,.045,-1],[stern,.492,.019,1]]){
  grid(g,range(hi?12:5,u=>range(hi?7:3,v=>f(mix(-.156,.156,u),mix(y-.073,y+.073,v),l))),ochre,plated,true);
  grid(g,range(hi?12:5,u=>range(hi?7:3,v=>f(mix(-.145,.145,u),mix(y-.063,y+.063,v),l+.008))),white,satin,true);
  letters(g,(x,y,o)=>f(dir*x,y,o+l+.013),'GUCCI',0,y,.255,.061,black,satin,{pen:.14});
 }
 // Original low white rocker, fine green/red two-line accent and chrome trim.
 twin(()=>{const F=G.S.front,Z=F+G.WB,fr=G.rF+.075,rr=G.rR+.075;
  for(const [a,b] of [[.13,F-fr],[F+fr,Z-rr],[Z+rr,5.06]])if(b>a){const n=Math.max(3,Math.ceil((b-a)*(close?7:3)));
   for(const [c,y,w] of [[green,.347,.009],[red,.367,.012]])line(side,range(n,u=>[mix(a,b,u),y]),w,c,satin,.022);
  }
 });
};
// Keep the shared NFT tooling untouched. This edition has a shorter
// horizontal trunk shelf, steep tail face and a framed third side light.
const shape={
 eliteCompactLOD:true,elitePrecisionLOD:true,thin:true,fan:20,columns:15,
 body:[...shapes[base].body.filter(([d])=>d<3.92),
  [3.92,.985,.956,.91],[4.13,.984,.939,.91],[4.31,.961,.917,.909],[4.39,.94,.893,.905],
  [4.465,.888,.843,.901],[4.65,.738,.733,.898],[4.83,.607,.633,.892],[4.98,.588,.605,.887],[5.19,.574,.586,.873]],
 roof:[[1.61,.988],[1.82,1.131],[2.036,1.278],[2.224,1.386],[2.32,1.411],[2.63,1.415],[3.29,1.413],[3.56,1.404],[3.662,1.381],[3.79,1.30],[4.131,.976]],
 trimming:['#222527','#242628',true],
 cabin:{a:1.595,b:2.237,c:3.615,d:4.13,base:.79,roof:.733,door:2.726,quarter:3.726,crown:.019,round:.047,
  glassTint:'#393b43',chrome:true,low:.08,roofHole:[.25,.53,.61],separateGlazing:{inset:.014,lip:.004},
  sidePaintBelow:true,sidePillars:[[2.674,2.777],[3.389,3.464]],pillarSlants:[[2.726,.068,.38],[3.43,-.116,.38],[3.726,-.215,.222]],
  sideProfile:[[1.756,.995,.995],[1.825,.996,1.05],[2.221,.996,1.299],[2.276,.996,1.322],[2.731,.996,1.324],[3.387,.996,1.316],[3.623,.998,1.308],[3.704,1.001,1.28],[3.726,1.003,1.004]]}
};
export const pack=donorPack([{pack:pack0,car:base,shape,wheel,drop,after,cars:{[key]:{}}}]);
