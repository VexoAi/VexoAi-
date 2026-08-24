// G.ONE 2D Vector Character Engine
class Character {
  constructor() {
    // Spatial properties
    this.x = 400;
    this.y = 420;
    this.baseY = 420;
    this.scale = 1.0;
    this.facingRight = true;

    // Motion & Physics
    this.vx = 0;
    this.vy = 0;
    this.isGrounded = true;

    // Animation States: 'idle', 'walk', 'run', 'jump', 'goofy', 'melt', 'level2', 'flex'
    this.state = 'idle';
    this.stateTime = 0;
    this.animSpeed = 1.0;
    this.glowIntensity = 1.0;

    // Jump specific
    this.jumpPhase = 0; // 0: none, 1: crouch, 2: air, 3: land
    this.jumpTimer = 0;

    // Melt reaction specific
    this.meltFactor = 0; // 0 = standing, 1 = full puddle
    this.meltPhase = 'none'; // 'melting', 'puddle', 'recovering'
    this.meltTimer = 0;

    // Goofy Eyes reaction
    this.eyePopAmount = 0;

    // Blinking
    this.blinkTimer = 0;
    this.isBlinking = false;

    // Footstep audio trigger memory
    this.lastFootstepPhase = 0;
  }

  setState(newState) {
    if (this.state === newState) return;
    
    this.state = newState;
    this.stateTime = 0;

    if (newState === 'flex') {
      if (window.soundEngine) window.soundEngine.playFlexPower();
      if (window.particleEngine) window.particleEngine.addSpark(this.x, this.y - 80);
    } else if (newState === 'level2') {
      if (window.soundEngine) window.soundEngine.playLevel2();
    } else if (newState === 'write') {
      if (window.soundEngine) window.soundEngine.playStep();
    } else if (newState === 'praise') {
      if (window.soundEngine) window.soundEngine.playFlexPower();
    }
  }

