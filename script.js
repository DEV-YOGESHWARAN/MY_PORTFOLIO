/* ==========================================================================
   YOGESHWARAN S — 3D ANIMATED PORTFOLIO ENGINE
   Pure 3D Perspective Canvas | 3D CSS Tilt | Web Audio Synth | Command Deck
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initSoundSystem();
  initSpatialBackground3D();
  initMiniCube3D();
  init3DTiltCards();
  initCardFlipper();
  initRoleSwitcher();
  initSkillFilters();
  initDeckTabs();
  initPipelineRunner();
  initNetworkDiagnostics();
  initInteractiveShell();
  initModals();
  initCommandPalette();
  initScrollEffects();
  initCursorGlow();
  initMobileMenu();
  initLiveClock();
  initContactForm();
});

/* ==========================================================================
   1. WEB AUDIO SYNTHESIZER & AMBIENT SPACE DRONE
   ========================================================================== */
const AudioEngine = {
  ctx: null,
  sfxEnabled: true,
  ambientActive: false,
  ambientNodes: null,

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  },

  play(type) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'hover') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1050, now);
      osc.frequency.exponentialRampToValueAtTime(1350, now + 0.03);
      gain.gain.setValueAtTime(0.018, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    } else if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.055);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'switch') {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(500, now);
      filter.frequency.exponentialRampToValueAtTime(2600, now + 0.14);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } else if (type === 'key') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400 + Math.random() * 260, now);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.025);
    } else if (type === 'ping') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, now);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'success') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.065);
        gain.gain.setValueAtTime(0.07, now + i * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.065);
        osc.stop(now + i * 0.065 + 0.28);
      });
    }
  },

  toggleAmbient() {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (this.ambientActive && this.ambientNodes) {
      const now = ctx.currentTime;
      this.ambientNodes.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      setTimeout(() => {
        if (this.ambientNodes) {
          this.ambientNodes.osc1.stop();
          this.ambientNodes.osc2.stop();
          this.ambientNodes = null;
        }
      }, 420);
      this.ambientActive = false;
      return false;
    }

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const master = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(65.41, now); // C2
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(98.0, now); // G2

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(280, now);

    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.035, now + 0.8);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(master);
    master.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);

    this.ambientNodes = { osc1, osc2, master };
    this.ambientActive = true;
    return true;
  }
};

function initSoundSystem() {
  const sfxBtn = document.getElementById('soundToggleBtn');
  const ambientBtn = document.getElementById('ambientToggleBtn');
  const soundIcon = document.getElementById('soundIcon');

  // Unlock AudioContext on first user gesture
  const unlock = () => {
    AudioEngine.ensureContext();
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
  };
  window.addEventListener('pointerdown', unlock);
  window.addEventListener('keydown', unlock);

  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      AudioEngine.sfxEnabled = !AudioEngine.sfxEnabled;
      sfxBtn.classList.toggle('active', AudioEngine.sfxEnabled);
      soundIcon.className = AudioEngine.sfxEnabled
        ? 'fa-solid fa-volume-high'
        : 'fa-solid fa-volume-xmark';
      if (AudioEngine.sfxEnabled) AudioEngine.play('success');
      showToast(AudioEngine.sfxEnabled ? 'Interactive Sound FX On' : 'Sound FX Muted');
    });
  }

  if (ambientBtn) {
    ambientBtn.addEventListener('click', () => {
      const active = AudioEngine.toggleAmbient();
      ambientBtn.classList.toggle('active', active);
      showToast(active ? 'Ambient Spatial Synth On' : 'Ambient Synth Off');
    });
  }

  document.querySelectorAll('[data-sfx]').forEach(el => {
    const sfx = el.getAttribute('data-sfx');
    if (sfx === 'hover') {
      el.addEventListener('mouseenter', () => AudioEngine.play('hover'));
    } else {
      el.addEventListener('click', () => AudioEngine.play(sfx));
    }
  });
}

/* ==========================================================================
   2. 3D SPATIAL NETWORK & CLOUD TOPOLOGY CANVAS
   ========================================================================== */
