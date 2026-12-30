// Mirror the shipped player. It still owns loading, the gain table and every audio source.
(() => {
  function mount() {
    const root=document.querySelector('.ckhm'), audio=window.__hmHear;
    const box=root?.querySelector('.hmListen');
    if(!box || !audio || box.hasAttribute('data-mounted')) return;
    const msg=(k,en)=>box.getAttribute('data-label'+(k?'-'+k:''))||en;
    const one=s=>root.querySelector(s);
    const songs=new Map([...root.querySelectorAll('.presetCard[data-song]')].map(b=>[b.dataset.song,b]));
    const sel=one('.hmSelect select'), caption=one('.hmSong'), play=one('.hmPlay'), trace=one('.hmTrace');
    const pair=[...box.querySelectorAll('[data-hear]')];
    const path=one('#hmPeaks'), clip=one('#hmPlayedPart rect'), report=one('.hmReport');
    const peaks={"hit-it-hard":[[2,2,27,32,33,33,30,30,30,24,13,2,2,30,31,30,27,38,39,37,26,11,10,7,25,28,27,25,12,31,31,27,24,7,5,2,2,2,2,2,2,2,9,30,36,37,39,37,39,38,39,40,35,6,5,2,4,16,28,35,36,25,25,26,26,25,28,26,16,26,29,28,27,25,17,2,2,2,3,14,37,31,31,39,32,29,32,25,34,32,30,28,29,30,19,14,17,14],[2,2,29,35,36,37,36,35,28,28,17,2,2,30,33,31,27,40,38,33,23,10,10,8,32,31,28,23,15,31,33,29,22,14,6,2,2,2,2,2,2,2,8,26,31,31,33,31,36,33,36,36,29,7,7,3,4,11,27,32,30,24,25,25,24,26,33,28,15,32,35,36,29,26,18,3,2,2,2,13,36,30,27,35,27,28,35,27,30,35,34,33,33,30,14,14,17,14]],"tinker-warble":[[37,37,37,38,38,38,38,37,39,38,40,40,40,40,40,39,39,39,37,40,39,37,39,39,36,39,39,40,39,38,39,39,38,39,39,39,39,39,38,39,39,36,38,39,40,38,40,38,38,38,39,40,40,39,39,39,39,39,37,39,39,40,39,39,39,38,38,40,40,37,36,36,36,35,40,39,40,40,39,39,39,39,38,39,39,38,37,39,38,37,39,39,40,39,39,39,39,39],[37,35,32,23,36,35,31,34,36,29,26,27,33,28,25,29,31,30,36,31,32,28,29,31,31,30,30,34,28,31,32,33,32,27,29,32,29,26,30,30,28,28,30,31,28,30,32,31,27,33,34,38,30,35,34,32,29,40,36,33,23,36,36,32,33,36,35,34,25,35,35,30,35,35,29,24,31,30,28,25,29,29,27,29,36,31,29,30,31,29,27,32,33,32,27,33,33,32]],"at-the-seams":[[2,2,33,33,36,36,34,32,31,27,21,30,33,36,36,33,33,31,27,23,30,33,36,36,35,33,31,28,23,40,40,36,34,33,36,36,35,34,32,21,24,18,35,40,37,30,32,36,40,37,36,33,33,36,35,34,32,30,27,21,30,33,36,36,33,32,31,27,21,30,33,36,36,35,33,31,27,23,30,33,36,37,38,37,33,31,31,33,26,33,33,31,31,33,33,33,33,32],[2,2,33,31,40,30,35,33,28,26,26,31,32,38,31,32,32,29,25,24,26,33,36,35,34,33,26,24,23,32,39,34,31,33,35,33,34,32,29,22,23,22,20,33,35,31,26,30,34,36,35,31,33,36,32,31,31,25,24,23,29,31,34,27,30,30,26,24,23,31,29,35,32,31,31,26,24,23,27,32,34,34,32,33,33,31,32,33,28,33,33,32,33,34,34,34,32,32]],"aliens-on-the-mix":[[40,28,3,39,28,15,11,6,40,40,10,39,33,24,4,2,40,40,6,39,35,21,10,9,40,40,14,4,39,26,7,3,40,40,13,2,39,24,7,10,3,40,18,6,39,25,11,2,2,40,25,2,39,28,15,10,5,40,32,8,39,33,21,2,2,40,40,6,39,35,22,10,8,40,40,14,12,39,24,4,2,40,40,11,2,39,24,4,11,4,40,16,5,39,27,17,3,3],[27,17,3,27,19,9,18,3,40,26,4,23,20,15,3,2,38,27,3,20,23,13,16,6,40,28,6,3,24,16,5,3,37,35,6,2,22,14,4,16,2,39,8,2,23,15,6,2,2,38,12,2,22,17,8,16,2,39,18,4,23,20,14,2,2,37,26,3,21,22,14,16,4,39,26,7,11,23,15,3,2,37,29,5,2,24,14,3,16,4,38,7,2,23,17,10,2,3]],"sizzel-kit":[[38,39,38,25,24,23,22,20,16,37,39,39,25,25,23,22,22,17,37,39,39,26,25,23,22,22,17,14,27,24,22,39,39,25,25,24,22,22,18,14,12,26,27,38,39,23,26,27,25,38,39,38,25,26,25,22,20,17,38,39,39,25,24,23,22,19,17,37,39,39,25,25,23,22,22,17,37,40,39,25,28,29,26,39,40,24,26,24,24,39,39,24,31,30,26,33,32,28],[11,39,40,25,25,24,23,18,14,26,38,38,23,22,21,19,17,13,22,32,35,25,21,20,18,17,13,11,22,22,21,34,36,30,22,22,20,19,15,11,10,21,25,35,38,32,22,24,23,32,35,36,21,22,20,18,15,12,22,34,35,21,20,20,18,16,13,23,36,36,22,22,22,20,18,14,13,33,36,26,24,23,19,34,35,32,18,17,18,32,35,31,19,22,19,21,23,20]],"old-world":[[37,37,37,37,38,38,38,37,39,38,40,40,39,40,39,39,39,39,37,40,38,37,38,39,36,39,39,40,39,38,39,39,38,39,39,39,39,39,38,39,39,36,38,39,40,38,40,38,38,38,39,39,40,39,39,39,39,39,36,39,39,40,39,39,39,38,38,40,40,36,36,36,36,35,40,39,40,40,39,39,39,39,38,39,39,38,37,39,38,37,39,39,40,39,39,39,39,39],[21,21,33,26,27,21,21,21,23,23,30,25,30,23,23,23,23,23,27,26,25,22,22,23,22,23,22,28,25,23,23,23,23,23,23,36,28,23,23,22,22,21,22,40,29,29,23,23,22,22,22,38,24,26,22,22,22,22,21,39,28,26,22,22,22,22,22,37,30,25,21,20,20,20,23,23,32,31,23,23,23,23,22,23,31,27,22,23,22,21,23,22,23,22,23,22,23,23]]};
    const names=slug=>songs.get(slug).querySelector('b').textContent;
    let effect=true, raf=0, lastShape='', onScreen=false, lastSource='', lastActive=false;
    function setPosition(p) {
      trace.style.setProperty('--head',p*100+'%');
      clip.setAttribute('width',p*392);
    }
    function tick() {
      raf=0;
      if (!audio.playing || !onScreen || document.hidden) return;
      const t=(audio.ctx.currentTime-audio.t0+audio.off)%audio.len;
      setPosition(Math.max(0,t/audio.len));
      raf=requestAnimationFrame(tick);
    }
    function waveform(slug) {
      const isLive=audio.playing && audio.activeSrc==='song:'+slug;
      const step=isLive && effect ? audio.activeClip : '';
      const key=[slug,effect,step].join('/');
      if(key===lastShape)return;
      lastShape=key;
      let levels=peaks[slug][+effect];
      // If a listener changed the preset mix in the original deck, use that recording.
      if (step && Number(step.slice(3))!==Number(songs.get(slug).dataset.own) && audio.wet?.n?.buffer) {
        const buf=audio.wet.n.buffer.getChannelData(0);
        const size=buf.length/98;
        levels=Array.from({length:98},(_,i)=>{
          let level=0;
          for(let k=Math.floor(i*size);k<Math.floor((i+1)*size);k++) level=Math.max(level,Math.abs(buf[k]));
          return level;
        });
        const max=Math.max(.0001,...levels);
        levels=levels.map(n=>Math.max(2,40*(n/max)**.85));
      }
      path.setAttribute('d',levels.map((h,i)=>'M'+(2+4*i)+' '+(22-h/2)+'v'+h).join(' '));
    }
    function render(){
      const active=audio.want||audio.playing;
      const src=audio.want?audio.src:audio.activeSrc;
      if (active && songs.has(src.slice(5))) {
        sel.value=src.slice(5);
        effect=audio.on;
        lastSource=src;
      } else if (!active && lastActive && lastSource && songs.has(lastSource.slice(5))) {
        sel.value=lastSource.slice(5);
      }
      lastActive=active;
      const title=names(sel.value);
      caption.textContent=title;
      play.setAttribute('aria-label',(audio.want?msg('cancel','Cancel')+' ':audio.playing?msg('stop','Stop')+' ':msg('','Play')+' ')+title);
      box.classList.toggle('hmBusy',audio.want);
      box.classList.toggle('hmActive',active);
      pair.forEach((b,i)=>b.setAttribute('aria-pressed',String(!!i===effect)));
      const status=audio.error || (audio.want ? msg('loading','Loading')+' '+title : '');
      if (report.textContent!==status) report.textContent=status;
      box.classList.toggle('hmFailed',!!audio.error);
      waveform(sel.value);
      if(!audio.playing) setPosition(0);
      if(!raf && audio.playing) tick();
    }
    function chooseSide(wet) {
      effect=wet;
      if (!audio.playing && !audio.want) songs.get(sel.value).click();
      one('.deckBlend [data-ab="'+(wet?100:0)+'"]').click();
      render();
    }
    play.addEventListener('click',()=>{
      if (audio.want || audio.playing) one('.deckStop').click();
      else chooseSide(effect);
    });
    pair.forEach((b,i)=>b.addEventListener('click',()=>chooseSide(!!i)));
    sel.addEventListener('change',()=>{
      const previous=effect;
      if(audio.playing || audio.want){
        if (audio.activeSrc==='song:'+sel.value && audio.want) one('.deckStop').click();
        songs.get(sel.value).click();
        chooseSide(previous);
      }
      render();
    });
    const toggle=one('.hmLevel'), adjust=one('#hmAdjust'), level=adjust.querySelector('input'), master=one('.deckControls .vol input');
    function syncLevel(){
      level.value=master.value;
      toggle.classList.toggle('silent',master.value==='0');
      toggle.setAttribute('aria-label',msg('volume','Volume')+', '+master.value+'%');
    }
    function showLevel(open){
      adjust.hidden=!open;
      toggle.setAttribute('aria-expanded',String(open));
      if(open) level.focus({preventScroll:true});
    }
    level.addEventListener('input',()=>{
      master.value=level.value;
      master.dispatchEvent(new Event('input',{bubbles:true}));
    });
    master.addEventListener('input',syncLevel);
    toggle.addEventListener('click',()=>showLevel(adjust.hidden));
    box.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!adjust.hidden){showLevel(false);toggle.focus({preventScroll:true});}
    });
    function collapse(e){
      if(!adjust.hidden && !adjust.contains(e.target) && !toggle.contains(e.target))showLevel(false);
    }
    document.addEventListener('pointerdown',collapse);
    document.addEventListener('focusin',collapse);
    syncLevel();
    root.querySelectorAll('.deckControls [data-ab]').forEach(b=>{
      const dot=document.createElement('span');dot.setAttribute('aria-hidden','true');
      b.prepend(dot);
    });
    const observer=new MutationObserver(render);
    observer.observe(one('.deckControls'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});
    const deck=one('.deckControls');
    function visibility(){
      const r=play.getBoundingClientRect();
      onScreen=r.bottom>0 && r.top<innerHeight;
      root.classList.toggle('hmInline',onScreen && r.top>10 && r.bottom<=innerHeight);
      const d=deck.getBoundingClientRect();
      root.classList.toggle('hmAtDeck',d.top>=108 && d.bottom<=innerHeight);
      if(!raf && onScreen)tick();
    }
    box.dataset.mounted='1';
    box.hidden=false;
    root.classList.add('hmReady');
    render();visibility();
    window.addEventListener('scroll',visibility,{passive:true});
    window.addEventListener('resize',visibility,{passive:true});
    document.addEventListener('visibilitychange',visibility);
    document.fonts?.ready.then(visibility);
    if(window.ResizeObserver){
      const updates=new ResizeObserver(visibility);
      updates.observe(one('.heroMain'));updates.observe(deck);
    }
  }
  if(document.readyState==='loading'||(!window.__hmHear && document.readyState!=='complete'))document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
