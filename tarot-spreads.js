/*
 * Tarot spread catalogue for the flipbook room.
 *
 * The first six spreads (single, three, choice, relationship, horseshoe,
 * celtic) are carried over unchanged from tarot-cards.js, whose header credits
 * tarot-skill references/spreads.md and references/cards.md (MIT License,
 * Copyright (c) 2026 tarot-skill contributors). Their ids, names, prompts and
 * positions are preserved exactly. The additional spreads and all the new
 * hints, links and metadata were written for this room.
 */
(() => {
  'use strict';

  function spread(id, name, when, layout, meta = {}) {
    const positions = layout.map(([pid, pname, hint, x, y, rot = 0]) =>
      Object.freeze({ id: pid, name: pname, hint, x, y, rot }));
    return Object.freeze({
      id,
      name,
      when,
      positions: Object.freeze(positions),
      category: Object.freeze([...(meta.category || [])]),
      level: meta.level,
      featured: Boolean(meta.featured),
      links: Object.freeze((meta.links || []).map(link => Object.freeze({
        ids: Object.freeze([...link.ids]),
        note: link.note,
      }))),
      aliases: Object.freeze([...(meta.aliases || [])]),
      origin: meta.origin || '通行',
    });
  }

  const round = value => Math.round(value * 100) / 100;
  const row = (entries, y = 0, gap = 1.18) => entries.map(([id, name, hint], index) => [
    id, name, hint, round((index - (entries.length - 1) / 2) * gap), y, 0,
  ]);
  const grid = (entries, cols, gapX = 1.3, gapY = 1.2) => {
    const rows = Math.ceil(entries.length / cols);
    return entries.map(([id, name, hint], index) => {
      const r = Math.floor(index / cols);
      const c = index % cols;
      const inRow = Math.min(cols, entries.length - r * cols);
      return [id, name, hint, round((c - (inRow - 1) / 2) * gapX), round((r - (rows - 1) / 2) * gapY), 0];
    });
  };
  const crossFive = entries => {
    const coords = [[0, 0], [0, -1.18], [0, 1.18], [-1.18, 0], [1.18, 0]];
    return entries.map(([id, name, hint], index) => [
      id, name, hint, coords[index][0], coords[index][1], 0,
    ]);
  };
  const triangle = entries => {
    const coords = [[0, -0.62], [-1.3, 0.6], [1.3, 0.6]];
    return entries.map(([id, name, hint], index) => [
      id, name, hint, coords[index][0], coords[index][1], 0,
    ]);
  };
  const bridge = entries => {
    const coords = [[-2, -1.2], [-2, 0], [-2, 1.2], [0, 0], [2, -1.2], [2, 0], [2, 1.2]];
    return entries.map(([id, name, hint], index) => [
      id, name, hint, coords[index][0], coords[index][1], 0,
    ]);
  };
  // The first card is the lowest one, like the root chakra.
  const upward = entries => {
    const gap = 1.1;
    return entries.map(([id, name, hint], index) => [
      id, name, hint, 0, round(((entries.length - 1) / 2 - index) * gap), 0,
    ]);
  };
  // A chart starts at the left horizon and runs anticlockwise: 4 below, 7 right, 10 on top.
  const zodiac = entries => entries.map(([id, name, hint], index) => {
    const angle = index * Math.PI / 6;
    return [id, name, hint, round(-Math.cos(angle) * 2.96), round(Math.sin(angle) * 2.18), 0];
  });
  const wheelEight = entries => {
    const coords = [[0, -2.15], [1.59, -1.52], [2.25, 0], [1.59, 1.52],
      [0, 2.15], [-1.59, 1.52], [-2.25, 0], [-1.59, -1.52]];
    return entries.map(([id, name, hint], index) => [
      id, name, hint, coords[index][0], coords[index][1], 0,
    ]);
  };
  // Three pillars. 1, 6, 9 and 10 stand in the middle; 2, 4, 7 on the right; 3, 5, 8 on the left.
  const treeTen = entries => {
    const coords = [[0, -2.2], [1.3, -1.65], [-1.3, -1.65], [1.3, -0.55], [-1.3, -0.55],
      [0, 0], [1.3, 0.55], [-1.3, 0.55], [0, 1.1], [0, 2.2]];
    return entries.map(([id, name, hint], index) => [
      id, name, hint, coords[index][0], coords[index][1], 0,
    ]);
  };
  const pentagram = entries => {
    const coords = [[0, -1.8], [1.71, -0.56], [1.06, 1.46], [-1.06, 1.46], [-1.71, -0.56]];
    return entries.map(([id, name, hint], index) => [
      id, name, hint, coords[index][0], coords[index][1], 0,
    ]);
  };
  const prosConsLayout = entries => {
    const coords = [[-1.3, -0.6], [-1.3, 0.6], [1.3, -0.6], [1.3, 0.6], [0, 0]];
    return entries.map(([id, name, hint], index) => [
      id, name, hint, coords[index][0], coords[index][1], 0,
    ]);
  };

  const SPREADS = [
    // 1-6: existing spreads from tarot-cards.js, unchanged in content.
    spread('single', '单张', '想给今天留一个可以细想的问题时。', [
      ['now', '此刻', '今天最值得你留心的是什么？', 0, 0],
    ], {
      category: ['日常', '自我'],
      level: '入门',
      featured: true,
      links: [{ ids: ['now'], note: '只有一张，先把此刻最想留意的方向记下来。' }],
      aliases: ['一牌阵', '每日一抽'],
      origin: '通行',
    }),
    spread('three', '三张', '沿着时间看看一件事的来路和去向。', [
      ['past', '过去', '什么把你带到了这里？', -1.18, 0],
      ['present', '现在', '此刻能做些什么？', 0, 0],
      ['future', '未来', '照这样继续，可能走向哪里？', 1.18, 0],
    ], {
      category: ['日常', '未来'],
      level: '入门',
      featured: true,
      links: [
        { ids: ['past', 'present'], note: '先对一下来路和眼下，再看向下一步。' },
        { ids: ['present', 'future'], note: '现在这一步会直接影响你往哪边去。' },
      ],
      aliases: ['时间三张', '过去现在未来'],
      origin: '通行',
    }),
    spread('choice', '二选一', '在两条路之间犹豫时，比较各自的第一步和长远影响。', [
      ['core', '路口', '这个选择里你最在乎什么？', 0, 1.1],
      ['a1', '甲 · 起步', '走第一条路需要付出什么？', -0.78, 0],
      ['b1', '乙 · 起步', '走第二条路需要付出什么？', 0.78, 0],
      ['a2', '甲 · 去向', '第一条路可能带来什么？', -1.26, -1.15],
      ['b2', '乙 · 去向', '第二条路可能带来什么？', 1.26, -1.15],
    ], {
      category: ['选择'],
      level: '进阶',
      featured: true,
      links: [
        { ids: ['core', 'a1', 'a2'], note: '先把路口放中间，再看第一条路的起步与去向。' },
        { ids: ['core', 'b1', 'b2'], note: '同一件事对照第二条路，最后回到你最在乎的核心。' },
      ],
      aliases: ['二选一牌阵', '两条路'],
      origin: '通行',
    }),
    spread('relationship', '关系', '想弄清两个人的距离，或找个好好说话的切口时。', [
      ['self', '自己', '你希望被怎样对待？', -1.18, 0],
      ['other', '另一人', '哪些心意需要亲口问一问？', 1.18, 0],
      ['bond', '联结', '是什么让你们走到一起？', 0, 0],
      ['shadow', '盲点', '你们容易在哪儿误会彼此？', 0, -1.1],
      ['flow', '下一步', '一次小小的改变可以从哪里开始？', 0, 1.1],
    ], {
      category: ['爱情', '自我'],
      level: '进阶',
      featured: true,
      links: [
        { ids: ['self', 'other', 'bond'], note: '先看两个人各自的位置，再看联结把你们放在哪里。' },
        { ids: ['shadow', 'flow'], note: '盲点解释卡点，下一步决定要不要动手改。' },
      ],
      aliases: ['关系牌阵', '双人关系'],
      origin: '通行',
    }),
    spread('horseshoe', '马蹄', '把一件事的前因、眼下的阻力和能做的事铺开看。', [
      ['far_past', '远因', '事情最早的起点在哪里？', -1.85, -1.16],
      ['near_past', '近因', '最近哪件事改变了局面？', -1.6, -0.06],
      ['present', '当下', '眼前绕不开的是什么？', -1.14, 1.04],
      ['advice', '建议', '现在能试哪一步？', 0, 1.35],
      ['influence', '外力', '谁或什么正在影响你？', 1.14, 1.04],
      ['obstacle', '阻力', '哪一处最容易让你停下来？', 1.6, -0.06],
      ['outcome', '走向', '沿着这条路可能抵达哪里？', 1.85, -1.16],
    ], {
      category: ['日常', '事业'],
      level: '进阶',
      featured: true,
      links: [
        { ids: ['far_past', 'near_past', 'present'], note: '从远因收到近因，再看当下真正绕不开的事。' },
        { ids: ['advice', 'influence', 'obstacle', 'outcome'], note: '建议和外力一起决定走向，别单看结果牌。' },
      ],
      aliases: ['马蹄铁牌阵', '七张马蹄'],
      origin: '通行',
    }),
    spread('celtic', '凯尔特十字', '事情牵连很多，想分清自己的愿望与周围的影响时。', [
      ['heart', '核心', '最需要弄明白的是什么？', 0, 0],
      ['cross', '交叉', '横在面前的是什么力量？', 0, 0.04, 90],
      ['crown', '愿景', '你想看到怎样的结果？', 0, -1.16],
      ['root', '根基', '深处一直牵动你的是什么？', 0, 1.16],
      ['behind', '近过去', '什么正在慢慢退场？', -1.56, 0],
      ['before', '近未来', '接下来有什么值得准备？', 1.56, 0],
      ['self', '自己', '你在这件事里扮演什么角色？', 2.78, 1.65],
      ['env', '环境', '旁人的态度带来什么影响？', 2.78, 0.55],
      ['hope_fear', '期待与担心', '你在盼什么，又在怕什么？', 2.78, -0.55],
      ['outcome', '结果', '这些因素汇在一起会指向哪里？', 2.78, -1.65],
    ], {
      category: ['命运', '自我'],
      level: '复杂',
      featured: true,
      links: [
        { ids: ['heart', 'cross'], note: '核心和横过来的力量要一起读，这是这里的交叉牌。' },
        { ids: ['crown', 'root', 'behind', 'before'], note: '上下看愿望与根基，左右看刚走过的和即将来的。' },
        { ids: ['self', 'env', 'hope_fear', 'outcome'], note: '右列四个位置连着看，最后才落到结果。' },
      ],
      aliases: ['凯尔特十字牌阵', 'Celtic Cross'],
      origin: '通行（现代塔罗读物常见十张牌阵）',
    }),

    // Daily and self-check spreads.
    spread('cross', '十字牌阵', '一件事卡在半路，想把核心、阻力和下一步拆开时。', crossFive([
      ['core', '核心', '这件事眼下最需要说清的是什么？'],
      ['challenge', '挑战', '哪股力量最容易把你推离原来的打算？'],
      ['root', '根基', '什么旧习惯或旧经验在底下托着这件事？'],
      ['past', '来路', '最近发生了什么，让这个问题浮上来？'],
      ['next', '下一步', '如果只走一小步，最值得先试哪里？'],
    ]), {
      category: ['日常', '选择'],
      level: '进阶',
      featured: true,
      links: [
        { ids: ['core', 'challenge'], note: '核心和挑战一起看，先分清问题本身和外面的压力。' },
        { ids: ['root', 'next'], note: '根基决定你能借什么力，再选下一步怎么走。' },
      ],
      aliases: ['五张十字', '十字五张'],
      origin: '通行',
    }),
    spread('week_ahead', '周运七张', '想在周初看看这一周的节奏和落点。', grid([
      ['mon', '周一', '这一周开头，最需要先安顿好什么？'],
      ['tue', '周二', '哪件事适合往前推一步？'],
      ['wed', '周三', '周中最容易分心的地方在哪里？'],
      ['thu', '周四', '身边的人或事会给你什么提醒？'],
      ['fri', '周五', '这一周的情绪会从哪里松下来？'],
      ['sat', '周六', '休息时最该留给自己的是什么？'],
      ['sun', '周日', '回头收尾时，最想带走的体会是什么？'],
    ], 4), {
      category: ['日常', '未来'],
      level: '进阶',
      featured: true,
      links: [
        { ids: ['mon', 'tue', 'wed', 'thu'], note: '先看前半周怎么起势，节奏有没有越走越紧。' },
        { ids: ['fri', 'sat', 'sun'], note: '后半周连着读，看情绪和行动怎么收尾。' },
      ],
      aliases: ['一周七张', '每周运势'],
      origin: '通行',
    }),
    spread('month_ahead', '月运四张', '月初想给这个月定个观察方向。', row([
      ['theme', '本月主题', '这个月最想让你把注意力放在哪里？'],
      ['chance', '机会', '哪扇门值得伸手试一下？'],
      ['snag', '提醒', '哪里容易重复旧毛病，需要提前留神？'],
      ['close', '月末', '到了月底，最想给自己留下什么？'],
    ]), {
      category: ['日常', '未来'],
      level: '入门',
      featured: true,
      links: [
        { ids: ['theme', 'chance'], note: '先定这个月的调子，再看机会适不适合伸手。' },
        { ids: ['snag', 'close'], note: '提醒会改变月末的落点，两个一起看才完整。' },
      ],
      aliases: ['每月四张', '月度展望'],
      origin: '通行',
    }),
    spread('daily_flow', '一天三张', '想看看今天从早到晚的精力怎么分配。', row([
      ['morning', '早晨', '今天一早，什么状态会陪着你醒来？'],
      ['afternoon', '午后', '下午最需要留心的变化是什么？'],
      ['evening', '夜晚', '忙完一天后，什么值得慢慢放下？'],
    ]), {
      category: ['日常', '自我'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['morning', 'afternoon'], note: '早晨的状态会带进午后，顺着看精力怎么变。' },
        { ids: ['afternoon', 'evening'], note: '下午的消耗决定晚上怎么收心。' },
      ],
      aliases: ['晨午晚三张'],
      origin: '通行',
    }),
    spread('morning_intention', '晨间意图', '出门前花三张牌，给今天定一个清楚的小方向。', triangle([
      ['focus', '今日重点', '今天最想把心力放在哪一件小事上？'],
      ['block', '小声的阻力', '什么念头最容易让你早上就散掉？'],
      ['action', '第一步', '穿戴好之后，先做哪一步最顺？'],
    ]), {
      category: ['日常', '自我'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['focus', 'block'], note: '重点和阻力一起看，才能定出真的做得动的目标。' },
        { ids: ['block', 'action'], note: '动作要绕过阻力，而不是硬顶着它上。' },
      ],
      aliases: ['晨间三张'],
      origin: '通行',
    }),
    spread('weekly_review', '周末复盘', '一周快结束时，把得失和下周的力气理一理。', row([
      ['win', '做成的', '这一周哪件小事其实值得夸自己？'],
      ['drain', '耗神的', '什么最消耗你，却未必真重要？'],
      ['lesson', '学会的', '哪一次卡壳留下了能用的经验？'],
      ['release', '放下的', '哪件已经过去的事可以不再追着想了？'],
      ['next_week', '下周', '下周最想先照顾哪一件事？'],
    ]), {
      category: ['日常', '自我'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['win', 'drain'], note: '把添力和耗力的两件事放一起，先看自己的电量去哪了。' },
        { ids: ['lesson', 'release', 'next_week'], note: '带走经验、放下旧账，再从下周动作里起步。' },
      ],
      aliases: ['一周复盘', '周日复盘'],
      origin: '通行',
    }),
    spread('body_mind_spirit', '身心灵三张', '想快速看看身体、脑子和心里各自的状态。', triangle([
      ['body', '身体', '身体现在最想对你说什么？'],
      ['mind', '头脑', '脑子里哪件事转得最响？'],
      ['spirit', '心里', '心里最需要多一点什么？'],
    ]), {
      category: ['日常', '自我'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['body', 'mind'], note: '身体和脑子常常不同步，先看哪一边在硬撑。' },
        { ids: ['mind', 'spirit'], note: '心里的需求会改变脑子怎么想事情。' },
      ],
      aliases: ['身心灵', '三面自检'],
      origin: '通行',
    }),
    spread('home_space', '居家能量', '想看看家里哪个角落正在影响你的状态。', row([
      ['entry', '进门处', '回到家第一眼，最需要看到什么？'],
      ['gather', '常待处', '哪里最适合让你坐下来歇一会儿？'],
      ['clutter', '堆着的地方', '哪堆东西其实一直在悄悄打扰你？'],
      ['adjust', '小调整', '这个星期动一样东西，就能让家更顺？'],
    ]), {
      category: ['日常', '自我'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['entry', 'gather'], note: '进门和常待的地方连起来看，这是你每天最常经过的状态。' },
        { ids: ['clutter', 'adjust'], note: '先认出打扰你的那一堆，再找最小的一步去动它。' },
      ],
      aliases: ['居家四角'],
      origin: '通行',
    }),

    // Love and relationship spreads.
    spread('love_bridge', '关系桥', '两个人的节奏对不上时，把各自的心意和桥面看清楚。', bridge([
      ['you_heart', '你的期待', '你心里真正想从这段关系里得到什么？'],
      ['you_block', '你的顾虑', '你最怕说出口之后会发生什么？'],
      ['you_step', '你的行动', '你愿意主动做的一小步是什么？'],
      ['bridge', '你们之间', '现在连接你们的，是什么？'],
      ['them_heart', '对方的心', '对方最想让你理解的是什么？'],
      ['them_block', '对方的顾虑', '对方可能在防备哪一件事？'],
      ['them_step', '对方的动作', '对方最近能回应你的方式是什么？'],
    ]), {
      category: ['爱情'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['you_heart', 'you_block', 'you_step'], note: '你自己的三张从心的期待读到行动落脚。' },
        { ids: ['them_heart', 'them_block', 'them_step'], note: '对方的三张也照同样顺序读，再看中间的桥。' },
        { ids: ['you_step', 'bridge', 'them_step'], note: '两边的动作和中间的联结要放在一起判断。' },
      ],
      aliases: ['双人桥', '关系之桥'],
      origin: '通行',
    }),
    spread('love_cross', '关系十字', '想看清一段关系里双方各带来了什么。', crossFive([
      ['bond', '关系现状', '这段关系此刻最真实的温度是什么？'],
      ['yours', '你带来的', '你正在往这段关系里放进什么？'],
      ['theirs', '对方带来的', '对方正在把什么带进这段关系？'],
      ['past', '过去影响', '哪些旧经验还在影响你们相处？'],
      ['next', '下一步', '你们下一次好好说话，可以从哪里开口？'],
    ]), {
      category: ['爱情', '选择'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['bond', 'yours', 'theirs'], note: '关系现状放在中间，两边分别是两个人带来的东西。' },
        { ids: ['past', 'next'], note: '旧经验解释现在的卡点，下一步要避开老路。' },
      ],
      aliases: ['爱情十字'],
      origin: '通行',
    }),
    spread('two_hearts', '双心四张', '刚开始在意一个人，想知道彼此需要什么。', row([
      ['your_need', '你的需要', '你希望对方怎样靠近你？'],
      ['their_need', '对方的需要', '对方希望你怎样回应？'],
      ['shared', '共同点', '你们已经自然合拍的地方在哪里？'],
      ['next', '约好一件事', '下一次见面或聊天，可以约什么？'],
    ]), {
      category: ['爱情'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['your_need', 'their_need'], note: '两边的需要在同一张桌上对照，不必急着分谁对谁错。' },
        { ids: ['shared', 'next'], note: '从已经合拍的地方出发，约一件具体的小事。' },
      ],
      aliases: ['双人四张', '两颗心'],
      origin: '通行',
    }),
    spread('relationship_growth', '关系成长', '关系稳定下来后，想看看还能怎么继续长。', grid([
      ['trust', '信任', '这段关系里，信任是怎么一点点攒起来的？'],
      ['friction', '摩擦', '哪一种差异最容易让你们起争执？'],
      ['repair', '修复', '吵完之后，什么动作能让你们回来？'],
      ['boundary', '边界', '哪条边界说清楚反而更能靠近？'],
      ['shared_goal', '共同目标', '你们下一步想一起完成什么？'],
      ['next_step', '下一步', '为了这个目标，最近能先做哪一件事？'],
    ], 3), {
      category: ['爱情', '自我'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['trust', 'friction', 'repair'], note: '从上左到下左读信任、摩擦和修复，看关系怎么兜住彼此。' },
        { ids: ['boundary', 'shared_goal', 'next_step'], note: '边界和目标一起定，下一步才不会落空。' },
      ],
      aliases: ['关系成长六张'],
      origin: '通行',
    }),
    spread('friendship', '友情牌阵', '想理清一段朋友关系里的距离和边界。', row([
      ['shared', '相处底色', '你们在一起最舒服的部分是什么？'],
      ['support', '支持', '最近你或对方最需要的一句支持是什么？'],
      ['boundary', '边界', '哪件事需要提前说清楚，免得互相误会？'],
      ['next', '下次见面', '下次联系，可以主动分享哪件小事？'],
    ]), {
      category: ['日常', '自我'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['shared', 'support'], note: '先看相处底色，再看支持从哪里递过去。' },
        { ids: ['boundary', 'next'], note: '边界说清楚后，下次见面才轻松。' },
      ],
      aliases: ['朋友四张'],
      origin: '通行',
    }),

    // Career and study spreads.
    spread('career_path', '事业路径', '想看清当下的工作位置和接下来能走的路。', row([
      ['current', '现在', '你现在在工作中最真实的处境是什么？'],
      ['skill', '能借的力', '哪项本事或经验正等着被用出来？'],
      ['obstacle', '卡点', '什么让你迟迟没有往前动？'],
      ['chance', '机会', '哪个方向值得先试探一下？'],
      ['next', '下一步', '这一周可以怎样迈出一小步？'],
    ]), {
      category: ['事业', '未来'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['current', 'skill', 'obstacle'], note: '先看现状和手里的牌，再看哪里卡住。' },
        { ids: ['chance', 'next'], note: '机会要靠下一步去验证，不要只停在想象里。' },
      ],
      aliases: ['职业路径', '事业五张'],
      origin: '通行',
    }),
    spread('career_cross', '事业十字', '工作里遇到拉扯，想分清内部和外部的影响。', crossFive([
      ['core', '工作核心', '工作上现在最需要你正面处理的是什么？'],
      ['pressure', '上方压力', '哪股要求或期待压得最紧？'],
      ['foundation', '脚下根基', '你手里真正稳的东西是什么？'],
      ['past', '近期变化', '最近哪件事改变了你的工作节奏？'],
      ['next', '下一步', '接下来哪件事最值得优先安排？'],
    ]), {
      category: ['事业', '选择'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['core', 'pressure'], note: '核心工作问题和上方压力一起看，别把两者混成一件。' },
        { ids: ['foundation', 'past', 'next'], note: '根基托着你，近期变化解释现在，下一步要接得住。' },
      ],
      aliases: ['工作十字'],
      origin: '通行',
    }),
    spread('work_environment', '职场环境', '想看看团队和规则怎样影响你的发挥。', grid([
      ['role', '你的角色', '你在团队里实际承担的是什么？'],
      ['team', '身边同事', '同事之间现在的气氛更像什么？'],
      ['rule', '明规则', '哪条流程或规则最影响你的日常？'],
      ['resource', '可用资源', '哪里还有没被用起来的支持？'],
      ['risk', '潜在风险', '哪件小事拖着不处理会变成麻烦？'],
      ['move', '可做的动作', '最近能先调整哪一处合作方式？'],
    ], 3), {
      category: ['事业', '日常'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['role', 'team', 'rule'], note: '角色、同事和规则放在一排，先看环境怎么托住或限制你。' },
        { ids: ['resource', 'risk', 'move'], note: '资源和风险一起看，才知道动作往哪里落。' },
      ],
      aliases: ['职场六张'],
      origin: '通行',
    }),
    spread('career_review', '事业复盘', '一个项目或阶段结束后，想认真复盘一遍。', grid([
      ['win', '做得好的', '这次哪一步其实做得很漂亮？'],
      ['drain', '最耗人的', '哪一段最耗精力，值不值得再来一次？'],
      ['skill', '留下的本事', '这次又学会了什么可带走的能力？'],
      ['feedback', '外界反馈', '别人给的哪种反馈最该听进去？'],
      ['lesson', '教训', '下次重来，最先要改哪一点？'],
      ['next', '下一步', '接下来想把哪件事接上？'],
    ], 3), {
      category: ['事业', '自我'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['win', 'drain'], note: '先看添力和耗力的事，确认这段经历的真实成本。' },
        { ids: ['skill', 'lesson', 'next'], note: '把本事和教训收好，再决定下一步接什么。' },
      ],
      aliases: ['工作复盘'],
      origin: '通行',
    }),
    spread('team_roles', '团队角色', '想看看一个小组里每个人擅长站哪个位置。', pentagram([
      ['lead', '发起者', '谁最适合把事情开头？'],
      ['plan', '规划者', '哪一步需要先把路线画清楚？'],
      ['build', '执行者', '谁最适合把细节一项项落地？'],
      ['challenge', '质疑者', '哪个问题值得有人当面提出？'],
      ['glue', '协调者', '谁能把分歧重新拢到一处？'],
    ]), {
      category: ['事业'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['lead', 'plan'], note: '发起和规划要接得上，不然只剩想法。' },
        { ids: ['build', 'challenge', 'glue'], note: '执行、质疑和协调一起看，团队才走得稳。' },
      ],
      aliases: ['团队五角'],
      origin: '通行',
    }),
    spread('interview_prep', '面试准备', '面试前想把自我介绍和想问的问题理顺。', row([
      ['strength', '拿得出手的', '哪段经历最能说明你的能力？'],
      ['gap', '需要补的', '对方可能会追问哪一处空白？'],
      ['story', '怎么讲', '把哪件小事讲成一段完整的故事？'],
      ['ask', '我想问的', '面试最后，你最想问清哪件事？'],
    ]), {
      category: ['事业', '选择'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['strength', 'gap'], note: '优势和空白放在一起，准备回答时心里才有底。' },
        { ids: ['story', 'ask'], note: '故事负责展示你，提问负责看清对方。' },
      ],
      aliases: ['面试四张'],
      origin: '通行',
    }),
    spread('study_path', '学习路径', '想把一门新技能学下去，先安排路线。', row([
      ['goal', '目标', '学成之后，你最想能做成哪件具体的事？'],
      ['method', '方法', '哪种练习方式最容易坚持？'],
      ['obstacle', '拦路虎', '什么最容易让你学到一半停掉？'],
      ['checkpoint', '检查点', '什么时候用什么方式检验自己学会了？'],
    ]), {
      category: ['学业', '未来'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['goal', 'method'], note: '目标决定方法，先选能走到目标的那一种。' },
        { ids: ['obstacle', 'checkpoint'], note: '提前想到拦路虎，再用检查点确认没走偏。' },
      ],
      aliases: ['学习四张'],
      origin: '通行',
    }),
    spread('exam_prep', '考试准备', '考试临近，想看清复习重点和心态。', crossFive([
      ['core', '复习核心', '现在最该集中攻的是哪一块？'],
      ['pressure', '压力', '哪股焦虑最容易打断你的复习？'],
      ['foundation', '已掌握的', '哪些底子其实已经够用了？'],
      ['habit', '复习习惯', '哪种复习节奏最适合这段时间？'],
      ['action', '考前行动', '接下来一周先做哪件具体的事？'],
    ]), {
      category: ['学业'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['core', 'foundation'], note: '核心考点和已掌握的部分要对照，别把底子也推翻重来。' },
        { ids: ['pressure', 'habit', 'action'], note: '先安顿压力，再定节奏和具体动作。' },
      ],
      aliases: ['考试十字'],
      origin: '通行',
    }),
    spread('learning_focus', '学习焦点', '坐不住的时候，用三张牌找回今天的重点。', triangle([
      ['focus', '今天学什么', '今天先弄懂哪一个概念就够了？'],
      ['distraction', '分心源', '哪件事最容易把你从桌前拉走？'],
      ['practice', '动手练', '看完之后，马上可以做哪一道练习？'],
    ]), {
      category: ['学业', '自我'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['focus', 'distraction'], note: '先确定今天只攻一个点，再认出分心的来源。' },
        { ids: ['focus', 'practice'], note: '学完就练，练习要围绕今天那个重点。' },
      ],
      aliases: ['学习三张'],
      origin: '通行',
    }),
    spread('study_week', '学习周计划', '想把一周的学习安排铺开，避免前松后紧。', grid([
      ['mon', '周一', '这周开头先打开哪本书或哪一页？'],
      ['tue', '周二', '哪一项练习适合放在今天？'],
      ['wed', '周三', '周中最需要防止哪种拖延？'],
      ['thu', '周四', '哪里需要回头复习一次？'],
      ['fri', '周五', '这一周学到了什么可以讲给别人听？'],
      ['sat', '周六', '周末哪段时间最适合整块学习？'],
      ['sun', '周日', '下周开始前，最该整理什么？'],
    ], 4), {
      category: ['学业', '日常'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['mon', 'tue', 'wed', 'thu'], note: '前四天连着看，检查学习节奏有没有越拖越散。' },
        { ids: ['fri', 'sat', 'sun'], note: '后三天看输出、整块时间和收尾。' },
      ],
      aliases: ['学习七日'],
      origin: '通行',
    }),
    spread('study_review', '学习复盘', '学完一章或一门课后，把收获和卡点收一收。', row([
      ['learned', '学会的', '这次真正弄懂了什么？'],
      ['stuck', '还卡的', '哪一个地方还没想通？'],
      ['method', '好用的方法', '哪种学习方式对你最省力？'],
      ['next', '下一次', '下次学新内容前，先做哪一步准备？'],
    ]), {
      category: ['学业', '自我'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['learned', 'stuck'], note: '会和不会放在一起，复盘才不会只剩自我评价。' },
        { ids: ['method', 'next'], note: '把好用的方法带到下一次。' },
      ],
      aliases: ['学习复盘四张'],
      origin: '通行',
    }),

    // Money and practical choices.
    spread('money_mirror', '金钱镜', '想弄清自己和钱相处时的习惯和担心。', row([
      ['belief', '旧观念', '你从小听到的哪句关于钱的话还在影响你？'],
      ['habit', '花钱习惯', '哪一种消费最容易让你事后后悔？'],
      ['fear', '担心', '谈到钱时，你最怕发生什么？'],
      ['next', '小调整', '这个月能试哪一个更安心的用钱习惯？'],
    ]), {
      category: ['财运', '自我'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['belief', 'habit'], note: '旧观念常常藏在花钱习惯里，两张一起对照。' },
        { ids: ['fear', 'next'], note: '看见担心之后，再选一个能让自己更安心的小调整。' },
      ],
      aliases: ['金钱关系四张'],
      origin: '通行',
    }),
    spread('money_tree', '财务树', '想把收入、支出和存钱目标一起摆在眼前。', grid([
      ['income', '收入来源', '现在主要靠什么进账，稳定程度如何？'],
      ['spend', '固定支出', '哪一笔固定支出最值得重新检查？'],
      ['want', '想要支出', '哪一种想要的东西最常让你掏钱？'],
      ['buffer', '缓冲', '手边留多少备用金才会让你安心？'],
      ['goal', '储蓄目标', '接下来最想为哪件具体的事存钱？'],
      ['step', '下一步', '这个月能先做哪一个用钱动作？'],
    ], 3), {
      category: ['财运', '事业'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['income', 'spend', 'want'], note: '收入、固定支出和想要支出一起看，才知道钱流去了哪里。' },
        { ids: ['buffer', 'goal', 'step'], note: '缓冲和储蓄目标决定下一步怎么落。' },
      ],
      aliases: ['财务树六张'],
      origin: '通行',
    }),
    spread('spending_check', '消费检查', '面对一件想买的东西，先停一下问四张牌。', row([
      ['trigger', '为什么想买', '这一刻真正推动你下单的是什么？'],
      ['value', '值不值', '买回来之后，最常用的场景是什么？'],
      ['cost', '代价', '除了价钱，它还会占用你什么？'],
      ['pause', '再等等', '如果先放三天，你还会想要吗？'],
    ]), {
      category: ['财运', '日常'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['trigger', 'value'], note: '先看冲动从哪里来，再判断实际使用价值。' },
        { ids: ['cost', 'pause'], note: '把代价和等待放在一起，帮自己留出反悔空间。' },
      ],
      aliases: ['消费四问'],
      origin: '通行',
    }),
    spread('abundance_path', '丰盛路径', '想把目光从紧盯缺口，转到手上已有的资源。', row([
      ['current', '现在手里', '你已经拥有的哪些东西常被自己忽略？'],
      ['resource', '还能借的', '身边有谁或什么资源可以借力？'],
      ['block', '卡住的地方', '什么信念让你不敢往前伸手？'],
      ['opening', '开口', '哪一条路正悄悄露出缝隙？'],
      ['step', '下一步', '这周能做哪件小事，把机会接住一点？'],
    ]), {
      category: ['财运', '未来'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['current', 'resource'], note: '先盘点已有的和能借的，别只盯着缺的那一块。' },
        { ids: ['block', 'opening', 'step'], note: '卡点、开口和动作连起来看，才知道从哪里开始。' },
      ],
      aliases: ['丰盛五张'],
      origin: '通行',
    }),
    spread('budget_cross', '收支十字', '月底对账时，想把收支的平衡和压力看清楚。', crossFive([
      ['balance', '收支平衡', '这个月的钱整体是怎么进出的？'],
      ['pressure', '上方压力', '哪一笔支出或期待最让你紧张？'],
      ['habit', '习惯根基', '哪一种花钱或省钱习惯在底下起作用？'],
      ['past', '近期变化', '最近发生了什么改变了你的预算？'],
      ['adjust', '下一步调整', '下个月先改哪一处最容易执行？'],
    ]), {
      category: ['财运', '选择'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['balance', 'pressure'], note: '平衡和压力一起看，先找出最紧的那一环。' },
        { ids: ['habit', 'past', 'adjust'], note: '习惯和近期变化解释现状，调整要从能执行的地方开始。' },
      ],
      aliases: ['收支十字'],
      origin: '通行',
    }),

    // Decision spreads.
    spread('three_options', '三选一', '眼前有三条路，想先把各自的底色看一遍。', row([
      ['a', '选择甲', '走甲这条，最先遇到的是什么？'],
      ['b', '选择乙', '走乙这条，最先遇到的是什么？'],
      ['c', '选择丙', '走丙这条，最先遇到的是什么？'],
      ['advice', '先看什么', '比较三条路时，最该先弄明白哪一件事？'],
    ]), {
      category: ['选择', '未来'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['a', 'b', 'c'], note: '三条路平铺着看，先比差异，不要急着定输赢。' },
        { ids: ['a', 'b', 'c', 'advice'], note: '最后一张用来提醒你该按什么标准比较。' },
      ],
      aliases: ['三选一牌阵', '三岔口'],
      origin: '通行',
    }),
    spread('pros_cons', '利弊牌阵', '两个选项来回摇摆时，把两边的好处和代价摆开。', prosConsLayout([
      ['a_pros', '甲的好处', '选甲能立刻得到什么？'],
      ['a_cons', '甲的代价', '选甲最可能失去或承担什么？'],
      ['b_pros', '乙的好处', '选乙能立刻得到什么？'],
      ['b_cons', '乙的代价', '选乙最可能失去或承担什么？'],
      ['advice', '提醒', '比较到最后，哪一条标准对你最重要？'],
    ]), {
      category: ['选择'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['a_pros', 'a_cons'], note: '甲的利与弊上下对读，别只看吸引你的那一面。' },
        { ids: ['b_pros', 'b_cons'], note: '乙也照同样方式看，再和甲并列比较。' },
        { ids: ['a_cons', 'b_cons', 'advice'], note: '两边的代价和提醒牌一起看，帮你定比较标准。' },
      ],
      aliases: ['利弊分析', '优缺点牌阵'],
      origin: '通行',
    }),
    spread('decision_compass', '选择罗盘', '犹豫时，想把选择里真正在乎的价值找出来。', crossFive([
      ['core', '核心', '做这个决定时，你最不想违背的是什么？'],
      ['important', '眼下重要', '现在最急的那件事真的最重要吗？'],
      ['cost', '代价', '你愿意为这个选择付出的代价是什么？'],
      ['delay', '拖延', '继续不决定，会悄悄替你选哪条路？'],
      ['next', '下一步', '接下来能先做哪一个可回头的小决定？'],
    ]), {
      category: ['选择', '自我'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['core', 'important'], note: '把核心价值和眼下的急事放在一起，确认自己没被催着走。' },
        { ids: ['cost', 'delay', 'next'], note: '代价和拖延都是真实成本，下一步要小到可以回头。' },
      ],
      aliases: ['选择五问'],
      origin: '通行',
    }),
    spread('yes_no', '是非三张', '想给一个要不要做的问题，留出两边都看看的空间。', triangle([
      ['yes_case', '如果选是', '答应下来之后，最需要先看见什么？'],
      ['no_case', '如果选否', '拒绝之后，你会保住什么或错过什么？'],
      ['pause', '先问清楚', '做决定以前，还缺哪一条关键信息？'],
    ]), {
      category: ['选择', '日常'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['yes_case', 'no_case'], note: '两边都看一遍，才不会被当下情绪推着选。' },
        { ids: ['yes_case', 'no_case', 'pause'], note: '第三张是提醒你补哪块信息，不是替你拍板。' },
      ],
      aliases: ['是非牌阵', 'Yes or No'],
      origin: '通行',
    }),

    // Self-reflection spreads.
    spread('self_mirror', '自我镜', '想听听自己最近呈现出来的样子和心里的样子。', row([
      ['outside', '别人看到的', '别人最近最容易注意到你的哪一面？'],
      ['inside', '自己知道的', '只有你自己清楚的状态是什么？'],
      ['strength', '底气', '什么让你在难的时候还能站住？'],
      ['blind', '盲点', '哪件事你一直不太愿意承认？'],
    ]), {
      category: ['自我'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['outside', 'inside'], note: '外面的样子和里面的感受对照着读，差距往往就是线索。' },
        { ids: ['strength', 'blind'], note: '底气和盲点一起看，才知道哪里能站稳、哪里要留意。' },
      ],
      aliases: ['自我四镜'],
      origin: '通行',
    }),
    spread('shadow', '阴影牌阵', '某个反应总反复出现，想看看背后藏着什么。', crossFive([
      ['core', '反复的题', '最近总撞上的同一种难受是什么？'],
      ['hidden', '藏起来的', '你不太想承认的那一面是什么？'],
      ['trigger', '触发点', '别人做什么最容易让你立刻起反应？'],
      ['root', '根源', '这个反应最早可能从哪里学来？'],
      ['integrate', '收回来的动作', '下一次反应来时，可以怎样先停一拍？'],
    ]), {
      category: ['自我'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['core', 'hidden', 'trigger'], note: '把反复的题、藏起来的部分和触发点连起来看。' },
        { ids: ['root', 'integrate'], note: '根源帮你理解，最后的动作只要求先停一拍。' },
      ],
      aliases: ['阴影五张'],
      origin: '通行',
    }),
    spread('chakra', '脉轮七张', '想从脚下往上，看看七个位置哪里最堵或最亮。', upward([
      ['root', '海底轮', '什么让你觉得脚下不稳或不安心？'],
      ['sacral', '生殖轮', '最近哪种感受或创意被压住了？'],
      ['solar', '太阳神经丛', '哪件事让你觉得使不上劲？'],
      ['heart', '心轮', '你现在最想给出或收到的关心是什么？'],
      ['throat', '喉轮', '哪句真话你一直没说出口？'],
      ['third_eye', '眉心轮', '你心里其实已经看见什么，却还在犹豫？'],
      ['crown', '顶轮', '什么让你觉得这段日子还有更大的意义？'],
    ]), {
      category: ['自我', '命运'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['root', 'sacral', 'solar'], note: '下三轮先看安全感和行动力，从脚下往上读。' },
        { ids: ['heart', 'throat'], note: '心轮和喉轮一起看，感受和表达卡在哪一层。' },
        { ids: ['third_eye', 'crown'], note: '上两轮看洞察和方向，不要跳过身体只顾想。' },
      ],
      aliases: ['七脉轮', '脉轮七轮'],
      origin: '通行（对应七个脉轮位置）',
    }),
    spread('inner_child', '内在小孩', '某个旧情绪又冒出来时，想和它好好说句话。', row([
      ['memory', '记得的场景', '最近哪一幕让你突然回到小时候？'],
      ['need', '那时想要的', '当时的你最希望有人给你什么？'],
      ['fear', '怕的事', '那时候最怕发生什么？'],
      ['comfort', '现在能做的', '今天的你能怎样安抚当时的自己？'],
    ]), {
      category: ['自我'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['memory', 'need'], note: '先回到那个场景，再看当时真正缺的是什么。' },
        { ids: ['fear', 'comfort'], note: '怕的东西说清楚，现在的安抚才不会落空。' },
      ],
      aliases: ['内在小孩四张'],
      origin: '通行',
    }),
    spread('self_growth', '成长路径', '想把最近的变化和下一步的练习连起来。', grid([
      ['now', '现在的我', '这段时间你正在经历怎样的变化？'],
      ['pattern', '老模式', '哪种旧模式还在悄悄重复？'],
      ['strength', '新的力', '你身上哪一点正在长出来？'],
      ['block', '要面对的', '什么让你不敢大步往前走？'],
      ['practice', '练什么', '哪件小事可以天天练？'],
      ['next', '下一步', '这个月最想看到自己做到什么？'],
    ], 3), {
      category: ['自我', '未来'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['now', 'pattern', 'strength'], note: '现状、旧模式和长处一起看，成长才有支点。' },
        { ids: ['block', 'practice', 'next'], note: '面对阻力，用日常练习把下一步慢慢托起来。' },
      ],
      aliases: ['成长六张'],
      origin: '通行',
    }),
    spread('strengths', '天赋五张', '想整理一下自己拿得出手的能力。', pentagram([
      ['core', '核心天赋', '你做起来最自然、最不费劲的能力是什么？'],
      ['learn', '擅长学的', '哪一种学习方式最适合你？'],
      ['express', '擅长说的', '你怎样表达最容易让别人听懂？'],
      ['endure', '撑得住的', '遇到困难时，你靠什么稳下来？'],
      ['share', '能分享的', '这项能力可以怎样帮到身边人？'],
    ]), {
      category: ['自我', '事业'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['core', 'learn', 'express'], note: '核心天赋连同学习、表达方式一起看，才像完整的能力组合。' },
        { ids: ['endure', 'share'], note: '撑得住的底气决定你能不能把它分享出去。' },
      ],
      aliases: ['优势五张'],
      origin: '通行',
    }),

    // Future and long-range spreads.
    spread('year_ahead', '年度十二张', '年初或生日前后，想给未来十二个月各留一眼。', grid([
      ['jan', '一月', '一月最想给自己定下什么调子？'],
      ['feb', '二月', '二月哪里需要多一点耐心？'],
      ['mar', '三月', '三月适合主动开头的事是什么？'],
      ['apr', '四月', '四月最需要照顾哪段关系？'],
      ['may', '五月', '五月有什么变化值得迎上去？'],
      ['jun', '六月', '六月哪里容易忙乱，需要提前排好？'],
      ['jul', '七月', '七月最想尝试的新东西是什么？'],
      ['aug', '八月', '八月该从哪里给自己充电？'],
      ['sep', '九月', '九月什么旧账适合收尾？'],
      ['oct', '十月', '十月最想抓紧的成果是什么？'],
      ['nov', '十一月', '十一月哪件事需要放慢一点做？'],
      ['dec', '十二月', '十二月回头时，最想感谢自己哪一步？'],
    ], 3), {
      category: ['未来', '命运'],
      level: '复杂',
      featured: false,
      links: [
        { ids: ['jan', 'feb', 'mar'], note: '第一季度连着看，先从年初的调子读到春天的起步。' },
        { ids: ['apr', 'may', 'jun'], note: '第二季度看关系、变化和忙乱怎么接在一起。' },
        { ids: ['jul', 'aug', 'sep'], note: '第三季度看尝试、充电和收尾。' },
        { ids: ['oct', 'nov', 'dec'], note: '第四季度看成果、放慢和年末回望。' },
      ],
      aliases: ['年运十二张', '年度牌阵'],
      origin: '通行（每月一张的十二张年度牌阵）',
    }),
    spread('future_path', '未来路径', '想看看一件计划会怎么起步、转弯和抵达。', row([
      ['start', '起点', '这件事现在真实站在哪里？'],
      ['turn', '转弯', '中途最可能遇到什么变化？'],
      ['resource', '资源', '路上可以靠什么撑过去？'],
      ['obstacle', '阻力', '哪一步最容易拖住你？'],
      ['arrival', '抵达', '走到最后，你希望留下什么？'],
    ]), {
      category: ['未来', '选择'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['start', 'turn'], note: '起点和转弯连起来看，别把路线想成直线。' },
        { ids: ['resource', 'obstacle', 'arrival'], note: '资源和阻力决定能不能走到最后的抵达。' },
      ],
      aliases: ['未来五步'],
      origin: '通行',
    }),
    spread('three_month', '季度展望', '想给未来三个月画一个粗略的路线。', grid([
      ['m1', '第一个月', '第一个月最需要先落稳什么？'],
      ['m2', '第二个月', '第二个月会推进到哪一步？'],
      ['m3', '第三个月', '第三个月最想看到什么变化？'],
      ['theme', '季度主题', '这三个月反复出现的主题是什么？'],
      ['chance', '机会', '哪次机会值得提前留位置？'],
      ['watch', '提醒', '哪件事最容易在忙起来时被忽略？'],
    ], 3), {
      category: ['未来'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['m1', 'm2', 'm3'], note: '按月份顺序看，三个月是一条连续的路。' },
        { ids: ['theme', 'chance', 'watch'], note: '主题、机会和提醒一起看，帮季度定重点。' },
      ],
      aliases: ['三个月展望'],
      origin: '通行',
    }),
    spread('next_steps', '前方路标', '有点迷茫时，只问四件接下来用得上的事。', row([
      ['where', '站在哪', '你现在真正所在的位置是什么？'],
      ['what', '做什么', '眼前最小的一步是什么？'],
      ['who', '问谁', '这件事可以找谁聊一聊？'],
      ['when', '何时动', '哪一天之前做最合适？'],
    ]), {
      category: ['未来', '日常'],
      level: '入门',
      featured: false,
      links: [
        { ids: ['where', 'what'], note: '先认清站位，再决定动作，方向才不会飘。' },
        { ids: ['who', 'when'], note: '找谁和何时动一起看，把下一步落到现实里。' },
      ],
      aliases: ['路标四张'],
      origin: '通行',
    }),
    spread('tree_of_life', '生命之树', '想把生活里不同的层面放到一张图上看。', treeTen([
      ['kether', '王冠', '你最想靠近的源头是什么？'],
      ['chokmah', '智慧', '哪份灵感正在心里发芽？'],
      ['binah', '理解', '什么需要你慢慢想明白？'],
      ['chesed', '慈悲', '哪里需要多一点宽容？'],
      ['geburah', '严厉', '哪里该立起清楚的边界？'],
      ['tiphareth', '美', '什么让你觉得生活正在回到中心？'],
      ['netzach', '胜利', '哪股热情值得继续投入？'],
      ['hod', '荣耀', '哪件琐事其实在打磨你？'],
      ['yesod', '基础', '什么在底下托住你每天的选择？'],
      ['malkuth', '王国', '最后会落到哪一个实在的结果上？'],
    ]), {
      category: ['命运', '自我'],
      level: '复杂',
      featured: false,
      links: [
        { ids: ['kether', 'chokmah', 'binah'], note: '最上面三张看方向和灵感，先不急着落到具体做法。' },
        { ids: ['chesed', 'geburah', 'tiphareth'], note: '中间三张看宽容、边界和重新找到中心。' },
        { ids: ['netzach', 'hod', 'yesod'], note: '下面三张看热情、日常和基础怎么配合。' },
        { ids: ['tiphareth', 'yesod', 'malkuth'], note: '沿中轴往下看，最后确认结果落在哪。' },
      ],
      aliases: ['生命树十张', 'Tree of Life'],
      origin: '通行（卡巴拉生命之树十源质排列）',
    }),
    spread('astrology', '占星十二宫', '想按十二个生活领域把近况全面扫一遍。', zodiac([
      ['house1', '第一宫 · 自己', '你最近最想怎样介绍自己？'],
      ['house2', '第二宫 · 资源', '你手里最踏实的资源是什么？'],
      ['house3', '第三宫 · 沟通', '哪一种表达最近最常出现？'],
      ['house4', '第四宫 · 家', '家或熟悉的地方给你什么感觉？'],
      ['house5', '第五宫 · 创造', '什么让你玩起来最投入？'],
      ['house6', '第六宫 · 日常', '每天的作息哪里最需要调整？'],
      ['house7', '第七宫 · 关系', '一对一的相处里最常出现什么主题？'],
      ['house8', '第八宫 · 共享', '哪些共享的界限需要说清楚？'],
      ['house9', '第九宫 · 远行', '哪次学习或远行让你心动？'],
      ['house10', '第十宫 · 事业', '你希望别人怎样记住你的工作？'],
      ['house11', '第十一宫 · 朋友', '社群或朋友最近带给你什么？'],
      ['house12', '第十二宫 · 内在', '独处时最先浮上来的感受是什么？'],
    ]), {
      category: ['命运', '未来'],
      level: '复杂',
      featured: false,
      links: [
        { ids: ['house1', 'house4', 'house7', 'house10'], note: '四个轴点先看：自我、家、关系和事业的大框架。' },
        { ids: ['house2', 'house5', 'house8', 'house11'], note: '资源、创造、共享和朋友的线一起看。' },
        { ids: ['house3', 'house6', 'house9', 'house12'], note: '沟通、日常、远行和内在的线一起看。' },
      ],
      aliases: ['十二宫牌阵', '占星十二宫位'],
      origin: '通行（对应占星十二宫位）',
    }),
    spread('wheel_of_year', '命运之轮', '想按一圈完整的循环看一件事的起落。', wheelEight([
      ['cycle', '当前循环', '这件事现在转到哪一圈了？'],
      ['seed', '种子', '最初埋下的念头是什么？'],
      ['growth', '生长', '什么正在慢慢长起来？'],
      ['turn', '转向', '哪一刻开始换了方向？'],
      ['release', '放下', '这一圈里该松手的是什么？'],
      ['harvest', '收成', '已经拿到手的成果是什么？'],
      ['rest', '休整', '哪里需要停下来补一补？'],
      ['next', '新一圈', '下一圈最想带着什么出发？'],
    ]), {
      category: ['命运', '未来'],
      level: '复杂',
      featured: false,
      links: [
        { ids: ['cycle', 'seed', 'growth', 'turn'], note: '从顶上顺时针读前四张，看循环怎么从种子转到转向。' },
        { ids: ['release', 'harvest', 'rest', 'next'], note: '后四张看放下、收成、休整和新一圈的起点。' },
      ],
      aliases: ['年轮牌阵', '八张轮盘'],
      origin: '通行（八张环形牌阵）',
    }),
    spread('life_compass', '人生罗盘', '想停下来看看自己现在正往哪个方向走。', grid([
      ['self', '此刻的我', '你现在最真实的感受是什么？'],
      ['values', '看重的东西', '什么原则是你不愿意丢的？'],
      ['fear', '害怕的', '什么让你不敢改方向？'],
      ['support', '身边的支撑', '谁或什么在托着你？'],
      ['lesson', '学到的', '过去这一年教会了你什么？'],
      ['direction', '想去的方向', '接下来最想靠近哪一种生活？'],
      ['next', '迈出一步', '近期能做哪一个小动作试航？'],
    ], 4), {
      category: ['命运', '自我'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['self', 'values', 'fear'], note: '先看此刻的自己、看重的东西和害怕的东西。' },
        { ids: ['support', 'lesson', 'direction', 'next'], note: '把支撑、经验、方向和下一步连起来。' },
      ],
      aliases: ['人生七问'],
      origin: '通行',
    }),
    spread('turning_point', '转折点', '刚好站在岔口上，想看看是什么把你推到这里。', crossFive([
      ['core', '转折核心', '这次转折真正改变的是什么？'],
      ['before', '之前', '你原来一直在维持怎样的状态？'],
      ['push', '推力', '什么把你从原来的位置推了出来？'],
      ['choice', '要选的', '现在最关键的选择是什么？'],
      ['after', '之后', '转过去以后，最先要适应什么？'],
    ]), {
      category: ['命运', '未来'],
      level: '进阶',
      featured: false,
      links: [
        { ids: ['before', 'push', 'core'], note: '先看之前的状态和推力，再看转折的核心。' },
        { ids: ['choice', 'after'], note: '选择决定转折的落点，也决定接下来要适应什么。' },
      ],
      aliases: ['转折五张'],
      origin: '通行',
    }),
  ];

  const root = typeof window === 'undefined' ? globalThis : window;
  Object.assign(root.TarotEngine ??= {}, {
    SPREADS: Object.freeze(SPREADS),
    SPREAD_CATEGORIES: Object.freeze(['日常', '爱情', '事业', '学业', '财运', '选择', '自我', '未来', '命运']),
    SPREAD_LEVELS: Object.freeze(['入门', '进阶', '复杂']),
  });
})();