const roleAccentRGB = {
  devops: '56, 189, 248',
  aws: '245, 158, 11',
  cloud: '96, 165, 250',
  network: '167, 139, 250'
};
let activeRoleKey = 'devops';

function initSpatialBackground3D() {
  const canvas = document.getElementById('spatialCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener('mousemove', e => {
    mouseX = (e.clientX / w - 0.5) * 2;
    mouseY = (e.clientY / h - 0.5) * 2;
  });

  // Create 3D nodes distributed in space
  const nodeCount = 68;
  const nodes = [];
  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 900,
      z: Math.random() * 900 - 450,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      vz: (Math.random() - 0.5) * 0.35
    });
  }

  let angleY = 0;
  let angleX = 0;

  function render() {
    ctx.clearRect(0, 0, w, h);

    const rgb = roleAccentRGB[activeRoleKey] || roleAccentRGB.devops;
    angleY += 0.0014 + mouseX * 0.002;
    angleX += (mouseY * 0.25 - angleX) * 0.03;

    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);

    const focal = 620;
    const projected = [];

    for (let i = 0; i < nodeCount; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      n.z += n.vz;

      if (Math.abs(n.x) > 700) n.vx *= -1;
      if (Math.abs(n.y) > 450) n.vy *= -1;
      if (Math.abs(n.z) > 450) n.vz *= -1;

      // 3D rotation around Y and X
      const rx = n.x * cosY - n.z * sinY;
      const rz1 = n.z * cosY + n.x * sinY;
      const ry = n.y * cosX - rz1 * sinX;
      const rz = rz1 * cosX + n.y * sinX + 650;

      if (rz > 40) {
        const scale = focal / rz;
        projected.push({
          sx: w / 2 + rx * scale,
          sy: h / 2 + ry * scale,
          scale,
          depth: rz
        });
      }
    }

    // Draw 3D connections
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        const dx = a.sx - b.sx;
        const dy = a.sy - b.sy;
        const dist = Math.hypot(dx, dy);
        if (dist < 155) {
          const alpha = (1 - dist / 155) * 0.22;
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }
    }

    // Draw 3D particles
    for (let i = 0; i < projected.length; i++) {
      const p = projected[i];
      const r = Math.max(1.2, 3.2 * p.scale);
      const alpha = Math.min(0.85, p.scale * 0.75);
      ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  render();
}

/* ==========================================================================
   3. MINI 3D WIREFRAME CUBE INSIDE HERO CARD
   ========================================================================== */
