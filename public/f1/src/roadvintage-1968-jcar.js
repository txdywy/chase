// The Ford J-Car of 1968 (roadvintage-redline.js says how it is made), with its paper stickers: a black one in a white disc on the nose and
// behind each door, a black band between white edges along the sill.
import {pack as jcar} from './road10h.js?v=2';
import {donorPack} from './road100-donor.js?v=3';
import {clubTools} from './roadclub.js?v=5';
import {original,plain,onto,move,paper,black} from './roadvintage-redline.js?v=1';
const CUT=2.53,mix=(a,b,t)=>a+(b-a)*t;
// The American cars have their wheel on the right: it, its column and the dials change sides.
const righthand=ctx=>{
 const {g,G}=ctx,S=17,on=i=>{const o=i*S,x=g.v[o],y=g.v[o+1],d=g.v[o+2]-G.z0;return g.v[o+16]===3||y>.60&&y<.74&&d>1.485&&d<1.72&&x>-.31&&x<-.26||y>.645&&y<.735&&d>1.585&&d<1.606&&Math.abs(x)<.43;};
 const all=new Set();for(let i=0;i<g.n;i++)if(on(i))all.add(i);
 for(let t=0;t<g.i.length;t+=3)if(all.has(g.i[t])&&all.has(g.i[t+1])&&all.has(g.i[t+2])){const k=g.i[t+1];g.i[t+1]=g.i[t+2];g.i[t+2]=k;}
 for(const i of all){const o=i*S;g.v[o]*=-1;g.v[o+3]*=-1;if(g.v[o+16]===3)g.v[o+13]*=-1;}
};
const stickers=(ctx,kit)=>{
 const {g,G,hi,close,hero,far}=ctx,{range,grid,C}=kit,{letters}=clubTools(kit),satin=C(.60,.02,.20);if(far)return;
 const from=g.n,n=hero?36:close?24:9,nose=onto(ctx,'y',[-.5,.5,.2,.9]),side=onto(ctx,'x',[1.1,3.2,.2,.9]);
 const up=(x,d,l)=>[x,nose(x,d)+l,G.z0+d],flank=s=>(d,y,l)=>[s*(side(d,y)+l),y,G.z0+d];
 const one=(at,a,b,r,s)=>{
  grid(g,range(n,u=>(close?[1,.66,.33,.001]:[1,.001]).map(v=>at(a+r*v*Math.cos(u*2*Math.PI),b+r*v*Math.sin(u*2*Math.PI),.005))),paper,satin);
  for(const q of [[[-.09,-.62],[.20,-.62],[-.09,.62],[.20,.62]],[[-.40,.26],[-.08,.62],[-.40,.04],[-.08,.30]],[[-.36,-.66],[.44,-.66],[-.36,-.44],[.44,-.44]]])grid(g,[q.slice(0,2),q.slice(2)].map(row=>row.map(([x,y])=>at(a+s*r*x,b+r*y,.0085))),black,satin);};
 one(up,0,.47,.150,-1);
 for(const s of [-1,1]){const at=flank(s);one(at,2.72,.600,.140,-s);
  const band=(y0,y1,c,l,d0=1.16,d1=2.96)=>{for(const [a,b] of [[d0,Math.min(d1,CUT-.004)],[Math.max(d0,CUT+.004),d1]])if(b>a)grid(g,range(close?12:2,u=>range(close?3:1,v=>at(mix(a,b,u),mix(y0,y1,v),l))),c,satin);};
  band(.300,.420,paper,.004);band(.313,.354,black,.006);band(.366,.407,black,.006);band(.300,.420,paper,.0085,1.62,1.84);
  if(close)letters(g,(d,y,l)=>at(1.73-s*(d-1.73),y,l+.010),'FORD',1.73,.360,.170,.062,black,satin,{pen:.22});}
 move(ctx,from,d=>d>CUT);
};
export const pack=donorPack([
 original({pack:jcar,car:'jcar',key:'vintage-6214-us-green',frame:true,cabin:{sideOpen:undefined},shape:{engine:'rear',rhd:true,trimming:['#1b1c1f','#101113',true]},bits:[[.56,.76,.79,.98,1.30,1.52],[.60,1.0,.63,.68,2.26,2.44]],
  // (no lamp of it has any paint or glass)
  after:(ctx,kit)=>{righthand(ctx);plain(ctx,(x,y,d,c)=>x>.38&&y>.42&&d<.80);stickers(ctx,kit);}}),
]);
