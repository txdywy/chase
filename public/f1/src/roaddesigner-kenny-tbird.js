// HXD50 Kenny Scharf's 2025 Custom T-Bird, a physical retool of the
// Original 16 with functional hood. Reuse the verified 6207 casting
// proportions and the original metal hood hinge as the matching family,
// with edition-specific teal ZAMAC, white cabin, redline mag wheels and
// independently drawn Karbombz-inspired surface artwork. The artwork is
// a hand-modeled approximation, not a photograph, not a baked texture.
import {pack as original} from './roaddesigner-kenny-tooling.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {lin,STRIDE} from './mesh.js?v=5';
import {mix,smooth,bump} from './road100-trim.js?v=1';
const key='designer-hxd50',donor='vintage-6207-us-blue';
const teal='#16b2cd',black=lin('#231b22'),wine=lin('#751c24'),red=lin('#cf2838'),verm=lin('#e84c42'),pink=lin('#f38c83'),ivory=lin('#f4f2dc'),green=lin('#d8e16a'),olive=lin('#7fa747'),cold=lin('#f7f7ed');
const after=(ctx,kit,tools)=>{
 const {g,G,S,hero,close,hi,side,bonnet,screen,pane,rail}=ctx;
 const {range,grid,C}=kit,mat=C(.48,.025,.34),N=hero?22:close?12:hi?8:5;
 if(close){
  for(const rear of [0,1]){
   const r=rear?G.rR:G.rF;
   tools.hoop(ctx,rear,[[r-.049,.003],[r-.046,.006],[r-.032,.006],[r-.031,.003]],red,kit.enamel,hero?48:24);
  }
  ctx.twin(()=>grid(g,range(hero?26:14,u=>{
   const d=mix(1.296,3.472,u);
   return [[.352,.001],[.360,.019],[.374,.023],[.384,.007]].map(([y,h])=>side(d,y,h));
  }),lin('#dcdedb'),kit.METAL,true));
 }
 // The original 1968 tooling had an ivory cockpit; the artist edition has
 // white seating and wheel. Keep glass and physical metal surfaces intact.
 const ivoryOld=['#e1d2b0','#c6b792','#e1d2ad','#ccb99a'].map(lin);
 for(let i=0;i<g.v.length;i+=STRIDE){const v=g.v;if(v[i+1]>.43&&Math.abs(v[i])<.72&&v[i+2]-G.z0>1.76&&v[i+2]-G.z0<3.70&&ivoryOld.some(c=>c.every((x,j)=>Math.abs(v[i+6+j]-x)<.002)))for(let j=0;j<3;j++)v[i+6+j]=cold[j];}
 const hood=(u,v,l)=>bonnet(v,u,l);
 const roof=(u,v,l)=>{const q=screen(1,Math.max(0,Math.min(1,(v-S.cabin.b)/(S.cabin.c-S.cabin.b))),u/.58);return [q[0],q[1]+l,q[2]];};
 const flank=s=>(d,y,l)=>{const top=ctx.B(d).yh-S.shoulderAt(d)[1]-.010,arch=Math.max(.365,...ctx.axles.map(([a,r])=>Math.abs(d-a)<r+.018?r+(r+.018)*Math.sqrt(Math.max(0,1-((d-a)/(r+.018))**2))+.015:.365)),h=Math.min(top,Math.max(y,arch)),q=side(d,h,l);return [s*q[0],q[1],q[2]];};
 const pillar=s=>(d,y,l)=>{let q=pane(d,Math.min(y,rail(d)[1]-.012));return [s*(q[0]+l),q[1],q[2]];};
 // All layers follow the same curving physical surface. Use a small lift
 // only; no distant billboards, no raised decal geometry.
 const disk=(p,u,v,rx,ry,c,l=.006,a=0,notch=0)=>{
  const at=(t,k)=>{const r=k*(1-notch*Math.sin(3*t)**2),x=rx*r*Math.cos(t),y=ry*r*Math.sin(t);return p(u+x*Math.cos(a)-y*Math.sin(a),v+x*Math.sin(a)+y*Math.cos(a),l);};
  grid(g,range(rx<.075?Math.min(N,10):N,t=>[at(2*Math.PI*t,1),at(2*Math.PI*t,.001)]),c,mat);
 };
 const stroke=(p,paths,w,c,l=.010)=>{for(let j=1;j<paths.length;j++){const a=paths[j-1],b=paths[j],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(b[1]-a[1])/m*w/2,y=-(b[0]-a[0])/m*w/2;grid(g,[a,b].map(q=>[p(q[0]+x,q[1]+y,l),p(q[0]-x,q[1]-y,l)]),c,mat);}};
 const star=(p,x,y,r,c,l=.012)=>{for(let i=0;i<4;i++){const a=i*Math.PI/4;stroke(p,[[x-r*Math.cos(a),y-r*Math.sin(a)],[x+r*Math.cos(a),y+r*Math.sin(a)]],.014,c,l);}};
 const spiral=(p,x,y,r,c,turns=2.2,l=.012)=>{const n=hero?38:close?20:12;stroke(p,range(n,t=>[x+r*t*Math.cos(t*Math.PI*2*turns),y+r*t*Math.sin(t*Math.PI*2*turns)]),.014,c,l);};
 const eye=(p,u,v,rx,ry,a=0,iris=green,ring=wine,l=.009)=>{
  disk(p,u,v,rx,ry,black,l,a);disk(p,u,v,rx*.92,ry*.91,ring,l+.002,a);disk(p,u,v,rx*.76,ry*.73,ivory,l+.004,a);
  const q=.19*rx;disk(p,u+q*Math.cos(a),v+q*Math.sin(a),rx*.40,ry*.59,iris,l+.006,a);disk(p,u+q*Math.cos(a),v+q*Math.sin(a),rx*.18,ry*.29,black,l+.008,a);disk(p,u+q*Math.cos(a)-rx*.09,v+q*Math.sin(a)+ry*.13,rx*.075,ry*.12,cold,l+.010,a);
  if(hero)stroke(p,range(11,t=>{let q=Math.PI*(.27+.60*t);return [u+.87*rx*Math.cos(q)*Math.cos(a)-.87*ry*Math.sin(q)*Math.sin(a),v+.87*rx*Math.cos(q)*Math.sin(a)+.87*ry*Math.sin(q)*Math.cos(a)];}),.012,pink,l+.011);
 };
 const nose=(p,x,y,rx,ry,l=.008)=>{
  disk(p,x,y,rx,ry,black,l);disk(p,x,y,rx*.94,ry*.90,wine,l+.002);disk(p,x,y,rx*.79,ry*.72,red,l+.004);disk(p,x-rx*.20,y+ry*.17,rx*.44,ry*.45,verm,l+.006);disk(p,x-rx*.42,y+ry*.31,rx*.1,ry*.11,ivory,l+.008);
 };
 const ribbon=(p,a,b,center,width,col,l=.007)=>grid(g,range(hero?32:close?16:hi?10:5,t=>{const d=mix(a,b,t),y=center(t),w=width(t);return [p(d,y-w,l),p(d,y+w,l)];}),col,mat);
 // Side image: a scarlet long swept cartoon monster with two distinct
 // pupils, black outline, tomato nose and curling aft streaks; secondary
 // tiny red creature at the tail. Both sides naturally follow the tooling.
 for(const s of [-1,1]){
  const f=flank(s);
  // Leave a blue negative space between the two long tapered arms.
  const upper=t=>.754+.090*smooth(t/.28)+.027*Math.sin(t*Math.PI),
   lower=t=>.514-.041*Math.sin(t*Math.PI)+.042*t,
   width=t=>(.122*(1-t)**1.28+.007)*Math.sqrt(smooth(t/.076));
  for(const [scale,c,l] of [[1,black,.010],[.86,wine,.013],[.65,red,.016]]){
   ribbon(f,1.523,4.145,upper,t=>width(t)*scale,c,l);
   ribbon(f,1.53,3.252,lower,t=>width(t)*scale,c,l);
  }
  ribbon(f,1.694,3.87,t=>upper(.07+.83*t)+.035*(1-t),t=>.014*(1-t)+.002,pink,.018);
  disk(f,1.981,.638,.451,.185,wine,.015,-.054);
  disk(f,1.969,.643,.428,.160,red,.017,-.054);
  eye(f,1.819,.761,.223,.101,.12,green,wine,.021);
  eye(f,2.358,.605,.188,.105,.23,green,wine,.021);
  nose(f,1.571,.571,.254,.149,.025);
  if(close){
   stroke(f,[[1.777,.563],[1.934,.638],[2.020,.786],[2.101,.656],[2.261,.628],[2.091,.607],[2.027,.476],[1.976,.596],[1.777,.563]],.017,ivory,.035);
   star(f,2.961,.603,.067,black);star(f,1.364,.45,.063,ivory);
   stroke(f,range(hero?58:28,t=>[.247+.495*t+.027*Math.sin(t*16*Math.PI),.691+.054*Math.cos(t*16*Math.PI)]),.010,cold,.024);
   if(hero)for(let j=0;j<9;j++)disk(f,3.256+j*.070,.867,.018,.012,cold,.024);
  }
  // Smaller red cartoon head on the far rear quarter and starbursts.
  ribbon(f,4.293,4.984,t=>.68+.033*Math.sin(t*Math.PI),t=>.080*Math.sin(t*Math.PI)+.006,black,.009);
  ribbon(f,4.323,4.950,t=>.681+.033*Math.sin(t*Math.PI),t=>.064*Math.sin(t*Math.PI)+.006,red,.013);
  eye(f,4.41,.709,.067,.044,-.1,green,wine,.018);eye(f,4.61,.705,.066,.045,.1,green,wine,.018);
  if(close){star(f,4.40,.51,.087,black);spiral(f,4.84,.76,.062,black,1.35,.015);star(pillar(s),3.302,1.137,.113,ivory,.013);}
 }
 // Hood: lime-green diamond caricature, scarlet nose and widely spaced
 // eyes near the leading edge, paired white spring doodles.
 eye(hood,-.452,.39,.18,.188,.22,green,wine,.010);eye(hood,.452,.39,.18,.188,-.22,green,wine,.010);
 nose(hood,0,.35,.212,.166,.013);
 // The lime face has concave sides, a rounded brow and a curved grin.
 const dia=(r,l,c)=>grid(g,range(hero?26:close?16:8,t=>{
  const y=t*2-1,w=r*(.77+.23*y*y),d=1.067+y*r;
  return range(close?8:3,v=>{const x=2*v-1;return hood(w*x,d-.043*y*(1-x*x),l);});
 }),c,mat);
 dia(.351,.009,black);dia(.338,.012,olive);dia(.311,.015,green);
 eye(hood,-.154,1.191,.118,.064,-.44,red,green,.020);eye(hood,.154,1.191,.118,.064,.44,red,green,.020);
 disk(hood,0,1.052,.111,.072,olive,.021);disk(hood,0,1.062,.097,.062,green,.024);
 stroke(hood,[[-.212,.971],[-.106,.931],[0,.917],[.106,.931],[.212,.971]],.055,black,.022);
 stroke(hood,[[-.195,.966],[-.102,.936],[0,.922],[.102,.936],[.195,.966]],.034,cold,.026);
 if(hero)for(const s of [-1,1]){const n=66;stroke(hood,range(n,t=>[s*(.59+.052*Math.sin(t*14*Math.PI)),.64+.66*t+.037*Math.cos(t*14*Math.PI)]),.011,ivory,.014);}
 // Roof monster: elongated almond eyes and the broad red nose. Starfield
 // at the upper edge and white spiral in the center of the teal roof.
 eye(roof,-.245,2.70,.280,.14,.45,green,wine,.013);
 eye(roof,.245,2.70,.280,.14,-.45,green,wine,.013);
 nose(roof,0,2.40,.17,.15,.013);
 // The character's red mouth runs across the windscreen's painted header,
 // with little ivory fangs on the glass, as on the physical top artwork.
 const wind=(u,v,l)=>{const q=screen(0,v,u);return[q[0],q[1]+l,q[2]-.005];};
 const mouthPts=range(close?18:8,t=>{const u=mix(-.86,.86,t);return [u,.87+.038*Math.cos(u*Math.PI*1.4)];});
 stroke(wind,mouthPts,.052,black,.007);stroke(wind,mouthPts,.030,red,.011);
 if(close){for(let i=0;i<4;i++){const u=-.495+i*.33;grid(g,[[wind(u-.092,.867,.013),wind(u+.092,.867,.013)],[wind(u,.716,.014),wind(u+.001,.716,.014)]],ivory,mat);}
  stroke(wind,[[-.91,.84],[-.91,.14],[-.86,.09]],.020,red,.009);stroke(wind,[[.91,.84],[.91,.14],[.86,.09]],.020,red,.009);
 }
 if(hero){star(roof,-.40,2.36,.075,black);star(roof,.40,2.39,.075,black);spiral(roof,0,2.99,.10,ivory,2.0,.011);}
 // Rear deck: green owlish face with contrasting red pupils.
 eye(hood,-.425,4.73,.228,.21,-.20,red,green,.010);eye(hood,.425,4.73,.228,.21,.20,red,green,.010);
 disk(hood,0,4.73,.19,.15,olive,.010);disk(hood,0,4.73,.17,.13,green,.013);
 if(hero)star(hood,0,4.285,.116,black,.011);
 // Physical thin red outline around the black headlight/grille mask.
 if(hi){
  const f=ctx.prow;
  for(const s of [-1,1])stroke(f,[[0,.576],[s*.42,.577],[s*.707,.589],[s*.789,.615],[s*.803,.661],[s*.791,.724],[s*.706,.754],[s*.419,.766],[0,.769]],.021,red,.032);
  grid(g,range(close?24:10,u=>{
   const x=mix(-.762,.762,u);
   return [.573,.635,.711,.762].map(y=>ctx.stern(x,y,.034));
  }),black,mat,true);
  grid(g,range(close?24:10,u=>{
   const x=mix(-.741,.741,u),h=.673-.009*u*(1-u);
   return [ctx.stern(x,h-.031,.041),ctx.stern(x,h+.031,.041)];
  }),red,mat,true);
 }

};
const wheel={count:5,front:undefined,width:.043,lip:.012,dish:.010,bright:true,polished:true,hub:true,taper:[1.04,.90,1.40,1.83],cap:'#d5d7d8',tone:'#e1e3df',holes:undefined};
export const pack=donorPack([{pack:original,car:donor,shape:{
 elitePrecisionLOD:true,columns:13,fan:24,
 hem:(d,o)=>Math.max(.355+.083*bump(d-.07,.50)+.093*smooth((d-4.27)/.81),o),
 floor:d=>.302+.112*(1-smooth(d/.54))+.115*smooth((d-4.24)/.76),
 sideWidth(d,y,state){
  const {w}=state,base=original.shapes[donor].sideWidth(d,y,state);
  const waist=.025*bump(y-.611,.091)*bump(d-2.47,.92);
  return Math.min(w+.028,base-waist+.013*bump(y-.815,.048)-.043*smooth((.57-y)/.22));
 },
 roof:[[1.72,.96],[1.91,1.101],[2.09,1.261],[2.241,1.378],[2.379,1.411],[2.74,1.423],[3.055,1.419],[3.201,1.394],[3.342,1.294],[3.57,1.119],[3.80,.958]],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.028*bump(d-.96,.61)*bump(x,.48)+.013*bump(x-.687,.082)*bump(d-.94,.65);},
 cabin:{roof:.622,quarter:3.102,round:.034,paint:teal,matt:false,glassTint:'#b4c8cb'},trimming:['#f1f0e8','#e3e3dc',true]},wheel,cars:{[key]:{open:true,after}}}]);
