/* Stjernesiktet: førstepersons romkamp fra cockpiten */
var cv=document.getElementById('c'),x=cv.getContext('2d'),H=720,W=1280,sk=1,F=1100,TAU=6.2832;
var cockpit=document.createElement('canvas');
function storrelse(){cv.width=innerWidth*(window.devicePixelRatio||1);cv.height=innerHeight*(window.devicePixelRatio||1);sk=cv.height/H;W=cv.width/sk;F=W*.85;lagCockpit()}
function rnd(a,b){return a+Math.random()*(b-a)}function klem(v,a,b){return v<a?a:v>b?b:v}
function lagre(){try{localStorage.setItem('stj1',JSON.stringify(SAVE))}catch(e){}}
function nytt(){return{niva:1,apne:1,penger:0,skrog:100,opp:{},venstre:false,folsom:1,grad:0,auto:true,best:0,vunnet:false}}
var SAVE=nytt();try{var t_=JSON.parse(localStorage.getItem('stj1'));if(t_)for(var k_ in t_)SAVE[k_]=t_[k_]}catch(e){}
function o_(n){return SAVE.opp[n]||0}
var GRADER=[{n:'LETT',fart:.62,skudd:.6,pause:2.2,skade:10,skjold:3,sikte:46,sjef:.6,samtidig:.6,penger:1.3},
 {n:'VANLIG',fart:.85,skudd:.85,pause:1.35,skade:16,skjold:1,sikte:18,sjef:.85,samtidig:.85,penger:1.1},
 {n:'VANSKELIG',fart:1,skudd:1,pause:1,skade:20,skjold:0,sikte:0,sjef:1,samtidig:1,penger:1}];
function gr(){return GRADER[SAVE.grad]||GRADER[0]}
/* ---------- tegnehjelp ---------- */
function sti(p,fill,st,lw,c){c=c||x;c.beginPath();for(var i=0;i<p.length;i+=2)i?c.lineTo(p[i],p[i+1]):c.moveTo(p[i],p[i+1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw||2;c.lineJoin='round';c.stroke()}}
function sirk(a,b,r,fill,st,lw){x.beginPath();x.arc(a,b,Math.max(0,r),0,TAU);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw||2;x.stroke()}}
function glod(a,b,r,farge){var g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,farge);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)}
function lin(a,b,c,d,f1,f2){var g=x.createLinearGradient(a,b,c,d);g.addColorStop(0,f1);g.addColorStop(1,f2);return g}
function tekst(t,a,b,s,f,just,maks){x.font='900 '+s+'px sans-serif';x.textAlign=just||'center';x.textBaseline='middle';x.lineWidth=s*.16;x.strokeStyle='rgba(0,0,10,.8)';x.lineJoin='round';x.strokeText(t,a,b,maks);x.fillStyle=f||'#fff';x.fillText(t,a,b,maks)}
function boks(a,b,w,h,r,f,st){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();if(f){x.fillStyle=f;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=3;x.stroke()}}
/* ---------- skipene (egne design), tegnet i enhetsstørrelse 100 ---------- */
var SKIP={
 veps:function(t){[-1,1].forEach(function(s){sti([s*20,-4,s*104,-46,s*86,8,s*24,14],lin(0,-46,0,20,'#c9a43a','#6b4d12'),'#1d1405',3);sti([s*78,-34,s*104,-46,s*94,-16],'#f4d261');sirk(s*88,-6,6,'#ff5533')});sti([0,-36,30,-8,20,28,0,38,-20,28,-30,-8],lin(0,-36,0,38,'#e8c75a','#7a5a18'),'#1d1405',3);sirk(0,-4,13,'#220');sirk(0,-4,8,'#ff3b2f');sirk(-3,-7,3,'#ffd0c0')},
 bolge:function(t){sti([0,-30,40,-8,100,-24,70,22,30,20,0,40,-30,20,-70,22,-100,-24,-40,-8],lin(0,-30,0,40,'#53d3c0','#12584f'),'#03211d',3);sirk(0,2,19,'#062b27','#9ff',3);sirk(0,2,9+Math.sin(t*9)*3,'#7fffe8');[-72,72].forEach(function(a){glod(a,14,22,'rgba(80,255,220,.9)')})},
 bryter:function(t){[-1,1].forEach(function(s){sti([s*26,-44,s*64,-60,s*84,0,s*64,60,s*26,44,s*46,0],lin(s*26,0,s*84,0,'#8b5cf6','#3b1d70'),'#150826',3)});sirk(0,0,34,lin(0,-34,0,34,'#cbd5e1','#475569'),'#111',3);sirk(0,0,15,Math.sin(t*14)>.3?'#ff2244':'#5a0b18','#111',3)},
 krysser:function(t){sti([-104,6,-70,-20,-24,-24,-14,-52,26,-52,38,-24,86,-16,108,6,70,34,-70,34],lin(0,-52,0,34,'#9aa6b8','#3a4252'),'#0c0f16',3);sti([-70,-20,86,-16,70,0,-60,0],'rgba(255,255,255,.12)');for(var i=0;i<9;i++)sirk(-60+i*16,12,3,(i+Math.floor(t*4))%3?'#ffd75e':'#554');sti([-8,-46,20,-46,20,-36,-8,-36],'#7fd4ff');[-52,52].forEach(function(a){sirk(a,-26,9,'#2a303c','#000',2);sti([a-3,-30,a+3,-30,a+2,-44,a-2,-44],'#666')})},
 legger:function(t){x.save();sti([-60,-30,60,-30,84,0,60,34,-60,34,-84,0],lin(0,-30,0,34,'#d9793a','#6e3311'),'#200d03',3);for(var i=-1;i<2;i++){sirk(i*36,8,13,'#2b1608','#000',2);sirk(i*36,8,5,'#f44')}sti([-24,-30,24,-30,14,-52,-14,-52],'#a5541f','#200d03',3);x.restore()},
 mine:function(t){x.save();x.rotate(t*1.5);for(var i=0;i<8;i++){x.rotate(TAU/8);sti([-9,-40,0,-70,9,-40],'#94a3b8','#111',2)}sirk(0,0,44,lin(0,-44,0,44,'#64748b','#1e293b'),'#000',4);sirk(0,0,14,Math.sin(t*10)>0?'#ff3030':'#601010');x.restore()},
 /* sjefene */
 korsar:function(t){sti([-150,0,-110,-44,-40,-30,0,-62,40,-30,110,-44,150,0,96,26,44,20,0,58,-44,20,-96,26],lin(0,-62,0,58,'#7d8597','#262b38'),'#07090d',3);sti([-150,0,-110,-44,-70,-10],'#a52a2a');sti([150,0,110,-44,70,-10],'#a52a2a');for(var i=0;i<14;i++)sirk(-92+i*14,8,2.5,'#ffd75e')},
 skumring:function(t){[-1,1].forEach(function(s){sti([s*30,-40,s*130,-50,s*160,-8,s*130,40,s*40,34],lin(0,-50,0,40,'#5b3f7a','#1c1030'),'#0a0512',3);glod(s*150,0,26,'rgba(255,90,220,.9)');for(var i=0;i<6;i++)sirk(s*(50+i*14),8,2.5,'#f0abfc')});sti([-34,-30,34,-30,46,20,0,46,-46,20],lin(0,-30,0,46,'#8d6bb0','#2c1a45'),'#0a0512',3)},
 solstorm:function(t){sti([0,-84,70,-30,160,-20,120,30,40,30,0,70,-40,30,-120,30,-160,-20,-70,-30],lin(0,-84,0,70,'#b8bcc8','#2e3140'),'#08090e',3);sti([0,-84,70,-30,0,-20,-70,-30],'rgba(255,200,90,.35)');sirk(0,8,28+Math.sin(t*5)*3,'#3a1208','#ffb347',4);glod(0,8,26,'rgba(255,170,60,.9)');for(var i=0;i<18;i++)sirk(-119+i*14,-10,2.5,'#9fe8ff')},
 leviatan:function(t){sti([-170,-6,-100,-52,-30,-40,0,-80,30,-40,100,-52,170,-6,130,44,60,28,30,66,-30,66,-60,28,-130,44],lin(0,-80,0,66,'#4a1520','#12060a'),'#ff4060',2);[-1,1].forEach(function(s){sti([s*100,-52,s*150,-90,s*136,-30],'#6b1f2c','#000',2)});sirk(-40,-8,11,'#ff3355');sirk(40,-8,11,'#ff3355');for(var i=0;i<12;i++)sirk(-77+i*14,22,2.5,'#ff8899');sti([-40,44,40,44,20,60,-20,60],'#000');for(var i=0;i<6;i++)sti([-36+i*13,44,-30+i*13,55,-24+i*13,44],'#f2e9e0')}};
