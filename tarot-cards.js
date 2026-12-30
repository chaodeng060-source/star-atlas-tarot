/*
 * Spread order and suit themes adapted from tarot-skill references/spreads.md
 * and references/cards.md. The short readings below are written for this room.
 *
 * MIT License
 * Copyright (c) 2026 tarot-skill contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
(() => {
  'use strict';

  const CARDS = [];
  const majorNumbers = '0 I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI'.split(' ');
  function card(name, nameEn, number, suit, [up, down, line]) {
    CARDS.push(Object.freeze({
      id: CARDS.length, name, nameEn, arcana: suit ? 'minor' : 'major',
      suit: suit || 'major', number: suit ? String(number) : majorNumbers[number],
      upright: Object.freeze(up.split(' ')), reversed: Object.freeze(down.split(' ')), line,
    }));
  }

  // The index is the face ID. RWS places Strength at VIII and Justice at XI.
  [
    ['愚人', 'The Fool', '启程 好奇', '冒失 犹豫', '轻装上路前，低头看一眼脚下。'],
    ['魔术师', 'The Magician', '创造 专注', '虚张 浪费', '桌上的工具已经够你开始了。'],
    ['女祭司', 'The High Priestess', '直觉 静观', '隐瞒 疏离', '有个答案，安静下来才能听清。'],
    ['皇后', 'The Empress', '滋养 丰盛', '耗竭 包办', '照料这座花园的人也需要歇一歇。'],
    ['皇帝', 'The Emperor', '秩序 担当', '僵化 控制', '边界清楚，脚下才站得稳。'],
    ['教皇', 'The Hierophant', '传统 求教', '盲从 质疑', '听听前人的经验，再决定哪些适合你。'],
    ['恋人', 'The Lovers', '契合 选择', '分歧 动摇', '说出你真正愿意共同承担的事。'],
    ['战车', 'The Chariot', '决心 驾驭', '失控 分心', '两股劲儿得往同一个方向使。'],
    ['力量', 'Strength', '勇气 温柔', '自疑 急躁', '手掌放轻，也能安抚一头狮子。'],
    ['隐士', 'The Hermit', '独处 探寻', '封闭 迷惘', '灯照得到下一步，就先走这一步。'],
    ['命运之轮', 'Wheel of Fortune', '转机 循环', '反复 抗拒', '轮子转动时，看看手里还能握住什么。'],
    ['正义', 'Justice', '公正 因果', '偏见 推诿', '把双方的事实放到同一杆秤上。'],
    ['倒吊人', 'The Hanged Man', '暂停 换位', '拖延 徒劳', '换个角度，原本的死结也许会松开。'],
    ['死神', 'Death', '结束 蜕变', '留恋 停滞', '给已经走完的那一段好好道别。'],
    ['节制', 'Temperance', '调和 耐心', '失衡 过量', '一点点倒，试出合适的分量。'],
    ['恶魔', 'The Devil', '欲望 束缚', '松绑 觉察', '看看那条链子，哪一环已经松了？'],
    ['高塔', 'The Tower', '突变 揭露', '回避 余震', '震动过后，先找一处稳当的落脚点。'],
    ['星星', 'The Star', '希望 修复', '失望 枯竭', '给明天留一点水，也留一点盼头。'],
    ['月亮', 'The Moon', '未知 潜意识', '澄清 不安', '雾里看见的轮廓，等天亮再确认。'],
    ['太阳', 'The Sun', '喜悦 明朗', '逞强 暂缓', '有件值得高兴的事，可以大方说出来。'],
    ['审判', 'Judgement', '觉醒 回应', '自责 逃避', '再听一次那声召唤，这回你想怎样回答？'],
    ['世界', 'The World', '圆满 整合', '未竟 缺口', '回头看看，你已经走了整整一圈。'],
  ].forEach(([name, en, ...reading], n) => card(name, en, n, null, reading));

  const ranks = ['王牌', '二', '三', '四', '五', '六', '七', '八', '九', '十', '侍从', '骑士', '王后', '国王'];
  const ranksEn = ['Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Page', 'Knight', 'Queen', 'King'];
  function minors(suit, name, readings) {
    const en = suit[0].toUpperCase() + suit.slice(1);
    readings.forEach((reading, i) => card(name + ranks[i], ranksEn[i] + ' of ' + en, i + 1, suit, reading));
  }
  minors('wands', '权杖', [
    ['火花 行动', '迟疑 熄火', '趁念头还热，先试一小步。'],
    ['规划 远见', '畏缩 局限', '拿着地图时，别忘了选一个出发日。'],
    ['拓展 远行', '延误 受限', '船已离港，这会儿可以为下一程做准备。'],
    ['欢聚 安顿', '失和 不稳', '给刚刚安顿好的生活办一场小庆祝。'],
    ['切磋 竞争', '内耗 避争', '先听清大家到底在争什么。'],
    ['认可 胜利', '虚荣 失落', '接下掌声，也记得一路帮过你的人。'],
    ['坚守 勇敢', '退让 疲惫', '选出一件最值得守住的事。'],
    ['迅速 消息', '耽搁 仓促', '消息接连飞来，先认准方向。'],
    ['韧性 警觉', '戒备 透支', '靠着杖休息一会儿，也算守住了阵地。'],
    ['责任 重担', '卸担 过劳', '哪一捆可以交给同行的人？'],
    ['探索 热忱', '浮躁 三心二意', '给新点子一次小小的试演。'],
    ['冒险 冲劲', '鲁莽 烦躁', '出发前把要去的地方说清楚。'],
    ['自信 感染力', '嫉妒 胆怯', '让别人看见你喜欢自己这件事。'],
    ['远见 号召', '强势 急进', '带人往前走时，回头看一眼队伍。'],
  ]);
  minors('cups', '圣杯', [
    ['敞开 情意', '压抑 空虚', '杯里刚冒出来的心意，值得好好接住。'],
    ['相遇 互惠', '失衡 隔阂', '两个人都伸手，杯沿才会相碰。'],
    ['友谊 分享', '疏远 过度', '把好消息告诉愿意和你一起笑的人。'],
    ['沉思 倦怠', '回神 接纳', '抬头看看，有人正递来另一只杯子。'],
    ['遗憾 哀伤', '释怀 恢复', '等你准备好，再看看身后还立着的两只杯子。'],
    ['旧日 善意', '执念 成长', '一段旧时光里，什么值得带回今天？'],
    ['想象 选项', '清醒 混乱', '挑一个愿望，问问它需要什么代价。'],
    ['离开 追寻', '徘徊 迟疑', '承认这里已经给不了你想要的东西，也需要勇气。'],
    ['满足 享受', '贪多 空洞', '慢慢享用这份来之不易的满足。'],
    ['归属 和睦', '落差 失和', '想象中的家，今天能先添上哪一笔？'],
    ['敏感 惊喜', '羞怯 幻想', '一条小鱼也能带来意外的灵感。'],
    ['邀请 浪漫', '多变 失约', '让一句动人的话有个具体的约定。'],
    ['共情 倾听', '依赖 敏感', '接住别人的情绪，也给自己留点余地。'],
    ['包容 沉稳', '压抑 摇摆', '浪再高，先让自己的呼吸平稳下来。'],
  ]);
  minors('swords', '宝剑', [
    ['洞察 清晰', '误判 迷惑', '用一句准确的话说出问题。'],
    ['权衡 僵持', '回避 失衡', '取下眼罩，看看还缺哪条消息。'],
    ['心痛 分离', '疗伤 积怨', '伤心这件事，可以慢一点说。'],
    ['休整 静养', '焦躁 过劳', '先放下剑，给脑子一段空白。'],
    ['争执 代价', '和解 余怨', '赢下这一场争论，你愿意付出什么？'],
    ['过渡 远离', '停留 波折', '有些难题可以带到更平静的岸边再解。'],
    ['策略 隐秘', '坦白 露馅', '走捷径之前，看看会遗漏什么。'],
    ['局促 困惑', '松动 自主', '先试一试手边那条绳结有多紧。'],
    ['忧虑 失眠', '缓解 深陷', '把夜里担心的事写下来，留到白天核实。'],
    ['终点 耗尽', '复原 拖延', '最难的一段过去后，给自己一点恢复的时间。'],
    ['好奇 观察', '猜测 口舌', '带着一个好问题去找证据。'],
    ['果断 出击', '冒进 争强', '话出口前，先想清楚要解决什么。'],
    ['明辨 独立', '苛刻 冷淡', '把界限说清楚，也给解释留个位置。'],
    ['理性 裁断', '武断 滥权', '作判断时，让同一条原则也适用于自己。'],
  ]);
  minors('pentacles', '星币', [
    ['机会 落地', '错失 短缺', '手里的这颗种子，适合种在哪里？'],
    ['平衡 变通', '失序 超载', '两件事同时转，试着先放稳一件。'],
    ['协作 手艺', '分歧 敷衍', '把图纸摊开，让每个人都能指出问题。'],
    ['储蓄 稳固', '紧抓 挥霍', '留够安心的份额，再看看手能否松开。'],
    ['匮乏 孤立', '援助 好转', '困难的时候，看看附近哪扇门还亮着灯。'],
    ['互助 公平', '亏欠 不均', '给与收的分量，双方都舒服吗？'],
    ['耕耘 评估', '心急 低效', '等收成的间隙，看看哪块地最值得浇水。'],
    ['练习 专注', '倦怠 粗心', '下一次练习，只打磨一个细节。'],
    ['独立 享用', '依附 透支', '给自己留出享受成果的下午。'],
    ['传承 长久', '纷争 动荡', '想想你愿意留给后来人的东西。'],
    ['求学 务实', '拖沓 分心', '把想学的本领排进今天的日程。'],
    ['耐心 可靠', '停滞 刻板', '找一件明天还愿意重复的小事。'],
    ['照料 安稳', '疏忽 操劳', '先给自己安顿好一顿热饭。'],
    ['富足 经营', '贪心 固执', '把眼前的收获变成能长久使用的资源。'],
  ]);

  function spread(id, name, when, layout) {
    const positions = layout.map(([id, name, hint, x, y, rot = 0]) =>
      Object.freeze({ id, name, hint, x, y, rot }));
    return Object.freeze({ id, name, when, positions: Object.freeze(positions) });
  }

  // Card centres in widths and heights. Only the crossing pair overlaps.
  const SPREADS = [
    spread('single', '单张', '想给今天留一个可以细想的问题时。', [
      ['now', '此刻', '今天最值得你留心的是什么？', 0, 0],
    ]),
    spread('three', '三张', '沿着时间看看一件事的来路和去向。', [
      ['past', '过去', '什么把你带到了这里？', -1.18, 0],
      ['present', '现在', '此刻能做些什么？', 0, 0],
      ['future', '未来', '照这样继续，可能走向哪里？', 1.18, 0],
    ]),
    spread('choice', '二选一', '在两条路之间犹豫时，比较各自的第一步和长远影响。', [
      ['core', '路口', '这个选择里你最在乎什么？', 0, 1.1],
      ['a1', '甲 · 起步', '走第一条路需要付出什么？', -0.78, 0],
      ['b1', '乙 · 起步', '走第二条路需要付出什么？', 0.78, 0],
      ['a2', '甲 · 去向', '第一条路可能带来什么？', -1.26, -1.15],
      ['b2', '乙 · 去向', '第二条路可能带来什么？', 1.26, -1.15],
    ]),
    spread('relationship', '关系', '想弄清两个人的距离，或找个好好说话的切口时。', [
      ['self', '自己', '你希望被怎样对待？', -1.18, 0],
      ['other', '另一人', '哪些心意需要亲口问一问？', 1.18, 0],
      ['bond', '联结', '是什么让你们走到一起？', 0, 0],
      ['shadow', '盲点', '你们容易在哪儿误会彼此？', 0, -1.1],
      ['flow', '下一步', '一次小小的改变可以从哪里开始？', 0, 1.1],
    ]),
    spread('horseshoe', '马蹄', '把一件事的前因、眼下的阻力和能做的事铺开看。', [
      ['far_past', '远因', '事情最早的起点在哪里？', -1.85, -1.16],
      ['near_past', '近因', '最近哪件事改变了局面？', -1.6, -0.06],
      ['present', '当下', '眼前绕不开的是什么？', -1.14, 1.04],
      ['advice', '建议', '现在能试哪一步？', 0, 1.35],
      ['influence', '外力', '谁或什么正在影响你？', 1.14, 1.04],
      ['obstacle', '阻力', '哪一处最容易让你停下来？', 1.6, -0.06],
      ['outcome', '走向', '沿着这条路可能抵达哪里？', 1.85, -1.16],
    ]),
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
    ]),
  ];

  const root = typeof window === 'undefined' ? globalThis : window;
  Object.assign(root.TarotEngine ??= {}, { CARDS: Object.freeze(CARDS), SPREADS: Object.freeze(SPREADS) });
})();
