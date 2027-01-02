// For castings of the 100% series that are like no other car: nothing of the usual body is kept, only the wheels, and the car is drawn from
// sections of its own (road100-fine-23.js). No scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {flow} from './road100-prewar.js?v=2';
import {mix,unit} from './road100-trim.js?v=1';

// spec {front: from the nose to the front axle, length, seat, cabin [a, d]: where it lies, foot, head, central}; draw(t) draws the car.
export function bare(name,S,draw,wheel={}){
 const E=S.length,[c0,c1]=S.cabin,shapes={[name]:{front:S.front,length:E,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.20,shoulder:[.030,.025],sill:.340,flare:[0,.5,.6],sidewall:[0,0],arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.700,.690,.600],[E*.3,.790,.780,.700],[E*.7,.820,.810,.700],[E,.700,.690,.600]],nose:[[.34,.01],[.60,0],[.69,.004]],tail:[[.34,.01],[.50,0],[.69,.004]],sweep:[.010,.010],central:S.central,
  cabin:{open:{foot:[c0,.4],top:[c0+.1,.4,1],bow:0,bare:true},solo:true,a:c0,b:c0+.1,c:c1-.1,d:c1,base:.40,roof:.38,door:S.seat+.06,quarter:S.seat+.2,frit:.5},seat:S.seat,trimming:['#1d1e20','#17181a',true],cuts:[[0,.5,1],[0,1]],hem:(d,o)=>Math.max(o,.340),floor:()=>.340}};
 const features=kit=>{const {C,CHROME,METAL,steel,tint,grid}=kit,{shop,spin,turned}=clubTools(kit),satin=C(.42,.1,.35),gloss=C(.12,.06,.09),hide=C(.66,.03,.04),plain=C(.62,.02,.05);
  return {[name]:ctx=>{const {g,G,hero,close,hi,far,paint,PAINT,dz}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid);undress(g);
   const z=p=>[p[0],p[1],dz(p[2])],flat=p=>[p[0],p[1],p[2]-dz(0)],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
   const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
   // The skin through sections [d, [x, y], ...]: from the middle line above to the one below, each the same number of points. at(d, s, lift): s runs 0 to 1.
   const hull=secs=>{const m=secs[0].length-1,X=range(m-1,t=>flow(secs.map(s=>[s[0],s[1+Math.round(t*(m-1))][0]]))),Y=range(m-1,t=>flow(secs.map(s=>[s[0],s[1+Math.round(t*(m-1))][1]])));
    const raw=(d,s)=>{const u=unit(s)*(m-1),i=Math.min(m-2,Math.floor(u)),t=u-i,f=(F,o)=>{const p=k=>k<0?o*F[1](d):k>=m?o*F[m-2](d):F[k](d),[a,b,c,e]=[p(i-1),p(i),p(i+1),p(i+2)];return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-e)*t*t+(3*b-a-3*c+e)*t**3);};return [Math.max(0,f(X,-1)),f(Y,1),d];};
    const at=(d,s,l=0)=>{const p=raw(d,s);if(!l)return z(p);const e=.004,a=raw(d+e,s),b=raw(d,Math.min(1,s+e)),q=raw(d,Math.max(0,s-e)),A=[a[0]-p[0],a[1]-p[1],e],B=[b[0]-q[0],b[1]-q[1],0],n=[-A[2]*B[1],A[2]*B[0],A[0]*B[1]-A[1]*B[0]],k=Math.hypot(...n)||1;return z(p.map((v,i)=>v-l*n[i]/k));};
    return {at,raw};};
   draw({ctx,kit,rod,drum,form,face,z,flat,pick,K,spin,turned,lin,hull,paint:[paint,PAINT],P:[paint,PAINT],bright:[[.78,.78,.79],C(.13,.92,.50)],chrome:[steel,CHROME],metal:METAL,shut:[tint(paint,.13),satin],ink:[.010,.011,.012],coal:[.022,.023,.026],satin,gloss,hide,plain});}};};
 return {shapes,wheels:{[name]:{polished:true,count:5,width:.036,lip:.027,twist:0,dish:.026,bright:true,hub:true,taper:[1.30,.90,.86,1.16],tone:'#c9cccd',cap:'#dcdedd',...wheel}},features,openers:()=>({})};
}
// Marks what was drawn since vertex v as the steering wheel, which turns about o.
export const steers=(g,v,[x,y,Z])=>{for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=Z;g.v[k+16]=3;}};