/* base-hp, penger, radius i tegningen, størrelse */
var TYPE={veps:{hp:1,kr:15,r:80,s:.17,fart:.55},bolge:{hp:2,kr:30,r:78,s:.18,fart:.4},bryter:{hp:3,kr:45,r:70,s:.18,fart:.34},krysser:{hp:10,kr:120,r:100,s:.3,fart:.17},legger:{hp:4,kr:60,r:80,s:.2,fart:.22},mine:{hp:1,kr:10,r:55,s:.11,fart:.3}};
/* svake punkter: [x,y,radius,hp] – kjernen (siste) åpnes når de andre er borte */
var SJEF={korsar:{n:'KORSAR-IX',kr:350,p:[[-112,-4,24,8],[112,-4,24,8],[0,4,30,20]],cd:2.4},
 skumring:{n:'SKUMRING',kr:600,p:[[-124,-4,28,18],[124,-4,28,18],[0,2,28,30]],cd:1.9},
 solstorm:{n:'SOLSTORM',kr:900,p:[[0,-50,22,22],[-82,6,22,22],[82,6,22,22],[0,8,30,45]],cd:1.6},
 leviatan:{n:'LEVIATAN',kr:1500,p:[[-138,-52,26,30],[138,-52,26,30],[-40,-8,20,26],[40,-8,20,26],[0,50,30,70]],cd:1.25}};
var NIVA=[null,
 {n:'Grensevakt',f:['#02030c','#0b1640'],t:'#3b6bd6',e:{veps:16,bolge:2}},
 {n:'Asteroidebeltet',f:['#0a0705','#2a1d12'],t:'#8a6a45',stein:14,e:{veps:14,bolge:7,krysser:1}},
 {n:'Korsarens bakhold',f:['#0b0312','#2b0b3a'],t:'#c026d3',e:{veps:10,bolge:8,krysser:2},sjef:'korsar'},
 {n:'Vrakkirkegården',f:['#0c0503','#2f140a'],t:'#b45309',skrot:12,e:{veps:14,bolge:8,krysser:2,legger:2}},
 {n:'Isringen',f:['#02080f','#0b3045'],t:'#67e8f9',stein:12,is:1,e:{veps:14,bolge:8,bryter:5,krysser:2}},
 {n:'Tvillingportene',f:['#060214','#1e1250'],t:'#818cf8',e:{veps:12,bolge:8,bryter:6,krysser:2},sjef:'skumring'},
 {n:'Ringverdenen',f:['#0d0802','#3f2705'],t:'#fbbf24',ring:1,e:{veps:20,bolge:10,bryter:6,legger:3}},
 {n:'Giftskyene',f:['#020a04','#0d3018'],t:'#4ade80',e:{veps:16,bolge:12,bryter:7,krysser:3,legger:3}},
 {n:'Solstormen',f:['#120502','#4a1604'],t:'#fb923c',ring:1,e:{veps:14,bolge:10,bryter:6,krysser:3},sjef:'solstorm'},
 {n:'Svarthullet',f:['#000','#170a2e'],t:'#a855f7',hull:1,stein:8,e:{veps:22,bolge:14,bryter:8,krysser:4,legger:3}},
 {n:'Siste forsvarslinje',f:['#0c0208','#330818'],t:'#f43f5e',skrot:8,e:{veps:26,bolge:16,bryter:10,krysser:5,legger:4}},
 {n:'Kjernesektoren',f:['#100000','#400505'],t:'#ef4444',ring:1,alarm:1,e:{veps:18,bolge:12,bryter:8,krysser:4,legger:2},sjef:'leviatan'}];
var BUTIKK=[
 {id:'styrke',n:'Våpenstyrke',d:'Mer skade per skudd',p:[250,500,900,1400]},
 {id:'takt',n:'Skuddtakt',d:'Skyter raskere',p:[350,700,1100]},
 {id:'dobbel',n:'Dobbel laser',d:'To stråler, lettere å treffe',p:[300]},
 {id:'spredning',n:'Spredeskudd',d:'Treffer tre mål på én gang',p:[900]},
 {id:'plasma',n:'Plasmakanon',d:'Smell som tar de rundt',p:[650]},
 {id:'skjold',n:'Skjold +1',d:'Tåler ett treff til',p:[200,400,700,1100]},
 {id:'lading',n:'Rask lading',d:'Skjoldet kommer fort tilbake',p:[400,800]},
 {id:'puls',n:'Nødpuls',d:'Knuser skudd når skjoldet ryker',p:[550]},
 {id:'magnet',n:'Kredittmagnet',d:'20 % mer penger',p:[300]},
 {id:'rep',n:'Reparasjon',d:'+35 % skrog',p:[150]}];
/* ---------- spilltilstand ---------- */
var state='meny',G=null,stjerner=[],stein=[],ui=[],tid=0,knapper={};
for(var i=0;i<320;i++)stjerner.push({a:rnd(-2.2,2.2),b:rnd(-1.3,1.3),s:rnd(.6,2.4),f:rnd(0,9)});
function maksSkjold(){return 3+gr().skjold+o_('skjold')}
function start(n){SAVE.niva=n;if(SAVE.skrog<40)SAVE.skrog=40;lagre();var L=NIVA[n],ko=[];for(var k in L.e)for(var i=0;i<L.e[k];i++)ko.push(k);
 ko.sort(function(){return Math.random()-.5});/* de tunge kommer ikke helt først */
 ko.sort(function(a,b){return (a==='krysser'?1:0)*(Math.random()<.7?1:0)-(b==='krysser'?1:0)*(Math.random()<.7?1:0)});
 G={n:n,L:L,ko:ko,antall:ko.length,drept:0,tjent:0,fi:[],sk:[],p:[],str:[],cx:0,cy:0,neste:1.5,skjold:maksSkjold(),skrog:SAVE.skrog,vent:0,cool:0,rist:0,blink:0,hit:0,t:0,sjef:null,sjefFerdig:!L.sjef,slutt:0,msg:'NIVÅ '+n+': '+L.n.toUpperCase(),msgT:2.8,startPenger:SAVE.penger};
 stein=[];for(var i=0;i<(L.stein||0)+(L.skrot||0);i++)stein.push({a:rnd(-1.7,1.7),b:rnd(-.8,.8),r:rnd(14,70),v:rnd(-.02,.02),rot:rnd(0,6),skrot:i>=(L.stein||0)});
 state='spill';Lyd.musikk('kamp')}
