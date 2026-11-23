import { itemsForMood, itemsForStyle } from "./catalog.js";

/** Intros (~80–120 English words) and 3–4 FAQs per mood/style page, plus zh equivalents. */
export const PAGE_COPY = {
  lofi: {
    intro: {
      en: "Lo-fi chord progressions are the warm, slightly fuzzy loops under study playlists and rainy-window beats. They rarely hurry. Sevenths and soft major colors keep the edges rounded, so a short cycle can sit under a vocal, a verse, or nothing at all. On this page you can hear 30 lo-fi progressions on real piano or guitar, see each chord’s color and fretboard, and change keys in one tap. Start with a mellow major-7 loop if you want that Sunday-morning haze, then wander into minor 7s when the track needs a little more dusk.",
      zh: "Lo-fi 和弦进行像学习播放列表和靠窗听雨时底下那层暖暖的、稍微带点毛边的循环。它们很少赶路。七和弦和柔和的大三色彩把边角磨圆，一小段就可以托住人声、主歌，或者什么都不加，只是待着。这个页面里有 30 条 Lo-fi 进行，可以用真实采样的钢琴或吉他试听，看到每个和弦的颜色和指板，还可以一键换调。想要周日早晨那种雾感，先从带点微醺的大七循环开始；曲里需要更晚一些的黄昏时，再走进小七和弦。",
    },
    faq: {
      en: [
        { q: "What makes lo-fi chord progressions sound so soft?", a: "It is usually the sevenths. A plain major triad can feel like a headline; a major 7 (the “glow” color on this site) leaves a little air at the top. Minor 7s sit back instead of crying. Loop a short Imaj7–vi7–ii7–V7 idea, keep the guitar clean or the piano quiet, and the edges stay rounded — that is the lo-fi haze." },
        { q: "Which lo-fi progression is a good place to start?", a: "Try “Lazy & Smooth” first: Cmaj7–Am7–Dm7–G7 (Imaj7–vi7–ii7–V7). It is a classic soft-jazz wheel, easy to loop, and it works under a vocal or on its own. Open its page, tap play, then switch keys until it sits in a comfortable range for your voice or guitar." },
        { q: "Can I play these lo-fi progressions on both guitar and piano?", a: "Yes. Every progression here can be heard on a warm clean electric guitar or a sampled piano. Guitar often likes a light arpeggio or a soft strum; piano likes a slow flow or a gentle groove. Turn on Bass & drums if you want a fuller loop, or leave it off to hear just the chords." },
        { q: "Do lo-fi progressions have to stay in C?", a: "No. The charts are written in C (or a nearby minor) so the colors stay easy to compare, but the key menu transposes the same roman-numeral pattern. If a singer needs it lower, or a guitar part sits better in G or E, change the key — the feeling words and shapes come with you." },
      ],
      zh: [
        { q: "Lo-fi 和弦进行为什么听起来这么软？", a: "多半是因为七和弦。光秃秃的大三和弦有时像标题；大七（这里的「微醺」）会在顶端留一点空气。小七则往后靠，而不是大声哭。把一段短的 Imaj7–vi7–ii7–V7 循环起来，吉他弹干净、钢琴弹轻，边角就会一直是圆的——那就是 Lo-fi 的雾感。" },
        { q: "Lo-fi 入门先弹哪一条？", a: "先试「慵懒丝滑」：Cmaj7–Am7–Dm7–G7（Imaj7–vi7–ii7–V7）。这是很经典的软爵士轮转，好循环，可以托人声，也可以自己待着。打开它的页面点播放，再换调，找到嗓音或吉他舒服的音区。" },
        { q: "这些 Lo-fi 进行钢琴和吉他都能弹吗？", a: "可以。这里每条进行都可以用温暖的干净电吉他或采样钢琴来听。吉他适合轻轻琶音或软扫弦；钢琴适合慢一点的流动或律动。想要更满的循环就打开「贝斯+鼓」，只想听和弦就关掉。" },
        { q: "Lo-fi 进行必须待在 C 调吗？", a: "不用。谱面用 C（或邻近的小调）来写，是为了让颜色更好对比；调号菜单会把同一套罗马数字整体移调。歌手需要更低，或吉他在 G、E 更好按，就换调——感觉词和指板形状会一起走。" },
      ],
    },
  },
  happy: {
    intro: {
      en: "Happy chord progressions lean on bright major colors and a clear way home. The I, IV and V chords do most of the smiling; a vi can pop in for a hook without turning the song sad. Think sing-along choruses, Saturday cartoons, and the kind of bounce that makes a guitar want to strum. This page collects 38 happy progressions you can hear on piano or guitar, each with a color and a fretboard diagram. Try a straight I–V–vi–IV anthem if you want something familiar, or a punchier I–IV–V when you need the melody to clap back.",
      zh: "明亮元气的和弦进行靠的是明亮的大三色彩，还有一条清楚的回家路。I、IV、V 负责大部分的笑；vi 可以进来当副歌钩子，却不一定把歌变成伤感。可以想成一起唱的副歌、周六早晨的卡通，还有那种让吉他想扫起来的弹跳。这个页面收了 38 条元气进行，钢琴或吉他都能听，每条都有颜色和指板图。想要熟悉的，先试直白的 I–V–vi–IV；需要旋律回撞过来时，再换成更有力的 I–IV–V。",
    },
    faq: {
      en: [
        { q: "What chords make a progression sound happy?", a: "Major I, IV and V are the usual sunshine. They push forward and resolve. A vi (the “longing” color) often appears in a happy chorus — think I–V–vi–IV — but it is only a passing shadow, not the home. Keep most of the loop in major and the ear will still read it as bright." },
        { q: "What is a simple happy chord progression for beginners?", a: "“Bright Pop” (Am–F–C–G, or vi–IV–I–V) is a friendly start, and “Feel-good Anthem” (C–G–Am–F, I–V–vi–IV) is the well-known cousin. Both use open chords on guitar and sit easily under a melody. Play one on this page, then transpose if C is too high or too low." },
        { q: "Are happy progressions only for major keys?", a: "They are usually built from a major key’s bright degrees, but you can still begin on vi and feel upbeat if you land on I often. The roman numerals on each card stay the same when you change keys, so the pattern travels." },
        { q: "How do I use these in a song?", a: "Loop a four-chord idea for a chorus, then borrow a slightly different pattern from the same page for a verse. Add Bass & drums if you want to test a groove, and switch from piano to guitar to hear which texture carries the bounce." },
      ],
      zh: [
        { q: "怎样的和弦会让进行听起来开心？", a: "大调的 I、IV、V 是最常见的阳光，它们往前推，也会解决。vi（「想念」那种蓝）也常出现在开心的副歌里，比如 I–V–vi–IV，但它只是路过的影子，不是家。循环里大部分停在大三，耳朵还是会把它听成明亮。" },
        { q: "新手适合哪条元气进行？", a: "「明亮流行」（Am–F–C–G，也就是 vi–IV–I–V）很好上手，「畅快颂歌」（C–G–Am–F，I–V–vi–IV）是它很出名的亲戚。吉他上都是开放和弦，也容易托住旋律。先在这个页面弹一条，C 调太高或太低再换调。" },
        { q: "开心的进行只能写在大调吗？", a: "它们通常建立在大调那些明亮的级数上，但你还是可以从 vi 起，只要常常落到 I，听感依然可以轻快。每张卡片上的罗马数字在换调后保持不变，所以这个型会跟着走。" },
        { q: "这些进行怎么用到歌里？", a: "副歌先循环一套四和弦，主歌再从同一页借一套稍有不同的。想试律动就打开贝斯和鼓，再在钢琴和吉他之间切换，看哪一种织体更会跳。" },
      ],
    },
  },
  sad: {
    intro: {
      en: "Sad chord progressions stay a little longer on minor colors — the longing of vi, the ache of iv, a wistful iii — and they often refuse a tidy smile at the end. A borrowed chord or a dim edge can make the floor feel thinner, which is why these loops work for quiet heartbreak, rainy verses, and slow emotional ballads. Here are 24 sad progressions to hear on piano or guitar, with colors and shapes for every chord. If you want something gently fragile, start with a simple minor wheel; if you need it heavier, look for the darker flats and tight diminished sounds.",
      zh: "伤感和弦进行会在小调和弦上多待一会儿——vi 的想念、iv 的隐痛、iii 的怀念——结尾也常常不肯给出一个整齐的微笑。一个借入的和弦，或一点点减和弦的发紧，会让地板变薄，所以这些循环适合安静的心碎、下雨的主歌，和慢慢走的抒情。这里有 24 条伤感进行，钢琴或吉他都能听，每个和弦都有颜色和形状。想要轻轻易碎的，从简单的小调轮转开始；需要更沉时，再去找更深的降号和发紧的减和弦。",
    },
    faq: {
      en: [
        { q: "What makes sad chord progressions feel emotional?", a: "Minor chords carry more of the weight, especially vi and iv, and the phrase often delays a return to a bright I — or never quite arrives. A small downward move, or a tight diminished color, can feel like a catch in the throat. The “why” is in the degree colors: more blue, less sunshine." },
        { q: "What is a good beginner sad chord progression?", a: "“Bittersweet” (C–Am–Dm–Em) is a gentle way in: it starts on major home, then leans into longing and two minor neighbors. You can play it with open chords and a slow piano flow. If you want it sadder from the first beat, pick a progression that begins on Am or Em instead." },
        { q: "Can a sad progression still work in a major key?", a: "Yes. Many heartbreak songs are in a major key but spend their time on vi, ii and iii. The home chord is still I; it just does not get the last word every bar. Changing key later will not change that relationship." },
        { q: "How should I play these on guitar?", a: "Slow arpeggios or a light strum usually fit better than a hard funk pattern. Listen on this page first, then try the same loop with Bass & drums off so the minor colors stay clear. Capo or the key menu can move the shapes into a friendlier position." },
      ],
      zh: [
        { q: "伤感和弦进行为什么会显得更有情绪？", a: "小和弦承担了更多重量，尤其是 vi 和 iv；乐句也常常推迟回到明亮的 I，或者根本不真正到达。一个小小的下行，或发紧的减和弦，会像嗓子里的一下哽住。原因就在级数颜色里：蓝色更多，阳光更少。" },
        { q: "伤感入门先弹哪一条？", a: "「苦甜」（C–Am–Dm–Em）比较温柔：从大调的家出发，再靠向想念和两个小调和邻。开放和弦加上慢的钢琴流动就能弹。如果希望第一拍就更伤，选从 Am 或 Em 起的进行。" },
        { q: "大调里也能写出伤感进行吗？", a: "可以。很多心碎的歌其实在大调，只是时间花在 vi、ii、iii 上。家仍然是 I，只是不是每一小节都说最后一句。之后换调也不会改变这种关系。" },
        { q: "吉他上怎么弹这些伤感进行？", a: "慢琶音或轻轻扫弦，通常比硬的放克型更合适。先在这个页面听，再关掉贝斯和鼓，让小调颜色更清楚。用变调夹或调号菜单，可以把把位移到更好按的地方。" },
      ],
    },
  },
  cinematic: {
    intro: {
      en: "Cinematic chord progressions are built for scenes: a door opening, a sky widening, a character walking into the light. Borrowed chords — a sudden ♭VII or a lifted II — pull the floor a little sideways, which is why they feel bigger than a pop loop. This page has 16 cinematic progressions to hear on piano or guitar, each with a color story and a fretboard. Use them for trailers, story songs, and romantic themes that need more air than a straight I–V–vi–IV. Listen for the borrowed colors; those are the wide shots.",
      zh: "电影感的和弦进行是为场面准备的：一扇门打开，天空变宽，有人走进光里。借入的和弦——突然的 ♭VII，或抬起来的 II——会把地板轻轻拧向一边，所以它们比普通流行循环更宽。这个页面有 16 条电影感进行，钢琴或吉他都能听，每条都有颜色故事和指板。适合预告、叙事歌，以及需要比直白 I–V–vi–IV 更多空气的浪漫主题。注意那些借来的颜色，它们就是大远景。",
    },
    faq: {
      en: [
        { q: "What is a cinematic chord progression?", a: "It is a progression that feels like a camera move: often a borrowed chord, a bright lift, or a wide jump that would be unusual in a tight pop hook. The roman numerals may include flats such as ♭VII or ♭VI. Those colors open the sky instead of just walking around the same four walls." },
        { q: "Which progression on this page is a good cinematic start?", a: "“Storytelling” (C–Am–F–G) is a familiar emotional wheel you can dress up with piano or a slow guitar arpeggio. From there, explore loops that bring in borrowed chords — those are the ones that feel more like a film cue than a chorus." },
        { q: "Can I use cinematic progressions in a short song, not a score?", a: "Yes. Many story songs use one borrowed chord in the chorus and keep the verse simple. Hear a loop here, then drop it into a song form: verse on the gentler pattern, chorus when the borrowed color arrives." },
        { q: "Do I need an orchestra to make these sound cinematic?", a: "No. The feeling is in the harmonic move. A single piano or a clean guitar can carry it. Add Bass & drums only if you want a pulse; leave them off if you are scoring a quiet scene." },
      ],
      zh: [
        { q: "什么是电影感和弦进行？", a: "它像一次镜头运动：常常是一个借入的和弦、一次明亮的抬升，或一个在紧凑流行钩子里不太常见的大跳。罗马数字里可能会出现 ♭VII、♭VI 这样的降号。那些颜色是在打开天空，而不只是在同一面墙里走来走去。" },
        { q: "这个页面上哪一条适合当电影感入门？", a: "「叙事」（C–Am–F–G）是熟悉的情绪轮转，用钢琴或慢的吉他琶音就能铺开。再往后，去听那些带借入和弦的循环——它们更像一条电影提示乐，而不只是副歌。" },
        { q: "短歌里也能用电影感进行吗，不一定要配乐？", a: "可以。很多叙事歌只在副歌放一个借入和弦，主歌保持简单。先在这里听一段循环，再放进歌曲结构：主歌用更温和的型，借入的颜色到来时再进副歌。" },
        { q: "一定要管弦乐才会有电影感吗？", a: "不用。感觉在和声进行本身。一台钢琴或一把干净的吉他就撑得住。只有需要脉搏时才打开贝斯和鼓；安静的场面可以把它们关掉。" },
      ],
    },
  },
  dreamy: {
    intro: {
      en: "Dreamy chord progressions float. Sus chords hang in the air, major 7s glow instead of landing square, and a phrase may take a long way home. That is the sound of slow-motion choruses, lullabies, and romantic cues that never quite wake up. This page gathers 25 dreamy progressions you can play on piano or guitar, with colors and diagrams for each chord. If a loop feels too grounded, look for hanging sus colors or a lush extension; those are the ones that stay in the clouds.",
      zh: "空灵的和弦进行是漂着的。挂留和弦悬在空气里，大七是微醺的光，而不是方方正正落地，一句乐句也可能绕很久才回家。这是慢动作副歌、摇篮曲，还有一直不太醒来的浪漫提示乐。这个页面收了 25 条空灵进行，钢琴或吉他都能弹，每个和弦都有颜色和指板。如果一段循环太落地，去找那些悬着的挂留，或更绵密的延伸——它们才会留在云里。",
    },
    faq: {
      en: [
        { q: "Why do dreamy chord progressions feel like they never land?", a: "Sus2, sus4 and major 7s delay a full triad. The ear expects a third or a firm tonic, and the chord offers a hanging or glowing stand-in instead. Stay on those colors for a bar longer than a pop song would, and the loop starts to float." },
        { q: "What is a simple dreamy progression to try first?", a: "“Slow Build” (C–Csus4–C–F) is a clear demo: the home chord lifts into a hanging sus4, settles, then opens to IV. It is easy on guitar and very clear on piano. From there, try loops with major 7s if you want a softer glow." },
        { q: "Are dreamy progressions the same as ambient ones?", a: "They overlap, but dreamy is more about the harmonic haze — sus and maj7 — while ambient on this site also includes post-rock style tags and longer atmosphere. Browse both pages if you are writing something spacious." },
        { q: "How should I accompany a dreamy progression?", a: "Slow piano flow, or a gentle guitar arpeggio, usually fits better than a tight funk rhythm. Keep Bass & drums soft or off so the hanging colors can ring." },
      ],
      zh: [
        { q: "空灵的和弦进行为什么听起来总不像落地？", a: "挂二、挂四和大七都会推迟一个完整的三和弦。耳朵等着三音或一个稳稳的主音，和弦却给出悬着或微醺的代替。比流行歌再多停一小节，循环就开始漂起来。" },
        { q: "空灵入门先弹哪一条？", a: "「慢慢堆起」（C–Csus4–C–F）很清楚：家和弦先抬成悬着的挂四，再落下，然后走向 IV。吉他好按，钢琴上也非常明白。再往后，想要更软的光，就试带大七的循环。" },
        { q: "空灵进行和氛围进行是一回事吗？", a: "它们会重叠，但空灵更关乎和声上的雾——挂留和大七；这个网站上的氛围页还包含后摇类的风格标签和更长的气氛。写开阔的东西时，两页都可以逛。" },
        { q: "空灵进行适合怎样伴奏？", a: "慢的钢琴流动，或轻轻的吉他琶音，通常比紧的放克节奏更合适。贝斯和鼓要轻，或者关掉，好让悬着的颜色把音开出去。" },
      ],
    },
  },
  dark: {
    intro: {
      en: "Dark chord progressions pull the floor away. Flat chords — ♭VI, ♭VII, a mysterious ♭II — and tight diminished sounds turn a simple march into something uneasy, villainous, or quietly heavy. They are useful for verses that should not smile, for emotional scenes that sit closer to dread than tears, and for hooks that need a shadow behind them. This page has 28 dark progressions to hear on piano or guitar. Listen for the flat colors and the “taut” dim badges; those are the doors that do not lead home.",
      zh: "暗黑的和弦进行会把地板抽走。降号和弦——♭VI、♭VII，还有神秘的 ♭II——加上发紧的减和弦，能把一次简单的行进变成不安、反派，或悄悄压下来的沉重。它们适合不该微笑的主歌，适合比眼泪更靠近恐惧的情绪场面，也适合背后需要一层影子的钩子。这个页面有 28 条暗黑进行，钢琴或吉他都能听。注意那些降号颜色和「发紧」的减和弦记号：那是并不通向家里的门。",
    },
    faq: {
      en: [
        { q: "What chords make a progression sound dark?", a: "Borrowed flats are the usual culprits: ♭VI and ♭VII feel like the ground shifting, and ♭II (the “mystery” color) is even more sudden. Diminished chords add a taut pinch. If a loop keeps returning to plain major I–IV–V, it will not stay dark for long." },
        { q: "Which dark progression should I try first?", a: "“Villain March” (C–Bb–Ab–G) is a clear example: it walks down through ♭VII and ♭VI before a tense V. It is easy to hear on piano or a low guitar part. From there, explore loops with diminished or ♭II colors if you need more unease." },
        { q: "Can dark progressions still be musical in a pop song?", a: "Yes. Many pop and rock verses use a descending flat-side walk and then brighten for the chorus. Use a dark loop for the verse on this page, then jump to a happier pattern when you want the lights back on." },
        { q: "How do I keep a dark progression from sounding muddy?", a: "Leave space. A slow piano voicing or a clean guitar, without stacking too much backing, keeps the flat colors distinct. The fretboard diagrams show lean shapes you can actually grab." },
      ],
      zh: [
        { q: "怎样的和弦会让进行变暗？", a: "最常见的是借来的降号：♭VI 和 ♭VII 像地面在挪，♭II（「神秘」）更突然。减和弦再加一点发紧。如果循环总是回到普通的大调 I–IV–V，它就暗不了太久。" },
        { q: "暗黑入门先弹哪一条？", a: "「反派进行」（C–Bb–Ab–G）很清楚：先沿着 ♭VII、♭VI 走下去，再落到紧张的 V。钢琴或偏低的吉他都很好听。需要更不安时，再去找带减和弦或 ♭II 的循环。" },
        { q: "暗黑进行也能用在流行歌里吗？", a: "可以。很多流行和摇滚的主歌会走一段降号下行，到副歌再亮起来。主歌用这个页面的暗循环，想把灯打开时，再跳到更开心的型。" },
        { q: "怎样避免暗黑进行听起来浑？", a: "留空间。慢的钢琴排列或干净的吉他，不要堆太多伴奏，降号颜色才会分开。指板图给的是真正抓得住的瘦型。" },
      ],
    },
  },
  "groove": {
    "intro": {
      "en": "Groovy chord progressions give a rhythmic idea somewhere to live; the chord sequence alone does not create the groove. Timing, accents, rests and the bass line matter just as much. Explore {count} existing loops here on piano or guitar, from a simple I–IV–V–I to minor-7 funk colors and descending Spanish-flavored harmony. Start with one of the listening picks below, then press ▶ Play on its page. Keep the chords fixed while you compare the sound patterns and Bass & drums. You will hear what comes from harmony and what comes from the way it is played.",
      "zh": "律动和弦进行给节奏一个落脚点，但和弦顺序本身并不等于律动。时值、重音、休止和贝斯线同样重要。这里有 {count} 条现有循环，可以用钢琴或吉他试听：从简单的 I–IV–V–I，到放克的小七色彩，再到带西班牙风味的下行和声。先打开下面的一条推荐，在详情页点 ▶ 播放。保持和弦不变，对比弹法和「贝斯+鼓」，分清哪些感觉来自和声，哪些来自演奏。"
    },
    "faq": {
      "en": [
        {
          "q": "What makes a chord progression groovy?",
          "a": "Groove is primarily rhythmic: repeated accents, note lengths, rests and how the parts lock together. A short harmonic loop leaves room for that interplay, but no chord formula guarantees a groove. Even C–F–G–C changes character when you change the rhythm."
        },
        {
          "q": "Which easy groovy chord progression should I try first?",
          "a": "Start with Island Sway: C–F–G–C (I–IV–V–I). Open its listening pick, press Play, then compare guitar Strum and Funk at the same key. Toggle Bass & drums to hear how the backing changes the feel without changing the harmony."
        },
        {
          "q": "Do groovy progressions need seventh chords?",
          "a": "No. Triads can make a strong groove. Heavy Funk uses Cm7–Fm7–Gm7–Cm7 for a different color, but its minor sevenths are not a substitute for rhythmic placement. Compare it with Island Sway rather than treating sevenths as a rule."
        },
        {
          "q": "How can I practice groove on guitar or piano?",
          "a": "On guitar, alternate short muted strokes with ringing chord hits. On piano, try detached right-hand chords over a steady bass note. Count evenly, leave deliberate rests and keep one loop fixed before changing its harmony. Use the player as a reference, not as a full genre-specific arrangement."
        }
      ],
      "zh": [
        {
          "q": "什么让和弦进行有律动？",
          "a": "律动首先是节奏问题：反复的重音、音长、休止，以及各声部如何咬合。短和声循环可以给它们留空间，但没有一个和弦公式能保证律动。即使是 C–F–G–C，换个节奏，性格也会改变。"
        },
        {
          "q": "简单的律动和弦进行先试哪条？",
          "a": "先试「海岛摇摆」：C–F–G–C（I–IV–V–I）。打开推荐示例点播放，保持同一调，对比吉他的「扫弦」和「放克切分」，再开关「贝斯+鼓」，听和声不变时伴奏如何改变感觉。"
        },
        {
          "q": "律动进行一定要用七和弦吗？",
          "a": "不用，三和弦也能很有律动。「重放克」用 Cm7–Fm7–Gm7–Cm7 提供另一种色彩，但小七和弦不能代替节奏落点。把它和「海岛摇摆」作对比，不必把七和弦当成规则。"
        },
        {
          "q": "吉他或钢琴怎么练律动？",
          "a": "吉他上交替弹短促闷音和发声的和弦；钢琴上试着用稳定的低音配右手断奏。均匀数拍，有意留空，先保持一个循环，再改和声。播放器用于参考对比，并不等同于完整的流派编曲。"
        }
      ]
    }
  },
  "lofi-style": {
    intro: {
      en: "Bedroom-pop and lo-fi style chord progressions live in small rooms: close mics, soft keys, a guitar that never quite overdrives. The writing often overlaps the lo-fi mood — seventh chords, unhurried loops — but this page is tagged for the style itself, including tracks that also wander into jazz or J-pop colors. There are 9 progressions here to hear on piano or guitar. If you are building a bedroom demo, start with a warm major-7 cycle and keep the arrangement thin enough that the chords still breathe.",
      zh: "卧室流行和 Lo-fi 风格的和弦进行住在小房间里：近距离的话筒、软软的键盘、一把从不过载的吉他。写法常常和 Lo-fi 心情重叠——七和弦、不着急的循环——但这一页是按风格本身来标的，也包括会走进爵士或日系颜色的段落。这里有 9 条进行，钢琴或吉他都能听。如果要做卧室小样，先从一个温暖的大七循环开始，编配留薄一点，好让和弦还能呼吸。",
    },
    faq: {
      en: [
        { q: "How is this lo-fi style page different from the Lo-fi mood page?", a: "The mood page is the big Lazy Lo-fi collection. This style page is a smaller set tagged specifically as lo-fi or bedroom pop — including progressions that also wear jazz or J-pop tags. Use the mood page to browse widely, and this one when you want the style label itself." },
        { q: "What is a good bedroom-pop progression here?", a: "“Lazy & Smooth” (Cmaj7–Am7–Dm7–G7) is a natural start: soft, loopable, and kind to a quiet vocal. Hear it on this page, then try nearby seventh-chord loops if you want a slightly different haze." },
        { q: "Should bedroom-pop chords stay simple?", a: "Simple helps, but a seventh or a gentle sus is welcome. The style is more about space and tone than about avoiding color. If the loop already glows, you may not need more than four chords." },
        { q: "Can I use these for a study-beats instrumental?", a: "Yes. Loop a progression, keep the piano or clean guitar low, and add Bass & drums only if the beat needs a pulse. The same roman-numeral pattern will transpose if you want a new key for a second section." },
      ],
      zh: [
        { q: "这个 Lo-fi 风格页和 Lo-fi 心情页有什么不同？", a: "心情页是「慵懒 Lo-fi」那一大组。风格页是更小的一束，专门标成 Lo-fi 或卧室流行——也包括同时带爵士或日系标签的进行。想大范围逛就去心情页；想对准风格标签本身，就用这一页。" },
        { q: "这里哪一条适合卧室流行？", a: "「慵懒丝滑」（Cmaj7–Am7–Dm7–G7）很自然：软、好循环，也对安静的人声友好。先在这一页听，想要稍微不同的雾感，再试旁边的七和弦循环。" },
        { q: "卧室流行的和弦一定要很简单吗？", a: "简单会有帮助，但一个七和弦或轻轻的挂留是受欢迎的。这个风格更关乎空间和音色，而不是避免色彩。如果循环已经在发光，四个和弦往往就够了。" },
        { q: "学习节拍器乐也能用这些吗？", a: "可以。把一条进行循环起来，钢琴或干净吉他放低，只有节拍需要脉搏时才加贝斯和鼓。第二段如果要换调，同一套罗马数字可以一起移过去。" },
      ],
    },
  },
  "jazz-rnb": {
    intro: {
      en: "Jazz and R&B chord progressions love color: major 7s that glow, minor 7s that sit back, a dominant 7 that is already poised to move. The loops can still be short — many modern R&B hooks are four chords — but the qualities do the talking. This page has 13 jazz chord progressions (and R&B cousins) to hear on piano or guitar, with degree colors and quality badges on every chord. If you are new to sevenths, start with a soft Imaj7–vi7–ii7–V7 wheel; the faces and words will tell you why it feels smoother than a triad version.",
      zh: "爵士和 R&B 和弦进行很爱色彩：微醺的大七、往后靠的小七，还有已经蓄势待发的属七。循环仍然可以很短——很多现代 R&B 钩子就是四个和弦——但说话的是质量。这个页面有 13 条爵士和弦进行（以及它们的 R&B 亲戚），钢琴或吉他都能听，每个和弦都有级数颜色和质量记号。如果才开始碰七和弦，先从柔和的 Imaj7–vi7–ii7–V7 轮转开始；脸上的表情和旁边的词会告诉你，为什么它比三和弦版本更滑。",
    },
    faq: {
      en: [
        { q: "What is a typical jazz chord progression on this page?", a: "A short major-7 and minor-7 cycle, often a ii–V–I flavor or Imaj7–vi7–ii7–V7. “Chill Float” (Cmaj7–Am7–Fmaj7–G7) is a friendly example: glowing majors, a mellow minor 7, and a poised dominant that sends you around again." },
        { q: "Do I need to know jazz theory to use these?", a: "No. Play the card, watch the colors, and read the degree words. The roman numerals show the job of each chord in the key; the quality word (glow, mellow, poised) is the extra color. Theory can come later if you want it." },
        { q: "Guitar or piano for jazz and R&B?", a: "Piano is a natural home, but a clean electric guitar with light arpeggios is just as useful. Switch on the board and keep the key the same to compare voicings." },
        { q: "How do I turn a triad progression into a jazzier one?", a: "Raise major chords to maj7 and minor chords to m7, then listen. If the loop gets muddy, keep the V as a dominant 7 so it still points home. Several cards here are already that transformation, done for you." },
      ],
      zh: [
        { q: "这个页面上典型的爵士和弦进行是什么样？", a: "一段短的大七、小七循环，常常带点 ii–V–I 的味道，或 Imaj7–vi7–ii7–V7。「松弛漂浮」（Cmaj7–Am7–Fmaj7–G7）就很好友：微醺的大七、慵懒的小七，再加一个待发的属七把你送回去。" },
        { q: "不会爵士乐理也能用这些吗？", a: "可以。先播放卡片，看颜色，读级数词。罗马数字说明和弦在调里的工作；质量词（微醺、慵懒、待发）是多出来的那层颜色。乐理想学可以以后再学。" },
        { q: "爵士和 R&B 用吉他还是钢琴？", a: "钢琴是很自然的家，但干净电吉他配轻轻琶音也同样好用。在控制条上换乐器、保持同一调，就能比较不同的排列。" },
        { q: "怎样把三和弦进行变得更有爵士味？", a: "把大三升成大七，小三升成小七，再听。如果循环变浑，就把 V 留成属七，让它仍然指向家里。这里好几张卡片已经是这种变化，直接给你听。" },
      ],
    },
  },
  "j-pop": {
    "intro": {
      "en": "J-pop and anime chord progressions cover more than one emotional recipe. The Royal Road loop IV–V–iii–vi is a useful starting point, not a definition of the whole style. These {count} playable examples also include descending bass, simple diatonic movement, seventh-chord colors and a longer J-rock sequence. Open a listening pick below and press ▶ Play to compare the chord movement on piano or guitar. Then change the key for your voice and try a melody over the loop. The example names are catalogue labels, not claims about specific released songs; rhythm, melody and arrangement complete the style.",
      "zh": "J-Pop 和动漫和弦进行不止一种情绪配方。王道循环 IV–V–iii–vi 是好入口，却不能代表整个风格。这里的 {count} 条可试听示例还包含下行低音、自然音阶内的和弦运动、七和弦色彩和较长的日系摇滚乐句。打开下面的推荐，在详情页点 ▶ 播放，用钢琴或吉他对比和声走向；再按人声音区换调，跟着循环试旋律。这些名称是曲库标签，不是对某首已发行歌曲的引用；节奏、旋律和编曲也决定风格。"
    },
    "faq": {
      "en": [
        {
          "q": "What is the Royal Road progression in J-pop?",
          "a": "A common form is IV–V–iii–vi: F–G–Em–Am in C major. Heroic Anthem in this catalogue plays that sequence. Beginning on IV and ending on vi gives a useful contrast to loops that settle on I, but the perceived emotion still depends on the melody and performance."
        },
        {
          "q": "Are all J-pop and anime chord progressions IV–V–iii–vi?",
          "a": "No. This collection also includes C–G/B–Am–G with descending bass, Dm–G–C–Am, and major-seventh colors. Royal Road is one recurring option, not a rule for J-pop, anime openings or a particular mood."
        },
        {
          "q": "Can I use these examples for a J-rock chord progression?",
          "a": "Try J-Rock Fire: C–G–Am–Em–F–G–C (I–V–vi–iii–IV–V–I). It is a longer phrase to compare with the four-chord loops, not a formula for every J-rock song. Guitar attack, bass, drums and vocal phrasing can change the energy of the same harmony."
        },
        {
          "q": "How do I practice J-pop progressions on guitar or piano?",
          "a": "First listen to the whole loop, then learn the chord changes slowly. In Anime Opening, G/B means a G chord with B in the bass; on piano, keep that descending bass audible. Choose a comfortable key in the player, sing a short melody and try a contrasting loop for another section."
        }
      ],
      "zh": [
        {
          "q": "J-Pop 里的王道进行是什么？",
          "a": "常见形式是 IV–V–iii–vi，在 C 大调是 F–G–Em–Am。曲库里的「王道热血」就是这一顺序。从 IV 开始、在 vi 结束，可以和落回 I 的循环形成对比，但实际情绪仍取决于旋律和演奏。"
        },
        {
          "q": "所有日系和动漫进行都是 IV–V–iii–vi 吗？",
          "a": "不是。这里也有下行低音 C–G/B–Am–G、Dm–G–C–Am，以及大七色彩。王道只是反复出现的一个选项，并不是 J-Pop、动画片头或某种情绪必须遵守的规则。"
        },
        {
          "q": "这些示例能用来写日系摇滚吗？",
          "a": "可以先试「日系燃情」：C–G–Am–Em–F–G–C（I–V–vi–iii–IV–V–I）。它提供比四和弦循环更长的乐句，不能代表所有 J-rock 歌曲。吉他的起音、贝斯、鼓和人声分句都会改变同一和声的能量。"
        },
        {
          "q": "钢琴或吉他怎么练日系进行？",
          "a": "先听完整循环，再慢慢练换和弦。「动漫热血」中的 G/B 表示低音为 B 的 G 和弦；钢琴上注意保留下行低音。用播放器选择舒服的调，试唱短旋律，再给另一个段落选一条形成对比的循环。"
        }
      ]
    }
  },
  folk: {
    intro: {
      en: "Folk chord progressions favor open chords, sturdy I–IV–V families, and the occasional story-telling wrinkle — a ♭VII, a gentle relative minor — that feels like a gravel road rather than a plot twist. They suit acoustic guitar, group vocals, and songs that should still work around a campfire. This page has 9 folk progressions to hear on guitar or piano, with colors and fretboards. If you want something that strums easily in a living room, start with a bright major loop and only add a borrowed color when the verse needs dust.",
      zh: "民谣和弦进行喜欢开放和弦、结实的 I–IV–V 家族，偶尔再来一点叙事的皱褶——一个 ♭VII，或温柔的关系小调——更像一条砂石路，而不是剧情大转折。它们适合原声吉他、一起唱的人声，以及在篝火旁仍然成立的歌。这个页面有 9 条民谣进行，吉他或钢琴都能听，也有颜色和指板。如果想在客厅里就能扫起来，先从明亮的大调循环开始；只有主歌需要一点尘土时，再加一个借入的颜色。",
    },
    faq: {
      en: [
        { q: "What are common folk chord progressions?", a: "I–IV–V and I–V–vi–IV cousins, often with open guitar shapes, plus the occasional ♭VII for a rustic lift. They stay singable. “Retro Fun” (C–Bb–F–G) is one wrinkle on that idea: a borrowed Bb gives the loop a dusty, roadside feel." },
        { q: "Guitar or piano for folk?", a: "Guitar is the usual campfire tool, especially with a strum pattern. Piano still works for ballad-like folk. Try both on the board; leave Bass & drums off if you want it closer to a living-room take." },
        { q: "How do I keep a folk progression from sounding like generic pop?", a: "Lean on open voicings, a slightly worn borrowed chord, and a melody that sits on the words. A single ♭VII or a walk to vi can be enough character." },
        { q: "Can I capo these shapes?", a: "Yes. Use the key menu as a capo substitute: the diagrams follow the new key. Or keep the pattern in C and capo on the guitar if that is how you like to think about it." },
      ],
      zh: [
        { q: "常见的民谣和弦进行有哪些？", a: "I–IV–V 以及 I–V–vi–IV 这类亲戚，常常配开放吉他把位，偶尔加一个 ♭VII 做质朴的抬升。它们要好唱。「复古乐趣」（C–Bb–F–G）就是这个想法的一个皱褶：借来的 Bb 给循环一点尘土和路边的感觉。" },
        { q: "民谣用吉他还是钢琴？", a: "吉他是更常见的篝火工具，尤其是扫弦。偏民谣叙事的慢歌用钢琴也可以。在控制条上两种都试试；想更接近客厅录音，就把贝斯和鼓关掉。" },
        { q: "怎样避免民谣进行听起来像普通流行？", a: "多用开放的排列，放一个稍微带磨损的借入和弦，旋律贴着词走。一个 ♭VII，或走到 vi，往往就够有性格。" },
        { q: "这些把位可以加变调夹吗？", a: "可以。把调号菜单当成变调夹：指板图会跟着新调走。或者心里仍按 C 的型来想，再在吉他上夹品，随你习惯。" },
      ],
    },
  },
  "c-pop": {
    intro: {
      en: "C-pop and guofeng chord progressions often mix a retro city-night glow with modal or borrowed colors that feel a little older than a straight pop hook. You may hear a descending bass, a wistful minor, or a major 7 that feels like neon on wet streets. This page has 10 C-pop progressions to play on piano or guitar, with colors to show where the night turns. Use them for mandopop-style ballads, retro city songs, and themes that want a hint of tradition without leaving a contemporary groove.",
      zh: "华语流行和国风和弦进行，常常把复古的城市夜色，和比直白流行钩子更老一点的调式或借入颜色混在一起。你可能会听到下行的低音、怀想的小调，或像湿路上霓虹一样的大七。这个页面有 10 条华语流行进行，钢琴或吉他都能弹，颜色会标出夜色在哪里转弯。适合华语抒情、复古城市歌，以及想带一点传统意味、却又不离开当代律动的主题。",
    },
    faq: {
      en: [
        { q: "What makes a progression feel like C-pop or guofeng?", a: "A contemporary pop loop with one older or more cinematic color — a descending walk, a borrowed flat, or a glowing major 7. The feeling is often nocturnal or slightly nostalgic rather than purely bright." },
        { q: "Which progression should I try first on this page?", a: "“City Night” (C–Bb–Am–G) is a clear descending mood: home, a borrowed ♭VII, longing, then tension. It is easy to hear as a city-pop or night-drive bed. Open the card, then explore neighboring loops for more or less haze." },
        { q: "Can I use these for a guofeng-inspired melody?", a: "Yes, though the harmonic bed is only half of that style. Try a progression with borrowed or wistful colors, keep the arrangement spare, and let the melody carry the mode." },
        { q: "Piano or guitar for C-pop ballads?", a: "Piano is a natural ballad home; a clean guitar also works for lighter city songs. Switch on the board and use a slower style if the lyric needs air." },
      ],
      zh: [
        { q: "怎样的进行会有华语流行或国风的感觉？", a: "一个当代流行循环，再加上一种更老或更有电影感的颜色——下行、借入的降号，或微醺的大七。感觉常常偏夜里，或带一点怀旧，而不是一味明亮。" },
        { q: "这个页面上先弹哪一条？", a: "「城市夜晚」（C–Bb–Am–G）是清楚的下行心情：家、借来的 ♭VII、想念，然后紧张。很容易听成城市流行或夜车低床。打开卡片，再看旁边的循环要更雾还是更清楚。" },
        { q: "国风旋律也能铺在这些进行上吗？", a: "可以，不过和声只是这种风格的一半。选带借入或怀念颜色的进行，编配留白，让旋律去承担调式。" },
        { q: "华语抒情用钢琴还是吉他？", a: "钢琴是很自然的抒情位置；更轻的城市歌用干净吉他也可以。在控制条上切换，歌词需要空气时就用更慢的弹法。" },
      ],
    },
  },
  vaporwave: {
    intro: {
      en: "Vaporwave chord progressions stretch a nostalgic shine: big major 7s, slow harmonic movement, and a sense that the loop is playing from an old mall or a late-night VHS. The colors glow more than they hook. This page has 8 vaporwave progressions to hear on piano or guitar. If you want that retro-dream haze, linger on maj7 voicings and give each chord more time than a pop chorus would. A clean, slightly distant tone usually fits better than a tight funk attack.",
      zh: "蒸汽波和弦进行拉开的是一层怀旧的光：大大的大七、慢慢走的和声，以及这段循环像从旧商场或深夜录像带里放出来。颜色更多是在发光，而不是急着做钩子。这个页面有 8 条蒸汽波进行，钢琴或吉他都能听。想要那种复古梦雾，就在大七上多待一会儿，每个和弦都比流行副歌更久一点。干净、稍微远一点的音色，通常比紧的放克起手更合适。",
    },
    faq: {
      en: [
        { q: "What chords show up in vaporwave progressions?", a: "Slow major-7 chains are a hallmark — think glowing Imaj7, IVmaj7, and their neighbors, sometimes shifting by whole steps. The feeling is lush and a little unmoored, not a tight cadence every bar." },
        { q: "What should I try first here?", a: "“Retro Dreamy” (Abmaj7–Bbmaj7–Cmaj7–Fmaj7) is a wide, glowing walk. Hear it in the written key, then transpose if you want it lower and even more midnight." },
        { q: "Does vaporwave have to be in a major key?", a: "It often lives in a bright, floating major world, but you can shade it with a mellow minor 7. The style cares more about pace and sheen than about staying strictly major." },
        { q: "How should I produce a loop like this?", a: "Give the chords room: slow piano or a clean guitar, maybe Bass & drums at a low level. The progression already has the nostalgia; you do not need to over-arrange it." },
      ],
      zh: [
        { q: "蒸汽波进行里常见哪些和弦？", a: "慢慢走的大七链条是标志——微醺的 Imaj7、IVmaj7 和它们的邻居，有时整级整级地移。感觉是绵密的、有点无锚的，而不是每一小节都紧紧收束。" },
        { q: "这里先弹哪一条？", a: "「复古梦」（Abmaj7–Bbmaj7–Cmaj7–Fmaj7）是一次很宽、会发光的走位。先按谱面的调来听，想更低、更午夜，再移调。" },
        { q: "蒸汽波一定要在大调吗？", a: "它常常待在明亮、漂着的大调世界里，但你也可以用慵懒的小七来染色。这个风格更在乎速度和光泽，而不是严格停在大调。" },
        { q: "这种循环该怎么制作？", a: "给和弦留空间：慢钢琴或干净吉他，贝斯和鼓可以开得很低。进行本身已经有怀旧，不必编得太满。" },
      ],
    },
  },
  darkcore: {
    intro: {
      en: "Darkcore chord progressions push the shadow further: heavier flat-side walks, tighter dissonance, and loops that feel more like a night drive than a sad ballad. They share DNA with the dark mood page, but this style tag gathers the ones that lean aggressive or cinematic-grim rather than only fragile. This page has 17 darkcore progressions to hear on piano or guitar. Start with a descending villain-like march, then look for diminished or mysterious colors when you need the tension to spike.",
      zh: "暗核和弦进行把影子再推远一点：更重的降号下行、更紧的不协和，循环更像夜车，而不是伤感慢歌。它们和暗黑心情页有共同的基因，但这个风格标签收的是更凶、或更阴的电影感，而不只是易碎。这个页面有 17 条暗核进行，钢琴或吉他都能听。先从一个下行的反派式进行开始，需要紧张突然抬高时，再去找减和弦或神秘的颜色。",
    },
    faq: {
      en: [
        { q: "How is darkcore different from the dark mood page?", a: "The dark mood page is the full collection of darker atmospheres. Darkcore is a style tag on the heavier, more grim or driving loops inside (and beside) that world. Use this page when you want the sharper edge." },
        { q: "What is a good first darkcore progression?", a: "“Villain March” (C–Bb–Ab–G) is a straight descending threat that is easy to hear and play. If you need more unease, move on to cards with diminished or ♭II colors." },
        { q: "Can these work in electronic music, not just guitar songs?", a: "Yes. The harmonic move is the same under a synth or a piano. Hear it here with a sampled instrument, then drop the pattern into a DAW in any key." },
        { q: "How do I keep darkcore chords from clashing with a vocal?", a: "Leave the midrange less crowded, and avoid stacking extra tensions on every beat. The colors are already tense; a simpler melody often sits better on top." },
      ],
      zh: [
        { q: "暗核和暗黑心情页有什么不一样？", a: "暗黑心情页是所有偏暗气氛的全集。暗核是其中（以及旁边）更重、更阴或更往前开的那些风格标签。想要更锐的那一边，就用这一页。" },
        { q: "暗核入门先弹哪一条？", a: "「反派进行」（C–Bb–Ab–G）是直白的下行压迫，好听也好弹。需要更不安时，再走到带减和弦或 ♭II 的卡片。" },
        { q: "电子乐也能用这些吗，不一定是吉他歌？", a: "可以。和声进行在合成器或钢琴下是一样的。先在这里用采样乐器听，再把这个型按任意调放进宿主。" },
        { q: "怎样避免暗核和弦和人声打架？", a: "中音区少堆一点，不要在每一拍都叠额外的紧张。颜色本身已经够紧，上面的旋律往往更简单更好坐。" },
      ],
    },
  },
  indie: {
    intro: {
      en: "Indie and bittersweet chord progressions live in the space between a smile and a bruise. A bright pop shape with one sadder turn, or a minor loop that still lifts, is often enough. This page has 11 indie progressions to hear on guitar or piano, with colors that show where the bittersweet lands. If you are writing a bedroom or college-radio kind of hook, start with a familiar vi–IV–I–V wheel and then borrow a neighbor from this list when the chorus needs a lump in the throat.",
      zh: "独立和苦甜的和弦进行，住在微笑和淤青之间。一个明亮的流行型里拐一次更伤的弯，或一段仍然会抬起来的小调循环，往往就够了。这个页面有 11 条独立进行，吉他或钢琴都能听，颜色会标出苦甜落在哪里。如果你在写卧室或校园电台那种钩子，先从熟悉的 vi–IV–I–V 轮转开始；副歌需要嗓子眼里那一下时，再从这张表里借一个邻居。",
    },
    faq: {
      en: [
        { q: "What makes an indie progression sound bittersweet?", a: "A major hook that spends time on vi or iii, or a minor start that still finds a lift. The feeling is mixed on purpose. You should be able to hum it and still feel a little ache." },
        { q: "What should I try first?", a: "“Bright Pop” (Am–F–C–G, vi–IV–I–V) is a classic bittersweet wheel: it begins in longing and keeps finding home. Hear it here, then browse siblings that add sevenths or a borrowed color." },
        { q: "Guitar or piano for indie songs?", a: "Both are common. A clean guitar strum or arpeggio is a typical texture; piano can make the same loop more intimate. Switch on the board and keep the key." },
        { q: "How do I avoid sounding like every other I–V–vi–IV song?", a: "Change the starting degree, add one quality (a seventh or a sus), or borrow a single flat. Several cards on this page are already small twists on familiar wheels." },
      ],
      zh: [
        { q: "独立进行怎样才会有苦甜的感觉？", a: "一个大调和钩子把时间花在 vi 或 iii 上，或从小调起却仍能找到抬升。这种感觉是故意混在一起的。你应该能哼出来，同时又觉得有一点隐痛。" },
        { q: "先弹哪一条？", a: "「明亮流行」（Am–F–C–G，vi–IV–I–V）是经典的苦甜轮转：从想念起，又不断找到家。先在这里听，再看那些加上七和弦或借入颜色的兄弟姐妹。" },
        { q: "独立歌曲用吉他还是钢琴？", a: "两种都很常见。干净的吉他扫弦或琶音是典型织体；钢琴能让同一段循环更靠近。在控制条上换，调保持不变。" },
        { q: "怎样避免听起来又是一条 I–V–vi–IV？", a: "换一个起头的级数，加一种质量（七和弦或挂留），或只借一个降号。这一页好几张卡片，已经是熟悉轮转上的小扭转。" },
      ],
    },
  },
  pop: {
    intro: {
      en: "Pop chord progressions are built to be remembered in one listen: short cycles, a clear hook, and a path that still feels like coming home. I–V–vi–IV and vi–IV–I–V are famous for a reason, but sevenths and small borrowed colors can keep a chorus from sounding like a template. This page has 15 pop progressions to hear on piano or guitar, with colors and fretboards. Use them for radio-style hooks, then hop to a neighboring card when the second chorus needs a slightly fresher dress.",
      zh: "流行和弦进行要让人听一遍就记住：短循环、清楚的钩子，以及一条仍然像回家的路。I–V–vi–IV 和 vi–IV–I–V 会出名是有原因的，但七和弦和一点点借入的颜色，能让副歌不像模板。这个页面有 15 条流行进行，钢琴或吉他都能听，也有颜色和指板。先用它们写电台式的钩子；第二段副歌需要一件稍新的衣服时，再跳到旁边的卡片。",
    },
    faq: {
      en: [
        { q: "What are the most common pop chord progressions?", a: "I–V–vi–IV and vi–IV–I–V are the household names, along with plain I–IV–V. You will meet them (and close cousins with sevenths) on this page. The roman numerals stay the same in every key." },
        { q: "Which pop progression should a beginner learn first?", a: "“Jazzy Classic” (Am7–Dm7–G7–Cmaj7) is a smooth vi7–ii7–V7–Imaj7 that still behaves like a pop cadence, or start with a triad wheel on the happy page such as I–V–vi–IV. Hear one here, then change keys until it sits under your voice." },
        { q: "How do I make a pop progression sound less generic?", a: "Keep the short cycle, but change one quality — a maj7 on I, a m7 on vi — or start the loop on a different degree. The quality badges on the cards show those small changes at a glance." },
        { q: "Can I use these for both verse and chorus?", a: "Yes. Many songs use the same four chords and change the melody or rhythm. Others borrow a second pattern from this list for the chorus only. Listen to two neighboring cards and assign one to each section." },
      ],
      zh: [
        { q: "最常见的流行和弦进行有哪些？", a: "I–V–vi–IV 和 vi–IV–I–V 是家里都听过的名字，再加上直白的 I–IV–V。这个页面里你会遇到它们，以及加上七和弦的近亲。换到任何调，罗马数字都一样。" },
        { q: "新手先学哪条流行进行？", a: "「爵士经典」（Am7–Dm7–G7–Cmaj7）是顺滑的 vi7–ii7–V7–Imaj7，听起来仍像流行终止；或者先去元气页听三和弦的 I–V–vi–IV。在这里听一条，再换调，直到它坐在你的嗓音下面。" },
        { q: "怎样让流行进行不那么套模板？", a: "循环还是要短，只改一种质量——I 上的大七，vi 上的小七——或换一个起头的级数。卡片上的质量记号会让这些小变化一眼能看见。" },
        { q: "主歌和副歌可以用同一套吗？", a: "可以。很多歌用同一组四和弦，只改旋律或节奏。也有人只在副歌从这张表里再借一套。听相邻的两张卡片，一段用一套。" },
      ],
    },
  },
  rock: {
    intro: {
      en: "Rock and punk chord progressions like a strong stride: power-friendly majors, a stomping I–IV–V, or a rebel ♭VII that feels like a chorus shouting back. They do not need many chords, but they do need a clear push. This page has 18 rock progressions to hear on guitar (or piano), with colors and diagrams for each shape. If you want something that strums or riffs easily, start with a tight I–V–IV loop; add a borrowed flat when the chorus should sneer a little.",
      zh: "摇滚和朋克和弦进行喜欢迈得很稳：适合大力和弦的大三、踩着走的 I–IV–V，或像副歌在回喊的叛逆 ♭VII。它们不需要很多和弦，但需要一次清楚的向前推。这个页面有 18 条摇滚进行，用吉他（或钢琴）都能听，每个形状都有颜色和指板。想要容易扫或容易riff的，先从紧的 I–V–IV 循环开始；副歌需要一点点撇嘴时，再加一个借入的降号。",
    },
    faq: {
      en: [
        { q: "What is a classic rock chord progression?", a: "I–IV–V and I–V–IV are the workhorses, often with a ♭VII for a bigger, more rebellious chorus. “Teen Rebel” (C–G–F–C) is a tight I–V–IV–I you can already shout over. Power-chord the same numerals on guitar if you want more grit." },
        { q: "Do these work with power chords?", a: "Most of them do, especially loops without delicate maj7 colors. Play the card, then grab roots and fifths on the guitar. The roman numerals still tell you where home is." },
        { q: "How do I make a punk-like progression?", a: "Keep it short, mostly major, and a little rude: I, IV, V, and maybe ♭VII, played fast. Several rock cards on this page are already in that family. Use a strum style and consider turning backing on for a band feel." },
        { q: "Can I play these on piano too?", a: "Yes. The harmonic push is the same. Piano will sound less like a garage, more like a piano-rock arrangement, which some of these loops can also use." },
      ],
      zh: [
        { q: "经典的摇滚和弦进行是什么？", a: "I–IV–V 和 I–V–IV 是劳模，副歌里常常再加一个 ♭VII，变得更大、更叛逆。「少年叛逆」（C–G–F–C）就是紧的 I–V–IV–I，已经可以在上面喊。想更粗，就在吉他上按同样的罗马数字改成力和弦。" },
        { q: "这些能改成力和弦吗？", a: "大多可以，尤其是没有精致大七的循环。先听卡片，再在吉他上抓根音和五音。罗马数字仍然会告诉你家在哪里。" },
        { q: "怎样做出偏朋克的进行？", a: "要短，大多是大三，还要有一点粗鲁：I、IV、V，也许再加 ♭VII，弹快一点。这一页好几个摇滚卡片已经是这一家。用扫弦，想要乐队感就打开伴奏。" },
        { q: "钢琴也能弹这些吗？", a: "可以。和声上的推力是一样的。钢琴听起来会少一点车库，多一点钢琴摇滚，这些循环里有一部分也吃这套。" },
      ],
    },
  },
  "cinematic-style": {
    intro: {
      en: "Film and story chord progressions are cousins of the cinematic mood: cues for a scene, a memory, or a character walking into frame. This style page gathers 12 of those loops, including ones that also live under sad or story-like tags. Hear them on piano or guitar, and watch the borrowed and lifted colors — those are usually the cut to a wide shot. Use this list when you are scoring a short scene or writing a story song that should feel bigger than a pop hook.",
      zh: "影视和故事和弦进行，是电影感心情的表亲：为场面、回忆，或一个人走进画面而写的提示乐。这个风格页收了 12 条这样的循环，也包括同时待在伤感或叙事标签下的。用钢琴或吉他来听，并注意那些借入和抬起来的颜色——它们通常就是切到大远景的那一刀。为短场面配乐，或写一首应该比流行钩子更大的叙事歌时，就用这张表。",
    },
    faq: {
      en: [
        { q: "How is this film-and-story page different from Cinematic Story?", a: "Cinematic Story is the mood collection. This page is the style tag for film-like and story-like progressions, including some that also appear under other moods such as sad. Use it when you are thinking “cue” more than “playlist mood.”" },
        { q: "What is a good first cue to try?", a: "“Lonely” (Am–Em–F–C) is a simple emotional bed: longing, a wistful neighbor, then an opening toward home. It works as a quiet scene or a verse. Look next door for borrowed chords when the camera should widen." },
        { q: "Piano or guitar for a film-style cue?", a: "Piano is the usual picture, but a slow guitar arpeggio can feel just as narrative. Try both; keep Bass & drums off for a cue, on if the scene has a pulse." },
        { q: "Can I loop these under dialogue?", a: "Yes, if the cycle is gentle and not too busy. Choose a progression without constant dominant punches, lower the arrangement, and let the colors move slowly." },
      ],
      zh: [
        { q: "这个影视故事页和「电影感故事」心情页有什么不同？", a: "「电影感故事」是心情全集。这一页是影视、故事类进行的风格标签，也包括一些同时出现在伤感等心情里的。当你想的是「提示乐」而不是「播放列表心情」时，就用它。" },
        { q: "先试哪一条提示乐？", a: "「孤单」（Am–Em–F–C）是简单的情绪垫：想念、怀念的邻居，再向家里敞开。适合安静场面或主歌。镜头需要变宽时，再看旁边带借入和弦的。" },
        { q: "影视风提示乐用钢琴还是吉他？", a: "钢琴更常见，但慢的吉他琶音同样有叙事感。两种都试试；做提示乐时关掉贝斯和鼓，场面本身有脉搏再打开。" },
        { q: "这些可以在对白下面循环吗？", a: "可以，只要循环温和、不太忙。选没有不停属和弦撞击的进行，把编配降低，让颜色慢慢走。" },
      ],
    },
  },
  ambient: {
    intro: {
      en: "Ambient and post-rock chord progressions are about space as much as harmony. A loop may move slowly, hover on a glowing major 7, or refuse to cadence so a guitar can bloom. This page has 14 ambient progressions to hear on piano or guitar, with colors that stay easy to read even when the music is slow. If you are writing a wash, a coda, or a quiet post-rock build, start with a major-7 bed and give each chord more bars than a pop song would ever allow.",
      zh: "氛围和后摇和弦进行，空间和和声一样重要。一段循环可能走得很慢，停在微醺的大七上，或不肯收束，好让吉他慢慢绽开。这个页面有 14 条氛围进行，钢琴或吉他都能听，即使音乐很慢，颜色仍然好认。如果你在写一层铺底、一个尾声，或安静的后摇堆叠，先用大七做床，每个和弦都比流行歌肯给的小节更多。",
    },
    faq: {
      en: [
        { q: "What makes an ambient chord progression work?", a: "Slow change and open color: major 7s, sus chords, and cadences that arrive late or not at all. The loop should leave air for texture. If every bar punches to a new hook, it will not feel ambient." },
        { q: "What should I play first on this page?", a: "“Velvet Jazz” (Cmaj7–Am7–Fmaj7–G) is a soft, glowing bed that already wants to hover. Hear it on piano with a slow style, then try neighboring cards if you want even less cadence." },
        { q: "Do I need lots of effects to use these?", a: "No. Reverb helps the style, but the harmonic pace is the main ingredient. Start dry on this page so you can hear the colors, then add space in your own session." },
        { q: "Guitar or piano for post-rock style loops?", a: "Both. Piano can hold the bed; guitar can bloom on top (or the other way around). The board lets you preview either before you arrange." },
      ],
      zh: [
        { q: "氛围和弦进行怎样才成立？", a: "变化要慢，颜色要开阔：大七、挂留，以及很晚才到、或根本不到的终止。循环要给织体留空气。如果每一小节都冲向新的钩子，它就不会有氛围。" },
        { q: "这个页面先弹哪一条？", a: "「丝绒爵士」（Cmaj7–Am7–Fmaj7–G）是软而微醺的床，已经想停在那里。用慢的钢琴弹法来听，想更少终止时，再试旁边的卡片。" },
        { q: "一定要很多效果器才能用这些吗？", a: "不用。混响对这种风格有帮助，但主料是和声的步速。先在这个页面干着听，把颜色听清，再在自己的工程里加空间。" },
        { q: "后摇式循环用吉他还是钢琴？", a: "都可以。钢琴可以托住底，吉他在上面绽开（反过来也行）。控制条让你在编配前先预听任意一种。" },
      ],
    },
  },
  world: {
    intro: {
      en: "Funk, flamenco and reggae chord progressions care as much about the pocket as the harmony. A short cycle, a rhythmic accent, and sometimes a bright chord in a surprising place — that is the common thread. This page has 13 of those world-groove progressions to hear on guitar or piano, with colors and fretboards. If you want something that moves, start with a simple major loop and turn Bass & drums on; then look for cards with a stronger pull when the groove should snap.",
      zh: "放克、弗拉门戈和雷鬼和弦进行，口袋和和声一样重要。一段短循环、一个节奏重音，有时再在意外的地方放一个明亮和弦——这就是共同的线。这个页面有 13 条这样的世界律动进行，吉他或钢琴都能听，也有颜色和指板。想要会动的，先从简单的大调循环开始，并打开贝斯和鼓；需要律动更响亮地咬合时，再去找牵引更强的卡片。",
    },
    faq: {
      en: [
        { q: "What should I try first on this funk and world-groove page?", a: "“Bright Pop” (Am–F–C–G) already has a bounce you can funk or reggae-ify with rhythm. Turn on Bass & drums and a guitar funk style to hear the pocket, then explore more specific loops on the rest of the page." },
        { q: "Do funk and reggae use different chords than pop?", a: "Not always. Many grooves use familiar I, IV, V and vi colors, then get their identity from rhythm and voicing. Some loops add a dominant or a lifted chord for extra snap. The difference is often how you play them." },
        { q: "Can I play flamenco-like ideas from these charts?", a: "These are short harmonic sketches, not full palo forms. Use a loop with a strong pull or a bright major in a minor neighborhood, then let your right-hand rhythm do the stylistic work." },
        { q: "Guitar or piano for these grooves?", a: "Guitar is a natural fit, especially with backing on. Piano can still preview the harmony clearly. Switch instruments and keep the same key to compare." },
      ],
      zh: [
        { q: "这个放克和世界律动页先弹哪一条？", a: "「明亮流行」（Am–F–C–G）已经有一份弹跳，用节奏就能把它放克化或雷鬼化。打开贝斯和鼓，再用电吉他的放克弹法听口袋，然后去看这一页其余更具体的循环。" },
        { q: "放克和雷鬼的和弦跟流行不一样吗？", a: "不一定。很多律动用的是熟悉的 I、IV、V、vi 颜色，身份来自节奏和排列。有的循环会加一个属和弦或抬起来的和弦，让咬合更响。差别常常在怎么弹。" },
        { q: "这些图表能当弗拉门戈来用吗？", a: "它们是短的和声草稿，不是完整的 palo 形式。选一段牵引强、或在小调邻居里放了明亮大三的循环，再让右手节奏去完成风格。" },
        { q: "这些律动用吉他还是钢琴？", a: "吉他很自然，尤其是打开伴奏的时候。钢琴仍然能把和声预听得很清楚。换乐器、保持同一调，就能比较。" },
      ],
    },
  },
};

export function pageCopy(page) {
  const key = page.kind === "style" ? page.stem : page.id;
  const copy = PAGE_COPY[key] || PAGE_COPY[page.id];
  if (!copy || !["groove", "j-pop"].includes(page.id)) return copy;
  const count = (page.kind === "mood" ? itemsForMood(page.id) : itemsForStyle(page.id)).length;
  return { ...copy, intro: Object.fromEntries(Object.entries(copy.intro).map(([lang, text]) => [lang, text.replace("{count}", count)])) };
}

function wordCount(s) {
  return (s.trim().match(/[A-Za-z0-9’']+|[\u4e00-\u9fff]/g) || []).length;
}

export function introWordCount(page, lang) {
  const c = pageCopy(page);
  return c ? wordCount(c.intro[lang]) : 0;
}
