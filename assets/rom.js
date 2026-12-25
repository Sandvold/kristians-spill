/* Rommet mitt: startvisningen, bygget etter Kristians tegning */
var vindu=null,melding='',meldingT=0;
var ELI=[{k:'g',f:'#35e08a',n:'grønn'},{k:'b',f:'#41b8ff',n:'blå'},{k:'r',f:'#ff5fb0',n:'rosa'}];
var LYSFARGER=['#67d8ff','#6dff8a','#ff6be0','#ffc04a','#ff5a5a'];
var OPPSKRIFT=[
 {n:'FYLL DRIVSTOFF',c:{g:2},gjor:function(){SAVE.drivstoff=100}},
 {n:'FYLL SKUDD',c:{b:2},gjor:function(){SAVE.skudd=100}},
 {n:'REPARER SKROGET',c:{r:2},gjor:function(){SAVE.skrog=100}},
 {n:'LAG LYSKANONEN',c:{g:2,b:2,r:2},en:'kanon',gjor:function(){SAVE.kanon=true}}];
function res(){var d={drivstoff:100,skudd:100,skjoldP:100,skuff:1,lys:0,kanon:false};for(var k in d)if(SAVE[k]===undefined)SAVE[k]=d[k];if(!SAVE.eli)SAVE.eli={g:2,b:1,r:1};return SAVE}
function lysfarge(){return LYSFARGER[res().lys%LYSFARGER.length]}
function gaveEliksir(n){res();for(var i=0;i<n;i++)SAVE.eli[ELI[Math.floor(Math.random()*3)].k]++}
function si_rom(t){melding=t;meldingT=tid+2.5}
/* dødningehode: helt = fare, halvt = litt fare */
function hode(a,b,r,prosent){if(prosent>50)return;var fare=prosent<=25,f=fare?(Math.sin(tid*8)>0?'#ff3b3b':'#ffd0d0'):'#ffd21f';x.save();if(!fare){x.beginPath();x.rect(a-r*1.3,b-r*1.3,r*1.3,r*3);x.clip()}
 sirk(a,b,r,f,'#0a0a0a',3);boks(a-r*.55,b+r*.55,r*1.1,r*.65,3,f,'#0a0a0a');sirk(a-r*.4,b,r*.27,'#0a0a0a');sirk(a+r*.4,b,r*.27,'#0a0a0a');x.fillStyle='#0a0a0a';x.fillRect(a-1.5,b+r*.7,3,r*.45);x.restore()}
function flaske(a,b,s,farge,form,fyll){x.save();x.translate(a,b);x.scale(s,s);x.beginPath();x.moveTo(-14,-150);x.lineTo(14,-150);x.lineTo(14,-92);
 if(form){x.bezierCurveTo(78,-80,80,0,34,0);x.lineTo(-34,0);x.bezierCurveTo(-80,0,-78,-80,-14,-92)}else{x.lineTo(64,0);x.lineTo(-64,0);x.lineTo(-14,-92)}x.closePath();
 x.fillStyle='rgba(200,230,255,.14)';x.fill();x.save();x.clip();x.fillStyle=farge;x.globalAlpha=.9;var h=-14-fyll*66;x.beginPath();x.moveTo(-90,h);for(var i=-90;i<=90;i+=15)x.lineTo(i,h+Math.sin(tid*3+i*.09+a)*4);x.lineTo(90,5);x.lineTo(-90,5);x.fill();
 for(var k=0;k<5;k++){var u=(tid*.4+k*.21)%1;sirk(-30+k*15,-u*(-h),3,'rgba(255,255,255,.7)')}x.restore();x.globalAlpha=1;x.strokeStyle='#07070c';x.lineWidth=7;x.lineJoin='round';x.stroke();boks(-19,-166,38,20,4,'#8a5a2b','#07070c');x.restore()}
