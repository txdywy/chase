// What the club's cars on shells of their own share (roadrlc-3.js and on): lamps under a brow, the lines round the side glass, a wrapped
// screen's edge, rings on the tyres, made-up plates. No scans, no third-party meshes, no marks.
import {mix,smooth} from './road100-trim.js?v=1';

export const FIVE={polished:true,count:5,width:.0340,lip:.034,twist:0,dish:.030,taper:[1.0,.92,.95,1.30],caliper:'#1c1d20',cap:'#e0e3e6'};
export const TEN={count:10,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.90,1.0,1.1,1.2],cap:'#d9dcdf'};
export const RED=[.72,.016,.020],PALE=[.80,.79,.75];
export const both=(...f)=>(...a)=>f.forEach(q=>q(...a));
// a ring on each tyre: how far in from the tread, how wide, its colour
export const rings=(o,w,c)=>(ctx,{enamel},{hoop})=>{for(const k of [0,1]){const R=k?ctx.G.rR:ctx.G.rF;hoop(ctx,k,[[R-o,.0010],[R-o-.002,.0060],[R-o-w,.0060],[R-o-w-.002,.0010]],c,enamel);}};
export const plate=(word,y,l=.014,w=.250)=>(ctx,kit,{tag})=>{if(ctx.hero)tag(ctx,y,ctx.stern(0,y,l)[2],1,word,[.012,.012,.013],[.86,.86,.84],w,.074);};
// a lamp in a plated ring under a hood of the wing
export const hooded=(t,x,y,q,h=.044)=>{const {hi,disc,prow,chrome,clear,LENS,grid,g,range,pick,paint,PAINT,twin}=t;twin(()=>{disc(prow,x,y,.006,!hi?[[q,.0005,.010,clear,LENS]]:[[q*1.13,q*1.03,.004,...chrome],[q*1.03,q*.95,.024,...chrome],[q*.95,q*.42,.014,clear,LENS],[q*.42,.0005,.028,clear,LENS]]);
 if(hi&&h)grid(g,range(pick(18,12,7),v=>{const a=mix(-.18,Math.PI+.18,v),n=.25+.75*smooth(Math.sin(Math.max(0,Math.min(Math.PI,a)))*1.3);return [[1.12,-.004],[1.16,h*n],[1.28,(h+.006)*n],[1.52,-.004]].map(([m,l])=>prow(x+q*m*Math.cos(a),y+q*m*Math.sin(a)*.98,l));}),paint,PAINT);});};
// points on the side glass: P(distance, height, lift); T: the head of the glass; belt: its foot
export const glassline=(t,drop,base=.79)=>{const {pane,rail,bonnet}=t;return {P:(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.003));return [q[0]+l,q[1],q[2]];},T:d=>rail(d)[1]-drop,belt:d=>bonnet(d,base)[1]+.006};};
// an upright band across the glass, from its foot at d0 to its head at d1
export const post=(t,{P,belt},d0,d1,w,c,l=.006,n)=>{const {grid,g,range,hi,rail}=t;grid(g,range(n||(hi?5:2),v=>[-1,1].map(s=>P(mix(d0,d1,v)+s*w,mix(belt(d0)-.02,rail(d1)[1]-.006,v),l))),...c,true);};
// bright lines round the screens: [head, foot] of the front one, the whole of the hind one up to `w` of its width
export const screens=(t,{front=true,back=.90,side=0,c})=>{const {close,hero,g,range,screen,chrome}=t,m=c||chrome;if(!close)return;const tube=p=>g.tube(p,.0076,.0060,{sides:hero?6:4,c:m[0],m:m[1]});
 if(front){tube(range(8,v=>{const p=screen(0,.985,v*(side||1));return [p[0],p[1]+.006,p[2]];}));tube(range(10,v=>{const p=screen(0,.016,v*(side||1));return [p[0],p[1]+.008,p[2]];}));if(side)tube(range(8,v=>{const p=screen(0,mix(.016,.985,v),side);return [p[0]+.002,p[1]+.005,p[2]];}));}
 if(back)tube([...range(8,v=>{const p=screen(2,.03,v*back);return [p[0],p[1]+.006,p[2]];}),...range(8,v=>{const p=screen(2,mix(.03,.96,v),back);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,v=>{const p=screen(2,.97,back*(1-v));return [p[0],p[1]+.006,p[2]];})]);};
// a bumper across a face: [height of its middle, half its height, how far it stands, half its length]; bend as in road100-tailor.js
export const bar=(t,f,[y,h,l,x],bend,c)=>t.beam(f,x,[[y-h,-.004],[y-h*.90,l*.55],[y-h*.50,l*.92],[y,l],[y+h*.50,l*.86],[y+h*.92,l*.48],[y+h,-.004]],bend,c);
export const slats=(t,d,x1=.62)=>{const {close,twin,line,bonnet,deep,grille}=t;if(close)for(let j=0;j<12;j++)twin(()=>line(bonnet,[[d,.040+j*x1/12],[d+.026,.040+j*x1/12]],.0080,deep,grille,.003));};
