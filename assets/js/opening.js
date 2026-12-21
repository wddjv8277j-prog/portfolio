(() => {
  const root = document.documentElement;
  const params = new URLSearchParams(location.search);
  const key = 'wudi.fluid.seen';
  let seen = false;
  try { seen = sessionStorage.getItem(key) === '1'; } catch {}
  root.classList.remove('intro-pending');
  if (params.get('skip') === '1' || (seen && !params.has('intro'))) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || params.get('noanim') === '1';
  const dialog = document.createElement('dialog');
  const words = ['Wise','Understanding','Dedicated','Inspiring'];
  dialog.className = still ? 'opening quiet' : 'opening';
  dialog.setAttribute('aria-label','吴笛的作品集');
  dialog.innerHTML = `<button class="unfold" type="button" aria-label="她是这样的，展开 WUDI 的四个单词">
    <span class="phrase">她是这样的</span>
    <span class="monogram" aria-hidden="true">${words.map((w,i)=>`<span style="--n:${i}"><b>${w[0]}</b><i>${w.slice(1)}</i></span>`).join('')}</span>
    <span class="action">点击展开</span></button>
    <div class="signature"><strong>吴笛</strong> 作品集</div>
    <span class="edition">Portfolio 2026</span>`;
  const tap = dialog.querySelector('.unfold');
  let phase = 0;
  function finish() {
    if (phase === 2) return;
    phase = 2;
    try {sessionStorage.setItem(key,'1')} catch {}
    if (params.has('intro')) {
      params.delete('intro');
      try {history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+location.hash)} catch {}
    }
    const close = () => {
      dialog.close();dialog.remove();root.classList.remove('on-cover');
      document.querySelector('#main').focus({preventScroll:true});
    };
    if (still) return close();
    dialog.animate([{clipPath:'inset(0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:420,easing:'cubic-bezier(.72,0,.2,1)',fill:'forwards'}).finished.then(close,close);
  }
  tap.onclick = () => {
    if (phase) return finish();
    phase = 1;
    const initials = [...tap.querySelectorAll('b')], before = initials.map(el=>el.getBoundingClientRect());
    dialog.classList.add('read');
    tap.querySelector('.action').textContent='进入作品集 ↗';
    tap.setAttribute('aria-label',words.join(', ')+'。进入作品集');
    if (!still) initials.forEach((el,i)=>{
      const a=before[i], b=el.getBoundingClientRect();
      el.animate([{transform:`translate(${a.x-b.x}px,${a.y-b.y}px) scale(${a.height/b.height})`},{transform:'none'}],{duration:430,delay:i*22,fill:'backwards',easing:'cubic-bezier(.22,.77,.18,1)'});
    });
  };
  dialog.oncancel=e=>{e.preventDefault();finish()};
  dialog.onkeydown=e=>{if(e.repeat&&[' ','Enter'].includes(e.key))e.preventDefault()};
  document.body.append(dialog);root.classList.add('on-cover');dialog.showModal();tap.focus({preventScroll:true});
})();