(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const keys = new Set(['favorites','agreements','moods','customGuides']);
  const prefix = 'zl-handbook-v1/' + (byId('love-guide')?.dataset.viewerScope || 'device') + '/';
  const escape = text => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icons = {
    'book-open':'<path d="M3 4.5c3.4-.8 6.5 0 9 2.3 2.5-2.3 5.6-3.1 9-2.3v14c-3.6-.8-6.7-.1-9 2-2.3-2.1-5.4-2.8-9-2z"/><path d="M12 7v13"/>',
    book:'<path d="M5 5a2 2 0 0 1 2-2h12v17H7a2 2 0 0 1-2-2z"/><path d="M5 17a2 2 0 0 1 2-2h12"/>',
    pen:'<path d="m3.5 20.5 4.7-1 12-12a2.6 2.6 0 0 0-3.7-3.7l-12 12-1 4.7Z"/><path d="m14.8 5.4 3.7 3.7M4.8 16l3.3 3.3"/>',
    bookmark:'<path d="M6.5 4.5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1V21L12 17.2 6.5 21z"/>',
    'chevron-down':'<path d="m6 9 6 6 6-6"/>',
    search:'<circle cx="10.7" cy="10.7" r="6.8"/><path d="m16 16 4.7 4.7"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5v6l3.6 2"/>',
    x:'<path d="m6 6 12 12M18 6 6 18"/>',
    plus:'<path d="M12 4.5v15M4.5 12h15"/>',
    check:'<path d="m4 12 5 5L20 6"/>',
    heart:'<path d="M20 5.9c-2.7-2.6-6.5-1.6-8 1.1C10.5 4.3 6.7 3.3 4 5.9.5 9.7 4.5 14.6 12 20c7.5-5.4 11.5-10.3 8-14.1Z"/>',
    trash:'<path d="M3.5 6H21M8.5 6V3.5h7V6M6 7l1 13h10l1-13M10 10v6M14 10v6"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
    shuffle:'<path d="M3 6h2c5 0 7 12 12 12h4m-4-4 4 4-4 4M3 18h2c2 0 3.5-2.2 5-5m3-4c1-2 2-3 4-3h4m-4-4 4 4-4 4"/>',
    refresh:'<path d="M20 11a8 8 0 1 0-2 6m2-13v6h-6"/>',
    message:'<path d="M20 5H4v13h4v3l5-3h7z"/><path d="M7 9h10M7 13h6"/>',
    pause:'<circle cx="12" cy="12" r="9"/><path d="M9.4 8v8m5.2-8v8"/>',
    mail:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    users:'<circle cx="9" cy="8" r="3.2"/><path d="M2 20c0-3.8 2.9-6 7-6s7 2.2 7 6m1-15c4 0 5 5 1.1 6m.4 3.5c2.2.6 3.6 2.3 3.6 5"/>',
    smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14q4 5 8 0M8.5 9h.1m6.8 0h.1"/>',
    key:'<circle cx="8" cy="9" r="4"/><path d="m11 12 7 7 3-3-2-2-1 1-1-1 1-1"/>',
  };
  icons.edit=icons.pen; icons.journal=icons.book;
  Object.assign(icons,{
    tiles:'<rect x="3" y="3.5" width="7" height="7" rx="2"/><rect x="14" y="3.5" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M14 17.5h7M17.5 14v7"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1.5M3 12h1.5M3 19h1.5"/>',
    notebook:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M2.5 7H7m-4.5 5H7m-4.5 5H7M11 8h5m-5 4h4"/>',
    feather:'<path d="M20 3C12 2 5 8 6 17c5 1 8-1 9-3l-3-.2 5-2C20 9 21 6 20 3Z"/><path d="M3 21 14 9"/>',
    chat:'<path d="M20.7 10.7c0 4.3-4.1 7.7-9 7.7a10 10 0 0 1-3.3-.5L3.2 20l1.5-4.2A7.1 7.1 0 0 1 3 11C3 6.6 6.8 3.3 12 3.3s8.7 3.4 8.7 7.4Z"/><path d="M8 11h.1m3.8 0h.1m3.8 0h.1" stroke-width="2.2"/>',
    home:'<path d="m2.4 11 9.6-8 9.6 8M5 9.5V21h5v-6h4v6h5V9.5"/>',
    shield:'<path d="M12 2.7C8 5 6 5 4 5v6c0 5.4 4.2 8.4 8 10.3 3.8-1.9 8-4.9 8-10.3V5c-2 0-4 0-8-2.3Z"/><path d="m9 12 2 2 4-4"/>',
    archive:'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10h14V9m-9 4h4"/>',
    link:'<path d="M10 13a4.5 4.5 0 0 0 6.6 0l3.1-3a4.4 4.4 0 0 0-6.3-6.3l-2 2M14 11a4.5 4.5 0 0 0-6.6 0l-3.1 3a4.4 4.4 0 0 0 6.3 6.3l2-2"/>',
    arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>'
  }); icons.timer=icons.clock; icons.note=icons.pen;
  function icon(name,size=18) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="'+Number(size)+'" height="'+Number(size)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[name] || icons.heart)+'</svg>';
  }
  function get(key) {
    if(!keys.has(key)) return [];
    try {const a=JSON.parse(localStorage.getItem(prefix+key));return Array.isArray(a)?a:[];} catch{return [];}
  }
  function replaceFromCloud(key,values){if(keys.has(key)&&Array.isArray(values))localStorage.setItem(prefix+key,JSON.stringify(values));}
  function set(key,values){
    const before=get(key);
    replaceFromCloud(key,values);
    window.LoveSync?.record(key,before,values);
  }
  const dialog = byId('app-dialog');
  const list = byId('guide-list');
  let toastTimer, active = 'home', category = '全部指南', query = '', limit = 6;
  let restoreFocus, lastRandom, compact = false;
  try { compact = localStorage.getItem(prefix+'view') === 'compact'; } catch { /* Default to cards. */ }

  function toast(message) {
    const t = byId('toast');
    (dialog.open ? dialog : document.body).appendChild(t);
    t.textContent = message;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2350);
  }

  // One browser history entry per dialog keeps Android's Back gesture inside the handbook.
  function modal(title, body, subtitle = '') {
    byId('modal-title').textContent = title;
    const s = byId('modal-subtitle');
    s.textContent = subtitle;
    s.hidden = !subtitle;
    byId('modal-body').innerHTML = body;
    const id = dialog.querySelector('[data-guide-detail-favorite]')?.dataset.guideDetailFavorite;
    const published = id && GuideBook.items.some(item => item.id === id);
    dialog.querySelector('[data-action="copy-link"]')?.remove();
    if (published) {
      const share = document.createElement('button');
      share.className = 'icon-btn';
      share.type = 'button';
      share.title = '复制这篇指南的链接';
      share.setAttribute('aria-label',share.title);
      share.dataset.action = 'copy-link';
      share.innerHTML = icon('link',18);
      dialog.querySelector('[data-action="close"]').before(share);
    }
    const hash = published ? '#guide/' + id : '#' + active;
    if (!dialog.open) {
      restoreFocus = document.activeElement;
      if (!history.state?.sheet) history.pushState({sheet:true}, '', hash);
      dialog.showModal();
    }
    if (location.hash !== hash) history.replaceState({sheet:true}, '', hash);
    dialog.scrollTop = 0;
    dialog.querySelector('[data-action="close"]').focus({preventScroll:true});
  }
  function close() {
    if (!dialog.open) return;
    dialog.close();
    if (history.state?.sheet) history.back();
  }
  dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    const t=byId('toast');
    if (t.parentElement===dialog) document.body.append(t);
    if (restoreFocus?.isConnected) restoreFocus.focus({preventScroll:true});
    else if (restoreFocus?.dataset.guide) [...list.querySelectorAll('[data-guide]')].find(b => b.dataset.guide===restoreFocus.dataset.guide)?.focus({preventScroll:true});
    restoreFocus=null;
  });
  const themes = {
    '全部指南':['','grid'],'沟通表达':['jade','chat'],'情绪相处':['rose','heart'],
    '日常生活':['blue','home'],'信任边界':['gold','shield']
  };
  window.storySrc = item => {
    const index = GuideBook.items.findIndex(x => x.id === item.id);
    const cover = [18,2,12,8,4,16].includes(item.cover) ? item.cover : 18;
    return 'assets/story-' + (index < 0 ? cover : index + 1) + '.webp';
  };
  window.cardHTML = function(item, index=0) {
    const [color, symbol] = themes[item.category] || themes['沟通表达'];
    const saved = get('favorites').includes(item.id);
    const id = escape(item.id);
    return `<article class="guide-card ${color}">
      <div class="card-art"><img src="${storySrc(item)}" alt="" width="760" height="324" loading="${index<3?'eager':'lazy'}"></div>
      <button type="button" class="save-guide" aria-label="${saved?'取消收藏':'收藏'}《${escape(item.title)}》" aria-pressed="${saved}" data-guide-favorite="${id}">${icon('bookmark',20)}</button>
      <div class="card-info">
        <div class="card-meta">
          <span class="card-category">${icon(symbol,15)}${escape(item.category)}</span>
          <span class="duration">${icon('clock',14)}约 ${escape(item.minutes||1)} 分钟</span>
        </div>
        <h3 class="card-title"><button type="button" data-guide="${id}" class="card-trigger">${escape(item.title)}</button></h3>
        <p class="card-desc">${escape(item.description || item.context)}</p>
      </div>
    </article>`;
  };

  function drawGuides() {
    const hasOwn = !!get('customGuides').length;
    document.querySelector('[data-filter="我写的"]').hidden = !hasOwn;
    byId('guide-library').classList.toggle('has-written',hasOwn);
    if (!hasOwn && category==='我写的') category='全部指南';
    const results = GuideBook.search(query,category);
    const focus = document.activeElement;
    const layout = document.querySelector('[data-action="layout"]');
    layout.title = compact?'切换为卡片':'切换为列表';
    layout.setAttribute('aria-label', layout.title);
    layout.innerHTML = icon(compact?'grid':'list',20);
    byId('guide-count').textContent = '共 ' + results.length + ' 篇';
    document.querySelectorAll('[data-filter]').forEach(b => {
      const on = b.dataset.filter===category;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    list.classList.toggle('compact', compact);
    if (results.length) {
      list.innerHTML = results.slice(0,limit).map(cardHTML).join('');
      if (focus?.dataset.guideFavorite) [...list.querySelectorAll('[data-guide-favorite]')].find(b=>b.dataset.guideFavorite===focus.dataset.guideFavorite)?.focus({preventScroll:true});
    } else {
      const saved = category==='我的收藏' && !query.trim();
      list.innerHTML = `<div class="empty-state">
        <span class="empty-icon">${icon(saved?'bookmark':'search',25)}</span>
        <h3>${saved?'还没有收藏的指南':'没有找到匹配的指南'}</h3>
        <p>${saved?'点一下封面上的书签，就能把想重读的那篇留在这里。':'可以换个词搜搜，或把这次的办法写进自己的指南。'}</p>
        <button class="btn" data-action="clear-filters">查看全部指南</button>
        ${saved?'':'<button class="btn primary" data-guide-new>写一篇指南</button>'}
      </div>`;
    }
    byId('more-guides').innerHTML = results.length>limit ? `<button class="btn" data-action="more">查看更多指南 ${icon('chevron-down',16)}</button>` : '';
  }

  function toolsView(){
    const cards = [
      ['pause',17,'暂停一下','快要说出重话时，先约好再聊的时间。','设置计时'],
      ['question',13,'今天聊什么','抽一张话题卡，听听彼此不常说的小事。','抽一张卡'],
      ['compose',18,'开口练习','把发生的事、你的感受和希望连成一句话。','试着写写']
    ];
    byId('feature-content').innerHTML = `<header class="page-head"><div class="page-heading"><h1>双人工具</h1><p>想静一静，聊点轻松的，还是把心里话说清楚？</p></div></header>
      <div class="tool-grid">${cards.map(([action,image,title,description,cta]) => `
        <button class="tool-card" data-action="${action}">
          <img src="assets/story-${image}.webp" alt="" width="760" height="324">
          <span class="tool-copy"><strong>${title}</strong><span>${description}</span>
          <span class="tool-cta">${cta} ${icon('arrow',17)}</span></span>
        </button>`).join('')}</div>`;
  }
  const prompts = [
    ['发生了什么？','例如，昨晚等了好久还没收到你的消息'],
    ['那时你有什么感受？','例如，有点担心，也有点失落'],
    ['下次希望怎么做？','例如，忙之前能告诉我一声吗']
  ];
  function compose() {
    modal('开口练习',`<form id="compose" class="form-stack">
      ${prompts.map(([label,example],i) => `<label class="field">${label}<input class="input" required maxlength="160" placeholder="${example}" name="part${i}"></label>`).join('')}
      <div class="letter-preview"><label class="field">试着这样说
        <textarea class="input" rows="4" name="letter" placeholder="上面的内容会连成一句话，你也可以直接在这里修改。"></textarea></label>
      </div>
      <div class="modal-actions"><button type="button" class="btn" data-action="example">填入示例</button>
      <button type="button" class="btn primary" data-action="copy-letter">${icon('mail',17)}复制这段话</button></div>
    </form>`,'内容只留在这次练习中');
  }
  function previewLetter(){
    const f = byId('compose').elements;
    const [event,feeling,wish] = prompts.map((_,i) => f['part'+i].value.trim().replace(/[，,。！？!?]+$/u,''));
    f.letter.value = (event?event+(feeling?'，':'。'):'') +
      (feeling?(feeling.startsWith('我')?'':'我')+feeling+'。':'') +
      (wish?wish+(/[吗呢么吧]$/u.test(wish)?'？':'。'):'');
  }
  async function copyText(text, feedback, source) {
    try {
      await navigator.clipboard.writeText(text);
      toast(feedback);
    } catch {
      if (source) { source.focus(); source.select(); toast('请长按并复制选中的文字'); }
      else {
        const input = document.createElement('input');
        input.type='text';
        input.value=text;
        input.readOnly=true;
        input.className='input manual-copy';
        input.setAttribute('aria-label','这篇指南的链接');
        dialog.querySelector('.manual-copy')?.remove();
        byId('modal-body').prepend(input);
        input.focus(); input.select();
        toast('请长按并复制选中的链接');
      }
    }
  }

  function refresh() {
    const home = active==='home';
    byId('home-pane').hidden = !home;
    byId('feature-content').hidden = home;
    document.querySelectorAll('[data-nav]').forEach(a => {
      const on=a.dataset.nav===active;
      a.classList.toggle('selected',on);
      if (on) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    if(home) drawGuides();
    else if(active==='tools') toolsView();
    else if(active==='agreements') Together.renderAgreements();
    else Together.renderJournal();
  }
  const pageName = name => ['tools','agreements','journal'].includes(name) ? name : 'home';
  function route(page) {
    const next = pageName(page);
    active = next;
    if(dialog.open) dialog.close();
    if (location.hash!=='#'+next) history.pushState(null,'','#'+next);
    refresh();
    window.scrollTo({top:0,behavior:'instant'});
  }
  function applyHash() {
    const hash = location.hash.slice(1);
    const guide = hash.startsWith('guide/') && GuideBook.items.find(g=>g.id===hash.slice(6));
    if (!guide && dialog.open && !history.state?.sheet) dialog.close();
    const next = pageName(hash);
    if (next!==active) {
      active=next;
      refresh();
      window.scrollTo({top:0,behavior:'instant'});
    }
    if (guide) {
      if (!history.state?.sheet) history.replaceState(null,'','#home');
      GuideBook.open(guide.id);
    } else if (history.state?.sheet && !dialog.open) {
      history.replaceState(null, '', '#'+active);
    }
  }
  window.App={get,set,replaceFromCloud,refresh,route,icon,escape,modal,close,toast,newAgreement:seed=>Together.newAgreement(seed)};
  document.querySelectorAll('[data-icon]').forEach(n => n.replaceWith(document.createRange().createContextualFragment(icon(n.dataset.icon,n.dataset.icon==='chevron-down'?15:19))));
  byId('categories').innerHTML = GuideBook.categories.map(c => `<button class="chip" data-filter="${c}" aria-label="${c}" data-brief="${c.slice(0,2)}">${icon(themes[c][1],16)}<span>${c}</span></button>`).join('');
  byId('guide-search').addEventListener('input',e => {query=e.target.value;limit=6;drawGuides();});
  document.addEventListener('input', e => {
    if(e.target.matches('#compose input')) previewLetter();
    if(e.target.closest('#compose')) byId('compose').querySelector('[data-action="example"]').hidden =
      [...byId('compose').querySelectorAll('input,textarea')].some(field=>field.value.trim());
  });
  document.addEventListener('click', e => {
    const b=e.target.closest('button,a');
    if(!b) return;
    if(b.dataset.guide){GuideBook.open(b.dataset.guide);return;}
    if(b.dataset.filter){
      category=b.dataset.filter===category && ['我的收藏','我写的'].includes(category)?'全部指南':b.dataset.filter;
      limit=6;drawGuides();
      const chip=byId('categories').querySelector('.active');
      if(chip) byId('categories').scrollLeft=chip.offsetLeft-byId('categories').offsetLeft-5;
      return;
    }
    if (b.dataset.nav||b.classList.contains('brand')) {
      e.preventDefault(); route(b.dataset.nav||'home');return;
    }
    switch(b.dataset.action) {
      case 'more': {
        const start=limit;
        limit+=6; drawGuides();
        list.children[start]?.querySelector('.card-trigger')?.focus({preventScroll:true});
        break;
      }
      case 'layout':
        compact=!compact;
        try { localStorage.setItem(prefix+'view',compact?'compact':'cards'); } catch {}
        drawGuides();break;
      case 'clear-filters':
        category='全部指南';query='';byId('guide-search').value='';limit=6;byId('categories').scrollLeft=0;drawGuides();break;
      case 'random': {
        const choices=GuideBook.all().filter(item=>item.id!==lastRandom);
        lastRandom=choices[Math.floor(Math.random()*choices.length)].id;
        GuideBook.open(lastRandom);break;
      }
      case 'copy-link':copyText(location.href,'指南链接已复制');break;
      case 'sync':LoveSync.open();break;
      case 'question':Together.question();break;
      case 'pause':Together.pause();break;
      case 'compose':compose();break;
      case 'example':
        prompts.forEach(([,example],i)=>byId('compose').elements['part'+i].value=example.slice(3));
        previewLetter();b.hidden=true;break;
      case 'copy-letter':{
        const source = byId('compose').elements.letter;
        if (!source.value.trim()) { toast('先写下想说的话吧'); source.focus(); break; }
        copyText(source.value.trim(),'这段话已复制',source); break;
      }
      case 'close':close();break;
    }
  });
  document.addEventListener('submit', e=>{
    if(e.target.id==='compose') e.preventDefault();
  });
  window.addEventListener('popstate',applyHash);
  window.addEventListener('storage',e=>{if(e.key?.startsWith(prefix))refresh();});
  drawGuides();
  Promise.resolve(LoveSync.start()).finally(applyHash);
})();
