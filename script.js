const PUBLIC_URL = "https://emckaung007.github.io/haru-birthday/";
let lit=[false,false,false], cut=false;
let audioCtx=null, musicTimer=null, musicOn=false;
const $=id=>document.getElementById(id);
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));$(id).classList.add('active');}
function light(n){if(lit[n-1])return;lit[n-1]=true;$('f'+n).classList.add('lit');$('b'+n).classList.add('done');$('b'+n).textContent='✓ CANDLE '+n;$('b'+n).disabled=true;if(lit.every(Boolean)){$('cakeStatus').textContent='ကဲ အခုဖယောင်းတိုင်အားလုံး မီးလင်းနေပြီ။ ဆုတောင်းလေးတစ်ခုတောင်းပြီးမှ ကိတ်မုန့်ကို လှီးလိုက်နော်။ 💗';$('cutBtn').disabled=false;popHearts();}}
function getAudio(){if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();return audioCtx;}

/* ================= MUSIC =================
   သီချင်းပြောင်းချင်ရင် mp3 ဖိုင်ကို music folder ထဲထည့်ပြီး
   အောက်က SONG_FILE ကို ဖိုင်နာမည်အတိုင်း ပြင်ပါ။
   mp3 မတွေ့ရင် အောက်က piano melody ကို အလိုအလျောက် ဖွင့်ပေးမယ်။
*/
const SONG_FILE = 'music/song.mp3';
const song = new Audio(SONG_FILE);
song.loop = true;
song.preload = 'auto';
let usingSynth = false;

/* ---------- Built-in piano melody (fallback) ---------- */
const melody = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 659.25, 698.46, 783.99,
  880.00, 783.99, 698.46, 659.25,
  587.33, 523.25, 587.33, 523.25
];
const chords = [
  [261.63, 329.63, 392.00], // C major
  [220.00, 261.63, 329.63], // A minor
  [174.61, 220.00, 261.63], // F major
  [196.00, 246.94, 293.66]  // G major
];
function playPiano(freq, start, duration, volume = 0.035) {
  const ctx = getAudio();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.03);
}
let musicStep = 0;
function playRomanticMelody() {
  const ctx = getAudio();
  const now = ctx.currentTime;
  playPiano(melody[musicStep % melody.length], now, 0.48, 0.032);
  if (musicStep % 4 === 0) {
    const chord = chords[Math.floor(musicStep / 4) % chords.length];
    chord.forEach((freq, index) => playPiano(freq, now + index * 0.045, 1.5, 0.012));
    playPiano(chord[0] / 2, now, 1.4, 0.018);
  }
  musicStep++;
}
function startSynth() {
  usingSynth = true;
  musicStep = 0;
  getAudio();
  playRomanticMelody();
  musicTimer = setInterval(playRomanticMelody, 420);
}
function stopSynth() {
  clearInterval(musicTimer);
  musicTimer = null;
  usingSynth = false;
}

function toggleMusic() {
  const btn = $('musicBtn');
  if (musicOn) {
    musicOn = false;
    song.pause();
    stopSynth();
    btn.textContent = '♫ Music: OFF';
    return;
  }
  musicOn = true;
  btn.textContent = '♫ Music: ON';
  song.play().catch(() => {
    // mp3 မတွေ့ရင် / ဖွင့်မရရင် piano melody ကို ဖွင့်မယ်
    if (musicOn && !usingSynth) startSynth();
  });
}
/* ========================================== */

function cutCake(){if(cut||!lit.every(Boolean))return;cut=true;$('cake').classList.add('cut');$('cakeStatus').textContent='Happy Birthday, Haru! 🎉';confetti();balloons();setTimeout(()=>showPage('p3'),1900);}
function popHearts(){for(let i=0;i<18;i++){const e=document.createElement('span');e.className='float';e.textContent=['💗','✨','💕'][i%3];e.style.left=Math.random()*100+'vw';e.style.animationDuration=(3+Math.random()*3)+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),6500);}}
function confetti(){for(let i=0;i<110;i++){const e=document.createElement('i');e.className='confetti';e.style.left=Math.random()*100+'vw';e.style.background=['#ff77aa','#ffd166','#a98be8','#69cbd0','#9ad9a7'][i%5];e.style.animationDelay=Math.random()*1.2+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),5500);}}
function balloons(){for(let i=0;i<24;i++){const e=document.createElement('span');e.className='float';e.textContent=['🎈','🎈','💗'][i%3];e.style.left=Math.random()*100+'vw';e.style.fontSize=(25+Math.random()*25)+'px';e.style.animationDuration=(5+Math.random()*4)+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),9500);}}
function makeQR(){const box=$('qrcode');box.innerHTML='';if(PUBLIC_URL.includes('YOUR-USERNAME')){box.innerHTML='<span class="qrnote">Set PUBLIC_URL in the code to your published GitHub Pages address to generate the real QR code.</span>';return;}if(window.QRCode)new QRCode(box,{text:PUBLIC_URL,width:180,height:180,colorDark:'#6840a0',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.H});}