function initMiniCube3D() {
  const canvas = document.getElementById('cube3dCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  const vertices = [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1],  [1, -1, 1],  [1, 1, 1],  [-1, 1, 1]
  ];
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];
  const innerOcta = [
    [0, -0.65, 0], [0, 0.65, 0], [-0.65, 0, 0], [0.65, 0, 0], [0, 0, -0.65], [0, 0, 0.65]
  ];
  const octaEdges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2]
  ];

  let ax = 0.4;
  let ay = 0.6;
  let speedBoost = 1;

  canvas.parentElement.addEventListener('mouseenter', () => { speedBoost = 2.4; });
  canvas.parentElement.addEventListener('mouseleave', () => { speedBoost = 1; });

  function project(pt, size) {
    const [x, y, z] = pt;
    const cosX = Math.cos(ax), sinX = Math.sin(ax);
    const cosY = Math.cos(ay), sinY = Math.sin(ay);

    const rx = x * cosY - z * sinY;
    const rz1 = z * cosY + x * sinY;
    const ry = y * cosX - rz1 * sinX;
    const rz = rz1 * cosX + y * sinX + 3.6;

    const factor = size / rz;
    return [w / 2 + rx * factor, h / 2 + ry * factor];
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const rgb = roleAccentRGB[activeRoleKey] || roleAccentRGB.devops;

    ax += 0.008 * speedBoost;
    ay += 0.013 * speedBoost;

    // Outer cube
    ctx.strokeStyle = `rgba(${rgb}, 0.85)`;
    ctx.lineWidth = 1.6;
    const pCube = vertices.map(v => project(v, 130));
    edges.forEach(([i, j]) => {
      ctx.beginPath();
      ctx.moveTo(pCube[i][0], pCube[i][1]);
      ctx.lineTo(pCube[j][0], pCube[j][1]);
      ctx.stroke();
    });

    // Inner octahedron core
    ctx.strokeStyle = `rgba(255, 255, 255, 0.75)`;
    ctx.lineWidth = 1.2;
    const pOcta = innerOcta.map(v => project(v, 130));
    octaEdges.forEach(([i, j]) => {
      ctx.beginPath();
      ctx.moveTo(pOcta[i][0], pOcta[i][1]);
      ctx.lineTo(pOcta[j][0], pOcta[j][1]);
      ctx.stroke();
    });

    // Glowing vertices
    ctx.fillStyle = `rgb(${rgb})`;
    pCube.forEach(([px, py]) => {
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  draw();
}

/* ==========================================================================
   4. CSS 3D PERSPECTIVE TILT & HOLOGRAPHIC GLARE
   ========================================================================== */
function init3DTiltCards() {
  const cards = document.querySelectorAll('.tilt-card, .card-3d-scene');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;

      const rotateY = ((x / rect.width) - 0.5) * 14;
      const rotateX = ((y / rect.height) - 0.5) * -14;

      if (card.classList.contains('card-3d-scene')) {
        const flipper = document.getElementById('heroCardFlipper');
        const baseFlip = flipper.classList.contains('is-flipped') ? 180 : 0;
        flipper.style.transform = `rotateY(${baseFlip + rotateY}deg) rotateX(${rotateX}deg)`;
        card.querySelectorAll('.card-glare').forEach(g => {
          g.style.setProperty('--mx', `${px}%`);
          g.style.setProperty('--my', `${py}%`);
        });
      } else {
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        card.style.setProperty('--mx', `${px}%`);
        card.style.setProperty('--my', `${py}%`);
      }
    });

    card.addEventListener('mouseleave', () => {
      if (card.classList.contains('card-3d-scene')) {
        const flipper = document.getElementById('heroCardFlipper');
        const baseFlip = flipper.classList.contains('is-flipped') ? 180 : 0;
        flipper.style.transform = `rotateY(${baseFlip}deg) rotateX(0deg)`;
      } else {
        card.style.transform = '';
      }
    });
  });
}

function initCardFlipper() {
  const flipper = document.getElementById('heroCardFlipper');
  const toBack = document.getElementById('flipToBackBtn');
  const toFront = document.getElementById('flipToFrontBtn');

  if (toBack && flipper) {
    toBack.addEventListener('click', () => {
      flipper.classList.add('is-flipped');
      flipper.style.transform = 'rotateY(180deg)';
    });
  }
  if (toFront && flipper) {
    toFront.addEventListener('click', () => {
      flipper.classList.remove('is-flipped');
      flipper.style.transform = 'rotateY(0deg)';
    });
  }
}

/* ==========================================================================
   5. ROLE SWITCHER & TYPEWRITER
   ========================================================================== */
