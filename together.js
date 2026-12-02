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

  function chipGroup(choices, selected, action, label) {
    return '<div class="t-filters" role="group" aria-label="' + escape(label) + '">' + choices.map(choice =>
      '<button type="button" class="chip' + (choice === selected ? ' active' : '') + '" aria-pressed="' + (choice === selected) + '" data-t-action="' + action + '" data-t-value="' + escape(choice) + '">' + escape(choice) + '</button>'
    ).join('') + '</div>';
  }

  function empty(title, message, symbol, action = '', button = '') {
    return '<div class="empty-state"><span class="t-empty-icon" aria-hidden="true">' + icon(symbol, 32) + '</span><h3>' + escape(title) + '</h3><p>' + escape(message) + '</p>' + (action ? primary(button, action) : '') + '</div>';
  }

  function actionButton(action, label, id, symbol, danger = false) {
    return '<button type="button" class="btn compact' + (danger ? ' danger' : '') + '" data-t-action="' + action + '" data-t-id="' + escape(id) + '">' + icon(symbol, 15) + escape(label) + '</button>';
  }

  function agreementCard(entry) {
    const owner = [...partners, '一起'].includes(entry.author) ? entry.author : '一起';
    const review = prettyDate(entry.review || '');
    return '<article class="record-card"><div class="record-head"><span class="record-meta">' + escape(owner) + '的约定</span><span class="t-status' + (entry.done ? ' is-done' : '') + '">' + (entry.done ? '已完成' : '进行中') + '</span></div><h3>' + escape(entry.title) + '</h3>' +
      (entry.detail ? '<p class="t-note">' + escape(entry.detail) + '</p>' : '') +
      (review ? '<p class="record-meta">' + icon('calendar', 15) + ' 回看日 · ' + escape(review) + '</p>' : '') +
      '<div class="actions">' + actionButton('toggle-agreement', entry.done ? '重新开始' : '标为完成', entry.id, entry.done ? 'refresh' : 'check') +
      actionButton('edit-agreement', '编辑', entry.id, 'edit') + actionButton('delete-agreement', '删除', entry.id, 'trash', true) + '</div></article>';
  }

  function renderAgreements() {
    const target = document.getElementById('feature-content');
    if (!target) return;
    const all = entries('agreements');
    const visible = all.filter(entry => agreementFilter === '全部' || Boolean(entry.done) === (agreementFilter === '已完成'));
    const cards = visible.slice(0, agreementLimit).map(agreementCard).join('');
    const blank = all.length
      ? empty(agreementFilter === '已完成' ? '完成的约定会留在这里' : '这里暂时没有进行中的约定', agreementFilter === '已完成' ? '试过一个办法后，可以回来把它标为完成。' : '想继续尝试的办法，可以重新开始。', 'book')
      : empty('留住一个你们愿意试的办法', '比如「加班赶不上晚饭时，提前发一句消息」。写清楚谁来做、什么时候做。', 'book', 'new-agreement', '写下第一个约定');
    target.innerHTML = '<div class="t-page-head"><div><h2>我们的约定</h2><p>把聊出来的办法写下来，过几天再一起看看。</p></div>' + (all.length ? primary('写约定', 'new-agreement') : '') + '</div>' +
      (all.length ? chipGroup(['进行中', '已完成', '全部'], agreementFilter, 'filter-agreements', '筛选约定') : '') +
      (cards ? '<div class="record-list">' + cards + '</div>' : blank) +
      (visible.length > agreementLimit ? '<div class="t-more"><button class="btn" data-t-action="more-agreements">再看一些约定</button></div>' : '');
  }

  function moodCard(entry) {
    return '<article class="record-card"><div class="record-head"><span class="record-meta">' + escape(entry.author) + '的手记</span><time class="record-meta" datetime="' + escape(entry.date) + '">' + escape(prettyDate(entry.date)) + '</time></div><h3>' + escape(entry.mood) + '</h3>' +
      (entry.note ? '<p class="t-note">' + escape(entry.note) + '</p>' : '') + '<div class="actions">' +
      actionButton('edit-mood', '编辑', entry.id, 'edit') + actionButton('delete-mood', '删除', entry.id, 'trash', true) + '</div></article>';
  }

  function renderJournal() {
    const target = document.getElementById('feature-content');
    if (!target) return;
    const all = entries('moods');
    const filtered = all.filter(entry => journalFilter === '全部' || entry.author === journalFilter)
      .sort((a, b) => String(b.date).localeCompare(String(a.date)) || (b.created || 0) - (a.created || 0));
    const cards = filtered.slice(0, journalLimit).map(moodCard).join('');
    target.innerHTML = '<div class="t-page-head"><div><h2>心情手记</h2><p>留下一点今天的心情，想聊的时候再翻开。</p></div>' + (all.length ? primary('记一笔', 'new-mood') : '') + '</div>' +
      (all.length ? chipGroup(['全部', ...partners], journalFilter, 'filter-moods', '按记录人筛选') : '') +
      (cards ? '<div class="record-list">' + cards + '</div>' : empty(all.length ? journalFilter + '还没有写手记' : '今天过得怎么样？', '选一个最接近的心情，也可以写下一件让你有这种感觉的小事。', 'heart', 'new-mood', '写一篇手记')) +
      (filtered.length > journalLimit ? '<div class="t-more"><button class="btn" data-t-action="more-moods">再看一些手记</button></div>' : '');
  }

  function options(items, selected) {
    return items.map(item => '<option value="' + escape(item) + '"' + (item === selected ? ' selected' : '') + '>' + escape(item) + '</option>').join('');
  }

  function footer(saveText) {
    return '<div class="actions t-form-actions"><button type="button" class="btn" data-t-action="close">取消</button><button type="submit" class="btn primary">' + escape(saveText) + '</button></div>';
  }

  function openAgreement(seed = '', entry = null) {
    const initial = String(seed || '').trim();
    const title = entry?.title || initial.slice(0, 120);
    const detail = entry?.detail || (initial.length > 120 ? initial : '');
    App.modal(entry ? '编辑约定' : '写下一个约定',
      '<form class="form-stack" data-t-form="agreements" data-t-id="' + escape(entry?.id || '') + '">' +
      '<label class="field">我们约定做什么？<input class="input" type="text" name="title" maxlength="120" required placeholder="例如，加班时提前说一声" value="' + escape(title) + '"></label>' +
      '<label class="field">具体怎么做（选填）<textarea class="input" name="detail" rows="3" maxlength="3000" placeholder="什么时候做？做到什么程度就够了？">' + escape(detail) + '</textarea></label>' +
      '<div class="t-form-row"><label class="field">谁来试试<select class="input" name="author">' + options(['一起', ...partners], entry?.author || '一起') + '</select></label>' +
      '<label class="field">回看日期（选填）<input class="input" type="date" name="review" value="' + escape(entry?.review || '') + '"></label></div>' +
      footer('保存约定') + '</form>');
  }

  function openMood(entry = null) {
    const author = entry?.author || (partners.includes(journalFilter) ? journalFilter : partners[0]);
    App.modal(entry ? '编辑手记' : '写一篇心情手记',
      '<form class="form-stack" data-t-form="moods" data-t-id="' + escape(entry?.id || '') + '">' +
      '<div class="t-form-row"><label class="field">谁在记录<select class="input" name="author">' + options(partners, author) + '</select></label>' +
      '<label class="field">日期<input class="input" name="date" type="date" required max="' + dateInputValue() + '" value="' + escape(entry?.date || dateInputValue()) + '"></label></div>' +
      '<label class="field">此刻的心情<select class="input" name="mood" required><option value="" disabled' + (entry ? '' : ' selected') + '>选一个最接近的心情</option>' + options(moods, entry?.mood) + '</select></label>' +
      '<label class="field">想记住什么？（选填）<textarea class="input" name="note" rows="4" maxlength="3000" placeholder="今天发生了什么？当时你希望对方知道什么？">' + escape(entry?.note) + '</textarea></label>' +
      footer('保存手记') + '</form>');
  }

  function confirmRemoval(kind, id) {
    const entry = getEntry(kind, id);
    if (!entry) return;
    App.modal('删除这条' + kinds[kind].singular + '？',
      '<div class="form-stack"><p class="t-note">' + escape(entry.title || (entry.author + ' · ' + entry.mood + ' · ' + prettyDate(entry.date))) + '</p><p>删除后无法恢复。</p><div class="actions t-form-actions"><button type="button" class="btn" data-t-action="close">保留</button>' + actionButton('confirm-' + kind, '确认删除', id, 'trash', true) + '</div></div>');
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
  let deck = [];
  let lastCard = -1;

  function question() {
    if (!deck.length) {
      deck = Array.from(cards.keys());
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      if (deck[deck.length - 1] === lastCard) [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
    }
    lastCard = deck.pop();
    const [theme, prompt, follow] = cards[lastCard];
    App.modal('今天聊什么',
      '<div class="t-talk-card"><span class="t-kicker">' + escape(theme) + '</span><h3>' + escape(prompt) + '</h3><p>' + escape(follow) + '</p></div>' +
      '<div class="actions t-form-actions"><button type="button" class="btn" data-t-action="question">' + icon('shuffle', 16) + '换一个话题</button><button type="button" class="btn primary" data-t-action="question-agreement">记下聊出的约定</button></div>');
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

  function updateClock() {
    const element = document.querySelector('[data-t-clock]');
    if (!element) {
      clearInterval(ticking);
      return;
    }
    const state = readTimer();
    if (element.dataset.tClock !== state.mode) {
      pause();
    } else if (state.mode === 'running') {
      element.textContent = clock(state.until - now());
    }
  }

  function pause() {
    clearInterval(ticking);
    const state = readTimer();
    if (state.mode === 'idle') {
      App.modal('暂停一下', '<form class="form-stack" data-t-form="timer"><blockquote class="t-quote">“我想把这件事聊好。我们先缓一会儿，时间到了再问问彼此，好吗？”</blockquote>' +
        '<label class="field">想留几分钟？<input class="input" type="number" name="minutes" min="1" max="120" step="1" required value="' + state.minutes + '"></label>' +
        '<p class="record-meta">可设 1–120 分钟。关掉窗口后，这台设备仍会记住结束时间。</p><div class="actions"><button type="submit" class="btn primary">' + icon('clock', 17) + '开始计时</button></div></form>');
      return;
    }
    if (state.mode === 'ended') {
      App.modal('暂停结束了', '<div class="form-stack"><blockquote class="t-quote">“现在方便接着聊吗？你想先说，还是我先？”</blockquote><p>如果还需要一些时间，可以一起约个新的时间。</p><div class="actions"><button class="btn" data-t-action="timer-reset">再留一点时间</button><button class="btn primary" data-t-action="timer-done">准备好了</button></div></div>');
      return;
    }
    const running = state.mode === 'running';
    const left = running ? state.until - now() : state.remaining;
    App.modal('暂停一下', '<div class="t-clock-panel"><span class="t-kicker">' + (running ? '留给彼此的时间' : '倒计时已暂停') + '</span><div class="t-clock" data-t-clock="' + state.mode + '" role="timer" aria-label="剩余时间">' + clock(left) + '</div><p>先喝口水，或安静地坐一会儿。等都愿意时，再接着聊。</p></div><div class="actions t-form-actions"><button class="btn" data-t-action="timer-end">提前结束</button><button class="btn primary" data-t-action="' + (running ? 'timer-hold' : 'timer-resume') + '">' + (running ? '暂停计时' : '继续计时') + '</button></div>');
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
      case 'question': return question();
      case 'question-agreement': return openAgreement();
      case 'close': return App.close();
      default:
        if (action.startsWith('timer-')) return changeTimer(action);
    }
  }

  function runEvent(source, handler) {
    if (source.dataset.tBusy) return;
    source.dataset.tBusy = 'true';
    Promise.resolve().then(handler).catch(() => App.toast('这次操作没有保存，请稍后重试')).finally(() => delete source.dataset.tBusy);
  }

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
