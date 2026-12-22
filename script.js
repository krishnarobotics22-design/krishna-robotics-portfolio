const $=id=>document.getElementById(id);
const P=[["🚗","OBSTACLE AVOIDING ROBOTIC CAR","An Arduino-based robotic car designed to detect obstacles using an ultrasonic sensor. It can detect objects in front of it and change its direction automatically to avoid collisions.",["Arduino","Ultrasonic Sensor (HC-SR04)","Servo Motor","DC Motors","Motor Driver","Embedded Programming"]],
["🌫️","POLLUTION DETECTION BADGE","An IoT-based pollution monitoring project that uses sensor readings to indicate different pollution levels through coloured LEDs.",["Avishkar IoT Kit","MakerBoard","Analog Sensors","LED Indicators","Python Programming"]],
["🔥","SMART SMOKE DETECTION ALARM","A smart safety project concept designed to detect smoke using a gas/smoke sensor and activate an alarm when smoke is detected.",["Smoke/Gas Sensor","MakerBoard","Buzzer","Sensor Programming"]],
["⬆️","TOUCH SENSOR CONTROLLED LIFT","A motorized platform project designed to move upward and downward using touch sensors. The motors are controlled through the Avishkar Brain Board.",["Avishkar MakerBoard","Touch Sensors","DC Motors","Gear Mechanism","Block-Based Programming"]],
["✊","ROCK PAPER SCISSORS GAME","An interactive electronics game concept planned using Avishkar MakerBoard 2.0. The project explores how electronics and programming can be used to create fun interactive games.",["Avishkar MakerBoard 2.0","Electronics","Programming"]]];
$("pg").innerHTML=P.map((p,i)=>`<div class="card"><div class="ic">${p[0]}</div><h3>PROJECT ${i+1}: ${p[1]}</h3><p>${p[2]}</p><div class="tags">${p[3].map(t=>`<span>${t}</span>`).join("")}</div></div>`).join("");
const S=[["Robotics and Electronics",85],["Arduino Programming",80],["Python Programming – Beginner",40],["IoT Development",70],["Avishkar MakerBoard",85],["Sensor Integration",80],["Block-Based Coding",90],["Basic Circuit Designing",70],["Creative Problem Solving",90],["Technology Experimentation",85]];
$("sk").innerHTML=S.map(s=>`<div class="m"><span><i>${s[0]}</i><i>${s[1]}%</i></span><div class="bar"><div class="fill" data-l="${s[1]}"></div></div></div>`).join("");

const G=["Become a professional Robotics Engineer.","Learn Artificial Intelligence and Machine Learning.","Build advanced autonomous robots.","Develop smart IoT-based systems.","Create innovative electronics projects.","Learn advanced Python and Arduino programming.","Build my own technology brand.","Inspire other students to explore science and technology."];
$("gl").innerHTML=G.map((g,i)=>`<div class="card goal"><b>0${i+1}</b><span>${g}</span></div>`).join("");

function type(el,txt,sp,cb){el._t=(el._t||0)+1;const id=el._t;let i=0;(function s(){if(el._t!==id)return;el.textContent=txt.slice(0,i++);if(i<=txt.length)setTimeout(s,sp);else cb&&cb()})()}

// boot
const L=["INITIALIZING CORE SYSTEMS...","LOADING ROBOTICS MODULES...","CALIBRATING SENSORS...","CONNECTING AI ASSISTANT...","SYSTEM ONLINE."];
let bi=0,bt;function boot(){bt=setInterval(()=>{
  $("log").innerHTML+=L[bi]+"<br>";bi++;const p=Math.round(bi/L.length*100);$("pf").style.width=p+"%";$("pp").textContent=p+"%";
  if(bi>=L.length){clearInterval(bt);setTimeout(()=>{$("boot").style.opacity=0;setTimeout(()=>$("boot").remove(),800);hero()},700)}
},500)}
function hero(){say("Welcome, Krishna Shukla. All systems online. Hello, I am Krishna Shukla. Young robotics developer. Tech enthusiast, innovator, future engineer. Building today’s ideas into tomorrow’s technology.");
  type($("l1"),"HELLO, I AM KRISHNA SHUKLA.",45,()=>{$("l1").classList.remove("cur");
    type($("l2"),"YOUNG ROBOTICS DEVELOPER.",40,()=>type($("l3"),"TECH ENTHUSIAST. INNOVATOR. FUTURE ENGINEER.",30,()=>type($("l4"),"BUILDING TODAY’S IDEAS INTO TOMORROW’S TECHNOLOGY.",25)))});
}

