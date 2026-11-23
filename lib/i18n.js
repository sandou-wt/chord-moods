import { ALL } from "./catalog.js";

const N = ALL.length;
// Only these landing pages get tailored metadata; counts follow the catalogue.
const landingMeta = (m, lang) => {
  if (!["groove", "j-pop"].includes(m.id)) return null;
  const count = ALL.filter((p) => m.kind === "mood" ? p.mood === m.id : p.styles.includes(m.id)).length;
  if (m.id === "groove") return lang === "zh" ? {
    title: `律动和弦进行：${count} 条放克与反拍练习 | ChordMoods`,
    desc: `${count} 条律动与异域和弦进行，钢琴、吉他试听。对比 I–IV–V、放克小七循环与下行和声，学习用切分、休止和贝斯鼓组做出律动。`,
  } : {
    title: `Groovy Chord Progressions: ${count} Loops to Hear & Play | ChordMoods`,
    desc: `Hear ${count} groovy chord progressions on guitar or piano. Compare simple off-beat loops, minor 7 funk vamps and descending harmony, with rhythm tips and chord shapes.`,
  };
  if (m.id === "j-pop") return lang === "zh" ? {
    title: `J-Pop / 动漫和弦进行：王道与 ${count} 条试听 | ChordMoods`,
    desc: `${count} 条 J-Pop 与动漫和弦进行，试听王道 IV–V–iii–vi、下行低音与日系摇滚示例。含钢琴、吉他、换调与写作练习，不只一种循环。`,
  } : {
    title: "J-Pop & Anime Chord Progressions: Royal Road & More | ChordMoods",
    desc: `Play ${count} J-pop and anime chord progressions: Royal Road IV–V–iii–vi, descending bass and a J-rock example. Hear guitar or piano, change keys and compare.`,
  };
  return null;
};

