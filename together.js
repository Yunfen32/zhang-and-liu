(() => {
  'use strict';

  const moods = ['开心', '平静', '期待', '疲惫', '委屈', '生气', '说不清'];
  const partners = ['张', '刘'];
  const kinds = {
    agreements: { singular: '约定', render: () => renderAgreements() },
    moods: { singular: '手记', render: () => renderJournal() }
  };
  let agreementFilter = '进行中';
  let journalFilter = '全部';
  let journalDay = '';
  let journalWeek = 0;
  let journalMonth = '';
  let agreementLimit = 12;
  let journalLimit = 12;

  const escape = value => App.escape(String(value ?? ''));
  const makeId = () => globalThis.crypto?.randomUUID?.() || ('entry-' + Date.now().toString(36) + Math.random().toString(36).slice(2));
  const entries = key => (App.get(key) || []).filter(entry => entry && typeof entry === 'object');
  const getEntry = (key, id) => entries(key).find(entry => entry.id === id);
  const icon = (name, size = 18) => App.icon(name, size) || '';
  const primary = (label, action, symbol = 'plus') => '<button type="button" class="btn primary" data-t-action="' + action + '">' + icon(symbol) + escape(label) + '</button>';

  function dateInputValue(date = new Date()) {
    const part = value => String(value).padStart(2, '0');
    return [date.getFullYear(), part(date.getMonth() + 1), part(date.getDate())].join('-');
  }

  function prettyDate(value) {
    const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!parts) return '';
    return Number(parts[1]) + '年' + Number(parts[2]) + '月' + Number(parts[3]) + '日';
  }

  const dayOffset = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n, 12);
  const wholeWeek = () => dayOffset(new Date(), -((new Date().getDay() + 6) % 7) + journalWeek * 7);
  const moodSymbols = {
    开心: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5m0-14.2-1.5 1.5M6.4 17.6l-1.5 1.5"/>',
    平静: '<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
    期待: '<path d="M4 17h16M7 14a5 5 0 1 1 10 0M12 3v2M4.6 6.6l1.5 1.5m13.3-1.5-1.5 1.5M2 13h2m16 0h2"/>',
    疲惫: '<path d="M18.6 15.2a7.2 7.2 0 0 1-9.8-9.8A8.2 8.2 0 1 0 18.6 15.2z"/>',
    委屈: '<path d="M5.8 14a3.8 3.8 0 1 1 .7-7.5 5.4 5.4 0 0 1 10.2.7A3.4 3.4 0 1 1 18.5 14H5.8zM8 17l-1 2m6-2-1 2m6-2-1 2"/>',
    生气: '<path d="m14 2-9 12h6l-1 8 9-13h-6z"/>',
    说不清: '<path d="M3 7h12a2.5 2.5 0 1 0-2.5-2.5M2 12h16a2.5 2.5 0 1 0-2-4M4 17h9a2.5 2.5 0 1 1-2 4"/>'
  };
  function moodIcon(mood, size = 23) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (moodSymbols[mood] || moodSymbols['说不清']) + '</svg>';
  }
  function moodIndex(mood) { return Math.max(0, moods.indexOf(mood)); }

  function chipGroup(choices, selected, action, label, counts = {}) {
    return '<div class="tg-filters" role="group" aria-label="' + escape(label) + '">' + choices.map(choice =>
      '<button type="button" class="chip' + (choice === selected ? ' active' : '') + '" aria-pressed="' + (choice === selected) + '" data-t-action="' + action + '" data-t-value="' + escape(choice) + '">' + escape(choice) + (Object.hasOwn(counts, choice) ? '<span class="tg-count">' + counts[choice] + '</span>' : '') + '</button>'
    ).join('') + '</div>';
  }
  function pageHead(title, desc, action, label) {
    return '<header class="page-head tg-page-head"><div class="page-heading"><h1>' + title + '</h1><p>' + desc + '</p></div>' + primary(label, action, 'pen') + '</header>';
  }

  function empty(title, message, symbol, action = '', button = '') {
    return '<div class="tg-empty"><span class="tg-empty-icon" aria-hidden="true">' + icon(symbol, 25) + '</span><h3>' + escape(title) + '</h3><p>' + escape(message) + '</p>' + (action ? primary(button, action) : '') + '</div>';
  }

  function actionButton(action, label, id, symbol, danger = false) {
    return '<button type="button" class="btn tg-action-btn' + (danger ? ' tg-danger' : '') + '" data-t-action="' + action + '" data-t-id="' + escape(id) + '">' + icon(symbol, 15) + escape(label) + '</button>';
  }
  const agreementStarters = [
    ['联系的节奏', '迟到或临时加班时，提前发个消息', '知道大概几点能回来，等待的人也能安心安排自己的时间。', 3],
    ['吵架后怎么开口', '需要独处时，也约好什么时候再聊', '离开房间之前，告诉对方自己还愿意把这件事聊完。', 1],
    ['给日常留一点时间', '一周选一晚，吃饭时把手机收起来', '轮流聊聊这周让自己高兴或有点累的一件小事。', 6]
  ];

  function agreementCard(entry) {
    const owner = [...partners, '一起'].includes(entry.author) ? entry.author : '一起';
    const review = prettyDate(entry.review || '');
    const due = review && !entry.done && entry.review <= dateInputValue();
    return '<article class="tg-record tg-agreement' + (entry.done ? ' is-done' : '') + '"><div class="tg-record-top"><span class="tg-tag">' + icon(entry.done ? 'check' : 'clock', 14) + (entry.done ? '已完成' : '进行中') + '</span><span class="tg-who">' + icon('users', 15) + escape(owner === '一起' ? '两个人一起' : owner) + '</span></div><h3>' + escape(entry.title) + '</h3>' +
      (entry.detail ? '<p class="tg-note">' + escape(entry.detail) + '</p>' : '') +
      (review ? '<p class="tg-review' + (due ? ' is-due' : '') + '">' + icon('calendar', 15) + '<span>' + (due ? '可以回看了' : '回看日') + ' · <time datetime="' + escape(entry.review) + '">' + escape(review) + '</time></span></p>' : '') +
      '<div class="tg-record-actions">' + '<div class="tg-main-record-actions">' + actionButton('review-agreement', '回看', entry.id, 'book-open') + actionButton('toggle-agreement', entry.done ? '重新开始' : '标为完成', entry.id, entry.done ? 'refresh' : 'check') + '</div>' +
      '<div>' + actionButton('edit-agreement', '编辑', entry.id, 'pen') + actionButton('delete-agreement', '删除', entry.id, 'trash', true) + '</div></div></article>';
  }
  function starterShelf() {
    return '<section class="tg-starters"><h2>从一个小约定开始</h2><div class="tg-starter-grid">' + agreementStarters.map(([theme, title, , art], i) =>
      '<button type="button" class="tg-starter" data-t-action="starter" data-t-value="' + i + '"><img src="assets/story-' + art + '.webp" alt="" width="78" height="78"><span><small>' + theme + '</small><strong>' + title + '</strong></span>' + icon('pen', 16) + '</button>'
    ).join('') + '</div></section>';
  }

  function renderAgreements() {
    const target = document.getElementById('feature-content');
    if (!target) return;
    const all = entries('agreements');
    const today = dateInputValue();
    const inProgress = all.filter(entry => !entry.done);
    const due = inProgress.filter(entry => entry.review && entry.review <= today);
    const groups = { '进行中': inProgress, '待回看': due, '已完成': all.filter(entry => entry.done), '全部': all };
    const visible = [...groups[agreementFilter]];
    if (agreementFilter === '待回看') visible.sort((a,b) => a.review.localeCompare(b.review));
    const records = visible.slice(0, agreementLimit).map(agreementCard).join('');
    const spread = '<section class="tg-spread tg-agreement-spread"><div class="tg-spread-copy"><h2>把聊好的事，写成约定</h2><p>写下你们想试的办法，约一个回看的日子。到时候一起说说，哪些有用，哪些还想调整。</p><button class="btn" data-t-action="new-agreement">' + icon('plus', 16) + '写下第一个约定</button></div><img src="assets/story-6.webp" alt="" width="440" height="232"></section>';
    const blankText = {
      '已完成':['还没有已完成的约定','试过一个办法后，在「进行中」里把它标为完成。'],
      '待回看':['今天没有待回看的约定','到了约定好的回看日，进行中的约定就会出现在这里。'],
      '进行中':['进行中的约定已经清空','可以写一个新约定，也可以把已完成的约定重新开始。'],
      '全部':['还没有约定','可以从一个你们想试的办法开始。']
    };
    target.innerHTML = '<div class="tg-page">' + pageHead('我们的约定', '记下两个人都愿意试的办法，一起看看它有没有用。', 'new-agreement', '写约定') +
      (!all.length ? spread + starterShelf() : '<div class="tg-toolbar">' + chipGroup(Object.keys(groups), agreementFilter, 'filter-agreements', '按状态查看约定',
        Object.fromEntries(Object.entries(groups).map(([k,v]) => [k,v.length]))) + '</div>' +
        (records ? '<div class="tg-agreement-grid">' + records + '</div>' : empty(...blankText[agreementFilter], 'book-open')) +
        (visible.length > agreementLimit ? '<div class="tg-more"><button class="btn" data-t-action="more-agreements">查看更多约定</button></div>' : '')) + '</div>';
  }

  function moodCard(entry) {
    return '<article class="tg-record tg-mood"><div class="tg-mood-icon tg-mood-' + moodIndex(entry.mood) + '">' + moodIcon(entry.mood, 27) + '</div><div class="tg-mood-body"><div class="tg-record-top"><h3>' + escape(entry.mood) + '</h3><span class="tg-who">' + escape(entry.author) + '的手记</span></div>' +
      (entry.note ? '<p class="tg-note">' + escape(entry.note) + '</p>' : '') + '<div class="tg-record-actions"><time datetime="' + escape(entry.date) + '">' + escape(prettyDate(entry.date)) + '</time><div>' +
      actionButton('edit-mood', '编辑', entry.id, 'pen') + actionButton('delete-mood', '删除', entry.id, 'trash', true) + '</div></div></div></article>';
  }

  function weekStrip(rows) {
    const start = wholeWeek(), today = dateInputValue();
    const end = dayOffset(start, 6);
    const navButton = (prev, isDisabled) => '<button type="button" class="icon-btn tg-week-move" data-t-action="' + (prev ? 'week-prev' : 'week-next') + '" aria-label="' + (prev ? '上一周' : '下一周') + '"' + (isDisabled ? ' disabled' : '') + '>' + icon('chevron-down', 17) + '</button>';
    const weekdays = ['一','二','三','四','五','六','日'];
    const cells = weekdays.map((name, i) => {
      const date = dayOffset(start, i), key = dateInputValue(date);
      const records = rows.filter(row => row.date === key);
      return '<button class="tg-day' + (key === today ? ' is-today' : '') + (key === journalDay ? ' is-selected' : '') + '" type="button" data-t-action="select-day" data-t-value="' + key + '" aria-pressed="' + (key === journalDay) + '" aria-label="' + prettyDate(key) + '，' + records.length + '篇手记"' + (key > today ? ' disabled' : '') + '><span>周' + name + '</span><strong>' + date.getDate() + '</strong><i' + (records.length ? ' class="has-note"' : '') + '></i></button>';
    }).join('');
    return '<section class="tg-calendar"><div class="tg-cal-head"><h2>' + start.getFullYear() + '年' + (start.getMonth()+1) + '月' + (start.getMonth() !== end.getMonth() ? ' – ' + (end.getMonth()+1) + '月' : '') + '</h2><div>' +
      (journalWeek !== 0 ? '<button class="tg-textbtn" data-t-action="week-today">回到本周</button>' : '') + navButton(true, false) + navButton(false, journalWeek === 0) + '</div></div><div class="tg-days">' + cells + '</div></section>';
  }

  function journalWeather() {
    return '<section class="tg-weather"><div class="tg-weather-head"><div><h2>今天的心情是什么天气？</h2><p>选一种心情，记下此刻。</p></div><img src="assets/story-2.webp" alt="" width="175" height="96"></div><div class="tg-weather-options">' +
      moods.map((mood,i) => '<button type="button" class="tg-weather-choice tg-mood-' + i + '" data-t-action="quick-mood" data-t-value="' + escape(mood) + '">' + moodIcon(mood, 23) + escape(mood) + '</button>').join('') + '</div></section>';
  }

  function renderJournal() {
    const target = document.getElementById('feature-content');
    if (!target) return;
    const all = entries('moods');
    const months = [...new Set(all.map(row => /^\d{4}-\d{2}/.exec(row.date)?.[0]).filter(Boolean))].sort().reverse();
    if (journalMonth && !months.includes(journalMonth)) journalMonth = '';
    const rows = all.filter(entry => journalFilter === '全部' || entry.author === journalFilter);
    const filtered = rows.filter(entry => (!journalDay || entry.date === journalDay) && (!journalMonth || (entry.date || '').startsWith(journalMonth)))
      .sort((a, b) => String(b.date).localeCompare(String(a.date)) || (b.created || 0) - (a.created || 0));
    const records = filtered.slice(0, journalLimit).map(moodCard).join('');
    const label = journalDay ? prettyDate(journalDay) : '所有日期';
    const toolbar = '<div class="tg-toolbar">' + chipGroup(['全部', ...partners], journalFilter, 'filter-moods', '按记录人查看手记') +
      (months.length ? '<label class="tg-month"><span class="tg-sr">按月份查看手记</span>' + icon('calendar', 16) + '<select data-t-select-month><option value="">全部月份</option>' + months.map(m => '<option value="' + escape(m) + '"' + (m === journalMonth ? ' selected' : '') + '>' + escape(m.replace('-',' 年 ')) + ' 月</option>').join('') + '</select></label>' : '') + '</div>';
    target.innerHTML = '<div class="tg-page">' + pageHead('心情手记', '这里留着张和刘各自的天气，也留着那些被好好听见的小事。', 'new-mood', '记心情') +
      '<div class="tg-journal-top">' + journalWeather() + weekStrip(rows) + '</div><section class="tg-journal-list"><div class="tg-section-head"><h2>手记本</h2>' +
      (journalDay ? '<button class="tg-textbtn" data-t-action="clear-day" aria-label="清除日期筛选">' + escape(label) + icon('x', 14) + '</button>' : '') + '</div>' + toolbar +
      (records ? '<div class="tg-entries">' + records + '</div>' : empty(journalDay ? '这一天还没有手记' : all.length ? '还没有符合条件的手记' : '手记本的第一页，等你来写',
        journalDay ? '补记一笔，或点日期旁的叉查看其他日子。' : all.length ? '可以换个记录人或月份，也可以留下一篇新手记。' : '晴天、下雨，或是说不清楚的心情，都可以写在这里。', 'book-open')) +
      (filtered.length > journalLimit ? '<div class="tg-more"><button class="btn" data-t-action="more-moods">查看更多手记</button></div>' : '') + '</section></div>';
  }

  function options(items, selected) {
    return items.map(item => '<option value="' + escape(item) + '"' + (item === selected ? ' selected' : '') + '>' + escape(item) + '</option>').join('');
  }

  function footer(saveText) {
    return '<div class="modal-actions tg-modal-actions"><button type="button" class="btn" data-t-action="close">取消</button><button type="submit" class="btn primary">' + escape(saveText) + '</button></div>';
  }

  function openAgreement(seed = '', entry = null, suggestedDetail = '') {
    const initial = String(seed || '').trim();
    const title = entry?.title || initial.slice(0, 120);
    const detail = entry?.detail || suggestedDetail || (initial.length > 120 ? initial : '');
    App.modal(entry ? '编辑约定' : '写下一个约定',
      '<form class="form-stack tg-form" data-t-form="agreements" data-t-id="' + escape(entry?.id || '') + '">' +
      '<label class="field">我们约定做什么？<input class="input" type="text" name="title" maxlength="120" required placeholder="例如，加班时提前说一声" value="' + escape(title) + '"></label>' +
      '<label class="field">具体怎么做（选填）<textarea class="input" name="detail" rows="3" maxlength="3000" placeholder="什么时候做？做到什么程度就够了？">' + escape(detail) + '</textarea></label>' +
      '<div class="tg-form-row"><label class="field">谁来试试<select class="input" name="author">' + options(['一起', ...partners], entry?.author || '一起') + '</select></label>' +
      '<label class="field">回看日期（选填）<input class="input" type="date" name="review" value="' + escape(entry?.review || '') + '"></label></div>' +
      footer('保存约定') + '</form>');
  }

  function openMood(entry = null, suggestedMood = '') {
    const selectedMood = entry?.mood || suggestedMood;
    const author = entry?.author || (partners.includes(journalFilter) ? journalFilter : partners[0]);
    App.modal(entry ? '编辑手记' : '写一篇心情手记',
      '<form class="form-stack tg-form" data-t-form="moods" data-t-id="' + escape(entry?.id || '') + '">' +
      '<div class="tg-form-row"><label class="field">谁在记录<select class="input" name="author">' + options(partners, author) + '</select></label>' +
      '<label class="field">日期<input class="input" name="date" type="date" required max="' + dateInputValue() + '" value="' + escape(entry?.date || (suggestedMood ? dateInputValue() : journalDay) || dateInputValue()) + '"></label></div>' +
      '<fieldset class="tg-mood-pick"><legend>此刻的心情</legend><div>' + moods.map((mood,i) => '<label class="tg-mood-option tg-mood-' + i + '"><input type="radio" name="mood" value="' + escape(mood) + '" required' + (mood === selectedMood ? ' checked' : '') + '>' + moodIcon(mood, 20) + escape(mood) + '</label>').join('') + '</div></fieldset>' +
      '<label class="field">想记住什么？（选填）<textarea class="input" name="note" rows="4" maxlength="3000" placeholder="今天发生了什么？当时你希望对方知道什么？">' + escape(entry?.note) + '</textarea></label>' +
      footer('保存手记') + '</form>');
  }

  function reviewAgreement(id) {
    const entry = getEntry('agreements', id);
    if (!entry) return;
    const reviews = Array.isArray(entry.reviews) ? entry.reviews : [];
    const historyList = reviews.length ? '<details class="tg-history"><summary>此前的回看（' + reviews.length + '）</summary><ul>' + reviews.map(review =>
      '<li><time>' + escape(prettyDate(review.date || '')) + '</time><strong>' + escape(review.result) + '</strong>' + (review.note ? '<p class="tg-note">' + escape(review.note) + '</p>' : '') + '</li>').join('') + '</ul></details>' : '';
    App.modal('回看这个约定', '<form class="form-stack tg-form" data-t-form="review" data-t-id="' + escape(id) + '"><p class="tg-review-title">' + escape(entry.title) + '</p>' +
      '<label class="field">试下来，感觉怎么样？<select class="input" name="result" required><option value="" disabled selected>选一个你们的感受</option>' + options(['值得继续','想调整一下','还想再试试'], '') + '</select></label>' +
      '<label class="field">聊到了什么（选填）<textarea class="input" name="note" rows="3" maxlength="1500" placeholder="哪一部分有用？下次想换个什么做法？"></textarea></label>' +
      '<label class="field">下次回看日期（选填）<input class="input" type="date" name="nextReview" min="' + dateInputValue() + '" value="' + escape(entry.review > dateInputValue() ? entry.review : '') + '"></label>' +
      historyList + footer('存下这次回看') + '</form>');
  }

  function confirmRemoval(kind, id) {
    const entry = getEntry(kind, id);
    if (!entry) return;
    App.modal('删除这条' + kinds[kind].singular + '？',
      '<div class="form-stack tg-form"><p class="tg-note">' + escape(entry.title || (entry.author + ' · ' + entry.mood + ' · ' + prettyDate(entry.date))) + '</p><p>删除后无法恢复。</p><div class="modal-actions tg-modal-actions"><button type="button" class="btn" data-t-action="close">保留</button>' + actionButton('confirm-' + kind, '确认删除', id, 'trash', true) + '</div></div>');
  }

  const cards = [
    ['被理解的瞬间', '最近哪一个很小的瞬间，让你觉得我懂你？', '能描述一下当时的动作或那句话吗？'],
    ['争执之后', '下次我们说话都变急时，你希望我先做什么？', '一起选一个谁都可以说出口的暂停信号。'],
    ['陪伴的样子', '你忙了一整天回到家，最希望最初十分钟怎么过？', '各说一个舒服的小动作，再问对方愿不愿意试。'],
    ['各自的空间', '什么时候你会想自己待一会儿？', '怎样告诉对方，能让这段独处更安心？'],
    ['共同的日常', '如果这周只有一个晚上能一起过，你想怎么安排？', '每人先说一个最想保留的环节。'],
    ['没说出口的话', '最近有没有一件你想和我说、却一直没找到机会的小事？', '听的人可以先问：「想让我听着，还是一起想办法？」'],
    ['关于期待', '你心里「被放在心上」的一天，通常会发生哪些小事？', '挑一件几分钟就能做的小事聊聊。'],
    ['一起分担', '最近哪件琐事最占你的精力？', '对方能接手哪一个具体环节？'],
    ['值得留住', '如果只给这个月留下一张合照，你希望它记录什么？', '说说那一刻为什么值得留住。'],
    ['意见不一样时', '上一次我们想法不同，哪句话让你愿意继续听？', '把它换成你平时会说的话。'],
    ['联系的节奏', '当我们都很忙时，怎样联系会让你觉得刚刚好？', '聊聊频率，也聊聊遇到例外时怎么说。'],
    ['一起试一点新鲜', '有什么很小的事，是你一直想拉我一起试试的？', '给它定一个十五分钟就能开始的版本。'],
    ['有什么进步', '回想刚认识的时候，我们现在处理什么事更默契了？', '想想哪个做法值得继续保留。'],
    ['表达感谢', '最近我做了哪件小事，你其实很想说一声谢谢？', '可以再多说一句，那件事帮你轻松在哪里。'],
    ['被误会的时候', '当你觉得我理解错了，哪种问法会让你愿意重新解释？', '两个人各试着说一句这样的提问。'],
    ['周末的留白', '最近一个完全空下来的下午，你最想一起做什么？', '也聊聊哪一段时间你想留给自己。']
  ];
  const suites = [
    { name: '日常', art: 1, ids: [2,4,7,15] },
    { name: '心里话', art: 4, ids: [0,5,6,13] },
    { name: '一起成长', art: 6, ids: [3,8,11,12] },
    { name: '和好练习', art: 5, ids: [1,9,10,14] }
  ];
  let selectedSuite = '全部';
  const decks = new Map();
  let lastCard = -1;
  let hintVisible = false;
  let history = [];

  function drawCard() {
    let deck = decks.get(selectedSuite) || [];
    if (!deck.length) {
      deck = selectedSuite === '全部' ? Array.from(cards.keys()) : [...suites.find(suite => suite.name === selectedSuite).ids];
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      if (deck[deck.length - 1] === lastCard) [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
      decks.set(selectedSuite, deck);
    }
    if (lastCard >= 0) history.push(lastCard);
    if (history.length > cards.length) history.shift();
    lastCard = deck.pop();
    hintVisible = false;
    displayQuestion();
  }

  function displayQuestion() {
    const [theme, prompt, follow] = cards[lastCard];
    const suite = suites.find(group => group.ids.includes(lastCard));
    App.modal('今天聊什么', '<div class="tg-deck">' + chipGroup(['全部', ...suites.map(s => s.name)], selectedSuite, 'choose-suite', '选择话题类型') +
      '<article class="tg-question"><img src="assets/story-' + suite.art + '.webp" width="280" height="110" alt=""><div class="tg-question-copy"><span>' + escape(theme) + '</span><h3>' + escape(prompt) + '</h3></div>' +
      '<button type="button" class="tg-question-hint" data-t-action="question-hint" aria-expanded="' + hintVisible + '">' + icon('message', 16) + (hintVisible ? '收起追问' : '还可以怎么问？') + icon('chevron-down', 15) + '</button>' + (hintVisible ? '<p class="tg-follow">' + escape(follow) + '</p>' : '') + '</article>' +
      '<div class="tg-deck-actions"><button type="button" class="btn" data-t-action="question-back"' + (history.length ? '' : ' disabled') + '>上一张</button><button type="button" class="btn primary" data-t-action="question">' + icon('shuffle', 17) + '再抽一张</button></div><button type="button" class="tg-deck-save tg-textbtn" data-t-action="question-agreement">' + icon('pen', 16) + '记下聊出的约定</button></div>');
  }

  function question() {
    selectedSuite = '全部';
    history = [];
    lastCard = -1;
    drawCard();
  }

  const timerKey = 'zhang-liu.pausetimer.v1';
  const baseTimer = () => ({ mode: 'idle', minutes: 10 });
  let timerCache = baseTimer();
  let ticking = 0;
  const now = () => Date.now();

  function storeTimer(state) {
    timerCache = state;
    try { localStorage.setItem(timerKey, JSON.stringify(state)); } catch (_) { /* The timer remains usable in this tab. */ }
    return state;
  }

  function readTimer() {
    let state = timerCache;
    try { state = JSON.parse(localStorage.getItem(timerKey) || 'null') || timerCache; } catch (_) {}
    if (!state || !Number.isInteger(state.minutes) || state.minutes < 1 || state.minutes > 120) return baseTimer();
    if (!['idle', 'running', 'paused', 'ended'].includes(state.mode)) return baseTimer();
    if (state.mode === 'running' && (!Number.isFinite(state.until) || state.until <= now())) {
      return storeTimer({ mode: 'ended', minutes: state.minutes });
    }
    if (state.mode === 'paused' && (!Number.isFinite(state.remaining) || state.remaining <= 0)) {
      return storeTimer({ mode: 'ended', minutes: state.minutes });
    }
    return state;
  }

  function clock(milliseconds) {
    const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
    return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
  }

  let breathing = false;
  let breatheSince = 0;

  function restRing(milliseconds, total, label, mode) {
    const remaining = Math.min(1, Math.max(0, milliseconds / total));
    return '<div class="tg-clock-wrap"><div class="tg-ring" style="--tg-progress:' + (remaining * 100).toFixed(2) + '%"><div><span>' + escape(label) + '</span><strong data-t-clock="' + mode + '" role="timer" aria-label="剩余时间">' + clock(milliseconds) + '</strong></div></div></div>';
  }

  function breathCue() {
    const phase = (Math.floor((now() - breatheSince) / 1000)) % 10;
    return phase < 4 ? '慢慢吸气' : '轻轻呼气';
  }
  function updateClock() {
    const element = document.querySelector('[data-t-clock="running"],[data-t-clock="paused"]');
    const dialog = element?.closest('dialog');
    if (!element || (dialog && !dialog.open)) {
      clearInterval(ticking);
      return;
    }
    const state = readTimer();
    if (element.dataset.tClock !== state.mode) {
      pause();
    } else if (state.mode === 'running') {
      const left = Math.max(0, state.until - now());
      element.textContent = clock(left);
      element.closest('.tg-ring')?.style.setProperty('--tg-progress', (Math.min(1, left / (state.minutes * 60000)) * 100).toFixed(2) + '%');
      const cue = document.querySelector('[data-t-breath]');
      if (cue) cue.textContent = breathCue();
    }
  }

  function pause() {
    clearInterval(ticking);
    const state = readTimer();
    if (state.mode === 'idle') {
      breathing = false;
      App.modal('暂停一下', '<form class="form-stack tg-form" data-t-form="timer"><div class="tg-calm-intro"><img width="134" height="89" src="assets/story-3.webp" alt=""><blockquote>“我想把这件事聊好。我们先缓一会儿，时间到了再问问彼此，好吗？”</blockquote></div>' +
        '<div class="tg-presets"><span>给彼此留点时间</span><div class="tg-filters" role="group" aria-label="快捷选择时长">' + [5,10,20,30].map(m => '<button type="button" class="chip' + (m === state.minutes ? ' active' : '') + '" data-t-action="timer-preset" data-t-value="' + m + '" aria-pressed="' + (m === state.minutes) + '">' + m + ' 分钟</button>').join('') + '</div></div>' +
        '<label class="field">自定时长（分钟）<input class="input" type="number" name="minutes" min="1" max="120" step="1" required value="' + state.minutes + '"></label><p class="tg-help">可设 1–120 分钟。关掉窗口后，这台设备仍会记住结束时间。</p>' +
        '<div class="modal-actions tg-modal-actions"><button type="submit" class="btn primary">' + icon('clock', 17) + '开始计时</button></div></form>');
      return;
    }
    if (state.mode === 'ended') {
      breathing = false;
      App.modal('暂停结束了', '<div class="tg-rest-finished"><img width="184" height="102" src="assets/story-1.webp" alt=""><h3>可以再问问彼此了</h3><blockquote>“现在方便接着聊吗？你想先说，还是我先？”</blockquote><p>如果还需要一些时间，可以一起约个新的时间。</p></div><div class="modal-actions tg-modal-actions"><button type="button" class="btn" data-t-action="timer-reset">再留一点时间</button><button type="button" class="btn primary" data-t-action="timer-done">准备好了</button></div>');
      return;
    }
    const running = state.mode === 'running';
    const left = running ? state.until - now() : state.remaining;
    const end = running ? new Date(state.until).toLocaleTimeString('zh-CN', {hour:'2-digit',minute:'2-digit',hour12:false}) : '';
    App.modal('暂停一下', '<div class="tg-resting">' + restRing(left, state.minutes * 60000, running ? '剩余时间' : '计时已暂停', state.mode) +
      (running ? '<p class="tg-return-time">' + icon('clock',16) + '约好 ' + escape(end) + ' 再聊</p>' : '<p class="tg-return-time">准备好后，继续这段留白。</p>') +
      (running ? '<div class="tg-breath-box"><button type="button" class="tg-textbtn" aria-pressed="' + breathing + '" data-t-action="timer-breathe">' + (breathing ? '收起呼吸提示' : '跟着做几次呼吸') + '</button>' +
      (breathing ? '<div class="tg-breath"><i aria-hidden="true"></i><span data-t-breath>' + breathCue() + '</span></div>' : '') + '</div>' : '') +
      '</div><div class="modal-actions tg-modal-actions"><button type="button" class="btn" data-t-action="timer-end">提前结束</button><button type="button" class="btn primary" data-t-action="' + (running ? 'timer-hold' : 'timer-resume') + '">' + (running ? '暂停计时' : '继续计时') + '</button></div>');
    ticking = window.setInterval(updateClock, 500);
  }

  function changeTimer(action) {
    const state = readTimer();
    if (action === 'timer-hold' && state.mode === 'running') storeTimer({ mode: 'paused', minutes: state.minutes, remaining: Math.max(1, state.until - now()) });
    if (action === 'timer-resume' && state.mode === 'paused') storeTimer({ mode: 'running', minutes: state.minutes, until: now() + state.remaining });
    if (action === 'timer-end') storeTimer({ mode: 'ended', minutes: state.minutes });
    if (action === 'timer-reset' || action === 'timer-done') storeTimer({ mode: 'idle', minutes: state.minutes });
    if (action === 'timer-done') App.close();
    else pause();
  }

  async function submitForm(form) {
    const kind = form.dataset.tForm;
    const data = new FormData(form);
    const text = key => String(data.get(key) || '').trim();
    if (kind === 'timer') {
      const minutes = Number(text('minutes'));
      if (!Number.isInteger(minutes) || minutes < 1 || minutes > 120) return;
      storeTimer({ mode: 'running', minutes, until: now() + minutes * 60000 });
      pause();
      return;
    }
    if (kind === 'review') {
      const all = entries('agreements');
      const entry = all.find(row => row.id === form.dataset.tId);
      if (!entry) { App.close(); App.refresh(); App.toast('这条约定已经移除'); return; }
      if (!['值得继续','想调整一下','还想再试试'].includes(text('result'))) return;
      const review = { date: dateInputValue(), result: text('result'), note: text('note') };
      const previous = Array.isArray(entry.reviews) ? entry.reviews : [];
      await App.set('agreements', all.map(row => row.id === entry.id ? { ...row, review: text('nextReview'), reviews: [review, ...previous] } : row));
      App.close(); App.refresh(); App.toast('这次回看已保存');
      return;
    }
    if (!Object.hasOwn(kinds, kind)) return;
    const all = entries(kind);
    const id = form.dataset.tId;
    const existing = id ? all.find(entry => entry.id === id) : undefined;
    if (id && !existing) {
      App.close();
      kinds[kind].render();
      App.toast('这条记录已经移除');
      return;
    }
    let item = existing ? { ...existing } : { id: makeId(), created: now() };
    if (kind === 'agreements') {
      if (!text('title')) {
        form.elements.namedItem('title').focus();
        App.toast('请写下约定的内容');
        return;
      }
      Object.assign(item, { title: text('title'), detail: text('detail'), author: text('author'), review: text('review'), done: Boolean(existing?.done) });
      agreementFilter = item.done ? '已完成' : '进行中';
      agreementLimit = 12;
    } else {
      Object.assign(item, { author: text('author'), mood: text('mood'), note: text('note'), date: text('date') });
      if (journalFilter !== '全部') journalFilter = item.author;
      if (journalDay && journalDay !== item.date) journalDay = '';
      if (journalMonth && !item.date.startsWith(journalMonth)) journalMonth = '';
      journalLimit = 12;
    }
    await App.set(kind, [item, ...all.filter(entry => entry.id !== item.id)]);
    App.close();
    App.refresh();
    App.toast(kinds[kind].singular + '已保存');
  }

  async function activate(button) {
    const action = button.dataset.tAction;
    const id = button.dataset.tId;
    const value = button.dataset.tValue;
    switch (action) {
      case 'starter': {
        const starter = agreementStarters[Number(value)];
        return starter && openAgreement(starter[1], null, starter[2]);
      }
      case 'quick-mood': return openMood(null, value);
      case 'select-day': journalDay = journalDay === value ? '' : value; journalMonth = ''; journalLimit = 12; return renderJournal();
      case 'clear-day': journalDay = ''; journalLimit = 12; return renderJournal();
      case 'week-prev': journalWeek--; journalDay = ''; journalLimit = 12; return renderJournal();
      case 'week-next': journalWeek = Math.min(0, journalWeek + 1); journalDay = ''; journalLimit = 12; return renderJournal();
      case 'week-today': journalWeek = 0; journalDay = ''; journalMonth = ''; journalLimit = 12; return renderJournal();
      case 'choose-suite': {
        if (selectedSuite === value) return;
        selectedSuite = value; lastCard = -1; history = [];
        return drawCard();
      }
      case 'question-hint': hintVisible = !hintVisible; return displayQuestion();
      case 'question-back': {
        if (!history.length) return;
        lastCard = history.pop(); hintVisible = false; return displayQuestion();
      }
      case 'timer-preset': {
        const input = button.closest('form').elements.namedItem('minutes');
        input.value = value; input.dispatchEvent(new Event('input', {bubbles:true}));
        return;
      }
      case 'timer-breathe': breathing = !breathing; breatheSince = now(); return pause();
      case 'new-agreement': return openAgreement();
      case 'new-mood': return openMood();
      case 'edit-agreement': {
        const entry = getEntry('agreements', id);
        return entry && openAgreement('', entry);
      }
      case 'edit-mood': {
        const entry = getEntry('moods', id);
        return entry && openMood(entry);
      }
      case 'filter-agreements': agreementFilter = value; agreementLimit = 12; return renderAgreements();
      case 'filter-moods': journalFilter = value; journalLimit = 12; return renderJournal();
      case 'more-agreements': agreementLimit += 12; return renderAgreements();
      case 'more-moods': journalLimit += 12; return renderJournal();
      case 'toggle-agreement': {
        const all = entries('agreements');
        const entry = all.find(item => item.id === id);
        if (!entry) return;
        await App.set('agreements', all.map(item => item.id === id ? { ...item, done: !item.done } : item));
        renderAgreements();
        return App.toast(entry.done ? '约定已重新开始' : '约定已完成');
      }
      case 'review-agreement': return reviewAgreement(id);
      case 'delete-agreement': return confirmRemoval('agreements', id);
      case 'delete-mood': return confirmRemoval('moods', id);
      case 'confirm-agreements':
      case 'confirm-moods': {
        const kind = action.slice('confirm-'.length);
        await App.set(kind, entries(kind).filter(entry => entry.id !== id));
        App.close();
        App.refresh();
        return App.toast(kinds[kind].singular + '已删除');
      }
      case 'question': return drawCard();
      case 'question-agreement': return openAgreement('', null, '我们聊到了「' + cards[lastCard][1] + '」');
      case 'close': return App.close();
      default:
        if (action.startsWith('timer-')) return changeTimer(action);
    }
  }

  const keepFocus = new Set(['filter-agreements','filter-moods','select-day','week-prev','week-next','choose-suite','question','question-hint','question-back','timer-breathe','more-agreements','more-moods']);

  function runEvent(source, handler) {
    if (source.dataset.tBusy) return;
    source.dataset.tBusy = 'true';
    const action = source.dataset.tAction;
    const refocus = keepFocus.has(action) && source === document.activeElement;
    Promise.resolve().then(handler).then(() => {
      if (!refocus || source.isConnected) return;
      const replacement = [...document.querySelectorAll('[data-t-action]')].find(node => node.dataset.tAction === action && node.dataset.tValue === source.dataset.tValue && !node.disabled);
      replacement?.focus({ preventScroll:true });
    }).catch(() => App.toast('这次操作没有保存，请稍后重试')).finally(() => delete source.dataset.tBusy);
  }

  document.addEventListener('change', event => {
    if (event.target.matches('[data-t-select-month]')) {
      journalMonth = event.target.value; journalDay = ''; journalLimit = 12;
      renderJournal();
      document.querySelector('[data-t-select-month]')?.focus({ preventScroll:true });
    }
  });
  document.addEventListener('input', event => {
    if (!event.target.matches('[data-t-form="timer"] input[name="minutes"]')) return;
    const form = event.target.closest('form');
    form.querySelectorAll('[data-t-action="timer-preset"]').forEach(button => {
      const on = button.dataset.tValue === event.target.value;
      button.classList.toggle('active', on);
      button.setAttribute('aria-pressed', String(on));
    });
  });
  document.addEventListener('submit', event => {
    const form = event.target.closest('form[data-t-form]');
    if (!form) return;
    event.preventDefault();
    runEvent(form, () => submitForm(form));
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-t-action]');
    if (!button) return;
    event.preventDefault();
    runEvent(button, () => activate(button));
  });

  window.Together = {
    renderAgreements,
    renderJournal,
    newAgreement: (seed = '') => openAgreement(seed),
    newMood: () => openMood(),
    pause,
    question
  };
})();
