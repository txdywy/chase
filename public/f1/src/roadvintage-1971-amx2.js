// Original US 1971 6460 AMX/2: the die-cast body is independently
// reconstructed from photos, including two separate real engine shutters.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {fit} from './road100-sport.js?v=2';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=4';
import {lin,STRIDE} from './mesh.js?v=5';
import {K as MAT} from './car.js?v=7';
import {facing} from './road21forms.js?v=1';
const key='vintage-6460-us-yellow',L=4.33,A=.84,WB=2.63,Z=A+WB,Y=1.16,D0=2.88,D1=4.12,HW=.68,PIN=.075;
const shape=fit({...shell,length:L,front:A,eliteCompactLOD:true,ownDoors:true,sill:.245,clearance:.02,fairing:.068,crisp:.01,shoulder:[.068,.055],sidewall:[.003,.004],eye:.31,arches:[[.315,.015,0,1],[.347,.01,0,1]],well:d=>.45+.12*bump(d-A,.42)+.14*bump(d-Z,.48),
body:[[0,.775,.653,.732],[.08,.797,.707,.780],[.23,.826,.779,.820],[.48,.851,.829,.878],[.84,.864,.878,.912],[1.10,.873,.889,.939],[1.43,.885,.886,.974],[1.68,.894,.889,.982],[1.93,.895,.884,.976],[2.20,.897,.887,.980],[2.50,.898,.892,1.008],[2.77,.902,.909,1.043],[2.98,.907,.929,1.069],[3.22,.912,.950,1.068],[3.47,.917,.964,1.054],[3.72,.907,.958,1.035],[3.95,.883,.931,.998],[4.15,.855,.901,.964],[L,.822,.875,.915]].map(([d,w,h,c])=>[d,c,h,w]),
nose:[[.32,.10],[.41,.048],[.55,.013],[.71,.005],[.80,.022]],tail:[[.30,.072],[.45,.036],[.61,.009],[.76,.003],[.83,.02]],sweep:[.048,.039],
roof:[[1.43,.969],[1.57,1.023],[1.76,1.117],[1.9,1.151],[2.12,1.172],[2.38,1.176],[2.64,1.164],[2.83,1.110],[2.95,1.066]],pull:.045,
cabin:{a:1.43,b:1.92,c:2.60,d:2.99,base:.79,roof:.695,door:2.55,quarter:2.76,crown:.029,round:.08,blend:.22,margin:[.96,.83],trim:.01,header:.06,frit:.8,periodSeat:true,sideOpen:true,closed:true,glassTint:'#809ba4'},seat:2.36,trimming:['#242523','#181b19',true],
lid:{start:D0,end:D1,half:()=>HW,open:.57,c:'#252724',m:[.52,.04,.24]},
bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.016*bump(d-A,.53)*bump(Math.abs(x)-.69,.22)+.016*bump(d-Z,.58)*bump(Math.abs(x)-.74,.18);},
sideWidth(d,y,{w,t,top,axles}){return w-.014-.041*t*t-.022*bump(d-2.0,.63)*bump(y-.48,.21)+lipOver(axles,d,y,top,.015);},
hem:(d,o)=>Math.max(o,.245+.045*bump(d,.27)+.02*bump(d-L,.30)),floor:()=>.245},[.315,.347])(WB);
const wheel={...five,count:5,width:.039,lip:.026,dish:.028,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const dark=lin('#242523'),black=lin('#171a18'),cast=lin('#c9cbc3'),edge=lin('#353632'),ruby=lin('#c65821');
export const pack=tailor(key,{shape,wheel,parts:t=>{
const {ctx,g,G,dz,hero,hi,close,pick,grid,range,bonnet,side,stern,prow,twin,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.56,.03,.25),face=facing(g,grid);
const p=(x,y,d)=>[x,y,dz(d)],K=(n,a,b)=>range(n,u=>mix(a,b,u)),z=(x,d,l=0)=>{const q=bonnet(d,Math.abs(x));return [Math.sign(x||1)*q[0],q[1]+l,q[2]];};
const bayTop=(d,x)=>bonnet(d,x)[1];
// The original die-cast roof flows into a solid painted rear panel, not
// a modern rear screen. Preserve the real front glazing and add the two
// small translucent rear quarter panes inside the open side apertures.
twin(()=>{
 const quarter=(d,u)=>{const lo=bonnet(d,shape.cabin.base)[1]-.023,hi=ctx.rail(d)[1]-.018,y=mix(lo+.012,hi,u),q=ctx.pane(d,y);return[q[0]-.005,q[1],q[2]];};
 face(K(pick(12,8,5,3),2.58,2.865).map(d=>K(pick(6,4,3,2),0,1).map(u=>quarter(d,u))),lin('#718d99'),[MAT.GLASS,.12,.95,.85],[1,0,0]);

 // Original zinc engine visible beneath each shutter, cavity beneath molded lip.
 g.loft([[D0+.08,.46,.57,.79],[D0+.18,.50,.565,.85],[D1-.20,.50,.56,.86],[D1-.09,.44,.57,.82]].map(([d,w,bot,top])=>({x:.355,z:dz(d),w,bot,top,e:4.1})),{seg:pick(18,12,8,5),sub:1,c:cast,m:M});
 for(let i=0;i<(hi?7:3);i++){let d=mix(D0+.21,D1-.19,(i+.5)/(hi?7:3));box(.36,.858,d,.40,.022,.043,cast,M);if(hi)rod([[.20,.83,d],[.22,.89,d+.012],[.42,.89,d+.012],[.54,.845,d+.025]],.014,cast,M,pick(10,7,5,4));}
 // Central cast spine and recessed inner walls under the two hinged covers.
 face(K(pick(24,16,9,5),D0,D1).map(d=>[p(PIN-.004,bayTop(d,PIN)+.006,d),p(.018,bayTop(d,0)+.006,d)]),paint,PAINT,[0,1,0]);
 face(K(pick(24,16,9,5),D0,D1).map(d=>[p(PIN,bayTop(d,PIN),d),p(PIN,.59,d)]),paint,PAINT,[1,0,0]);
 const start=g.n,lo=PIN+.014,hiX=HW-.014,d0=D0+.018,d1=D1-.018;
 const srf=(x,d,h=0)=>z(x,d,.011+h);
 face(K(pick(24,16,8,4),d0,d1).map(d=>K(pick(7,5,3,2),lo,hiX).map(x=>srf(x,d))),dark,mat,[0,1,0]);
 for(const x of [lo,hiX])face(K(pick(18,12,7,4),d0,d1).map(d=>[srf(x,d),srf(x,d,-.035)]),dark,mat,[x===lo?-1:1,0,0]);
 for(const d of [d0,d1])face(K(pick(12,8,5,3),lo,hiX).map(x=>[srf(x,d),srf(x,d,-.038)]),dark,mat,[0,0,d===d0?-1:1]);
 const r=hi?13:7;for(let i=0;i<r;i++){const d=mix(d0+.04,d1-.05,(i+.5)/r);face(K(pick(10,6,4,2),lo+.025,hiX-.025).map(x=>[srf(x,d-.015),srf(x,d+.008,.023),srf(x,d+.023)]),edge,mat,[0,1,0]);}
 if(hi){let d=d1-.08;rod([[hiX-.06,bayTop(d,hiX)+.015,d],[hiX-.044,bayTop(d,hiX)+.094,d+.04]],.021,dark,mat,pick(12,8,5,4));}
 // Twin real hinges along the center spine. 9.5 is the existing
 // longitudinal side-opening animation, negative side mirrored by twin.
 if(hero)for(let j=start;j<g.n;j++){let i=j*STRIDE;g.v[i+13]=PIN;g.v[i+14]=bayTop((D0+D1)/2,PIN)+.011;g.v[i+15]=dz((D0+D1)/2);g.v[i+16]=9.5;}
 if(hi)rod([[PIN,bayTop(d0,PIN),d0],[PIN,bayTop(d1,PIN),d1]],.012,paint,PAINT,pick(10,7,5,4));
 // Original raised, engraved front bonnet panel and side door joint.
 if(hi){const line=t.line;line(bonnet,[[.23,.04],[.27,.60],[1.34,.57],[1.38,.04]],.0060,paint.map(v=>v*.58),mat,.005);line(bonnet,[[.43,.20],[.45,.46],[1.16,.43],[1.19,.20]],.0048,paint.map(v=>v*.62),mat,.005); const stamp=(d,x,l)=>z(x,d,l);for(const [x0,x1,d0,d1] of [[.19,.47,.43,1.18]]){const pts=[[d0,x0],[d0+.02,x1],[d1-.02,x1-.03],[d1,x0]];for(let j=0;j<pts.length-1;j++){const [da,xa]=pts[j],[db,xb]=pts[j+1];face(K(pick(14,8,5,3),0,1).map(u=>{const d=mix(da,db,u),x=mix(xa,xb,u),dd=db-da,dx=xb-xa,len=Math.hypot(dd,dx),nx=-dd/len,nd=dx/len;return[-1,0,1].map(q=>stamp(d+.013*q*nd,x+.013*q*nx,q===0?.011:.002))}),paint,PAINT,[0,1,0]);}}line(side,[[1.48,.79],[1.47,.40],[2.57,.40],[2.63,.94]],.0046,paint.map(v=>v*.55),mat,.005);}
 // No modern lights: subdued orange rear cast inserts in the original dark panel.
 const rr=(a,b,cy,h,r,offset,c)=>{const xs=K(pick(24,16,10,6),a,b);face(xs.map(x=>{const edge=Math.min(a===0?b-x:x-a,b-x),q=edge<r?Math.sqrt(Math.max(0,1-(1-edge/r)**2)):1,H=h-r+r*q;return[stern(x,cy-H,offset),stern(x,cy+H,offset)];}),c,mat,[0,0,1]);};
 rr(0,.775,.679,.102,.064,.009,black);rr(.13,.710,.676,.058,.045,.016,ruby);
 face(K(pick(14,9,6,3),.02,.77).map(x=>[prow(x,.352,.006),prow(x,.426,.006)]),cast,M,[0,0,-1]);
 if(hi){rr(0,.21,.405,.058,.040,.012,paint);drum([.095,.405,L-.055],'z',[[.042,-.018],[.043,.023],[.030,.029],[.001,.032]],cast,M,pick(14,9,6,4));}
});
box(0,.264,2.15,1.46,.045,3.83,cast,M);
for(const [d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.028,cast,M,pick(10,8,6,4));
const {hoop}=parts26(t.kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
pack.openers=()=>({[key]:()=>{}});
