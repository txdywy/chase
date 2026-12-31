// Original Hong Kong 1969 European Series. Independent physical cross
// sections read from original loose toy photographs, not later reissues.
// Clear blue glazing, plated bearing wheels, original metal-opening bonnets.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {fit} from './road100-sport.js?v=2';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=4';
import {lin} from './mesh.js?v=5';
const M='vintage-6277-hk-red',B='vintage-6275-hk-red',R='vintage-6276-hk-aqua-black';
const cast=lin('#b8bab7'),chrome=lin('#cdd0ca'),dark=lin('#242629'),ruby=lin('#b7242a'),amber=lin('#c74a23'),ivory='#e0d3b6',blueGlass='#78b3c7';
const wheel={...five,count:5,width:.032,twist:0,holes:undefined,lip:.024,dish:.025,polished:true,bright:true,hub:true,taper:[1.11,.90,1.02,1.19],cap:'#d2d2cc',tone:'#c7c8c5',caliper:null};
const common={...shell,eliteCompactLOD:true,ownDoors:true,shoulder:[.083,.065],fairing:.092,crisp:.013,clearance:.028,eye:.11,sidewall:[.003,.003],arches:[[.345,.012,0,1],[.345,.012,0,1]],sill:.215};
const mistral=fit({...common,front:.84,length:4.43,
 body:[[0,.54,.56,.637],[.08,.57,.59,.710],[.20,.61,.63,.765],[.38,.66,.67,.801],[.66,.704,.71,.831],[.84,.729,.734,.844],[1.06,.755,.748,.845],[1.38,.784,.773,.839],[1.64,.805,.792,.827],[1.86,.815,.800,.815],[2.10,.818,.802,.808],[2.40,.819,.804,.806],[2.72,.817,.808,.812],[3.00,.818,.817,.828],[3.24,.82,.825,.843],[3.48,.814,.824,.846],[3.72,.788,.804,.836],[3.95,.758,.774,.813],[4.17,.713,.737,.773],[4.43,.655,.690,.704]],
 nose:[[.24,.13],[.34,.055],[.45,.018],[.53,.007],[.60,.032]],tail:[[.26,.092],[.37,.04],[.52,.012],[.67,.022]],sweep:[.145,.10],
 roof:[[1.76,.82],[1.91,.95],[2.04,1.09],[2.18,1.204],[2.35,1.25],[2.64,1.251],[2.83,1.238],[3.03,1.203],[3.23,1.145],[3.43,1.065],[3.66,.958],[3.87,.849],[3.99,.791]],pull:.072,
 cabin:{a:1.70,b:2.18,c:3.03,d:4.03,base:.683,roof:.545,door:2.85,quarter:3.18,crown:.027,round:.060,blend:.25,margin:[.94,.82],trim:.014,periodSeat:true,low:.018,glassTint:blueGlass},seat:2.49,trimming:[ivory,'#d0bea2',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.016*bump(d-.93,.68)*(1-smooth((Math.abs(x)-.43)/.15));},
 sideWidth(d,y,{w,t,top,axles}){return w-.013-.025*t*t-.020*bump(d-2.25,.70)+lipOver(axles,d,y,top,.012);},hem:(d,o)=>Math.max(.215,o),floor:()=>.215
},[.331,.331])(2.40);
const benz=fit({...common,front:.86,length:4.40,shoulder:[.067,.051],fairing:.065,
 body:[[0,.665,.68,.725],[.065,.694,.703,.777],[.17,.715,.728,.806],[.38,.744,.752,.837],[.67,.766,.771,.85],[.86,.783,.785,.852],[1.14,.796,.796,.85],[1.43,.807,.808,.848],[1.67,.817,.816,.843],[1.96,.817,.818,.838],[2.25,.818,.819,.837],[2.58,.822,.824,.84],[2.91,.825,.830,.843],[3.26,.829,.834,.852],[3.61,.810,.817,.847],[3.95,.792,.801,.83],[4.21,.768,.784,.804],[4.40,.738,.756,.785]],
 nose:[[.23,.12],[.34,.047],[.49,.021],[.65,.005],[.73,.013]],tail:[[.24,.10],[.36,.044],[.50,.013],[.67,.007]],sweep:[.060,.052],
 roof:[[1.80,.84],[1.96,1.00],[2.13,1.17],[2.28,1.278],[2.44,1.290],[2.68,1.287],[2.94,1.285],[3.13,1.276],[3.29,1.218],[3.45,1.076],[3.62,.88]],pull:.042,
 cabin:{a:1.76,b:2.28,c:3.15,d:3.65,base:.658,roof:.567,door:2.83,quarter:3.08,crown:.013,round:.035,flat:true,blend:.17,margin:[.95,.83],trim:.014,chrome:false,periodSeat:true,low:.025,glassTint:blueGlass},seat:2.48,trimming:[ivory,'#cbbf9c',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*bump(d-.92,.74)*bump(x,.55);},sideWidth(d,y,{w,t,top,axles}){return w-.019*t*t+.008*bump(y-.71,.045)+lipOver(axles,d,y,top,.012);},hem:(d,o)=>Math.max(.215,o),floor:()=>.215
},[.335,.335])(2.40);
const rolls=fit({...common,front:.97,length:5.25,shoulder:[.061,.045],fairing:.068,arches:[[.37,.010,0,1],[.37,.010,0,1]],
 body:[[0,.794,.805,.86],[.06,.810,.817,.902],[.18,.824,.826,.928],[.40,.846,.846,.948],[.72,.867,.866,.955],[.97,.882,.882,.96],[1.32,.895,.892,.961],[1.68,.904,.899,.961],[1.94,.906,.903,.959],[2.35,.905,.903,.957],[2.75,.906,.906,.954],[3.18,.909,.909,.958],[3.60,.908,.907,.959],[3.98,.898,.901,.958],[4.34,.883,.889,.947],[4.67,.857,.869,.927],[4.98,.834,.847,.901],[5.25,.805,.823,.874]],
 nose:[[.27,.122],[.40,.050],[.55,.019],[.70,.008],[.80,.015]],tail:[[.26,.108],[.40,.060],[.55,.023],[.70,.009],[.82,.013]],sweep:[.036,.045],
 roof:[[1.77,.93],[1.93,1.10],[2.09,1.27],[2.26,1.41],[2.42,1.44],[2.73,1.446],[3.10,1.441],[3.44,1.430],[3.63,1.410],[3.77,1.35],[3.93,1.23],[4.08,1.06],[4.20,.90]],pull:.048,
 cabin:{a:1.72,b:2.26,c:3.71,d:4.20,base:.790,roof:.690,door:3.03,quarter:3.54,crown:.026,round:.038,flat:true,blend:.20,margin:[.94,.88],trim:.014,paint:'#222223',cap:'#222223',matt:true,periodSeat:true,low:.035,glassTint:blueGlass},seat:2.68,trimming:['#393936','#373733',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.018*bump(d-.8,.8)*bump(x,.43);},sideWidth(d,y,{w,t,top,axles}){return w-.020*t*t+.005*bump(y-.81,.05)+lipOver(axles,d,y,top,.012);},hem:(d,o)=>Math.max(.23,o),floor:()=>.23
},[.350,.350])(3.035);
function rings(t){const {hoop}=parts26(t.kit);for(let k=0;k<2;k++){let r=k?t.G.rR:t.G.rF;if(t.hi)hoop(t.ctx,k,[[r-.025,.001],[r-.027,.004],[r-.043,.004],[r-.045,.001]],[.72,.016,.020],t.kit.enamel,t.pick(30,20,12,8));else{const G=t.G,x=(k?G.trackR:G.trackF)/2,z=k?G.zr:G.zf,h=(k?G.wR:G.wF)/2,flag=k?1:2;t.twin(()=>t.g.lathe([x,r,z],[[r-.025,h+.006],[r-.045,h+.006]],{segs:t.far?10:15,c:[.72,.016,.020],m:t.kit.enamel,e:[x,r,z,flag]}));}}}
function bumpers(t,w,y0,y1){const M=t.kit.METAL;for(const [f,y] of [[t.prow,y0],[t.stern,y1]])t.beam(f,w,[[y-.048,.003],[y-.038,.051],[y+.035,.051],[y+.048,.003]],u=>[.012*smooth((u-w*.76)/.18),0,1],[cast,M]);}
function openingLine(t,edge,w,front=.10){if(t.hi)t.twin(()=>t.line(t.bonnet,[[front,0],[front,w*.84],[.27,w],[edge,w*.94],[edge,0]],.0045,t.tint(t.paint,.35),t.seal,.010,true));}
function seams(t,f,b,y=.76){if(t.hi)t.twin(()=>{t.line(t.side,[[f,y],[f+.05,.43],[f+.08,.27],[b,.27],[b+.03,y]],.006,t.tint(t.paint,.35),t.seal,.010,true);t.line(t.side,[[b-.22,y-.035],[b-.08,y-.035]],.013,cast,t.kit.METAL,.017);});}
function lamp(t,f,x,y,r,h=1){const M=t.kit.METAL;t.twin(()=>t.disc(f,x,y,.010,[[r*1.14,r*.94,.006,cast,M],[r*.94,.001,.014,chrome,t.LENS]],h));}
function star(t,at,x,y,r,l=.022){const M=t.kit.METAL;t.disc(at,x,y,l,[[r,r*.82,.006,chrome,M]]);for(let q=0;q<3;q++){let a=q*2*Math.PI/3+Math.PI/2;t.line(at,[[x,y],[x+r*.78*Math.cos(a),y+r*.78*Math.sin(a)]],.008,chrome,M,l+.008,true);}}
const pm=tailor(M,{shape:mistral,wheel,parts:t=>{
 const{g,hi,twin,prow,stern,side,bonnet,line,blob,paint,PAINT}=t,M=t.kit.METAL;
 blob(prow,[[-.65,.35,.53],[-.50,.34,.55],[0,.325,.56],[.50,.34,.55],[.65,.35,.53]],cast,M,.012,{n:t.pick(24,16,10,5),r0:.014,r1:.018,across:4});
 blob(prow,[[-.55,.39,.48],[0,.38,.492],[.55,.39,.48]],dark,t.satin,.032,{n:t.pick(24,16,10,5),r0:.007,r1:.011,across:4});
 // The original HK toy's lamps are shallow painted-metal embossings
 // in the fender, rather than separate silver discs or protruding pods.
 // Keep the entire surface within the tapered stock shell.
 t.twin(()=>t.disc((x,d,l)=>bonnet(d,x,l),.590,.335,.003,[[.044,.036,.002,t.tint(paint,.78),PAINT],[.036,.001,.006,t.tint(paint,.92),PAINT]],1.35));
 bumpers(t,.70,.31,.38);
 blob(stern,[[-.68,.46,.60],[0,.45,.60],[.68,.46,.60]],cast,M,.013,{n:t.pick(24,16,10,5),r0:.01,r1:.01,across:4});
 twin(()=>blob(stern,[[.42,.49,.55],[.64,.49,.55]],ruby,t.LIGHT,.025,{n:12,r0:.005,r1:.005,across:4}));
 openingLine(t,1.68,.59,.17);seams(t,1.71,2.86,.765);rings(t);
 if(hi)twin(()=>line(side,[[1.27,.418],[2.05,.405],[2.82,.405]],.010,cast,M,.013));
}});
const pb=tailor(B,{shape:benz,wheel,parts:t=>{
 const{g,hi,twin,prow,stern,side,bonnet,line,blob,paint,PAINT}=t,M=t.kit.METAL;
 // Pagoda's broad, shallow oval Mercedes grille and upright silver lamp
 // pockets, exactly as cast on the original 280 SL.
 blob(prow,[[-.57,.42,.64],[0,.41,.66],[.57,.42,.64]],cast,M,.015,{n:t.pick(24,16,10,5),r0:.012,r1:.014,across:4});
 blob(prow,[[-.49,.47,.60],[0,.46,.615],[.49,.47,.60]],dark,t.satin,.033,{n:t.pick(24,16,10,5),r0:.008,r1:.008,across:4});
 for(const y of [.48,.55,.61])line(prow,[[-.47,y],[.47,y]],.009,cast,M,.049,true);
 star(t,prow,0,.545,.095,.054);
 twin(()=>{blob(prow,[[.61,.43,.74],[.74,.45,.72],[.78,.47,.69]],cast,M,.015,{n:t.pick(16,12,7,4),r0:.014,r1:.018,across:4});blob(prow,[[.655,.47,.69],[.72,.48,.68]],chrome,t.LENS,.029,{n:12,r0:.010,r1:.012,across:4});});
 bumpers(t,.75,.35,.36);
 twin(()=>blob(stern,[[.56,.46,.56],[.76,.455,.56]],ruby,t.LIGHT,.014,{n:t.pick(14,10,6,4),r0:.004,r1:.005,across:4}));
 star(t,stern,0,.706,.045);
 if(hi){star(t,(x,y,l)=>bonnet(y,x,l),0,.36,.046);twin(()=>line(side,[[.14,.74],[1.68,.74],[2.88,.74],[4.26,.74]],.010,cast,M,.015));}
 openingLine(t,1.66,.62,.16);seams(t,1.75,2.86,.77);rings(t);
}});
const pr=tailor(R,{shape:rolls,wheel,parts:t=>{
 const{g,hi,twin,prow,stern,side,bonnet,line,blob,paint,PAINT,box,rod}=t,M=t.kit.METAL;
 // Rolls-Royce tall chrome radiator with the square relief of the old die
 // cast, four original silver lamps, twin over-riders and orange turn lamps.
 blob(prow,[[-.30,.40,.86],[-.26,.39,.905],[0,.385,.914],[.26,.39,.905],[.30,.40,.86]],dark,t.satin,.050,{n:t.pick(24,16,9,5),r0:.010,r1:.012,across:4});
 for(let j=-(hi?10:6);j<=(hi?10:6);j++){let x=j*(hi?.023:.038);line(prow,[[x,.425],[x,.868-.025*Math.abs(x)/.23]],hi?.009:.012,chrome,M,.079,true);}
 line(prow,[[-.28,.41],[-.28,.85],[.28,.85],[.28,.41],[-.28,.41]],.022,cast,M,.080,true);
 twin(()=>{let a=.45,b=.67;for(const x of [a,b])t.disc(prow,x,.695,.012,[[.095,.080,.003,cast,M],[.080,.001,.017,chrome,t.LENS]],.94);t.disc(prow,.785,.532,.019,[[.050,.001,.004,amber,t.LENS]],1.43);
   line(prow,[[.58,.31],[.58,.50]],.038,cast,M,.063,true);line(stern,[[.60,.32],[.60,.49]],.036,cast,M,.059,true);
   blob(stern,[[.73,.46,.77],[.80,.46,.76]],cast,M,.013,{n:t.pick(18,10,6,4),r0:.006,r1:.006,across:4});
   blob(stern,[[.75,.48,.73],[.785,.48,.73]],amber,t.LIGHT,.022,{n:10,r0:.004,r1:.004,across:4});
 });
 // A small original cast hood ornament, not a separate modern detailed part.
 if(hi){box(0,.931,.11,.043,.050,.035,cast,M);rod([[0,.955,.12],[0,.978,.17]],.013,cast,M,6);}
 bumpers(t,.83,.34,.34);
 seams(t,1.72,3.02,.84);if(hi)twin(()=>{line(side,[[3.05,.84],[3.08,.29],[4.03,.29],[4.08,.84]],.006,t.tint(paint,.40),t.seal,.011,true);line(side,[[3.78,.795],[3.93,.795]],.012,cast,M,.015);});
 openingLine(t,1.70,.69,.17);rings(t);
}});
function castSix(ctx,parts,kit,api,{edge,half,base,hingeAt,d,forward=false,v8=false}){
 const{g,bonnet}=ctx,{box,rod,drum,form}=api.tools(ctx),{C,pair,CHROME}=kit,zinc=C(.30,.61,.37),ey=bonnet(hingeAt,0)[1];
 const front=.16,outline=[[0,front],[half*.85,front],[half,.36],[half,edge-.16],[half*.94,edge],[0,edge]];
 api.lid(ctx,parts,{outline,hinge:[7,0,ey-.018,hingeAt],floor:base,narrow:half-.08,from:.20,depth:.047,lining:[cast,zinc],ribs:[[.014,[[.11,.40],[half-.11,.42],[half-.11,edge-.20],[.11,edge-.16]]]]});
 box(0,base+.05,d,half*1.80,.045,edge-.34,cast,zinc);
 box(0,base+.158,d,v8?.47:.29,.23,.83,cast,zinc);
 if(v8){pair(g,()=>form(.25,[[d-.35,.14,base+.19,base+.29],[d-.28,.19,base+.22,base+.34],[d+.29,.19,base+.22,base+.34],[d+.35,.14,base+.19,base+.29]],cast,zinc,{e:4,seg:15}));drum([0,base+.39,d],'y',[[.01,0],[.148,0],[.155,.028],[.001,.036]],cast,CHROME,24);}
 else{form(0,[[d-.39,.24,base+.25,base+.35],[d-.34,.29,base+.25,base+.38],[d+.33,.29,base+.25,base+.38],[d+.39,.23,base+.24,base+.34]],cast,zinc,{e:4,seg:15});for(let j=0;j<6;j++){rod([[.14,base+.31,d-.30+j*.12],[.29,base+.28,d-.29+j*.12],[.32,base+.19,d-.27+j*.12]],.023,cast,zinc,8);box(0,base+.382,d-.30+j*.12,.17,.009,.021,cast,zinc);}}
 box(0,base+.17,.30,half*1.45,.19,.060,cast,zinc);box(0,base+.16,edge-.09,half*1.65,.19,.06,cast,zinc);
}
const packs=[pm,pb,pr];
export const pack={shapes:Object.assign({},...packs.map(x=>x.shapes)),wheels:Object.assign({},...packs.map(x=>x.wheels)),features:kit=>Object.assign({},...packs.map(x=>x.features(kit))),openers:(kit,api)=>({
 [M]:(ctx,parts)=>castSix(ctx,parts,kit,api,{edge:1.68,half:.59,base:.31,hingeAt:.16,d:.91,forward:true}),
 [B]:(ctx,parts)=>castSix(ctx,parts,kit,api,{edge:1.66,half:.62,base:.32,hingeAt:1.66,d:.91}),
 [R]:(ctx,parts)=>castSix(ctx,parts,kit,api,{edge:1.70,half:.69,base:.34,hingeAt:1.70,d:.92,v8:true})
})};
