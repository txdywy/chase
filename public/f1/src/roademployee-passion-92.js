// 1992 employee Purple Passion, exact period Mercury kustom cast.
// Sculpted chopped roof, deep full rear wheel shielding, turned grille,
// white-wall wheels, smooth hood and chromed bumpers. No fake hinges.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,smooth,bump}from'./road100-trim.js?v=1';
import{lin}from'./mesh.js?v=5';
const key='employee-1992-purple-passion-silver',L=5.04,F=.915,WB=2.91,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.19,well:.56,shoulder:[.13,.105],fairing:.092,crisp:.011,clearance:.025,arches:[[.355,.016,0,1],[.355,.012,0,1]],sidewall:[.002,.002],eye:.12,
 body:[[0,.55,.552,.68],[.09,.62,.62,.77],[.22,.72,.72,.86],[.44,.81,.804,.924],[.68,.855,.84,.976],[.915,.869,.847,.986],[1.19,.872,.845,.980],[1.45,.868,.839,.958],[1.72,.857,.833,.95],[2.04,.853,.833,.947],[2.35,.852,.837,.944],[2.65,.854,.840,.948],[2.98,.857,.843,.96],[3.29,.857,.846,.975],[3.61,.856,.845,.990],[3.825,.851,.835,.985],[4.11,.825,.810,.961],[4.36,.78,.768,.922],[4.60,.719,.709,.861],[4.84,.63,.621,.778],[5.04,.553,.548,.685]],
 nose:[[.18,.056],[.28,.028],[.48,.008],[.63,.022]],tail:[[.18,.069],[.32,.033],[.46,.008],[.57,.025]],sweep:[.12,.12],
 roof:[[1.50,.853],[1.68,1.01],[1.86,1.145],[2.07,1.252],[2.34,1.278],[2.64,1.275],[2.95,1.245],[3.21,1.18],[3.43,1.08],[3.68,.958],[3.94,.834]],
 cabin:{a:1.50,b:2.07,c:3.13,d:3.94,base:.735,roof:.602,door:2.82,quarter:3.35,crown:.043,round:.072,blend:.17,header:.053,margin:[.78,.61],screenInset:[[.10,.87],[.18,.70]],oval:.57,trim:.020,taper:.37,pull:[.075,.055,-.047,-.095],glassTint:'#a4b0ac',low:.035,periodSeat:true},seat:2.43,trimming:['#b73534','#a62a2c',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.051*bump(d-.59,.68)*bump(x-.62,.26)-.025*bump(x,.32)*bump(d-.8,.70);},
 sideWidth(d,y,{w,t,top,axles}){return w-.036*t*t-.014*bump(d-2.25,.78)+lipOver(axles,d,y,top,.012);},hem:(d,o)=>Math.max(.19,o),floor:()=>.19},[.343,.343])(WB);
const wheel={...five,count:5,holes:[.121,.042,1.03],width:.028,lip:.020,dish:.025,hub:true,bright:true,polished:true,cap:'#c7c8c5',tone:'#c2c5c4',wall:[.002,.040]};
const chrome=lin('#d7d9d5'),dark=lin('#1d1e20'),red=lin('#ac2a29');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,rod,drum,box,disc,mouth,beam,blob,joint,paint,PAINT,clear,LENS,LIGHT,satin,gloss,ruby,C}=t,metal=t.kit.METAL;
 // Keep the period broad white-wall appearance even in the far race LOD.
 if(far)twin(()=>{for(const [x,z,r,w,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]])g.lathe([x,r,z],[[.2325,w/2+.005],[.1925,w/2+.005]],{segs:12,c:lin('#e8e4d6'),m:satin,e:[x,r,z,flag]});});
 // Full-width deep chrome grid with actual small oval headlamp surrounds.
 blob(prow,[[-.77,.36,.595],[0,.348,.621],[.77,.36,.595]],chrome,metal,.016,{n:hi?22:8,r0:.018,r1:.018});
 blob(prow,[[-.715,.40,.556],[0,.389,.573],[.715,.40,.556]],dark,satin,.035,{n:hi?18:8,r0:.011,r1:.011});
 if(hi){for(let i=close?-14:-7;i<=(close?14:7);i++)for(let j=0;j<4;j++){const x=i*(close?.049:.098)+(j%2?.018:0),y=.412+j*.038;grid(g,range(close?6:4,k=>{const a=k*Math.PI*2;return[prow(x+.013*Math.cos(a),y+.013*Math.sin(a),.043),prow(x+.002*Math.cos(a),y+.002*Math.sin(a),.048)];}),chrome,metal,true);}}
 twin(()=>{disc((x,d,l)=>bonnet(d,x,l),.65,.245,.011,[[.089,.079,.003,chrome,metal],[.079,.067,.010,chrome,metal],[.067,.001,.015,clear,LENS]],1.25);
  const rear=G.rR,R=.355;grid(g,range(hi?24:10,u=>{const d=Z+mix(-.355,.355,u),q=(d-Z)/R,y=rear+.012+R*Math.sqrt(Math.max(0,1-q*q))+.022;return range(hi?7:4,v=>side(d,mix(.23,y,v),.012));}),paint,PAINT,true);
  if(hi){joint(side,[[1.54,.820],[1.61,.46],[1.70,.245],[3.20,.245],[3.25,.52],[3.27,.827]],.005,t.tint(paint,.44));line(side,[[1.22,.647],[2.18,.646],[3.35,.647],[4.64,.574]],.009,chrome,metal,.014);let p=side(3.00,.789,.011);box(p[0]+.002,.79,3.00,.028,.029,.12,chrome,metal);}
  blob(stern,[[.61,.452,.518],[.69,.448,.515]],red,LIGHT,.012,{n:9,r0:.008,r1:.008});
 });
 beam(prow,.79,[[.241,.003],[.26,.066],[.313,.076],[.349,.005]],u=>[.026*smooth((u-.56)/.23),0,1],[chrome,metal]);
 beam(stern,.74,[[.223,.001],[.251,.061],[.300,.075],[.328,.005]],u=>[.018*smooth((u-.52)/.21),0,1],[chrome,metal]);
 if(hi){joint(bonnet,[[.17,0],[.22,.45],[1.02,.53],[1.45,.47],[1.53,0]],.004,t.tint(paint,.43));joint(bonnet,[[3.96,0],[4.01,.52],[4.72,.44],[4.89,0]],.004,t.tint(paint,.43));}
 t.lights({front:[1.50,2.06],back:[3.12,3.84],belt:.812,post:[[2.82,2.79,.011]],w:.012,drop:.037,c:[chrome,metal]});
}});
