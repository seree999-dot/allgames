/* ==========================================================================
   English Island Adventure - Core Game Engine & UI Controller
   ========================================================================== */

(function (global) {
  'use strict';

  const SAVE_KEY = 'english_island_save_v1';

  const DEFAULT_SAVE = {
    name: 'นักสำรวจน้อย',
    avatarId: 'owl',
    xp: 0,
    questStars: {},
    questBestScores: {},
    badges: [],
    maxComboEver: 0
  };

  const state = {
    save: loadSave(),
    activeTierId: 'p12',
    activeSubGrade: 'all',
    wordBankTierId: 'p12',
    showThaiHintInListen: true,
    session: null
  };

  /* ------------------------------------------------------------------------
     Storage & Helpers
     ------------------------------------------------------------------------ */
  function loadSave() {
    try {
      const raw = global.localStorage.getItem(SAVE_KEY);
      if (!raw) return cloneDefaultSave();
      const parsed = JSON.parse(raw);
      return Object.assign(cloneDefaultSave(), parsed, {
        questStars: Object.assign({}, parsed.questStars || {}),
        questBestScores: Object.assign({}, parsed.questBestScores || {}),
        badges: Array.isArray(parsed.badges) ? parsed.badges.slice() : []
      });
    } catch (_err) {
      return cloneDefaultSave();
    }
  }

  function cloneDefaultSave() {
    return {
      name: DEFAULT_SAVE.name,
      avatarId: DEFAULT_SAVE.avatarId,
      xp: DEFAULT_SAVE.xp,
      questStars: {},
      questBestScores: {},
      badges: [],
      maxComboEver: 0
    };
  }

  function persistSave() {
    try {
      global.localStorage.setItem(SAVE_KEY, JSON.stringify(state.save));
    } catch (_err) {
      // Safe fallback when storage is unavailable
    }
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function getTierById(tierId) {
    return global.GAME_DATA.tiers.find((t) => t.id === tierId) || global.GAME_DATA.tiers[0];
  }

  function getAvatarById(avatarId) {
    return global.GAME_DATA.avatars.find((a) => a.id === avatarId) || global.GAME_DATA.avatars[0];
  }

  function getLevelInfo(xp) {
    const levels = global.GAME_DATA.levels;
    let current = levels[0];
    let next = levels[1] || null;
    for (let i = 0; i < levels.length; i++) {
      if (xp >= levels[i].minXp) {
        current = levels[i];
        next = levels[i + 1] || null;
      }
    }
    let progressPct = 100;
    if (next) {
      const span = next.minXp - current.minXp;
      progressPct = Math.min(100, Math.max(0, Math.round(((xp - current.minXp) / span) * 100)));
    }
    return { current, next, progressPct };
  }

  function countTierStars(tierId) {
    const tier = getTierById(tierId);
    return tier.quests.reduce((sum, q) => sum + (state.save.questStars[q.id] || 0), 0);
  }

  function countTierMaxStars(tierId) {
    return getTierById(tierId).quests.length * 3;
  }

  function countTotalStars() {
    return global.GAME_DATA.tiers.reduce((sum, t) => sum + countTierStars(t.id), 0);
  }

  function countTotalMaxStars() {
    return global.GAME_DATA.tiers.reduce((sum, t) => sum + countTierMaxStars(t.id), 0);
  }

  function countTotalQuests() {
    return global.GAME_DATA.tiers.reduce((sum, t) => sum + t.quests.length, 0);
  }

  function getAllQuestsFlat() {
    const list = [];
    global.GAME_DATA.tiers.forEach((tier) => {
      tier.quests.forEach((q) => {
        list.push({ tierId: tier.id, quest: q });
      });
    });
    return list;
  }

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const dom = {
    homeView: document.getElementById('home-view'),
    gameView: document.getElementById('game-view'),
    resultView: document.getElementById('result-view'),
    gameStage: document.getElementById('game-stage'),
    resultCard: document.getElementById('result-card'),
    subgradeFilterBar: document.getElementById('subgrade-filter-bar'),
    questGrid: document.getElementById('quest-grid'),
    tierOverviewTitle: document.getElementById('tier-overview-title'),
    tierOverviewSummary: document.getElementById('tier-overview-summary'),
    headerAvatar: document.getElementById('header-avatar'),
    headerName: document.getElementById('header-player-name'),
    headerLevel: document.getElementById('header-player-level'),
    headerXpFill: document.getElementById('header-xp-fill'),
    headerStarsText: document.getElementById('header-stars-text'),
    btnSound: document.getElementById('btn-toggle-sound'),
    wordbankModal: document.getElementById('wordbank-modal'),
    wordbankTabs: document.getElementById('wordbank-tabs'),
    wordbankGrid: document.getElementById('wordbank-grid'),
    badgesModal: document.getElementById('badges-modal'),
    badgesGrid: document.getElementById('badges-grid'),
    profileModal: document.getElementById('profile-modal'),
    profileNameInput: document.getElementById('profile-name-input'),
    avatarPickerGrid: document.getElementById('avatar-picker-grid'),
    confettiCanvas: document.getElementById('confetti-canvas')
  };

  /* ------------------------------------------------------------------------
     Header & Home Map Rendering
     ------------------------------------------------------------------------ */
  function updateHeader() {
    const avatar = getAvatarById(state.save.avatarId);
    const lvl = getLevelInfo(state.save.xp);
    const totalStars = countTotalStars();
    const maxStars = countTotalMaxStars();

    dom.headerAvatar.textContent = avatar.emoji;
    dom.headerName.textContent = state.save.name || 'นักสำรวจน้อย';
    dom.headerLevel.textContent = `Lv.${lvl.current.level} · ${lvl.current.en} (${state.save.xp} XP)`;
    dom.headerXpFill.style.width = `${lvl.progressPct}%`;
    dom.headerStarsText.textContent = `${totalStars} / ${maxStars}`;

    const heroQuestStat = document.getElementById('hero-quest-stat');
    if (heroQuestStat) {
      heroQuestStat.textContent = `🎮 ${countTotalQuests()} ด่าน (7 รูปแบบมินิเกม)`;
    }

    const soundOn = global.AudioEngine.isEnabled();
    dom.btnSound.textContent = soundOn ? '🔊' : '🔇';
    dom.btnSound.setAttribute('aria-pressed', String(soundOn));
    dom.btnSound.title = soundOn ? 'ปิดเสียง' : 'เปิดเสียง';
  }

  function switchTier(tierId) {
    if (state.activeTierId !== tierId) {
      state.activeSubGrade = 'all';
    }
    state.activeTierId = tierId;
    const tier = getTierById(tierId);
    document.body.setAttribute('data-tier', tier.id);
    global.AudioEngine.setTierRate(tier.defaultTtsRate);

    document.querySelectorAll('.tier-tab').forEach((btn) => {
      const isActive = btn.getAttribute('data-tier-id') === tier.id;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    renderHomeTier();
  }

  function renderHomeTier() {
    const tier = getTierById(state.activeTierId);

    // Update all 3 tier star counts dynamically
    global.GAME_DATA.tiers.forEach((t) => {
      const el = document.getElementById(`tier-stars-${t.id}`);
      if (el) {
        el.textContent = `⭐ ${countTierStars(t.id)}/${countTierMaxStars(t.id)}`;
      }
    });

    dom.tierOverviewTitle.innerHTML = `${tier.emoji} ชั้น ${escHtml(tier.gradeLabel)} · ${escHtml(tier.levelLabel)} <span class="tier-cefr-pill">${escHtml(tier.cefr)}</span>`;
    dom.tierOverviewSummary.textContent = tier.summary;

    // Render sub-grade filter chips (e.g., ทั้งหมด / ชั้น ป.1 / ชั้น ป.2)
    const subGrades = [];
    tier.quests.forEach((q) => {
      if (q.subGrade && !subGrades.includes(q.subGrade)) {
        subGrades.push(q.subGrade);
      }
    });

    if (state.activeSubGrade !== 'all' && !subGrades.includes(state.activeSubGrade)) {
      state.activeSubGrade = 'all';
    }

    if (dom.subgradeFilterBar) {
      const filterButtons = [
        `<button id="subgrade-btn-all" type="button" class="subgrade-chip ${state.activeSubGrade === 'all' ? 'is-active' : ''}" data-subgrade="all">ทั้งหมด (${tier.quests.length} ด่าน)</button>`
      ].concat(
        subGrades.map((sg) => {
          const count = tier.quests.filter((q) => q.subGrade === sg).length;
          return `<button id="subgrade-btn-${escHtml(sg)}" type="button" class="subgrade-chip ${state.activeSubGrade === sg ? 'is-active' : ''}" data-subgrade="${escHtml(sg)}">ชั้น ${escHtml(sg)} (${count} ด่าน)</button>`;
        })
      );
      dom.subgradeFilterBar.innerHTML = filterButtons.join('');
      dom.subgradeFilterBar.querySelectorAll('.subgrade-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          global.AudioEngine.playClick();
          state.activeSubGrade = btn.getAttribute('data-subgrade');
          renderHomeTier();
        });
      });
    }

    const visibleQuests =
      state.activeSubGrade === 'all'
        ? tier.quests
        : tier.quests.filter((q) => q.subGrade === state.activeSubGrade);

    const cardsHtml = visibleQuests
      .map((q) => {
        const stars = state.save.questStars[q.id] || 0;
        const best = state.save.questBestScores[q.id];
        const starsHtml = [1, 2, 3]
          .map((n) => `<span class="${n <= stars ? 'star-earned' : 'star-empty'}">★</span>`)
          .join('');
        const btnLabel = stars > 0 ? 'เล่นอีกครั้ง ↻' : 'เริ่มผจญภัย ▶';
        const bestText = typeof best === 'number' ? `คะแนนสูงสุด: ${best}%` : 'ยังไม่เคยเล่นด่านนี้';

        return `
          <article class="quest-card">
            <div>
              <div class="quest-card-top">
                <div class="quest-icon-box" aria-hidden="true">${q.icon}</div>
                <div class="quest-stars" aria-label="ได้ ${stars} จาก 3 ดาว">${starsHtml}</div>
              </div>
              <div class="quest-tags-row">
                ${q.subGrade ? `<span class="quest-subgrade-pill">ชั้น ${escHtml(q.subGrade)}</span>` : ''}
                <span class="quest-type-tag">${escHtml(q.typeLabel)}</span>
              </div>
              <h4 class="quest-title">${escHtml(q.title)}</h4>
              <p class="quest-en-sub">${escHtml(q.enTitle)}</p>
              <p class="quest-desc">${escHtml(q.desc)}</p>
            </div>
            <div class="quest-card-footer">
              <div class="quest-best-score">${bestText}</div>
              <button
                id="btn-play-${q.id}"
                type="button"
                class="btn-tactile btn-primary quest-play-btn"
                data-quest-id="${q.id}"
              >
                ${btnLabel}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    dom.questGrid.innerHTML = cardsHtml;
    dom.questGrid.querySelectorAll('.quest-play-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.AudioEngine.playClick();
        startQuest(btn.getAttribute('data-quest-id'));
      });
    });
  }

  function showView(viewName) {
    global.AudioEngine.stopSpeech();
    dom.homeView.classList.toggle('hidden', viewName !== 'home');
    dom.gameView.classList.toggle('hidden', viewName !== 'game');
    dom.resultView.classList.toggle('hidden', viewName !== 'result');

    if (viewName === 'home') {
      updateHeader();
      renderHomeTier();
    }
  }

  /* ------------------------------------------------------------------------
     Quest Session Management
     ------------------------------------------------------------------------ */
  function startQuest(questId) {
    const found = getAllQuestsFlat().find((item) => item.quest.id === questId);
    if (!found) return;

    switchTier(found.tierId);
    const quest = found.quest;

    state.session = {
      tierId: found.tierId,
      quest,
      qIndex: 0,
      correctCount: 0,
      score: 0,
      combo: 0,
      maxCombo: 0,
      answered: false,
      lastResult: null,
      // Builders state
      tiles: [],
      placedIndices: [],
      hintUsed: false,
      // Typing Challenge state
      typedChars: [],
      // Memory Match state
      memory: null
    };

    if (quest.type === 'memory_match') {
      initMemoryMatch();
    } else {
      prepareQuestionState();
    }

    showView('game');
    renderGameStage();

    // Gentle auto-speak on listen_pick and typing_spell first render
    if (quest.type === 'listen_pick' || quest.type === 'typing_spell') {
      const q = quest.questions[0];
      const textToSpeak = q.speakText || q.word;
      setTimeout(() => {
        if (state.session && state.session.quest.id === quest.id && state.session.qIndex === 0) {
          global.AudioEngine.speak(textToSpeak, {
            buttonEl: document.getElementById('btn-speak-normal')
          });
        }
      }, 220);
    }
  }

  function prepareQuestionState() {
    const s = state.session;
    const q = s.quest.questions[s.qIndex];
    s.answered = false;
    s.lastResult = null;
    s.placedIndices = [];
    s.typedChars = [];
    s.hintUsed = false;

    if (s.quest.type === 'word_scramble') {
      const targetLetters = q.word.split('');
      let scrambled = shuffleArray(targetLetters.map((ch, idx) => ({ id: idx, label: ch })));
      let guard = 0;
      while (scrambled.map((x) => x.label).join('') === q.word && targetLetters.length > 1 && guard < 12) {
        scrambled = shuffleArray(scrambled);
        guard++;
      }
      s.tiles = scrambled;
    } else if (s.quest.type === 'sentence_order') {
      const targetWords = q.words;
      let scrambled = shuffleArray(targetWords.map((w, idx) => ({ id: idx, label: w })));
      let guard = 0;
      while (
        scrambled.map((x) => x.label).join(' ') === targetWords.join(' ') &&
        targetWords.length > 1 &&
        guard < 12
      ) {
        scrambled = shuffleArray(scrambled);
        guard++;
      }
      s.tiles = scrambled;
    } else {
      s.tiles = [];
    }
  }

  function initMemoryMatch() {
    const s = state.session;
    const cards = [];
    s.quest.pairs.forEach((pair) => {
      cards.push({
        uid: `${pair.id}_img`,
        pairId: pair.id,
        kind: 'emoji',
        emoji: pair.emoji,
        word: pair.word,
        thai: pair.thai
      });
      cards.push({
        uid: `${pair.id}_txt`,
        pairId: pair.id,
        kind: 'word',
        emoji: pair.emoji,
        word: pair.word,
        thai: pair.thai
      });
    });

    s.memory = {
      cards: shuffleArray(cards),
      flippedIndices: [],
      matchedPairIds: {},
      flips: 0,
      matches: 0,
      totalPairs: s.quest.pairs.length,
      locked: false,
      completed: false
    };
  }

  /* ------------------------------------------------------------------------
     Active Mini-Game Stage Renderer
     ------------------------------------------------------------------------ */
  function renderGameStage() {
    const s = state.session;
    if (!s) return;

    if (s.quest.type === 'memory_match') {
      renderMemoryStage();
      return;
    }

    const total = s.quest.questions.length;
    const q = s.quest.questions[s.qIndex];
    const pct = Math.round(((s.qIndex + (s.answered ? 1 : 0)) / total) * 100);

    let promptHtml = '';
    let interactionHtml = '';

    if (s.quest.type === 'listen_pick') {
      promptHtml = `
        <div class="stage-prompt-box">
          <div class="prompt-category">🎧 ${escHtml(s.quest.title)}</div>
          <p class="prompt-question-text">${escHtml(q.promptTh)}</p>
          <div class="audio-controls-row">
            <button id="btn-speak-normal" type="button" class="btn-tactile btn-speak">🔊 ฟังเสียง (ปกติ)</button>
            <button id="btn-speak-slow" type="button" class="btn-tactile btn-speak">🐢 ฟังช้าๆ</button>
            <button id="btn-toggle-th-hint" type="button" class="btn-tactile">
              ${state.showThaiHintInListen ? '🙈 ซ่อนคำแปลไทย' : '👁️ แสดงคำแปลไทย'}
            </button>
          </div>
        </div>
      `;
      interactionHtml = renderChoiceOptionsHtml(q, state.showThaiHintInListen);
    } else if (s.quest.type === 'first_letter') {
      const filledLetter = s.answered ? q.answer : '_';
      promptHtml = `
        <div class="stage-prompt-box">
          <div class="prompt-category">🔤 เสียงต้นคำ (Phonics) · ${escHtml(q.thai)}</div>
          <div class="prompt-emoji-hero" aria-hidden="true">${q.emoji}</div>
          <div class="word-mask-display" aria-label="คำศัพท์ที่ต้องเติมตัวอักษรแรก">
            <span class="blank-underline">${escHtml(filledLetter)}</span>${escHtml(q.maskTail)}
          </div>
          <p class="prompt-thai-hint">คำใบ้เสียงอ่าน: <strong>${escHtml(q.phonicsHint)}</strong></p>
          <div class="audio-controls-row">
            <button id="btn-speak-normal" type="button" class="btn-tactile btn-speak">🔊 ฟังคำศัพท์</button>
            <button id="btn-speak-slow" type="button" class="btn-tactile btn-speak">🐢 ฟังช้าๆ</button>
          </div>
        </div>
      `;
      interactionHtml = renderFirstLetterOptionsHtml(q);
    } else if (s.quest.type === 'quiz_choice') {
      const dialogueHtml = q.dialogue
        ? `
          <div class="dialogue-box">
            ${q.dialogue
              .map(
                (line) => `
              <div class="chat-line">
                <span class="chat-speaker">${escHtml(line.speaker)}</span>
                <div class="chat-bubble">${escHtml(line.text)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        `
        : '';

      const passageHtml = q.passage
        ? `<div class="reading-passage">📖 ${escHtml(q.passage)}</div>`
        : '';

      promptHtml = `
        <div class="stage-prompt-box">
          <div class="prompt-category">${escHtml(q.category)}</div>
          ${q.emoji ? `<div class="prompt-emoji-hero" aria-hidden="true">${q.emoji}</div>` : ''}
          ${dialogueHtml}
          ${passageHtml}
          <p class="prompt-question-text">${escHtml(q.promptEn)}</p>
          <p class="prompt-thai-hint">${escHtml(q.promptTh)}</p>
          <div class="audio-controls-row">
            <button id="btn-speak-normal" type="button" class="btn-tactile btn-speak">🔊 ฟังเสียง</button>
            <button id="btn-speak-slow" type="button" class="btn-tactile btn-speak">🐢 ฟังช้าๆ</button>
          </div>
        </div>
      `;
      interactionHtml = renderChoiceOptionsHtml(q, true);
    } else if (s.quest.type === 'word_scramble') {
      promptHtml = `
        <div class="stage-prompt-box">
          <div class="prompt-category">🧩 เรียงตัวอักษรเป็นคำภาษาอังกฤษ (${q.word.length} ตัวอักษร)</div>
          <div class="prompt-emoji-hero" aria-hidden="true">${q.emoji}</div>
          <p class="prompt-question-text">${escHtml(q.thai)}</p>
          <p class="prompt-thai-hint">คำใบ้: ${escHtml(q.hint)}</p>
          <div class="audio-controls-row">
            <button id="btn-speak-normal" type="button" class="btn-tactile btn-speak">🔊 ฟังคำศัพท์</button>
            <button id="btn-speak-slow" type="button" class="btn-tactile btn-speak">🐢 ฟังช้าๆ</button>
          </div>
        </div>
      `;
      interactionHtml = renderBuilderHtml('letter');
    } else if (s.quest.type === 'sentence_order') {
      promptHtml = `
        <div class="stage-prompt-box">
          <div class="prompt-category">🧱 เรียงคำให้เป็นประโยคที่สมบูรณ์</div>
          <p class="prompt-question-text">“${escHtml(q.thaiPrompt)}”</p>
          <p class="prompt-thai-hint">โครงสร้าง: ${escHtml(q.structureNote)}</p>
          <div class="audio-controls-row">
            <button id="btn-speak-normal" type="button" class="btn-tactile btn-speak">🔊 ฟังประโยคตัวอย่าง</button>
            <button id="btn-speak-slow" type="button" class="btn-tactile btn-speak">🐢 ฟังช้าๆ</button>
          </div>
        </div>
      `;
      interactionHtml = renderBuilderHtml('word');
    } else if (s.quest.type === 'typing_spell') {
      const contextHtml = q.contextEn
        ? `<div class="typing-context-en">${escHtml(q.contextEn)}</div>`
        : '';
      promptHtml = `
        <div class="stage-prompt-box">
          <div class="prompt-category">⌨️ พิมพ์สะกดคำภาษาอังกฤษ (${q.word.length} ตัวอักษร)</div>
          <div class="prompt-emoji-hero" aria-hidden="true">${q.emoji}</div>
          ${contextHtml}
          <p class="prompt-question-text">${escHtml(q.thai)}</p>
          <p class="prompt-thai-hint">คำใบ้: ${escHtml(q.hint)}</p>
          <div class="audio-controls-row">
            <button id="btn-speak-normal" type="button" class="btn-tactile btn-speak">🔊 ฟังเสียงคำศัพท์</button>
            <button id="btn-speak-slow" type="button" class="btn-tactile btn-speak">🐢 ฟังช้าๆ</button>
          </div>
        </div>
      `;
      interactionHtml = renderTypingSpellHtml(q);
    }

    const feedbackHtml = s.answered ? renderFeedbackHtml(q) : '';

    dom.gameStage.innerHTML = `
      <div class="stage-hud">
        <button id="btn-quit-quest" type="button" class="btn-tactile">← กลับแผนที่</button>
        <div class="stage-progress-wrap">
          <div class="stage-progress-labels">
            <span>ข้อที่ ${s.qIndex + 1} / ${total}</span>
            <span>คะแนน: ${s.score}</span>
          </div>
          <div class="stage-progress-bar">
            <div class="stage-progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>
        <div class="hud-badges">
          <span class="hud-pill ${s.combo >= 2 ? 'is-combo' : ''}">🔥 Combo x${s.combo}</span>
        </div>
      </div>

      ${promptHtml}
      ${interactionHtml}
      ${feedbackHtml}
    `;

    bindStageEvents();
  }

  function renderChoiceOptionsHtml(q, showThaiSub) {
    const s = state.session;
    return `
      <div class="options-grid">
        ${q.options
          .map((opt, idx) => {
            let statusCls = '';
            if (s.answered && s.lastResult) {
              if (opt.value === q.answer) statusCls = 'is-correct';
              else if (opt.value === s.lastResult.chosenValue) statusCls = 'is-wrong';
            }
            return `
              <button
                id="opt-btn-${idx}"
                type="button"
                class="option-btn ${statusCls}"
                data-value="${escHtml(opt.value)}"
                ${s.answered ? 'disabled' : ''}
              >
                <span class="option-key">${idx + 1}</span>
                ${opt.emoji ? `<span class="option-emoji" aria-hidden="true">${opt.emoji}</span>` : ''}
                <span class="option-text-stack">
                  <span>${escHtml(opt.label)}</span>
                  ${showThaiSub && opt.sub ? `<span class="option-sub-th">${escHtml(opt.sub)}</span>` : ''}
                </span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderFirstLetterOptionsHtml(q) {
    const s = state.session;
    return `
      <div class="options-grid">
        ${q.options
          .map((letter, idx) => {
            let statusCls = '';
            if (s.answered && s.lastResult) {
              if (letter === q.answer) statusCls = 'is-correct';
              else if (letter === s.lastResult.chosenValue) statusCls = 'is-wrong';
            }
            return `
              <button
                id="opt-btn-${idx}"
                type="button"
                class="option-btn ${statusCls}"
                data-value="${escHtml(letter)}"
                ${s.answered ? 'disabled' : ''}
              >
                <span class="option-key">${idx + 1}</span>
                <span style="font-size: 1.55rem; font-weight: 900;">${escHtml(letter)}</span>
                <span class="option-sub-th">เติม ${escHtml(letter)}${escHtml(q.maskTail.toLowerCase())}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderBuilderHtml(mode) {
    const s = state.session;
    const isWordMode = mode === 'word';
    const tileExtraCls = isWordMode ? 'word-chip' : '';

    let trayStatusCls = '';
    if (s.answered && s.lastResult) {
      trayStatusCls = s.lastResult.isCorrect ? 'is-correct' : 'is-wrong';
    }

    const placedHtml = s.placedIndices.length
      ? s.placedIndices
          .map((tileIdx, slotIdx) => {
            const tile = s.tiles[tileIdx];
            return `
              <button
                type="button"
                class="letter-tile ${tileExtraCls} is-placed"
                data-slot-idx="${slotIdx}"
                ${s.answered ? 'disabled' : ''}
                title="แตะเพื่อนำกลับ"
              >
                ${escHtml(tile.label)}
              </button>
            `;
          })
          .join('')
      : `<span class="tray-placeholder">${
          isWordMode ? 'แตะบัตรคำด้านล่างเพื่อเรียงเป็นประโยค...' : 'แตะตัวอักษรด้านล่างเพื่อสะกดคำ...'
        }</span>`;

    const bankHtml = s.tiles
      .map((tile, tileIdx) => {
        const used = s.placedIndices.includes(tileIdx);
        return `
          <button
            id="bank-tile-${tileIdx}"
            type="button"
            class="letter-tile ${tileExtraCls} ${used ? 'is-used' : ''}"
            data-tile-idx="${tileIdx}"
            ${used || s.answered ? 'disabled' : ''}
          >
            ${escHtml(tile.label)}
          </button>
        `;
      })
      .join('');

    const controlsHtml = s.answered
      ? ''
      : `
        <div class="builder-actions">
          <button id="btn-tile-hint" type="button" class="btn-tactile">💡 ใบ้ตัวถัดไป</button>
          <button id="btn-tile-clear" type="button" class="btn-tactile">🔄 ล้างคำ</button>
          <button
            id="btn-tile-check"
            type="button"
            class="btn-tactile btn-primary"
            ${s.placedIndices.length < s.tiles.length ? 'disabled' : ''}
          >
            ✅ ตรวจคำตอบ
          </button>
        </div>
      `;

    return `
      <div id="builder-answer-tray" class="builder-answer-tray ${trayStatusCls}">
        ${placedHtml}
      </div>
      <div id="tile-bank" class="tile-bank">
        ${bankHtml}
      </div>
      ${controlsHtml}
    `;
  }

  function renderTypingSpellHtml(q) {
    const s = state.session;
    const targetUpper = q.word.toUpperCase();
    const len = targetUpper.length;

    let trayCls = '';
    if (s.answered && s.lastResult) {
      trayCls = s.lastResult.isCorrect ? 'is-correct' : 'is-wrong';
    }

    const slotsHtml = Array.from({ length: len }, (_, idx) => {
      const ch = s.typedChars[idx] || '';
      const isCursor = !s.answered && idx === s.typedChars.length;
      let slotCls = ch ? 'is-filled' : '';
      if (isCursor) slotCls += ' is-cursor';
      if (s.answered && s.lastResult) {
        slotCls = ch === targetUpper[idx] ? 'is-correct' : 'is-wrong';
      }
      return `<div class="typing-slot ${slotCls}">${escHtml(ch)}</div>`;
    }).join('');

    const kbRows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
    const kbHtml = kbRows
      .map(
        (row) => `
        <div class="virtual-kb-row">
          ${row
            .split('')
            .map(
              (ch) => `
              <button
                id="vkey-${ch}"
                type="button"
                class="vkey-btn"
                data-vkey="${ch}"
                ${s.answered ? 'disabled' : ''}
              >
                ${ch}
              </button>
            `
            )
            .join('')}
        </div>
      `
      )
      .join('');

    const controlsHtml = s.answered
      ? ''
      : `
        <div class="builder-actions">
          <button id="btn-type-hint" type="button" class="btn-tactile">💡 ใบ้ 1 ตัว</button>
          <button
            id="btn-type-backspace"
            type="button"
            class="btn-tactile"
            ${s.typedChars.length === 0 ? 'disabled' : ''}
          >
            ⌫ ลบ
          </button>
          <button
            id="btn-type-clear"
            type="button"
            class="btn-tactile"
            ${s.typedChars.length === 0 ? 'disabled' : ''}
          >
            🔄 ล้าง
          </button>
          <button
            id="btn-type-check"
            type="button"
            class="btn-tactile btn-primary"
            ${s.typedChars.length < len ? 'disabled' : ''}
          >
            ✅ ตรวจคำตอบ
          </button>
        </div>
      `;

    return `
      <div id="typing-slots-row" class="typing-slots-row ${trayCls}" aria-label="ช่องพิมพ์คำศัพท์">
        ${slotsHtml}
      </div>
      <p class="typing-hint-tip">พิมพ์จากคีย์บอร์ด หรือแตะปุ่มตัวอักษรด้านล่าง (${s.typedChars.length}/${len})</p>
      <div id="virtual-kb" class="virtual-kb">${kbHtml}</div>
      ${controlsHtml}
    `;
  }

  function renderFeedbackHtml(q) {
    const s = state.session;
    const isCorrect = s.lastResult && s.lastResult.isCorrect;
    const isLast = s.qIndex >= s.quest.questions.length - 1;
    const speakTarget =
      s.quest.type === 'first_letter'
        ? q.fullWord
        : s.quest.type === 'word_scramble'
        ? q.word
        : s.quest.type === 'typing_spell'
        ? q.speakText || q.word
        : s.quest.type === 'sentence_order'
        ? q.words.join(' ')
        : q.speakText || q.answer;

    const correctAnswerText =
      s.quest.type === 'first_letter'
        ? `${q.fullWord} (${q.thai})`
        : s.quest.type === 'word_scramble' || s.quest.type === 'typing_spell'
        ? `${q.word} (${q.thai})`
        : s.quest.type === 'sentence_order'
        ? q.words.join(' ')
        : q.answer;

    return `
      <div id="feedback-panel" class="feedback-panel ${isCorrect ? 'is-correct' : 'is-wrong'}" role="status">
        <div>
          <p class="feedback-title">
            ${isCorrect ? '🎉 เก่งมาก! คำตอบถูกต้อง' : `💡 เกือบถูกแล้ว! คำตอบที่ถูกต้องคือ "${escHtml(correctAnswerText)}"`}
          </p>
          <p class="feedback-detail">${escHtml(q.explain || '')}</p>
        </div>
        <div class="feedback-actions">
          <button
            id="btn-feedback-speak"
            type="button"
            class="btn-tactile btn-speak"
            data-speak="${escHtml(speakTarget)}"
          >
            🔊 ฟังซ้ำ
          </button>
          <button id="btn-next-question" type="button" class="btn-tactile ${isCorrect ? 'btn-success' : 'btn-primary'}">
            ${isLast ? 'ดูสรุปผล 🏆' : 'ข้อต่อไป →'}
          </button>
        </div>
      </div>
    `;
  }

  function bindStageEvents() {
    const s = state.session;
    if (!s) return;

    const btnQuit = document.getElementById('btn-quit-quest');
    if (btnQuit) {
      btnQuit.addEventListener('click', () => {
        global.AudioEngine.playClick();
        state.session = null;
        showView('home');
      });
    }

    const q = s.quest.questions ? s.quest.questions[s.qIndex] : null;
    const speakTarget = q
      ? s.quest.type === 'first_letter'
        ? q.fullWord
        : s.quest.type === 'word_scramble'
        ? q.word
        : s.quest.type === 'typing_spell'
        ? q.speakText || q.word
        : s.quest.type === 'sentence_order'
        ? q.words.join(' ')
        : q.speakText
      : '';

    const btnSpeakNormal = document.getElementById('btn-speak-normal');
    if (btnSpeakNormal) {
      btnSpeakNormal.addEventListener('click', () => {
        global.AudioEngine.speak(speakTarget, { buttonEl: btnSpeakNormal });
      });
    }

    const btnSpeakSlow = document.getElementById('btn-speak-slow');
    if (btnSpeakSlow) {
      btnSpeakSlow.addEventListener('click', () => {
        global.AudioEngine.speakSlow(speakTarget, btnSpeakSlow);
      });
    }

    const btnToggleHint = document.getElementById('btn-toggle-th-hint');
    if (btnToggleHint) {
      btnToggleHint.addEventListener('click', () => {
        global.AudioEngine.playClick();
        state.showThaiHintInListen = !state.showThaiHintInListen;
        renderGameStage();
      });
    }

    // Multiple-choice / First-letter option clicks
    dom.gameStage.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (s.answered) return;
        submitChoiceAnswer(btn.getAttribute('data-value'));
      });
    });

    // Builder: bank tile clicks
    dom.gameStage.querySelectorAll('#tile-bank .letter-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (s.answered) return;
        const tileIdx = Number(btn.getAttribute('data-tile-idx'));
        if (!s.placedIndices.includes(tileIdx)) {
          global.AudioEngine.playClick();
          s.placedIndices.push(tileIdx);
          renderGameStage();
        }
      });
    });

    // Builder: placed tile clicks (return to bank)
    dom.gameStage.querySelectorAll('#builder-answer-tray .letter-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (s.answered) return;
        const slotIdx = Number(btn.getAttribute('data-slot-idx'));
        global.AudioEngine.playClick();
        s.placedIndices.splice(slotIdx, 1);
        renderGameStage();
      });
    });

    const btnTileClear = document.getElementById('btn-tile-clear');
    if (btnTileClear) {
      btnTileClear.addEventListener('click', () => {
        global.AudioEngine.playClick();
        s.placedIndices = [];
        renderGameStage();
      });
    }

    const btnTileHint = document.getElementById('btn-tile-hint');
    if (btnTileHint) {
      btnTileHint.addEventListener('click', () => {
        applyBuilderHint();
      });
    }

    const btnTileCheck = document.getElementById('btn-tile-check');
    if (btnTileCheck) {
      btnTileCheck.addEventListener('click', () => {
        submitBuilderAnswer();
      });
    }

    // Typing & Spelling Challenge virtual keyboard & buttons
    dom.gameStage.querySelectorAll('.vkey-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        typeAppendChar(btn.getAttribute('data-vkey'));
      });
    });

    const btnTypeBackspace = document.getElementById('btn-type-backspace');
    if (btnTypeBackspace) {
      btnTypeBackspace.addEventListener('click', () => {
        typeBackspace();
      });
    }

    const btnTypeClear = document.getElementById('btn-type-clear');
    if (btnTypeClear) {
      btnTypeClear.addEventListener('click', () => {
        if (s.answered) return;
        global.AudioEngine.playClick();
        s.typedChars = [];
        renderGameStage();
      });
    }

    const btnTypeHint = document.getElementById('btn-type-hint');
    if (btnTypeHint) {
      btnTypeHint.addEventListener('click', () => {
        applyTypingHint();
      });
    }

    const btnTypeCheck = document.getElementById('btn-type-check');
    if (btnTypeCheck) {
      btnTypeCheck.addEventListener('click', () => {
        submitTypingAnswer();
      });
    }

    const btnFeedbackSpeak = document.getElementById('btn-feedback-speak');
    if (btnFeedbackSpeak) {
      btnFeedbackSpeak.addEventListener('click', () => {
        global.AudioEngine.speak(btnFeedbackSpeak.getAttribute('data-speak'), {
          buttonEl: btnFeedbackSpeak
        });
      });
    }

    const btnNext = document.getElementById('btn-next-question');
    if (btnNext) {
      btnNext.addEventListener('click', () => {
        global.AudioEngine.playClick();
        advanceQuestion();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Answer Evaluation & Progression
     ------------------------------------------------------------------------ */
  function submitChoiceAnswer(chosenValue) {
    const s = state.session;
    const q = s.quest.questions[s.qIndex];
    const isCorrect = chosenValue === q.answer;

    recordOutcome(isCorrect, chosenValue);

    const speakAfter = s.quest.type === 'first_letter' ? q.fullWord : q.speakText || q.answer;
    setTimeout(() => {
      global.AudioEngine.speak(speakAfter, {
        buttonEl: document.getElementById('btn-feedback-speak')
      });
    }, 260);
  }

  function applyBuilderHint() {
    const s = state.session;
    const q = s.quest.questions[s.qIndex];
    const targetList = s.quest.type === 'word_scramble' ? q.word.split('') : q.words;

    // Keep longest valid prefix already placed
    let validPrefixLen = 0;
    while (
      validPrefixLen < s.placedIndices.length &&
      validPrefixLen < targetList.length &&
      s.tiles[s.placedIndices[validPrefixLen]].label === targetList[validPrefixLen]
    ) {
      validPrefixLen++;
    }

    s.placedIndices = s.placedIndices.slice(0, validPrefixLen);

    if (validPrefixLen < targetList.length) {
      const neededLabel = targetList[validPrefixLen];
      const nextTileIdx = s.tiles.findIndex(
        (tile, idx) => tile.label === neededLabel && !s.placedIndices.includes(idx)
      );
      if (nextTileIdx !== -1) {
        global.AudioEngine.playFlip();
        s.placedIndices.push(nextTileIdx);
        s.hintUsed = true;
      }
    }

    renderGameStage();
  }

  function submitBuilderAnswer() {
    const s = state.session;
    const q = s.quest.questions[s.qIndex];
    const builtLabels = s.placedIndices.map((idx) => s.tiles[idx].label);

    let isCorrect = false;
    if (s.quest.type === 'word_scramble') {
      isCorrect = builtLabels.join('') === q.word;
    } else {
      isCorrect = builtLabels.join(' ') === q.words.join(' ');
    }

    recordOutcome(isCorrect, builtLabels.join(' '));

    const speakTarget = s.quest.type === 'word_scramble' ? q.word : q.words.join(' ');
    setTimeout(() => {
      global.AudioEngine.speak(speakTarget, {
        buttonEl: document.getElementById('btn-feedback-speak')
      });
    }, 260);
  }

  function typeAppendChar(ch) {
    const s = state.session;
    if (!s || s.answered || s.quest.type !== 'typing_spell') return;
    const q = s.quest.questions[s.qIndex];
    if (s.typedChars.length >= q.word.length) return;
    global.AudioEngine.playClick();
    s.typedChars.push(String(ch).toUpperCase());
    renderGameStage();
  }

  function typeBackspace() {
    const s = state.session;
    if (!s || s.answered || s.quest.type !== 'typing_spell') return;
    if (s.typedChars.length === 0) return;
    global.AudioEngine.playClick();
    s.typedChars.pop();
    renderGameStage();
  }

  function applyTypingHint() {
    const s = state.session;
    if (!s || s.answered || s.quest.type !== 'typing_spell') return;
    const q = s.quest.questions[s.qIndex];
    const targetUpper = q.word.toUpperCase();

    let validPrefixLen = 0;
    while (
      validPrefixLen < s.typedChars.length &&
      validPrefixLen < targetUpper.length &&
      s.typedChars[validPrefixLen] === targetUpper[validPrefixLen]
    ) {
      validPrefixLen++;
    }

    s.typedChars = s.typedChars.slice(0, validPrefixLen);
    if (validPrefixLen < targetUpper.length) {
      global.AudioEngine.playFlip();
      s.typedChars.push(targetUpper[validPrefixLen]);
      s.hintUsed = true;
    }
    renderGameStage();
  }

  function submitTypingAnswer() {
    const s = state.session;
    if (!s || s.answered || s.quest.type !== 'typing_spell') return;
    const q = s.quest.questions[s.qIndex];
    if (s.typedChars.length < q.word.length) return;

    const typedWord = s.typedChars.join('');
    const isCorrect = typedWord === q.word.toUpperCase();
    recordOutcome(isCorrect, typedWord);

    setTimeout(() => {
      global.AudioEngine.speak(q.speakText || q.word, {
        buttonEl: document.getElementById('btn-feedback-speak')
      });
    }, 260);
  }

  function recordOutcome(isCorrect, chosenValue) {
    const s = state.session;
    s.answered = true;
    s.lastResult = { isCorrect, chosenValue };

    if (isCorrect) {
      s.correctCount++;
      s.combo++;
      s.maxCombo = Math.max(s.maxCombo, s.combo);
      s.score += 100 + Math.min(s.combo * 10, 50);
      global.AudioEngine.playCorrect();
    } else {
      s.combo = 0;
      global.AudioEngine.playWrong();
    }

    renderGameStage();
  }

  function advanceQuestion() {
    const s = state.session;
    if (!s) return;

    if (s.qIndex < s.quest.questions.length - 1) {
      s.qIndex++;
      prepareQuestionState();
      renderGameStage();

      if (s.quest.type === 'listen_pick' || s.quest.type === 'typing_spell') {
        const q = s.quest.questions[s.qIndex];
        const textToSpeak = q.speakText || q.word;
        setTimeout(() => {
          if (state.session && state.session.quest.id === s.quest.id) {
            global.AudioEngine.speak(textToSpeak, {
              buttonEl: document.getElementById('btn-speak-normal')
            });
          }
        }, 200);
      }
    } else {
      finishQuest();
    }
  }

  /* ------------------------------------------------------------------------
     Memory Match Mini-Game (P.1-2 Quest 3)
     ------------------------------------------------------------------------ */
  function renderMemoryStage() {
    const s = state.session;
    const m = s.memory;
    const pct = Math.round((m.matches / m.totalPairs) * 100);

    const cardsHtml = m.cards
      .map((card, idx) => {
        const isMatched = Boolean(m.matchedPairIds[card.pairId]);
        const isFlipped = m.flippedIndices.includes(idx) || isMatched;
        const faceContent =
          card.kind === 'emoji'
            ? `<span class="memory-card-emoji" aria-hidden="true">${card.emoji}</span>
               <span class="memory-card-sub">${escHtml(card.thai)}</span>`
            : `<span class="memory-card-word">${escHtml(card.word)}</span>
               <span class="memory-card-sub">คำศัพท์ภาษาอังกฤษ</span>`;

        return `
          <button
            id="mem-card-${idx}"
            type="button"
            class="memory-card ${isFlipped ? 'is-flipped' : ''} ${isMatched ? 'is-matched' : ''}"
            data-card-idx="${idx}"
            aria-label="${isFlipped ? escHtml(card.word) : `การ์ดใบที่ ${idx + 1}`}"
          >
            <div class="memory-card-inner">
              <div class="memory-face memory-front" aria-hidden="true">❓</div>
              <div class="memory-face memory-back">${faceContent}</div>
            </div>
          </button>
        `;
      })
      .join('');

    const completeBannerHtml = m.completed
      ? `
        <div id="feedback-panel" class="feedback-panel is-correct" role="status">
          <div>
            <p class="feedback-title">🎉 ยอดเยี่ยม! จับคู่ครบทั้ง ${m.totalPairs} คู่แล้ว!</p>
            <p class="feedback-detail">เปิดการ์ดทั้งหมด ${m.flips} ครั้ง · คอมโบสูงสุด x${s.maxCombo}</p>
          </div>
          <div class="feedback-actions">
            <button id="btn-finish-memory" type="button" class="btn-tactile btn-success">ดูสรุปผล 🏆</button>
          </div>
        </div>
      `
      : '';

    dom.gameStage.innerHTML = `
      <div class="stage-hud">
        <button id="btn-quit-quest" type="button" class="btn-tactile">← กลับแผนที่</button>
        <div class="stage-progress-wrap">
          <div class="stage-progress-labels">
            <span>จับคู่ได้ ${m.matches} / ${m.totalPairs} คู่</span>
            <span>เปิดการ์ด: ${m.flips} ครั้ง</span>
          </div>
          <div class="stage-progress-bar">
            <div class="stage-progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>
        <div class="hud-badges">
          <span class="hud-pill ${s.combo >= 2 ? 'is-combo' : ''}">🔥 Combo x${s.combo}</span>
        </div>
      </div>

      <div class="stage-prompt-box" style="margin-bottom: 12px; padding: 12px 16px;">
        <div class="prompt-category">🃏 ${escHtml(s.quest.title)}</div>
        <p class="prompt-thai-hint" style="margin: 0;">แตะการ์ดทีละ 2 ใบเพื่อจับคู่ภาพกับคำศัพท์ภาษาอังกฤษ (มีเสียงอ่านเมื่อพลิก!)</p>
      </div>

      <div class="memory-grid">${cardsHtml}</div>
      ${completeBannerHtml}
    `;

    const btnQuit = document.getElementById('btn-quit-quest');
    if (btnQuit) {
      btnQuit.addEventListener('click', () => {
        global.AudioEngine.playClick();
        state.session = null;
        showView('home');
      });
    }

    dom.gameStage.querySelectorAll('.memory-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleMemoryCardFlip(Number(btn.getAttribute('data-card-idx')));
      });
    });

    const btnFinish = document.getElementById('btn-finish-memory');
    if (btnFinish) {
      btnFinish.addEventListener('click', () => {
        global.AudioEngine.playClick();
        finishQuest();
      });
    }
  }

  function handleMemoryCardFlip(idx) {
    const s = state.session;
    if (!s || !s.memory) return;
    const m = s.memory;
    if (m.locked || m.completed) return;

    const card = m.cards[idx];
    if (!card || m.matchedPairIds[card.pairId] || m.flippedIndices.includes(idx)) {
      return;
    }

    m.flippedIndices.push(idx);
    m.flips++;
    global.AudioEngine.playFlip();
    global.AudioEngine.speak(card.word);
    renderMemoryStage();

    if (m.flippedIndices.length === 2) {
      m.locked = true;
      const [idxA, idxB] = m.flippedIndices;
      const cardA = m.cards[idxA];
      const cardB = m.cards[idxB];

      if (cardA.pairId === cardB.pairId) {
        m.matchedPairIds[cardA.pairId] = true;
        m.matches++;
        m.flippedIndices = [];
        m.locked = false;
        s.combo++;
        s.maxCombo = Math.max(s.maxCombo, s.combo);
        s.score += 120 + Math.min(s.combo * 15, 60);

        if (m.matches === m.totalPairs) {
          m.completed = true;
          global.AudioEngine.playVictory();
        } else {
          global.AudioEngine.playCorrect();
        }
        renderMemoryStage();
      } else {
        s.combo = 0;
        setTimeout(() => {
          if (!state.session || !state.session.memory) return;
          m.flippedIndices = [];
          m.locked = false;
          renderMemoryStage();
        }, 720);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Quest Completion, Stars, Badges & Confetti
     ------------------------------------------------------------------------ */
  function finishQuest() {
    const s = state.session;
    if (!s) return;

    let accuracy = 0;
    let stars = 1;
    let xpEarned = 0;

    if (s.quest.type === 'memory_match') {
      const m = s.memory;
      const attempts = Math.max(m.totalPairs, Math.ceil(m.flips / 2));
      accuracy = Math.min(100, Math.round((m.totalPairs / attempts) * 100));
      stars = attempts <= 9 ? 3 : attempts <= 13 ? 2 : 1;
      xpEarned = m.totalPairs * 15 + stars * 15 + s.maxCombo * 3;
    } else {
      const total = s.quest.questions.length;
      accuracy = Math.round((s.correctCount / total) * 100);
      stars = accuracy >= 85 ? 3 : accuracy >= 60 ? 2 : 1;
      xpEarned = Math.max(25, s.correctCount * 15 + s.maxCombo * 4 + stars * 10);
    }

    // Update persistent save
    const prevStars = state.save.questStars[s.quest.id] || 0;
    state.save.questStars[s.quest.id] = Math.max(prevStars, stars);

    const prevBest = state.save.questBestScores[s.quest.id] || 0;
    state.save.questBestScores[s.quest.id] = Math.max(prevBest, accuracy);

    state.save.xp += xpEarned;
    state.save.maxComboEver = Math.max(state.save.maxComboEver || 0, s.maxCombo);

    const newlyUnlocked = checkAndUnlockBadges(stars, s.maxCombo);
    persistSave();
    updateHeader();

    global.AudioEngine.playVictory();
    if (stars >= 2) {
      launchConfetti();
    }

    renderResultScreen({
      quest: s.quest,
      tierId: s.tierId,
      stars,
      accuracy,
      xpEarned,
      score: s.score,
      maxCombo: s.maxCombo,
      newlyUnlocked
    });

    showView('result');
  }

  function checkAndUnlockBadges(starsEarned, sessionCombo) {
    const unlockedNow = [];
    const grant = (badgeId) => {
      if (!state.save.badges.includes(badgeId)) {
        state.save.badges.push(badgeId);
        const found = global.GAME_DATA.badges.find((b) => b.id === badgeId);
        if (found) unlockedNow.push(found);
      }
    };

    const clearedCount = Object.keys(state.save.questStars).length;
    if (clearedCount >= 1) grant('first_quest');
    if (starsEarned === 3) grant('perfect_stars');
    if (sessionCombo >= 5 || state.save.maxComboEver >= 5) grant('combo_5');

    if (state.session && state.session.quest.type === 'typing_spell') {
      grant('typing_wizard');
    }

    const isTierComplete = (tierId) =>
      getTierById(tierId).quests.every((q) => (state.save.questStars[q.id] || 0) >= 1);

    if (isTierComplete('p12')) grant('meadow_master');
    if (isTierComplete('p34')) grant('harbor_master');
    if (isTierComplete('p56')) grant('castle_master');
    if (countTotalStars() >= 15) grant('scholar_15_stars');
    if (countTotalStars() >= 30) grant('super_star_30');
    if (clearedCount >= countTotalQuests()) grant('polyglot_island');

    return unlockedNow;
  }

  function renderResultScreen(summary) {
    const starRowHtml = [1, 2, 3]
      .map(
        (n) =>
          `<span class="result-star ${n <= summary.stars ? 'is-lit' : 'is-dim'}">${
            n <= summary.stars ? '★' : '☆'
          }</span>`
      )
      .join('');

    const titleText =
      summary.stars === 3
        ? 'สุดยอดนักสำรวจ! 3 ดาวเต็ม!'
        : summary.stars === 2
        ? 'เก่งมาก! ผ่านภารกิจแล้ว!'
        : 'ผ่านด่านแล้ว! ลองทบทวนอีกครั้งนะ';

    const newBadgesHtml = summary.newlyUnlocked.length
      ? `
        <div class="new-badges-banner">
          <h4>🏅 ปลดล็อกเหรียญรางวัลใหม่!</h4>
          <div>
            ${summary.newlyUnlocked
              .map(
                (b) => `<span class="new-badge-chip">${b.emoji} ${escHtml(b.title)}</span>`
              )
              .join('')}
          </div>
        </div>
      `
      : '';

    const flat = getAllQuestsFlat();
    const curIdx = flat.findIndex((item) => item.quest.id === summary.quest.id);
    const nextEntry = curIdx !== -1 && curIdx + 1 < flat.length ? flat[curIdx + 1] : null;

    dom.resultCard.innerHTML = `
      <div class="result-stars-row" aria-label="ได้รับ ${summary.stars} จาก 3 ดาว">${starRowHtml}</div>
      <h2 class="result-title">${titleText}</h2>
      <p class="result-subtitle">${escHtml(summary.quest.title)} (${escHtml(summary.quest.enTitle)})</p>

      <div class="result-metrics">
        <div class="metric-box">
          <span class="metric-val">${summary.accuracy}%</span>
          <span class="metric-lbl">ความแม่นยำ</span>
        </div>
        <div class="metric-box">
          <span class="metric-val">+${summary.xpEarned} XP</span>
          <span class="metric-lbl">ค่าประสบการณ์ที่ได้</span>
        </div>
        <div class="metric-box">
          <span class="metric-val">🔥 x${summary.maxCombo}</span>
          <span class="metric-lbl">คอมโบสูงสุด</span>
        </div>
      </div>

      ${newBadgesHtml}

      <div class="result-buttons">
        <button id="btn-back-map" type="button" class="btn-tactile">🗺️ กลับหน้าแผนที่</button>
        <button id="btn-replay-quest" type="button" class="btn-tactile">↻ เล่นด่านนี้อีกครั้ง</button>
        ${
          nextEntry
            ? `<button id="btn-next-quest" type="button" class="btn-tactile btn-primary" data-next-id="${nextEntry.quest.id}">ด่านถัดไป ▶</button>`
            : ''
        }
      </div>
    `;

    document.getElementById('btn-back-map').addEventListener('click', () => {
      global.AudioEngine.playClick();
      state.session = null;
      showView('home');
    });

    document.getElementById('btn-replay-quest').addEventListener('click', () => {
      global.AudioEngine.playClick();
      startQuest(summary.quest.id);
    });

    const btnNextQuest = document.getElementById('btn-next-quest');
    if (btnNextQuest) {
      btnNextQuest.addEventListener('click', () => {
        global.AudioEngine.playClick();
        startQuest(btnNextQuest.getAttribute('data-next-id'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     Confetti Celebration Effect
     ------------------------------------------------------------------------ */
  function launchConfetti() {
    const canvas = dom.confettiCanvas;
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    canvas.width = global.innerWidth;
    canvas.height = global.innerHeight;
    canvas.classList.remove('hidden');

    const colors = ['#f97316', '#0ea5e9', '#eab308', '#22c55e', '#3b82f6'];
    const particles = Array.from({ length: 75 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.4,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      frame++;
      if (frame < 110) {
        global.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.classList.add('hidden');
      }
    }
    global.requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     Modals: Word Bank, Badges & Profile
     ------------------------------------------------------------------------ */
  function openWordBank(tierId) {
    state.wordBankTierId = tierId || state.activeTierId;
    renderWordBank();
    dom.wordbankModal.classList.remove('hidden');
  }

  function renderWordBank() {
    dom.wordbankTabs.innerHTML = global.GAME_DATA.tiers
      .map(
        (t) => `
        <button
          type="button"
          class="wb-tab-btn ${t.id === state.wordBankTierId ? 'is-active' : ''}"
          data-wb-tier="${t.id}"
        >
          ${t.emoji} ${escHtml(t.gradeLabel)} (${escHtml(t.levelLabel)})
        </button>
      `
      )
      .join('');

    dom.wordbankTabs.querySelectorAll('.wb-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.AudioEngine.playClick();
        state.wordBankTierId = btn.getAttribute('data-wb-tier');
        renderWordBank();
      });
    });

    const tier = getTierById(state.wordBankTierId);
    dom.wordbankGrid.innerHTML = tier.wordBank
      .map(
        (w, i) => `
        <div class="vocab-card">
          <div class="vocab-left">
            <span class="vocab-emoji" aria-hidden="true">${w.emoji}</span>
            <div>
              <div>
                <span class="vocab-en">${escHtml(w.en)}</span>
                <span class="vocab-phonetic">${escHtml(w.phonetic)}</span>
              </div>
              <div class="vocab-th">${escHtml(w.th)}</div>
              <div class="vocab-ex">“${escHtml(w.example)}”</div>
            </div>
          </div>
          <div class="vocab-audio-col">
            <button
              id="wb-speak-${i}"
              type="button"
              class="btn-tactile btn-mini-speak btn-speak"
              data-wb-speak="${escHtml(w.en)}. ${escHtml(w.example)}"
              title="ฟังเสียงปกติ"
            >
              🔊
            </button>
            <button
              id="wb-slow-${i}"
              type="button"
              class="btn-tactile btn-mini-speak btn-speak"
              data-wb-slow="${escHtml(w.en)}"
              title="ฟังคำศัพท์ช้าๆ"
            >
              🐢
            </button>
          </div>
        </div>
      `
      )
      .join('');

    dom.wordbankGrid.querySelectorAll('[data-wb-speak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.AudioEngine.speak(btn.getAttribute('data-wb-speak'), {
          rate: tier.defaultTtsRate,
          buttonEl: btn
        });
      });
    });

    dom.wordbankGrid.querySelectorAll('[data-wb-slow]').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.AudioEngine.speakSlow(btn.getAttribute('data-wb-slow'), btn);
      });
    });
  }

  function openBadgesModal() {
    dom.badgesGrid.innerHTML = global.GAME_DATA.badges
      .map((b) => {
        const unlocked = state.save.badges.includes(b.id);
        return `
          <div class="badge-item ${unlocked ? 'is-unlocked' : ''}">
            <div class="badge-item-icon" aria-hidden="true">${unlocked ? b.emoji : '🔒'}</div>
            <div>
              <div class="badge-item-title">${escHtml(b.title)}</div>
              <div class="badge-item-desc">${escHtml(b.desc)}</div>
            </div>
          </div>
        `;
      })
      .join('');
    dom.badgesModal.classList.remove('hidden');
  }

  function openProfileModal() {
    dom.profileNameInput.value = state.save.name || '';
    let selectedAvatar = state.save.avatarId;

    const renderAvatarGrid = () => {
      dom.avatarPickerGrid.innerHTML = global.GAME_DATA.avatars
        .map(
          (a) => `
          <button
            type="button"
            class="avatar-choice-btn ${a.id === selectedAvatar ? 'is-selected' : ''}"
            data-avatar-id="${a.id}"
          >
            <span class="avatar-choice-emoji">${a.emoji}</span>
            <span>${escHtml(a.name)}</span>
          </button>
        `
        )
        .join('');

      dom.avatarPickerGrid.querySelectorAll('.avatar-choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          global.AudioEngine.playClick();
          selectedAvatar = btn.getAttribute('data-avatar-id');
          dom.avatarPickerGrid.dataset.selected = selectedAvatar;
          renderAvatarGrid();
        });
      });
    };

    dom.avatarPickerGrid.dataset.selected = selectedAvatar;
    renderAvatarGrid();
    dom.profileModal.classList.remove('hidden');
  }

  function closeAllModals() {
    dom.wordbankModal.classList.add('hidden');
    dom.badgesModal.classList.add('hidden');
    dom.profileModal.classList.add('hidden');
    global.AudioEngine.stopSpeech();
  }

  /* ------------------------------------------------------------------------
     Global Event Listeners & Initialization
     ------------------------------------------------------------------------ */
  function bindGlobalEvents() {
    document.querySelectorAll('.tier-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        global.AudioEngine.playClick();
        switchTier(tab.getAttribute('data-tier-id'));
      });
    });

    document.getElementById('btn-tier-wordbank').addEventListener('click', () => {
      global.AudioEngine.playClick();
      openWordBank(state.activeTierId);
    });

    document.getElementById('btn-open-wordbank').addEventListener('click', () => {
      global.AudioEngine.playClick();
      openWordBank(state.activeTierId);
    });

    document.getElementById('btn-open-badges').addEventListener('click', () => {
      global.AudioEngine.playClick();
      openBadgesModal();
    });

    document.getElementById('btn-open-profile').addEventListener('click', () => {
      global.AudioEngine.playClick();
      openProfileModal();
    });

    dom.btnSound.addEventListener('click', () => {
      global.AudioEngine.toggleSound();
      updateHeader();
    });

    document.getElementById('btn-close-wordbank').addEventListener('click', closeAllModals);
    document.getElementById('btn-close-badges').addEventListener('click', closeAllModals);
    document.getElementById('btn-close-profile').addEventListener('click', closeAllModals);

    [dom.wordbankModal, dom.badgesModal, dom.profileModal].forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAllModals();
      });
    });

    document.getElementById('btn-save-profile').addEventListener('click', () => {
      const cleanName = dom.profileNameInput.value.trim();
      state.save.name = cleanName || 'นักสำรวจน้อย';
      state.save.avatarId = dom.avatarPickerGrid.dataset.selected || state.save.avatarId;
      persistSave();
      updateHeader();
      global.AudioEngine.playCorrect();
      closeAllModals();
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (global.confirm('ต้องการลบดาวและคะแนนสะสมทั้งหมดเพื่อเริ่มเล่นใหม่หรือไม่?')) {
        state.save = cloneDefaultSave();
        persistSave();
        updateHeader();
        renderHomeTier();
        closeAllModals();
      }
    });

    // Keyboard shortcuts during active quiz
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
        return;
      }

      if (!dom.gameView.classList.contains('hidden') && state.session) {
        const s = state.session;
        if (s.quest.type === 'memory_match') return;

        if (!s.answered && s.quest.type === 'typing_spell') {
          if (/^[a-zA-Z]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            typeAppendChar(e.key.toUpperCase());
            return;
          }
          if (e.key === 'Backspace') {
            e.preventDefault();
            typeBackspace();
            return;
          }
          if (e.key === 'Enter') {
            const q = s.quest.questions[s.qIndex];
            if (s.typedChars.length === q.word.length) {
              e.preventDefault();
              submitTypingAnswer();
            }
            return;
          }
        }

        if (!s.answered && ['1', '2', '3', '4'].includes(e.key)) {
          const btn = document.getElementById(`opt-btn-${Number(e.key) - 1}`);
          if (btn && !btn.disabled) btn.click();
        } else if (s.answered && e.key === 'Enter') {
          const nextBtn = document.getElementById('btn-next-question');
          if (nextBtn) {
            e.preventDefault();
            nextBtn.click();
          }
        }
      }
    });
  }

  function init() {
    updateHeader();
    switchTier('p12');
    bindGlobalEvents();
  }

  init();
})(window);
