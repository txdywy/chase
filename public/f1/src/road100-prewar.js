// Cars of the thirties for the 100% series, each panel their own: a body drawn from a few curves, wings that stand clear of it, and on top a
// hard roof, a soft one or none at all. One description per casting (road100-fine-13.js) gives the curves and what the car wears. In the form of
// road04b.js. From photographs of the castings and published dimensions; no scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
import {mix,unit,smooth} from './road100-trim.js?v=1';

const MOVES=99;
// A smooth curve through [d, value] points.
export const flow=l=>d=>{if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=(d-a[0])/h;return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// The skin of a description. Distances run back from the front wings; k is 0 at the waist and 1 on the middle line of the deck or the roof.
export function skinOf(S){
 const [NOSE]=S.ends,c=Object.fromEntries(['top','belt','wide','power','foot'].map(k=>[k,flow(S[k])])),{at=.42,over:h=.60,by=.150,p:q=1.2,run=.70}=S.lean||{};
 const lean=(d,y)=>d+by*unit((y-at)/h)**q*(1-smooth((d-NOSE)/run)),k0=S.tuck??.050;
 const over=(d,k)=>{const a=k*Math.PI/2,p=2/c.power(d),b=c.belt(d);return [c.wide(d)*Math.max(0,Math.cos(a))**p,b+(c.top(d)-b)*Math.sin(a)**p,d];};
 const under=(d,y)=>[c.wide(d)*(1+(S.swell??.020)*Math.sin(Math.PI*unit((c.belt(d)-y)/.45))-k0*unit((c.belt(d)-.35-y)/.35)**2),y,d];
 return {...c,lean,over,under};
}

// The description:
//  axles [front, rear]; ends [nose, tail]; top, belt, wide, power, foot: the body's curves; lean: how the nose leans back
//  wing {crest, mid, out: curves; arch [[d, y, r], [d, y, r]]; low [front, board, rear]; art: they carry the artwork of the flanks; pieces [[d0, d1], ...]; flat [d0, d1] the board; colour; ribs}
//  screen {foot, head, y, half [foot, head], frame, glass, split}
//  (screen.none: a cockpit without one)
//  hard {kh, screen [d0, d1], hole, side [[d0, d1, w0, w1, v0, v1, r], ...], back [d0, d1, hole d0, d1, half width in k]} for a roof in one piece with the body
//  well [d0, d1, k, r] and soft {top, belt, wide, power: curves; from, to; colour; door [d0, d1, v0, v1, r]; back} for an open car and its cover
//  fixed: the wings and lamps stay when the nose tips
//  cut [[d, y, r], ...]: wheel openings in the flank itself; hard.bright: plated beads round its glass, hard.bare: no glass at all
//  bay [d0, d1]: the bonnet's sides are left off; slats: louvres in them; grille; lamps; bumpers; tail; pipes; seats {d, trim}; opens: 'front' (about pivot [y, d]), 'lid' (the bonnet's top) or 'roof'
export function prewar(name,S,{shape={},wheel={}}={}){
 const {top:TOP,belt:BELT,wide:WIDE,power:POWER,foot:FOOT,lean,over,under}=skinOf(S),[A,Z]=S.axles,[NOSE,TAIL]=S.ends,W=S.wing,CREST=flow(W.crest),MID=flow(W.mid),OUT=flow(W.out),ARCHES=W.arch,[l0,l1,l2]=W.low,[f0,f1]=W.flat;
 const back=(d,y)=>{let t=d;for(let i=0;i<9;i++)t=d-(lean(t,y)-t);return Math.max(t,NOSE);};
 const near=d=>d<(A+Z)/2,LIP=d=>{for(const [c,y,r] of ARCHES)if(Math.abs(d-c)<r)return Math.min(CREST(d)-.020,Math.max(d<A-.1?l0:d>Z+.15?l2:l1,y+Math.sqrt(r*r-(d-c)**2)));return Math.min(CREST(d)-.020,d<A-.3?l0:d>Z+.45?l2:l1);};
 const E=S.length||W.crest.at(-1)[0],open=!!S.well,scr=S.screen;
 const shapes={[name]:{
  front:A,length:E,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.20,
  shoulder:[.030,.025],sill:.340,flare:[0,.5,.6],sidewall:[0,0],arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.800,.790,.700],[1.2,1.090,1.080,.850],[2.40,1.120,1.110,.860],[E,.700,.690,.700]],
  nose:[[.34,.01],[.60,0],[.79,.004]],tail:[[.34,.01],[.50,0],[.69,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[scr.foot,scr.half[0]],top:[scr.head,scr.half[1],scr.y],bow:0,bare:true},a:scr.foot,b:scr.head,c:S.seats.d+.30,d:S.seats.d+.60,base:.560,roof:.540,door:S.seats.d+.06,quarter:S.seats.d+.20,frit:.5},
  seat:S.seats.d,trimming:S.seats.trim,cuts:[[0,.5,1],[0,1]],hem:(d,o)=>Math.max(o,.340),floor:()=>.340,...shape,
 }};
 const features=kit=>{
  const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,rubber,grille,tint,grid}=kit,{shop,spin,turned}=clubTools(kit);
  const satin=C(.42,.1,.35),gloss=C(.12,.06,.09),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50),cloth=C(.72,.02,.05);
  const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
  return {[name]:ctx=>{
   const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],N=W.art?P:[W.colour?lin(W.colour):paint,C(PAINT[1],.065,PAINT[3])],shut=tint(paint,.13);
   undress(g);
   const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
   const K=(n,a,b)=>range(n,t=>mix(a,b,t)),flat=p=>[p[0],p[1],p[2]-dz(0)],[hideC,doorC,wool]=S.seats.trim.map(c=>typeof c==='string'?lin(c):[.03,.03,.034]),floor=S.floor??.400;
   const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
   // Points of a skin, lifted along its normal.
   const skin=(f,L=lean)=>(u,v,l=0)=>{const p=f(u,v),q=[p[0],p[1],L(p[2],p[1])];if(!l)return z(q);const e=.004,a=f(u+e,v),b=f(u,v+e),A1=[a[0]-p[0],a[1]-p[1],a[2]-p[2]],B1=[b[0]-p[0],b[1]-p[1],b[2]-p[2]],n=[A1[1]*B1[2]-A1[2]*B1[1],A1[2]*B1[0]-A1[0]*B1[2],A1[0]*B1[1]-A1[1]*B1[0]],s=Math.hypot(...n)||1,w=(n[0]*Math.sign(p[0]||1)*(Math.abs(p[0])>.02?1:0)+n[1]*.6)<0?-1:1;return z(q.map((x,i)=>x+l*w*n[i]/s));};
   const both=f=>(d,k)=>{const p=f(d,k>1?2-k:k);return k>1?[-p[0],p[1],p[2]]:p;},hood=skin(both(over)),flank=skin((d,y)=>under(d,y));
   const mark={};

   // ==== the floor, the axles, two pipes ====
   face([.95,1.40,2.60,3.00,Math.min(TAIL-.14,3.80)].map((d,i)=>[-1,0,1].map(s=>z([s*Math.min(.62,WIDE(d)),[.440,.350,.350,.460,.500][i],d]))),ink,plain,D);
   rod([[-.700,G.rF,A],[-.40,G.rF-.03,A],[.40,G.rF-.03,A],[.700,G.rF,A]],.030,...(S.beam||[coal,gloss]),pick(10,7,5,4));
   rod([[-.70,G.rR,Z],[.70,G.rR,Z]],.048,coal,gloss,pick(12,8,5,4));
   drum([0,G.rR,Z],'z',[[.0005,-.170],[.060,-.170],[.080,-.110],[.150,-.070],[.150,.060],[.110,.110],[.0005,.125]],coal,gloss);
   if(hi&&S.pipes!==false)twin(()=>{const e=TAIL-.01;rod([[.300,.300,1.40],[.340,.290,2.60],[.360,.330,Z-.29],[.330,.360,e-.33],[.330,.350,e]],.026,...bright,pick(12,8,5,4));drum([.330,.350,e],'z',[[.026,-.01],[.030,.004],[.026,.012],[.022,.006],[.0005,-.05]],...bright,pick(16,10,6,4));});

   // ==== the wings, and the boards between them ====
   const wing=(d,k)=>{ // (k -1 where it meets the body, 0 on the crown, 1 at the lip)
    const c=CREST(d),m=MID(d),s=Math.sin(Math.abs(k)*Math.PI/2),q=Math.max(0,Math.cos(k*Math.PI/2)),fl=f0>f1?0:smooth((d-f0)/.25)*(1-smooth((d-f1)/.25)),e=mix(W.bulge??.86,.42,fl);
    if(k>=0){const l=LIP(d);return [m+(OUT(d)-m)*s**e,l+(c-l)*q**e,d];}
    const fall=mix(near(d)?W.fall?.[0]??.190:W.fall?.[1]??.150,.004,fl)*smooth((d+.08)/.30)*(1-.5*smooth((d-Z-.25)/.4)),y=W.meet&&d<A?mix(Math.min(c,l0+.03),Math.max(c-fall,.30),smooth((d-.12)/.50)):Math.max(c-fall,.42),X=W.meet?Math.max(under(back(d,y),Math.min(y,BELT(d)))[0]-.012,.040):d<NOSE+.02?.300+.16*unit((NOSE-d)/.24):Math.max(under(d,Math.min(y,BELT(d)))[0]-.012,.200+.10*unit((.42-d)/.18));
    return [m+(X-m)*s**.95,y+(c-y)*q**.95,d];};
   const wings=([a,b])=>{
    const ds=[...new Set([a,...(a<.05?[.020,.050,.090]:[]),...ARCHES.flatMap(([c,,r],i)=>c>a&&c<b?K(i?pick(28,17,9,5):pick(24,15,8,4),-1,1).map(t=>c+(r-.0005)*Math.sin(t*Math.PI/2)):[]).filter(d=>d>a+.03&&d<b-.004),...K(pick(26,18,8,4),a,b).filter(d=>!ARCHES.some(([c,,r])=>Math.abs(d-c)<r+.02)),b].map(d=>+d.toFixed(4)))].sort((p,q)=>p-q);
    const ks=pick([-1,-.86,-.68,-.48,-.26,-.08,0,.10,.24,.40,.56,.70,.82,.91,.97,1],[-1,-.75,-.45,-.15,0,.18,.40,.62,.80,.93,1],[-1,-.5,0,.35,.70,1],[-1,0,.6,1]);
    twin(()=>{face(ds.map(d=>ks.map(k=>z(wing(d,k)))),...N,[.3,1,0]);
     // (what is seen of them from below)
     if(hi)face(ds.map(d=>ks.map(k=>{const p=wing(d,k),o=k<0&&wing(d,-1)[1]<CREST(d)?-1:1;return z([p[0]-.010*o*Math.sign(Math.abs(k)),p[1]-.012,p[2]]);})),coal,satin,[-.3,-1,0]);
     if(hi){face(ds.map(d=>[[1,0,0],[1,-.030,.004],[1,-.034,.060]].map(([k,x,y],i)=>{const p=wing(d,k);return z([p[0]+x,p[1]+(i===2?Math.min(.05,CREST(d)-p[1]):y),p[2]]);})),coal,satin,I);
      rod(ds.map(d=>{const p=wing(d,1);return [p[0]-.004,p[1]+.002,p[2]];}),.0080,...N,pick(7,5,4,4));}});};
   const wells=()=>{if(hi)twin(()=>{for(const [i,[c,y,r]] of ARCHES.entries()){const a=W.sweep?.[i]||(i?[-1.45,1]:[-.72,1.45]),n=K(pick(18,11,6,4),...a),q=t=>y+(r+.015)*Math.cos(t);
    face([0,1].map(k=>n.map(t=>z([k?.480:OUT(c)-.040,q(t),c+(r+.015)*Math.sin(t)]))),ink,satin,D);face([0,1].map(k=>n.map(t=>z([.480,k?Math.min(.46,q(t)):q(t),c+(r+.015)*Math.sin(t)]))),ink,satin,O);}});};
   const boards=()=>{if(f0>f1||!W.pieces.length)return;const a=f0+.12,b=f1-.06,y=CREST((a+b)/2);twin(()=>{if(close&&W.ribs!==false)for(let j=0;j<6;j++)rod([[MID(1.8)+.012+j*.023,y+.001,a],[MID(1.8)+.012+j*.023,y+.001,b]],.0040,...(W.ribs==='own'?N:[ink,satin]),4);if(hi&&W.strip)rod([[OUT(a)-.004,l1+.05,a-.1],[OUT(b)+.004,l1+.05,b+.1]],.0085,...bright,pick(7,5,4,4));});};

   // ==== the body ====
   const R=pick(5,3,2,1),b0=S.bay?.[0],b1=S.bay?.[1],kh=S.hard?.kh??.5,dBon=S.bonnet??scr.foot-.06;
   // The rows of a curved panel round an opening: rings that pass from the opening's rounded edge out to the panel's own.
   const frame=(at,[u0,u1,v0,v1],w,q,more=0)=>{
    const n=2*Math.ceil(R/2),e=pick(8,5,2,1)+more,i0=rounded(w,q,n),corner=(i)=>{const c=Math.floor(i/(n+1)),t=i%(n+1)/n,[u,v]=i0[i],U=c===0||c===3?u1:u0,V=c<2?v1:v0,a=c%2?[u,V]:[U,v],b=c%2?[U,v]:[u,V];return t<.5?a.map((x,j)=>mix(x,[U,V][j],t*2)):[U,V].map((x,j)=>mix(x,b[j],t*2-1));};
    const inn=[],out=[],N2=i0.length;for(let i=0;i<=N2;i++){const a=i%N2;inn.push(i0[a]);out.push(corner(a));if(i<N2&&(i+1)%(n+1)===0){const b=(i+1)%N2,A2=corner(a),B2=corner(b);for(let j=1;j<e;j++){inn.push(i0[a].map((x,k)=>mix(x,i0[b][k],j/e)));out.push(A2.map((x,k)=>mix(x,B2[k],j/e)));}}}
    return K(pick(5,4,2,1),0,1).map(t=>out.map((o,i)=>at(mix(o[0],inn[i][0],t),mix(o[1],inn[i][1],t))));};
   const round=(at,w,q,o,l,more=0)=>{const p=rounded([w[0]-o,w[1]+o,w[2]-o,w[3]+o],q+o*.6,R),e=pick(8,5,2,1)+more,m=R+1;return [...p,p[0]].flatMap((a,i,l3)=>i<l3.length-1&&(i+1)%m===0?K(e,0,1).slice(0,-1).map(t=>a.map((x,k)=>mix(x,l3[i+1][k],t))):[a]).map(([u,v])=>at(u,v,l));};
   // A panel with an opening: a bead round it, its return, the glass behind (none in an open side).
   const window=(at,box,w,q,n,{bead=P,c=P,pane=true}={})=>{
    if(hi){face(frame(at,box,w,q),...c,n);if(close)face([[.020,.0005],[.015,.006],[.005,.007],[0,-.002]].map(([o,l])=>round(at,w,q,o,l)),...bead,n);face([round(at,w,q,0,0),round(at,w,q,0,-.024)],...c,U);}
    else if(pane)face(K(3,box[0],box[1]).map(u=>K(4,box[2],box[3]).map(v=>at(u,v))),...c,n);else face(frame(at,box,w,q),...c,n);
    if(pane)face(K(8,w[0]-.008,w[1]+.008).map(u=>K(6,w[2]-.008,w[3]+.008).map(v=>at(u,v,hi?-.016:.006))),glass,GLASS,n);};
   const step=(a,b,n)=>K(Math.max(1,Math.round((b-a)*pick(12,7,3.4,1.7)*(n||1))),a,b),nose=hi?[0,.010,.025,.045,.075,.120,.180].map(e=>NOSE+e):[NOSE,NOSE+.04,NOSE+.180];
   // (openings for the wheels cut into a flank that has no wings: [[distance, height, radius], ...])
   const cuts=S.cut||[],hem=d=>{let y=FOOT(d);for(const [c,q,r] of cuts)if(Math.abs(d-c)<r)y=Math.max(y,q+Math.sqrt(r*r-(d-c)**2));return y;},fine=ds=>{const [a,b]=[ds[0],ds.at(-1)],o=[...ds];for(const [c,,r] of cuts){for(let i=o.length;i--;)if(Math.abs(o[i]-c)<r+.012&&o[i]!==a&&o[i]!==b)o.splice(i,1);for(const d of [c-r-.0005,...K(pick(24,16,9,5),-1,1).map(t=>c+(r-.0002)*Math.sin(t*Math.PI/2)),c+r+.0005])if(d>a&&d<b)o.push(d);}return cuts.length?o.sort((p,q)=>p-q):ds;};
   const low=(ds,c=P)=>face(fine(ds).map(d=>K(pick(8,5,3,2),0,1).map(t=>flank(d,mix(BELT(d),Math.min(hem(d),BELT(d)-.02),t)))),...c,O);
   const arches=()=>{if(hi)twin(()=>{for(const [c,q,r] of cuts){const e=Math.asin(Math.max(-1,Math.min(1,(FOOT(c)-q)/r))),n=K(pick(24,15,8,4),-Math.PI/2+e,Math.PI/2-e).map(t=>[c+r*Math.sin(t),q+r*Math.cos(t)]);rod(n.map(([d,y])=>flat(flank(d,y,-.004))),.0085,...P,pick(6,5,4,4));face([0,1].map(k=>n.map(([d,y])=>{const p=flank(d,y);return [k?.50:p[0]-.006,p[1],p[2]];})),ink,satin,D);face([0,1].map(k=>n.map(([d,y])=>z([.50,k?Math.min(.40,y):y,d]))),ink,satin,O);}});};
   const top=(ds,k0,k1,n,c=P)=>face(ds.map(d=>K(n,k0,k1).map(k=>hood(d,k))),...c,[.2,1,0]);
   // -- ahead of the doors: the nose and the bonnet --
   const ahead=()=>twin(()=>{
    low(nose);top(nose,0,1,pick(14,9,5,3));if(S.opens!=='lid')top(step(NOSE+.18,dBon),0,1,pick(14,9,5,3));
    // (what is seen of the inside when it is lifted)
    if(hero&&S.opens==='front'){const ds=step(NOSE+.05,dBon,.6),c=[tint(paint,.45),PAINT];face(ds.map(d=>K(8,0,1).map(k=>hood(d,k,-.016))),...c,D);face(ds.map(d=>K(4,0,1).map(t=>flank(d,mix(BELT(d),FOOT(d),t),-.016))),...c,I);}
    if(WIDE(NOSE)>.05){const e=[...K(pick(6,4,2,1),FOOT(NOSE),BELT(NOSE)).map(y=>flank(NOSE,y)),...K(pick(10,6,4,2),0,1).slice(1).map(k=>hood(NOSE,k))];face([e,e.map(p=>[0,p[1],p[2]])],...P,F);}
    if(!S.bay){low(step(NOSE+.18,dBon));}
    else{low(step(NOSE+.18,b0));
     const e=K(pick(8,5,3,2),b0,b1);face(e.map(d=>[0,.5,1].map(t=>flank(d,BELT(d)-.034*t))),...P,O);
     if(hi)face(e.map(d=>[0,1].map(t=>{const p=flank(d,BELT(d)-.034);return [p[0]-.020*t,p[1],p[2]];})),...P,D);
     for(const [d,n] of [[b0-.004,B],[b1+.004,F]])face(K(4,FOOT(d)+.01,BELT(d)-.01).map(y=>[0,1].map(t=>{const p=flank(d,y);return [p[0]*t*.99,p[1],p[2]];})),coal,satin,n);
     face(e.map(d=>[0,1].map(t=>{const p=flank(d,BELT(d)-.030);return [p[0]*t*.98,p[1],p[2]];})),coal,satin,D);
     if(b1<dBon-.02)low(step(b1,dBon));}
   });
   const lid=()=>twin(()=>{const ds=step(NOSE+.182,dBon-.004,1.4),n=pick(20,9,5,3);top(ds,.02,1,n);if(!hero)return;face(ds.map(d=>K(n,.02,1).map(k=>hood(d,k,-.014))),tint(paint,.45),PAINT,D);
    const rim=[...K(n,1,.02).map(k=>[ds[0],k]),...ds.slice(1).map(d=>[d,.02]),...K(n,.02,1).slice(1).map(k=>[ds.at(-1),k])];face([rim.map(([d,k])=>hood(d,k)),rim.map(([d,k])=>hood(d,k,-.014))],...P,O);
    // (the stiffeners pressed into its sheet)
    for(const k of [.30,.72])rod(step(NOSE+.30,dBon-.10).map(d=>flat(hood(d,k,-.022))),.012,tint(paint,.45),PAINT,6);});
   const bulkhead=()=>{if(S.opens==='front'||S.opens==='lid')twin(()=>{const d=dBon+.004,e=[...K(4,FOOT(d),BELT(d)).map(y=>flank(d,y)),...K(8,0,1).slice(1).map(k=>hood(d,k,-.004))];face([e,e.map(p=>[0,p[1],p[2]])],coal,satin,F);});};
   const frameRails=()=>{if(S.bay||S.opens==='front'||S.opens==='lid')twin(()=>{const e=K(pick(8,5,3,2),b0??NOSE+.2,b1??dBon);face(e.map(d=>[.500,.460,.420].map(y=>flank(d,y))),...P,O);if(hi)face(e.map(d=>[0,1].map(t=>{const p=flank(d,.500);return [p[0]-.020*t,p[1],p[2]];})),...P,U);face(e.map(d=>[0,1].map(t=>{const p=flank(d,.430);return [p[0]*t*.98,p[1],p[2]];})),ink,plain,U);});};
   // -- from the scuttle back --
   const astern=a=>a<Z+.1?[...step(a,Z+.1,1.2),...step(Z+.1,TAIL,1.4).slice(1)]:step(a,TAIL,1.6);
   const behind=()=>{twin(()=>{
     low([...step(dBon,Z,1.1),...step(Z,TAIL,1.4).slice(1)]);
     const n=pick(14,9,5,3),e=K(n,0,1).map(k=>hood(TAIL,k)),y=(BELT(TAIL)+FOOT(TAIL))/2+.02,m=[0,y,dz(lean(TAIL,y)+.012)];face([e,e.map(()=>m)],...P,B);const f=K(4,0,1).map(t=>flank(TAIL,mix(BELT(TAIL),FOOT(TAIL),t)));face([f,f.map(()=>m)],...P,B);face([[flank(TAIL,FOOT(TAIL)),m],[z([0,FOOT(TAIL),TAIL]),m]],...P,B);
     if(open){const [w0,w1]=S.well;top(step(dBon,w0-.05),0,1,n);top(astern(w1+.05),0,1,n);return;}
     const H=S.hard,[s0,s1]=H.screen,a=H.side[0][0],b=H.side.at(-1)[1],[q0,q1]=H.back||[TAIL,TAIL];
     top(step(dBon,s0),0,1,n);if(a>s0+.004)top(step(s0,a),0,kh,pick(7,4,2,1));
     for(const [u0,u1,...w] of H.side)window(hood,[u0,u1,0,kh],w.slice(0,4),w[4],O,{...(H.bright?{bead:bright}:{}),pane:!H.bare});
     const sp=pick(9,6,3,2);top(step(s1+.030,q0),kh,1,sp);top(step(b,q1),0,kh,pick(7,4,2,1));if(H.back)top(astern(q1),0,1,n);
    });
    if(open){const [w0,w1,wk,r]=S.well;face(frame(hood,[w0-.05,w1+.05,0,2],[w0,w1,wk,2-wk],r,pick(8,5,2,1)),...P,[0,1,0]);
     // the rolled edge of the cockpit and the lining that falls from it
     if(hi)face([[.018,.001],[.012,.008],[.002,.010],[-.008,.004],[-.010,-.012]].map(([o,l])=>round(hood,[w0,w1,wk,2-wk],r,o,l,6)),...P,U);
     const e=round(hood,[w0,w1,wk,2-wk],r,-.008,-.004,6);face([0,.10,.55,1].map((t,i)=>e.map(p=>[p[0]*(1-.03*(i>0)),mix(p[1],Math.max(floor,FOOT(p[2]-dz(0))+.03),t),p[2]])),doorC,hide,F);return;}
    const H=S.hard,[s0,s1]=H.screen,[q0,q1,...w]=H.back||[];
    window((s,d,l)=>hood(d,s,l),[kh,2-kh,s0,s1+.030],[H.hole??.590,2-(H.hole??.590),s0+.036,s1-.016],.040,[0,.6,-1],{bead:H.bright?bright:H.bead?[ink,gloss]:P,pane:!H.bare});
    if(hi&&H.bar!==false)rod(K(6,s0+.03,s1-.014).map(d=>{const p=hood(d,1,-.004);return [0,p[1],p[2]-dz(0)];}),.0080,...bright,pick(7,5,4,4));
    if(H.back)window((s,d,l)=>hood(d,s,l),[kh,2-kh,q0,q1],[1-w[2],1+w[2],w[0],w[1]],.030,[0,1,.4],{bead:H.bright?bright:P,pane:!H.bare});
    if(close)for(const s of [-1,1])rod([[s*.07,TOP(s0-.025)+.006,s0-.01],[s*.28,mix(TOP(s0),TOP(s1),.35),mix(s0,s1,.45)]],.0050,...bright,5);
   };

   // ==== inside: dash, wheel, a bench ====
   const cab=()=>{const q=S.seats.d,h=S.seats.h??1.150,w=S.seats.w??1.10,y=S.seats.y??.760,o=[-(S.seats.side??.290),(S.seats.wheel??1.090),q-.420],by=scr.foot+.10,dy=TOP(scr.foot)-.075,dw=2*Math.min(.53,WIDE(by-.04)*(open?.90:.92));
    face(K(pick(4,3,1,1),(S.well?.[0]??scr.foot)-.01,S.well?.[1]??q+.42).map(d=>[-1,0,1].map(s=>z([s*Math.min(.585,WIDE(q)*.93),floor+.012,d]))),wool,plain,U);
    form(0,[[by-.040,dw-.04,dy-.200,dy+.020],[by-.020,dw,dy-.220,dy+.035],[by+.040,dw,dy-.220,dy+.025],[by+.055,dw-.04,dy-.190,dy]],doorC,satin,{e:5});
    form(0,[[q-.450,w-.12,y-.200,y],[q-.420,w,y-.210,y+.030],[q-.010,w,y-.210,y-.010],[q+.010,w-.10,y-.200,y-.040]],hideC,hide,{e:4.5,seg:22});
    form(0,[[q-.110,w-.12,y-.06,h-.060],[q-.070,w,y-.07,h],[q+.060,w,y-.07,h+.020],[q+.090,w-.08,y-.04,h-.030]],hideC,hide,{e:4,seg:22});
    if(S.seats.second){const e=S.seats.second;form(0,[[e-.450,w-.06,y-.180,y+.010],[e-.420,w+.05,y-.190,y+.040],[e-.010,w+.05,y-.190,y],[e+.010,w-.05,y-.180,y-.030]],hideC,hide,{e:4.5,seg:22});form(0,[[e-.110,w-.08,y-.05,h-.080],[e-.070,w+.05,y-.06,h-.020],[e+.060,w+.05,y-.06,h],[e+.090,w-.05,y-.03,h-.050]],hideC,hide,{e:4,seg:22});}
    if(close)for(let k=-6;k<7;k++)rod([[k*.072*w,y+.028,q-.38],[k*.072*w,y+.012,q-.11],[k*.072*w,y+.070,q-.085],[k*.072*w,h-.05,q-.078]],.0050,tint(hideC,.6),hide,4);
    if(close)for(const x of [-.37,-.22,.16,.31]){drum([x,dy-.07,by+.050],'z',[[.040,-.01],[.042,.010],[.036,.014]],...chrome,pick(16,10,6,4));drum([x,dy-.07,by+.050],'z',[[.036,.011],[.0005,.012]],[.72,.72,.68],plain,pick(16,10,6,4));}
    {const ax=[0,.42,.91],at=turned(z(o),ax),v=g.n,r1=.170;
     spin(g,(r,_,a)=>at(r1+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),S.seats.rim?lin(S.seats.rim):ink,gloss);
     if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(r1,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
     for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0]+0;g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
     rod([[o[0],o[1]-.005,o[2]-.015],[o[0],dy-.10,by]],.016,coal,gloss,pick(8,6,4,4));}
    if(hi&&open)rod([[0,floor+.02,q-.62],[.01,floor+.20,q-.60],[-.01,floor+.33,q-.55]],.009,...bright,pick(8,6,4,4));
    if(close&&open)drum([-.01,floor+.345,q-.545],'y',[[.0005,-.022],[.022,-.014],[.027,.002],[.019,.018],[.0005,.024]],[.80,.79,.75],gloss,12);};

   // ==== a screen that stands by itself ====
   const pane=()=>{const [h0,h1]=scr.half.map(v=>v/2),y0=TOP(scr.foot)-.012,bow=scr.bow||0;
    const at=(u,v,l=0)=>{const w=mix(h0,h1,v),x=u*w,d=mix(scr.foot,scr.head,v)+bow*(u*u)+(scr.vee||0)*Math.abs(u),y=mix(mix(y0,TOP(scr.foot)-(TOP(scr.foot)-hood(scr.foot,.55)[1])*0-.012,0),scr.y,v)-(v<.02?(TOP(scr.foot)-BELT(scr.foot))*.45*Math.abs(u)**2.4:0);return z([x,y,d+l]);};
    const n=pick(14,9,6,3);
    face(K(n,-1,1).map(u=>K(pick(5,3,2,1),.03,.97).map(v=>at(u*.985,v))),glass,GLASS,F);
    const c=scr.frame==='own'?P:bright,o=[...K(n,-1,1).map(u=>at(u,1)),...K(2,.99,0).slice(1).map(v=>at(1,v)),...K(n,1,-1).slice(1).map(u=>at(u,0)),...K(2,0,.99).slice(1).map(v=>at(-1,v))];
    g.tube([...o,o[0]],scr.thick??.013,scr.thick??.013,{sides:pick(8,6,4,3),c:c[0],m:c[1]});
    if(hi&&scr.split)g.tube([at(0,0),at(0,1)],.008,.008,{sides:pick(6,5,4,3),c:c[0],m:c[1]});};

   // ==== the cover: its own shell, a little proud of the body ====
   const cover=()=>{const T=S.soft,c=[lin(T.colour),cloth],t=flow(T.top),b=flow(T.belt),w=flow(T.wide),p=flow(T.power),ov=(d,k)=>{const a=k*Math.PI/2,e=2/p(d),y=b(d);return [w(d)*Math.max(0,Math.cos(a))**e,y+(t(d)-y)*Math.sin(a)**e,d];},at=skin(both(ov),d=>d),doors=Array.isArray(T.door[0])?T.door:[T.door],d0=doors[0][0],d1=doors.at(-1)[1],v1=doors[0][5],k=T.kh??.5,n=pick(9,6,3,2);
    twin(()=>{for(const [a0,a1,x0,x1,v0,v2,r] of doors)window(at,[a0,a1,0,k],[x0,x1,v0,v2],r,O,{c,bead:c,pane:false});
     if(T.from<d0)face(step(T.from,d0,2).map(d=>K(n,0,k).map(q=>at(d,q))),...c,[1,1,0]);
     face(step(d1,T.to,1.6).map(d=>K(n,0,k).map(q=>at(d,q))),...c,[1,1,0]);
     if(!T.back)face(step(T.from,T.to,1.5).map(d=>K(n,k,1).map(q=>at(d,q))),...c,U);
     else{face(step(T.from,T.back[0],1.5).map(d=>K(n,k,1).map(q=>at(d,q))),...c,U);face(step(T.back[1],T.to,1.5).map(d=>K(n,k,1).map(q=>at(d,q))),...c,U);}
     // the hem, and the inside of the cloth
     if(hi){rod([...K(pick(8,5,3,2),d1,T.to).map(d=>flat(at(d,0,.002))),...K(pick(12,8,4,2),0,1).slice(1).map(q=>flat(at(T.to,q,.002)))],.0085,...c,pick(7,5,4,4));rod(K(pick(12,8,4,2),0,1).map(q=>flat(at(T.from,q,-.004))),.0100,...(T.head?bright:c),pick(7,5,4,4));
      face(step(T.from,T.to,1.2).map(d=>K(n,d>d0&&d<d1?v1:0,1).map(q=>at(d,q,-.014))),tint(c[0],.55),cloth,D);}
     // the seams over two bows
     if(close)for(const d of T.seams||[])rod(K(pick(14,9,4,2),v1+.06,1).map(q=>flat(at(d,q,.001))),.0045,...c,5);});
    if(T.back){const [q0,q1,...h]=T.back;window((s,d,l)=>at(d,s,l),[k,2-k,q0,q1],[1-h[2],1+h[2],h[0],h[1]],.030,[0,1,.6],{c,bead:T.head?bright:c,pane:S.opens!=='roof'});}};

   // ==== the nose: grille and lamps ====
   const row=y=>{const p=[];for(const e of [0,.004,.010,.020,.035,.055,.080,.110,.142,.20,.30,.45]){const d=NOSE+e,b=BELT(d),x=y<=b?under(d,y)[0]:(()=>{const t=unit((y-b)/Math.max(.001,TOP(d)-b));return WIDE(d)*Math.max(0,1-t**POWER(d))**(1/POWER(d));})();p.push([x,y,lean(d,y)-.004]);}return p;};
   const on=(x,y,l=0)=>{const p=row(y);let i=0;while(i<p.length-2&&p[i+1][0]<x)i++;const a=p[i],b=p[i+1],t=unit((x-a[0])/((b[0]-a[0])||1));return z([x,y,mix(a[2],b[2],t)-l]);};
   const front=()=>{const Q=S.grille;twin(()=>{
     if(Q.kind==='bars'){const [y0,y1]=Q.y,w=Q.half;
      face(K(pick(14,9,5,3),y0,y1).map(y=>K(6,0,1).map(t=>on(w(y)*t,y,.002))),...(hi?Q.back?[lin(Q.back),satin]:[deep,grille]:[steel,METAL]),F);
      const n=pick(Q.count||9,Math.round((Q.count||9)*.7),4,0),X=Math.max(...K(8,y0,y1).map(w));for(let j=0;j<n;j++){const x=j*((X-.012)/(n-1)),ys=K(pick(14,9,5,2),y0,y1).filter(y=>w(y)>x+.002);if(ys.length>1)rod(ys.map(y=>flat(on(x,y,.006))),hero?.0052:.0065,...(j?bright:[steel,METAL]),pick(5,4,4,4));}
      if(Q.mesh&&close)for(const y of K(hero?16:9,y0+.02,y1-.02))rod(K(5,0,1).map(t=>flat(on(w(y)*t,y,.007))),.0030,...bright,4);
      if(hi){const c=Q.rim==='own'?P:bright;rod([...K(pick(16,10,6,3),y0,y1-.004).map(y=>flat(on(w(y),y,.005))),flat(on(0,y1+.004,.005))],Q.thick||.0095,...c,pick(7,5,4,4));rod(K(4,1,0).map(t=>flat(on(w(y0)*t,y0,.005))),Q.thick||.0095,...c,pick(7,5,4,4));}
     }else if(Q.kind==='ribs'){const [y0,y1]=Q.y,n=pick(Q.count||18,Math.round((Q.count||18)*.7),6,3);
      // (bright blades that run round the prow and die out along the bonnet)
      const x=(d,y)=>{const b=BELT(d);if(y<=b)return under(d,y)[0];const t=unit((y-b)/Math.max(.001,TOP(d)-b));return WIDE(d)*Math.max(0,1-t**POWER(d))**(1/POWER(d));},pt=(d,y,l)=>{const X=x(d,y);return z([X+l*unit(X/.03),y,lean(d,y)-(X<.05?l:l*.3)]);};
      for(let j=0;j<n;j++){const t=j/(n-1),y=mix(y0,y1,t),e=Q.run(t),N3=pick(14,9,5,3),h=(y1-y0)/(n-1)*.34,rise=d=>y+(Q.rise||0)*unit((d-NOSE)/1.2);
       const ds=K(N3,0,1).map(s=>NOSE+(e-NOSE)*s**1.8),blade=(o,l)=>[...(WIDE(NOSE)>.03?[z([0,y+o*h,lean(NOSE,y)-l-.014])]:[]),...ds.map(d=>pt(d,rise(d)+o*h*(1-.75*unit((d-e+.18)/.18)),l))];
       face([blade(-1.5,.0015),blade(1.5,.0015)],deep,grille,[1,0,-1]);if(far)continue;face([blade(-1,.002),blade(-.6,.009),blade(.6,.009),blade(1,.002)],...bright,[1,.3,-1]);}
     }
    });};
   const lamps=()=>{const L=S.lamps;if(!L)return;twin(()=>{
     if(L.kind==='bowl'){const c=L.at,o=turned(z(c),[.04,.03,-1]),M=pick(30,20,10,6),s=L.r/.095;spin(g,o,(hi?[[.0005,-.150],[.036,-.140],[.066,-.108],[.086,-.062],[.095,-.018],[.097,.004],[.090,.010],[.083,.004]]:[[.0005,-.13],[.080,-.07],[.096,.006]]).map(([r,l])=>[r*s,l*s]),M,...(L.own?P:chrome));spin(g,o,[[.086,.004],[.068,.018],[.036,.028],[.0005,.032]].map(([r,l])=>[r*s,l*s]),M,[.80,.82,.84],LENS);
      if(L.bar)rod([[0,L.bar,c[2]+.06],[.260,L.bar,c[2]+.06],[c[0],L.bar+.02,c[2]+.05],[c[0],c[1]-.09*s,c[2]+.03]],.015,...(L.own?P:bright),pick(9,6,4,4));}
     else if(L.kind==='pod'){const o=L.at,s=L.r/.088;g.loft([[-.050,.80],[-.034,1],[.010,.98],[.070,.80],[.130,.50],[.180,.16]].map(([v,k])=>({x:o[0],z:dz(o[2]+v*s*(L.long||1)),w:.176*k*s*(L.slim||1),top:o[1]+.088*k*s,bot:o[1]-.088*k*s,e:2.05})),{seg:pick(26,16,9,6),sub:pick(3,2,1,1),c:L.own?paint:steel,m:L.own?PAINT:CHROME});
      const M=pick(26,16,9,6),q=turned(z(o),[0,.05,-1]),R2=(r,l,a)=>{const p=q(r,l,a);return [o[0]+(p[0]-o[0])*(L.slim||1),p[1],p[2]];};spin(g,R2,[[.074,.044],[.072,.050],[.045,.070],[.0005,.078]].map(([r,l])=>[r*s,l*s*(L.long||1)]),M,[.80,.82,.84],LENS);if(hi)spin(g,R2,[[.088,.034],[.090,.046],[.084,.056],[.074,.054]].map(([r,l])=>[r*s,l*s*(L.long||1)]),M,...chrome);}
    });};
   // ==== lines, louvres, handles ====
   const s=(at,pts,w=.0045,l=.0030,c=[shut,satin])=>grid(g,pts.map(([u,v],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-w,w].map(o=>at(u-(b[1]-a[1])/q*o,v+(b[0]-a[0])/q*o,l));}),...c,false),m=pick(18,11,5,2);
   const slats=()=>{const L=S.slats;if(!L||!close)return;twin(()=>{if(L.kind==='bars'){for(const [y,a,b] of L.rows)rod(K(10,a,b).map(d=>flat(flank(d,y,.003))),.0055,...bright,5);return;}
     const [a,b,n,y0,y1,slant=.05]=L.at;for(let j=0;j<n;j++){const d=mix(a,b,j/(n-1)),t0=typeof y1==='function'?y1(d):y1,p=K(4,0,1).map(t=>flat(flank(d+slant*t,mix(t0,y0,t),.003)));if(L.dark)rod(p,.0085,ink,satin,5);else{rod(p,.0085,...P,6);rod(K(3,0,1).map(t=>flat(flank(d+.013+slant*t,mix(t0,y0,t),.001))),.0040,ink,satin,4);}}});};
   const joints=()=>{if(!hi)return;twin(()=>{const [j0,j1]=S.door,lo=S.sill??.470,hinge=S.hinge??j1;
     if(!S.bay&&S.hinged!==false)s(hood,K(m,NOSE+.10,dBon).map(d=>[d,1]),.004);
     s(hood,K(m,0,1).map(k=>[dBon,k*.98]));s(flank,K(4,FOOT(dBon)+.06,BELT(dBon)).map(y=>[dBon,y]));
     s(flank,[...K(m,BELT(j0)-.010,lo+.012).map(y=>[j0+(S.rake||0)*unit((BELT(j0)-y)/.6),y]),...K(m,j0+.012+(S.rake||0),j1-.012).map(d=>[d,lo]),...K(m,lo+.012,BELT(j1)-.010).map(y=>[j1,y])]);
     if(open)for(const d of [j0,j1])s(hood,K(4,0,S.well[2]).map(k=>[d,k]));
     if(close&&!S.smooth)for(const y of [.600,BELT(hinge)-.13])drum([under(hinge,y)[0]+.005,y,hinge],'y',[[.0005,-.032],[.011,-.030],[.011,.030],[.0005,.032]],...P,9);
     if(S.handle!==false){const h=(hinge===j1?j0+.09:j1-.09),y=BELT(h)-.075,x=under(h,y)[0]+.004,e=hinge===j1?1:-1;drum([x,y,h],'x',[[.018,-.002],[.018,.010],[.008,.014],[.008,.030]],...bright,pick(12,9,6,4));rod([[x+.030,y,h-.006*e],[x+.036,y-.002,h+.060*e],[x+.034,y-.008,h+.110*e]],.0075,...bright,pick(7,5,4,4));}
     if(close&&S.bead!==false)rod(K(26,dBon,TAIL-.05).map(d=>flat(flank(d,BELT(d)-.004,.001))),.0058,...P,5);
     if(S.boot){const [a,b,k]=S.boot;s(hood,[...K(6,.99,k+.05).map(q=>[a,q]),...K(m,a+.03,b-.03).map(d=>[d,k]),...K(6,k+.05,.99).map(q=>[b,q])]);if(close)rod([[0,TOP(b)+.022,b-.04],[.05,TOP(b)+.020,b-.04]],.0085,...bright,6);}
    });};
   // ==== bumpers and tail lamps ====
   const ends=()=>{const Q=S.bumpers;if(Q&&hi)for(const [d,y,x,e,w=.040,dip=1] of Q){const n=pick(24,15,7,4),r=t=>{const u=Math.abs(t);return [t*x,y-.050*dip*Math.exp(-((u/.22)**2)),d+e*(-.10*(2-dip)*u**(2.4+2*(1-dip))+.035*dip*Math.exp(-((u/.20)**2)))];};
      const pts=K(n,-1,1).map(r);face([[-w,0],[-w*.72,.014],[0,.022],[w*.72,.014],[w,0]].map(([o,l])=>pts.map(p=>z([p[0],p[1]+o,p[2]+l*e]))),...bright,[0,0,e]);face([[-w,0],[w,0]].map(([o])=>pts.map(p=>z([p[0],p[1]+o,p[2]-.004*e]))),...bright,[0,0,-e]);
      twin(()=>rod([[.300,y,d-.01*e],[.300,y+.01,d-.20*e],[.270,Math.max(y,.36),d-.42*e]],.016,...bright,pick(8,6,5,4)));}
    const T=S.tail;twin(()=>{if(T.kind==='post'){const o=T.at;rod([[o[0],o[1]-.03,o[2]-.11],[o[0],o[1],o[2]-.04]],.013,...bright,pick(8,6,4,4));drum(o,'z',[[.0005,-.080],[.024,-.060],[.040,-.020],[.044,.000],[.036,.008]],...chrome,pick(20,12,7,5));drum(o,'z',[[.036,.004],[.022,.014],[.0005,.018]],scarlet,LIGHT,pick(20,12,7,5));}
     else for(let [x,y,d,r,q=1] of T.on?T.on.map(([d,k,...o])=>[...wing(d,k),...o]):T.at){const v=pick(20,12,7,5),e=(a,l,b)=>[x+a*Math.cos(b),y+a*q*Math.sin(b),dz(d+l)];spin(g,e,[[r*1.22,-.03],[r*1.22,.006],[r,.010]],v,...bright);spin(g,e,[[r,.008],[r*.6,.018],[.0005,.022]],v,scarlet,LIGHT);}});};
   // ==== an engine: a plated V8 whose pipes run out and down ====
   const motor=()=>{const M=S.motor;if(!M||far)return;const d=M.d,y=M.y??.800,c=M.colour?[lin(M.colour),gloss]:[[.40,.036,.028],gloss],w0=.150,n=hi?4:2;
    form(0,[[d,.300,.480,y-.04],[d+.50,.300,.480,y-.04]],...c,{e:7,seg:16,sub:1});
    twin(()=>{form(w0,[[d-.010,.100,y-.030,y+.080],[d+.012,.124,y-.044,y+.092],[d+.480,.124,y-.044,y+.092],[d+.500,.100,y-.030,y+.080]],...(M.covers?[lin(M.covers),gloss]:bright),{e:5,seg:14,sub:1});
     for(let j=0;j<n;j++){const e=d+.050+j*(hi?.125:.36);rod([[w0+.03,y-.080,e],[w0+.110,y-.088,e+.012],[w0+.146,y-.160,e+.040],[w0+.150,y-.280,e+.090],[w0+.160,.455,e+.140]],.0225,...bright,pick(12,8,5,4));if(close)drum([w0,y+.092,e],'y',[[.013,-.002],[.013,.012],[.0005,.016]],...chrome,10);}
     if(hi)drum([w0+.166,.450,d+.380],'z',[[.0005,-.28],[.034,-.27],[.040,.10],[.034,.24],[.0005,.25]],...bright,pick(16,10,6,4));});
    form(0,[[d+.040,.110,y,y+.120],[d+.060,.130,y-.020,y+.134],[d+.420,.130,y-.020,y+.134],[d+.440,.110,y,y+.120]],...bright,{e:4,seg:14,sub:1});
    if(hi)drum([0,y-.120,d-.020],'z',[[.0005,-.050],[.070,-.046],[.076,-.030],[.060,-.024],[.076,-.018],[.070,-.002],[.0005,.004]],...bright,pick(22,14,8,5));};

   // ==== what stays, then what moves ====
   const tool={ctx,kit,rod,drum,form,face,z,flat,hood,flank,on,wing,pick,K,P,N,bright,chrome,ink,coal,satin,gloss,hide,plain,spin,turned,lin,s,TOP,BELT,WIDE,step};
   const clip=()=>{ahead();front();slats();if(!S.fixed){lamps();if(W.pieces.length>1&&S.opens==='front')wings(W.pieces[0]);}S.nose?.(tool);if(S.opens==='lid'){mark.a=g.n;lid();S.cap?.(tool);}};
   if(W.pieces.length)wells();motor();if(W.pieces.length===1)wings(W.pieces[0]);else for(const q of S.opens==='front'&&!S.fixed?W.pieces.slice(1):W.pieces)wings(q);if(S.fixed)lamps();boards();frameRails();
   behind();arches();cab();if(open&&!scr.none)pane();ends();joints();S.more?.(tool);
   if(S.opens==='roof'){clip();mark.a=g.n;cover();}else{if(S.soft)cover();bulkhead();mark.a=g.n;clip();}
   // (what moves is marked in the place of its pivot, since vertices may still be left out before the opener comes to them)
   if(hero&&S.opens)for(let i=mark.a;i<g.n;i++)g.v[i*17+13]=MOVES;
  }};
 };
 const openers=()=>({[name]:({g,G})=>{const [f,x,y,d]=S.pivot?[7.5,0,...S.pivot]:[21.5,0,0,0];for(let o=0;o<g.v.length;o+=17)if(g.v[o+13]===MOVES){g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=G.z0+d;g.v[o+16]=f;}}});
 return {shapes,wheels:{[name]:{polished:true,count:5,width:.036,lip:.027,twist:0,dish:.026,bright:true,hub:true,taper:[1.30,.90,.86,1.16],tone:'#c9cccd',cap:'#dcdedd',...wheel}},features,openers};
}
