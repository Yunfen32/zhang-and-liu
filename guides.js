(() => {
  'use strict';

  const categories = ['全部指南', '沟通表达', '情绪相处', '日常生活', '信任边界'];
  const categoryArt = { '沟通表达': 'chat', '情绪相处': 'comfort', '日常生活': 'calendar', '信任边界': 'key' };

  function guide(id, category, title, description, context, opener, steps, agreement, tags) {
    return {
      id, category, title, description, context, opener, steps, agreement, tags,
      art: categoryArt[category],
      minutes: 3
    };
  }

  const items = [
    guide('keep-talking', '沟通表达', '吵架时，怎么把话说下去？',
      '声音越来越大时，先给彼此一个能接住的话头。',
      '两个人越解释越急，话题已经从今天的一件事变成了“你总是这样”。',
      '我刚才说重了。我还是想把今天的事聊明白。你愿意先讲，我听完再说吗？',
      [
        ['把话题缩小', '只挑今天的一个片段，比如“我说完那句话，你转身走了”。先让对方补充当时发生了什么。'],
        ['把听见的说回去', '各讲一轮，听的人先用自己的话说一遍：“你最难受的是我没等你说完，对吗？”等对方点头再交换。'],
        ['留一个能兑现的下一步', '问一句“下次再发生，我做什么会好一点？”如果现在还很激动，就定好回来聊的具体时间。']
      ], '争执时一次聊一件事。需要暂停的人说清回来继续聊的时间。', ['吵架', '争执', '分歧', '沟通', '冷静']),
    guide('low-mood', '情绪相处', '对方心情不好，怎么陪伴？',
      '从一句轻轻的询问开始，找到对方此刻想要的陪伴。',
      '对方下班后很安静。你想帮忙，又怕一开口就成了分析问题。',
      '感觉你今天有点累。你想让我听你说、抱你一下，还是陪你安静待一会儿？',
      [
        ['给一个容易回答的选择', '先问对方希望怎么被陪伴，允许答案是“我也不知道”。可以先一起坐五分钟。'],
        ['跟着最后一句话走', '如果对方提到某个难受的细节，就接着问“那一刻你是什么感觉？”想出主意前先问一句“想听听我的想法吗？”'],
        ['把关心落实到一件小事', '问“我去倒杯热水，还是陪你走一圈？”如果对方想独处，约个方便的时间再来看看。']
      ], '心情不好时，我们可以直接告诉彼此想要倾听、拥抱还是独处。', ['低落', '安慰', '累', '不开心', '情绪']),
    guide('different-schedules', '日常生活', '空闲时间总对不上怎么办？',
      '把“有空再约”换成一段双方都能守住的小时间。',
      '一个人刚忙完，另一个已经要休息。想见面，却总在等彼此空下来。',
      '我有点想你。这周我们各挑两段比较稳的时间，看看哪一段能留给我们，好吗？',
      [
        ['看看各自真实的一周', '各自说一段确定忙的时间和两段能腾出来的时间，也把休息和路程算进去。'],
        ['先约一个小版本', '两小时凑不到一起，也可以约十五分钟散步、一起吃个早餐，或睡前打一通电话。'],
        ['给变动留一个出口', '如果临时加班，能提前知道的一方先发消息，并给出下一个能见面的时间。']
      ], '每周一起选一段相处时间。临时有变动时，由先知道的人提一个替代时间。', ['时间', '忙', '加班', '见面', '约会']),
    guide('slow-replies', '沟通表达', '消息很久没回，怎么开口问？',
      '把等待时的担心讲清楚，一起商量忙碌时的联络方式。',
      '一条消息发出去几个小时，你开始反复看手机，也猜不出对方现在方不方便。',
      '刚才等消息的时候我有点挂念你。你通常什么时候方便回？我们商量个忙的时候也做得到的办法吧。',
      [
        ['先还原这一次', '说清是什么时间、哪条消息让你担心。也问问对方当时在忙什么。'],
        ['说出希望知道的事', '想确认对方平安、想决定晚饭，或只是想聊天？把需求说清，回应方式才容易选。'],
        ['约一种简短信号', '比如进会前发“晚点聊”。真正赶时间的事可以提前说好是否打电话，普通聊天留到空闲时。']
      ], '忙的时候可以发一句“晚点聊”。需要当场决定的事，我们会写清时间。', ['不回消息', '微信', '未读', '联系', '异地']),
    guide('time-out', '情绪相处', '我想静一静，怎样说才安心？',
      '让暂停有一个开始，也有一个约好回来的时间。',
      '你已经很难听进去，对方却觉得你一走，这件事就再也没有下文。',
      '我现在有些急，怕越说越伤人。我想单独走一会儿，今晚八点我来找你，我们接着聊，好吗？',
      [
        ['说出此刻的状态', '说“我现在没办法认真听”。用一句话说明这件事仍然值得好好谈。'],
        ['一起确认回来时间', '给出双方都方便的时间和方式，比如半小时后在客厅坐一会儿。让另一方也能提出调整。'],
        ['主动回来接上', '提出暂停的人按时开口。若需要改期，在原定时间前说明，并重新约定。']
      ], '需要静一静时，留下一句说明和具体的重聊时间，由提出暂停的人先回来。', ['冷战', '不说话', '冷静', '独处', '沉默']),
    guide('shared-chores', '日常生活', '家务总要一个人提醒，怎么办？',
      '把看不见的小任务也摆出来，各领一件能从头做完的事。',
      '一个人负责发现地板脏了、洗衣液没了，还要不断提醒另一方。',
      '我有点累的是总得惦记下一件事。我们把这周家里的活写一下，各自完整负责几件，试一周好吗？',
      [
        ['写下完整工作', '拿“洗衣服”举例，它可能包括分色、晾晒、收回和补洗衣液。各写三件经常惦记的活。'],
        ['约清楚做到什么程度', '按时间和意愿各领一件，说清什么时候完成、什么样算完成。记得把提醒也算进工作里。'],
        ['留一天交换感受', '约好周末用五分钟看看哪些任务太重，忙的时候可以明确提出交换。']
      ], '各自完整负责认领的家务。周末花五分钟看看工作量，再调整分工。', ['家务', '分工', '同居', '整理', '提醒']),
    guide('phone-privacy', '信任边界', '关于看手机，我们怎么约定？',
      '把安心感和私人空间放到同一次谈话里。',
      '一方觉得看手机很自然，另一方却会紧张。你们对“可以看”的理解不太一样。',
      '我想知道什么会让你更安心，也想说说我需要保留的私人空间。我们能聊聊各自舒服的边界吗？',
      [
        ['问清在意的场景', '借手机导航、看相册、读聊天记录是不同的事。各举一个自己舒服和不舒服的例子。'],
        ['找一个双方愿意的做法', '如果担心某次失联，可以单独约定联络方式。每个人都可以决定哪些内容愿意分享。'],
        ['记下可以调整的界线', '比如“借手机前先问，涉及别人私聊的内容留给当事人”。以后想调整，可以重新商量。']
      ], '借对方手机前先问用途，尊重彼此和聊天对象的私人内容。', ['密码', '翻手机', '隐私', '安全感', '手机']),
    guide('apology', '沟通表达', '一句道歉，怎样说得具体？',
      '把伤到对方的那件事说清，再给出能做到的修补。',
      '你说了“对不起”，对方却感觉那件事还没有被真正听见。',
      '刚才你讲到一半，我当着大家的面打断了你。对不起。你介意告诉我，那一刻最难受的是什么吗？',
      [
        ['说出自己做过的事', '挑一个具体动作和它带来的影响。解释原因可以晚一点，先让对方知道你看见了什么。'],
        ['给对方回应的空间', '可以问“还有什么是我漏掉的？”对方也可以晚一点再说。'],
        ['提一个修补动作', '比如“下次有不同意见我会等你说完，私下再问”。如果这次仍有可以补救的地方，先问对方愿不愿意。']
      ], '道歉时讲清具体的事、听听影响，再约一个能做到的修补动作。', ['道歉', '做错', '伤人', '和好']),
    guide('need-space', '信任边界', '想留点独处时间，怎么提？',
      '说出自己的节奏，也给相聚留一个明确的期待。',
      '周末你想自己待半天，又担心对方听成“我不想和你在一起”。',
      '周六上午我想自己看一会儿书。下午我很想跟你出去走走，你希望我们怎么安排？',
      [
        ['把独处说具体', '说出想在什么时间做什么，以及它带给你的感受。对方也可以说说自己希望共处多久。'],
        ['一起留出相聚时间', '看看两个人的安排，选一段相对完整的共同时间，让期待变得可见。'],
        ['试一次再调整', '下次见面时问“今天这个节奏舒服吗？”允许两个人在不同日子需要不同程度的陪伴。']
      ], '需要独处时提前说出大概时间，也一起商量下一段相处时间。', ['空间', '自由', '黏人', '一个人', '周末']),
    guide('cost-sharing', '日常生活', '约会花销，怎么聊才自在？',
      '先各自说出舒服的预算，再决定这一次怎么安排。',
      '喜欢的餐厅超过预算，或者轮流买单几次以后，有一方开始觉得吃力。',
      '这个月我比较舒服的约会预算是这些。我也想听听你的想法，一起挑个双方都轻松的安排？',
      [
        ['先讲自己能承受的范围', '可以只说这一次或这个月愿意花多少，不必交代完整的财务状况。'],
        ['把选项摆出来', '一起做饭、轮流请客、按约好的比例分担，都可以先选一个双方舒服的办法。'],
        ['让特殊开销提前出现', '如果想加一份礼物或升级行程，付款前先确认各自的意愿。']
      ], '定约会计划前先聊预算。临时增加共同开销时，我们会先问彼此。', ['钱', '预算', '买单', 'AA', '消费']),
    guide('different-opinions', '沟通表达', '意见不同时，该怎么选？',
      '分清各自在意的部分，给这次决定找一个可试的版本。',
      '周末去哪儿、假期回谁家，两个方案都说得通，却一直选不出。',
      '我想先听听，你最希望这次安排满足什么？我也说一个对我最重要的点。',
      [
        ['各说一个最在意的条件', '有人在意休息，有人在意陪家人。先把原因说完，两人都能复述出对方的重点。'],
        ['写两种具体安排', '每种安排写清时间、成本和谁需要多让一步。也可以组合出第三个方案。'],
        ['给决定加个期限', '小事可以这次试一个，下次轮流选。影响大的决定另约时间，让两个人有机会想清楚。']
      ], '有分歧时，每人先说一个最在意的条件，再一起选这一次的做法。', ['不同意见', '选择', '决定', '矛盾']),
    guide('feeling-ignored', '情绪相处', '在一起时，也会觉得被忽略',
      '从一个具体的瞬间开始，让对方知道你想怎样被看见。',
      '人坐在一起，对方却一直看屏幕。那顿饭吃完，你反而更失落。',
      '刚才我讲今天的事时，你一直在看手机，我有点失落。我们能留十分钟放下手机，让我讲完吗？',
      [
        ['说一个刚发生的片段', '选一个对方能回想的瞬间，说说当时自己的心情。'],
        ['问问对方的状态', '对方可能正在等消息，也可能暂时没精力。问“现在方便听，还是饭后更好？”'],
        ['试一段专心的时间', '时间可以很短，双方一起选。结束时说一句“刚才你认真听我讲，我很开心”。']
      ], '想要专心陪伴时，直接提出一小段具体时间，一起把手头的事放一放。', ['忽视', '玩手机', '陪伴', '重视', '委屈']),
    guide('friends-boundaries', '信任边界', '和朋友相处的界线怎么聊？',
      '把模糊的不舒服，换成能讨论的一次具体情境。',
      '单独吃饭、深夜聊天或席间的玩笑让一方有些介意，双方又对“正常”理解不同。',
      '上次那句玩笑让我不太自在。你当时是怎么理解的？我想说说我的感受，也听听你的。',
      [
        ['挑一个真实情境', '只谈那次聚会或那句话，给对方讲述当时经历的机会。'],
        ['各自说一个愿意做的调整', '例如遇到让伴侣尴尬的玩笑时及时接话。也说出各自想保留的正常社交空间。'],
        ['让约定双向适用', '用同一个场景互换角色，看看双方是否都觉得尊重、都愿意执行。']
      ], '社交中感到不舒服时，私下聊具体情境。共同约定也同样适用于彼此。', ['朋友', '吃醋', '社交', '边界']),
    guide('change-plans', '日常生活', '计划临时变了，怎么收场？',
      '先照顾落空的期待，再一起找能落地的新安排。',
      '约好的晚饭临时取消，一方忙得焦头烂额，另一方已经收拾好出了门。',
      '今天的变动让你白准备了，我知道会让人失望。我想先听你说，再看看怎么补上这次约会。',
      [
        ['尽早告诉对方变化', '说明哪一部分行程要变、什么时候能知道最终结果，让对方有机会重新安排自己的时间。'],
        ['承认已经付出的准备', '路程、订位和空出来的晚上都是真实投入。问问眼下有没有需要一起处理的事。'],
        ['提一个可靠的新安排', '给出两个自己能兑现的时间，让对方选或另提。确认后当场记下来。']
      ], '计划有变尽早说，把善后和下一次的时间一起安排好。', ['放鸽子', '取消', '迟到', '爽约', '改期']),
    guide('old-conflict', '情绪相处', '已经和好，为什么还会难过？',
      '给残留的情绪留一点位置，找到那次还没说完的需要。',
      '事情过去了，想到当时的一句话仍然心里一紧。你想再提，又担心被当成翻旧账。',
      '那件事我们已经有做法了。今天我想起当时那句话，还是有点难过。你方便听我把这部分说完吗？',
      [
        ['问一个合适的谈话时间', '说明这次想补充哪一小段、希望对方听多久。如果当下很忙，可以另外约时间。'],
        ['说出还留着的感受', '可以用“我那时很希望你……”开头。听的人先复述一句自己听见的需要。'],
        ['看看原来的约定是否够用', '如果只需要一个拥抱，就把这个请求说出来。如果同一件事仍反复发生，再一起调整原先的做法。']
      ], '事情谈过后仍然难过，可以约个时间补充感受，再一起看看原有做法是否够用。', ['翻旧账', '委屈', '和好', '难过', '复盘']),
    guide('family-sharing', '信任边界', '我们的事，可以告诉别人吗？',
      '提前商量可以分享的范围，保留彼此求助和被尊重的空间。',
      '一方很想听听朋友意见，另一方在意聊天截图、亲密细节被熟人看见。',
      '我有时会想找朋友理理思路，也在意你的感受。哪些属于你希望我先问过再分享的内容？',
      [
        ['分清不同类型的信息', '自己的感受、两个人的合照、对方的私密经历，可以分别讨论。'],
        ['说出愿意接受的分享方式', '例如先问再发合照、征求意见时隐去可识别细节、转发聊天记录前先取得同意。'],
        ['给支持留一扇门', '双方都可以向信任的人寻求帮助。想讨论涉及对方隐私的内容时，再一起确认合适的范围。']
      ], '公开两人的照片、聊天截图或对方的私密经历之前，先征求对方同意。', ['截图', '朋友圈', '分享', '家人', '朋友', '公开'])
  ];

  const app = () => window.App;
  const esc = value => app().escape(String(value ?? ''));
  const readArray = key => {
    const value = app().get(key);
    return Array.isArray(value) ? value : [];
  };
  const customGuides = () => readArray('customGuides');
  const favorites = () => readArray('favorites');
  const trim = value => String(value ?? '').trim();
  const all = () => [...customGuides(), ...items];
  const find = id => all().find(item => item.id === id);
  const isCustom = id => customGuides().some(item => item.id === id);
  const segments = step => Array.isArray(step) ? step : ['', String(step ?? '')];

  function search(query = '', category = '全部指南') {
    const terms = trim(query).toLocaleLowerCase('zh-CN').split(/\s+/u).filter(Boolean);
    return all().filter(item => {
      if (category === '我的收藏' || category === '已收藏') {
        if (!favorites().includes(item.id)) return false;
      } else if (category && category !== '全部指南' && category !== item.category) return false;

      const corpus = [item.title, item.description, item.category, item.context, item.opener,
        ...(item.tags || []), ...(item.steps || []).flat()].join(' ').toLocaleLowerCase('zh-CN');
      return terms.every(term => corpus.includes(term));
    });
  }

  function render(query = '', category = '全部指南') {
    const list = document.getElementById('guide-list');
    if (!list) return;
    const matches = search(query, category);
    list.innerHTML = matches.length ? matches.map(item => window.cardHTML(item)).join('') :
      '<div class="guide-empty empty-state"><strong>没有找到合适的指南</strong><p>试试“时间”“陪伴”，或写下你们自己的办法。</p><button type="button" class="btn" data-guide-new>写一篇指南</button></div>';
  }

  function favoriteText(selected) {
    return app().icon('heart', 16) + (selected ? ' 已收藏' : ' 收藏指南');
  }

  function toggleFavorite(id) {
    if (!find(id)) return;
    const current = favorites();
    const selected = !current.includes(id);
    app().set('favorites', selected ? [...current, id] : current.filter(value => value !== id));
    app().refresh();
    document.querySelectorAll('[data-guide-detail-favorite]').forEach(button => {
      if (button.dataset.guideDetailFavorite !== id) return;
      button.setAttribute('aria-pressed', String(selected));
      button.innerHTML = favoriteText(selected);
    });
    app().toast(selected ? '已加入收藏' : '已取消收藏');
    return selected;
  }

  function open(id) {
    const item = find(id);
    if (!item) { app().toast('这篇指南已移除'); return; }
    const selected = favorites().includes(id);
    const stepsHtml = (item.steps || []).map(raw => {
      const [heading, body] = segments(raw);
      return '<li>' + (heading ? '<strong>' + esc(heading) + '</strong>' : '') + '<p>' + esc(body) + '</p></li>';
    }).join('');
    const body = '<article class="guide-article"><section class="guide-section"><h3>什么时候用</h3><p>' + esc(item.context || item.description) +
      '</p></section>' +
      (item.opener ? '<section class="guide-section"><h3>试着这样开口</h3><blockquote class="guide-opener">“' + esc(item.opener) + '”</blockquote></section>' : '') +
      '<section class="guide-section"><h3>一起试试</h3><ol class="guide-steps">' + stepsHtml + '</ol></section>' +
      '<div class="guide-actions modal-actions"><button type="button" class="btn primary" data-guide-agreement="' + esc(id) + '">写成我们的约定</button>' +
      '<button type="button" class="btn" data-guide-detail-favorite="' + esc(id) + '" aria-pressed="' + selected + '">' + favoriteText(selected) + '</button></div>' +
      (isCustom(id) ? '<div class="guide-manage"><button type="button" class="btn" data-guide-edit="' + esc(id) + '">编辑指南</button> <button type="button" class="btn" data-guide-delete="' + esc(id) + '">删除指南</button></div>' : '') + '</article>';
    app().modal(item.title, body, item.category + ' · 约 ' + (item.minutes || 2) + ' 分钟');
  }

  function openEditor(id = '') {
    const item = id ? customGuides().find(x => x.id === id) : null;
    if (id && !item) return;
    const options = categories.slice(1).map(category => '<option' + (item?.category === category ? ' selected' : '') + '>' + category + '</option>').join('');
    const steps = (item?.steps || []).map(raw => segments(raw).filter(Boolean).join('：')).join('\n');
    const form = '<form id="guide-editor" class="form-stack" data-edit-id="' + esc(id) + '">' +
      '<label class="field">问题标题<input class="input" name="title" required maxlength="70" value="' + esc(item?.title) + '" placeholder="例如：熬夜等消息时，怎么说出担心？"></label>' +
      '<label class="field">指南分类<select class="input" name="category">' + options + '</select></label>' +
      '<label class="field">遇到了什么情况？<textarea class="input" name="context" required maxlength="480" rows="2" placeholder="记录一个你们都记得的时刻">' + esc(item?.context) + '</textarea></label>' +
      '<label class="field">第一句话怎么说？（选填）<textarea class="input" name="opener" maxlength="450" rows="2" placeholder="写下真正说得出口的一句话">' + esc(item?.opener) + '</textarea></label>' +
      '<label class="field">试过哪些办法？<textarea class="input" name="steps" required maxlength="3000" rows="4" placeholder="每行写一个步骤">' + esc(steps) + '</textarea></label>' +
      '<div class="modal-actions"><button type="submit" class="btn primary">保存指南</button><button type="button" class="btn" data-guide-cancel="' + esc(id) + '">取消</button></div></form>';
    app().modal(item ? '编辑我们的指南' : '写一篇指南', form);
  }

  function saveEditor(form) {
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const title = trim(data.get('title'));
    const context = trim(data.get('context'));
    const opener = trim(data.get('opener'));
    const steps = String(data.get('steps') || '').split(/\r?\n/).map(trim).filter(Boolean);
    if (!title || !context || !steps.length) {
      app().toast('请填写标题、具体情境和至少一个步骤');
      form.elements[!title ? 'title' : !context ? 'context' : 'steps'].focus();
      return;
    }
    const category = String(data.get('category'));
    if (!categories.slice(1).includes(category)) return;
    const current = customGuides();
    const id = form.dataset.editId || ('our-' + crypto.randomUUID());
    if (form.dataset.editId && !current.some(item => item.id === id)) { app().close(); app().toast('这篇指南已移除'); return; }
    const entry = {
      id, title, category, description: context, context, opener, steps,
      agreement: steps.join('\n'), tags: [], art: categoryArt[category],
      minutes: Math.max(1, Math.ceil((context + opener + steps.join('')).length / 280))
    };
    app().set('customGuides', form.dataset.editId ? current.map(item => item.id === id ? entry : item) : [entry, ...current]);
    app().refresh();
    open(id);
    app().toast('已保存这篇指南');
  }

  function confirmDelete(id) {
    const item = customGuides().find(item => item.id === id);
    if (!item) return;
    app().modal('删除这篇指南？', '<p>《' + esc(item.title) + '》将从你们的指南中移除。</p><div class="modal-actions">' +
      '<button type="button" class="btn" data-guide-cancel="' + esc(id) + '">保留指南</button>' +
      '<button type="button" class="btn primary" data-guide-confirm-delete="' + esc(id) + '">确认删除</button></div>');
  }

  function remove(id) {
    if (!isCustom(id)) return;
    app().set('customGuides', customGuides().filter(item => item.id !== id));
    if (favorites().includes(id)) app().set('favorites', favorites().filter(value => value !== id));
    app().close();
    app().refresh();
    app().toast('已删除指南');
  }

  document.addEventListener('click', event => {
    const button = event.target.closest?.('[data-guide-favorite],[data-guide-detail-favorite]');
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(button.dataset.guideFavorite || button.dataset.guideDetailFavorite);
  }, true);

  document.addEventListener('click', event => {
    const button = event.target.closest?.('button');
    if (!button) return;
    const data = button.dataset;
    if ('guideNew' in data) return openEditor();
    if ('guideEdit' in data) return openEditor(data.guideEdit);
    if ('guideDelete' in data) return confirmDelete(data.guideDelete);
    if ('guideConfirmDelete' in data) return remove(data.guideConfirmDelete);
    if ('guideCancel' in data) return data.guideCancel ? open(data.guideCancel) : app().close();
    if ('guideAgreement' in data) {
      const item = find(data.guideAgreement);
      if (item) app().newAgreement(item.agreement || item.opener || item.title);
    }
  });

  document.addEventListener('submit', event => {
    if (event.target.id !== 'guide-editor') return;
    event.preventDefault();
    saveEditor(event.target);
  });

  window.GuideBook = { items, categories, all, find, search, render, open, openNew: () => openEditor(), toggleFavorite };
})();
