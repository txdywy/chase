// HHB82, 2021 Gucci 100 collaboration. Same documented '82 Cadillac Seville
// tooling as the red NFT HPM56, but independent physical white finish, bright
// chrome trim, wire-spoke whitewalls, black interior and non-opening sunroof.
import {shapes,wheels,features} from './roadnft-s4.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {clubTools} from './roadclub.js?v=5';import {lin,STRIDE} from './mesh.js?v=5';
import {mix} from './road100-trim.js?v=1';import {parts26} from './road26f.js?v=3';
const key='designer-hhb82',base='nft-hpm56';
const oldGold=lin('#f2be4f'),wine=lin('#81142a'),silver=lin('#d7d9db'),edge=lin('#aeb0ae'),black=lin('#222428'),white=lin('#f6f4ed'),ochre=lin('#b4974c'),green=lin('#1c503c'),red=lin('#a81c2a');
const wheel={count:16,width:.0100,lip:.024,twist:.04,dish:.015,polished:true,bright:true,hub:true,taper:[1.6,1,1,1.4],caliper:'#252628',tone:'#e2e4e6',cap:'#e6e8ea',wall:undefined,holes:undefined};
const pack0={shapes,wheels,features,openers:()=>({})};
const drop=(p,c)=>{const goldMatch=oldGold.every((v,j)=>Math.abs(c[j]-v)<1e-5),wineMatch=wine.every((v,j)=>Math.abs(c[j]-v)<1e-5);return (goldMatch||wineMatch)&&p.every(([x,y,d])=>x<.12&&d>4.38&&d<4.59&&y>.63)||wineMatch&&p.every(([x,y,d])=>d>4.15&&y>.64);};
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
 for(let j=0;j<(hi?27:12);j++){const x=mix(-.353,.353,j/(hi?26:11));line(prow,[[x,.448],[x,.835]],hi?.0085:.013,silver,CHROME,.041);}
 // The stock lid has a centered inset dark rectangular sunroof, not a movable
 // mechanism. Its dark glazing and narrow bright moulding are surface-matched.
 const sun=(u,v,l=0)=>{const z=mix(.25,.53,u),x=mix(-.61,.61,v),p=screen(1,z,Math.abs(x));return[p[0]*Math.sign(x),p[1]+.003+l,p[2]];};
 grid(g,range(hi?13:5,u=>range(hi?16:7,v=>sun(u,v))),lin('#171c20'),GLASS,false);
 if(hi){g.tube([[0,0],[0,1],[1,1],[1,0],[0,0]].map(([u,v])=>sun(u,v,.007)),.009,.009,{sides:6,c:silver,m:CHROME});}
 // RR wire-spoke whitewalls and thin ochre ring, matching the original toy.
 if(hi)for(const k of [0,1]){const r=k?G.rR:G.rF;tools.hoop(ctx,k,[[r-.025,.001],[r-.027,.004],[r-.064,.004],[r-.066,.001]],[.95,.93,.87],kit.enamel);tools.hoop(ctx,k,[[r-.068,.001],[r-.069,.005],[r-.075,.005],[r-.076,.001]],ochre,kit.enamel);}
 // Fine real gold piping moulded at the seat edges and chrome side-window trim.
 if(close){const{shop}=clubTools(kit),{rod}=shop(ctx);twin(()=>{for(const x of [.19,.54])rod([[x,.84,2.35],[x,.89,2.52],[x,.97,2.65],[x,1.11,2.73]],.007,ochre,satin,8);});}
 if(hi)twin(()=>{const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.005));return[q[0]+l,q[1],q[2]];};for(const d of [2.70,3.38])line(P,[[d,1.00],[d,rail(d)[1]-.02]],.009,silver,CHROME,.007);});
 // Number-plate surrounds and lettering are physical white/gold plates.
 const {letters}=clubTools(kit);
 for(const [f,y,l] of [[(x,y,o)=>prow(x,y,o),.319,.045],[(x,y,o)=>stern(x,y,o),.492,.019]]){
  grid(g,range(hi?12:5,u=>range(hi?7:3,v=>f(mix(-.156,.156,u),mix(y-.073,y+.073,v),l))),ochre,plated,true);
  grid(g,range(hi?12:5,u=>range(hi?7:3,v=>f(mix(-.145,.145,u),mix(y-.063,y+.063,v),l+.008))),white,satin,true);
  letters(g,(x,y,o)=>f(x,y,o+l+.013),'GUCCI',0,y,.255,.061,black,satin,{pen:.14});
 }
 // Original low white rocker, fine green/red two-line accent and chrome trim.
 twin(()=>{const F=G.S.front,Z=F+G.WB,fr=G.rF+.075,rr=G.rR+.075;
  for(const [a,b] of [[.13,F-fr],[F+fr,Z-rr],[Z+rr,5.06]])if(b>a){const n=Math.max(3,Math.ceil((b-a)*7));
   for(const [c,y,w] of [[green,.351,.016],[red,.374,.016]])line(side,range(n,u=>[mix(a,b,u),y]),w,c,satin,.022);
  }
 });
};
export const pack=donorPack([{pack:pack0,car:base,shape:{eliteCompactLOD:true,thin:true,fan:20,columns:15,trimming:['#222527','#242628',true],cabin:{glassTint:'#565e61',chrome:true,low:.08,roofHole:[.25,.53,.61]}},wheel,drop,after,cars:{[key]:{}}}]);
