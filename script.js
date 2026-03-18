/* ============================================================
   IntellectCS — script.js
   Intelligent adaptive CS trainer
   ============================================================ */

'use strict';

/* ════════════════════════════════════════════════════════════
   1. QUESTION BANK
   ════════════════════════════════════════════════════════════ */
const QUESTIONS = {
  algorithms: {
    beginner: [
      {
        type:'mcq', topic:'algorithms',
        text:'Линиялық іздеу алгоритмінің ең нашар жағдайдағы күрделілігі қандай?',
        options:['O(1)','O(log n)','O(n)','O(n²)'], answer:2,
        explanation:'Линиялық іздеу элементтерді бір-бірлеп тексереді, сондықтан O(n).'
      },
      {
        type:'trueFalse', topic:'algorithms',
        text:'Бинарлық іздеу тізімнің реттелген болуын талап етеді — бұл дұрыс па?',
        options:['Дұрыс','Бұрыс'], answer:0,
        explanation:'Иә, бинарлық іздеу тек реттелген тізімде жұмыс жасайды.'
      },
      {
        type:'mcq', topic:'algorithms',
        text:'Stack деректер құрылымы қандай принципке негізделген?',
        options:['FIFO','LIFO','FILO — FIFO-мен бірдей','Кездейсоқ'], answer:1,
        explanation:'Stack — Last In, First Out (LIFO) принципімен жұмыс жасайды.'
      },
      {
        type:'mcq', topic:'algorithms',
        text:'Bubble Sort алгоритмінің орташа күрделілігі қандай?',
        options:['O(n)','O(n log n)','O(n²)','O(log n)'], answer:2,
        explanation:'Bubble Sort — O(n²) — екі кірістірілген цикл қолданады.'
      },
    ],
    intermediate: [
      {
        type:'mcq', topic:'algorithms',
        text:'Quick Sort алгоритмінің орташа күрделілігі қандай?',
        options:['O(n)','O(n log n)','O(n²)','O(log n)'], answer:1,
        explanation:'Quick Sort орташа O(n log n), бірақ нашар жағдайда O(n²).'
      },
      {
        type:'mcq', topic:'algorithms',
        text:'Граф алгоритмдерінде BFS (кеңдіктен бірінші іздеу) нені пайдаланады?',
        options:['Stack','Recursion','Queue','Priority Queue'], answer:2,
        explanation:'BFS Queue (кезек) пайдаланады.'
      },
      {
        type:'mcq', topic:'algorithms',
        text:'Хэш кестесінде деректерді іздеудің орташа күрделілігі қандай?',
        options:['O(n)','O(log n)','O(1)','O(n log n)'], answer:2,
        explanation:'Хэш кестеде орташа жағдайда O(1) — тұрақты уақыт.'
      },
      {
        type:'trueFalse', topic:'algorithms',
        text:'Merge Sort — тұрақты (stable) сортировка алгоритмі болып табылады.',
        options:['Дұрыс','Бұрыс'], answer:0,
        explanation:'Иә, Merge Sort тұрақты алгоритм, тең элементтердің ретін сақтайды.'
      },
    ],
    advanced: [
      {
        type:'mcq', topic:'algorithms',
        text:'Дейкстра алгоритмі теріс салмақты қырлармен жұмыс жасай ала ма?',
        options:['Иә, барлық жағдайда','Иә, теріс цикл болмаса','Жоқ, мүлде емес','Тек бағытталған графта'], answer:1,
        explanation:'Дейкстра теріс цикл болмаса қолданылады, бірақ теріс қырлармен нақты жұмыс жасамайды — Беллман-Форд тиімдірек.'
      },
      {
        type:'mcq', topic:'algorithms',
        text:'Floyd-Warshall алгоритмінің уақыт күрделілігі қандай?',
        options:['O(V²)','O(V³)','O(E log V)','O(V · E)'], answer:1,
        explanation:'Floyd-Warshall O(V³) — үш деңгейлі цикл пайдаланады.'
      },
    ],
  },

  logic: {
    beginner: [
      {
        type:'mcq', topic:'logic',
        text:'A = true, B = false болса, A AND B қандай мән қайтарады?',
        options:['true','false','null','error'], answer:1,
        explanation:'AND операторы: екі шарт да true болуы керек. false AND true = false.'
      },
      {
        type:'trueFalse', topic:'logic',
        text:'NOT(NOT(true)) = true — бұл дұрыс па?',
        options:['Дұрыс','Бұрыс'], answer:0,
        explanation:'NOT true = false, NOT false = true. Демек NOT(NOT(true)) = true.'
      },
      {
        type:'mcq', topic:'logic',
        text:'A OR B операциясы қашан false болады?',
        options:['A false болса','B false болса','Екеуі де false болса','Ешқашан'], answer:2,
        explanation:'OR тек екеуі де false болса false қайтарады.'
      },
    ],
    intermediate: [
      {
        type:'mcq', topic:'logic',
        text:'XOR (exclusive OR) операциясы: A=1, B=1 → ?',
        options:['0','1','2','Undefined'], answer:0,
        explanation:'XOR: мәндер бірдей болса 0 қайтарады. 1 XOR 1 = 0.'
      },
      {
        type:'mcq', topic:'logic',
        text:'De Morgan заңы бойынша NOT(A AND B) неге тең?',
        options:['NOT A AND NOT B','NOT A OR NOT B','A OR B','NOT(A OR B)'], answer:1,
        explanation:'De Morgan: NOT(A AND B) = NOT A OR NOT B.'
      },
      {
        type:'trueFalse', topic:'logic',
        text:'Толық дизъюнктивті қалыпты форма (TDQF) кез келген логикалық функцияны білдіре алады.',
        options:['Дұрыс','Бұрыс'], answer:0,
        explanation:'Иә, TDQF (ДНФФ) кез келген логикалық функцияны білдіре алады.'
      },
    ],
    advanced: [
      {
        type:'mcq', topic:'logic',
        text:'Саттердің резолюция принципінде қандай операция қолданылады?',
        options:['Конъюнкция','Дизъюнкция','Импликация','Резолюция ережесі'], answer:3,
        explanation:'Резолюция принципі клауза жиынын бос клаузаға жеткізу арқылы жалпыланатындылықты дәлелдейді.'
      },
    ],
  },

  python: {
    beginner: [
      {
        type:'compute', topic:'python',
        text:'Төменде берілген кодты орындасаңыз нәтиже қандай болады?',
        code:'x = 5\ny = 3\nprint(x ** y)',
        answer:'125',
        explanation:'x ** y = 5 ** 3 = 125. Python-да ** — дәрежеге шығару операторы.'
      },
      {
        type:'mcq', topic:'python',
        text:'Python-да тізімді (list) жариялаудың дұрыс жолы қайсы?',
        options:['myList = (1,2,3)','myList = [1,2,3]','myList = {1,2,3}','myList = <1,2,3>'], answer:1,
        explanation:'Тізімдер [] жақшада жазылады. () — кортеж, {} — жиын/сөздік.'
      },
      {
        type:'trueFalse', topic:'python',
        text:'Python-да индекс 0-ден емес, 1-ден басталады.',
        options:['Дұрыс','Бұрыс'], answer:1,
        explanation:'Жоқ, Python индекстері 0-ден басталады.'
      },
    ],
    intermediate: [
      {
        type:'findError', topic:'python',
        text:'Осы Python кодында қате бар — таңдаңыз:',
        code:`def greet(name):\n    print("Hello, " + name\n\ngreet("Alice")`,
        options:[
          'def орнына function жазылуы керек',
          'print жолында жабылатын ) жоқ',
          'greet шақыруда "" қолданылмауы керек',
          'Кодта қате жоқ'
        ],
        answer:1,
        explanation:'print("Hello, " + name — соңы жабылмаған. Дұрысы: print("Hello, " + name)'
      },
      {
        type:'compute', topic:'python',
        text:'Бұл кодтың шығысы қандай болады?',
        code:'nums = [1, 2, 3, 4, 5]\nprint(nums[1:4])',
        answer:'[2, 3, 4]',
        explanation:'Срез [1:4] индекс 1-ден (қоса) 4-ке (қоспай) дейін: [2, 3, 4].'
      },
      {
        type:'mcq', topic:'python',
        text:'Python dict() сөздігінде key арқылы элементке қол жеткізу күрделілігі?',
        options:['O(n)','O(log n)','O(1) орташа','O(n²)'], answer:2,
        explanation:'Словарь хэш кестеге негізделген, орташа O(1).'
      },
      {
        type:'compute', topic:'python',
        text:'Бұл кодтың нәтижесін жазыңыз:',
        code:'x = [i*2 for i in range(4)]\nprint(x)',
        answer:'[0, 2, 4, 6]',
        explanation:'range(4) → 0,1,2,3. Әрқайсысын 2-ге көбейтсек [0,2,4,6].'
      },
    ],
    advanced: [
      {
        type:'findError', topic:'python',
        text:'Осы кодтағы логикалық қатені табыңыз:',
        code:`def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n)`,
        options:[
          'if шарты бұрыс',
          'return 1 орнына return 0 болуы керек',
          'factorial(n) орнына factorial(n-1) болуы керек',
          'Кодта қате жоқ'
        ],
        answer:2,
        explanation:'factorial(n) — шексіз рекурсия. factorial(n-1) болуы керек.'
      },
      {
        type:'mcq', topic:'python',
        text:'Python @staticmethod декораторы нені білдіреді?',
        options:[
          'Классты статикалық кейіпте пайдалану',
          'Метод self немесе cls аргументін алмайды',
          'Метод тек оқу режимінде',
          'Метод тек бір рет шақырылады'
        ],
        answer:1,
        explanation:'@staticmethod — self немесе cls-сіз, класстың namespace-іне тиесілі функция.'
      },
    ],
  },

  databases: {
    beginner: [
      {
        type:'mcq', topic:'databases',
        text:'SQL-де кестеден барлық деректерді алу үшін қандай команда қолданылады?',
        options:['GET * FROM table','SELECT * FROM table','FETCH * FROM table','READ * FROM table'], answer:1,
        explanation:'SQL-де деректерді алу үшін SELECT * FROM table_name командасы қолданылады.'
      },
      {
        type:'trueFalse', topic:'databases',
        text:'PRIMARY KEY дублікаттарды (қайталанатын мәндерді) рұқсат береді.',
        options:['Дұрыс','Бұрыс'], answer:1,
        explanation:'PRIMARY KEY бірегей (UNIQUE) болуы керек, дублікаттарға рұқсат жоқ.'
      },
    ],
    intermediate: [
      {
        type:'mcq', topic:'databases',
        text:'SQL INNER JOIN не қайтарады?',
        options:[
          'Тек сол кестенің барлық жолдары',
          'Екі кестедегі барлық жолдар',
          'Екі кестеде сәйкес келетін жолдар',
          'Тек оң кестенің жолдары'
        ],
        answer:2,
        explanation:'INNER JOIN — екі кестеде JOIN шартына сәйкес мәндер табылса ғана жолдарды қайтарады.'
      },
      {
        type:'mcq', topic:'databases',
        text:'SQL-дегі нормализация негізгі мақсаты не?',
        options:[
          'Сұраныс жылдамдығын арттыру',
          'Деректер қайталануын азайту',
          'Кестелер санын көбейту',
          'Индекстер жасау'
        ],
        answer:1,
        explanation:'Нормализация — деректер қайталануын азайтып, тұтастықты қамтамасыз ету.'
      },
    ],
    advanced: [
      {
        type:'mcq', topic:'databases',
        text:'NoSQL дерекқорының реляциялық дерекқордан негізгі айырмашылығы?',
        options:[
          'NoSQL-де SQL тілі жоқ',
          'NoSQL қатаң схемасыз икемді деректерді сақтайды',
          'NoSQL тек бұлт серверлерінде жұмыс жасайды',
          'NoSQL транзакцияларды қолдамайды'
        ],
        answer:1,
        explanation:'NoSQL икемді схема, горизонталь масштабтау мүмкіндігін береді. SQL сияқты JOINS жоқ.'
      },
      {
        type:'trueFalse', topic:'databases',
        text:'ACID қасиеттерінде "C" — Consistency (тұтастық) дегенді білдіреді.',
        options:['Дұрыс','Бұрыс'], answer:0,
        explanation:'ACID: Atomicity, Consistency, Isolation, Durability.'
      },
    ],
  },

  security: {
    beginner: [
      {
        type:'mcq', topic:'security',
        text:'Фишинг шабуылы нені мақсат етеді?',
        options:[
          'Серверді шамадан тыс жүктеу',
          'Пайдаланушыны алдау арқылы құпия ақпаратты алу',
          'Деректерді шифрлау',
          'Желі трафигін бақылау'
        ],
        answer:1,
        explanation:'Фишинг — алдау арқылы (жалған сайттар, email) парольді немесе жеке мәліметтерді ұрлау.'
      },
      {
        type:'trueFalse', topic:'security',
        text:'HTTPS — HTTP-ның шифрланған нұсқасы.',
        options:['Дұрыс','Бұрыс'], answer:0,
        explanation:'HTTPS = HTTP + SSL/TLS шифрлау. Деректер қауіпсіз жіберіледі.'
      },
    ],
    intermediate: [
      {
        type:'mcq', topic:'security',
        text:'SQL Injection шабуылы не болып табылады?',
        options:[
          'Серверге файл жіберу',
          'SQL сұранысына зиянды код енгізу',
          'Брандмауэрді өшіру',
          'Парольді болжау'
        ],
        answer:1,
        explanation:'SQL Injection: енгізу өрісіне SQL кодын жазу арқылы дерекқорды басқару.'
      },
      {
        type:'mcq', topic:'security',
        text:'Хэш функциясының негізгі қасиеті қандай?',
        options:[
          'Бір хэштен бастапқы мәнді оңай табу',
          'Бір бастапқы мән — бір хэш, бірақ кері операция қиын',
          'Кез келген ұзындықта хэш береді',
          'Шифрлауды қолдайды'
        ],
        answer:1,
        explanation:'Хэш функциясы: бір жаққа бағытталған (одностороннее), кері операция іс жүзінде мүмкін емес.'
      },
    ],
    advanced: [
      {
        type:'mcq', topic:'security',
        text:'Zero-Day шабуылы дегеніміз не?',
        options:[
          'Жаңа компьютерге жасалған шабуыл',
          'Сатушыға белгісіз осалдықты пайдалану',
          'Бірінші рет байқалған зиянды бағдарлама',
          'Жаңа қызметкерге жасалған социалдық инженерия'
        ],
        answer:1,
        explanation:'Zero-Day — сатушыға немесе өндірушіге әлі белгісіз осалдықты пайдалану.'
      },
    ],
  },
};

