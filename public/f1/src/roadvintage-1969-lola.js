// 1969 original Hong Kong Lola GT70 6254. British Racing Green enamel
// production sample, blue translucent windows, open rear metal shell and
// zinc base with four square cut-outs. Section measurements traced from
// Online Redline Guide's top, frontal, rear and open physical photographs.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';import{fit}from'./road100-sport.js?v=1';import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=3';import{lin}from'./mesh.js?v=5';
const key='vintage-6254-hk-brg',F=.86,WB=2.52,Z=F+WB,L=4.41,E=2.66,cast=lin('#c4c8c3'),black=lin('#161c1b');
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,rhd:true,front:F,length:L,sill:.238,clearance:.025,fairing:.07,crisp:.025,shoulder:[.10,.07],sidewall:[.007,.018],arches:[[.329,.012,0,1],[.350,.014,0,1]],well:d=>Math.min(.49,.22+.66*d),columns:22,eye:.24,
 body:[[0,.404,.469,.64],[.08,.421,.526,.77],[.20,.475,.593,.866],[.36,.534,.665,.930],[.59,.583,.742,.970],[.86,.611,.798,.977],[1.07,.635,.766,.963],[1.28,.674,.723,.938],[1.47,.709,.727,.923],[1.58,.743,.742,.927],[1.78,.765,.766,.932],[1.99,.802,.810,.942],[2.22,.814,.820,.957],[2.43,.816,.837,.973],[2.66,.829,.855,.988],[2.83,.817,.890,.994],[3.10,.810,.909,.996],[3.38,.807,.922,.997],[3.60,.802,.922,.997],[3.83,.790,.916,.995],[4.08,.781,.895,.989],[4.28,.761,.858,.960],[4.41,.750,.823,.941]],
 roof:[[1.38,.711],[1.51,.797],[1.70,.916],[1.89,1.028],[2.03,1.055],[2.29,1.056],[2.47,1.051],[2.63,1.004]],
 cabin:{a:1.37,b:1.98,c:2.49,d:2.64,base:.693,roof:.47,door:2.43,quarter:2.50,drop:.13,crown:.037,round:.11,blend:.25,margin:[.92,.85],header:.090,trim:.016,low:.13,flat:true,closed:true,periodSeat:true,glassTint:'#51758e',screenInset:[[.045,.95],[.18,.87]],pull:[.19,.06,-.02,-.026],wrap:1.96},seat:2.11,trimming:['#1b201f','#292c2c'],
 nose:[[.238,.045],[.34,.012],[.45,.006],[.51,.020]],tail:[[.238,.075],[.37,.019],[.62,.001],[.76,.014]],sweep:[.115,.038],
 shoulderAt:d=>[.105+.084*bump(d-F,.58)+.025*bump(d-Z,.75),.068+.075*bump(d-F,.63)+.046*bump(d-Z,.79)],
 bonnet(d,x,{yc,yh,f,t}){if(d>=E){let rise=.043*smooth((x-.52)/.12)*smooth((d-E)/.16);return mix(yc,yh,Math.max(f**7,smooth((x-.50)/.15)))+rise*(1-t);}
 const dish=.067*bump(d-.94,.25)*Math.pow(Math.max(0,1-(x/.335)**8),.7)*smooth((d-.68)/.13)*smooth((1.22-d)/.12);
 return mix(yc,yh,f*f)-dish*(1-t)+.035*bump(x-.68,.15)*bump(d-.74,.66)*(1-t);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.998,w-.025*t*t-.010*bump(d-1.65,.59)*bump(y-.43,.15)+lipOver(axles,d,y,top,.010));},hem:(d,o)=>Math.max(.238+.044*bump(d,.38)+.04*bump(d-L,.30),o),floor:()=>.241},[.304,.347])(WB);
