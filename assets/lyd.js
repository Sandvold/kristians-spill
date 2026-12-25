/* Egen musikk og lydeffekter, laget med WebAudio */
var Lyd=(function(){var ac,hoved,mus,sfx,stoy,song=null,steg=0,neste=0,timer=null,paa=true;
function init(){if(ac){if(ac.state==='suspended')ac.resume();return}var A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();
 var komp=ac.createDynamicsCompressor();komp.connect(ac.destination);hoved=ac.createGain();hoved.gain.value=paa?1:0;hoved.connect(komp);mus=ac.createGain();mus.gain.value=.5;mus.connect(hoved);sfx=ac.createGain();sfx.gain.value=.9;sfx.connect(hoved);
 stoy=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);var d=stoy.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;timer=setInterval(plan,40)}
function hz(n){var m={C:0,D:2,E:4,F:5,G:7,A:9,B:11},r=/^([A-G])(#?)(\d)$/.exec(n);return 440*Math.pow(2,((+r[3]+1)*12+m[r[1]]+(r[2]?1:0)-69)/12)}
function env(g,t,a,v,len){g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+len)}
function tone(type,f,t,len,v,ut,a,f2,lp){var o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+len);env(g,t,a||.005,v,len);
 if(lp){var q=ac.createBiquadFilter();q.type='lowpass';q.frequency.setValueAtTime(lp*.4,t);q.frequency.linearRampToValueAtTime(lp,t+.08);o.connect(q);q.connect(g)}else o.connect(g);g.connect(ut);o.start(t);o.stop(t+len+.05)}
function brus(t,len,v,f,type,ut,f2){var s=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();s.buffer=stoy;q.type=type;q.frequency.setValueAtTime(f,t);if(f2)q.frequency.exponentialRampToValueAtTime(f2,t+len);env(g,t,.003,v,len);s.connect(q);q.connect(g);g.connect(ut);s.start(t,Math.random());s.stop(t+len+.05)}
function messing(n,t,len,v){var f=hz(n);tone('sawtooth',f,t,len,v,mus,.035,0,2600);tone('sawtooth',f*1.006,t,len,v*.7,mus,.045,0,2200);tone('square',f/2,t,len,v*.25,mus,.04,0,900)}
/* melodier: åttendedeler, - holder tonen, . er pause */
var S={
 tittel:{bpm:104,m:'D4 - - A4 - F4 G4 A4 C5 - - A#4 A4 - - - F4 - - C5 - A4 A#4 C5 E5 - D5 C5 D5 - - - A4 - A#4 C5 D5 - - F5 E5 - C5 - A4 - - - G4 - A4 A#4 A4 - F4 - E4 - G4 C#5 D5 - - .',b:'D2 D2 A#1 F2 F2 C2 A#1 D2 D2 A#1 C2 F2 G1 D2 A1 D2',k:'D F A#,D F A,F A# D,F A C'},
 kamp:{bpm:138,m:'E4 . E4 B4 - G4 A4 B4 D5 - C5 B4 A4 - G4 F#4 E4 . E4 C5 - B4 A4 G4 F#4 - D#4 F#4 E4 - - . G4 . G4 D5 - B4 C5 D5 E5 - D5 C5 B4 - A4 G4 A4 - C5 - B4 - F#4 - E4 - - - E5 . . .',b:'E2 E2 C2 D2 E2 A1 B1 E2 G1 G2 C2 G1 A1 B1 E2 E2'},
 sjef:{bpm:154,m:'C4 C4 . G#4 G4 . D#4 F4 G4 - F#4 - G4 . C5 . C4 C4 . A#4 G#4 . G4 F4 D#4 D4 D#4 D4 B3 - G3 -',b:'C2 C2 C#2 C2 C2 C2 G#1 G1'}};
function plan(){if(!ac||!song)return;var s=S[song];if(!s.n){s.n=s.m.split(' ');s.bn=s.b.split(' ')}var d=30/s.bpm;if(neste<ac.currentTime)neste=ac.currentTime+.05;
 while(neste<ac.currentTime+.25){var i=steg%s.n.length,t=neste,n=s.n[i],takt=Math.floor(i/4)%s.bn.length;
  if(n!=='-'&&n!=='.'){var l=1;while(s.n[(i+l)%s.n.length]==='-'&&l<8)l++;messing(n,t,d*l*.98,.11)}
  var bass=s.bn[takt];
  if(i%4===0){tone('triangle',hz(bass),t,d*3.6,.3,mus,.02);tone('sine',hz(bass)*2,t,d*1.5,.3,mus,.005,hz(bass));/* pauke */
   [3,3.5,4.5].forEach(function(k){tone('sawtooth',hz(bass)*k*(k===3.5?1:1),t,d*3.8,.022,mus,.18,0,1400)})}
  if(song!=='tittel'){brus(t,.05,i%2?.05:.1,6000,'highpass',mus);if(i%4===2)brus(t,.13,.2,1800,'bandpass',mus);if(i%8===7)brus(t+d/2,.09,.13,1800,'bandpass',mus)}
  else if(i%8===6){brus(t,.1,.09,1500,'bandpass',mus);brus(t+d/2,.1,.11,1500,'bandpass',mus)}
  neste+=d;steg++}}
var F={
 laser:function(t){tone('sawtooth',1500,t,.16,.16,sfx,.003,220);tone('square',900,t,.1,.07,sfx,.003,160)},
 plasma:function(t){tone('sawtooth',620,t,.28,.25,sfx,.005,70);brus(t,.18,.12,900,'lowpass',sfx)},
 treff:function(t){brus(t,.08,.3,3000,'bandpass',sfx);tone('square',320,t,.07,.12,sfx,.002,160)},
 boom:function(t){brus(t,.55,.6,1400,'lowpass',sfx,80);tone('sine',140,t,.45,.5,sfx,.004,38)},
 storboom:function(t){for(var i=0;i<6;i++){brus(t+i*.16,.8,.55,1800,'lowpass',sfx,60);tone('sine',110,t+i*.16,.6,.45,sfx,.004,30)}},
 skjold:function(t){tone('sine',700,t,.25,.3,sfx,.004,180);brus(t,.2,.2,2500,'bandpass',sfx)},
 skrog:function(t){brus(t,.35,.6,600,'lowpass',sfx);tone('square',90,t,.3,.3,sfx,.003,45)},
 alarm:function(t){for(var i=0;i<3;i++){tone('square',520,t+i*.34,.16,.16,sfx);tone('square',390,t+i*.34+.17,.16,.16,sfx)}},
 fiendeskudd:function(t){tone('triangle',260,t,.3,.22,sfx,.01,620)},
 kjop:function(t){tone('square',880,t,.09,.16,sfx);tone('square',1320,t+.09,.18,.16,sfx)},
 nei:function(t){tone('square',160,t,.22,.2,sfx,.004,110)},
 pip:function(t){tone('sine',1200,t,.07,.15,sfx)},
 seier:function(t){['D4','F4','A4','D5'].forEach(function(n,i){tone('sawtooth',hz(n),t+i*.15,i===3?.9:.16,.18,sfx,.02,0,2500)})},
 tap:function(t){['A4','F4','D4','A3'].forEach(function(n,i){tone('sawtooth',hz(n),t+i*.24,i===3?1:.25,.16,sfx,.02,0,1500)})},
 puls:function(t){tone('sine',60,t,.7,.6,sfx,.01,700);brus(t,.6,.3,400,'highpass',sfx,5000)}};
return{init:init,fx:function(n){if(ac&&paa)F[n](ac.currentTime)},musikk:function(n){if(song!==n){song=n;steg=0;neste=0}},
 paa:function(){return paa},bytt:function(){paa=!paa;if(hoved)hoved.gain.value=paa?1:0},pause:function(){if(ac)ac.suspend()},fortsett:function(){if(ac)ac.resume()}}})();
