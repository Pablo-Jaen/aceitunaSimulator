// ===========================================
// LA SOLANA - Juego 2D incremental
// ===========================================
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = (a, b) => Math.random() * (b - a) + a;
  const choice = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fmt = (n) => Math.floor(n).toLocaleString('es-ES');
  function randInt(a, b) { return Math.floor(rand(a, b + 1)); }
  function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }
  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    $(id).classList.add('active');
  }

  const CAMPAIGNS = [
    {
      name: 'Campaña 1 · El primer día',
      goalKg: 120, pricePerKg: 0.55, days: 6,
      intro: [
        { speaker: 'Jesús', portrait: '👴', text: 'Pues ya estamos en La Solana. Esta finca es humilde, pero da buen aceite y buen jornal.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Tú tira con tu vara. Pablo y Adrián, cuando puedan, te echan una mano. Aquí se ayuda el que puede.' },
        { speaker: 'Pablo', portrait: '🧑', text: '¡Vamos primo! Yo voy a mano, pero tengo más arte que Iniesta en el 116. ¡A por la aceituna!' },
        { speaker: 'Adrián', portrait: '🧔', text: 'Yo también voy a mano. Menos charla y más aceituna, que esto no se recoge solo.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Para empezar, con <span class="hl">120 kilos</span> vamos bien. Al tajo.' }
      ],
      outro: [
        { speaker: 'Jesús', portrait: '👴', text: '¡Muy bien, muchacho! Para ser el primero no ha estado nada mal. Se nota que le echas ganas.' },
        { speaker: 'Pablo', portrait: '🧑', text: '¡Qué máquina! Esto es como marcar en el descuento. ¡Viva el fútbol y viva La Solana!' },
        { speaker: 'Jesús', portrait: '👴', text: 'Cobra lo tuyo, que te lo has ganado. Y descansa, que mañana hay más.' }
      ]
    },
    {
      name: 'Campaña 2 · Cogiendo el ritmo',
      goalKg: 260, pricePerKg: 0.60, days: 7,
      intro: [
        { speaker: 'Adrián', portrait: '🧔', text: 'Esta campaña hay más aceituna. Si te compras algo mejor en el pueblo, te va a ahorrar la espalda.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Eso. <span class="hl">260 kilos</span> para esta campaña. Con calma y buena letra.' },
        { speaker: 'Pablo', portrait: '🧑', text: 'Yo hoy vengo motivado. Anoche echó el Madrid y ya con eso recojo hasta piedras. Bueno... casi.' }
      ],
      outro: [
        { speaker: 'Jesús', portrait: '👴', text: 'Míralo... ya te mueves por la finca como si llevaras aquí toda la vida.' },
        { speaker: 'Adrián', portrait: '🧔', text: 'Pues sí. Trabajo serio y constante. Así me gusta.' }
      ]
    },
    {
      name: 'Campaña 3 · Temporada buena',
      goalKg: 480, pricePerKg: 0.68, days: 8,
      intro: [
        { speaker: 'Jesús', portrait: '👴', text: 'Este año ha llovido bien. Los olivos vienen cargaditos, ¡mira qué hermosura!' },
        { speaker: 'Jesús', portrait: '👴', text: 'Vamos a por una buena: <span class="hl">480 kilos</span>. Si llegamos, esta campaña nos da un respiro.' },
        { speaker: 'Pablo', portrait: '🧑', text: 'Si llenamos el remolque hoy, me tenéis que invitar a una cerveza en El Macizo. Lo he dicho. ¡Palabra de futbolero!' }
      ],
      outro: [
        { speaker: 'Jesús', portrait: '👴', text: 'Qué campaña más buena, hijo. Hacía años que no veía la finca tan alegre.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Sabes... yo ya voy teniendo una edad. Me da gusto ver a alguien joven cuidando La Solana.' }
      ]
    },
    {
      name: 'Campaña 4 · La decisión',
      goalKg: 750, pricePerKg: 0.75, days: 9,
      intro: [
        { speaker: 'Jesús', portrait: '👴', text: 'Muchacho, ven aquí un momento. Siéntate.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Llevo toda la vida en esta finca. La Solana me lo ha dado todo.' },
        { speaker: 'Adrián', portrait: '🧔', text: 'Padre, dilo claro... que ya llevas tiempo dándole vueltas.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Tienes razón. Haz esta última campaña conmigo: <span class="hl">750 kilos</span>. Y cuando terminemos... hablamos.' }
      ],
      outro: [
        { speaker: 'Jesús', portrait: '👴', text: 'Lo has conseguido. Sabía que podía contar contigo.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Escúchame bien...' }
      ]
    }
  ];

  const TOOLS = [
    { id: 'hands',    name: 'Manos',              icon: '🤲', cost: 0,    power: 1,   capacity: 12,  desc: 'Lo básico. Lento pero honrado.' },
    { id: 'stick',    name: 'Vara de olivo',       icon: '🥢', cost: 0,    power: 2,   capacity: 12,  desc: 'Tu vara de confianza. Mejor que ir a mano.' },
    { id: 'sack',     name: 'Saco grande',         icon: '🧺', cost: 120,  power: 2,   capacity: 28,  desc: 'Más capacidad para cargar aceituna.' },
    { id: 'rake',     name: 'Rastrillo',           icon: '🪮', cost: 220,  power: 3,   capacity: 28,  desc: 'Juntas la aceituna del suelo más rápido.' },
    { id: 'vibrator', name: 'Vareador eléctrico',  icon: '⚡', cost: 480,  power: 5,   capacity: 35,  desc: 'Una máquina. Los olivos tiemblan de verte venir.' },
    { id: 'cart',     name: 'Carretilla',          icon: '🛒', cost: 750,  power: 5,   capacity: 60,  desc: 'Cargas muchísima más aceituna antes de ir al remolque.' }
  ];
  // --------------------------------------------------
  // STATE
  // --------------------------------------------------
  const state = {
    screen: 'title',
    scene: 'plaza', // plaza | fuente | finca | bar | salud | casa_pueblo | cortijo
    campaignIndex: 0,
    day: 1,
    money: 18,
    totalMoneyEarned: 0,
    carried: 0,
    campaignCollected: 0,
    totalCollected: 0,
    energy: 100,
    maxEnergy: 100,
    health: 100,
    maxHealth: 100,
    ownedTools: ['stick'],
    messageQueue: [],
    dialogueActive: false,
    dialogueOnDone: null,
    shopOpen: false,
    campaignOver: false,
    ended: false,
    keys: {},
    player: { x: 470, y: 430, w: 28, h: 28, speed: 170, dir: 'up', moving: false, bob: 0 },
    trees: [],
    trailer: { x: 430, y: 470, w: 120, h: 70 },
    particles: [],
    lastTime: 0,
    actionCooldown: 0,
    depositCooldown: 0,
    shake: 0,
    hurtCooldown: 0,
    npcTalkCooldown: 0,
    interactCooldown: 0,
    drunk: 0,
    drunkTimer: 0,
    tiredWarned: false,
    veryTiredWarned: false,
    statusText: 'Fresco como una lechuga.',
    flags: { introDone:false, metJesus:false, acceptedJob:false },
    npcs: [],
    _crewDayKey: null,
    _crewDayState: null
  };

  function currentCampaign() { return CAMPAIGNS[state.campaignIndex]; }
  function getTool(id) { return TOOLS.find(t => t.id === id); }
  function hasTool(id) { return state.ownedTools.includes(id); }
  function getPower() { let p = 1; for (const id of state.ownedTools) { const t = getTool(id); if (t && t.power > p) p = t.power; } return p; }
  function getCapacity() { let c = 12; for (const id of state.ownedTools) { const t = getTool(id); if (t && t.capacity > c) c = t.capacity; } return c; }
  function energyCostPerHit() { const p = getPower(); if (p >= 5) return 4; if (p >= 3) return 5; if (p >= 2) return 6; return 7; }

  // --------------------------------------------------
  // WORLD / SCENES
  // --------------------------------------------------
  function makeTrees() {
    const positions = [
      [120,150],[240,140],[360,150],[600,140],[720,150],[840,145],
      [100,270],[220,285],[340,270],[500,285],[640,270],[760,285],[860,270],
      [140,400],[280,410],[700,400],[820,410],[60,340],[900,340]
    ];
    return positions.map((p,i) => ({ id:i, x:p[0], y:p[1], radius:34, olives:randInt(8,14), maxOlives:14, sway:Math.random()*Math.PI*2 }));
  }
  function resetTrees() { for (const t of state.trees) { t.olives = randInt(6,14); t.maxOlives = 14; } }
  function restoreSomeTrees() {
    let restored = 0;
    for (const t of state.trees) { if (t.olives < 6) { t.olives = Math.min(t.maxOlives, t.olives + randInt(4,8)); restored++; } }
    if (restored === 0) { for (let i=0;i<6;i++){ const t = choice(state.trees); if (t) t.olives = Math.min(t.maxOlives, t.olives + randInt(2,5)); } }
  }

  function makeNpcsForScene(scene) {
    const base = [];
    if (scene === 'plaza') {
      base.push(
        { id:'jesus', name:'Jesús', role:'jesus', x:470, y:300, w:28, h:28, dir:'down', shirt:'#7a5a3a', hair:'#ececec', hairStyle:'white', glasses:false, present:true, mood:'idle', dialogKind:'jesusPlaza' },
        { id:'pablo', name:'Pablo', role:'pablo', x:540, y:350, w:28, h:28, dir:'left', shirt:'#4f7ea8', hair:'#1f1d1a', hairStyle:'modern', glasses:false, present:true, mood:'idle', dialogKind:'pabloTown' },
        { id:'adrian', name:'Adrián', role:'adrian', x:620, y:320, w:28, h:28, dir:'down', shirt:'#6a7a4a', hair:'#5a3f2a', hairStyle:'classic', glasses:true, present:true, mood:'idle', dialogKind:'adrianTown' },
        { id:'javi', name:'Javi El Ratón', role:'javi', x:110, y:218, w:28, h:28, dir:'down', shirt:'#6b5a88', hair:'#7a5a3a', hairStyle:'short', glasses:false, present:true, mood:'idle', dialogKind:'javi' },
        { id:'vecino', name:'Vecino', role:'villager', x:760, y:350, w:28, h:28, dir:'left', shirt:'#7a6a5a', hair:'#6a4a2a', hairStyle:'short', glasses:false, present:true, mood:'idle', dialogKind:'villager' }
      );
      if (state.flags.acceptedJob) {
        const j = base.find(n=>n.id==='jesus'); if (j) j.present = Math.random() < 0.2;
        const p = base.find(n=>n.id==='pablo'); if (p) p.present = Math.random() < 0.35;
        const a = base.find(n=>n.id==='adrian'); if (a) a.present = Math.random() < 0.35;
      }
    } else if (scene === 'fuente') {
      base.push({ id:'vecina', name:'Vecina', role:'villager', x:700, y:360, w:28, h:28, dir:'left', shirt:'#8a6a6a', hair:'#5a3a2a', hairStyle:'short', glasses:false, present:Math.random()<0.5, mood:'idle', dialogKind:'villagerFuente' });
      if (state.flags.acceptedJob) {
        if (Math.random() < 0.25) base.push({ id:'pablo', name:'Pablo', role:'pablo', x:520, y:410, w:28, h:28, dir:'up', shirt:'#4f7ea8', hair:'#1f1d1a', hairStyle:'modern', glasses:false, present:true, mood:'idle', dialogKind:'pabloTown' });
        if (Math.random() < 0.20) base.push({ id:'adrian', name:'Adrián', role:'adrian', x:560, y:420, w:28, h:28, dir:'up', shirt:'#6a7a4a', hair:'#5a3f2a', hairStyle:'classic', glasses:true, present:true, mood:'idle', dialogKind:'adrianTown' });
      }
    } else if (scene === 'finca') {
      base.push(
        { id:'jesus', name:'Jesús', role:'jesus', x:520, y:150, w:28, h:28, dir:'down', shirt:'#7a5a3a', hair:'#ececec', hairStyle:'white', glasses:false, present:true, mood:'work', dialogKind:'jesusFarm' },
        { id:'pablo', name:'Pablo', role:'pablo', x:250, y:260, w:28, h:28, dir:'down', shirt:'#4f7ea8', hair:'#1f1d1a', hairStyle:'modern', glasses:false, present:true, mood:'work', dialogKind:'pabloFarm', workCooldown:rand(1.5,3.5) },
        { id:'adrian', name:'Adrián', role:'adrian', x:700, y:290, w:28, h:28, dir:'down', shirt:'#6a7a4a', hair:'#5a3f2a', hairStyle:'classic', glasses:true, present:true, mood:'work', dialogKind:'adrianFarm', workCooldown:rand(1.5,3.2) }
      );
    } else if (scene === 'bar') {
      base.push(
        { id:'camarero', name:'Camarero', role:'villager', x:480, y:210, w:28, h:28, dir:'down', shirt:'#5a4a3a', hair:'#3a2a1a', hairStyle:'short', glasses:false, present:true, mood:'idle', dialogKind:'camarero' },
        { id:'pablo', name:'Pablo', role:'pablo', x:320, y:340, w:28, h:28, dir:'up', shirt:'#4f7ea8', hair:'#1f1d1a', hairStyle:'modern', glasses:false, present:state.flags.acceptedJob && Math.random()<0.45, mood:'idle', dialogKind:'pabloBar' },
        { id:'adrian', name:'Adrián', role:'adrian', x:620, y:350, w:28, h:28, dir:'up', shirt:'#6a7a4a', hair:'#5a3f2a', hairStyle:'classic', glasses:true, present:state.flags.acceptedJob && Math.random()<0.25, mood:'idle', dialogKind:'adrianBar' }
      );
    } else if (scene === 'salud') {
      base.push({ id:'sanitaria', name:'Sanitaria', role:'villager', x:700, y:250, w:28, h:28, dir:'left', shirt:'#e8eef2', hair:'#8a5a4a', hairStyle:'short', glasses:false, present:true, mood:'idle', dialogKind:'sanitaria' });
    } else if (scene === 'cortijo') {
      // En el cortijo están los 4: Jesús, Adrián, Pablo y tú (jugador)
      base.push(
        { id:'jesus', name:'Jesús', role:'jesus', x:260, y:260, w:28, h:28, dir:'down', shirt:'#7a5a3a', hair:'#ececec', hairStyle:'white', glasses:false, present:true, mood:'idle', dialogKind:'jesusCasa' },
        { id:'pablo', name:'Pablo', role:'pablo', x:430, y:340, w:28, h:28, dir:'up', shirt:'#4f7ea8', hair:'#1f1d1a', hairStyle:'modern', glasses:false, present:true, mood:'idle', dialogKind:'pabloCasa' },
        { id:'adrian', name:'Adrián', role:'adrian', x:590, y:260, w:28, h:28, dir:'down', shirt:'#6a7a4a', hair:'#5a3f2a', hairStyle:'classic', glasses:true, present:true, mood:'idle', dialogKind:'adrianCasa' }
      );
    }
    return base;
  }

  function ensureCrewDay() {
    const key = state.campaignIndex + '-' + state.day;
    if (state._crewDayKey === key && state._crewDayState) return state._crewDayState;
    let pPresent = true, aPresent = true, msg = null;
    const roll = Math.random();
    if (!state.flags.acceptedJob || (state.day === 1 && state.campaignIndex === 0)) {
      pPresent = true; aPresent = true;
    } else if (roll < 0.12) {
      pPresent = false; aPresent = false;
      msg = { text: 'Hoy Pablo y Adrián no han podido venir a la finca.', type:'bad' };
    } else if (roll < 0.28) {
      aPresent = false;
      msg = { text: 'Adrián no ha venido hoy. "Cosas mías", dijo ayer.', type:'bad' };
    } else if (roll < 0.40) {
      pPresent = false;
      msg = { text: 'Pablo falta hoy. Le habrá liado algo en el pueblo.', type:'bad' };
    }
    state._crewDayKey = key;
    state._crewDayState = { pPresent, aPresent, msg, logged:false };
    return state._crewDayState;
  }

  function applyDailyCrewAvailability() {
    if (state.scene !== 'finca') return;
    const crew = ensureCrewDay();
    const pablo = state.npcs.find(n=>n.id==='pablo');
    const adrian = state.npcs.find(n=>n.id==='adrian');
    const jesus = state.npcs.find(n=>n.id==='jesus');
    if (pablo) { pablo.present = crew.pPresent; if (pablo.workCooldown == null) pablo.workCooldown = rand(1.2,3.2); }
    if (adrian) { adrian.present = crew.aPresent; if (adrian.workCooldown == null) adrian.workCooldown = rand(1.2,3.2); }
    if (jesus) jesus.present = true;
    if (crew.msg && !crew.logged) { log(crew.msg.text, crew.msg.type); crew.logged = true; }
  }

  function setupScene(scene, spawn) {
    state.scene = scene;
    state.npcs = makeNpcsForScene(scene);
    if (scene === 'finca') applyDailyCrewAvailability();
    if (spawn) { state.player.x = spawn.x; state.player.y = spawn.y; state.player.dir = spawn.dir || 'down'; }
    state.player.moving = false;
    updateHUD();
  }

  // --------------------------------------------------
  // UI
  // --------------------------------------------------
  function updateHUD() {
    if (!$('hud-campaign')) return;
    const c = currentCampaign();
    $('hud-campaign').textContent = 'Campaña ' + (state.campaignIndex + 1);
    $('hud-day').textContent = 'Día ' + state.day + ' / ' + c.days;
    $('hud-money').textContent = fmt(state.money) + ' €';
    $('hud-olives').textContent = state.carried.toFixed(1).replace('.', ',') + ' kg';

    const pct = clamp((state.energy / state.maxEnergy) * 100, 0, 100);
    const fill = $('hud-energy-fill');
    fill.style.width = pct + '%';
    fill.classList.toggle('low', pct <= 45 && pct > 20);
    fill.classList.toggle('critical', pct <= 20);
    $('hud-energy-text').textContent = Math.max(0, Math.ceil(state.energy));

    const hpct = clamp((state.health / state.maxHealth) * 100, 0, 100);
    const hfill = $('hud-health-fill');
    hfill.style.width = hpct + '%';
    hfill.classList.toggle('low', hpct <= 45 && hpct > 20);
    hfill.classList.toggle('critical', hpct <= 20);
    $('hud-health-text').textContent = Math.max(0, Math.ceil(state.health));

    $('goal-text').textContent = state.flags.acceptedJob ? 'Recoge ' + c.goalKg + ' kg de aceituna' : 'Habla con Jesús en la plaza';
    $('goal-fill').style.width = clamp((state.campaignCollected / c.goalKg) * 100, 0, 100) + '%';
    $('goal-progress').textContent = Math.floor(state.campaignCollected) + ' / ' + c.goalKg + ' kg';
    $('location-text').textContent = locationLabel();

    const canFinish = state.flags.acceptedJob && state.campaignCollected >= c.goalKg && state.scene === 'finca';
    const btn = $('btn-end-campaign');
    btn.disabled = !canFinish;
    btn.textContent = canFinish ? '🏁 Entregar campaña' : '🏁 Entregar campaña (' + Math.floor(state.campaignCollected) + '/' + c.goalKg + ')';

    $('btn-sleep').textContent = canSleepHere() ? '🌙 Dormir aquí' : '🌙 Dormir';

    let status = 'Fresco como una lechuga.';
    if (state.drunk >= 3) status = 'Vas bastante contentillo... el suelo se mueve un poco.';
    else if (state.drunk >= 1) status = 'Llevas una alegría encima.';
    else if (state.energy <= 0) status = 'Estás agotado. No puedes ni con la vara.';
    else if (state.energy <= 20) status = 'Estás muy cansado... te pesan hasta las pestañas.';
    else if (state.energy <= 40) status = 'Empiezas a notar el cansancio.';
    else if (state.health <= 25) status = 'Te duele el cuerpo. Mejor pásate por el centro de salud.';
    state.statusText = status;
    $('status-line').textContent = status;
    $('crew-line').textContent = crewStatusText();
    renderToolsList();
  }

  function locationLabel() {
    switch (state.scene) {
      case 'plaza': return '📍 Plaza de Torredelcampo';
      case 'fuente': return '📍 Fuente Nueva';
      case 'finca': return '📍 Finca La Solana';
      case 'bar': return '📍 Bar El Macizo';
      case 'salud': return '📍 Centro de Salud';
      case 'casa_pueblo': return '📍 Tu casa (pueblo)';
      case 'cortijo': return '📍 Cortijo Los Rasillos';
      default: return '📍 Torredelcampo';
    }
  }

  function crewStatusText() {
    if (!state.flags.acceptedJob) return 'Equipo: aún no has empezado en la finca.';
    if (state.scene !== 'finca') return 'Equipo: Pablo y Adrián andan por el pueblo/finca según el día.';
    const crew = ensureCrewDay();
    const parts = ['Jesús'];
    if (crew.pPresent) parts.push('Pablo');
    if (crew.aPresent) parts.push('Adrián');
    const missing = [];
    if (!crew.pPresent) missing.push('Pablo');
    if (!crew.aPresent) missing.push('Adrián');
    if (missing.length === 0) return 'Equipo: ' + parts.join(', ') + ' contigo.';
    return 'Equipo: ' + parts.join(', ') + '. Falta: ' + missing.join(' y ') + '.';
  }

  function renderToolsList() {
    const list = $('tools-list');
    if (!list) return;
    list.innerHTML = '';
    for (const t of TOOLS.filter(t => hasTool(t.id))) {
      const li = document.createElement('li');
      li.innerHTML = '<span class="tool-name">' + t.icon + ' ' + t.name + '</span><span class="tool-lvl">Lista</span>';
      list.appendChild(li);
    }
  }

  function log(msg, type = '') {
    const list = $('log-list');
    if (!list) return;
    const li = document.createElement('li');
    if (type) li.className = 'log-' + type;
    li.textContent = msg;
    list.prepend(li);
    while (list.children.length > 24) list.removeChild(list.lastChild);
  }

  function floatText(text, x, y, kind = '') {
    const layer = $('floating-layer');
    const canvas = $('game-canvas');
    if (!layer || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = rect.width / canvas.width;
    const scaleY = rect.height / canvas.height;
    const el = document.createElement('div');
    el.className = 'float-text' + (kind ? ' ' + kind : '');
    el.textContent = text;
    el.style.left = (x * scaleX) + 'px';
    el.style.top = (y * scaleY) + 'px';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  // --------------------------------------------------
  // DIÁLOGOS
  // --------------------------------------------------
  function showDialogue(lines, onDone) {
    state.messageQueue = lines.map(l => ({ ...l }));
    state.dialogueActive = true;
    state.dialogueOnDone = onDone || null;
    $('dialogue-overlay').classList.remove('hidden');
    renderCurrentDialogue();
  }
  function renderCurrentDialogue() {
    const line = state.messageQueue[0];
    if (!line) { closeDialogue(); return; }
    $('dialogue-speaker').textContent = line.speaker || '';
    $('dialogue-portrait').textContent = line.portrait || '🫒';
    $('dialogue-text').innerHTML = line.text || '';
  }
  function advanceDialogue() {
    if (!state.dialogueActive) return;
    state.messageQueue.shift();
    if (state.messageQueue.length === 0) closeDialogue();
    else renderCurrentDialogue();
  }
  function closeDialogue() {
    state.dialogueActive = false;
    $('dialogue-overlay').classList.add('hidden');
    const cb = state.dialogueOnDone;
    state.dialogueOnDone = null;
    if (cb) cb();
  }
  function runIntroSequence(lines, onDone) {
    let idx = 0;
    const textEl = $('intro-text');
    const speakerEl = $('intro-speaker');
    function render() {
      const line = lines[idx];
      speakerEl.textContent = line.speaker;
      textEl.innerHTML = line.text;
      $('btn-intro-next').textContent = idx === lines.length - 1 ? 'Entrar al pueblo ▶' : 'Continuar ▶';
    }
    function next() {
      idx++;
      if (idx >= lines.length) {
        const fresh = $('btn-intro-next');
        fresh.replaceWith(fresh.cloneNode(true));
        $('btn-intro-next').addEventListener('click', () => { if (state._introNext) state._introNext(); });
        onDone();
      } else { render(); }
    }
    const btn = $('btn-intro-next');
    const fresh = btn.cloneNode(true);
    btn.parentNode.replaceChild(fresh, btn);
    fresh.addEventListener('click', next);
    state._introNext = next;
    render();
  }

  // --------------------------------------------------
  // TRANSITIONS / START
  // --------------------------------------------------
  function fadeToScene(scene, spawn, after) {
    const overlay = $('fade-overlay');
    overlay.classList.add('show');
    setTimeout(() => {
      setupScene(scene, spawn);
      if (after) after();
      updateHUD();
      // allow a frame
      setTimeout(() => overlay.classList.remove('show'), 60);
    }, 260);
  }

  function startNewGame() {
    state.campaignIndex = 0;
    state.day = 1;
    state.money = 18;
    state.totalMoneyEarned = 0;
    state.carried = 0;
    state.campaignCollected = 0;
    state.totalCollected = 0;
    state.energy = 100;
    state.maxEnergy = 100;
    state.health = 100;
    state.maxHealth = 100;
    state.ownedTools = ['stick'];
    state.trees = makeTrees();
    state.particles = [];
    state.shopOpen = false;
    state.campaignOver = false;
    state.ended = false;
    state.drunk = 0;
    state.drunkTimer = 0;
    state.tiredWarned = false;
    state.veryTiredWarned = false;
    state.flags = { introDone:false, metJesus:false, acceptedJob:false };
    state._crewDayKey = null;
    state._crewDayState = null;
    $('log-list').innerHTML = '';
    $('drunk-overlay').classList.add('hidden');
    setupScene('plaza', { x: 470, y: 430, dir:'up' });
    log('Has llegado a Torredelcampo con una maleta y ganas de trabajar.', 'good');
    log('Busca a Jesús en la plaza y pídele trabajo.', 'good');

    showScreen('screen-intro');
    const introLines = [
      { speaker: 'Narrador', text: 'Eres un chaval de 23 años de Ceuta. Con lo puesto y mucha hambre de futuro, te bajas del autobús en Torredelcampo, Jaén.' },
      { speaker: 'Narrador', text: 'El pueblo huele a campo, a pan y a aceite. La plaza está tranquila, la Fuente Nueva suena a lo lejos y en el aire se nota la temporada.' },
      { speaker: 'Narrador', text: 'Necesitas trabajo. Quizá alguien por la plaza te pueda echar una mano.' }
    ];
    runIntroSequence(introLines, () => {
      showScreen('screen-game');
      state.flags.introDone = true;
      updateHUD();
      setTimeout(() => {
        showDialogue([
          { speaker: 'Consejo', portrait: '💡', text: 'Muévete con WASD o flechas. Acércate a <b>Jesús</b> en la plaza y pulsa <b>E</b> o <b>ESPACIO</b> para hablar con él.' }
        ]);
      }, 300);
    });
  }

  function startCampaign(index, showIntro) {
    state.campaignIndex = index;
    state.day = 1;
    state.carried = 0;
    state.campaignCollected = 0;
    state.energy = state.maxEnergy;
    state.campaignOver = false;
    state.tiredWarned = false;
    state.veryTiredWarned = false;
    state._crewDayKey = null;
    state._crewDayState = null;
    resetTrees();
    ensureCrewDay();
    if (showIntro) {
      fadeToScene('finca', { x: 480, y: 430, dir:'up' }, () => {
        const c = currentCampaign();
        setTimeout(() => {
          showDialogue(c.intro, () => {
            log(`Comienza ${c.name}.`, 'gold');
            log(`Objetivo: ${c.goalKg} kg de aceituna.`);
            const crew = ensureCrewDay();
            const missing = [];
            if (!crew.pPresent) missing.push('Pablo');
            if (!crew.aPresent) missing.push('Adrián');
            if (missing.length) log(`Hoy falta: ${missing.join(' y ')}.`, 'bad');
            updateHUD();
          });
        }, 120);
      });
    } else {
      fadeToScene('finca', { x: 480, y: 430, dir:'up' });
    }
  }

  function locationLabelForScene(scene) {
    switch (scene) {
      case 'plaza': return 'Plaza de Torredelcampo';
      case 'fuente': return 'Fuente Nueva';
      case 'finca': return 'La Solana';
      case 'bar': return 'Bar El Macizo';
      case 'salud': return 'Centro de Salud';
      case 'casa_pueblo': return 'Tu casa';
      case 'cortijo': return 'Cortijo Los Rasillos';
      default: return 'Torredelcampo';
    }
  }
  // --------------------------------------------------
  // INTERACTION / DIALOGUE DISPATCH
  // --------------------------------------------------
  function nearestNpc(range = 56) {
    const p = state.player;
    const px = p.x + p.w/2, py = p.y + p.h/2;
    let best = null, bestD = Infinity;
    for (const n of state.npcs) {
      if (!n.present) continue;
      const d = dist(px, py, n.x + n.w/2, n.y + n.h/2);
      if (d < range && d < bestD) { best = n; bestD = d; }
    }
    return best;
  }

  function interact() {
    if (state.dialogueActive || state.shopOpen || state.campaignOver || state.pendingScene) return;
    if (state.interactCooldown > 0) return;
    state.interactCooldown = 0.18;

    // En el bar, la barra manda: acércate y pulsa E para pedir,
    // aunque haya gente hablando al lado.
    if (state.scene === 'bar' && isNearBarCounter()) { tryDrinkBeer(); return; }

    const npc = nearestNpc();
    if (npc) { talkToNpc(npc); return; }

    switch (state.scene) {
      case 'plaza':
        if (isNearRect(700,240,140,110,24)) { enterScene('salud', {x:480,y:470,dir:'up'}); return; }
        if (isNearRect(360,120,170,90,24)) { enterScene('casa_pueblo', {x:480,y:460,dir:'up'}); return; }
        if (isNearExitBottom()) { enterScene('fuente', {x:480,y:120,dir:'down'}); return; }
        break;
      case 'fuente':
        if (isNearRect(430,430,170,90,24)) { enterScene('bar', {x:480,y:470,dir:'up'}); return; }
        if (isNearRect(80,440,90,80,30)) {
          if (!state.flags.acceptedJob) {
            showDialogue([{ speaker:'Narrador', portrait:'💡', text:'Por ahí se va a las fincas, pero antes deberías hablar con Jesús en la plaza.' }]);
          } else {
            enterScene('finca', {x:480,y:430,dir:'up'});
          }
          return;
        }
        if (isNearExitTop()) { enterScene('plaza', {x:485,y:500,dir:'up'}); return; }
        break;
      case 'finca':
        if (isNearTrailer() && state.carried > 0) { tryDeposit(); return; }
        if (isNearRect(400,18,150,90,20)) { enterScene('cortijo', {x:480,y:470,dir:'up'}); return; }
        if (isNearExitBottom()) { enterScene('fuente', {x:140,y:430,dir:'right'}); return; }
        tryHarvest();
        break;
      case 'bar':
        if (isNearBarCounter()) { tryDrinkBeer(); return; }
        if (isNearExitBottom()) { enterScene('fuente', {x:515,y:405,dir:'down'}); return; }
        break;
      case 'salud':
        if (isNearRect(680,230,120,90,30)) { healAtHealthCenter(); return; }
        if (isNearExitBottom()) { enterScene('plaza', {x:770,y:370,dir:'down'}); return; }
        break;
      case 'casa_pueblo':
        if (isNearBed()) { sleepAction(); return; }
        if (isNearExitBottom()) { enterScene('plaza', {x:445,y:225,dir:'down'}); return; }
        break;
      case 'cortijo':
        if (isNearBed()) { sleepAction(); return; }
        if (isNearExitBottom()) { enterScene('finca', {x:475,y:120,dir:'down'}); return; }
        break;
    }
  }

  function enterScene(scene, spawn) {
    // special checks
    if (scene === 'finca' && !state.flags.acceptedJob) {
      showDialogue([{ speaker:'Narrador', portrait:'💡', text:'Primero tienes que hablar con Jesús en la plaza.' }]);
      return;
    }
    const from = state.scene;
    fadeToScene(scene, spawn, () => {
      if (scene === 'bar') log('Has entrado al Bar El Macizo.', '');
      else if (scene === 'salud') log('Has entrado al centro de salud.', '');
      else if (scene === 'casa_pueblo') log('Has entrado en tu casa.', '');
      else if (scene === 'cortijo') log('Has entrado en el Cortijo Los Rasillos.', '');
      else if (scene === 'finca') log('Has llegado a la finca La Solana.', 'good');
      else if (scene === 'fuente') log('Estás en la Fuente Nueva.', '');
      else if (scene === 'plaza') log('Estás en la plaza de Torredelcampo.', '');

      syncDrunkOverlay();
      updateHUD();

      // First time arriving at finca after being hired: show campaign intro
      if (scene === 'finca' && state.flags.acceptedJob) {
        const introKey = 'campaignIntro_' + state.campaignIndex;
        if (!state.flags[introKey]) {
          state.flags[introKey] = true;
          ensureCrewDay();
          applyDailyCrewAvailability();
          const c = currentCampaign();
          setTimeout(() => {
            showDialogue(c.intro, () => {
              log('Comienza ' + c.name + '.', 'gold');
              log('Objetivo: ' + c.goalKg + ' kg de aceituna.');
              const crew = ensureCrewDay();
              const missing = [];
              if (!crew.pPresent) missing.push('Pablo');
              if (!crew.aPresent) missing.push('Adrián');
              if (missing.length) log('Hoy falta: ' + missing.join(' y ') + '.', 'bad');
              updateHUD();
            });
          }, 150);
        }
      }
    });
  }

  function isNearRect(x,y,w,h,pad=20) {
    const p = state.player; const px = p.x+p.w/2, py = p.y+p.h/2;
    return px > x-pad && px < x+w+pad && py > y-pad && py < y+h+pad;
  }
  function isNearExitBottom() { return state.player.y > 520 && state.player.x > 420 && state.player.x < 560; }
  function isNearExitTop() { return state.player.y < 95 && state.player.x > 420 && state.player.x < 560; }
  function isNearTrailer() {
    const p = state.player; const px = p.x+p.w/2, py=p.y+p.h/2; const tr = state.trailer;
    return px > tr.x - 20 && px < tr.x + tr.w + 20 && py > tr.y - 20 && py < tr.y + tr.h + 20;
  }
  function isNearBarCounter() { return isNearRect(390,170,180,70,28); }
  function isNearBed() {
    if (state.scene === 'casa_pueblo') return isNearRect(180,220,120,80,26);
    if (state.scene === 'cortijo') return isNearRect(650,200,180,120,30) || isNearRect(160,200,120,90,20);
    return false;
  }
  function talkToNpc(npc) {
    if (!npc || state.npcTalkCooldown > 0) return;
    state.npcTalkCooldown = 0.25;

    if (npc.dialogKind === 'jesusPlaza') {
      if (!state.flags.acceptedJob) {
        state.flags.metJesus = true;
        showDialogue([
          { speaker: 'Tú', portrait: '🧑', text: 'Buenas. Soy nuevo por aquí... vengo de Ceuta. Me llamo igual que tú, bueno, da igual. Busco trabajo.' },
          { speaker: 'Jesús', portrait: '👴', text: 'Buenas, muchacho. Yo soy Jesús Jaén. Tengo una finca de olivos aquí cerca, se llama La Solana.' },
          { speaker: 'Jesús', portrait: '👴', text: 'Ando buscando a alguien que me eche una mano en la campaña. No hace falta saberlo todo, solo tener ganas y respeto por la tierra.' },
          { speaker: 'Tú', portrait: '🧑', text: 'Pues ganas no me faltan. Si me enseña, yo le respondo.' },
          { speaker: 'Jesús', portrait: '👴', text: 'Me gusta cómo suena eso. Tienes buena pinta para este trabajo. Te dejo una vara y empezamos cuando quieras.' },
          { speaker: 'Jesús', portrait: '👴', text: 'Mis hijos Pablo y Adrián te echarán una mano cuando puedan. A la finca se llega por la Fuente Nueva. ¡Vente para La Solana!' }
        ], () => {
          state.flags.acceptedJob = true;
          state.ownedTools = ['stick'];
          log('Jesús te ha contratado como jornalero en La Solana.', 'gold');
          log('Has recibido una Vara de olivo.', 'good');
          updateHUD();
          showDialogue([{ speaker:'Jesús', portrait:'👴', text:'Baja por aquí a la Fuente Nueva y tira por el camino de la finca. Yo voy yendo para allá.' }]);
        });
      } else {
        showDialogue([
          { speaker: 'Jesús', portrait: '👴', text: 'Por aquí en el pueblo también se vive bien. Pero la aceituna no se recoge sola, ¿eh? Cuando quieras, nos vemos en La Solana.' }
        ]);
      }
      return;
    }

    if (npc.dialogKind === 'javi') {
      const lines = [
        { speaker: 'Javi El Ratón', portrait: '🧔', text: '¡Eyyy, el nuevo de Ceuta! Soy Javi El Ratón, alcalde de Torredelcampo. Aquí mandamos poco, pero saludamos mucho.' },
        { speaker: 'Javi El Ratón', portrait: '🧔', text: 'Este Ayuntamiento es pequeño, pero tengo la puerta abierta. Si te portas bien, te hago vecino de honor. Si te portas mal... también, que aquí somos cuatro.' },
        { speaker: 'Javi El Ratón', portrait: '🧔', text: 'Jesús Jaén es buena gente. Si te ha dado una vara en La Solana, vas por buen camino.' }
      ];
      if (state.flags.acceptedJob) lines.push({ speaker: 'Javi El Ratón', portrait: '🧔', text: 'Me han dicho que estás con Jesús en La Solana. Buena gente ese hombre. ¡A darle a la aceituna!' });
      showDialogue(lines);
      return;
    }

    if (npc.dialogKind === 'pabloTown') {
      showDialogue([{ speaker:'Pablo', portrait:'🧑', text: choice([
        '¡Tío! ¿Has visto el partido del finde? Menudo robo, árbitro comprado. Bueno, al menos la aceituna no pita fuera de juego.',
        'Yo si no hablo de fútbol me pongo malo. Oye, cuando acabemos nos vemos en El Macizo y lo comentamos.',
        'Mi padre dice que soy un cachondo, pero luego soy el que más aceituna recoge... cuando voy, claro.',
        '¿Tú de qué equipo eres? Da igual, mientras no seas del de mi cuñado te invito a una cerveza.',
        'Cachondo sí, pero delante de mi padre me porto... bueno, casi. ¡Dale al Betis, tío!',
        'Te apuesto una cerveza en El Macizo a que hoy recojo más que Adrián. Y eso que él va de serio.'
      ]) }]);
      return;
    }
    if (npc.dialogKind === 'adrianTown') {
      showDialogue([{ speaker:'Adrián', portrait:'🧔', text: choice([
        'Buenas. Si vas a la finca, lleva agua y no te calientes la cabeza. La campaña se saca con constancia.',
        'Pablo está con el fútbol otra vez... yo prefiero estar a lo mío. Cada uno.',
        'Mi padre confía en ti. No le falles. Aquí el trabajo se hace bien o no se hace.',
        'Por la Fuente Nueva bajas a La Solana. No tiene pérdida.',
        'No me gusta presuponer, pero si vienes sin comer te vas a encontrar conmigo en la cocina del cortijo. Seriedad ante todo.',
        'He revisado el remolque. Con el ritmo que llevamos, llegamos si no hay contratiempos.'
      ]) }]);
      return;
    }
    if (npc.dialogKind === 'villager') {
      showDialogue([{ speaker:npc.name, portrait:'🙂', text: choice([
        'Torredelcampo es pequeño, pero buena gente. Si te haces daño trabajando, el centro de salud está aquí mismo en la plaza.',
        'La Fuente Nueva está bajando por la calle. Desde allí se va a las fincas.',
        'El bar de la Fuente Nueva, El Macizo, tiene unas cervezas que quitan el sentío... literal.'
      ]) }]);
      return;
    }
    if (npc.dialogKind === 'villagerFuente') {
      showDialogue([{ speaker:npc.name, portrait:'🙂', text: 'Esta fuente lleva aquí toda la vida. El agua está fresquita, fresquita.' }]);
      return;
    }
    if (npc.dialogKind === 'jesusFarm') {
      const crew = ensureCrewDay();
      const missing = [];
      if (!crew.pPresent) missing.push('Pablo');
      if (!crew.aPresent) missing.push('Adrián');
      const extra = missing.length ? ` Hoy falta ${missing.join(' y ')}.` : ' Hoy estamos todos, así da gusto.';
      const tired = state.energy <= 25 ? ' Y te veo cansado, muchacho. Cuando no puedas más, al cortijo a dormir.' : '';
      showDialogue([{ speaker:'Jesús', portrait:'👴', text:`Ánimo, poco a poco se llena el remolque.${extra}${tired}` }]);
      return;
    }
    if (npc.dialogKind === 'pabloFarm') {
      if (state.energy <= 0) {
        showDialogue([{ speaker:'Pablo', portrait:'🧑', text:'Tío, estás reventao. Yo también paro, que esto no es la Champions. Vamos a dormir al cortijo.' }]);
        return;
      }
      showDialogue([{ speaker:'Pablo', portrait:'🧑', text: choice([
        '¡Dale duro! Yo voy a mano pero parezco el Benzema de la aceituna: pocos toques y pa dentro.',
        'Si llenamos esto rápido nos da tiempo a ver el partido. Prioridades, ¿eh?',
        'Mi hermano Adrián está serio porque piensa demasiado. Yo pienso en fútbol y en aceitunas. Vida resuelta.',
        '¡Olé! Cada kilo que cae es un golazo. ¡Goooool del Torredelcampo!'
      ]) }]);
      return;
    }
    if (npc.dialogKind === 'adrianFarm') {
      if (state.energy <= 0) {
        showDialogue([{ speaker:'Adrián', portrait:'🧔', text:'Estás sin energía. Para ya. Descansa en el cortijo, que mañana hay otro día.' }]);
        return;
      }
      showDialogue([{ speaker:'Adrián', portrait:'🧔', text: choice([
        'Con calma y buena técnica se recoge mejor. No se trata de correr, sino de durar.',
        'A mí me toca a mano hoy, pero oye, aceituna es aceituna. Se hace y punto.',
        'Si te duele algo, pásate por el centro de salud del pueblo. No lo dejes.',
        'Pablo vive en su mundo de fútbol... pero cuando se pone, trabaja. Eso sí se lo reconozco.'
      ]) }]);
      return;
    }
    if (npc.dialogKind === 'camarero') {
      showDialogue([
        { speaker:'Camarero', portrait:'🍺', text: 'Bienvenido a El Macizo. Cerveza fresquita a 2 euros. Acércate a la barra y pulsa E si quieres una.' },
        { speaker:'Camarero', portrait:'🍺', text: state.drunk >= 2 ? 'Ojo... que ya llevas unas cuantas. Luego no encuentras ni la puerta.' : 'Con moderación, ¿eh? Que luego hay que volver andando.' }
      ]);
      return;
    }
    if (npc.dialogKind === 'pabloBar') {
      showDialogue([{ speaker:'Pablo', portrait:'🧑', text: choice([
        '¡Míralo! Aquí en El Macizo se arregla el mundo. Una cerveza y a hablar del partido.',
        'Yo le dije al Adrián: "vente al bar", y me puso cara de profesor. ¡Qué serio es, macho!',
        'Si el Betis sube este año me rapo... bueno no, que tengo un pelazo moderno.'
      ]) }]);
      return;
    }
    if (npc.dialogKind === 'adrianBar') {
      showDialogue([{ speaker:'Adrián', portrait:'🧔', text: choice([
        'He venido a tomar algo tranquilo. Una y ya. Mañana hay faena.',
        'Pablo lleva dos cervezas y ya está fichando jugadores imaginarios. No tiene remedio.',
        'Está bien desconectar un rato. Pero con cabeza.'
      ]) }]);
      return;
    }
    if (npc.dialogKind === 'sanitaria') { healAtHealthCenter(); return; }
    if (npc.dialogKind === 'jesusCasa') {
      showDialogue([{ speaker:'Jesús', portrait:'👴', text: choice([
        'Este cortijo ha visto muchas campañas. Aquí se descansa de verdad.',
        'Si estás cansado, échate un rato. La aceituna puede esperar unas horas.',
        'La Solana no es solo olivos. También es esta casa y la gente que la cuida.'
      ]) }]); return;
    }
    if (npc.dialogKind === 'pabloCasa') {
      showDialogue([{ speaker:'Pablo', portrait:'🧑', text: choice([
        'Yo ya me he echado la siesta táctica. Como Xavi en el 2010: descanso y control.',
        'Mañana más, ¿no? Hoy he vareado tanto que hasta sueño con olivos botando.'
      ]) }]); return;
    }
    if (npc.dialogKind === 'adrianCasa') {
      showDialogue([{ speaker:'Adrián', portrait:'🧔', text: choice([
        'Descansa. Mañana conviene empezar con la cabeza clara.',
        'He dejado las botas secando. Lo básico bien hecho, siempre.'
      ]) }]); return;
    }
  }
  // --------------------------------------------------
  // ACTIONS: BEER / SLEEP / HEAL
  // --------------------------------------------------
  function tryDrinkBeer() {
    if (state.scene !== 'bar') return;
    if (state.money < 2) {
      showDialogue([{ speaker:'Camarero', portrait:'🍺', text:'Cuesta 2 euros, figura. Cuando cobres la campaña te invito a una de las malas.' }]);
      return;
    }
    state.money -= 2;
    state.drunk = Math.min(6, state.drunk + 1);
    state.drunkTimer = 90; // seconds
    state.energy = Math.min(state.maxEnergy, state.energy + 4);
    const lines = [
      '¡Gloria bendita! Fresquita fresquita.',
      'Otra más y empiezas a cantar sevillanas.',
      'Esta entra sola. El Macizo nunca falla.',
      'Uy... esa ha subido rápido.'
    ];
    floatText('🍺 +1', state.player.x, state.player.y - 24, 'gold');
    log(`Te has tomado una cerveza en El Macizo (-2 €).`, 'gold');
    if (state.drunk >= 3) {
      log('Vas bastante contentillo. El mundo hace un poco de "oleaje".', 'bad');
      showDialogue([{ speaker:'Camarero', portrait:'🍺', text: choice(lines) + ' Pero ya vas contentillo, ¿eh? Como sigas así te vas a ir bailando a la Fuente Nueva.' }]);
    } else {
      showDialogue([{ speaker:'Camarero', portrait:'🍺', text: choice(lines) }]);
    }
    syncDrunkOverlay();
    updateHUD();
  }

  function syncDrunkOverlay() {
    const el = $('drunk-overlay');
    if (state.drunk >= 2) {
      el.classList.remove('hidden');
      el.style.opacity = String(clamp((state.drunk - 1) * 0.18, 0.15, 0.75));
      el.querySelector('.drunk-text').textContent = state.drunk >= 4 ? '🍺 Vas fino filipino...' : '🍺 Vas contentillo...';
    } else {
      el.classList.add('hidden');
      el.style.opacity = '0';
    }
  }

  function canSleepHere() {
    return state.scene === 'cortijo' || state.scene === 'casa_pueblo';
  }

  function sleepAction() {
    if (state.dialogueActive || state.shopOpen || state.campaignOver) return;
    if (!state.flags.acceptedJob) {
      showDialogue([{ speaker:'Narrador', portrait:'💡', text:'Todavía no has empezado la faena. Habla con Jesús en la plaza.' }]);
      return;
    }
    if (!canSleepHere()) {
      // guide player
      if (state.scene === 'finca') {
        showDialogue([{ speaker:'Narrador', portrait:'💡', text:'Para dormir bien, entra al <b>Cortijo Los Rasillos</b> (la casa de la finca) y acuéstate en una cama.' }]);
      } else if (state.scene === 'plaza' || state.scene === 'fuente' || state.scene === 'bar' || state.scene === 'salud') {
        showDialogue([{ speaker:'Narrador', portrait:'💡', text:'Puedes dormir en tu casa del pueblo o en el Cortijo Los Rasillos de La Solana.' }]);
      }
      return;
    }

    // do sleep
    const wasFincaDay = state.flags.acceptedJob;
    state.energy = state.maxEnergy;
    state.health = Math.min(state.maxHealth, state.health + 15);
    state.drunk = 0;
    state.drunkTimer = 0;
    state.tiredWarned = false;
    state.veryTiredWarned = false;
    syncDrunkOverlay();

    if (state.flags.acceptedJob) {
      // advance day
      const c = currentCampaign();
      if (state.day >= c.days) {
        state.day += 1;
        log('Has dormido. Jesús te deja echar un día más para rematar la campaña.', 'good');
      } else {
        state.day += 1;
        log(`Has dormido a pierna suelta. Amanece el día ${state.day}.`, 'good');
      }
      state._crewDayKey = null;
      state._crewDayState = null;
      restoreSomeTrees();
      ensureCrewDay();
      // refresh scene npcs to reflect crew day in cortijo
      state.npcs = makeNpcsForScene(state.scene);
      if (state.scene === 'cortijo') {
        // keep player in bed area
      }
      const crew = ensureCrewDay();
      const missing = [];
      if (!crew.pPresent) missing.push('Pablo');
      if (!crew.aPresent) missing.push('Adrián');
      if (missing.length === 0) log('Mañana hay equipo completo en la finca.', 'good');
      else log(`Mañana faltará: ${missing.join(' y ')}.`, 'bad');
    } else {
      log('Has descansado un rato.', 'good');
    }

    floatText('Zzz...', state.player.x, state.player.y - 30, 'gold');
    showDialogue([{ speaker:'Narrador', portrait:'🌙', text: 'Duermes profundamente. Te levantas con las pilas cargadas y la espalda algo menos rota.' }]);
    updateHUD();
  }

  function healAtHealthCenter() {
    if (state.scene !== 'salud') {
      enterScene('salud', {x:480,y:470,dir:'up'});
      return;
    }
    if (state.health >= state.maxHealth && state.energy >= 70) {
      showDialogue([{ speaker:'Sanitaria', portrait:'🩺', text:'Estás bastante bien. Si te vuelves a hacer daño en la finca, ven y te miramos.' }]);
      return;
    }
    const healed = state.health < state.maxHealth;
    const tired = state.energy < 70;
    state.health = state.maxHealth;
    state.energy = Math.max(state.energy, 70);
    state.drunk = Math.max(0, state.drunk - 1);
    syncDrunkOverlay();
    updateHUD();
    floatText('Curado', state.player.x, state.player.y - 20, 'gold');
    const msg = healed
      ? 'A ver esa herida... ya está. Con cuidado en la finca, que una vara mal dada duele.'
      : 'Te veo cansado. Te tomo la tensión, te doy agüita y a tirar con calma.';
    showDialogue([{ speaker:'Sanitaria', portrait:'🩺', text: msg + (state.drunk > 0 ? ' Y menos cervezas, ¿eh?' : '') }]);
    log('Te han atendido en el centro de salud.', 'good');
  }
  // --------------------------------------------------
  // HARVEST / CAMPAIGN / SHOP
  // --------------------------------------------------
  function tryHarvest() {
    if (state.scene !== 'finca') return;
    if (state.dialogueActive || state.shopOpen || state.campaignOver) return;
    if (state.actionCooldown > 0) return;
    if (state.energy <= 0) {
      log('Estás agotado. No puedes seguir. Ve al cortijo a dormir.', 'bad');
      floatText('Agotado', state.player.x, state.player.y - 20, 'bad');
      showDialogue([{ speaker:'Narrador', portrait:'😫', text:'No te quedan fuerzas. Vuelve al <b>Cortijo Los Rasillos</b> y duerme un poco.' }]);
      return;
    }
    if (state.health <= 15) {
      log('Estás muy tocado. Ve al centro de salud de la plaza.', 'bad');
      floatText('Te duele...', state.player.x, state.player.y - 20, 'bad');
      return;
    }
    if (state.carried >= getCapacity()) {
      log('Llevas el saco lleno. Llévalo al remolque.', 'bad');
      floatText('Saco lleno', state.player.x, state.player.y - 20, 'bad');
      return;
    }

    const p = state.player;
    const px = p.x + p.w / 2;
    const py = p.y + p.h / 2;
    let best = null, bestDist = Infinity;
    for (const t of state.trees) {
      if (t.olives <= 0) continue;
      const d = dist(t.x, t.y, px, py);
      if (d < 52 && d < bestDist) { bestDist = d; best = t; }
    }
    if (!best) { state.actionCooldown = 0.18; return; }

    const power = getPower();
    const amount = Math.min(power, best.olives, getCapacity() - state.carried);
    if (amount <= 0) return;

    best.olives -= amount;
    state.carried += amount;
    state.energy = Math.max(0, state.energy - energyCostPerHit());
    state.actionCooldown = 0.32;
    state.shake = 0.12;

    if (Math.random() < 0.06 && state.hurtCooldown <= 0) {
      const dmg = randInt(3, 8);
      state.health = Math.max(0, state.health - dmg);
      state.hurtCooldown = 3;
      log('Te has hecho un pequeño rasguño con una rama.', 'bad');
      floatText(`-${dmg} vida`, state.player.x, state.player.y - 36, 'bad');
      if (state.health <= 15) log('Deberías ir al centro de salud de la plaza.', 'bad');
    }

    spawnOliveParticles(best.x, best.y - 20, amount);
    floatText(`+${amount} kg`, best.x, best.y - 40, amount >= 4 ? 'gold' : '');
    if (state.carried >= getCapacity()) log('Saco lleno. Ve al remolque para descargar.', 'gold');

    maybeTiredLine();
    updateHUD();
  }

  function maybeTiredLine() {
    if (!state.tiredWarned && state.energy <= 40 && state.energy > 20) {
      state.tiredWarned = true;
      log('Empiezas a cansarte un poco...', 'bad');
      showDialogue([{ speaker:'Tú', portrait:'😮‍💨', text: choice([
        'Uf... me estoy empezando a cansar.',
        'La vara pesa más que esta mañana, ¿eh?',
        'Venga, un poco más... pero ya se nota el cansancio.'
      ]) }]);
    } else if (!state.veryTiredWarned && state.energy <= 15 && state.energy > 0) {
      state.veryTiredWarned = true;
      log('Estás muy cansado. Deberías ir a dormir.', 'bad');
      showDialogue([{ speaker:'Tú', portrait:'🥵', text: choice([
        'Madre mía... estoy reventado. Como no duerma pronto, no doy una.',
        'Estoy molido. Un ratito en el cortijo y vuelvo.'
      ]) }]);
    } else if (state.energy <= 0) {
      log('Te has quedado sin energía. Pablo y Adrián también paran.', 'bad');
      showDialogue([
        { speaker:'Pablo', portrait:'🧑', text:'Eh, eh, para. Si tú estás fundido, nosotros también paramos. Nada de héroes.' },
        { speaker:'Adrián', portrait:'🧔', text:'Tiene razón. Al cortijo a descansar. Mañana rendimos más.' }
      ]);
    }
  }

  function tryDeposit() {
    if (state.scene !== 'finca') return;
    if (state.depositCooldown > 0) return;
    if (state.carried <= 0) return;
    if (!isNearTrailer()) return;
    const amount = state.carried;
    state.carried = 0;
    state.campaignCollected += amount;
    state.totalCollected += amount;
    state.depositCooldown = 0.35;
    floatText(`+${amount.toFixed(1).replace('.', ',')} kg`, state.trailer.x + state.trailer.w/2, state.trailer.y - 10, 'gold');
    log(`Has echado ${amount.toFixed(1).replace('.', ',')} kg al remolque.`, 'good');
    updateHUD();
  }

  function spawnOliveParticles(x, y, count) {
    const n = Math.min(10, 3 + count);
    for (let i = 0; i < n; i++) {
      state.particles.push({ x:x+rand(-12,12), y:y+rand(-8,8), vx:rand(-40,40), vy:rand(-80,-20), life:rand(0.5,0.9), maxLife:0, r:rand(3,5), color: Math.random()>0.4?'#7a8f2a':'#a4b84a' });
    }
    for (const p of state.particles.slice(-n)) p.maxLife = p.life;
  }

  function openCampaignEnd() {
    if (state.campaignOver) return;
    const c = currentCampaign();
    if (state.campaignCollected < c.goalKg) {
      log(`Aún te faltan ${Math.ceil(c.goalKg - state.campaignCollected)} kg para entregar la campaña.`, 'bad');
      return;
    }
    if (state.scene !== 'finca') { log('Ve a la finca para entregar la campaña a Jesús.', 'bad'); return; }
    state.campaignOver = true;
    const earnings = Math.round(state.campaignCollected * c.pricePerKg);
    state.money += earnings;
    state.totalMoneyEarned += earnings;
    const isLast = state.campaignIndex >= CAMPAIGNS.length - 1;
    $('campaign-title').textContent = isLast ? 'Última campaña completada' : 'Campaña completada';
    const summary = $('campaign-summary');
    let storyHtml = '';
    for (const line of c.outro) storyHtml += `<p><span class="story-speaker">${line.speaker}:</span> ${line.text}</p>`;
    summary.innerHTML = `
      <p>Has terminado la <strong>${c.name}</strong>. Jesús revisa el remolque y asiente con orgullo.</p>
      <div class="summary-stats">
        <div class="summary-stat"><span class="label">Aceituna recogida</span><span class="value">${Math.floor(state.campaignCollected)} kg</span></div>
        <div class="summary-stat"><span class="label">Precio por kilo</span><span class="value">${c.pricePerKg.toFixed(2).replace('.', ',')} €</span></div>
        <div class="summary-stat"><span class="label">Jornal ganado</span><span class="value">${fmt(earnings)} €</span></div>
        <div class="summary-stat"><span class="label">Ahorros totales</span><span class="value">${fmt(state.money)} €</span></div>
      </div>
      <div class="story-block">${storyHtml}</div>
      ${!isLast ? '<p style="margin-top:16px;color:#5a5a44;">Antes de la siguiente campaña puedes pasar por la <strong>tienda del pueblo</strong> para mejorar tus herramientas.</p>' : '<p style="margin-top:16px;color:#5a5a44;">Jesús te mira en silencio. Parece que ha llegado el momento de hablar en serio.</p>'}
    `;
    $('btn-campaign-continue').textContent = isLast ? 'Hablar con Jesús' : 'Ir a la tienda y seguir';
    $('campaign-overlay').classList.remove('hidden');
    updateHUD();
  }

  function continueAfterCampaign() {
    $('campaign-overlay').classList.add('hidden');
    const isLast = state.campaignIndex >= CAMPAIGNS.length - 1;
    if (isLast) { triggerEnding(); return; }
    openShop(true);
  }

  function triggerEnding() {
    state.ended = true;
    showScreen('screen-ending');
    $('ending-text').innerHTML = `
      <p>El sol cae sobre La Solana, tiñendo los olivos de naranja y oro. Jesús se quita la gorra y se seca la frente, como ha hecho miles de veces.</p>
      <p><strong>Jesús:</strong> "Muchacho... cuando llegaste de Ceuta no sabías ni dónde estaba la Fuente Nueva. Y mírate ahora. Esta finca tiene vida porque alguien la trabaja con cariño."</p>
      <p>Se queda callado un momento, mirando los olivos que llevan toda su vida ahí plantados.</p>
      <p><strong>Jesús:</strong> "Pablo quiere estudiar, Adrián tiene su camino... y yo ya no tengo el cuerpo de antes. La Solana necesita a alguien que la quiera."</p>
      <p>Te pone la mano en el hombro, firme y temblorosa a la vez.</p>
      <p><strong>Jesús:</strong> "Quiero que te quedes con la finca. No como jornalero. Como dueño. Porque tú no solo has recogido aceituna... has echado raíces."</p>
      <p>Miraste a Pablo y a Adrián. Pablo sonríe y asiente. Adrián, con sus gafas y su media sonrisa seria, te da una palmada en la espalda.</p>
      <p><strong>Pablo:</strong> "Cuídala, ¿eh? Que aquí hemos crecido todos. Y cuando quieras echamos una cerveza en El Macizo."</p>
      <p><strong>Adrián:</strong> "Y cuando necesites ayuda en campaña, ya sabes dónde estamos. Sin excusas."</p>
      <p>Ese día, en Torredelcampo, dejaste de ser el chaval que venía de Ceuta buscando un jornal. Te convertiste en el dueño de <strong>La Solana</strong>.</p>
    `;
    $('ending-stats').innerHTML = `
      <div class="ending-stat"><span class="label">Campañas completadas</span><span class="value">${CAMPAIGNS.length}</span></div>
      <div class="ending-stat"><span class="label">Aceituna total</span><span class="value">${fmt(Math.floor(state.totalCollected))} kg</span></div>
      <div class="ending-stat"><span class="label">Dinero ganado</span><span class="value">${fmt(state.totalMoneyEarned)} €</span></div>
      <div class="ending-stat"><span class="label">Ahorros finales</span><span class="value">${fmt(state.money)} €</span></div>
    `;
  }

  function openShop(beforeNextCampaign = false) {
    if (state.dialogueActive || state.campaignOver) return;
    state.shopOpen = true;
    state._shopBeforeNextCampaign = beforeNextCampaign;
    renderShop();
    $('shop-overlay').classList.remove('hidden');
  }
  function closeShop() {
    $('shop-overlay').classList.add('hidden');
    state.shopOpen = false;
    if (state._shopBeforeNextCampaign) {
      state._shopBeforeNextCampaign = false;
      const nextIndex = state.campaignIndex + 1;
      if (nextIndex < CAMPAIGNS.length) startCampaign(nextIndex, true);
    }
  }
  function renderShop() {
    const container = $('shop-items');
    container.innerHTML = '';
    for (const tool of TOOLS) {
      if (tool.id === 'hands' || tool.id === 'stick') continue;
      const owned = hasTool(tool.id);
      const canAfford = state.money >= tool.cost;
      const div = document.createElement('div');
      div.className = 'shop-item' + (owned ? ' owned' : '');
      div.innerHTML = `
        <div class="shop-info">
          <p class="shop-name">${tool.icon} ${tool.name}</p>
          <p class="shop-desc">${tool.desc}</p>
        </div>
        <button class="shop-buy ${owned ? 'owned-btn' : ''}" data-tool="${tool.id}" ${owned || !canAfford ? 'disabled' : ''}>
          ${owned ? 'Comprado' : tool.cost + ' €'}
        </button>
      `;
      container.appendChild(div);
    }
    const note = document.createElement('p');
    note.style.cssText = 'margin:10px 2px 0;color:#6e664a;font-size:13px;';
    note.textContent = 'Empiezas con una vara de olivo. Pablo y Adrián ayudan a mano cuando vienen a la finca.';
    container.appendChild(note);
    container.querySelectorAll('.shop-buy[data-tool]').forEach(btn => {
      btn.addEventListener('click', () => { buyTool(btn.getAttribute('data-tool')); });
    });
  }
  function buyTool(id) {
    const tool = getTool(id);
    if (!tool || hasTool(id) || state.money < tool.cost) return;
    state.money -= tool.cost;
    state.ownedTools.push(id);
    log(`Has comprado: ${tool.icon} ${tool.name}.`, 'gold');
    floatText(`${tool.icon} ¡Mejora!`, state.player.x, state.player.y - 30, 'gold');
    renderShop();
    updateHUD();
  }
  // --------------------------------------------------
  // INPUT / MOVEMENT
  // --------------------------------------------------
  function setupInput() {
    window.addEventListener('keydown', (e) => {
      const key = e.key.toLowerCase();
      state.keys[key] = true;
      if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(key)) e.preventDefault();

      if (state.dialogueActive && (key === 'e' || key === 'enter' || key === ' ')) {
        e.preventDefault(); advanceDialogue(); return;
      }
      if ($('screen-intro').classList.contains('active') && (key === 'enter' || key === ' ' || key === 'e')) {
        e.preventDefault(); if (state._introNext) state._introNext(); return;
      }
      if ((key === ' ' || key === 'e' || key === 'enter') && $('screen-game').classList.contains('active') && !state.shopOpen && !state.campaignOver) {
        // enter also interacts for convenience, but avoid double when dialogue just closed
        if (key === 'enter' && !state.dialogueActive) { /* allow */ }
        e.preventDefault();
        interact();
      }
    });
    window.addEventListener('keyup', (e) => { state.keys[e.key.toLowerCase()] = false; });

    $('btn-start').addEventListener('click', startNewGame);
    $('btn-intro-next').addEventListener('click', () => { if (state._introNext) state._introNext(); });
    $('btn-dialogue-next').addEventListener('click', advanceDialogue);
    $('btn-sleep').addEventListener('click', () => {
      if (canSleepHere()) sleepAction();
      else {
        if (state.scene === 'finca') showDialogue([{speaker:'Narrador', portrait:'💡', text:'Entra al <b>Cortijo Los Rasillos</b> para dormir en una cama.'}]);
        else showDialogue([{speaker:'Narrador', portrait:'💡', text:'Ve a tu casa en el pueblo o al <b>Cortijo Los Rasillos</b> en la finca para dormir.'}]);
      }
    });
    $('btn-end-campaign').addEventListener('click', openCampaignEnd);
    $('btn-campaign-continue').addEventListener('click', continueAfterCampaign);
    $('btn-shop').addEventListener('click', () => openShop(false));
    $('btn-shop-close').addEventListener('click', closeShop);
    $('btn-restart').addEventListener('click', () => { showScreen('screen-title'); state.ended = false; });
    $('shop-overlay').addEventListener('click', (e) => { if (e.target === $('shop-overlay') && !state._shopBeforeNextCampaign) closeShop(); });
  }

  function update(dt) {
    if (!$('screen-game').classList.contains('active')) return;
    if (state.ended) return;

    if (state.actionCooldown > 0) state.actionCooldown -= dt;
    if (state.depositCooldown > 0) state.depositCooldown -= dt;
    if (state.shake > 0) state.shake -= dt;
    if (state.hurtCooldown > 0) state.hurtCooldown -= dt;
    if (state.npcTalkCooldown > 0) state.npcTalkCooldown -= dt;
    if (state.interactCooldown > 0) state.interactCooldown -= dt;

    // drunk timer
    if (state.drunk > 0) {
      state.drunkTimer -= dt;
      if (state.drunkTimer <= 0) {
        state.drunk = Math.max(0, state.drunk - 1);
        state.drunkTimer = state.drunk > 0 ? 45 : 0;
        syncDrunkOverlay();
        updateHUD();
        if (state.drunk === 0) log('Se te ha pasado la cogorza.', 'good');
      }
    }

    // particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 180 * dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }
    for (const t of state.trees) t.sway += dt * 0.8;

    // NPC work on farm
    if (state.scene === 'finca' && !state.dialogueActive && !state.shopOpen && !state.campaignOver) {
      updateFarmHelpers(dt);
    }

    if (state.dialogueActive || state.shopOpen || state.campaignOver) {
      state.player.moving = false;
      return;
    }

    const p = state.player;
    let dx = 0, dy = 0;
    if (state.keys['arrowleft'] || state.keys['a']) dx -= 1;
    if (state.keys['arrowright'] || state.keys['d']) dx += 1;
    if (state.keys['arrowup'] || state.keys['w']) dy -= 1;
    if (state.keys['arrowdown'] || state.keys['s']) dy += 1;

    // drunk wobble
    if (state.drunk >= 3 && (dx !== 0 || dy !== 0)) {
      const wobble = Math.sin(Date.now() / 180) * (0.35 * (state.drunk - 2));
      const nx = dx * Math.cos(wobble) - dy * Math.sin(wobble);
      const ny = dx * Math.sin(wobble) + dy * Math.cos(wobble);
      dx = nx; dy = ny;
    }

    p.moving = dx !== 0 || dy !== 0;
    if (p.moving) {
      const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
      const speedMul = state.drunk >= 4 ? 0.85 : 1;
      movePlayer(p.x + dx * p.speed * speedMul * dt, p.y + dy * p.speed * speedMul * dt);
      if (Math.abs(dx) > Math.abs(dy)) p.dir = dx > 0 ? 'right' : 'left';
      else p.dir = dy > 0 ? 'down' : 'up';
      p.bob += dt * 10;
    } else {
      p.bob *= 0.9;
    }

    // auto deposit
    if (state.scene === 'finca' && isNearTrailer() && state.carried > 0 && state.depositCooldown <= 0) {
      tryDeposit();
    }
  }

  function updateFarmHelpers(dt) {
    // If player is exhausted (energy 0) helpers stop too
    if (state.energy <= 0) return;
    const crew = ensureCrewDay();
    if (!crew.pPresent && !crew.aPresent) return;
    for (const npc of state.npcs) {
      if (!npc.present) continue;
      if (npc.role !== 'pablo' && npc.role !== 'adrian') continue;
      npc.workCooldown -= dt;
      if (npc.workCooldown > 0) continue;
      npc.workCooldown = rand(2.4, 4.2);
      const candidates = state.trees.filter(t => t.olives > 0);
      if (candidates.length === 0) continue;
      const tree = choice(candidates);
      const amount = 1;
      tree.olives -= amount;
      state.campaignCollected += amount;
      state.totalCollected += amount;
      npc.x = clamp(tree.x + rand(-28, 28), 40, 900);
      npc.y = clamp(tree.y + 30 + rand(-6, 6), 120, 520);
      npc.dir = tree.x < npc.x ? 'left' : 'right';
      spawnOliveParticles(tree.x, tree.y - 18, 2);
      floatText(`+1`, tree.x, tree.y - 38, '');
      if (Math.random() < 0.12) log(`${npc.name} ha recogido aceituna a mano.`, 'good');
      updateHUD();
    }
  }
  function movePlayer(nx, ny) {
    const p = state.player;
    const canvas = $('game-canvas');
    const pad = 8;
    const minX = pad, minY = 70;
    const maxX = canvas.width - p.w - pad;
    const maxY = canvas.height - p.h - pad;
    if (!collides(nx, p.y, p.w, p.h)) p.x = clamp(nx, minX, maxX); else p.x = clamp(p.x, minX, maxX);
    if (!collides(p.x, ny, p.w, p.h)) p.y = clamp(ny, minY, maxY); else p.y = clamp(p.y, minY, maxY);
  }

  function collides(x, y, w, h) {
    const cx = x + w/2, cy = y + h/2;
    // NPC collisions
    for (const n of state.npcs) {
      if (!n.present) continue;
      const dx = cx - (n.x + n.w/2);
      const dy = (cy + 6) - (n.y + n.h/2 + 6);
      if (Math.hypot(dx, dy) < 20) return true;
    }

    if (state.scene === 'finca') {
      for (const t of state.trees) {
        const dx = cx - t.x;
        const dy = (cy + 6) - (t.y + 10);
        if (Math.hypot(dx, dy) < t.radius * 0.55) return true;
      }
      // trailer
      const tr = state.trailer;
      const bx = tr.x + 6, by = tr.y + 18, bw = tr.w - 12, bh = tr.h - 22;
      if (x < bx + bw && x + w > bx && y < by + bh && y + h > by) return true;
      // cortijo building
      if (x < 560 && x + w > 390 && y < 96 && y + h > 40) return true;
      // fences/bounds
      if (x < 6 || x + w > 954 || y < 78 || y + h > 570) return true;
      return false;
    }

    if (state.scene === 'plaza') {
      const solids = [
        {x:700,y:240,w:140,h:110}, // salud
        {x:360,y:120,w:170,h:90},  // casa
        {x:40,y:120,w:180,h:90},   // ayuntamiento
        {x:760,y:110,w:150,h:90},  // building
        {x:40,y:420,w:170,h:100},  // building
      ];
      for (const s of solids) {
        const bx=s.x, by=s.y+20, bw=s.w, bh=s.h-20;
        if (x < bx + bw && x + w > bx && y < by + bh && y + h > by) return true;
      }
      // trees/props
      const obs = [{x:320,y:170,r:18},{x:620,y:170,r:18},{x:860,y:320,r:18},{x:320,y:520,r:18},{x:560,y:470,r:18}];
      for (const o of obs) if (dist(cx, cy+6, o.x, o.y) < o.r) return true;
      if (x < 6 || x + w > 954 || y < 78 || y + h > 570) {
        // allow bottom exit gap
        if (y + h > 570 && x > 420 && x < 560) return false;
        return true;
      }
      return false;
    }

    if (state.scene === 'fuente') {
      const solids = [
        {x:430,y:430,w:170,h:90}, // bar
        {x:730,y:120,w:170,h:110}, // houses
        {x:40,y:120,w:180,h:90},
      ];
      for (const s of solids) {
        const bx=s.x, by=s.y+20, bw=s.w, bh=s.h-20;
        if (x < bx + bw && x + w > bx && y < by + bh && y + h > by) return true;
      }
      // fountain
      if (dist(cx, cy, 140, 470) < 36) return true;
      // trees
      const obs = [{x:320,y:170,r:18},{x:620,y:170,r:18},{x:860,y:360,r:18}];
      for (const o of obs) if (dist(cx, cy+6, o.x, o.y) < o.r) return true;
      if (x < 6 || x + w > 954 || y < 78 || y + h > 570) {
        // top exit to plaza
        if (y < 78 && x > 420 && x < 560) return false;
        return true;
      }
      return false;
    }

    if (state.scene === 'bar') {
      // walls
      if (x < 90 || x + w > 870 || y < 120 || y + h > 540) {
        // bottom exit gap
        if (y + h > 540 && x > 430 && x < 530) return false;
        return true;
      }
      // counter
      if (x < 590 && x + w > 370 && y < 260 && y + h > 190) return true;
      // tables
      const tables = [{x:220,y:340,w:90,h:40},{x:620,y:340,w:90,h:40},{x:420,y:390,w:90,h:40}];
      for (const t of tables) if (x < t.x+t.w && x+w > t.x && y < t.y+t.h && y+h > t.y+8) return true;
      return false;
    }

    if (state.scene === 'salud') {
      if (x < 90 || x + w > 870 || y < 120 || y + h > 540) {
        if (y + h > 540 && x > 430 && x < 530) return false;
        return true;
      }
      // desk/bed
      if (x < 800 && x + w > 660 && y < 320 && y + h > 210) return true;
      if (x < 320 && x + w > 170 && y < 320 && y + h > 240) return true;
      return false;
    }

    if (state.scene === 'casa_pueblo') {
      if (x < 120 || x + w > 840 || y < 120 || y + h > 540) {
        if (y + h > 540 && x > 430 && x < 530) return false;
        return true;
      }
      // bed
      if (x < 300 && x + w > 180 && y < 320 && y + h > 220) return true;
      // table
      if (x < 700 && x + w > 560 && y < 360 && y + h > 290) return true;
      return false;
    }

    if (state.scene === 'cortijo') {
      if (x < 80 || x + w > 880 || y < 110 || y + h > 540) {
        if (y + h > 540 && x > 430 && x < 530) return false;
        return true;
      }
      // beds
      if (x < 280 && x + w > 160 && y < 300 && y + h > 200) return true;
      if (x < 830 && x + w > 650 && y < 320 && y + h > 200) return true;
      // table
      if (x < 560 && x + w > 400 && y < 400 && y + h > 330) return true;
      return false;
    }

    return false;
  }
  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------
  function draw() {
    const canvas = $('game-canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.save();
    ctx.clearRect(0,0,W,H);
    if (state.shake > 0) ctx.translate(rand(-2,2), rand(-2,2));

    if (state.scene === 'finca') drawFarm(ctx, W, H);
    else if (state.scene === 'plaza') drawPlaza(ctx, W, H);
    else if (state.scene === 'fuente') drawFuente(ctx, W, H);
    else if (state.scene === 'bar') drawBarInterior(ctx, W, H);
    else if (state.scene === 'salud') drawHealthInterior(ctx, W, H);
    else if (state.scene === 'casa_pueblo') drawHouseInterior(ctx, W, H, 'Tu casa');
    else if (state.scene === 'cortijo') drawCortijoInterior(ctx, W, H);

    drawParticles(ctx);
    drawLabels(ctx);
    drawVignette(ctx, W, H);
    ctx.restore();
  }

  function dayDarkness() {
    // gets darker as energy falls (and a bit by day progress)
    const energyFactor = clamp(1 - (state.energy / state.maxEnergy), 0, 1); // 0 fresh, 1 exhausted
    const campaign = currentCampaign();
    const dayFactor = clamp((state.day - 1) / Math.max(1, campaign.days - 1), 0, 1) * 0.15;
    // mostly tied to tiredness
    return clamp(energyFactor * 0.55 + dayFactor, 0, 0.62);
  }

  function applyDuskOverlay(ctx, W, H, strength) {
    if (strength <= 0.01) return;
    // warm dusk tint
    ctx.save();
    ctx.fillStyle = `rgba(70, 45, 20, ${strength * 0.35})`;
    ctx.fillRect(0,0,W,H);
    // darken edges/top
    const g = ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0, `rgba(20, 25, 45, ${strength * 0.45})`);
    g.addColorStop(0.5, `rgba(20, 20, 30, ${strength * 0.18})`);
    g.addColorStop(1, `rgba(10, 10, 20, ${strength * 0.55})`);
    ctx.fillStyle = g;
    ctx.fillRect(0,0,W,H);
    ctx.restore();
  }

  function drawFarm(ctx, W, H) {
    drawFarmGround(ctx, W, H);
    drawCortijoExterior(ctx);
    drawTrailer(ctx);

    const entities = [];
    for (const t of state.trees) entities.push({type:'tree', y:t.y, t});
    for (const n of state.npcs) if (n.present) entities.push({type:'npc', y:n.y+n.h, n});
    entities.push({type:'player', y: state.player.y + state.player.h});
    entities.sort((a,b)=>a.y-b.y);
    for (const e of entities) {
      if (e.type === 'tree') drawTree(ctx, e.t);
      else if (e.type === 'npc') drawNpc(ctx, e.n);
      else drawPlayer(ctx);
    }

    applyDuskOverlay(ctx, W, H, dayDarkness());
  }

  function drawPlaza(ctx, W, H) {
    drawPlazaGround(ctx, W, H);
    drawPlazaBuildings(ctx);
    const entities = [];
    for (const n of state.npcs) if (n.present) entities.push({type:'npc', y:n.y+n.h, n});
    entities.push({type:'player', y: state.player.y + state.player.h});
    entities.sort((a,b)=>a.y-b.y);
    for (const e of entities) { if (e.type==='npc') drawNpc(ctx, e.n); else drawPlayer(ctx); }
  }

  function drawFuente(ctx, W, H) {
    drawFuenteGround(ctx, W, H);
    drawFuenteBuildings(ctx);
    drawFountain(ctx);
    const entities = [];
    for (const n of state.npcs) if (n.present) entities.push({type:'npc', y:n.y+n.h, n});
    entities.push({type:'player', y: state.player.y + state.player.h});
    entities.sort((a,b)=>a.y-b.y);
    for (const e of entities) { if (e.type==='npc') drawNpc(ctx, e.n); else drawPlayer(ctx); }
  }
  // --------------------------------------------------
  // RENDER HELPERS
  // --------------------------------------------------
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawLabel(ctx, text, x, y, color='#4a3a22', size=12) {
    ctx.fillStyle = color;
    ctx.font = 'bold ' + size + 'px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(text, x, y);
  }
  function drawSign(ctx, x, y, text, w=90) {
    ctx.fillStyle='#7a5a32'; ctx.fillRect(x + w/2 - 4, y+18, 8, 36);
    ctx.fillStyle='#f6efd8'; ctx.strokeStyle='#6a5335'; ctx.lineWidth=2;
    roundRect(ctx, x, y, w, 24, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle='#4a3a1a'; ctx.font='bold 11px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText(text, x+w/2, y+15);
  }

  function drawFarmGround(ctx, W, H) {
    const sky = ctx.createLinearGradient(0, 0, 0, 90);
    sky.addColorStop(0, '#bfe3f2'); sky.addColorStop(1, '#dcedc8');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 90);
    // hills
    ctx.fillStyle = '#9ab06a'; ctx.beginPath(); ctx.moveTo(0,90); ctx.quadraticCurveTo(120,40,260,80); ctx.quadraticCurveTo(420,30,560,75); ctx.quadraticCurveTo(720,35,860,78); ctx.quadraticCurveTo(930,60,W,85); ctx.lineTo(W,90); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#869c58'; ctx.beginPath(); ctx.moveTo(0,90); ctx.quadraticCurveTo(160,60,320,90); ctx.quadraticCurveTo(520,55,700,90); ctx.quadraticCurveTo(840,65,W,90); ctx.lineTo(W,110); ctx.lineTo(0,110); ctx.closePath(); ctx.fill();
    const ground = ctx.createLinearGradient(0, 90, 0, H);
    ground.addColorStop(0, '#8ea650'); ground.addColorStop(1, '#748a3e');
    ctx.fillStyle = ground; ctx.fillRect(0, 90, W, H - 90);
    // rows
    ctx.strokeStyle = 'rgba(80, 60, 30, 0.10)'; ctx.lineWidth = 2;
    for (let y = 120; y < H; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(W*0.3,y+4,W*0.6,y-2); ctx.quadraticCurveTo(W*0.85,y+3,W,y); ctx.stroke(); }
    for (let i=0;i<18;i++){ const px=(i*137)%W; const py=140+((i*89)%(H-180)); ctx.fillStyle=i%2===0?'rgba(110,140,55,0.18)':'rgba(70,95,35,0.10)'; ctx.beginPath(); ctx.ellipse(px,py,60+(i%3)*20,18+(i%4)*5,0,0,Math.PI*2); ctx.fill(); }
    // fence
    ctx.strokeStyle = '#b8a07a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(20,112); ctx.lineTo(W-20,112); ctx.stroke();
    for (let x=30;x<W;x+=50){ ctx.fillStyle='#cbb68e'; ctx.fillRect(x-3,96,6,26); ctx.fillStyle='#a88e66'; ctx.fillRect(x-3,96,6,3); }
    // path
    ctx.fillStyle = 'rgba(150, 125, 85, 0.35)';
    ctx.beginPath(); ctx.moveTo(430,560); ctx.quadraticCurveTo(440,480,470,430); ctx.quadraticCurveTo(500,390,490,320); ctx.quadraticCurveTo(485,260,500,200); ctx.lineTo(540,200); ctx.quadraticCurveTo(525,260,530,320); ctx.quadraticCurveTo(540,390,510,430); ctx.quadraticCurveTo(480,480,470,560); ctx.closePath(); ctx.fill();
    // exit marker
    ctx.fillStyle = 'rgba(255,248,220,0.88)'; roundRect(ctx, 410, 542, 160, 26, 8); ctx.fill();
    ctx.fillStyle = '#5a4a2a'; ctx.font='bold 12px Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillText('↓ Camino a Fuente Nueva', 490, 559);
  }

  function drawCortijoExterior(ctx) {
    const x=400, y=18;
    ctx.fillStyle='rgba(0,0,0,0.15)'; ctx.fillRect(x+6,y+76,150,10);
    ctx.fillStyle='#f2e6c8'; ctx.fillRect(x,y+28,150,52); ctx.strokeStyle='#8a7658'; ctx.lineWidth=3; ctx.strokeRect(x,y+28,150,52);
    ctx.fillStyle='#b85a3a'; ctx.beginPath(); ctx.moveTo(x-10,y+30); ctx.lineTo(x+75,y-8); ctx.lineTo(x+160,y+30); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#7a3a24'; ctx.lineWidth=3; ctx.stroke();
    // door
    ctx.fillStyle='#7a5a3a'; ctx.fillRect(x+62,y+44,26,36);
    ctx.fillStyle='#d8c060'; ctx.beginPath(); ctx.arc(x+84,y+64,2.5,0,Math.PI*2); ctx.fill();
    // windows
    ctx.fillStyle='#bfe0f0'; ctx.fillRect(x+16,y+44,28,20); ctx.fillRect(x+106,y+44,28,20);
    ctx.strokeStyle='#8a7658'; ctx.lineWidth=2; ctx.strokeRect(x+16,y+44,28,20); ctx.strokeRect(x+106,y+44,28,20);
    ctx.beginPath(); ctx.moveTo(x+30,y+44); ctx.lineTo(x+30,y+64); ctx.moveTo(x+16,y+54); ctx.lineTo(x+44,y+54); ctx.moveTo(x+120,y+44); ctx.lineTo(x+120,y+64); ctx.moveTo(x+106,y+54); ctx.lineTo(x+134,y+54); ctx.stroke();
    // sign
    ctx.fillStyle='#6b4a2a'; ctx.fillRect(x+34,y+82,82,18);
    ctx.fillStyle='#f6ecc8'; ctx.font='9px "Nunito", sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('CORTIJO LOS RASILLOS', x+75, y+91);
    ctx.textBaseline='alphabetic';
    // small "entrar" hint marker
    ctx.fillStyle='rgba(255,248,220,0.85)'; roundRect(ctx, x+45, y+104, 60, 18, 6); ctx.fill();
    ctx.fillStyle='#5a4a2a'; ctx.font='bold 10px Nunito, sans-serif'; ctx.fillText('Puerta', x+75, y+117);
  }

  function drawTrailer(ctx) {
    const t = state.trailer;
    ctx.fillStyle='rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.ellipse(t.x+t.w/2,t.y+t.h+6,t.w/2+8,10,0,0,Math.PI*2); ctx.fill();
    // wheels
    ctx.fillStyle='#3a3330';
    ctx.beginPath(); ctx.arc(t.x+22,t.y+t.h-2,10,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(t.x+t.w-22,t.y+t.h-2,10,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#8a8278'; ctx.beginPath(); ctx.arc(t.x+22,t.y+t.h-2,4,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(t.x+t.w-22,t.y+t.h-2,4,0,Math.PI*2); ctx.fill();
    // bed
    ctx.fillStyle='#8a5a3a'; ctx.fillRect(t.x,t.y+18,t.w,t.h-24); ctx.strokeStyle='#5a3824'; ctx.lineWidth=3; ctx.strokeRect(t.x,t.y+18,t.w,t.h-24);
    ctx.fillStyle='#a06a46'; ctx.fillRect(t.x-2,t.y+6,6,t.h-12); ctx.fillRect(t.x+t.w-4,t.y+6,6,t.h-12); ctx.fillRect(t.x,t.y+6,t.w,6);
    ctx.strokeStyle='#6a4228'; ctx.lineWidth=2; for(let sx=t.x+18;sx<t.x+t.w-10;sx+=20){ ctx.beginPath(); ctx.moveTo(sx,t.y+18); ctx.lineTo(sx,t.y+t.h-8); ctx.stroke(); }
    const fillRatio = clamp(state.campaignCollected / Math.max(1, currentCampaign().goalKg), 0, 1);
    if (fillRatio > 0) {
      const pileH = 8 + fillRatio * 22;
      ctx.fillStyle='#6f8a2e'; ctx.beginPath(); ctx.ellipse(t.x+t.w/2,t.y+24,t.w/2-10,pileH/2,0,Math.PI,0); ctx.lineTo(t.x+t.w-10,t.y+26); ctx.lineTo(t.x+10,t.y+26); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#93ad44'; for(let i=0;i<18;i++){ const ox=t.x+18+(i*17)%(t.w-36); const oy=t.y+18+(i*7)%Math.max(4,pileH-2); ctx.beginPath(); ctx.ellipse(ox,oy,3,2.2,0,0,Math.PI*2); ctx.fill(); }
    }
    ctx.strokeStyle='#7a6a5a'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(t.x+t.w/2,t.y+t.h-6); ctx.lineTo(t.x+t.w/2,t.y+t.h+18); ctx.stroke();
    ctx.fillStyle='rgba(255,250,230,0.9)'; ctx.font='bold 12px "Nunito", sans-serif'; ctx.textAlign='center'; ctx.fillText('REMOLQUE', t.x+t.w/2, t.y+t.h+28);
  }

  function drawTree(ctx, t) {
    const sway = Math.sin(t.sway) * 2;
    const x=t.x, y=t.y;
    const hasOlives = t.olives > 0;
    const fullness = t.olives / t.maxOlives;
    ctx.fillStyle='rgba(0,0,0,0.16)'; ctx.beginPath(); ctx.ellipse(x+4,y+38,28,10,0,0,Math.PI*2); ctx.fill();
    // trunk
    ctx.fillStyle='#7a5636'; ctx.fillRect(x-7,y+6,14,34);
    ctx.fillStyle='#8e6744'; ctx.fillRect(x-4,y+8,4,30);
    ctx.strokeStyle='#6a482c'; ctx.lineWidth=4; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(x,y+10); ctx.lineTo(x-16+sway*0.3,y-6); ctx.moveTo(x,y+10); ctx.lineTo(x+16+sway*0.3,y-6); ctx.moveTo(x,y+2); ctx.lineTo(x+sway*0.2,y-18); ctx.stroke();
    const leafColor = hasOlives ? '#6f8f35' : '#8a8f6a';
    const leafDark = hasOlives ? '#556f28' : '#6f7558';
    const leafLight = hasOlives ? '#90ad48' : '#a2a888';
    function blob(cx,cy,rx,ry,color){ ctx.fillStyle=color; ctx.beginPath(); ctx.ellipse(cx+sway,cy,rx,ry,0,0,Math.PI*2); ctx.fill(); }
    blob(x,y-8,30,22,leafDark); blob(x-18,y,18,14,leafColor); blob(x+18,y,18,14,leafColor); blob(x,y-18,22,16,leafColor); blob(x-8,y-10,16,13,leafLight); blob(x+10,y-4,14,12,leafLight);
    if (hasOlives) {
      const oliveCount = Math.max(2, Math.floor(fullness * 10));
      for (let i=0;i<oliveCount;i++){ const ox=x+((i*13)%40)-20+sway*0.5; const oy=y-14+((i*9)%26); ctx.fillStyle=(i%3===0)?'#a7bf52':'#7e9538'; ctx.beginPath(); ctx.ellipse(ox,oy,3.2,4.2,(i%5)*0.2,0,Math.PI*2); ctx.fill(); }
    } else {
      ctx.fillStyle='rgba(255,255,255,0.35)'; ctx.font='10px Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillText('vacío', x, y-6);
    }
  }

  function drawPlazaGround(ctx, W, H) {
    const sky = ctx.createLinearGradient(0,0,0,110);
    sky.addColorStop(0,'#b9ddf2'); sky.addColorStop(1,'#e7f1d5');
    ctx.fillStyle = sky; ctx.fillRect(0,0,W,110);
    ctx.fillStyle='#a7b97a'; ctx.beginPath(); ctx.moveTo(0,110); ctx.quadraticCurveTo(160,60,320,100); ctx.quadraticCurveTo(520,55,700,100); ctx.quadraticCurveTo(860,70,W,100); ctx.lineTo(W,110); ctx.closePath(); ctx.fill();
    const ground = ctx.createLinearGradient(0,110,0,H);
    ground.addColorStop(0,'#d8cfb2'); ground.addColorStop(1,'#c8bc98');
    ctx.fillStyle=ground; ctx.fillRect(0,110,W,H-110);
    // plaza paving
    ctx.fillStyle='#ddd5bd'; roundRect(ctx, 260, 170, 420, 260, 18); ctx.fill();
    ctx.strokeStyle='rgba(120,100,70,0.18)'; ctx.lineWidth=2;
    for(let x=270;x<670;x+=35){ ctx.beginPath(); ctx.moveTo(x,180); ctx.lineTo(x,420); ctx.stroke(); }
    for(let y=180;y<430;y+=35){ ctx.beginPath(); ctx.moveTo(270,y); ctx.lineTo(670,y); ctx.stroke(); }
    // roads
    ctx.fillStyle='#b9aa8b';
    ctx.fillRect(0,330,260,90);
    ctx.fillRect(680,330,280,90);
    ctx.fillRect(440,430,90,146);
    ctx.strokeStyle='rgba(255,245,210,0.7)'; ctx.lineWidth=3; ctx.setLineDash([14,12]);
    ctx.beginPath(); ctx.moveTo(10,375); ctx.lineTo(250,375); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(690,375); ctx.lineTo(950,375); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(485,440); ctx.lineTo(485,570); ctx.stroke();
    ctx.setLineDash([]);
    // bottom exit to Fuente Nueva
    ctx.fillStyle='rgba(255,248,220,0.88)'; roundRect(ctx, 395, 542, 180, 26, 8); ctx.fill();
    ctx.fillStyle='#5a4a2a'; ctx.font='bold 12px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText('↓ A la Fuente Nueva', 485, 559);
    // trees
    drawTownTree(ctx, 320,170); drawTownTree(ctx,620,170); drawTownTree(ctx,860,320); drawTownTree(ctx,320,520); drawTownTree(ctx,560,470);
    // label
    ctx.fillStyle='rgba(60,45,25,0.12)'; ctx.font='bold 28px VT323, monospace'; ctx.textAlign='center'; ctx.fillText('PLAZA DE TORREDELCAMPO', 470, 205);
  }

  function drawTownTree(ctx,x,y){
    ctx.fillStyle='rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.ellipse(x,y+18,16,6,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#7a5a3a'; ctx.fillRect(x-4,y,8,18);
    ctx.fillStyle='#6f8f35'; ctx.beginPath(); ctx.arc(x,y-4,16,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#8fb14c'; ctx.beginPath(); ctx.arc(x-6,y-8,10,0,Math.PI*2); ctx.fill();
  }

  function drawBuilding(ctx,x,y,w,h,wall,roof,label, opts={}){
    ctx.fillStyle='rgba(0,0,0,0.12)'; ctx.fillRect(x+6,y+h+4,w,8);
    ctx.fillStyle=wall; ctx.fillRect(x,y+26,w,h-26); ctx.strokeStyle='#8a7a60'; ctx.lineWidth=2; ctx.strokeRect(x,y+26,w,h-26);
    ctx.fillStyle=roof; ctx.beginPath(); ctx.moveTo(x-6,y+28); ctx.lineTo(x+w/2,y-2); ctx.lineTo(x+w+6,y+28); ctx.closePath(); ctx.fill(); ctx.strokeStyle='rgba(0,0,0,0.2)'; ctx.stroke();
    // door
    ctx.fillStyle=opts.doorColor || '#7a5a3a';
    const doorX = opts.doorX != null ? opts.doorX : x+w/2-12;
    ctx.fillRect(doorX,y+h-30,24,30);
    ctx.fillStyle='#d8c060'; ctx.beginPath(); ctx.arc(doorX+19,y+h-16,2,0,Math.PI*2); ctx.fill();
    // windows
    ctx.fillStyle=opts.windowColor || '#cfe7f2';
    for (let wx=x+16; wx < x+w-28; wx+=46) {
      if (Math.abs(wx - doorX) < 34) continue;
      ctx.fillRect(wx,y+46,24,18);
      ctx.strokeStyle='#8a7a60'; ctx.lineWidth=1.5; ctx.strokeRect(wx,y+46,24,18);
      ctx.beginPath(); ctx.moveTo(wx+12,y+46); ctx.lineTo(wx+12,y+64); ctx.moveTo(wx,y+55); ctx.lineTo(wx+24,y+55); ctx.stroke();
    }
    if (label) { ctx.fillStyle='#4a3a22'; ctx.font='bold 12px Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillText(label, x+w/2, y+h+18); }
  }

  function drawPlazaBuildings(ctx) {
    // Ayuntamiento
    drawBuilding(ctx, 40,120,180,90, '#efe2c8', '#b86a4a', 'Ayuntamiento', {doorX: 118});
    // flag
    ctx.strokeStyle='#8a7a6a'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(60,118); ctx.lineTo(60,86); ctx.stroke();
    ctx.fillStyle='#d84a3a'; ctx.fillRect(60,86,22,14); ctx.fillStyle='#f2d45a'; ctx.fillRect(60,91,22,4);

    // Casa del protagonista
    drawBuilding(ctx, 360,120,170,90, '#f2e8cf', '#7a8a5a', 'Tu casa', {doorX: 430});

    // Centro de salud
    drawBuilding(ctx, 700,240,140,110, '#f6f2ea', '#d66a6a', 'Centro de Salud', {doorX: 758});
    ctx.fillStyle='#d84a4a'; ctx.fillRect(762,258,16,44); ctx.fillRect(748,272,44,16);

    // other buildings
    drawBuilding(ctx, 760,110,150,90, '#efe6cf', '#7a6a52', 'Casa', {doorX: 820});
    drawBuilding(ctx, 40,420,170,100, '#efe6cf', '#8a6a52', 'Tienda / casas', {doorX: 110});

    // sign pointing down
    ctx.fillStyle='#7a5a32'; ctx.fillRect(520,500,8,40);
    ctx.fillStyle='#f6efd8'; ctx.strokeStyle='#6a5335'; ctx.lineWidth=2;
    roundRect(ctx, 500, 476, 120, 28, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle='#4a3a1a'; ctx.font='bold 11px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText('Fuente Nueva ↓', 560, 494);
  }

  function drawFuenteGround(ctx, W, H) {
    const sky = ctx.createLinearGradient(0,0,0,110);
    sky.addColorStop(0,'#b9ddf2'); sky.addColorStop(1,'#e7f1d5');
    ctx.fillStyle = sky; ctx.fillRect(0,0,W,110);
    ctx.fillStyle='#a7b97a'; ctx.beginPath(); ctx.moveTo(0,110); ctx.quadraticCurveTo(160,60,320,100); ctx.quadraticCurveTo(520,55,700,100); ctx.quadraticCurveTo(860,70,W,100); ctx.lineTo(W,110); ctx.closePath(); ctx.fill();
    const ground = ctx.createLinearGradient(0,110,0,H);
    ground.addColorStop(0,'#d8cfb2'); ground.addColorStop(1,'#c8bc98');
    ctx.fillStyle=ground; ctx.fillRect(0,110,W,H-110);
    // plaza-like area around fountain
    ctx.fillStyle='#ddd5bd'; roundRect(ctx, 60, 350, 220, 170, 16); ctx.fill();
    ctx.strokeStyle='rgba(120,100,70,0.16)'; ctx.lineWidth=2;
    for(let x=70;x<270;x+=35){ ctx.beginPath(); ctx.moveTo(x,360); ctx.lineTo(x,510); ctx.stroke(); }
    for(let y=360;y<520;y+=35){ ctx.beginPath(); ctx.moveTo(70,y); ctx.lineTo(270,y); ctx.stroke(); }
    // road/path
    ctx.fillStyle='#b9aa8b'; ctx.fillRect(0,260,960,80);
    ctx.strokeStyle='rgba(255,245,210,0.7)'; ctx.lineWidth=3; ctx.setLineDash([14,12]);
    ctx.beginPath(); ctx.moveTo(10,300); ctx.lineTo(950,300); ctx.stroke(); ctx.setLineDash([]);
    // path to finca
    ctx.fillStyle='rgba(140,110,70,0.28)';
    ctx.beginPath(); ctx.moveTo(100,520); ctx.quadraticCurveTo(100,470,120,430); ctx.lineTo(165,430); ctx.quadraticCurveTo(145,470,145,520); ctx.closePath(); ctx.fill();
    // top exit to plaza
    ctx.fillStyle='rgba(255,248,220,0.88)'; roundRect(ctx, 400, 82, 160, 24, 8); ctx.fill();
    ctx.fillStyle='#5a4a2a'; ctx.font='bold 12px Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillText('↑ A la plaza', 480, 98);
    // trees
    drawTownTree(ctx, 320,170); drawTownTree(ctx,620,170); drawTownTree(ctx,860,360);
    // label
    ctx.fillStyle='rgba(60,45,25,0.12)'; ctx.font='bold 28px VT323, monospace'; ctx.textAlign='center'; ctx.fillText('FUENTE NUEVA', 470, 150);
  }

  function drawFuenteBuildings(ctx) {
    // Bar El Macizo
    drawBuilding(ctx, 430,430,170,90, '#f2e6c6', '#8a5a3a', 'Bar El Macizo', {doorX: 500});
    // beer sign
    ctx.fillStyle='#f7d36a'; ctx.fillRect(505,452,30,18);
    ctx.fillStyle='#6a3e1e'; ctx.font='bold 10px Nunito,sans-serif'; ctx.textAlign='center'; ctx.fillText('BAR',520,464);

    // other houses
    drawBuilding(ctx, 730,120,170,110, '#efe6cf', '#7a6a52', 'Casas', {doorX: 800});
    drawBuilding(ctx, 40,120,180,90, '#efe6cf', '#7a6a52', 'Casas', {doorX: 120});

    // sign to finca
    ctx.fillStyle='#7a5a32'; ctx.fillRect(58,452,8,50);
    ctx.fillStyle='#f6efd8'; ctx.strokeStyle='#6a5335'; ctx.lineWidth=2;
    roundRect(ctx, 20, 430, 90, 28, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle='#4a3a1a'; ctx.font='bold 11px Nunito,sans-serif'; ctx.textAlign='center';
    ctx.fillText('LA SOLANA',65,443);
    ctx.fillText('→ camino',65,455);
  }

  function drawFountain(ctx) {
    const x=140, y=470;
    ctx.fillStyle='rgba(0,0,0,0.15)'; ctx.beginPath(); ctx.ellipse(x,y+24,42,12,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#cfc8b8'; ctx.beginPath(); ctx.ellipse(x,y+10,38,14,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#9e9686'; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle='#8fd0ea'; ctx.beginPath(); ctx.ellipse(x,y+6,28,9,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#d8d2c4'; ctx.fillRect(x-8,y-28,16,34);
    ctx.fillStyle='#cfc8b8'; ctx.beginPath(); ctx.ellipse(x,y-28,18,7,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#8fd0ea'; ctx.beginPath(); ctx.ellipse(x,y-30,12,4,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#a8e2f6'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(x,y-30); ctx.quadraticCurveTo(x+10,y-18,x+14,y-2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x,y-30); ctx.quadraticCurveTo(x-10,y-18,x-14,y-2); ctx.stroke();
    ctx.fillStyle='rgba(60,45,25,0.45)'; ctx.font='bold 14px Nunito,sans-serif'; ctx.textAlign='center';
    ctx.fillText('Fuente Nueva', 140, 540);
  }

  // --------------------------------------------------
  // INTERIORS
  // --------------------------------------------------
  function drawInteriorBase(ctx, W, H, wallColor, floorColor, title) {
    ctx.fillStyle = wallColor;
    ctx.fillRect(0,0,W,H);
    // floor
    ctx.fillStyle = floorColor;
    ctx.fillRect(70,120,820,430);
    ctx.strokeStyle = 'rgba(0,0,0,0.12)';
    ctx.lineWidth = 2;
    ctx.strokeRect(70,120,820,430);
    // floor tiles/planks
    ctx.strokeStyle = 'rgba(80,60,40,0.10)';
    for (let y=150; y<540; y+=30) { ctx.beginPath(); ctx.moveTo(80,y); ctx.lineTo(880,y); ctx.stroke(); }
    for (let x=110; x<880; x+=60) { ctx.beginPath(); ctx.moveTo(x,130); ctx.lineTo(x,540); ctx.stroke(); }
    // title
    ctx.fillStyle = 'rgba(60,42,24,0.8)';
    ctx.font = 'bold 28px VT323, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(title, W/2, 92);
    // exit mat
    ctx.fillStyle = '#c9b48a';
    roundRect(ctx, 430, 500, 100, 34, 6); ctx.fill();
    ctx.fillStyle = '#5a4528'; ctx.font='bold 12px Nunito, sans-serif';
    ctx.fillText('↓ Salir', 480, 522);
  }

  function drawBarInterior(ctx, W, H) {
    drawInteriorBase(ctx, W, H, '#7a5a42', '#d8c9a8', 'BAR EL MACIZO');
    // bar counter
    ctx.fillStyle = '#8a5a3a'; ctx.fillRect(370, 170, 220, 90);
    ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 3; ctx.strokeRect(370,170,220,90);
    ctx.fillStyle = '#a06c48'; ctx.fillRect(370,170,220,18);
    // taps/bottles
    ctx.fillStyle = '#d9d2c0'; ctx.fillRect(430,145,10,25); ctx.fillRect(470,145,10,25); ctx.fillRect(510,145,10,25);
    ctx.fillStyle = '#e8c44a'; ctx.beginPath(); ctx.arc(435,140,5,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(475,140,5,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(515,140,5,0,Math.PI*2); ctx.fill();
    // shelf
    ctx.fillStyle = '#6a462c'; ctx.fillRect(390,130,180,8);
    // menu sign
    ctx.fillStyle = '#f6efd8'; roundRect(ctx, 700, 150, 140, 70, 8); ctx.fill();
    ctx.strokeStyle = '#8a7658'; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle = '#5a3a1e'; ctx.font='bold 14px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText('Menú', 770, 172);
    ctx.font='13px Nunito, sans-serif';
    ctx.fillText('🍺 Cerveza: 2€', 770, 194);
    ctx.fillText('Pulsa E en barra', 770, 212);
    // tables
    drawTable(ctx, 220,340); drawTable(ctx, 620,340); drawTable(ctx, 420,390);
    // stools
    drawStool(ctx, 255, 405); drawStool(ctx, 655, 405); drawStool(ctx, 455, 455);
    // poster
    ctx.fillStyle='#2f6a3a'; ctx.fillRect(140,160,70,100); ctx.strokeStyle='#d8d0b0'; ctx.lineWidth=3; ctx.strokeRect(140,160,70,100);
    ctx.fillStyle='#f4e8b0'; ctx.font='bold 10px Nunito,sans-serif'; ctx.textAlign='center';
    ctx.fillText('HOY',175,190); ctx.fillText('FÚTBOL',175,206); ctx.fillText('EN LA',175,222); ctx.fillText('TELE',175,238);
    // entities
    drawInteriorEntities(ctx);
  }

  function drawTable(ctx, x, y) {
    ctx.fillStyle='rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.ellipse(x+45,y+44,46,12,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#8b5e3c'; roundRect(ctx,x,y,90,40,8); ctx.fill();
    ctx.strokeStyle='#6a4528'; ctx.lineWidth=2; ctx.stroke();
    // mugs
    ctx.fillStyle='#e8d9a8'; ctx.fillRect(x+20,y+10,10,14); ctx.fillRect(x+58,y+10,10,14);
    ctx.fillStyle='#f2c94c'; ctx.fillRect(x+21,y+12,8,6); ctx.fillRect(x+59,y+12,8,6);
  }
  function drawStool(ctx, x, y) {
    ctx.fillStyle='rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.ellipse(x,y+10,14,5,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#a06a46'; ctx.beginPath(); ctx.ellipse(x,y,14,6,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#6a4528'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x,y+6); ctx.lineTo(x,y+18); ctx.stroke();
  }

  function drawHealthInterior(ctx, W, H) {
    drawInteriorBase(ctx, W, H, '#d7e6ea', '#eef6f8', 'CENTRO DE SALUD');
    // desk
    ctx.fillStyle='#d8ccb8'; ctx.fillRect(660,220,120,90); ctx.strokeStyle='#9a8d7a'; ctx.lineWidth=2; ctx.strokeRect(660,220,120,90);
    ctx.fillStyle='#b9dbe8'; ctx.fillRect(690,180,60,35); ctx.strokeStyle='#8aa8b4'; ctx.strokeRect(690,180,60,35);
    // cross poster
    ctx.fillStyle='#ffffff'; ctx.fillRect(430,150,100,100); ctx.strokeStyle='#c8d6da'; ctx.lineWidth=3; ctx.strokeRect(430,150,100,100);
    ctx.fillStyle='#d84a4a'; ctx.fillRect(472,165,16,70); ctx.fillRect(445,192,70,16);
    ctx.fillStyle='#5a6a70'; ctx.font='bold 12px Nunito, sans-serif'; ctx.textAlign='center'; ctx.fillText('CONSULTA', 480, 270);
    // bed
    ctx.fillStyle='#d8d0c0'; ctx.fillRect(170,240,150,70); ctx.strokeStyle='#a89f90'; ctx.lineWidth=2; ctx.strokeRect(170,240,150,70);
    ctx.fillStyle='#f2f6fa'; ctx.fillRect(180,250,60,20);
    ctx.fillStyle='#9fd0e6'; ctx.fillRect(180,275,130,28);
    // cabinet
    ctx.fillStyle='#e8eef0'; ctx.fillRect(120,150,40,80); ctx.strokeStyle='#b8c8cc'; ctx.strokeRect(120,150,40,80);
    // hint
    ctx.fillStyle='#5a6a70'; ctx.font='13px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText('Acércate a la sanitaria y pulsa E para curarte.', 480, 450);
    drawInteriorEntities(ctx);
  }

  function drawHouseInterior(ctx, W, H, title) {
    drawInteriorBase(ctx, W, H, '#8a6a52', '#dccfb4', title);
    // bed
    drawBed(ctx, 180, 220, 120, 80);
    // table
    drawTable(ctx, 560, 300);
    // wardrobe
    ctx.fillStyle='#8a6648'; ctx.fillRect(700,160,90,120); ctx.strokeStyle='#5a3e28'; ctx.lineWidth=2; ctx.strokeRect(700,160,90,120);
    ctx.beginPath(); ctx.moveTo(745,160); ctx.lineTo(745,280); ctx.stroke();
    ctx.fillStyle='#d8c060'; ctx.fillRect(738,220,5,5); ctx.fillRect(748,220,5,5);
    // rug
    ctx.fillStyle='rgba(150,90,60,0.2)'; ctx.beginPath(); ctx.ellipse(480,390,120,45,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#5a4a38'; ctx.font='13px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText('Tu casa en el pueblo. Pulsa E en la cama para dormir.', 480, 455);
    drawInteriorEntities(ctx);
  }

  function drawCortijoInterior(ctx, W, H) {
    drawInteriorBase(ctx, W, H, '#7f634d', '#dbcba8', 'CORTIJO LOS RASILLOS');
    // beds for 4
    drawBed(ctx, 160, 210, 120, 80, 'Cama');
    drawBed(ctx, 650, 220, 160, 90, 'Camas');
    // table
    drawTable(ctx, 400, 330);
    // fireplace
    ctx.fillStyle='#8a6a5a'; ctx.fillRect(430,130,100,70); ctx.strokeStyle='#5a4035'; ctx.lineWidth=2; ctx.strokeRect(430,130,100,70);
    ctx.fillStyle='#3a2a22'; ctx.fillRect(455,160,50,40);
    ctx.fillStyle='#f2a04a'; ctx.beginPath(); ctx.ellipse(480,190,14,10,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#f2d06a'; ctx.beginPath(); ctx.ellipse(480,193,8,6,0,0,Math.PI*2); ctx.fill();
    // tools on wall
    ctx.strokeStyle='#7a6a58'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(120,170); ctx.lineTo(120,240); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(150,170); ctx.lineTo(145,240); ctx.stroke();
    // note
    ctx.fillStyle='#5a4a38'; ctx.font='13px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText('Aquí descansan Jesús, Adrián, Pablo y tú. Pulsa E en una cama para dormir.', 480, 455);
    drawInteriorEntities(ctx);
  }

  function drawBed(ctx, x, y, w, h, label) {
    ctx.fillStyle='rgba(0,0,0,0.12)'; ctx.fillRect(x+5,y+h+4,w,8);
    ctx.fillStyle='#8a5a3a'; ctx.fillRect(x,y,w,h); ctx.strokeStyle='#5a3a22'; ctx.lineWidth=2; ctx.strokeRect(x,y,w,h);
    ctx.fillStyle='#f0eadf'; ctx.fillRect(x+8,y+8,w-16,22);
    ctx.fillStyle='#8fb0d8'; ctx.fillRect(x+8,y+34,w-16,h-42);
    ctx.fillStyle='#7aa0c8'; ctx.fillRect(x+8,y+34,w-16,10);
    if (label) { ctx.fillStyle='#6a5a48'; ctx.font='11px Nunito,sans-serif'; ctx.textAlign='center'; ctx.fillText(label, x+w/2, y+h+18); }
  }

  function drawInteriorEntities(ctx) {
    const entities = [];
    for (const n of state.npcs) if (n.present) entities.push({type:'npc', y:n.y+n.h, n});
    entities.push({type:'player', y: state.player.y + state.player.h});
    entities.sort((a,b)=>a.y-b.y);
    for (const e of entities) { if (e.type==='npc') drawNpc(ctx, e.n); else drawPlayer(ctx); }
  }

  // --------------------------------------------------
  // PLAYER / NPC / OVERLAYS RENDER
  // --------------------------------------------------
  function drawNpc(ctx, n) {
    const bob = (n.mood === 'work' && state.energy > 0) ? Math.sin(Date.now()/220 + n.x) * 1.5 : 0;
    const x = n.x, y = n.y;

    // shadow
    ctx.fillStyle='rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.ellipse(x+n.w/2, y+n.h+2, 12,5,0,0,Math.PI*2); ctx.fill();

    // legs
    ctx.strokeStyle='#4a5565'; ctx.lineWidth=4; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(x+10,y+20); ctx.lineTo(x+9,y+30); ctx.moveTo(x+18,y+20); ctx.lineTo(x+19,y+30); ctx.stroke();
    // boots
    ctx.fillStyle='#5a3e2a'; ctx.fillRect(x+6,y+28,6,4); ctx.fillRect(x+16,y+28,6,4);

    // body
    ctx.fillStyle = n.shirt || '#888';
    ctx.fillRect(x+6,y+10+bob,16,14);
    // arms
    ctx.strokeStyle='#e8c8a0'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(x+6,y+13+bob); ctx.lineTo(x+1,y+22+bob); ctx.moveTo(x+22,y+13+bob); ctx.lineTo(x+27,y+22+bob); ctx.stroke();

    // head
    ctx.fillStyle='#e8c49a'; ctx.beginPath(); ctx.arc(x+14,y+4+bob,7,0,Math.PI*2); ctx.fill();

    // hair
    if (n.hairStyle === 'white') {
      ctx.fillStyle = n.hair;
      ctx.beginPath(); ctx.arc(x+14,y+2+bob,7,Math.PI,Math.PI*2); ctx.lineTo(x+21,y+5+bob); ctx.quadraticCurveTo(x+14,y-1+bob,x+7,y+5+bob); ctx.closePath(); ctx.fill();
      ctx.fillRect(x+6,y+2+bob,2,5); ctx.fillRect(x+20,y+2+bob,2,5);
      ctx.strokeStyle='#e8e8e8'; ctx.lineWidth=1.2;
      ctx.beginPath(); ctx.moveTo(x+10,y+1+bob); ctx.lineTo(x+13,y+0+bob); ctx.moveTo(x+15,y+0+bob); ctx.lineTo(x+18,y+1+bob); ctx.stroke();
    } else if (n.hairStyle === 'modern') {
      // Pablo modern haircut
      ctx.fillStyle = n.hair;
      ctx.beginPath();
      ctx.moveTo(x+7,y+4+bob);
      ctx.quadraticCurveTo(x+9,y-4+bob,x+14,y-5+bob);
      ctx.quadraticCurveTo(x+20,y-4+bob,x+21,y+3+bob);
      ctx.quadraticCurveTo(x+18,y+0+bob,x+14,y-1+bob);
      ctx.quadraticCurveTo(x+10,y+0+bob,x+7,y+4+bob);
      ctx.fill();
      ctx.fillStyle='rgba(0,0,0,0.08)'; ctx.fillRect(x+7,y+2+bob,2,3); ctx.fillRect(x+19,y+2+bob,2,3);
    } else if (n.hairStyle === 'classic') {
      // Adrian classic haircut
      ctx.fillStyle = n.hair;
      ctx.beginPath(); ctx.arc(x+14,y+2+bob,7,Math.PI,Math.PI*2); ctx.lineTo(x+21,y+4+bob); ctx.quadraticCurveTo(x+18,y+1+bob,x+14,y+0+bob); ctx.quadraticCurveTo(x+10,y+1+bob,x+7,y+4+bob); ctx.closePath(); ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,0.25)'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(x+11,y-2+bob); ctx.lineTo(x+10,y+2+bob); ctx.stroke();
    } else {
      ctx.fillStyle = n.hair || '#5a3a2a';
      ctx.beginPath(); ctx.arc(x+14,y+2+bob,7,Math.PI,Math.PI*2); ctx.lineTo(x+21,y+5+bob); ctx.quadraticCurveTo(x+14,y-1+bob,x+7,y+5+bob); ctx.closePath(); ctx.fill();
    }

    // glasses (Adrian)
    if (n.glasses) {
      ctx.strokeStyle='#3a2f2a'; ctx.lineWidth=1.2;
      ctx.strokeRect(x+9.5,y+2+bob,3.5,3); ctx.strokeRect(x+15,y+2+bob,3.5,3);
      ctx.beginPath(); ctx.moveTo(x+13,y+3.5+bob); ctx.lineTo(x+15,y+3.5+bob); ctx.stroke();
    }

    // eyes
    ctx.fillStyle='#2f2a22';
    const eyeDir = n.dir === 'left' ? -1 : n.dir === 'right' ? 1 : 0;
    ctx.fillRect(x+11+eyeDir, y+4+bob, 1.5, 1.5);
    ctx.fillRect(x+16+eyeDir, y+4+bob, 1.5, 1.5);

    // name
    ctx.fillStyle='rgba(255,250,230,0.94)';
    ctx.font='bold 11px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText(n.name, x+14, y-10+bob);

    // icon hint
    if (n.role === 'javi') { ctx.font='12px serif'; ctx.fillText('🐭', x+30, y+4+bob); }
  }

  function drawPlayer(ctx) {
    const p = state.player;
    const bob = p.moving ? Math.sin(p.bob) * 2 : 0;
    const x=p.x, y=p.y;
    // shadow
    ctx.fillStyle='rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.ellipse(x+p.w/2, y+p.h+2, 12,5,0,0,Math.PI*2); ctx.fill();
    // legs
    const legOffset = p.moving ? Math.sin(p.bob) * 3 : 0;
    ctx.strokeStyle='#4a5a6a'; ctx.lineWidth=4; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(x+10,y+20); ctx.lineTo(x+9-legOffset,y+30); ctx.moveTo(x+18,y+20); ctx.lineTo(x+19+legOffset,y+30); ctx.stroke();
    ctx.fillStyle='#5a3e2a'; ctx.fillRect(x+5-legOffset,y+28,7,4); ctx.fillRect(x+16+legOffset,y+28,7,4);
    // body
    ctx.fillStyle='#dce8f0'; ctx.fillRect(x+6,y+10+bob,16,14);
    ctx.fillStyle='#b8c8d8'; ctx.fillRect(x+12,y+10+bob,4,5);
    // arms
    ctx.strokeStyle='#e8c8a0'; ctx.lineWidth=3;
    const armSwing = p.moving ? Math.sin(p.bob) * 3 : 0;
    ctx.beginPath(); ctx.moveTo(x+6,y+13+bob); ctx.lineTo(x+1,y+22-armSwing+bob); ctx.moveTo(x+22,y+13+bob); ctx.lineTo(x+27,y+22+armSwing+bob); ctx.stroke();
    // head
    ctx.fillStyle='#e8c49a'; ctx.beginPath(); ctx.arc(x+14,y+4+bob,7,0,Math.PI*2); ctx.fill();
    // hair
    ctx.fillStyle='#2f2a22';
    ctx.beginPath(); ctx.arc(x+14,y+2+bob,7,Math.PI,Math.PI*2); ctx.lineTo(x+21,y+4+bob); ctx.quadraticCurveTo(x+14,y-2+bob,x+7,y+4+bob); ctx.closePath(); ctx.fill();
    // cap
    ctx.fillStyle='#8a6a3a'; ctx.fillRect(x+6,y-1+bob,16,3); ctx.fillRect(x+9,y-5+bob,10,4);
    // eyes
    ctx.fillStyle='#2f2a22';
    const eyeDir = p.dir === 'left' ? -1 : p.dir === 'right' ? 1 : 0;
    ctx.fillRect(x+11+eyeDir, y+3+bob, 1.5, 1.5); ctx.fillRect(x+16+eyeDir, y+3+bob, 1.5, 1.5);

    // carried sack
    if (state.carried > 0) {
      const fullness = clamp(state.carried / getCapacity(), 0, 1);
      const sackH = 10 + fullness * 8;
      ctx.fillStyle='#c8a86a'; ctx.beginPath(); ctx.ellipse(x+14,y+12+bob,7,sackH/2,0,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle='#9a7a4a'; ctx.lineWidth=1.5; ctx.stroke();
      ctx.fillStyle='#7a9235'; ctx.beginPath(); ctx.ellipse(x+14,y+8+bob,4,3,0,0,Math.PI*2); ctx.fill();
    }

    // tool
    if (hasTool('vibrator')) {
      ctx.strokeStyle='#7a7a7a'; ctx.lineWidth=3;
      ctx.beginPath(); ctx.moveTo(x+24, y-2+bob); ctx.lineTo(x+30, y+24+bob); ctx.stroke();
      ctx.fillStyle='#4a8a4a'; ctx.fillRect(x+26,y-2+bob,6,8);
    } else if (hasTool('stick')) {
      ctx.strokeStyle='#9a7a4a'; ctx.lineWidth=2.5; ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(x+24, y-6+bob); ctx.lineTo(x+30, y+26+bob); ctx.stroke();
    }

    ctx.fillStyle='rgba(255,250,230,0.92)'; ctx.font='bold 11px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText('Tú', x+14, y-12+bob);
  }

  function drawParticles(ctx) {
    for (const p of state.particles) {
      const alpha = clamp(p.life / (p.maxLife || 0.8), 0, 1);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.r, p.r * 1.25, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawLabels(ctx) {
    if (state.dialogueActive || state.shopOpen || state.campaignOver) return;
    const p = state.player;
    const px = p.x + p.w / 2;
    const py = p.y + p.h / 2;

    const npc = nearestNpc(56);
    if (npc) drawHint(ctx, npc.x + npc.w/2, npc.y - 18, 'E: Hablar con ' + npc.name);

    if (state.scene === 'finca') {
      let best = null, bestDist = Infinity;
      for (const t of state.trees) { if (t.olives <= 0) continue; const d = dist(t.x, t.y, px, py); if (d < 60 && d < bestDist) { best = t; bestDist = d; } }
      if (best && !npc) drawHint(ctx, best.x, best.y - 56, state.carried >= getCapacity() ? 'Saco lleno' : 'ESPACIO: varear');
      if (isNearTrailer() && state.carried > 0 && !npc) drawHint(ctx, state.trailer.x + state.trailer.w/2, state.trailer.y - 18, 'Soltar aceituna (auto)');
      if (isNearRect(400,18,150,90,20) && !npc) drawHint(ctx, 475, 120, 'E: Entrar al Cortijo Los Rasillos');
      if (isNearExitBottom() && !npc) drawHint(ctx, 490, 520, 'E: Ir a Fuente Nueva');
    } else if (state.scene === 'plaza') {
      if (isNearRect(700,240,140,110,24) && !npc) drawHint(ctx, 770, 225, 'E: Entrar al centro de salud');
      if (isNearRect(360,120,170,90,24) && !npc) drawHint(ctx, 445, 108, 'E: Entrar a tu casa');
      if (isNearExitBottom() && !npc) drawHint(ctx, 485, 520, 'E: Ir a la Fuente Nueva');
      if (!state.flags.acceptedJob && !npc) drawHint(ctx, 470, 255, 'Busca a Jesús (pelo blanco)');
    } else if (state.scene === 'fuente') {
      if (isNearRect(430,430,170,90,24) && !npc) drawHint(ctx, 515, 418, 'E: Entrar al Bar El Macizo');
      if (isNearRect(80,440,90,80,30) && !npc) drawHint(ctx, 120, 418, state.flags.acceptedJob ? 'E: Ir a La Solana' : 'Habla con Jesús primero');
      if (isNearExitTop() && !npc) drawHint(ctx, 480, 108, 'E: Volver a la plaza');
    } else if (state.scene === 'bar') {
      if (isNearBarCounter() && !npc) drawHint(ctx, 480, 150, 'E: Pedir cerveza (2€)');
      if (isNearExitBottom() && !npc) drawHint(ctx, 480, 520, 'E: Salir a la Fuente Nueva');
    } else if (state.scene === 'salud') {
      if (isNearRect(680,230,120,90,30) && !npc) drawHint(ctx, 740, 210, 'E: Curarte');
      if (isNearExitBottom() && !npc) drawHint(ctx, 480, 520, 'E: Salir a la plaza');
    } else if (state.scene === 'casa_pueblo') {
      if (isNearBed() && !npc) drawHint(ctx, 240, 200, 'E: Dormir');
      if (isNearExitBottom() && !npc) drawHint(ctx, 480, 520, 'E: Salir a la plaza');
    } else if (state.scene === 'cortijo') {
      if (isNearBed() && !npc) drawHint(ctx, 740, 200, 'E: Dormir');
      if (isNearExitBottom() && !npc) drawHint(ctx, 480, 520, 'E: Salir a la finca');
    }
  }

  function drawHint(ctx, x, y, label) {
    ctx.font = 'bold 12px Nunito, sans-serif';
    ctx.textAlign = 'center';
    const tw = ctx.measureText(label).width;
    const bx = x - tw / 2 - 8;
    const by = y;
    ctx.fillStyle = 'rgba(43, 35, 18, 0.75)';
    roundRect(ctx, bx, by, tw + 16, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#fff8d8';
    ctx.fillText(label, x, by + 14);
  }

  function drawVignette(ctx, W, H) {
    const g = ctx.createRadialGradient(W/2, H/2, H*0.25, W/2, H/2, H*0.85);
    g.addColorStop(0,'rgba(0,0,0,0)');
    g.addColorStop(1,'rgba(40,30,10,0.18)');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,W,H);

    // bottom hint bar
    ctx.fillStyle = 'rgba(43, 35, 18, 0.50)';
    ctx.fillRect(0, H - 28, W, 28);
    ctx.fillStyle = 'rgba(255,248,220,0.95)';
    ctx.font = '13px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(getContextHint(), W/2, H - 10);
  }

  function getContextHint() {
    if (state.dialogueActive) return 'Pulsa E, ESPACIO o ENTER para continuar';
    if (state.shopOpen) return 'Compra mejoras para la siguiente campaña';
    if (state.campaignOver) return 'Campaña completada';
    if (state.scene === 'plaza') {
      if (!state.flags.acceptedJob) return 'Plaza: busca a Jesús (pelo blanco) y habla con él (E). Javi El Ratón está en el Ayuntamiento.';
      return 'Plaza: entra al centro de salud, a tu casa, o baja a la Fuente Nueva.';
    }
    if (state.scene === 'fuente') return 'Fuente Nueva: entra al Bar El Macizo o coge el camino a La Solana.';
    if (state.scene === 'bar') return 'Bar El Macizo: acércate a la barra y pulsa E para tomarte una cerveza (2€).';
    if (state.scene === 'salud') return 'Centro de salud: habla con la sanitaria para curarte.';
    if (state.scene === 'casa_pueblo') return 'Tu casa: acércate a la cama y pulsa E para dormir.';
    if (state.scene === 'cortijo') return 'Cortijo Los Rasillos: aquí podéis dormir Jesús, Adrián, Pablo y tú.';
    // finca
    if (state.energy <= 0) return 'Estás agotado: entra al Cortijo Los Rasillos y duerme. Pablo y Adrián también paran.';
    if (isNearTrailer() && state.carried > 0) return 'Estás en el remolque: la aceituna se descarga sola.';
    if (state.carried >= getCapacity()) return 'Saco lleno: lleva la aceituna al remolque.';
    if (state.health <= 15) return 'Estás herido: vuelve al pueblo e id al centro de salud.';
    return 'WASD/Flechas: moverte · ESPACIO/E: varear o interactuar · Entra al cortijo para dormir.';
  }

  // --------------------------------------------------
  // LOOP
  // --------------------------------------------------
  function loop(timestamp) {
    const dt = Math.min(0.05, (timestamp - state.lastTime) / 1000 || 0.016);
    state.lastTime = timestamp;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  function init() {
    setupInput();
    state.trees = makeTrees();
    state.npcs = makeNpcsForScene('plaza');
    window.__solana = { state, TOOLS, CAMPAIGNS };
    requestAnimationFrame(loop);
    showScreen('screen-title');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