/* ════════════════════════════════════════════════════════════
   2. ACHIEVEMENT DEFINITIONS
   ════════════════════════════════════════════════════════════ */
const ACHIEVEMENTS = [
  { id:'first_answer',  icon:'⭐', name:'Алғашқы қадам',  desc:'Алғашқы жауап берді',         condition: s => s.totalAnswered >= 1 },
  { id:'streak_5',      icon:'🔥', name:'Жалын x5',        desc:'5 дұрыс қатарынан',            condition: s => s.maxStreak >= 5 },
  { id:'streak_10',     icon:'💥', name:'Жалын x10',       desc:'10 дұрыс қатарынан',           condition: s => s.maxStreak >= 10 },
  { id:'correct_25',    icon:'🎯', name:'Мерген',           desc:'25 дұрыс жауап',               condition: s => s.totalCorrect >= 25 },
  { id:'correct_100',   icon:'💯', name:'Жүзші',            desc:'100 дұрыс жауап',              condition: s => s.totalCorrect >= 100 },
  { id:'speed_demon',   icon:'⚡', name:'Жылдам ой',        desc:'3 секундта дұрыс жауап берді', condition: s => s.fastCorrect >= 1 },
  { id:'level5',        icon:'🏅', name:'Жарты жол',        desc:'5-ші деңгейге жетті',          condition: s => s.level >= 5 },
  { id:'exam_pass',     icon:'🎓', name:'Емтихан өтті',     desc:'Емтиханда 70%+ алды',          condition: s => s.bestExamScore >= 70 },
  { id:'all_topics',    icon:'🌐', name:'Полимат',           desc:'Барлық тақырыпты зерттеді',    condition: s => Object.keys(s.topicAnswered||{}).length >= 5 },
];