export const T = {
  en: {
    homeTitle: `Chord Progression Chart: ${N} Guitar Chord Progressions | ChordMoods`,
    homeDesc:
      `A chord progression chart sorted by mood and style: ${N} guitar and piano chord progressions, from sad and lo-fi to jazz and rock. Hear each one, see the chord shapes, switch keys.`,
    h1: "Chord Progression Chart by Mood",
    heroSub: "Tap ▶ to hear it. Every chord wears a color.",
    heroPills: [`${N} progressions`, "real piano + guitar", "any key"],
    pickMood: "Pick a mood",
    all: "All",
    stylesLabel: "Styles",
    browseStyles: "Browse styles",
    filterStyle: "Filter by style",
    otherStyles: "More styles",
    details: "Details",
    seeStylePage: (n) => `See all ${n} in this style →`,
    colors: "Chord colors",
    colorsSub: "Same color = same job in the key",
    qualityMarks: "Quality marks",
    qualityMarksSub: "A 7th or sus adds a second word",
    seeAll: (n) => `See all ${n} →`,
    key: "Key",
    style: "Sound",
    styles: { fingerpick: "Pick", pop: "Strum", ballad: "Ballad" },
    stylesBy: {
      guitar: { fingerpick: "Arpeggio", pop: "Strum", ballad: "Funk" },
      keys: { fingerpick: "Flow", pop: "Groove", ballad: "Slow" },
    },
    sound: "Sound",
    backing: "Bass & drums",
    loop: "Loop",
    auto: "Mood match",
    autoHint: "each mood picks its own instrument",
    more: "More sounds",
    best: "best for this mood",
    tapChord: "tap a chord for its shape",
    loading: "tuning…",
    play: "Play",
    stop: "Stop",
    close: "Close",
    otherMoods: "More moods",
    moodTitle: (m) => landingMeta(m, "en")?.title || m.en.title || `${m.en.h1}: ${m.count} to Hear & Play | ChordMoods`,
    moodDesc: (m) =>
      landingMeta(m, "en")?.desc || m.en.desc ||
      `${m.count} ${m.en.kw} you can hear on real piano or guitar. Each chord has its own color and fretboard diagram. Switch keys in one tap.`,
    moodSub: (m) => `${m.count} progressions · ${m.en.tagline}`,
    sadTip: "The blue chord (vi) does most of the crying.",
    tipTitle: "Why it feels this way",
    home: "Home",
    faqTitle: (kw) => `Common questions about ${kw}`,
    relatedTitle: "Related progressions",
    whyTitle: "Why it sounds this way",
    progTitle: (name, nums) => `${name}: ${nums} Chord Progression | ChordMoods`,
    progDesc: (name, nums, kw) =>
      `Hear ${name} (${nums}) — a ${kw} you can play on piano or guitar, with chord colors and fretboard diagrams. Switch keys in one tap.`,
    credit: "Sounds:",
    lang: "中文",
  },
  zh: {
    homeTitle: `和弦进行表：${N} 条吉他/钢琴和弦进行，按情绪一键试听 | ChordMoods`,
    homeDesc:
      "可爱的和弦进行速查表，按情绪分类：Lo-fi、元气、伤感、空灵、暗黑……也可以按风格筛选：爵士、日系、民谣、摇滚、氛围等。钢琴、吉他真实采样一键试听，每个和弦都有自己的颜色和指板图，还能一键换调。",
    h1: "按情绪找和弦进行",
    heroSub: "点 ▶ 就能听，每个和弦都有颜色。",
    heroPills: [`${N} 条进行`, "真钢琴 + 吉他", "任意调"],
    pickMood: "选一个心情",
    all: "全部",
    stylesLabel: "风格",
    browseStyles: "风格分类",
    filterStyle: "按风格筛选",
    otherStyles: "其他风格",
    details: "详情",
    seeStylePage: (n) => `查看这个风格全部 ${n} 条 →`,
    colors: "和弦颜色",
    colorsSub: "同一个颜色 = 在调里干同一件事",
    qualityMarks: "质量记号",
    qualityMarksSub: "七和弦或挂留会多一个词",
    seeAll: (n) => `查看全部 ${n} 条 →`,
    key: "调",
    style: "弹法",
    styles: { fingerpick: "指弹", pop: "扫弦", ballad: "分解" },
    stylesBy: {
      guitar: { fingerpick: "和弦琶音", pop: "扫弦", ballad: "放克切分" },
      keys: { fingerpick: "流动", pop: "律动", ballad: "慢板" },
    },
    sound: "音色",
    backing: "贝斯+鼓",
    loop: "循环",
    auto: "跟着心情",
    autoHint: "每种心情自动配最合适的乐器",
    more: "更多音色",
    best: "最适合这个心情",
    tapChord: "点和弦看指板图",
    loading: "调音中…",
    play: "播放",
    stop: "停止",
    close: "关闭",
    otherMoods: "其他心情",
    moodTitle: (m) => landingMeta(m, "zh")?.title || m.zh.title || `${m.zh.h1}：${m.count} 条一键试听 | ChordMoods`,
    moodDesc: (m) =>
      landingMeta(m, "zh")?.desc || `${m.count} 条${m.zh.h1.replace("的和弦进行", "").replace("和弦进行", "")}和弦进行，钢琴/吉他真实采样试听，每个和弦配颜色和吉他指板图，一键换调。`,
    moodSub: (m) => `${m.count} 条 · ${m.zh.tagline}`,
    sadTip: "蓝色的 vi 和弦负责大部分的哭。",
    tipTitle: "为什么听起来是这样",
    home: "首页",
    faqTitle: (kw) => `关于${kw}的常见问题`,
    relatedTitle: "相近的和弦进行",
    whyTitle: "为什么是这种感觉",
    progTitle: (name, nums) => `${name}：${nums} 和弦进行 | ChordMoods`,
    progDesc: (name, nums, kw) =>
      `试听「${name}」（${nums}），一条${kw}，钢琴或吉他真实采样，带和弦颜色和指板图，还可一键换调。`,
    credit: "音色来源：",
    lang: "EN",
  },
};

/** Tiny "why" bubbles per mood: chord tags that carry the feeling. */
export const MOOD_TIPS = {
  lofi: { tags: ["home", "longing", "wander"], en: "7th chords blur the edges", zh: "七和弦把边角都磨圆了" },
  happy: { tags: ["home", "open", "tension"], en: "major chords + a push home", zh: "大三和弦，再推一把回家" },
  sad: { tags: ["longing", "wistful", "edge"], en: "minor chords lean on blue", zh: "小和弦靠在蓝色上" },
  cinematic: { tags: ["rebel", "lift", "open"], en: "borrowed chords open the sky", zh: "借来的和弦把天空打开" },
  dreamy: { tags: ["open", "home", "longing"], en: "sus chords never quite land", zh: "挂留和弦总是不落地" },
  dark: { tags: ["gaze", "eerie", "rebel"], en: "flat chords pull the floor away", zh: "降号和弦把地板抽走" },
  groove: { tags: ["pull", "mystery", "longing"], en: "a bright chord in a minor key", zh: "小调里突然亮一下" },
};