function blaster(a,b,farge){x.save();x.translate(a,b);sti([-60,-20,55,-20,55,0,20,2,30,44,2,44,-8,4,-60,0],'#59627a','#07070c',5);boks(-62,-28,40,10,3,farge,'#07070c');sirk(8,13,10,null,'#07070c',4);glod(-62,-10,22,farge);x.restore()}
function ramme(a,b,w,h,farge){boks(a-8,b-8,w+16,h+16,14,'#07070c');boks(a,b,w,h,8,'#0a1a30',farge,3);x.globalAlpha=.07;x.fillStyle=farge;for(var y=b+6;y<b+h-4;y+=10)x.fillRect(a+4,y,w-8,3);x.globalAlpha=1}
function tegnRom(){res();var lys=lysfarge();
 var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2b2140');g.addColorStop(.72,'#4a3350');g.addColorStop(1,'#1a1422');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(var i=0;i<=8;i++){x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=3;x.beginPath();x.moveTo(i*W/8,0);x.lineTo(i*W/8,H*.86);x.stroke()}
 sti([0,H*.86,W,H*.86,W,H,0,H],'#231c30','#07070c',6);boks(0,H*.855,W,8,2,'#e8782f');boks(0,0,W,10,2,'#e8782f');
 /* ---- venstre: eliksirer og våpen ---- */
 var L=W*.035,B=W*.27;
 x.save();x.translate(L+18,H*.55);x.rotate(.14);boks(-16,-285,32,285,8,SAVE.kanon?'#aab8d8':'#4a4660','#07070c',6);boks(-19,-312,38,40,8,SAVE.kanon?lys:'#111016','#07070c');if(SAVE.kanon)glod(0,-292,60,lys);x.restore();
 var e=SAVE.eli;[[L+B*.36,0,0],[L+B*.62,1,1],[L+B*.87,2,0]].forEach(function(p){var q=ELI[p[1]],ant=e[q.k];flaske(p[0],H*.55,p[2]?.7:.62,q.f,p[2],Math.min(1,ant/5));tekst('× '+ant,p[0],H*.55-140,28,q.f)});
 boks(L-14,H*.55,B+40,18,4,'#8a5a2b','#07070c',5);boks(L-14,H*.55+18,B+40,H*.86-H*.55-18,4,'#5a3a22','#07070c',5);
 [0,1,2,3].forEach(function(i){flaske(L+30+i*B*.27,H*.55+108,.5,ELI[i%3].f,i&1,.6)});boks(L-14,H*.55+112,B+40,9,2,'#8a5a2b','#07070c');
 blaster(L+B*.25,H*.55+158,'#ff5a1f');blaster(L+B*.74,H*.55+158,lys);
 tekst('LABEN',L+B/2,48,34,'#ffe27a');tekst('VÅPEN',L+B/2,H*.89+22,28,'#ffe27a');
 trykk(L-14,70,B+40,H*.55+112-70,function(){vindu='lab';Lyd.fx('pip')});
 trykk(L-14,H*.55+114,B+40,H-(H*.55+114),function(){Lyd.fx('pip');state='butikk';G=null});
 /* ---- midten: luka ut i verdensrommet ---- */
 var cx=W*.45,cy=H*.48,pw=Math.min(250,W*.19),ph=480;
 boks(cx-pw/2-30,cy-ph/2-30,pw+60,ph+60,(pw+60)/2,'#07070c',lys,4);
 x.save();boks(cx-pw/2,cy-ph/2,pw,ph,pw/2);x.clip();x.fillStyle='#050818';x.fillRect(cx-pw/2,cy-ph/2,pw,ph);glod(cx,cy,pw,'rgba(90,110,255,.45)');
 for(var i=0;i<60;i++){var v=i*2.399,u=(tid*(.12+(i%5)*.03)+i*.137)%1,r=u*u*ph*.6;sirk(cx+Math.cos(v)*r,cy+Math.sin(v)*r,1+u*2.5,'rgba(220,235,255,'+u+')')}
 skip('veps',cx+Math.sin(tid*.7)*pw*.28,cy-110+Math.sin(tid*1.3)*26,.42);x.restore();
 var p=1+Math.sin(tid*4)*.04;boks(cx-95*p,cy+40,190*p,86,22,'#1f8f4a','#fff');tekst('FLY!',cx,cy+72,44,'#fff');tekst('Nivå '+SAVE.niva,cx,cy+108,22,'#dfffe9');
 trykk(cx-pw/2-30,cy-ph/2-30,pw+60,ph+60,function(){Lyd.fx('pip');start(SAVE.niva)});
 tekst('STJERNESIKTET',cx,48,52,'#ffe27a','center',W*.36);
 /* ---- pilotstolen ---- */
 var s=W*.615,f=H*.86;x.lineCap='round';x.lineJoin='round';
 boks(s-6,f-112,22,100,6,'#3a3550','#07070c');boks(s-46,f-20,102,18,9,'#3a3550','#07070c');[-38,-8,22,50].forEach(function(o){sirk(s+o,f,11,'#111016','#aab4d4')});
 sti([s-42,f-330,s-4,f-336,s+4,f-165,s+66,f-160,s+66,f-112,s-34,f-112],'#c2413b','#07070c',7);sirk(s-22,f-335,30,'#c2413b','#07070c',7);sirk(s+62,f-137,14,'#e8782f','#07070c',5);
 trykk(s-60,f-370,140,370,function(){Lyd.fx('pip');start(SAVE.niva)});
 /* ---- høyre: skjermer og skuffer ---- */
 var a=W*.685,w=W*.285;
 ramme(a,36,w,200,lys);
 [['DRIV\u00ADSTOFF',SAVE.drivstoff,'#35e08a'],['SKUDD',SAVE.skudd,'#41b8ff'],['SKJOLD',SAVE.skjoldP,'#b58cff'],['SKROG',SAVE.skrog,'#ffb14a']].forEach(function(m,i){var k=a+w*(i+.5)/4,v=Math.round(m[1]);
  tekst(m[0].replace('\u00AD',''),k,54,17,'#cfe0ff','center',w/4-6);boks(k-22,68,44,96,6,'#02050c','#5b688a');if(v>0)boks(k-18,72+88*(1-v/100),36,88*v/100,4,v<=25?'#ff3b3b':v<=50?'#ffd21f':m[2]);
  tekst(v+'%',k,182,22,'#fff');if(v>50)tekst('OK',k,214,22,'#6dff8a');else hode(k,210,16,v)});
 trykk(a,36,w,200,function(){vindu='prosent';Lyd.fx('pip')});
 ramme(a+w*.08,260,w*.84,124,lys);skip('korsar',a+w/2,308,.5);tekst('MITT ROMSKIP',a+w/2,362,24,'#fff');
 trykk(a+w*.08,260,w*.84,124,function(){vindu='innst';Lyd.fx('pip')});
 var rx=a+w/2,ry=448;ramme(rx-70,ry-52,140,104,'#6dff8a');sirk(rx,ry,42,null,'#6dff8a',2);sirk(rx,ry,21,null,'rgba(109,255,138,.4)',1);x.beginPath();x.moveTo(rx,ry);x.arc(rx,ry,42,tid*2.5,tid*2.5+.8);x.fillStyle='rgba(109,255,138,.4)';x.fill();sirk(rx+17,ry-12,4,'#ffd21f');tekst('KART',rx+118,ry,24,'#6dff8a');
 trykk(rx-80,ry-60,240,120,function(){Lyd.fx('pip');state='velg'});
 var sy=514,sh=150;boks(a,sy,w,sh,6,'#7a4a28','#07070c',6);
 for(var r=0;r<3;r++)for(var k=0;k<2;k++){var bx=a+8+k*w/2,by=sy+8+r*(sh-12)/3,ny=SAVE.skuff>0&&r===0&&k===0;boks(bx,by,w/2-16,(sh-12)/3-8,6,ny?'#d9a12b':'#9a623a','#07070c');boks(bx+w/4-30,by+(sh-12)/6-9,44,10,5,'#07070c');if(ny){glod(bx+w/4-8,by+14,50+Math.sin(tid*5)*10,'rgba(255,230,120,.8)');tekst('!',bx+w/2-38,by+(sh-12)/6-4,30,'#fff')}}
 trykk(a,sy,w,sh,function(){if(SAVE.skuff>0){SAVE.skuff--;var q=ELI[Math.floor(Math.random()*3)];SAVE.eli[q.k]++;lagre();Lyd.fx('kjop');si_rom('Du fant en '+q.n+' eliksir!')}else{Lyd.fx('nei');si_rom('Skuffene er tomme. Klar et nivå!')}});
 if(SAVE.vunnet)tekst('★ GALAKSENS HELT ★',W*.45,H*.92+20,30,'#6dff8a');
 if(vindu){ui=[];x.fillStyle='rgba(0,0,12,.78)';x.fillRect(0,0,W,H);panel(W/2-440,90,880,620);
  if(vindu==='lab')tegnLab();else if(vindu==='innst')tegnInnst();else tegnForklaring();
  knapp(W/2-130,610,260,74,'LUKK','#475569',function(){vindu=null;meldingT=0})}
 if(tid<meldingT){boks(W/2-330,H/2-48,660,96,24,'rgba(10,14,38,.96)','#ffe27a');tekst(melding,W/2,H/2,34,'#fff','center',630)}}
