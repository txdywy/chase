// Original 1971 HK 6406 red Boss Hoss #7, the regular Spoilers
// release a year after the silver mail-in 6499. The same physical tool
// is finished in original red Spectraflame, twin black roof bands,
// black rocker, #7 roundel and a blue panoramic windshield. Fixed doors.
import{SHAPES22C,WHEELS22C,features22c}from'./road22c.js?v=2';
import{clubTools}from'./roadclub.js?v=5';
import{parts26}from'./road26f.js?v=4';
import{STRIDE,lin}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const key='vintage-6406-hk-red-7',S=SHAPES22C.bosshoss;
const shapes={[key]:{...S,eliteCompactLOD:true,cabin:{...S.cabin,sideOpen:true,periodSeat:true,glassTint:'#87b7bd'},trimming:['#514a39','#333022',true]}};
const wheel=w=>({...w,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.60,.95,1.45,2.05],tone:'#c5c6c0',cap:'#d7d9d1'});
const wheels={[key]:{...wheel(WHEELS22C.bosshoss),front:wheel(WHEELS22C.bosshoss.front)}};
const dark=lin('#222321'),off=lin('#f5efdb'),zinc=lin('#c6c7be'),blue=lin('#8ac0c9');
function features(kit){const donor=features22c(kit).bosshoss,{letters,shop}=clubTools(kit),{hoop}=parts26(kit),{C,grid,range}=kit,mat=C(.53,.03,.23);
 return {[key]:ctx=>{
 const{g,G,S,hero,hi,close,paint,PAINT,side,bonnet,screen,stern}=ctx,first=g.n;donor(ctx);
 // Remove the modern retool's low hanging race apron; the original metal bumper remains.
 const keep=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>j>=first&&g.v[j*STRIDE+1]<.34&&g.v[j*STRIDE+2]-G.z0<.40))continue;
  // The 2022 retool has an assembled tower scoop, loose tubes and wires;
  // the original Silver Special engine is one low, chunky chrome casting.
  if(q.every(j=>{const k=j*STRIDE,v=g.v,d=v[k+2]-G.z0;return j>=first&&Math.abs(v[k])<.535&&v[k+1]>.598&&d>.405&&d<1.185;}))continue;
  keep.push(...q);}
 const seen=new Map(),v0=[],i0=[];for(const j of keep){let n=seen.get(j);if(n===undefined){n=v0.length/STRIDE;seen.set(j,n);v0.push(...g.v.slice(j*STRIDE,(j+1)*STRIDE));}i0.push(n);}g.v=v0;g.i=i0;g.n=v0.length/STRIDE;
 // Original zinc blower is a single casting. Remove retool wires, trim and
 // fictitious independent tail illumination; preserve original fixed engine.
 for(let k=0;k<g.v.length;k+=STRIDE){const v=g.v,d=v[k+2]-G.z0,x=Math.abs(v[k]),y=v[k+1],a=v.slice(k+6,k+9);
  if(v[k+9]===K.LIGHT){v[k+9]=K.COLOR;v[k+10]=.50;v[k+11]=.02;v[k+12]=.22;}
  if(v[k+9]===K.GLASS){for(let j=0;j<3;j++)v[k+6+j]=blue[j];v[k+11]=.78;}
  if(v[k+16]===0&&x<.53&&d>.28&&d<1.36&&y>.51&&((v[k+9]===K.COLOR&&a[0]>.12&&a[0]>a[1]*3&&a[0]>a[2]*3&&!paint.every((q,j)=>Math.abs(q-a[j])<1e-6))||v[k+9]===K.RUBBER)){for(let j=0;j<3;j++)v[k+6+j]=zinc[j];v[k+9]=K.METAL;v[k+10]=.32;v[k+11]=.75;v[k+12]=.39;}
  // Original red tint retains the polished lacquer on the die-cast base.
  // Recoat the donor's red rings to period 1970 visible cap redlines.
  if([1,2].includes(Math.floor(v[k+16]+1e-5))&&a[0]>.55&&a[1]<.045&&a[2]<.045){v[k+6]=.72;v[k+7]=.016;v[k+8]=.020;}
 }
 // Reconstruct the original fixed raised zinc engine, broad diecast side
 // covers with four round cast ports and a tapered ribbed central ridge.
 const {box,drum}=shop(ctx),dz=ctx.dz,matZ=[K.METAL,.34,.82,.38],matD=[K.METAL,.48,.58,.26],zDark=lin('#969b91');
 const form=(x,rows,c=zinc,m=matZ)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4.7})),{seg:hero?24:close?16:hi?7:6,sub:1,c,m});
 form(0,[[.43,.40,.61,.77],[.49,.55,.60,.84],[1.05,.57,.60,.84],[1.13,.43,.62,.77]]);
 form(0,[[.49,.30,.80,.88],[.55,.37,.79,.967],[.70,.34,.79,1.041],[.97,.32,.79,1.037],[1.09,.26,.79,.92]]);
 for(let j=0;j<5;j++){const d=.683+j*.067,h=1.057-.003*j;
  g.loft([[d-.019,.345,.802,h-.016],[d-.010,.395,.792,h],[d+.010,.395,.792,h],[d+.019,.345,.802,h-.016]].map(([z,w,bot,top])=>({x:0,z:dz(z),w,bot,top,e:4.1})),{seg:hero?18:close?10:6,sub:1,c:zinc,m:matZ});}
 for(const s of[-1,1]){
  form(s*.255,[[.49,.13,.69,.82],[.55,.17,.69,.908],[1.05,.17,.69,.908],[1.11,.13,.70,.82]]);
  for(let j=0;j<4;j++)drum([s*.337,.855,.60+j*.136],'x',[[.038,-s*.004],[.042,s*.003],[.030,s*.011],[.001,s*.012]],zDark,matD,hero?18:close?14:8);
 }
 if(!hi)for(let k=0;k<2;k++){const R=k?G.rR:G.rF;hoop({...ctx,hi:true},k,[[R-.019,.003],[R-.035,.003]],[.72,.016,.020],kit.enamel,10);}
 // Original shallow raised chrome rear lip. Smoothly joins the fastback deck.
 for(const s of[-1,1]){const lip=(d,x,h)=>{const p=bonnet(d,x);return[s*p[0],p[1]+h,p[2]];};grid(g,range(hero?16:close?12:hi?8:4,u=>{const d=4.36+.21*u,h=.073*u*u;return range(hi?14:6,v=>lip(d,.80*v,h*(1-.20*v*v)));}),zinc,matZ,s<0);grid(g,range(hi?16:6,u=>{const x=.80*u;return[lip(4.57,x,0),lip(4.57,x,.073*(1-.20*u*u))];}),zinc,matZ,s>0);}
 // Original regular retail #7, dual roof/cowl black bands and rocker trim.
 for(const s of[-1,1]){
  grid(g,range(hero?36:close?24:hi?12:5,u=>[.050,.340].map(w=>{const p=screen(1,u,w);return[s*p[0],p[1]+.008,p[2]];})),dark,mat,s<0);
  for(const [a,b]of[[1.395,1.549],[4.200,4.486]])grid(g,range(hero?29:close?18:hi?10:5,u=>[.035,.206].map(x=>{const p=bonnet(a+(b-a)*u,x,.013);return[s*p[0],p[1],p[2]];})),dark,mat,s<0);
  grid(g,range(hero?35:close?22:hi?12:5,u=>{const d=1.44+1.58*u;return[.34,.431].map(y=>{const p=side(d,y,.015);return[s*p[0],p[1],p[2]];});}),dark,mat,s<0);
  const at=(u,v,l)=>{const p=side(2.47-s*u,v,l);return[s*p[0],p[1],p[2]];},cy=.660,rx=.23,ry=.17;
  grid(g,range(hero?32:close?22:hi?15:8,u=>{const a=u*Math.PI*2;return[at(rx*Math.cos(a),cy+ry*Math.sin(a),.027),at(0,cy,.027)];}),off,mat,s<0);
  letters(g,at,'7',0,cy,.176,.22,dark,mat,{lift:.034,pen:.18,gap:1.1,flip:s<0});
 }
 }};
}
export const pack={shapes,wheels,features,openers:()=>({})};
