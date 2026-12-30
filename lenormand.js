// Petit Lenormand. Face indices start at zero, printed numbers and houses at one.
(() => {
  'use strict';
  const cards = [
    ['骑士', '9♥', '来访 消息', '有人带来新动静。看看谁先敲门，又把什么带到了眼前。'],
    ['四叶草', '6♦', '小幸运 时机', '碰巧空出的一个位置，刚好够你试一次。机会停留的时间很短。'],
    ['船', '10♠', '远行 贸易', '人或货物正在路上。把距离和等候的日子也算进计划里。'],
    ['房子', 'K♥', '住处 家人', '事情落到家门以内，和谁共享空间、怎样过日子变得重要。'],
    ['树', '7♥', '根基 生长', '变化藏在每天重复的小事里。把时间拉长，才能看清它往哪里长。'],
    ['云', 'K♣', '疑惑 遮蔽', '手里的线索还拼不成全貌，先分清亲眼所见和听来的部分。'],
    ['蛇', 'Q♣', '曲折 诱惑', '最诱人的那条路可能要绕弯。想想中途还会牵扯谁的利益。'],
    ['棺材', '9♦', '结束 停顿', '一个阶段走到了尽头。把收尾的事办完，给接下来留一点空白。'],
    ['花束', 'Q♠', '馈赠 邀请', '一份小礼或一句赞美让气氛松下来，也给了彼此见面的由头。'],
    ['镰刀', 'J♦', '决断 突变', '有件事要很快划下界线。动手前看清想留下的部分。'],
    ['鞭子', 'J♣', '反复 争执', '同一句话绕回来好几次，看看每一轮争执从哪一步开始。'],
    ['鸟', '7♦', '交谈 紧张', '几个人你一言我一语。留意那句大家都在等的确认。'],
    ['孩子', 'J♠', '起步 好奇', '事情刚发芽，还经得起小范围试错。用第一次见它的眼光再看一眼。'],
    ['狐狸', '9♣', '机敏 自保', '有人很会替自己打算。看清交换条件，也给自己留条退路。'],
    ['熊', '10♣', '保护 权力', '资源握在有分量的人手里。能给你支持的人，也可能想替你做决定。'],
    ['星星', '6♥', '方向 愿景', '零散的亮点连成一条路。先选一个能辨认的目标，朝它走一小段。'],
    ['鹳', 'Q♥', '迁移 更新', '熟悉的安排要换个位置。看看什么值得一起带走。'],
    ['狗', '10♥', '伙伴 忠诚', '真正能帮忙的，往往是你知道在什么时间、去哪里能找到的那个人。'],
    ['塔', '6♠', '机构 距离', '规章或身份把人隔开了。找到能办理这件事的窗口，会比反复等候有用。'],
    ['花园', '8♠', '聚会 公开', '事情走到众人面前。来的人和围观的人都会影响它的走向。'],
    ['山', '8♣', '阻挡 延迟', '前面有一段路暂时走不通。看看绕过去需要付出多少时间。'],
    ['岔路', 'Q♦', '选择 分流', '两条路开始分开。把每条路的第一步写出来，代价会具体得多。'],
    ['老鼠', '7♣', '损耗 烦忧', '一笔笔不起眼的消耗正在累积。找出最常漏掉的那一笔。'],
    ['心', 'J♥', '爱意 热忱', '你愿意把空闲留给谁、把精力花在哪里，已经说出了心里的偏爱。'],
    ['戒指', 'A♣', '约定 循环', '一次答应会把两边连在一起。想清楚今后还要重复履行什么。'],
    ['书', '10♦', '秘密 学习', '还有一页没翻开。弄懂里面的内容，需要时间或拿到阅读的许可。'],
    ['信', '7♠', '文字 文件', '一句话有了能保存的形式。查一查原件的措辞、落款和日期。'],
    ['男人', 'A♥', '人物 男性', '可以指提问者，也可以指问题里的一位男性。先约定他是谁，再看邻牌。'],
    ['女人', 'A♠', '人物 女性', '把问题里约定的女性放到这里，看看谁靠近她、什么事牵动她。'],
    ['百合', 'K♠', '成熟 安宁', '经验让人知道哪一步可以慢下来。给彼此留足舒服相处的时间。'],
    ['太阳', 'A♦', '信心 成果', '投入的力气终于有了看得见的结果，适合把它拿出来分享。'],
    ['月亮', '8♥', '感受 认可', '别人如何回应你的付出，会在心里留下余波。留意你最盼谁的肯定。'],
    ['钥匙', '8♦', '解法 入口', '卡住事情的那一处有了解法。试着转一下，看看哪扇门能开。'],
    ['鱼', 'K♦', '资金 流通', '钱和资源在几处之间流动。顺着来路和去向看，哪里还能周转？'],
    ['锚', '9♠', '稳定 坚守', '有个能长期停靠的地方。它让人安心，也让临时改道多了一步。'],
    ['十字架', '6♣', '责任 负担', '有一件必须面对的事压在肩上。分清哪一份由你承担，哪一份可以分担。'],
  ].map(([name, playingCard, words, line], id) => Object.freeze({
    id, number: id + 1, name, playingCard, keywords: Object.freeze(words.split(' ')), line,
  }));

  function spread(id, name, when, columns, slots) {
    const rows = slots.length / columns;
    const positions = slots.map(([name, hint], i) => Object.freeze({
      id: id + '-' + (i + 1), name, hint,
      x: (i % columns - (columns - 1) / 2) * 1.18,
      y: (Math.floor(i / columns) - (rows - 1) / 2) * 1.1, rot: 0,
    }));
    return Object.freeze({ id, name, when, columns, positions: Object.freeze(positions) });
  }

  const spreads = [
    spread('lenormand-three', '三张', '先看中间的主题，再把左中、中右分别连起来读。', 3, [
      ['起因', '什么引出了这件事？'], ['主题', '眼下的重点是什么？'], ['去向', '接着会发生什么变化？'],
    ]),
    spread('lenormand-five', '五张', '以第三张为中心，顺读相邻两张，再对读首尾和第二、四张。', 5, [
      ['背景', '这件事从哪里开始？'], ['推力', '什么把它推到眼前？'], ['焦点', '最值得留心的是什么？'],
      ['动向', '哪一步已经开始变化？'], ['落点', '沿着这条线会走到哪一步？'],
    ]),
    spread('lenormand-nine', '九宫格', '先读正中，再读中间一行和一列。左右看时间，上下看想法和实际。', 3, [
      ['早先的念头', '起初怎么想？'], ['当下的念头', '现在最牵挂什么？'], ['心里的期待', '希望接着怎样？'],
      ['前因', '发生过什么？'], ['中心', '这件事的核心是什么？'], ['趋势', '接下来往哪走？'],
      ['基础', '之前积累了什么？'], ['手头的条件', '现在能动用什么？'], ['下一步', '可以具体做什么？'],
    ]),
    spread('lenormand-tableau', '大桌', '九列四行，从左至右逐行放满。先找代表人物的牌，读周围邻牌，再看每张牌落在哪一宫。', 9,
      cards.map(c => [c.number + ' · ' + c.name + '宫', '落在这里的牌，怎样影响「' + c.keywords[0] + '」这件事？'])),
  ];

  const pairRules = Object.freeze([
    '读相邻两张时，先用左牌定主题，再让右牌说它的样子、来处或变化。',
    '例如「信＋狗」可以读作朋友寄来的消息。换成「狗＋信」，重点就落在正和你通信的朋友身上。',
    '长排每次向右移一张，中间的牌要读两次。把几组意思接回同一个问题里。',
    '大桌按行读，行尾不接下一行。男人和女人指谁，由你定。先找他们各自落宫和周围相邻的牌。',
  ]);

  // Each card has a subject when it leads, and a qualifier when it follows.
  const phrases = [
    ['有人来访', '新消息很快就到'], ['机会出现', '时间窗口很短'], ['一段旅程', '涉及远方或运输'],
    ['家里的事', '牵涉住处或家人'], ['长期的积累', '需要时间培育'], ['尚未明朗的事', '还有细节没说清'],
    ['绕路的安排', '中途有转折'], ['一件事收尾', '到这里暂时停下'], ['一份邀请', '带来好意或礼物'],
    ['突然的决定', '有一部分会被切断'], ['反复的争执', '同一问题反复出现'], ['一场谈话', '会引起几轮讨论'],
    ['新的尝试', '刚刚起步'], ['自保的打算', '有人在盘算自己的利益'], ['手里的资源', '受掌权者影响'],
    ['长远的目标', '方向逐渐清楚'], ['环境的变化', '需要变动原来的安排'], ['一位朋友', '有熟人相助'],
    ['机构的安排', '受制度限制'], ['公开的聚会', '会摆到众人面前'], ['眼前的阻碍', '进度会放慢'],
    ['面前的选择', '出现不同的去路'], ['一点点损耗', '细小的消耗在累积'], ['一段感情', '带着好感'],
    ['一份约定', '涉及承诺或合约'], ['未公开的内容', '还有隐情'], ['一封来信', '会留下书面记录'],
    ['男人牌指的人', '与男人牌指的人有关'], ['女人牌指的人', '与女人牌指的人有关'], ['长久的相处', '趋于平稳'],
    ['看得见的成果', '有了明确的进展'], ['外界的评价', '牵动情绪'], ['解决办法', '关键条件已经具备'],
    ['一笔钱', '牵涉资金流动'], ['稳定的安排', '会持续一段时间'], ['要承担的责任', '伴随着压力'],
  ];

  function readPair(first, second) {
    if (first.number === 27 && second.number === 18) return '这封信来自一位朋友。';
    if (first.number === 18 && second.number === 27) return '这位朋友正在和你通信。';
    return phrases[first.id][0] + '，' + phrases[second.id][1] + '。';
  }

  // Keep holes in the grid, including at the edges and over unrevealed backs.
  function neighborhood(spread, index) {
    const cols = spread.columns;
    const row = Math.floor(index / cols), col = index % cols;
    return Array.from({ length: 9 }, (_, i) => {
      const x = col + i % 3 - 1, y = row + Math.floor(i / 3) - 1;
      return x < 0 || x >= cols || y < 0 || y * cols + x >= spread.positions.length
        ? null : y * cols + x;
    });
  }

  function connections(spread, entries) {
    const result = [];
    const add = (kind, title, note) => result.push({ kind, title, note });
    const pair = (a, b, kind = '连读') => {
      const left = entries[a]?.card, right = entries[b]?.card;
      if (left && right) add(kind, left.name + ' → ' + right.name, readPair(left, right));
    };
    const table = spread.id === 'lenormand-tableau';
    const nine = spread.id === 'lenormand-nine';
    if (table) add('大桌', '从人物牌看起', '男人和女人指谁，由你定。横向从左往右读，纵向从上往下读。第一张定主题，第二张补细节。');
    const center = entries[Math.floor(entries.length / 2)];
    if (!spread.custom && !table && center.card) {
      const direction = nine ? '横着从左往右，竖着从上往下。第一张定主题，第二张补细节。' : pairRules[0];
      add('中心', center.card.name, '先看' + center.card.keywords.join('和') + '。' + direction);
    }
    const people = entries.filter(e => [28, 29].includes(e.card?.number));
    for (const { card, pos, idx } of people) {
      const around = (spread.columns ? neighborhood(spread, idx) : [idx-1, idx+1])
        .filter(i => i !== null && i !== idx).map(i => entries[i]?.card?.name).filter(Boolean);
      const place = table ? '第' + (1 + Math.floor(idx / spread.columns)) + '行第' +
        (1 + idx % spread.columns) + '列，' + pos.name : '第' + (idx + 1) + '张，' + pos.name;
      add('人物', card.name + ' · ' + place, around.length ? '相邻的是' + around.join('、') + '。' : card.line);
    }
    if (people.length === 2 && table) {
      const [a, b] = people;
      const across = b.idx % spread.columns - a.idx % spread.columns;
      const down = Math.floor(b.idx / spread.columns) - Math.floor(a.idx / spread.columns);
      const x = across ? (across < 0 ? '左' : '右') + Math.abs(across) + '列' : '同列';
      add('相对位置', a.card.name + '和' + b.card.name,
        '从' + a.card.name + '看' + b.card.name + '，' + x + '，' + (down ? '下' + down + '行' : '同排') + '。');
    }
    if (nine) {
      pair(3, 4, '前因'); pair(4, 5, '趋势');
      pair(1, 4, '念头'); pair(4, 7, '条件');
    } else if (table) {
      const seen = new Set();
      for (const { idx } of people) {
        const group = neighborhood(spread, idx);
        for (const j of [3, 5, 1, 7]) {
          if (group[j] === null) continue;
          const a = Math.min(idx, group[j]), b = Math.max(idx, group[j]);
          if (seen.has(a + '-' + b)) continue;
          seen.add(a + '-' + b);
          pair(a, b, j === 3 || j === 5 ? '左右' : '上下');
        }
      }
    } else {
      for (let i = 1; i < entries.length; i++) pair(i - 1, i);
      if (spread.id === 'lenormand-five') {
        pair(0, 4, '首尾'); pair(1, 3, '对读');
      }
    }
    return result;
  }
  const root = typeof window === 'undefined' ? globalThis : window;
  const engine = root.TarotEngine ??= {};
  engine.LENORMAND = Object.freeze({
    id: 'lenormand', name: '雷诺曼', size: cards.length, reversals: false,
    cards: Object.freeze(cards), spreads: Object.freeze(spreads), pairRules, connections, neighborhood, readPair,
  });
})();