// reveal, bars, counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add("show");
  t.querySelectorAll(".fill[data-l]").forEach(f=>f.style.width=f.dataset.l+"%");
  t.querySelectorAll("[data-n]").forEach(c=>{let n=0,m=+c.dataset.n;const iv=setInterval(()=>{c.textContent=++n;if(n>=m)clearInterval(iv)},120)});
  io.unobserve(t)}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));

// live meters + uptime
function mt(){[0,1,2].forEach(i=>{const v=Math.round(60+Math.random()*38);$("m"+i).style.width=v+"%";$("v"+i).textContent=v+"%"})}
mt();setInterval(mt,1500);
const t0=Date.now();setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);$("up").textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")},1000);

// AI assistant
const A={who:"Krishna Shukla is a young Robotics Developer and tech enthusiast who turns creative ideas into real-life technology projects.",
pro:"5 projects loaded: Obstacle Avoiding Robotic Car, Pollution Detection Badge, Smart Smoke Detection Alarm, Touch Sensor Controlled Lift and Rock Paper Scissors Game.",
goal:"Mission: become a professional Robotics Engineer, learn AI and Machine Learning, build autonomous robots and smart IoT systems."};
type($("term"),"> AI ONLINE. Ask me about Krishna.",30);
document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>ask(b.dataset.k));

// Jarvis voice
let VO=false;
A.skill="Krishna’s strongest skills are block-based coding, creative problem solving, robotics and electronics, and the Avishkar MakerBoard.";
A.nf="Sorry, I did not understand. Try asking about projects, skills or goals.";
function pick(){const v=speechSynthesis.getVoices();return v.find(x=>/en-(GB|IN)/.test(x.lang)&&/male|daniel|ravi|google uk english male/i.test(x.name))||v.find(x=>/en-(GB|IN)/.test(x.lang))||v.find(x=>x.lang.startsWith("en"))}
function say(t){if(!VO)return;const ss=window.speechSynthesis;if(!ss){vmsg("Voice is not supported in this view. Open the link in Chrome or Safari.");return}
if(ss.speaking||ss.pending)ss.cancel();ss.resume();
(t.match(/[^.!?]+[.!?]*/g)||[t]).forEach(p=>{const u=new SpeechSynthesisUtterance(p.trim()),v=pick();if(v){u.voice=v;u.lang=v.lang}else u.lang="en-US";u.rate=.95;u.pitch=.75;u.volume=1;u.onerror=e=>vmsg("Voice blocked ("+(e.error||"error")+"). Open the link in Chrome or Safari and tap the speaker button.");ss.speak(u)})}
function vmsg(m){const e=$("vs"),l=$("log");if(e)e.textContent=m;if(l)l.innerHTML+=m+"<br>"}
if(window.speechSynthesis){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}
function ask(k){const a=A[k]||A.nf;type($("term"),"> "+a,18);say(a)}
function setV(on){VO=on;$("vt").textContent=on?"🔊":"🔇";if(!on&&window.speechSynthesis)speechSynthesis.cancel()}
$("bv").onclick=()=>{setV(true);say("Jarvis voice interface activated.");$("st").remove();boot()};
$("bs").onclick=()=>{setV(false);$("st").remove();boot()};
$("vt").onclick=()=>{setV(!VO);if(VO)say("Voice enabled.")};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
$("mk").onclick=()=>{if(!SR){type($("term"),"> Voice commands are not supported in this browser. Please use the buttons.",18);return}
  if(!VO)setV(true);const r=new SR();r.lang="en-IN";
  r.onresult=e=>{const s=e.results[0][0].transcript.toLowerCase();
    const k=/project|robot|car|lift|alarm|badge|game/.test(s)?"pro":/goal|future|mission|dream/.test(s)?"goal":/skill|good at/.test(s)?"skill":/who|krishna|about|hello|hi\b/.test(s)?"who":"nf";
    ask(k)};
  r.onerror=()=>type($("term"),"> I could not hear you. Please try again.",18);
  r.start();type($("term"),"> Listening...",18)};

