// Original 1969 US Classic four castings. The later RLC retool provides the
// shared period cross sections only; original colors, five-spoke redlines,
// exposed engines, fixed bodies, rear-hinged rumble seat and trim are distinct.
// Official collector photos and variations are documented in each SKU record.
import{pack as vic}from'./road11f.js?v=2';import{pack as woody}from'./road12h.js?v=2';import{pack as coupe}from'./road11g.js?v=3';import{classicBird as bird}from'./roadrlc-2.js?v=2';
import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{parts26}from'./road26f.js?v=4';
const V='vintage-6250-us-bronze',W='vintage-6251-us-brown',B='vintage-6252-us-purple',C='vintage-6253-us-blue';
const entries={[V]:{pack:vic,key:'vicky32'},[W]:{pack:woody,key:'woody31'},[B]:{pack:bird,key:'bird57'},[C]:{pack:coupe,key:'coupe36'}};
const red=[.72,.016,.020],cast=lin('#c6c7c3');
const wheel=e=>({...e.pack.wheels[e.key],count:5,twist:0,width:.032,lip:.022,dish:.023,bright:false,polished:true,hub:true,cap:'#d2d2cc',tone:'#b9b9b3',taper:[1.17,.94,.96,1.20],front:{count:5,twist:0,width:.030,lip:.022,dish:.023,bright:false,polished:true,hub:true,cap:'#d2d2cc',tone:'#b9b9b3',taper:[1.17,.94,.96,1.20]}});
const shapes=Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,{...e.pack.shapes[e.key],trimming:k===W?['#5b3b28','#543522',true]:k===B?['#e4d6b9','#d0bf9e',true]:['#292b29','#292b29',true]}]));
// Deliberately alter only original painted trim, never the geometry/material
// of the modern collector release. Static bodies cannot invoke the donor hinge.
function original(ctx,kit,key){
 const{g,G,hi}=ctx,clear=lin('#a6b0a9');
 for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+16]===0&&g.v[i+9]===K.GLASS){
  for(let j=0;j<3;j++)g.v[i+6+j]=clear[j];
  g.v[i+11]=.12;
 }
 // Only the blue 36 needed an independent redline ring; the other three
 // retained the same original-sized sidewall ring from their donor.
 if(key===C&&hi){const{hoop}=parts26(kit);for(const k of[0,1]){const r=k?G.rR:G.rF;hoop(ctx,k,[[r-.016,.001],[r-.018,.005],[r-.033,.005],[r-.035,.001]],red,kit.enamel);}}
}
export const pack={shapes,wheels:Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,wheel(e)])),
 features:kit=>Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,c=>{e.pack.features(kit)[e.key](c,k);original(c,kit,k)}])),
 openers:(kit,api)=>({
  [B]:(ctx,parts)=>{const{g,G}=ctx,start=g.n;entries[B].pack.openers(kit,api).bird57(ctx,parts);
   // The 1969 original has a single unpainted die-cast V8 engine piece;
   // the later RLC donor's red wiring and colored modern trim are absent.
   for(let k=start*STRIDE;k<g.v.length;k+=STRIDE)if(g.v[k+16]===0&&g.v[k+2]-G.z0<1.50&&g.v[k+1]>.35){for(let c=0;c<3;c++)g.v[k+6+c]=cast[c];g.v[k+9]=K.METAL;g.v[k+10]=.33;g.v[k+11]=.62;g.v[k+12]=.31;}
  },
  [C]:({g,G,frame:[a,b]})=>{
   for(let i=a;i<b;i++){
    const j=i*STRIDE;
    g.v[j+13]=0;g.v[j+14]=.899;g.v[j+15]=G.z0+3.615;g.v[j+16]=7.5;
   }
  }})};