const ROLE_DATA = {
  devops: {
    brand: '.devops',
    status: 'Open to Junior DevOps Engineer, Cloud & Network Roles',
    cubeLabel: 'DEVOPS AUTOMATION',
    holoRole: 'Junior DevOps & Automation Engineer',
    typewriter: [
      'Junior DevOps Engineer',
      'Bash Shell Automation',
      'Linux System Administration',
      'Git & GitHub Workflows'
    ],
    summary: 'Computer Science & Engineering graduate (<strong>B.E., 7.85 CGPA</strong>) with a strong foundation in <strong>IT infrastructure &amp; Cloud computing</strong>, <strong>Git &amp; GitHub workflows</strong>, and <strong>Bash &amp; Python scripting</strong>.'
  },
  aws: {
    brand: '.aws',
    status: 'Available for AWS Cloud Engineer Roles',
    cubeLabel: 'AWS EC2 • EBS • S3',
    holoRole: 'AWS Cloud Engineer (Certified)',
    typewriter: [
      'AWS Cloud Engineer',
      'AWS Cloud Practitioner',
      'EC2 & EBS Snapshot Recovery',
      'S3 Storage & IAM Security'
    ],
    summary: 'Udemy Certified <strong>AWS Cloud Practitioner</strong> with hands-on experience launching <strong>EC2 instances</strong>, provisioning and mounting <strong>EBS volumes</strong>, executing snapshot backups, and working with <strong>S3 & IAM</strong>.'
  },
  cloud: {
    brand: '.cloud',
    status: 'Available for Cloud Computing Roles',
    cubeLabel: 'CLOUD INFRASTRUCTURE',
    holoRole: 'Cloud Computing Specialist',
    typewriter: [
      'Cloud Computing Engineer',
      'Persistent Cloud Storage',
      'Snapshot Backup & Restore',
      'Multi-User Linux Cloud Nodes'
    ],
    summary: 'Focused on resilient <strong>cloud computing fundamentals</strong>, <strong>ext4 volume mounting</strong>, point-in-time snapshot recovery, role-based access control, and reliable server operations.'
  },
  network: {
    brand: '.netops',
    status: 'Available for Network Troubleshooting Roles',
    cubeLabel: 'NETWORK DIAGNOSTICS',
    holoRole: 'Network Troubleshooting Specialist',
    typewriter: [
      'Network Troubleshooting Engineer',
      'TCP/IP & Socket Diagnostics',
      'ping • traceroute • ss • netstat',
      'Secure SSH Server Login'
    ],
    summary: 'Hands-on troubleshooting experience from my Linux internship at <strong>QSpiders</strong> using <code>ip</code>, <code>ping</code>, <code>netstat</code>, <code>ss</code>, <code>traceroute</code>, <code>nslookup</code>, and secure <strong>SSH</strong> server access.'
  }
};

let twTimer = null;

function initRoleSwitcher() {
  document.querySelectorAll('.role-tab').forEach(btn => {
    btn.addEventListener('click', () => switchRole(btn.getAttribute('data-role')));
  });

  document.querySelectorAll('.role-3d-card').forEach(card => {
    card.addEventListener('click', () => {
      const role = card.getAttribute('data-select-role');
      AudioEngine.play('switch');
      switchRole(role);
      showToast(`Switched theme & focus to ${ROLE_DATA[role].holoRole}`);
    });
  });

  switchRole('devops', true);
}

function switchRole(roleKey, silent = false) {
  const cfg = ROLE_DATA[roleKey];
  if (!cfg) return;
  activeRoleKey = roleKey;
  document.documentElement.setAttribute('data-role', roleKey);

  document.querySelectorAll('.role-tab').forEach(t => {
    t.classList.toggle('active', t.getAttribute('data-role') === roleKey);
  });

  const setTxt = (id, val, html = false) => {
    const el = document.getElementById(id);
    if (el) el[html ? 'innerHTML' : 'textContent'] = val;
  };

  setTxt('brandAccent', cfg.brand);
  setTxt('roleStatusText', cfg.status);
  setTxt('cubeLabel', cfg.cubeLabel);
  setTxt('holoRoleLabel', cfg.holoRole);
  setTxt('heroSummary', cfg.summary, true);

  startTypewriter(cfg.typewriter);
  if (!silent) {
    const roleSelect = document.getElementById('cRole');
    if (roleSelect) {
      const idxMap = { devops: 0, aws: 1, cloud: 2, network: 3 };
      roleSelect.selectedIndex = idxMap[roleKey] || 0;
    }
  }
}

function startTypewriter(words) {
  if (twTimer) clearTimeout(twTimer);
  const el = document.getElementById('typewriterText');
  if (!el) return;

  let wIdx = 0;
  let cIdx = 0;
  let deleting = false;

  function step() {
    const word = words[wIdx];
    el.textContent = deleting ? word.slice(0, --cIdx) : word.slice(0, ++cIdx);

    let delay = deleting ? 36 : 68;
    if (!deleting && cIdx === word.length) {
      deleting = true;
      delay = 1750;
    } else if (deleting && cIdx === 0) {
      deleting = false;
      wIdx = (wIdx + 1) % words.length;
      delay = 320;
    }
    twTimer = setTimeout(step, delay);
  }
  step();
}

