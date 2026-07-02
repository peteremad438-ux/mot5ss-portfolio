const hymns = [
  {
    id: 1,
    name: "الهوس الثالث",
    cat: "الحان التسبحة",
    sub: "( تسبحة الثلاث فتيه في اتون النار حنانيا وعزاريا وميصائيل)",
    dur: "9:06",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781117145/hoos3-1_oysvf0.mp3",
  },
  {
    id: 2,
    name: "اسمو ابتشويس",
    cat: "الحان التسبحة",
    sub: "(  لحن اسمو ابتشويس للثلاث فتية القديسين)",
    dur: "5:29",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781117792/hoos5-1_ng43cs.mp3",
  },
  {
    id: 3,
    name: "هوس ايروف",
    cat: "الحان التسبحة",
    sub: "( لحن هوس ايروف لحن قبطي أصيل للتسبحة )",
    dur: "8:36",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781118041/hoos4-1_wyrvxv.mp3",
  },
  {
    id: 4,
    name: "اري هوتشاسف",
    cat: "الحان التسبحة",
    sub: "( لحن اريهوتشاسف لحن قبطي أصيل للتسبحة)",
    dur: "7:14",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781118125/hoos6-1_lif1rv.mp3",
  },
  {
    id: 5,
    name: "اريبصالين",
    cat: "الحان التسبحة",
    sub: "( لحن يوناني يصلي في التسبحة)",
    dur: "9:52",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781118268/arepsalin_wjulse.mp3",
  },
  {
    id: 6,
    name: "البولس قبطي",
    cat: "الحان القداس",
    sub: "(  البولس قبطي)",
    dur: "3:48",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781118403/polos_bnvaki.mp3",
  },
  {
    id: 7,
    name: "الكاثوليكون قبطي",
    cat: "ألحان القداس",
    sub: " (  الكاثوليكون قبطي) ",
    dur: "2:15",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781118534/kaso_fjfeqy.mp3",
  },
  {
    id: 8,
    name: "الابركسيس قبطي",
    cat: "الحان القداس",
    sub: "( الابركسيس قبطي)",
    dur: "4:01",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781118625/braks_f4dyrp.mp3",
  },
  {
    id: 9,
    name: "المزمور السنوي",
    cat: "الحان القداس",
    sub: "( المزمور السنوي)",
    dur: "1:05",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781118722/mazmor_onxsrn.mp3",
  },
  {
    id: 10,
    name: "الهوس الكبير   + اللي الهوس",
    cat: "الحان التسبحة",
    sub: "(لحن الهوس الكبير  )",
    dur: "40:35",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781120693/freecompress-hosbig_bxk71h.mp3",
  },
  {
    id: 11,
    name: "السبع طرائق",
    cat: "الحان القداس",
    sub: "(لحن السبع طرائق)",
    dur: "45:11",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781119028/seven_gnkh2c.mp3",
  },
  {
    id: 12,
    name: "بي ابنفما",
    cat: "الحان القداس",
    sub: "(لحن حلول الروح القدس)",
    dur: "20:34",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781119155/pepnfma_vbmppc.mp3",
  },
  {
    id: 13,
    name: "كاطاني خورس",
    cat: "الحان القداس",
    sub: "(  كاطاني خوروس التوزيع)",
    dur: "13:36",
    src: "https://res.cloudinary.com/dt0aabbho/video/upload/v1781119261/katane_qsb1cd.mp3",
  },
];

const categories = ["الكل"];