/* ════════════════════════════════════════════════════════════
   3. STATE & STORAGE
   ════════════════════════════════════════════════════════════ */
const DEFAULT_STATE = {
  level: 1,
  xp: 0,
  totalCorrect: 0,
  totalWrong: 0,
  totalAnswered: 0,
  currentStreak: 0,
  maxStreak: 0,
  fastCorrect: 0,
  totalTime: 0,       // accumulated seconds
  topicCorrect: {},
  topicWrong: {},
  topicAnswered: {},
  achievements: [],
  diagDone: false,
  userLevel: null,    // 'beginner' | 'intermediate' | 'advanced'
  bestExamScore: 0,
  adaptiveDiff: 'intermediate', // current adaptive difficulty
  consecutiveCorrect: 0,
  consecutiveWrong: 0,
};

let STATE = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem('ics_state');
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
  } catch { return { ...DEFAULT_STATE }; }
}

function saveState() {
  try { localStorage.setItem('ics_state', JSON.stringify(STATE)); } catch {}
}

/* ════════════════════════════════════════════════════════════
   4. UTILITY HELPERS
   ════════════════════════════════════════════════════════════ */
const XP_PER_LEVEL  = 100;
const XP_GAINS = { correct_fast:20, correct_slow:10, wrong:0 };

