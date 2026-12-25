/* Oppdrag inne i romskipet: varsel -> gå inn -> løs oppgaven -> tilbake til cockpiten */
var O=null;
var FARGER=['#ef4444','#3b82f6','#22c55e','#facc15'];
function bland(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function trykk(a,b,w,h,fn){ui.push({x:a,y:b,w:w,h:h,fn:fn})}
var OPPDRAG=[
{id:'ledning',varsel:'STRØMBRUDD!',info:'Trykk på en ledning til venstre og så samme farge til høyre',verktoy:'tang',
 lag:function(){return{v:bland([0,1,2,3]),h:bland([0,1,2,3]),valgt:-1,ok:[]}},
 tegn:function(d){var x0=W/2-300,x1=W/2+300;function y(i){return 240+i*105}
  d.ok.forEach(function(f){var a=y(d.v.indexOf(f)),b=y(d.h.indexOf(f));x.beginPath();x.moveTo(x0,a);x.bezierCurveTo(W/2,a,W/2,b,x1,b);x.lineCap='round';x.strokeStyle=FARGER[f];x.lineWidth=18;x.shadowColor=FARGER[f];x.shadowBlur=24*sk;x.stroke();x.shadowBlur=0});
  [['v',x0],['h',x1]].forEach(function(s){d[s[0]].forEach(function(f,i){var a=s[1],b=y(i);boks(a-62,b-38,124,76,18,FARGER[f],s[0]==='v'&&d.valgt===f?'#fff':'rgba(0,0,0,.5)');sirk(a,b,17,'#0b1020');
   trykk(a-80,b-50,160,100,function(){if(d.ok.indexOf(f)>=0)return;if(s[0]==='v'){d.valgt=f;Lyd.fx('pip')}else if(d.valgt===f){d.ok.push(f);d.valgt=-1;Lyd.fx('kjop');if(d.ok.length===4)ferdig()}else{d.valgt=-1;Lyd.fx('nei')}})})})}},
{id:'brann',varsel:'BRANN I MOTORROMMET!',info:'Trykk på flammene til alle er slukket',verktoy:'slukker',
 lag:function(){var f=[];for(var i=0;i<7;i++)f.push({a:-330+i*110+rnd(-20,20),b:rnd(300,560),liv:SAVE.grad?3:2});return{f:f,skum:[]}},
 tegn:function(d){d.f.forEach(function(q){if(q.liv<=0)return;var a=W/2+q.a,s=.6+q.liv*.2+Math.sin(tid*14+q.a)*.07;x.save();x.translate(a,q.b);x.scale(s,s);glod(0,0,110,'rgba(255,120,20,.55)');
   [['#ff4d1a',1],['#ff9d1f',.68],['#ffe66b',.38]].forEach(function(l){var k=l[1],w=Math.sin(tid*11+q.a+k*9)*12;x.beginPath();x.moveTo(-55*k,30);x.quadraticCurveTo(-60*k,-20*k,w,30-125*k);x.quadraticCurveTo(60*k,-20*k,55*k,30);x.quadraticCurveTo(0,62*k,-55*k,30);x.fillStyle=l[0];x.fill()});x.restore();
   trykk(a-60,q.b-95,120,150,function(){q.liv--;d.skum.push({a:a,b:q.b,t:tid});Lyd.fx('treff');if(d.f.every(function(z){return z.liv<=0}))ferdig()})});
  d.skum.forEach(function(s){var u=tid-s.t;if(u>.5)return;x.globalAlpha=1-u*2;for(var i=0;i<12;i++)sirk(s.a+Math.cos(i*2.4)*u*140,s.b+Math.sin(i*2.4)*u*100,14+u*30,'#eaf6ff');x.globalAlpha=1})}},
{id:'kode',varsel:'REAKTOREN ER USTABIL!',info:'Se hvilke knapper som lyser, og trykk dem i samme rekkefølge',verktoy:null,
 lag:function(){var s=[],l=3+(SAVE.grad?1:0)+(G.n>6?1:0);for(var i=0;i<l;i++)s.push(Math.floor(Math.random()*4));return{s:s,i:0,start:tid+.8,lys:-1,til:0}},
 tegn:function(d){var vis=Math.floor((tid-d.start)/.75),viser=tid<d.start+d.s.length*.75,lyser=-1;
  if(viser){if(vis>=0&&(tid-d.start)%.75<.55)lyser=d.s[vis];if(vis!==d.sist&&vis>=0){d.sist=vis;Lyd.fx('pip')}}else if(tid<d.til)lyser=d.lys;
  [[-230,190],[20,190],[-230,420],[20,420]].forEach(function(p,f){var a=W/2+p[0],b=p[1];x.globalAlpha=lyser===f?1:.38;if(lyser===f)glod(a+105,b+105,190,FARGER[f]);boks(a,b,210,210,34,FARGER[f],'#fff');x.globalAlpha=1;
   trykk(a,b,210,210,function(){if(tid<d.start+d.s.length*.75)return;d.lys=f;d.til=tid+.25;if(d.s[d.i]===f){Lyd.fx('pip');d.i++;if(d.i===d.s.length)ferdig()}else{Lyd.fx('nei');d.i=0;d.sist=-1;d.start=tid+1}})});
  tekst(viser?'SE NØYE …':'DIN TUR  '+d.i+' / '+d.s.length,W/2,675,34,viser?'#ffe27a':'#7dffb0');
  if(!viser)knapp(W/2+270,370,170,70,'VIS IGJEN','#475569',function(){d.i=0;d.sist=-1;d.start=tid+.5},24)}},
{id:'ror',varsel:'KJØLEVÆSKEN LEKKER!',info:'Trykk på rørene og snu dem til vannet når fram til motoren',verktoy:'tang',
 lag:function(){/* vei gjennom 4x3: retninger 0=opp 1=høyre 2=ned 3=venstre */
  var vei=[[0,1]],r=1,k=0;while(true){var mulig=[];if(r>0&&!vei.some(function(p){return p[0]===k&&p[1]===r-1}))mulig.push([k,r-1]);if(r<2&&!vei.some(function(p){return p[0]===k&&p[1]===r+1}))mulig.push([k,r+1]);
   var n=(mulig.length&&Math.random()<.55)?mulig[Math.floor(Math.random()*mulig.length)]:[k+1,r];if(n[0]>3)break;vei.push(n);k=n[0];r=n[1]}
  function ret(a,b){return b[0]>a[0]?1:b[0]<a[0]?3:b[1]>a[1]?2:0}
  var rute={};vei.forEach(function(p,i){var inn=i?ret(p,vei[i-1]):3,ut=i<vei.length-1?ret(p,vei[i+1]):1;rute[p]={ender:[inn,ut],rot:Math.floor(Math.random()*4)}});
  var f=vei[0];if(rorKobler(rute,vei[vei.length-1][1]))rute[f].rot=(rute[f].rot+1)%4;
  return{rute:rute,slutt:vei[vei.length-1][1]}},
 tegn:function(d){var s=140,a0=W/2-2*s,b0=210,vaat=rorVann(d.rute);
  tekst('VANN',a0-75,b0+s*1.5,30,'#5ec8ff');tekst('MOTOR',a0+4*s+88,b0+d.slutt*s+s/2,30,'#ffb14a');
  for(var r=0;r<3;r++)for(var k=0;k<4;k++){var a=a0+k*s,b=b0+r*s,q=d.rute[[k,r]];boks(a+4,b+4,s-8,s-8,16,'rgba(20,30,58,.92)','rgba(130,160,220,.5)');
   if(q){var cx=a+s/2,cy=b+s/2,e=q.ender.map(function(v){return(v+q.rot)%4}),P=[[cx,b+4],[a+s-4,cy],[cx,b+s-4],[a+4,cy]];
    x.beginPath();x.moveTo(P[e[0]][0],P[e[0]][1]);x.quadraticCurveTo(cx,cy,P[e[1]][0],P[e[1]][1]);x.lineCap='butt';x.strokeStyle='#8b95ad';x.lineWidth=40;x.stroke();x.strokeStyle=vaat[[k,r]]?'#38bdf8':'#1b2236';x.lineWidth=20;x.stroke();
    (function(q){trykk(a,b,s,s,function(){q.rot=(q.rot+1)%4;Lyd.fx('pip');if(rorKobler(d.rute,d.slutt))ferdig()})})(q)}}}},
{id:'hull',varsel:'HULL I SKROGET!',info:'Stein har truffet oss! Trykk på hvert hull til platen sitter',verktoy:'hammer',
 lag:function(){var h=[];[[-270,260],[40,230],[270,340],[-150,500],[150,530]].forEach(function(p){h.push({a:p[0]+rnd(-30,30),b:p[1]+rnd(-25,25),n:0})});return{h:h}},
 tegn:function(d){d.h.forEach(function(q){var a=W/2+q.a,b=q.b;
   if(!q.n){glod(a,b,90,'rgba(120,200,255,.45)');var p=[];for(var i=0;i<14;i++){var r=i&1?28:58;p.push(a+Math.cos(i*.449)*r,b+Math.sin(i*.449)*r)}sti(p,'#02030a','#cfe8ff',4);
    for(var j=0;j<5;j++){var u=(tid*1.6+j*.2)%1;sirk(a+Math.cos(j*1.7)*(110-u*100),b+Math.sin(j*1.7)*(110-u*100),4,'rgba(220,240,255,'+u+')')}}
   else{boks(a-62,b-55,124,110,12,'#77819a','#cdd6ec');for(var m=0;m<4;m++){var sa=a+(m&1?44:-44),sb=b+(m&2?38:-38);sirk(sa,sb,9,m<q.n-1?'#22c55e':'#2a3044')}}
   trykk(a-70,b-70,140,140,function(){if(q.n>=5)return;q.n++;Lyd.fx(q.n===1?'kjop':'treff');if(d.h.every(function(z){return z.n>=5}))ferdig()})})}},
{id:'gaate',varsel:'DØREN ER LÅST!',info:'Løs gåten for å åpne døren',verktoy:null,
 lag:function(){var t=Math.floor(Math.random()*3),q,svar,valg;
  if(t===0){var a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8);q='Vi har '+a+' raketter og finner '+b+' til. Hvor mange har vi?';svar=a+b;valg=[svar,svar+1,svar-2]}
  else if(t===1){var s=1+Math.floor(Math.random()*5),h=2+Math.floor(Math.random()*2);q='Hva kommer etter  '+[s,s+h,s+2*h,s+3*h].join('  ')+'  ?';svar=s+4*h;valg=[svar,svar+1,svar-1]}
  else{var c=8+Math.floor(Math.random()*8),e=2+Math.floor(Math.random()*5);q=c+' romskip angriper. Du skyter ned '+e+'. Hvor mange er igjen?';svar=c-e;valg=[svar,svar+2,svar-1]}
  return{q:q,svar:svar,valg:bland(valg),feil:{}}},
 tegn:function(d){panel(W/2-420,200,840,170);tekst(d.q,W/2,285,36,'#fff','center',800);
  d.valg.forEach(function(v,i){var a=W/2-330+i*230,feil=d.feil[v];knapp(a,430,200,160,String(v),feil?'#4b5563':'#4a5ab8',function(){if(v===d.svar)ferdig();else{d.feil[v]=1;Lyd.fx('nei')}},70)})}}
];
/* vann fra venstre inn i rad 1 */
function rorVann(rute){var v={},k=0,r=1,fra=3;while(k>=0&&k<4&&r>=0&&r<3){var q=rute[[k,r]];if(!q||v[[k,r]])break;var e=q.ender.map(function(z){return(z+q.rot)%4});if(e.indexOf(fra)<0)break;v[[k,r]]=1;var ut=e[0]===fra?e[1]:e[0];v.sist=[k,r,ut];k+=[0,1,0,-1][ut];r+=[-1,0,1,0][ut];fra=(ut+2)%4}return v}
function rorKobler(rute,slutt){var v=rorVann(rute);return !!v.sist&&v.sist[0]===3&&v.sist[1]===slutt&&v.sist[2]===1}