const hazzatData = [
  {
    num: "1",
    title: "الهوس الثالث",
    color: "#5C1A1A",
    notation: "لحن الهوس الثالث",
    tags: ["سنوي", "طريقة سبت الفرح"],
    desc: "تسبحة الثلاث فتية في اتون النار وكلمة هوس هي كلمة قبطية وتعني تسبيح والهوس الثالث هو جزء من تتمة دانيال النبي ويصلي بعد لبش الهوس الثاني وفي سبت الفرح يصلي بعد صلاة عزاريا وقبل لحن اريبصالين.",
  },
  {
    num: "2",
    title: "لحن اسمو ابتشويس وهوس ايروف واري هوتشاسف",
    color: "#3A2A10",
    notation: " الثلاث الحان ",
    tags: ["سنوي فقط"],
    desc: "هذه الالحان عبارة عن اخر ربعين في الهوس الثالث ولهم نغمة مهيبة وفرحة و المرجع الكتابي لهم في الاصحاح الثالث من تتمة سفر دانيال",
  },
  {
    num: "3",
    title: "اريبصالين",
    color: "#3A2A10",
    notation: "لحن اريبصالين",
    tags: ["سنوي"],
    desc: "لحن اريبصالين لحن يوناني وهو أبصالية واطس للثلاثة فتية القديسين ويصلي بعد الهوس الثالث وقبل لحن تين اويه انسوك",
  },
  {
    num: "4",
    title: "البولس",
    color: "#2A1A4A",
    notation: " البولس قبطي",
    tags: ["سنوي", "فرايحي"],
    desc: "البولس القبطي يصلي بعد الهيتنيات وقبل البولس عربي",
  },
  {
    num: "5",
    title: "الكاثوليكون",
    color: "#1A3A1A",
    notation: " الكاثوليكون قبطي",
    tags: ["سنوي فقط"],
    desc: "الكاثوليكون قبطي يصلي بعد البولس عربي وقبل الكاثوليكون عربي",
  },
  {
    num: "6",
    title: "الابركسيس",
    color: "#5C1A1A",
    notation: " الابركسيس قبطي",
    tags: ["سنوي فقط"],
    desc: "الابركسيس قبطي يصلي بعد مرد الابركسيس وقبل الابركسيس عربي",
  },
  {
    num: "7",
    title: "المزمور السنوي",
    color: "#1A2F5C",
    notation: " المزمور السنوي",
    tags: ["سنوي"],
    desc: "المزمور السنوي يصلي قبل الانجيل مباشرة  ",
  },
  {
    num: "8",
    title: "الهوس الكبير  ",
    color: "#1A4A1A",
    notation: " لحن الهوس الكبير  ",
    tags: ["نغمة ثابتة"],
    desc: "كلمة هوس تعني تسبيح و يقال بعد نبوة ليلة عيد القيامة وقبل ابصالية آدام للقيامة علي الهوس الاول و هي قطعة من المزامير تصلي في الاعياد السيدية الكبري مثل عيد الميلاد والقيامة والغطاس وتصلي في تسبحة الصوم الكبير ويمكن ان يقال اول ربع باللحن الكبير",
  },
  {
    num: "9",
    title: "السبع طرائق",
    color: "#3A2A10",
    notation: "لحن السبع طرائق",
    tags: ["نغمة ثابتة"],
    desc: "لحن السبع طرائق كاملاً وهو عبارة عن الجزء الثاني من ذكصولوجية باكر آدام ويُصَلّى في رفع بخور باكر للثلاثة أعياد السيدية الكبرى (الميلاد - الغطاس - القيامة)، وهذا اللحن يتكون من 7 طرق و الطريقة الاولي باللحن المعروف والطريقة الثانية علي وزن بي اويك والثالثة افرحي يا مريم والرابعة لبش الهوس الثاني والخامسة لبش الهوس الاول والسادسة ايفول هيتين ماريا والسابعة لحن ابؤورو",
  },
  {
    num: "10",
    title: "بي ابنفما",
    color: "#2A1A4A",
    notation: "  لحن حلول الروح القدس ",
    tags: ["نغمة ثابتة"],
    desc: "يقال في صلاة السجدة الثالثة قبل أوشية الإنجيل و في قداس عيد العنصرة و أيضاً في سيامة الآباء البطاركة والمطارنة والأساقفة وفي تكريس الميرون وفى طقس سر الإكليل المقدس وفى طقس إستقبال الكاهن الجديد",
  },
  {
    num: "11",
    title: "كاطاني خورس",
    color: "#1A3A1A",
    notation: "لحن كاطاني خورس التوزيع ",
    tags: ["نغمة ثابتة"],
    desc: "لحن كاطاني خوروس يصلي بعد مزمور التوزيع من عيد القيامة الي عيد الصعود ويوجد منه لحن كبير يسمي كاطاني خوروس الحجاب",
  },
];

