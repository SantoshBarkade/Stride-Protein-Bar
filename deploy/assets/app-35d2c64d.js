import*as THREE from'./three-0.160.0.module.min.js';
import Lenis from'./lenis-1.3.29.mjs';
const SHEET_URL='assets/sheet-2688-572c32bb.webp';
const SHEET_URL_MOB='assets/sheet-2016-083ac350.webp';
const ENV_URL='assets/env-studio-690899aa.avif';
const SW=2688;
const SH=1520;
const BH=(849+8)/(403+8);
let CART_STORAGE_KEY='stride_cart_v1';
const FORM_CONFIG={endpoint:'/api/lead',cooldownMs:4000,maxEmailLen:120,maxBizLen:80};
const VALID_PROMO_CODES=new Set(['FIRST15','STRIDE15','STRIDE10']);
const PACK_PRICE_MAP={1:2.99,3:7.48,6:15.99,12:29.99};
const VALID_CART_TYPES=new Set(['single','pack3','pack6','pack12','insp']);
const FLAVOURS=[
{
name:'Peanut Cocoa',
lines:['PEANUT','COCOA'],
box:[98,145,403,849],
color:'#b79474',
bit:1,
ingredients:'Peanuts, oats, dates, cocoa, pea protein, sea salt.'
},
{
name:'Berry Oat',
lines:['BERRY','OAT'],
box:[620,145,402,849],
color:'#ab9ac4',
bit:0,
ingredients:'Oats, blueberries, raspberries, dates, pea protein, almonds.'
},
{
name:'Salted Caramel',
lines:['SALTED','CARAMEL'],
box:[1137,145,402,849],
color:'#d1ad6c',
bit:2,
ingredients:'Dates, cashews, oats, pea protein, sea salt, vanilla.'
},
{
name:'Mint Chip',
lines:['MINT','CHIP'],
box:[1661,145,402,849],
color:'#94bdb4',
bit:3,
ingredients:'Oats, dark chocolate, almonds, pea protein, peppermint oil.'
},
{
name:'Strawberry',
lines:['STRAWBERRY'],
box:[2184,145,403,849],
color:'#d396a7',
bit:4,
ingredients:'Oats, strawberries, dates, cashews, pea protein, lemon.'
}
];
const BITS=[
[110,1085,360,315],
[650,1090,340,305],
[1175,1110,320,285],
[1680,1085,380,305],
[2280,1095,250,295]
];
const HERO_BITS=[
{x:0.12,y:0.20,size:120,rot:-18,bit:0},
{x:0.86,y:0.18,size:96,rot:22,bit:2},
{x:0.07,y:0.74,size:84,rot:12,bit:3},
{x:0.655,y:0.15,size:78,rot:-10,bit:4},
{x:0.205,y:0.885,size:70,rot:30,bit:1}
];
const ORBIT_BITS=[
{nx:-0.37,ny:-0.30,z:-130,size:112,bit:0,blur:1.6,rot:-16},
{nx:0.37,ny:-0.31,z:40,size:98,bit:2,blur:0.4,rot:22},
{nx:-0.43,ny:0.22,z:65,size:92,bit:3,blur:0.3,rot:12},
{nx:0.17,ny:-0.35,z:-170,size:82,bit:4,blur:1.8,rot:-12},
{nx:-0.28,ny:0.36,z:25,size:76,bit:1,blur:0.6,rot:28},
{nx:0.42,ny:0.19,z:-145,size:88,bit:0,blur:1.7,rot:-20},
{nx:-0.18,ny:-0.37,z:85,size:68,bit:4,blur:0.0,rot:18},
{nx:0.29,ny:0.34,z:-95,size:78,bit:1,blur:1.4,rot:-26},
{nx:-0.47,ny:-0.06,z:-185,size:74,bit:2,blur:1.9,rot:35},
{nx:0.46,ny:-0.04,z:75,size:72,bit:3,blur:0.2,rot:-14}
];
const SLOTS=[
{dx:0,dy:0,h:430,rz:0,ry:0},
{dx:245,dy:24,h:330,rz:4,ry:16},
{dx:452,dy:44,h:312,rz:8,ry:26},
{dx:660,dy:80,h:296,rz:12,ry:34},
{dx:860,dy:118,h:280,rz:15,ry:40}
];
const STEPS=[
{num:'01',head:'REAL FOOD,<br>FIRST',cap:"Oats, nuts, fruit.<br>Nothing you can't say.",ry:0},
{num:'02',head:'PRESSED,<br>NOT BAKED',cap:'Real ingredients.<br>Clean energy.',ry:180},
{num:'03',head:'WRAPPED<br>SAME DAY',cap:'Cold-pressed at dawn.<br>Sealed by noon.',ry:360},
{num:'04',head:'',cap:'12g plant protein.<br>No crash.',ry:720}
];
const FAQS=[
['Where does the 12g protein come from?','Yellow split pea isolate paired with roasted nuts and rolled oats—giving you a smooth texture without dairy, soy, or gritty chalk.'],
['Why cold-pressed instead of baked?','High-heat ovens denature fruit antioxidants and require syrups to hold bars together. Cold-pressing binds real dates, nuts, and oats gently under pressure.'],
['How does the 3-Pack savings work?','Pick any 3 bars in the Range builder for $7.48 instead of $8.97 ($1.49 off). You can also subscribe inside the 3D Inspector for an extra 15% off boxes.'],
['Are there any sugar alcohols or artificial sweeteners?','Zero erythritol, maltitol, sucralose, or stevia aftertaste. Only whole dates and real fruit.'],
['Is this checkout live?','This interactive storefront is a full D2C WebGL demo—promo codes, cart calculations, and demo checkout work end-to-end without charging any payment method.']
];
const QUIZ_QUESTIONS=[
{
q:'WHAT ARE YOU FUELLING FOR?',
opts:[
{label:'Morning coffee & commute',sub:'Steady slow-release oats',weights:[0,2,1,0,1]},
{label:'Heavy lift or strength session',sub:'Rich nut-butter density',weights:[2,0,1,1,0]},
{label:'Mid-afternoon brain fog reset',sub:'Crisp cocoa & cool finish',weights:[0,1,0,2,1]},
{label:'Endurance run or studio class',sub:'Bright fruit + sea salt',weights:[0,1,2,0,2]}
]
},
{
q:'PICK YOUR FLAVOUR PROFILE',
opts:[
{label:'Deep cocoa & roasted crunch',sub:'Bold & chocolatey',weights:[3,0,0,1,0]},
{label:'Bright berry & whole oat',sub:'Freeze-dried antioxidants',weights:[0,3,0,0,2]},
{label:'Golden caramel & flaky sea salt',sub:'Sweet meets savoury',weights:[0,0,3,0,0]},
{label:'Dark chocolate & cool mint',sub:'Refreshingly clean',weights:[0,0,0,3,0]}
]
},
{
q:'PREFER SWEETNESS LEVEL?',
opts:[
{label:'Balanced & lightly salted',sub:'210 kcal · 6g fibre',weights:[1,0,2,1,0]},
{label:'Fruity, bright & clean',sub:'Real berry tang',weights:[0,2,0,0,3]},
{label:'Decadent dessert vibes',sub:'Zero sugar alcohols',weights:[2,0,2,1,0]}
]
}
];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const smooth=(p,a,b)=>(a===b?(p>=b?1:0):clamp((p-a)/(b-a),0,1));
const lerp=(a,b,t)=>a+(b-a)*t;
const dampAlpha=(tau,dt)=>1-Math.exp(-dt/tau);
const mod=(n,m)=>((n%m)+m)%m;
function cubicBezier(x1,y1,x2,y2){
const ax=3*x1-3*x2+1,bx=3*x2-6*x1,cx=3*x1;
const ay=3*y1-3*y2+1,by=3*y2-6*y1,cy=3*y1;
const sampleX=(t)=>((ax*t+bx)*t+cx)*t;
const sampleY=(t)=>((ay*t+by)*t+cy)*t;
const sampleDX=(t)=>(3*ax*t+2*bx)*t+cx;
return(x)=>{
if(x<=0)return 0;
if(x>=1)return 1;
let t=x;
for(let i=0;i<6;i++){
const err=sampleX(t)-x;
if(Math.abs(err)<1e-5)return sampleY(t);
const d=sampleDX(t);
if(Math.abs(d)<1e-6)break;
t-=err/d;
}
let lo=0,hi=1;
t=x;
for(let i=0;i<12;i++){
const v=sampleX(t);
if(Math.abs(v-x)<1e-5)break;
if(x>v)lo=t;
else hi=t;
t=(lo+hi)*0.5;
}
return sampleY(t);
};
}
const MOTION={
dur:{fast:220,med:520,slow:900,cinematic:1250},
packCombo:{anticipate:95,flight:430,drop:620,settleAt:0.6,hold:260,ringPulse:420,recoil:380,stagger:55,barSquish:90,priceCount:260,slotPop:240,ctaPulse:280},
scrubLerp:0.22,
cssEase:{
out:'cubic-bezier(0.22, 1, 0.36, 1)',
inOut:'cubic-bezier(0.45, 0, 0.25, 1)',
snap:'cubic-bezier(0.22, 0.8, 0.24, 1)'
},
easeOut:cubicBezier(0.22,1,0.36,1),
easeInOut:cubicBezier(0.45,0,0.25,1),
easeSnap:cubicBezier(0.22,0.8,0.24,1)
};
const mqReduce=window.matchMedia('(prefers-reduced-motion: reduce)');
const isFinePointer=window.matchMedia('(pointer: fine)').matches;
const hwCores=navigator.hardwareConcurrency||4;
const devMem=navigator.deviceMemory||4;
const saveDataMode=Boolean(navigator.connection&&navigator.connection.saveData);
function sprStyle(box,pad=0){
const x=box[0]-pad,y=box[1]-pad,w=box[2]+2*pad,h=box[3]+2*pad;
return{
size:`${(SW/w)*100}% ${(SH/h)*100}%`,
pos:`${(x/(SW-w))*100}% ${(y/(SH-h))*100}%`
};
}
function applySpr(el,box,pad=0){
const s=sprStyle(box,pad);
el.classList.add('spr');
el.style.backgroundSize=s.size;
el.style.backgroundPosition=s.pos;
}
function hexToRgb(hex){
const n=parseInt(hex.slice(1),16);
return[(n>>16)&255,(n>>8)&255,n&255];
}
function mixHex(hexA,hexB,t){
const a=hexToRgb(hexA),b=hexToRgb(hexB);
return`rgb(${Math.round(lerp(a[0],b[0],t))},${Math.round(lerp(a[1],b[1],t))},${Math.round(lerp(a[2],b[2],t))})`;
}
function rgbaColor(hex,a){
const[r,g,b]=hexToRgb(hex);
return`rgba(${r},${g},${b},${a})`;
}
function mulberry32(seed){
let a=seed>>>0;
return()=>{
a|=0;
a=(a+0x6d2b79f5)|0;
let t=Math.imul(a^(a>>>15),1|a);
t=(t+Math.imul(t^(t>>>7),61|t))^t;
return((t^(t>>>14))>>>0)/4294967296;
};
}
const measureCtx=document.createElement('canvas').getContext('2d');
const crossfadeState=new WeakMap();
const makePoolState=()=>({x:0,y:0,h:100,rz:0,ry:0,rx:0,z:0,op:1,sx:1,sy:1,shadow:1});
const _poolState=makePoolState();
const _aState=makePoolState();
const _bState=makePoolState();
const _cState=makePoolState();
const _lerpState=makePoolState();
const _zeroTilt={x:0,y:0};
const _arcOut={u:1,spread:1,cx:0,cy:0};
const getBrandName=()=>'STRIDE';
const getBrandAccent=(flavIdx)=>FLAVOURS[flavIdx].color;
let webglAvailable=true;
let glContextLost=false;
let bootFatalHandled=false;
let reducedMotion=mqReduce.matches;
function kf(points,ease=null){
const pts=points.slice().sort((a,b)=>a[0]-b[0]);
const last=pts.length-1;
return(p)=>{
if(last<0)return 0;
if(p<=pts[0][0])return pts[0][1];
if(p>=pts[last][0])return pts[last][1];
for(let i=0;i<last;i++){
const p0=pts[i][0],p1=pts[i+1][0];
if(p<=p1){
const local=smooth(p,p0,p1);
const t=ease&&!reducedMotion?ease(local):local;
return lerp(pts[i][1],pts[i+1][1],t);
}
}
return pts[last][1];
};
}
const QUALITY={
tier:'high',
dpr:1,
glint:true,
flex:true,
storm:true,
particles:true,
cursor:true,
smoothScroll:true,
dof:true,
introStory:true,
scrollDirector:true,
insideDirector:true,
handoffs:true,
sectionDirectors:true,
velocityAccents:true
};
const qaRing=new Float32Array(60);
let qaIdx=0,qaCount=0,qaCooldown=0,qaStable=0;
let lenis=null;
let lenisVel=0;
let scrollVel=0;
let scrubSy=-1;
const scrollLockReasons=new Set(['intro']);
const isScrollLocked=()=>scrollLockReasons.size>0;
let scrollDirector=null;
const scrollState={
sy:0,
velDrive:0,
marqueeRate:1,
textSkewDeg:0,
foilFlex:0,
pinY:0,
insideP:0,
stormQ:0,
p1:0,
p3:0,
clipScale:0,
clipOp:0,
clipActive:false,
barScreenX:0,
barScreenY:0
};
const uiFadeCurve=kf([[0,1],[0.18,1],[0.18+1/3.8,0],[1,0]]);
const ringsFadeCurve=kf([[0,1],[0.04,1],[0.78,0],[1,0]],MOTION.easeOut);
const bleedCurve=kf([[0,0],[0.08,0],[0.88,1],[1,1]],MOTION.easeInOut);
const clipScaleCurve=kf([[0,0],[0.14,0],[0.34,0.26],[0.56,0.58],[0.72,1],[1,1]],MOTION.easeInOut);
const clipOpCurve=kf([[0,0],[0.14,0],[0.22,1],[1,1]],MOTION.easeOut);
const cardSettleCurve=kf([[0,0],[0.74,1.04],[1,1]],MOTION.easeOut);
const camDistCurve=kf([
[0.00,1.00],[0.19,0.82],[0.30,0.45],[0.38,0.82],
[0.50,0.40],[0.57,0.85],[0.70,0.55],[0.76,1.00],[1.00,1.00]
],MOTION.easeInOut);
const camFovCurve=kf([
[0.00,35],[0.19,38],[0.30,46],[0.38,38],
[0.50,48],[0.57,38],[0.70,44],[0.76,35],[1.00,35]
],MOTION.easeInOut);
const camRollCurve=kf([
[0.00,0],[0.19,1.4],[0.30,-2.5],[0.38,1.2],
[0.50,2.7],[0.57,-1.6],[0.70,2.1],[0.76,0],[1.00,0]
],MOTION.easeInOut);
const camDriftXCurve=kf([
[0.00,0],[0.19,-0.04],[0.30,-0.15],[0.38,0.02],
[0.50,0.22],[0.57,-0.03],[0.70,-0.18],[0.76,0],[1.00,0]
],MOTION.easeInOut);
const camDriftYCurve=kf([
[0.00,0],[0.19,0.02],[0.30,-0.05],[0.38,0.02],
[0.50,-0.10],[0.57,0.03],[0.70,0.10],[0.76,0],[1.00,0]
],MOTION.easeInOut);
const camLookXCurve=kf([
[0.00,0],[0.19,0.01],[0.30,0.07],[0.38,0],
[0.50,-0.14],[0.57,0],[0.70,0.02],[0.76,0],[1.00,0]
],MOTION.easeInOut);
const camLookYCurve=kf([
[0.00,0],[0.19,0.06],[0.30,0.30],[0.38,0.03],
[0.50,-0.04],[0.57,0.02],[0.70,-0.02],[0.76,0],[1.00,0]
],MOTION.easeInOut);
const camFocusCurve=kf([
[0.00,0],[0.10,0.35],[0.19,0.65],[0.30,0.94],
[0.38,0.70],[0.50,0.96],[0.57,0.70],[0.70,0.90],[0.76,0],[1.00,0]
],MOTION.easeInOut);
const camRimCurve=kf([
[0.00,0],[0.56,0],[0.62,0.55],[0.70,1.00],[0.76,0],[1.00,0]
],MOTION.easeInOut);
const barInsideRyCurve=kf([
[0.00,0],[0.22,0],[0.30,12],[0.35,24],
[0.41,180],[0.50,208],[0.54,188],[0.61,360],
[0.70,344],[0.76,360],[1.00,360]
],MOTION.easeInOut);
const barFloatYCurve=kf([
[0.00,32],[0.19,14],[0.30,-34],[0.38,28],
[0.50,-30],[0.57,24],[0.70,-28],[0.76,0],[1.00,0]
],MOTION.easeInOut);
const insideCam={
dist:1,
fovDelta:0,
roll:0,
driftX:0,
driftY:0,
lookX:0,
lookY:0,
focusMix:0,
rim:0,
ry:0,
barFloatY:0
};
let inHeadLineEls=[];
let cameraBaseD=1500,cameraBaseFov=35;
const _camLookVec=new THREE.Vector3();
let soundOn=!reducedMotion;
let audioCtx=null;
let noiseBuf=null;
let toastTimer=null;
let vw=window.innerWidth;
let vh=window.innerHeight;
let heroH=vh;
let cardScrollOffsetX=0;
let lastCssK=0,lastBitVw=0,lastLayoutW=0,lastLayoutH=0,deferredPhase=0;
const layoutCache={
maxScroll:1,
flavorsTop:0,flavorsH:vh,
insideTop:vh,insideH:vh*4,inScrollRange:vh*3,
shopTop:vh*5,shopBottom:vh*6,
rangeTop:vh*6,proofTop:vh*7,reviewsTop:vh*7,reviewsBot:vh*8,
craftTop:vh*8,craftBot:vh*10,craftSecH:vh,craftPinH:vh,craftCanPin:false,
wsBottom:vh*11,footTop:vh*11,footH:520,canCurtainFoot:false,
inBarX:vw/2,inBarRelY:vh/2,inBarW:200,inBarH:400,
packW:0,packH:0,craftW:0,craftH:0,inspW:0,inspH:0,
cardsScrollLeftAtCache:0,
cardPks:FLAVOURS.map(()=>({x:vw/2,docY:vh*5.5,h:200}))
};
let target=1;
let pos=reducedMotion?1:-2.6;
let activeFlav=1;
let heroEntered=false;
let autoOn=!reducedMotion;
let lastInteraction=performance.now();
let dragging=false;
let dragState=null;
let mouseNormX=0,mouseNormY=0,parallaxX=0,parallaxY=0;
let currentStep=0;
let flipFromRy=0,flipToRy=0,flipStart=0,flipDur=0,flipRy=0;
let slideTween=null,revealAnim=null;
let pokeStart=-1,shopAutoScrolled=false;
let currentTitleLayer=null;
let currentNavSec='flavors';
let rangeInView=false;
const packSlots=[null,null,null];
const packDropTimers=[0,0,0];
const packSlotAnims=[null,null,null];
const packPadPulseT=[0,0,0];
const packLanded=[false,false,false];
let packShownPrice=0;
let packPriceRaf=0;
let buyBusy=false;
const cardEls=[],cardPkEls=[],cardTilts=FLAVOURS.map(()=>({x:0,y:0}));
const cardHovering=FLAVOURS.map(()=>false);
let proofCounted=false,proofCountStart=0,proofCountActive=false;
let footLetterEls=[];
let marqueeAnim=null;
let marqueeRate=1;
let lastAppliedMarqueeRate=1;
let velSkewDeg=0;
const skewBlocks=[];
const foilFlexUniform={value:0};
let foilFlexImpulse=0;
let foilFlexVal=0;
const slotEls=[];
const thumbCountEls=[];
let bitEls=[];
let stormPieces=[];
const cartItems=[];
let promoApplied=false;
let checkoutNoticeOpen=false;
let shopPack=1;
let shopPrice=2.99;
let quizStep=0;
let quizScores=[0,0,0,0,0];
let wsVol='10-24 Boxes';
let foilNormalCanvas=null;
let renderer=null,scene=null,mainEnvTex=null,mainFoilNormalTex=null,camera=null,rimLight=null;
let frontGeo=null,backGeo=null,shadowGeo=null,shadowTex=null,glowDiscTex=null,hitProxyMesh=null;
let poolBars=[],travellerBar=null,orbitGeo=null,orbitSprites=[];
const raycaster=new THREE.Raycaster(),ndc=new THREE.Vector2(),clickableHeroBars=[];
let frontCanvases=[],backCanvases=[];
let bitCanvasesSharp=[],bitCanvasesSoft=[];
let textures=null;
let prewarmDone=false;
let packScene=null,packCamera=null,packRoot=null;
let pack3DBars=[],packGlowDiscs=[],packDirty=true;
let packTiltX=0,packTiltY=0,packMouseX=0,packMouseY=0;
let packTargetRotY=0,packTargetRotX=0.06,packCurRotY=0,packCurRotX=0.06;
let packAutoSpin=false,packDragState=null,packBoxImpactT=0;
let shelfFocusIdx=1;
const packProjVec=new THREE.Vector3();
let thumbBtns=[];
let proofInView=false,proofDirty=true;
let proofPillarIdx=0;
let proofLastFlav=-1;
let proofScene=null,proofCamera=null,proofRoot=null;
let proofBars=[],proofGlowDisc=null;
let proofMouseX=0,proofMouseY=0,proofTiltX=0,proofTiltY=0;
let proofBitEls=[];
const PROOF_PILLARS=[
{
kicker:'18\u00B0C HYDRAULIC PRESS \u00B7 ZERO OVEN HEAT',
barScale:[1.06,0.98]
},
{
kicker:'WHOLE ROLLED OATS, ROASTED NUTS & REAL FRUIT',
barScale:[1.02,1.05]
},
{
kicker:'ZERO MALTITOL SYRUP \u00B7 SWEETENED WITH WHOLE DATES',
barScale:[1.08,0.96]
}
];
let craftInView=false,craftDirty=true;
let craftStep=0;
let lastScrollCraftStep=-1;
let craftLastFlav=-1;
let craftScene=null,craftCamera=null,craftRoot=null,craftBar=null;
let craftMouseX=0,craftMouseY=0,craftTiltX=0,craftTiltY=0;
let craftScrollRotY=0,craftTargetRotY=0;
let craftScrollP=0;
let lastMainRender=0;
let lastCardScrollX=-1;
let lastHoverCheck=0;
let navPillRects=[];
let pillBaseW=74;
let lastDirSy=-1;
let resizeTimer=0;
let hiddenAt=0;
let rafId=0;
let loopRunning=false;
const INTRO_CHAPTERS=[
{l0:'WHOLE OATS.',l1:'REAL FRUIT.'},
{l0:'PRESSED,',l1:'NEVER BAKED.'},
{l0:'SEALED FRESH',l1:'SAME DAY.'}
];
const CRAFT_META=[
'01 / 03 \u00B7 RAW HARVEST',
'02 / 03 \u00B7 18\u00B0C HYDRAULIC PRESS',
'03 / 03 \u00B7 SEALED IN RECYCLABLE FOIL'
];
let inspScene=null,inspCamera=null,inspRoot=null,inspBar=null,inspDirty=true;
let inspFlav=1,inspPack=1,inspBasePrice=2.99,inspSub=false;
let inspRotY=0.22,inspRotX=0.04,inspTargetRotY=0.22,inspTargetRotX=0.04;
let inspAutoSpin=false;
let inspDrag=null;
const introStartT=performance.now();
let introStoryElapsed=0;
let introRawPrevT=introStartT;
const introAbort=new AbortController();
let fontsReady=false,texturesReady=false,videoReady=false,vidStarted=false;
let logoShown=false,lastIntroBeat=-1;
let heroRingAnim=null;
let glClearedOffscreen=false;
let prevScrollY=-1;
let prevTime=performance.now();
const byId=(id)=>document.getElementById(id);
const qsAll=(sel,root=document)=>[...root.querySelectorAll(sel)];
const canvas=byId('gl');
const scrollProgEl=byId('scrollProg');
const introEl=byId('intro');
const introVid=byId('introVid');
const introStoryEl=byId('introStory');
const introLine0El=byId('introLine0');
const introLine1El=byId('introLine1');
const skipBtn=byId('skip');
const stampEl=byId('stamp');
const navEl=byId('nav');
const navPill=byId('navPill');
const pillHi=byId('pillHi');
const navLinks=qsAll('a',navPill);
const sfxBtn=byId('sfxBtn');
const basketBtn=byId('basket');
const badgeEl=byId('badge');
const offBtn=byId('offBtn');
const dibsBtn=byId('dibsBtn');
const flavorsSec=byId('flavors');
const revealEl=byId('reveal');
const ringsEl=byId('rings');
const flavorsBleedEl=byId('flavorsBleed');
const bitsWrap=byId('bits');
const heroFallbackEl=byId('heroFallback');
const arcEl=byId('arc');
const playBtn=byId('play');
const titleEl=byId('title');
const countEl=byId('count');
const autoBtn=byId('auto');
const autoRing=byId('autoRing');
const insideSec=byId('inside');
const inPinEl=insideSec.querySelector('.pin');
const inFrameBack=byId('inFrameBack');
const inNumEl=byId('inNum');
const inBarEl=byId('inBar');
const inFrontEl=byId('inFront');
const inFrontInner=inFrontEl.querySelector('.in-front');
const inHeadEl=byId('inHead');
const inUnwrapBtn=byId('inUnwrapBtn');
const inIcoBtns=qsAll('#inIcons .in-ico');
const inDotsFillEl=byId('inDotsFill');
const inDotEls=qsAll('#inDots .in-dot');
inHeadLineEls=qsAll('.in-line',inHeadEl);
const inCapEl=byId('inCap');
const stormEl=byId('storm');
const shopClipEl=byId('shopClip');
const shopClipDiscEl=byId('shopClipDisc');
const shopSec=byId('shop');
const shopHeadEl=shopSec.querySelector('.shop-head');
const cardsEl=byId('cards');
const rangeSec=byId('range');
const rangeHeadEl=rangeSec.querySelector('.range-head');
const glowEl=byId('glow');
const packCanvas=byId('packCanvas');
const slotsEl=byId('slots');
const rangeStepperNodeEls=qsAll('#rangeStepper .rs-node');
const packCountTxtEl=byId('packCountTxt');
const packMeterFillEl=byId('packMeterFill');
const packSaveTagEl=byId('packSaveTag');
const packToolbarBtns=qsAll('#packToolbar button');
const shelfPrevBtn=byId('shelfPrev');
const shelfNextBtn=byId('shelfNext');
const thumbsEl=byId('thumbs');
const packEditBtn=byId('packEditBtn');
const buyBtn=byId('buy');
const buyLbl=buyBtn.querySelector('.buy-lbl');
const buyPriceEl=buyBtn.querySelector('.buy-price');
const rangeRetailEl=byId('rangeRetail');
const marqueeTrackEl=document.querySelector('.marquee .marquee-track');
const craftSec=byId('craft');
const craftPinEl=byId('craftPin');
const craftStepBtns=qsAll('#craftSteps .craft-step');
const craftFrameEls=[byId('craftFrame0'),byId('craftFrame1'),byId('craftFrame2')];
const craftActEls=[byId('craftAct0'),byId('craftAct1'),byId('craftAct2')];
const craftStepFillEls=[byId('craftStepFill0'),byId('craftStepFill1'),byId('craftStepFill2')];
const craftHeadEl=craftSec.querySelector('.craft-act-0 .craft-act-title');
const craftNumEl=byId('craftNum');
const craftRailFillEl=byId('craftRailFill');
const craftMetaEl=byId('craftMeta');
const craftStage=byId('craftStage');
const craftCanvas=byId('craftCanvas');
const craftVideo0=byId('craftVideo0');
const craftVideo1=byId('craftVideo1');
const craftInspectBtn=byId('craftInspectBtn');
const proofSec=byId('proof');
const proofHeadEl=proofSec.querySelector('.proof-head');
const proofSubEl=proofSec.querySelector('.proof-sub');
const proofStatEls=qsAll('.stat-val[data-count-to]',proofSec);
const cmpRowEls=qsAll('.cmp-row',proofSec);
const proofStageEl=byId('proofStage');
const proofCanvas=byId('proofCanvas');
const proofBitsEl=byId('proofBits');
const proofCapToastEl=byId('proofCapToast');
const proofPillBtns=qsAll('#proofPillDock .proof-pill');
const reviewsWrapEl=proofSec.querySelector('.reviews-wrap');
const reviewsHeadEl=proofSec.querySelector('.reviews-top h3');
const revCardEls=qsAll('.rev-card',proofSec);
const faqList=byId('faqList');
const faqHeadEl=document.querySelector('#faq .faq-head');
const wholesaleSec=byId('wholesale');
const wsIntroEl=wholesaleSec?wholesaleSec.querySelector('.ws-box > div:first-child'):null;
const wsBizInput=byId('wsBiz');
const wsEmailInput=byId('wsEmail');
const footerEl=document.querySelector('footer');
const footWordEl=footerEl.querySelector('.foot-word');
const toastEl=byId('toast');
const backdropEl=byId('backdrop');
const cartDrawer=byId('cartDrawer');
const cartBody=byId('cartBody');
const shipTxt=byId('shipTxt');
const shipFill=byId('shipFill');
const cdSub=byId('cdSub');
const cdDiscRow=byId('cdDiscRow');
const cdDisc=byId('cdDisc');
const cdShip=byId('cdShip');
const cdTot=byId('cdTot');
const checkoutBtn=byId('checkoutBtn');
const promoInput=byId('promoInput');
const inspectorModal=byId('inspectorModal');
const inspStage=byId('inspStage');
const inspCanvas=byId('inspCanvas');
const inspDots=byId('inspDots');
const inspName=byId('inspName');
const inspIngText=byId('inspIngText');
const inspSubPrice=byId('inspSubPrice');
const inspAddBtn=byId('inspAddBtn');
const subSwitch=byId('subSwitch');
const inspFrontBtn=byId('inspFront');
const inspBackBtn=byId('inspBack');
const inspSpinBtn=byId('inspSpin');
const quizKicker=byId('quizKicker');
const quizTitle=byId('quizTitle');
const quizBody=byId('quizBody');
function createFoilNormalCanvas(){
const S=INITIAL_TIER==='high'?256:128;
const h=new Float32Array(S*S);
const rng=mulberry32(99123);
for(let y=0;y<S;y++){
const v=y/S;
for(let x=0;x<S;x++){
const u=x/S;
h[y*S+x]=
Math.sin(u*17+v*9)*0.32+
Math.cos(u*29-v*21)*0.22+
Math.sin(u*41+v*33)*0.12+
(rng()-0.5)*0.08;
}
}
const c=document.createElement('canvas');
c.width=S;
c.height=S;
const ctx=c.getContext('2d');
const img=ctx.createImageData(S,S);
const str=2.4;
for(let y=0;y<S;y++){
const ym=(y-1+S)%S,yp=(y+1)%S;
for(let x=0;x<S;x++){
const xm=(x-1+S)%S,xp=(x+1)%S;
const dx=(h[y*S+xp]-h[y*S+xm])*str;
const dy=(h[yp*S+x]-h[ym*S+x])*str;
const len=Math.hypot(dx,dy,1.0);
const idx=(y*S+x)*4;
img.data[idx]=Math.round((-dx/len*0.5+0.5)*255);
img.data[idx+1]=Math.round((-dy/len*0.5+0.5)*255);
img.data[idx+2]=Math.round((1.0/len*0.5+0.5)*255);
img.data[idx+3]=255;
}
}
ctx.putImageData(img,0,0);
return c;
}
function buildBarGeometries(vMin=0,vMax=1){
const hi=INITIAL_TIER==='high';
const segX=hi?24:18;
const segY=Math.max(10,Math.round((hi?36:26)*(vMax-vMin)));
const frontGeo=new THREE.PlaneGeometry(1,BH*(vMax-vMin),segX,segY);
const backGeo=new THREE.PlaneGeometry(1,BH*(vMax-vMin),segX,segY);
const CR=0.062;
const yOffset=((vMin+vMax)*0.5-0.5)*BH;
function displace(geo,signZ,mirrorU){
const p=geo.attributes.position,uv=geo.attributes.uv;
for(let i=0;i<p.count;i++){
const u=uv.getX(i);
const localV=uv.getY(i);
const v=lerp(vMin,vMax,localV);
uv.setY(i,v);
p.setY(i,p.getY(i)+yOffset);
const ex=Math.abs(2*u-1),ev=Math.min(v,1-v);
const flare=clamp(1-(ev-0.065)/0.065,0,1);
const smoothFlare=flare*flare*(3-2*flare);
p.setX(i,p.getX(i)*lerp(0.915,0.985,smoothFlare));
const sideTaper=clamp((1-ex)/0.085,0,1);
const endTaper=clamp(ev/0.02,0,1);
let dz;
if(ev<CR)dz=(0.006+0.006*Math.abs(Math.sin(u*Math.PI*34)))*sideTaper*endTaper;
else{
const across=Math.pow(Math.max(0,1-Math.pow(ex,2.5)),0.60);
const along=Math.pow(clamp((ev-CR)/0.11,0,1),0.7);
dz=0.010*sideTaper+0.118*across*along+0.004*Math.sin(23*u+31*v)*across;
}
p.setZ(i,signZ*dz);
if(mirrorU)uv.setX(i,1-u);
}
if(mirrorU){
const idx=geo.index;
for(let i=0;i<idx.count;i+=3){
const b=idx.getX(i+1),c=idx.getX(i+2);
idx.setX(i+1,c);
idx.setX(i+2,b);
}
idx.needsUpdate=true;
}
p.needsUpdate=true;
uv.needsUpdate=true;
geo.computeVertexNormals();
}
displace(frontGeo,1,false);
displace(backGeo,-1,true);
return{frontGeo,backGeo};
}
function bleedWrapperSides(ctx,W,H){
const sw=Math.min(56,W>>1);
const bleedSide=(sx,fromLeft)=>{
const img=ctx.getImageData(sx,0,sw,H);
const d=img.data;
for(let y=0;y<H;y++){
const row=y*sw*4;
let edge=-1;
for(let k=0;k<sw;k++){
const x=fromLeft?k:sw-1-k;
if(d[row+x*4+3]>=200){edge=x;break;}
}
if(edge<0)continue;
let r=0,g=0,b=0,c=0;
const start=fromLeft?Math.min(sw-1,edge+4):Math.max(0,edge-6);
const end=fromLeft?Math.min(sw-1,edge+6):Math.max(0,edge-4);
for(let x=start;x<=end;x++){
const o=row+x*4;
if(d[o+3]>=200){r+=d[o];g+=d[o+1];b+=d[o+2];c++;}
}
if(!c)continue;
r=Math.round(r/c);g=Math.round(g/c);b=Math.round(b/c);
const fillStart=fromLeft?0:Math.max(0,edge-2);
const fillEnd=fromLeft?Math.min(sw-1,edge+2):sw-1;
for(let x=fillStart;x<=fillEnd;x++){
const o=row+x*4;
d[o]=r;d[o+1]=g;d[o+2]=b;d[o+3]=255;
}
}
ctx.putImageData(img,sx,0);
};
bleedSide(0,true);
bleedSide(W-sw,false);
}
function drawSheetWrapper(ctx,sheetImg,flav,W,H){
const scale=(sheetImg.naturalWidth||sheetImg.width)/SW;
const[bx,by,bw,bh]=flav.box;
ctx.drawImage(sheetImg,(bx-4)*scale,(by-4)*scale,(bw+8)*scale,(bh+8)*scale,0,0,W,H);
bleedWrapperSides(ctx,W,H);
}
function paintFrontCanvas(sheetImg,flav,canvasEl){
const scale=(sheetImg.naturalWidth||sheetImg.width)/SW;
const srcW=Math.round((flav.box[2]+8)*scale);
const W=Math.min(srcW,INITIAL_TIER==='high'?411:320),H=Math.round(W*BH);
const c=canvasEl||document.createElement('canvas');
c.width=W;c.height=H;
const ctx=c.getContext('2d',{willReadFrequently:true});
ctx.clearRect(0,0,W,H);
drawSheetWrapper(ctx,sheetImg,flav,W,H);
return c;
}
function paintBitCanvas(sheetImg,box,soft=false){
const scale=(sheetImg.naturalWidth||sheetImg.width)/SW;
const[bx,by,bw,bh]=box;
const pad=10,f=(soft?0.42:1.0)*scale;
const cW=Math.round((bw+pad*2)*f),cH=Math.round((bh+pad*2)*f);
const c=document.createElement('canvas');
c.width=cW;c.height=cH;
c.getContext('2d').drawImage(sheetImg,bx*scale,by*scale,bw*scale,bh*scale,pad*f,pad*f,cW-pad*f*2,cH-pad*f*2);
return c;
}
function paintBackCanvas(sheetImg,flav,idx,brandStr,canvasEl){
const W=INITIAL_TIER==='high'?512:308,H=Math.round(W*BH);
const bc=canvasEl||document.createElement('canvas');
bc.width=W;bc.height=H;
const ctx=bc.getContext('2d');
ctx.clearRect(0,0,W,H);
ctx.save();
ctx.translate(W,0);
ctx.scale(-1,1);
if(frontCanvases[idx])ctx.drawImage(frontCanvases[idx],0,0,W,H);
else drawSheetWrapper(ctx,sheetImg,flav,W,H);
ctx.restore();
const tintColor=flav.color;
const sealH=H*0.075;
ctx.save();
ctx.globalCompositeOperation='source-atop';
ctx.fillStyle=tintColor;
ctx.globalAlpha=0.9;
ctx.fillRect(0,sealH,W,H-2*sealH);
ctx.globalAlpha=0.35;
ctx.fillRect(0,0,W,sealH);
ctx.fillRect(0,H-sealH,W,sealH);
ctx.globalAlpha=1;
const sheen=ctx.createLinearGradient(0,0,W,0);
sheen.addColorStop(0,'rgba(0,0,0,.02)');
sheen.addColorStop(0.28,'rgba(255,255,255,.12)');
sheen.addColorStop(0.5,'rgba(0,0,0,0)');
sheen.addColorStop(0.8,'rgba(0,0,0,.02)');
sheen.addColorStop(1,'rgba(0,0,0,.04)');
ctx.fillStyle=sheen;
ctx.fillRect(0,sealH,W,H-2*sealH);
ctx.restore();
const setFont=(wt,sz,fam='"DM Mono", monospace')=>{ctx.font=`${wt} ${sz*W}px ${fam}`;};
const ink=mixHex(tintColor,'#1c1a1f',0.78);
ctx.fillStyle=ink;
ctx.textAlign='center';
ctx.textBaseline='middle';
setFont(400,0.085,'"Archivo Black", sans-serif');
ctx.fillText(brandStr.toUpperCase(),W*0.5,H*0.15,W*0.72);
setFont(500,0.042);
ctx.fillText(`${flav.name.toUpperCase()} \u00B7 50 G`,W*0.5,H*0.185);
const px=0.15*W,pw=0.70*W,py=0.215*H,ph=0.36*H;
ctx.fillStyle='rgba(255,255,255,0.92)';
ctx.beginPath();
ctx.roundRect(px,py,pw,ph,0.03*W);
ctx.fill();
const padX=0.045*W,lx=px+padX,rx=px+pw-padX;
ctx.fillStyle=ink;
ctx.textAlign='left';
setFont(400,0.058,'"Archivo Black", sans-serif');
ctx.fillText('NUTRITION',lx,H*0.248);
setFont(400,0.032);
ctx.fillText('Serving size 1 bar (50 g)',lx,H*0.282);
ctx.fillRect(lx,H*0.302,pw-2*padX,Math.max(1.5,0.004*W));
[
['Calories','210',true],['Protein','12 g',true],['Total fat','9 g'],
['Carbohydrate','22 g'],['Fibre','6 g'],['Sugars','8 g'],['Salt','0.2 g']
].forEach(([label,val,bold],ri,rows)=>{
const ry=H*(0.332+ri*0.034);
setFont(bold?500:400,0.034);
ctx.fillStyle=ink;
ctx.textAlign='left';ctx.fillText(label,lx,ry);
ctx.textAlign='right';ctx.fillText(val,rx,ry);
if(ri<rows.length-1){
ctx.fillStyle='rgba(28,26,31,0.16)';
ctx.fillRect(lx,ry+H*0.017,pw-2*padX,1);
}
});
ctx.fillStyle=ink;
ctx.textAlign='left';
setFont(500,0.035);
ctx.fillText('INGREDIENTS',px,H*0.62);
setFont(400,0.034);
const words=flav.ingredients.split(' '),lines=[];
let cur='';
for(const w of words){
const test=cur?`${cur} ${w}`:w;
if(ctx.measureText(test).width>pw&&cur){lines.push(cur);cur=w;}else cur=test;
}
if(cur)lines.push(cur);
lines.forEach((line,li)=>ctx.fillText(line,px,H*(0.648+li*0.022)));
const bcx=0.24*W,bcw=0.52*W,bcy=0.735*H,bch=0.115*H;
ctx.fillStyle='rgba(255,255,255,0.94)';
ctx.beginPath();
ctx.roundRect(bcx,bcy,bcw,bch,0.024*W);
ctx.fill();
const rng=mulberry32(8100+idx*97);
const barLeft=bcx+0.045*W,barRight=bcx+bcw-0.045*W;
ctx.fillStyle='#1c1a1f';
let curX=barLeft;
while(curX<barRight-3){
const bwItem=(0.005+rng()*0.014)*W,gap=(0.004+rng()*0.010)*W;
if(curX+bwItem<=barRight)ctx.fillRect(curX,bcy+0.015*H,bwItem,0.064*H);
curX+=bwItem+gap;
}
ctx.textAlign='center';
setFont(400,0.025);
ctx.fillText(`5 060942 8100${idx}7`,W*0.5,bcy+bch-0.018*H);
ctx.fillStyle=ink;
setFont(500,0.036);
ctx.fillText('PRESSED, NOT BAKED',W*0.5,H*0.885);
return bc;
}
function createCanvasTex(c,aniso=0,srgb=true){
const t=new THREE.CanvasTexture(c);
t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;
t.minFilter=THREE.LinearMipmapLinearFilter;
t.magFilter=THREE.LinearFilter;
t.generateMipmaps=true;
if(aniso>1)t.anisotropy=aniso;
return t;
}
function createFlavourTexSet(targetRenderer,maxCap=16){
const maxAniso=Math.min(maxCap,targetRenderer.capabilities.getMaxAnisotropy());
const out=[];
for(let i=0;i<FLAVOURS.length;i++){
out.push({frontTex:createCanvasTex(frontCanvases[i],maxAniso),backTex:createCanvasTex(backCanvases[i],maxAniso)});
}
return out;
}
function addDirLight(scn,col,inten,x,y,z){
const l=new THREE.DirectionalLight(col,inten);
l.position.set(x,y,z);
l.matrixAutoUpdate=false;
l.updateMatrix();
scn.add(l);
return l;
}
function createStudioSubScene(ambInt,dirInt,dx,dy,dz){
const s=new THREE.Scene();
s.environment=mainEnvTex;
const amb=new THREE.AmbientLight(0xffffff,ambInt);
amb.matrixAutoUpdate=false;
s.add(amb);
addDirLight(s,0xffffff,dirInt,dx,dy,dz);
addDirLight(s,0xfff8f0,dirInt*0.42,-dx*1.3,dy*0.5,-dz*0.5+1.1);
addDirLight(s,0xfff4ea,0,2.4,1.35,-0.55);
return s;
}
function secondaryDpr(){
return Math.min(QUALITY.dpr,QUALITY.tier==='high'?1.5:1.15);
}
function stageNeedsRedraw(targetCanvas,rw,rh,dirty,active){
const dpr=secondaryDpr();
const mismatch=targetCanvas.width!==Math.max(1,Math.round(rw*dpr))||targetCanvas.height!==Math.max(1,Math.round(rh*dpr));
return{redraw:Boolean(dirty||mismatch||active),mismatch};
}
function renderStageTo2D(subScene,subCam,targetCanvas,rw,rh){
if(!renderer||!webglAvailable||glContextLost||!subScene||!subCam||!targetCanvas||rw<=0||rh<=0)return false;
const dpr=secondaryDpr();
const cw=Math.max(1,Math.round(rw*dpr));
const ch=Math.max(1,Math.round(rh*dpr));
if(targetCanvas.width!==cw||targetCanvas.height!==ch){
targetCanvas.width=cw;
targetCanvas.height=ch;
}
const asp=rw/rh;
if(Math.abs((subCam.aspect||1)-asp)>0.002){
subCam.aspect=asp;
subCam.updateProjectionMatrix();
}
const drawW=Math.min(rw,vw);
const drawH=Math.min(rh,vh);
const curDpr=renderer.getPixelRatio?renderer.getPixelRatio():QUALITY.dpr;
const devW=Math.min(Math.round(drawW*curDpr),renderer.domElement.width);
const devH=Math.min(Math.round(drawH*curDpr),renderer.domElement.height);
if(drawW<=0||drawH<=0||devW<=0||devH<=0)return false;
renderer.setScissorTest(true);
renderer.setViewport(0,0,drawW,drawH);
renderer.setScissor(0,0,drawW,drawH);
renderer.clear();
renderer.render(subScene,subCam);
renderer.setScissorTest(false);
const ctx=targetCanvas._ctx2d||(targetCanvas._ctx2d=targetCanvas.getContext('2d'));
ctx.clearRect(0,0,cw,ch);
const srcY=Math.max(0,renderer.domElement.height-devH);
ctx.drawImage(renderer.domElement,0,srcY,devW,devH,0,0,cw,ch);
return true;
}
const ZERO_FLEX_UNIFORM={value:0};
function attachFoilFlexShader(mat,flexUniform){
const halfH=(BH*0.5).toFixed(4);
mat.customProgramCacheKey=()=>'bar-foil-flex-v1';
mat.onBeforeCompile=(shader)=>{
shader.uniforms.uFoilFlex=flexUniform||ZERO_FLEX_UNIFORM;
shader.vertexShader=shader.vertexShader
.replace('#include <common>','#include <common>\nuniform float uFoilFlex;')
.replace(
'#include <beginnormal_vertex>',
`#include <beginnormal_vertex>\nfloat flexNyN = clamp(position.y / ${halfH}, -1.0, 1.0);\nfloat flexSlope = (2.0 * uFoilFlex * flexNyN) / ${halfH};\nobjectNormal.y -= flexSlope * objectNormal.z;\nobjectNormal = normalize(objectNormal);`
)
.replace(
'#include <begin_vertex>',
`#include <begin_vertex>\nfloat flexNy = clamp(transformed.y / ${halfH}, -1.0, 1.0);\ntransformed.z += uFoilFlex * (flexNy * flexNy - 0.35);\ntransformed.x *= (1.0 - abs(uFoilFlex) * 0.06 * (1.0 - flexNy * flexNy));`
);
};
return mat;
}
function createBarInstance(scn,fGeo,bGeo,shTex,normalTex,flexUniform=null){
const group=new THREE.Group();
group.rotation.order='ZYX';
const makeMat=()=>attachFoilFlexShader(new THREE.MeshStandardMaterial({
transparent:true,alphaTest:0.5,roughness:0.30,metalness:0.08,
envMapIntensity:0.82,
normalMap:normalTex||null,
normalScale:new THREE.Vector2(0.14,0.14)
}),flexUniform);
const frontMat=makeMat(),backMat=makeMat();
const frontMesh=new THREE.Mesh(fGeo,frontMat),backMesh=new THREE.Mesh(bGeo,backMat);
group.add(frontMesh,backMesh);
scn.add(group);
let shadowMesh=null,shadowMat=null;
if(shTex){
shadowMat=new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false});
shadowMesh=new THREE.Mesh(shadowGeo,shadowMat);
shadowMesh.renderOrder=-1;
scn.add(shadowMesh);
clickableHeroBars.push(group);
}
return{group,frontMat,backMat,shadowMesh,shadowMat,flavIdx:-1};
}
function setBarFlavour(bar,flavIdx,texArr=textures){
if(!texArr||bar.flavIdx===flavIdx)return;
bar.flavIdx=flavIdx;
bar.frontMat.map=texArr[flavIdx].frontTex;
bar.backMat.map=texArr[flavIdx].backTex;
bar.frontMat.needsUpdate=true;
bar.backMat.needsUpdate=true;
}
function placeBar(bar,st){
if(!textures||st.op<=0.01||st.x+st.h*0.65<-80||st.x-st.h*0.65>vw+80||st.y+st.h*0.65<-80||st.y-st.h*0.65>vh+80){
bar.group.visible=false;
bar.shadowMesh.visible=false;
return;
}
bar.group.visible=true;
bar.shadowMesh.visible=true;
const bx=st.x-vw/2,by=vh/2-st.y,bz=st.z,sc=st.h/BH;
bar.group.position.set(bx,by,bz);
bar.group.scale.set(sc*(st.sx||1),sc*(st.sy||1),sc);
bar.group.rotation.set((st.rx*Math.PI)/180,(st.ry*Math.PI)/180,(-st.rz*Math.PI)/180);
bar.frontMat.opacity=st.op;
bar.backMat.opacity=st.op;
bar.frontMat.alphaTest=0.5*st.op;
bar.backMat.alphaTest=0.5*st.op;
const ryRad=(st.ry*Math.PI)/180;
bar.shadowMesh.position.set(bx,by-0.05*st.h,bz-0.32*st.h);
bar.shadowMesh.rotation.set(0,0,(-st.rz*Math.PI)/180);
bar.shadowMesh.scale.set(sc*Math.max(0.3,Math.abs(Math.cos(ryRad))),sc,1);
bar.shadowMat.opacity=0.5*st.op*(st.shadow??1);
}
function lerpState(a,b,t,out){
out.x=lerp(a.x,b.x,t);
out.y=lerp(a.y,b.y,t);
out.h=lerp(a.h,b.h,t);
out.rz=lerp(a.rz,b.rz,t);
out.ry=lerp(a.ry,b.ry,t);
out.rx=lerp(a.rx,b.rx,t);
out.z=lerp(a.z,b.z,t);
out.op=lerp(a.op,b.op,t);
out.sx=lerp(a.sx??1,b.sx??1,t);
out.sy=lerp(a.sy??1,b.sy??1,t);
out.shadow=lerp(a.shadow,b.shadow,t);
return out;
}
function raycastHeroBars(clientX,clientY){
if(!hitProxyMesh||!clickableHeroBars.length)return null;
ndc.x=(clientX/vw)*2-1;
ndc.y=-(clientY/vh)*2+1;
raycaster.setFromCamera(ndc,camera);
let bestSlot=null,bestDist=Infinity;
for(let i=0;i<clickableHeroBars.length;i++){
const grp=clickableHeroBars[i];
if(!grp.visible)continue;
grp.updateMatrixWorld();
hitProxyMesh.matrixWorld.copy(grp.matrixWorld);
const hits=raycaster.intersectObject(hitProxyMesh,false);
if(hits.length&&hits[0].distance<bestDist){
bestDist=hits[0].distance;
bestSlot=grp.userData.slotJ??null;
}
}
return bestSlot;
}
function createRadialTex(stops){
const c=document.createElement('canvas');
c.width=c.height=128;
const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,2,64,64,64);
stops.forEach(([p,col])=>g.addColorStop(p,col));
ctx.fillStyle=g;
ctx.fillRect(0,0,128,128);
return createCanvasTex(c);
}
function createGlowDiscTex(){
return createRadialTex([[0,'rgba(255,255,255,0.95)'],[0.45,'rgba(255,255,255,0.48)'],[0.8,'rgba(255,255,255,0.08)'],[1,'rgba(255,255,255,0)']]);
}
const PACK_SLOT_X=[-1.36,0,1.36];
const PACK_SLOT_Z=[-0.02,0.06,-0.02];
const PACK_SLOT_RZ=[0.035,0,-0.035];
const PACK_ENTRY_Y=0.56;
const PACK_ENTRY_DZ=0.14;
const PACK_REST_Y=0.25;
const PACK_BAR_SCALE=0.88;
const basaltMeshes=[];
const basaltGeoCache=new Map();
const basaltMatCache=new Map();
const warmRingMat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,transparent:true,opacity:0.28,depthWrite:false});
let slotPadTex=null;
let contactAoTex=null;
function createSlotPadTex(){
if(slotPadTex)return slotPadTex;
const c=document.createElement('canvas');
c.width=c.height=128;
const ctx=c.getContext('2d');
const g=ctx.createRadialGradient(64,64,4,64,64,64);
g.addColorStop(0,'rgba(255,255,255,0.68)');
g.addColorStop(0.46,'rgba(255,255,255,0.22)');
g.addColorStop(0.68,'rgba(255,255,255,0.06)');
g.addColorStop(1,'rgba(255,255,255,0)');
ctx.fillStyle=g;
ctx.fillRect(0,0,128,128);
ctx.beginPath();
ctx.arc(64,64,40,0,Math.PI*2);
ctx.lineWidth=2.6;
ctx.strokeStyle='rgba(255,255,255,0.92)';
ctx.stroke();
return(slotPadTex=createCanvasTex(c));
}
function createContactAoTex(){
if(contactAoTex)return contactAoTex;
return(contactAoTex=createRadialTex([[0,'rgba(4,5,9,0.68)'],[0.46,'rgba(4,5,9,0.34)'],[0.78,'rgba(4,5,9,0.09)'],[1,'rgba(4,5,9,0)']]));
}
function ensureBasaltPair(col){
let pair=basaltMatCache.get(col);
if(!pair){
pair={
hi:new THREE.MeshStandardMaterial({color:col,roughness:0.72,metalness:0.08}),
lo:new THREE.MeshLambertMaterial({color:col})
};
basaltMatCache.set(col,pair);
}
return pair;
}
function createPlinthGeometry(rx,rz,h,seg=40){
const key=`plinth:${rx}:${rz}:${h}:${seg}`;
let geo=basaltGeoCache.get(key);
if(geo)return geo;
const hh=h*0.5;
const pts=[
new THREE.Vector2(0,-hh),
new THREE.Vector2(rx*0.90,-hh),
new THREE.Vector2(rx*1.00,-hh+h*0.16),
new THREE.Vector2(rx*0.99,-hh+h*0.34),
new THREE.Vector2(rx*0.955,hh-h*0.24),
new THREE.Vector2(rx*0.935,hh-h*0.11),
new THREE.Vector2(rx*0.90,hh-h*0.03),
new THREE.Vector2(rx*0.85,hh),
new THREE.Vector2(0,hh)
];
geo=new THREE.LatheGeometry(pts,seg);
if(Math.abs(rz-rx)>1e-4)geo.scale(1,1,rz/rx);
geo.computeVertexNormals();
basaltGeoCache.set(key,geo);
return geo;
}
function addSculptedPlinth(parent,x,y,z,rx,rz,h,col){
const isHigh=QUALITY.tier==='high';
const geo=createPlinthGeometry(rx,rz,h,40);
const pair=ensureBasaltPair(col);
const mesh=new THREE.Mesh(geo,isHigh?pair.hi:pair.lo);
mesh.position.set(x,y,z);
mesh.matrixAutoUpdate=false;
mesh.updateMatrix();
parent.add(mesh);
basaltMeshes.push({mesh,pair});
const aoGeo=basaltGeoCache.get('plinth:ao')||(()=>{
const g=new THREE.PlaneGeometry(1,1);
basaltGeoCache.set('plinth:ao',g);
return g;
})();
const aoMat=new THREE.MeshBasicMaterial({map:createContactAoTex(),transparent:true,depthWrite:false,opacity:0.92});
const aoMesh=new THREE.Mesh(aoGeo,aoMat);
aoMesh.rotation.x=-Math.PI/2;
aoMesh.position.set(x,y-h*0.5-0.008,z);
aoMesh.scale.set(rx*2.38,rz*2.38,1);
aoMesh.matrixAutoUpdate=false;
aoMesh.updateMatrix();
parent.add(aoMesh);
}
function updatePackBoxAccent(colorHex){
for(let i=0;i<packGlowDiscs.length;i++){
const d=packGlowDiscs[i],fl=packSlots[i];
const colHex=fl!==null?FLAVOURS[fl].color:(colorHex||FLAVOURS[activeFlav].color);
d.padMat.color.set(colHex);
d.padMat.opacity=fl!==null?0.82:0.24;
}
packDirty=true;
}
function addGlowMesh(parent,geo,x,y,z,col,op,rotX=-Math.PI/2,tex=null){
const mat=new THREE.MeshBasicMaterial({map:tex||glowDiscTex||(glowDiscTex=createGlowDiscTex()),color:col,transparent:true,opacity:op,depthWrite:false});
const m=new THREE.Mesh(geo,mat);
m.rotation.x=rotX;
m.position.set(x,y,z);
m.matrixAutoUpdate=false;
m.updateMatrix();
parent.add(m);
return{mat,mesh:m};
}
function initPack3D(){
if(packScene)return;
packScene=createStudioSubScene(0.84,1.38,-1.1,2.3,2.5);
packCamera=new THREE.PerspectiveCamera(34,1,0.1,100);
packCamera.position.set(0,0.56,6.2);
packCamera.lookAt(0,-0.02,0);
packRoot=new THREE.Group();
packRoot.position.y=-0.18;
packScene.add(packRoot);
addSculptedPlinth(packRoot,0,-0.865,0.02,2.42,0.96,0.25,0x16181f);
const padGeo=new THREE.PlaneGeometry(1.16,1.16);
const padTex=createSlotPadTex();
packGlowDiscs=PACK_SLOT_X.map((sx,idx)=>{
const{mat,mesh}=addGlowMesh(packRoot,padGeo,sx,-0.733,PACK_SLOT_Z[idx],0xffffff,0.24,-Math.PI/2,padTex);
return{padMat:mat,padMesh:mesh};
});
pack3DBars=[0,1,2].map(()=>{
const b=createBarInstance(packRoot,frontGeo,backGeo,null,mainFoilNormalTex);
b.group.scale.setScalar(PACK_BAR_SCALE);
b.group.visible=false;
return b;
});
updatePackBoxAccent(FLAVOURS[activeFlav].color);
packDirty=true;
}
function syncPackSlotDomPositions(){
if(!packCamera||!slotEls.length)return;
for(let i=0;i<3;i++){
packProjVec.set(PACK_SLOT_X[i],-0.10,PACK_SLOT_Z[i]);
packProjVec.project(packCamera);
const pct=clamp((packProjVec.x*0.5+0.5)*100,14,86);
const rounded=`${pct.toFixed(2)}%`;
if(slotEls[i].style.left!==rounded)slotEls[i].style.left=rounded;
}
}
function projectPackEntryRect(slotIdx){
if(!packCanvas)return null;
if(!packScene)initPack3D();
const rect=packCanvas.getBoundingClientRect();
if(!rect.width||!rect.height||!packCamera||!packRoot)return null;
packRoot.updateMatrixWorld(true);
packCamera.updateMatrixWorld(true);
const halfH=BH*0.5*PACK_BAR_SCALE;
const halfW=0.5*PACK_BAR_SCALE;
const sx=PACK_SLOT_X[slotIdx];
const sz=PACK_SLOT_Z[slotIdx]+PACK_ENTRY_DZ;
const toScreen=(lx,ly,lz)=>{
packProjVec.set(lx,ly,lz).applyMatrix4(packRoot.matrixWorld).project(packCamera);
return{x:rect.left+(packProjVec.x*0.5+0.5)*rect.width,y:rect.top+(-packProjVec.y*0.5+0.5)*rect.height};
};
const top=toScreen(sx,PACK_ENTRY_Y+halfH,sz);
const bot=toScreen(sx,PACK_ENTRY_Y-halfH,sz);
const ctr=toScreen(sx,PACK_ENTRY_Y,sz);
const rgt=toScreen(sx+halfW,PACK_ENTRY_Y,sz);
const w=Math.max(40,Math.abs(rgt.x-ctr.x)*2);
const h=Math.max(80,Math.abs(bot.y-top.y));
const rotDeg=(-PACK_SLOT_RZ[slotIdx]*180)/Math.PI;
return{cx:ctr.x,cy:ctr.y,left:ctr.x-w*0.5,top:ctr.y-h*0.5,width:w,height:h,rotDeg};
}
function renderPack3D(now,dt){
if(!textures)return false;
if(!packScene)initPack3D();
const rw=layoutCache.packW,rh=layoutCache.packH;
if(rw<=0||rh<=0)return false;
const ringDur=MOTION.packCombo.ringPulse;
const recoilDur=MOTION.packCombo.recoil;
let dropActive=packBoxImpactT>0&&now<packBoxImpactT+recoilDur+80;
for(let i=0;i<3;i++){
if(packDropTimers[i]>0&&now<packDropTimers[i]+MOTION.packCombo.drop+60){dropActive=true;break;}
if(packPadPulseT[i]>0&&now<packPadPulseT[i]+ringDur+40){dropActive=true;break;}
}
const settling=Math.abs(packMouseX*0.16-packTiltX)>0.002||Math.abs(packMouseY*0.09-packTiltY)>0.002;
const orbiting=packAutoSpin||Boolean(packDragState)||Math.abs(packTargetRotY-packCurRotY)>0.002||Math.abs(packTargetRotX-packCurRotX)>0.002;
const st=stageNeedsRedraw(packCanvas,rw,rh,packDirty,dropActive||settling||orbiting);
if(!st.redraw)return false;
packDirty=false;
const pe=dampAlpha(120,dt);
if(packAutoSpin&&!packDragState)packTargetRotY+=dt*0.00055;
packCurRotY+=(packTargetRotY-packCurRotY)*pe;
packCurRotX+=(packTargetRotX-packCurRotX)*pe;
packTiltX+=(packMouseX*0.16-packTiltX)*pe;
packTiltY+=(packMouseY*0.09-packTiltY)*pe;
let impactY=0;
if(!reducedMotion&&packBoxImpactT>0&&now>=packBoxImpactT){
const it=(now-packBoxImpactT)/recoilDur;
if(it<1)impactY=-Math.sin(it*Math.PI)*Math.exp(-it*3.8)*0.045;
else packBoxImpactT=0;
}
packRoot.position.y=-0.18+impactY;
packRoot.rotation.set(packCurRotX+packTiltY,packCurRotY+packTiltX,0);
for(let i=0;i<3;i++){
const disc=packGlowDiscs[i];
if(disc){
let padScale=1,padBoost=0;
if(!reducedMotion&&packPadPulseT[i]>0&&now>=packPadPulseT[i]){
const pt=(now-packPadPulseT[i])/ringDur;
if(pt<1){
const wave=Math.sin(pt*Math.PI)*Math.exp(-pt*2.2);
padScale=1+wave*0.24;
padBoost=wave*0.18;
}else{
packPadPulseT[i]=0;
}
}
disc.padMesh.scale.set(padScale,padScale,1);
disc.padMesh.updateMatrix();
disc.padMat.opacity=(packSlots[i]!==null?0.82:0.24)+padBoost;
}
const b=pack3DBars[i];
const flav=packSlots[i];
if(flav===null||(!reducedMotion&&packDropTimers[i]>now)){
b.group.visible=false;
continue;
}
b.group.visible=true;
setBarFlavour(b,flav,textures);
let barY=PACK_REST_Y,barZ=PACK_SLOT_Z[i],twistY=0,tiltX=-0.03;
let scX=PACK_BAR_SCALE,scY=PACK_BAR_SCALE;
if(!reducedMotion&&packDropTimers[i]>0){
const elapsed=(now-packDropTimers[i])/MOTION.packCombo.drop;
if(elapsed<1){
const settleT=MOTION.packCombo.settleAt;
if(elapsed<settleT){
const p=MOTION.easeOut(elapsed/settleT);
barY=lerp(PACK_ENTRY_Y,PACK_REST_Y,p);
barZ=PACK_SLOT_Z[i]+lerp(PACK_ENTRY_DZ,0,p);
twistY=Math.sin(p*Math.PI)*0.16;
tiltX=lerp(-0.02,-0.03,p)+Math.sin(p*Math.PI)*0.04;
}else{
const sp=(elapsed-settleT)/(1-settleT);
const bounce=Math.sin(sp*Math.PI)*Math.exp(-sp*4.2);
scX=PACK_BAR_SCALE*(1+bounce*0.042);
scY=PACK_BAR_SCALE*(1-bounce*0.048);
barY=PACK_REST_Y-bounce*0.035;
}
}else{
packDropTimers[i]=0;
}
}
b.group.scale.set(scX,scY,PACK_BAR_SCALE);
b.group.position.set(PACK_SLOT_X[i],barY,barZ);
b.group.rotation.set(tiltX,twistY,PACK_SLOT_RZ[i]);
}
const drawn=renderStageTo2D(packScene,packCamera,packCanvas,rw,rh);
if(st.mismatch)syncPackSlotDomPositions();
return drawn;
}
function initProof3D(){
if(proofScene)return;
proofScene=createStudioSubScene(0.92,1.38,1.8,2.5,2.3);
proofCamera=new THREE.PerspectiveCamera(32,1,0.1,100);
proofCamera.position.set(0.14,0.42,5.35);
proofCamera.lookAt(0.18,-0.02,0);
proofRoot=new THREE.Group();
proofRoot.position.y=-0.02;
proofScene.add(proofRoot);
addSculptedPlinth(proofRoot,0.28,-0.78,-0.02,1.92,1.24,0.28,0x181a22);
const glowRes=addGlowMesh(proofRoot,new THREE.PlaneGeometry(2.6,1.5),0.26,-0.635,0.05,FLAVOURS[activeFlav].color,0.28);
proofGlowDisc={material:glowRes.mat};
const frontBar=createBarInstance(proofRoot,frontGeo,backGeo,null,mainFoilNormalTex);
frontBar.group.position.set(-0.08,0.26,0.34);
frontBar.group.rotation.set(-0.07,-0.22,0.17);
frontBar.group.scale.setScalar(0.98);
const backBar=createBarInstance(proofRoot,frontGeo,backGeo,null,mainFoilNormalTex);
backBar.group.position.set(0.84,0.45,-0.28);
backBar.group.rotation.set(0.03,0.14,-0.05);
backBar.group.scale.setScalar(0.91);
proofBars=[frontBar,backBar];
proofLastFlav=-1;
proofDirty=true;
}
function renderProof3D(dt){
if(!textures||!proofCanvas)return false;
if(!proofScene)initProof3D();
const rw=layoutCache.proofW,rh=layoutCache.proofH;
if(rw<=0||rh<=0)return false;
const flavChanged=proofLastFlav!==activeFlav;
if(flavChanged){
proofLastFlav=activeFlav;
setBarFlavour(proofBars[0],activeFlav,textures);
setBarFlavour(proofBars[1],(activeFlav+2)%FLAVOURS.length,textures);
if(proofGlowDisc)proofGlowDisc.material.color.set(getBrandAccent(activeFlav));
proofDirty=true;
}
const settling=Math.abs(proofMouseX*0.14-proofTiltX)>0.002||Math.abs(proofMouseY*0.09-proofTiltY)>0.002;
const st=stageNeedsRedraw(proofCanvas,rw,rh,proofDirty,settling);
if(!st.redraw)return false;
proofDirty=false;
const pe=dampAlpha(120,dt);
proofTiltX+=(proofMouseX*0.14-proofTiltX)*pe;
proofTiltY+=(proofMouseY*0.09-proofTiltY)*pe;
proofRoot.rotation.set(0.04+proofTiltY,proofTiltX,0);
const spec=PROOF_PILLARS[proofPillarIdx]||PROOF_PILLARS[0];
proofBars[0].group.position.y=0.26;
proofBars[1].group.position.y=0.45;
proofBars[0].group.scale.setScalar(spec.barScale[0]*0.92);
proofBars[1].group.scale.setScalar(spec.barScale[1]*0.92);
return renderStageTo2D(proofScene,proofCamera,proofCanvas,rw,rh);
}
function initSingleBarStage(posY,scale,camZ){
const scn=createStudioSubScene(0.72,1.3,-0.9,1.4,2.2);
const cam=new THREE.PerspectiveCamera(34,1,0.1,100);
cam.position.set(0,0,camZ);
const root=new THREE.Group();
scn.add(root);
const bar=createBarInstance(root,frontGeo,backGeo,null,mainFoilNormalTex);
bar.group.position.y=posY;
bar.group.scale.setScalar(scale);
return{scn,cam,root,bar};
}
function initCraft3D(){
if(craftScene||!craftCanvas)return;
({scn:craftScene,cam:craftCamera,root:craftRoot,bar:craftBar}=initSingleBarStage(-0.05,0.96,5.1));
craftDirty=true;
}
function renderCraft3D(dt){
if(!textures||(craftStep!==2&&craftScrollP<0.54)||!craftCanvas)return false;
if(!craftScene)initCraft3D();
const rw=layoutCache.craftW,rh=layoutCache.craftH;
if(rw<=0||rh<=0)return false;
const flavChanged=craftLastFlav!==activeFlav;
if(flavChanged){
craftLastFlav=activeFlav;
setBarFlavour(craftBar,activeFlav,textures);
craftDirty=true;
}
const settling=Math.abs(craftMouseX*0.34-craftTiltX)>0.002||Math.abs(craftMouseY*0.16-craftTiltY)>0.002;
const scrollSpinning=Math.abs(craftTargetRotY-craftScrollRotY)>0.002;
const st=stageNeedsRedraw(craftCanvas,rw,rh,craftDirty,settling||scrollSpinning);
if(!st.redraw)return false;
craftDirty=false;
const ce=dampAlpha(110,dt);
craftTiltX+=(craftMouseX*0.34-craftTiltX)*ce;
craftTiltY+=(craftMouseY*0.16-craftTiltY)*ce;
craftScrollRotY+=(craftTargetRotY-craftScrollRotY)*ce;
craftRoot.rotation.set(0.06+craftTiltY,craftTiltX+craftScrollRotY,-0.05);
return renderStageTo2D(craftScene,craftCamera,craftCanvas,rw,rh);
}
function ensureInspectorGL(){
if(inspScene)return;
({scn:inspScene,cam:inspCamera,root:inspRoot,bar:inspBar}=initSingleBarStage(0.12,0.98,4.7));
inspDirty=true;
}
function syncStaticFallbacks(){
if(webglAvailable&&!glContextLost)return;
const applyBox=(hostEl,flavIdx)=>{
if(!hostEl)return;
let sprEl=hostEl.querySelector(':scope > .gl-fallback-stage');
if(!sprEl){
sprEl=document.createElement('div');
sprEl.className='gl-fallback-stage spr';
sprEl.setAttribute('aria-hidden','true');
hostEl.appendChild(sprEl);
}
applySpr(sprEl,FLAVOURS[flavIdx].box,4);
};
if(heroFallbackEl)applySpr(heroFallbackEl,FLAVOURS[activeFlav].box,4);
applyBox(proofStageEl,activeFlav);
applyBox(inspStage,inspFlav);
applyBox(craftFrameEls[2],activeFlav);
if(slotEls.length){
slotEls.forEach((sl,si)=>{
if(!sl)return;
let sEl=sl.querySelector('.slot-fb-spr');
const fl=packSlots[si];
if(fl===null){
if(sEl)sEl.remove();
return;
}
if(!sEl){
sEl=document.createElement('div');
sEl.className='slot-fb-spr spr';
Object.assign(sEl.style,{position:'absolute',inset:'10% 14%',pointerEvents:'none'});
sl.appendChild(sEl);
}
applySpr(sEl,FLAVOURS[fl].box,4);
});
}
}
function activateStaticFallback(reasonMsg){
glContextLost=reasonMsg==='lost'||glContextLost;
if(!glContextLost)webglAvailable=false;
document.body.classList.remove('gl');
document.body.classList.add(glContextLost?'gl-lost':'no-webgl');
syncStaticFallbacks();
if(reasonMsg==='lost')showToast('Restoring 3D display\u2026');
else if(typeof reasonMsg==='string'&&reasonMsg)showToast(reasonMsg);
}
function rebuildGLResources(){
if(!renderer||!webglAvailable)return;
if(renderer.state&&renderer.state.reset)try{renderer.state.reset();}catch{}
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.NoToneMapping;
const markTex=(t)=>{
if(!t)return;
t.needsUpdate=true;
if(renderer.initTexture)try{renderer.initTexture(t);}catch{}
};
markTex(mainEnvTex);
markTex(mainFoilNormalTex);
markTex(shadowTex);
markTex(glowDiscTex);
markTex(slotPadTex);
markTex(contactAoTex);
if(textures)textures.forEach((t)=>{markTex(t.frontTex);markTex(t.backTex);});
if(orbitSprites)orbitSprites.forEach((o)=>markTex(o.mat?.map));
if(scene&&camera)try{renderer.compile(scene,camera);}catch{}
glContextLost=false;
document.body.classList.remove('gl-lost','no-webgl');
if(textures)document.body.classList.add('gl');
texturesReady=true;
prewarmDone=true;
packDirty=proofDirty=craftDirty=inspDirty=true;
if(typeof onResize==='function')onResize(true);
wakeLoop();
}
function loadImg(url,asBitmap=false,timeoutMs=8000){
return new Promise((resolve)=>{
let settled=false;
const img=new Image();
const timer=setTimeout(()=>{
if(settled)return;
settled=true;
resolve(null);
},timeoutMs);
const done=(val)=>{
if(settled)return;
settled=true;
clearTimeout(timer);
resolve(val);
};
img.onload=async()=>{
try{if(img.decode)await img.decode();}catch{}
if(asBitmap&&window.createImageBitmap){
try{done(await createImageBitmap(img));return;}catch{}
}
done(img);
};
img.onerror=()=>done(null);
img.src=url;
});
}
const nextFrame=()=>new Promise((r)=>requestAnimationFrame(r));
async function initThreeAsync(){
const forEachChunked=async(arr,step,fn)=>{
for(let i=0;i<arr.length;i++){
fn(arr[i],i);
if((i+1)%step===0||i===arr.length-1)await nextFrame();
}
};
[craftVideo0,craftVideo1].forEach((v)=>{
if(v)v.addEventListener('error',()=>{v.classList.add('vid-err');},{once:true});
});
const fontsPromise=Promise.all([
document.fonts.load('400 40px "Archivo Black"'),
document.fonts.load('400 16px "DM Mono"'),
document.fonts.load('500 16px "DM Mono"'),
document.fonts.load('700 16px "Inter"')
]).then(()=>{
fontsReady=true;
computeTitleFontSize(FLAVOURS[activeFlav].name);
updatePhonePlayPosition();
updatePillHighlight();
}).catch(()=>{fontsReady=true;});
const sheetPromise=loadImg((vw>=820&&(window.devicePixelRatio||1)>=1.5&&!saveDataMode)?SHEET_URL:SHEET_URL_MOB,true);
const envPromise=loadImg(ENV_URL);
try{
renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.NoToneMapping;
}catch{
renderer=null;
}
if(!renderer){
activateStaticFallback('');
await Promise.all([sheetPromise,fontsPromise]);
syncStaticFallbacks();
texturesReady=true;
prewarmDone=true;
wakeLoop();
return;
}
canvas.addEventListener('webglcontextlost',(e)=>{
e.preventDefault();
activateStaticFallback('lost');
});
canvas.addEventListener('webglcontextrestored',()=>{
rebuildGLResources();
});
await nextFrame();
scene=new THREE.Scene();
camera=new THREE.PerspectiveCamera(40,vw/vh,10,6000);
const amb=new THREE.AmbientLight(0xffffff,0.58);
amb.matrixAutoUpdate=false;
scene.add(amb);
addDirLight(scene,0xffffff,1.15,-0.6,0.9,1.4);
addDirLight(scene,0xfff8f0,1.15*0.42,0.78,0.45,0.4);
rimLight=addDirLight(scene,0xfff4ea,0,2.4,1.35,-0.55);
syncCameraMetrics();
await nextFrame();
const envImg=await envPromise;
if(envImg){
mainEnvTex=new THREE.Texture(envImg);
mainEnvTex.mapping=THREE.CubeUVReflectionMapping;
mainEnvTex.colorSpace=THREE.SRGBColorSpace;
mainEnvTex.minFilter=THREE.LinearFilter;
mainEnvTex.magFilter=THREE.LinearFilter;
mainEnvTex.generateMipmaps=false;
mainEnvTex.needsUpdate=true;
if(renderer.initTexture)renderer.initTexture(mainEnvTex);
scene.environment=mainEnvTex;
await nextFrame();
}
foilNormalCanvas=createFoilNormalCanvas();
const hwMaxAniso=renderer.capabilities.getMaxAnisotropy();
mainFoilNormalTex=createCanvasTex(foilNormalCanvas,INITIAL_TIER==='high'?hwMaxAniso:Math.min(4,hwMaxAniso),false);
mainFoilNormalTex.wrapS=mainFoilNormalTex.wrapT=THREE.RepeatWrapping;
shadowTex=createRadialTex([[0,'rgba(30,18,40,0.55)'],[0.38,'rgba(30,18,40,0.28)'],[0.72,'rgba(30,18,40,0.08)'],[1,'rgba(30,18,40,0)']]);
glowDiscTex=createGlowDiscTex();
await nextFrame();
({frontGeo,backGeo}=buildBarGeometries(0,1));
hitProxyMesh=new THREE.Mesh(new THREE.PlaneGeometry(1,BH),new THREE.MeshBasicMaterial());
hitProxyMesh.matrixAutoUpdate=false;
shadowGeo=new THREE.PlaneGeometry(1.25,1.04*BH);
orbitGeo=new THREE.PlaneGeometry(1,1);
await nextFrame();
await forEachChunked(new Array(11),2,()=>{
poolBars.push(createBarInstance(scene,frontGeo,backGeo,shadowTex,mainFoilNormalTex,foilFlexUniform));
});
travellerBar=createBarInstance(scene,frontGeo,backGeo,shadowTex,mainFoilNormalTex,foilFlexUniform);
orbitSprites=ORBIT_BITS.map((cfg,i)=>{
const mat=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:0});
const mesh=new THREE.Mesh(orbitGeo,mat);
mesh.renderOrder=cfg.z<0?-1:1;
scene.add(mesh);
return{mesh,mat,cfg,i};
});
const bPair=ensureBasaltPair(0x16181f);
const warmList=[bPair.hi,bPair.lo,warmRingMat].map((mat)=>{
const m=new THREE.Mesh(shadowGeo,mat);
m.position.set(0,0,-50);m.scale.setScalar(0.01);m.frustumCulled=false;
return m;
});
travellerBar.frontMat.map=travellerBar.backMat.map=shadowTex;
if(orbitSprites[0]){orbitSprites[0].mat.map=shadowTex;orbitSprites[0].mesh.visible=true;}
travellerBar.group.visible=travellerBar.shadowMesh.visible=true;
scene.add(...warmList);
if(glContextLost)return;
await nextFrame();
if(glContextLost)return;
try{renderer.compile(scene,camera);}catch{return;}
scene.remove(...warmList);
travellerBar.group.visible=travellerBar.shadowMesh.visible=false;
if(orbitSprites[0])orbitSprites[0].mesh.visible=false;
await nextFrame();
const[sheetImg]=await Promise.all([sheetPromise,fontsPromise]);
if(sheetImg){
await forEachChunked(FLAVOURS,1,(f)=>frontCanvases.push(paintFrontCanvas(sheetImg,f)));
await forEachChunked(FLAVOURS,1,(f,i)=>backCanvases.push(paintBackCanvas(sheetImg,f,i,getBrandName())));
await forEachChunked(BITS,1,(box)=>{
bitCanvasesSharp.push(paintBitCanvas(sheetImg,box,false));
bitCanvasesSoft.push(paintBitCanvas(sheetImg,box,true));
});
textures=createFlavourTexSet(renderer,QUALITY.tier==='high'?16:8);
const sharpTex=bitCanvasesSharp.map((c)=>createCanvasTex(c));
const softTex=bitCanvasesSoft.map((c)=>createCanvasTex(c));
orbitSprites.forEach((o)=>{
o.mat.map=o.cfg.blur>1?softTex[o.cfg.bit]:sharpTex[o.cfg.bit];
o.mat.needsUpdate=true;
});
if(renderer.initTexture&&!glContextLost){
await forEachChunked(textures,1,(t)=>{
if(glContextLost)return;
try{renderer.initTexture(t.frontTex);renderer.initTexture(t.backTex);}catch{}
});
await forEachChunked(sharpTex,2,(st,i)=>{
if(glContextLost)return;
try{renderer.initTexture(st);renderer.initTexture(softTex[i]);}catch{}
});
}
setBarFlavour(travellerBar,0,textures);
setBarFlavour(poolBars[0],0,textures);
const predraw=async(obj,tempAdd=false)=>{
if(!renderer||!webglAvailable||glContextLost)return;
const wasVis=obj.visible;
obj.visible=true;
if(tempAdd)scene.add(obj);
try{
renderer.setViewport(0,0,2,2);
renderer.setScissorTest(true);
renderer.setScissor(0,0,2,2);
renderer.render(scene,camera);
renderer.setScissorTest(false);
renderer.clear();
renderer.setViewport(0,0,vw,vh);
}catch{}
if(tempAdd)scene.remove(obj);
else obj.visible=wasVis;
await nextFrame();
};
if(orbitSprites[0])await predraw(orbitSprites[0].mesh);
travellerBar.shadowMesh.visible=true;
await predraw(travellerBar.group);
travellerBar.shadowMesh.visible=false;
await forEachChunked(warmList,1,(m)=>predraw(m,true));
if(!glContextLost&&webglAvailable)document.body.classList.add('gl');
}else{
activateStaticFallback('');
}
texturesReady=true;
prewarmDone=true;
wakeLoop();
}
const INITIAL_TIER=(reducedMotion||saveDataMode||hwCores<=2||devMem<=2)?'low':((!isFinePointer&&(hwCores<=4||devMem<=4))||hwCores<=4||devMem<4)?'mid':'high';
const QUALITY_LADDER=['low','mid_lite','mid','high_lo','high'];
const QUALITY_CFG={
high:{tier:'high',maxDpr:2,dof:true,hiFx:true,ss:true,dir:true},
high_lo:{tier:'high',maxDpr:1.5,dof:true,hiFx:true,ss:true,dir:true},
mid:{tier:'mid',maxDpr:1.25,dof:false,hiFx:true,ss:true,dir:true},
mid_lite:{tier:'mid',maxDpr:1.0,dof:false,hiFx:false,ss:true,dir:true},
low:{tier:'low',maxDpr:1.0,dof:false,hiFx:false,ss:false,dir:false}
};
const initialMaxStepIdx=Math.max(0,QUALITY_LADDER.indexOf(INITIAL_TIER));
const initialStartStepIdx=(INITIAL_TIER==='high'&&(window.devicePixelRatio||1)>1.5)
?QUALITY_LADDER.indexOf('high_lo')
:initialMaxStepIdx;
let qualityStepIdx=initialStartStepIdx;
function detectInitialTier(){return QUALITY_LADDER[initialStartStepIdx];}
function applyQualityStep(stepIdx,notify=false){
qualityStepIdx=clamp(stepIdx,0,Math.max(initialMaxStepIdx,QUALITY_LADDER.length-1));
const c=QUALITY_CFG[QUALITY_LADDER[qualityStepIdx]]||QUALITY_CFG.low;
const r=!reducedMotion;
QUALITY.tier=c.tier;
QUALITY.dpr=c.tier==='low'&&(reducedMotion||saveDataMode)?1.0:Math.min(window.devicePixelRatio||1,c.maxDpr);
QUALITY.dof=c.dof;
QUALITY.glint=QUALITY.introStory=QUALITY.insideDirector=QUALITY.handoffs=QUALITY.sectionDirectors=c.dir&&r;
QUALITY.scrollDirector=true;
QUALITY.flex=QUALITY.storm=QUALITY.particles=QUALITY.velocityAccents=c.hiFx&&r;
QUALITY.cursor=c.hiFx&&isFinePointer&&r;
QUALITY.smoothScroll=c.ss&&r;
document.body.classList.toggle('tier-high',c.tier==='high');
if(typeof basaltMeshes!=='undefined'){
const hiMat=c.tier==='high';
for(let i=0;i<basaltMeshes.length;i++){
const bm=basaltMeshes[i];
bm.mesh.material=hiMat?bm.pair.hi:bm.pair.lo;
}
}
if(!QUALITY.insideDirector)resetInsideUI();
if(!QUALITY.handoffs)resetHandoffs();
if(!QUALITY.sectionDirectors)resetSectionDirectors();
if(!QUALITY.velocityAccents||!QUALITY.flex)resetVelocityAccents();
if(introStoryEl)introStoryEl.style.display=QUALITY.introStory||reducedMotion?'':'flex';
if(lenis&&(!QUALITY.smoothScroll||reducedMotion)){
lenis.destroy();lenis=null;lenisVel=0;scrollVel=0;
}else if(heroEntered&&notify&&QUALITY.smoothScroll&&!reducedMotion&&!lenis){
initLenis();
}
if(renderer&&notify){
renderer.setPixelRatio(QUALITY.dpr);
renderer.setSize(vw,vh,false);
packDirty=proofDirty=craftDirty=inspDirty=true;
}
if(notify)onResize();
}
function applyQualityTier(tier,notify=false){
const idx=QUALITY_LADDER.indexOf(tier);
applyQualityStep(idx>=0?idx:0,notify);
}
function recordQualitySample(dt,activelyRendering,now){
if(reducedMotion||!activelyRendering||document.hidden||!heroEntered||dt>=100)return;
qaRing[qaIdx]=dt;
qaIdx=(qaIdx+1)%qaRing.length;
if(qaCount<qaRing.length)qaCount++;
const isInteracting=Boolean(dragging||inspDrag||packDragState||slideTween);
if(qaCount<18||qaIdx%8!==0||now<qaCooldown)return;
let sum=0,slow=0;
for(let i=0;i<qaCount;i++){
const v=qaRing[i];
sum+=v;
if(v>24)slow++;
}
const avg=sum/qaCount,slowFrac=slow/qaCount;
if((avg>27||slowFrac>0.40)&&(!isInteracting||avg>35)&&qualityStepIdx>0){
qaStable=0;qaCooldown=now+4800;
applyQualityStep(qualityStepIdx-1,true);
}else if(qaCount===qaRing.length&&avg<15.5&&slowFrac<0.04&&!isInteracting&&Math.abs(scrollVel)<0.25&&qualityStepIdx<initialMaxStepIdx){
if(++qaStable>=3){
qaStable=0;qaCooldown=now+5000;
applyQualityStep(qualityStepIdx+1,true);
}
}else{
qaStable=0;
}
}
const onClk=(el,fn)=>{if(el)el.addEventListener('click',fn);};
const onId=(id,fn)=>onClk(byId(id),fn);
const svgIco=(d,sw=2.4)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const escapeHtml=(v)=>String(v??'').replace(/[&<>"']/g,(ch)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const sanitizeText=(v,maxLen=80)=>String(v??'').replace(/[\u0000-\u001F\u007F]/g,'').replace(/\s+/g,' ').trim().slice(0,maxLen);
const isValidEmail=(s)=>s.length>=5&&s.length<=FORM_CONFIG.maxEmailLen&&/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[a-zA-Z]{2,24}$/.test(s);
function mkEl(tag,cls,html,parent){
const e=document.createElement(tag);
if(cls)e.className=cls;
if(html!==undefined)e.innerHTML=html;
if(parent)parent.appendChild(e);
return e;
}
function bindStageDrag(canvas,onStart,onDelta,onEnd){
if(!canvas)return;
let st=null;
canvas.addEventListener('pointerdown',(e)=>{
st={id:e.pointerId,x:e.clientX,y:e.clientY};
onStart();
try{canvas.setPointerCapture(e.pointerId);}catch{}
});
canvas.addEventListener('pointermove',(e)=>{
if(!st||e.pointerId!==st.id)return;
onDelta(e.clientX-st.x,e.clientY-st.y);
st.x=e.clientX;
st.y=e.clientY;
});
const end=()=>{st=null;if(onEnd)onEnd();};
canvas.addEventListener('pointerup',end);
canvas.addEventListener('pointercancel',end);
}
function applyPromoCode(code,openAfter=false){
const clean=String(code||'').trim().toUpperCase().slice(0,24);
if(!VALID_PROMO_CODES.has(clean))return;
promoApplied=true;
promoInput.value=clean;
saveCartState();
if(openAfter)openCart();
else renderCartDrawer();
sfx.chime();
showToast(`${clean} applied \u2014 15% off!`);
}
let audioUnlocked=false;
const unlockAudio=()=>{audioUnlocked=true;};
window.addEventListener('pointerdown',unlockAudio,{once:true,passive:true});
window.addEventListener('keydown',unlockAudio,{once:true,passive:true});
function ensureAudio(){
if(!audioUnlocked||!soundOn||reducedMotion)return null;
if(!audioCtx){
const AC=window.AudioContext||window.webkitAudioContext;
if(!AC)return null;
audioCtx=new AC();
const sr=audioCtx.sampleRate;
noiseBuf=audioCtx.createBuffer(1,Math.floor(sr*0.35),sr);
const data=noiseBuf.getChannelData(0);
for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
}
if(audioCtx.state==='suspended'){
audioCtx.resume().catch(()=>{});
}
return audioCtx;
}
const sfx={
playNoiseBand(f0,f1,rampSec,expFreq,q,gainPeakT,gainPeak,durSec){
const ctx=ensureAudio();
if(!ctx||!noiseBuf||ctx.state!=='running')return;
const t=ctx.currentTime;
const src=ctx.createBufferSource();
src.buffer=noiseBuf;
const filt=ctx.createBiquadFilter();
filt.type='bandpass';
filt.frequency.setValueAtTime(f0,t);
if(expFreq)filt.frequency.exponentialRampToValueAtTime(f1,t+rampSec);
else filt.frequency.linearRampToValueAtTime(f1,t+rampSec);
filt.Q.value=q;
const g=ctx.createGain();
g.gain.setValueAtTime(0.001,t);
g.gain.linearRampToValueAtTime(gainPeak,t+gainPeakT);
g.gain.exponentialRampToValueAtTime(0.0001,t+durSec);
src.connect(filt).connect(g).connect(ctx.destination);
src.start(t);
src.stop(t+durSec+0.01);
},
swipe(){this.playNoiseBand(1100,380,0.16,true,1.4,0.03,0.055,0.18);},
foil(){this.playNoiseBand(2600,1600,0.22,false,2.6,0.04,0.048,0.24);},
pop(freq=520){
const ctx=ensureAudio();
if(!ctx||ctx.state!=='running')return;
const t=ctx.currentTime;
const osc=ctx.createOscillator();
osc.type='sine';
osc.frequency.setValueAtTime(freq*0.72,t);
osc.frequency.exponentialRampToValueAtTime(freq*1.15,t+0.075);
const g=ctx.createGain();
g.gain.setValueAtTime(0.001,t);
g.gain.linearRampToValueAtTime(0.065,t+0.012);
g.gain.exponentialRampToValueAtTime(0.0001,t+0.1);
osc.connect(g).connect(ctx.destination);
osc.start(t);
osc.stop(t+0.11);
},
chime(){
const ctx=ensureAudio();
if(!ctx||ctx.state!=='running')return;
const t=ctx.currentTime;
[523.25,783.99].forEach((hz,i)=>{
const osc=ctx.createOscillator();
osc.type='triangle';
osc.frequency.setValueAtTime(hz,t+i*0.06);
const g=ctx.createGain();
g.gain.setValueAtTime(0.0001,t+i*0.06);
g.gain.linearRampToValueAtTime(0.055,t+i*0.06+0.015);
g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.06+0.26);
osc.connect(g).connect(ctx.destination);
osc.start(t+i*0.06);
osc.stop(t+i*0.06+0.28);
});
}
};
function bindToggleGroup(sel,onPick){
const btns=qsAll(sel);
btns.forEach((btn)=>{
btn.addEventListener('click',()=>{
btns.forEach((b)=>b.classList.toggle('active',b===btn));
onPick(btn);
});
});
return btns;
}
function bindHoverTilt(el,onTilt,onLeave,allowReduced=false){
if(!el)return;
let rect=null;
el.addEventListener('pointerenter',()=>{rect=el.getBoundingClientRect();});
el.addEventListener('pointermove',(e)=>{
if(!isFinePointer||(!allowReduced&&reducedMotion))return;
if(!rect)rect=el.getBoundingClientRect();
onTilt(clamp(((e.clientX-rect.left)/Math.max(1,rect.width))*2-1,-1,1),clamp(((e.clientY-rect.top)/Math.max(1,rect.height))*2-1,-1,1),e);
});
el.addEventListener('pointerleave',()=>{rect=null;if(onLeave)onLeave();else onTilt(0,0);});
}
function setScrollLock(reason,on){
if(reason){
if(on)scrollLockReasons.add(reason);
else scrollLockReasons.delete(reason);
}
const locked=scrollLockReasons.size>0;
document.documentElement.classList.toggle('scroll-locked',locked);
if(!lenis)return;
if(locked||!QUALITY.smoothScroll||reducedMotion){
lenis.stop();
lenisVel=0;
scrollVel=0;
}else{
lenis.start();
}
}
function initLenis(){
if(lenis||reducedMotion||!QUALITY.smoothScroll)return;
lenis=new Lenis({
autoRaf:false,
lerp:0.09,
smoothWheel:true,
syncTouch:false
});
lenis.on('scroll',(e)=>{lenisVel=(lenis&&lenis.isScrolling)?(e.velocity||0):0;});
setScrollLock();
}
let winScrollY=window.scrollY;
const wakeLoop=()=>ensureLoop();
const clearMotion=(el,keepOp=false)=>{
el.style.transform='';
el.style.willChange='';
if(!keepOp)el.style.opacity='';
};
window.addEventListener('scroll',()=>{winScrollY=window.scrollY;wakeLoop();},{passive:true});
['pointerdown','pointermove','wheel','touchmove','keydown','click'].forEach((ev)=>{
window.addEventListener(ev,wakeLoop,{passive:true});
});
function getScrollY(){
return lenis&&QUALITY.smoothScroll&&!reducedMotion&&!lenis.isStopped
?lenis.scroll
:winScrollY;
}
function smoothScrollTo(y,immediate=false){
const clamped=clamp(y,0,layoutCache.maxScroll);
if(lenis&&QUALITY.smoothScroll&&!reducedMotion&&!lenis.isStopped){
lenis.scrollTo(clamped,{immediate:immediate||reducedMotion});
}else{
window.scrollTo({top:clamped,behavior:'auto'});
}
wakeLoop();
}
function scrollToSection(id){
const el=byId(id);
if(!el)return;
if(lenis&&QUALITY.smoothScroll&&!reducedMotion&&!lenis.isStopped)lenis.scrollTo(el);
else smoothScrollTo(el.offsetTop);
wakeLoop();
}
function showToast(msg){
toastEl.textContent=msg;
toastEl.classList.add('show');
clearTimeout(toastTimer);
toastTimer=setTimeout(()=>toastEl.classList.remove('show'),2400);
}
function saveCartState(){
try{
if(cartItems.length===0&&!promoApplied){
localStorage.removeItem(CART_STORAGE_KEY);
return;
}
const cleanCode=promoInput.value.trim().toUpperCase().slice(0,24);
localStorage.setItem(CART_STORAGE_KEY,JSON.stringify({
items:cartItems,
promoApplied:promoApplied&&VALID_PROMO_CODES.has(cleanCode),
promoCode:VALID_PROMO_CODES.has(cleanCode)?cleanCode:''
}));
}catch{}
}
function loadCartState(){
try{
const raw=localStorage.getItem(CART_STORAGE_KEY);
if(!raw||raw.length>8192)return;
const data=JSON.parse(raw);
if(!data||typeof data!=='object')return;
if(Array.isArray(data.items)){
data.items.slice(0,32).forEach((it)=>{
if(!it||typeof it!=='object')return;
const okFlavs=Array.isArray(it.flavors)&&it.flavors.length>=1&&it.flavors.length<=3&&
it.flavors.every((n)=>Number.isInteger(n)&&n>=0&&n<FLAVOURS.length);
const pack=PACK_PRICE_MAP[it.pack]?it.pack:null;
const qty=Number.isInteger(it.qty)?Math.min(99,Math.max(1,it.qty)):0;
if(!okFlavs||!pack||qty<=0||(it.type&&!VALID_CART_TYPES.has(it.type)))return;
const sub=Boolean(it.sub)&&pack!==3;
const base=PACK_PRICE_MAP[pack];
const unitPrice=sub?Number((base*0.85).toFixed(2)):base;
const f0=FLAVOURS[it.flavors[0]];
const label=pack===1?'(50g)':pack===12?'(12-Box)':`(${pack}-Pack)`;
const title=pack===3&&it.flavors.length===3?'Custom 3-Pack':`${f0.name} ${label}`;
const key=`${it.type||'single'}:${it.flavors.join(',')}:${pack}:${sub?1:0}`;
cartItems.push({type:it.type||'single',title,flavors:it.flavors.slice(),pack,sub,unitPrice,qty,key});
});
}
const code=typeof data.promoCode==='string'?data.promoCode.trim().toUpperCase():'';
promoApplied=Boolean(data.promoApplied)&&VALID_PROMO_CODES.has(code);
if(promoApplied)promoInput.value=code;
}catch{}
}
function totalCartCount(){
return cartItems.reduce((sum,item)=>sum+item.qty,0);
}
function syncBadge(animate=false){
const n=totalCartCount();
badgeEl.textContent=String(n);
badgeEl.classList.toggle('show',n>0);
if(animate&&n>0&&!reducedMotion){
badgeEl.animate(
[
{transform:'scale(0)',offset:0},
{transform:'scale(1.5)',offset:0.55},
{transform:'scale(1)',offset:1}
],
{duration:MOTION.dur.fast,easing:MOTION.cssEase.snap}
);
}
}
function addToCartStore(item,shouldAnimate=true){
checkoutNoticeOpen=false;
const key=`${item.type}:${item.flavors.join(',')}:${item.pack}:${item.sub?1:0}`;
const existing=cartItems.find((x)=>x.key===key);
if(existing)existing.qty+=item.qty;
else cartItems.push({...item,key});
saveCartState();
syncBadge(shouldAnimate);
renderCartDrawer();
sfx.chime();
}
function renderCartDrawer(){
const syncCartView=()=>{saveCartState();syncBadge(false);renderCartDrawer();};
if(checkoutNoticeOpen){
cartBody.innerHTML=`<div class="cd-done"><div class="sec-kicker" style="color: #8f3b26;">Preview Notice</div><h3 class="disp">ONLINE CHECKOUT UNAVAILABLE</h3><p style="font-size: 13.5px; line-height: 1.5; margin: 10px 0 18px; opacity: 0.82;">Payment processing is not live yet. Your bag items are still saved here and no order was placed or charged.</p><div style="display: flex; gap: 8px; flex-wrap: wrap; justify-content: center;"><button type="button" class="cd-upsell-btn" id="backToBagBtn">Back to Bag</button><button type="button" class="cd-upsell-btn" id="checkoutDibsBtn">Notify Me at Launch</button></div></div>`;
onId('backToBagBtn',()=>{
checkoutNoticeOpen=false;
syncCartView();
});
onId('checkoutDibsBtn',()=>{
checkoutNoticeOpen=false;
openCenterModal('dibsModal');
});
checkoutBtn.disabled=true;
return;
}
if(cartItems.length===0){
cartBody.innerHTML=`<div class="cd-empty"><p class="disp" style="font-size: 20px; margin-bottom: 8px;">CART IS EMPTY</p><p style="font-size: 13.5px;">Add a bar from the Shop or build a 3D 3-Pack to see live bundle savings.</p></div>`;
}else{
cartBody.innerHTML='';
cartItems.forEach((item,idx)=>{
const f=FLAVOURS[item.flavors[0]],row=mkEl('div','cd-item',undefined,cartBody);
const thumb=mkEl('div','cd-thumb',undefined,row);
thumb.style.background=f.color;
applySpr(mkEl('div','cd-thumb-spr',undefined,thumb),f.box,4);
const safeTitle=escapeHtml(item.title);
const safeFlavs=escapeHtml(item.flavors.map((i)=>FLAVOURS[i].name).join(' + '));
const meta=mkEl('div',undefined,
`<div class="cd-item-name">${safeTitle}</div><div class="cd-item-meta">${safeFlavs}${item.sub?' &middot; Sub 15% Off':''}</div><div class="cd-qty"><button type="button" aria-label="Decrease quantity">&minus;</button><span class="mono" style="font-size: 12px;">${Number(item.qty)}</span><button type="button" aria-label="Increase quantity">+</button></div>`,row);
const[decBtn,incBtn]=meta.querySelectorAll('.cd-qty button');
decBtn.addEventListener('click',()=>{if(item.qty>1)item.qty--;else cartItems.splice(idx,1);syncCartView();});
incBtn.addEventListener('click',()=>{if(item.qty<99)item.qty++;syncCartView();});
const right=mkEl('div',undefined,`<div class="cd-item-price">$${(item.unitPrice*item.qty).toFixed(2)}</div><button type="button" class="cd-rm">Remove</button>`,row);
right.querySelector('.cd-rm').addEventListener('click',()=>{cartItems.splice(idx,1);syncCartView();});
});
const inCartFlavs=new Set(cartItems.flatMap((c)=>c.flavors));
const missingIdx=[0,1,2,3,4].find((i)=>!inCartFlavs.has(i))??2,uf=FLAVOURS[missingIdx];
const upsell=mkEl('div','cd-upsell',`<div><div class="mono" style="font-size: 10.5px; opacity: 0.65;">TRY ONE MORE</div><div style="font-size: 13px; font-weight: 700;">Add ${escapeHtml(uf.name)} Single ($2.99)</div></div><button type="button" class="cd-upsell-btn">+ Add</button>`,cartBody);
upsell.querySelector('button').addEventListener('click',()=>{
addToCartStore({type:'single',title:`${uf.name} (50g)`,flavors:[missingIdx],pack:1,sub:false,unitPrice:2.99,qty:1},true);
});
}
const sub=cartItems.reduce((s,it)=>s+it.unitPrice*it.qty,0);
const disc=promoApplied?sub*0.15:0;
const afterDisc=sub-disc;
const freeThreshold=25;
const rem=Math.max(0,freeThreshold-afterDisc);
const ship=afterDisc===0?0:(rem<=0?0:3.95);
const tot=afterDisc+ship;
shipFill.style.transform=`scaleX(${clamp(afterDisc/freeThreshold,0,1).toFixed(4)})`;
shipTxt.textContent=afterDisc===0
?'Add $25.00 for FREE Express Shipping'
:rem<=0
?'Unlocked! FREE Carbon-Neutral Express Shipping'
:`Add $${rem.toFixed(2)} more for FREE Express Shipping`;
cdSub.textContent=`$${sub.toFixed(2)}`;
cdDiscRow.style.display=promoApplied&&disc>0?'flex':'none';
cdDisc.textContent=`-$${disc.toFixed(2)}`;
cdShip.textContent=afterDisc===0?'$0.00':(ship===0?'FREE':`$${ship.toFixed(2)}`);
cdTot.textContent=`$${tot.toFixed(2)}`;
checkoutBtn.disabled=cartItems.length===0;
checkoutBtn.textContent=cartItems.length===0?'Checkout':`Checkout \u00B7 $${tot.toFixed(2)}`;
}
function updateBackdrop(){
const any=cartDrawer.classList.contains('open')||
inspectorModal.classList.contains('open')||
document.querySelector('.center-modal.open');
backdropEl.classList.toggle('open',Boolean(any));
setScrollLock('modal',Boolean(any));
}
function closeAllModals(){
cartDrawer.classList.remove('open');
inspectorModal.classList.remove('open');
qsAll('.center-modal.open').forEach((m)=>m.classList.remove('open'));
updateBackdrop();
}
function openCart(){
checkoutNoticeOpen=false;
closeAllModals();
renderCartDrawer();
cartDrawer.classList.add('open');
updateBackdrop();
}
function openCenterModal(id){
closeAllModals();
byId(id).classList.add('open');
updateBackdrop();
}
function setInspectorFlavour(idx){
inspFlav=idx;
const f=FLAVOURS[idx];
inspStage.style.background=f.color;
inspName.textContent=f.name;
inspIngText.textContent=f.ingredients;
[...inspDots.children].forEach((d,di)=>d.classList.toggle('active',di===idx));
if(inspBar&&textures){
setBarFlavour(inspBar,idx,textures);
inspDirty=true;
}
syncStaticFallbacks();
}
function updateInspectorPrices(){
const sub=Number((inspBasePrice*0.85).toFixed(2));
inspSubPrice.textContent=`$${sub.toFixed(2)}`;
inspAddBtn.textContent=`Add to Bag \u2014 $${(inspSub?sub:inspBasePrice).toFixed(2)}`;
}
function setInspViewMode(mode){
inspAutoSpin=mode==='spin';
inspFrontBtn.classList.toggle('active',mode==='front');
inspBackBtn.classList.toggle('active',mode==='back');
inspSpinBtn.classList.toggle('active',mode==='spin');
if(mode==='front'){
inspTargetRotY=Math.round(inspTargetRotY/(Math.PI*2))*Math.PI*2;
inspTargetRotX=0.03;
}else if(mode==='back'){
inspTargetRotY=Math.round(inspTargetRotY/(Math.PI*2))*Math.PI*2+Math.PI;
inspTargetRotX=0.03;
}
inspDirty=true;
wakeLoop();
sfx.pop(560);
}
function openInspector(idx,spinStart=false){
if(webglAvailable&&!glContextLost&&!frontCanvases.length){
showToast('Loading 3D bar\u2026');
return;
}
closeAllModals();
if(webglAvailable&&!glContextLost)ensureInspectorGL();
setInspectorFlavour(idx);
inspRotY=0.22;inspTargetRotY=0.22;
inspRotX=0.04;inspTargetRotX=0.04;
setInspViewMode(spinStart?'spin':'front');
updateInspectorPrices();
inspectorModal.classList.add('open');
layoutCache.inspW=inspStage.clientWidth;
layoutCache.inspH=inspStage.clientHeight;
inspDirty=true;
syncStaticFallbacks();
updateBackdrop();
wakeLoop();
}
function updateBitSizes(){
const mult=vw<820?1.3:1;
bitEls.forEach((el)=>{
el.style.width=`calc(${Number(el.dataset.baseSize)*mult} * var(--u))`;
});
}
function syncStormBits(){
const flavBit=FLAVOURS[activeFlav].bit;
for(const p of stormPieces){
const b=p.primary?BITS[flavBit]:BITS[p.fixedBit];
if(p.primary)applySpr(p.el,b,0);
p.el.style.aspectRatio=`${b[2]} / ${b[3]}`;
}
}
function pulseGlow(colorHex){
glowEl.style.setProperty('--g',rgbaColor(colorHex,0.72));
if(rangeSec)rangeSec.style.setProperty('--flav',colorHex);
if(packGlowDiscs.length)updatePackBoxAccent(colorHex);
}
function setPackViewMode(mode){
packAutoSpin=mode==='spin';
if(mode==='front'){packTargetRotY=0;packTargetRotX=0.06;}
else if(mode==='angle'){packTargetRotY=-0.44;packTargetRotX=0.20;}
for(let i=0;i<packToolbarBtns.length;i++){
packToolbarBtns[i].classList.toggle('active',packToolbarBtns[i].dataset.pview===mode);
}
packDirty=true;
wakeLoop();
}
function createFlySprite(left,top,width,height,box){
const spr=sprStyle(box,4),el=document.createElement('div');
el.className='pack-fly-proxy';
Object.assign(el.style,{
position:'fixed',left:`${left}px`,top:`${top}px`,width:`${width}px`,height:`${height}px`,
zIndex:'70',pointerEvents:'none',backgroundImage:'var(--sheet)',backgroundRepeat:'no-repeat',
backgroundSize:spr.size,backgroundPosition:spr.pos,willChange:'transform',transformOrigin:'center center'
});
document.body.appendChild(el);
return el;
}
function animatePackPrice(targetVal,immediate=false){
if(!buyPriceEl)return;
if(packPriceRaf){cancelAnimationFrame(packPriceRaf);packPriceRaf=0;}
const from=packShownPrice||targetVal;
if(immediate||reducedMotion||Math.abs(from-targetVal)<0.01){
packShownPrice=targetVal;
buyPriceEl.textContent=`$${targetVal.toFixed(2)}`;
return;
}
const t0=performance.now(),dur=MOTION.packCombo.priceCount;
const step=(now)=>{
const p=clamp((now-t0)/dur,0,1);
const val=lerp(from,targetVal,MOTION.easeOut(p));
packShownPrice=val;
buyPriceEl.textContent=`$${val.toFixed(2)}`;
if(p<1)packPriceRaf=requestAnimationFrame(step);
else packPriceRaf=0;
};
packPriceRaf=requestAnimationFrame(step);
}
function cancelPackSlotAnim(slotIdx){
const st=packSlotAnims[slotIdx];
if(!st)return;
packSlotAnims[slotIdx]=null;
clearTimeout(st.tHandoff);
clearTimeout(st.tImpact);
clearTimeout(st.tMeter);
clearTimeout(st.tCta);
if(st.anim)try{st.anim.cancel();}catch{}
if(st.clone)try{st.clone.remove();}catch{}
packDropTimers[slotIdx]=0;
packPadPulseT[slotIdx]=0;
}
function finishPendingPackTransitions(){
for(let i=0;i<3;i++){
if(packSlotAnims[i]){
cancelPackSlotAnim(i);
packLanded[i]=packSlots[i]!==null;
}
}
renderPack(true);
}
function setPackSlot(slotIdx,flavIdx,fromThumb=false,sourceEl=null){
cancelPackSlotAnim(slotIdx);
packSlots[slotIdx]=flavIdx;
shelfFocusIdx=flavIdx;
const canAnimate=Boolean(fromThumb&&!reducedMotion&&sourceEl&&packCanvas&&webglAvailable&&!glContextLost);
if(!canAnimate){
packLanded[slotIdx]=true;
packDropTimers[slotIdx]=0;
pulseGlow(FLAVOURS[flavIdx].color);
sfx.pop(480+slotIdx*80);
renderPack(true);
wakeLoop();
return;
}
packLanded[slotIdx]=false;
renderPack(false);
const srcBar=sourceEl.querySelector('.thumb-bar')||sourceEl;
const srcRect=srcBar.getBoundingClientRect();
const dstFallback=getPackSlotScreenRects()[slotIdx];
const dst=(typeof projectPackEntryRect==='function'?projectPackEntryRect(slotIdx):null)||dstFallback;
if(!srcRect.width||!dst||!dst.width){
packLanded[slotIdx]=true;
packDropTimers[slotIdx]=0;
pulseGlow(FLAVOURS[flavIdx].color);
renderPack(true);
wakeLoop();
return;
}
const{anticipate,flight,drop,settleAt,stagger,barSquish,slotPop}=MOTION.packCombo;
const handoffMs=anticipate+flight;
const impactMs=handoffMs+Math.round(drop*settleAt);
const now=performance.now();
packDropTimers[slotIdx]=now+handoffMs;
packBoxImpactT=now+impactMs;
if(!reducedMotion&&srcBar){
srcBar.animate(
[{transform:'scale(1)'},{transform:'scale(0.92, 0.88) translateY(3px)',offset:0.45},{transform:'scale(1)'}],
{duration:anticipate+barSquish,easing:MOTION.cssEase.snap}
);
}
const clone=createFlySprite(srcRect.left,srcRect.top,srcRect.width,srcRect.height,FLAVOURS[flavIdx].box);
const dx=dst.cx-(srcRect.left+srcRect.width*0.5);
const dy=dst.cy-(srcRect.top+srcRect.height*0.5);
const liftY=Math.min(srcRect.top+srcRect.height*0.5,dst.cy)-72-(srcRect.top+srcRect.height*0.5);
const targetSx=dst.width/Math.max(1,srcRect.width);
const targetSy=dst.height/Math.max(1,srcRect.height);
const rotDeg=dst.rotDeg||0;
const anim=clone.animate(
[
{transform:'translate3d(0, 0, 0) scale(1, 1) rotate(0deg)',offset:0},
{transform:'translate3d(0, 4px, 0) scale(1.04, 0.92) rotate(-4deg)',offset:anticipate/handoffMs},
{transform:`translate3d(${(dx*0.52).toFixed(1)}px, ${liftY.toFixed(1)}px, 0) scale(${((1+targetSx)*0.52).toFixed(3)}, ${((1+targetSy)*0.52).toFixed(3)}) rotate(${(rotDeg*0.45-6).toFixed(2)}deg)`,offset:0.56},
{transform:`translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${targetSx.toFixed(3)}, ${targetSy.toFixed(3)}) rotate(${rotDeg.toFixed(2)}deg)`,offset:1}
],
{duration:handoffMs,easing:MOTION.cssEase.out,fill:'forwards'}
);
const state={gen:(packSlotAnims[slotIdx]?.gen||0)+1,clone,anim,tHandoff:0,tImpact:0,tMeter:0,tCta:0};
const cleanupFly=()=>{
if(state.clone){state.clone.remove();state.clone=null;}
state.anim=null;
};
anim.onfinish=cleanupFly;
anim.oncancel=cleanupFly;
state.tHandoff=setTimeout(()=>{
if(packSlotAnims[slotIdx]!==state)return;
cleanupFly();
wakeLoop();
},handoffMs);
state.tImpact=setTimeout(()=>{
if(packSlotAnims[slotIdx]!==state)return;
packLanded[slotIdx]=true;
packPadPulseT[slotIdx]=performance.now();
pulseGlow(FLAVOURS[flavIdx].color);
sfx.pop(480+slotIdx*80);
renderSlotBadges();
const sl=slotEls[slotIdx];
if(sl){
sl.animate(
[{transform:'translate(-50%, -50%) scale(1)'},{transform:'translate(-50%, -50%) scale(1.055)',offset:0.42},{transform:'translate(-50%, -50%) scale(1)'}],
{duration:slotPop,easing:MOTION.cssEase.out}
);
}
wakeLoop();
},impactMs);
state.tMeter=setTimeout(()=>{
if(packSlotAnims[slotIdx]!==state)return;
renderPackMeter();
},impactMs+stagger);
state.tCta=setTimeout(()=>{
if(packSlotAnims[slotIdx]!==state)return;
packSlotAnims[slotIdx]=null;
renderPackCta();
},impactMs+stagger*2);
packSlotAnims[slotIdx]=state;
wakeLoop();
}
function renderSlotBadges(){
const landedCount=packLanded.filter(Boolean).length;
const firstEmpty=packSlots.indexOf(null);
const chkSvg=svgIco('M5 13l4 4L19 7',2.8);
for(let i=0;i<3;i++){
const hasBar=packSlots[i]!==null&&packLanded[i];
const sl=slotEls[i];
if(sl){
sl.classList.toggle('full',hasBar);
if(hasBar)sl.style.setProperty('--tc',FLAVOURS[packSlots[i]].color);
else sl.style.removeProperty('--tc');
}
const node=rangeStepperNodeEls[i];
if(node){
node.classList.toggle('filled',hasBar);
node.classList.toggle('current',packSlots[i]===null&&i===firstEmpty);
const stKey=hasBar?'chk':String(i+1);
if(node.dataset.st!==stKey){
node.dataset.st=stKey;
if(hasBar)node.innerHTML=chkSvg;
else node.textContent=stKey;
}
}
}
return landedCount;
}
function renderPackMeter(){
const landed=packLanded.filter((v,i)=>v&&packSlots[i]!==null).length;
const remaining=3-landed;
if(packCountTxtEl)packCountTxtEl.textContent=`${landed} / 3 Selected`;
const fillScale=landed===0?0.04:landed===1?0.24:landed===2?0.65:1;
if(packMeterFillEl)packMeterFillEl.style.transform=`scaleX(${fillScale.toFixed(3)})`;
if(packSaveTagEl){
packSaveTagEl.textContent=remaining>0?`PICK ${remaining} MORE TO UNLOCK $1.49 OFF`:'3-PACK UNLOCKED \u00B7 $1.49 OFF';
packSaveTagEl.classList.toggle('ready',remaining===0);
}
}
function renderPackCta(immediate=false){
const landed=packLanded.filter((v,i)=>v&&packSlots[i]!==null).length;
const remaining=3-landed;
const fullLogical=!packSlots.includes(null);
const targetPrice=remaining===0?7.48:landed===0?7.48:Number((landed*2.99).toFixed(2));
if(rangeRetailEl)rangeRetailEl.style.opacity=remaining===0?'1':'0.42';
animatePackPrice(targetPrice,immediate);
if(!buyBtn.classList.contains('added')){
buyBtn.disabled=!fullLogical;
buyLbl.textContent=remaining>0?`Pick ${remaining} More`:'Add 3-Pack';
if(remaining===0){
if(!buyBtn.dataset.p3&&!reducedMotion){
buyBtn.dataset.p3='1';
buyBtn.animate(
[{transform:'scale(1)'},{transform:'scale(1.045)',offset:0.45},{transform:'scale(1)'}],
{duration:MOTION.packCombo.ctaPulse,easing:MOTION.cssEase.snap}
);
}
}else{
delete buyBtn.dataset.p3;
}
}
}
function renderPack(syncAll=true){
const chkSvg=svgIco('M5 13l4 4L19 7',2.8);
for(let f=0;f<5;f++){
const c=packSlots.filter((x)=>x===f).length;
if(thumbBtns[f])thumbBtns[f].classList.toggle('active',c>0);
const el=thumbCountEls[f];
if(!el)continue;
const stKey=c===0?'0':c===1?'1':`n${c}`;
if(el.dataset.st===stKey)continue;
el.dataset.st=stKey;
if(c===0){el.classList.remove('on');el.innerHTML='';}
else if(c===1){
el.classList.add('on');
el.innerHTML=chkSvg;
}else{
el.classList.add('on');
el.textContent=`\u00D7${c}`;
}
}
if(!buyBtn.classList.contains('added')){
buyBtn.disabled=packSlots.includes(null);
}
if(syncAll){
renderSlotBadges();
renderPackMeter();
renderPackCta(true);
}
if(packGlowDiscs.length)updatePackBoxAccent(FLAVOURS[activeFlav].color);
packDirty=true;
syncStaticFallbacks();
}
function getPackSlotScreenRects(){
if(slotEls.length===3){
return slotEls.map((sl,i)=>{
const r=sl.getBoundingClientRect();
return{left:r.left,top:r.top,width:Math.max(56,r.width),height:Math.max(110,r.height),flav:packSlots[i]??0};
});
}
const rect=packCanvas.getBoundingClientRect();
const w=Math.max(52,rect.width*0.14);
const h=w*BH;
return[0,1,2].map((i)=>{
const cx=rect.left+rect.width*[0.325,0.50,0.675][i];
const cy=rect.top+rect.height*0.46;
return{left:cx-w/2,top:cy-h/2,width:w,height:h,flav:packSlots[i]??0};
});
}
function flyVirtualToCart(items,onComplete){
if(reducedMotion){
if(onComplete)onComplete();
return;
}
const bRect=basketBtn.getBoundingClientRect();
const bx=bRect.left+bRect.width/2;
const by=bRect.top+bRect.height/2;
items.forEach((it,idx)=>{
const clone=createFlySprite(it.left,it.top,it.width,it.height,FLAVOURS[it.flav].box);
const dx=bx-(it.left+it.width/2),dy=by-(it.top+it.height/2);
const lift=Math.min(160,0.35*Math.abs(dy)+60);
const k=Math.min(0.2,30/Math.max(1,it.height));
const anim=clone.animate(
[
{transform:'translate(0px, 0px) scale(1) rotate(0deg)',opacity:1,offset:0},
{transform:`translate(${0.4*dx}px, ${0.4*dy-lift}px) scale(${0.45+k}) rotate(-10deg)`,opacity:1,offset:0.45},
{transform:`translate(${dx}px, ${dy}px) scale(${k}) rotate(-18deg)`,opacity:0.15,offset:1}
],
{duration:MOTION.dur.slow,delay:120*idx,easing:MOTION.cssEase.inOut,fill:'forwards'}
);
const done=()=>{
clone.remove();
basketBtn.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:MOTION.dur.fast,easing:MOTION.cssEase.snap});
if(idx===items.length-1&&onComplete){const fn=onComplete;onComplete=null;fn();}
};
anim.onfinish=done;
anim.oncancel=done;
});
}
function getArcMetrics(){
const isPhone=vw<820;
const u=isPhone?Math.min(vw/560,heroH/980):Math.min(vw/1440,heroH/900);
_arcOut.u=u;
_arcOut.spread=isPhone?1.02:1;
_arcOut.cx=vw/2;
_arcOut.cy=isPhone?heroH*0.40:heroH/2-78*u;
return _arcOut;
}
function computeTitleFontSize(name){
measureCtx.font='400 100px "Archivo Black", sans-serif';
let size;
if(vw>=820){
const u=Math.min(vw/1440,vh/900);
const w=Math.max(1,measureCtx.measureText(name.toUpperCase()).width);
size=Math.min(96*u,(760*u*100)/w);
}else if(vw<820&&(window.matchMedia('(orientation: landscape)').matches||vh<=500)){
size=36;
}else{
const base=clamp(vw*0.125,40,64);
const words=name.toUpperCase().split(' ');
const maxW=Math.max(...words.map((word)=>measureCtx.measureText(word).width),1);
size=Math.min(base,((vw-36)*100)/maxW);
}
titleEl.style.fontSize=`${size}px`;
if(currentTitleLayer)currentTitleLayer.style.fontSize=`${size}px`;
return size;
}
function updatePhonePlayPosition(){
if(vw>=820){
playBtn.style.top='';
playBtn.style.bottom='';
return;
}
const{u,cy}=getArcMetrics();
const barBottom=cy+(SLOTS[0].h*u)/2;
const tTop=titleEl.getBoundingClientRect().top;
const playSize=playBtn.offsetHeight||48;
const mid=(barBottom+tTop)/2;
playBtn.style.top=`${tTop>barBottom+playSize+8?mid:Math.max(barBottom+playSize*0.5+8,tTop-playSize*0.5-8)}px`;
playBtn.style.bottom='auto';
}
function buildTitleLayer(text){
const layer=mkEl('span','title-layer'),words=text.toUpperCase().split(' '),spans=[];
words.forEach((word,wi)=>{
const wSpan=mkEl('span','word',undefined,layer);
for(const ch of word){
const cSpan=mkEl('span','ch',undefined,wSpan);
cSpan.textContent=ch;
spans.push(cSpan);
}
if(wi<words.length-1)layer.appendChild(document.createTextNode(' '));
});
return{layer,spans};
}
function setTitle(name,dir=1,animate=true){
qsAll('.title-ghost',titleEl).forEach((g)=>g.remove());
const size=computeTitleFontSize(name);
const{layer,spans}=buildTitleLayer(name);
layer.style.fontSize=`${size}px`;
if(!animate||reducedMotion||!currentTitleLayer){
titleEl.innerHTML='';
titleEl.appendChild(layer);
currentTitleLayer=layer;
updatePhonePlayPosition();
return;
}
const oldLayer=currentTitleLayer;
oldLayer.classList.add('title-ghost');
oldLayer.setAttribute('aria-hidden','true');
const oldChars=[...oldLayer.querySelectorAll('.ch')];
const outTo=dir>=0?'-110%':'110%';
const inFrom=dir>=0?'110%':'-110%';
oldChars.forEach((ch,i)=>{
ch.style.willChange='transform, opacity';
const outA=ch.animate([{transform:'translateY(0%)',opacity:1},{transform:`translateY(${outTo})`,opacity:0}],
{duration:MOTION.dur.fast,delay:11*i,easing:MOTION.cssEase.inOut,fill:'forwards'});
outA.onfinish=()=>{ch.style.willChange='';};
});
setTimeout(()=>{if(oldLayer.parentNode===titleEl)oldLayer.remove();},MOTION.dur.fast+11*Math.max(0,oldChars.length-1)+40);
titleEl.appendChild(layer);
currentTitleLayer=layer;
updatePhonePlayPosition();
spans.forEach((ch,i)=>{
ch.style.willChange='transform, opacity';
ch.style.opacity='0';
ch.style.transform=`translateY(${inFrom})`;
const a=ch.animate([{transform:`translateY(${inFrom})`,opacity:0},{transform:'translateY(0%)',opacity:1}],
{duration:MOTION.dur.med,delay:120+22*i,easing:MOTION.cssEase.out,fill:'forwards'});
a.onfinish=()=>{ch.style.opacity='';ch.style.transform='';ch.style.willChange='';a.cancel();};
});
}
function softCrossfade(el,text){
if(el._enterAnim){el._enterAnim.cancel();el._enterAnim=null;el.style.opacity='1';}
const prev=crossfadeState.get(el);
if(prev){clearTimeout(prev.t1);if(prev.anim)prev.anim.cancel();}
el.style.willChange='transform, opacity';
const outAnim=el.animate([{translate:'0px 0px',opacity:1},{translate:'0px -10px',opacity:0}],
{duration:MOTION.dur.fast,easing:MOTION.cssEase.inOut,fill:'forwards'});
const t1=setTimeout(()=>{
outAnim.cancel();
el.textContent=text;
const inAnim=el.animate([{translate:'0px 14px',opacity:0},{translate:'0px 0px',opacity:1}],
{duration:MOTION.dur.med,easing:MOTION.cssEase.out,fill:'forwards'});
crossfadeState.set(el,{t1:null,anim:inAnim});
inAnim.onfinish=()=>{el.style.opacity='';el.style.translate='';el.style.willChange='';inAnim.cancel();};
},MOTION.dur.fast+40);
crossfadeState.set(el,{t1,anim:outAnim});
}
function finishReveal(){
if(!revealAnim)return;
document.documentElement.style.setProperty('--flav',revealAnim.color);
document.documentElement.style.setProperty('--rv','transparent');
revealEl.classList.remove('active');
revealEl.style.maskImage='';
revealEl.style.webkitMaskImage='';
revealAnim=null;
}
function startReveal(color){
if(revealAnim)finishReveal();
if(reducedMotion){
document.documentElement.style.setProperty('--flav',color);
return;
}
const{cx,cy}=getArcMetrics();
const R=1.45*Math.hypot(Math.max(cx,vw-cx),Math.max(cy,heroH-cy));
document.documentElement.style.setProperty('--rv',color);
revealEl.classList.add('active');
revealAnim={start:performance.now(),dur:MOTION.dur.med,cx,cy,R,color};
}
function updateReveal(now){
if(!revealAnim)return;
const t=clamp((now-revealAnim.start)/revealAnim.dur,0,1);
const r=revealAnim.R*MOTION.easeSnap(t);
const f=Math.max(60,0.35*r);
const mask=r<=0.5
?`radial-gradient(circle at ${revealAnim.cx}px ${revealAnim.cy}px, transparent 0px, transparent 1px)`
:`radial-gradient(circle at ${revealAnim.cx}px ${revealAnim.cy}px, #000 ${Math.max(0,r-f).toFixed(1)}px, transparent ${r.toFixed(1)}px)`;
revealEl.style.webkitMaskImage=mask;
revealEl.style.maskImage=mask;
if(t>=1)finishReveal();
}
function setInHeadHTML(rawHtml,isLong=false){
inHeadEl.innerHTML=String(rawHtml||'').split(/<br\s*\/?>/i).map((l)=>`<span class="in-lmask"><span class="in-line">${escapeHtml(l)}</span></span>`).join('');
inHeadEl.classList.toggle('long',isLong);
inHeadLineEls=qsAll('.in-line',inHeadEl);
}
function step4HeadHTML(flavIdx){
const words=FLAVOURS[flavIdx].name.toUpperCase().split(' ');
return{html:words.join('<br>'),isLong:words.some((w)=>w.length>9)};
}
function applyFlavourUI(flavIdx,dir,instant=false){
if(flavIdx===activeFlav&&!instant)return;
activeFlav=flavIdx;
const f=FLAVOURS[flavIdx];
const col=getBrandAccent(flavIdx);
if(instant||reducedMotion){
finishReveal();
document.documentElement.style.setProperty('--flav',col);
}else{
startReveal(col);
}
syncStaticFallbacks();
setTitle(f.name,dir,!instant);
const numStr=String(flavIdx+1).padStart(2,'0');
if(instant||reducedMotion)countEl.textContent=numStr;
else softCrossfade(countEl,numStr);
cardEls.forEach((c,i)=>c.classList.toggle('live',i===flavIdx));
syncStormBits();
if(currentStep===3){
const s4=step4HeadHTML(flavIdx);
setInHeadHTML(s4.html,s4.isLong);
if(QUALITY.scrollDirector&&QUALITY.insideDirector&&!reducedMotion){
scrubInsideUI(scrollState.insideP,scrollState.p1);
}else{
resetInsideUI();
}
}
}
function goTo(newTarget,fromDrag=false){
const prevTarget=target;
const dir=newTarget>=prevTarget?1:-1;
target=newTarget;
const nextFlav=mod(Math.round(target),5);
lastInteraction=performance.now();
sfx.swipe();
if(reducedMotion){
slideTween=null;
pos=target;
applyFlavourUI(nextFlav,dir,true);
return;
}
const dist=Math.abs(target-pos);
const dur=fromDrag
?Math.max(MOTION.dur.fast,Math.round(MOTION.dur.med*Math.min(1,dist+0.35)))
:MOTION.dur.med+160*Math.max(0,Math.round(dist)-1);
slideTween={from:pos,to:target,start:performance.now(),dur,flavTriggered:false,nextFlav,dir};
if(fromDrag){
slideTween.flavTriggered=true;
if(nextFlav!==activeFlav)applyFlavourUI(nextFlav,dir,false);
}
wakeLoop();
}
function slotState(j,posVal,now,out){
const{u,spread,cx,cy}=getArcMetrics();
const k=j-posVal,ak=Math.min(4,Math.abs(k)),i0=Math.floor(ak),i1=Math.min(4,i0+1),f=ak-i0;
const s0=SLOTS[i0],s1=SLOTS[i1],sign=k>=0?1:-1;
const dx=sign*lerp(s0.dx,s1.dx,f)*u*spread;
const dy=lerp(s0.dy,s1.dy,f)*u;
const h=lerp(s0.h,s1.h,f)*u;
const rzBase=sign*lerp(s0.rz,s1.rz,f);
const ry=sign*lerp(s0.ry,s1.ry,f);
const z=-ak*34*u;
const op=ak>3.3?clamp(1-(ak-3.3)/0.6,0,1):1;
let floatY=0,floatRz=0;
if(!reducedMotion){
const b=Math.sin((now/4600)*Math.PI*2+1.37*j);
floatY=(0.5*b+0.5)*9*u;
floatRz=0.4*b;
}
const depthFactor=1-ak*0.14;
const pxOff=parallaxX*14*u*depthFactor;
const pyOff=parallaxY*8*u*depthFactor;
out.x=cx+dx+pxOff;
out.y=cy+dy-floatY+pyOff;
out.h=h;
out.rz=rzBase+floatRz;
out.ry=ry+parallaxX*6;
out.rx=-parallaxY*4.5;
out.z=z;
out.op=op;
out.sx=1;
out.sy=1;
out.shadow=1;
return out;
}
function updateAutoGlyph(){
autoBtn.setAttribute('aria-pressed',autoOn?'true':'false');
autoRing.innerHTML=autoOn
?`<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2.2" y="2" width="2.4" height="8" rx="1"/><rect x="7.4" y="2" width="2.4" height="8" rx="1"/></svg>`
:`<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3.2 2.2v7.6L9.8 6 3.2 2.2Z"/></svg>`;
}
function endDrag(e,cancelled=false){
if(!dragState||e.pointerId!==dragState.id)return;
const ds=dragState;
dragState=null;
dragging=false;
document.body.classList.remove('dragging');
try{arcEl.releasePointerCapture(e.pointerId);}catch{}
if(ds.moved){
if(QUALITY.flex&&!reducedMotion){
foilFlexImpulse=clamp(foilFlexImpulse+clamp(ds.v*0.09,-0.09,0.09),-0.14,0.14);
}
if(cancelled&&Math.abs(pos-Math.round(pos))<0.02)goTo(Math.round(pos),true);
else goTo(Math.round(pos+clamp(ds.v*220,-2,2)),true);
}else if(!cancelled){
const hitJ=raycastHeroBars(e.clientX,e.clientY);
if(hitJ!==null){
const k=hitJ-Math.round(target);
if(k!==0)goTo(target+k);
else openInspector(activeFlav,true);
}
}
}
function updateLayoutCache(){
const secActive=Boolean(QUALITY.sectionDirectors&&QUALITY.scrollDirector&&!reducedMotion);
const craftCanPin=secActive&&vw>=820&&vh>=520;
const craftWasPin=Boolean(craftSec&&craftSec.classList.contains('craft-pinned'));
const shopWasCards=Boolean(shopSec&&shopSec.classList.contains('sd-cards'));
if(craftCanPin!==craftWasPin&&craftSec)craftSec.classList.toggle('craft-pinned',craftCanPin);
if(secActive!==shopWasCards&&shopSec)shopSec.classList.toggle('sd-cards',secActive);
const sy=window.scrollY,rect=(el)=>el.getBoundingClientRect();
const hr=rect(flavorsSec),inR=rect(insideSec),shR=rect(shopSec),rgR=rect(rangeSec);
const prR=rect(proofSec),revR=reviewsWrapEl?rect(reviewsWrapEl):prR,crR=rect(craftSec);
const craftPinH=craftPinEl?rect(craftPinEl).height:vh;
const wsR=wholesaleSec?rect(wholesaleSec):crR,ftR=rect(footerEl),inPinR=rect(inPinEl);
const inBR=rect(inBarEl),cardsR=rect(cardsEl),scLeft=cardsEl.scrollLeft||0;
cardScrollOffsetX=scLeft;
const footH=ftR.height||520,canCurtainFoot=secActive&&footH<=vh*0.92&&vw>=820;
for(let i=0;i<skewBlocks.length;i++){
const sb=skewBlocks[i],r=rect(sb.el);
sb.top=r.top+sy;
sb.bot=r.bottom+sy;
}
if(pillHi)pillBaseW=pillHi.offsetWidth||74;
navPillRects=navLinks.map((a)=>({sec:a.dataset.sec,left:a.offsetLeft,width:a.offsetWidth}));
const stageSize=(a,b)=>{const e=a||b;return e?[e.clientWidth,e.clientHeight]:[0,0];};
const[packW,packH]=stageSize(glowEl),[proofW,proofH]=stageSize(proofCanvas,proofStageEl);
const[craftW,craftH]=stageSize(craftCanvas,craftStage),[inspW,inspH]=stageSize(inspStage);
Object.assign(layoutCache,{
maxScroll:Math.max(1,document.documentElement.scrollHeight-vh),
flavorsTop:hr.top+sy,flavorsH:hr.height||vh,
insideTop:inR.top+sy,insideH:inR.height||vh,inScrollRange:Math.max(1,(inR.height||vh)-vh),
shopTop:shR.top+sy,shopBottom:shR.bottom+sy,rangeTop:rgR.top+sy,
proofTop:prR.top+sy,proofBot:prR.bottom+sy,reviewsTop:revR.top+sy,reviewsBot:revR.bottom+sy,
craftTop:crR.top+sy,craftBot:crR.bottom+sy,craftSecH:crR.height||vh,craftPinH,craftCanPin,
wsBottom:wsR.bottom+sy,footTop:wsR.bottom+sy,footH,canCurtainFoot,
inBarX:inBR.left+inBR.width/2,inBarRelY:inBR.top-inPinR.top+inBR.height/2,inBarW:inBR.width,inBarH:inBR.height,
packW,packH,proofW,proofH,craftW,craftH,inspW,inspH,
cardsScrollLeftAtCache:scLeft,
cardScrollLefts:cardEls.map((c)=>Math.max(0,c.offsetLeft-(cardsEl.clientWidth-c.offsetWidth)/2)),
cardPks:cardPkEls.map((pk,idx)=>{
const card=cardEls[idx];
return{x:cardsR.left+card.offsetLeft-scLeft+card.clientWidth/2,docY:cardsR.top+sy+card.offsetTop+pk.offsetTop+pk.offsetHeight/2,h:pk.offsetHeight};
})
});
lastLayoutW=vw;
lastLayoutH=vh;
const clipD=2*Math.ceil(1.25*Math.hypot(vw,vh));
if(shopClipDiscEl){
shopClipDiscEl.style.width=`${clipD}px`;
shopClipDiscEl.style.height=`${clipD}px`;
}
packDirty=proofDirty=craftDirty=inspDirty=true;
getMarqueeAnim();
if(lenis)lenis.resize();
if(scrollDirector)scrollDirector.refresh();
if(typeof navLinks!=='undefined')updateNavState(getScrollY());
}
function createScrollDirector(){
const scenes=[];
const info={sy:0,vel:0,dir:1};
let lastSy=0;
function scene(cfg){
const entry={
id:cfg.id||`scene-${scenes.length}`,
startPx:cfg.startPx,
endPx:cfg.endPx,
onUpdate:cfg.onUpdate||null,
onEnter:cfg.onEnter||null,
onLeave:cfg.onLeave||null,
s:0,
e:1,
active:false,
lastP:-1
};
scenes.push(entry);
return entry;
}
function refresh(){
for(let i=0;i<scenes.length;i++){
const sc=scenes[i];
const s=typeof sc.startPx==='function'?sc.startPx():sc.startPx;
const e=typeof sc.endPx==='function'?sc.endPx():sc.endPx;
sc.s=s;
sc.e=Math.max(s+1,e);
}
}
function update(sy,vel=0){
info.sy=sy;
info.vel=vel;
info.dir=sy>=lastSy?1:-1;
lastSy=sy;
for(let i=0;i<scenes.length;i++){
const sc=scenes[i];
const inRange=sy>sc.s&&sy<sc.e;
if(inRange){
const p=clamp((sy-sc.s)/(sc.e-sc.s),0,1);
if(!sc.active){
sc.active=true;
if(sc.onEnter)sc.onEnter(p,vel,info);
}
sc.lastP=p;
if(sc.onUpdate)sc.onUpdate(p,vel,info);
}else{
const edgeP=sy>=sc.e?1:0;
if(sc.active||sc.lastP!==edgeP){
const wasActive=sc.active;
sc.active=false;
sc.lastP=edgeP;
if(sc.onUpdate)sc.onUpdate(edgeP,vel,info);
if(wasActive&&sc.onLeave)sc.onLeave(edgeP,vel,info);
}
}
}
}
return{scene,refresh,update,info,getScenes:()=>scenes};
}
function hideStormLayer(){
if(stormEl.style.display!=='none'){
stormEl.style.display='none';
for(let si=0;si<stormPieces.length;si++)stormPieces[si].el.style.willChange='';
}
}
const calcInsidePinY=(inTop)=>(inTop>0?inTop:(inTop+layoutCache.insideH<vh?inTop+layoutCache.insideH-vh:0));
const setInsideFade=(op)=>{
const s=String(op);
inFrontInner.style.opacity=s;
inFrameBack.style.opacity=s;
};
function initScrollDirector(){
const dir=createScrollDirector();
const handoffP1=(rawP)=>{
const p=rawP<=0?0:rawP>=1?1:MOTION.easeInOut(smooth(rawP,0.10,1.0));
scrollState.p1=p;
updateHeroHandoff(p);
};
const updFoot=()=>scrubFooterReveal(dir.info.sy);
const updVel=(p,vel)=>{scrollState.velDrive=p>=0?vel:0;};
const rangeMainEl=rangeSec?rangeSec.querySelector('.range-main'):null;
dir.scene({
id:'handoff-flavors-inside',
startPx:()=>layoutCache.insideTop-vh,
endPx:()=>layoutCache.insideTop+0.18*vh,
onUpdate:(p)=>{handoffP1(p);if(scrollState.insideP<=0)scrubInsideUI(0,scrollState.p1);},
onLeave:handoffP1
});
dir.scene({
id:'inside-pin',
startPx:()=>layoutCache.insideTop-vh,
endPx:()=>layoutCache.insideTop+layoutCache.insideH,
onEnter(){
if(inFrontEl.style.visibility!=='visible'){
inFrontEl.style.visibility='visible';
inFrontEl.style.willChange='transform';
}
},
onUpdate(p){
if(p<=0||p>=1)return;
const pinY=calcInsidePinY(layoutCache.insideTop-scrollState.sy);
scrollState.pinY=pinY;
inFrontEl.style.transform=`translate3d(0, ${pinY}px, 0)`;
},
onLeave(){
scrollState.pinY=0;
if(inFrontEl.style.visibility!=='hidden'){
inFrontEl.style.visibility='hidden';
inFrontEl.style.willChange='auto';
}
resetInsideUI();
}
});
dir.scene({
id:'inside-sequence',
startPx:()=>layoutCache.insideTop,
endPx:()=>layoutCache.insideTop+layoutCache.inScrollRange,
onUpdate(p){
scrollState.insideP=p;
const newStep=clamp(Math.floor((Math.min(p,0.7599)+1e-6)/0.19),0,3);
if(newStep!==currentStep)setInsideStep(newStep);
scrubInsideUI(p,scrollState.p1);
}
});
dir.scene({
id:'inside-storm',
startPx:()=>layoutCache.insideTop+0.76*layoutCache.inScrollRange,
endPx:()=>layoutCache.insideTop+layoutCache.inScrollRange,
onUpdate(q){
scrollState.stormQ=q;
setInsideFade(uiFadeCurve(q));
if(q<=0||q>=1||reducedMotion||!QUALITY.storm){hideStormLayer();return;}
if(stormEl.style.display!=='block'){
stormEl.style.display='block';
for(let si=0;si<stormPieces.length;si++)stormPieces[si].el.style.willChange='transform, opacity';
}
const R=0.55*Math.hypot(vw,vh),baseSize=0.085*Math.min(vw,vh);
const env=clamp(5*q,0,1)*clamp(6*(1-q),0,1);
for(let si=0;si<stormPieces.length;si++){
const sp=stormPieces[si];
const s=clamp((q-0.45*sp.ph)/0.55,0,1);
if(s<=0||s>=1)sp.el.style.opacity='0';
else{
const radius=(0.06+Math.pow(s,1.5)*0.95)*R;
const px=vw*0.5+Math.cos(sp.angle)*radius,py=vh*0.5+Math.sin(sp.angle)*radius*0.8;
sp.el.style.width=`${baseSize}px`;
sp.el.style.transform=`translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(${(0.2+1.7*s)*sp.size}) rotate(${sp.spin*s}deg)`;
sp.el.style.opacity=String(Math.sin(Math.PI*s)*env);
}
}
},
onLeave(edgeQ){
scrollState.stormQ=edgeQ;
setInsideFade(uiFadeCurve(edgeQ));
hideStormLayer();
}
});
dir.scene({
id:'inside-shop-clip',
startPx:()=>layoutCache.insideTop+0.72*layoutCache.inScrollRange,
endPx:()=>layoutCache.shopTop,
onEnter(){if(QUALITY.handoffs&&!reducedMotion)scrollState.clipActive=true;},
onUpdate(cp){
if(!QUALITY.handoffs||!QUALITY.scrollDirector||reducedMotion){hideShopClip();return;}
const sc=clipScaleCurve(cp),op=clipOpCurve(cp);
scrollState.clipScale=sc;
scrollState.clipOp=op;
scrollState.clipActive=op>0.005&&cp>0&&cp<1;
syncShopClipVisual();
},
onLeave:hideShopClip
});
dir.scene({
id:'handoff-inside-shop',
startPx:()=>layoutCache.shopTop-1.15*vh,
endPx:()=>layoutCache.shopTop+0.08*vh,
onUpdate(p3){
scrollState.p3=p3;
if(p3>=0.16&&!shopSec.classList.contains('head-in'))shopSec.classList.add('head-in');
else if(p3<0.04&&QUALITY.handoffs&&!reducedMotion&&shopSec.classList.contains('head-in'))shopSec.classList.remove('head-in');
if(p3>0.2143&&!shopSec.classList.contains('in'))shopSec.classList.add('in');
if(vw<820&&!shopAutoScrolled&&p3>0){
shopAutoScrolled=true;
cardsEl.scrollTo({left:layoutCache.cardScrollLefts?layoutCache.cardScrollLefts[activeFlav]:0,behavior:reducedMotion?'auto':'smooth'});
}
}
});
dir.scene({id:'shop-cards',startPx:()=>layoutCache.shopTop-0.95*vh,endPx:()=>layoutCache.shopTop,onUpdate:scrubShopCards});
dir.scene({
id:'range-reveal',
startPx:()=>layoutCache.rangeTop-0.96*vh,
endPx:()=>layoutCache.rangeTop+0.04*vh,
onEnter:()=>{if(rangeSec)rangeSec.classList.add('in');},
onUpdate:(rp)=>{
if(rp>0&&rangeSec&&!rangeSec.classList.contains('in'))rangeSec.classList.add('in');
if(!rangeMainEl)return;
if(!QUALITY.sectionDirectors||!QUALITY.scrollDirector||reducedMotion||rp<=0||rp>=0.88){
rangeMainEl.style.transform='';
rangeMainEl.style.opacity='';
return;
}
const e=MOTION.easeOut(smooth(rp,0,0.88));
rangeMainEl.style.transform=`translate3d(0, ${((1-e)*32).toFixed(2)}px, 0)`;
rangeMainEl.style.opacity=clamp(e*1.35,0,1).toFixed(3);
}
});
dir.scene({
id:'proof-table',
startPx:()=>layoutCache.proofTop-0.92*vh,
endPx:()=>layoutCache.proofTop+0.14*vh,
onEnter:triggerProofCounters,
onUpdate(tp){
if(tp>0.05)triggerProofCounters();
scrubProofTable(tp);
if(proofBitEls.length&&QUALITY.sectionDirectors&&QUALITY.scrollDirector&&!reducedMotion){
const shift=(0.5-tp)*26;
for(let i=0;i<proofBitEls.length;i++){
const depth=i%3===0?1.15:i%2===0?-0.75:0.65;
proofBitEls[i].style.setProperty('--pby',`${(shift*depth).toFixed(2)}px`);
}
}
}
});
dir.scene({id:'proof-reviews',startPx:()=>layoutCache.reviewsTop-1.05*vh,endPx:()=>layoutCache.reviewsBot+0.1*vh,onUpdate:scrubReviewColumns});
dir.scene({id:'craft-pin-scroll',startPx:()=>layoutCache.craftTop,endPx:()=>layoutCache.craftBot-vh,onUpdate:scrubCraftSection});
dir.scene({id:'footer-reveal',startPx:()=>layoutCache.shopTop,endPx:()=>layoutCache.wsBottom+Math.max(1,layoutCache.footH)-vh,onUpdate:updFoot,onLeave:updFoot});
dir.scene({id:'velocity-accents',startPx:()=>-1,endPx:()=>layoutCache.maxScroll+1,onUpdate:updVel,onLeave:updVel});
scrollDirector=dir;
}
function updateHeroHandoff(p1){
if(!flavorsBleedEl||!ringsEl)return;
if(!QUALITY.handoffs||!QUALITY.scrollDirector||reducedMotion){
flavorsBleedEl.style.opacity='0';
flavorsBleedEl.style.willChange='';
if(heroEntered&&!heroRingAnim){
ringsEl.style.opacity=p1>=0.85?'0':'1';
ringsEl.style.transform='scale(1)';
ringsEl.style.willChange='';
}
return;
}
if(p1<=0.001){
flavorsBleedEl.style.opacity='0';
flavorsBleedEl.style.willChange='';
if(heroEntered&&!heroRingAnim){
ringsEl.style.opacity='1';
ringsEl.style.transform='scale(1)';
ringsEl.style.willChange='';
}
return;
}
if(heroRingAnim){
heroRingAnim.cancel();
heroRingAnim=null;
}
const rOp=ringsFadeCurve(p1);
const rScale=lerp(1,1.24,MOTION.easeInOut(p1));
const bOp=bleedCurve(p1);
ringsEl.style.opacity=rOp.toFixed(3);
ringsEl.style.transform=`scale(${rScale.toFixed(4)})`;
ringsEl.style.willChange=(rOp>0.01&&rOp<0.99)?'transform, opacity':'';
flavorsBleedEl.style.opacity=bOp.toFixed(3);
flavorsBleedEl.style.willChange=(bOp>0.01&&bOp<0.99)?'opacity':'';
}
function hideShopClip(){
scrollState.clipActive=false;
scrollState.clipScale=0;
scrollState.clipOp=0;
if(!shopClipEl||!shopClipDiscEl)return;
if(shopClipEl.style.visibility!=='hidden'){
shopClipEl.style.visibility='hidden';
shopClipEl.style.opacity='0';
shopClipEl.style.willChange='';
shopClipDiscEl.style.willChange='';
}
}
function syncShopClipVisual(){
if(!shopClipEl||!shopClipDiscEl)return;
if(!scrollState.clipActive||scrollState.clipOp<=0.005){
hideShopClip();
return;
}
if(shopClipEl.style.visibility!=='visible'){
shopClipEl.style.visibility='visible';
shopClipEl.style.willChange='opacity';
shopClipDiscEl.style.willChange='transform';
}
shopClipEl.style.opacity=scrollState.clipOp.toFixed(3);
const cx=scrollState.barScreenX||layoutCache.inBarX;
const cy=scrollState.barScreenY||(layoutCache.inBarRelY+scrollState.pinY);
shopClipDiscEl.style.transform=`translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scrollState.clipScale.toFixed(4)})`;
}
function resetHandoffs(){
updateHeroHandoff(scrollState.p1);
hideShopClip();
if(!QUALITY.handoffs||!QUALITY.scrollDirector||reducedMotion){
if(scrollState.p3>=0.16&&!shopSec.classList.contains('head-in')){
shopSec.classList.add('head-in');
}
}
}
function syncScrollFallback(sy){
const inTop=layoutCache.insideTop-sy;
const inBot=inTop+layoutCache.insideH;
scrollState.p1=inTop<=vh*0.5?1:0;
scrollState.p3=(layoutCache.shopTop-sy)<=vh*0.5?1:0;
scrollState.insideP=inTop<=0?(inBot<=vh?1:clamp(-inTop/layoutCache.inScrollRange,0,1)):0;
scrollState.stormQ=0;
hideStormLayer();
resetHandoffs();
resetSectionDirectors();
resetVelocityAccents();
if(inBot>0&&inTop<vh){
const pinY=calcInsidePinY(inTop);
scrollState.pinY=pinY;
inFrontEl.style.visibility='visible';
inFrontEl.style.transform=`translate3d(0, ${pinY}px, 0)`;
setInsideFade(1);
const newStep=clamp(Math.floor((Math.min(scrollState.insideP,0.7599)+1e-6)/0.19),0,3);
if(newStep!==currentStep)setInsideStep(newStep);
}else{
scrollState.pinY=0;
inFrontEl.style.visibility='hidden';
}
if(layoutCache.shopTop-sy<vh*0.85){
if(!shopSec.classList.contains('head-in'))shopSec.classList.add('head-in');
if(!shopSec.classList.contains('in'))shopSec.classList.add('in');
}
updateInsideDots(scrollState.insideP);
resetInsideUI();
}
function updateInsideDots(p){
const dotFillP=clamp(p/0.76,0,1);
if(inDotsFillEl)inDotsFillEl.style.transform=`scaleY(${dotFillP.toFixed(4)})`;
for(let di=0;di<inDotEls.length;di++){
inDotEls[di].classList.toggle('active',di===currentStep);
}
}
function resetInsideUI(){
for(let li=0;li<inHeadLineEls.length;li++)clearMotion(inHeadLineEls[li]);
inCapEl.style.transform='';
inNumEl.style.transform='';
}
function scrubInsideUI(p,p1){
updateInsideDots(p);
if(!QUALITY.insideDirector||!QUALITY.scrollDirector||reducedMotion){
resetInsideUI();
return;
}
inHeadEl.style.opacity='1';
inNumEl.style.opacity='1';
inCapEl.style.opacity='1';
const stepIdx=clamp(Math.floor((Math.min(p,0.7599)+1e-6)/0.19),0,3);
const u=clamp((p-stepIdx*0.19)/0.19,0,1);
const exitRaw=stepIdx<3?smooth(u,0.80,0.96):0;
const exitEase=MOTION.easeInOut(exitRaw);
let capVis=1;
let capY=0;
for(let li=0;li<inHeadLineEls.length;li++){
const lineEl=inHeadLineEls[li];
const stag=li*0.05;
const enterRaw=stepIdx===0
?smooth(p1,0.28+stag,0.92+stag*0.4)
:smooth(u,0.02+stag,0.28+stag);
const enterEase=MOTION.easeOut(enterRaw);
const yPct=(1-enterEase)*105-exitEase*105;
const trackScale=1+(1-enterEase)*0.045+exitEase*0.03;
const op=clamp(enterEase*1.15,0,1)*(1-exitEase);
lineEl.style.transform=`translate3d(0, ${yPct.toFixed(2)}%, 0) scaleX(${trackScale.toFixed(4)})`;
lineEl.style.opacity=op.toFixed(3);
lineEl.style.willChange=(op>0.01&&op<0.99)?'transform, opacity':'';
if(li===0){
capVis=op;
capY=(1-enterEase)*14-exitEase*12;
}
}
inCapEl.style.transform=`translate3d(0, ${capY.toFixed(2)}px, 0)`;
inCapEl.style.opacity=capVis.toFixed(3);
}
function scrubShopCards(sp){
if(!cardEls.length)return;
const active=QUALITY.sectionDirectors&&QUALITY.scrollDirector&&!reducedMotion;
if(!active||sp>=0.999){
for(let i=0;i<cardEls.length;i++){
if(!cardHovering[i])clearMotion(cardEls[i]);
else cardEls[i].style.willChange='';
}
return;
}
for(let i=0;i<cardEls.length;i++){
if(cardHovering[i])continue;
const card=cardEls[i];
const localP=smooth(sp,i*0.09,0.56+i*0.09);
const settle=cardSettleCurve(localP);
const yPx=(1-settle)*64;
const rxDeg=(1-MOTION.easeOut(localP))*18;
const op=clamp(localP*1.45,0,1);
card.style.opacity=op.toFixed(3);
card.style.transform=`translate3d(0, ${yPx.toFixed(2)}px, 0) rotateX(${rxDeg.toFixed(2)}deg)`;
card.style.willChange=(localP>0.005&&localP<0.995)?'transform, opacity':'';
}
}
function renderProofStats(frac){
for(let i=0;i<proofStatEls.length;i++){
const el=proofStatEls[i];
const targetVal=Number(el.dataset.countTo||0)*frac;
const dec=Number(el.dataset.countDec||0);
el.textContent=`${dec?targetVal.toFixed(dec):String(Math.round(targetVal))}${el.dataset.countSfx||''}`;
}
}
function triggerProofCounters(){
if(proofCounted)return;
proofCounted=true;
if(!QUALITY.sectionDirectors||!QUALITY.scrollDirector||reducedMotion){
proofCountActive=false;
renderProofStats(1);
return;
}
proofCountStart=performance.now();
proofCountActive=true;
updateProofCounters(proofCountStart);
}
function updateProofCounters(now){
if(!proofCountActive)return;
const t=clamp((now-proofCountStart)/MOTION.dur.slow,0,1);
renderProofStats(MOTION.easeOut(t));
if(t>=1){
proofCountActive=false;
renderProofStats(1);
}
}
function scrubProofTable(tp){
if(!cmpRowEls.length)return;
const active=QUALITY.sectionDirectors&&QUALITY.scrollDirector&&!reducedMotion;
if(!active||tp>=0.999){
for(let i=0;i<cmpRowEls.length;i++)clearMotion(cmpRowEls[i]);
return;
}
for(let i=0;i<cmpRowEls.length;i++){
const row=cmpRowEls[i];
const rp=smooth(tp,i*0.13,0.38+i*0.13);
const e=MOTION.easeOut(rp);
const xPx=(1-e)*-18;
const yPx=(1-e)*12;
row.style.opacity=e.toFixed(3);
row.style.transform=`translate3d(${xPx.toFixed(2)}px, ${yPx.toFixed(2)}px, 0)`;
row.style.willChange=(rp>0.005&&rp<0.995)?'transform, opacity':'';
}
}
function scrubReviewColumns(rp){
if(!revCardEls.length)return;
const active=QUALITY.sectionDirectors&&QUALITY.scrollDirector&&!reducedMotion&&vw>=820;
if(!active||rp<=0||rp>=1){
for(let i=0;i<revCardEls.length;i++){
revCardEls[i].style.setProperty('--rdy','0px');
revCardEls[i].style.willChange='';
}
return;
}
const colSpeeds=[-0.06,0,0.06];
const centerOffset=0.5-rp;
const baseTravel=360;
for(let i=0;i<revCardEls.length;i++){
const card=revCardEls[i];
const dy=centerOffset*baseTravel*colSpeeds[i%3];
card.style.setProperty('--rdy',`${dy.toFixed(2)}px`);
card.style.willChange='transform';
}
}
function selectProofPillar(idx){
proofPillarIdx=clamp(idx,0,PROOF_PILLARS.length-1);
for(let i=0;i<proofPillBtns.length;i++){
proofPillBtns[i].classList.toggle('active',i===proofPillarIdx);
}
const spec=PROOF_PILLARS[proofPillarIdx];
if(spec&&proofCapToastEl)proofCapToastEl.textContent=spec.kicker;
proofDirty=true;
wakeLoop();
}
function setCraftStep(nextStep,fromScroll=false){
const s=clamp(Math.round(nextStep),0,2);
craftStep=s;
for(let bi=0;bi<craftStepBtns.length;bi++){
craftStepBtns[bi].classList.toggle('active',bi===s);
}
for(let ai=0;ai<craftActEls.length;ai++){
if(craftActEls[ai])craftActEls[ai].classList.toggle('active',ai===s);
}
if(craftNumEl)craftNumEl.textContent=String(s+1).padStart(2,'0');
if(craftMetaEl)craftMetaEl.textContent=CRAFT_META[s]||CRAFT_META[0];
syncCraftVideoStep();
craftDirty=true;
wakeLoop();
if(!fromScroll){
sfx.pop(540+s*90);
if(s!==2)craftTargetRotY=0;
}
}
function scrubCraftSection(cp){
craftScrollP=cp;
const active=QUALITY.sectionDirectors&&QUALITY.scrollDirector&&!reducedMotion&&layoutCache.craftCanPin;
if(!active){
craftTargetRotY=0;
if(craftRailFillEl)craftRailFillEl.style.transform=`scaleX(${((craftStep+1)/3).toFixed(3)})`;
for(let i=0;i<craftStepFillEls.length;i++){
if(craftStepFillEls[i])craftStepFillEls[i].style.transform=`scaleX(${i<=craftStep?1:0})`;
}
for(let i=0;i<craftFrameEls.length;i++){
if(craftFrameEls[i]){
craftFrameEls[i].style.opacity='';
craftFrameEls[i].style.transform='';
}
}
if(craftNumEl)craftNumEl.style.transform='';
if(craftVideo0)craftVideo0.style.transform='';
if(craftVideo1)craftVideo1.style.transform='';
return;
}
if(craftRailFillEl)craftRailFillEl.style.transform=`scaleX(${clamp(cp,0.04,1).toFixed(4)})`;
const seg=[0.04,0.34,0.65,0.96];
for(let i=0;i<craftStepFillEls.length;i++){
if(craftStepFillEls[i])craftStepFillEls[i].style.transform=`scaleX(${smooth(cp,seg[i],seg[i+1]).toFixed(4)})`;
}
if(craftNumEl)craftNumEl.style.transform=`translate3d(0, ${((0.5-cp)*58).toFixed(2)}px, 0)`;
const t01=smooth(cp,0.24,0.42),t12=smooth(cp,0.56,0.74);
const applyCraftAct=(el,t,vis)=>{
if(!el)return;
const e=MOTION.easeInOut(t);
el.style.opacity=vis>0.004?vis.toFixed(3):'0';
el.style.transform=(t>0.005&&t<0.995)
?`translate3d(0, ${((1-e)*18).toFixed(2)}px, 0) scale(${(1.03-0.03*e).toFixed(4)})`
:'';
};
if(craftFrameEls[0]){craftFrameEls[0].style.opacity=(1-t01).toFixed(3);craftFrameEls[0].style.transform='';}
applyCraftAct(craftFrameEls[1],t01,t01*(1-t12));
applyCraftAct(craftFrameEls[2],t12,MOTION.easeInOut(t12));
if(craftVideo0&&cp<0.44)craftVideo0.style.transform=`scale(${(1.08-cp*0.18).toFixed(4)})`;
if(craftVideo1&&cp>=0.23&&cp<=0.75)craftVideo1.style.transform=`scale(${(1.08-smooth(cp,0.24,0.72)*0.08).toFixed(4)})`;
const newScrollStep=cp<0.34?0:cp<0.65?1:2;
if(newScrollStep!==lastScrollCraftStep){
lastScrollCraftStep=newScrollStep;
if(newScrollStep!==craftStep)setCraftStep(newScrollStep,true);
}
craftTargetRotY=(craftStep===2||cp>=0.54)?smooth(cp,0.58,0.94)*Math.PI*2:0;
if(t12<=0.005)craftScrollRotY=craftTargetRotY=0;
}
function splitFootWordLetters(brandStr){
if(!footWordEl)return;
const txt=String(brandStr||'STRIDE').toUpperCase();
footWordEl.textContent='';
const frag=document.createDocumentFragment();
const els=[];
for(let i=0;i<txt.length;i++){
const mask=document.createElement('span');
mask.className='fw-mask';
const chEl=document.createElement('span');
chEl.className='fw-ch';
chEl.textContent=txt[i]===' '?'\u00A0':txt[i];
mask.appendChild(chEl);
frag.appendChild(mask);
els.push(chEl);
}
footWordEl.appendChild(frag);
footLetterEls=els;
}
function scrubFooterReveal(sy){
const active=QUALITY.sectionDirectors&&QUALITY.scrollDirector&&!reducedMotion;
if(footerEl){
footerEl.classList.toggle('foot-curtain-on',Boolean(active&&layoutCache.canCurtainFoot&&sy>=layoutCache.shopTop));
}
if(!footLetterEls.length)return;
if(!active||!layoutCache.footH){
for(let i=0;i<footLetterEls.length;i++)clearMotion(footLetterEls[i]);
return;
}
const fp=smooth(sy,layoutCache.wsBottom-1.12*vh,layoutCache.wsBottom+layoutCache.footH-vh);
const count=footLetterEls.length;
const stepSpan=0.38/Math.max(1,count);
for(let i=0;i<count;i++){
const el=footLetterEls[i];
const startF=0.12+i*stepSpan;
const endF=Math.min(0.96,startF+0.44);
const lp=smooth(fp,startF,endF);
const e=MOTION.easeOut(lp);
const yPct=(1-e)*108;
const op=clamp(e*1.25,0,1);
el.style.transform=`translate3d(0, ${yPct.toFixed(2)}%, 0)`;
el.style.opacity=op.toFixed(3);
el.style.willChange=(lp>0.005&&lp<0.995)?'transform, opacity':'';
}
}
function resetSectionDirectors(){
if(shopSec)shopSec.classList.toggle('sd-cards',Boolean(QUALITY.sectionDirectors&&QUALITY.scrollDirector&&!reducedMotion));
if(craftSec&&(!QUALITY.sectionDirectors||!QUALITY.scrollDirector||reducedMotion)){
craftSec.classList.remove('craft-pinned');
}
if(footerEl)footerEl.classList.remove('foot-curtain-on');
scrubShopCards(1);
if(proofCounted){
proofCountActive=false;
renderProofStats(1);
}
scrubProofTable(1);
scrubReviewColumns(0);
craftTargetRotY=0;
scrubCraftSection(craftScrollP);
scrubFooterReveal(getScrollY());
}
function getMarqueeAnim(){
if(!marqueeAnim&&marqueeTrackEl&&marqueeTrackEl.getAnimations){
marqueeAnim=marqueeTrackEl.getAnimations()[0]||null;
}
return marqueeAnim;
}
function initVelocityAccents(){
skewBlocks.length=0;
const targets=[shopHeadEl,rangeHeadEl,proofHeadEl,proofSubEl,reviewsHeadEl,craftHeadEl,faqHeadEl,wsIntroEl];
for(let i=0;i<targets.length;i++){
const el=targets[i];
if(!el)continue;
el.classList.add('vel-skew-block');
skewBlocks.push({el,top:0,bot:0,wasSkewed:false,willChangeOn:false});
}
getMarqueeAnim();
}
function setBlockSkew(b,str){
if(str){
b.el.style.transform=str;
if(!b.willChangeOn){b.el.style.willChange='transform';b.willChangeOn=true;}
b.wasSkewed=true;
}else if(b.wasSkewed){
clearMotion(b.el,true);
b.willChangeOn=b.wasSkewed=false;
}
}
function resetVelocityAccents(){
scrollState.velDrive=0;
marqueeRate=1;
scrollState.marqueeRate=1;
const ma=getMarqueeAnim();
if(ma&&lastAppliedMarqueeRate!==1){
ma.playbackRate=1;
lastAppliedMarqueeRate=1;
}
velSkewDeg=0;
scrollState.textSkewDeg=0;
for(let i=0;i<skewBlocks.length;i++)setBlockSkew(skewBlocks[i],'');
foilFlexImpulse=0;
foilFlexVal=0;
foilFlexUniform.value=0;
scrollState.foilFlex=0;
}
function stepVelocityAccents(sy,vel,dt){
const velAllowed=Boolean(QUALITY.velocityAccents&&QUALITY.scrollDirector&&!reducedMotion);
const flexAllowed=Boolean(QUALITY.flex&&QUALITY.velocityAccents&&!reducedMotion);
if(
((!velAllowed&&!flexAllowed)||(velAllowed&&flexAllowed&&Math.abs(vel)<0.04))&&
marqueeRate===1&&lastAppliedMarqueeRate===1&&
velSkewDeg===0&&foilFlexVal===0&&foilFlexImpulse===0
){
return;
}
if(!velAllowed){
marqueeRate=1;
velSkewDeg=0;
}else{
const targetRate=1+clamp(Math.abs(vel)*0.045,0,2.8);
const marqTau=targetRate>marqueeRate?110:380;
marqueeRate+=(targetRate-marqueeRate)*dampAlpha(marqTau,dt);
if(Math.abs(marqueeRate-1)<0.004&&targetRate===1)marqueeRate=1;
const skewGain=vw<820?0.032:0.04;
const skewCap=vw<820?1.5:2.0;
const targetSkew=clamp(vel*skewGain,-skewCap,skewCap);
const skewTau=Math.abs(targetSkew)>Math.abs(velSkewDeg)?95:150;
velSkewDeg+=(targetSkew-velSkewDeg)*dampAlpha(skewTau,dt);
if(Math.abs(velSkewDeg)<0.004&&targetSkew===0)velSkewDeg=0;
}
scrollState.marqueeRate=marqueeRate;
const ma=getMarqueeAnim();
if(ma&&(Math.abs(marqueeRate-lastAppliedMarqueeRate)>0.003||(marqueeRate===1&&lastAppliedMarqueeRate!==1))){
ma.playbackRate=marqueeRate;
lastAppliedMarqueeRate=marqueeRate;
}
scrollState.textSkewDeg=velSkewDeg;
const hasSkew=Math.abs(velSkewDeg)>0.008;
const skewStr=hasSkew?`skewY(${velSkewDeg.toFixed(3)}deg)`:'';
for(let i=0;i<skewBlocks.length;i++){
const b=skewBlocks[i];
setBlockSkew(b,hasSkew&&b.bot>=sy-140&&b.top<=sy+vh+140?skewStr:'');
}
if(!flexAllowed){
foilFlexImpulse=0;
foilFlexVal=0;
}else{
foilFlexImpulse*=(1-dampAlpha(180,dt));
if(Math.abs(foilFlexImpulse)<0.0005)foilFlexImpulse=0;
const macroAtten=lerp(0.35,1.0,clamp((insideCam.dist-0.4)/0.55,0,1));
const targetFlex=clamp(clamp(vel*0.0022,-0.14,0.14)*macroAtten+foilFlexImpulse,-0.14,0.14);
const flexTau=Math.abs(targetFlex)>Math.abs(foilFlexVal)?90:170;
foilFlexVal+=(targetFlex-foilFlexVal)*dampAlpha(flexTau,dt);
if(Math.abs(foilFlexVal)<0.0004&&targetFlex===0)foilFlexVal=0;
}
foilFlexUniform.value=foilFlexVal;
scrollState.foilFlex=foilFlexVal;
}
function updatePillHighlight(){
if(!pillHi)return;
let r=null;
for(let i=0;i<navPillRects.length;i++){
if(navPillRects[i].sec===currentNavSec){
r=navPillRects[i];
break;
}
}
if(!r){
const active=navPill.querySelector('a.active');
if(!active)return;
r={left:active.offsetLeft,width:active.offsetWidth};
}
pillHi.style.transform=`translate3d(${r.left.toFixed(1)}px, 0, 0) scaleX(${(r.width/Math.max(1,pillBaseW)).toFixed(4)})`;
}
function updateNavState(sy){
const cutoffY=sy+vh*0.35;
let activeSec='flavors';
if(cutoffY>=layoutCache.rangeTop)activeSec='range';
else if(cutoffY>=layoutCache.shopTop)activeSec='shop';
else if(cutoffY>=layoutCache.insideTop)activeSec='inside';
if(activeSec!==currentNavSec){
currentNavSec=activeSec;
navLinks.forEach((a)=>a.classList.toggle('active',a.dataset.sec===activeSec));
updatePillHighlight();
}
const navY=sy+47;
const inCraft=navY>=layoutCache.craftTop&&navY<layoutCache.craftBot;
const inRange=navY>=layoutCache.rangeTop&&navY<layoutCache.proofTop;
const inFoot=navY>=layoutCache.footTop;
const onDark=inRange||inCraft||inFoot;
const onLight=!onDark&&navY>=layoutCache.shopTop;
navEl.classList.toggle('light',onLight);
navEl.classList.toggle('dark',onDark);
}
function setInsideStep(newStep){
if(newStep===currentStep)return;
currentStep=newStep;
inIcoBtns.forEach((b,i)=>b.classList.toggle('active',i===newStep));
for(let di=0;di<inDotEls.length;di++){
inDotEls[di].classList.toggle('active',di===newStep);
}
const st=STEPS[newStep];
const halfTurns=clamp(Math.abs(st.ry-flipRy)/180,0.4,2);
const dur=reducedMotion?0:MOTION.dur.med*halfTurns;
flipFromRy=flipRy;
flipToRy=st.ry;
flipStart=performance.now();
flipDur=dur;
const inTopNow=layoutCache.insideTop-getScrollY();
if(inTopNow<=vh*0.5&&inTopNow+layoutCache.insideH>=vh*0.5){
sfx.foil();
}
const s4=newStep===3?step4HeadHTML(activeFlav):{html:st.head,isLong:false};
setInHeadHTML(s4.html,s4.isLong);
inNumEl.textContent=st.num;
inCapEl.innerHTML=st.cap;
if(QUALITY.scrollDirector&&QUALITY.insideDirector&&!reducedMotion){
scrubInsideUI(scrollState.insideP,scrollState.p1);
}else{
resetInsideUI();
}
}
function syncCraftVideoStep(){
craftStage.classList.remove('step-0','step-1','step-2');
craftStage.classList.add(`step-${craftStep}`);
const vids=[craftVideo0,craftVideo1];
vids.forEach((v,vi)=>{
if(!v)return;
if(vi===craftStep&&craftInView){
if(v.preload!=='auto')v.preload='auto';
try{
if(vi===1&&v.currentTime<0.2)v.currentTime=0.0;
const p=v.play();
if(p&&p.catch)p.catch(()=>{});
}catch{}
}else{
try{v.pause();}catch{}
}
});
}
function renderQuizStep(){
if(quizStep>=QUIZ_QUESTIONS.length){
let bestIdx=1;
let bestScore=-1;
quizScores.forEach((s,i)=>{
if(s>bestScore){bestScore=s;bestIdx=i;}
});
const f=FLAVOURS[bestIdx];
quizKicker.textContent='Flavour Finder \u00B7 Your Personalized Match';
quizTitle.textContent=f.name.toUpperCase();
const safeName=escapeHtml(f.name);
const safeIng=escapeHtml(f.ingredients);
quizBody.innerHTML=`<div class="quiz-res-card" style="background: ${f.color};"><div class="quiz-res-spr spr" id="quizMatchSpr"></div><div><div class="mono" style="font-size: 10.5px; text-transform: uppercase; opacity: 0.75;">12G PROTEIN &middot; 6G FIBRE &middot; 210 KCAL</div><div style="font-weight: 800; font-size: 18px; margin-top: 3px;">${safeName}</div><p style="font-size: 12.5px; line-height: 1.45; margin-top: 4px; opacity: 0.85;">${safeIng}</p></div></div><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px;"><button type="button" class="dm-btn" style="background: var(--ink); color: #fff;" id="quizInspectBtn">Inspect in 3D</button><button type="button" class="dm-btn" style="background: #fff; color: var(--ink); border: 1.5px solid var(--ink);" id="quizHeroBtn">Load Into Hero</button></div><button type="button" class="cd-checkout" style="margin-top: 10px;" id="quizAddBtn">Add ${safeName} to Cart &mdash; $2.99</button><button type="button" id="quizRetakeBtn" style="margin: 10px auto 0; display: block; font-size: 12px; opacity: 0.65; text-decoration: underline;">Retake Quiz</button>`;
applySpr(byId('quizMatchSpr'),f.box,4);
onId('quizInspectBtn',()=>{closeAllModals();openInspector(bestIdx,true);});
onId('quizHeroBtn',()=>{
closeAllModals();
enterHero(true);
smoothScrollTo(0);
const cur=Math.round(target);
const delta=mod(bestIdx-mod(cur,5)+2,5)-2;
goTo(cur+delta);
showToast(`Loaded ${f.name} into Hero 3D Arc`);
});
onId('quizAddBtn',()=>{
addToCartStore({type:'single',title:`${f.name} (50g)`,flavors:[bestIdx],pack:1,sub:false,unitPrice:2.99,qty:1},true);
openCart();
showToast(`Added ${f.name} to cart`);
});
onId('quizRetakeBtn',()=>{quizStep=0;quizScores=[0,0,0,0,0];renderQuizStep();});
return;
}
const item=QUIZ_QUESTIONS[quizStep];
quizKicker.textContent=`Flavour Finder \u00B7 Step ${quizStep+1} of ${QUIZ_QUESTIONS.length}`;
quizTitle.textContent=item.q;
quizBody.innerHTML='';
const optsWrap=mkEl('div','quiz-opts',undefined,quizBody);
item.opts.forEach((opt)=>{
const btn=mkEl('button','quiz-opt',`<span>${escapeHtml(opt.label)}</span><span class="mono" style="font-size: 11px; opacity: 0.58;">${escapeHtml(opt.sub)}</span>`,optsWrap);
btn.type='button';
btn.addEventListener('click',()=>{
opt.weights.forEach((w,fi)=>{quizScores[fi]+=w;});
sfx.pop(560+quizStep*70);
quizStep++;
renderQuizStep();
});
});
}
function initUI(){
mqReduce.addEventListener('change',(e)=>{
reducedMotion=e.matches;
if(reducedMotion){
autoOn=false;
updateAutoGlyph();
}
applyQualityTier(reducedMotion?'low':detectInitialTier(),true);
});
const bitsFrag=document.createDocumentFragment();
bitEls=HERO_BITS.map((cfg)=>{
const el=mkEl('div','bit',undefined,bitsFrag),box=BITS[cfg.bit];
el.dataset.bit=String(cfg.bit);
el.dataset.baseSize=String(cfg.size);
applySpr(el,box,0);
Object.assign(el.style,{left:`${cfg.x*100}%`,top:`${cfg.y*100}%`,rotate:`${cfg.rot}deg`,aspectRatio:`${box[2]} / ${box[3]}`});
return el;
});
bitsWrap.appendChild(bitsFrag);
setTitle(FLAVOURS[activeFlav].name,1,false);
countEl.textContent='02';
updateAutoGlyph();
onClk(autoBtn,()=>{autoOn=!autoOn;lastInteraction=performance.now();updateAutoGlyph();sfx.pop(540);});
onClk(playBtn,()=>goTo(target+1));
onClk(inUnwrapBtn,()=>openInspector(activeFlav,true));
arcEl.addEventListener('pointerdown',(e)=>{
if(e.button!==0||isScrollLocked())return;
lastInteraction=performance.now();
dragState={id:e.pointerId,startX:e.clientX,lastX:e.clientX,lastT:performance.now(),pos0:pos,v:0,moved:false};
});
window.addEventListener('pointermove',(e)=>{
if(isFinePointer&&!reducedMotion){
mouseNormX=clamp((e.clientX/Math.max(1,vw))*2-1,-1,1);
mouseNormY=clamp((e.clientY/Math.max(1,vh))*2-1,-1,1);
}
if(!dragState){
if(isFinePointer&&e.target===arcEl){
const now=performance.now();
if(now-lastHoverCheck>75){
lastHoverCheck=now;
const{u,cx,cy}=getArcMetrics();
const hitHeroBar=Math.abs(e.clientX-cx)<280*u&&Math.abs(e.clientY-cy)<235*u;
arcEl.classList.toggle('over-bar',hitHeroBar);
}
}
return;
}
if(e.pointerId!==dragState.id)return;
const now=performance.now();
lastInteraction=now;
const dx=e.clientX-dragState.startX;
if(!dragState.moved&&Math.abs(dx)>6){
dragState.moved=true;
dragging=true;
slideTween=null;
document.body.classList.add('dragging');
try{arcEl.setPointerCapture(e.pointerId);}catch{}
}
if(dragState.moved){
const{u,spread}=getArcMetrics();
const slotPx=Math.max(40,245*u*spread);
const dt=Math.max(1,now-dragState.lastT);
dragState.v=lerp(dragState.v,-(e.clientX-dragState.lastX)/slotPx/dt,0.4);
pos=dragState.pos0-dx/slotPx;
dragState.lastX=e.clientX;
dragState.lastT=now;
}
});
window.addEventListener('pointerup',(e)=>endDrag(e,false));
window.addEventListener('pointercancel',(e)=>endDrag(e,true));
window.addEventListener('keydown',(e)=>{
if(e.key==='Escape'){
closeAllModals();
}
if(isScrollLocked())return;
if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
const sy=getScrollY();
if(sy+vh*0.5<=layoutCache.flavorsTop+layoutCache.flavorsH){
e.preventDefault();
goTo(target+(e.key==='ArrowRight'?1:-1));
}
}
});
}
function initDeferredUI(phase=-1){
if(phase<=0&&deferredPhase<1){
deferredPhase=1;
basketBtn.addEventListener('click',openCart);
onId('closeCart',closeAllModals);
backdropEl.addEventListener('click',closeAllModals);
onId('applyHint',()=>applyPromoCode('FIRST15'));
onId('applyPromo',()=>{
const code=promoInput.value.trim().toUpperCase().slice(0,24);
if(VALID_PROMO_CODES.has(code))applyPromoCode(code);
else showToast('Try code FIRST15 for 15% off');
});
checkoutBtn.addEventListener('click',()=>{
if(cartItems.length===0)return;
checkoutNoticeOpen=true;
sfx.pop(520);
renderCartDrawer();
});
loadCartState();
syncBadge(false);
renderCartDrawer();
const stormRng=mulberry32(20261116);
stormPieces=[];
const stormFrag=document.createDocumentFragment();
for(let i=0;i<20;i++){
const el=mkEl('div','st-piece',undefined,stormFrag);
const primary=stormRng()<0.7,fixedBit=Math.floor(stormRng()*5);
applySpr(el,BITS[primary?FLAVOURS[activeFlav].bit:fixedBit],0);
stormPieces.push({
el,primary,fixedBit,
angle:(i/20)*Math.PI*2+(stormRng()-0.5)*0.42,
ph:i/20+stormRng()*0.03,
spin:(stormRng()<0.5?-1:1)*(240+stormRng()*120),
size:0.7+stormRng()*0.7
});
}
stormEl.appendChild(stormFrag);
syncStormBits();
const cardTiltStr=(idx,down)=>`translateY(-8px) rotateX(${(-cardTilts[idx].y*12).toFixed(2)}deg) rotateY(${(cardTilts[idx].x*12).toFixed(2)}deg)${down?' scale(0.97)':''}`;
const cardsFrag=document.createDocumentFragment();
let activeCardDown=null;
FLAVOURS.forEach((f,i)=>{
const card=mkEl('div','card'+(i===activeFlav?' live':''),undefined,cardsFrag);
Object.assign(card.style,{background:f.color,transitionDelay:`${80*i}ms, ${80*i}ms, 0s, 0s`});
mkEl('div','card-name disp',f.lines.join('<br>'),card);
const pk=mkEl('div','pk',undefined,card);
applySpr(pk,f.box,4);
const inspBtn=mkEl('button','insp-trigger',undefined,card);
inspBtn.type='button';
inspBtn.textContent='Quick View 3D';
inspBtn.setAttribute('aria-label',`Quick view ${f.name} in 3D`);
inspBtn.addEventListener('click',(e)=>{e.stopPropagation();openInspector(i,true);});
const add=mkEl('button','add',svgIco('M12 5v14M5 12h14',2.6),card);
add.type='button';
add.setAttribute('aria-label',`Add a bag of ${f.name} to the cart`);
cardEls.push(card);
cardPkEls.push(pk);
let cardDown=false;
bindHoverTilt(card,(nx,ny,e)=>{
cardHovering[i]=true;
if(e.target.closest('button')){card.style.transform='translateY(-8px)';cardTilts[i]={x:0,y:0};return;}
cardTilts[i]={x:nx*0.5,y:ny*0.5};
card.style.transform=cardTiltStr(i,cardDown);
},()=>{
cardHovering[i]=cardDown=false;
cardTilts[i]={x:0,y:0};
card.style.transform='';
},true);
card.addEventListener('pointerdown',(e)=>{
if(e.target.closest('button'))return;
cardDown=true;
activeCardDown={i,card,clear:()=>{cardDown=false;}};
card.style.transform=!isFinePointer?'scale(0.97)':cardTiltStr(i,true);
});
card.addEventListener('click',(e)=>{
if(e.target.closest('button'))return;
sfx.pop(580);
if(i===activeFlav&&document.body.classList.contains('gl')){
pokeStart=performance.now();
if(QUALITY.flex&&!reducedMotion)foilFlexImpulse=0.085;
}else if(!reducedMotion){
pk.animate(
[
{transform:'translateX(-50%) translateZ(30px) scale(1, 1)',offset:0},
{transform:'translateX(-50%) translateZ(30px) scale(1.06, 0.93)',offset:0.3},
{transform:'translateX(-50%) translateZ(30px) scale(0.97, 1.04)',offset:0.6},
{transform:'translateX(-50%) translateZ(30px) scale(1, 1)',offset:1}
],
{duration:MOTION.dur.med,easing:MOTION.cssEase.snap}
);
}
});
add.addEventListener('click',(e)=>{
e.stopPropagation();
sfx.pop(620);
const label=shopPack===1?'(50g)':`${shopPack}-Pack`,r=pk.getBoundingClientRect();
addToCartStore({type:shopPack===1?'single':`pack${shopPack}`,title:`${f.name} ${label}`,flavors:[i],pack:shopPack,sub:false,unitPrice:shopPrice,qty:1},true);
if(r.width>0&&r.height>0)flyVirtualToCart([{left:r.left,top:r.top,width:r.width,height:r.height,flav:i}]);
});
});
cardsEl.appendChild(cardsFrag);
window.addEventListener('pointerup',()=>{
if(!activeCardDown)return;
const{i,card,clear}=activeCardDown;
activeCardDown=null;
clear();
card.style.transform=(!isFinePointer||(!cardTilts[i].x&&!cardTilts[i].y))?'':cardTiltStr(i,false);
});
thumbBtns.length=0;
const slotsFrag=document.createDocumentFragment();
for(let i=0;i<3;i++){
const slot=mkEl('div','slot',
`<button type="button" class="slot-add-btn" aria-label="Add flavour to slot ${i+1}">`+
`<span class="slot-plus-ring" aria-hidden="true">${svgIco('M12 5v14M5 12h14',2.2)}</span>`+
`<span class="slot-add-lbl">Add Flavor</span></button><div class="slot-badge-bar"><span class="slot-num">${i+1}</span>`+
`<span class="slot-check" aria-hidden="true">${svgIco('M5 13l4 4L19 7',2.8)}</span></div>`,slotsFrag);
slot.dataset.slot=String(i);
slot.querySelector('.slot-add-btn').addEventListener('click',()=>{
if(packSlots[i]!==null)return;
const pick=mod(shelfFocusIdx,FLAVOURS.length);
setPackSlot(i,pick,true,thumbBtns[pick]);
});
const xBtn=mkEl('button','slot-x',svgIco('M6 6l12 12M18 6L6 18'),slot.querySelector('.slot-badge-bar'));
xBtn.type='button';
xBtn.setAttribute('aria-label',`Remove bar ${i+1}`);
xBtn.addEventListener('click',()=>{
if(packSlots[i]===null)return;
cancelPackSlotAnim(i);
packSlots[i]=null;
packLanded[i]=false;
sfx.pop(390);
renderPack(true);
});
slotEls.push(slot);
}
slotsEl.appendChild(slotsFrag);
const thumbsFrag=document.createDocumentFragment();
FLAVOURS.forEach((f,i)=>{
const thumb=mkEl('button','thumb',undefined,thumbsFrag);
thumb.type='button';
thumb.style.setProperty('--tc',f.color);
thumb.setAttribute('aria-label',`Add ${f.name} to 3-pack`);
const cnt=mkEl('div','thumb-count',undefined,thumb);
const box=mkEl('div','thumb-box',undefined,thumb);
applySpr(mkEl('div','thumb-bar',undefined,box),f.box,4);
mkEl('div','thumb-name',undefined,thumb).textContent=f.name;
thumbCountEls.push(cnt);
thumbBtns.push(thumb);
thumb.addEventListener('click',()=>{
const emptyIdx=packSlots.indexOf(null);
if(emptyIdx===-1){showToast('Pack is full \u2014 remove a slot to swap');return;}
setPackSlot(emptyIdx,i,true,thumb);
});
});
thumbsEl.appendChild(thumbsFrag);
setPackSlot(0,activeFlav,false);
packDropTimers[0]=0;
if(proofBitsEl){
const proofBitCfgs=[
[1,'25%','56%','62px','-16deg'],[3,'70%','60%','62px','20deg'],
[0,'32%','22%','46px','-26deg'],[2,'84%','34%','54px','18deg'],
[4,'31%','71%','52px','10deg'],[1,'85%','68%','46px','-18deg']
];
const pbFrag=document.createDocumentFragment();
proofBitEls=proofBitCfgs.map(([bit,x,y,w,rot])=>{
const el=mkEl('div','pbit',undefined,pbFrag),box=BITS[bit];
applySpr(el,box,0);
Object.assign(el.style,{left:x,top:y,width:w,aspectRatio:`${box[2]} / ${box[3]}`});
el.style.setProperty('--pbr',rot);
return el;
});
proofBitsEl.appendChild(pbFrag);
}
const faqFrag=document.createDocumentFragment();
FAQS.forEach(([q,a],idx)=>{
const item=mkEl('div','faq-item'+(idx===0?' open':''),`<button type="button" class="faq-q"><span>${q}</span><span class="faq-plus">+</span></button><div class="faq-a-wrap"><div class="faq-a"><p>${a}</p></div></div>`,faqFrag);
item.querySelector('.faq-q').addEventListener('click',()=>{
item.classList.toggle('open');
setTimeout(()=>updateLayoutCache(),320);
});
});
faqList.appendChild(faqFrag);
const dotsFrag=document.createDocumentFragment();
FLAVOURS.forEach((f,i)=>{
const dot=mkEl('button','insp-dot',undefined,dotsFrag);
dot.type='button';
dot.style.background=f.color;
dot.setAttribute('aria-label',f.name);
dot.addEventListener('click',()=>setInspectorFlavour(i));
});
inspDots.appendChild(dotsFrag);
splitFootWordLetters(getBrandName());
}
if(phase===0||deferredPhase>=2)return;
deferredPhase=2;
sfxBtn.addEventListener('click',()=>{
soundOn=!soundOn;
sfxBtn.setAttribute('aria-pressed',soundOn?'true':'false');
sfxBtn.classList.toggle('muted',!soundOn);
const waves=sfxBtn.querySelector('.sfx-wave');
if(waves)waves.style.display=soundOn?'inline':'none';
if(soundOn){
unlockAudio();
ensureAudio();
sfx.pop(660);
showToast('3D Sound FX Enabled');
}else{
showToast('Sound FX Muted');
}
});
bindToggleGroup('#shopPackSeg button',(btn)=>{
shopPack=Number(btn.dataset.spack);
shopPrice=Number(btn.dataset.sprice);
sfx.pop(640);
});
buyBtn.addEventListener('click',()=>{
if(buyBusy||packSlots.includes(null))return;
buyBusy=true;
finishPendingPackTransitions();
const chosen=packSlots.slice();
const rects=getPackSlotScreenRects();
sfx.pop(680);
flyVirtualToCart(rects);
addToCartStore({type:'pack3',title:'Custom 3-Pack',flavors:chosen,pack:3,sub:false,unitPrice:7.48,qty:1},true);
setTimeout(()=>{
for(let i=0;i<3;i++){
cancelPackSlotAnim(i);
packSlots[i]=null;
packLanded[i]=false;
}
buyBtn.classList.add('added');
buyBtn.disabled=true;
buyLbl.textContent='Added to cart';
renderPack(true);
setTimeout(()=>{
buyBtn.classList.remove('added');
buyBusy=false;
renderPack(true);
},1600);
},380);
});
cardScrollOffsetX=cardsEl.scrollLeft||0;
cardsEl.addEventListener('scroll',()=>{cardScrollOffsetX=cardsEl.scrollLeft||0;},{passive:true});
qsAll('a[href^="#"]').forEach((a)=>{
a.addEventListener('click',(e)=>{
const href=a.getAttribute('href');
if(!href||href.length<2)return;
e.preventDefault();
if(href==='#flavors')smoothScrollTo(0);
else scrollToSection(href.slice(1));
});
});
inIcoBtns.forEach((btn)=>{
btn.addEventListener('click',()=>{
const idx=Number(btn.dataset.step);
smoothScrollTo(layoutCache.insideTop+(idx+0.5)*0.19*layoutCache.inScrollRange);
});
});
bindHoverTilt(glowEl,(x,y)=>{packMouseX=x;packMouseY=y;});
packToolbarBtns.forEach((btn)=>{
btn.addEventListener('click',()=>{
setPackViewMode(btn.dataset.pview);
sfx.pop(560);
});
});
const stepShelfFocus=(dir)=>{
shelfFocusIdx=mod(shelfFocusIdx+dir,FLAVOURS.length);
pulseGlow(FLAVOURS[shelfFocusIdx].color);
if(thumbBtns[shelfFocusIdx])thumbBtns[shelfFocusIdx].focus({preventScroll:true});
sfx.pop(dir>0?590:510);
};
onClk(shelfPrevBtn,()=>stepShelfFocus(-1));
onClk(shelfNextBtn,()=>stepShelfFocus(1));
onClk(packEditBtn,()=>{
for(let i=0;i<3;i++){
cancelPackSlotAnim(i);
packSlots[i]=null;
packLanded[i]=false;
}
packSlots[0]=activeFlav;
packLanded[0]=true;
packDropTimers[0]=performance.now();
packPadPulseT[0]=performance.now();
packBoxImpactT=performance.now();
pulseGlow(FLAVOURS[activeFlav].color);
sfx.pop(420);
renderPack(true);
showToast('Reset pack to 1 starter bar');
});
bindStageDrag(packCanvas,()=>{
packAutoSpin=false;
for(let i=0;i<packToolbarBtns.length;i++)packToolbarBtns[i].classList.remove('active');
packDragState=true;
packDirty=true;
},(dx,dy)=>{
packTargetRotY+=dx*0.012;
packTargetRotX=clamp(packTargetRotX+dy*0.008,-0.35,0.78);
packDirty=true;
},()=>{packDragState=null;});
bindHoverTilt(proofStageEl,(x,y)=>{proofMouseX=x;proofMouseY=y;proofDirty=true;});
proofPillBtns.forEach((btn)=>{
btn.addEventListener('click',()=>{
selectProofPillar(Number(btn.dataset.ppill));
sfx.pop(560);
});
});
bindToggleGroup('#craftSteps .craft-step',(btn)=>{
const s=Number(btn.dataset.cstep);
setCraftStep(s,false);
if(layoutCache.craftCanPin&&QUALITY.sectionDirectors&&!reducedMotion){
const targetP=[0.16,0.50,0.85][s]??0.5;
const span=Math.max(1,(layoutCache.craftBot-vh)-layoutCache.craftTop);
smoothScrollTo(layoutCache.craftTop+targetP*span);
}
});
onClk(craftInspectBtn,()=>openInspector(activeFlav,true));
bindHoverTilt(craftStage,(x,y)=>{craftMouseX=x;craftMouseY=y;craftDirty=true;});
revCardEls.forEach((rc)=>bindHoverTilt(rc,(nx,ny)=>{
rc.style.setProperty('--rrx',`${(-ny*5.5).toFixed(2)}deg`);
rc.style.setProperty('--rry',`${(nx*6.5).toFixed(2)}deg`);
rc.style.setProperty('--rhover','-4px');
},()=>{
rc.style.setProperty('--rrx','0deg');
rc.style.setProperty('--rry','0deg');
rc.style.setProperty('--rhover','0px');
}));
onId('closeInsp',closeAllModals);
onClk(inspFrontBtn,()=>setInspViewMode('front'));
onClk(inspBackBtn,()=>setInspViewMode('back'));
onClk(inspSpinBtn,()=>setInspViewMode(inspAutoSpin?'front':'spin'));
bindStageDrag(inspCanvas,()=>{
inspAutoSpin=false;
inspSpinBtn.classList.remove('active');
inspDrag=true;
inspDirty=true;
},(dx,dy)=>{
inspTargetRotY+=dx*0.012;
inspTargetRotX=clamp(inspTargetRotX+dy*0.008,-0.7,0.7);
inspDirty=true;
},()=>{inspDrag=null;});
bindToggleGroup('.pack-opt',(btn)=>{
inspPack=Number(btn.dataset.pack);
inspBasePrice=Number(btn.dataset.price);
sfx.pop(540);
updateInspectorPrices();
});
subSwitch.addEventListener('click',()=>{
inspSub=!inspSub;
subSwitch.classList.toggle('active',inspSub);
subSwitch.setAttribute('aria-pressed',inspSub?'true':'false');
sfx.pop(600);
updateInspectorPrices();
});
inspAddBtn.addEventListener('click',()=>{
const f=FLAVOURS[inspFlav];
const unitPrice=inspSub?Number((inspBasePrice*0.85).toFixed(2)):inspBasePrice;
const packLabel=inspPack===1?'Single (50g)':`${inspPack}-Pack`;
addToCartStore({type:'insp',title:`${f.name} ${packLabel}`,flavors:[inspFlav],pack:inspPack,sub:inspSub,unitPrice,qty:1},true);
openCart();
});
qsAll('[data-close]').forEach((b)=>b.addEventListener('click',closeAllModals));
offBtn.addEventListener('click',()=>openCenterModal('vipModal'));
dibsBtn.addEventListener('click',()=>openCenterModal('dibsModal'));
onId('footInspect',()=>openInspector(activeFlav,true));
onId('vipApplyBtn',()=>applyPromoCode('FIRST15',true));
onId('openQuizBtn',()=>{
quizStep=0;
quizScores=[0,0,0,0,0];
renderQuizStep();
openCenterModal('quizModal');
sfx.pop(580);
});
bindToggleGroup('#wsVols .ws-vol',(btn)=>{
wsVol=btn.dataset.vol;
sfx.pop(540);
});
const formCooldowns=new Map();
const formInFlight=new Set();
const setFormStatus=(form,msg,tone='')=>{
const el=form.querySelector('.form-status');
if(!el)return;
el.textContent=msg||'';
el.classList.remove('ok','err');
if(tone)el.classList.add(tone);
};
[
['wsForm',()=>{
const biz=sanitizeText(wsBizInput.value,FORM_CONFIG.maxBizLen);
const email=sanitizeText(wsEmailInput.value,FORM_CONFIG.maxEmailLen);
if(biz.length<2)return{err:'Please enter your business name.'};
if(!isValidEmail(email))return{err:'Please enter a valid work email.'};
return{
payload:{kind:'wholesale',biz,email,vol:wsVol},
msg:`Wholesale inquiry sent for ${biz} (${wsVol}) — we will reply by email.`
};
}],
['dibsForm',(form)=>{
const emailInput=form.querySelector('input[type="email"]');
const email=sanitizeText(emailInput?.value,FORM_CONFIG.maxEmailLen);
if(!isValidEmail(email))return{err:'Please enter a valid email address.'};
return{
payload:{kind:'dibs',email},
msg:'You are on the First Dibs waitlist!',
onSuccess:()=>closeAllModals()
};
}],
['footForm',(form)=>{
const emailInput=form.querySelector('input[type="email"]');
const email=sanitizeText(emailInput?.value,FORM_CONFIG.maxEmailLen);
if(!isValidEmail(email))return{err:'Please enter a valid email address.'};
return{
payload:{kind:'newsletter',email},
msg:'Subscribed! Code FIRST15 unlocked in your bag.',
onSuccess:()=>{
promoApplied=true;
promoInput.value='FIRST15';
saveCartState();
renderCartDrawer();
}
};
}]
].forEach(([id,prepare])=>{
const form=byId(id);
if(!form)return;
form.addEventListener('submit',async(e)=>{
e.preventDefault();
if(formInFlight.has(id))return;
const hp=form.querySelector('.hp-field');
const hpVal=sanitizeText(hp?.value,100);
if(hpVal){form.reset();setFormStatus(form,'');return;}
const nowMs=Date.now();
const prevMs=formCooldowns.get(id)||0;
if(nowMs-prevMs<FORM_CONFIG.cooldownMs){
const msg='Please wait a moment before submitting again.';
setFormStatus(form,msg,'err');
showToast(msg);
return;
}
const res=prepare(form);
if(res.err){
setFormStatus(form,res.err,'err');
showToast(res.err);
return;
}
const submitBtn=form.querySelector('button[type="submit"]');
const origLabel=submitBtn?submitBtn.textContent:'';
formInFlight.add(id);
if(submitBtn){
submitBtn.disabled=true;
submitBtn.setAttribute('aria-busy','true');
submitBtn.textContent='Sending\u2026';
}
setFormStatus(form,'');
try{
const resp=await fetch(FORM_CONFIG.endpoint,{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({...res.payload,hp_website:''})
});
let data=null;
try{data=await resp.json();}catch{data=null;}
if(!resp.ok||!data?.ok){
const errMsg=resp.status===503||resp.status>=500
?'Signup is temporarily unavailable right now. Please try again later.'
:(data?.error||'Unable to submit right now. Please try again.');
setFormStatus(form,errMsg,'err');
showToast(errMsg);
return;
}
formCooldowns.set(id,Date.now());
form.reset();
setFormStatus(form,res.msg,'ok');
if(res.onSuccess)res.onSuccess();
sfx.chime();
showToast(res.msg);
}catch{
const netMsg='Signup is temporarily unavailable right now. Check your connection and try again.';
setFormStatus(form,netMsg,'err');
showToast(netMsg);
}finally{
formInFlight.delete(id);
if(submitBtn){
submitBtn.disabled=false;
submitBtn.removeAttribute('aria-busy');
submitBtn.textContent=origLabel;
}
}
});
});
qsAll('.rev-flav-btn').forEach((btn)=>{
btn.addEventListener('click',()=>openInspector(Number(btn.dataset.inspect),true));
});
const onView=(el,opts,cb,once=false)=>{
if(!el)return;
new IntersectionObserver((entries,obs)=>{
const hit=entries.some((e)=>e.isIntersecting);
cb(hit,entries);
if(once&&hit)obs.disconnect();
},opts).observe(el);
};
onView(shopSec,{threshold:0.18},(hit)=>{
if(!hit)return;
shopSec.classList.add('in');
if(!QUALITY.handoffs||!QUALITY.scrollDirector||reducedMotion)shopSec.classList.add('head-in');
},true);
const bindStageSection=(sec,threshold,onWarm,onVis)=>{
onView(sec,{rootMargin:'350px 0px'},onWarm,true);
onView(sec,{threshold},onVis);
};
bindStageSection(rangeSec,0.05,()=>{if(textures){initPack3D();syncPackSlotDomPositions();}},(hit)=>{
rangeInView=hit;
if(hit){packDirty=true;wakeLoop();}
else finishPendingPackTransitions();
});
bindStageSection(proofSec,0.04,()=>{
if(!layoutCache.proofW)updateLayoutCache();
if(textures)initProof3D();
},(hit)=>{
proofInView=hit;
if(hit){
if(!layoutCache.proofW)updateLayoutCache();
proofDirty=true;
wakeLoop();
}
});
if(marqueeTrackEl){
onView(marqueeTrackEl.parentElement||marqueeTrackEl,{rootMargin:'200px 0px'},(hit)=>{
const ma=getMarqueeAnim();
if(ma){if(hit)ma.play();else ma.pause();}
});
}
const prepCraftVideos=(level)=>{
const mob=vw<820||saveDataMode;
for(const v of[craftVideo0,craftVideo1]){
if(!v)continue;
const want=mob&&v.dataset.mobSrc?v.dataset.mobSrc:v.getAttribute('src');
if(want&&v.getAttribute('src')!==want)v.setAttribute('src',want);
if(!saveDataMode&&(level==='auto'||v.preload==='none'))v.preload=level;
}
};
bindStageSection(craftSec,0.05,()=>{
if(!layoutCache.craftW)updateLayoutCache();
if(textures)initCraft3D();
prepCraftVideos('metadata');
},(hit)=>{
craftInView=hit;
if(hit){
if(!layoutCache.craftW)updateLayoutCache();
craftDirty=true;
wakeLoop();
prepCraftVideos('auto');
}
syncCraftVideoStep();
});
initVelocityAccents();
initScrollDirector();
updateLayoutCache();
const mainEl=document.querySelector('main');
if(mainEl&&window.ResizeObserver){
let roTimer=0;
new ResizeObserver(()=>{
clearTimeout(roTimer);
roTimer=setTimeout(()=>{updateLayoutCache();updateNavState(getScrollY());},50);
}).observe(mainEl);
}
}
initUI();
function syncCameraMetrics(){
const D=clamp(1500*Math.min(vw/1440,vh/900),1000,2200);
cameraBaseD=D;
cameraBaseFov=(2*Math.atan((vh/2)/D)*180)/Math.PI;
if(camera){
camera.fov=cameraBaseFov+insideCam.fovDelta;
camera.aspect=vw/vh;
camera.near=10;
camera.far=4*D;
camera.position.set(0,0,D*insideCam.dist);
camera.updateProjectionMatrix();
}
if(renderer){
renderer.setPixelRatio(QUALITY.dpr);
renderer.setSize(vw,vh,false);
}
}
function onResize(forceLayout=false){
vw=window.innerWidth;
vh=window.innerHeight;
winScrollY=window.scrollY;
heroH=flavorsSec.getBoundingClientRect().height||vh;
canvas.style.height=`${vh}px`;
syncCameraMetrics();
const k=vw<820?Math.min(vw/390,vh/780):Math.min(vw/1440,vh/900);
if(Math.abs(k-lastCssK)>1e-6){
lastCssK=k;
document.documentElement.style.setProperty('--k',String(k));
}
if(vw!==lastBitVw&&bitEls.length){
lastBitVw=vw;
updateBitSizes();
}
computeTitleFontSize(FLAVOURS[activeFlav].name);
requestAnimationFrame(updatePhonePlayPosition);
if(deferredPhase>=2&&(forceLayout||lastLayoutW!==vw||lastLayoutH!==vh)){
updateLayoutCache();
updatePillHighlight();
}
ensureLoop();
}
function releaseIntroMedia(){
introEl.classList.add('gone');
try{
introVid.pause();
introVid.removeAttribute('src');
introVid.load();
introEl.remove();
}catch{}
}
function enterHero(immediate=false){
if(heroEntered)return;
heroEntered=true;
initDeferredUI(-1);
introAbort.abort();
flavorsSec.classList.add('entered');
lastInteraction=performance.now();
glClearedOffscreen=false;
lastMainRender=0;
setScrollLock('intro',false);
initLenis();
if(lenis)lenis.resize();
if(immediate||reducedMotion){
releaseIntroMedia();
navEl.style.transform='';
navEl.classList.add('ready');
ringsEl.style.opacity='1';
ringsEl.style.transform='scale(1)';
playBtn.style.opacity='1';
countEl.style.opacity='1';
autoBtn.style.opacity='1';
bitEls.forEach((b)=>{b.style.opacity='0.55';});
pos=1;
target=1;
updatePhonePlayPosition();
updatePillHighlight();
if(lastLayoutW!==vw||lastLayoutH!==vh)updateLayoutCache();
return;
}
introEl.classList.add('out');
setTimeout(releaseIntroMedia,MOTION.dur.fast+40);
navEl.classList.add('ready');
const navAnim=navEl.animate([{transform:'translateY(-110%)'},{transform:'translateY(0%)'}],
{duration:MOTION.dur.slow,easing:MOTION.cssEase.out,fill:'forwards'});
navAnim.onfinish=()=>{navEl.style.transform='';navAnim.cancel();};
const ringAnim=ringsEl.animate([{opacity:0,transform:'scale(0.85)'},{opacity:1,transform:'scale(1)'}],
{duration:MOTION.dur.slow,easing:MOTION.cssEase.out,fill:'forwards'});
heroRingAnim=ringAnim;
ringAnim.onfinish=()=>{
heroRingAnim=null;
if(scrollState.p1<=0.001||!QUALITY.handoffs||!QUALITY.scrollDirector||reducedMotion){
ringsEl.style.opacity='1';
ringsEl.style.transform='scale(1)';
}
ringAnim.cancel();
};
[[playBtn,320],[countEl,420],[autoBtn,520]].forEach(([el,delay])=>{
el.style.opacity='0';
const a=el.animate([{opacity:0},{opacity:1}],{duration:MOTION.dur.med,delay,easing:MOTION.cssEase.out,fill:'forwards'});
el._enterAnim=a;
a.onfinish=()=>{el.style.opacity='1';el._enterAnim=null;a.cancel();};
});
if(!document.body.classList.contains('gl')){
bitEls.forEach((el,i)=>{
const fade=el.animate([{opacity:0},{opacity:0.6}],{duration:MOTION.dur.slow,delay:220+70*i,easing:MOTION.cssEase.out,fill:'forwards'});
fade.onfinish=()=>{el.style.opacity='0.6';fade.cancel();};
});
}
slideTween={from:-2.6,to:1,start:performance.now(),dur:MOTION.dur.slow*1.8,ease:MOTION.easeOut,flavTriggered:true,nextFlav:1,dir:1};
updatePillHighlight();
}
function showLogo(){
if(logoShown||heroEntered)return;
logoShown=true;
try{introVid.pause();}catch{}
introEl.classList.add('cream');
stampEl.animate(
[{transform:'scale(0.72)',opacity:0,offset:0},{transform:'scale(1.04)',opacity:1,offset:0.7},{transform:'scale(1)',opacity:1,offset:1}],
{duration:MOTION.dur.med,delay:130,easing:MOTION.cssEase.out,fill:'forwards'}
);
setTimeout(()=>enterHero(false),MOTION.dur.med+340);
}
function applyIntroChapter(chIdx){
const ch=INTRO_CHAPTERS[chIdx];
if(!ch||!introStoryEl)return;
introStoryEl.classList.add('ch-switching');
setTimeout(()=>{
if(heroEntered||logoShown)return;
if(introLine0El)introLine0El.textContent=ch.l0;
if(introLine1El)introLine1El.textContent=ch.l1;
introStoryEl.classList.remove('ch-switching');
},190);
}
function updateIntroPreloader(now){
if(heroEntered||logoShown)return;
const rawDt=Math.max(0,Math.min(220,now-introRawPrevT));
introRawPrevT=now;
introStoryElapsed+=rawDt;
const elapsed=introStoryElapsed;
if(!videoReady&&elapsed>=1400){
videoReady=true;
}
const beat=clamp(Math.floor(elapsed/950),0,2);
if(QUALITY.introStory&&beat!==lastIntroBeat){
const firstBeat=lastIntroBeat===-1;
lastIntroBeat=beat;
if(!firstBeat)applyIntroChapter(beat);
}
const beatsDone=!QUALITY.introStory||lastIntroBeat>=2;
if(beatsDone&&((fontsReady&&texturesReady&&prewarmDone&&(videoReady||elapsed>=1400)&&elapsed>=2850)||elapsed>=4500)){
showLogo();
}
}
function renderInspector3D(dt){
if(!inspRoot||layoutCache.inspW<=0||layoutCache.inspH<=0)return false;
const rw=layoutCache.inspW,rh=layoutCache.inspH;
if(inspAutoSpin)inspTargetRotY+=dt*0.0014;
const settling=Math.abs(inspTargetRotY-inspRotY)>0.002||Math.abs(inspTargetRotX-inspRotX)>0.002;
const st=stageNeedsRedraw(inspCanvas,rw,rh,inspDirty,inspAutoSpin||Boolean(inspDrag)||settling);
if(!st.redraw)return false;
inspDirty=false;
const wideStage=rw>rh*1.15;
inspCamera.position.z=wideStage?5.5:4.7;
inspBar.group.position.y=wideStage?0.16:0.1;
const iEase=dampAlpha(90,dt);
inspRotY+=(inspTargetRotY-inspRotY)*iEase;
inspRotX+=(inspTargetRotX-inspRotX)*iEase;
inspRoot.rotation.set(inspRotX,inspRotY,0);
return renderStageTo2D(inspScene,inspCamera,inspCanvas,rw,rh);
}
function ensureLoop(){
if(loopRunning||document.hidden)return;
loopRunning=true;
prevTime=performance.now();
rafId=requestAnimationFrame(tick);
}
function scheduleNextTick(keep){
if(keep&&!document.hidden){
rafId=requestAnimationFrame(tick);
}else{
loopRunning=false;
rafId=0;
}
}
function tick(now){
if(document.hidden){
loopRunning=false;
rafId=0;
return;
}
const dt=Math.min(64,Math.max(1,now-prevTime));
prevTime=now;
const lenisActive=Boolean(lenis&&QUALITY.smoothScroll&&!reducedMotion&&!lenis.isStopped);
if(lenisActive){
lenis.raf(now);
}
if(!heroEntered)updateIntroPreloader(now);
const sy=getScrollY();
scrollState.sy=sy;
const baseSy=prevScrollY<0?sy:prevScrollY;
const rawDeltaVel=(sy-baseSy)*(16.6667/dt);
const useLenisVel=Boolean(lenisActive&&lenis.isScrolling&&Math.abs(rawDeltaVel)<=0.01);
const instVel=useLenisVel?lenisVel:rawDeltaVel;
const targetVel=clamp(instVel,-180,180);
const nextVel=scrollVel+(targetVel-scrollVel)*dampAlpha(36,dt);
const vel=(Math.abs(nextVel)<0.04&&Math.abs(targetVel)<0.04)?0:nextVel;
scrollVel=vel;
const scrubInstant=scrubSy<0||reducedMotion||!QUALITY.scrollDirector||Math.abs(sy-scrubSy)>vh*1.4;
if(scrubInstant){
scrubSy=sy;
}else{
const scrubAlpha=clamp(1-Math.pow(1-MOTION.scrubLerp,dt/16.6667),0,1);
scrubSy+=(sy-scrubSy)*scrubAlpha;
if(Math.abs(sy-scrubSy)<0.35)scrubSy=sy;
}
const scrubLag=Math.abs(sy-scrubSy);
if(sy!==prevScrollY||scrubLag>=0.35){
prevScrollY=sy;
if(scrollProgEl){
scrollProgEl.style.transform=`scaleX(${clamp(scrubSy/layoutCache.maxScroll,0,1).toFixed(4)})`;
}
updateNavState(sy);
}
const pEase=dampAlpha(140,dt);
parallaxX+=(mouseNormX-parallaxX)*pEase;
parallaxY+=(mouseNormY-parallaxY)*pEase;
const glOk=Boolean(renderer&&webglAvailable&&!glContextLost);
const inspOpen=inspectorModal.classList.contains('open');
const shopBot=layoutCache.shopBottom-sy;
const mainGLActive=Boolean(prewarmDone&&glOk&&heroEntered&&(shopBot>=-80||slideTween||scrollState.p3<1));
if(inspOpen&&prewarmDone&&glOk){
const inspDrawn=renderInspector3D(dt);
if(inspDrawn&&!glClearedOffscreen){
renderer.setViewport(0,0,vw,vh);
renderer.clear();
glClearedOffscreen=true;
}
recordQualitySample(dt,inspDrawn,now);
const keepInsp=Boolean(inspDrawn||inspAutoSpin||inspDrag||Math.abs(inspTargetRotY-inspRotY)>0.002||Math.abs(inspTargetRotX-inspRotX)>0.002);
scheduleNextTick(Boolean(keepInsp||scrubLag>=0.35),now);
return;
}
if(slideTween){
const t=clamp((now-slideTween.start)/slideTween.dur,0,1);
pos=lerp(slideTween.from,slideTween.to,(slideTween.ease||MOTION.easeSnap)(t));
if(!slideTween.flavTriggered&&t>=0.12){
slideTween.flavTriggered=true;
if(slideTween.nextFlav!==activeFlav)applyFlavourUI(slideTween.nextFlav,slideTween.dir,false);
}
if(t>=1){pos=slideTween.to;slideTween=null;}
}
const hrTop=layoutCache.flavorsTop-sy;
const hrBot=hrTop+layoutCache.flavorsH;
if(!isScrollLocked()&&autoOn&&!dragging&&!reducedMotion&&!document.hidden){
const visibleFrac=clamp((Math.min(vh,hrBot)-Math.max(0,hrTop))/Math.max(1,layoutCache.flavorsH),0,1);
if(visibleFrac>=0.6&&now-lastInteraction>=3200)goTo(target+1);
}
updateReveal(now);
if(scrollDirector&&QUALITY.scrollDirector){
if(scrubSy!==lastDirSy||Math.abs(vel)>0.01||scrubLag>=0.35||lastDirSy<0){
lastDirSy=scrubSy;
scrollDirector.update(scrubSy,vel);
}
}else if(sy!==lastDirSy||lastDirSy<0){
lastDirSy=sy;
syncScrollFallback(sy);
}
if(proofCountActive)updateProofCounters(now);
stepVelocityAccents(sy,scrollDirector&&QUALITY.scrollDirector?scrollState.velDrive:0,dt);
const canStageGL=Boolean(glOk&&textures&&!isScrollLocked());
const packDrawn=canStageGL&&rangeInView?renderPack3D(now,dt):false;
const proofDrawn=canStageGL&&proofInView?renderProof3D(dt):false;
const craftDrawn=canStageGL&&craftInView&&(craftStep===2||craftScrollP>=0.54)?renderCraft3D(dt):false;
const secondaryDrawn=packDrawn||proofDrawn||craftDrawn;
if(secondaryDrawn){
renderer.setViewport(0,0,vw,vh);
glClearedOffscreen=false;
}
const{pinY,insideP,stormQ:q,p1,p3}=scrollState;
if(flipDur>0){
const ft=clamp((now-flipStart)/flipDur,0,1);
flipRy=lerp(flipFromRy,flipToRy,0.5-0.5*Math.cos(Math.PI*ft));
if(ft>=1){flipRy=flipToRy;flipDur=0;}
}else{
flipRy=flipToRy;
}
const dirActive=QUALITY.scrollDirector&&QUALITY.insideDirector&&!reducedMotion&&p1>0&&p3<0.99;
const camFade=dirActive?clamp(p1*1.4,0,1)*(1-smooth(p3,0,0.35)):0;
const mobS=vw<820?0.48:1,mobD=vw<820?0.45:1,mobY=vw<820?0.55:1;
const tDist=lerp(1,camDistCurve(insideP),camFade*mobS);
const tFovD=(camFovCurve(insideP)-35)*camFade*mobS;
const camTargets=[
['dist',tDist],['fovDelta',tFovD],['roll',camRollCurve(insideP)*camFade],
['driftX',camDriftXCurve(insideP)*camFade*mobD],['driftY',camDriftYCurve(insideP)*camFade*mobY],
['lookX',camLookXCurve(insideP)*camFade*mobD],['lookY',camLookYCurve(insideP)*camFade*mobD],
['focusMix',camFocusCurve(insideP)*camFade*(vw<820?0.5:1)],
['rim',camRimCurve(insideP)*camFade],['barFloatY',barFloatYCurve(insideP)*camFade*mobY]
];
const camAlpha=reducedMotion?1:dampAlpha(110,dt);
if(camFade<=0.001&&Math.abs(insideCam.dist-1)<0.002&&Math.abs(insideCam.fovDelta)<0.02&&Math.abs(insideCam.roll)<0.02&&Math.abs(insideCam.focusMix)<0.002){
for(let i=0;i<camTargets.length;i++)insideCam[camTargets[i][0]]=i===0?1:0;
}else{
for(let i=0;i<camTargets.length;i++){
const[k,tv]=camTargets[i];
insideCam[k]+=(tv-insideCam[k])*camAlpha;
}
}
insideCam.ry=dirActive?(insideCam.ry+(barInsideRyCurve(insideP)-insideCam.ry)*camAlpha):flipRy;
const finishTick=(activeGL,extraKeep)=>{
if(scrollState.clipActive)syncShopClipVisual();
recordQualitySample(dt,activeGL,now);
const packActive=packBoxImpactT>0||packDropTimers[0]>0||packDropTimers[1]>0||packDropTimers[2]>0||packPadPulseT[0]>0||packPadPulseT[1]>0||packPadPulseT[2]>0||packAutoSpin||Boolean(packDragState);
scheduleNextTick(Boolean(
!heroEntered||activeGL||extraKeep||slideTween||revealAnim||flipDur>0||pokeStart>=0||
proofCountActive||scrubLag>=0.35||Math.abs(vel)>=0.01||(lenisActive&&lenis.isScrolling)||
Math.abs(foilFlexVal)>=0.0005||Math.abs(foilFlexImpulse)>=0.0005||
Math.abs(velSkewDeg)>=0.008||Math.abs(marqueeRate-1)>=0.004||packActive
),now);
};
if(mainGLActive){
const inBarHWorld=Math.min(layoutCache.inBarH,layoutCache.inBarW*BH);
const barWorldX=layoutCache.inBarX-vw*0.5;
const barWorldY=vh*0.5-(layoutCache.inBarRelY+pinY);
_camLookVec.set(
(barWorldX+insideCam.lookX*inBarHWorld)*insideCam.focusMix,
(barWorldY+insideCam.lookY*inBarHWorld)*insideCam.focusMix,
0
);
const camPosX=_camLookVec.x+insideCam.driftX*inBarHWorld;
const camPosY=_camLookVec.y+insideCam.driftY*inBarHWorld;
const camPosZ=cameraBaseD*insideCam.dist;
const nextFov=cameraBaseFov+insideCam.fovDelta;
if(Math.abs(camera.fov-nextFov)>0.01){
camera.fov=nextFov;
camera.updateProjectionMatrix();
}
camera.position.set(camPosX,camPosY,camPosZ);
camera.lookAt(_camLookVec);
if(Math.abs(insideCam.roll)>0.005){
camera.rotateZ((insideCam.roll*Math.PI)/180);
}
if(rimLight)rimLight.intensity=2.2*insideCam.rim;
const jT=Math.round(target),baseJ=Math.floor(pos)-5,poolFade=1-clamp(1.6*p1,0,1);
for(let idx=0;idx<11;idx++){
const j=baseJ+idx,bar=poolBars[idx];
if(j===jT||poolFade<=0.01){bar.group.visible=false;bar.shadowMesh.visible=false;continue;}
bar.group.userData.slotJ=j;
setBarFlavour(bar,mod(j,5));
slotState(j,pos,now,_poolState);
_poolState.op*=poolFade;
placeBar(bar,_poolState);
}
const uHero=Math.min(vw/1440,heroH/900);
const isPhone=vw<820;
const orbitShowAll=Boolean(textures&&heroEntered&&poolFade>0.01);
for(let oi=0;oi<orbitSprites.length;oi++){
const o=orbitSprites[oi];
const show=orbitShowAll&&(!isPhone||o.i<3);
o.mesh.visible=show;
if(!show)continue;
const driftX=reducedMotion?0:Math.sin(now/(3200+o.i*350)+o.i)*14;
const driftY=reducedMotion?0:Math.cos(now/(2900+o.i*310)+o.i*1.4)*18;
const driftZ=reducedMotion?0:Math.sin(now/4100+o.i*2.1)*28;
const zVal=o.cfg.z+driftZ;
const pScale=1+zVal*0.0022;
const bx=o.cfg.nx*vw+driftX+parallaxX*26*pScale;
const by=-o.cfg.ny*heroH+hrTop+driftY-parallaxY*18*pScale;
const bBox=BITS[o.cfg.bit];
const sz=o.cfg.size*(isPhone?Math.max(0.55,uHero*1.6):Math.max(0.55,uHero));
o.mesh.position.set(bx,by,zVal);
o.mesh.scale.set(sz,sz*(bBox[3]/bBox[2]),1);
o.mesh.rotation.set(parallaxY*0.12,parallaxX*0.18,(o.cfg.rot*Math.PI)/180+(reducedMotion?0:Math.sin(now/3600+o.i)*0.16));
o.mat.opacity=(o.cfg.z<0?0.65:0.85)*poolFade;
}
const flavT=mod(jT,5);
travellerBar.group.userData.slotJ=jT;
setBarFlavour(travellerBar,flavT);
slotState(jT,pos,now,_aState);
const bobY=reducedMotion?0:Math.sin((now/2600)*Math.PI*2)*6;
const barShiftX=dirActive?(-insideCam.driftX*inBarHWorld*0.06):0;
const barShiftY=insideCam.barFloatY+bobY;
_bState.x=layoutCache.inBarX+barShiftX;
_bState.y=layoutCache.inBarRelY+pinY+barShiftY;
_bState.h=inBarHWorld;
_bState.rz=14;
_bState.ry=(dirActive?insideCam.ry:flipRy)+(reducedMotion?0:720*q);
_bState.rx=0;
_bState.z=0;
_bState.op=1;
_bState.sx=1;
_bState.sy=1;
_bState.shadow=1;
if(dirActive&&p1>0.1&&q<0.5){
const relX=barShiftX-insideCam.driftX*inBarHWorld*0.14;
const relY=barShiftY+insideCam.lookY*inBarHWorld*0.08;
inNumEl.style.transform=`translate3d(${(relX*0.6).toFixed(2)}px, ${(relY*0.6).toFixed(2)}px, 0)`;
}
const pkPos=layoutCache.cardPks[flavT],tilt=cardTilts[flavT]||_zeroTilt;
const pkScreenX=isPhone?pkPos.x+(layoutCache.cardsScrollLeftAtCache-cardScrollOffsetX):pkPos.x;
_cState.x=pkScreenX;
_cState.y=pkPos.docY-sy;
_cState.h=pkPos.h;
_cState.rz=0;
_cState.ry=Math.round(_bState.ry/360)*360+tilt.x*14;
_cState.rx=-tilt.y*14;
_cState.z=30;
_cState.op=1;
_cState.sx=1;
_cState.sy=1;
_cState.shadow=0.7;
let tState=_aState;
if(p1>0)tState=lerpState(tState,_bState,MOTION.easeInOut(p1),_lerpState);
if(p3>0)tState=lerpState(tState,_cState,MOTION.easeInOut(p3),_lerpState);
if(pokeStart>=0&&p3>0.5){
const pt=(now-pokeStart)/MOTION.dur.med;
if(pt>=1)pokeStart=-1;
else if(pt<0.3){const k=pt/0.3;tState.sx=lerp(1,1.06,k);tState.sy=lerp(1,0.93,k);}
else if(pt<0.6){const k=(pt-0.3)/0.3;tState.sx=lerp(1.06,0.97,k);tState.sy=lerp(0.93,1.04,k);}
else{const k=(pt-0.6)/0.4;tState.sx=lerp(0.97,1,k);tState.sy=lerp(1.04,1,k);}
}
placeBar(travellerBar,tState);
scrollState.barScreenX=tState.x;
scrollState.barScreenY=tState.y;
const cardScrollChanged=cardScrollOffsetX!==lastCardScrollX;
lastCardScrollX=cardScrollOffsetX;
let mainRendered=false;
const shopIdle=
p3>=0.999&&
sy>=layoutCache.shopTop-10&&
!cardScrollChanged&&
!slideTween&&
pokeStart<0&&
!revealAnim&&
Math.abs(vel)<0.05&&
Math.abs(foilFlexVal)<0.002&&
!cardHovering[flavT];
const heroStaticIdle=
reducedMotion&&
!dragging&&
!slideTween&&
!revealAnim&&
flipDur===0&&
Math.abs(vel)<0.02&&
pokeStart<0&&
!cardScrollChanged;
if((!shopIdle&&!heroStaticIdle)||secondaryDrawn||lastMainRender===0){
lastMainRender=now;
renderer.render(scene,camera);
glClearedOffscreen=false;
mainRendered=true;
}
const keepMain=Boolean((mainRendered&&(!shopIdle||secondaryDrawn))||secondaryDrawn);
finishTick(keepMain,!shopIdle&&!heroStaticIdle);
return;
}
if(rimLight)rimLight.intensity=0;
if(camera){
if(Math.abs(camera.fov-cameraBaseFov)>0.01){
camera.fov=cameraBaseFov;
camera.updateProjectionMatrix();
}
camera.position.set(0,0,cameraBaseD);
camera.rotation.set(0,0,0);
}
if(glOk&&(!glClearedOffscreen||secondaryDrawn)){
renderer.setViewport(0,0,vw,vh);
renderer.clear();
glClearedOffscreen=true;
}
finishTick(secondaryDrawn,false);
}
function handleRuntimeFault(){
if(bootFatalHandled)return;
bootFatalHandled=true;
try{
setScrollLock('intro',false);
setScrollLock('modal',false);
if(!heroEntered)enterHero(true);
if(!renderer&&!glContextLost)activateStaticFallback('');
showToast('Limited visual mode active \u2014 full flavour catalogue available.');
}catch{}
}
function installGlobalErrorGuard(){
window.addEventListener('error',(e)=>{
if(e&&e.target&&e.target!==window&&e.target.tagName)return;
handleRuntimeFault();
});
window.addEventListener('unhandledrejection',()=>{
handleRuntimeFault();
});
}
function startLoop(){
installGlobalErrorGuard();
applyQualityTier(detectInitialTier(),false);
window.addEventListener('resize',()=>{
clearTimeout(resizeTimer);
resizeTimer=setTimeout(()=>onResize(true),110);
},{passive:true});
window.addEventListener('orientationchange',()=>{
clearTimeout(resizeTimer);
resizeTimer=setTimeout(()=>onResize(true),110);
});
document.addEventListener('visibilitychange',()=>{
if(document.hidden){
hiddenAt=performance.now();
if(rafId){
cancelAnimationFrame(rafId);
rafId=0;
}
loopRunning=false;
try{introVid.pause();}catch{}
if(craftVideo0)try{craftVideo0.pause();}catch{}
if(craftVideo1)try{craftVideo1.pause();}catch{}
return;
}
const now=performance.now();
const shift=hiddenAt>0?Math.max(0,now-hiddenAt):0;
hiddenAt=0;
prevTime=now;
introRawPrevT=now;
if(shift>0){
if(slideTween)slideTween.start+=shift;
if(flipDur>0)flipStart+=shift;
if(pokeStart>=0)pokeStart+=shift;
if(revealAnim)revealAnim.start+=shift;
if(lastInteraction>0)lastInteraction+=shift;
for(let i=0;i<3;i++){
if(packDropTimers[i]>0)packDropTimers[i]+=shift;
}
if(packBoxImpactT>0)packBoxImpactT+=shift;
}
if(!logoShown&&!heroEntered&&vidStarted){
try{
const p=introVid.play();
if(p&&p.catch)p.catch(()=>{});
}catch{}
}else if(heroEntered){
syncCraftVideoStep();
}
ensureLoop();
});
skipBtn.addEventListener('click',()=>enterHero(true),{signal:introAbort.signal});
window.addEventListener('keydown',()=>enterHero(true),{signal:introAbort.signal});
window.addEventListener('pointerdown',()=>enterHero(true),{once:true,passive:true,signal:introAbort.signal});
window.addEventListener('wheel',()=>enterHero(true),{once:true,passive:true,signal:introAbort.signal});
let skipEarly=reducedMotion||document.documentElement.dataset.es==='1';
if(skipEarly){
enterHero(true);
}else{
const tryPlayIntro=()=>{
if(vidStarted||logoShown||heroEntered)return;
vidStarted=true;
try{
const p=introVid.play();
if(p&&p.catch)p.catch(()=>{videoReady=true;});
}catch{videoReady=true;}
};
introVid.addEventListener('loadedmetadata',()=>{
try{if(introVid.currentTime<0.5)introVid.currentTime=0.55;}catch{}
},{once:true,signal:introAbort.signal});
const onVidReady=()=>{videoReady=true;tryPlayIntro();};
introVid.addEventListener('canplay',onVidReady,{once:true,signal:introAbort.signal});
introVid.addEventListener('loadeddata',onVidReady,{once:true,signal:introAbort.signal});
introVid.addEventListener('error',()=>{videoReady=true;},{once:true,signal:introAbort.signal});
introVid.addEventListener('ended',showLogo,{once:true,signal:introAbort.signal});
}
requestAnimationFrame(()=>{
onResize();
if(!reducedMotion&&!logoShown&&!heroEntered&&introVid&&!introVid.getAttribute('src')){
introVid.muted=true;
introVid.defaultMuted=true;
introVid.playsInline=true;
introVid.src=(vw<820||saveDataMode)?'assets/intro-360p-facabc29.mp4':'assets/intro-540p-60421d53.mp4';
introVid.preload='auto';
try{introVid.load();}catch{}
}
ensureLoop();
requestAnimationFrame(()=>{
initDeferredUI(0);
requestAnimationFrame(()=>{
initDeferredUI(1);
requestAnimationFrame(()=>{
initThreeAsync().catch(()=>{handleRuntimeFault();});
});
});
});
});
}
startLoop();