/* ==========================================================================
   6. SKILL FILTERING
   ========================================================================== */
function initSkillFilters() {
  const pills = document.querySelectorAll('#skillFilterBar .filter-pill');
  const cards = document.querySelectorAll('#skillsGrid .skill-3d-card');

  pills.forEach(p => {
    p.addEventListener('click', () => {
      pills.forEach(x => x.classList.remove('active'));
      p.classList.add('active');
      const filter = p.getAttribute('data-filter');

      cards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-cat') === filter;
        card.style.display = match ? 'flex' : 'none';
      });
    });
  });
}

/* ==========================================================================
   7. COMMAND DECK: TABS, CI/CD PIPELINE, NETWORK RADAR, LINUX SHELL
   ========================================================================== */
function initDeckTabs() {
  const tabs = document.querySelectorAll('.deck-tab');
  const panels = document.querySelectorAll('.deck-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`panel-${target}`).classList.add('active');
    });
  });
}

/* CI/CD Pipeline Runner */
let pipelineBusy = false;

function initPipelineRunner() {
  const runBtn = document.getElementById('runPipelineBtn');
  const resetBtn = document.getElementById('resetPipelineBtn');
  if (runBtn) runBtn.addEventListener('click', runPipeline);
  if (resetBtn) resetBtn.addEventListener('click', resetPipeline);
}

function runPipeline() {
  if (pipelineBusy) return;
  pipelineBusy = true;
  const consoleEl = document.getElementById('pipelineConsole');
  consoleEl.innerHTML = '';

  const stages = [
    { id: 1, text: '[git] Checked out branch main (commit verified, README up to date).' },
    { id: 2, text: '[bash] Verified backup & user-creation scripts (variables, conditionals, loops OK).' },
    { id: 3, text: '[linux] Audited /shared/project permissions (chmod 770, chown root:devteam OK).' },
    { id: 4, text: '[aws] Verified EC2 instance + attached EBS snapshot recovery state.' },
    { id: 5, text: '[done] All 5 stages passed cleanly. Infrastructure ready.' }
  ];

  let idx = 0;
  function next() {
    if (idx >= stages.length) {
      pipelineBusy = false;
      AudioEngine.play('success');
      showToast('Pipeline execution complete');
      return;
    }

    const s = stages[idx];
    const node = document.getElementById(`pStage${s.id}`);
    const line = document.getElementById(`pLine${s.id - 1}`);

    if (line) line.style.width = '100%';
    node.classList.add('running');
    node.querySelector('small').textContent = 'Running...';
    AudioEngine.play('key');

    setTimeout(() => {
      node.classList.remove('running');
      node.classList.add('done');
      node.querySelector('small').textContent = 'Passed';

      const div = document.createElement('div');
      div.className = idx === stages.length - 1 ? 'c-line ok' : 'c-line accent';
      div.textContent = s.text;
      consoleEl.appendChild(div);
      consoleEl.scrollTop = consoleEl.scrollHeight;

      idx++;
      setTimeout(next, 380);
    }, 450);
  }
  next();
}

function resetPipeline() {
  if (pipelineBusy) return;
  for (let i = 1; i <= 5; i++) {
    const node = document.getElementById(`pStage${i}`);
    if (node) {
      node.classList.remove('running', 'done');
      node.querySelector('small').textContent = 'Idle';
    }
    const line = document.getElementById(`pLine${i}`);
    if (line) line.style.width = '0%';
  }
  document.getElementById('pipelineConsole').innerHTML =
    '<div class="c-line muted">[runner@yogesh-ci]$ Reset complete. Click "Run Pipeline" to start.</div>';
}

/* Network Diagnostics + Live Waveform Canvas */
let netWaveformSpike = 0;