const quizCatDefs = [
  {
    id: "liturgy",
    icon: "⛪",
    title: "اسئلة عن طقس الالحان",
    count: "15 أسئلة",
  },
];
const quizData = {
  liturgy: [
    {
      q: "ماذا تعني كلمة هوس؟",
      a: ["تسبيح ", "مزمور ", "فرح", "نبوة"],
      correct: 0,
      exp: "كلمة هوس معناها تسبيح يا نجم",
    },
    {
      q: "كم عدد الهوسات الذي تصلي في التسبحة السنوية",
      a: ["4", "6 ", "2", "3"],
      correct: 0,
      exp: "الهوس الاول والثاني والثالث والرابع",
    },
    {
      q: "يصلي الهوس الثالث بعد لحن",
      a: [
        "اريبصالين",
        " لبش الهوس الثاني",
        "لبش الهوس الثالث ",
        "بعد تين ثينو",
      ],
      correct: 1,
      exp: "بيتصلي بعد لبش الهوس الثاني",
    },
    {
      q: "الثلاث فتية هم",
      a: [
        "حنانيا وعزاريا ودانييل ",
        " عزاريا وداود وميصائيل ",
        " حنانيا وعزاريا وميصائيل",
      ],
      correct: 2,
      exp: " حنانيا وعزاريا وميصائيل",
    },
    {
      q: "لحن اريبصالين هي ابصالية",
      a: ["واطس", "كيهي", "ادام", "جميع ما سبق"],
      correct: 0,
      exp: "واطس يا صاحبي",
    },
    {
      q: "يصلي البولس القبطي قبل ",
      a: ["هيتنيات", "اجيوس", "تي شوري", "البولس عربي"],
      correct: 3,
      exp: "بعد الهيتنيات وقبل البولس عربي اوعااا تصغرنااا",
    },
    {
      q: "يصلي الكاثوليكون القبطي ",
      a: [
        "بعد الكاثوليكون عربي",
        "بعد البولس عربي",
        "بعد قراءة الإنجيل",
        "عند رفع البخور",
      ],
      correct: 1,
      exp: "انا فخور بذكائك",
    },
    {
      q: "مرد الابركسيس خاص بــ",
      a: ["  المسيح", "الشهداء", "  العذراء", " لا شئ مما سبق "],
      correct: 2,
      exp: "انا فخور بذكائك",
    },
    {
      q: "متي يصلي السبع طرائق",
      a: [
        " عيد الرسل",
        " عشية ايام الاحاد ",
        " باكر الاعياد السيدية الكبري",
        "  الصوم الكبير فقط",
      ],
      correct: 2,
      exp: "مبهورين بيك  ",
    },
    {
      q: "  متي يصلي لحن كاطاني خوروس ",
      a: [
        " اثناء تقديم الحمل ",
        " قبل المزمور السنوي",
        " بعد مزمور التوزيع من عيد القيامة لعيد الصعود  ",
        "   في ايام الجمعى من الصوم الكبير ",
      ],
      correct: 2,
      exp: "ياسيدي ياسيدي   ",
    },
    {
      q: "لحن كاطاني خوروس يوجد منه لحن كبير؟  ",
      a: [" خطا ", " صحيح   "],
      correct: 1,
      exp: "  كاطاني خوروس الحجاب ",
    },
    {
      q: "يوجد 5 نغمات في الكنيسة",
      a: [" خطا ", " صحيح   "],
      correct: 0,
      exp: " 6 نغمااااااات",
    },
    {
      q: "لحن بي ابنفما هو لحن حلول الروح القدس؟  ",
      a: [" خطا ", " صحيح   "],
      correct: 1,
      exp: " هانت قربنا نخلص ",
    },
    {
      q: "كلمة ابركسيس تعني اعمال؟  ",
      a: [" خطا ", " صحيح   "],
      correct: 1,
      exp: "  لو تلاحط في القداس بنقول الابركسيس فصل من اعمال",
    },
    {
      q: " الطريقة الخامسة في لحن السبع طرائق علي وزن لبش الهوس الثاني؟",
      a: [" خطا ", " صحيح   "],
      correct: 0,
      exp: " لبش الهوس الاول.. وراجع طقس اللحن دة كويسس جدا جدا",
    },
  ],
  hymns_theory: [
    {
      a: [
        "آلة موسيقية قبطية",
        "علامة كتابية لتدوين اللحن",
        "نوع خاص من الألحان",
        "جزء من خدمة القداس",
      ],
      correct: 1,
      exp: "الهزة هي نظام قبطي أصيل لتدوين الألحان يعتمد على علامات توضح ارتفاع وانخفاض الصوت ومدة الأداء وطريقة الترتيل",
    },
    {
      q: "ما هو مصدر الموسيقى القبطية التاريخي؟",
      a: [
        "الموسيقى اليونانية فقط",
        "الموسيقى الفرعونية القديمة",
        "الموسيقى العربية",
        "الموسيقى الرومانية",
      ],
      correct: 1,
      exp: "الموسيقى القبطية تمتد جذورها إلى الحضارة الفرعونية القديمة وهي استمرار مباشر للموسيقى المصرية القديمة",
    },
    {
      q: "أي لحن يُعتبر الأساسي والأكثر استخداماً في الكنيسة القبطية؟",
      a: ["لحن آدام", "لحن أبصالية", "لحن كيريالي سون", "لحن الكيهك"],
      correct: 0,
      exp: "لحن آدام هو اللحن الأساسي الأقدم والأكثر استخداماً في الكنيسة القبطية ويُرتل طوال السنة الطقسية",
    },
    {
      q: "ما اسم الكتاب القبطي الذي يجمع ألحان الكنيسة السنوية للساعات؟",
      a: ["المقطيان", "الأبصلمودية", "القطمارس", "الطوبي"],
      correct: 1,
      exp: "الأبصلمودية هي الكتاب الذي يجمع ألحان المدائح والأبصاليات التي تُرتل في صلوات الساعات والأوقات المختلفة عبر العام",
    },
  ],
  calendar: [
    {
      q: "ما هو أول شهر في التقويم القبطي؟",
      a: ["توت", "بابه", "هاتور", "كيهك"],
      correct: 0,
      exp: "شهر توت هو أول شهور السنة القبطية ويوافق سبتمبر الميلادي ويبدأ في السادس عشر من سبتمبر في الغالب",
    },
    {
      q: "كم عدد أشهر التقويم القبطي؟",
      a: ["10 أشهر", "12 شهراً", "13 شهراً", "14 شهراً"],
      correct: 2,
      exp: "التقويم القبطي يتكون من 13 شهراً: 12 شهراً مدة كل منها 30 يوماً، وشهر صغير اسمه النسيء مدته 5 أو 6 أيام",
    },
    {
      q: "ما المثل الشعبي القبطي الخاص بشهر برمودة؟",
      a: [
        "برمودة ابن العبودة",
        "برمودة دق العمودة",
        "برمودة طيبة وهدودة",
        "برمودة سمكة وعودة",
      ],
      correct: 1,
      exp: '"برمودة دق العمودة" مثل قبطي شهير يُعبر عن قوة الحر في شهر برمودة الذي يوافق إبريل وفيه يقع عيد القيامة في الغالب',
    },
    {
      q: "ما هو صوم الرسل ومتى يبدأ؟",
      a: [
        "صوم بعد عيد الميلاد",
        "صوم بعد خمسين القيامة",
        "صوم قبل عيد مريم",
        "صوم قبل أسبوع الآلام",
      ],
      correct: 1,
      exp: "صوم الرسل يبدأ بعد انتهاء الخماسين المقدس أي بعد خمسين يوماً من القيامة ويمتد حتى عيد الرسولين بطرس وبولس",
    },
  ],
  saints: [
    {
      q: "لماذا سُمي الشهيد أبو سيفين بهذا الاسم؟",
      a: [
        "لأنه صنع السيوف",
        "يُصوَّر بسيفين: لكسر السجون والدفاع عن الإيمان",
        "لأنه قاتل في معركتين",
        "لأنه ورث سيفين من أبيه",
      ],
      correct: 1,
      exp: "الشهيد أبو سيفين يُصوَّر في الأيقونات حاملاً سيفين: أحدهما لكسر أبواب السجون وتحرير المسجونين والآخر رمزاً للدفاع عن الإيمان",
    },
    {
      q: "في أي يوم قبطي شهري تُحتفل الكنيسة بعيد السيدة العذراء مريم؟",
      a: ["يوم 7", "يوم 13", "يوم 21", "يوم 29"],
      correct: 2,
      exp: "الكنيسة القبطية تحتفل بعيد السيدة العذراء مريم في يوم 21 من كل شهر قبطي وهو يوم انتقالها المقدس إلى السماء",
    },
    {
      q: "ما هو الأيقونسطاس في الكنيسة القبطية؟",
      a: [
        "المذبح المقدس",
        "الحاجز بين الهيكل وصحن الكنيسة",
        "كرسي الأسقف",
        "طاولة القرابين",
      ],
      correct: 1,
      exp: "الأيقونسطاس هو الحاجز الخشبي أو الرخامي الذي يفصل بين الهيكل حيث الكهنة وصحن الكنيسة حيث المؤمنون وهو مزين عادة بالأيقونات المقدسة",
    },
  ],
};