function startOppdrag(){var nr=SAVE.oppNr||0;SAVE.oppNr=nr+1;lagre();var t=OPPDRAG[nr%OPPDRAG.length];O={t:t,d:null,fase:'varsel',t0:tid,lon:60+G.n*10};G.oppdragGjort=true;spak.id=fyr.id=null;spak.dx=spak.dy=0;state='oppdrag';Lyd.fx('alarm')}
function ferdig(){if(O.fase!=='gjor')return;O.fase='ferdig';O.t0=tid;Lyd.fx('seier');SAVE.penger+=O.lon;G.tjent+=O.lon;G.skrog=Math.min(100,G.skrog+20);gaveEliksir(1);G.skjold=maksSkjold()}
function tilbake(){G.sk=[];G.neste=1.5;O=null;state='spill';si('BRA JOBBET! Tilbake til kampen',2)}

/* rommet sett i førsteperson */
function rom(fremover){var cx=W/2,cy=H*.44;x.fillStyle='#0a0e18';x.fillRect(0,0,W,H);
 var bw=W*.34,bh=H*.36;sti([0,0,W,0,cx+bw,cy-bh,cx-bw,cy-bh],'#1b2233');sti([0,H,W,H,cx+bw,cy+bh,cx-bw,cy+bh],'#252c3d');sti([0,0,cx-bw,cy-bh,cx-bw,cy+bh,0,H],'#2f374c');sti([W,0,cx+bw,cy-bh,cx+bw,cy+bh,W,H],'#2f374c');
 boks(cx-bw,cy-bh,bw*2,bh*2,6,'#3a445e','#5b688a');
 for(var i=0;i<6;i++){var u=((i+fremover*3)%6)/6,s=1+u*u*(1/.68-1),w=bw*s,h=bh*s;x.strokeStyle='rgba(120,150,210,'+(.15+u*.35)+')';x.lineWidth=2+u*7;x.strokeRect(cx-w,cy-h,w*2,h*2);
  var bl=(Math.floor(tid*3)+i)%2?'#67d8ff':'#2b6d8f';sirk(cx-w+12,cy,4+u*7,bl);sirk(cx+w-12,cy,4+u*7,bl)}}
