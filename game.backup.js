// ===========================================
// LA SOLANA - juego incremental 2D (canvas)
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
      goalKg: 120,
      pricePerKg: 0.55,
      days: 6,
      intro: [
        { speaker: 'Jesús', portrait: '👴', text: 'Pues ya estamos en La Solana. Esta finca es humilde, pero da buen aceite y buen jornal.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Tú tira con tu vara. Pablo y Adrián, cuando puedan, te echan una mano. Aquí se ayuda el que puede.' },
        { speaker: 'Pablo', portrait: '🧑', text: 'Yo voy a mano, que se me da bien rematar el suelo. ¡Vamos a dejar esto fino!' },
        { speaker: 'Adrián', portrait: '🧔', text: 'Yo también voy a mano. Si me ves con gafas y poca prisa, no te fíes: rindo lo mío.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Para empezar, con <span class="hl">120 kilos</span> vamos bien. Al tajo.' }
      ],
      outro: [
        { speaker: 'Jesús', portrait: '👴', text: '¡Muy bien, muchacho! Para ser el primero no ha estado nada mal. Se nota que le echas ganas.' },
        { speaker: 'Pablo', portrait: '🧑', text: '¿Has visto? Cuando nos ponemos, la aceituna vuela.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Cobra lo tuyo, que te lo has ganado. Y descansa, que mañana hay más.' }
      ]
    },
    {
      name: 'Campaña 2 · Cogiendo el ritmo',
      goalKg: 260,
      pricePerKg: 0.60,
      days: 7,
      intro: [
        { speaker: 'Adrián', portrait: '🧔', text: 'Esta campaña hay más aceituna. Si te compras algo mejor en el pueblo, te va a ahorrar la espalda.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Eso. <span class="hl">260 kilos</span> para esta campaña. Con calma y buena letra.' },
        { speaker: 'Pablo', portrait: '🧑', text: 'Hoy me he peinado para la foto... pero la aceituna no perdona. ¡Vamos!' }
      ],
      outro: [
        { speaker: 'Jesús', portrait: '👴', text: 'Míralo... ya te mueves por la finca como si llevaras aquí toda la vida.' },
        { speaker: 'Adrián', portrait: '🧔', text: 'Pues sí. Ya no pareces el chaval que se bajó ayer del autobús.' }
      ]
    },
    {
      name: 'Campaña 3 · Temporada buena',
      goalKg: 480,
      pricePerKg: 0.68,
      days: 8,
      intro: [
        { speaker: 'Jesús', portrait: '👴', text: 'Este año ha llovido bien. Los olivos vienen cargaditos, ¡mira qué hermosura!' },
        { speaker: 'Jesús', portrait: '👴', text: 'Vamos a por una buena: <span class="hl">480 kilos</span>. Si llegamos, esta campaña nos da un respiro.' },
        { speaker: 'Pablo', portrait: '🧑', text: 'Si hace falta me quedo hasta el último olivo. Bueno... si no me lía mi hermano.' }
      ],
      outro: [
        { speaker: 'Jesús', portrait: '👴', text: 'Qué campaña más buena, hijo. Hacía años que no veía la finca tan alegre.' },
        { speaker: 'Jesús', portrait: '👴', text: 'Sabes... yo ya voy teniendo una edad. Me da gusto ver a alguien joven cuidando La Solana.' }
      ]
    },
    {
      name: 'Campaña 4 · La decisión',
      goalKg: 750,
      pricePerKg: 0.75,
      days: 9,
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

  const state = {
    screen: 'title',
    location: 'pueblo', // 'pueblo' | 'finca'
    campaignIndex: 0,
    day: 1,
    money: 0,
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
    player: { x: 480, y: 420, w: 28, h: 28, speed: 170, dir: 'down', moving: false, bob: 0 },
    trees: [],
    trailer: { x: 430, y: 470, w: 120, h: 70 },
    particles: [],
    lastTime: 0,
    actionCooldown: 0,
    depositCooldown: 0,
    shake: 0,
    hurtCooldown: 0,
    npcTalkCooldown: 0,
    flags: {
      introDone: false,
      metJesus: false,
      acceptedJob: false,
      firstFarmArrival: false,
    },
    npcs: [],
  };

  function currentCampaign() { return CAMPAIGNS[state.campaignIndex]; }
  function getTool(id) { return TOOLS.find(t => t.id === id); }
  function hasTool(id) { return state.ownedTools.includes(id); }
  function getPower() { let p = 1; for (const id of state.ownedTools) { const t = getTool(id); if (t && t.power > p) p = t.power; } return p; }
  function getCapacity() { let c = 12; for (const id of state.ownedTools) { const t = getTool(id); if (t && t.capacity > c) c = t.capacity; } return c; }
  function energyCostPerHit() { const power = getPower(); if (power >= 5) return 4; if (power >= 3) return 5; if (power >= 2) return 6; return 7; }
  // --------------------------------------------------
  // MUNDO / NPCs
  // --------------------------------------------------
  function makeTrees() {
    const positions = [
      [120, 150], [240, 140], [360, 150], [600, 140], [720, 150], [840, 145],
      [100, 270], [220, 285], [340, 270], [500, 285], [640, 270], [760, 285], [860, 270],
      [140, 400], [280, 410], [700, 400], [820, 410],
      [60, 340], [900, 340]
    ];
    return positions.map((p, i) => ({ id:i, x:p[0], y:p[1], radius:34, olives:randInt(8,14), maxOlives:14, sway:Math.random()*Math.PI*2 }));
  }
  function resetTrees() { for (const t of state.trees) { t.olives = randInt(6,14); t.maxOlives = 14; } }
  function restoreSomeTrees() {
    let restored = 0;
    for (const t of state.trees) {
      if (t.olives < 6) { t.olives = Math.min(t.maxOlives, t.olives + randInt(4,8)); restored++; }
    }
    if (restored === 0) { for (let i=0;i<6;i++){ const t=choice(state.trees); t.olives=Math.min(t.maxOlives,t.olives+randInt(2,5)); } }
  }

  function makeTownNpcs() {
    return [
      { id:'jesus', name:'Jesús', role:'jesus', x: 470, y: 300, w:28, h:28, dir:'down', shirt:'#7a5a3a', hair:'#ececec', hairStyle:'white', glasses:false, present:true, mood:'idle', dialogKind:'jesusTown' },
      { id:'pablo', name:'Pablo', role:'pablo', x: 540, y: 350, w:28, h:28, dir:'left', shirt:'#4f7ea8', hair:'#1f1d1a', hairStyle:'modern', glasses:false, present:true, mood:'idle', dialogKind:'pabloTown' },
      { id:'adrian', name:'Adrián', role:'adrian', x: 620, y: 320, w:28, h:28, dir:'down', shirt:'#6a7a4a', hair:'#5a3f2a', hairStyle:'classic', glasses:true, present:true, mood:'idle', dialogKind:'adrianTown' },
      { id:'vecino', name:'Vecino', role:'villager', x: 220, y: 360, w:28, h:28, dir:'right', shirt:'#7a6a5a', hair:'#6a4a2a', hairStyle:'short', glasses:false, present:true, mood:'idle', dialogKind:'villager' },
    ];
  }

  function makeFarmNpcs() {
    return [
      { id:'jesus', name:'Jesús', role:'jesus', x: 520, y: 150, w:28, h:28, dir:'down', shirt:'#7a5a3a', hair:'#ececec', hairStyle:'white', glasses:false, present:true, mood:'work', dialogKind:'jesusFarm' },
      { id:'pablo', name:'Pablo', role:'pablo', x: 250, y: 260, w:28, h:28, dir:'down', shirt:'#4f7ea8', hair:'#1f1d1a', hairStyle:'modern', glasses:false, present:true, mood:'work', dialogKind:'pabloFarm', workCooldown: rand(1.5, 3.5) },
      { id:'adrian', name:'Adrián', role:'adrian', x: 700, y: 290, w:28, h:28, dir:'down', shirt:'#6a7a4a', hair:'#5a3f2a', hairStyle:'classic', glasses:true, present:true, mood:'work', dialogKind:'adrianFarm', workCooldown: rand(1.5, 3.2) },
    ];
  }

  function setupNpcsForLocation() {
    if (state.location === 'pueblo') {
      state.npcs = makeTownNpcs();
      const jesus = state.npcs.find(n=>n.id==='jesus');
      const pablo = state.npcs.find(n=>n.id==='pablo');
      const adrian = state.npcs.find(n=>n.id==='adrian');
      if (!state.flags.acceptedJob) {
        if (jesus) jesus.present = true;
        if (pablo) pablo.present = true;
        if (adrian) adrian.present = true;
      } else {
        // after accepting job, they are usually at the farm; in town they appear occasionally
        if (jesus) jesus.present = Math.random() < 0.25;
        if (pablo) pablo.present = Math.random() < 0.45;
        if (adrian) adrian.present = Math.random() < 0.45;
      }
    } else {
      state.npcs = makeFarmNpcs();
      applyDailyCrewAvailability();
    }
  }

  function ensureCrewDay() {
    const key = state.campaignIndex + '-' + state.day;
    if (state._crewDayKey === key && state._crewDayState) return state._crewDayState;
    let pPresent = true, aPresent = true;
    const roll = Math.random();
    let msg = null;
    if (state.day === 1 && state.campaignIndex === 0) { pPresent = true; aPresent = true; }
    else if (roll < 0.12) { pPresent = false; aPresent = false; msg = { text: 'Hoy Pablo y Adrián no han podido venir a la finca.', type:'bad' }; }
    else if (roll < 0.28) { aPresent = false; msg = { text: 'Adrián no ha venido hoy. "Cosas mías", dijo ayer.', type:'bad' }; }
    else if (roll < 0.40) { pPresent = false; msg = { text: 'Pablo falta hoy. Le habrá liado algo en el pueblo.', type:'bad' }; }
    state._crewDayKey = key;
    state._crewDayState = { pPresent, aPresent, msg, logged:false };
    return state._crewDayState;
  }

  function applyDailyCrewAvailability() {
    if (state.location !== 'finca') return;
    const crew = ensureCrewDay();
    const pablo = state.npcs.find(n=>n.id==='pablo');
    const adrian = state.npcs.find(n=>n.id==='adrian');
    if (pablo) { pablo.present = crew.pPresent; if (pablo.workCooldown == null) pablo.workCooldown = rand(1.2,3.2); }
    if (adrian) { adrian.present = crew.aPresent; if (adrian.workCooldown == null) adrian.workCooldown = rand(1.2,3.2); }
    const jesus = state.npcs.find(n=>n.id==='jesus');
    if (jesus) jesus.present = true;
    if (crew.msg && !crew.logged) { log(crew.msg.text, crew.msg.type); crew.logged = true; }
  }
  // --------------------------------------------------
  // UI
  // --------------------------------------------------
  function updateHUD() {
    const c = currentCampaign();
    $('hud-campaign').textContent = `Campaña ${state.campaignIndex + 1}`;
    $('hud-day').textContent = `Día ${state.day} / ${c.days}`;
    $('hud-money').textContent = `${fmt(state.money)} €`;
    $('hud-olives').textContent = `${state.carried.toFixed(1).replace('.', ',')} kg`;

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

    $('goal-text').textContent = state.flags.acceptedJob ? `Recoge ${c.goalKg} kg de aceituna` : 'Habla con Jesús en la plaza';
    const goalPct = clamp((state.campaignCollected / c.goalKg) * 100, 0, 100);
    $('goal-fill').style.width = goalPct + '%';
    $('goal-progress').textContent = `${Math.floor(state.campaignCollected)} / ${c.goalKg} kg`;
    $('location-text').textContent = state.location === 'pueblo' ? '📍 Plaza de Torredelcampo' : '📍 Finca La Solana';

    const canFinish = state.flags.acceptedJob && state.campaignCollected >= c.goalKg;
    const btn = $('btn-end-campaign');
    btn.disabled = !canFinish;
    btn.textContent = canFinish ? '🏁 Entregar campaña' : `🏁 Entregar campaña (${Math.floor(state.campaignCollected)}/${c.goalKg})`;

    // adapt action hint
    $('btn-end-day').textContent = state.location === 'pueblo' ? '🌙 Dormir en la pensión' : '🌙 Dormir (pasar día)';

    renderToolsList();
  }

  function renderToolsList() {
    const list = $('tools-list');
    list.innerHTML = '';
    for (const t of TOOLS.filter(t => hasTool(t.id))) {
      const li = document.createElement('li');
      li.innerHTML = `<span class="tool-name">${t.icon} ${t.name}</span><span class="tool-lvl">Listo</span>`;
      list.appendChild(li);
    }
  }

  function log(msg, type = '') {
    const list = $('log-list');
    const li = document.createElement('li');
    if (type) li.className = `log-${type}`;
    li.textContent = msg;
    list.prepend(li);
    while (list.children.length > 18) list.removeChild(list.lastChild);
  }

  function floatText(text, x, y, kind = '') {
    const layer = $('floating-layer');
    const canvas = $('game-canvas');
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
  // INICIO / CAMPAÑAS
  // --------------------------------------------------
  function startNewGame() {
    state.campaignIndex = 0;
    state.day = 1;
    state.money = 0;
    state.totalMoneyEarned = 0;
    state.carried = 0;
    state.campaignCollected = 0;
    state.totalCollected = 0;
    state.energy = 100;
    state.maxEnergy = 100;
    state.health = 100;
    state.maxHealth = 100;
    state.ownedTools = ['stick']; // empieza con una vara
    state.trees = makeTrees();
    state.particles = [];
    state.location = 'pueblo';
    state.shopOpen = false;
    state.campaignOver = false;
    state.ended = false;
    state.flags = { introDone:false, metJesus:false, acceptedJob:false, firstFarmArrival:false };
    state.player.x = 470; state.player.y = 420; state.player.dir = 'up';
    setupNpcsForLocation();
    $('log-list').innerHTML = '';
    log('Has llegado a Torredelcampo con una maleta y ganas de trabajar.', 'good');
    log('Busca a alguien en la plaza que te pueda echar una mano.');

    showScreen('screen-intro');
    const introLines = [
      { speaker: 'Narrador', text: 'Eres un chaval de 23 años de Ceuta. Con lo puesto y mucha hambre de futuro, te bajas del autobús en Torredelcampo, Jaén.' },
      { speaker: 'Narrador', text: 'El pueblo huele a campo, a pan y a aceite. La plaza está tranquila, y por allí se oye el agua de una fuente.' },
      { speaker: 'Narrador', text: 'Necesitas trabajo. Quizá alguien por la plaza sepa de alguna finca.' }
    ];
    runIntroSequence(introLines, () => {
      showScreen('screen-game');
      state.flags.introDone = true;
      updateHUD();
      log('Estás en la plaza de Torredelcampo. Habla con la gente (E).', 'good');
      setTimeout(() => {
        showDialogue([
          { speaker: 'Consejo', portrait: '💡', text: 'Muévete con WASD o flechas. Acércate a Jesús y pulsa <b>E</b> o <b>ESPACIO</b> para hablar.' }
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
    resetTrees();
    state.location = 'finca';
    setupNpcsForLocation();
    placePlayerAtFarm();
    updateHUD();
    showScreen('screen-game');
    if (showIntro) {
      const c = currentCampaign();
      setTimeout(() => {
        showDialogue(c.intro, () => {
          log(`Comienza ${c.name}.`, 'gold');
          log(`Objetivo: ${c.goalKg} kg de aceituna.`);
          updateHUD();
        });
      }, 120);
    }
  }

  function placePlayerAtFarm() {
    state.player.x = 480; state.player.y = 430; state.player.dir = 'up'; state.player.moving = false;
  }
  function placePlayerAtTownFromFarm() {
    state.player.x = 120; state.player.y = 360; state.player.dir = 'right'; state.player.moving = false;
  }
  function placePlayerAtTownFromBus() {
    state.player.x = 470; state.player.y = 420; state.player.dir = 'up'; state.player.moving = false;
  }
  // --------------------------------------------------
  // INTERACCIONES / ACCIONES
  // --------------------------------------------------
  function nearestNpc(range = 54) {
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

  function talkToNpc(npc) {
    if (!npc || state.npcTalkCooldown > 0) return;
    state.npcTalkCooldown = 0.2;

    if (npc.dialogKind === 'jesusTown') {
      if (!state.flags.acceptedJob) {
        state.flags.metJesus = true;
        showDialogue([
          { speaker: 'Tú', portrait: '🧑', text: 'Buenas. Soy nuevo por aquí... vengo de Ceuta. ¿Sabe si hay algún trabajo por el pueblo?' },
          { speaker: 'Jesús', portrait: '👴', text: 'Buenas, muchacho. Yo soy Jesús Jaén. Tengo una finca de olivos aquí cerca, La Solana.' },
          { speaker: 'Jesús', portrait: '👴', text: 'Ando buscando a alguien que me eche una mano en la campaña. No hace falta saberlo todo, solo tener ganas y respeto por la tierra.' },
          { speaker: 'Tú', portrait: '🧑', text: 'Pues ganas no me faltan. Si me enseña, yo le respondo.' },
          { speaker: 'Jesús', portrait: '👴', text: 'Me gusta cómo suena eso. Tienes buena pinta para este trabajo. Mira, te dejo una vara y empezamos mañana mismo.' },
          { speaker: 'Jesús', portrait: '👴', text: 'Mis hijos Pablo y Adrián suelen venir a ayudar. Cuando puedan, estarán por la finca. Vente conmigo, que La Solana está por la Fuente Nueva.' }
        ], () => {
          state.flags.acceptedJob = true;
          state.flags.firstFarmArrival = true;
          log('Jesús te ha contratado como jornalero en La Solana.', 'gold');
          log('Has recibido una Vara de olivo.', 'good');
          // move to farm and start campaign 1
          startCampaign(0, true);
        });
      } else {
        showDialogue([
          { speaker: 'Jesús', portrait: '👴', text: 'Por aquí en el pueblo también se vive bien. Pero la aceituna no se recoge sola, ¿eh?' }
        ]);
      }
      return;
    }

    if (npc.dialogKind === 'pabloTown') {
      showDialogue([
        { speaker: 'Pablo', portrait: '🧑', text: state.flags.acceptedJob
          ? 'Si vas a la finca, yo luego me paso. Hoy llevo el día liado.'
          : '¡Ey! Soy Pablo, el hijo de Jesús. Si buscas curro, habla con mi padre, que anda por la plaza.' }
      ]);
      return;
    }
    if (npc.dialogKind === 'adrianTown') {
      showDialogue([
        { speaker: 'Adrián', portrait: '🧔', text: state.flags.acceptedJob
          ? 'La finca cansa, pero da satisfacción. Pásate por la Fuente Nueva para ir a La Solana.'
          : 'Buenas, soy Adrián. Mi padre Jesús estaba buscando a alguien para la campaña de aceituna.' }
      ]);
      return;
    }
    if (npc.dialogKind === 'villager') {
      showDialogue([
        { speaker: 'Vecino', portrait: '🙂', text: 'Torredelcampo es pequeño, pero buena gente. Si te haces daño trabajando, el centro de salud está aquí mismo en la plaza.' }
      ]);
      return;
    }

    if (npc.dialogKind === 'jesusFarm') {
      const missing = [];
      const p = state.npcs.find(n=>n.id==='pablo');
      const a = state.npcs.find(n=>n.id==='adrian');
      if (p && !p.present) missing.push('Pablo');
      if (a && !a.present) missing.push('Adrián');
      const extra = missing.length ? ` Hoy falta ${missing.join(' y ')}.` : ' Hoy estamos todos, así da gusto.';
      showDialogue([
        { speaker: 'Jesús', portrait: '👴', text: `Ánimo, muchacho. Poco a poco se llena el remolque.${extra}` }
      ]);
      return;
    }
    if (npc.dialogKind === 'pabloFarm') {
      showDialogue([
        { speaker: 'Pablo', portrait: '🧑', text: choice([
          '¡Dale duro! Yo voy a mano pero no me quedo atrás.',
          'Luego nos vemos por el bar El Macizo y nos tomamos algo.',
          'Si se te llena el saco, al remolque sin miedo.'
        ]) }
      ]);
      return;
    }
    if (npc.dialogKind === 'adrianFarm') {
      showDialogue([
        { speaker: 'Adrián', portrait: '🧔', text: choice([
          'Con calma y buena técnica se recoge mejor.',
          'A mí me toca a mano hoy, pero oye, aceituna es aceituna.',
          'Si te duele algo, pásate por el centro de salud del pueblo.'
        ]) }
      ]);
      return;
    }
  }

  function interact() {
    if (state.dialogueActive || state.shopOpen || state.campaignOver) return;
    const npc = nearestNpc();
    if (npc) { talkToNpc(npc); return; }

    if (state.location === 'pueblo') {
      // health center
      if (isNearRect(700, 240, 140, 110, 24)) {
        healAtHealthCenter();
        return;
      }
      // bar
      if (isNearRect(430, 430, 170, 90, 24)) {
        showDialogue([
          { speaker: 'Camarero', portrait: '☕', text: 'Bienvenido a El Macizo. Aquí el café despierta hasta a un olivo. (De momento solo puedes charlar.)' }
        ]);
        return;
      }
      // fountain / go to farm
      if (isNearFountain()) {
        if (!state.flags.acceptedJob) {
          showDialogue([
            { speaker: 'Narrador', portrait: '💡', text: 'Por aquí se va a las fincas, pero antes deberías hablar con Jesús en la plaza.' }
          ]);
        } else {
          goToFarm();
        }
        return;
      }
      return;
    }

    // finca
    if (isNearTrailer() && state.carried > 0) {
      tryDeposit();
      return;
    }
    // gate back to town
    if (isNearFarmExit()) {
      goToTown();
      return;
    }
    tryHarvest();
  }

  function isNearRect(x,y,w,h,pad=20) {
    const p = state.player; const px = p.x+p.w/2, py = p.y+p.h/2;
    return px > x-pad && px < x+w+pad && py > y-pad && py < y+h+pad;
  }
  function isNearFountain() { return dist(state.player.x+14, state.player.y+14, 140, 470) < 70; }
  function isNearFarmExit() { return state.location === 'finca' && state.player.y > 520 && state.player.x > 420 && state.player.x < 560; }

  function healAtHealthCenter() {
    if (state.health >= state.maxHealth && state.energy >= 70) {
      showDialogue([{ speaker:'Sanitaria', portrait:'🩺', text:'Estás bastante bien. Si te vuelves a hacer daño en la finca, ven y te miramos.' }]);
      return;
    }
    const healed = state.health < state.maxHealth;
    state.health = state.maxHealth;
    state.energy = Math.max(state.energy, 70);
    updateHUD();
    floatText('Curado', state.player.x, state.player.y - 20, 'gold');
    showDialogue([{ speaker:'Sanitaria', portrait:'🩺', text: healed ? 'A ver esa herida... ya está. Con cuidado en la finca, que una vara mal dada duele.' : 'Te veo cansado. Descansa un poco y bebe agua. Ya te noto mejor.' }]);
    log('Te han atendido en el centro de salud de la plaza.', 'good');
  }

  function goToFarm() {
    state.location = 'finca';
    setupNpcsForLocation();
    placePlayerAtFarm();
    updateHUD();
    log('Has llegado a la finca La Solana.', 'good');
    if (!state.flags.firstFarmArrival) {
      state.flags.firstFarmArrival = true;
    }
  }

  function goToTown() {
    state.location = 'pueblo';
    setupNpcsForLocation();
    placePlayerAtTownFromFarm();
    updateHUD();
    log('Has vuelto a la plaza de Torredelcampo.', '');
  }
  function endDay() {
    if (state.dialogueActive || state.shopOpen || state.campaignOver) return;
    const c = currentCampaign();
    if (!state.flags.acceptedJob) {
      showDialogue([{ speaker:'Narrador', portrait:'💡', text:'Antes de ponerte a trabajar, busca a Jesús en la plaza y habla con él.' }]);
      return;
    }
    if (state.location === 'pueblo') {
      // rest in town
      state.energy = state.maxEnergy;
      state.health = Math.min(state.maxHealth, state.health + 15);
      log('Descansas en el pueblo. Recuperas energía.', 'good');
      floatText('Descansado', state.player.x, state.player.y - 20, 'gold');
      updateHUD();
      return;
    }

    if (state.day >= c.days) {
      state.day += 1;
      state.energy = state.maxEnergy;
      state.health = Math.min(state.maxHealth, state.health + 10);
      log('Jesús te deja echar un día más. "No pasa ná, muchacho, rematamos mañana."', 'good');
      restoreSomeTrees();
      applyDailyCrewAvailability();
      floatText('¡Un día más!', 480, 260, 'gold');
      updateHUD();
      return;
    }

    state.day += 1;
    state.energy = state.maxEnergy;
    state.health = Math.min(state.maxHealth, state.health + 10);
    restoreSomeTrees();
    applyDailyCrewAvailability();
    log(`Amanece el día ${state.day}. Has descansado y recuperas la energía.`, 'good');
    const flavors = [
      'El olor a café y tierra moja te despierta.',
      'Pablo llega silbando por el camino de la finca.',
      'Adrián ya ha dejado el remolque listo.',
      'Jesús mira el cielo: "Hoy va a hacer buen día."',
      'Los olivos esperan. Otra jornada más.'
    ];
    log(choice(flavors));
    floatText('Nuevo día', 480, 260, 'gold');
    updateHUD();
  }

  function tryHarvest() {
    if (state.location !== 'finca') return;
    if (state.dialogueActive || state.shopOpen || state.campaignOver) return;
    if (state.actionCooldown > 0) return;
    if (state.health <= 15) {
      log('Estás muy tocado. Ve al centro de salud de la plaza.', 'bad');
      floatText('Te duele...', state.player.x, state.player.y - 20, 'bad');
      return;
    }
    if (state.energy <= 0) {
      log('Estás reventado. Duerme para recuperar energía.', 'bad');
      floatText('Sin energía', state.player.x, state.player.y - 20, 'bad');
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
    let best = null;
    let bestDist = Infinity;
    for (const t of state.trees) {
      if (t.olives <= 0) continue;
      const d = dist(t.x, t.y, px, py);
      if (d < 52 && d < bestDist) { bestDist = d; best = t; }
    }
    if (!best) { state.actionCooldown = 0.2; return; }

    const power = getPower();
    const amount = Math.min(power, best.olives, getCapacity() - state.carried);
    if (amount <= 0) return;

    best.olives -= amount;
    state.carried += amount;
    state.energy = Math.max(0, state.energy - energyCostPerHit());
    state.actionCooldown = 0.32;
    state.shake = 0.12;

    // small chance of minor injury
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
    updateHUD();
  }

  function tryDeposit() {
    if (state.location !== 'finca') return;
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
  function isNearTrailer() {
    const p = state.player;
    const px = p.x + p.w / 2;
    const py = p.y + p.h / 2;
    const tr = state.trailer;
    return px > tr.x - 20 && px < tr.x + tr.w + 20 && py > tr.y - 20 && py < tr.y + tr.h + 20;
  }

  // --------------------------------------------------
  // CAMPAÑA / FIN
  // --------------------------------------------------
  function openCampaignEnd() {
    if (state.campaignOver) return;
    const c = currentCampaign();
    if (state.campaignCollected < c.goalKg) {
      log(`Aún te faltan ${Math.ceil(c.goalKg - state.campaignCollected)} kg para entregar la campaña.`, 'bad');
      return;
    }
    // must be at farm to deliver
    if (state.location !== 'finca') {
      log('Ve a la finca para entregar la campaña a Jesús.', 'bad');
      return;
    }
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
    const btn = $('btn-campaign-continue');
    btn.textContent = isLast ? 'Hablar con Jesús' : 'Ir a la tienda y seguir';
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
    const total = state.totalCollected;
    const money = state.money;
    $('ending-text').innerHTML = `
      <p>El sol cae sobre La Solana, tiñendo los olivos de naranja y oro. Jesús se quita la gorra y se seca la frente, como ha hecho miles de veces.</p>
      <p><strong>Jesús:</strong> "Muchacho... cuando llegaste de Ceuta no sabías ni dónde estaba la Fuente Nueva. Y mírate ahora. Esta finca tiene vida porque alguien la trabaja con cariño."</p>
      <p>Se queda callado un momento, mirando los olivos que llevan toda su vida ahí plantados.</p>
      <p><strong>Jesús:</strong> "Pablo quiere estudiar, Adrián tiene su camino... y yo ya no tengo el cuerpo de antes. La Solana necesita a alguien que la quiera."</p>
      <p>Te pone la mano en el hombro, firme y temblorosa a la vez.</p>
      <p><strong>Jesús:</strong> "Quiero que te quedes con la finca. No como jornalero. Como dueño. Porque tú no solo has recogido aceituna... has echado raíces."</p>
      <p>Miraste a Pablo y a Adrián. Pablo sonríe y asiente. Adrián, con sus gafas y su media sonrisa seria, te da una palmada en la espalda.</p>
      <p><strong>Pablo:</strong> "Cuídala, ¿eh? Que aquí hemos crecido todos."</p>
      <p><strong>Adrián:</strong> "Y cuando necesites ayuda en campaña, ya sabes dónde estamos."</p>
      <p>Ese día, en Torredelcampo, dejaste de ser el chaval que venía de Ceuta buscando un jornal. Te convertiste en el dueño de <strong>La Solana</strong>.</p>
    `;
    $('ending-stats').innerHTML = `
      <div class="ending-stat"><span class="label">Campañas completadas</span><span class="value">${CAMPAIGNS.length}</span></div>
      <div class="ending-stat"><span class="label">Aceituna total</span><span class="value">${fmt(Math.floor(total))} kg</span></div>
      <div class="ending-stat"><span class="label">Dinero ganado</span><span class="value">${fmt(state.totalMoneyEarned)} €</span></div>
      <div class="ending-stat"><span class="label">Ahorros finales</span><span class="value">${fmt(money)} €</span></div>
    `;
  }
  // --------------------------------------------------
  // TIENDA
  // --------------------------------------------------
  function openShop(beforeNextCampaign = false) {
    // allow in town or between campaigns; also allow from button but flavor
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
      if (nextIndex < CAMPAIGNS.length) {
        // go back to farm for next campaign
        startCampaign(nextIndex, true);
      }
    }
  }
  function renderShop() {
    const container = $('shop-items');
    container.innerHTML = '';
    for (const tool of TOOLS) {
      if (tool.id === 'hands' || tool.id === 'stick') continue; // stick starter, hands base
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
    // show owned starter note
    const note = document.createElement('p');
    note.style.cssText = 'margin:10px 2px 0;color:#6e664a;font-size:13px;';
    note.textContent = 'Empiezas con una vara de olivo. Pablo y Adrián ayudan a mano cuando vienen a la finca.';
    container.appendChild(note);

    container.querySelectorAll('.shop-buy[data-tool]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-tool');
        buyTool(id);
      });
    });
  }
  function buyTool(id) {
    const tool = getTool(id);
    if (!tool || hasTool(id)) return;
    if (state.money < tool.cost) return;
    state.money -= tool.cost;
    state.ownedTools.push(id);
    log(`Has comprado: ${tool.icon} ${tool.name}.`, 'gold');
    floatText(`${tool.icon} ¡Mejora!`, state.player.x, state.player.y - 30, 'gold');
    renderShop();
    updateHUD();
  }
  // --------------------------------------------------
  // INPUT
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
      if (key === ' ' || key === 'e') {
        if ($('screen-game').classList.contains('active') && !state.shopOpen && !state.campaignOver) {
          e.preventDefault();
          interact();
        }
      }
    });
    window.addEventListener('keyup', (e) => { state.keys[e.key.toLowerCase()] = false; });

    $('btn-start').addEventListener('click', startNewGame);
    $('btn-intro-next').addEventListener('click', () => { if (state._introNext) state._introNext(); });
    $('btn-dialogue-next').addEventListener('click', advanceDialogue);
    $('btn-end-day').addEventListener('click', endDay);
    $('btn-end-campaign').addEventListener('click', openCampaignEnd);
    $('btn-campaign-continue').addEventListener('click', continueAfterCampaign);
    $('btn-shop').addEventListener('click', () => openShop(false));
    $('btn-shop-close').addEventListener('click', closeShop);
    $('btn-restart').addEventListener('click', () => { showScreen('screen-title'); state.ended = false; });

    $('shop-overlay').addEventListener('click', (e) => {
      if (e.target === $('shop-overlay') && !state._shopBeforeNextCampaign) closeShop();
    });
  }
  // --------------------------------------------------
  // MOVIMIENTO / COLISIONES
  // --------------------------------------------------
  function update(dt) {
    if (!$('screen-game').classList.contains('active')) return;
    if (state.ended) return;

    if (state.actionCooldown > 0) state.actionCooldown -= dt;
    if (state.depositCooldown > 0) state.depositCooldown -= dt;
    if (state.shake > 0) state.shake -= dt;
    if (state.hurtCooldown > 0) state.hurtCooldown -= dt;
    if (state.npcTalkCooldown > 0) state.npcTalkCooldown -= dt;

    // particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 180 * dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }
    for (const t of state.trees) t.sway += dt * 0.8;

    // NPC helper work on farm
    if (state.location === 'finca' && !state.dialogueActive && !state.shopOpen && !state.campaignOver) {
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
    p.moving = dx !== 0 || dy !== 0;
    if (p.moving) {
      const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
      movePlayer(p.x + dx * p.speed * dt, p.y + dy * p.speed * dt);
      if (Math.abs(dx) > Math.abs(dy)) p.dir = dx > 0 ? 'right' : 'left';
      else p.dir = dy > 0 ? 'down' : 'up';
      p.bob += dt * 10;
    } else {
      p.bob *= 0.9;
    }

    // auto deposit near trailer
    if (state.location === 'finca' && isNearTrailer() && state.carried > 0 && state.depositCooldown <= 0) {
      tryDeposit();
    }
  }

  function updateFarmHelpers(dt) {
    for (const npc of state.npcs) {
      if (!npc.present) continue;
      if (npc.role !== 'pablo' && npc.role !== 'adrian') continue;
      npc.workCooldown -= dt;
      if (npc.workCooldown > 0) continue;
      npc.workCooldown = rand(2.2, 4.0);
      // find a tree with olives
      const candidates = state.trees.filter(t => t.olives > 0);
      if (candidates.length === 0) continue;
      const tree = choice(candidates);
      const amount = 1; // hands
      tree.olives -= amount;
      state.campaignCollected += amount;
      state.totalCollected += amount;
      // move npc near tree visually (simple snap/lerp target)
      npc.x = clamp(tree.x + rand(-28, 28), 40, 900);
      npc.y = clamp(tree.y + 30 + rand(-6, 6), 120, 520);
      npc.dir = tree.x < npc.x ? 'left' : 'right';
      spawnOliveParticles(tree.x, tree.y - 18, 2);
      floatText(`+1`, tree.x, tree.y - 38, '');
      // occasional log
      if (Math.random() < 0.18) log(`${npc.name} ha recogido aceituna a mano.`, 'good');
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
    // NPC collisions (soft)
    for (const n of state.npcs) {
      if (!n.present) continue;
      const dx = cx - (n.x + n.w/2);
      const dy = (cy + 6) - (n.y + n.h/2 + 6);
      if (Math.hypot(dx, dy) < 20) return true;
    }

    if (state.location === 'finca') {
      for (const t of state.trees) {
        const dx = cx - t.x;
        const dy = (cy + 6) - (t.y + 10);
        if (Math.hypot(dx, dy) < t.radius * 0.55) return true;
      }
      const tr = state.trailer;
      const bx = tr.x + 6, by = tr.y + 18, bw = tr.w - 12, bh = tr.h - 22;
      if (x < bx + bw && x + w > bx && y < by + bh && y + h > by) return true;
      // farmhouse
      if (x < 560 && x + w > 390 && y < 96 && y + h > 40) return true;
      // bounds fences
      if (x < 6 || x + w > 954 || y < 78 || y + h > 570) return true;
      return false;
    }

    // town collisions
    // buildings
    const solids = [
      {x:700,y:240,w:140,h:110}, // health center
      {x:430,y:430,w:170,h:90},  // bar
      {x:730,y:420,w:170,h:110}, // houses/block
      {x:40,y:120,w:180,h:90},   // town hall-ish
      {x:760,y:110,w:150,h:90},  // another building
    ];
    for (const s of solids) {
      const bx=s.x, by=s.y+20, bw=s.w, bh=s.h-20; // allow a bit of top overlap
      if (x < bx + bw && x + w > bx && y < by + bh && y + h > by) return true;
    }
    // fountain
    if (dist(cx, cy, 140, 470) < 34) return true;
    // trees/benches in plaza
    const townObstacles = [
      {x:320,y:170,r:18},{x:620,y:170,r:18},{x:860,y:320,r:18},{x:320,y:520,r:18}
    ];
    for (const o of townObstacles) { if (dist(cx, cy+6, o.x, o.y) < o.r) return true; }
    // map bounds
    if (x < 6 || x + w > 954 || y < 78 || y + h > 570) return true;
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

    if (state.location === 'pueblo') drawTown(ctx, W, H);
    else drawFarm(ctx, W, H);

    drawParticles(ctx);
    drawLabels(ctx);
    drawVignette(ctx, W, H);
    ctx.restore();
  }

  function drawFarm(ctx, W, H) {
    drawFarmGround(ctx, W, H);
    drawFarmhouse(ctx);
    drawTrailer(ctx);
    // draw sorted entities
    const entities = [];
    for (const t of state.trees) entities.push({type:'tree', y:t.y, t});
    for (const n of state.npcs) if (n.present) entities.push({type:'npc', y:n.y + n.h, n});
    entities.push({type:'player', y: state.player.y + state.player.h, p: state.player});
    entities.sort((a,b)=>a.y-b.y);
    for (const e of entities) {
      if (e.type==='tree') drawTree(ctx, e.t);
      else if (e.type==='npc') drawNpc(ctx, e.n);
      else drawPlayer(ctx);
    }
  }

  function drawTown(ctx, W, H) {
    drawTownGround(ctx, W, H);
    drawTownBuildings(ctx);
    drawFountain(ctx);
    // entities
    const entities = [];
    for (const n of state.npcs) if (n.present) entities.push({type:'npc', y:n.y+n.h, n});
    entities.push({type:'player', y: state.player.y + state.player.h});
    entities.sort((a,b)=>a.y-b.y);
    for (const e of entities) {
      if (e.type==='npc') drawNpc(ctx, e.n); else drawPlayer(ctx);
    }
  }
  function drawFarmGround(ctx, W, H) {
    const sky = ctx.createLinearGradient(0, 0, 0, 90);
    sky.addColorStop(0, '#bfe3f2'); sky.addColorStop(1, '#dcedc8');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 90);
    ctx.fillStyle = '#9ab06a';
    ctx.beginPath(); ctx.moveTo(0,90); ctx.quadraticCurveTo(120,40,260,80); ctx.quadraticCurveTo(420,30,560,75); ctx.quadraticCurveTo(720,35,860,78); ctx.quadraticCurveTo(930,60,W,85); ctx.lineTo(W,90); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#869c58';
    ctx.beginPath(); ctx.moveTo(0,90); ctx.quadraticCurveTo(160,60,320,90); ctx.quadraticCurveTo(520,55,700,90); ctx.quadraticCurveTo(840,65,W,90); ctx.lineTo(W,110); ctx.lineTo(0,110); ctx.closePath(); ctx.fill();
    const ground = ctx.createLinearGradient(0, 90, 0, H);
    ground.addColorStop(0, '#8ea650'); ground.addColorStop(1, '#748a3e');
    ctx.fillStyle = ground; ctx.fillRect(0, 90, W, H - 90);
    ctx.strokeStyle = 'rgba(80, 60, 30, 0.10)'; ctx.lineWidth = 2;
    for (let y = 120; y < H; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(W*0.3,y+4,W*0.6,y-2); ctx.quadraticCurveTo(W*0.85,y+3,W,y); ctx.stroke(); }
    for (let i=0;i<18;i++){ const px=(i*137)%W; const py=140+((i*89)%(H-180)); ctx.fillStyle=i%2===0?'rgba(110,140,55,0.18)':'rgba(70,95,35,0.10)'; ctx.beginPath(); ctx.ellipse(px,py,60+(i%3)*20,18+(i%4)*5,0,0,Math.PI*2); ctx.fill(); }
    // fence
    ctx.strokeStyle = '#b8a07a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(20,112); ctx.lineTo(W-20,112); ctx.stroke();
    for (let x=30;x<W;x+=50){ ctx.fillStyle='#cbb68e'; ctx.fillRect(x-3,96,6,26); ctx.fillStyle='#a88e66'; ctx.fillRect(x-3,96,6,3); }
    // dirt path
    ctx.fillStyle = 'rgba(150, 125, 85, 0.35)';
    ctx.beginPath(); ctx.moveTo(430,560); ctx.quadraticCurveTo(440,480,470,430); ctx.quadraticCurveTo(500,390,490,320); ctx.quadraticCurveTo(485,260,500,200); ctx.lineTo(540,200); ctx.quadraticCurveTo(525,260,530,320); ctx.quadraticCurveTo(540,390,510,430); ctx.quadraticCurveTo(480,480,470,560); ctx.closePath(); ctx.fill();
    // exit marker to town
    ctx.fillStyle = 'rgba(255,248,220,0.85)';
    roundRect(ctx, 430, 542, 120, 26, 8); ctx.fill();
    ctx.fillStyle = '#5a4a2a'; ctx.font='bold 12px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText('↓ Camino al pueblo', 490, 559);
  }

  function drawFarmhouse(ctx) {
    const x=400, y=18;
    ctx.fillStyle='rgba(0,0,0,0.15)'; ctx.fillRect(x+6,y+76,150,10);
    ctx.fillStyle='#f2e6c8'; ctx.fillRect(x,y+28,150,52); ctx.strokeStyle='#8a7658'; ctx.lineWidth=3; ctx.strokeRect(x,y+28,150,52);
    ctx.fillStyle='#b85a3a'; ctx.beginPath(); ctx.moveTo(x-10,y+30); ctx.lineTo(x+75,y-8); ctx.lineTo(x+160,y+30); ctx.closePath(); ctx.fill(); ctx.strokeStyle='#7a3a24'; ctx.lineWidth=3; ctx.stroke();
    ctx.fillStyle='#7a5a3a'; ctx.fillRect(x+62,y+44,26,36);
    ctx.fillStyle='#d8c060'; ctx.beginPath(); ctx.arc(x+84,y+64,2.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#bfe0f0'; ctx.fillRect(x+16,y+44,28,20); ctx.fillRect(x+106,y+44,28,20);
    ctx.strokeStyle='#8a7658'; ctx.lineWidth=2; ctx.strokeRect(x+16,y+44,28,20); ctx.strokeRect(x+106,y+44,28,20);
    ctx.beginPath(); ctx.moveTo(x+30,y+44); ctx.lineTo(x+30,y+64); ctx.moveTo(x+16,y+54); ctx.lineTo(x+44,y+54); ctx.moveTo(x+120,y+44); ctx.lineTo(x+120,y+64); ctx.moveTo(x+106,y+54); ctx.lineTo(x+134,y+54); ctx.stroke();
    ctx.fillStyle='#6b4a2a'; ctx.fillRect(x+52,y+82,46,16);
    ctx.fillStyle='#f6ecc8'; ctx.font='10px "Nunito", sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('LA SOLANA', x+75, y+91);
    ctx.textBaseline='alphabetic';
  }

  function drawTrailer(ctx) {
    const t = state.trailer;
    ctx.fillStyle='rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.ellipse(t.x+t.w/2,t.y+t.h+6,t.w/2+8,10,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#3a3330';
    ctx.beginPath(); ctx.arc(t.x+22,t.y+t.h-2,10,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(t.x+t.w-22,t.y+t.h-2,10,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#8a8278'; ctx.beginPath(); ctx.arc(t.x+22,t.y+t.h-2,4,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(t.x+t.w-22,t.y+t.h-2,4,0,Math.PI*2); ctx.fill();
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
  function drawTownGround(ctx, W, H) {
    const sky = ctx.createLinearGradient(0,0,0,110);
    sky.addColorStop(0,'#b9ddf2'); sky.addColorStop(1,'#e7f1d5');
    ctx.fillStyle = sky; ctx.fillRect(0,0,W,110);
    // distant hills
    ctx.fillStyle='#a7b97a'; ctx.beginPath(); ctx.moveTo(0,110); ctx.quadraticCurveTo(160,60,320,100); ctx.quadraticCurveTo(520,55,700,100); ctx.quadraticCurveTo(860,70,W,100); ctx.lineTo(W,110); ctx.closePath(); ctx.fill();
    // ground plaza
    const ground = ctx.createLinearGradient(0,110,0,H);
    ground.addColorStop(0,'#d8cfb2'); ground.addColorStop(1,'#c8bc98');
    ctx.fillStyle=ground; ctx.fillRect(0,110,W,H-110);
    // plaza paving
    ctx.fillStyle='#d9d2ba'; roundRect(ctx, 260, 170, 420, 260, 18); ctx.fill();
    ctx.strokeStyle='rgba(120,100,70,0.18)'; ctx.lineWidth=2;
    for(let x=270;x<670;x+=35){ ctx.beginPath(); ctx.moveTo(x,180); ctx.lineTo(x,420); ctx.stroke(); }
    for(let y=180;y<430;y+=35){ ctx.beginPath(); ctx.moveTo(270,y); ctx.lineTo(670,y); ctx.stroke(); }
    // roads
    ctx.fillStyle='#b9aa8b';
    ctx.fillRect(0,330,260,90); // left road
    ctx.fillRect(680,330,280,90); // right road
    ctx.fillRect(440,420,90,156); // down road
    // road markings
    ctx.strokeStyle='rgba(255,245,210,0.7)'; ctx.lineWidth=3; ctx.setLineDash([14,12]);
    ctx.beginPath(); ctx.moveTo(10,375); ctx.lineTo(250,375); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(690,375); ctx.lineTo(950,375); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(485,430); ctx.lineTo(485,570); ctx.stroke();
    ctx.setLineDash([]);
    // dirt path to finca from fountain
    ctx.fillStyle='rgba(140,110,70,0.25)';
    ctx.beginPath(); ctx.moveTo(100,520); ctx.quadraticCurveTo(100,470,120,430); ctx.lineTo(165,430); ctx.quadraticCurveTo(145,470,145,520); ctx.closePath(); ctx.fill();
    // small trees / planters
    drawTownTree(ctx, 320,170); drawTownTree(ctx,620,170); drawTownTree(ctx,860,320); drawTownTree(ctx,320,520);
    // plaza label
    ctx.fillStyle='rgba(60,45,25,0.12)'; ctx.font='bold 28px VT323, monospace'; ctx.textAlign='center'; ctx.fillText('PLAZA DE TORREDELCAMPO', 470, 205);
  }

  function drawTownTree(ctx,x,y){
    ctx.fillStyle='rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.ellipse(x,y+18,16,6,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#7a5a3a'; ctx.fillRect(x-4,y,8,18);
    ctx.fillStyle='#6f8f35'; ctx.beginPath(); ctx.arc(x,y-4,16,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#8fb14c'; ctx.beginPath(); ctx.arc(x-6,y-8,10,0,Math.PI*2); ctx.fill();
  }

  function drawTownBuildings(ctx) {
    // Town hall / generic building left
    drawBuilding(ctx, 40,120,180,90, '#efe2c8', '#b86a4a', 'Ayuntamiento');
    // Health center (plaza)
    drawBuilding(ctx, 700,240,140,110, '#f6f2ea', '#d66a6a', 'Centro de Salud');
    // red cross
    ctx.fillStyle='#d84a4a'; ctx.fillRect(762,258,16,44); ctx.fillRect(748,272,44,16);

    // Bar El Macizo near Fuente Nueva
    drawBuilding(ctx, 430,430,170,90, '#f2e6c6', '#8a5a3a', 'Bar El Macizo');
    // bar sign details
    ctx.fillStyle='#f7d36a'; ctx.fillRect(500,452,30,18); ctx.fillStyle='#6a3e1e'; ctx.font='bold 10px Nunito,sans-serif'; ctx.textAlign='center'; ctx.fillText('BAR',515,464);

    // another buildings
    drawBuilding(ctx, 760,110,150,90, '#efe6cf', '#7a6a52', 'Casa');
    drawBuilding(ctx, 730,420,170,110, '#efe6cf', '#7a6a52', 'Casas');

    // sign to finca near fountain
    ctx.fillStyle='#7a5a32'; ctx.fillRect(58,452,8,50);
    ctx.fillStyle='#f6efd8'; ctx.strokeStyle='#6a5335'; ctx.lineWidth=2;
    roundRect(ctx, 20, 430, 90, 28, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle='#4a3a1a'; ctx.font='bold 11px Nunito,sans-serif'; ctx.textAlign='center'; ctx.fillText('LA SOLANA',65,443);
    ctx.fillText('→ por aquí',65,455);

    // Fuente Nueva label on ground
    ctx.fillStyle='rgba(60,45,25,0.45)'; ctx.font='bold 14px Nunito,sans-serif'; ctx.textAlign='center';
    ctx.fillText('Fuente Nueva', 140, 540);
  }

  function drawBuilding(ctx,x,y,w,h,wall,roof,label){
    ctx.fillStyle='rgba(0,0,0,0.12)'; ctx.fillRect(x+6,y+h+4,w,8);
    ctx.fillStyle=wall; ctx.fillRect(x,y+26,w,h-26); ctx.strokeStyle='#8a7a60'; ctx.lineWidth=2; ctx.strokeRect(x,y+26,w,h-26);
    ctx.fillStyle=roof; ctx.beginPath(); ctx.moveTo(x-6,y+28); ctx.lineTo(x+w/2,y-2); ctx.lineTo(x+w+6,y+28); ctx.closePath(); ctx.fill(); ctx.strokeStyle='rgba(0,0,0,0.2)'; ctx.stroke();
    // door
    ctx.fillStyle='#7a5a3a'; ctx.fillRect(x+w/2-12,y+h-30,24,30);
    // windows
    ctx.fillStyle='#cfe7f2';
    for (let wx=x+16; wx < x+w-28; wx+=46) {
      if (Math.abs(wx - (x+w/2-12)) < 30) continue;
      ctx.fillRect(wx,y+46,24,18);
      ctx.strokeStyle='#8a7a60'; ctx.strokeRect(wx,y+46,24,18);
    }
    ctx.fillStyle='#4a3a22'; ctx.font='bold 12px Nunito,sans-serif'; ctx.textAlign='center'; ctx.fillText(label, x+w/2, y+h+18);
  }

  function drawFountain(ctx) {
    const x=140, y=470;
    ctx.fillStyle='rgba(0,0,0,0.15)'; ctx.beginPath(); ctx.ellipse(x,y+24,42,12,0,0,Math.PI*2); ctx.fill();
    // base
    ctx.fillStyle='#cfc8b8'; ctx.beginPath(); ctx.ellipse(x,y+10,38,14,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#9e9686'; ctx.lineWidth=2; ctx.stroke();
    // water
    ctx.fillStyle='#8fd0ea'; ctx.beginPath(); ctx.ellipse(x,y+6,28,9,0,0,Math.PI*2); ctx.fill();
    // pillar
    ctx.fillStyle='#d8d2c4'; ctx.fillRect(x-8,y-28,16,34);
    // top bowl
    ctx.fillStyle='#cfc8b8'; ctx.beginPath(); ctx.ellipse(x,y-28,18,7,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#8fd0ea'; ctx.beginPath(); ctx.ellipse(x,y-30,12,4,0,0,Math.PI*2); ctx.fill();
    // spout water
    ctx.strokeStyle='#a8e2f6'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(x,y-30); ctx.quadraticCurveTo(x+10,y-18,x+14,y-2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x,y-30); ctx.quadraticCurveTo(x-10,y-18,x-14,y-2); ctx.stroke();
  }
  function drawNpc(ctx, n) {
    const bob = (n.mood === 'work' ? Math.sin(Date.now()/220 + n.x) * 1.5 : 0);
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

    // hair styles
    if (n.hairStyle === 'white') {
      // Jesus: white hair, not bald (full sides/back and top)
      ctx.fillStyle = n.hair;
      ctx.beginPath(); ctx.arc(x+14,y+2+bob,7,Math.PI,Math.PI*2); ctx.lineTo(x+21,y+5+bob); ctx.quadraticCurveTo(x+14,y-1+bob,x+7,y+5+bob); ctx.closePath(); ctx.fill();
      // side hair
      ctx.fillRect(x+6,y+2+bob,2,5); ctx.fillRect(x+20,y+2+bob,2,5);
      // eyebrows
      ctx.strokeStyle='#e8e8e8'; ctx.lineWidth=1.2;
      ctx.beginPath(); ctx.moveTo(x+10,y+1+bob); ctx.lineTo(x+13,y+0+bob); ctx.moveTo(x+15,y+0+bob); ctx.lineTo(x+18,y+1+bob); ctx.stroke();
    } else if (n.hairStyle === 'modern') {
      // Pablo: modern cut (fade sides, volume on top)
      ctx.fillStyle = n.hair;
      ctx.beginPath(); ctx.moveTo(x+7,y+4+bob); ctx.quadraticCurveTo(x+9,y-4+bob,x+14,y-5+bob); ctx.quadraticCurveTo(x+20,y-4+bob,x+21,y+3+bob); ctx.quadraticCurveTo(x+18,y+0+bob,x+14,y-1+bob); ctx.quadraticCurveTo(x+10,y+0+bob,x+7,y+4+bob); ctx.fill();
      // shaved sides hint
      ctx.fillStyle='rgba(0,0,0,0.08)'; ctx.fillRect(x+7,y+2+bob,2,3); ctx.fillRect(x+19,y+2+bob,2,3);
    } else if (n.hairStyle === 'classic') {
      // Adrian: classic cut, neat
      ctx.fillStyle = n.hair;
      ctx.beginPath(); ctx.arc(x+14,y+2+bob,7,Math.PI,Math.PI*2); ctx.lineTo(x+21,y+4+bob); ctx.quadraticCurveTo(x+18,y+1+bob,x+14,y+0+bob); ctx.quadraticCurveTo(x+10,y+1+bob,x+7,y+4+bob); ctx.closePath(); ctx.fill();
      // side part
      ctx.strokeStyle='rgba(255,255,255,0.25)'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(x+11,y-2+bob); ctx.lineTo(x+10,y+2+bob); ctx.stroke();
    } else {
      ctx.fillStyle = n.hair || '#5a3a2a';
      ctx.beginPath(); ctx.arc(x+14,y+2+bob,7,Math.PI,Math.PI*2); ctx.lineTo(x+21,y+5+bob); ctx.quadraticCurveTo(x+14,y-1+bob,x+7,y+5+bob); ctx.closePath(); ctx.fill();
    }

    // glasses for Adrian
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

    // name tag
    ctx.fillStyle='rgba(255,250,230,0.94)';
    ctx.font='bold 11px Nunito, sans-serif'; ctx.textAlign='center';
    ctx.fillText(n.name, x+14, y-10+bob);

    // role hint icon
    if (n.role === 'jesus') { ctx.font='12px serif'; ctx.fillText('🫒', x+28, y+2+bob); }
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
    // hair (dark, young)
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

    // tool visual (stick on back when in farm / has stick)
    if (hasTool('stick') && !hasTool('vibrator')) {
      ctx.strokeStyle='#9a7a4a'; ctx.lineWidth=2.5; ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(x+24, y-6+bob); ctx.lineTo(x+30, y+26+bob); ctx.stroke();
    } else if (hasTool('vibrator')) {
      ctx.strokeStyle='#7a7a7a'; ctx.lineWidth=3;
      ctx.beginPath(); ctx.moveTo(x+24, y-2+bob); ctx.lineTo(x+30, y+24+bob); ctx.stroke();
      ctx.fillStyle='#4a8a4a'; ctx.fillRect(x+26,y-2+bob,6,8);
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

    // NPC prompt
    const npc = nearestNpc(54);
    if (npc) {
      drawHint(ctx, npc.x + npc.w/2, npc.y - 18, `E: Hablar con ${npc.name}`);
    }

    if (state.location === 'finca') {
      // tree prompt
      let best = null, bestDist = Infinity;
      for (const t of state.trees) {
        if (t.olives <= 0) continue;
        const d = dist(t.x, t.y, px, py);
        if (d < 60 && d < bestDist) { best = t; bestDist = d; }
      }
      if (best && !npc) {
        const label = state.carried >= getCapacity() ? 'Saco lleno' : 'ESPACIO: varear';
        drawHint(ctx, best.x, best.y - 56, label);
      }
      if (isNearTrailer() && state.carried > 0 && !npc) {
        drawHint(ctx, state.trailer.x + state.trailer.w/2, state.trailer.y - 18, 'Soltar aceituna (auto)');
      }
      if (isNearFarmExit() && !npc) {
        drawHint(ctx, 490, 520, 'E: Volver al pueblo');
      }
    } else {
      // town prompts
      if (isNearFountain() && !npc) {
        drawHint(ctx, 140, 420, state.flags.acceptedJob ? 'E: Ir a La Solana' : 'Habla con Jesús primero');
      }
      if (isNearRect(700,240,140,110,24) && !npc) {
        drawHint(ctx, 770, 225, 'E: Centro de salud');
      }
      if (isNearRect(430,430,170,90,24) && !npc) {
        drawHint(ctx, 515, 418, 'E: Entrar al bar');
      }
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

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawVignette(ctx, W, H) {
    const g = ctx.createRadialGradient(W/2, H/2, H*0.25, W/2, H/2, H*0.85);
    g.addColorStop(0,'rgba(0,0,0,0)');
    g.addColorStop(1,'rgba(40,30,10,0.18)');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,W,H);

    // bottom hint bar
    ctx.fillStyle = 'rgba(43, 35, 18, 0.48)';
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
    if (state.location === 'pueblo') {
      if (!state.flags.acceptedJob) return 'Plaza de Torredelcampo: busca a Jesús y habla con él (E)';
      return 'Pueblo: ve a la Fuente Nueva para ir a La Solana · Centro de salud para curarte';
    }
    if (isNearTrailer() && state.carried > 0) return 'Estás en el remolque: la aceituna se descarga sola';
    if (state.carried >= getCapacity()) return 'Saco lleno: lleva la aceituna al remolque';
    if (state.energy <= 0) return 'Sin energía: pulsa "Dormir" para pasar al siguiente día';
    if (state.health <= 15) return 'Estás herido: vuelve al pueblo e id al centro de salud';
    const near = state.trees.some(t => t.olives > 0 && dist(t.x, t.y, state.player.x+14, state.player.y+14) < 52);
    if (near) return 'Pulsa ESPACIO o E para varear el olivo';
    return 'WASD/Flechas: moverte · ESPACIO/E: varear o hablar · Ve al remolque para soltar aceituna';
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
    setupNpcsForLocation();
    window.__solana = { state, TOOLS, CAMPAIGNS };
    requestAnimationFrame(loop);
    showScreen('screen-title');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