let playingId = null,
  playing = false,
  currentIdx = 0,
  selectedCat = null,
  currentQs = [],
  currentQ = 0,
  score = 0,
  answered = false,
  progressTimer = null;

function showSection(sec, tab) {
  document
    .querySelectorAll(".section-panel")
    .forEach((p) => p.classList.remove("active"));
  document
    .querySelectorAll(".nav-tab")
    .forEach((t) => t.classList.remove("active"));
  document.getElementById("section-" + sec).classList.add("active");
  tab.classList.add("active");
}

function renderFilterBar() {
  const bar = document.getElementById("filter-bar");
  bar.innerHTML = categories
    .map(
      (c, i) =>
        `<button class="filter-btn${i === 0 ? " active" : ""}" onclick="filterHymns('${c}',this)">${c}</button>`,
    )
    .join("");
}

function filterHymns(cat, btn) {
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderHymns(cat);
}

function renderHymns(filter = "الكل") {
  const filtered =
    filter === "الكل" ? hymns : hymns.filter((h) => h.cat === filter);
  document.getElementById("hymns-grid").innerHTML = filtered
    .map(
      (h) => `
      <div class="hymn-card${playingId === h.id ? " playing" : ""}" id="hc-${h.id}" onclick="playHymn(${h.id},${hymns.indexOf(h)})">
        <div class="hymn-cat">${h.cat}</div>
        <div class="hymn-name">${h.name}</div>
        <div class="hymn-sub">${h.sub}</div>
        <div class="hymn-controls">
          <button class="play-btn">${playingId === h.id && playing ? "⏸" : "▶"}</button>
          <div class="progress-wrap" onclick="event.stopPropagation(); seekFromProgress(event, ${h.id})">
            <div class="progress-fill" style="width:${playingId === h.id ? currentPlaybackPercent + "%" : "0%"}"></div>
          </div>
          <span class="hymn-dur">${h.dur}</span>
        </div>
      </div>`,
    )
    .join("");
}