function tegnLab(){tekst('LABEN',W/2,142,52,'#ffe27a');ELI.forEach(function(q,i){flaske(W/2-170+i*150,262,.45,q.f,i&1,.8);tekst('× '+SAVE.eli[q.k],W/2-110+i*150,232,32,q.f)});
 OPPSKRIFT.forEach(function(o,i){var b=286+i*78,har=true;for(var k in o.c)if(SAVE.eli[k]<o.c[k])har=false;var ferdig_=o.en&&SAVE[o.en];
  knapp(W/2-390,b,780,68,'',ferdig_?'#14532d':har?'#26346e':'#2c3040',function(){if(ferdig_)return;if(!har){Lyd.fx('nei');si_rom('Du trenger flere eliksirer');return}for(var k in o.c)SAVE.eli[k]-=o.c[k];o.gjor();lagre();Lyd.fx('seier');si_rom(o.en?'Du har laget LYSKANONEN!':'Ferdig blandet!')});
  tekst(o.n,W/2-360,b+34,28,har||ferdig_?'#fff':'#8d93ad','left');var p=W/2+360;if(ferdig_)tekst('LAGET ✓',p,b+34,26,'#6dff8a','right');else ELI.slice().reverse().forEach(function(q){for(var n=0;n<(o.c[q.k]||0);n++){sirk(p,b+34,15,q.f,'#07070c',3);p-=36}})})}
