// The Beatnik Bandit and the Silhouette of 1968, whose clear domes do not open (roadvintage-redline.js says how they are made).
import {pack as bandit} from './road12y.js?v=1';
import {pack as silhouette} from './road18d.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {original} from './roadvintage-redline.js?v=1';
export const pack=donorPack([
 original({pack:bandit,car:'bandit',key:'vintage-6217-us-red',open:false}),
 original({pack:silhouette,car:'silhouette',key:'vintage-6209-us-rose',open:false}),
]);