const audioEngine = document.getElementById("audio-engine");
let currentPlaybackPercent = 0;

function startProgressSync() {
  if (progressTimer) return;
  progressTimer = setInterval(() => {
    updatePlaybackUI();
  }, 250);
}

function stopProgressSync() {
  if (progressTimer) {
    clearInterval(progressTimer);
    progressTimer = null;
  }
}

function playHymn(id, idx) {
  const hymn = hymns[idx];
  if (playingId === id) {
    // Toggle same hymn
    if (audioEngine.paused) {
      audioEngine.play();
      playing = true;
    } else {
      audioEngine.pause();
      playing = false;
    }
  } else {
    // Switch to a new hymn
    playingId = id;
    currentIdx = idx;
    audioEngine.pause();
    if (hymn.src) {
      audioEngine.src = hymn.src;
      audioEngine.currentTime = 0;
      audioEngine.load();
      audioEngine.play();
      playing = true;
    } else {
      // No audio file linked – just show UI as "playing"
      audioEngine.src = "";
      playing = true;
    }
  }
  document.getElementById("pb-title").textContent =
    hymn.name + " — " + hymn.cat;
  document.getElementById("player-bar").classList.add("visible");
  updatePlaybackUI();
}

function updatePlaybackUI() {
  const fill = document.getElementById("player-progress-fill");
  if (fill) {
    const duration = Number(audioEngine.duration);
    const currentTime = Number(audioEngine.currentTime);
    if (
      duration > 0 &&
      Number.isFinite(duration) &&
      Number.isFinite(currentTime)
    ) {
      currentPlaybackPercent = Math.min(
        100,
        Math.max(0, (currentTime / duration) * 100),
      );
    }
    fill.style.width = currentPlaybackPercent + "%";
  }

  const playBtn = document.getElementById("pb-play");
  if (playBtn) {
    playBtn.textContent = playing ? "⏸" : "▶";
  }

  renderHymns(
    document.querySelector(".filter-btn.active")?.textContent || "الكل",
  );
}

