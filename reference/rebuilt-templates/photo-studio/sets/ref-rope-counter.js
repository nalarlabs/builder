// Climbing and rope-work shop: two sheets of gear on white (cut out afterwards), rooftops from above, a rock face over a bay, a climbing wall, gear on a rooftop.
import { SIZE, boot } from '../kit.js';
import { sheets, scenes } from '../models/ref-rope-counter-scenes.js';
SIZE.wide=[2560,1280];SIZE.hero=[1920,1000];
boot({...sheets,...scenes});
