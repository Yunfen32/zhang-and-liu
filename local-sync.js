(() => {
  'use strict';

  // Only completed entries are portable. Never enumerate unrelated browser data.
  const labels = { customGuides: '自写指南', favorites: '收藏', agreements: '约定', moods: '心情手记' };
  const keys = Object.keys(labels);
  const format = 'zhang-liu-handbook';
  const maxBytes = 16 * 1024 * 1024;
  const snapshot = () => Object.fromEntries(keys.map(key => [key, App.get(key)]));
  const counts = data => keys.reduce((sum, key) => sum + data[key].length, 0);

  function check(valid) {
    if (!valid) throw new Error('Invalid handbook');
  }

  function field(value, max, required = false) {
    check(typeof value === 'string' && value.length <= max && (!required || value.trim()));
    return value;
  }

  function date(value) {
    check(typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
          Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value);
    return value;
  }

  // Reconstruct records using the same limits as the editors. In particular,
  // arbitrary file fields never reach storage, image URLs or the DOM.
  function sanitize(key, entry) {
    if (key === 'favorites') {
      check(typeof entry === 'string' && /^[a-z0-9-]{1,96}$/i.test(entry));
      return entry;
    }
    check(entry && typeof entry === 'object' && !Array.isArray(entry));
    const { id, created, author } = entry;
    check(typeof id === 'string' && /^[a-z0-9-]{1,96}$/i.test(id));
    if (key === 'customGuides') {
      const { category, steps } = entry;
      const art = { '沟通表达': 'chat', '情绪相处': 'comfort', '日常生活': 'calendar', '信任边界': 'key' };
      check(/^our-[a-z0-9-]+$/i.test(id) && typeof category === 'string' && Object.hasOwn(art, category));
      const title = field(entry.title, 70, true);
      const context = field(entry.context, 480, true);
      const opener = field(entry.opener, 450);
      check(Array.isArray(steps) && steps.length > 0 && steps.length <= 1500);
      // Older edited guides can retain [heading, body] steps and their original wording.
      const lines = steps.map(line => {
        if (!Array.isArray(line)) return field(line, 3000, true);
        check(line.length === 2);
        return [field(line[0], 3000), field(line[1], 3000, true)].filter(Boolean).join('：');
      });
      const fallback = field(lines.join('\n'), 3000);
      const agreement = entry.agreement === undefined ? fallback : field(entry.agreement, 3000);
      const tags = entry.tags === undefined ? [] : entry.tags;
      check(Array.isArray(tags) && tags.length <= 100);
      tags.forEach(tag => field(tag, 120));
      const minutes = Math.max(1, Math.ceil((context + opener + lines.join('')).length / 280));
      const cover = entry.cover ?? 18;
      check([18,2,12,8,4,16].includes(cover));
      return { id, title, category, cover, description: context, context, opener, steps, agreement, tags, art: art[category], minutes };
    }
    check(Number.isSafeInteger(created) && created >= 0);
    if (key === 'agreements') {
      check(['张', '刘', '一起'].includes(author) && typeof entry.done === 'boolean');
      const agreement = { id, created, author, title: field(entry.title, 120, true), detail: field(entry.detail, 3000),
        review: entry.review === '' ? '' : date(entry.review), done: entry.done };
      if (entry.reviews !== undefined) {
        check(Array.isArray(entry.reviews) && entry.reviews.length <= 50000);
        agreement.reviews = entry.reviews.map(review => {
          check(review && ['值得继续', '想调整一下', '还想再试试'].includes(review.result));
          return { date: date(review.date), result: review.result, note: field(review.note, 1500) };
        });
      }
      return agreement;
    }
    check(['张', '刘'].includes(author) && ['开心', '平静', '期待', '疲惫', '委屈', '生气', '说不清'].includes(entry.mood));
    return { id, created, author, date: date(entry.date), mood: entry.mood, note: field(entry.note, 3000) };
  }

  function readBackup(source) {
    const file = JSON.parse(source);
    check(file?.format === format && file.version === 1 && file.data);
    const clean = {};
    for (const key of keys) {
      const rows = file.data[key];
      check(Array.isArray(rows) && rows.length <= 50000);
      clean[key] = rows.map(entry => sanitize(key, entry));
    }
    return clean;
  }

  function plan(backup) {
    const local = snapshot();
    const additions = {};
    const known = new Set([...GuideBook.items, ...local.customGuides, ...backup.customGuides].map(item => item.id));
    for (const key of keys) {
      const idOf = item => key === 'favorites' ? item : item.id;
      const ids = new Set(local[key].map(idOf));
      additions[key] = backup[key].filter(entry => {
        const id = idOf(entry);
        if (ids.has(id) || (key === 'favorites' && !known.has(id))) return false;
        ids.add(id);
        return true;
      });
    }
    return { local, additions, total: counts(additions) };
  }

  function stats(data) {
    return '<dl class="pf-stats">' + keys.map(key =>
      '<div><dt>' + labels[key] + '</dt><dd>' + data[key].length + '</dd></div>'
    ).join('') + '</dl>';
  }

  function download() {
    const file = { format, version: 1, exportedAt: new Date().toISOString(), data: snapshot() };
    const url = URL.createObjectURL(new Blob([JSON.stringify(file)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = '张和刘的恋爱指南-' + new Date().toLocaleDateString('sv-SE').replace(/[^0-9-]/g, '') + '.json';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    App.toast('已生成备份，请留意浏览器下载');
  }

  function showImport(backup) {
    const preview = plan(backup);
    const skipped = counts(backup) - preview.total;
    App.modal('导入备份', `<div class="pf-panel pf-preview">
      <div class="pf-summary">
        <strong>${preview.total ? '将新增 ' + preview.total + ' 条记录' : '没有需要新增的记录'}</strong>
        ${stats(preview.additions)}
      </div>
      <p>${skipped ? '已跳过 ' + skipped + ' 条重复记录或失效的收藏。' : ''}同一条记录以本机版本为准，已有内容会保留。</p>
      <p class="pf-error" role="alert"></p>
      <div class="modal-actions">
        <button type="button" class="btn" data-pf-back>返回</button>
        ${preview.total ? '<button type="button" class="btn primary" data-pf-confirm>确认导入</button>' : ''}
      </div>
    </div>`);
    const panel = document.querySelector('.pf-preview');
    panel.querySelector('[data-pf-back]').onclick = open;
    const submit = panel.querySelector('[data-pf-confirm]');
    if (!submit) return;
    submit.onclick = () => {
      // Re-read on confirmation in case another tab has edited the handbook.
      const { local, additions, total } = plan(backup);
      if (keys.some(key => additions[key].length !== preview.additions[key].length)) {
        showImport(backup);
        App.toast('本机记录已有变化，请重新确认');
        return;
      }
      submit.disabled = true;
      const writes = [];
      try {
        for (const key of keys) {
          if (!additions[key].length) continue;
          const merged = [...local[key], ...additions[key]];
          App.set(key, merged);
          writes.push({ key, merged });
        }
      } catch {
        // If a later collection exceeds the quota, undo only our own writes.
        let restored = true;
        for (const { key, merged } of writes.reverse()) {
          try {
            if (JSON.stringify(App.get(key)) === JSON.stringify(merged)) App.set(key, local[key]);
            else restored = false;
          } catch { restored = false; }
        }
        panel.querySelector('.pf-error').textContent = restored
          ? '导入未完成，请检查浏览器是否允许保存数据，以及剩余空间是否充足。'
          : '只导入了部分记录，请返回查看。再次导入会跳过已有内容。';
        submit.disabled = false;
        App.refresh();
        return;
      }
      App.refresh();
      open();
      App.toast('已导入 ' + total + ' 条记录');
    };
  }

  function fileIcon(out) {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M12 3v12' + (out ? 'm-5-5 5 5 5-5' : 'M7 8l5-5 5 5') + '"/></svg>';
  }

  function open() {
    App.modal('手册管理', `<div class="pf-panel">
      <div class="pf-summary">
        <div class="pf-intro">
          <div class="pf-pair" aria-hidden="true">
            <img src="assets/avatar-zhang.webp" width="52" height="52" alt="">
            <img src="assets/avatar-liu.webp" width="52" height="52" alt="">
          </div>
          <div><strong>张 &amp; 刘</strong><p>记录只保存在当前浏览器，不会自动同步。</p></div>
        </div>
        ${stats(snapshot())}
      </div>
      <section class="pf-backup"><h3>备份与迁移</h3>
        <p>换手机或清理浏览器前，先导出备份。在另一台设备打开这个页面，导入文件就能接着用。</p>
        <div class="pf-buttons">
          <button type="button" class="btn primary" data-pf-export>${fileIcon(true)}导出备份</button>
          <button type="button" class="btn" data-pf-import>${fileIcon(false)}导入备份</button>
          <input type="file" hidden accept=".json,application/json" aria-label="选择手册备份文件">
        </div>
        <p class="pf-error" role="alert"></p>
        <p class="pf-hint">${App.icon('key', 16)}备份包含未加密的手记等私人内容，请妥善保管。</p>
      </section>
    </div>`);
    const panel = document.querySelector('.pf-panel');
    const input = panel.querySelector('input');
    const error = panel.querySelector('.pf-error');
    const choose = panel.querySelector('[data-pf-import]');
    panel.querySelector('[data-pf-export]').onclick = () => {
      error.textContent = '';
      try { download(); }
      catch { error.textContent = '暂时无法导出，请使用系统浏览器重试。'; }
    };
    choose.onclick = () => input.click();
    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      error.textContent = '';
      input.value = '';
      if (file.size > maxBytes) {
        error.textContent = '备份文件不能大于 16 MB。';
        return;
      }
      choose.disabled = true;
      try {
        const backup = readBackup(await file.text());
        if (panel.isConnected && panel.closest('dialog')?.open) showImport(backup);
      } catch {
        error.textContent = '无法读取这份备份。请选择从手册导出的完整 JSON 文件。';
      } finally { choose.disabled = false; }
    };
  }

  window.LoveSync = { start: () => Promise.resolve(), record: () => {}, open };
})();
