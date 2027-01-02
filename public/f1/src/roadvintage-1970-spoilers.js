// The original 1970 Hong Kong Spoilers: copper TNT Bird 6407 #5 and
// aqua Heavy Chevy 6408 #7. Period original physical paint, factory
// roundels/stripes, dark/clear-blue original glazing, fixed bodies, cast
// exposed blown V8 and redline wheels. Reconstruct original details over
// the proven same-casting-family cross sections; never change RLC models.
import{SHAPES16,WHEELS16,features16}from'./road16.js?v=2';import{SHAPES17,WHEELS17,features17}from'./road17.js?v=2';import{clubTools}from'./roadclub.js?v=5';import{parts26}from'./road26f.js?v=4';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
const TNT='vintage-6407-hk-copper-5',HCV='vintage-6408-hk-aqua-7',tb=SHAPES16.tntbird,hc=SHAPES17.heavychevy;
const common={eliteCompactLOD:true};
const shapes={[TNT]:{...tb,...common,cabin:{...tb.cabin,sideOpen:true,periodSeat:true,glassTint:'#83afb9',paint:'#161719',matt:true},trimming:['#e0d8b8','#c7bd9e',true]},[HCV]:{...hc,...common,cabin:{...hc.cabin,sideOpen:true,periodSeat:true,glassTint:'#83afb9'},trimming:['#232829','#161b1b',true]}};
const wheel=w=>({...w,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.60,.95,1.45,2.05],tone:'#c5c6c0',cap:'#d7d9d1'}),wheels={[TNT]:wheel(WHEELS16.tntbird),[HCV]:wheel(WHEELS17.heavychevy)};
const white=lin('#f1eee3'),dark=lin('#212323'),glass=lin('#83afb9'),cast=lin('#c4c5bd');
function features(kit){const donor={[TNT]:features16(kit).tntbird,[HCV]:features17(kit).heavychevy},{C,grid,range}=kit,{letters,shop}=clubTools(kit),mat=C(.50,.03,.25);return Object.fromEntries([TNT,HCV].map(key=>[key,ctx=>{
 const{g,G,S,hi,close,hero,paint,side,bonnet,screen}=ctx,first=g.n,tnt=key===TNT;donor[key](ctx);
 // Discard exact modern mirror and display plate geometry. The originals
 // have fixed door shells and no fake license plate or hinge.
 const keep=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]),y=g.v[k+1];return j>=first&&((tnt?((x>.84&&d>1.89&&d<2.15&&y>.969)||(x<.14&&d>5.045&&y>.493&&y<.600)||(x>.655&&d>1.36&&d<1.96&&y>.175&&y<.415)):((x<.113&&d>4.62&&y>.412&&y<.5)||(x>.645&&d>1.19&&d<1.78&&y>.175&&y<.385))));}))continue;keep.push(...q);}g.i=keep;
 const map=new Map(),verts=[],ix=[];for(const j of g.i){let n=map.get(j);if(n===undefined){n=verts.length/STRIDE;map.set(j,n);for(let k=0;k<STRIDE;k++)verts.push(g.v[j*STRIDE+k]);}ix.push(n);}g.v=verts;g.i=ix;g.n=verts.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){
  const d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]),y=g.v[k+1],a=g.v.slice(k+6,k+9),metal=g.v[k+9]===K.METAL;
  if(g.v[k+9]===K.LIGHT){g.v[k+9]=K.COLOR;g.v[k+10]=.48;g.v[k+11]=.03;g.v[k+12]=.25;}
  if(g.v[k+9]===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=glass[j];g.v[k+11]=.85;}
  // Period blown engine is one unpainted zinc casting, not colored
  // distributor wiring. Recoat only the known bay hardware.
  if(g.v[k+16]===0&&x<.52&&d>.34&&d<(tnt?1.49:1.43)&&y>.51&&((g.v[k+9]===K.COLOR&&a[0]>.12&&a[0]>a[1]*3&&a[0]>a[2]*3&&!paint.every((q,j)=>Math.abs(q-a[j])<1e-6)&&!paint.every((q,j)=>Math.abs(q*.62-a[j])<1e-6))||g.v[k+9]===K.RUBBER)){for(let j=0;j<3;j++)g.v[k+6+j]=cast[j];g.v[k+9]=K.METAL;g.v[k+10]=.36;g.v[k+11]=.69;g.v[k+12]=.33;}
  // TNT Bird black trim on the front hidden-lamp grille. Keep the
  // outer zinc bumper but darken the separate little central grille badge.
  if(tnt&&g.v[k+16]===0&&metal&&d<.10&&x<.065&&y>.64&&y<.735){for(let j=0;j<3;j++)g.v[k+6+j]=dark[j];g.v[k+9]=K.COLOR;g.v[k+10]=.62;g.v[k+11]=.02;g.v[k+12]=.12;}
 }
 // The tiny integral period zinc side pipe ends are much shorter than
 // the retool's hanging modern headers. Keep them attached to the base.
 if(hi){const{rod}=shop(ctx),start=tnt?1.54:1.36,outer=tnt?.875:.849;ctx.twin(()=>{for(let j=0;j<4;j++){const d=start+j*.074;rod([[outer-.13,.312,d-.035],[outer-.032,.294,d],[outer,.281,d+.023]],.020,cast,kit.METAL,close?10:6);}});}
 // Factory-applied original white roundel, no aftermarket sponsor sheet
 // fictional replacements. Photo-specific copper #5 / aqua #7.
 const at=tnt?2.54:2.25,cy=tnt?.735:.690,rx=tnt?.202:.205,ry=tnt?.202:.166;
 for(const s of[-1,1]){const p=(x,y,l)=>{const a=side(at-s*x,y,l);return[s*a[0],a[1],a[2]];};if(tnt){
   // Follow the pressed door in concentric rings. The five has a flat
   // flag and a rounded bowl, both projected in the local reading direction.
   const n=hero?52:close?36:hi?18:12;
   grid(g,range(n,u=>range(close?4:2,v=>{
    const a=u*2*Math.PI,r=rx*(1-v);
    return p(r*Math.cos(a),cy+r*Math.sin(a),.009);
   })),white,mat,false);
   const strokes=[[[.077,.111],[.077,.069]],[[-.070,.111],[-.031,.069]],
    [[-.079,-.010],[-.039,.031]]];
   const arc=(a,b,c,d,u)=>a*(1-u)**3+3*b*u*(1-u)**2+3*c*u*u*(1-u)+d*u**3;
   const sweep=(a,b)=>{
    const start=strokes.at(-1);
    for(let j=1,n=hero?10:close?7:hi?4:2;j<=n;j++)
     strokes.push([a,b].map((q,i)=>start[i].map((v,k)=>arc(v,q[0][k],q[1][k],q[2][k],j/n))));
   };
   sweep([[.004,.031],[.040,.004],[.040,-.039]],[[-.008,.055],[.085,.051],[.085,-.036]]);
   sweep([[.037,-.083],[-.025,-.096],[-.042,-.050]],[[.085,-.137],[-.069,-.153],[-.087,-.058]]);
   grid(g,strokes.map(row=>row.map(([x,y])=>p(x,cy+y,.015))),dark,mat,false);
  }else{
   grid(g,range(hero?32:close?22:hi?14:8,u=>{let a=2*Math.PI*u;return[p(rx*Math.cos(a),cy+ry*Math.sin(a),.012),p(0,cy,.012)];}),white,mat,s<0);
   letters(g,p,'7',0,cy,.166,.180,dark,mat,{lift:.018,pen:.14,gap:1.12,flip:s<0});
  }
 }
 // Original narrow centered white stripe across black TNT roof; the
 // original aqua Camaro-based casting instead carries paired white bands.
 const a=tnt?1.515:1.455,b=tnt?1.660:1.620,r0=tnt?3.965:3.825,r1=tnt?4.87:4.30;
 for(const s of[-1,1]){
  const u0=tnt?0:.018,u1=tnt?1:.214;
  grid(g,range(hero?36:close?20:hi?11:5,u=>[u0,u1].map(w=>{const p=screen(1,u,tnt?w*.156/screen(1,u,1)[0]:w);return[s*p[0],p[1]+.009,p[2]];})),white,mat,s<0);
  for(const [p,q]of[[a,b],[r0,r1]])grid(g,range(hero?27:close?16:hi?8:4,u=>[tnt?0:.010,tnt?.156:.126].map(x=>{const d=p+(q-p)*u,v=tnt&&d>4.27?Math.min(1,Math.max(0,(d-4.27)/.14)):0,p0=bonnet(d,x,.012+.016*v*v*(3-2*v));return[s*p0[0],p0[1],p0[2]];})),white,mat,s<0);
 }
 if(!hi){const{hoop}=parts26(kit);for(let k=0;k<2;k++){const R=k?G.rR:G.rF;hoop({...ctx,hi:true},k,[[R-.019,.003],[R-.035,.003]],[.72,.016,.020],kit.enamel,10);}}
}]))}
export const pack={shapes,wheels,features,openers:()=>({})};
