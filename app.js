// Main Application Controller & Workflow Manager

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('stageCanvas');
  const ctx = canvas.getContext('2d');
  const wrapper = document.getElementById('canvasWrapper');

  // Create Character Instance
  const hero = new window.Character();
  window.heroInstance = hero;

  // Create Teaching Engine Instance
  const teachingEngine = new window.TeachingEngine();
  window.teachingEngine = teachingEngine;

  // Workflow State Variables
  let selectedInstitution = null;
  let selectedInstitutionType = 'school'; // 'school' | 'college'
  let selectedSubject = 'maths';
  let selectedLevel = 'class_3'; // 'class_3' | 'aids' etc
  let activeViewMode = 'dot1';   // 'dot1' (Video) | 'dot2' (Live Notes)

  let currentBgTheme = 'lab';
  let enableParticles = true;
  let lastFrameTime = performance.now();
  let fps = 60;

  // DOM Elements
  const fpsDisplay = document.getElementById('fpsDisplay');
  const stateNameDisplay = document.getElementById('stateName');
  const toast = document.getElementById('toastNotification');

  // Resize canvas
  function resizeCanvas() {
    canvas.width = wrapper.clientWidth;
    canvas.height = wrapper.clientHeight;
    hero.baseY = canvas.height - 100;
    hero.y = hero.baseY;
    hero.x = canvas.width * 0.24;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Toast Notification
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  // --- STEP 1: INSTITUTION SEARCH & AUTOCOMPLETE LOGIC ---
  const modal = document.getElementById('institutionSearchModal');
  const searchInput = document.getElementById('institutionSearchInput');
  const dropdown = document.getElementById('autocompleteDropdown');
  const typeBadge = document.getElementById('typeIndicatorBadge');
  const instBadgeHeader = document.getElementById('institutionBadge');

  function renderDropdown(items, query = '') {
    let html = '';

    if (query) {
      const typeIcon = selectedInstitutionType === 'school' ? '🏫' : '🎓';
      html += `
        <div class="dropdown-item" style="background: rgba(0, 210, 255, 0.12);" onclick="window.appController.confirmTypedInstitution()">
          <div>
            <div class="item-title">✨ ${typeIcon} Use "${query}"</div>
            <div class="item-cat">Click or press Enter to continue</div>
          </div>
          <span class="type-indicator ${selectedInstitutionType}">${selectedInstitutionType.toUpperCase()}</span>
        </div>
      `;
    }

    if (items && items.length > 0) {
      html += items.map(item => `
        <div class="dropdown-item" onclick="window.appController.selectInstitution('${item.id}')">
          <div>
            <div class="item-title">${item.type === 'school' ? '🏫' : '🎓'} ${item.name}</div>
            <div class="item-cat">${item.category}</div>
          </div>
          <span class="type-indicator ${item.type}">${item.type.toUpperCase()}</span>
        </div>
      `).join('');
    } else if (!query) {
      html = '<div class="dropdown-item"><span class="item-title">No matching institutions found</span></div>';
    }

    dropdown.innerHTML = html;
  }

  // Initial populate dropdown with default database
  renderDropdown(window.INSTITUTION_DATABASE);

  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.trim();
    
    if (!val) {
      typeBadge.textContent = 'Type Name';
      typeBadge.className = 'type-indicator';
      renderDropdown(window.INSTITUTION_DATABASE);
      return;
    }

    const lower = val.toLowerCase();

    // Auto detect type based on search input
    if (lower.includes('school') || lower.includes('dps') || lower.includes('kv') || lower.includes('high') || lower.includes('st.') || lower.includes('academy')) {
      typeBadge.textContent = 'SCHOOL DETECTED';
      typeBadge.className = 'type-indicator school';
      selectedInstitutionType = 'school';
    } else if (lower.includes('college') || lower.includes('iit') || lower.includes('mit') || lower.includes('tech') || lower.includes('univ') || lower.includes('inst')) {
      typeBadge.textContent = 'COLLEGE DETECTED';
      typeBadge.className = 'type-indicator college';
      selectedInstitutionType = 'college';
    }

    // Filter database
    const filtered = window.INSTITUTION_DATABASE.filter(inst => 
      inst.name.toLowerCase().includes(lower) || inst.category.toLowerCase().includes(lower)
    );

    renderDropdown(filtered, val);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      confirmTypedInstitution();
    }
  });

  function selectInstitution(instId) {
    const inst = window.INSTITUTION_DATABASE.find(i => i.id === instId);
    if (inst) {
      selectedInstitution = inst;
      selectedInstitutionType = inst.type;
      instBadgeHeader.innerHTML = `<span class="dot"></span> ${inst.type === 'school' ? '🏫' : '🎓'} ${inst.name}`;
      showToast(`Selected: ${inst.name} (${inst.type.toUpperCase()})`);
    } else {
      instBadgeHeader.innerHTML = `<span class="dot"></span> ${selectedInstitutionType.toUpperCase()} MODE`;
    }

    // Hide float-up modal
    modal.classList.remove('show');

    // Populate screens for Step 2 and Step 3
    populateSubjectScreen();
    populateLevelScreen();

    // Advance to Step 2
    showStep(2);
  }

  function confirmTypedInstitution() {
    const val = searchInput.value.trim();
    const instName = val || (selectedInstitution ? selectedInstitution.name : "St. Xavier's School");
    const icon = selectedInstitutionType === 'school' ? '🏫' : '🎓';

    instBadgeHeader.innerHTML = `<span class="dot"></span> ${icon} ${instName}`;
    showToast(`Institution Set: ${instName} (${selectedInstitutionType.toUpperCase()})`);

    // Hide modal
    modal.classList.remove('show');

    // Populate screens & advance to Step 2
    populateSubjectScreen();
    populateLevelScreen();
    showStep(2);
  }

  // --- STEPPER NAVIGATION & SCREENS CONTROLLER ---
  function showStep(stepNum) {
    // Update Stepper Nav
    for (let i = 1; i <= 4; i++) {
      const navItem = document.getElementById(`step${i}Nav`);
      if (navItem) {
        if (i === stepNum) navItem.classList.add('active');
        else navItem.classList.remove('active');
      }
    }

    // Hide all screen panels
    document.getElementById('subjectScreen').classList.remove('active');
    document.getElementById('levelScreen').classList.remove('active');
    document.getElementById('studioMainScreen').classList.remove('active');

    if (stepNum === 1) {
      modal.classList.add('show');
    } else if (stepNum === 2) {
      modal.classList.remove('show');
      document.getElementById('subjectScreen').classList.add('active');
    } else if (stepNum === 3) {
      modal.classList.remove('show');
      document.getElementById('levelScreen').classList.add('active');
    } else if (stepNum === 4) {
      modal.classList.remove('show');
      document.getElementById('studioMainScreen').classList.add('active');
      resizeCanvas();
    }
  }

  // Populate Step 2 Subjects
  function populateSubjectScreen() {
    const grid = document.getElementById('subjectGrid');
    grid.innerHTML = window.SUBJECTS_LIST.map(sub => `
      <div class="subject-card" onclick="window.appController.selectSubject('${sub.id}')">
        <div class="card-icon">${sub.icon}</div>
        <div class="card-name">${sub.name}</div>
        <div class="card-desc">${sub.description}</div>
      </div>
    `).join('');
  }

  function selectSubject(subId) {
    selectedSubject = subId;
    const sub = window.SUBJECTS_LIST.find(s => s.id === subId);
    showToast(`Subject Selected: ${sub ? sub.name : subId}`);
    teachingEngine.loadLesson(selectedLevel, selectedSubject);
    showStep(3);
  }

  // Populate Step 3 (Class 1-12 for School vs Departments for College)
  function populateLevelScreen() {
    const grid = document.getElementById('levelGrid');
    const title = document.getElementById('levelScreenTitle');
    const sub = document.getElementById('levelScreenSub');

    if (selectedInstitutionType === 'school') {
      title.textContent = '🎒 Step 3: Choose Your Class Grade (Class 1 to 12)';
      sub.textContent = 'Select your school grade to prepare interactive matchstick numbers & lesson videos';
      grid.innerHTML = window.SCHOOL_CLASSES.map(cls => `
        <div class="level-card" onclick="window.appController.selectLevel('${cls.id}')">
          <div class="card-icon">${cls.icon}</div>
          <div class="card-name">${cls.name}</div>
          <div class="card-desc">${cls.label} Curriculum</div>
        </div>
      `).join('');
    } else {
      title.textContent = '🎓 Step 3: Choose Engineering Department';
      sub.textContent = 'Select your college department for advanced AI, Matrix, Mechanical or Civil lessons';
      grid.innerHTML = window.COLLEGE_DEPARTMENTS.map(dept => `
        <div class="level-card" onclick="window.appController.selectLevel('${dept.id}')">
          <div class="card-icon">${dept.icon}</div>
          <div class="card-name">${dept.name}</div>
          <div class="card-desc">${dept.fullname}</div>
        </div>
      `).join('');
    }
  }

  function selectLevel(levelId) {
    selectedLevel = levelId;
    showToast(`Loading Lesson Studio for ${levelId.replace('_', ' ').toUpperCase()}...`);
    
    // Load lesson into Teaching Engine
    teachingEngine.loadLesson(levelId, selectedSubject);

    // Proceed to Step 4 Studio
    showStep(4);
  }

  // --- DUAL FLOATING VIEW CONTROLLER (Dot 1 Video vs Dot 2 Live Notes) ---
  function switchView(mode) {
    activeViewMode = mode;
    const dot1Btn = document.getElementById('dot1Btn');
    const dot2Btn = document.getElementById('dot2Btn');
    const notesDrawer = document.getElementById('liveNotesDrawer');

    if (mode === 'dot1') {
      dot1Btn.classList.add('active');
      dot2Btn.classList.remove('active');
      notesDrawer.classList.remove('show');
      showToast('🎥 Switched to Video Animation Stage (Dot 1)');
    } else {
      dot2Btn.classList.add('active');
      dot1Btn.classList.remove('active');
      notesDrawer.classList.add('show');
      teachingEngine.renderNotesView();
      showToast('📝 Switched to Live Study Notes (Dot 2)');
    }
  }

  // Global App Controller Exposing functions to window
  window.appController = {
    selectInstitution,
    confirmTypedInstitution,
    showStep,
    selectSubject,
    selectLevel,
    switchView
  };

  // --- PROMPT INPUT COMMAND LISTENER ---
  const promptInput = document.getElementById('promptInput');
  const sendPromptBtn = document.getElementById('sendPromptBtn');

  function handlePromptSubmit() {
    const val = promptInput.value.trim();
    if (!val) return;
    teachingEngine.processVoiceCommand(val);
    promptInput.value = '';
  }

  sendPromptBtn.addEventListener('click', handlePromptSubmit);
  promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handlePromptSubmit();
  });

  // Action Buttons for Character Mannerisms
  document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      hero.setState(action);
      document.querySelectorAll('.action-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Settings Sliders
  document.getElementById('speedSlider').addEventListener('input', (e) => {
    hero.animSpeed = parseFloat(e.target.value);
    document.getElementById('speedVal').textContent = `${hero.animSpeed.toFixed(1)}x`;
  });

  document.getElementById('scaleSlider').addEventListener('input', (e) => {
    hero.scale = parseFloat(e.target.value);
    document.getElementById('scaleVal').textContent = `${hero.scale.toFixed(1)}x`;
  });

  // Theme Buttons
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentBgTheme = btn.dataset.bg;
    });
  });

  // Sound Toggle Button
  const soundBtn = document.getElementById('soundToggleBtn');
  soundBtn.addEventListener('click', () => {
    const isEnabled = window.soundEngine.toggleSound();
    soundBtn.innerHTML = isEnabled ? '<span class="icon">🔊</span> SFX: ON' : '<span class="icon">🔇</span> SFX: OFF';
    showToast(isEnabled ? 'Sound Effects Enabled' : 'Sound Effects Muted');
  });

  // --- STAGE BACKGROUND RENDERER ---
  function drawBackground() {
    const w = canvas.width;
    const h = canvas.height;

    if (currentBgTheme === 'lab') {
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#050814');
      bgGrad.addColorStop(0.7, '#0c1428');
      bgGrad.addColorStop(1, '#04060d');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Sci-Fi Lab Hologram Pillars
      ctx.fillStyle = 'rgba(0, 210, 255, 0.03)';
      ctx.fillRect(w * 0.12, 0, 90, h * 0.75);
      ctx.fillRect(w * 0.76, 0, 90, h * 0.75);
      ctx.strokeStyle = 'rgba(0, 210, 255, 0.15)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(w * 0.12, 0, 90, h * 0.75);
      ctx.strokeRect(w * 0.76, 0, 90, h * 0.75);

      // Floor Platform
      const floorY = hero.baseY;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, floorY, w, h - floorY);

      // Glowing Cyan Floor Rim
      ctx.shadowColor = '#00d2ff';
      ctx.shadowBlur = 14;
      ctx.strokeStyle = '#00d2ff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, floorY);
      ctx.lineTo(w, floorY);
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else {
      ctx.fillStyle = '#05070d';
      ctx.fillRect(0, 0, w, h);
      const floorY = hero.baseY;
      ctx.strokeStyle = '#00d2ff';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, floorY); ctx.lineTo(w, floorY); ctx.stroke();
    }
  }

  // --- MAIN ANIMATION LOOP ---
  function gameLoop(now) {
    const deltaTime = Math.min((now - lastFrameTime) / 1000, 0.1);
    lastFrameTime = now;

    fps = Math.round(1 / (deltaTime || 0.016));
    fpsDisplay.textContent = fps;
    stateNameDisplay.textContent = hero.state.toUpperCase();

    // Bounds check position
    const margin = 100;
    if (hero.x < margin) hero.x = margin;
    if (hero.x > canvas.width - margin) hero.x = canvas.width - margin;

    // Update Character Logic
    hero.update(deltaTime);

    // Render Scene
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBackground();

    // Draw Floating Teaching Objects (Matchstick numbers, Matrices, Gauges etc)
    teachingEngine.updateAndDrawVisualObjects(ctx, canvas.width, canvas.height);

    // Draw Character G.ONE
    hero.draw(ctx);

    // Draw Particle Effects
    if (enableParticles && window.particleEngine) {
      window.particleEngine.updateAndDraw(ctx);
    }

    requestAnimationFrame(gameLoop);
  }

  // Start Animation Loop
  requestAnimationFrame(gameLoop);

  // Initialize Search Modal on startup
  setTimeout(() => {
    modal.classList.add('show');
  }, 300);
});
