const IMG={"lakecard":"assets/img/lakecard.webp","church2":"assets/img/church2.webp","church_glass":"assets/img/church_glass.webp","bookimg":"assets/img/bookimg.webp","tailfox":"assets/img/tailfox.webp","paperstar":"assets/img/paperstar.webp","together":"assets/img/together.jpg","wmask":"assets/img/wmask.png","f1":"assets/img/f1.webp","f2":"assets/img/f2.webp","f3":"assets/img/f3.webp","dframe":"assets/img/dframe.webp","frame":"assets/img/frame.webp","bedroom":"assets/img/bedroom.jpg","house":"assets/img/house.jpg","forest":"assets/img/forest.jpg","lake":"assets/img/lake.jpg","church":"assets/img/church.jpg","town_dark":"assets/img/town_dark.jpg","town_bright":"assets/img/town_bright.jpg","bell_dark":"assets/img/bell_dark.jpg","bell_bright":"assets/img/bell_bright.jpg","sky":"assets/img/sky.jpg","letter":"assets/img/letter.webp","card":"assets/img/card.webp","card_blank":"assets/img/card_blank.webp","girl_up":"assets/img/girl_up.jpg","girl_sit":"assets/img/girl_sit.jpg","fox":"assets/img/fox.webp","foxp":"assets/img/foxp.webp"};
const $=s=>document.querySelector(s);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let st,tap=null,tm,K=.3,mute=false,AC,indoor=false,IR={x:0,y:0,w:0,h:0},IM={x:0,y:0,w:0,h:0};
const dlg=$('#dlg'),box=$('#box');
/* ---------- sound ---------- */
function tone(f,d=1,v=.1,t='sine'){if(mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
const jingle=()=>{for(let i=0;i<10;i++)setTimeout(()=>{tone(2500+Math.random()*1500,.4,.05,'triangle');tone(3800+Math.random()*1600,.28,.025,'sine')},i*90+Math.random()*40)};
const bell=()=>[196,393,590,790].forEach((f,i)=>tone(f,3.4-i*.6,.15/(i+1)));
const ping=()=>{tone(1047,.5,.05);setTimeout(()=>tone(1568,.7,.04),90)};
let mood='dark',mstep=0,nT=0,mt,MG;
const MU={dark:{b:56,c:[[57,60,64],[53,57,60],[50,53,57],[52,56,59]],s:[69,72,74,76,79],m:[[2,-1],[0,1],[3,2],[1,-1]],v:.8},bright:{b:80,c:[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],s:[72,74,76,79,81,84],m:[[4,2],[3,1],[5,4],[3,2]],v:1}};
const mf=n=>440*Math.pow(2,(n-69)/12);
function mn(n,t,d,v,ty='sine',a=.015){const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=mf(n);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.05)}
function mstart(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume();if(mt)return;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;const dl=AC.createDelay();dl.delayTime.value=.45;const fb=AC.createGain();fb.gain.value=.4;dl.connect(fb);fb.connect(dl);MG=AC.createGain();MG.gain.setValueAtTime(0,AC.currentTime);MG.gain.linearRampToValueAtTime(.6,AC.currentTime+4);MG.connect(lp);MG.connect(dl);dl.connect(lp);lp.connect(AC.destination);nT=AC.currentTime+.3;mt=setInterval(msch,250)}catch(e){}}
function msch(){if(!AC)return;if(AC.state==='suspended')AC.resume();if(mute){nT=Math.max(nT,AC.currentTime+.2);return}
while(nT<AC.currentTime+.8){const m=MU[mood],sp=30/m.b,bar=(mstep/8|0)%4,i=mstep%8,c=m.c[bar];
mn(c[[0,1,2,1,2,1,0,1][i]]+12,nT,1.3,.07*m.v);
if(i===0){mn(c[0]-12,nT,sp*7,.09*m.v,'triangle',.05);c.forEach(n=>mn(n,nT,sp*8,.028*m.v,'sine',.7))}
const q=i===0?m.m[bar][0]:i===4?m.m[bar][1]:-1;if(q>=0)mn(m.s[q],nT,2.2,.06*m.v,'triangle',.01);
nT+=sp;mstep++}}
$('#snd').onclick=e=>{e.stopPropagation();mute=!mute;e.currentTarget.textContent=mute?'🔇':'🔊'};
/* ---------- background ---------- */
const bgs=[$('#b0'),$('#b1')];let cur=0,curKey='',bgPx=.5;
function setBg(k,px=.5){bgPx=px;indoor=['bedroom','church','bell_dark','church2','church_glass'].includes(k);if(k!==curKey){const n=1-cur;bgs[n].src=IMG[k];bgs[n].classList.add('on');bgs[cur].classList.remove('on');cur=n;curKey=k}layout()}
const wide=()=>innerWidth/innerHeight>=1.45;
function layout(){if(curKey==='church2'){const W=innerWidth,H=innerHeight,w=wide(),iw=3,ih=4,s=Math.min(W/iw,H/ih),pw=iw*s,ph=ih*s,ox=(W-pw)/2,oy=w?(H-ph)/2:(H-ph)*.28;IR=w?{x:0,y:0,w:W,h:H}:{x:ox,y:oy,w:pw,h:ph};IM={x:ox,y:oy,w:pw,h:ph};[...bgs,$('#bx')].forEach(e=>{e.style.objectFit='contain';e.style.objectPosition=w?'50% 50%':'50% 28%'});document.querySelectorAll('.hot').forEach(h=>{h.style.left=ox+h.dataset.x/100*pw+'px';h.style.top=oy+h.dataset.y/100*ph+'px'});return}
const W=innerWidth,H=innerHeight,w=wide(),s=w?Math.max(W/1280,H/720):Math.min(W/1280,H/720),ox=w?(W-1280*s)*bgPx:(W-1280*s)/2,oy=w?(H-720*s)*.5:(H-720*s)*.28;
IR=w?{x:0,y:0,w:W,h:H}:{x:ox,y:oy,w:1280*s,h:720*s};IM={x:ox,y:oy,w:1280*s,h:720*s};[...bgs,$('#bx')].forEach(e=>{e.style.objectFit=w?'cover':'contain';e.style.objectPosition=w?bgPx*100+'% 50%':'50% 28%'});
document.querySelectorAll('.hot').forEach(h=>{h.style.left=ox+h.dataset.x/100*1280*s+'px';h.style.top=oy+h.dataset.y/100*720*s+'px'})}
addEventListener('resize',layout);
function flash(){const f=$('#flash');f.style.transition='none';f.style.opacity=1;requestAnimationFrame(()=>{f.style.transition='opacity 1.2s';f.style.opacity=0})}
/* ---------- snow ---------- */
(function(){const c=$('#snow'),x=c.getContext('2d');let W,H,f=[];const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight;f=Array.from({length:Math.min(100,W/9|0)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.6,s:Math.random()*.7+.3,d:Math.random()*6}))};const wc=document.createElement('canvas'),wx=wc.getContext('2d'),wm=new Image();wm.src=IMG.wmask;const WP=[[.357,.12],[.38,.085],[.462,.062],[.505,.085],[.518,.12],[.536,.2],[.551,.3],[.557,.4],[.557,.445],[.498,.445],[.498,.5],[.362,.5],[.362,.436],[.318,.436],[.318,.4],[.333,.3],[.345,.2]];const wf=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.3+.5,s:Math.random()*.7+.3,d:Math.random()*6}));rs();addEventListener('resize',rs);
(function t(){x.clearRect(0,0,W,H);x.fillStyle='rgba(235,240,255,.78)';for(const p of f){p.y+=p.s*K;p.x+=Math.sin(p.d+=.01)*.3*K;if(p.y>H){p.y=-4;p.x=Math.random()*W}if(indoor&&p.x>IR.x&&p.x<IR.x+IR.w&&p.y>IR.y&&p.y<IR.y+IR.h)continue;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}if(indoor&&curKey==='bedroom'&&IM.w&&wm.complete){const rx=IM.x+IM.w*.318,ry=IM.y+IM.h*.062,rw=Math.ceil(IM.w*.239),rh=Math.ceil(IM.h*.438);if(wc.width!==rw||wc.height!==rh){wc.width=rw;wc.height=rh}wx.globalCompositeOperation='source-over';wx.clearRect(0,0,rw,rh);wx.fillStyle='rgba(235,240,255,.85)';for(const q of wf){q.y+=q.s*K/rh;q.d+=.012;if(q.y>1){q.y=0;q.x=Math.random()}wx.beginPath();wx.arc((q.x+Math.sin(q.d)*.03)*rw,q.y*rh,q.r,0,7);wx.fill()}wx.globalCompositeOperation='destination-in';wx.drawImage(wm,0,0,rw,rh);x.drawImage(wc,rx,ry)}requestAnimationFrame(t)})()})();
/* ---------- text ---------- */
function say(w,t){return new Promise(r=>{dlg.style.display='block';const nm=w==='m'?'나':w==='f'?'루미':'';const wh=$('#who');wh.style.display=nm?'block':'none';wh.textContent=nm;$('#port').style.display=w==='f'?'block':'none';box.className=w?'':'nar';const tx=$('#txt'),nx=$('#next');let i=0;tx.textContent='';nx.style.visibility='hidden';clearInterval(tm);
tm=setInterval(()=>{tx.textContent=t.slice(0,++i);if(i>=t.length){clearInterval(tm);nx.style.visibility='visible'}},26);
tap=()=>{if(i<t.length){clearInterval(tm);i=t.length;tx.textContent=t;nx.style.visibility='visible'}else{tap=null;r()}}})}
async function S(...L){for(const l of L){if(typeof l==='function'){await l();continue}const k=l.indexOf('|');await say(l.slice(0,k)==='n'?'':l.slice(0,k),l.slice(k+1))}}
$('#stage').addEventListener('click',e=>{if(e.target.closest('.hot,button,#ov,#title'))return;tap&&tap()});
addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){if(!document.activeElement||document.activeElement.tagName!=='BUTTON'){e.preventDefault();tap&&tap()}}});
const fcls=t=>t.length<=8?'f3':t.length<=16?'f2':'f1';
function choose(o){return new Promise(r=>{const c=$('#choices');c.innerHTML='';o.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{c.style.display='none';ping();r(i)};c.appendChild(b)});c.style.display='flex'})}
function toast(t){const e=$('#toast');e.textContent=t;e.style.opacity=1;setTimeout(()=>e.style.opacity=0,2400)}
function frag(id){if(st.fr.has(id))return;st.fr.add(id);ping();toast('✦ 기억의 조각을 찾았다  '+st.fr.size+'/6')}
function hud(){const h=$('#hud');h.style.display='block';h.textContent='❄ 단서 '+st.clue+'/3';$('#hrt').style.display='block';hr()}
function hr(){$('#hrt').textContent='우정 '+'♥'.repeat(Math.min(4,st.trust))+'♡'.repeat(4-Math.min(4,st.trust))}
function heart(n){st.trust+=n;hr();const e=$('#hrt');e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');toast('♥ 루미와의 우정이 깊어졌어')}
function ovl(html,btn='계속'){return new Promise(r=>{const o=$('#ov');o.innerHTML='<div class="ovin">'+html+'<button class="btn cl '+fcls(btn)+'">'+btn+'</button></div>';o.style.display='flex';o.querySelector('.cl').onclick=()=>{o.style.display='none';o.innerHTML='';r()}})}
const cg=(k,cap,cls='')=>ovl('<figure class="cg '+cls+'"><img src="'+IMG[k]+'" alt=""><figcaption>'+cap+'</figcaption></figure>');
async function clue(t,b){st.clue++;hud();ping();flash();await ovl('<div class="card"><small>단서 '+st.clue+' / 3</small><h3>'+t+'</h3><p>“'+b+'”</p></div>','단서를 간직한다')}
function spots(list,fn,until){return new Promise(r=>{const bx=$('#hots');bx.innerHTML='';dlg.style.display='none';const dn=new Set();let lock=false;
list.forEach(o=>{const b=document.createElement('button');b.className='hot';b.dataset.x=o.x;b.dataset.y=o.y;b.dataset.id=o.id;b.setAttribute('aria-label','살펴보기');
b.onclick=async()=>{if(lock)return;lock=true;ping();b.classList.add('done');const rv=await fn(o.id,dn.has(o.id));if(rv==='no'){b.classList.remove('done')}else dn.add(o.id);dlg.style.display='none';lock=false;if(until(dn)){bx.innerHTML='';r()}};bx.appendChild(b)});layout()})}
function simon(len){return new Promise(res=>{const sy=['❄','✦','☾','★'],fq=[523,659,784,988],o=$('#ov');dlg.style.display='none';o.style.display='flex';
o.innerHTML='<div class="ovin"><p class="pz" id="ps"></p><div class="pad">'+sy.map((s,i)=>'<button>'+s+'</button>').join('')+'</div></div>';
const bt=[...o.querySelectorAll('.pad button')],ps=$('#ps'),seq=Array.from({length:len},()=>Math.random()*4|0);let inp=0,ok=false;
const lit=async(i,d=420)=>{bt[i].classList.add('lit');tone(fq[i],.6,.1);await wait(d);bt[i].classList.remove('lit');await wait(150)};
async function round(){ok=false;inp=0;ps.textContent='빛의 순서를 잘 봐…';await wait(800);for(const i of seq)await lit(i);ps.textContent='이제 같은 순서로 눌러 봐!';ok=true}
bt.forEach((b,i)=>b.onclick=async()=>{if(!ok)return;if(i!==seq[inp]){ok=false;tone(130,.5,.1,'triangle');ps.textContent='앗, 순서가 흐트러졌어. 한 번 더!';await wait(1000);round();return}lit(i,160);inp++;if(inp===len){ok=false;ps.textContent='✨ 딱 맞았어!';await wait(1000);o.style.display='none';o.innerHTML='';res()}});round()})}
function slots(){return new Promise(res=>{const o=$('#ov'),sy=['★','❄','✦'],nm=['숲의 별','얼음 속 목소리','성당의 빛'],hs=[2,0,1],bs='width:min(27vw,110px);height:min(27vw,110px);font-size:34px;line-height:1.1';dlg.style.display='none';o.style.display='flex';
o.innerHTML='<div class="ovin"><p class="pz" id="ps">단서를 눌러 알맞은 구멍에 끼워 보자</p><div class="pad" style="grid-template-columns:repeat(3,auto)" id="hl">'+hs.map(h=>'<button style="'+bs+';opacity:.45;border-style:dashed">'+sy[h]+'</button>').join('')+'</div><div class="pad" style="grid-template-columns:repeat(3,auto)" id="cl">'+sy.map((s,i)=>'<button style="'+bs+'">'+s+'<br><small style="font-size:12px">'+nm[i]+'</small></button>').join('')+'</div></div>';
const H=[...$('#hl').children],C=[...$('#cl').children],ps=$('#ps');let sel=-1,dn=0;
C.forEach((b,i)=>b.onclick=()=>{if(b.disabled)return;C.forEach(x=>x.classList.remove('lit'));sel=i;b.classList.add('lit');tone(660,.3,.06)});
H.forEach((b,j)=>b.onclick=async()=>{if(b.dataset.f)return;if(sel<0){ps.textContent='먼저 아래의 단서를 골라 줘';return}if(sel!==hs[j]){tone(130,.4,.1,'triangle');ps.textContent='맞지 않아. 다른 구멍일까?';return}
b.dataset.f=1;b.style.opacity=1;b.classList.add('lit');C[sel].disabled=true;C[sel].style.opacity=.2;C[sel].classList.remove('lit');sel=-1;ping();dn++;ps.textContent='딸깍!';
if(dn===3){[784,988,1175,1568].forEach((f,k)=>setTimeout(()=>tone(f,.9,.07),k*130));ps.textContent='✨ 장치가 맞물려 돌기 시작한다';await wait(1500);o.style.display='none';o.innerHTML='';res()}})})}
function stars(){return new Promise(res=>{const o=$('#ov');dlg.style.display='none';o.style.display='flex';o.innerHTML='<style>@keyframes fl{to{top:108%}}</style><p class="pz" id="ps" style="position:absolute;top:14%;left:0;width:100%">떨어지는 별빛을 눌러 모아 봐 (0/6)</p><div id="fa" style="position:absolute;inset:0;overflow:hidden"></div>';
let n=0;const fa=$('#fa'),ps=$('#ps');const iv=setInterval(()=>{const b=document.createElement('button');b.textContent='✦';b.style.cssText='position:absolute;top:-70px;left:'+(6+Math.random()*80)+'%;width:64px;height:64px;border:0;border-radius:50%;background:radial-gradient(circle,rgba(225,232,255,.9),rgba(170,190,255,.15) 70%);font-size:28px;cursor:pointer;animation:fl '+(4.2+Math.random()*1.8)+'s linear forwards';
b.onpointerdown=e=>{e.preventDefault();if(!b.isConnected)return;b.remove();ping();n++;ps.textContent='떨어지는 별빛을 눌러 모아 봐 ('+n+'/6)';if(n>=6){clearInterval(iv);setTimeout(()=>{o.style.display='none';o.innerHTML='';res()},600)}};fa.appendChild(b);setTimeout(()=>b.remove(),6800)},800)})}
function candles(){return new Promise(res=>{const o=$('#ov');dlg.style.display='none';o.style.display='flex';const T='꺼져 가는 촛불을 눌러 다시 밝히자 ';
o.innerHTML='<div class="ovin"><p class="pz" id="ps">'+T+'(0/6)</p><div class="pad" style="grid-template-columns:repeat(3,auto);gap:22px 30px">'+'<button style="width:min(20vw,84px);height:min(32vw,134px);padding:0;border:0;background:none;box-shadow:none;border-radius:0;transition:none;cursor:pointer"><svg viewBox="0 0 60 100" style="width:100%;height:100%;overflow:visible;pointer-events:none"><g class="fl"><path d="M30 6C39 19 41 28 30 37C19 28 21 19 30 6Z" fill="#ffc86b"/><path d="M30 19C35 26 35 31 30 35C25 31 25 26 30 19Z" fill="#fff3c9"/></g><path d="M30 37V45" stroke="#6b5a50" stroke-width="2" stroke-linecap="round"/><rect x="19" y="45" width="22" height="50" rx="3" fill="#e8e3f4"/><rect x="33" y="45" width="8" height="50" rx="3" fill="#b9b3d6" opacity=".55"/><ellipse cx="30" cy="45" rx="11" ry="2.6" fill="#f6f3ff"/></svg></button>'.repeat(6)+'</div></div>';
const B=[...o.querySelectorAll('.pad button')],ps=$('#ps'),L=B.map(()=>1),S=B.map(()=>0),D=B.map(()=>false);let n=0,tk=0;
const paint=i=>{const v=D[i]?1:Math.max(0,L[i]),f=S[i]===1&&v>0?v*(.8+Math.random()*.2):v,g=B[i].querySelector('.fl');g.style.transformBox='fill-box';g.style.transformOrigin='50% 100%';g.style.opacity=f;g.style.transform='scale('+(.35+.65*f)+')';g.style.filter='drop-shadow(0 0 '+(3+14*f)+'px rgba(255,200,120,'+f+'))'};
B.forEach((b,i)=>{paint(i);b.onclick=()=>{if(D[i]||S[i]===0||lk)return;D[i]=true;S[i]=2;L[i]=1;paint(i);tone(700+n*80,.5,.08);n++;ps.textContent=T+'('+n+'/6)';if(n>=6){clearInterval(iv);setTimeout(()=>{o.style.display='none';o.innerHTML='';res()},900)}}});
let lk=false;const iv=setInterval(()=>{if(lk)return;tk++;const act=S.filter((s,i)=>s===1&&!D[i]).length;if(tk%14===0&&act<2){const c=B.map((b,i)=>i).filter(i=>S[i]===0&&!D[i]);if(c.length)S[c[Math.random()*c.length|0]]=1}
let out=false;B.forEach((b,i)=>{if(S[i]===1&&!D[i]){L[i]=Math.max(0,L[i]-.02);paint(i);if(L[i]<=0)out=true}});if(out){lk=true;tone(130,.6,.1,'triangle');ps.textContent='촛불이 꺼져 버렸어… 처음부터 다시!';setTimeout(()=>{B.forEach((b,i)=>{L[i]=1;S[i]=0;D[i]=false;paint(i)});n=0;tk=0;ps.textContent=T+'(0/6)';lk=false},1400)}},100)})}
/* ---------- story ---------- */
function reset(){st={fr:new Set(),clue:0,trust:0,curious:0,fl:{}};K=.3;mood='dark';$('#hud').style.display='none';$('#hrt').style.display='none';$('#clock').style.display='none';$('#bx').style.opacity=0}
async function intro(){setBg('bedroom');
await S('n|…차가운 공기가 뺨을 스쳤다.','n|천천히 눈을 뜨자, 낯선 듯 낯익은 천장이 보인다. 창밖에서는 눈이 소리 없이 내리고 있다.','m|여긴… 내 방, 인 것 같은데.','m|…그런데, 나는 누구였지?','n|머릿속이 새하얀 눈밭처럼 텅 비어 있다. 이름도, 어젯밤의 일도 떠오르지 않는다.','n|밖에는 아무런 소리도 들리지 않았다. 바람조차 잠시 숨을 죽인 듯했다.','n|방 안을 둘러보자. 반짝이는 곳을 눌러 살펴볼 수 있다.');
const T={
book:async()=>{await S(()=>{let e=document.createElement('div');e.id='tailcg';e.innerHTML='<img src="'+IMG.bookimg+'">';document.body.appendChild(e);setTimeout(()=>e.classList.add('on'),30)},'n|책상 위에 펼쳐진 책. 한 장이 찢겨 나간 자국만 남아 있다.','n|남은 여백에 흐릿한 글씨가 보인다. “11시 55분, 종이 멈추기 전에.”',()=>{let e=$('#tailcg');if(e){e.classList.remove('on');setTimeout(()=>e.remove(),800)}},'m|…내 글씨 같아. 나는 무언가를 잊지 않으려고 했던 걸까?',()=>frag('book'))},
win:()=>S('n|창밖, 눈 덮인 마을 한가운데 시계탑이 우뚝 서 있다. 바늘은 11시 55분에서 꼼짝도 하지 않는다.','n|눈송이마저 허공에서 천천히, 아주 천천히 내려온다.','m|시간이… 멈춘 것 같아.'),
globe:()=>S('n|선반 위 스노우볼 속 작은 트리. 그 안의 눈만 시간이 멈춘 듯 허공에 떠 있다.'),
scarf:()=>S('n|옷걸이에 걸린 체크무늬 목도리. 코끝에 대 보니 누군가의 온기 같은 냄새가 났다.','m|…이거, 누가 둘러 줬던 것 같아. 누구였더라.',()=>frag('scarf'))};
await spots([{id:'book',x:41,y:59},{id:'win',x:41,y:28},{id:'globe',x:65,y:34},{id:'scarf',x:78,y:52},{id:'door',x:90,y:52}],async id=>{if(id==='door'){const n=['book','win','globe','scarf'].filter(k=>st.fl[k]).length;if(n<3){await say('m','조금만 더 살펴보고 나가자. (세 곳 이상)');return 'no'}await S('n|숨을 크게 들이마신 뒤 문손잡이를 돌렸다.');return}st.fl[id]=1;await T[id]()},d=>d.has('door'))}
async function house(){setBg('house',.74);
await S('n|문을 열자 시린 바람이 불어왔다. 눈 덮인 정원에는 발자국 하나 없다.','n|현관 옆, 눈결정이 새겨진 우편함이 달빛 아래 희미하게 빛나고 있다.');
if(await choose(['우편함을 열어 본다','먼저 하늘을 올려다본다'])===1){setBg('sky');await S('n|보름달과 쏟아질 듯한 별. 멈춘 듯 고요한 밤이다.',()=>jingle(),'n|그때 달 곁으로 작은 그림자가 스쳐 갔다. 어딘가에서 방울 소리가 났다.','m|…기분 탓이겠지?',()=>frag('sky'));setBg('house',.74);await S('n|다시 우편함으로 시선을 돌렸다.')}
await S('n|우편함 속에는 편지 한 통과, 눈결정이 새겨진 카드 한 장이 들어 있었다.');
await ovl('<div class="letter"><div class="ltxt"><b>기억을 잃은 너에게,</b><br>이 카드를 손에 쥐고 있으면<br>길 잃은 작은 친구가 찾아올 거야.<br>시계탑의 종이 멈춰버렸어.<br>11시 55분에서, 모든 것이.<br>그 아이를 도와줘.<br>우리의 시간이 다시 흐를 수 있도록...</div></div>','편지를 접는다');
await cg('card','눈결정이 새겨진 카드. 얼음처럼 차가운데, 이상하게 낯익다.','fx');
await S('n|카드를 집어 든 순간, 손끝에서 서늘한 빛이 번졌다.');flash();bell();
await cg('girl_up','카드가 달빛에 반응하듯 푸르게 빛난다.');
await S('n|발치에서 눈이 사박, 하고 소리를 냈다.');
await cg('fox','눈처럼 하얀 여우가 눈을 비비며 나를 올려다보았다.','fx');hud()}
async function meet(){
await S('f|…와, 정말 카드가 반응했네! 안녕, 나는 루미야.','m|여우가… 말을 해?','f|놀랄 만도 하지. 괜찮아, 나도 방금 눈을 떴거든. 이 마을에서 움직이는 건 이제 우리 둘뿐인가 봐.');
if(await choose(['넌 나를 알고 있어?','대체 무슨 일이 벌어진 거야?'])===0){st.curious++;await S('f|…솔직히 말하면 알 것 같기도, 아닌 것 같기도 해. 네 곁에 있으면 이상하게 낯익은 느낌이 들어.','m|너도 기억이 흐릿한 거야?','f|응. 우리, 비슷한 처지인가 봐.')}else await S('f|마을의 시간이 11시 55분에서 멈췄어. 시계탑의 종이 울려야 12시가 되고, 그래야 모두가 깨어나.','m|그럼 종을 울리면 되는 거네.');
await S('f|종을 울리려면 ‘마을의 단서’ 세 개가 필요해. 네 카드가 길을 알려 줄 거야.','f|숲길, 얼어붙은 호수, 그리고 성당. 그 세 곳에 조각이 남아 있어.');
const c=await choose(['좋아, 도와줄게. 같이 가자.','솔직히 무섭지만… 해 볼게.','난 기억부터 찾고 싶은데…']);
if(c===0){heart(2);await S('f|고마워! 네가 그렇게 말해 줄 줄 알았어.')}else if(c===1){heart(1);await S('f|무서워도 괜찮아. 내 꼬리 끝을 잡고 있어도 돼!')}else{st.curious++;await S('f|그럼 더더욱 가야지. 단서가 곧 네 기억일지도 모르니까!')}
setBg('together');await S('n|루미가 사뿐히 어깨 위로 올라앉았다. 우리는 눈 덮인 마을 광장으로 향했다.')}
async function hub(){let first=true;
while(1){setBg('town_dark');const o=[],k=[];
if(!st.fl.forest){o.push('숲길로 간다');k.push('forest')}if(!st.fl.lake){o.push('얼어붙은 호수로 간다');k.push('lake')}if(!st.fl.church){o.push('성당으로 들어간다');k.push('church')}if(st.clue>=3){o.push('시계탑으로 올라간다');k.push('tower')}
if(first){first=false;await S('n|마을 광장은 시간이 얼어붙은 듯 고요했다. 시계탑의 바늘은 여전히 11시 55분.','f|단서는 세 곳에 있어. 순서는 네가 정해도 돼.')}
else await S(st.clue===1?'f|좋아, 하나 모았어! 아직 두 개 남았네.':st.clue===2?'f|거의 다 왔어. 마지막 하나만 더!':'f|세 개 다 모였어…! 이제 시계탑으로 가자.');
const g=k[await choose(o)];if(g==='tower')return;await {forest,lake,church}[g]();st.fl[g]=1}}
async function forest(){setBg('forest');
await S('n|눈 덮인 숲길. 달빛이 가지 사이로 내려앉아 길을 은은하게 밝힌다.','f|이 근처에서 단서가 반짝이는 게 느껴져. 눈을 크게 떠 봐!');
await spots([{id:'g',x:49,y:76},{id:'s',x:86.5,y:40}],async id=>{if(id==='g')await S('n|눈 속에서 은빛 가루가 반짝였다. 쓸어 보니 작은 별 조각이 나왔다.','m|따뜻해… 방금까지 누가 쥐고 있던 것처럼.');else{await S('n|나뭇가지에 걸린 낡은 종이별. 뒷면에 글씨가 적혀 있다.');await ovl('<div class="starwrap"><img src="'+IMG.paperstar+'" alt=""><div class="stxt">종은 마음이<br>모일 때<br>운다.</div></div>','별을 내려놓는다');await S('m|이 별… 내가 접어서 걸어 둔 것 같아.',()=>frag('star'))}},d=>d.size>=2);
await S('f|둘 다 찾았네! 별 조각과 종이별이 서로 끌어당기고 있어.','n|그때 하늘에서 별빛이 눈처럼 쏟아져 내렸다.');await stars();await clue('숲의 별','종은 마음이 모일 때 운다.');
if(await choose(['별을 주머니에 소중히 넣는다','루미에게 별을 보여 준다'])===0)await S('m|잃어버리지 않을 거야.');else{heart(1);await S('f|…예쁘다. 어쩐지 오래전부터 알던 빛이야.')}}
const lkS=()=>{let e=document.createElement('div');e.id='tailcg';e.className='lk';e.innerHTML='<img src="'+IMG.lakecard+'">';document.body.appendChild(e);setTimeout(()=>e.classList.add('on'),30)},lkH=()=>{let e=$('#tailcg');if(e){e.classList.remove('on');setTimeout(()=>e.remove(),800)}};
async function lake(){setBg('lake');
await S('n|달빛이 얼어붙은 호수 위에 부서졌다. 한가운데에서 눈결정 모양의 빛이 은은하게 맥동한다.','f|저 문양… 네 카드와 똑같아!');
if(await choose(['카드를 얼음 문양에 비춰 본다','벤치에 앉아 호수를 바라본다'])===1){await S('n|벤치의 눈을 털고 앉았다. 얼음 아래로 오래된 노래 같은 울림이 번진다.','m|이 풍경… 누군가와 함께 본 적이 있어.','f|그 사람 얼굴은 기억나?','m|아니. 따뜻한 목소리만 남아 있어.',()=>frag('bench'),lkS,'n|숨을 고르고 일어나 카드를 문양에 비춰 보았다.',lkH)}else await S(lkS,'n|카드를 비추자 얼음 속 균열이 별자리처럼 차례로 반짝이기 시작했다.',lkH);
await S('f|빛의 순서를 기억했다가 그대로 눌러야 하나 봐!');await simon(4);
await S('n|마지막 빛이 사라지자 얼음 아래에서 속삭임이 올라왔다.','n|“멈춘 시간은, 누군가의 소원이었어.”');await clue('얼음 속 목소리','멈춘 시간은, 누군가의 소원이었어.')}
async function church(){setBg('church');
await S('n|텅 빈 성당. 스테인드글라스의 푸른빛이 바닥 위에서 일렁인다.','f|조심해서 둘러보자. 이곳은 유난히 조용해.');
const T={glass:async()=>{if(curKey==='church_glass'){await S('n|거대한 스테인드글라스를 지난 푸른 빛이 제단 위로 길게 내려앉는다.','m|…이 빛, 어딘가 따뜻해. 낯설지 않아.');return}const hb=$('#hots');hb.style.visibility='hidden';let ov=document.createElement('div');ov.id='tailcg';ov.innerHTML='<img style="border-radius:10px" src="'+IMG.church2+'">';document.body.appendChild(ov);setTimeout(()=>ov.classList.add('on'),30);await S('n|거대한 스테인드글라스를 지난 푸른 빛이 제단 위로 길게 내려앉는다.');const MP={glass:[50,30],candle:[35,60],book:[66,58],flag:[16,32]};document.querySelectorAll('.hot').forEach(h=>{const m=MP[h.dataset.id];if(m){h.dataset.x=m[0];h.dataset.y=m[1]}});ov.classList.remove('on');setTimeout(()=>ov.remove(),800);setBg('church_glass');hb.style.visibility='';await S('m|…이 빛, 어딘가 따뜻해. 낯설지 않아.')},candle:()=>S('n|촛불이 바람도 없는데 한쪽으로 기울어 흔들린다. 누군가를 기다리듯.'),book:()=>S('n|제단 옆 책에는 이름들이 빼곡하다. 마지막 줄만 얼룩져 읽을 수 없다.','m|…이 얼룩진 이름, 내 것이었을까?'),flag:()=>S('n|빛바랜 붉은 깃발. 가장자리가 오래 만져진 듯 닳아 있다.','n|누군가 매년 이 깃발 아래서 소원을 빌었던 것 같다.')};
await spots([{id:'glass',x:50,y:30},{id:'candle',x:35,y:60},{id:'book',x:66,y:58},{id:'flag',x:16,y:32}],async id=>{await T[id]()},d=>d.size>=3);
await S('f|…촛불이 하나둘 꺼져 가고 있어. 다시 밝혀 줘!');await candles();await S('n|세 번째를 살펴본 순간, 카드가 저절로 떠올라 스테인드글라스를 향해 빛을 쏘았다.');flash();
await cg('girl_sit','빛 속에서 한 장면이 스친다. 크리스마스 트리 아래, 카드를 쥔 채 누군가를 기다리던 나.');frag('church');
await S('m|…나, 기다리고 있었어. 누구를 기다렸는지는 모르겠지만.','f|괜찮아. 이렇게 한 조각씩 돌아오는 거야.');await clue('성당의 빛','마지막 종은, 네 손으로 울려야 해.')}
async function tower(){setBg('bell_dark');
await S('n|시계탑 꼭대기. 거대한 종이 입을 다문 채 어둠 속에 매달려 있다.','n|벽의 시계는 11시 55분. 초침조차 숨죽이고 있다.','f|여기야. 카드와 단서 세 개, 챙겼지?','m|응. 이제 어떻게 하면 돼?','f|먼저 단서를 장치의 구멍에 끼워 넣어야 해.');await slots();await S('f|네 마음이 가는 대로 해 봐. 종은 마음을 듣거든.');
const c=await choose(['카드를 높이 들어 올린다','단서를 소리 내어 읽는다','루미와 함께 종을 울린다']);
if(c===0)await S('n|카드가 달빛을 모아 종을 향해 길게 뻗어 나갔다.');else if(c===1){st.curious++;await S('m|“종은 마음이 모일 때 울린다. 멈춘 시간은 누군가의 소원. 마지막 종은… 내 손으로.”','n|글자들이 빛이 되어 종 주위를 돌기 시작했다.')}else{heart(1);await S('f|…같이 하자. 혼자가 아니니까.',()=>{let e=document.createElement('div');e.id='tailcg';e.innerHTML='<img src="'+IMG.tailfox+'">';document.body.appendChild(e);setTimeout(()=>e.classList.add('on'),30)},'n|루미의 꼬리가 내 손등을 포근하게 감쌌다.',()=>{let e=$('#tailcg');if(e){e.classList.remove('on');setTimeout(()=>e.remove(),800)}})}
const bx=$('#bx'),ck=$('#clock'),ln=['종소리가 얼어붙은 공기를 갈랐다.','멀리서 가로등 불빛이 깜박였다.','발밑의 톱니바퀴가 천천히 돌기 시작한다.','시계 바늘이 떨리며 앞으로 나아간다.','마지막 종소리가 마을 끝까지 울려 퍼졌다.'];
bx.src=IMG.bell_bright;bx.style.display='block';bx.className='bg';bx.style.opacity=0;ck.style.display='block';ck.textContent='11:55';
for(let n=1;n<=5;n++){dlg.style.display='none';await new Promise(r=>{const ch=$('#choices');ch.innerHTML='<button class="ring">종을 울린다 ('+(n-1)+'/5)</button>';ch.style.display='flex';ch.firstChild.onclick=()=>{ch.style.display='none';r()}});
bell();$('#stage').classList.add('shake');setTimeout(()=>$('#stage').classList.remove('shake'),500);ck.textContent=n<5?'11:'+(55+n):'12:00';bx.style.opacity=n/5;await wait(500);await S('n|'+ln[n-1])}
flash();K=1;mood='bright';await wait(400);setBg('town_bright');bx.style.opacity=0;ck.style.display='none';await wait(1200);bx.style.display='none'}
async function finale(){
await S('n|종소리가 마을 구석구석으로 번져 갔다.','n|가로등이 하나둘 켜지고, 멈춰 있던 눈송이가 다시 사뿐히 내려앉기 시작한다.','n|시계탑의 바늘은 12시를 가리켰다. 마을이 숨을 쉰다.','f|해냈어…! 마을이 움직여!','f|…있잖아, 나 사실 아직도 대부분 기억이 안 나.','m|나도야. 겨우 조각 몇 개뿐이야.',['f|아직은 우리, 서로를 잘 모르지만… 여기까지 함께 와 줘서 고마워.','f|처음엔 혼자인 줄 알았는데, 네가 있어서 끝까지 올 수 있었어.','f|우린 이제 꽤 좋은 친구가 된 것 같아. 네가 곁에 있으면 하나도 무섭지 않았거든.','f|기억이 없어도 괜찮아. 우리가 함께한 오늘은 분명한 진짜니까. 넌 내 가장 소중한 친구야.'][Math.min(4,Math.max(1,st.trust))-1]);
const c=await choose(['편지를 다시 꺼내 읽어 본다','루미와 함께 하늘을 바라본다','불 켜진 마을 속으로 걸어간다']);
if(c===0){await S('n|편지 뒷면에 새 글씨가 떠올랐다.');await ovl('<div class="letter"><div class="ltxt">종을 울려 줘서 고마워.<br>하지만 모든 기억이 돌아오진 않았을 거야.<br>이야기는 여기서부터 다시 시작이야.</div></div>','편지를 품에 넣는다')}
else if(c===1){setBg('sky');await S('n|루미와 함께 고개를 들어 밤하늘을 올려다보았다.',()=>jingle(),'n|그때 하늘 높이 방울 소리가 맑게 울렸다.','n|보름달 앞을 가로지르는 썰매의 그림자. 처음 우편함 앞에서 본 바로 그 그림자였다.','f|저 방울 소리… 어디선가 들어 본 것 같아.','m|응. 나도.','n|우리는 오래도록 말없이 하늘을 올려다보았다. 기억은 아직, 돌아오는 중이다.')}
else{setBg('town_bright');await S('n|따뜻하게 불 켜진 창들 사이로 걸었다. 거리마다 웃음소리가 막 깨어나고 있다.','n|어디선가 누군가 내 이름을 부르는 듯했다.','m|…누구지?',()=>bell(),'n|돌아보려는 순간, 종소리가 한 번 더 울렸다.')}
await S('n|이야기는 여기서 끝나지 않는다. 시계는 다시 흐르기 시작했으니까.')}
function theEnd(){return new Promise(r=>{dlg.style.display='none';$('#hud').style.display='none';$('#hrt').style.display='none';const n=st.fr.size;ovl('<div style="text-align:center;max-width:440px"><p class="kick">— THE END? —</p><h1 style="margin:.3em 0;font-size:34px">아직 끝나지 않은 이야기</h1><p class="sub" style="margin:0 0 14px;line-height:1.9">모은 기억의 조각 '+n+' / 6<br>루미와의 우정 '+'♥'.repeat(Math.max(1,st.trust))+'<br>'+'<span style="white-space:nowrap;font-size:min(15px,4vw)">'+['종이 다시 울린 밤, 이제 막 만난 두 친구','멈춘 시간 속, 조금씩 가까워진 두 친구','잃어버린 기억 곁, 서로의 빛이 된 두 친구','멈춘 시간을 함께 깨운 소중한 친구'][Math.min(4,Math.max(1,st.trust))-1]+'</span></p></div>','처음부터 다시').then(r)})}
async function game(){reset();setBg('town_dark');$('#title').style.display='flex';mstart();['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,mstart,{once:true,capture:true}));await new Promise(r=>$('#start').onclick=r);$('#title').style.display='none';ping();mstart();
await intro();await house();await meet();await hub();await tower();await finale();await theEnd();game()}
const R=document.documentElement.style;R.setProperty('--card','url('+IMG.card_blank+')');R.setProperty('--frame','url('+IMG.frame+')');R.setProperty('--dframe','url('+IMG.dframe+')');R.setProperty('--f1','url('+IMG.f1+')');R.setProperty('--f2','url('+IMG.f2+')');R.setProperty('--f3','url('+IMG.f3+')');R.setProperty('--letter','url('+IMG.letter+')');$('#portimg').src=IMG.fox;
game();