function si(m,t){G.msg=m;G.msgT=t||2}
function nyFiende(type,a,b,z){var d=TYPE[type],hp=Math.round(d.hp*(type==='veps'?(G.n>=9?3:G.n>=4?2:1):1+(G.n-1)*.25));
 var e={type:type,a:a!==undefined?a:G.cx*.6+rnd(-.75,.75),b:b!==undefined?b:G.cy*.5+rnd(-.34,.3),z:z||10,hp:hp,maks:hp,t:rnd(0,9),va:rnd(-.09,.09),vb:rnd(-.04,.04),cd:rnd(1.8,4.5),hit:0};
 e.a=klem(e.a,-1.25,1.25);e.b=klem(e.b,-.55,.55);e.a0=e.a;e.b0=e.b;G.fi.push(e);return e}
function nySjef(){var k=G.L.sjef,d=SJEF[k];G.sjef={type:k,d:d,a:G.cx,b:-.05,z:9,t:0,cd:3,hit:0,dead:0,p:d.p.map(function(q){return{x:q[0],y:q[1],r:q[2],hp:Math.ceil(q[3]*gr().sjef),maks:Math.ceil(q[3]*gr().sjef)}})};si('ADVARSEL! '+d.n+' – skyt ringene!',3.5);Lyd.fx('alarm');Lyd.musikk('sjef')}
function skjermpos(a,b){return{x:W/2+(a-G.cx)*F,y:H*.45+(b-G.cy)*F}}
function str(e){return TYPE[e.type].s*F/(e.z+.5)/50*1.15}
function eksplosjon(px,py,r,stor){for(var i=0;i<(stor?70:22);i++){var v=rnd(40,r*6),q=rnd(0,TAU);G.p.push({x:px,y:py,vx:Math.cos(q)*v,vy:Math.sin(q)*v,r:rnd(2,r*.16+3),f:['#fff7c2','#ffb020','#ff5a1f','#aab'][i%4],l:rnd(.3,1)})}G.p.push({x:px,y:py,ring:r*.4,vr:r*4,l:.4})}
function drep(e){var i=G.fi.indexOf(e);if(i<0)return;G.fi.splice(i,1);var kr=Math.round(TYPE[e.type].kr*(o_('magnet')?1.2:1)*gr().penger);SAVE.penger+=kr;G.tjent+=kr;if(e.type!=='mine')G.drept++;var q=skjermpos(e.a,e.b),r=TYPE[e.type].r*str(e);eksplosjon(q.x,q.y,Math.max(30,r),e.type==='krysser');G.p.push({x:q.x,y:q.y,t:'+'+kr,vx:0,vy:-60,l:.9});Lyd.fx('boom')}
function skade(){if(G.slutt)return;G.rist=.3;G.vent=Math.max(1.6,5-o_('lading')*1.6);
 if(G.skjold>=1){G.skjold-=1;G.blink=.25;Lyd.fx('skjold');if(G.skjold<1){Lyd.fx('alarm');si('SKJOLDET ER NEDE!',1.6);if(o_('puls')){G.sk=[];G.fi.forEach(function(e){e.z=Math.min(10,e.z+4)});Lyd.fx('puls');G.p.push({x:W/2,y:H/2,ring:40,vr:2400,l:.6})}}}
 else{G.skrog-=gr().skade;G.blink=.4;Lyd.fx('skrog');if(G.skrog<=0){G.skrog=0;state='tapt';SAVE.penger=G.startPenger+Math.round(G.tjent*.5);SAVE.skrog=100;lagre();Lyd.fx('tap');Lyd.musikk('tittel')}}}
function mal(){/* alt som kan treffes, nærmest først */var l=[];
 G.sk.forEach(function(s){var q=skjermpos(s.a,s.b);l.push({x:q.x,y:q.y,r:18+60/(s.z+.6),z:s.z,skudd:s})});
 G.fi.forEach(function(e){var q=skjermpos(e.a,e.b);l.push({x:q.x,y:q.y,r:TYPE[e.type].r*str(e)*.8,z:e.z,fi:e})});
 var s=G.sjef;if(s&&!s.dead){var q=skjermpos(s.a,s.b),m=sjefSkala(s),andre=s.p.slice(0,-1).some(function(p){return p.hp>0});s.p.forEach(function(p,i){if(p.hp>0&&(i<s.p.length-1||!andre))l.push({x:q.x+p.x*m,y:q.y+p.y*m,r:p.r*m,z:s.z,del:p})})}
 return l.sort(function(a,b){return a.z-b.z})}
function sjefSkala(s){return F*.34/(s.z+.4)/100*1.25}
function skadeMal(m,d){if(m.skudd){var i=G.sk.indexOf(m.skudd);if(i>=0){G.sk.splice(i,1);SAVE.penger+=5;G.tjent+=5;eksplosjon(m.x,m.y,22);Lyd.fx('treff')}}
 else if(m.fi){m.fi.hp-=d;m.fi.hit=.1;if(m.fi.hp<=0)drep(m.fi);else Lyd.fx('treff')}
 else if(m.del){m.del.hp-=d;m.del.t=.1;G.sjef.hit=.06;Lyd.fx('treff');if(m.del.hp<=0){eksplosjon(m.x,m.y,m.r*2,true);Lyd.fx('boom')}
  if(G.sjef.p[G.sjef.p.length-1].hp<=0){G.sjef.dead=.01;var kr=G.sjef.d.kr;SAVE.penger+=kr;G.tjent+=kr;si(G.sjef.d.n+' ER KNUST!  +'+kr,3);Lyd.fx('storboom');G.fi=[];G.sk=[]}
  else if(!G.sjef.p.slice(0,-1).some(function(p){return p.hp>0})&&!G.sjef.aapen){G.sjef.aapen=true;si('KJERNEN ER ÅPEN!',2);Lyd.fx('alarm')}}}
function slarken(){return(o_('dobbel')?52:26)+gr().sikte}
function skyt(){if(state!=='spill'||G.cool>0||G.slutt)return;G.cool=.25*Math.pow(.8,o_('takt'));
 var d=1+o_('styrke'),cx=W/2,cy=H*.45,slark=slarken(),l=mal(),treff=[];
 var sider=o_('spredning')?[0,-150,150]:[0];
 sider.forEach(function(dx){var h=null;for(var i=0;i<l.length;i++){var m=l[i];if(treff.indexOf(m)<0&&Math.hypot(m.x-cx-dx,m.y-cy)<m.r+slark){h=m;break}}if(h){treff.push(h)}
  G.str.push({x:h?h.x:cx+dx,y:h?h.y:cy,l:.12,d:!!o_('dobbel'),p:!!o_('plasma')})});
 treff.forEach(function(h){G.hit=.15;skadeMal(h,d);if(o_('plasma')){eksplosjon(h.x,h.y,40);l.forEach(function(m){if(m!==h&&Math.hypot(m.x-h.x,m.y-h.y)<110+m.r)skadeMal(m,Math.ceil(d/2))})}});
 Lyd.fx(o_('plasma')?'plasma':'laser')}
