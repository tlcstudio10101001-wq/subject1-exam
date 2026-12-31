/* =========================================================
 * 科目一零基礎備考系統 - 主程式邏輯 (300 題全考點實戰版)
 * ========================================================= */

(function () {
  const DATA = window.EXAM_DATA;
  const STORAGE_KEY = 'subject1_zero_basics_v1';

  // 補齊其餘 6 種交警手勢翻牌卡，確保 8 種手勢全收錄
  if (DATA && DATA.FLASHCARDS && !DATA.FLASHCARDS.some((c) => c.id === 'c36')) {
    DATA.FLASHCARDS.push(
      { id: 'c36', cat: '交警手勢', svg: 'police_straight', name: '交警手勢：直行信號', tip: '雙臂向兩側水平伸直、右臂屈肘擺動：兩臂攤平像一條直線＝請直行！' },
      { id: 'c37', cat: '交警手勢', svg: 'police_left', name: '交警手勢：左轉彎信號', tip: '右臂向前平伸，左手在下方擺動：記住「左手下擺＝左轉彎」。' },
      { id: 'c38', cat: '交警手勢', svg: 'police_left_wait', name: '交警手勢：左轉彎待轉', tip: '單獨左手向左下方斜伸並上下擺動：示意左轉車輛進入路口待轉區等候放行。' },
      { id: 'c39', cat: '交警手勢', svg: 'police_right', name: '交警手勢：右轉彎信號', tip: '左臂向前平伸，右手在下方擺動：記住「右手下擺＝右轉彎」。' },
      { id: 'c40', cat: '交警手勢', svg: 'police_lane', name: '交警手勢：變道信號', tip: '單獨右手向前平伸、掌心向左並橫向擺動：就像叫你往旁邊車道挪＝變道信號。' },
      { id: 'c41', cat: '交警手勢', svg: 'police_slow', name: '交警手勢：減速慢行', tip: '單獨右手向右前方平伸、掌心向下上下壓動：掌心往下壓＝壓低車速（減速慢行）。' }
    );
  }

  const DEFAULT_STATE = {
    lang: 'tw', // 'tw' | 'cn'
    theme: 'auto', // 'auto' | 'light' | 'dark'
    autoHint: true,
    autoRemoveWrong: true,
    examStrictMode: true, // true = 車管所實戰模式（答錯即扣分鎖定提示）
    lessonsRead: [], // ['L1', ...]
    cardsMastered: [], // ['c1', ...]
    answered: {}, // { [qId]: { chosen: number, correct: boolean } }
    wrongIds: [], // [id, ...]
    bookmarks: [], // [id, ...]
    examHistory: [] // [{ date, total, correct, score, passed, durationSec, mode }]
  };

  let state = loadState();
  let currentView = 'roadmap';

  // 子視圖暫存狀態
  let activeLessonId = DATA.LESSONS[0].id;
  let cardFilter = 'all';
  let cardIndex = 0;
  let cardFlipped = false;

  let practiceState = {
    cat: 'all',
    mode: 'quiz', // 'quiz' | 'memorize'
    source: 'all', // 'all' | 'wrong' | 'bookmark' | 'custom'
    customTitle: '',
    customIds: [],
    unansweredOnly: false,
    searchQuery: '',
    list: [],
    idx: 0,
    sessionAnswers: {}, // { [qId]: chosenIdx }
    showHint: false,
    showSheet: false
  };

  let examState = {
    active: false,
    finished: false,
    strictMode: true,
    totalCount: 100,
    maxWrong: 10,
    durationSec: 45 * 60,
    remainingSec: 45 * 60,
    timerId: null,
    list: [],
    idx: 0,
    answers: {}
  };

  let notebookTab = 'confusable'; // 'confusable' | 'wrong' | 'bookmark' | 'cheat'
  let cheatSearch = '';

  // =========================================================
  // 工具函數
  // =========================================================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      return Object.assign(clone(DEFAULT_STATE), JSON.parse(raw));
    } catch (e) {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function t(str) {
    if (!str) return '';
    return state.lang === 'cn' ? DATA.toSimp(str) : str;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function matchKeyword(text, kw) {
    if (!kw) return true;
    const normKw = DATA.toSimp(kw.trim().toLowerCase());
    if (!normKw) return true;
    const normText = DATA.toSimp(String(text || '').toLowerCase());
    return normText.includes(normKw);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = t(msg);
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  // =========================================================
  // 主題（深色 / 淺色 / 跟隨系統）
  // =========================================================
  function getResolvedTheme() {
    if (state.theme === 'dark') return 'dark';
    if (state.theme === 'light') return 'light';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme() {
    const resolved = getResolvedTheme();
    document.documentElement.setAttribute('data-theme', resolved);

    const meta = document.getElementById('metaThemeColor');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#111827' : '#ffffff');

    const btnTheme = document.getElementById('btnTheme');
    if (btnTheme) {
      btnTheme.textContent = resolved === 'dark' ? '☀️' : '🌙';
      btnTheme.title = t(resolved === 'dark' ? '切換淺色模式' : '切換深色模式');
    }

    document.querySelectorAll('#themeSegmented .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeOpt === state.theme);
    });
  }

  function toggleThemeQuick() {
    const resolved = getResolvedTheme();
    state.theme = resolved === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
    showToast(state.theme === 'dark' ? '已切換為深色模式' : '已切換為淺色模式');
  }

  function setThemePref(pref) {
    state.theme = pref;
    saveState();
    applyTheme();
    const label = pref === 'auto' ? '已切換為跟隨系統外觀' : pref === 'dark' ? '已切換為深色模式' : '已切換為淺色模式';
    showToast(label);
  }

  function applyStaticLang() {
    document.querySelectorAll('[data-t]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-t'));
    });
    const langBtn = document.getElementById('btnLang');
    langBtn.textContent = state.lang === 'tw' ? '繁 → 简' : '简 → 繁';
    const modalLangBtn = document.getElementById('modalLangBtn');
    if (modalLangBtn) {
      modalLangBtn.textContent = state.lang === 'tw' ? '目前：繁體中文' : '当前：简体中文';
    }
    document.title = t('科目一零基礎通關系統 | 300 題全考點實戰庫');
    applyTheme();
  }

  // =========================================================
  // 視圖切換
  // =========================================================
  function switchView(view) {
    if (examState.active && !examState.finished && view !== 'exam') {
      const ok = window.confirm(t('模擬考正在進行中，離開將中斷本次測驗，確定要離開嗎？'));
      if (!ok) return;
      stopExamTimer();
      examState.active = false;
    }
    currentView = view;
    document.querySelectorAll('#mainNav .nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function render() {
    applyStaticLang();
    const container = document.getElementById('mainContent');
    if (currentView === 'roadmap') renderRoadmap(container);
    else if (currentView === 'lessons') renderLessons(container);
    else if (currentView === 'cards') renderCards(container);
    else if (currentView === 'practice') renderPractice(container);
    else if (currentView === 'exam') renderExam(container);
    else if (currentView === 'notebook') renderNotebook(container);
  }

  // =========================================================
  // 統計各分類掌握度（智能弱項診斷）
  // =========================================================
  function getCategoryDiagnostics() {
    const cats = DATA.CATEGORIES.filter((c) => c.id !== 'all');
    return cats.map((c) => {
      const qs = DATA.QUESTIONS.filter((q) => q.cat === c.id);
      const answeredQs = qs.filter((q) => state.answered[q.id]);
      const correctQs = answeredQs.filter((q) => state.answered[q.id].correct);
      const coverage = qs.length ? Math.round((answeredQs.length / qs.length) * 100) : 0;
      const accuracy = answeredQs.length ? Math.round((correctQs.length / answeredQs.length) * 100) : null;
      const isWeak = answeredQs.length === 0 || coverage < 60 || (accuracy !== null && accuracy < 85);
      const isStrong = coverage >= 80 && accuracy !== null && accuracy >= 90;
      return {
        id: c.id,
        name: c.name,
        total: qs.length,
        done: answeredQs.length,
        correct: correctQs.length,
        coverage,
        accuracy,
        isWeak,
        isStrong
      };
    });
  }

  // =========================================================
  // 1. 診斷與通關路線 (Roadmap)
  // =========================================================
  function renderRoadmap(root) {
    const totalLessons = DATA.LESSONS.length;
    const readLessons = state.lessonsRead.length;
    const totalCards = DATA.FLASHCARDS.length;
    const masteredCards = state.cardsMastered.length;
    const totalQ = DATA.QUESTIONS.length;
    const answeredIds = Object.keys(state.answered);
    const correctCount = answeredIds.filter((id) => state.answered[id].correct).length;
    const accuracy = answeredIds.length ? Math.round((correctCount / answeredIds.length) * 100) : 0;
    const passedExams = state.examHistory.filter((e) => e.passed && e.total >= 50).length;
    const recent3Exams = state.examHistory.slice(0, 3);
    const streakPass = recent3Exams.length >= 3 && recent3Exams.every((e) => e.passed);

    const step1Done = readLessons >= totalLessons;
    const step2Done = masteredCards >= Math.min(40, totalCards);
    const step3Done = answeredIds.length >= Math.min(220, totalQ) && accuracy >= 88;
    const step4Done = passedExams >= 2;

    const stepsDoneCount = [step1Done, step2Done, step3Done, step4Done].filter(Boolean).length;
    const overallPct = Math.min(100, Math.round(
      ((readLessons / totalLessons) * 20) +
      ((masteredCards / totalCards) * 15) +
      ((answeredIds.length / totalQ) * 40) +
      (Math.min(passedExams, 3) / 3 * 25)
    ));

    // 應考就緒狀態判定
    let readinessBadge = '🔰 零基礎起步期';
    let readinessCls = 'badge-primary';
    let readinessNote = '別急著裸考！先依序讀完 11 堂白話課堂與 55 張圖卡，把科目一全部底層邏輯一次打通。';
    if (streakPass && answeredIds.length >= 200 && state.wrongIds.length <= 10) {
      readinessBadge = '🏆 已達從容應考水準（95+ 實力）';
      readinessCls = 'badge-success';
      readinessNote = '你已連續 3 次模擬考及格且錯題極少！考前把剩餘錯題與速記寶典掃一遍即可安心上考場。';
    } else if (overallPct >= 65) {
      readinessBadge = '🚀 考前衝刺補強期';
      readinessCls = 'badge-warning';
      readinessNote = '核心觀念已建立！建議把下方標黃的薄弱考點補齊，並切換簡體連續挑戰 3 次 100 題車管所實戰模擬考。';
    } else if (overallPct >= 25) {
      readinessBadge = '📘 系統築基階段';
      readinessCls = 'badge-primary';
      readinessNote = '進度不錯！繼續按分類刷完 300 題核心母題，並搭配「易混淆對比特訓」消滅陷阱題。';
    }

    // 推薦下一步
    let nextActionText = '從第 1 課開始（零基礎必看）';
    let nextActionFn = () => switchView('lessons');
    if (step1Done && !step2Done) {
      nextActionText = '前往認圖翻牌（55 張標誌、標線與手勢）';
      nextActionFn = () => switchView('cards');
    } else if (step1Done && step2Done && !step3Done) {
      nextActionText = '繼續刷未做的核心母題（衝刺全覆蓋）';
      nextActionFn = () => startPractice('all', 'all', 'quiz', true);
    } else if (step1Done && step2Done && step3Done) {
      nextActionText = '進入 100 題車管所實戰模擬考！';
      nextActionFn = () => switchView('exam');
    }

    const diags = getCategoryDiagnostics();
    const weakCats = diags.filter((d) => d.isWeak);

    root.innerHTML = `
      <div class="card">
        <div class="section-header">
          <div>
            <span class="badge ${readinessCls}">${t(readinessBadge)}</span>
            <h1 class="section-title mt-8">${t('從零基礎到從容應考・全方位知識儲備系統')}</h1>
            <p class="section-desc">${t(readinessNote)}</p>
          </div>
          <button id="btnStartRecommended" class="btn btn-primary btn-lg">${t(nextActionText)} →</button>
        </div>

        <div class="mt-12">
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:6px;">
            <span>${t('實戰應考就緒度')}</span>
            <span>${overallPct}%（${stepsDoneCount}/4 ${t('階段達標')}）</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${overallPct >= 80 ? 'success' : ''}" style="width:${overallPct}%"></div>
          </div>
        </div>
      </div>

      <div class="grid-4 mt-16">
        <div class="stat-box">
          <div class="stat-label">${t('白話必修課')}</div>
          <div class="stat-val">${readLessons}/${totalLessons}</div>
          <div class="stat-sub">${t('涵蓋全部底層邏輯')}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">${t('標誌 / 手勢圖卡')}</div>
          <div class="stat-val">${masteredCards}/${totalCards}</div>
          <div class="stat-sub">${t('含 8 種交警手勢')}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">${t('300 題母題庫')}</div>
          <div class="stat-val">${answeredIds.length}/${totalQ}</div>
          <div class="stat-sub">${t('總正確率')} ${accuracy}%</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">${t('錯題本 / 模擬及格')}</div>
          <div class="stat-val">${state.wrongIds.length} / ${passedExams}</div>
          <div class="stat-sub">${t('待清錯題 / 及格次數')}</div>
        </div>
      </div>

      <!-- 九大考點弱項診斷 -->
      <div class="card mt-16">
        <div class="section-header">
          <div>
            <h2 class="section-title">🎯 ${t('九大考點掌握度診斷（哪裡弱就補哪裡）')}</h2>
            <p class="section-desc">${t('每個分類達到 80% 覆蓋率且 90% 正確率即亮綠燈；點擊下方按鈕一鍵專攻薄弱題！')}</p>
          </div>
          <div class="btn-group">
            ${weakCats.length > 0 ? `<button id="btnDrillWeakAll" class="btn btn-primary btn-sm">⚡ ${t('智能補漏：專練薄弱考點')}</button>` : ''}
            <button id="btnGoConfusables" class="btn btn-soft btn-sm">🔥 ${t('10 大易混淆對比特訓')}</button>
          </div>
        </div>

        <div class="diag-grid">
          ${diags.map((d) => `
            <div class="diag-card ${d.isStrong ? 'strong' : (d.done > 0 && d.isWeak ? 'weak' : '')}">
              <div>
                <div class="diag-head">
                  <span>${t(d.name)}</span>
                  <span class="badge ${d.isStrong ? 'badge-success' : (d.accuracy !== null && d.accuracy < 85 ? 'badge-danger' : '')}">
                    ${d.accuracy === null ? t('未練習') : `${d.accuracy}%`}
                  </span>
                </div>
                <div class="progress-track mt-8">
                  <div class="progress-fill ${d.isStrong ? 'success' : (d.accuracy !== null && d.accuracy < 85 ? 'warn' : '')}" style="width:${d.coverage}%"></div>
                </div>
                <div class="diag-meta mt-8">
                  <span>${t('已練')} ${d.done}/${d.total} ${t('題')}</span>
                  <span>${d.isStrong ? t('✓ 已穩固') : (d.done === 0 ? t('待開始') : t('需加強'))}</span>
                </div>
              </div>
              <button class="btn btn-outline btn-sm" style="width:100%;" data-diag-cat="${d.id}">
                ${d.done < d.total ? t('刷未做題') : t('重練本章')} →
              </button>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 4 階段路線 -->
      <div class="card mt-16">
        <div class="section-header">
          <div>
            <h2 class="section-title">${t('零基礎 4 階段通關路線圖')}</h2>
            <p class="section-desc">${t('走完這 4 步，考場內絕大多數法規邏輯、標誌、手勢、縮寫與險情題都能從容應對')}</p>
          </div>
        </div>

        <div class="step-list">
          <div class="step-card ${step1Done ? 'done' : ''}">
            <div class="step-left">
              <div class="step-num">${step1Done ? '✓' : '1'}</div>
              <div>
                <div class="step-title">${t('第 1 步：讀完')} ${totalLessons} ${t('堂白話課堂（含應急手冊與萬能秒殺法）')}</div>
                <div class="step-desc">${t('從兩岸差異、163 號令新規、限速、英文縮寫、交警 8 手勢到陌生題秒殺口訣全部一次講透。')}</div>
              </div>
            </div>
            <button class="btn ${step1Done ? 'btn-outline' : 'btn-primary'} btn-sm" data-goto="lessons">
              ${step1Done ? t('回顧課堂') : `${t('進入課堂')} (${readLessons}/${totalLessons})`}
            </button>
          </div>

          <div class="step-card ${step2Done ? 'done' : ''}">
            <div class="step-left">
              <div class="step-num">${step2Done ? '✓' : '2'}</div>
              <div>
                <div class="step-title">${t('第 2 步：翻牌秒記')} ${totalCards} ${t('種標誌、標線、操縱件與交警手勢')}</div>
                <div class="step-desc">${t('涵蓋會車讓行/先行、潮汐/可變車道、點火開關/自動擋位、前後除霧與 8 種交警手勢。')}</div>
              </div>
            </div>
            <button class="btn ${step2Done ? 'btn-outline' : 'btn-soft'} btn-sm" data-goto="cards">
              ${step2Done ? t('再次複習') : `${t('去翻牌')} (${masteredCards}/${totalCards})`}
            </button>
          </div>

          <div class="step-card ${step3Done ? 'done' : ''}">
            <div class="step-left">
              <div class="step-num">${step3Done ? '✓' : '3'}</div>
              <div>
                <div class="step-title">${t('第 3 步：刷透')} ${totalQ} ${t('題核心母題庫 ＋ 10 大易混淆特訓')}</div>
                <div class="step-desc">${t('支援「背題模式」、「篩選未做題」與「關鍵字搜題」，並消滅所有易錯陷阱判斷題。')}</div>
              </div>
            </div>
            <div class="btn-group">
              <button class="btn btn-outline btn-sm" id="btnGoMemorize">${t('背題模式')}</button>
              <button class="btn btn-soft btn-sm" id="btnGoQuiz">${t('開始刷題')}</button>
            </div>
          </div>

          <div class="step-card ${step4Done ? 'done' : ''}">
            <div class="step-left">
              <div class="step-num">${step4Done ? '✓' : '4'}</div>
              <div>
                <div class="step-title">${t('第 4 步：車管所 1:1 實戰模擬（100 題 40 判斷＋60 單選）')}</div>
                <div class="step-desc">${t('開啟「車管所實戰模式」＋切換簡體中文，答錯即扣分鎖定、錯超 10 題即紅線警示，練到連過 3 次 95 分！')}</div>
              </div>
            </div>
            <button class="btn ${step4Done ? 'btn-success' : 'btn-primary'} btn-sm" data-goto="exam">
              ${t('進入實戰模擬')}
            </button>
          </div>
        </div>
      </div>

      ${state.examHistory.length > 0 ? renderRecentExamsCard() : ''}
    `;

    document.getElementById('btnStartRecommended').onclick = nextActionFn;
    root.querySelectorAll('[data-goto]').forEach((b) => {
      b.onclick = () => switchView(b.dataset.goto);
    });
    document.getElementById('btnGoMemorize').onclick = () => startPractice('all', 'all', 'memorize');
    document.getElementById('btnGoQuiz').onclick = () => startPractice('all', 'all', 'quiz');
    document.getElementById('btnGoConfusables').onclick = () => {
      notebookTab = 'confusable';
      switchView('notebook');
    };

    const btnWeak = document.getElementById('btnDrillWeakAll');
    if (btnWeak) {
      btnWeak.onclick = () => {
        const weakCatIds = new Set(weakCats.map((d) => d.id));
        const picked = DATA.QUESTIONS.filter((q) => {
          if (state.wrongIds.includes(q.id)) return true;
          return weakCatIds.has(q.cat) && (!state.answered[q.id] || !state.answered[q.id].correct);
        }).map((q) => q.id);
        const ids = picked.length > 0 ? shuffle(picked).slice(0, 40) : shuffle(DATA.QUESTIONS.map((q) => q.id)).slice(0, 40);
        startCustomPractice('⚡ 薄弱考點智能補漏專場', ids);
      };
    }

    root.querySelectorAll('[data-diag-cat]').forEach((b) => {
      b.onclick = () => {
        const cid = b.dataset.diagCat;
        const d = diags.find((x) => x.id === cid);
        startPractice(cid, 'all', 'quiz', d && d.done < d.total);
      };
    });
  }

  function renderRecentExamsCard() {
    const rows = state.examHistory.slice(0, 6).map((r) => `
      <tr>
        <td>${esc(r.date)}</td>
        <td><b>${r.score} ${t('分')}</b> (${r.correct}/${r.total})</td>
        <td><span class="badge ${r.passed ? 'badge-success' : 'badge-danger'}">${r.passed ? t('及格通過') : t('未達 90 分')}</span></td>
        <td>${r.mode === 'strict' ? t('車管所實戰') : t('自由交卷')} · ${formatTime(r.durationSec)}</td>
      </tr>
    `).join('');

    return `
      <div class="card mt-16">
        <div class="section-header">
          <h3 class="section-title">${t('近期模擬考成績')}</h3>
        </div>
        <table class="lesson-table">
          <thead>
            <tr><th>${t('日期時間')}</th><th>${t('得分')}</th><th>${t('結果')}</th><th>${t('模式 / 用時')}</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  // =========================================================
  // 2. 零基礎白話課堂 (11 堂課)
  // =========================================================
  function renderLessons(root) {
    const idx = Math.max(0, DATA.LESSONS.findIndex((l) => l.id === activeLessonId));
    const lesson = DATA.LESSONS[idx];
    const isRead = state.lessonsRead.includes(lesson.id);

    const catMap = {
      L1: 'rules', L2: 'points', L3: 'speed', L4: 'signs',
      L5: 'license', L6: 'safety', L7: 'abbr', L8: 'police',
      L9: 'penalty', L10: 'safety', L11: 'all'
    };
    const linkedCat = catMap[lesson.id] || 'all';

    root.innerHTML = `
      <div class="lesson-tabs">
        ${DATA.LESSONS.map((l, i) => {
          const read = state.lessonsRead.includes(l.id);
          return `<button class="lesson-pill ${l.id === lesson.id ? 'active' : ''} ${read ? 'read' : ''}" data-lid="${l.id}">
            ${read ? '✓ ' : ''}${t('第')} ${i + 1} ${t('課')}
          </button>`;
        }).join('')}
      </div>

      <div class="card">
        <div class="section-header">
          <div>
            <span class="badge ${isRead ? 'badge-success' : 'badge-primary'}">${isRead ? t('✓ 本課已讀') : t(lesson.badge)}</span>
            <h2 class="section-title mt-8">${t(lesson.title)}</h2>
            <p class="section-desc">${t(lesson.summary)}</p>
          </div>
        </div>

        <div class="lesson-content">${t(lesson.body)}</div>

        <div class="q-footer">
          <div class="btn-group">
            <button id="btnToggleRead" class="btn ${isRead ? 'btn-outline' : 'btn-success'}">
              ${isRead ? t('已標記讀完（點擊取消）') : t('✓ 我看懂了，標記本課已讀')}
            </button>
            <button id="btnPracticeChapter" class="btn btn-soft">${t('趁熱打鐵：刷本章節題目')}</button>
          </div>
          <div class="btn-group">
            <button id="btnPrevLesson" class="btn btn-outline btn-sm" ${idx === 0 ? 'disabled' : ''}>← ${t('上一課')}</button>
            <button id="btnNextLesson" class="btn btn-primary btn-sm">
              ${idx < DATA.LESSONS.length - 1 ? `${t('下一課')} →` : `${t('進入認圖翻牌')} →`}
            </button>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-lid]').forEach((btn) => {
      btn.onclick = () => {
        activeLessonId = btn.dataset.lid;
        render();
      };
    });

    document.getElementById('btnToggleRead').onclick = () => {
      if (isRead) {
        state.lessonsRead = state.lessonsRead.filter((id) => id !== lesson.id);
      } else {
        state.lessonsRead.push(lesson.id);
        showToast('已記錄本課完成！');
      }
      saveState();
      render();
    };

    document.getElementById('btnPracticeChapter').onclick = () => {
      if (!isRead) {
        state.lessonsRead.push(lesson.id);
        saveState();
      }
      startPractice(linkedCat, 'all', 'quiz');
    };

    document.getElementById('btnPrevLesson').onclick = () => {
      if (idx > 0) {
        activeLessonId = DATA.LESSONS[idx - 1].id;
        render();
      }
    };

    document.getElementById('btnNextLesson').onclick = () => {
      if (!state.lessonsRead.includes(lesson.id)) {
        state.lessonsRead.push(lesson.id);
        saveState();
      }
      if (idx < DATA.LESSONS.length - 1) {
        activeLessonId = DATA.LESSONS[idx + 1].id;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        showToast(`恭喜讀完全部 ${DATA.LESSONS.length} 堂必修課！接著練習認圖翻牌`);
        switchView('cards');
      }
    };
  }

  // =========================================================
  // 3. 認圖翻牌 (55 張 SVG 圖卡)
  // =========================================================
  function renderCards(root) {
    const cats = ['all', '禁令標誌', '警告標誌', '限速與指示', '地面標線', '儀表板燈號', '交警手勢'];
    const filtered = DATA.FLASHCARDS.filter((c) => {
      if (cardFilter === 'all') return true;
      if (cardFilter === '限速與指示') return c.cat === '限速標誌' || c.cat === '指示標誌';
      return c.cat === cardFilter;
    });

    if (cardIndex >= filtered.length) cardIndex = 0;
    const card = filtered[cardIndex];
    const mastered = state.cardsMastered.includes(card.id);

    root.innerHTML = `
      <div class="card">
        <div class="section-header">
          <div>
            <h2 class="section-title">${t('標誌、標線、儀表與交警手勢・翻牌速記')}</h2>
            <p class="section-desc">${t('先看圖猜名稱，再點擊卡片翻開答案！已掌握')} ${state.cardsMastered.length}/${DATA.FLASHCARDS.length} ${t('張')}</p>
          </div>
          <div class="btn-group">
            <button id="btnPracticeSigns" class="btn btn-soft btn-sm">${t('刷標誌標線題')}</button>
            <button id="btnPracticePolice" class="btn btn-outline btn-sm">${t('刷交警手勢題')}</button>
          </div>
        </div>

        <div class="filter-bar">
          ${cats.map((c) => `
            <button class="chip ${cardFilter === c ? 'active' : ''}" data-cf="${c}">
              ${c === 'all' ? `${t('全部')} (${DATA.FLASHCARDS.length})` : t(c)}
            </button>
          `).join('')}
        </div>

        <div class="flashcard-wrap">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:13px;color:var(--text-muted);">
            <span>${t(card.cat)} · ${cardIndex + 1} / ${filtered.length}</span>
            <span class="badge ${mastered ? 'badge-success' : ''}">${mastered ? t('✓ 已記住') : t('學習中')}</span>
          </div>

          <div id="flashcardBox" class="flashcard" role="button" tabindex="0">
            <div class="flashcard-svg">${DATA.SVG_ICONS[card.svg] || ''}</div>
            ${cardFlipped ? `
              <div class="flashcard-answer">
                <div class="flashcard-name">${t(card.name)}</div>
                <div class="flashcard-tip">${t(card.tip)}</div>
              </div>
            ` : `
              <div class="flashcard-hint">${t('👆 點擊卡片翻看答案與記憶口訣')}</div>
            `}
          </div>

          <div class="btn-group mt-16" style="justify-content:center;">
            <button id="btnCardPrev" class="btn btn-outline">← ${t('上一張')}</button>
            <button id="btnCardMaster" class="btn ${mastered ? 'btn-outline' : 'btn-success'}">
              ${mastered ? t('取消已記住') : t('✓ 我記住了')}
            </button>
            <button id="btnCardNext" class="btn btn-primary">${t('下一張')} →</button>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-cf]').forEach((b) => {
      b.onclick = () => {
        cardFilter = b.dataset.cf;
        cardIndex = 0;
        cardFlipped = false;
        render();
      };
    });

    document.getElementById('flashcardBox').onclick = () => {
      cardFlipped = !cardFlipped;
      render();
    };

    document.getElementById('btnCardPrev').onclick = () => {
      cardIndex = (cardIndex - 1 + filtered.length) % filtered.length;
      cardFlipped = false;
      render();
    };

    document.getElementById('btnCardNext').onclick = () => {
      cardIndex = (cardIndex + 1) % filtered.length;
      cardFlipped = false;
      render();
    };

    document.getElementById('btnCardMaster').onclick = () => {
      if (mastered) {
        state.cardsMastered = state.cardsMastered.filter((id) => id !== card.id);
      } else {
        state.cardsMastered.push(card.id);
        cardIndex = (cardIndex + 1) % filtered.length;
        cardFlipped = false;
      }
      saveState();
      render();
    };

    document.getElementById('btnPracticeSigns').onclick = () => startPractice('signs', 'all', 'quiz');
    document.getElementById('btnPracticePolice').onclick = () => startPractice('police', 'all', 'quiz');
  }

  // =========================================================
  // 4. 刷題、背題與關鍵字搜題 (Practice)
  // =========================================================
  function startPractice(cat = 'all', source = 'all', mode = 'quiz', unansweredOnly = false) {
    practiceState.cat = cat;
    practiceState.source = source;
    practiceState.mode = mode;
    practiceState.unansweredOnly = unansweredOnly;
    practiceState.customTitle = '';
    practiceState.customIds = [];
    practiceState.searchQuery = '';
    practiceState.sessionAnswers = {};
    practiceState.showHint = state.autoHint;
    rebuildPracticeList(false);
    switchView('practice');
  }

  function startCustomPractice(title, ids) {
    practiceState.cat = 'all';
    practiceState.source = 'custom';
    practiceState.mode = 'quiz';
    practiceState.unansweredOnly = false;
    practiceState.customTitle = title;
    practiceState.customIds = ids.slice();
    practiceState.searchQuery = '';
    practiceState.sessionAnswers = {};
    practiceState.showHint = state.autoHint;
    rebuildPracticeList(false);
    switchView('practice');
  }

  function rebuildPracticeList(doShuffle) {
    let list = DATA.QUESTIONS.slice();
    if (practiceState.source === 'wrong') {
      list = list.filter((q) => state.wrongIds.includes(q.id));
    } else if (practiceState.source === 'bookmark') {
      list = list.filter((q) => state.bookmarks.includes(q.id));
    } else if (practiceState.source === 'custom') {
      const idSet = new Set(practiceState.customIds);
      list = list.filter((q) => idSet.has(q.id));
    } else if (practiceState.cat !== 'all') {
      list = list.filter((q) => q.cat === practiceState.cat);
    }

    if (practiceState.source === 'all' && practiceState.unansweredOnly) {
      list = list.filter((q) => !state.answered[q.id]);
    }

    if (practiceState.searchQuery.trim()) {
      const kw = practiceState.searchQuery.trim();
      list = list.filter((q) =>
        matchKeyword(q.q, kw) ||
        matchKeyword(q.explain, kw) ||
        matchKeyword(q.mnemonic, kw) ||
        q.options.some((o) => matchKeyword(o, kw))
      );
    }

    if (doShuffle) list = shuffle(list);
    practiceState.list = list;
    practiceState.idx = 0;
  }

  function getCategoryCount(catId) {
    if (catId === 'all') return DATA.QUESTIONS.length;
    return DATA.QUESTIONS.filter((q) => q.cat === catId).length;
  }

  function renderPractice(root) {
    if (
      practiceState.list.length === 0 &&
      practiceState.source === 'all' &&
      !practiceState.unansweredOnly &&
      !practiceState.searchQuery.trim()
    ) {
      rebuildPracticeList(false);
    }

    const list = practiceState.list;
    const isMemorize = practiceState.mode === 'memorize';
    const sourceBadge =
      practiceState.source === 'wrong' ? '錯題重練專場' :
      practiceState.source === 'bookmark' ? '收藏題專場' :
      practiceState.source === 'custom' ? practiceState.customTitle :
      practiceState.unansweredOnly ? '未做新題專場' : '全題庫分類練習';

    const searchHtml = practiceState.source === 'all' ? `
      <div class="search-row">
        <input id="practiceSearchInput" class="search-input" type="search"
          placeholder="${esc(t('🔍 關鍵字搜題（例如：酒駕、150、側滑、潮汐、校車、扣車…）'))}"
          value="${esc(practiceState.searchQuery)}" />
        ${practiceState.searchQuery ? `<button id="btnClearSearch" class="btn btn-outline btn-sm">${t('清除')}</button>` : ''}
      </div>
    ` : '';

    if (list.length === 0) {
      root.innerHTML = `
        <div class="card">
          ${searchHtml}
          <div class="text-center" style="padding:20px 0;">
            <h2 class="section-title">${t(sourceBadge)}</h2>
            <p class="text-muted mt-12">${t('目前沒有符合條件的題目！可以清除搜尋條件、取消未做篩選，或切回全部題庫繼續複習。')}</p>
            <button id="btnBackAllQ" class="btn btn-primary mt-16">${t('練習全部題庫')}</button>
          </div>
        </div>
      `;
      bindPracticeSearch(root);
      document.getElementById('btnBackAllQ').onclick = () => startPractice('all', 'all', 'quiz');
      return;
    }

    if (practiceState.idx >= list.length) practiceState.idx = 0;
    const q = list[practiceState.idx];
    const chosen = practiceState.sessionAnswers[q.id];
    const isAnswered = chosen !== undefined;
    const isCorrect = isAnswered && chosen === q.ans;
    const isBookmarked = state.bookmarks.includes(q.id);
    const keyLabels = ['A', 'B', 'C', 'D'];

    root.innerHTML = `
      <div class="card">
        <div class="q-toolbar">
          <div class="btn-group">
            <button id="btnModeQuiz" class="btn btn-sm ${!isMemorize ? 'btn-primary' : 'btn-outline'}">${t('✏️ 答題模式')}</button>
            <button id="btnModeMem" class="btn btn-sm ${isMemorize ? 'btn-primary' : 'btn-outline'}">${t('👀 背題模式')}</button>
            ${practiceState.source === 'all' ? `
              <button id="btnToggleUnanswered" class="btn btn-sm ${practiceState.unansweredOnly ? 'btn-soft' : 'btn-outline'}">
                ${practiceState.unansweredOnly ? '✓ ' + t('僅未做題') : t('篩選未做題')}
              </button>
            ` : `<button id="btnExitSpecial" class="btn btn-sm btn-soft">${t('切回全題庫')}</button>`}
          </div>
          <div class="btn-group">
            <button id="btnShuffleQ" class="btn btn-outline btn-sm">🔀 ${t('隨機打亂')}</button>
            <button id="btnToggleSheet" class="btn btn-outline btn-sm">📋 ${t('題卡')} (${practiceState.idx + 1}/${list.length})</button>
          </div>
        </div>

        ${searchHtml}

        ${practiceState.source === 'all' ? `
          <div class="filter-bar">
            ${DATA.CATEGORIES.map((c) => `
              <button class="chip ${practiceState.cat === c.id ? 'active' : ''}" data-pcat="${c.id}">
                ${t(c.name)} (${getCategoryCount(c.id)})
              </button>
            `).join('')}
          </div>
        ` : `<div class="mb-12"><span class="badge badge-warning">${t(sourceBadge)} · ${list.length} ${t('題')}</span></div>`}

        <div class="q-meta">
          <div class="btn-group">
            <span class="badge badge-primary">${q.type === 'tf' ? t('判斷題') : t('單選題')}</span>
            <span class="badge">${t('第')} ${practiceState.idx + 1} / ${list.length} ${t('題')}</span>
            ${state.answered[q.id] ? `<span class="badge ${state.answered[q.id].correct ? 'badge-success' : 'badge-danger'}">${state.answered[q.id].correct ? t('曾答對') : t('曾答錯')}</span>` : ''}
          </div>
          <div class="btn-group">
            ${!isMemorize && !isAnswered ? `
              <button id="btnToggleHint" class="btn btn-outline btn-sm">
                💡 ${practiceState.showHint ? t('隱藏提示') : t('看新手提示')}
              </button>
            ` : ''}
            <button id="btnBookmark" class="btn btn-outline btn-sm">
              ${isBookmarked ? '★ ' + t('已收藏') : '☆ ' + t('收藏')}
            </button>
          </div>
        </div>

        <div class="q-text">${esc(t(q.q))}</div>

        ${q.svg ? `<div class="q-visual">${DATA.SVG_ICONS[q.svg] || ''}</div>` : ''}

        ${!isMemorize && !isAnswered && practiceState.showHint && q.hint ? `
          <div class="hint-box">💡 <b>${t('新手提示')}：</b>${esc(t(q.hint))}</div>
        ` : ''}

        <div class="options-list">
          ${q.options.map((opt, i) => {
            let cls = 'option-btn';
            if (isMemorize) {
              if (i === q.ans) cls += ' correct';
            } else if (isAnswered) {
              if (i === q.ans) cls += ' correct';
              else if (i === chosen) cls += ' wrong';
            }
            return `
              <button class="${cls}" data-opt="${i}" ${isAnswered || isMemorize ? 'disabled' : ''}>
                <span class="option-key">${q.type === 'tf' ? (i === 0 ? '✓' : '✕') : keyLabels[i]}</span>
                <span>${esc(t(opt))}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${isAnswered || isMemorize ? `
          <div class="explain-box ${isMemorize ? '' : (isCorrect ? 'is-correct' : 'is-wrong')}">
            <div class="explain-title">
              ${isMemorize
                ? `✅ ${t('正確答案')}：${q.type === 'tf' ? t(q.options[q.ans]) : keyLabels[q.ans] + '. ' + t(q.options[q.ans])}`
                : (isCorrect ? `✅ ${t('答對了！')}` : `❌ ${t('答錯了，正確答案是')}：${q.type === 'tf' ? t(q.options[q.ans]) : keyLabels[q.ans]}`)}
            </div>
            <div>${esc(t(q.explain))}</div>
            ${q.mnemonic ? `<div class="explain-mnemonic">🧠 ${t('速記口訣')}：${esc(t(q.mnemonic))}</div>` : ''}
          </div>
        ` : ''}

        <div class="q-footer">
          <button id="btnPrevQ" class="btn btn-outline" ${practiceState.idx === 0 ? 'disabled' : ''}>← ${t('上一題')}</button>
          <span class="text-muted" style="font-size:12px;">${t('快捷鍵：1-4 作答，←/→ 換題')}</span>
          <button id="btnNextQ" class="btn btn-primary" ${practiceState.idx === list.length - 1 ? 'disabled' : ''}>${t('下一題')} →</button>
        </div>

        ${practiceState.showSheet ? `
          <div class="mt-16" style="padding-top:12px;border-top:1px solid var(--border);">
            <div style="font-size:13px;font-weight:700;">${t('快速跳題')}</div>
            <div class="sheet-grid">
              ${list.map((item, i) => {
                const a = practiceState.sessionAnswers[item.id];
                let cls = 'sheet-dot';
                if (i === practiceState.idx) cls += ' current';
                if (a !== undefined) cls += a === item.ans ? ' ok' : ' bad';
                return `<button class="${cls}" data-jump="${i}">${i + 1}</button>`;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    bindPracticeSearch(root);
    document.getElementById('btnModeQuiz').onclick = () => { practiceState.mode = 'quiz'; render(); };
    document.getElementById('btnModeMem').onclick = () => { practiceState.mode = 'memorize'; render(); };

    const toggleUnans = document.getElementById('btnToggleUnanswered');
    if (toggleUnans) {
      toggleUnans.onclick = () => {
        practiceState.unansweredOnly = !practiceState.unansweredOnly;
        practiceState.sessionAnswers = {};
        rebuildPracticeList(false);
        render();
      };
    }

    const exitBtn = document.getElementById('btnExitSpecial');
    if (exitBtn) exitBtn.onclick = () => startPractice('all', 'all', practiceState.mode);

    document.getElementById('btnShuffleQ').onclick = () => {
      practiceState.list = shuffle(practiceState.list);
      practiceState.idx = 0;
      practiceState.showHint = state.autoHint;
      showToast('題目順序已打亂');
      render();
    };
    document.getElementById('btnToggleSheet').onclick = () => {
      practiceState.showSheet = !practiceState.showSheet;
      render();
    };

    root.querySelectorAll('[data-pcat]').forEach((b) => {
      b.onclick = () => {
        practiceState.cat = b.dataset.pcat;
        practiceState.sessionAnswers = {};
        practiceState.showHint = state.autoHint;
        rebuildPracticeList(false);
        render();
      };
    });

    const hintBtn = document.getElementById('btnToggleHint');
    if (hintBtn) {
      hintBtn.onclick = () => {
        practiceState.showHint = !practiceState.showHint;
        render();
      };
    }

    document.getElementById('btnBookmark').onclick = () => {
      if (isBookmarked) {
        state.bookmarks = state.bookmarks.filter((id) => id !== q.id);
        showToast('已取消收藏');
      } else {
        state.bookmarks.push(q.id);
        showToast('已加入收藏夾');
      }
      saveState();
      render();
    };

    root.querySelectorAll('[data-opt]').forEach((b) => {
      b.onclick = () => handlePracticeAnswer(q, Number(b.dataset.opt));
    });

    document.getElementById('btnPrevQ').onclick = () => {
      if (practiceState.idx > 0) {
        practiceState.idx--;
        practiceState.showHint = state.autoHint;
        render();
      }
    };
    document.getElementById('btnNextQ').onclick = () => {
      if (practiceState.idx < list.length - 1) {
        practiceState.idx++;
        practiceState.showHint = state.autoHint;
        render();
      }
    };

    root.querySelectorAll('[data-jump]').forEach((b) => {
      b.onclick = () => {
        practiceState.idx = Number(b.dataset.jump);
        practiceState.showHint = state.autoHint;
        render();
      };
    });
  }

  function bindPracticeSearch(root) {
    const inp = root.querySelector('#practiceSearchInput');
    if (inp) {
      let timer = null;
      inp.oninput = () => {
        practiceState.searchQuery = inp.value;
        clearTimeout(timer);
        timer = setTimeout(() => {
          rebuildPracticeList(false);
          render();
          const refreshed = document.getElementById('practiceSearchInput');
          if (refreshed) {
            refreshed.focus();
            refreshed.setSelectionRange(refreshed.value.length, refreshed.value.length);
          }
        }, 220);
      };
    }
    const clr = root.querySelector('#btnClearSearch');
    if (clr) {
      clr.onclick = () => {
        practiceState.searchQuery = '';
        rebuildPracticeList(false);
        render();
      };
    }
  }

  function handlePracticeAnswer(q, chosenIdx) {
    if (practiceState.sessionAnswers[q.id] !== undefined) return;
    const isCorrect = chosenIdx === q.ans;
    practiceState.sessionAnswers[q.id] = chosenIdx;
    state.answered[q.id] = { chosen: chosenIdx, correct: isCorrect };

    if (!isCorrect) {
      if (!state.wrongIds.includes(q.id)) state.wrongIds.push(q.id);
    } else if (practiceState.source === 'wrong' && state.autoRemoveWrong) {
      state.wrongIds = state.wrongIds.filter((id) => id !== q.id);
      showToast('答對了！已自動移出錯題本');
    }

    saveState();
    render();
  }

  // =========================================================
  // 5. 全真模擬考 (官方 1:1 權重組卷：40% 判斷 + 60% 單選 ＋ 車管所實戰模式)
  // =========================================================
  function buildStratifiedExamPaper(count) {
    const tfPool = shuffle(DATA.QUESTIONS.filter((q) => q.type === 'tf'));
    const mcPool = shuffle(DATA.QUESTIONS.filter((q) => q.type === 'mc'));

    const targetTf = Math.min(Math.round(count * 0.4), tfPool.length);
    const targetMc = Math.min(count - targetTf, mcPool.length);

    const chosen = tfPool.slice(0, targetTf).concat(mcPool.slice(0, targetMc));
    // 補足題數（防萬一）
    if (chosen.length < count) {
      const used = new Set(chosen.map((q) => q.id));
      const rest = shuffle(DATA.QUESTIONS.filter((q) => !used.has(q.id)));
      chosen.push(...rest.slice(0, count - chosen.length));
    }
    return shuffle(chosen);
  }

  function startMockExam(count) {
    stopExamTimer();
    const picked = buildStratifiedExamPaper(Math.min(count, DATA.QUESTIONS.length));
    const durationSec = count >= 100 ? 45 * 60 : count >= 50 ? 25 * 60 : 15 * 60;
    const maxWrong = Math.floor(picked.length * 0.1);

    examState = {
      active: true,
      finished: false,
      strictMode: state.examStrictMode,
      totalCount: picked.length,
      maxWrong,
      durationSec,
      remainingSec: durationSec,
      timerId: null,
      list: picked,
      idx: 0,
      answers: {}
    };

    examState.timerId = setInterval(() => {
      if (!examState.active || examState.finished) {
        stopExamTimer();
        return;
      }
      examState.remainingSec--;
      const timerEl = document.getElementById('examTimerDisplay');
      if (timerEl) {
        timerEl.textContent = formatTime(examState.remainingSec);
        if (examState.remainingSec <= 300) timerEl.classList.add('urgent');
      }
      if (examState.remainingSec <= 0) {
        finishMockExam();
      }
    }, 1000);

    render();
  }

  function stopExamTimer() {
    if (examState.timerId) {
      clearInterval(examState.timerId);
      examState.timerId = null;
    }
  }

  function finishMockExam() {
    stopExamTimer();
    examState.finished = true;

    let correct = 0;
    examState.list.forEach((q) => {
      const a = examState.answers[q.id];
      if (a === q.ans) {
        correct++;
        state.answered[q.id] = { chosen: a, correct: true };
      } else {
        if (a !== undefined) state.answered[q.id] = { chosen: a, correct: false };
        if (!state.wrongIds.includes(q.id)) state.wrongIds.push(q.id);
      }
    });

    const score = Math.round((correct / examState.list.length) * 100);
    const passed = score >= 90;
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    state.examHistory.unshift({
      date: dateStr,
      total: examState.list.length,
      correct,
      score,
      passed,
      mode: examState.strictMode ? 'strict' : 'free',
      durationSec: examState.durationSec - examState.remainingSec
    });
    if (state.examHistory.length > 20) state.examHistory = state.examHistory.slice(0, 20);
    saveState();
    render();
  }

  function getExamLiveStats() {
    let answered = 0;
    let wrong = 0;
    let right = 0;
    examState.list.forEach((q) => {
      const a = examState.answers[q.id];
      if (a !== undefined) {
        answered++;
        if (a === q.ans) right++;
        else wrong++;
      }
    });
    const perQ = 100 / examState.list.length;
    const currentMaxScore = Math.max(0, Math.round(100 - wrong * perQ));
    return { answered, right, wrong, currentMaxScore };
  }

  function renderExam(root) {
    if (!examState.active) {
      root.innerHTML = `
        <div class="card">
          <div class="section-header">
            <div>
              <span class="badge badge-primary">${t('官方 1:1 權重組卷（40% 判斷題 ＋ 60% 單選題）')}</span>
              <h2 class="section-title mt-8">${t('全真模擬考場 · 提前適應上機節奏')}</h2>
              <p class="section-desc">${t('從')} ${DATA.QUESTIONS.length} ${t('題全考點母題庫按官方題型比例抽題。考前強烈建議開啟右上角「簡體中文」＋下方「車管所實戰模式」！')}</p>
            </div>
          </div>

          <div class="callout ${state.examStrictMode ? '' : 'warn'}" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
            <div>
              <div class="callout-title">🖥️ ${t('車管所實戰模式')}（${state.examStrictMode ? t('已開啟 · 推薦') : t('已關閉 · 自由交卷')}）</div>
              <div style="font-size:13px;">${state.examStrictMode
                ? t('100% 還原大陸考場電腦：每題提交即鎖定不可改，答錯立刻顯示正解並扣分，錯超 10% 即紅線預警！')
                : t('傳統練習模式：作答期間可自由修改答案，全部做完交卷後再統一算分。')}</div>
            </div>
            <label class="switch">
              <input type="checkbox" id="toggleStrictExam" ${state.examStrictMode ? 'checked' : ''} />
              <span class="slider"></span>
            </label>
          </div>

          <div class="grid-3 mt-16">
            <div class="card" style="box-shadow:none;border-color:var(--primary-border);">
              <span class="badge badge-primary">${t('官方 1:1 規格')}</span>
              <h3 class="mt-8">${t('全真模擬考（100 題）')}</h3>
              <p class="text-muted mt-8">${t('40 判斷＋60 單選，限時 45 分鐘，每題 1 分，90 分及格（最多錯 10 題）。')}</p>
              <button id="btnStart100" class="btn btn-primary mt-16" style="width:100%;">${t('開始 100 題全真模擬')}</button>
            </div>
            <div class="card" style="box-shadow:none;">
              <span class="badge">${t('進階演練')}</span>
              <h3 class="mt-8">${t('標準模擬考（50 題）')}</h3>
              <p class="text-muted mt-8">${t('20 判斷＋30 單選，限時 25 分鐘，每題 2 分，90 分及格（最多錯 5 題）。')}</p>
              <button id="btnStart50" class="btn btn-soft mt-16" style="width:100%;">${t('開始 50 題標準模擬')}</button>
            </div>
            <div class="card" style="box-shadow:none;">
              <span class="badge">${t('碎片時間')}</span>
              <h3 class="mt-8">${t('快速自測（25 題）')}</h3>
              <p class="text-muted mt-8">${t('10 判斷＋15 單選，限時 15 分鐘，每題 4 分，適合通勤快速自檢。')}</p>
              <button id="btnStart25" class="btn btn-outline mt-16" style="width:100%;">${t('開始 25 題快速模擬')}</button>
            </div>
          </div>
        </div>
        ${state.examHistory.length > 0 ? renderRecentExamsCard() : ''}
      `;
      document.getElementById('toggleStrictExam').onchange = (e) => {
        state.examStrictMode = e.target.checked;
        saveState();
        render();
      };
      document.getElementById('btnStart100').onclick = () => startMockExam(100);
      document.getElementById('btnStart50').onclick = () => startMockExam(50);
      document.getElementById('btnStart25').onclick = () => startMockExam(25);
      return;
    }

    // 交卷成績單
    if (examState.finished) {
      const total = examState.list.length;
      const correct = examState.list.filter((q) => examState.answers[q.id] === q.ans).length;
      const score = Math.round((correct / total) * 100);
      const passed = score >= 90;
      const wrongList = examState.list.filter((q) => examState.answers[q.id] !== q.ans);
      const keyLabels = ['A', 'B', 'C', 'D'];

      root.innerHTML = `
        <div class="card text-center">
          <span class="badge ${passed ? 'badge-success' : 'badge-danger'}" style="font-size:14px;padding:6px 14px;">
            ${passed ? t('🎉 恭喜及格！具備上考場實力') : t('💪 未達 90 分及格線，再接再厲')}
          </span>
          <div style="font-size:52px;font-weight:900;margin:12px 0;color:${passed ? 'var(--success)' : 'var(--danger)'};">
            ${score} <span style="font-size:20px;">${t('分')}</span>
          </div>
          <p class="text-muted">${t('答對')} ${correct} / ${total} ${t('題')} · ${t('錯題數')} ${wrongList.length} ${t('題')} · ${t('用時')} ${formatTime(examState.durationSec - examState.remainingSec)}</p>
          <p class="text-muted mt-8" style="font-size:13px;">${t('所有錯題已自動收錄至「錯題本」，方便考前重點清零。')}</p>
          <div class="btn-group mt-16" style="justify-content:center;">
            <button id="btnRetryExam" class="btn btn-primary">${t('再考一次')}</button>
            <button id="btnExitExam" class="btn btn-outline">${t('返回模擬考首頁')}</button>
            ${wrongList.length > 0 ? `<button id="btnPracticeWrongAfter" class="btn btn-soft">${t('立刻重練錯題本')}</button>` : ''}
          </div>
        </div>

        ${wrongList.length > 0 ? `
          <div class="card mt-16">
            <h3 class="section-title mb-12">${t('本次錯題解析')}（${wrongList.length} ${t('題')}）</h3>
            ${wrongList.map((q, idx) => {
              const ua = examState.answers[q.id];
              const uaText = ua === undefined ? t('未作答') : (q.type === 'tf' ? t(q.options[ua]) : `${keyLabels[ua]}. ${t(q.options[ua])}`);
              const caText = q.type === 'tf' ? t(q.options[q.ans]) : `${keyLabels[q.ans]}. ${t(q.options[q.ans])}`;
              return `
                <div style="padding:14px 0;border-bottom:1px solid var(--border);">
                  <div style="font-weight:700;">${idx + 1}. ${esc(t(q.q))}</div>
                  ${q.svg ? `<div class="q-visual" style="margin:8px 0;">${DATA.SVG_ICONS[q.svg]}</div>` : ''}
                  <div style="font-size:13px;margin-top:6px;">
                    <span style="color:var(--danger);font-weight:700;">${t('你的答案')}：${esc(uaText)}</span>
                    &nbsp;|&nbsp;
                    <span style="color:var(--success);font-weight:700;">${t('正確答案')}：${esc(caText)}</span>
                  </div>
                  <div class="text-muted mt-8" style="font-size:13px;">${esc(t(q.explain))}</div>
                  ${q.mnemonic ? `<div style="font-size:13px;color:var(--primary);font-weight:600;margin-top:4px;">🧠 ${esc(t(q.mnemonic))}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}
      `;

      document.getElementById('btnRetryExam').onclick = () => startMockExam(examState.totalCount);
      document.getElementById('btnExitExam').onclick = () => { examState.active = false; render(); };
      const pw = document.getElementById('btnPracticeWrongAfter');
      if (pw) pw.onclick = () => { examState.active = false; startPractice('all', 'wrong', 'quiz'); };
      return;
    }

    // 測驗進行中
    const list = examState.list;
    const q = list[examState.idx];
    const stats = getExamLiveStats();
    const chosen = examState.answers[q.id];
    const isAnswered = chosen !== undefined;
    const isLocked = examState.strictMode && isAnswered;
    const isWrongCurrent = isLocked && chosen !== q.ans;
    const overFailLine = examState.strictMode && stats.wrong > examState.maxWrong;
    const keyLabels = ['A', 'B', 'C', 'D'];

    root.innerHTML = `
      <div class="exam-status">
        <div class="btn-group" style="align-items:center;">
          <span class="badge badge-primary">${examState.strictMode ? t('🖥️ 車管所實戰模式') : t('📝 自由交卷模式')}</span>
          <span style="font-size:14px;font-weight:700;">${t('已答')} ${stats.answered}/${list.length}</span>
          ${examState.strictMode ? `
            <span class="badge ${overFailLine ? 'badge-danger' : (stats.wrong >= examState.maxWrong - 2 ? 'badge-warning' : 'badge-success')}">
              ${t('已錯')} ${stats.wrong}/${examState.maxWrong} ${t('題')} · ${t('最高剩')} ${stats.currentMaxScore} ${t('分')}
            </span>
          ` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <div>⏱ <span id="examTimerDisplay" class="timer ${examState.remainingSec <= 300 ? 'urgent' : ''}">${formatTime(examState.remainingSec)}</span></div>
          <button id="btnSubmitExam" class="btn btn-success btn-sm">${t('交卷評分')}</button>
        </div>
      </div>

      ${overFailLine ? `
        <div class="callout danger" style="margin-top:0;">
          <div class="callout-title">⚠️ ${t('已超過最大容錯數（真實考場將判定本次不及格）')}</div>
          ${t('你目前已錯')} ${stats.wrong} ${t('題（低於 90 分及格線）。建議直接做完剩餘題目把盲區全部找出來，或點擊右上角交卷查看錯題解析！')}
        </div>
      ` : ''}

      <div class="card">
        <div class="q-meta">
          <span class="badge badge-primary">${q.type === 'tf' ? t('判斷題') : t('單選題')}</span>
          <span class="badge">${t('第')} ${examState.idx + 1} / ${list.length} ${t('題')}</span>
        </div>

        <div class="q-text">${esc(t(q.q))}</div>
        ${q.svg ? `<div class="q-visual">${DATA.SVG_ICONS[q.svg]}</div>` : ''}

        <div class="options-list">
          ${q.options.map((opt, i) => {
            let cls = 'option-btn';
            if (isLocked) {
              if (i === q.ans) cls += ' correct';
              else if (i === chosen) cls += ' wrong';
            } else if (chosen === i) {
              cls += ' selected';
            }
            return `
              <button class="${cls}" data-eopt="${i}" ${isLocked ? 'disabled' : ''}>
                <span class="option-key">${q.type === 'tf' ? (i === 0 ? '✓' : '✕') : keyLabels[i]}</span>
                <span>${esc(t(opt))}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${isWrongCurrent ? `
          <div class="explain-box is-wrong">
            <div class="explain-title">❌ ${t('本題答錯！正確答案是')}：${q.type === 'tf' ? t(q.options[q.ans]) : keyLabels[q.ans] + '. ' + t(q.options[q.ans])}</div>
            <div>${esc(t(q.explain))}</div>
            ${q.mnemonic ? `<div class="explain-mnemonic">🧠 ${t('速記口訣')}：${esc(t(q.mnemonic))}</div>` : ''}
          </div>
        ` : ''}

        <div class="q-footer">
          <button id="btnExamPrev" class="btn btn-outline" ${examState.idx === 0 ? 'disabled' : ''}>← ${t('上一題')}</button>
          <button id="btnExamNext" class="btn btn-primary" ${examState.idx === list.length - 1 ? 'disabled' : ''}>${t('下一題')} →</button>
        </div>

        <div class="mt-16" style="padding-top:12px;border-top:1px solid var(--border);">
          <div style="font-size:13px;font-weight:700;">${t('答題卡')}</div>
          <div class="sheet-grid">
            ${list.map((item, i) => {
              const a = examState.answers[item.id];
              let cls = 'sheet-dot';
              if (i === examState.idx) cls += ' current';
              if (a !== undefined) {
                if (examState.strictMode) cls += a === item.ans ? ' ok' : ' bad';
                else cls += ' answered';
              }
              return `<button class="${cls}" data-ejump="${i}">${i + 1}</button>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-eopt]').forEach((b) => {
      b.onclick = () => handleExamAnswer(q, Number(b.dataset.eopt));
    });

    document.getElementById('btnExamPrev').onclick = () => {
      if (examState.idx > 0) { examState.idx--; render(); }
    };
    document.getElementById('btnExamNext').onclick = () => {
      if (examState.idx < list.length - 1) { examState.idx++; render(); }
    };
    root.querySelectorAll('[data-ejump]').forEach((b) => {
      b.onclick = () => { examState.idx = Number(b.dataset.ejump); render(); };
    });

    document.getElementById('btnSubmitExam').onclick = () => {
      const unans = list.length - Object.keys(examState.answers).length;
      const msg = unans > 0
        ? t(`還有 ${unans} 題尚未作答，確定現在交卷嗎？`)
        : t('確定提交試卷並計算分數嗎？');
      if (window.confirm(msg)) finishMockExam();
    };
  }

  function handleExamAnswer(q, optIdx) {
    if (examState.strictMode && examState.answers[q.id] !== undefined) return;
    examState.answers[q.id] = optIdx;
    const isRight = optIdx === q.ans;
    // 在實戰模式下，答對自動跳下一題；答錯停留在當前題讓考生看清楚錯在哪（模擬真實考場停頓！）
    if (!examState.strictMode || isRight) {
      if (examState.idx < examState.list.length - 1) {
        examState.idx++;
      }
    }
    render();
  }

  // =========================================================
  // 6. 易混淆對比特訓、錯題本、收藏夾與速記寶典 (Notebook)
  // =========================================================
  function renderNotebook(root) {
    const wrongQs = DATA.QUESTIONS.filter((q) => state.wrongIds.includes(q.id));
    const bookmarkQs = DATA.QUESTIONS.filter((q) => state.bookmarks.includes(q.id));
    const confusables = DATA.CONFUSABLES || [];

    let bodyHtml = '';
    if (notebookTab === 'confusable') {
      bodyHtml = `
        <p class="text-muted mb-12">${t('這 10 組考點佔了科目一 70% 以上的失分原因！先並排看清楚差別，再直接點按鈕專項測驗：')}</p>
        ${confusables.map((cf, i) => `
          <div class="conf-card">
            <div class="conf-header">
              <div>
                <span class="badge badge-warning">${t(cf.tag)}</span>
                <div class="conf-title mt-8">${i + 1}. ${esc(t(cf.title))}</div>
              </div>
              <button class="btn btn-soft btn-sm" data-cf-drill="${cf.id}">⚡ ${t('測這組易混題')} (${cf.qIds.length})</button>
            </div>
            <div class="conf-items">
              ${cf.items.map((it) => `
                <div class="conf-item">
                  ${it.svg && DATA.SVG_ICONS[it.svg] ? `<div class="conf-mini-svg">${DATA.SVG_ICONS[it.svg]}</div>` : ''}
                  <div class="conf-item-name">${esc(t(it.name))}</div>
                  <div class="conf-item-desc">${esc(t(it.desc))}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      `;
    } else if (notebookTab === 'wrong') {
      bodyHtml = wrongQs.length === 0
        ? `<div class="text-center" style="padding:28px 0;">
            <div style="font-size:36px;">🎉</div>
            <p class="mt-8" style="font-weight:700;">${t('錯題本目前是空的！')}</p>
            <p class="text-muted mt-8">${t('刷題或模擬考答錯的題目會自動收錄在這裡。')}</p>
          </div>`
        : `
          <div class="btn-group mb-12">
            <button id="btnDrillWrong" class="btn btn-primary btn-sm">✏️ ${t('專項重練所有錯題')} (${wrongQs.length})</button>
            <button id="btnClearWrong" class="btn btn-danger-outline btn-sm">${t('清空錯題本')}</button>
          </div>
          ${renderQuestionPreviewList(wrongQs, 'wrong')}
        `;
    } else if (notebookTab === 'bookmark') {
      bodyHtml = bookmarkQs.length === 0
        ? `<div class="text-center" style="padding:28px 0;">
            <div style="font-size:36px;">⭐</div>
            <p class="mt-8" style="font-weight:700;">${t('尚未收藏任何題目')}</p>
            <p class="text-muted mt-8">${t('刷題時點擊「☆ 收藏」，可把容易忘記的難題存起來考前再看。')}</p>
          </div>`
        : `
          <div class="btn-group mb-12">
            <button id="btnDrillBook" class="btn btn-primary btn-sm">✏️ ${t('專練收藏題')} (${bookmarkQs.length})</button>
          </div>
          ${renderQuestionPreviewList(bookmarkQs, 'bookmark')}
        `;
    } else {
      const filteredCheat = DATA.CHEATSHEET.map((sec) => ({
        title: sec.title,
        items: cheatSearch.trim()
          ? sec.items.filter((it) => matchKeyword(it, cheatSearch) || matchKeyword(sec.title, cheatSearch))
          : sec.items
      })).filter((sec) => sec.items.length > 0);

      bodyHtml = `
        <div class="search-row">
          <input id="cheatSearchInput" class="search-input" type="search"
            placeholder="${esc(t('🔍 快速查口訣（例如：261、假一、側滑、口五站三、9 分…）'))}"
            value="${esc(cheatSearch)}" />
          ${cheatSearch ? `<button id="btnClearCheat" class="btn btn-outline btn-sm">${t('清除')}</button>` : ''}
        </div>
        ${filteredCheat.length === 0
          ? `<p class="text-muted text-center" style="padding:20px 0;">${t('找不到符合關鍵字的口訣')}</p>`
          : filteredCheat.map((sec) => `
            <div class="card" style="box-shadow:none;margin-bottom:12px;">
              <h3 style="font-size:16px;font-weight:800;color:var(--primary);margin-bottom:8px;">${esc(t(sec.title))}</h3>
              <ul class="lesson-list">
                ${sec.items.map((it) => `<li>${esc(t(it))}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
      `;
    }

    root.innerHTML = `
      <div class="card">
        <div class="subtabs">
          <button class="chip ${notebookTab === 'confusable' ? 'active' : ''}" data-ntab="confusable">
            🔥 ${t('易混淆對比特訓')} (${confusables.length})
          </button>
          <button class="chip ${notebookTab === 'wrong' ? 'active' : ''}" data-ntab="wrong">
            ❌ ${t('錯題本')} (${wrongQs.length})
          </button>
          <button class="chip ${notebookTab === 'bookmark' ? 'active' : ''}" data-ntab="bookmark">
            ⭐ ${t('收藏夾')} (${bookmarkQs.length})
          </button>
          <button class="chip ${notebookTab === 'cheat' ? 'active' : ''}" data-ntab="cheat">
            ⚡ ${t('考前 1 分鐘速記寶典')}
          </button>
        </div>
        ${bodyHtml}
      </div>
    `;

    root.querySelectorAll('[data-ntab]').forEach((b) => {
      b.onclick = () => { notebookTab = b.dataset.ntab; render(); };
    });

    root.querySelectorAll('[data-cf-drill]').forEach((b) => {
      b.onclick = () => {
        const cf = confusables.find((x) => x.id === b.dataset.cfDrill);
        if (cf) startCustomPractice(`🔥 易混特訓：${cf.title}`, cf.qIds);
      };
    });

    const cheatInp = document.getElementById('cheatSearchInput');
    if (cheatInp) {
      cheatInp.oninput = () => {
        cheatSearch = cheatInp.value;
        render();
        const r = document.getElementById('cheatSearchInput');
        if (r) { r.focus(); r.setSelectionRange(r.value.length, r.value.length); }
      };
    }
    const clearCheat = document.getElementById('btnClearCheat');
    if (clearCheat) clearCheat.onclick = () => { cheatSearch = ''; render(); };

    const drillW = document.getElementById('btnDrillWrong');
    if (drillW) drillW.onclick = () => startPractice('all', 'wrong', 'quiz');
    const clearW = document.getElementById('btnClearWrong');
    if (clearW) clearW.onclick = () => {
      if (window.confirm(t('確定清空全部錯題紀錄嗎？'))) {
        state.wrongIds = [];
        saveState();
        render();
      }
    };
    const drillB = document.getElementById('btnDrillBook');
    if (drillB) drillB.onclick = () => startPractice('all', 'bookmark', 'quiz');

    root.querySelectorAll('[data-remove-wrong]').forEach((b) => {
      b.onclick = () => {
        const id = Number(b.dataset.removeWrong);
        state.wrongIds = state.wrongIds.filter((x) => x !== id);
        saveState();
        render();
      };
    });
    root.querySelectorAll('[data-remove-book]').forEach((b) => {
      b.onclick = () => {
        const id = Number(b.dataset.removeBook);
        state.bookmarks = state.bookmarks.filter((x) => x !== id);
        saveState();
        render();
      };
    });
  }

  function renderQuestionPreviewList(qs, type) {
    const keyLabels = ['A', 'B', 'C', 'D'];
    return qs.map((q, idx) => {
      const caText = q.type === 'tf' ? t(q.options[q.ans]) : `${keyLabels[q.ans]}. ${t(q.options[q.ans])}`;
      return `
        <div style="padding:14px 0;border-bottom:1px solid var(--border);">
          <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">
            <div style="font-weight:700;font-size:15px;">${idx + 1}. ${esc(t(q.q))}</div>
            <button class="btn btn-outline btn-sm" ${type === 'wrong' ? `data-remove-wrong="${q.id}"` : `data-remove-book="${q.id}"`}>
              ${t('移除')}
            </button>
          </div>
          ${q.svg ? `<div class="q-visual" style="margin:8px 0;">${DATA.SVG_ICONS[q.svg]}</div>` : ''}
          <div style="font-size:13px;color:var(--success);font-weight:700;margin-top:6px;">
            ${t('正確答案')}：${esc(caText)}
          </div>
          <div class="text-muted mt-8" style="font-size:13px;">${esc(t(q.explain))}</div>
          ${q.mnemonic ? `<div style="font-size:13px;color:var(--primary);font-weight:600;margin-top:4px;">🧠 ${esc(t(q.mnemonic))}</div>` : ''}
        </div>
      `;
    }).join('');
  }

  // =========================================================
  // 設定彈窗、鍵盤快捷鍵與初始化
  // =========================================================
  function openSettings() {
    document.getElementById('toggleAutoHint').checked = state.autoHint;
    document.getElementById('toggleAutoRemoveWrong').checked = state.autoRemoveWrong;
    applyStaticLang();
    document.getElementById('settingsModal').classList.remove('hidden');
  }

  function closeSettings() {
    document.getElementById('settingsModal').classList.add('hidden');
  }

  function toggleLang() {
    state.lang = state.lang === 'tw' ? 'cn' : 'tw';
    saveState();
    render();
    showToast(state.lang === 'cn' ? '已切换为简体中文（贴近大陆考场界面）' : '已切換為繁體中文');
  }

  function init() {
    document.getElementById('brandHome').onclick = () => switchView('roadmap');
    document.getElementById('btnTheme').onclick = toggleThemeQuick;
    document.getElementById('btnLang').onclick = toggleLang;
    document.getElementById('modalLangBtn').onclick = toggleLang;
    document.getElementById('btnSettings').onclick = openSettings;

    document.querySelectorAll('#themeSegmented .seg-btn').forEach((btn) => {
      btn.onclick = () => setThemePref(btn.dataset.themeOpt);
    });

    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onSchemeChange = () => {
        if (state.theme === 'auto') applyTheme();
      };
      if (mq.addEventListener) mq.addEventListener('change', onSchemeChange);
      else if (mq.addListener) mq.addListener(onSchemeChange);
    }

    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.onclick = closeSettings;
    });

    document.querySelectorAll('#mainNav .nav-item').forEach((btn) => {
      btn.onclick = () => switchView(btn.dataset.view);
    });

    document.getElementById('toggleAutoHint').onchange = (e) => {
      state.autoHint = e.target.checked;
      practiceState.showHint = state.autoHint;
      saveState();
    };

    document.getElementById('toggleAutoRemoveWrong').onchange = (e) => {
      state.autoRemoveWrong = e.target.checked;
      saveState();
    };

    document.getElementById('btnExport').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `subject1-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已匯出學習進度 JSON 檔');
    };

    document.getElementById('inputImport').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = Object.assign(clone(DEFAULT_STATE), parsed);
          saveState();
          closeSettings();
          render();
          showToast('進度匯入成功！');
        } catch (err) {
          showToast('檔案格式錯誤，匯入失敗');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    };

    document.getElementById('btnResetAll').onclick = () => {
      if (window.confirm(t('確定要清除所有學習進度、錯題本與模擬考紀錄嗎？此操作無法復原。'))) {
        state = clone(DEFAULT_STATE);
        saveState();
        closeSettings();
        render();
        showToast('已重置所有學習紀錄');
      }
    };

    // 鍵盤快捷鍵（刷題與模擬考通用）
    document.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3, A: 0, B: 1, C: 2, D: 3 };

      if (currentView === 'practice' && practiceState.list.length > 0) {
        const q = practiceState.list[practiceState.idx];
        if (e.key === 'ArrowLeft' && practiceState.idx > 0) {
          practiceState.idx--;
          practiceState.showHint = state.autoHint;
          render();
        } else if (e.key === 'ArrowRight' && practiceState.idx < practiceState.list.length - 1) {
          practiceState.idx++;
          practiceState.showHint = state.autoHint;
          render();
        } else if (practiceState.mode === 'quiz' && practiceState.sessionAnswers[q.id] === undefined) {
          if (map[e.key] !== undefined && map[e.key] < q.options.length) {
            handlePracticeAnswer(q, map[e.key]);
          }
        }
      } else if (currentView === 'exam' && examState.active && !examState.finished && examState.list.length > 0) {
        const q = examState.list[examState.idx];
        if (e.key === 'ArrowLeft' && examState.idx > 0) {
          examState.idx--;
          render();
        } else if (e.key === 'ArrowRight' && examState.idx < examState.list.length - 1) {
          examState.idx++;
          render();
        } else if (map[e.key] !== undefined && map[e.key] < q.options.length) {
          handleExamAnswer(q, map[e.key]);
        }
      }
    });

    applyTheme();
    render();
  }

  init();
})();