const wheel={...five,count:5,width:.028,holes:undefined,lip:.025,dish:.036,bright:true,polished:true,hub:true,taper:[1.25,.87,.84,1.15],cap:'#d5d8d6',tone:'#e3e5e5',caliper:'#383738'};
const base=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,box,blob,line,paint,PAINT,satin}=t,m=t.kit.METAL,shut=t.tint(paint,.53);
 // Original unpainted oval cast lamp recesses visible from both top and front.
 twin(()=>{if(hi){line(bonnet,[[.18,.39],[.20,.56],[.32,.69],[.55,.77],[.77,.71],[.84,.59],[.64,.47],[.37,.40],[.18,.39]],.007,shut,satin,.011);
 line(side,[[1.39,.33],[1.45,.655],[2.53,.733],[2.53,.32]],.005,shut,satin,.009);line(side,[[E,.31],[E,.82]],.005,shut,satin,.010);}
 });
 // The original central bonnet inlet depression; a painted lip, not chrome.
 grid(g,range(pick(18,12,7,5),u=>range(11,v=>bonnet(mix(.74,1.11,u),mix(-.34,.34,v),.006))),t.tint(paint,.69),satin,true);
 for(const d of [.73,1.13])line(bonnet,[[d,-.34],[d,.34]],.008,paint,PAINT,.013);
 twin(()=>line(bonnet,[[.74,.34],[1.13,.34]],.008,paint,PAINT,.010));
 // Raised rear fenders with crisp inclined outer rails; square vent aft of cabin.
 if(hi){twin(()=>{line(bonnet,[[2.70,.50],[2.80,.79],[4.26,.92]],.009,shut,satin,.012);line(bonnet,[[2.69,.50],[4.28,.50]],.005,shut,satin,.010);});
 grid(g,range(13,u=>range(9,v=>bonnet(mix(2.89,3.25,u),mix(-.22,.22,v),.007))),t.tint(paint,.52),satin,true);
 for(let j=0;j<10;j++){let d=2.91+j*.033;line(bonnet,[[d,-.21],[d,.21]],.006,paint,PAINT,.014);}
 }
 // Nearly vertical untouched painted tail with very shallow outlines, and zinc floor.
 if(hi)twin(()=>{line(stern,[[.48,.53],[.73,.53],[.73,.60],[.48,.60],[.48,.53]],.004,shut,satin,.006);});
 // The four actual underside rectangular holes between longitudinal cast rails.
 box(0,.246,2.18,.46,.033,3.80,cast,m);
 twin(()=>{box(.54,.246,2.18,.29,.033,3.66,cast,m);for(const d of [.54,1.51,2.63,3.91]) box(.32,.246,d,.22,.033,.34,cast,m);});
 if(hi){const{hoop}=parts26(t.kit);for(let k of[0,1]){let r=k?G.rR:G.rF;hoop(t.ctx,k,[[r-.016,.001],[r-.018,.0035],[r-.032,.0035],[r-.034,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
export const pack={...base,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const{S}=ctx,r=ctx.G.rR;api.carve(ctx,[{pick:([x,y,d],i)=>i<parts.cabin&&Math.abs(x)<.76&&y<S.floor(d)+.017&&d>E-.02&&d<L-.14},
 {pick:(c,i)=>(i<parts.cabin||i>=parts.features)&&!(i>=parts.features&&(c[1]<.268||Math.abs(c[0])<.72&&(c[1]<.34&&c[2]<E+.55||Math.hypot(c[1]-r,c[2]-Z)<.15&&Math.abs(c[0])<.70))),cut:[[0,0,-1,-E],[0,-1,0,-.238]],hinge:[7,0,.34,L-.12],back:(row,i)=>i<parts.cabin&&row[9]===kit.PAINTED&&row[12]>.84&&ctx.paint.every((c,j)=>Math.abs(row[6+j]-c)<1e-5)?[.014,cast,kit.METAL]:null}],kit);
 const{g,G,dz}=ctx,{box,rod,drum,form}=api.tools(ctx),{grid,range}=kit,m=kit.METAL;
 box(0,.27,3.49,1.35,.045,1.62,cast,m);box(0,.451,E+.025,1.21,.35,.075,cast,m);box(0,.46,3.13,.51,.25,.82,cast,m);
 kit.pair(g,()=>{form(.238,[[2.79,.10,.49,.66],[2.90,.17,.50,.73],[3.40,.16,.48,.72],[3.56,.10,.48,.64]],cast,m,{seg:18,e:3.3});for(let j=0;j<4;j++)drum([.18,.720,2.96+j*.12],'y',[[.025,-.02],[.034,-.02],[.035,.025],[.023,.025],[.016,.01]],cast,m,16);rod([[.34,.58,2.93],[.44,.50,3.18],[.45,.39,4.08]],.031,cast,m,10);
 const R=G.rR+.024;grid(g,range(19,u=>{let q=mix(-Math.PI/2,Math.PI/2,u),d=Z+R*Math.sin(q),y=G.rR+R*Math.cos(q);return[[.43,y,dz(d)],[.62,y,dz(d)]]}),cast,m,true);});
 form(0,[[3.50,.17,.35,.55],[3.73,.22,.34,.63],[3.97,.20,.34,.57],[4.12,.13,.34,.49]],cast,m,{seg:18,e:3.5});rod([[-.70,.34,L-.12],[.70,.34,L-.12]],.032,cast,m,10);
 }})};