function getLevelFromXP(xp) { return Math.floor(xp / XP_PER_LEVEL) + 1; }
function getXPProgress(xp)  { return ((xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100; }

function topicLabel(t) {
  return { algorithms:'Алгоритмдер', logic:'Логика', python:'Python',
           databases:'Деректер қоры', security:'Қауіпсіздік' }[t] || t;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getQuestions(topic, difficulty, count = 1) {
  const pool = QUESTIONS[topic]?.[difficulty] || [];
  return shuffle(pool).slice(0, count);
}

function getAllQuestions(difficulty, count) {
  let all = [];
  Object.keys(QUESTIONS).forEach(t => {
    (QUESTIONS[t][difficulty] || []).forEach(q => all.push(q));
  });
  return shuffle(all).slice(0, count);
}

function getTopicAllDiff(topic) {
  const diffs = ['beginner','intermediate','advanced'];
  let all = [];
  diffs.forEach(d => (QUESTIONS[topic]?.[d] || []).forEach(q => all.push({...q, diff:d})));
  return shuffle(all);
}

function weakestTopic() {
  const topics = Object.keys(QUESTIONS);
  let worst = null, worstRate = 1;
  topics.forEach(t => {
    const c = STATE.topicCorrect[t] || 0;
    const w = STATE.topicWrong[t]   || 0;
    if (c + w < 1) return;
    const rate = c / (c + w);
    if (rate < worstRate) { worstRate = rate; worst = t; }
  });
  return worst;
}

/* ════════════════════════════════════════════════════════════
   5. UI HELPERS
   ════════════════════════════════════════════════════════════ */
function $(id) { return document.getElementById(id); }
function $$(sel) { return document.querySelectorAll(sel); }

function showSection(id) {
  $$('.section').forEach(s => s.classList.remove('active'));
  const el = $('section-' + id);
  if (el) { el.classList.add('active'); }
  // Update nav
  $$('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.section === id);
  });
  // Close mobile menu
  $('mobile-menu').classList.remove('open');
}

function formatTime(sec) { return sec.toFixed(1) + ' с'; }

function renderCode(raw, highlightErr) {
  // Simple syntax highlighter
  let html = raw
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\b(def|return|if|else|for|while|import|from|class|print|True|False|None|and|or|not|in|is)\b/g,
      '<span class="kw">$1</span>')
    .replace(/("[^"]*"|'[^']*')/g, '<span class="str">$1</span>')
    .replace(/\b(\d+)\b/g, '<span class="num">$1</span>');
  return `<div class="code-block">${html}</div>`;
}

function buildAnswerArea(q, container, onAnswer) {
  container.innerHTML = '';

  if (q.type === 'mcq' || q.type === 'findError') {
    // Options
    const grid = document.createElement('div');
    grid.className = 'options-grid';
    const letters = ['A','B','C','D'];
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
      btn.addEventListener('click', () => onAnswer(i, btn, grid));
      grid.appendChild(btn);
    });
    if (q.code) container.insertAdjacentHTML('beforeend', renderCode(q.code));
    container.appendChild(grid);

  } else if (q.type === 'trueFalse') {
    const row = document.createElement('div');
    row.className = 'tf-row';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'tf-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => onAnswer(i, btn, row));
      row.appendChild(btn);
    });
    container.appendChild(row);

  } else if (q.type === 'compute') {
    if (q.code) container.insertAdjacentHTML('beforeend', renderCode(q.code));
    const wrap = document.createElement('div');
    wrap.className = 'compute-input-wrap';
    const inp = document.createElement('input');
    inp.className = 'compute-input';
    inp.placeholder = 'Жауапты жазыңыз...';
    inp.autocomplete = 'off';
    const btn = document.createElement('button');
    btn.className = 'btn-primary btn-sm';
    btn.textContent = 'Тексеру';
    btn.addEventListener('click', () => {
      const val = inp.value.trim();
      onAnswer(val, inp, btn);
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') btn.click(); });
    wrap.appendChild(inp); wrap.appendChild(btn);
    container.appendChild(wrap);
  }
}

function showFeedback(feedbackEl, iconEl, textEl, correct, explanation) {
  feedbackEl.classList.remove('hidden');
  iconEl.textContent = correct ? '✅' : '❌';
  textEl.innerHTML = `<strong>${correct ? 'Дұрыс!' : 'Қате.'}</strong> ${explanation}`;
}

function markAnswerUI(container, q, userAnswer) {
  // Highlight correct/wrong in options
  if (q.type === 'mcq' || q.type === 'findError') {
    const btns = container.querySelectorAll('.option-btn');
    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add('correct-opt');
      else if (i === userAnswer) b.classList.add('wrong-opt');
    });
  } else if (q.type === 'trueFalse') {
    const btns = container.querySelectorAll('.tf-btn');
    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add('correct-opt');
      else if (i === userAnswer) b.classList.add('wrong-opt');
    });
  } else if (q.type === 'compute') {
    const inp = container.querySelector('.compute-input');
    const submitBtn = container.querySelector('.btn-primary');
    if (inp) {
      inp.disabled = true;
      inp.classList.add(userAnswer.toString().toLowerCase() === q.answer.toLowerCase() ? 'correct-inp' : 'wrong-inp');
    }
    if (submitBtn) submitBtn.disabled = true;
  }
}

/* ════════════════════════════════════════════════════════════
   6. PROGRESS & LEVEL UPDATE
   ════════════════════════════════════════════════════════════ */
function addXP(amount) {
  STATE.xp += amount;
  STATE.level = getLevelFromXP(STATE.xp);
  saveState();
  updateAllUI();
  checkAchievements();
}

function updateAllUI() {
  const lvl = STATE.level;
  const pct = getXPProgress(STATE.xp);
  const xpInLevel = STATE.xp % XP_PER_LEVEL;

  // Nav
  $('nav-level').textContent = 'Lv.' + lvl;
  $('nav-xp-fill').style.width = pct + '%';
  $('nav-xp-text').textContent = STATE.xp + ' XP';

  // Home
  $('home-xp-fill').style.width = pct + '%';
  $('home-level-label').textContent = 'Level ' + lvl;
  $('profile-xp-full').textContent = xpInLevel + ' / ' + XP_PER_LEVEL + ' XP';
  $('profile-level-text').textContent = STATE.userLevel
    ? ({beginner:'🟢 Beginner',intermediate:'🔵 Intermediate',advanced:'🔴 Advanced'}[STATE.userLevel])
    : 'Деңгей анықталмаған';
  $('profile-avatar').textContent = lvl < 3 ? '🌱' : lvl < 6 ? '🚀' : lvl < 9 ? '⚡' : '🏆';

  $('stat-correct').textContent = STATE.totalCorrect;
  $('stat-wrong').textContent   = STATE.totalWrong;
  $('stat-streak').textContent  = STATE.currentStreak;
  $('stat-total').textContent   = STATE.totalAnswered;

  // Module fill bars
  Object.keys(QUESTIONS).forEach(t => {
    const c = STATE.topicCorrect[t] || 0;
    const total = (STATE.topicCorrect[t]||0) + (STATE.topicWrong[t]||0);
    const pct = total > 0 ? Math.min(100, (c / total) * 100) : 0;
    const el = $('fill-' + t);
    if (el) el.style.width = pct + '%';
  });

  renderAchievementsBadges();
}