function initNetworkDiagnostics() {
  let host = '192.168.1.1';
  let baseRtt = 2.4;

  document.querySelectorAll('.target-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.target-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      host = btn.getAttribute('data-host');
      baseRtt = parseFloat(btn.getAttribute('data-rtt'));
    });
  });

  const netConsole = document.getElementById('netConsole');
  const appendLog = (txt, cls = 'c-line') => {
    const d = document.createElement('div');
    d.className = cls;
    d.textContent = txt;
    netConsole.appendChild(d);
    netConsole.scrollTop = netConsole.scrollHeight;
  };

  document.getElementById('pingBtn').addEventListener('click', () => {
    appendLog(`$ ping -c 4 ${host}`, 'c-line accent');
    let seq = 1;
    const t = setInterval(() => {
      if (seq > 4) {
        clearInterval(t);
        appendLog(`4 packets transmitted, 4 received, 0% packet loss`, 'c-line ok');
        return;
      }
      const rtt = (baseRtt + (Math.random() * 1.4 - 0.5)).toFixed(2);
      netWaveformSpike = 1;
      AudioEngine.play('ping');
      appendLog(`64 bytes from ${host}: icmp_seq=${seq} ttl=64 time=${rtt} ms`, 'c-line ok');
      seq++;
    }, 340);
  });

  document.getElementById('traceBtn').addEventListener('click', () => {
    appendLog(`$ traceroute ${host}`, 'c-line accent');
    const hops = [
      ` 1  192.168.1.1  1.8 ms  1.9 ms`,
      ` 2  10.42.0.1    4.6 ms  4.4 ms`,
      ` 3  ${host}      ${baseRtt} ms  ${(baseRtt + 0.3).toFixed(1)} ms`
    ];
    hops.forEach((h, i) => {
      setTimeout(() => {
        netWaveformSpike = 0.8;
        AudioEngine.play('key');
        appendLog(h);
      }, i * 280);
    });
  });

  document.getElementById('ssBtn').addEventListener('click', () => {
    appendLog(`$ ss -tuln`, 'c-line accent');
    [
      'Netid  State   Local Address:Port   Peer Address:Port',
      'tcp    LISTEN  0.0.0.0:22           0.0.0.0:*  (sshd)',
      'tcp    LISTEN  0.0.0.0:80           0.0.0.0:*  (http)',
      'tcp    LISTEN  0.0.0.0:443          0.0.0.0:*  (https)'
    ].forEach(line => appendLog(line, 'c-line ok'));
    netWaveformSpike = 0.9;
    AudioEngine.play('success');
  });

  // Live latency waveform animation
  const canvas = document.getElementById('latencyCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let phase = 0;
    function drawWave() {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);
      const rgb = roleAccentRGB[activeRoleKey] || roleAccentRGB.devops;

      ctx.strokeStyle = `rgba(${rgb}, 0.9)`;
      ctx.lineWidth = 2;
      ctx.beginPath();

      for (let x = 0; x < cw; x += 4) {
        const amp = 6 + netWaveformSpike * 24;
        const y = ch / 2 + Math.sin(x * 0.045 + phase) * amp * Math.sin(x / cw * Math.PI);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += 0.14;
      netWaveformSpike *= 0.94;
      requestAnimationFrame(drawWave);
    }
    drawWave();
  }
}

/* Interactive Linux Shell */
const SHELL_MAP = {
  help: `Commands: help, whoami, skills, projects, exp, certs, contact, role <devops|aws|cloud|network>, clear`,
  whoami: `Yogeshwaran S — B.E. CSE (7.85 CGPA, Anna University)\nRoles: Junior DevOps Engineer | AWS Cloud Engineer | Cloud Computing | Network Troubleshooting`,
  skills: `Linux: useradd, usermod, groupadd, passwd, chmod, chown, chgrp, tar, gzip, zip, top, ps, df, free, systemctl\nGit/GitHub: clone, branching, commit, push/pull, merge, pull requests\nAWS: EC2, EBS (volumes & snapshots), S3, IAM\nScripting & Code: Basic Bash scripting, basic Python programming & scripting\nSQL: Queries, joins & aggregate functions for database reporting`,
  projects: `1. Linux User, Group & Permission Management Lab\n2. LifeLink — Cloud-Based Blood Bank Management System (AWS + Database)\n3. Bash Shell Scripting — User & Backup Automation\n4. AWS EC2 with EBS Volume & Snapshot`,
  exp: `• Linux Intern — QSpiders (Aug – Oct 2026)\n• Technical Intern — VEI Technologies (Jun – Jul 2025)\n• Database Management Intern — Padaippu Pvt Ltd (Jun – Jul 2024)`,
  certs: `• AWS Cloud Practitioner (Udemy)\n• SQL Database (Udemy)\n• Prompt Engineering (Udemy)`,
  contact: `Email: yogeshnarash@gmail.com | Phone: +91 93456 00782\nGitHub: github.com/DEV-YOGESHWARAN | LinkedIn: linkedin.com/in/yogeshwaran-s`
};

