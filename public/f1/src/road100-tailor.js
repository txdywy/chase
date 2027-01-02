// Saloons of the fifties for the 100% series on bodies of their own: the shared shell of roadmodels.js in the measures of the car, and the
// parts such a car wears, each a function of the kit below: plated bumpers that wrap the corners, crates of bright bars, hooded lamps,
// bullets, blades of fins, bright lines round the glass. For road100-fine-14.js and on. No scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {chassis} from './road14g.js?v=3';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';

export const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// What such shells share.
export const shell={thin:true,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,shoulder:[.090,.070],sill:.270,flare:[0,.5,.6],sidewall:[.004,.004],pull:.060,cuts:FINE,
 arches:[[.420,.012,0,1],[.430,.012,0,1]]};
export const lipOver=(axles,d,y,top,k=.014)=>{let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,k*smooth((.080-q)/.070)*smooth((top-.020-y)/.12));});return o;};

// name; shape; wheel; parts: a function of the kit t; lid: as for coupeBay, if the bonnet opens; tip: {pin: [height, distance], back}, for a shell
// that tips up about a pin under its tail over the frame of road14g.js, which stands `back` further from the nose
export function tailor(name,{shape,wheel,parts,lid,bay,tip}){
 const frame=(ctx,kit)=>chassis({...ctx,dz:d=>ctx.dz(d+tip.back)},kit,true);
 const features=kit=>{
  const {C,LIGHT,LENS,CHROME,METAL,GLASS,glass,steel,grille,seal,range,tint,grid}=kit,{shop,spin,turned}=clubTools(kit),{dense}=forms26(kit),{hoop}=parts26(kit);
  const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),plated=C(.13,.92,.50),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],bright=[[.78,.78,.79],plated],silver=[[.72,.73,.74],C(.24,.62,.62)],clear=[.80,.83,.86],ruby=[.74,.030,.022];
  return {[name]:ctx=>{
   const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx),A=S.front,Z=A+G.WB,n=hero?20:close?14:hi?10:4,shut=tint(paint,.14);
   const pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
   // rings about a point of a face: [outer radius, inner radius, how far they stand, colour, material]; each slopes to where the next one stands
   const disc=(f,x,y,l,rings,q=1)=>{const m=pick(26,18,10,6);rings.forEach(([r0,r1,o,c,mt],i)=>{const e=rings[i+1]?.[0]===r1?rings[i+1][2]:o;grid(g,range(m,t=>[[r0,o],[r1,e]].map(([k,h])=>f(x+k*Math.cos(t*2*Math.PI),y+k*q*Math.sin(t*2*Math.PI),l+h))),c,mt);});};
   // a plated beam across a face, from the middle to x1: a list of [height, how far it stands] for its section; bend(u) moves it: [up, out, share of its height]
   const beam=(f,x1,sec,bend=()=>[0,0,1],c=chrome,x0=0)=>{const m=(sec[0][0]+sec.at(-1)[0])/2;twin(()=>grid(g,range(pick(24,16,9,4),t=>{const u=mix(x0,x1,t),[dy,out,k]=bend(u);return sec.map(([y,l],i)=>f(u,m+(y-m)*k+dy,i&&i<sec.length-1?l+out:l));}),...c,(sec[0][0]<sec.at(-1)[0])!==(f===stern||f===ctx.rear)));};
   // an opening of a face, dark, with a bright lip: rows of [across, foot, head]
   const mouth=(f,rows,lipW,c=[deep,grille],l=.003)=>twin(()=>blob(f,rows,...c,l,{n:pick(20,14,10,4),across:4,r0:0,r1:.030,rim:!hi||!lipW?null:[lipW,...chrome,.018]}));
   // a crate of bright bars in it
   const crate=(f,x1,y0,y1,rowsN,colsN,{l=.010,w=.0030,taper=()=>1,c=[[.58,.58,.56],METAL]}={})=>twin(()=>{if(!hi)return;const a=pick(rowsN,Math.ceil(rowsN*.7),Math.ceil(rowsN*.5)),b=pick(colsN,Math.ceil(colsN*.7),0);
    for(let j=1;j<a;j++){const y=mix(y0,y1,j/a),X=x1*taper(j/a);line(f,[[0,y],[X*.5,y],[X,y]],close?w:w*1.6,...c,l);}for(let j=0;j<b;j++){const x=(j+.5)*x1/b;line(f,[[x,y0+.004],[x,y1-.004]],w,...c,l-.002);}});
   // a round lamp in a face under a hood of the body's colour
   const eye=(x,y,r,l=.006,hood=0)=>twin(()=>{disc(prow,x,y,l,!hi?[[r,.0005,.010,clear,LENS]]:[[r*1.16,r*1.04,.002,...chrome],[r*1.04,r*.92,.016,...chrome],[r*.92,r*.45,.008,clear,LENS],[r*.45,.0005,.016,clear,LENS]]);
    if(hood&&hi)grid(g,range(pick(18,12,8),t=>{const a=mix(-.10,Math.PI+.10,t),k=.35+.65*smooth(Math.sin(Math.max(0,Math.min(Math.PI,a)))*1.4);return [[1.12,-.004],[1.20,hood*k],[1.30,hood*k*.92],[1.52,-.010]].map(([q,o])=>prow(x+r*q*Math.cos(a),y+r*q*Math.sin(a),l+o));}),paint,PAINT);});
   // a bullet that stands out of the bumper, with a dark tip
   const bullet=(x,y,r,out,tip=ink)=>twin(()=>{const p=prow(x,y,0),d=p[2]-dz(0);drum([x,y,d],'z',[[r,.05],[r*1.02,-out*.35],[r*.86,-out*.62],[r*.60,-out*.80],[r*.56,-out*.80]],...chrome,pick(22,16,10,6));drum([x,y,d],'z',[[r*.56,-out*.79],[r*.50,-out*.92],[r*.30,-out*.99],[.0005,-out]],...(tip?[tip,gloss]:chrome),pick(18,12,8,5));});
   // a red lamp in the tail
   const red=(x,y,r,l=.008,q=1)=>twin(()=>disc(stern,x,y,l,!hi?[[r,.0005,.008,ruby,LIGHT]]:[[r*1.22,r*1.04,.004,...chrome],[r*1.04,r*.94,.014,...chrome],[r*.94,r*.5,.008,ruby,LIGHT],[r*.5,.0005,.022,ruby,LIGHT]],q));
   // a blade: outline of [distance, height] from its foot ahead, over the tip, to its foot behind; x: where it stands, lean: how far the tip leans out, w: half its thickness at the foot
   const blade=(pts,x,lean,w,c=[paint,PAINT])=>twin(()=>{const y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1])),m=[pts.reduce((s,p)=>s+p[0],0)/pts.length,mix(y0,y1,.30)],o=hi?dense(pts,close?.05:.12):pts,at=([d,y],s,e)=>[x+lean*unit((y-y0)/(y1-y0))+s*w*e*mix(1,.22,unit((y-y0)/(y1-y0))),y,dz(d)];
    for(const s of [-1,1])grid(g,[0,.45,.80,.95,1].map(k=>o.map(p=>at([mix(m[0],p[0],k),mix(m[1],p[1],k)],s,Math.sqrt(Math.max(0,1-k**3))))),...c,s>0);});
   // the side glass: a bright line from [foot, head] ahead over the top to [head, foot] behind, along the waist; a post
   const lights=({front:[f0,f1],back:[r1,r0],belt,post,w=.0095,drop=.030,c=chrome,pillar=.0090})=>twin(()=>{const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-drop;
    line(P,[[f0,belt],[mix(f0,f1,.55),mix(belt,T(f1),.50)],[f1-.06,T(f1)-.030],[f1,T(f1)],...range(close?10:4,t=>{const d=mix(f1+.10,r1-.06,t);return [d,T(d)];}),[r1,T(r1)-.004],[mix(r1,r0,.45),mix(T(r1),belt,.22)],[mix(r1,r0,.82),mix(T(r1),belt,.58)],[r0,belt+.03],[r0-.02,belt],[mix(f0,r0,.5),belt-.002],[f0,belt]],!hi?w*1.8:w,...c,.007);
    if(hi)for(const [d0,d1,q=.0060] of post||[])line(P,[[d0,belt],[d1,T(d1)]],q,...c,.006);
    if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],pillar,pillar*.8,{sides:hero?6:4,c:c[0],m:c[1]});});
   const joint=(f,pts,w=.0050,c=shut)=>{if(hi)twin(()=>line(f,dense(pts,close?.08:.16),w,c,seal,.004));};
   const trim=(pts,w,c=chrome,l=.008)=>twin(()=>line(side,hi?dense(pts,close?.07:.16):pts,far?w*1.4:w,...c,l));
   // a sheet let on to the flank between two edges
   const sheet=(d0,d1,lo,up,c,l=.004)=>twin(()=>grid(g,range(pick(26,16,8,3),t=>{const d=mix(d0,d1,t);return range(hi?4:2,u=>side(d,mix(lo(d),up(d),u),l));}),...c,false));
   const mirror=(d,x=.93,y=S.roof?1.06:1.0)=>{if(hi)twin(()=>{rod([[x-.12,y-.05,d+.05],[x-.04,y-.04,d+.03],[x,y-.015,d+.01]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(d+v),x,w:.104*k,top:y+.046*k,bot:y-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});});};
   const under=(pipes=[.50,.59],end=S.length-.24)=>{if(far)return;box(0,.286,(A+Z)/2,1.40,.030,G.WB-1.1,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:hi?6:4);if(hi)drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
    if(hi)twin(()=>{for(const x of pipes)drum([x,.300,end],'z',[[.0005,-.60],[.028,-.60],[.028,.12],[.024,.124],[.021,.08],[.0005,.07]],...chrome,close?16:8);});};
   const handle=(d,y,c=chrome)=>twin(()=>blob(side,[[d,y,y+.030],[d+.014,y-.004,y+.034],[d+.130,y-.004,y+.034],[d+.144,y,y+.030]],...c,.014,{n:8,across:3,r0:.010,r1:.010}));
   const whitewall=(o,w)=>{for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-o,.0010],[R-o-.002,.0060],[R-o-w,.0060],[R-o-w-.002,.0010]],[.95,.94,.90],kit.enamel);}};
   parts({...ctx,ctx,kit,A,Z,n,pick,rod,box,drum,disc,beam,mouth,crate,eye,bullet,red,blade,lights,joint,trim,sheet,mirror,under,handle,whitewall,dense,spin,turned,chrome,bright,silver,satin,gloss,ink,coal,deep,clear,ruby,shut,grid,range,mix,unit,smooth,bump,lin,GLASS,glass,LIGHT,LENS,C,tint,grille,seal});
   if(tip){ctx.frame=g.i.length;if(!hero)frame(ctx,kit);}
  }};
 };
 return {shapes:{[name]:shape},wheels:{[name]:wheel},features,openers:(kit,api)=>tip?{[name]:(ctx,parts)=>{const {S}=ctx,hinge=[7,0,...tip.pin],inside=[.012,[.050,.052,.056],kit.C(.45,.04,.40)],back=r=>r[12]>.84?inside:null;
  api.carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.80&&y<S.floor(d)+.012&&d>.12&&d<S.length-.60},{pick:(c,t)=>t<parts.cabin,hinge,back},{pick:(c,t)=>t<parts.interior||t>=parts.features&&t<ctx.frame,hinge}],kit);frame(ctx,kit);}}:lid?{[name]:bay?(c,p)=>{coupeBay(kit,api,lid)(c,p);bay(c,kit,api);}:coupeBay(kit,api,lid)}:{}};
}
