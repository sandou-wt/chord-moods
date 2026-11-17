/**
 * Long-form guides for the two priority pages (jazz, sad) and the homepage copy.
 * Inline links use [text](p:progression-slug) or [text](c:category-slug); Rich.js resolves them per language.
 */

export const GUIDES = {
  "jazz-rnb": {
    en: {
      sections: [
        {
          h: "What makes a chord progression sound jazzy?",
          p: [
            "Three habits do most of the work. First, almost every chord carries a seventh. A plain C major becomes Cmaj7, which this site calls glow; Dm becomes Dm7, which reads as mellow; and G becomes G7, a dominant that is poised to fall home. Swap the triads in any pop loop for these four-note chords and it already leans toward a café or a late-night radio show.",
            "Second, jazz harmony loves to move by falling fifths. The famous ii–V–I (Dm7–G7–Cmaj7 in C) steps down a fifth each time, so every chord sounds like it is leading to the next. Chains such as vi–ii–V–I or iii–vi–ii–V simply add more links to the same pull. Third, jazz players borrow dominants from neighbouring keys: in “Broadway Opening” the D7 (II7) is the V of G, so it tugs the ear forward before the music lands. In minor keys the ii chord usually turns into a m7♭5 — the uneasy color — and a passing diminished chord adds a short, taut squeeze between two stable chords.",
          ],
        },
        {
          h: "Jazz chord progressions worth starting with",
          picks: [
            { slug: "vi7-ii7-v7-imaj7-jazzy-classic", note: "the circle of fifths in four chords; every step falls a fifth into a glowing Cmaj7." },
            { slug: "imaj7-ii7-v7-imaj7-bossa-breeze", note: "a ii–V–I framed by the home chord. Play it with a gentle bossa nova rhythm." },
            { slug: "ii7-v7-imaj7-vi7-easy-stroll", note: "the classic ii–V–I plus a mellow vi7 that turns the loop around." },
            { slug: "ivmaj7-v7-i7-ivmaj7-tipsy-sway", note: "Gm7–C7–Fmaj7 is a ii–V–I in F, so the loop briefly visits the key of IV." },
            { slug: "i7-iv7-i7-v7-classic-blues", note: "a dominant 7 on I, IV and V, the core of the blues that jazz grew up with." },
            { slug: "vi7-ii7-vmaj7-imaj7-broadway-opening", note: "the D7 is a secondary dominant, a borrowed V that lifts the line toward G." },
          ],
        },
        {
          h: "How to play jazz chords on guitar and piano",
          p: [
            "On guitar you do not need big five-string grips. Shell voicings — just the root, the third and the seventh — sound clean and are easy to move: play the root on the sixth or fifth string and the third and seventh on the next strings up. Leave the fifth out; it adds little color. Keep your strumming light, or pluck the chord and let the bass note ring.",
            "On piano, put the root in the left hand and the third and seventh in the right. Then listen to the guide tones as you move through Dm7–G7–Cmaj7: the C of Dm7 slides down to the B of G7, and the F of G7 slides down to the E of Cmaj7. Those half-steps are what make jazz harmony feel smooth. For R&B and neo-soul, slow the tempo, stay on two or three m7 and maj7 chords, and let the groove carry the loop. When the shapes feel comfortable, change the key on any card and the same patterns come with you.",
          ],
        },
      ],
      faq: [
        { q: "What is the most common jazz chord progression?", a: "The ii–V–I. In C major it is Dm7–G7–Cmaj7: a mellow minor 7, a poised dominant 7, then a glowing major 7 at home. It appears in countless jazz standards, and longer progressions are often several ii–V–I moves joined together. “Easy Stroll” and “Bossa Breeze” on this page are both built around it." },
        { q: "How are R&B chord progressions different from jazz ones?", a: "They share the same seventh chords, but R&B and neo-soul loops usually repeat a short two-to-four chord cycle and let rhythm, bass and voicings do the talking. Jazz standards tend to move through more keys, chaining ii–V moves together. If you want an R&B feel, take a loop like Fmaj7–Em7–Dm7–Cmaj7, slow it down and turn on Bass & drums." },
      ],
    },
    zh: {
      sections: [
        {
          h: "什么让和弦进行听起来有「爵士味」？",
          p: [
            "主要靠三个习惯。第一，几乎每个和弦都带七音。普通的 C 大三变成 Cmaj7，在这里叫「微醺」；Dm 变成 Dm7，是「慵懒」；G 变成 G7，一个「待发」的属七，随时准备落回家。把任何一段流行循环里的三和弦换成这些四音和弦，它马上就有了咖啡馆或深夜电台的味道。",
            "第二，爵士和声喜欢按五度往下走。最有名的 ii–V–I（C 大调里是 Dm7–G7–Cmaj7）每一步都下行五度，所以每个和弦都像在把你领向下一个。vi–ii–V–I、iii–vi–ii–V 这类链条，只是在同一股牵引上多加几节。第三，爵士乐手常从邻近的调借属和弦：「华丽开场」里的 D7（II7）其实是 G 的属和弦，所以落地之前会先把耳朵往前拽一下。到了小调，ii 和弦通常变成 m7♭5，也就是这里的「不安」；两个稳定和弦之间偶尔插一个经过减和弦，会短暂地「发紧」一下。",
          ],
        },
        {
          h: "先从这几条爵士和弦进行开始",
          picks: [
            { slug: "vi7-ii7-v7-imaj7-jazzy-classic", note: "四个和弦走完一段五度循环，每一步都下行五度，最后落在微醺的 Cmaj7。" },
            { slug: "imaj7-ii7-v7-imaj7-bossa-breeze", note: "首尾都是主和弦，中间夹一个 ii–V–I，配轻轻的巴萨诺瓦节奏很合适。" },
            { slug: "ii7-v7-imaj7-vi7-easy-stroll", note: "经典 ii–V–I，再用一个慵懒的 vi7 把循环转回来。" },
            { slug: "ivmaj7-v7-i7-ivmaj7-tipsy-sway", note: "Gm7–C7–Fmaj7 是 F 调的 ii–V–I，循环里短暂去了一趟 IV 级的调。" },
            { slug: "i7-iv7-i7-v7-classic-blues", note: "I、IV、V 上全是属七，这是爵士从蓝调那里继承来的底子。" },
            { slug: "vi7-ii7-vmaj7-imaj7-broadway-opening", note: "D7 是副属和弦，一个借来的 V，把旋律往 G 那边抬。" },
          ],
        },
        {
          h: "吉他和钢琴上怎么弹爵士和弦",
          p: [
            "吉他上不用按很大的五弦和弦。「骨架和弦」只弹根音、三音和七音，声音干净，也好移动：根音放在六弦或五弦，三音和七音放在相邻的高音弦上。五音可以省掉，它带来的颜色很少。扫弦轻一点，或者把和弦拨开，让低音多响一会儿。",
            "钢琴上，左手弹根音，右手弹三音和七音。然后在 Dm7–G7–Cmaj7 之间留意「导音线」：Dm7 的 C 往下滑到 G7 的 B，G7 的 F 再往下滑到 Cmaj7 的 E。正是这些半音让爵士和声听起来很顺。弹 R&B 或新灵魂时，把速度放慢，在两三个小七、大七和弦上停留，让律动带着循环走。手型熟了之后，在任何一张卡片上换调，同样的套路都能跟着走。",
          ],
        },
      ],
      faq: [
        { q: "最常见的爵士和弦进行是哪一条？", a: "ii–V–I。在 C 大调里是 Dm7–G7–Cmaj7：一个慵懒的小七，一个待发的属七，最后回到微醺的大七。无数爵士标准曲里都有它，很多长进行其实就是几个 ii–V–I 连在一起。这个页面上的「悠闲」和「清爽爵士」都是围绕它写的。" },
        { q: "R&B 和弦进行和爵士有什么不同？", a: "它们用的是同一批七和弦，但 R&B 和新灵魂通常反复循环两到四个和弦，主要靠节奏、贝斯和排列来说话；爵士标准曲则更常转调，把一个个 ii–V 串起来。想要 R&B 的感觉，可以拿 Fmaj7–Em7–Dm7–Cmaj7 这样的循环，放慢速度，再打开「贝斯+鼓」。" },
      ],
    },
  },

  sad: {
    en: {
      sections: [
        {
          h: "What makes a chord progression sound sad?",
          p: [
            "Most sad chord progressions spend their time on the minor chords of a key. In C major those are Am (vi, the blue longing color on this site), Em (iii, wistful) and Dm (ii, wander). Starting a loop on vi instead of I changes the whole mood even though the notes are the same: Am–Em–F–C uses the chords of a happy song, yet it sounds like a quiet goodbye.",
            "A few other moves deepen the feeling. A bass line that keeps stepping down — A, G, F, E — sounds like something slowly sinking. A V chord that goes to vi instead of home (a deceptive cadence) feels like a hope that does not arrive. And many sad progressions borrow an E or E7 in the key of C. That chord is the V of A minor, and its G♯ leans hard toward A, so the music is pulled back into sorrow. Seventh chords change the shade rather than the mood: a glowing maj7 or a mellow m7 makes sadness softer and more bittersweet, while a taut diminished chord or an uneasy m7♭5 adds tension, like a catch in the throat.",
          ],
        },
        {
          h: "Sad chord progressions worth starting with",
          picks: [
            { slug: "vi-iii-iv-i-lonely", note: "four open chords that start on the blue vi, simple and honest." },
            { slug: "vi-iii-iv-v-wistful", note: "the same start, but ending on V leaves the question hanging." },
            { slug: "ii-vi-viidim-v-sweet-and-sad", note: "the B diminished (the edge color here) adds a small crack before the G." },
            { slug: "vi7-vmaj7-ivmaj7-iii7-soft-sorrow", note: "a bass line that steps down A–G–F–E, softened by sevenths." },
            { slug: "vi-ii-v-i-iv-viih7-iii7-vi-tragic", note: "ends with Bm7♭5–E7–Am, the minor-key ii–V–i, uneasy then poised." },
            { slug: "vi-ii-v-i-sad-to-hopeful", note: "starts in tears and walks home to C, useful for a chorus that lifts." },
          ],
        },
        {
          h: "How to play sad progressions on guitar and piano",
          p: [
            "Slow down first. Sad progressions usually need space between chords, so try one chord per bar and let each one ring. On guitar, fingerpicked arpeggios or a soft down-strum suit these loops better than busy rhythms. If the F barre chord gets in the way, play Fmaj7 (x-x-3-2-1-0) instead; it is easier and adds a gentle glow. A capo lets you keep the same open shapes while you match your voice.",
            "On piano, keep the left hand low and simple, often just the root or root and fifth, and play close chord shapes in the middle of the keyboard with the right hand. Let the top note of each chord move by step, because a falling top line makes even familiar chords sound more emotional. Turn Bass & drums off on this page to hear the minor colors clearly, then use the key menu to move a progression into the key of your song. The chart is written in C, so these loops are really A minor stories told inside a major key.",
          ],
        },
      ],
      faq: [
        { q: "What key is best for sad songs?", a: "No key is sad by itself. What matters is which chords you lean on: centring a song on vi, or writing in a minor key, does far more than the key name. Choose the key that suits your voice or instrument, then use the key menu here to move any progression there; the feeling comes with it." },
        { q: "Why do some sad progressions in C use an E or E7 chord?", a: "E major is not in the key of C, but it is the V chord of A minor. Its G♯ is a leading tone that pulls strongly up to A, so E or E7 makes the return to Am feel inevitable and dramatic. You can hear it in “Tragic”, “Storyteller” and “A Little Sad” on this page." },
      ],
    },
    zh: {
      sections: [
        {
          h: "什么让和弦进行听起来伤感？",
          p: [
            "大多数伤感和弦进行，时间都花在调里的小和弦上。C 大调里就是 Am（vi，这里的蓝色「想念」）、Em（iii，「怀念」）和 Dm（ii，「散步」）。把循环从 I 改成从 vi 开始，音还是那些音，整首歌的情绪却变了：Am–Em–F–C 用的明明是快乐歌曲的和弦，听起来却像一场安静的告别。",
            "还有几招能让情绪更深。一路往下走的低音线，比如 A、G、F、E，听起来像慢慢下沉。V 和弦不回家、转去 vi（阻碍终止），像一个没能实现的希望。不少伤感进行还会在 C 调里借一个 E 或 E7：它是 A 小调的属和弦，里面的 G♯ 用力靠向 A，于是音乐又被拉回伤感里。七和弦改变的是深浅，不是情绪本身：微醺的大七、慵懒的小七让伤感更柔、更苦甜；发紧的减和弦或不安的 m7♭5 则会添一点张力，像嗓子里一下哽住。",
          ],
        },
        {
          h: "先从这几条伤感和弦进行开始",
          picks: [
            { slug: "vi-iii-iv-i-lonely", note: "四个开放和弦，从蓝色的 vi 起步，简单又真诚。" },
            { slug: "vi-iii-iv-v-wistful", note: "同样的开头，但停在 V 上，问题悬着没有回答。" },
            { slug: "ii-vi-viidim-v-sweet-and-sad", note: "B 减和弦（这里的「悬崖」色）在 G 之前裂开一道小缝。" },
            { slug: "vi7-vmaj7-ivmaj7-iii7-soft-sorrow", note: "低音一路下行 A–G–F–E，七和弦让它变得柔软。" },
            { slug: "vi-ii-v-i-iv-viih7-iii7-vi-tragic", note: "结尾是 Bm7♭5–E7–Am，小调的 ii–V–i，先不安，再待发。" },
            { slug: "vi-ii-v-i-sad-to-hopeful", note: "从眼泪出发，一路走回 C，适合需要抬起来的副歌。" },
          ],
        },
        {
          h: "吉他和钢琴上怎么弹伤感进行",
          p: [
            "先放慢。伤感进行通常需要和弦之间留白，可以试试一小节一个和弦，让每个和弦都响完。吉他上，指弹分解或轻轻的下扫，比繁忙的节奏型更合适。如果 F 横按卡住了，就换成 Fmaj7（x-x-3-2-1-0），更好按，还多一层微醺。用变调夹可以保持同样的开放和弦指型，同时贴合你的嗓音。",
            "钢琴上，左手放低、弹得简单，常常只弹根音，或根音加五音；右手在中音区弹紧凑的和弦。让每个和弦的最高音按级进移动，顶部旋律往下走，熟悉的和弦也会更动人。在这个页面上关掉「贝斯+鼓」，能把小调颜色听得更清楚，再用调号菜单把进行移到你歌曲的调上。这张表用 C 调来写，所以这些循环其实是放在大调里讲的 A 小调故事。",
          ],
        },
      ],
      faq: [
        { q: "伤感的歌用什么调最好？", a: "没有哪个调天生就伤感，关键是你靠在哪些和弦上：让歌曲围绕 vi 转，或者直接写小调，比调名重要得多。选一个适合你嗓音或乐器的调，再用这里的调号菜单把任何一条进行移过去，情绪会跟着走。" },
        { q: "为什么 C 调的伤感进行里会出现 E 或 E7？", a: "E 大三不在 C 大调里，但它是 A 小调的属和弦。里面的 G♯ 是导音，会强烈地往上靠向 A，所以 E 或 E7 让回到 Am 显得必然、也更有戏剧性。这个页面上的「悲情」「娓娓道来」「淡淡忧伤」里都能听到。" },
      ],
    },
  },
};

