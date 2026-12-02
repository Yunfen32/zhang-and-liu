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
  icons.edit=icons.pen; icons.notebook=icons.book; icons.journal=icons.book; icons.timer=icons.clock; icons.note=icons.pen;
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
  let toastTimer,active='home',category='全部指南',query='',limit=6,restoreFocus=null;
  const dialog=byId('app-dialog');
  function toast(message){
    const t=byId('toast');
    (dialog.open?dialog:document.body).appendChild(t);
    t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>t.classList.remove('show'),2450);
  }
  function modal(title,body,subtitle='') {
    byId('modal-title').textContent=title;
    const s=byId('modal-subtitle');s.textContent=subtitle;s.hidden=!subtitle;
    byId('modal-body').innerHTML=body;
    if(!dialog.open){restoreFocus=document.activeElement;dialog.showModal();}
    dialog.scrollTop=0;
    const close=dialog.querySelector('[data-action=close]');close?.focus({preventScroll:true});
  }
  function close(){if(dialog.open)dialog.close();}
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();});
  dialog.addEventListener('close',()=>{const t=byId('toast');if(t&&t.parentElement===dialog)document.body.append(t);if(restoreFocus?.isConnected)restoreFocus.focus({preventScroll:true});restoreFocus=null;});
  const cardPalette={
    '沟通表达':['jade','talk'],'情绪相处':['rose','cup'],'日常生活':['blue','moon'],'信任边界':['gold','key']
  };
  window.cardHTML=function(item) {
    const [color,art]=cardPalette[item.category]||cardPalette['沟通表达'];
    const saved=get('favorites').includes(item.id), id=escape(item.id);
    const illustration='<img src="assets/stamp-'+art+'.webp" alt="" width="51" height="57">';
    return '<article class="guide-card '+color+'"><div class="card-top"><span class="stamp" aria-hidden="true">'+illustration+'</span><span class="card-category">'+escape(item.category)+'</span></div><button type="button" class="save-guide" aria-label="'+(saved?'取消收藏':'收藏')+'《'+escape(item.title)+'》" aria-pressed="'+saved+'" data-guide-favorite="'+id+'">'+icon('bookmark',19)+'</button><h3 class="card-title"><button type="button" class="card-trigger" data-guide="'+id+'">'+escape(item.title)+'</button></h3><p class="card-desc">'+escape(item.description)+'</p><div class="card-foot"><span>'+icon('clock',14)+'约 '+escape(item.minutes)+' 分钟</span><span class="read-label">阅读指南</span></div></article>';
  };
  function drawGuides(){
    const list=byId('guide-list'), more=byId('more-guides');
    const results=GuideBook.search(query,category);
    document.querySelectorAll('[data-filter]').forEach(b=>{const on=b.dataset.filter===category;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
    if(results.length){
      list.innerHTML=results.slice(0,limit).map(window.cardHTML).join('');
    } else {
      const saved=category==='我的收藏'&&!query.trim();
      list.innerHTML='<div class="empty-state"><span class="t-empty-icon">'+icon(saved?'bookmark':'search',28)+'</span><h3>'+(saved?'喜欢的办法，在这里重读':'没有找到匹配的指南')+'</h3><p>'+(saved?'点一篇指南右上角的书签，下次想用时就能找到。':'试试其他关键词，或把这个问题写成你们自己的指南。')+'</p><button class="btn" data-action="clear-filters">查看全部指南</button></div>';
    }
    more.innerHTML=results.length>limit?'<button class="btn" data-action="more">查看更多指南 '+icon('chevron-down',15)+'</button>':'';
  }
  function toolsView(){
    const buttons=[
      ['pause','pause','暂停一下','情绪上来时，先约好回来聊的时间，给彼此留一点空间。'],
      ['question','message','今天聊什么','抽一个两个人都能回答的问题，把心里的话聊得更深一点。'],
      ['sync','users','双人手册','邀请对方一起记录，查看约定、手记和指南的同步状态。']
    ];
    byId('feature-content').innerHTML='<div class="t-page-head"><div><h2>双人工具</h2><p>需要的时候，选一件现在就能一起做的小事。</p></div></div><div class="tool-grid">'+buttons.map(([action,symbol,title,descr])=>'<button class="tool-card" data-action="'+action+'"><span class="tool-icon">'+icon(symbol,25)+'</span><strong>'+title+'</strong><p>'+descr+'</p></button>').join('')+'</div>';
  }
  function refresh(){
    const home=active==='home';
    byId('home-pane').hidden=!home;byId('feature-content').hidden=home;
    document.querySelectorAll('[data-nav]').forEach(a=>{const on=a.dataset.nav===active;a.classList.toggle('selected',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    if(home) drawGuides();
    else if(active==='tools')toolsView();
    else if(active==='agreements')Together.renderAgreements();
    else Together.renderJournal();
  }
  function route(page){
    const next=['tools','agreements','journal'].includes(page)?page:'home';
    close();active=next;
    if(location.hash!=='#'+next)location.hash=next;
    refresh();window.scrollTo({top:0,behavior:'instant'});
  }
  function applyHash(){
    const hash=location.hash.slice(1);const next=['tools','agreements','journal'].includes(hash)?hash:'home';
    if(active!==next){close();active=next;refresh();window.scrollTo({top:0,behavior:'instant'});}
    if(hash==='guide-library')byId('guide-library').scrollIntoView();
  }
  window.App={get,set,replaceFromCloud,refresh,route,icon,escape,modal,close,toast,newAgreement:seed=>Together.newAgreement(seed)};
  document.querySelectorAll('[data-icon]').forEach(n=>n.replaceWith(document.createRange().createContextualFragment(icon(n.dataset.icon,n.dataset.icon==='chevron-down'?14:18))));
  byId('guide-search').addEventListener('input',e=>{query=e.target.value;limit=6;drawGuides();});
  document.addEventListener('click',e=>{
    const b=e.target.closest('button,a');if(!b)return;
    if(b.dataset.guide){GuideBook.open(b.dataset.guide);return;}
    if(b.dataset.filter){category=b.dataset.filter;limit=6;drawGuides();return;}
    if(b.dataset.nav||b.classList.contains('brand')){e.preventDefault();route(b.dataset.nav||'home');return;}
    switch(b.dataset.action){
      case 'more':limit+=6;drawGuides();break;
      case 'browse':byId('guide-library').scrollIntoView({block:'start'});byId('guide-search').focus({preventScroll:true});break;
      case 'clear-filters':category='全部指南';query='';byId('guide-search').value='';limit=6;drawGuides();break;
      case 'sync':LoveSync.open();break;
      case 'question':Together.question();break;
      case 'pause':Together.pause();break;
      case 'close':close();break;
    }
  });
  window.addEventListener('hashchange',applyHash);
  window.addEventListener('storage',e=>{if(e.key?.startsWith(prefix))refresh();});
  drawGuides();
  Promise.resolve(LoveSync.start()).finally(applyHash);
})();