function initInteractiveShell() {
  const input = document.getElementById('shellInput');
  const historyBox = document.getElementById('shellHistory');
  const screen = document.getElementById('shellScreen');
  if (!input) return;

  const history = [];
  let hIdx = -1;

  document.querySelectorAll('.quick-cmd').forEach(btn => {
    btn.addEventListener('click', () => runShell(btn.getAttribute('data-cmd')));
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const cmd = input.value.trim();
      if (!cmd) return;
      history.push(cmd);
      hIdx = history.length;
      runShell(cmd);
      input.value = '';
    } else if (e.key === 'ArrowUp' && hIdx > 0) {
      input.value = history[--hIdx];
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      input.value = hIdx < history.length - 1 ? history[++hIdx] : '';
      if (hIdx >= history.length) hIdx = history.length;
      e.preventDefault();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.value.toLowerCase();
      const match = Object.keys(SHELL_MAP).concat(['clear', 'role aws', 'role devops', 'role cloud', 'role network']).find(c => c.startsWith(val));
      if (match) input.value = match;
    }
  });

  function runShell(raw) {
    AudioEngine.play('key');
    const cmd = raw.toLowerCase().trim();
    if (cmd === 'clear') {
      historyBox.innerHTML = '';
      return;
    }

    let reply = '';
    if (cmd.startsWith('role ')) {
      const r = cmd.replace('role ', '').trim();
      if (ROLE_DATA[r]) {
        switchRole(r);
        AudioEngine.play('switch');
        reply = `Switched 3D portfolio theme to ${ROLE_DATA[r].holoRole}.`;
      } else {
        reply = `Invalid role. Try: devops, aws, cloud, network.`;
      }
    } else if (SHELL_MAP[cmd]) {
      reply = SHELL_MAP[cmd];
    } else {
      reply = `bash: ${raw}: command not found. Type 'help'.`;
    }

    const entry = document.createElement('div');
    entry.innerHTML = `<div class="c-line"><span class="prompt-user">visitor@yogesh:~$</span> ${escapeHtml(raw)}</div><div class="shell-reply">${escapeHtml(reply)}</div>`;
    historyBox.appendChild(entry);
    screen.scrollTop = screen.scrollHeight;
  }
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

/* ==========================================================================
   8. MODALS & CTRL+K COMMAND PALETTE
   ========================================================================== */
function initModals() {
  document.querySelectorAll('[data-modal]').forEach(el => {
    el.addEventListener('click', () => openModalById(el.getAttribute('data-modal')));
  });

  const openRes = () => openModalById('resumeModal');
  document.getElementById('openResumeBtn')?.addEventListener('click', openRes);
  document.getElementById('heroResumeBtn')?.addEventListener('click', openRes);

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-backdrop').classList.remove('open');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(bg => {
    bg.addEventListener('click', e => {
      if (e.target === bg) bg.classList.remove('open');
    });
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
    }
  });
}

function openModalById(id) {
  AudioEngine.play('click');
  document.getElementById(id)?.classList.add('open');
}

