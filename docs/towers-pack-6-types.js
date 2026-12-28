// Option A • 64 × 80. Balance metadata stays in pack units.
export const CANVAS_SIZE={width:64,height:80,anchorX:32,anchorY:72};
export const TOWER_TYPES=['arbalet','top','alev','kivilcim','buz','buyucu'];
const biome=(padMain,padLight,padDark,moss,snowCap,tint,outline)=>({padMain,padLight,padDark,moss,snowCap,tint,outline});
export const BIOME_PALETTES={
 valley:biome('#a6a095','#cbc5b8','#696256','#5e7738',null,null,'#1e1916'),
 snow:biome('#a8b3ba','#dde6ec','#67747d','#99b8c7','#eef6fb','#b4dcff15','#1b2229'),
 canyon:biome('#bfa387','#e0c6a8','#7a6049','#8f6942',null,'#d7783c17','#291a12'),
 swamp:biome('#8d9486','#b3baaa','#52594e','#5b7345',null,'#4673501f','#1a211b')
};
const tier=(body,light,dark,trim,banner=null)=>({body,light,dark,trim,banner});
export const TIER_PALETTES={
 1:tier('#8e5f36','#b8834d','#5d3a1f','#d4b483'),2:tier('#8b8e8d','#b3b6b2','#5d6161','#8e5f36'),
 3:tier('#a6a39a','#cbc7bc','#6e6b63','#e5a92a','#d9ccb2'),4:tier('#eab02d','#ffe685','#a06910','#d4dbe0','#b32828'),
 5:tier('#d8dee6','#f4f7fb','#8c99ab','#3ec7f5','#2868c7')
};
const spec=(name,dmgType,role,costs,dmg,rate,range,evolution)=>({name:name+' Kulesi',dmgType,role,costs,dmg,rate,range,turretEvolution:evolution.split(' ')});
export const TOWER_PACK_SPECS={
 arbalet:spec('Arbalet','physical','Kritik ve zırh delme',[75,110,165,240,345],[20,32,50,76,115],[.72,.65,.58,.50,.42],[64,70,76,82,90],'wood-crossbow iron-ballista twin-steel-crossbows gold-repeating-ballista crystal-triple-arbalest'),
 top:spec('Top','explosive','Alan hasarı ve %50 zırh delme',[125,175,250,355,490],[28,46,72,110,165],[1.85,1.72,1.56,1.42,1.26],[58,63,68,74,80],'small-bronze-cannon cast-iron-drum-cannon riveted-bunker-cannon gold-heavy-mortar diamond-energy-cannon'),
 alev:spec('Alev','fire','Yanma ve zırh eritme',[105,145,210,295,410],[12,19,30,46,68],[.95,.88,.8,.72,.64],[52,58,64,70,76],'iron-fire-pot stone-furnace-grate brass-dragon-brazier twin-flame-cauldrons eternal-blue-gold-flame'),
 kivilcim:{...spec('Kıvılcım','magic','Zincirleme yıldırım',[115,160,230,325,450],[16,26,40,62,92],[1.1,1,.9,.8,.7],[56,62,68,74,82],'copper-rod-scaffold copper-tesla-coil concentric-brass-rings twin-lightning-pylons levitating-crystal-orb'),chains:[2,2,3,4,5]},
 buz:{...spec('Buz','magic','Alan yavaşlatma ve dondurma',[95,135,195,280,395],[10,16,25,38,56],[1.25,1.15,1.05,.95,.85],[56,62,68,74,82],'raw-frost-shard icicle-stone-parapet carved-ice-fins floating-frost-runes levitating-snowflake-prism'),slow:[.25,.34,.42,.5,.6]},
 buyucu:spec('Büyücü','magic','Zırhı yok sayan büyü',[100,145,210,305,425],[22,36,56,86,128],[1.08,.98,.88,.78,.68],[60,66,72,78,86],'wood-lantern-hut purple-slate-cone floating-rune-orb orbiting-arcane-crystals star-prism-citadel')
};
export function renderTowerByType(target,type='arbalet',level=1,biomeId='valley',time=0,angle=-.33,release=false){
 const B=BIOME_PALETTES[biomeId]||BIOME_PALETTES.valley,L=Math.min(5,Math.max(1,Math.round(level)||1));
 const tile=document.createElement('canvas');tile.width=64;tile.height=80;
 const ctx=tile.getContext('2d'),y=[0,39,34,31,28,25][L],w=[0,13,15,16,17,17][L],
 ink=B.outline,wood=['#412313','#5d3a1f','#8e5f36','#b8834d','#d4b483'],
 stone=L===5?['#47526a','#74859d','#a5b4c7','#d8dee6','#f4f7fb']:['#423d36','#66625a','#90897c','#b5ac97','#ddd6bd'],
 gold=['#64360f','#9e6814','#e5a92a','#ffce47','#ffe994'],blue=['#10214b','#163c78','#2868c7','#4e94f2','#b0eaff'],
 red=['#4b1517','#721420','#b32828','#df4a42','#ff9b5e'],cyan=['#123363','#1672b3','#3ec7f5','#8aedff','#edffff'],
 trim=L<3?wood:gold,cloth=L===5?blue:red;
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(32,0);
 const r=(x,v,b,h,k)=>{ctx.fillStyle=k;ctx.fillRect(Math.round(x),Math.round(v),b,h)};
 const p=(x,v,k)=>r(x,v,1,1,k);
 function line(x,v,u,b,k,size=1){
  let n=Math.max(Math.abs(x-u),Math.abs(v-b),1);
  for(let i=0;i<=n;i++)r(x+(u-x)*i/n,v+(b-v)*i/n,size,size,k)
 }
 function box(x,v,b,h,pal,shade=2){
  r(x-1,v-1,b+2,h+2,ink);r(x,v,b,h,pal[shade]);r(x,v,b,1,pal[4]);r(x,v,1,h-1,pal[3]);r(x,v+h-1,b,1,pal[0]);r(x+b-1,v,1,h,pal[1])
 }
 function cut(x,v,b,h,pal){
  for(let j=-h;j<=h;j++){
   let d=Math.floor(b*(1-Math.abs(j)/(h+.5)));
   r(x-d-1,v+j,2*d+3,1,ink);r(x-d,v+j,d*2+1,1,pal[j<0?2:1]);r(x-d,v+j,d+1,1,pal[j<0?4:3])
  }
 }
 function spike(x,v){r(x-1,v-3,3,4,ink);r(x,v-5,1,5,'#d4dbe0');p(x,v-5,'#fff');p(x+1,v-1,'#6b757d')}

 for(let j=-7;j<=7;j++){
  const d=Math.round(21*Math.sqrt(1-j*j/56));
  r(-d,72+j,2*d+1,1,ink);r(1-d,72+j,2*d-1,1,j>=4?B.padDark:j<0?B.padLight:B.padMain);
  for(let s of [-1,1])p(s*(d-2),72+j,B.moss)
 }
 if(L===1){
  for(let x of [-8,6,-12,9]){
   box(x,y+4,3,x===-8||x===6?23:28,wood,x<0?3:2);
   for(let v of [49,66]){r(x-1,v,5,3,wood[0]);r(x-1,v,5,1,wood[4]);r(x-1,v+2,4,1,wood[3])}
  }
  for(let s of [-1,1]){
   line(-10*s,48,9*s,67,ink,3);line(-10*s+1,49,9*s+1,68,wood[3]);line(-10*s,49,9*s,68,wood[2])
  }
  box(-1,57,3,3,wood);p(0,58,wood[4]);
  for(let x of [5,11]){line(x,48,x+4,71,ink,2);line(x,48,x+4,71,wood[3])}
  for(let n=0;n<6;n++){let a=5+Math.round(n*.72);r(a,50+4*n,8,2,wood[0]);r(a,50+4*n,7,1,wood[4])}
 }else{
  let W=L+10,start=y+6;
  for(let x=-W;x<=W;x++){
   let off=Math.floor(Math.max(0,Math.abs(x)-W+5)*.6);
   for(let v=start;v<=72-off;v++){
    let row=Math.floor((v+off)/5),dx=(x+40+4*(row%2))%8,dy=(v+off)%5;
    let sh=x<-W+4?2:x>W-5?1:3;
    if((row*5+Math.floor((x+40)/8))%4===0)sh--;
    if(v<start+4)sh--;if(!dx||!dy)sh=0;else if(dy===1||dx===1)sh++;
    p(x,v,Math.abs(x)===W?ink:stone[Math.max(0,Math.min(4,sh))])
   }
  }
  box(-W-1,69,W*2+3,4,L>=4?gold:stone);
  for(let s of [-1,1]){
   let a=s*(W-2);
   box(a-2,start,4,33-(start-36),L>=3?gold:stone,s<0?3:1);
   for(let v=start+4;v<68;v+=8){r(a-2,v,4,1,trim[0]);p(a-1,v+1,trim[4])}
   if(L===2){box(s*6-1,48,3,8,stone);r(s*6,49,1,6,ink)}
  }
  if(L>=3)box(-W,53,2*W+1,2,gold);
  for(let x=-5;x<=5;x++){
   let h=Math.round(Math.sqrt(25-x*x)),v=61-h;
   r(x,v,1,73-v,ink);if(Math.abs(x)<5)r(x,v+1,1,71-v,L>2?gold[x<0?3:1]:stone[2]);
   if(Math.abs(x)<4)r(x,v+3,1,69-v,L===5?blue[x%2?0:1]:wood[x%2?1:2])
  }
  for(let v of [64,69]){r(-3,v,7,1,ink);p(-2,v,gold[3]);p(2,v,gold[3])}
  if(L===3){box(-3,40,7,11,['#633524','#ae936b','#e8dcc2','#fff8e8','#fff']);cut(0,45,2,3,red)}
  if(L>=4)for(let s of [-1,1]){
   let a=s*7;
   for(let i=-3;i<=3;i++){
    let h=19-Math.abs(i);r(a+i,start+2,1,h+1,ink);r(a+i,start+2,1,h,cloth[[1,2,3,2,2,1,0][i+3]]);p(a+i,start+h,gold[4])
   }
   cut(a,start+10,1,2,L===5?cyan:gold);
   if(L===4)for(let v of [66,71])spike(s*(v===66?14:8),v);
   else cut(s*13,62,2,5,cyan)
  }
 }
 // Plank floor and raised rear parapet
 for(let v=-5;v<8;v++){
  let a=w-Math.max(0,Math.abs(v)-2)*2;
  r(-a-1,y+v,2*a+3,1,ink);r(-a,y+v,2*a+1,1,v>=4?trim[1]:wood[v%3===0?0:2])
 }
 for(let x of [-w+4,0,w-4])box(x-2,y-8,5,5,L<3?wood:stone);
 if(L===1){
  box(-13,y+3,27,5,wood);r(-12,y+5,25,1,wood[0]);
  for(let a of [-13,0,12])box(a,y-4,2,9,wood);
  for(let n=-12;n<=12;n++){let dip=Math.round(1.6*Math.sin(Math.abs(n)*Math.PI/12));p(n,y-2+dip,wood[4]);p(n,y+1+dip,wood[4])}
 }else{
  let wall=L===2?wood:L===4?gold:stone;
  box(-w,y+2,w*2+1,5,wall);r(-w,y+5,2*w+1,1,trim[4]);
  for(let j=-2;j<=2;j++){
   let x=Math.round(j*(w-2)/2),v=y-(Math.abs(j)===2?4:2);
   box(x-2,v,5,6,wall);r(x-2,v,5,2,trim[2]);r(x-2,v,5,1,trim[4]);
   if(L===4)spike(x,v-1);
   if(L===5&&Math.abs(j)===2)cut(x,v-2,2,5,cyan)
  }
 }

 if(B.snowCap)for(let s of [-1,1]){
  r(s*(w-2)-2,y-5,5,2,B.snowCap);r(s*15-3,70,7,2,B.snowCap)
 }
 const steel=['#161b26','#364052','#5f7085','#abbec9','#ecfaff'],violet=['#2e104b','#51247c','#8747ce','#c183ff','#fae2ff'],
 hot=['#9c1814','#ea3e10','#ff8b14','#ffd554','#ffffcc'],bob=Math.round(1.5*Math.sin(time*4)),Y=y-9;
 box(-6,y-5,13,5,L>=3?gold:wood);
 function flare(x,v,pal){
  for(let i=-6;i<=6;i++){
   const h=Math.min(15,Math.round(12-1.45*Math.abs(i)+2*Math.sin(i*2+time*12)+2*Math.sin(time*8+i)));
   for(let j=0;j<h;j++)p(x+i+Math.round(j*.16*Math.sin(time*7+j*.3)),v-j,pal[Math.max(0,4-Math.floor(4*j/h+Math.abs(i)*.33))])
  }
  p(x+3,v-13+bob,pal[3]);p(x-4,v-11-bob,pal[2])
 }
 if(type==='arbalet'||type==='top'){
  const bow=type==='arbalet',mat=L===5?cyan:L===4?gold:L===1?wood:steel;
  box(-5,Y-1,11,6,steel);
  const A=Math.atan2(Math.sin(angle)/.58,Math.cos(angle));
  function pos(u,v){return [Math.round(Math.cos(A)*u-Math.sin(A)*v),Y+Math.round(.58*(Math.sin(A)*u+Math.cos(A)*v))]}
  function rod(u,v,X,V,k,d){const [x1,y1]=pos(u,v),[x2,y2]=pos(X,V);line(x1-Math.floor(d/2),y1-Math.floor(d/2),x2-Math.floor(d/2),y2-Math.floor(d/2),k,d)}
  const kick=release?3:0;
  if(bow){
   const span=12+L*2;
   for(let s of [-1,1]){
    rod(-5,s*span,release?6:-13,0,'#fff0c7',1);
    for(let [d,k] of [[5,ink],[3,mat[2]],[1,mat[4]]]){
     rod(-5,s*span,6,s*span*.55,k,d);rod(6,s*span*.55,9,0,k,d)
    }
    cut(...pos(-5,s*span),2,2,L===5?cyan:gold)
   }
   rod(-13-kick,0,11-kick,0,ink,8);rod(-13-kick,0,11-kick,0,trim[2],6);
   if(L===4)for(let i=-12;i<=0;i+=4)rod(i,-4,i,4,steel[3],2);
   if(!release)for(let v of L===5?[-6,0,6]:L>=3?[-4,4]:[0]){
    rod(-11,v,18,v,ink,3);rod(-11,v,18,v,'#fff1ae',1);
    cut(...pos(18,v),2,3,L===5?cyan:steel)
   }
  }else{
   const d=6+L;
   rod(-8-kick,0,15-kick,0,ink,d+3);rod(-8-kick,0,15-kick,0,mat[1],d);
   rod(-8-kick,-2,14-kick,-2,mat[3],3);
   for(let u of [-6,6,15]){rod(u-kick,-d/2,u-kick,d/2,ink,5);rod(u-kick,-d/2,u-kick,d/2,L>=3?gold[2]:steel[3],3)}
   const [mx,my]=pos(17-kick,0);
   const radius=Math.floor(d/2)+1;
   for(let j=-radius;j<=radius;j++){
    let half=Math.round(Math.sqrt(radius*radius-j*j)*.8);
    r(mx-half-1,my+j,2*half+3,1,ink);r(mx-half,my+j,2*half+1,1,j<0?mat[4]:mat[2]);
    if(half>1&&Math.abs(j)<radius-1)r(mx-half+1,my+j,2*half-1,1,L===5?cyan[1]:ink)
   }
   if(L===5)cut(mx,my,1,2,cyan);
   cut(...pos(0,4),4,4,trim);
   if(release)cut(...pos(21,0),4,5,hot)
  }
 }else if(type==='alev'){
  for(let x of L===4?[-9,9]:[0]){
   box(x-5,Y,11,6,L===2?stone:steel);box(x-7,Y-1,15,3,L>=3?gold:steel);
   for(let i=-3;i<=3;i+=3)r(x+i,Y+2,1,3,hot[2]);
   flare(x,Y-2,L===5?cyan:hot);
   if(L===3)for(let s of [-1,1])cut(9*s,Y-3,2,5,gold)
  }
 }else if(type==='kivilcim'){
  for(let x of L>=4?[-10,10]:[0]){
   box(x-2,Y-7,5,13,steel);
   for(let j=0;j<Math.min(4,L+1);j++){const d=4+j;box(x-d,Y+3-j*3,2*d+1,2,L>=3?gold:wood)}
   cut(x,Y-9,3,3,gold)
  }
  const q=bob*2;
  for(let s of [-1,1]){
   line(0,Y-8,s*6,Y-12+q,cyan[4],2);line(s*6,Y-12+q,s*10,Y-8,cyan[2],2);
   line(s*10,Y-8,s*14,Y-11-q,gold[4])
  }
  if(L===5){box(-4,Y-11+bob,9,9,cyan);cut(0,Y-7+bob,3,4,gold)}
 }else if(type==='buz'){
  for(let s of [-1,1]){
   if(L>=2)cut(s*7,Y,3,7,cyan);
   if(L>=3)cut(s*12,Y-3+bob,2,5,cyan)
  }
  cut(0,Y-2+bob,5,10,cyan);
  if(L>=4)for(let j=0;j<6;j++){
   const a=j*Math.PI/3+time*.7,x=Math.round(11*Math.cos(a)),v=Math.round(11*Math.sin(a));
   if(L===5)line(0,Y-2,x,Y-2+v,'white',2);
   cut(x,Y-2+v,1,2,cyan)
  }
 }else if(type==='buyucu'){
  box(-7,Y-1,15,7,L===1?wood:stone);box(-2,Y,5,5,violet);r(-1,Y+1,3,3,gold[4]);
  for(let i=0;i<12;i++){
   const d=12-i;r(-d-1,Y-i,2*d+3,1,ink);r(-d,Y-i,2*d+1,1,violet[i%3?2:1]);r(-d,Y-i,d,1,violet[i%3?3:2])
  }
  if(L>=3)cut(0,Y-9+bob,5,5,violet);
  if(L>=4)for(let j=0;j<3;j++){const a=time*2+2*Math.PI*j/3;cut(Math.round(14*Math.cos(a)),Y-6+Math.round(5*Math.sin(a)),2,3,L===5?cyan:violet)}
  if(L===5){r(-5,Y-9+bob,11,1,'white');r(0,Y-14+bob,1,11,'white')}
 }
 ctx.restore();
 if(B.tint){ctx.globalCompositeOperation='source-atop';ctx.fillStyle=B.tint;ctx.fillRect(0,0,64,80)}
 target.save();target.imageSmoothingEnabled=false;target.drawImage(tile,0,0);target.restore()
}
export function createFullTowerPackSpritesheet(biomeId='valley',time=0){
 const sheet=document.createElement('canvas');sheet.width=320;sheet.height=480;
 const g=sheet.getContext('2d');
 TOWER_TYPES.forEach((type,row)=>{for(let lv=1;lv<=5;lv++){
  g.save();g.translate((lv-1)*64,row*80);renderTowerByType(g,type,lv,biomeId,time);g.restore()
 }});
 return sheet
}