/* ---------- styring ---------- */
var spak={id:null,x:0,y:0,dx:0,dy:0},fyr={id:null},taster={};
function spakSide(){return SAVE.venstre?1:0}
function spakHjem(){return{x:spakSide()?W-170:170,y:H-165}}
function fyrHjem(){return{x:spakSide()?170:W-170,y:H-165}}
function pos(e){return{x:e.clientX*(cv.width/innerWidth)/sk,y:e.clientY*(cv.height/innerHeight)/sk}}
cv.addEventListener('pointerdown',function(e){e.preventDefault();Lyd.init();var p=pos(e);
 for(var i=ui.length-1;i>=0;i--){var u=ui[i];if(p.x>=u.x&&p.x<=u.x+u.w&&p.y>=u.y&&p.y<=u.y+u.h){ui=[];u.fn();return}}
 if(state!=='spill')return;
 var venstreHalv=p.x<W/2,erSpak=spakSide()?!venstreHalv:venstreHalv;
 if(erSpak&&spak.id===null){spak.id=e.pointerId;var h=spakHjem();spak.x=klem(p.x,h.x-90,h.x+90);spak.y=klem(p.y,h.y-90,h.y+60);flytt(p)}
 else if(!erSpak){fyr.id=e.pointerId;skyt()}});
function flytt(p){var dx=p.x-spak.x,dy=p.y-spak.y,d=Math.hypot(dx,dy),R=95;if(d>R){dx*=R/d;dy*=R/d}spak.dx=dx/R;spak.dy=dy/R}
cv.addEventListener('pointermove',function(e){if(e.pointerId===spak.id)flytt(pos(e))});
function slipp(e){if(e.pointerId===spak.id){spak.id=null;spak.dx=spak.dy=0}if(e.pointerId===fyr.id)fyr.id=null}
addEventListener('pointerup',slipp);addEventListener('pointercancel',slipp);
addEventListener('keydown',function(e){taster[e.code]=1;Lyd.init()});addEventListener('keyup',function(e){taster[e.code]=0});
function appPause(){Lyd.pause();if(state==='spill')state='pause';spak.id=fyr.id=null;spak.dx=spak.dy=0}
function appResume(){Lyd.fortsett()}
/* ---------- oppdatering ---------- */
function oppdater(dt){tid+=dt;if(state!=='spill')return;G.t+=dt;G.msgT-=dt;G.cool-=dt;G.rist-=dt;G.blink-=dt;G.hit-=dt;G.vent-=dt;
 var ix=spak.dx+(taster.ArrowRight||0)-(taster.ArrowLeft||0),iy=spak.dy+(taster.ArrowDown||0)-(taster.ArrowUp||0),f=1.25*SAVE.folsom;
 G.cx=klem(G.cx+ix*Math.abs(ix)*f*dt*(Math.abs(ix)<.4?1.6:1),-1.3,1.3);G.cy=klem(G.cy+iy*Math.abs(iy)*f*.75*dt*(Math.abs(iy)<.4?1.6:1),-.6,.6);
 var naer=null,nd=1e9;mal().forEach(function(m){var d_=Math.hypot(m.x-W/2,m.y-H*.45);if(d_<nd){nd=d_;naer=m}});
 if(SAVE.grad===0&&naer&&nd<170&&Math.abs(ix)<.5&&Math.abs(iy)<.5){G.cx+=(naer.x-W/2)/F*dt*1.8;G.cy+=(naer.y-H*.45)/F*dt*1.8}
 if(fyr.id!==null||taster.Space||(SAVE.auto&&naer&&nd<naer.r+slarken()))skyt();
 if(G.vent<=0&&G.skjold<maksSkjold())G.skjold=Math.min(maksSkjold(),G.skjold+dt*(.5+o_('lading')*.5));
 var fart=1+(G.n-1)*.055;
 /* varsel inne i skipet, én gang per nivå */
 if(!G.oppdragGjort&&!G.slutt&&G.drept>=Math.ceil(G.antall/2)){startOppdrag();return}
 /* nye fiender */
 G.neste-=dt;var samtidig=Math.max(2,Math.round(Math.min(8,3+Math.floor(G.n/2.5))*gr().samtidig));
 if(G.ko.length&&G.neste<=0&&G.fi.length<samtidig&&!(G.sjef&&!G.sjef.dead)){var t=G.ko.shift();nyFiende(t);if(t==='bryter'&&G.ko[0]==='bryter'){G.ko.shift();nyFiende(t)}G.neste=rnd(.7,1.5)*Math.max(.55,1-G.n*.035)}
 if(!G.ko.length&&!G.sjefFerdig&&G.fi.length<=1){G.sjefFerdig=true;nySjef()}
 for(var i=G.fi.length-1;i>=0;i--){var e=G.fi[i];if(!e)continue;var d=TYPE[e.type];e.t+=dt;e.hit-=dt;e.z-=d.fart*gr().fart*fart*(e.z>5?3:1)*dt*(e.type==='veps'?1.2:1);
  if(e.type==='bolge'){e.a=e.a0+Math.sin(e.t*1.8)*.24;e.b=e.b0+Math.sin(e.t*2.7)*.09}
  else if(e.type==='veps'){e.a+=e.va*dt+(e.z<2.4?(e.va>0?.22:-.22)*dt:0);e.b+=e.vb*dt}
  else if(e.type!=='mine'){e.a=e.a0+Math.sin(e.t*.5)*.14;e.b=e.b0+Math.sin(e.t*.8)*.04}
  if(e.type==='krysser'&&e.z<2.6)e.z=2.6;if(e.type==='legger'&&e.z<3.4)e.z=3.4;
  e.cd-=dt;
  if(e.cd<=0&&e.z<7.5){e.cd=gr().pause*rnd(3.2,6)*Math.max(.5,1-G.n*.04);
   if(e.type==='legger'){nyFiende('mine',e.a+rnd(-.12,.12),e.b+rnd(-.05,.08),e.z-.3)}
   else if(e.type==='krysser'){G.sk.push({a:e.a-.07,b:e.b,z:e.z},{a:e.a+.07,b:e.b,z:e.z+.5});Lyd.fx('fiendeskudd')}
   else if(e.type==='bryter'||(G.n>=2&&Math.random()<.45)){G.sk.push({a:e.a,b:e.b,z:e.z});Lyd.fx('fiendeskudd')}}
  if(e.z<.45){G.fi.splice(i,1);if(e.type!=='mine')G.ko.push(e.type);skade();if(state!=='spill')return}}
 var s=G.sjef;
 if(s){s.t+=dt;s.hit-=dt;
  if(s.dead){s.dead+=dt;if(Math.random()<dt*14){var q=skjermpos(s.a,s.b),m=sjefSkala(s);eksplosjon(q.x+rnd(-140,140)*m,q.y+rnd(-60,60)*m,50)}if(s.dead>2.2)G.sjef=null}
  else{s.z+=(3.1-s.z)*dt*.6;s.a=klem(s.a+(Math.sin(s.t*.35)*.55-s.a)*dt*.7,-1,1);s.b=-.06+Math.sin(s.t*.7)*.09;s.cd-=dt;
   if(s.cd<=0){s.cd=s.d.cd*gr().pause;s.kn=(s.kn||0)+1;var antall=s.type==='korsar'?2:s.type==='leviatan'?3:2;for(var i=0;i<antall;i++)G.sk.push({a:s.a+(i-(antall-1)/2)*.16,b:s.b+rnd(-.03,.08),z:s.z+i*.25});Lyd.fx('fiendeskudd');
    if(s.type!=='korsar'&&s.kn%4===0){nyFiende('veps',s.a-.3,s.b,s.z+1);nyFiende('veps',s.a+.3,s.b,s.z+1)}}}}
 for(var i=G.sk.length-1;i>=0;i--){var k=G.sk[i];k.z-=(1.05+G.n*.035)*gr().skudd*dt;if(k.z<.45){G.sk.splice(i,1);skade();if(state!=='spill')return}}
 G.p.forEach(function(p){p.l-=dt;if(p.ring!==undefined)p.ring+=p.vr*dt;else{p.x+=p.vx*dt;p.y+=p.vy*dt}});G.p=G.p.filter(function(p){return p.l>0});
 G.str.forEach(function(l){l.l-=dt});G.str=G.str.filter(function(l){return l.l>0});
 stein.forEach(function(r){r.a+=r.v*dt;r.rot+=r.v*8*dt});
 if(!G.ko.length&&G.sjefFerdig&&!G.sjef&&!G.fi.length&&!G.sk.length){G.slutt+=dt;if(G.slutt>1.2){var bonus=50*G.n;SAVE.penger+=bonus;G.bonus=bonus;SAVE.skrog=Math.round(G.skrog);
   if(G.n>=NIVA.length-1){state='vunnet';SAVE.vunnet=true}else{state='butikk';SAVE.niva=G.n+1;SAVE.apne=Math.max(SAVE.apne,G.n+1)}SAVE.best=Math.max(SAVE.best,G.n);lagre();Lyd.fx('seier');Lyd.musikk('tittel')}}}
