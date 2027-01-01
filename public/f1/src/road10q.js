// The personal coupe of 1970, a collectors' car of 2010, in the form of road10p.js: the longest bonnet of its maker, one round lamp a
// side beside a square grille, a fast roof with a broad pillar, full hips behind a waist, ribbons in a second colour, a number two.
// From photographs of the casting, the drawing on its card and published dimensions; no scans, third-party meshes or badges.
import {parts26} from './road26f.js?v=4';
import {SHAPE,bayMonte,parts} from './roadmonte.js?v=1';

export const SHAPES10Q={
 monte70:SHAPE,
};
export const WHEELS10Q={
 // five plated spokes in a deep polished dish
 monte70:{polished:true,count:5,width:.0360,lip:.030,twist:0,dish:.030,taper:[.90,1.0,1.10,1.30],caliper:'#1c1d20',cap:'#c9ccd0'},
};

export function features10q(kit){
 const {tag,hoop}=parts26(kit);
 return {monte70:ctx=>parts({hoops:true,plate:'MESA 70'})(ctx,kit,{tag,hoop})};
}

export function openers10q(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 monte70:bayMonte(kit,api),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10Q,wheels:WHEELS10Q,features:features10q,openers:openers10q};