function initCommandPalette() {
  const modal = document.getElementById('cmdPaletteModal');
  const input = document.getElementById('cmdPaletteInput');
  const results = document.getElementById('cmdResults');
  const openBtn = document.getElementById('openCmdPaletteBtn');

  const actions = [
    { icon: 'fa-infinity', label: 'Switch Role: Junior DevOps Engineer', hint: 'Role Theme', run: () => switchRole('devops') },
    { icon: 'fa-brands fa-aws', label: 'Switch Role: AWS Cloud Engineer', hint: 'Role Theme', run: () => switchRole('aws') },
    { icon: 'fa-cloud', label: 'Switch Role: Cloud Computing', hint: 'Role Theme', run: () => switchRole('cloud') },
    { icon: 'fa-network-wired', label: 'Switch Role: Network Troubleshooting', hint: 'Role Theme', run: () => switchRole('network') },
    { icon: 'fa-terminal', label: 'Jump to Interactive Command Deck', hint: '#command-deck', run: () => location.hash = '#command-deck' },
    { icon: 'fa-folder-tree', label: 'Jump to Projects', hint: '#projects', run: () => location.hash = '#projects' },
    { icon: 'fa-briefcase', label: 'Jump to Internships & Education', hint: '#experience', run: () => location.hash = '#experience' },
    { icon: 'fa-file-lines', label: 'Open Printable Resume / Save PDF', hint: 'Resume', run: () => openModalById('resumeModal') },
    { icon: 'fa-copy', label: 'Copy Email (yogeshnarash@gmail.com)', hint: 'Clipboard', run: () => copyContactEmail() }
  ];

  function renderList(filter = '') {
    results.innerHTML = '';
    actions
      .filter(a => a.label.toLowerCase().includes(filter.toLowerCase()))
      .forEach(a => {
        const div = document.createElement('div');
        div.className = 'cmd-item';
        div.innerHTML = `<span><i class="fa-solid ${a.icon}"></i> ${a.label}</span><small>${a.hint}</small>`;
        div.addEventListener('click', () => {
          AudioEngine.play('switch');
          a.run();
          modal.classList.remove('open');
        });
        results.appendChild(div);
      });
  }

  const openPalette = () => {
    AudioEngine.play('click');
    modal.classList.add('open');
    input.value = '';
    renderList();
    setTimeout(() => input.focus(), 40);
  };

  openBtn?.addEventListener('click', openPalette);
  input?.addEventListener('input', e => renderList(e.target.value));

  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('open')) modal.classList.remove('open');
      else openPalette();
    }
  });
}

/* ==========================================================================
   9. SCROLL EFFECTS, CURSOR GLOW, CLOCK, MOBILE MENU & CONTACT
   ========================================================================== */
function initScrollEffects() {
  const progress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && max > 0) {
      progress.style.width = `${(window.scrollY / max) * 100}%`;
    }

    let current = 'hero';
    sections.forEach(sec => {
      if (window.scrollY + 140 >= sec.offsetTop) current = sec.id;
    });
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
}

function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;
  window.addEventListener('mousemove', e => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

function initMobileMenu() {
  const btn = document.getElementById('hamburgerBtn');
  const menu = document.getElementById('navMenu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => menu.classList.toggle('active'));
  menu.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => menu.classList.remove('active')));
}

function initLiveClock() {
  const el = document.getElementById('liveSystemClock');
  if (!el) return;
  const tick = () => {
    el.textContent = `SYS TIME: ${new Date().toLocaleTimeString('en-GB')}`;
  };
  tick();
  setInterval(tick, 1000);
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const role = document.getElementById('cRole').value;
    const msg = document.getElementById('cMsg').value.trim();

    AudioEngine.play('success');
    showToast('Opening email client...');

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${role} — ${name}`);
    const body = encodeURIComponent(`Hi Yogeshwaran,\n\nName: ${name}\nEmail: ${email}\nRole: ${role}\n\nMessage:\n${msg}`);
    form.reset();
    setTimeout(() => {
      window.location.href = `mailto:yogeshnarash@gmail.com?cc=yogeshwaran.a2924@gmail.com&subject=${subject}&body=${body}`;
    }, 650);
  });
}

function copyContactEmail() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText('yogeshnarash@gmail.com');
  }
  AudioEngine.play('success');
  showToast('Copied yogeshnarash@gmail.com');
}

function showToast(msg) {
  const banner = document.getElementById('toastBanner');
  const text = document.getElementById('toastText');
  if (!banner || !text) return;
  text.textContent = msg;
  banner.classList.add('show');
  setTimeout(() => banner.classList.remove('show'), 2800);
}
