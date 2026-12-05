'use strict';
(() => {
  const c = window.UNIBUDGET_CONFIG || {};
  // Limit supplied links to HTTPS or local media paths. Never insert raw HTML.
  function localMediaOrHttps(value) {
    if (typeof value !== 'string' || !value.trim()) return null;
    const s = value.trim();
    if (/^\.\/media\/[a-zA-Z0-9_./ -]+$/.test(s) && !s.includes('..')) return s;
    try { const u = new URL(s); return u.protocol === 'https:' && !u.username && !u.password ? u.href : null; } catch { return null; }
  }
  function text(tag, content, cls) { const e = document.createElement(tag); e.textContent=content; if(cls)e.className=cls; return e; }
  function youtubeId(url) {
    try { const u=new URL(url); let id=null;
      if(u.hostname==='youtu.be') id=u.pathname.split('/')[1];
      else if(['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(u.hostname)) id=u.searchParams.get('v') || (/^\/(embed|shorts)\//.test(u.pathname)?u.pathname.split('/')[2]:null);
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    } catch { return null; }
  }
  const stage=document.getElementById('video-stage'), footer=document.getElementById('video-footer');
  const videoUrl=localMediaOrHttps(c.demoVideoUrl);
  if(videoUrl) {
    const yt=youtubeId(videoUrl);
    footer.replaceChildren(text('span','Product walkthrough'));
    if(yt){
      const play=document.createElement('button');play.type='button';play.setAttribute('aria-label','Play product demo on YouTube');
      const placeholder=stage.firstElementChild.cloneNode(true);placeholder.querySelector('small').textContent='Click to play';play.append(placeholder);stage.replaceChildren(play);
      play.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src=`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1`;frame.title='UniBudget product demonstration';frame.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';frame.allowFullscreen=true;stage.replaceChildren(frame);});
      const a=text('a','Watch on YouTube ↗');a.href=videoUrl;a.target='_blank';a.rel='noopener noreferrer';footer.append(a);
    }else if(/\.(mp4|webm|ogg)(?:[?#]|$)/i.test(videoUrl)){
      const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='none';v.src=videoUrl;v.setAttribute('aria-label','UniBudget product demo');v.addEventListener('error',()=>{stage.replaceChildren(text('p','Video unavailable. Check the video link.'));});stage.replaceChildren(v);
    }else{
      const a=text('a','Watch demo video ↗','button outline');a.href=videoUrl;a.target='_blank';a.rel='noopener noreferrer';stage.replaceChildren(a);
    }
  }
  const form=document.getElementById('feedback-link');
  const formUrl=localMediaOrHttps(c.feedbackFormUrl);
  if(formUrl && formUrl.startsWith('https://')) {
    const u=new URL(formUrl);
    if(u.hostname==='forms.gle'||(u.hostname==='docs.google.com'&&u.pathname.startsWith('/forms/'))){
      form.href=formUrl;form.target='_blank';form.rel='noopener noreferrer';form.removeAttribute('aria-disabled');form.removeAttribute('tabindex');form.replaceChildren(document.createTextNode('Open feedback form'),text('span','↗','arrow'));
    }
  }
  const chartUrl=localMediaOrHttps(c.feedbackChartUrl);
  if(chartUrl){const chart=document.getElementById('feedback-stage'), img=new Image();img.alt=c.feedbackChartAlt||'Anonymised feedback summary';img.onload=()=>{chart.classList.add('has-chart');chart.replaceChildren(img);};img.src=chartUrl;}
})();
