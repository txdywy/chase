// The club's Chevrolets of 1955 to 1957 on the shells of roadrlc-tri.js, in the trim, the stance and the wheels of each casting.
import {donorPack} from './road100-donor.js?v=2';
import {trifive} from './roadrlc-tri.js?v=1';
import {dye} from './road100-fine-9.js?v=2';
import {mix,unit} from './road100-trim.js?v=1';

const FIVE={polished:true,count:5,width:.0340,lip:.034,twist:0,dish:.030,taper:[1.0,.92,.95,1.30],caliper:'#1c1d20',cap:'#e0e3e6'};
// the bright lines of each year: a bar along the wing and the door that meets a slash from the dip in the waist (1955), a line that falls
// along the whole flank with the slash behind the door (1956), a wedge let into the hind wing (1957)
const bar55=(t,{Y,D,trim,silver})=>{trim([[.13,.872],[1.40,.858],[2.80,.842]].map(([d,y])=>[D(d),Y(y)]),.0110,silver);trim([[2.90,.742],[3.60,.768],[4.90,.796]].map(([d,y])=>[D(d),Y(y)]),.0110,silver);trim([[2.90,.742],[2.99,.840],[3.08,.918]].map(([d,y])=>[D(d),Y(y)]),.0110,silver);};
const line56=(t,{Y,D,trim,silver})=>{trim([[.14,.782],[1.0,.800],[2.0,.780],[2.95,.735],[3.7,.670],[4.4,.590],[4.86,.530]].map(([d,y])=>[D(d),Y(y)]),.0110,silver);trim([[2.92,.735],[3.02,.840],[3.12,.905]].map(([d,y])=>[D(d),Y(y)]),.0100,silver);};
const wedge57=(t,{Y,D,trim,silver})=>{const lo=d=>Y(mix(.790,.560,unit((d-2.9)/2.1)**1.15));
 trim([[.13,.826],[1.4,.815],[2.80,.790]].map(([d,y])=>[D(d),Y(y)]),.0110,silver);trim([[2.80,.790],[2.92,.866],[3.10,.892],[3.6,.912],[4.3,.940],[4.90,.962]].map(([d,y])=>[D(d),Y(y)]),.0100,silver);trim([2.80,3.1,3.5,3.9,4.3,4.6,4.90].map(d=>[D(d),lo(d)]),.0100,silver);};

// rings on the tyres: [how far in from the tread, how wide, colour]; the made-up letters of the plate
const rings=(o,w,c)=>(ctx,{enamel},{hoop})=>{for(const k of [0,1]){const R=k?ctx.G.rR:ctx.G.rF;hoop(ctx,k,[[R-o,.0010],[R-o-.002,.0060],[R-o-w,.0060],[R-o-w-.002,.0010]],c,enamel);}};
const plate=(word,y)=>(ctx,kit,{tag})=>{if(ctx.hero)tag(ctx,y,ctx.stern(0,y,.020)[2],1,word,[.012,.012,.013],[.86,.86,.84],.250,.074);};
const both=(...f)=>(...a)=>f.forEach(q=>q(...a));
const RED=[.72,.016,.020],PALE=[.80,.79,.75];
// (plated pipes, two along each sill)
const pipes=t=>{const {rod,chrome,close,hi,twin}=t;twin(()=>{for(const [y,x,r] of [[.300,.880,.034],[.252,.850,.030]])rod([[x-.10,y+.03,1.330],[x-.02,y,1.400],[x,y,1.480],[x,y,3.080],[x-.02,y,3.160]],r,...chrome,close?12:hi?8:5);});};

const c57=trifive('c57',{year:57,up:.052,r:[.420,.452],wheel:FIVE,trimming:['#e6e2d8','#7c0c1c'],plain:true});
const c56=trifive('c56',{year:56,up:.050,r:[.404,.408],wheel:FIVE,trimming:['#e6e2d8','#48187c'],trim:line56});
const c55=trifive('c55',{year:55,front:.79,length:4.7,up:.096,r:[.418,.446],wheel:FIVE,trimming:['#e8e6de','#5a7f94'],trim:bar55});
const n55=trifive('n55',{year:55,estate:true,front:.80,length:4.96,r:[.386,.446],wheel:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},trimming:['#d9cba8','#a8987a'],roof:'#c9ced3',hole:[.12,.34,.52],after:pipes});
const n56=trifive('n56',{year:56,estate:true,r:[.402,.404],wheel:FIVE,trimming:['#a01810','#1a1a1c']});
const n57=trifive('n57',{year:57,estate:true,r:[.394,.396],wheel:FIVE,trimming:['#e4ded2','#8a8478'],trim:wedge57});
export const pack=donorPack([
 // (the white of the nose and of the tail goes round their corners)
 {pack:c57,car:'c57',cars:{chevy57:{open:true,after:both(dye('#f2f1ee',(x,y,d)=>d<.16),plate('FINS 57',.717))}}},
 {pack:c56,car:'c56',cars:{chevy56:{open:true,after:both(dye('#f2f1ee',(x,y,d)=>d>4.86),rings(.030,.014,RED),plate('RIVER 56',.715))}}},
 {pack:c55,car:'c55',cars:{chevy55:{open:true,after:plate('BEL 55',.761)}}},
 {pack:n55,car:'n55',cars:{nomad:{open:true,after:both(rings(.018,.090,[.84,.83,.79]),plate('ROAM 55',.665))}}},
 {pack:n56,car:'n56',cars:{nomad56:{open:true,after:both(rings(.030,.014,RED),plate('ROAM 56',.665))}}},
 {pack:n57,car:'n57',cars:{nomad57:{open:true,after:both(rings(.034,.018,PALE),plate('NOMO 57',.665))}}},
]);
