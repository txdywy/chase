// The 2008 P3114 employee car and the 2012 RLC Y4538 use the original hinged
// Custom Otto casting. Preserve mold stations, wheel details and actual hinge;
// the employee edition has its own hot-pink stock paint and black roof.
import {SHAPES12B,WHEELS12B,features12b,openers12b} from './road12b.js?v=6';
const key='employee-2008-p3114';
export const pack={shapes:{[key]:{...SHAPES12B.otto,cabin:{...SHAPES12B.otto.cabin}}},wheels:{[key]:{...WHEELS12B.otto}},features:kit=>({[key](ctx){const first=ctx.g.n;features12b(kit).otto(ctx);
 // The original employee reference is black roof only, not a separately
 // decorated contrasting rear-deck stripe. Refinish the donor's added strip
 // matching the original body while leaving integral molded tail geometry.
 const {g,G}=ctx;for(let k=first*17;k<g.v.length;k+=17){const a=g.v[k+6],b=g.v[k+7],c=g.v[k+8];if(g.v[k+2]-G.z0>4.04&&Math.abs(a-.0037)<1e-7&&Math.abs(b-.0040)<1e-7&&Math.abs(c-.0052)<1e-7){for(let j=0;j<3;j++)g.v[k+6+j]=ctx.paint[j];for(let j=0;j<4;j++)g.v[k+9+j]=ctx.PAINT[j];}}
 }}),openers:(kit,api)=>({[key]:openers12b(kit,api).otto})};