function hender(v){if(!v)return;var vugg=Math.sin(tid*2.2)*7,b=H+vugg;
 sti([W*.98,b+40,W*.9,b-120,W*.82,b-150,W*.79,b-80,W*.84,b+40],'#d9822b','#5a3208',4);sirk(W*.815,b-135,42,'#3b4254','#141925',4);
 var a=W*.805,c=b-165;
 if(v==='hammer'){boks(a-12,c-90,24,130,8,'#8a5a2b');boks(a-55,c-125,110,52,10,'#aab4c8','#414a60')}
 if(v==='tang'){x.strokeStyle='#aab4c8';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(a+18,c+20);x.lineTo(a-22,c-90);x.moveTo(a-24,c+20);x.lineTo(a+12,c-90);x.stroke();sirk(a-5,c-37,11,'#414a60')}
 if(v==='slukker'){boks(a-38,c-80,76,140,26,'#d92d2d','#6b0f0f');boks(a-16,c-108,32,32,6,'#2a3044');x.strokeStyle='#141925';x.lineWidth=14;x.beginPath();x.moveTo(a,c-100);x.quadraticCurveTo(a-80,c-140,a-100,c-85);x.stroke()}}
function tegnOppdrag(){var u=tid-O.t0,t=O.t;
 if(O.fase==='varsel'){tegnSpill();ui=[];var p=(Math.sin(tid*8)+1)/2;x.fillStyle='rgba(150,0,0,'+(.3+p*.3)+')';x.fillRect(0,0,W,H);
  if(Math.floor(tid*1.4)!==O.pip){O.pip=Math.floor(tid*1.4);Lyd.fx('alarm')}
  panel(W/2-380,H*.2,760,460);sti([W/2,H*.2+30,W/2+75,H*.2+160,W/2-75,H*.2+160],'#ffcc1a','#5a3b00',6);tekst('!',W/2,H*.2+112,70,'#3b2500');
  tekst('VARSEL',W/2,H*.2+210,38,'#ff8080');tekst(t.varsel,W/2,H*.2+270,52,'#fff','center',720);
  knapp(W/2-200,H*.2+335,400,90,'GÅ INN I SKIPET','#1f8f4a',function(){O.fase='gang';O.t0=tid},34);return}
 if(O.fase==='gang'){x.save();var z=1+u*.18;x.translate(W/2,H*.44+Math.abs(Math.sin(u*9))*14);x.scale(z,z);x.translate(-W/2,-H*.44);rom(u*1.2);x.restore();hender(t.verktoy);tekst(t.varsel,W/2,90,46,'#ffe27a','center',W*.9);
  if(u>1.6){O.fase='gjor';O.d=t.lag()}return}
 rom(0);hender(t.verktoy);
 tekst(t.varsel,W/2,62,46,'#ffe27a','center',W*.9);tekst(t.info,W/2,125,28,'#fff','center',W*.92);
 t.tegn(O.d);
 if(O&&O.fase==='ferdig'){ui=[];x.fillStyle='rgba(0,20,12,.72)';x.fillRect(0,0,W,H);tekst('FIKSET!',W/2,H*.3,96,'#7dffb0');tekst('+ $'+O.lon+' og en eliksir til laben',W/2,H*.47,36,'#fff','center',W*.9);
  if(tid-O.t0>.6)knapp(W/2-220,H*.6,440,95,'TILBAKE TIL COCKPITEN','#1f8f4a',tilbake,30)}}
