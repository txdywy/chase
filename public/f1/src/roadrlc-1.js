// The club's Chevrolets of 1955 to 1957 on the shells of roadrlc-tri.js, in the trim, the stance and the wheels of each casting.
import {donorPack} from './road100-donor.js?v=2';
import {trifive,bar55,line56,wedge57} from './roadrlc-tri.js?v=5';
import {dye} from './road100-fine-9.js?v=3';

const FIVE={polished:true,count:5,width:.0340,lip:.034,twist:0,dish:.030,taper:[1.0,.92,.95,1.30],caliper:'#1c1d20',cap:'#e0e3e6'};
// rings on the tyres: [how far in from the tread, how wide, colour]; the made-up letters of the plate
const rings=(o,w,c)=>(ctx,{enamel},{hoop})=>{for(const k of [0,1]){const R=k?ctx.G.rR:ctx.G.rF;hoop(ctx,k,[[R-o,.0010],[R-o-.002,.0060],[R-o-w,.0060],[R-o-w-.002,.0010]],c,enamel);}};
const plate=(word,y)=>(ctx,kit,{tag})=>{if(ctx.hero)tag(ctx,y,ctx.stern(0,y,.020)[2],1,word,[.012,.012,.013],[.86,.86,.84],.250,.074);};
const both=(...f)=>(...a)=>f.forEach(q=>q(...a));
const RED=[.72,.016,.020],PALE=[.80,.79,.75];
// (plated pipes, two along each sill)
const pipes=t=>{const {rod,chrome,close,hi,twin}=t;twin(()=>{for(const [y,x,r] of [[.300,.880,.034],[.252,.850,.030]])rod([[x-.10,y+.03,1.330],[x-.02,y,1.400],[x,y,1.480],[x,y,3.080],[x-.02,y,3.160]],r,...chrome,close?12:hi?8:5);});};

// (the face of the nose in white enamel that keeps its colour under every finish)
const whiteNose=to=>({g,G,PAINT},{C,lin})=>{const c=lin('#f2f1ee'),m=C(.20,.05,.82),v=g.v,ix=g.i,map=new Map(),on=i=>v[i*17+9]===PAINT[0]&&Math.abs(v[i*17+10]-PAINT[1])<.002&&v[i*17+2]-G.z0<to;
 for(let t=0;t<ix.length;t+=3)if(on(ix[t])&&on(ix[t+1])&&on(ix[t+2]))for(let q=t;q<t+3;q++){const i=ix[q];if(!map.has(i)){const r=v.slice(i*17,i*17+17);for(let k=0;k<3;k++)r[6+k]=c[k];m.forEach((w,k)=>r[9+k]=w);for(const w of r)v.push(w);map.set(i,g.n++);}ix[q]=map.get(i);}};

const c57=trifive('c57',{year:57,up:.050,tall:1.22,rake:-.020,r:[.436,.525],wheel:FIVE,trimming:['#e6e2d8','#7c0c1c'],plain:true});
const c56=trifive('c56',{year:56,up:.050,r:[.404,.408],wheel:FIVE,trimming:['#e6e2d8','#48187c'],trim:line56});
const c55=trifive('c55',{year:55,front:.79,length:4.7,up:.070,tall:1.16,rake:-.015,r:[.426,.505],wheel:FIVE,trimming:['#e8e6de','#5a7f94'],trim:bar55});
const n55=trifive('n55',{year:55,estate:true,front:.80,length:4.96,r:[.386,.446],wheel:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},trimming:['#d9cba8','#a8987a'],roof:'#c9ced3',hole:[.12,.34,.52],after:pipes});
const n56=trifive('n56',{year:56,estate:true,r:[.402,.404],wheel:FIVE,trimming:['#a01810','#1a1a1c']});
const n57=trifive('n57',{year:57,ribs:false,estate:true,r:[.394,.396],wheel:{...FIVE,count:12,width:.0150,taper:[1.0,1.0,1.1,1.3],lip:.030},glass:4.280,posts:[[2.880,2.765,.064],[3.830,3.690,.044]],
 nose:[[0,.884,.944,.892],[.05,.900,.956,.904],[.20,.920,.966,.914],[.50,.944,.974,.926],[1.00,.970,.984,.934],[1.44,.996,.992,.936]],
 top:[[1.560,1.050],[1.660,1.185],[1.745,1.310],[1.830,1.418],[1.940,1.490],[2.150,1.518],[2.500,1.538],[2.950,1.548],[3.400,1.545],[3.850,1.532],[4.130,1.508],[4.280,1.462],[4.390,1.370],[4.510,1.215],[4.620,1.060],[4.716,.904]],
 trimming:['#e4ded2','#8a8478'],trim:wedge57});
export const pack=donorPack([
 // (the white of the nose and of the tail goes round their corners)
 {pack:c57,car:'c57',cars:{chevy57:{open:true,after:both(whiteNose(.40),plate('FINS 57',.826),(ctx,kit,{branded})=>{if(ctx.close)for(const a of [.6,3.74])branded(ctx,1,'SPEEDWAY',ctx.G.rR-.075,.044,.62,a);})}}},
 {pack:c56,car:'c56',cars:{chevy56:{open:true,after:both(dye('#f2f1ee',(x,y,d)=>d>4.86),rings(.030,.014,RED),plate('RIVER 56',.715))}}},
 {pack:c55,car:'c55',cars:{chevy55:{open:true,after:plate('BEL 55',.834)}}},
 {pack:n55,car:'n55',cars:{nomad:{open:true,after:both(rings(.018,.090,[.84,.83,.79]),plate('ROAM 55',.665))}}},
 {pack:n56,car:'n56',cars:{nomad56:{open:true,after:both(rings(.030,.014,RED),plate('ROAM 56',.665))}}},
 {pack:n57,car:'n57',cars:{nomad57:{open:true,after:both(rings(.026,.010,PALE),rings(.046,.034,PALE),plate('NOMO 57',.665))}}},
]);
