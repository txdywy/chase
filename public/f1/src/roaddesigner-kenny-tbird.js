// HXD50 Kenny Scharf's 2025 Custom T-Bird, a physical retool of the
// Original 16 with functional hood. Reuse the verified 6207 casting
// proportions and the original metal hood hinge as the matching family,
// with edition-specific teal ZAMAC, white cabin, redline mag wheels and
// independently drawn Karbombz-inspired surface artwork. The artwork is
// a hand-modeled approximation, not a photograph, not a baked texture.
import {pack as original} from './roadvintage-1968-4.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {lin,STRIDE} from './mesh.js?v=5';
import {mix,smooth,bump} from './road100-trim.js?v=1';
const key='designer-hxd50',donor='vintage-6207-us-blue';
const teal='#16b2cd',black=lin('#231b22'),wine=lin('#751c24'),red=lin('#cf2838'),verm=lin('#e84c42'),pink=lin('#f38c83'),ivory=lin('#f4f2dc'),green=lin('#d8e16a'),olive=lin('#7fa747'),purple=lin('#773b71'),cold=lin('#f7f7ed');
const after=(ctx,kit,_tools,first)=>{
 const {g,G,S,hero,close,hi,far,paint,PAINT,side,bonnet,screen,pane,rail}=ctx;
 const {range,grid,C}=kit,mat=C(.48,.025,.34),N=hero?30:close?14:hi?10:6;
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
  grid(g,range(N,t=>[at(2*Math.PI*t,1),at(2*Math.PI*t,.001)]),c,mat);
 };
 const stroke=(p,paths,w,c,l=.010)=>{for(let j=1;j<paths.length;j++){const a=paths[j-1],b=paths[j],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(b[1]-a[1])/m*w/2,y=-(b[0]-a[0])/m*w/2;grid(g,[a,b].map(q=>[p(q[0]+x,q[1]+y,l),p(q[0]-x,q[1]-y,l)]),c,mat);}};
 const star=(p,x,y,r,c,l=.012)=>{for(let i=0;i<4;i++){const a=i*Math.PI/4;stroke(p,[[x-r*Math.cos(a),y-r*Math.sin(a)],[x+r*Math.cos(a),y+r*Math.sin(a)]],.014,c,l);}};
 const spiral=(p,x,y,r,c,turns=2.2,l=.012)=>{const n=hero?52:close?30:16;stroke(p,range(n,t=>[x+r*t*Math.cos(t*Math.PI*2*turns),y+r*t*Math.sin(t*Math.PI*2*turns)]),.014,c,l);};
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
  const ctr=t=>.715-.07*Math.sin(t*Math.PI)+.145*t,w=t=>(.205*(1-t)**.64+.016)*Math.sqrt(Math.min(1,t/.11+.018));
  ribbon(f,1.43,3.98,ctr,w,black,.009);ribbon(f,1.48,3.95,ctr,t=>w(t)*.89,red,.012);disk(f,1.76,.662,.282,.196,black,.014,-.24);disk(f,1.78,.662,.259,.179,red,.016,-.24);ribbon(f,1.57,3.87,t=>ctr(t)+.53*w(t),t=>.022*(1-t)+.003,pink,.015);
  // Inner two red swooshes are painted on the door, not separate wings.
  ribbon(f,1.68,3.29,t=>.505+.105*Math.sin(t*Math.PI),t=>.106*(1-t)+.004,wine,.017);
  ribbon(f,1.78,3.24,t=>.59+.064*Math.sin(t*Math.PI),t=>.057*(1-t)+.008,verm,.019);
  eye(f,1.79,.765,.196,.104,-.16,green,wine,.019);
  eye(f,2.46,.579,.178,.119,.21,green,wine,.020);
  nose(f,1.59,.582,.22,.128,.023);
  if(close){
   for(let j=0;j<4;j++){let d=2.18+j*.092;stroke(f,[[d,.60],[d+.026,.695]],.014,ivory,.025);}
   spiral(f,3.06,.725,.104,black,1.7,.016);star(f,3.08,.52,.078,black);star(f,1.39,.43,.053,ivory);
  }
  // Smaller red cartoon head on the far rear quarter and starbursts.
  ribbon(f,4.31,4.88,t=>.68+.033*Math.sin(t*Math.PI),t=>.080*Math.sin(t*Math.PI)+.006,black,.009);
  ribbon(f,4.33,4.86,t=>.681+.033*Math.sin(t*Math.PI),t=>.064*Math.sin(t*Math.PI)+.006,red,.013);
  eye(f,4.41,.709,.067,.044,-.1,green,wine,.018);eye(f,4.61,.705,.066,.045,.1,green,wine,.018);
  if(hero){star(f,4.40,.51,.087,black);spiral(f,4.84,.76,.062,black,1.35,.015);star(pillar(s),3.30,1.193,.104,ivory,.013);}
 }
 // Hood: lime-green diamond caricature, scarlet nose and widely spaced
 // eyes near the leading edge, paired white spring doodles.
 eye(hood,-.452,.39,.18,.188,.22,green,wine,.010);eye(hood,.452,.39,.18,.188,-.22,green,wine,.010);
 nose(hood,0,.35,.212,.166,.013);
 const dia=(rx,ry,l,c)=>grid(g,[range(4,t=>hood(rx*Math.sin(t*Math.PI*2),1.10+ry*Math.cos(t*Math.PI*2),l)),range(4,()=>hood(0,1.10,l))],c,mat);
 dia(.39,.36,.008,black);dia(.365,.335,.011,green);dia(.325,.30,.014,olive);
 eye(hood,-.14,1.19,.112,.075,.35,red,green,.015);eye(hood,.14,1.19,.112,.075,-.35,red,green,.015);nose(hood,0,1.045,.113,.073,.018);
 stroke(hood,[[-.14,.91],[0,.87],[.14,.91]],.026,cold,.020);
 if(hero)for(const s of [-1,1]){const n=45;stroke(hood,range(n,t=>[s*(.59+.052*Math.sin(t*14*Math.PI)),.64+.66*t+.037*Math.cos(t*14*Math.PI)]),.011,ivory,.014);}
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
 if(hero){for(let i=0;i<6;i++){const u=-.65+i*.26;grid(g,[[wind(u-.05,.867,.013),wind(u+.05,.867,.013)],[wind(u,.754,.014),wind(u+.001,.754,.014)]],ivory,mat);}
  stroke(wind,[[-.91,.84],[-.91,.14],[-.86,.09]],.020,red,.009);stroke(wind,[[.91,.84],[.91,.14],[.86,.09]],.020,red,.009);
 }
 if(hero){star(roof,-.40,2.36,.075,black);star(roof,.40,2.39,.075,black);spiral(roof,0,2.99,.10,ivory,2.0,.011);}
 // Rear deck: green owlish face with contrasting red pupils.
 eye(hood,-.425,4.73,.228,.21,-.20,red,green,.010);eye(hood,.425,4.73,.228,.21,.20,red,green,.010);
 disk(hood,0,4.73,.19,.15,olive,.010);disk(hood,0,4.73,.17,.13,green,.013);
 if(hero)star(hood,0,4.285,.116,black,.011);
 // Physical thin red outline around the black headlight/grille mask.
 if(close){const f=(x,y,l)=>ctx.front(x,y,l);stroke(f,[[-.77,.61],[-.64,.585],[0,.58],[.64,.585],[.77,.61]],.018,red,.028);stroke(f,[[-.77,.737],[-.64,.763],[0,.766],[.64,.763],[.77,.737]],.018,red,.028);}
};
const wheel={count:5,width:.049,lip:.025,dish:.024,bright:true,polished:true,hub:true,taper:[1.30,.94,1.03,1.42],cap:'#d5d7d8',tone:'#c4c9c9',holes:undefined};
export const pack=donorPack([{pack:original,car:donor,shape:{cabin:{paint:teal,matt:false,glassTint:'#b4c8cb'},trimming:['#f1f0e8','#e3e3dc',true]},wheel,cars:{[key]:{open:true,after}}}]);