function seekFromProgress(event, id) {
  event.stopPropagation();
  const duration = Number(audioEngine.duration);
  if (!duration || Number.isNaN(duration)) return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const percent = Math.min(
    1,
    Math.max(0, (event.clientX - rect.left) / rect.width),
  );
  audioEngine.currentTime = percent * duration;
  currentPlaybackPercent = percent * 100;
  updatePlaybackUI();
  if (playingId !== id) {
    playHymn(
      id,
      hymns.findIndex((h) => h.id === id),
    );
  }
}

function seekFromBar(event) {
  event.stopPropagation();
  const duration = Number(audioEngine.duration);
  if (!duration || Number.isNaN(duration)) return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const percent = Math.min(
    1,
    Math.max(0, (event.clientX - rect.left) / rect.width),
  );
  audioEngine.currentTime = percent * duration;
  currentPlaybackPercent = percent * 100;
  updatePlaybackUI();
}

// Sync UI when audio ends naturally
audioEngine.addEventListener("ended", function () {
  playing = false;
  currentPlaybackPercent = 0;
  stopProgressSync();
  updatePlaybackUI();
});
audioEngine.addEventListener("timeupdate", updatePlaybackUI);
audioEngine.addEventListener("loadedmetadata", updatePlaybackUI);
audioEngine.addEventListener("canplay", updatePlaybackUI);
audioEngine.addEventListener("play", function () {
  playing = true;
  startProgressSync();
  updatePlaybackUI();
});
audioEngine.addEventListener("pause", function () {
  playing = false;
  stopProgressSync();
  updatePlaybackUI();
});

function togglePlay() {
  if (audioEngine.src && !audioEngine.src.endsWith("#")) {
    if (audioEngine.paused) {
      audioEngine.play();
      playing = true;
    } else {
      audioEngine.pause();
      playing = false;
    }
  } else {
    playing = !playing;
  }
  updatePlaybackUI();
}
function prevHymn() {
  currentIdx = (currentIdx - 1 + hymns.length) % hymns.length;
  playHymn(hymns[currentIdx].id, currentIdx);
}
function nextHymn() {
  currentIdx = (currentIdx + 1) % hymns.length;
  playHymn(hymns[currentIdx].id, currentIdx);
}

function advanceAudio(seconds) {
  if (audioEngine.src && audioEngine.currentTime < audioEngine.duration) {
    audioEngine.currentTime = Math.min(
      audioEngine.currentTime + seconds,
      audioEngine.duration,
    );
    updatePlaybackUI();
  }
}

function renderHazzat() {
  document.getElementById("hazzat-grid").innerHTML = hazzatData
    .map(
      (h) => `
      <div class="hazzat-card">
        <div class="hazzat-header" style="background:linear-gradient(135deg,${h.color},${h.color}bb)">
          <div class="hazzat-num">${h.num}</div>
          <div class="hazzat-title">${h.title}</div>
        </div>
        <div class="hazzat-body">
          <div class="hazzat-notation">${h.notation}</div>
          <div class="hazzat-desc">${h.desc}</div>
          <div class="hazzat-tags">${h.tags.map((t) => `<span class="hazzat-tag">${t}</span>`).join("")}</div>
        </div>
      </div>`,
    )
    .join("");
}