// beep, game, terminal
let ac;function beep(f,d){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type="square";o.frequency.value=f||660;g.gain.value=.04;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+(d||.08))}catch(e){}}
document.addEventListener("click",e=>{if(e.target.closest("button,nav a"))beep(520+Math.random()*400)});
const MV=["✊","✋","✌️"];let sy=0,sr=0;
document.querySelectorAll(".gb").forEach(b=>b.onclick=()=>{const u=+b.dataset.m,r=Math.floor(Math.random()*3),d=(u-r+3)%3;let m="Draw!";
  if(d==1){sy++;m="You win! 🎉"}else if(d==2){sr++;m="Robot wins! 🤖"}
  $("gr").textContent=MV[u]+" vs "+MV[r];$("gs").textContent="YOU "+sy+" : "+sr+" ROBOT";$("gm").textContent=m;say(m.replace(/[^\w ! ]/g,""))});
const C={help:"Commands: about, projects, skills, goals, hello, clear",about:A.who,projects:A.pro,goals:A.goal,skills:A.skill,hello:"Hello, human! All systems online. 🤖"};
function tp(t){$("to").textContent+=t+"\n";$("to").scrollTop=1e5}
tp("JARVIS TERMINAL v1.0 - type help");
$("ti").onkeydown=e=>{if(e.key!=="Enter")return;const c=e.target.value.trim().toLowerCase();e.target.value="";tp("> "+c);
  if(c==="clear"){$("to").textContent="";return}const a=C[c]||"Unknown command. Type help.";tp(a);say(a)};

// circuit board background
const cv=$("cv"),cx=cv.getContext("2d");let W,H,tr=[],pu=[];
function build(){W=cv.width=innerWidth;H=cv.height=innerHeight;tr=[];pu=[];
  for(let n=0;n<45;n++){let x=Math.random()*W,y=Math.random()*H,p=[[x,y]];
    for(let k=0;k<5;k++){const d=(Math.random()<.5?-1:1)*(40+Math.random()*120);if(k%2)y+=d;else x+=d;p.push([x,y])}tr.push(p)}
  for(let i=0;i<28;i++)pu.push({t:Math.floor(Math.random()*tr.length),s:0,p:Math.random(),v:.004+Math.random()*.008})}
build();addEventListener("resize",build);
(function draw(){cx.clearRect(0,0,W,H);cx.lineWidth=1.5;
  tr.forEach(p=>{cx.strokeStyle="rgba(0,229,255,.14)";cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.stroke();
    const e=p[p.length-1];cx.fillStyle="rgba(0,229,255,.3)";cx.beginPath();cx.arc(e[0],e[1],3,0,7);cx.fill()});
  pu.forEach(u=>{const p=tr[u.t];u.p+=u.v;if(u.p>=1){u.p=0;u.s++;if(u.s>=p.length-1){u.s=0;u.t=Math.floor(Math.random()*tr.length)}}
    const a=tr[u.t][u.s],b=tr[u.t][u.s+1];if(!b)return;const x=a[0]+(b[0]-a[0])*u.p,y=a[1]+(b[1]-a[1])*u.p;
    cx.shadowColor="#00e5ff";cx.shadowBlur=14;cx.fillStyle="#00e5ff";cx.beginPath();cx.arc(x,y,2.6,0,7);cx.fill();cx.shadowBlur=0});
  requestAnimationFrame(draw)})();