/* ---------- tegning ---------- */
var skyer={};
function taake(farge){if(skyer[farge])return skyer[farge];var c=document.createElement('canvas');c.width=c.height=256;var q=c.getContext('2d');
 for(var i=0;i<46;i++){var v=rnd(0,TAU),r=rnd(0,78),a=128+Math.cos(v)*r*1.2,b=128+Math.sin(v)*r*.65,R=rnd(18,48),g=q.createRadialGradient(a,b,0,a,b,R);g.addColorStop(0,i%5===0?'rgba(255,255,255,.12)':farge);g.addColorStop(1,'rgba(0,0,0,0)');q.globalAlpha=.2;q.fillStyle=g;q.fillRect(a-R,b-R,R*2,R*2)}return skyer[farge]=c}
function planet(a,b,R,f){glod(a,b,R*1.6,f);var g=x.createRadialGradient(a-R*.45,b-R*.45,R*.1,a,b,R*1.1);g.addColorStop(0,'#fff');g.addColorStop(.18,f);g.addColorStop(1,'#04030a');sirk(a,b,R,g);
 x.save();x.beginPath();x.arc(a,b,R,0,TAU);x.clip();x.globalAlpha=.22;for(var i=-3;i<4;i++){x.beginPath();x.ellipse(a,b+i*R*.27,R*1.2,R*(.05+(i&1)*.04),-.2,0,TAU);x.fillStyle=i&1?'#000':'#fff';x.fill()}x.globalAlpha=.4;[[-.3,.2,.14],[.25,-.35,.09],[.1,.45,.07]].forEach(function(p){sirk(a+p[0]*R,b+p[1]*R,p[2]*R,'rgba(0,0,0,.5)')});x.restore();sirk(a,b,R,null,'rgba(200,230,255,.45)',3)}
function fartsstriper(){x.lineCap='round';for(var i=0;i<46;i++){var v=i*2.399,u=(tid*(.35+(i%5)*.07)+i*.137)%1,r=30+u*u*W*.66,r2=r+6+u*u*60,cx=W/2,cy=H*.45;x.beginPath();x.moveTo(cx+Math.cos(v)*r,cy+Math.sin(v)*r);x.lineTo(cx+Math.cos(v)*r2,cy+Math.sin(v)*r2);x.strokeStyle='rgba(190,220,255,'+u*.5+')';x.lineWidth=1+u*2;x.stroke()}}
function bakgrunn(cx,cy,L){var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,L.f[0]);g.addColorStop(1,L.f[1]);x.fillStyle=g;x.fillRect(-30,-30,W+60,H+60);
 function P(a,b,dyp){return{x:W/2+(a-cx*dyp)*F,y:H*.45+(b-cy*dyp)*F}}
 [[-.8,-.3,420],[.7,.2,360],[.1,-.5,300],[1.5,-.1,380],[-1.6,.25,330]].forEach(function(n){var q=P(n[0],n[1],.8);var R=n[2]*1.7;x.globalAlpha=.85;x.drawImage(taake(L.t),q.x-R,q.y-R,R*2,R*2);x.globalAlpha=1});
 stjerner.forEach(function(s){var q=P(s.a,s.b,.7+s.s*.12);if(q.x<-4||q.x>W+4||q.y<-4||q.y>H+4)return;x.globalAlpha=.55+.45*Math.sin(tid*2+s.f);x.fillStyle=s.f>7?'#ffd9a8':s.f<2?'#bfe0ff':'#fff';x.fillRect(q.x,q.y,s.s*1.3,s.s*1.3);if(s.s>2.25){x.fillRect(q.x-4,q.y+1,11,1);x.fillRect(q.x+1,q.y-4,1,11)}});x.globalAlpha=1;
 var q=P(.75,-.22,.85);
 if(L.ring){planet(q.x,q.y,130,L.t);x.save();x.translate(q.x,q.y);x.rotate(-.3);x.scale(1,.24);sirk(0,0,230,null,'rgba(255,220,150,.55)',26);sirk(0,0,275,null,'rgba(255,220,150,.25)',14);x.restore()}
 else if(L.hull){glod(q.x,q.y,300,'rgba(190,110,255,.8)');x.save();x.translate(q.x,q.y);x.rotate(tid*.15);x.scale(1,.45);for(var i=0;i<4;i++){x.beginPath();x.arc(0,0,120+i*30,i*1.7,i*1.7+4.2);x.strokeStyle='rgba(255,190,255,'+(.6-i*.12)+')';x.lineWidth=12;x.stroke()}x.restore();sirk(q.x,q.y,88,'#000')}
 else{planet(q.x,q.y,96,L.t)}
 stein.forEach(function(r){var q=P(r.a,r.b,1);if(q.x<-100||q.x>W+100)return;x.save();x.translate(q.x,q.y);x.rotate(r.rot);var R=r.r;
  if(r.skrot){sti([-R,-R*.2,-R*.1,-R*.5,R*.9,-R*.1,R*.3,R*.1,R*.5,R*.5,-R*.4,R*.3],'#4a3428','#1a0f0a',2);sti([-R*.3,-R*.3,R*.3,-R*.2,0,R*.1],'#6b4a36')}
  else sti([-R,0,-R*.6,-R*.7,R*.1,-R*.9,R*.8,-R*.5,R,R*.2,R*.4,R*.8,-R*.5,R*.7],lin(-R,-R,R,R,L.is?'#c8f4ff':'#8d7a66',L.is?'#23586e':'#2b211a'),'#120d09',2);x.restore()})}
var MOTOR={veps:['#ff9d3b',[[-55,14],[55,14]]],bolge:['#5cffe0',[[-48,22],[48,22]]],bryter:['#b98cff',[[-60,54],[60,54]]],krysser:['#6cc8ff',[[-80,34],[-30,36],[30,36],[80,34]]],legger:['#ffb14a',[[-40,34],[40,34]]],
 korsar:['#ff7a3b',[[-96,26],[-44,40],[44,40],[96,26]]],skumring:['#ff6be0',[[-110,38],[110,38]]],solstorm:['#ffc04a',[[-110,30],[0,70],[110,30]]],leviatan:['#ff4466',[[-60,44],[0,68],[60,44]]]};
