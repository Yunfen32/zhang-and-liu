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

  // Common spoken phrases let the index work even when somebody has no name for the problem.
  const extraTags = {
    'keep-talking': ['吵架了', '总是吵架', '吵起来', '吵完架', '一开口就吵', '拌嘴', '顶嘴', '沟通不了'],
    'low-mood': ['情绪低落', '怎么哄', '哄人', '她哭了', '他哭了', '哭了', '难受', '安抚', '压力大', '工作累'],
    'different-schedules': ['没空陪我', '异地恋', '异地', '时间对不上', '没时间', '想见面', '作息不同', '没时间陪'],
    'slow-replies': ['消息不回', '不理我', '已读不回', '回复慢', '异地恋', '秒回', '报备', '联系不上'],
    'time-out': ['冷处理', '闹别扭', '冷战了', '冷战怎么办', '冷静期', '不想说话', '想一个人待着', '赌气', '断联'],
    'shared-chores': ['不做家务', '不干活', '洗碗', '家务分配', '谁做家务', '打扫卫生'],
    'phone-privacy': ['查手机', '查岗', '不给看手机', '看聊天记录', '不信任', '安全感不足'],
    'apology': ['认错', '闹翻了', '道歉没用', '怎么和好', '和好如初', '伤了对方'],
    'need-space': ['太黏人', '太粘人', '个人空间', '自己的时间', '独处时间', '一个人待着'],
    'cost-sharing': ['约会谁买单', '没钱', '谁付钱', '花钱', 'AA制', '消费观', '金钱观'],
    'different-opinions': ['意见不合', '闹矛盾', '意见不一致', '想法不同', '该听谁的', '分歧'],
    'feeling-ignored': ['被忽略', '不关心我', '不重视我', '不在乎', '不专心', '一直玩手机', '被冷落'],
    'friends-boundaries': ['吃醋了', '我吃醋了', '嫉妒', '异性朋友', '异性边界', '暧昧', '边界感'],
    'change-plans': ['临时加班', '放我鸽子', '临时取消', '失约', '突然变卦', '又迟到'],
    'old-conflict': ['冷战后', '和好后', '想起以前', '过不去', '旧事重提', '心里有疙瘩'],
    'family-sharing': ['发合照', '晒照片', '公开恋情', '聊天截图', '告诉父母', '把私事告诉朋友']
  };

  const normalise = value => trim(value).normalize('NFKC').toLocaleLowerCase('zh-CN');
  const searchable = value => normalise(value).replace(/[，。？！、；：！？,.?!：:]/gu, ' ');
  const conversational = /^(?:我和对方|我和对象|我们俩|两个人|我们|对方|对象|最近|总是|如果|感觉|觉得|一直|我|他|她)+|(?:了怎么办|要怎么办|该怎么办|怎么办|该怎么做|怎么解决|该怎么处理|的时候|了|呢|啊|呀)$/gu;

  function search(query = '', category = '全部指南') {
    const tokens = searchable(query).split(/\s+/u).filter(Boolean);
    const saved = new Set(favorites());
    const source = (category === '我写的' ? customGuides() : all()).filter(item => {
      if (category === '我写的') return true;
      if (category === '我的收藏' || category === '已收藏') return saved.has(item.id);
      return !category || category === '全部指南' || category === item.category;
    });
    if (!tokens.length) return source;
    return source.map(item => {
      const title = normalise(item.title);
      const tags = [...(Array.isArray(item.tags) ? item.tags : []), ...(extraTags[item.id] || [])].map(normalise);
      const body = searchable([item.category, item.description, item.context, item.opener, item.agreement,
        ...(item.steps || []).flat()].join(' '));
      let score = 0;
      for (const token of tokens) {
        const short = token.replace(conversational, '');
        const options = short.length > 1 && short !== token ? [token, short] : [token];
        let best = 0;
        for (const word of options) {
          const weight = title.includes(word) ? 6 : tags.includes(word) ? 5 : tags.some(tag => tag.includes(word)) ? 3 : body.includes(word) ? 1 : 0;
          best = Math.max(best, word === token ? weight * 2 : weight);
        }
        if (!best) return { item, score: 0 };
        score += best;
      }
      return { item, score };
    }).filter(match => match.score).sort((a, b) => b.score - a.score).map(match => match.item);
  }

  function render(query = '', category = '全部指南') {
    const list = document.getElementById('guide-list');
    if (!list) return;
    const matches = search(query, category);
    list.innerHTML = matches.length ? matches.map(item => window.cardHTML(item)).join('') :
      '<div class="guide-empty empty-state"><strong>没有找到合适的指南</strong><p>试试“时间”“陪伴”，或写下你们自己的办法。</p><button type="button" class="btn" data-guide-new>写一篇指南</button></div>';
  }

  function favoriteText(selected) {
    return app().icon('bookmark', 16) + (selected ? '已收藏' : '收藏指南');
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

  const companion = {
    'keep-talking': 'time-out', 'low-mood': 'feeling-ignored', 'different-schedules': 'slow-replies',
    'slow-replies': 'different-schedules', 'time-out': 'keep-talking', 'shared-chores': 'different-opinions',
    'phone-privacy': 'friends-boundaries', 'apology': 'old-conflict', 'need-space': 'different-schedules',
    'cost-sharing': 'different-opinions', 'different-opinions': 'keep-talking', 'feeling-ignored': 'low-mood',
    'friends-boundaries': 'phone-privacy', 'change-plans': 'apology', 'old-conflict': 'apology',
    'family-sharing': 'phone-privacy'
  };

  function open(id) {
    const item = find(id);
    if (!item) { app().toast('这篇指南已移除'); return; }
    const selected = favorites().includes(id);
    const key = esc(id);
    const illustration = window.storySrc?.(item) || 'assets/meadow.webp';
    const next = find(companion[id]) || items.find(other => other.category === item.category && other.id !== id);
    const stepsHtml = (item.steps || []).map(raw => {
      const [heading, body] = segments(raw);
      return '<li><div>' + (heading ? '<h4>' + esc(heading) + '</h4>' : '') +
        '<p>' + esc(body) + '</p></div></li>';
    }).join('');
    const body = `<article class="rr-article">
      <div class="rr-cover"><img src="${esc(illustration)}" alt=""><button type="button" class="rr-save" data-guide-detail-favorite="${key}" aria-pressed="${selected}">${favoriteText(selected)}</button></div>
      <section class="rr-section rr-context"><h3>什么时候用</h3><p>${esc(item.context || item.description)}</p></section>
      ${item.opener ? `<section class="rr-opener"><div class="rr-opener-head"><h3>试着这样开口</h3><button type="button" class="rr-text-button" data-guide-copy="${key}">复制这句话</button></div><blockquote data-guide-opening>${esc(item.opener)}</blockquote><span class="rr-ink-quote" aria-hidden="true">”</span></section>` : ''}
      <section class="rr-section"><h3>一起试试</h3><ol class="rr-steps" role="list">${stepsHtml}</ol></section>
      <div class="rr-agreement"><div><h3>写成我们的约定</h3><p>${esc(item.agreement || item.opener || item.title)}</p></div><button type="button" class="btn primary" data-guide-agreement="${key}">${app().icon('pen',16)} 写下约定</button></div>
      ${isCustom(id) ? `<div class="rr-manage"><button type="button" class="rr-text-button" data-guide-edit="${key}">${app().icon('pen',14)} 编辑指南</button><button type="button" class="rr-text-button rr-destructive" data-guide-delete="${key}">删除指南</button></div>` : ''}
      ${next ? `<div class="rr-related"><span>接着读</span><button type="button" class="rr-related-link" data-guide-read="${esc(next.id)}">${app().icon('book-open',17)}${esc(next.title)}</button></div>` : ''}
    </article>`;
    app().modal(item.title, body, item.category + ' · 约 ' + (item.minutes || 2) + ' 分钟');
  }

  async function copyOpening(button) {
    const opener = find(button.dataset.guideCopy)?.opener;
    if (!opener) return;
    try {
      await navigator.clipboard.writeText(opener);
      button.textContent = '已复制';
      app().toast('开场白已复制');
      setTimeout(() => { if (button.isConnected) button.textContent = '复制这句话'; }, 2300);
    } catch {
      const target = document.querySelector('[data-guide-opening]');
      const selection = window.getSelection();
      if (selection && target) {
        const range = document.createRange();
        range.selectNodeContents(target);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      app().toast('可以长按或选中这句话，然后复制');
    }
  }

  const covers = [[18,'信纸'],[2,'猫咪'],[12,'秋千'],[8,'花束'],[4,'纸飞机'],[16,'小屋']];
  const blank = {cover:'18', title: '', category: categories[1], context: '', opener: '', steps: ''};
  const draftCache = new Map();
  const draftPrefix = 'zl-reading-drafts-v1/' + location.pathname.replace(/index\.html$/, '') + '/';
  const draftKey = id => draftPrefix + (id || '_new');
  const fields = Object.keys(blank);
  let baseline;
  let editingSource;
  let forceCopy = false;

  function draftFor(id) {
    const key = draftKey(id);
    try {
      const value = localStorage.getItem(key);
      if (value) {
        const saved = JSON.parse(value);
        if (saved && fields.every(field => typeof saved.data?.[field] === 'string')) return saved;
      }
      if (!value) return draftCache.get(key);
    } catch { /* Restricted storage falls back to this page. */ }
    return draftCache.get(key);
  }

  function clearDraft(id) {
    const key = draftKey(id);
    draftCache.delete(key);
    try { localStorage.removeItem(key); } catch { /* In-memory cache already cleared. */ }
  }

  function formData(form) {
    const data = new FormData(form);
    return Object.fromEntries(fields.map(field => [field, String(data.get(field) ?? '')]));
  }

  function initialData(item) {
    if (!item) return {...blank};
    return {
      cover: String(item.cover || 18), title: item.title || '', category: item.category || categories[1], context: item.context || item.description || '',
      opener: item.opener || '', steps: (item.steps || []).map(raw => segments(raw).filter(Boolean).join('：')).join('\n')
    };
  }

  function keepDraft(form) {
    const id = form.dataset.editId;
    const data = formData(form);
    forceCopy = false;
    const message = form.querySelector('[data-guide-draft-status]');
    const discard = form.querySelector('[data-guide-discard-view]');
    const changed = fields.some(field => data[field] !== baseline[field]);
    discard.hidden = !changed;
    if (!changed) {
      clearDraft(id);
      message.textContent = '未修改';
      return;
    }
    const key = draftKey(id);
    const draft = {data, source: editingSource};
    draftCache.set(key, draft);
    try {
      localStorage.setItem(key, JSON.stringify(draft));
      message.textContent = '草稿已保存在此设备';
    } catch {
      message.textContent = '草稿暂存在当前页面';
    }
  }

  function openEditor(id = '', skipDraft = false) {
    const item = id ? customGuides().find(x => x.id === id) : null;
    if (id && !item) { app().toast('这篇指南已移除'); return; }
    const draft = skipDraft ? undefined : draftFor(id);
    baseline = initialData(item);
    editingSource = draft?.source ?? (item ? JSON.stringify(baseline) : '');
    forceCopy = false;
    const values = draft?.data || baseline;
    const options = categories.slice(1).map(category => '<option' + (values.category === category ? ' selected' : '') + '>' + category + '</option>').join('');
    const form = `<form id="guide-editor" class="form-stack rr-editor" data-edit-id="${esc(id)}">
      <fieldset class="rr-pick"><legend>挑一张封面</legend><div>${covers.map(([n,label]) =>
        `<label title="${label}"><input type="radio" name="cover" value="${n}" aria-label="${label}" ${Number(values.cover)===n?'checked':''}><img src="assets/story-${n}.webp" alt=""><span>${app().icon('check',13)}</span></label>`
      ).join('')}</div></fieldset>
      <label class="field">问题标题<input class="input" name="title" required maxlength="70" value="${esc(values.title)}" placeholder="比如，等不到消息时，怎么说出担心？"></label>
      <label class="field rr-select">指南分类<select class="input" name="category">${options}</select></label>
      <label class="field">当时发生了什么？<textarea class="input" name="context" required maxlength="480" rows="2" placeholder="写下一个你们都记得的情境">${esc(values.context)}</textarea></label>
      <label class="field">可以怎么开口？（选填）<textarea class="input" name="opener" maxlength="450" rows="2" placeholder="写一句你自己说得出口的话">${esc(values.opener)}</textarea></label>
      <label class="field">一起试试哪些做法？<textarea class="input" name="steps" aria-describedby="rr-steps-tip" required maxlength="3000" rows="4" placeholder="先听彼此说完当时的感受&#10;再约一个下次能尝试的小行动">${esc(values.steps)}</textarea><small id="rr-steps-tip">每行写一个步骤，保存后会依次排列。</small></label>
      <div class="rr-draft"><span data-guide-draft-status>${draft ? '已恢复上次的草稿' : '填写时自动保存草稿'}</span><button type="button" class="rr-text-button" data-guide-discard-view ${draft ? '' : 'hidden'}>舍弃草稿</button></div>
      <div data-guide-discard-prompt hidden></div><div class="rr-form-error" data-guide-feedback role="alert"></div>
      <div class="modal-actions rr-editor-actions"><button type="submit" class="btn primary">${app().icon('check',16)} 保存指南</button><button type="button" class="btn" data-guide-cancel="${esc(id)}">${item ? '返回指南' : '暂时离开'}</button></div>
    </form>`;
    app().modal(item ? '编辑我们的指南' : '写一篇指南', form, '我们的手册');
  }

  function showDiscard(form) {
    const prompt = form.querySelector('[data-guide-discard-prompt]');
    prompt.hidden = false;
    prompt.className = 'rr-confirm-inline';
    prompt.innerHTML = '<p>舍弃尚未保存的修改？</p><div><button type="button" class="btn" data-guide-discard-back>继续填写</button><button type="button" class="rr-text-button rr-destructive" data-guide-discard-confirm>舍弃草稿</button></div>';
    prompt.querySelector('button').focus();
  }

  async function saveEditor(form) {
    if (!form.reportValidity() || form.dataset.saving) return;
    const values = formData(form);
    const title = trim(values.title), context = trim(values.context), opener = trim(values.opener);
    const stepLines = values.steps.split(/\r?\n/).map(trim).filter(Boolean);
    const feedback = form.querySelector('[data-guide-feedback]');
    if (!title || !context || !stepLines.length) {
      feedback.textContent = '请填写问题标题、具体情境和至少一个做法。';
      form.elements[!title ? 'title' : !context ? 'context' : 'steps'].focus();
      return;
    }
    const category = values.category;
    if (!categories.slice(1).includes(category)) return;
    const current = customGuides();
    const originalId = form.dataset.editId;
    const original = originalId ? current.find(entry => entry.id === originalId) : null;
    if (originalId && !forceCopy && (!original || JSON.stringify(initialData(original)) !== editingSource)) {
      feedback.innerHTML = '<p>原指南已在别处修改或删除。可以把这份草稿另存成一篇新指南。</p><button type="button" class="btn" data-guide-save-copy>另存为新指南</button>';
      feedback.querySelector('button').focus();
      return;
    }
    const isEdit = Boolean(original && !forceCopy);
    const id = isEdit ? original.id : 'our-' + (globalThis.crypto?.randomUUID?.() || (Date.now().toString(36) + Math.random().toString(36).slice(2)));
    const stepsUnchanged = original && initialData(original).steps === values.steps;
    const entry = {
      ...(isEdit ? original : {}), id, title, category, cover:Number(values.cover) || 18, description: context, context, opener,
      steps: stepsUnchanged ? original.steps : stepLines,
      agreement: stepsUnchanged && original.agreement ? original.agreement : stepLines.join('\n'),
      tags: original?.tags || [], art: categoryArt[category],
      minutes: Math.max(1, Math.ceil((context + opener + stepLines.join('')).length / 280))
    };
    form.dataset.saving = 'true';
    const submit = form.querySelector('[type=submit]');
    submit.disabled = true;
    try {
      await app().set('customGuides', isEdit ? current.map(item => item.id === id ? entry : item) : [entry, ...current]);
      clearDraft(originalId);
      app().refresh();
      open(id);
      app().toast('这篇指南已保存');
    } catch {
      feedback.textContent = '暂时无法保存。可以先复制文字留存，然后重试。';
      feedback.scrollIntoView({block:'nearest'});
    } finally {
      delete form.dataset.saving;
      submit.disabled = false;
    }
  }

  function confirmDelete(id) {
    const item = customGuides().find(item => item.id === id);
    if (!item) return;
    app().modal('删除这篇指南？', `<div class="rr-removal"><p>《${esc(item.title)}》将从指南和收藏中移除。此前另存的约定仍会保留。</p><p data-guide-remove-error role="alert"></p><div class="modal-actions"><button type="button" class="btn" data-guide-cancel="${esc(id)}">保留指南</button><button type="button" class="btn rr-danger-btn" data-guide-confirm-delete="${esc(id)}">确认删除</button></div></div>`);
  }

  async function remove(id) {
    if (!isCustom(id)) return;
    try {
      if (favorites().includes(id)) await app().set('favorites', favorites().filter(value => value !== id));
      await app().set('customGuides', customGuides().filter(item => item.id !== id));
      clearDraft(id);
      app().close();
      app().refresh();
      app().toast('指南已删除');
    } catch { app().toast('删除未完成，请重试'); }
  }

  document.addEventListener('click', event => {
    const button = event.target.closest?.('[data-guide-favorite],[data-guide-detail-favorite]');
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    try { toggleFavorite(button.dataset.guideFavorite || button.dataset.guideDetailFavorite); }
    catch { app().toast('收藏暂未保存，请再试一次'); }
  }, true);

  document.addEventListener('click', event => {
    const button = event.target.closest?.('button');
    if (!button) return;
    const data = button.dataset;
    if ('guideNew' in data) return openEditor();
    if ('guideRead' in data) return open(data.guideRead);
    if ('guideEdit' in data) return openEditor(data.guideEdit);
    if ('guideDelete' in data) return confirmDelete(data.guideDelete);
    if ('guideConfirmDelete' in data) return remove(data.guideConfirmDelete);
    if ('guideCopy' in data) return copyOpening(button);
    if ('guideDiscardView' in data) return showDiscard(button.form);
    if ('guideDiscardBack' in data) {
      button.closest('[data-guide-discard-prompt]').hidden = true;
      button.form.querySelector('[data-guide-discard-view]').focus();
      return;
    }
    if ('guideDiscardConfirm' in data) {
      const id = button.form.dataset.editId;
      clearDraft(id);
      openEditor(id, true);
      app().toast('未保存的修改已舍弃');
      return;
    }
    if ('guideSaveCopy' in data) {
      forceCopy = true;
      return saveEditor(button.form);
    }
    if ('guideCancel' in data) return data.guideCancel ? open(data.guideCancel) : app().close();
    if ('guideAgreement' in data) {
      const item = find(data.guideAgreement);
      if (item) app().newAgreement(item.agreement || item.opener || item.title);
    }
  });

  function onEditorInput(event) {
    const form = event.target.closest?.('#guide-editor');
    if (!form) return;
    const feedback = form.querySelector('[data-guide-feedback]');
    if (feedback.firstChild) feedback.replaceChildren();
    const prompt = form.querySelector('[data-guide-discard-prompt]');
    prompt.hidden = true;
    keepDraft(form);
  }
  document.addEventListener('input', onEditorInput);
  document.addEventListener('change', onEditorInput);
  document.addEventListener('submit', event => {
    if (event.target.id !== 'guide-editor') return;
    event.preventDefault();
    saveEditor(event.target);
  });

  window.GuideBook = { items, categories, all, find, search, render, open, openNew: () => openEditor(), toggleFavorite };
})();