function tegnInnst(){tekst('MITT ROMSKIP',W/2,145,48,'#ffe27a');var a=W/2-390,c=W/2+10;
 knapp(a,200,380,74,'NIVÅ: '+gr().n,['#1f8f4a','#b7791f','#8a2b2b'][SAVE.grad],function(){SAVE.grad=(SAVE.grad+1)%3;lagre()},28);
 knapp(c,200,380,74,'AUTOSKUDD: '+(SAVE.auto?'PÅ':'AV'),'#475569',function(){SAVE.auto=!SAVE.auto;lagre()},28);
 knapp(a,290,380,74,'SPAK: '+(SAVE.venstre?'HØYRE':'VENSTRE'),'#475569',function(){SAVE.venstre=!SAVE.venstre;lagre()},28);
 knapp(c,290,380,74,'SIKTE: '+(SAVE.folsom<1?'ROLIG':SAVE.folsom>1?'RASKT':'VANLIG'),'#475569',function(){SAVE.folsom=SAVE.folsom===1?1.4:SAVE.folsom>1?.7:1;lagre()},28);
 knapp(a,380,780,74,'LYD: '+(Lyd.paa()?'PÅ':'AV'),'#475569',function(){Lyd.bytt()},28);
 tekst('Fargen på lysene i skipet',W/2,498,28,'#cfe0ff');LYSFARGER.forEach(function(f,i){var p=W/2-260+i*130;sirk(p,556,SAVE.lys===i?42:32,f,SAVE.lys===i?'#fff':'#07070c',6);trykk(p-55,510,110,95,function(){SAVE.lys=i;lagre();lagCockpit();Lyd.fx('pip')})})}
function tegnForklaring(){tekst('MÅLERNE',W/2,150,48,'#ffe27a');hode(W/2-290,260,36,10);tekst('Helt hode: FARE!',W/2-210,260,36,'#ff8080','left');hode(W/2-290,370,36,40);tekst('Halvt hode: litt fare',W/2-210,370,36,'#ffd21f','left');
 tekst('OK',W/2-300,475,44,'#6dff8a');tekst('Alt er bra',W/2-210,475,36,'#6dff8a','left');tekst('Fyll opp i LABEN med eliksirer',W/2,555,30,'#fff')}
function tegnMeny(){tegnRom()}
