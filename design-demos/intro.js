const variant=document.body.className, words=['Wise','Understanding','Dedicated','Inspiring'];
document.body.innerHTML=`<header><strong>吴笛</strong><span>作品集</span><a href="../index.html?skip=1">直接进入 ↗</a></header><main><canvas aria-hidden="true"></canvas><div class="frame"></div><button id="stage" aria-label="点击展开 WUDI 的四个单词"><span class="caption">她是这样的</span><span class="name" aria-label="WUDI">${words.map((w,i)=>`<span class="letter" aria-hidden="true" style="--i:${i}">${w[0]}<span class="word">${variant==='A'?w.slice(1):w}</span></span>`).join('')}</span><span class="hint">点击展开名字</span></button></main><footer><span>Portfolio 2026</span><nav aria-label="切换引导页方案">${['A','B','C'].map((v,i)=>`<a href="${v}.html" ${v===variant?'aria-current="page"':''}>${v} ${['字标','光谱','取景'][i]}</a>`).join('')}</nav></footer><span class="sr" aria-live="polite"></span>`;
const stage=document.querySelector('#stage'),hint=document.querySelector('.hint');
function enter(){try{sessionStorage.setItem('dd.intro.done','1')}catch{}location.href='../index.html?skip=1'}
document.querySelector('header a').onclick=e=>{e.preventDefault();enter()};
stage.onclick=()=>{if(document.body.classList.contains('show'))return enter();document.body.classList.add('show');hint.textContent='进入作品集 ↗';stage.setAttribute('aria-label',words.join(', ')+'，点击进入作品集');document.querySelector('.sr').textContent=words.join(', ')};
window.addEventListener('keydown',e=>{if(e.key==='Escape')enter();if(e.target===document.body&&!e.repeat&&['Enter',' '].includes(e.key)){e.preventDefault();stage.click()}});
if(variant==='B'){
 const c=document.querySelector('canvas'),ctx=c.getContext('2d');
 function draw(){const d=Math.min(devicePixelRatio,2),w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;ctx.scale(d,d);ctx.lineWidth=.75;
 for(let i=0;i<116;i++){let t=i/115;ctx.strokeStyle=`rgba(${90+t*100},${140+t*85},255,${.09+.54*Math.pow(t,3)})`;ctx.beginPath();ctx.moveTo(-10,h*(.16+.58*t));ctx.bezierCurveTo(w*.32,h*(.92-.43*t),w*.7,h*(.95-.29*t),w+10,h*(.48-.4*t));ctx.stroke()}}
 draw();window.addEventListener('resize',draw)
}