export const HOME_COPY = {
  en: {
    h2: "Guitar & piano chord progressions, sorted by feeling",
    intro: [
      "ChordMoods is a chord progression chart for songwriters, beginners and anyone who gets stuck after the first two chords. Instead of a wall of chord names, every progression is grouped by the feeling it creates, so you can go straight to [happy](c:happy-chord-progressions), [sad](c:sad-chord-progressions), [dreamy](c:dreamy-chord-progressions), [dark](c:dark-chord-progressions), [cinematic](c:cinematic-chord-progressions) or [lo-fi](c:lofi-chord-progressions) and hear what each one sounds like. Every card plays on real sampled piano or guitar, shows a fretboard shape for each chord, and can be moved to any key.",
      "The colors are the shortcut. Each chord gets the color of its job in the key, so the same color always means the same role: yellow home for I, blue longing for vi, orange tension for V. Seventh and sus chords add a second word, such as glow for maj7, mellow for m7 or hanging for sus. Once you know the colors, you can see why a progression feels the way it does before you play it. You can also browse guitar chord progressions by style: [pop](c:pop-chord-progressions), [rock](c:rock-chord-progressions), [jazz](c:jazz-chord-progressions), [folk](c:folk-chord-progressions), [J-pop](c:j-pop-chord-progressions) and [funk](c:funk-flamenco-chord-progressions).",
    ],
    faq: [
      { q: "What is a chord progression chart?", a: "It is a reference list of chord sequences you can use to write or practise songs. This one is sorted by mood and style, and every progression is written both as chord names in C (such as C–G–Am–F) and as roman numerals (I–V–vi–IV), so you can move it to any key." },
      { q: "What are the most common chord progressions?", a: "A few patterns turn up again and again: I–V–vi–IV (C–G–Am–F) and its rotation vi–IV–I–V in pop, I–vi–IV–V in fifties-style ballads, ii–V–I (Dm7–G7–Cmaj7) in jazz, IV–V–iii–vi in J-pop and anime, and I–IV–V across rock, folk and blues. All of them are on this chart, grouped by the mood they usually create." },
      { q: "Are these good guitar chord progressions for beginners?", a: "Yes. Everything is written in C or A minor first, so most progressions use open chords such as C, G, Am, F, Em and Dm. Tap any chord to see its fretboard shape. If an F barre chord is hard, try Fmaj7 or move the progression with the key menu or a capo." },
      { q: "How do I use this chart to write a song?", a: "Pick the mood you want, play a few cards until one fits, then loop it while you hum a melody. Try a different progression for the chorus from the same page, or borrow one from a neighbouring mood for contrast. When you know your vocal range, change the key so the melody sits comfortably." },
      { q: "Why does every chord have a color and a face?", a: "The color shows the chord's job in the key, so I, IV, V and vi always look the same whatever key you play in. The face and the word next to it describe the feeling, for example home, longing or tension. It is a visual way to learn harmony without reading music." },
    ],
  },
  zh: {
    h2: "吉他和钢琴和弦进行，按感觉来找",
    intro: [
      "ChordMoods 是一张写给写歌的人、初学者，以及每个弹完前两个和弦就卡住的人的和弦进行表。这里不是一整墙的和弦名，而是按它带来的感觉分组，你可以直接去[元气](c:happy-chord-progressions)、[伤感](c:sad-chord-progressions)、[空灵](c:dreamy-chord-progressions)、[暗黑](c:dark-chord-progressions)、[电影感](c:cinematic-chord-progressions)或 [Lo-fi](c:lofi-chord-progressions)，听听每一条是什么声音。每张卡片都能用真实采样的钢琴或吉他播放，每个和弦都有吉他指板图，也都能移到任何调。",
      "颜色就是捷径。每个和弦按它在调里的「工作」上色，同一个颜色永远是同一个角色：I 是黄色的「回家」，vi 是蓝色的「想念」，V 是橙色的「紧张」。七和弦和挂留和弦会多一个词，比如大七是「微醺」，小七是「慵懒」，挂留是「悬着」。认识这些颜色之后，还没弹你就能看出一条进行为什么是这种感觉。也可以按风格找吉他和弦进行：[流行](c:pop-chord-progressions)、[摇滚](c:rock-chord-progressions)、[爵士](c:jazz-chord-progressions)、[民谣](c:folk-chord-progressions)、[日系](c:j-pop-chord-progressions)和[放克](c:funk-flamenco-chord-progressions)。",
    ],
    faq: [
      { q: "和弦进行表是什么？", a: "就是一份可以拿来写歌、练琴的和弦顺序参考。这一张按情绪和风格分类，每条进行都同时写成 C 调的和弦名（比如 C–G–Am–F）和罗马数字（I–V–vi–IV），所以可以移到任何调。" },
      { q: "最常见的和弦进行有哪些？", a: "有几种会反复出现：流行里的 I–V–vi–IV（C–G–Am–F）和它的转位 vi–IV–I–V，五十年代风格抒情的 I–vi–IV–V，爵士的 ii–V–I（Dm7–G7–Cmaj7），日系和动漫常用的 IV–V–iii–vi（王道进行），还有摇滚、民谣、蓝调都离不开的 I–IV–V。这些在表里都有，按它们通常带来的情绪分好了组。" },
      { q: "这些吉他和弦进行适合初学者吗？", a: "适合。所有进行先用 C 调或 A 小调来写，大部分用的都是 C、G、Am、F、Em、Dm 这些开放和弦。点任意一个和弦就能看到指板图。F 横按太难的话，可以换成 Fmaj7，或者用调号菜单、变调夹把进行移走。" },
      { q: "怎么用这张表来写歌？", a: "先选你想要的情绪，多听几张卡片，找到合适的那条，然后循环播放，跟着哼旋律。副歌可以从同一页再挑一条，或者从相邻的情绪里借一条做对比。知道自己的音域之后，换个调，让旋律唱起来舒服。" },
      { q: "为什么每个和弦都有颜色和表情？", a: "颜色表示这个和弦在调里的工作，所以无论弹哪个调，I、IV、V、vi 看起来都一样。表情和旁边的词描述感觉，比如回家、想念、紧张。这是一种不用识谱也能学和声的看法。" },
    ],
  },
};