function checkAchievements() {
  ACHIEVEMENTS.forEach(a => {
    if (!STATE.achievements.includes(a.id) && a.condition(STATE)) {
      STATE.achievements.push(a.id);
      saveState();
      showAchievementToast(a);
    }
  });
}

function showAchievementToast(a) {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed; bottom:24px; right:24px; z-index:9000;
    background:#131929; border:1px solid rgba(0,229,255,0.3);
    border-radius:12px; padding:14px 18px;
    display:flex; align-items:center; gap:12px;
    font-family:'Space Mono',monospace; font-size:0.82rem;
    color:#e8eaf6; box-shadow:0 8px 32px rgba(0,0,0,0.5);
    animation:fadeUp 0.4s ease;
    max-width:280px;
  `;
  toast.innerHTML = `<span style="font-size:1.6rem">${a.icon}</span><div>
    <div style="font-weight:700;font-family:'Syne',sans-serif">${a.name}</div>
    <div style="color:#8896b3;font-size:0.73rem">${a.desc}</div>
  </div>`;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.transition='opacity 0.5s'; toast.style.opacity='0'; setTimeout(()=>toast.remove(),500); }, 3000);
}

function renderAchievementsBadges() {
  const row = $('achievements-row');
  if (!row) return;
  row.innerHTML = '';
  ACHIEVEMENTS.slice(0,6).forEach(a => {
    const el = document.createElement('div');
    el.className = 'achievement-badge' + (STATE.achievements.includes(a.id) ? '' : ' locked');
    el.title = a.desc;
    el.innerHTML = `${a.icon} ${a.name}`;
    row.appendChild(el);
  });
}

function renderAchievementsGrid() {
  const grid = $('achievements-grid-full');
  if (!grid) return;
  grid.innerHTML = '';
  ACHIEVEMENTS.forEach(a => {
    const el = document.createElement('div');
    el.className = 'ach-card' + (STATE.achievements.includes(a.id) ? '' : ' locked');
    el.innerHTML = `<div class="ach-icon">${a.icon}</div><div>
      <div class="ach-name">${a.name}</div>
      <div class="ach-desc">${a.desc}</div>
    </div>`;
    grid.appendChild(el);
  });
}

/* ════════════════════════════════════════════════════════════
   7. TIMER HELPER
   ════════════════════════════════════════════════════════════ */
let timerInterval = null;
let timerStart = 0;
let timerEl = null;

function startTimer(el) {
  stopTimer();
  timerStart = Date.now();
  timerEl = el;
  timerInterval = setInterval(() => {
    if (timerEl) timerEl.textContent = formatTime((Date.now() - timerStart) / 1000);
  }, 100);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function getElapsed() { return (Date.now() - timerStart) / 1000; }

/* ════════════════════════════════════════════════════════════
   8. RECORD ANSWER STATS
   ════════════════════════════════════════════════════════════ */
function recordAnswer(topic, correct, timeSec) {
  STATE.totalAnswered++;
  STATE.totalTime += timeSec;
  STATE.topicAnswered[topic] = (STATE.topicAnswered[topic] || 0) + 1;

  if (correct) {
    STATE.totalCorrect++;
    STATE.currentStreak++;
    STATE.consecutiveCorrect++;
    STATE.consecutiveWrong = 0;
    STATE.maxStreak = Math.max(STATE.maxStreak, STATE.currentStreak);
    STATE.topicCorrect[topic] = (STATE.topicCorrect[topic] || 0) + 1;
    if (timeSec < 6) STATE.fastCorrect++;
    // Adaptive
    if (STATE.consecutiveCorrect >= 3) {
      STATE.consecutiveCorrect = 0;
      const levels = ['beginner','intermediate','advanced'];
      const idx = levels.indexOf(STATE.adaptiveDiff);
      if (idx < levels.length - 1) STATE.adaptiveDiff = levels[idx + 1];
    }
  } else {
    STATE.totalWrong++;
    STATE.currentStreak = 0;
    STATE.consecutiveCorrect = 0;
    STATE.consecutiveWrong++;
    STATE.topicWrong[topic] = (STATE.topicWrong[topic] || 0) + 1;
    // Adaptive
    if (STATE.consecutiveWrong >= 2) {
      STATE.consecutiveWrong = 0;
      const levels = ['beginner','intermediate','advanced'];
      const idx = levels.indexOf(STATE.adaptiveDiff);
      if (idx > 0) STATE.adaptiveDiff = levels[idx - 1];
    }
  }
  saveState();
  updateAllUI();
}

/* ════════════════════════════════════════════════════════════
   9. DIAGNOSTIC
   ════════════════════════════════════════════════════════════ */
const DIAG_TOPICS = ['algorithms','logic','python','databases','security','algorithms','logic','python'];
let diagQuestions = [];
let diagIndex     = 0;
let diagResults   = [];

function startDiagnostic() {
  diagQuestions = [];
  DIAG_TOPICS.forEach(t => {
    const pool = shuffle([
      ...(QUESTIONS[t].beginner     || []),
      ...(QUESTIONS[t].intermediate || []),
    ]);
    if (pool[0]) diagQuestions.push(pool[0]);
  });
  diagIndex   = 0;
  diagResults = [];
  showSection('diagnostic');
  renderDiagQuestion();
}

function renderDiagQuestion() {
  const q = diagQuestions[diagIndex];
  if (!q) { showDiagResult(); return; }

  const total = diagQuestions.length;
  $('diag-progress-txt').textContent = (diagIndex + 1) + ' / ' + total;
  $('diag-progress-bar').style.width = ((diagIndex + 1) / total * 100) + '%';
  $('diag-topic-badge').textContent  = topicLabel(q.topic);
  $('diag-question-text').textContent = q.text;

  const area = $('diag-options');
  $('diag-feedback').classList.add('hidden');
  $('diag-question-card').classList.remove('correct','wrong');

  buildAnswerArea(q, area, (answer, el, container) => handleDiagAnswer(q, answer, el, container));
  startTimer($('diag-timer'));

  // Animate card
  $('diag-question-card').style.animation = 'none';
  requestAnimationFrame(() => { $('diag-question-card').style.animation = ''; });
}

function handleDiagAnswer(q, answer, el, container) {
  stopTimer();
  const time = getElapsed();
  let correct;

  if (q.type === 'compute') {
    correct = answer.toString().toLowerCase() === q.answer.toLowerCase();
  } else {
    correct = answer === q.answer;
  }

  markAnswerUI($('diag-options'), q, answer);
  $('diag-question-card').classList.add(correct ? 'correct' : 'wrong');

  const speed = time < 6 ? 'fast' : 'slow';
  diagResults.push({ topic: q.topic, correct, time, speed });
  recordAnswer(q.topic, correct, time);

  showFeedback($('diag-feedback'), $('diag-feedback-icon'), $('diag-feedback-text'), correct, q.explanation);
}

$('diag-next-btn')?.addEventListener('click', () => {
  diagIndex++;
  renderDiagQuestion();
});

function showDiagResult() {
  // Analyse results
  const total   = diagResults.length;
  const correct = diagResults.filter(r => r.correct).length;
  const avgTime = diagResults.reduce((s,r) => s + r.time, 0) / total;
  const pct     = (correct / total) * 100;

  // Determine level
  let level;
  if      (pct >= 75 && avgTime < 10) level = 'advanced';
  else if (pct >= 50)                  level = 'intermediate';
  else                                 level = 'beginner';

  STATE.userLevel     = level;
  STATE.adaptiveDiff  = level;
  STATE.diagDone      = true;
  saveState();

  // Fill result UI
  $('result-badge').textContent = { beginner:'🌱', intermediate:'🔵', advanced:'⚡' }[level];
  $('result-title').textContent = { beginner:'Beginner', intermediate:'Intermediate', advanced:'Advanced' }[level];
  $('result-desc').textContent  = 'Сіздің бастапқы деңгейіңіз анықталды';

  $('result-stats-grid').innerHTML = `
    <div class="r-stat-card"><div class="r-stat-val">${correct}/${total}</div><div class="r-stat-lbl">Дұрыс жауаптар</div></div>
    <div class="r-stat-card"><div class="r-stat-val">${avgTime.toFixed(1)}с</div><div class="r-stat-lbl">Орташа уақыт</div></div>
    <div class="r-stat-card"><div class="r-stat-val">${Math.round(pct)}%</div><div class="r-stat-lbl">Нәтиже</div></div>
  `;

  const weak = weakestTopic();
  const recText = {
    beginner:      `<strong>Бастауыш деңгей.</strong> Алгоритмдер мен Python негіздерін бекіту ұсынылады. Жаттығу режимінде Beginner тапсырмаларынан бастаңыз.`,
    intermediate:  `<strong>Орта деңгей.</strong> Жақсы нәтиже! ${weak ? topicLabel(weak) + ' тақырыбына' : 'Күрделірек тапсырмаларға'} назар аударыңыз.`,
    advanced:      `<strong>Жоғары деңгей.</strong> Тамаша! Advanced тапсырмаларды шешіп, емтихан режимін қолданып көріңіз.`,
  }[level];
  $('recommendation-card').innerHTML = recText;

  showSection('diag-result');
}

/* ════════════════════════════════════════════════════════════
   10. PRACTICE
   ════════════════════════════════════════════════════════════ */
let practiceQ        = null;
let practiceTopic    = 'random';
let practiceDone     = false;
let practiceAnswered = 0;

function startPractice(topic = 'random') {
  practiceTopic = topic;
  $('topic-modal').classList.add('hidden');
  loadPracticeQuestion();
  showSection('practice');
}

function loadPracticeQuestion() {
  practiceDone = false;
  $('practice-feedback').classList.add('hidden');
  $('practice-question-card').classList.remove('correct','wrong');

  const diff  = STATE.adaptiveDiff || 'intermediate';
  let topic   = practiceTopic === 'random'
    ? Object.keys(QUESTIONS)[Math.floor(Math.random() * Object.keys(QUESTIONS).length)]
    : practiceTopic;

  const pool = QUESTIONS[topic]?.[diff] || QUESTIONS[topic]?.['beginner'] || [];
  if (!pool.length) {
    practiceQ = { type:'mcq', topic:'algorithms', text:'Тапсырма жоқ', options:['—'], answer:0, explanation:'' };
  } else {
    practiceQ = shuffle(pool)[0];
  }

  // Update difficulty badge
  const badge = $('practice-diff-badge');
  badge.textContent = {beginner:'Beginner',intermediate:'Intermediate',advanced:'Advanced'}[diff];
  badge.className = 'difficulty-badge ' + diff;

  $('practice-topic-badge').textContent = topicLabel(practiceQ.topic);
  $('practice-streak').textContent      = '🔥 ' + STATE.currentStreak;
  $('practice-question-text').textContent = practiceQ.text;
  $('practice-type-label').textContent  =
    { mcq:'MCQ', trueFalse:'ДҰРЫС/БҰРЫС', compute:'КОД НӘТИЖЕСІ', findError:'ҚАТЕ ТАБУ' }[practiceQ.type] || 'СҰРАҚ';

  const area = $('practice-answer-area');
  buildAnswerArea(practiceQ, area, handlePracticeAnswer);
  startTimer($('practice-timer'));

  // Progress bar (visual only — keeps cycling)
  practiceAnswered++;
  $('practice-progress-bar').style.width = Math.min(100, (practiceAnswered % 10) * 10 + 10) + '%';

  $('practice-question-card').style.animation = 'none';
  requestAnimationFrame(() => { $('practice-question-card').style.animation = ''; });
}

function handlePracticeAnswer(answer, el, container) {
  if (practiceDone) return;
  practiceDone = true;
  stopTimer();
  const time = getElapsed();
  let correct;

  if (practiceQ.type === 'compute') {
    correct = answer.toString().toLowerCase() === practiceQ.answer.toLowerCase();
  } else {
    correct = answer === practiceQ.answer;
  }

  markAnswerUI($('practice-answer-area'), practiceQ, answer);
  $('practice-question-card').classList.add(correct ? 'correct' : 'wrong');
  recordAnswer(practiceQ.topic, correct, time);

  const xpGain = correct ? (time < 6 ? XP_GAINS.correct_fast : XP_GAINS.correct_slow) : XP_GAINS.wrong;
  if (xpGain > 0) addXP(xpGain);

  showFeedback($('practice-feedback'), $('practice-feedback-icon'), $('practice-feedback-text'), correct, practiceQ.explanation);
  $('practice-xp-gain').textContent = xpGain > 0 ? '+' + xpGain + ' XP' : '';
  $('practice-streak').textContent  = '🔥 ' + STATE.currentStreak;
}

$('practice-next-btn')?.addEventListener('click', loadPracticeQuestion);
$('skip-question-btn')?.addEventListener('click', loadPracticeQuestion);

$('change-topic-btn')?.addEventListener('click', () => {
  $('topic-modal').classList.remove('hidden');
});
$('close-topic-modal')?.addEventListener('click', () => {
  $('topic-modal').classList.add('hidden');
});
$$('.topic-select-btn').forEach(btn => {
  btn.addEventListener('click', () => startPractice(btn.dataset.topic));
});

/* ════════════════════════════════════════════════════════════
   11. EXAM
   ════════════════════════════════════════════════════════════ */
let examQuestions   = [];
let examIndex       = 0;
let examAnswers     = [];
let examTimerInt    = null;
let examTimeLeft    = 0;
let examDone        = false;

function startExam() {
  examDone      = false;
  examIndex     = 0;
  examAnswers   = [];
  examQuestions = [];

  // Pick 10 questions across all topics, mix difficulties
  const diffs   = ['beginner','beginner','intermediate','intermediate','intermediate','intermediate','advanced','advanced','intermediate','advanced'];
  const topics  = shuffle(Object.keys(QUESTIONS));
  diffs.forEach((d, i) => {
    const t     = topics[i % topics.length];
    const pool  = QUESTIONS[t]?.[d] || QUESTIONS[t]?.['intermediate'] || [];
    const q     = shuffle(pool)[0];
    if (q) examQuestions.push({...q, diff:d});
  });

  $('exam-start-screen').classList.add('hidden');
  $('exam-result-screen').classList.add('hidden');
  $('exam-in-progress').classList.remove('hidden');

  examTimeLeft = 15 * 60; // 15 min
  updateExamTimer();
  examTimerInt = setInterval(() => {
    examTimeLeft--;
    updateExamTimer();
    if (examTimeLeft <= 0) finishExam();
  }, 1000);

  renderExamQuestion();
}

function updateExamTimer() {
  const m = Math.floor(examTimeLeft / 60).toString().padStart(2,'0');
  const s = (examTimeLeft % 60).toString().padStart(2,'0');
  const el = $('exam-countdown');
  el.textContent = `${m}:${s}`;
  el.classList.toggle('warn', examTimeLeft <= 60);
}

function renderExamQuestion() {
  const q = examQuestions[examIndex];
  if (!q) { finishExam(); return; }

  $('exam-q-counter').textContent    = (examIndex + 1) + ' / ' + examQuestions.length;
  $('exam-progress-bar').style.width = ((examIndex + 1) / examQuestions.length * 100) + '%';
  $('exam-topic-badge').textContent  = topicLabel(q.topic);
  $('exam-question-text').textContent = q.text;
  $('exam-feedback').classList.add('hidden');
  $('exam-question-card').classList.remove('correct','wrong');

  buildAnswerArea(q, $('exam-answer-area'), (answer) => handleExamAnswer(q, answer));

  $('exam-question-card').style.animation = 'none';
  requestAnimationFrame(() => { $('exam-question-card').style.animation = ''; });
}

function handleExamAnswer(q, answer) {
  if (examDone) return;
  let correct;
  if (q.type === 'compute') {
    correct = answer.toString().toLowerCase() === q.answer.toLowerCase();
  } else {
    correct = answer === q.answer;
  }

  markAnswerUI($('exam-answer-area'), q, answer);
  $('exam-question-card').classList.add(correct ? 'correct' : 'wrong');

  examAnswers.push({ question: q.text, correct, answer, rightAnswer: q.answer, explanation: q.explanation });

  $('exam-feedback-icon').textContent = correct ? '✅' : '❌';
  $('exam-feedback-text').innerHTML   = `<strong>${correct ? 'Дұрыс!' : 'Қате.'}</strong> ${q.explanation}`;
  $('exam-feedback').classList.remove('hidden');
}

$('exam-next-btn')?.addEventListener('click', () => {
  if (examAnswers.length <= examIndex) {
    // Force wrong if no answer given
    const q = examQuestions[examIndex];
    examAnswers.push({ question: q.text, correct: false, explanation: q.explanation });
  }
  examIndex++;
  if (examIndex >= examQuestions.length) finishExam();
  else renderExamQuestion();
});

function finishExam() {
  if (examDone) return;
  examDone = true;
  clearInterval(examTimerInt);

  const correct = examAnswers.filter(a => a.correct).length;
  const total   = examQuestions.length;
  const score   = Math.round((correct / total) * 100);

  // Record stats
  examAnswers.forEach((a, i) => {
    const q = examQuestions[i];
    if (q) recordAnswer(q.topic, a.correct, 10);
  });
  const xp = score >= 70 ? score : 0;
  if (xp) addXP(xp);
  if (score > STATE.bestExamScore) {
    STATE.bestExamScore = score;
    saveState();
  }
  checkAchievements();

  // UI
  $('exam-in-progress').classList.add('hidden');
  $('exam-result-screen').classList.remove('hidden');

  $('exam-result-badge').textContent  = score >= 80 ? '🏆' : score >= 60 ? '🎯' : '📚';
  $('exam-score-title').textContent   = score + '%';
  $('exam-score-desc').textContent    = score >= 80 ? 'Тамаша нәтиже!' : score >= 60 ? 'Жақсы нәтиже!' : 'Тағы жаттығу қажет';

  $('exam-result-grid').innerHTML = `
    <div class="r-stat-card"><div class="r-stat-val">${correct}/${total}</div><div class="r-stat-lbl">Дұрыс</div></div>
    <div class="r-stat-card"><div class="r-stat-val">${score}%</div><div class="r-stat-lbl">Ұпай</div></div>
    <div class="r-stat-card"><div class="r-stat-val">+${xp}</div><div class="r-stat-lbl">XP алды</div></div>
  `;

  const reviewList = $('exam-review-list');
  reviewList.innerHTML = '';
  examAnswers.forEach((a, i) => {
    const el = document.createElement('div');
    el.className = 'review-item';
    el.innerHTML = `<span class="ri-icon">${a.correct ? '✅' : '❌'}</span>
      <div class="ri-text"><strong>${i+1}.</strong> ${a.question.slice(0, 80)}${a.question.length>80?'…':''}
      ${!a.correct ? `<br><span style="color:#f43f5e">${a.explanation || ''}</span>` : ''}
      </div>`;
    reviewList.appendChild(el);
  });
}

$('start-exam-btn')?.addEventListener('click', startExam);
$('retry-exam-btn')?.addEventListener('click', () => {
  $('exam-result-screen').classList.add('hidden');
  $('exam-start-screen').classList.remove('hidden');
});
$('exam-to-home')?.addEventListener('click', () => showSection('home'));

/* ════════════════════════════════════════════════════════════
   12. ANALYTICS
   ════════════════════════════════════════════════════════════ */
let chartTopics = null;
let chartRatio  = null;

function renderAnalytics() {
  const total  = STATE.totalAnswered;
  const avg    = total > 0 ? (STATE.totalTime / total).toFixed(1) : '0.0';
  const weak   = weakestTopic();

  $('a-total').textContent      = total;
  $('a-correct').textContent    = STATE.totalCorrect;
  $('a-wrong').textContent      = STATE.totalWrong;
  $('a-avg-time').textContent   = avg + ' с';
  $('a-best-streak').textContent = STATE.maxStreak + ' 🔥';
  $('a-weak-topic').textContent  = weak ? topicLabel(weak) : '—';

  renderAchievementsGrid();
  renderCharts();
}

function renderCharts() {
  // Topics chart
  const topics = Object.keys(QUESTIONS);
  const labels = topics.map(topicLabel);
  const correctData = topics.map(t => STATE.topicCorrect[t] || 0);
  const wrongData   = topics.map(t => STATE.topicWrong[t]   || 0);

  const canvasT = $('chart-topics');
  if (canvasT) {
    if (chartTopics) { chartTopics.destroy(); chartTopics = null; }
    chartTopics = new Chart(canvasT, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Дұрыс', data: correctData, backgroundColor: 'rgba(34,211,160,0.7)', borderRadius: 6 },
          { label: 'Қате',  data: wrongData,   backgroundColor: 'rgba(244,63,94,0.6)',  borderRadius: 6 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: { legend: { labels: { color:'#8896b3', font:{family:'Space Mono',size:10} } } },
        scales: {
          x: { ticks: { color:'#8896b3', font:{size:9} }, grid: { color:'rgba(255,255,255,0.05)' } },
          y: { ticks: { color:'#8896b3', font:{size:9} }, grid: { color:'rgba(255,255,255,0.05)' }, beginAtZero: true },
        },
      },
    });
  }

  // Ratio donut
  const canvasR = $('chart-ratio');
  if (canvasR) {
    if (chartRatio) { chartRatio.destroy(); chartRatio = null; }
    const c = STATE.totalCorrect || 0;
    const w = STATE.totalWrong   || 0;
    chartRatio = new Chart(canvasR, {
      type: 'doughnut',
      data: {
        labels: ['Дұрыс', 'Қате'],
        datasets: [{
          data: [c || 1, w],
          backgroundColor: ['rgba(34,211,160,0.8)', 'rgba(244,63,94,0.7)'],
          borderWidth: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { position:'bottom', labels: { color:'#8896b3', font:{family:'Space Mono',size:10}, padding:12 } },
        },
        cutout: '68%',
      },
    });
  }
}

/* ════════════════════════════════════════════════════════════
   13. NAVIGATION
   ════════════════════════════════════════════════════════════ */
function navigateTo(section) {
  if (section === 'analytics') renderAnalytics();
  if (section === 'practice')  {
    if (!practiceDone) loadPracticeQuestion();
  }
  showSection(section);
}

$$('.nav-btn, .mobile-menu .nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const s = btn.dataset.section;
    if (s) navigateTo(s);
  });
});

$('hamburger')?.addEventListener('click', () => {
  $('mobile-menu').classList.toggle('open');
});

// Home buttons
$('start-diag-btn')?.addEventListener('click', startDiagnostic);
$('quick-practice-btn')?.addEventListener('click', () => navigateTo('practice'));
$('go-practice-btn')?.addEventListener('click', () => navigateTo('practice'));
$('go-home-from-result')?.addEventListener('click', () => showSection('home'));

// Module cards — open practice with that topic
$$('.module-card').forEach(card => {
  card.addEventListener('click', () => startPractice(card.dataset.topic));
});

// Reset progress
$('reset-progress-btn')?.addEventListener('click', () => {
  if (confirm('Барлық прогресті жою керек пе? Бұл операцияны қайтара алмайсыз.')) {
    localStorage.removeItem('ics_state');
    STATE = { ...DEFAULT_STATE };
    saveState();
    updateAllUI();
    renderAnalytics();
  }
});

/* ════════════════════════════════════════════════════════════
   14. INIT
   ════════════════════════════════════════════════════════════ */
window.addEventListener('load', () => {
  // Hide loader
  setTimeout(() => {
    $('page-loader').classList.add('fade-out');
    $('main-nav').classList.remove('hidden');
  }, 900);

  updateAllUI();
  showSection('home');
});
