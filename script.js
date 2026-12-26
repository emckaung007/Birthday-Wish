const PUBLIC_URL = "https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/";
let lit=[false,false,false], cut=false;
let audioCtx=null, musicTimer=null, musicOn=false;
const $=id=>document.getElementById(id);
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));$(id).classList.add('active');}
function light(n){if(lit[n-1])return;lit[n-1]=true;$('f'+n).classList.add('lit');$('b'+n).classList.add('done');$('b'+n).textContent='✓ CANDLE '+n;$('b'+n).disabled=true;if(lit.every(Boolean)){$('cakeStatus').textContent='ကဲ အခုဖယောင်းတိုင်အားလုံး မီးလင်းနေပြီ။ ဆုတောင်းလေးတစ်ခုတောင်းပြီးမှ ကိတ်မုန့်ကို လှီးလိုက်နော်။ 💗';$('cutBtn').disabled=false;popHearts();}}
function getAudio(){if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();return audioCtx;}

// Original gentle music generated in-browser; no external song file needed.
const notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5,880,783.99,659.25,587.33];
function playNote(freq,start,duration,volume=.045){const ctx=getAudio(),osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(volume,start+.04);gain.gain.exponentialRampToValueAtTime(.001,start+duration);osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+duration+.03);}
function toggleMusic(){if(musicOn){musicOn=false;clearInterval(musicTimer);$('musicBtn').textContent='♫ Music: OFF';return;}const ctx=getAudio();musicOn=true;$('musicBtn').textContent='♫ Music: ON';let i=0;const play=()=>{const now=ctx.currentTime;playNote(notes[i%notes.length],now,.48,.035);if(i%4===0)playNote(notes[(i+4)%notes.length]/2,now,.7,.018);i++;};play();musicTimer=setInterval(play,520);}

function cutCake(){if(cut||!lit.every(Boolean))return;cut=true;$('cake').classList.add('cut');$('cakeStatus').textContent='Happy Birthday, Haru! 🎉';confetti();balloons();setTimeout(()=>showPage('p3'),1900);}
function popHearts(){for(let i=0;i<18;i++){const e=document.createElement('span');e.className='float';e.textContent=['💗','✨','💕'][i%3];e.style.left=Math.random()*100+'vw';e.style.animationDuration=(3+Math.random()*3)+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),6500);}}
function confetti(){for(let i=0;i<110;i++){const e=document.createElement('i');e.className='confetti';e.style.left=Math.random()*100+'vw';e.style.background=['#ff77aa','#ffd166','#a98be8','#69cbd0','#9ad9a7'][i%5];e.style.animationDelay=Math.random()*1.2+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),5500);}}
function balloons(){for(let i=0;i<24;i++){const e=document.createElement('span');e.className='float';e.textContent=['🎈','🎈','💗'][i%3];e.style.left=Math.random()*100+'vw';e.style.fontSize=(25+Math.random()*25)+'px';e.style.animationDuration=(5+Math.random()*4)+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),9500);}}
function makeQR(){const box=$('qrcode');box.innerHTML='';if(PUBLIC_URL.includes('YOUR-USERNAME')){box.innerHTML='<span class="qrnote">Set PUBLIC_URL in the code to your published GitHub Pages address to generate the real QR code.</span>';return;}if(window.QRCode)new QRCode(box,{text:PUBLIC_URL,width:180,height:180,colorDark:'#6840a0',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.H});}