function renderQuizCats() {
  document.getElementById("quiz-cats").innerHTML = quizCatDefs
    .map(
      (c) => `
      <div class="quiz-cat-card${selectedCat === c.id ? " selected" : ""}" onclick="selectCat('${c.id}')">
        <div class="qcc-icon">${c.icon}</div>
        <div class="qcc-title">${c.title}</div>
        <div class="qcc-count">${c.count}</div>
      </div>`,
    )
    .join("");
}

function selectCat(id) {
  selectedCat = id;
  renderQuizCats();
  startQuiz(id);
}

function startQuiz(id) {
  currentQs = quizData[id] || [];
  currentQ = 0;
  score = 0;
  answered = false;
  const box = document.getElementById("quiz-box");
  box.classList.add("active");
  document.getElementById("result-box").classList.remove("show");
  box.scrollIntoView({ behavior: "smooth", block: "start" });
  renderQuestion();
}

function renderQuestion() {
  if (currentQ >= currentQs.length) {
    showResult();
    return;
  }
  const q = currentQs[currentQ];
  const pct = Math.round((currentQ / currentQs.length) * 100);
  document.getElementById("qp-fill").style.width = pct + "%";
  document.getElementById("qp-text").textContent =
    currentQ + 1 + " / " + currentQs.length;
  answered = false;
  document.getElementById("quiz-area").innerHTML = `
      <div class="question-num">السؤال ${currentQ + 1} من ${currentQs.length}</div>
      <div class="question-text">${q.q}</div>
      <div class="answers">${q.a
        .map(
          (ans, i) => `
        <button class="answer-btn" id="ab-${i}" onclick="checkAnswer(${i})">
          <div class="answer-letter">${["أ", "ب", "ج", "د"][i]}</div>
          <div class="answer-text">${ans}</div>
        </button>`,
        )
        .join("")}</div>
      <div class="quiz-feedback" id="qfb"></div>
      <button class="next-btn" id="next-btn" onclick="nextQuestion()">
        ${currentQ + 1 < currentQs.length ? "السؤال التالي ←" : "عرض النتيجة 🏆"}
      </button>`;
}

function checkAnswer(i) {
  if (answered) return;
  answered = true;
  const q = currentQs[currentQ];
  document.querySelectorAll(".answer-btn").forEach((b) => (b.disabled = true));
  if (i === q.correct) {
    document.getElementById("ab-" + i).classList.add("correct");
    score++;
    const fb = document.getElementById("qfb");
    fb.className = "quiz-feedback show correct-fb";
    fb.innerHTML = "✅ إجابة صحيحة!<br>" + q.exp;
  } else {
    document.getElementById("ab-" + i).classList.add("wrong");
    document.getElementById("ab-" + q.correct).classList.add("correct");
    const fb = document.getElementById("qfb");
    fb.className = "quiz-feedback show wrong-fb";
    fb.innerHTML = "❌ الإجابة الصحيحة: " + q.a[q.correct] + "<br>" + q.exp;
  }
  document.getElementById("next-btn").classList.add("show");
}

function nextQuestion() {
  currentQ++;
  renderQuestion();
}

function showResult() {
  document.getElementById("quiz-area").innerHTML = "";
  const rb = document.getElementById("result-box");
  rb.classList.add("show");
  const pct = Math.round((score / currentQs.length) * 100);
  let icon = "📖",
    msg = "محتاجين نشد شوية راجع المادة تاني";
  if (pct >= 80) {
    icon = "🏆";
    msg = "عظييييييم صدقني مبهورين بيك";
  } else if (pct >= 60) {
    icon = "⭐";
    msg = "جيد جداً! استمر في الدراسة لتحقق التميز";
  }
  document.getElementById("result-icon").textContent = icon;
  document.getElementById("result-score").textContent =
    score + " / " + currentQs.length;
  document.getElementById("result-msg").textContent = msg;
  document.getElementById("qp-fill").style.width = "100%";
  document.getElementById("qp-text").textContent =
    currentQs.length + " / " + currentQs.length;
}

function restartQuiz() {
  if (selectedCat) startQuiz(selectedCat);
}

renderFilterBar();
renderHymns();
renderHazzat();
renderQuizCats();

// Back to Top Button Logic
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}
