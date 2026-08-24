// Teaching Engine & Visual Object Renderer for G.ONE AI Study Studio

class TeachingEngine {
  constructor() {
    this.currentLessonKey = 'class_3';
    this.currentLesson = window.LESSON_CURRICULUM['class_3'];
    this.activeExample = null;
    this.isListening = false;
    this.isSpeaking = false;
    this.speechSynth = window.speechSynthesis;
    this.recognition = null;
    this.floatingObjects = [];
    this.animationTimer = 0;

    this.initSpeechRecognition();
    this.loadLesson('class_3');
  }

  initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onstart = () => {
        this.isListening = true;
        this.updateVoiceHud('🎤 Listening to you... (speak low or clear)', true);
      };

      this.recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0].transcript)
          .join('');
        
        this.updateVoiceHud(`" ${transcript} "`, true);

        if (event.results[0].isFinal) {
          this.processVoiceCommand(transcript);
        }
      };

      this.recognition.onerror = (e) => {
        console.warn('Speech Recognition notice:', e.error);
        this.isListening = false;
        this.updateVoiceHud('Click 🎤 to speak command', false);
      };

      this.recognition.onend = () => {
        this.isListening = false;
        this.updateVoiceHud('Click 🎤 to speak command', false);
      };
    }
  }

  toggleVoiceListener() {
    if (!this.recognition) {
      alert('Speech Recognition is not supported by your browser. You can type commands in the chat input below!');
      return;
    }

    if (this.isListening) {
      this.recognition.stop();
    } else {
      try {
        this.recognition.start();
      } catch (err) {
        console.warn('Recognition start error:', err);
      }
    }
  }

  updateVoiceHud(text, active) {
    const hud = document.getElementById('voiceTranscript');
    const indicator = document.getElementById('voiceMicBtn');
    if (hud) hud.textContent = text;
    if (indicator) {
      if (active) indicator.classList.add('listening');
      else indicator.classList.remove('listening');
    }
  }

  speak(text, onComplete) {
    if (!this.speechSynth) return;
    this.speechSynth.cancel(); // Stop any ongoing speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.05;
    utterance.pitch = 1.1;

    // Pick a friendly English voice if available
    const voices = this.speechSynth.getVoices();
    const friendlyVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('David') || v.name.includes('Zira')));
    if (friendlyVoice) utterance.voice = friendlyVoice;

    this.isSpeaking = true;
    if (window.heroInstance) window.heroInstance.setState('explain'); // Make G.ONE teacher gesture

    utterance.onend = () => {
      this.isSpeaking = false;
      if (window.heroInstance) window.heroInstance.setState('idle');
      if (onComplete) onComplete();
    };

    this.speechSynth.speak(utterance);
  }

  loadLesson(lessonKey, subjectKey) {
    let lesson = null;

    if (subjectKey && window.LESSON_CURRICULUM[subjectKey]) {
      lesson = window.LESSON_CURRICULUM[subjectKey];
    } else if (lessonKey && window.LESSON_CURRICULUM[lessonKey]) {
      lesson = window.LESSON_CURRICULUM[lessonKey];
    }

    if (!lesson) {
      const formattedTitle = (lessonKey || subjectKey || 'General Topic').replace('_', ' ').toUpperCase();
      lesson = {
        title: `Interactive Lesson: ${formattedTitle}`,
        objectType: 'floating_blocks',
        script: `Welcome! G.ONE is teaching your topic ${formattedTitle}! Let's examine the core concepts and formulas together on the blackboard!`,
        examples: [
          { text: "Core Formula & Logic", speak: "Let's break down this concept step by step!", num1: 15, num2: 25, op: '+', res: 40 }
        ],
        notes: [
          { title: "📘 Core Principles", content: `Fundamental concepts and problem-solving steps prepared by G.ONE for ${formattedTitle}.` },
          { title: "⚡ Application", content: "Real-world applications and numerical practice exercises." }
        ]
      };
    }

    this.currentLesson = lesson;
    this.currentLessonKey = lessonKey || subjectKey;
    this.activeExample = this.currentLesson.examples[0] || null;

    // Speak introductory teacher script
    this.speak(this.currentLesson.script);

    // Make G.ONE point at the digital blackboard
    if (window.heroInstance) {
      window.heroInstance.setState('point');
      setTimeout(() => {
        if (window.heroInstance && window.heroInstance.state === 'point') {
          window.heroInstance.setState('explain');
        }
      }, 2000);
    }

    // Update Live Notes View (Dot 2)
    this.renderNotesView();
  }

  processVoiceCommand(cmd) {
    if (!cmd || !cmd.trim()) return;
    const lower = cmd.toLowerCase().trim();
    
    // Look for matching existing examples in current lesson
    const matchEx = this.currentLesson.examples.find(ex => lower.includes(ex.text.toLowerCase()));
    
    if (matchEx) {
      this.triggerExample(matchEx);
      return;
    }

    // Dynamic AI Teacher Topic Generator for ANY user input!
    let topicTitle = cmd;
    let objType = 'floating_blocks';
    let scriptText = `Let me teach you about ${cmd}! Here is how it works on the blackboard!`;
    let exText = `Concept Demonstration of ${cmd}`;
    let formulaText = `${cmd} Concept Formula`;
    let noteList = [
      { title: `💡 ${cmd} Overview`, content: `Key definitions and fundamental principles of ${cmd}.` },
      { title: `⚡ Step-by-Step Logic`, content: `How ${cmd} is applied in practice and problem solving.` }
    ];

    if (lower.includes('photo') || lower.includes('plant') || lower.includes('leaf')) {
      topicTitle = 'Biology: Photosynthesis in Plants';
      objType = 'biology_cell';
      scriptText = "Photosynthesis is how green plants use Sunlight, Carbon Dioxide, and Water to make Glucose food and release Oxygen!";
      formulaText = "6CO₂ + 6H₂O + Sunlight ➔ C₆H₁₂O₆ + 6O₂";
    } else if (lower.includes('newton') || lower.includes('force') || lower.includes('motion')) {
      topicTitle = 'Physics: Newton\'s Laws of Motion';
      objType = 'physics_mechanics';
      scriptText = "Newton's 2nd Law states that Force equals Mass times Acceleration (F = m × a)!";
      formulaText = "F = m × a  (Force in Newtons)";
    } else if (lower.includes('pythagoras') || lower.includes('triangle') || lower.includes('geometry')) {
      topicTitle = 'Mathematics: Pythagorean Theorem';
      objType = 'matchstick_numbers';
      scriptText = "In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: a² + b² = c²!";
      formulaText = "a² + b² = c²  (Right Triangle Theorem)";
    } else if (lower.includes('water') || lower.includes('molecule') || lower.includes('acid') || lower.includes('chemistry')) {
      topicTitle = 'Chemistry: Chemical Reactions & Molecules';
      objType = 'chemistry_molecules';
      scriptText = "Chemical reactions rearrange atomic bonds! For example, Hydrogen and Oxygen synthesize to form Water molecules!";
      formulaText = "2H₂ + O₂ ➔ 2H₂O (Exothermic Synthesis)";
    } else if (lower.includes('python') || lower.includes('code') || lower.includes('loop') || lower.includes('binary')) {
      topicTitle = 'Computer Science: Programming & Logic';
      objType = 'code_logic_tree';
      scriptText = "Programs use conditional logic and loops to execute steps sequentially and efficiently!";
      formulaText = "Input ➔ Process (Logic) ➔ Output";
    }

    // Build custom dynamic lesson
    const dynamicLesson = {
      title: topicTitle,
      objectType: objType,
      script: scriptText,
      examples: [
        { text: exText, speak: scriptText, num1: formulaText }
      ],
      notes: noteList
    };

    this.currentLesson = dynamicLesson;
    this.activeExample = dynamicLesson.examples[0];

    // Trigger teacher speech & gesture
    this.speak(scriptText);

    if (window.heroInstance) {
      window.heroInstance.setState('write');
      setTimeout(() => {
        if (window.heroInstance) window.heroInstance.setState('point');
      }, 1500);
    }

    this.renderNotesView();
  }

  triggerExample(ex) {
    this.activeExample = ex;
    if (window.heroInstance) {
      window.heroInstance.setState('point'); // Point at board example!
      setTimeout(() => {
        if (window.heroInstance && window.heroInstance.state === 'point') {
          window.heroInstance.setState('explain');
        }
      }, 2500);
    }
    this.speak(ex.speak || ex.text);
  }

  renderNotesView() {
    const container = document.getElementById('liveNotesContent');
    if (!container) return;

    let html = `
      <div class="notes-header">
        <h2 class="notes-title">${this.currentLesson.title}</h2>
        <span class="notes-badge">LIVE SYNCHRONIZED NOTES</span>
      </div>
      <div class="notes-section">
        <h3>💡 G.ONE Speech Summary</h3>
        <p class="speech-quote">"${this.currentLesson.script}"</p>
      </div>
      <div class="notes-section">
        <h3>📚 Key Study Points</h3>
        <div class="notes-cards-grid">
    `;

    this.currentLesson.notes.forEach(note => {
      html += `
        <div class="note-card">
          <h4>${note.title}</h4>
          <p>${note.content}</p>
        </div>
      `;
    });

    html += `
        </div>
      </div>
      <div class="notes-section">
        <h3>⚡ Interactive Practice Examples</h3>
        <div class="ex-btn-group">
    `;

    this.currentLesson.examples.forEach((ex, idx) => {
      html += `
        <button class="ex-pill-btn ${this.activeExample === ex ? 'active' : ''}" onclick="window.teachingEngine.triggerExample(window.teachingEngine.currentLesson.examples[${idx}])">
          ▶️ ${ex.text}
        </button>
      `;
    });

    html += `
        </div>
      </div>
    `;

    container.innerHTML = html;
  }

  updateAndDrawVisualObjects(ctx, width, height) {
    this.animationTimer += 0.025;
    const t = this.animationTimer;

    ctx.save();

    // Render Digital Teacher Blackboard Frame
    this.drawTeacherBlackboard(ctx, width, height, t);

    // Render Floating Objects inside or beside blackboard
    const objType = this.currentLesson.objectType || 'floating_blocks';

    if (objType === 'matchstick_numbers') {
      this.drawMatchstickAddition(ctx, width, height, t);
    } else if (objType === 'matrix_grid') {
      this.drawMatrixGrid(ctx, width, height, t);
    } else if (objType === 'engine_rpm_dial') {
      this.drawEngineRpmDial(ctx, width, height, t);
    } else if (objType === 'land_measurement') {
      this.drawLandMeasurement(ctx, width, height, t);
    } else if (objType === 'neural_tree') {
      this.drawNeuralNetwork(ctx, width, height, t);
    } else if (objType === 'code_logic_tree') {
      this.drawCodeLogicTree(ctx, width, height, t);
    } else {
      this.drawGenericFloatingNumbers(ctx, width, height, t);
    }

    ctx.restore();
  }

  // --- DIGITAL TEACHER BLACKBOARD RENDERER ---
  drawTeacherBlackboard(ctx, w, h, t) {
    const boardX = w * 0.38;
    const boardY = h * 0.08;
    const boardW = w * 0.58;
    const boardH = h * 0.68;

    // Blackboard Frame Outer Glow & Shadow
    ctx.shadowColor = '#00d2ff';
    ctx.shadowBlur = 16;
    ctx.fillStyle = 'rgba(5, 10, 24, 0.92)';
    ctx.strokeStyle = '#00d2ff';
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.roundRect(boardX, boardY, boardW, boardH, 18);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Inner Chalkboard Texture Grid Lines
    ctx.strokeStyle = 'rgba(0, 210, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = boardX + 40; x < boardX + boardW; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, boardY + 10); ctx.lineTo(x, boardY + boardH - 10); ctx.stroke();
    }
    for (let y = boardY + 40; y < boardY + boardH; y += 40) {
      ctx.beginPath(); ctx.moveTo(boardX + 10, y); ctx.lineTo(boardX + boardW - 10, y); ctx.stroke();
    }

    // Header Title Bar on Blackboard
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(boardX + 2, boardY + 2, boardW - 4, 44);

    ctx.font = '800 15px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#00f0ff';
    ctx.textAlign = 'left';
    ctx.fillText(`🎓 ${this.currentLesson.title.toUpperCase()}`, boardX + 20, boardY + 28);

    ctx.font = '700 11px "Outfit", sans-serif';
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'right';
    ctx.fillText('LIVE AI TEACHER BOARD', boardX + boardW - 20, boardY + 28);

    // Laser Beam Line from G.ONE's Pointer Stick to Blackboard Target when pointing
    if (window.heroInstance && (window.heroInstance.state === 'point' || window.heroInstance.state === 'write')) {
      const heroX = window.heroInstance.x + 40;
      const heroY = window.heroInstance.y - 100;
      const targetX = boardX + 120;
      const targetY = boardY + 160 + Math.sin(t * 5) * 20;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(heroX, heroY);
      ctx.lineTo(targetX, targetY);
      ctx.strokeStyle = '#00f0ff';
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 10;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Target Laser Impact Ring
      ctx.beginPath();
      ctx.arc(targetX, targetY, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();
    }
  }

  // --- SPECIFIC VISUAL OBJECT RENDERERS ---

  // Class 3 Matchstick Numbers Renderer
  drawMatchstickAddition(ctx, w, h, t) {
    const ex = this.activeExample || { num1: 12, num2: 7, op: '+', res: 19 };
    const centerY = h * 0.28 + Math.sin(t * 2) * 8;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    ctx.strokeStyle = '#00d2ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.18, centerY - 60, w * 0.64, 120, 16);
    ctx.fill();
    ctx.stroke();

    ctx.font = '700 16px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#00f0ff';
    ctx.textAlign = 'center';
    ctx.fillText('MATCHSTICK NUMBER FORMATION & OPERATOR', w * 0.5, centerY - 38);

    // Draw Matchstick Numbers
    const numStr = `${ex.num1 || 12} ${ex.op || '+'} ${ex.num2 || 7} = ${ex.res || 19}`;
    
    ctx.font = '900 36px "Space Grotesk", monospace';
    ctx.fillStyle = '#ffcf00';
    ctx.shadowColor = '#ffcf00';
    ctx.shadowBlur = 12;
    ctx.fillText(numStr, w * 0.5, centerY + 16);
    ctx.shadowBlur = 0;

    // Draw 3D Floating Matchstick Sticks
    const stickX = w * 0.5 + Math.cos(t * 3) * 60;
    const stickY = centerY + 38;
    ctx.fillStyle = '#e2b86b';
    ctx.fillRect(stickX - 25, stickY, 50, 6);
    ctx.fillStyle = '#ff2a55'; // Match head red tip
    ctx.beginPath(); ctx.arc(stickX + 25, stickY + 3, 5, 0, Math.PI * 2); ctx.fill();
  }

  // College AIDS Matrix Grid
  drawMatrixGrid(ctx, w, h, t) {
    const centerY = h * 0.28 + Math.sin(t * 1.5) * 6;
    ctx.fillStyle = 'rgba(10, 15, 30, 0.85)';
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.25, centerY - 70, w * 0.5, 140, 16);
    ctx.fill(); ctx.stroke();

    ctx.font = '700 16px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#00f0ff';
    ctx.textAlign = 'center';
    ctx.fillText('AIDS 2x2 MATRIX ALGEBRA [A B; C D]', w * 0.5, centerY - 45);

    // Matrix Bracket
    ctx.font = '900 28px "Space Grotesk", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('[ 4   2 ]', w * 0.5, centerY - 8);
    ctx.fillText('[ 1   5 ]', w * 0.5, centerY + 28);

    ctx.font = '700 15px "Outfit", sans-serif';
    ctx.fillStyle = '#ff2a85';
    ctx.fillText('det(A) = (4 × 5) - (2 × 1) = 18', w * 0.5, centerY + 54);
  }

  // College MECH Engine RPM Dial
  drawEngineRpmDial(ctx, w, h, t) {
    const centerX = w * 0.5;
    const centerY = h * 0.28;
    const radius = 55;

    // Gauge Circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#00d2ff';
    ctx.stroke();

    // Needle
    const needleAngle = Math.PI * 0.75 + (Math.sin(t * 4) * 0.25 + 0.5) * Math.PI * 1.2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + Math.cos(needleAngle) * (radius - 10), centerY + Math.sin(needleAngle) * (radius - 10));
    ctx.strokeStyle = '#ff2a55';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.font = '800 14px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText('3500 RPM', centerX, centerY + radius + 22);
    ctx.fillStyle = '#00ff88';
    ctx.fillText('Optimal Gear Mileage: 18.5 km/L', centerX, centerY + radius + 40);
  }

  // College CIVIL Land Measurement
  drawLandMeasurement(ctx, w, h, t) {
    const centerY = h * 0.28;
    ctx.fillStyle = 'rgba(12, 18, 32, 0.85)';
    ctx.strokeStyle = '#ffb700';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.22, centerY - 65, w * 0.56, 130, 16);
    ctx.fill(); ctx.stroke();

    ctx.font = '700 16px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#ffb700';
    ctx.textAlign = 'center';
    ctx.fillText('CIVIL LAND GEOMETRY & UNIT CONVERSION', w * 0.5, centerY - 40);

    ctx.font = '800 20px "Outfit", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('1 Acre = 100 Cents = 43,560 Sq. Ft.', w * 0.5, centerY + 4);

    ctx.font = '600 14px "Outfit", sans-serif';
    ctx.fillStyle = '#00d2ff';
    ctx.fillText('📐 1 Cent = 435.6 Sq Ft  |  1 Ground = 2,400 Sq Ft', w * 0.5, centerY + 34);
  }

  // College AIML Neural Network
  drawNeuralNetwork(ctx, w, h, t) {
    const centerY = h * 0.28;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.strokeStyle = '#00ff88';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.2, centerY - 65, w * 0.6, 130, 16);
    ctx.fill(); ctx.stroke();

    ctx.font = '700 16px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#00ff88';
    ctx.textAlign = 'center';
    ctx.fillText('AIML NEURAL NETWORK PROCESS LOGIC', w * 0.5, centerY - 40);

    // Nodes
    const nodes = [
      { x: w * 0.3, y: centerY - 10, label: 'Input X1' },
      { x: w * 0.3, y: centerY + 30, label: 'Input X2' },
      { x: w * 0.5, y: centerY + 10, label: 'Hidden Σ' },
      { x: w * 0.7, y: centerY + 10, label: 'Output Y' }
    ];

    nodes.forEach(n => {
      ctx.beginPath(); ctx.arc(n.x, n.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = '#00d2ff'; ctx.fill();
      ctx.font = '700 10px sans-serif'; ctx.fillStyle = '#000'; ctx.fillText(n.label, n.x, n.y + 3);
    });
  }

  // College CSE Code Logic Tree
  drawCodeLogicTree(ctx, w, h, t) {
    const centerY = h * 0.28;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.strokeStyle = '#00d2ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.2, centerY - 65, w * 0.6, 130, 16);
    ctx.fill(); ctx.stroke();

    ctx.font = '700 16px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#00d2ff';
    ctx.textAlign = 'center';
    ctx.fillText('CSE APP LOGIC & MATHEMATICAL LOGIC TREE', w * 0.5, centerY - 40);

    ctx.font = '700 16px "Space Grotesk", monospace';
    ctx.fillStyle = '#00ff88';
    ctx.fillText('User Event ➔ State Dispatcher ➔ UI Re-Render', w * 0.5, centerY + 10);
  }

  // School Generic Floating Numbers
  drawGenericFloatingNumbers(ctx, w, h, t) {
    const ex = this.activeExample || { num1: 5, num2: 3, op: '+', res: 8 };
    const centerY = h * 0.28 + Math.sin(t * 2) * 6;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    ctx.strokeStyle = '#00d2ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(w * 0.25, centerY - 55, w * 0.5, 110, 16);
    ctx.fill(); ctx.stroke();

    ctx.font = '900 36px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#00f0ff';
    ctx.textAlign = 'center';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 14;
    ctx.fillText(`${ex.num1 || 5} ${ex.op || '+'} ${ex.num2 || 3} = ${ex.res || 8}`, w * 0.5, centerY + 12);
    ctx.shadowBlur = 0;
  }
}

window.TeachingEngine = TeachingEngine;