function skip(type,px,py,s,hit){x.save();x.translate(px,py);x.scale(s,s);var m=MOTOR[type];
 if(m){x.globalCompositeOperation='lighter';m[1].forEach(function(p,i){glod(p[0],p[1],34+Math.sin(tid*22+i*2)*7,m[0]);glod(p[0],p[1],12,'#ffffff')});x.globalCompositeOperation='source-over'}
 x.shadowColor=m?m[0]:'#8fd0ff';x.shadowBlur=22*sk;SKIP[type](tid+px*.001);x.shadowBlur=0;
 if(type!=='mine'){x.globalCompositeOperation='lighter';x.globalAlpha=.16;var g=x.createLinearGradient(-90,-60,60,50);g.addColorStop(0,'#dff4ff');g.addColorStop(.45,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.ellipse(0,-6,78,26,0,0,TAU);x.fill();x.globalAlpha=1;x.globalCompositeOperation='source-over'}
 x.restore();if(hit>0){x.globalAlpha=.55;glod(px,py,120*s,'#fff');x.globalAlpha=1}}
function lagCockpit(){cockpit.width=cv.width;cockpit.height=cv.height;var c=cockpit.getContext('2d');c.setTransform(sk,0,0,sk,0,0);
 function gr(y0,y1){var g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#3b4254');g.addColorStop(1,'#0d1017');return g}
 sti([0,0,W*.13,0,W*.03,H*.34,0,H*.4],gr(0,H*.4),'#697391',4,c);sti([W,0,W*.87,0,W*.97,H*.34,W,H*.4],gr(0,H*.4),'#697391',4,c);
 sti([0,0,W,0,W,14,W*.62,14,W*.58,34,W*.42,34,W*.38,14,0,14],gr(0,34),'#697391',3,c);
 sti([0,H*.4,26,H*.55,70,H*.8,W*.24,H*.83,W*.34,H-104,W*.66,H-104,W*.76,H*.83,W-70,H*.8,W-26,H*.55,W,H*.4,W,H,0,H],gr(H*.6,H),'#7480a3',5,c);
 [W*.07,W*.93].forEach(function(a){sti([a-26,H*.66,a+26,H*.66,a+10,H*.76,a-10,H*.76],'#232838','#8b95b8',3,c)});
 c.strokeStyle='rgba(150,170,220,.25)';c.lineWidth=2;for(var i=0;i<6;i++){c.beginPath();c.moveTo(W*.36+i*12,H-100);c.lineTo(W*.3+i*8,H);c.moveTo(W*.64-i*12,H-100);c.lineTo(W*.7-i*8,H);c.stroke()}
 c.shadowColor='#38bdf8';c.shadowBlur=14*sk;c.strokeStyle='#67d8ff';c.lineWidth=3;c.beginPath();c.moveTo(26,H*.56);c.lineTo(70,H*.8);c.lineTo(W*.24,H*.83);c.lineTo(W*.34,H-104);c.lineTo(W*.66,H-104);c.lineTo(W*.76,H*.83);c.lineTo(W-70,H*.8);c.lineTo(W-26,H*.56);c.stroke();c.shadowBlur=0;
 [[W*.245-14,H-106,198,100],[W*.755-190,H-92,210,84]].forEach(function(r){c.fillStyle='rgba(4,14,32,.85)';c.strokeStyle='#4f8fd0';c.lineWidth=2;c.fillRect(r[0],r[1],r[2],r[3]);c.strokeRect(r[0],r[1],r[2],r[3])});
 [[18,H*.6],[60,H*.86],[W*.22,H*.9],[W*.13-14,30],[W*.04,H*.3]].forEach(function(p){[p,[W-p[0],p[1]]].forEach(function(n){c.beginPath();c.arc(n[0],n[1],5,0,TAU);c.fillStyle='#aab4d4';c.fill();c.fillStyle='#2a3044';c.fillRect(n[0]-4,n[1]-1,8,2)})});
 for(var i=0;i<22;i++){c.fillStyle=['#f87171','#fbbf24','#4ade80','#60a5fa'][i%4];c.fillRect(i<11?14+i*16:W-190+(i-11)*16,H-16,9,6)}}
function knapp(a,b,w,h,t,f,fn,s){ui.push({x:a,y:b,w:w,h:h,fn:function(){Lyd.fx('pip');fn()}});boks(a,b,w,h,16,f,'rgba(200,220,255,.8)');tekst(t,a+w/2,b+h/2,s||32,'#fff','center',w-18)}
function maaler(a,b,w,v,f,navn){boks(a,b,w,18,9,'rgba(0,0,0,.65)','rgba(160,180,230,.5)');if(v>0)boks(a+3,b+3,Math.max(12,(w-6)*v),12,6,f);tekst(navn,a+w/2,b-13,17,'#cdd8ff')}
function tegnSpill(){var L=G.L;x.save();if(G.rist>0)x.translate(rnd(-9,9),rnd(-7,7));bakgrunn(G.cx,G.cy,L);fartsstriper();
 var alt=G.fi.map(function(e){return{z:e.z,fn:function(){var q=skjermpos(e.a,e.b),s=str(e);if(e.type==='mine')s*=1.1;skip(e.type,q.x,q.y,s,e.hit);
    if(e.maks>3&&e.hp<e.maks){var w=TYPE[e.type].r*s*1.4;boks(q.x-w/2,q.y-TYPE[e.type].r*s-16,w,8,4,'#000');boks(q.x-w/2,q.y-TYPE[e.type].r*s-16,Math.max(8,w*e.hp/e.maks),8,4,'#ff4f6d')}}}})
  .concat(G.sk.map(function(k){return{z:k.z,fn:function(){var q=skjermpos(k.a,k.b),r=12+66/(k.z+.5);glod(q.x,q.y,r*2.1,'rgba(255,50,60,.9)');sirk(q.x,q.y,r*.6,'#ffe1d6');sirk(q.x,q.y,r*(.9+Math.sin(tid*25)*.12),null,'#ff3344',4)}}}));
 var s=G.sjef;if(s)alt.push({z:s.z,fn:function(){var q=skjermpos(s.a,s.b),m=sjefSkala(s);if(s.dead)x.globalAlpha=Math.max(0,1-s.dead/2.2);skip(s.type,q.x,q.y,m,0);
   if(!s.dead){var andre=s.p.slice(0,-1).some(function(p){return p.hp>0});s.p.forEach(function(p,i){if(p.hp<=0){sirk(q.x+p.x*m,q.y+p.y*m,p.r*m*.7,'rgba(0,0,0,.75)');return}var apen=i<s.p.length-1||!andre;p.t-=.016;
     sirk(q.x+p.x*m,q.y+p.y*m,p.r*m*(1+Math.sin(tid*8)*.08),p.t>0?'rgba(255,255,255,.7)':apen?'rgba(120,255,140,.25)':'rgba(120,130,160,.25)',apen?'#6dff8a':'#8b93ab',4)})}x.globalAlpha=1}});
 alt.sort(function(a,b){return b.z-a.z}).forEach(function(o){o.fn()});
 /* laserstråler fra kanonene */
 G.str.forEach(function(l){var farge=l.p?'#d946ef':'#3dff6a';[[W*.07,H*.7],[W*.93,H*.7]].forEach(function(k){(l.d?[-14,14]:[0]).forEach(function(o){x.lineCap='round';x.globalAlpha=Math.min(1,l.l*10);
   var t=1-l.l/.12,ax=k[0]+(l.x+o-k[0])*t*.5,ay=k[1]+(l.y-k[1])*t*.5;x.beginPath();x.moveTo(ax,ay);x.lineTo(l.x+o,l.y);x.strokeStyle=farge;x.lineWidth=l.p?16:9;x.stroke();x.strokeStyle='#fff';x.lineWidth=3;x.stroke();x.globalAlpha=1})});glod(l.x,l.y,30,farge)});
 G.p.forEach(function(p){x.globalCompositeOperation=p.t?'source-over':'lighter';x.globalAlpha=klem(p.l*2,0,1);if(!p.t&&p.ring===undefined)glod(p.x,p.y,p.r*2.6,p.f);if(p.ring!==undefined)sirk(p.x,p.y,p.ring,null,'#ffd9a0',5);else if(p.t)tekst(p.t,p.x,p.y,26,'#ffe27a');else sirk(p.x,p.y,p.r,p.f)});x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.restore();x.setTransform(1,0,0,1,0,0);x.drawImage(cockpit,0,0);x.setTransform(sk,0,0,sk,0,0);
 if(G.blink>0){x.fillStyle=G.skjold>=1?'rgba(80,170,255,'+G.blink+')':'rgba(255,30,30,'+G.blink+')';x.fillRect(0,0,W,H)}
 if(L.alarm||G.skrog<=40){x.fillStyle='rgba(255,0,0,'+(.07+.06*Math.sin(tid*6))+')';x.fillRect(0,0,W,H)}
 if(G.skrog<60){x.strokeStyle='rgba(220,235,255,.55)';x.lineWidth=2;[[W*.13,30,1],[W*.86,60,-1]].slice(0,G.skrog<40?2:1).forEach(function(c){x.beginPath();for(var i=0;i<6;i++){x.moveTo(c[0],c[1]);x.lineTo(c[0]+c[2]*(30+i*14),c[1]+(i*37)%90-10);x.lineTo(c[0]+c[2]*(50+i*19),c[1]+(i*53)%120-10)}x.stroke()})}
 /* sikte */
 var cx=W/2,cy=H*.45,paa=mal().some(function(m){return Math.hypot(m.x-cx,m.y-cy)<m.r+slarken()}),f=paa?'#ff4d4d':'#6dff8a';
 sirk(cx,cy,34,null,f,3);sirk(cx,cy,4,f);x.strokeStyle=f;x.lineWidth=4;[[0,-1],[0,1],[-1,0],[1,0]].forEach(function(v){x.beginPath();x.moveTo(cx+v[0]*24,cy+v[1]*24);x.lineTo(cx+v[0]*52,cy+v[1]*52);x.stroke()});
 if(G.hit>0){x.strokeStyle='#fff';x.lineWidth=5;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(v){x.beginPath();x.moveTo(cx+v[0]*14,cy+v[1]*14);x.lineTo(cx+v[0]*30,cy+v[1]*30);x.stroke()})}
 /* piler mot fiender utenfor synsfeltet */
 var utenfor=G.fi.concat(G.sk).concat(G.sjef&&!G.sjef.dead?[G.sjef]:[]);
 utenfor.forEach(function(e){var q=skjermpos(e.a,e.b);if(q.x>30&&q.x<W-30&&q.y>30&&q.y<H-130)return;var v=Math.atan2(q.y-cy,q.x-cx),r=Math.min((W/2-70)/Math.abs(Math.cos(v)||.001),250/Math.abs(Math.sin(v)||.001));
  x.save();x.translate(cx+Math.cos(v)*r,cy+Math.sin(v)*r);x.rotate(v);x.globalAlpha=.55+.45*Math.sin(tid*10);sti([22,0,-12,-18,-12,18],'#ff3b3b','#fff',2);x.restore();x.globalAlpha=1});
 /* radar */
 var rx=W/2,ry=H-62,R=56;sirk(rx,ry,R,'rgba(5,30,15,.9)','#6dff8a',3);sirk(rx,ry,R*.5,null,'rgba(109,255,138,.3)',1);x.beginPath();x.moveTo(rx,ry);x.arc(rx,ry,R,tid*3,tid*3+.6);x.fillStyle='rgba(109,255,138,.18)';x.fill();
 sti([rx,ry,rx-20,ry-R+8,rx+20,ry-R+8],'rgba(109,255,138,.12)');sirk(rx,ry,4,'#fff');
 utenfor.forEach(function(e){var v=(e.a-G.cx)*1.6,d=klem(e.z/10,.12,1)*R*.92;sirk(rx+Math.sin(v)*d,ry-Math.cos(v)*d,e===G.sjef?7:e.type?4:2.5,e===G.sjef?'#ff2d55':e.type?'#ffd21f':'#ff5555')});
 /* instrumenter */
 var mx=W*.245;maaler(mx,H-66,170,klem(G.skjold/maksSkjold(),0,1),'#38bdf8','SKJOLD');maaler(mx,H-26,170,G.skrog/100,G.skrog>40?'#4ade80':'#ef4444','SKROG');
 tekst('$ '+SAVE.penger,W*.755-85,H-60,32,'#ffe27a');var igjen=G.ko.length+G.fi.filter(function(e){return e.type!=='mine'}).length;tekst('Fiender igjen: '+igjen,W*.755-85,H-24,21,'#cdd8ff');
 tekst('NIVÅ '+G.n,W/2,22,19,'#cdd8ff');
 if(G.sjef&&!G.sjef.dead){var t=0,m=0;G.sjef.p.forEach(function(p){t+=Math.max(0,p.hp);m+=p.maks});boks(W/2-220,52,440,20,10,'#000','#ff6680');boks(W/2-217,55,Math.max(12,434*t/m),14,7,'#ff2d55');tekst(G.sjef.d.n,W/2,92,26,'#ffd1da')}
 if(G.msgT>0)tekst(G.msg,W/2,H*.2,42,'#ffe27a','center',W*.7);
 /* spak og avtrekker */
 var h=spakHjem(),sx=spak.id!==null?spak.x:h.x,sy=spak.id!==null?spak.y:h.y;x.globalAlpha=.85;sirk(sx,sy,100,'rgba(20,30,60,.55)','#9db4ff',4);sirk(sx+spak.dx*70,sy+spak.dy*70,46,lin(sx,sy-46,sx,sy+46,'#aebcff','#3b4a9a'),'#fff',3);
 var k=fyrHjem();sirk(k.x,k.y,96,'rgba(60,8,8,.6)','#ff8b8b',4);sirk(k.x,k.y,fyr.id!==null?70:78,lin(k.x,k.y-78,k.x,k.y+78,'#ff7a6b','#a30f1e'),'#fff',3);tekst('SKYT',k.x,k.y,34);x.globalAlpha=1;
 knapp(W*.13+8,22,66,52,'II','rgba(60,70,120,.85)',function(){state='pause'},24)}
function panel(a,b,w,h){boks(a,b,w,h,24,'rgba(10,14,38,.9)','rgba(150,175,255,.7)')}
function tegnMeny(){bakgrunn(Math.sin(tid*.1)*.5,Math.sin(tid*.07)*.1,NIVA[3]);
 skip('leviatan',W*.5+Math.sin(tid*.3)*60,H*.29,.75);skip('veps',W*.16,H*.3+Math.sin(tid*1.4)*30,.9);skip('bolge',W*.84,H*.36+Math.cos(tid)*40,.9);
 tekst('STJERNESIKTET',W/2,100,104,'#ffe27a','center',W*.9);
 var fort=SAVE.apne>1||SAVE.penger>0;
 knapp(W/2-200,H*.5-30,400,96,fort?'FORTSETT  –  NIVÅ '+SAVE.niva:'START','#1f8f4a',function(){start(SAVE.niva)},38);
 if(fort){knapp(W/2-200,H*.5+84,190,70,'BUTIKK','#b7791f',function(){state='butikk';G=null},28);knapp(W/2+10,H*.5+84,190,70,'NIVÅER','#4a5ab8',function(){state='velg'},28)}
 knapp(W/2-215,H-220,210,62,'NIVÅ: '+gr().n,['#1f8f4a','#b7791f','#8a2b2b'][SAVE.grad],function(){SAVE.grad=(SAVE.grad+1)%3;lagre()},22);
 knapp(W/2+5,H-220,210,62,'AUTOSKUDD: '+(SAVE.auto?'PÅ':'AV'),'#475569',function(){SAVE.auto=!SAVE.auto;lagre()},19);
 knapp(W/2-330,H-140,210,62,'SPAK: '+(SAVE.venstre?'HØYRE':'VENSTRE'),'#475569',function(){SAVE.venstre=!SAVE.venstre;lagre()},22);
 knapp(W/2-105,H-140,210,62,'SIKTE: '+(SAVE.folsom<1?'ROLIG':SAVE.folsom>1?'RASKT':'VANLIG'),'#475569',function(){SAVE.folsom=SAVE.folsom===1?1.4:SAVE.folsom>1?.7:1;lagre()},22);
 knapp(W/2+120,H-140,210,62,'LYD: '+(Lyd.paa()?'PÅ':'AV'),'#475569',function(){Lyd.bytt()},22);
 if(SAVE.vunnet)tekst('★ GALAKSENS HELT ★',W/2,180,34,'#6dff8a')}
var nullstillSikker=false;
function tegnVelg(){bakgrunn(Math.sin(tid*.1)*.3,0,NIVA[1]);tekst('VELG NIVÅ',W/2,70,56,'#ffe27a');var w=Math.min(290,(W-100)/4);
 for(var i=1;i<NIVA.length;i++)(function(i){var a=W/2-2*w+((i-1)%4)*w+6,b=130+Math.floor((i-1)/4)*140,apen=i<=SAVE.apne;
  knapp(a,b,w-12,120,apen?'':'LÅST',apen?(NIVA[i].sjef?'#7f1d3a':'#26346e'):'#333948',function(){if(apen){nullstillSikker=false;start(i)}},28);
  if(apen){tekst(''+i,a+w/2-6,b+40,48,'#ffe27a');tekst(NIVA[i].n,a+w/2-6,b+90,22,'#fff','center',w-30)}})(i);
 knapp(W/2-310,H-120,260,74,'TILBAKE','#475569',function(){nullstillSikker=false;state='meny'});
 knapp(W/2+50,H-120,260,74,nullstillSikker?'TRYKK IGJEN':'NYTT SPILL','#8a2b2b',function(){if(nullstillSikker){var v=SAVE.venstre,f=SAVE.folsom,g_=SAVE.grad,a_=SAVE.auto;SAVE=nytt();SAVE.venstre=v;SAVE.folsom=f;SAVE.grad=g_;SAVE.auto=a_;lagre();state='meny'}nullstillSikker=!nullstillSikker},28)}
function kjop(v){var lv=o_(v.id);if(v.id==='rep'){if(SAVE.skrog>=100||SAVE.penger<v.p[0]){Lyd.fx('nei');return}SAVE.penger-=v.p[0];SAVE.skrog=Math.min(100,SAVE.skrog+35)}else{if(lv>=v.p.length||SAVE.penger<v.p[lv]){Lyd.fx('nei');return}SAVE.penger-=v.p[lv];SAVE.opp[v.id]=lv+1}Lyd.fx('kjop');lagre()}
function tegnButikk(){bakgrunn(Math.sin(tid*.1)*.3,0,NIVA[SAVE.niva]);var w=Math.min(250,(W-60)/5),a0=W/2-2.5*w;
 tekst('VERKSTEDET',W/2,52,48,'#ffe27a');tekst('$ '+SAVE.penger+'     Skrog '+Math.round(SAVE.skrog)+' %'+(G&&G.bonus?'     Nivåbonus +'+G.bonus:''),W/2,108,28,'#fff');
 BUTIKK.forEach(function(v,i){var a=a0+(i%5)*w+5,b=145+Math.floor(i/5)*218,lv=o_(v.id),maks=v.id!=='rep'&&lv>=v.p.length,pris=v.id==='rep'?v.p[0]:v.p[lv],raad=!maks&&SAVE.penger>=pris&&!(v.id==='rep'&&SAVE.skrog>=100);
  ui.push({x:a,y:b,w:w-10,h:206,fn:function(){kjop(v)}});boks(a,b,w-10,206,18,maks?'rgba(20,90,50,.92)':raad?'rgba(38,52,120,.95)':'rgba(30,34,52,.92)',raad?'#8fd0ff':'#59618a');
  tekst(v.n,a+w/2-5,b+32,24,'#fff','center',w-24);var ord=v.d.split(' '),l1='',l2='';ord.forEach(function(o){if((l1+o).length<17&&!l2)l1+=o+' ';else l2+=o+' '});tekst(l1,a+w/2-5,b+74,19,'#bcc8f0','center',w-22);tekst(l2,a+w/2-5,b+100,19,'#bcc8f0','center',w-22);
  if(v.p.length>1)for(var k=0;k<v.p.length;k++)sirk(a+w/2-5-(v.p.length-1)*12+k*24,b+132,8,k<lv?'#6dff8a':'#171b33','#8b95c9',2);
  tekst(maks?'KJØPT':v.id==='rep'&&SAVE.skrog>=100?'HELT':'$ '+pris,a+w/2-5,b+174,30,maks?'#6dff8a':raad?'#ffe27a':'#8d93ad')});
 knapp(W/2-330,H-106,250,76,'MENY','#475569',function(){state='meny'});knapp(W/2-60,H-106,390,76,'NIVÅ '+SAVE.niva+'  ▶','#1f8f4a',function(){start(SAVE.niva)},36)}
function tegn(){ui=[];x.setTransform(sk,0,0,sk,0,0);
 if(state==='meny')tegnMeny();else if(state==='velg')tegnVelg();else if(state==='butikk')tegnButikk();else if(state==='oppdrag')tegnOppdrag();
 else{tegnSpill();
  if(state==='pause'){ui=[];x.fillStyle='rgba(0,0,15,.7)';x.fillRect(0,0,W,H);tekst('PAUSE',W/2,H*.28,84,'#ffe27a');knapp(W/2-170,H*.43,340,86,'FORTSETT','#1f8f4a',function(){state='spill'});knapp(W/2-170,H*.58,340,70,'LYD: '+(Lyd.paa()?'PÅ':'AV'),'#475569',function(){Lyd.bytt()},26);knapp(W/2-170,H*.71,340,70,'MENY','#4a5ab8',function(){SAVE.penger=G.startPenger;lagre();state='meny';Lyd.musikk('tittel')},28)}
  if(state==='tapt'){ui=[];x.fillStyle='rgba(25,0,0,.75)';x.fillRect(0,0,W,H);tekst('SKIPET BLE SKUTT NED',W/2,H*.26,60,'#ff8080','center',W*.9);tekst('Du beholder halvparten av pengene du tjente. Skroget er reparert.',W/2,H*.4,26,'#fff','center',W*.9);
   knapp(W/2-340,H*.54,330,92,'PRØV IGJEN','#1f8f4a',function(){start(G.n)});knapp(W/2+10,H*.54,330,92,'VERKSTEDET','#b7791f',function(){state='butikk';G=null})}
  if(state==='vunnet'){ui=[];x.fillStyle='rgba(0,8,20,.75)';x.fillRect(0,0,W,H);tekst('DU REDDET GALAKSEN!',W/2,H*.32,70,'#ffe27a','center',W*.9);tekst('Alle 12 nivåer er klart.',W/2,H*.47,34);knapp(W/2-160,H*.6,320,90,'MENY','#1f8f4a',function(){state='meny'})}}}
var sist=0;function bilde(ts){var dt=Math.min(.033,(ts-sist)/1000||0);sist=ts;oppdater(dt);tegn();requestAnimationFrame(bilde)}
addEventListener('resize',storrelse);storrelse();Lyd.musikk('tittel');requestAnimationFrame(bilde);