  update(deltaTime) {
    const dt = deltaTime * this.animSpeed;
    this.stateTime += dt;

    // Update blinking
    this.blinkTimer += dt;
    if (this.blinkTimer > 3.5) {
      this.isBlinking = true;
      if (this.blinkTimer > 3.7) {
        this.isBlinking = false;
        this.blinkTimer = 0;
      }
    }

    // Teacher stays grounded at teaching station (no walking off screen)
    this.vx = 0;
    this.vy = 0;
    this.y = this.baseY;
    this.isGrounded = true;

    // State logic timer resets for transient gestures
    if ((this.state === 'praise' || this.state === 'flex' || this.state === 'level2') && this.stateTime > 3.0) {
      this.setState('explain');
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.scale(this.facingRight ? this.scale : -this.scale, this.scale);

    // Shadow on ground
    ctx.save();
    const shadowScale = Math.max(0.3, 1 - (this.baseY - this.y) / 250);
    ctx.beginPath();
    ctx.ellipse(0, 0, 45 * shadowScale, 12 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fill();
    ctx.restore();

    // Body Motion & Teacher Mannerism Postures
    let bodyOffset = { x: 0, y: 0, angle: 0 };
    let headAngle = 0;
    let lLegAngle = 0.08, rLegAngle = -0.08;
    let lArmAngle = 0, rArmAngle = 0;
    let kneeL = 0, kneeR = 0;

    const t = this.stateTime;

    if (this.state === 'idle') {
      // Confident Teacher Standby
      bodyOffset.y = Math.sin(t * 2.5) * 3; // Breathing
      headAngle = Math.sin(t * 1.5) * 0.04;
      lArmAngle = 0.15 + Math.sin(t * 2.5) * 0.05;
      rArmAngle = -0.15 - Math.sin(t * 2.5) * 0.05;
    } else if (this.state === 'explain') {
      // Rhythmic Teacher Explaining Gestures
      bodyOffset.y = Math.sin(t * 3.5) * 2;
      bodyOffset.angle = Math.sin(t * 2) * 0.03;
      headAngle = Math.sin(t * 3) * 0.06;
      lArmAngle = -0.6 + Math.sin(t * 4) * 0.25; // Expressive left hand
      rArmAngle = 0.8 + Math.cos(t * 3.5) * 0.25; // Expressive right hand
    } else if (this.state === 'point') {
      // Pointing extended arm at the Digital Blackboard
      bodyOffset.y = -2;
      bodyOffset.angle = 0.05;
      headAngle = 0.1; // Looking up towards board
      lArmAngle = -0.2;
      rArmAngle = 2.1 + Math.sin(t * 3) * 0.05; // Raised pointer arm pointing up-right
    } else if (this.state === 'write') {
      // Teacher Writing on Digital Whiteboard
      bodyOffset.y = Math.sin(t * 6) * 3;
      bodyOffset.angle = 0.08;
      headAngle = 0.12;
      lArmAngle = -0.3;
      rArmAngle = 1.4 + Math.sin(t * 8) * 0.25; // Writing strokes on board
      
      // Emit chalk particle effects while writing
      if (Math.random() < 0.4 && window.particleEngine) {
        window.particleEngine.addSpark(this.x + 40, this.y - 110 + Math.sin(t * 8) * 20);
      }
    } else if (this.state === 'praise') {
      // Clapping / Thumbs Up Teacher Praise
      bodyOffset.y = -Math.abs(Math.sin(t * 6)) * 5;
      headAngle = -0.08;
      lArmAngle = -1.2 + Math.sin(t * 10) * 0.2;
      rArmAngle = 1.2 - Math.sin(t * 10) * 0.2;
    } else if (this.state === 'think') {
      // Thoughtful Pondering Teacher Pose
      bodyOffset.y = 2;
      bodyOffset.angle = -0.05;
      headAngle = -0.15; // Head tilted in thought
      lArmAngle = -0.9;  // Arm across waist
      rArmAngle = 1.6;   // Hand resting on chin
    } else if (this.state === 'level2') {
      // Focus Stance
      bodyOffset.y = 6;
      lLegAngle = 0.4; rLegAngle = -0.4;
      kneeL = 0.4; kneeR = 0.4;
      lArmAngle = -1.5; rArmAngle = 1.5;
      headAngle = Math.sin(t * 8) * 0.05;
    } else if (this.state === 'flex') {
      // Power Lesson Flex
      bodyOffset.y = -3;
      bodyOffset.angle = -0.05;
      headAngle = 0.12;
      lArmAngle = -0.8; rArmAngle = 0.8;
      lLegAngle = 0.2; rLegAngle = -0.2;
    }

    ctx.translate(bodyOffset.x, bodyOffset.y);
    ctx.rotate(bodyOffset.angle);

    // DRAW CHARACTER PARTS (Skeletal Layering)

    // 1. Back Arm
    this.drawArm(ctx, false, rArmAngle);

    // 2. Back Leg & Pant
    this.drawLeg(ctx, false, rLegAngle, kneeR);

    // 3. Front Leg & Pant
    this.drawLeg(ctx, true, lLegAngle, kneeL);

    // 4. Torso & Blue Suit Top + Chest Arc Core Emblem
    this.drawTorso(ctx);

    // 5. Head & Stylish Spiky Haircut & Facial Expression
    ctx.save();
    ctx.translate(0, -90);
    ctx.rotate(headAngle);
    this.drawHead(ctx);
    ctx.restore();

    // 6. Front Arm
    this.drawArm(ctx, true, lArmAngle);

    // If pointing state, draw glowing Teacher Pointer Stick extending from hand
    if (this.state === 'point') {
      ctx.save();
      ctx.translate(22, -82);
      ctx.rotate(rArmAngle);
      ctx.translate(0, 56);
      
      // Pointer Rod
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(80, -40);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Laser Tip
      ctx.beginPath();
      ctx.arc(80, -40, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#00f0ff';
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  // --- CHARACTER PART DRAWING METHODS ---

  // --- CHARACTER PART DRAWING METHODS ---

  drawTorso(ctx) {
    ctx.save();

    // Muscle-Fit Suit Torso (Perfectly sculpted to character's V-taper physique)
    ctx.beginPath();
    ctx.moveTo(-28, -90); // Broad Shoulder Left
    ctx.lineTo(28, -90);  // Broad Shoulder Right
    ctx.lineTo(31, -52);  // Sculpted Upper Chest Pectoral Expansion
    ctx.lineTo(15, -10);  // Tight Athletic Fitted Waist Right
    ctx.lineTo(-15, -10); // Tight Athletic Fitted Waist Left
    ctx.closePath();

    // Body-Conforming Suit Fabric Gradient
    const suitGrad = ctx.createLinearGradient(-28, -90, 28, -10);
    suitGrad.addColorStop(0, '#004ee6');
    suitGrad.addColorStop(0.35, '#0084ff');
    suitGrad.addColorStop(0.75, '#003db3');
    suitGrad.addColorStop(1, '#041229');
    ctx.fillStyle = suitGrad;
    ctx.fill();

    // Sharp Outer Suit Contour Line
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#04060c';
    ctx.stroke();

    // Sleek Tailored V-Collar & Jacket Lapel Trim
    ctx.beginPath();
    ctx.moveTo(-18, -90);
    ctx.lineTo(-6, -64);
    ctx.lineTo(0, -68);
    ctx.lineTo(6, -64);
    ctx.lineTo(18, -90);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#00f0ff';
    ctx.stroke();

    // Anatomical Suit Muscle Seams (Upper Pectorals & Latissimus Fit)
    // Left Pec Line
    ctx.beginPath();
    ctx.moveTo(-27, -86);
    ctx.quadraticCurveTo(-14, -72, 0, -68);
    // Right Pec Line
    ctx.moveTo(27, -86);
    ctx.quadraticCurveTo(14, -72, 0, -68);
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Sculpted Abdominal 6-Pack Suit Ribbing Lines (Tight Physique Fit)
    ctx.beginPath();
    ctx.moveTo(-11, -48); ctx.lineTo(11, -48);
    ctx.moveTo(-9, -33);  ctx.lineTo(9, -33);
    ctx.moveTo(-7, -20);  ctx.lineTo(7, -20);
    ctx.strokeStyle = 'rgba(4, 8, 18, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Fitted Side Lat Armor Stripes
    ctx.beginPath();
    ctx.moveTo(-29, -52); ctx.lineTo(-15, -10);
    ctx.moveTo(29, -52);  ctx.lineTo(15, -10);
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Fitted Waist Belt & Buckle
    ctx.beginPath();
    ctx.rect(-15, -12, 30, 7);
    ctx.fillStyle = '#0a0d14';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#00d2ff';
    ctx.stroke();

    // Belt Buckle Core Accent
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(-3.5, -11, 7, 5);

    // G.ONE Glowing Chest Core Emblem (Arc Reactor Style)
    ctx.save();
    ctx.translate(0, -56);

    const glowPulse = (Math.sin(this.stateTime * 4) * 0.2 + 0.9) * this.glowIntensity;
    
    // Outer Glow Ring
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 20 * glowPulse;

    // Metallic Outer Bezel
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#38bdf8';
    ctx.stroke();

    // Glowing Core Ring
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#00f0ff';
    ctx.stroke();

    // Inner Core Reactor Orb
    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#00e1ff';
    ctx.fill();

    // Center Flare
    ctx.beginPath();
    ctx.arc(0, 0, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.restore();
    ctx.restore();
  }

  drawHead(ctx) {
    ctx.save();

    // Handsome Sculpted V-Jaw & Face Base
    ctx.beginPath();
    ctx.moveTo(-18, -44);
    ctx.lineTo(18, -44);
    ctx.lineTo(19, -20);
    ctx.lineTo(7, 12);   // Sharp handsome chin
    ctx.lineTo(-7, 12);  // Chin base
    ctx.lineTo(-19, -20);
    ctx.closePath();

    const skinGrad = ctx.createLinearGradient(-15, -40, 15, 10);
    skinGrad.addColorStop(0, '#fde3d0');
    skinGrad.addColorStop(1, '#e5a880');
    ctx.fillStyle = skinGrad;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#080a10';
    ctx.stroke();

    // Subtle Jawline & Cheekbone Shading
    ctx.beginPath();
    ctx.moveTo(-18, -10);
    ctx.lineTo(-7, 10);
    ctx.lineTo(7, 10);
    ctx.lineTo(18, -10);
    ctx.strokeStyle = 'rgba(180, 100, 60, 0.18)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Ears
    ctx.fillStyle = '#e5a880';
    ctx.beginPath(); ctx.ellipse(-19.5, -22, 3.5, 6, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(19.5, -22, 3.5, 6, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // ROW 2 IMAGE 2 HAIRCUT (Spiky Faux-Hawk Crest Cut from Reference Image Grid!)
    ctx.save();

    // 1. Tapered Undercut Sides & Temple Fade
    ctx.beginPath();
    ctx.moveTo(-22, -34);
    ctx.lineTo(-21, -54);
    ctx.lineTo(-13, -62);
    ctx.lineTo(13, -62);
    ctx.lineTo(21, -54);
    ctx.lineTo(22, -34);
    ctx.fillStyle = '#141724'; // Tapered dark fade base
    ctx.fill();

    // 2. Row 2 Image 2 Spiky Faux-Hawk Silhouette (Center-Converging Spikes)
    ctx.beginPath();
    ctx.moveTo(-22, -42);                 // Left temple base
    ctx.lineTo(-28, -56); ctx.lineTo(-22, -62); // Left Spike 1 (Outer lower tuft)
    ctx.lineTo(-26, -74); ctx.lineTo(-16, -76); // Left Spike 2 (Mid crown spike)
    ctx.lineTo(-18, -92); ctx.lineTo(-8, -88);  // Left Spike 3 (High inner spike Leaning in)
    ctx.lineTo(0, -108);  ctx.lineTo(8, -88);   // CENTER APEX FAUX-HAWK PEAK! (Row 2 Image 2 Apex)
    ctx.lineTo(18, -92);  ctx.lineTo(16, -76);  // Right Spike 3 (High inner spike Leaning in)
    ctx.lineTo(26, -74);  ctx.lineTo(22, -62);  // Right Spike 2 (Mid crown spike)
    ctx.lineTo(28, -56);  ctx.lineTo(22, -42);  // Right Spike 1 (Outer lower tuft)
    
    // Front Hairline Fringe Tuft (Row 2 Image 2 Front Hairline)
    ctx.lineTo(16, -52);
    ctx.lineTo(6, -60);
    ctx.lineTo(0, -54);   // Center forehead front tuft
    ctx.lineTo(-6, -60);
    ctx.lineTo(-16, -52);
    ctx.closePath();

    const hairGrad = ctx.createLinearGradient(0, -108, 0, -42);
    hairGrad.addColorStop(0, '#2d374d'); // Slate-blue top crown highlight
    hairGrad.addColorStop(0.45, '#131622');
    hairGrad.addColorStop(1, '#06070b'); // Obsidian black base
    ctx.fillStyle = hairGrad;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#020305';
    ctx.stroke();

    // 3. Faux-Hawk Strand Texture Lines Converging to Center Apex (Matching Row 2 Image 2 Vector Style)
    ctx.beginPath();
    // Left Inner Strand line
    ctx.moveTo(-16, -74); ctx.lineTo(-4, -98);
    // Right Inner Strand line
    ctx.moveTo(16, -74);  ctx.lineTo(4, -98);
    // Center Spike Ridge line
    ctx.moveTo(0, -54);   ctx.lineTo(0, -106);
    ctx.strokeStyle = 'rgba(0, 210, 255, 0.65)'; // Cyber cyan highlight
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.beginPath();
    // Outer Spike Highlights
    ctx.moveTo(-24, -68); ctx.lineTo(-18, -82);
    ctx.moveTo(24, -68);  ctx.lineTo(18, -82);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'; // Crisp specular white highlights
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.restore(); // End Hair

    // FACIAL EXPRESSIONS & MANNERISMS (Handsome Gentlemanly Look)
    
    // Eyebrows (Sleek Dark Angled Brows)
    ctx.fillStyle = '#080a10';
    ctx.save();
    if (this.state === 'level2') {
      ctx.fillRect(-16, -38 + Math.sin(this.stateTime * 12) * 3, 12, 4);
      ctx.fillRect(4, -38 - Math.sin(this.stateTime * 12) * 3, 12, 4);
    } else if (this.state === 'goofy') {
      ctx.fillRect(-16, -44, 13, 5);
      ctx.fillRect(3, -44, 13, 5);
    } else {
      // Handsome Angled Sharp Eyebrows
      ctx.beginPath();
      ctx.moveTo(-17, -34); ctx.lineTo(-4, -37); ctx.lineTo(-4, -33); ctx.lineTo(-17, -30); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(17, -34); ctx.lineTo(4, -37); ctx.lineTo(4, -33); ctx.lineTo(17, -30); ctx.fill();
    }
    ctx.restore();

    // Eyes
    if (this.state === 'goofy') {
      const popScale = this.eyePopAmount || 1.3;
      
      // Left Eye
      ctx.save();
      ctx.translate(-9, -24);
      ctx.scale(popScale, popScale);
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#000'; ctx.stroke();
      ctx.beginPath(); ctx.arc(2, 0, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#0a0d14'; ctx.fill();
      ctx.restore();

      // Right Eye
      ctx.save();
      ctx.translate(9, -24);
      ctx.scale(popScale, popScale);
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#000'; ctx.stroke();
      ctx.beginPath(); ctx.arc(-2, 0, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#0a0d14'; ctx.fill();
      ctx.restore();

    } else if (this.isBlinking) {
      ctx.beginPath();
      ctx.moveTo(-15, -24); ctx.lineTo(-3, -24);
      ctx.moveTo(3, -24); ctx.lineTo(15, -24);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#101218';
      ctx.stroke();
    } else {
      // Handsome Anime/Comic Superhero Eyes
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#080a10';
      ctx.lineWidth = 2.5;

      // Left Eye
      ctx.beginPath();
      ctx.ellipse(-9, -24, 6.5, 7.5, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Right Eye
      ctx.beginPath();
      ctx.ellipse(9, -24, 6.5, 7.5, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Iris & Pupil (Royal Blue & Cyan Highlights)
      const lookOffset = this.state === 'run' ? 2 : 0;
      
      // Left Iris
      ctx.beginPath(); ctx.arc(-8 + lookOffset, -24, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#0066ff'; ctx.fill();
      ctx.beginPath(); ctx.arc(-8 + lookOffset, -24, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#04060a'; ctx.fill();
      ctx.beginPath(); ctx.arc(-9 + lookOffset, -26, 1, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();

      // Right Iris
      ctx.beginPath(); ctx.arc(10 + lookOffset, -24, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#0066ff'; ctx.fill();
      ctx.beginPath(); ctx.arc(10 + lookOffset, -24, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#04060a'; ctx.fill();
      ctx.beginPath(); ctx.arc(9 + lookOffset, -26, 1, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff'; ctx.fill();
    }

    // Nose
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(2.5, -15);
    ctx.lineTo(-1, -14);
    ctx.strokeStyle = '#c48963';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Mouth Expressions
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#080a10';
    ctx.fillStyle = '#941e28';

    if (this.state === 'goofy') {
      ctx.beginPath();
      ctx.ellipse(0, -8, 8, 12, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else if (this.state === 'level2') {
      ctx.beginPath();
      ctx.arc(0, -12, 10, 0.1, Math.PI - 0.1);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (this.state === 'run') {
      ctx.beginPath();
      ctx.moveTo(-8, -10); ctx.lineTo(8, -10);
      ctx.stroke();
    } else {
      // Handsome confident smirk
      ctx.beginPath();
      ctx.arc(-2, -14, 8, 0.2, Math.PI * 0.75);
      ctx.stroke();
    }

    ctx.restore();
  }

  drawLeg(ctx, isFront, angle, kneeBend) {
    ctx.save();
    ctx.translate(isFront ? -7 : 7, -10); // Hip joint
    ctx.rotate(angle);

    // STYLISH BLACK PANTS (Athletic Tailored Fit)
    // Thigh Segment
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.lineTo(10, 0);
    ctx.lineTo(8, 32);
    ctx.lineTo(-8, 32);
    ctx.closePath();

    // Rich Dark Pants Gradient (Obsidian / Matte Black)
    const pantGrad = ctx.createLinearGradient(-10, 0, 10, 32);
    if (isFront) {
      pantGrad.addColorStop(0, '#222633');
      pantGrad.addColorStop(0.5, '#141722');
      pantGrad.addColorStop(1, '#0b0d14');
    } else {
      pantGrad.addColorStop(0, '#161922');
      pantGrad.addColorStop(1, '#07080d');
    }
    ctx.fillStyle = pantGrad;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#04060a';
    ctx.stroke();

    // Stylish Side Racing Seam / Cyan Stripe on Black Pants
    ctx.beginPath();
    ctx.moveTo(isFront ? -9 : 9, 2);
    ctx.lineTo(isFront ? -7 : 7, 30);
    ctx.strokeStyle = '#00d2ff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Lower Leg / Shin (Below Knee)
    ctx.translate(0, 32);
    ctx.rotate(kneeBend);

    // Knee Armor Joint Guard
    ctx.beginPath();
    ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = '#1e2330';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#04060a';
    ctx.stroke();

    // Pants Shin Segment
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(8, 0);
    ctx.lineTo(6.5, 34);
    ctx.lineTo(-6.5, 34);
    ctx.closePath();

    ctx.fillStyle = pantGrad;
    ctx.fill();
    ctx.stroke();

    // Side Seam continuation down Shin
    ctx.beginPath();
    ctx.moveTo(isFront ? -7 : 7, 2);
    ctx.lineTo(isFront ? -5.5 : 5.5, 32);
    ctx.strokeStyle = '#00d2ff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // STYLISH HIGH-TOP COMBAT BOOTS
    ctx.save();
    ctx.translate(0, 34);
    
    // Boot Upper Collar
    ctx.fillRect(-7.5, 0, 15, 5);
    ctx.fillStyle = '#0a0d14';
    ctx.fill();

    // Boot Main Silhouette
    ctx.beginPath();
    ctx.moveTo(-7.5, 2);
    ctx.lineTo(14, 2);   // Toe direction
    ctx.lineTo(16, 12);  // Front sole tip
    ctx.lineTo(-8.5, 12); // Heel
    ctx.closePath();

    const bootGrad = ctx.createLinearGradient(-8, 0, 15, 12);
    bootGrad.addColorStop(0, '#1a1d26');
    bootGrad.addColorStop(0.6, '#0c0d12');
    bootGrad.addColorStop(1, '#020305');
    ctx.fillStyle = bootGrad;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#000000';
    ctx.stroke();

    // Glowing Cyber Sole Trim
    ctx.beginPath();
    ctx.moveTo(-8.5, 10);
    ctx.lineTo(16, 10);
    ctx.lineTo(16, 12);
    ctx.lineTo(-8.5, 12);
    ctx.closePath();
    ctx.fillStyle = '#00d2ff';
    ctx.fill();

    // Metallic Strap / Buckle Highlight
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-4, 4, 8, 3);

    ctx.restore(); // End Boot
    ctx.restore(); // End Leg
  }

  drawArm(ctx, isFront, angle) {
    ctx.save();
    ctx.translate(isFront ? -22 : 22, -82); // Shoulder joint
    ctx.rotate(angle);

    // FIT ATHLETIC SUIT ARM
    // Upper Arm
    ctx.beginPath();
    ctx.moveTo(-7.5, 0);
    ctx.lineTo(7.5, 0);
    ctx.lineTo(6.5, 30);
    ctx.lineTo(-6.5, 30);
    ctx.closePath();

    const sleeveGrad = ctx.createLinearGradient(-7, 0, 7, 30);
    sleeveGrad.addColorStop(0, '#00d2ff');
    sleeveGrad.addColorStop(0.5, '#0066ff');
    sleeveGrad.addColorStop(1, '#003b99');
    ctx.fillStyle = sleeveGrad;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#040710';
    ctx.stroke();

    // Elbow Guard Accent
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-7, 26, 14, 5);
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-7, 26, 14, 5);

    // Forearm & Gauntlet Glove
    ctx.translate(0, 30);
    ctx.beginPath();
    ctx.moveTo(-6.5, 0);
    ctx.lineTo(6.5, 0);
    ctx.lineTo(5.5, 26);
    ctx.lineTo(-5.5, 26);
    ctx.closePath();

    ctx.fillStyle = sleeveGrad;
    ctx.fill();
    ctx.stroke();

    // Cyan Gauntlet Wrist Cuff
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(-6, 20, 12, 4);

    // Hand / Glove / Fist
    ctx.translate(0, 26);
    ctx.beginPath();
    if (this.state === 'level2') {
      ctx.arc(0, 5, 8.5, 0, Math.PI * 2);
    } else {
      ctx.arc(0, 4.5, 6.5, 0, Math.PI * 2);
    }
    
    // Tech Glove (Skin Tone with Dark Backing)
    ctx.fillStyle = '#fde2ce';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#040710';
    ctx.stroke();

    ctx.restore();
  }

  // Draw funny slapstick puddle melt (Ref frame_050s.jpg)
  drawMeltedPuddle(ctx) {
    const f = this.meltFactor;
    ctx.save();

    // Blue suit melted liquid pool
    ctx.beginPath();
    ctx.ellipse(0, 0, 75 * f, 15 * f, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#0077ff';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#050a14';
    ctx.stroke();

    // Inner glowing puddle center
    ctx.beginPath();
    ctx.ellipse(0, 0, 45 * f, 9 * f, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#00f0ff';
    ctx.fill();

    // Floating Goofy Eyes on top of puddle
    ctx.save();
    ctx.translate(-15 * f, -6 * f);
    ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#000'; ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(15 * f, -6 * f);
    ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#000'; ctx.fill();
    ctx.restore();

    // Hair floating at edge of puddle
    ctx.beginPath();
    ctx.moveTo(-45 * f, -2 * f);
    ctx.lineTo(-65 * f, -15 * f);
    ctx.lineTo(-50 * f, -5 * f);
    ctx.lineTo(-68 * f, -8 * f);
    ctx.lineTo(-38 * f, 0);
    ctx.fillStyle = '#151722';
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }
}

window.Character = Character;

