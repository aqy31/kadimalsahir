import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ==========================================================================
   غرفة القيصر 90s — GLSL Volumetric Sunlight, Sculpted PBR & Offline Mobile 3D
   ========================================================================== */

const TRACKS = [
  {
    id: 'zidini',
    title: 'زيديني عشقاً',
    poet: 'نزار قباني',
    album: 'مدرسة الحب',
    year: '1997',
    mood: 'غزل نزاري',
    youtubeId: 'ACXtwSqQOxw',
    itunesQuery: 'Kadim Al Sahir Zeidini Ishqan',
    quote: '«زيديني عشقاً زيديني.. يا أحلى نوبات جنوني، يا سفر الخنجر في أنسجتي.. يا غلغلة السكينِ»',
    accent: '#c26d1f',
    accentHex: 0xc26d1f,
    labelBg: '#f6ead4'
  },
  {
    id: 'ana-wa-laila',
    title: 'أنا وليلى',
    poet: 'حسن المرواني',
    album: 'أنا وليلى',
    year: '1998',
    mood: 'شجن بغدادي',
    youtubeId: 'p5N-FGgVcdo',
    itunesQuery: 'Kadim Al Sahir Ana Wa Laila',
    quote: '«ماتت بمحراب عينيكِ ابتهالاتي.. واستسلمت لرياح اليأس راياتي، جفّت على بابك الموصود أزمنتي»',
    accent: '#9f2338',
    accentHex: 0x9f2338,
    labelBg: '#f5e4dc'
  },
  {
    id: 'ahibini',
    title: 'أحبيني بلا عقد',
    poet: 'نزار قباني',
    album: 'حافية القدمين',
    year: '2003',
    mood: 'رومانسية هادئة',
    youtubeId: 'qg-aNI0aaCY',
    itunesQuery: 'Kadim Al Sahir Ahbini',
    quote: '«أحبيني بلا عُقدٍ.. وضيعي في خطوط يدي، أحبيني لأسبوعٍ.. لأيامٍ.. لساعاتٍ.. فلستُ أنا الذي يهتمُّ بالأبدِ»',
    accent: '#1e6087',
    accentHex: 0x1e6087,
    labelBg: '#e7eff5'
  },
  {
    id: 'qooli',
    title: 'قولي أحبك',
    poet: 'نزار قباني',
    album: 'حبيبتي والمطر',
    year: '1999',
    mood: 'دفء المطر',
    youtubeId: '0J0sbZDimjE',
    itunesQuery: 'Kadim Al Sahir Qoulee Ouhibbouka',
    quote: '«قولي أحبك كي تزيد وسامتي.. فبغير حبك لا أكون جميلا، قولي أحبك كي تصير أصابعي ذهباً»',
    accent: '#236b43',
    accentHex: 0x236b43,
    labelBg: '#e9f2ea'
  },
  {
    id: 'ha-habibi',
    title: 'ها حبيبي',
    poet: 'كريم العراقي',
    album: 'بعد الحب',
    year: '1995',
    mood: 'حنين التسعينات',
    youtubeId: 'RWl9bQebKps',
    itunesQuery: 'Kadim Al Sahir Ha Habibi',
    quote: '«ها حبيبي.. مو على بعضك أحسك، ها حبيبي.. لخاطري لا تأذي نفسك»',
    accent: '#633482',
    accentHex: 0x633482,
    labelBg: '#f1eaf6'
  },
  {
    id: 'mahkama',
    title: 'المحكمة',
    poet: 'كريم العراقي (مع أسماء المنور)',
    album: 'الرسم بالكلمات',
    year: '2009',
    mood: 'دراما شعرية',
    youtubeId: 'WnYGOX98Ma0',
    itunesQuery: 'Kadim Al Sahir Al Mahkama',
    quote: '«أشكو إليك أموراً أنت تعرفها.. ما لي على حملها صبرٌ ولا جلدُ، قد مددت يدي بالذل مفتقراً»',
    accent: '#9c6615',
    accentHex: 0x9c6615,
    labelBg: '#f4ecd8'
  },
  {
    id: 'madrasat',
    title: 'في مدرسة الحب',
    poet: 'نزار قباني',
    album: 'مدرسة الحب',
    year: '1997',
    mood: 'شجن نزاري',
    youtubeId: 'koWntbvO8M0',
    itunesQuery: 'Kadim Al Sahir Madrasat Al Hob',
    quote: '«علّمني حبكِ أن أحزن.. وأنا محتاجٌ منذ عصور لامرأةٍ تجعلني أحزن، لامرأةٍ أبكي بين ذراعيها مثل العصفور»',
    accent: '#ad2843',
    accentHex: 0xad2843,
    labelBg: '#f6e7ea'
  },
  {
    id: 'hal-indaki',
    title: 'هل عندك شك',
    poet: 'نزار قباني',
    album: 'حافية القدمين',
    year: '2003',
    mood: 'قصيدة ملكية',
    youtubeId: 'Mp4mrUoPdyg',
    itunesQuery: 'Kadim Al Sahir Hal Endak Shak',
    quote: '«هل عندكِ شكٌّ أنكِ أحلى امرأةٍ في الدنيا؟ وأهم امرأةٍ في الدنيا؟ هل عندكِ شكٌّ أن دخولكِ في قلبي هو أعظم يومٍ في التاريخ؟»',
    accent: '#285296',
    accentHex: 0x285296,
    labelBg: '#eaeff7'
  },
  {
    id: 'eid-wa-hob',
    title: 'عيد وحب',
    poet: 'كاظم الساهر',
    album: 'قصة حبيبين',
    year: '2002',
    mood: 'ليلة دافئة',
    youtubeId: 's8rgDvnvXyE',
    itunesQuery: 'Kadim Al Sahir Eid Wa Hob',
    quote: '«عيد وحب هاي الليلة الناس معيدين.. لو أنت وياي الليلة العيد بعيدين»',
    accent: '#a84418',
    accentHex: 0xa84418,
    labelBg: '#f7ece2'
  },
  {
    id: 'inni-khayartuki',
    title: 'إني خيرتك فاختاري',
    poet: 'نزار قباني',
    album: 'روائع القصائد',
    year: '1997',
    mood: 'فلسفة العشق',
    youtubeId: 'MJ-gTA663OA',
    itunesQuery: 'Kadim Al Sahir Inni Khayartuki',
    quote: '«إني خيّرتكِ فاختاري ما بين الموت على صدري.. أو فوق دفاتر أشعاري، لا توجد منطقةٌ وسطى ما بين الجنة والنارِ»',
    accent: '#1b665d',
    accentHex: 0x1b665d,
    labelBg: '#e7f2ef'
  }
];

const EXTRA_QUOTES = [
  { text: '«أحبكِ جداً.. وأعرف أن الطريق إلى المستحيل طويل»', meta: 'نزار قباني — أحبك جداً', mood: 'غزل نزاري' },
  { text: '«كلك على بعضك حلو.. والأحلى الخجل الي بعيونك»', meta: 'كاظم الساهر — كلك على بعضك حلو', mood: 'خفة ظل بغدادية' },
  { text: '«مستقيلٌ.. مستقيلٌ.. وبدمع العين أمضي»', meta: 'مانع سعيد العتيبة — المستبدة', mood: 'شجن عميق' },
  { text: '«أكرهها وأشتهي وصلها.. وإنني أحب كرهي لها»', meta: 'كريم العراقي — أكرهها', mood: 'تناقض العشق' },
  { text: '«لا تتنهد.. صوتك يذبحني، يا أجمل من كل القصائد»', meta: 'من أجواء القيصر', mood: 'سهرة هادئة' }
];

// ==========================================================================
// State (Offline-First + Mobile-Adaptive)
// ==========================================================================
const isMobile = window.innerWidth < 768 || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
const params = new URLSearchParams(window.location.search);
const initialTrackIdx = Math.max(0, TRACKS.findIndex(t => t.id === params.get('track')));

const state = {
  currentIndex: initialTrackIdx >= 0 ? initialTrackIdx : 0,
  activePlayer: 'vinyl',
  cameraFocus: 'room',
  isPlaying: false,
  doorOpen: false,
  storyDone: false,
  storyProgress: 0,
  mode: 'full', // 'full' = Offline/Bundled Full MP3 -> Full YouTube (NEVER 30-sec clips!)
  ytReady: false,
  ytLoading: false,
  ytPlayer: null,
  pendingAutoPlay: false,
  pendingPlaybackTrack: null,
  volume: 85,
  rainEnabled: false,
  hissEnabled: true,
  progress: 0,
  vinylAngularVel: 0,
  reelAngularVel: 0,
  giftTo: params.get('to') || '',
  localTrackUrls: {},   // Persisted IndexedDB MP3 URLs
  bundledSongUrls: {},  // Detected ./songs/<id>.mp3 or .m4a URLs
  offlineSavedIds: new Set(),
  itunesCache: {}
};

// ==========================================================================
// DOM Elements
// ==========================================================================
const el = {
  canvas: document.getElementById('webglCanvas'),
  storyScroller: document.getElementById('storyScroller'),
  storyAtmosphere: document.getElementById('storyAtmosphere'),
  storyProgressFill: document.getElementById('storyProgressFill'),
  storyStages: document.querySelectorAll('.story-stage'),
  storyDots: document.querySelectorAll('.story-dot'),
  introRecipient: document.getElementById('introRecipient'),
  btnInstallApp: document.getElementById('btnInstallApp'),
  iosInstallModal: document.getElementById('iosInstallModal'),
  btnCloseIosModal: document.getElementById('btnCloseIosModal'),
  btnConfirmIosInstalled: document.getElementById('btnConfirmIosInstalled'),
  orbitHint: document.getElementById('orbitHint'),
  dockSongTitle: document.getElementById('dockSongTitle'),
  dockStatus: document.getElementById('dockStatus'),
  playIcon: document.getElementById('playIcon'),
  btnPlay: document.getElementById('btnPlayPause'),
  btnPrev: document.getElementById('btnPrev'),
  btnNext: document.getElementById('btnNext'),
  btnShuffle: document.getElementById('btnShuffle'),
  btnEjectDoor: document.getElementById('btnEjectDoor'),
  seek: document.getElementById('seekSlider'),
  timeCur: document.getElementById('timeCur'),
  timeDur: document.getElementById('timeDur'),
  vol: document.getElementById('volumeSlider'),
  volIcon: document.getElementById('volIcon'),
  rainToggle: document.getElementById('rainToggle'),
  hissToggle: document.getElementById('hissToggle'),
  poetryCard: document.getElementById('poetryCard'),
  btnTogglePoetry: document.getElementById('btnTogglePoetry'),
  poetryQuote: document.getElementById('poetryQuote'),
  poetryMeta: document.getElementById('poetryMeta'),
  trackMoodTag: document.getElementById('trackMoodTag'),
  btnCopyQuote: document.getElementById('btnCopyQuote'),
  btnRandomQuote: document.getElementById('btnRandomQuote'),
  drawer: document.getElementById('playlistDrawer'),
  btnTogglePlaylist: document.getElementById('btnTogglePlaylist'),
  btnClosePlaylist: document.getElementById('btnClosePlaylist'),
  btnMetaOpenList: document.getElementById('btnMetaOpenList'),
  quickSongStrip: document.getElementById('quickSongStrip'),
  btnToggleFx: document.getElementById('btnToggleFx'),
  fxPopover: document.getElementById('fxPopover'),
  btnCacheAllOffline: document.getElementById('btnCacheAllOffline'),
  cacheAllText: document.getElementById('cacheAllText'),
  offlineStatusText: document.getElementById('offlineStatusText'),
  shelf: document.getElementById('cassetteShelf'),
  localAudioInput: document.getElementById('localAudioInput'),
  btnLoadOfflineMp3: document.getElementById('btnLoadOfflineMp3'),
  btnModeSwitch: document.getElementById('btnModeSwitch'),
  modeSwitchText: document.getElementById('modeSwitchText'),
  localAudio: document.getElementById('localAudio') || document.createElement('audio'),
  toast: document.getElementById('toast')
};

// ==========================================================================
// PERMANENT OFFLINE AUDIO STORAGE (IndexedDB)
// ==========================================================================
const OfflineAudioStore = {
  dbName: 'QaisarOfflineAudioDB',
  storeName: 'tracks',
  db: null,
  async open() {
    if (this.db) return this.db;
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.dbName, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => { this.db = req.result; resolve(this.db); };
      req.onerror = () => reject(req.error);
    });
  },
  async saveTrack(id, blob, name) {
    try {
      const db = await this.open();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(this.storeName, 'readwrite');
        tx.objectStore(this.storeName).put({ id, blob, name });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) { return false; }
  },
  async loadAll() {
    try {
      const db = await this.open();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(this.storeName, 'readonly');
        const req = tx.objectStore(this.storeName).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } catch (_) { return []; }
  }
};

// ==========================================================================
// Web Audio API: Mechanical SFX, Rain & Vintage Tape Warmth (100% Offline)
// ==========================================================================
class SoundFX {
  constructor() {
    this.ctx = null;
    this.rainNode = null;
    this.rainGain = null;
    this.hissNode = null;
    this.hissGain = null;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => { });
    return this.ctx;
  }

  playGiftChime() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.001, now + i * 0.085);
      gain.gain.linearRampToValueAtTime(0.1, now + i * 0.085 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.085 + 1.3);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 1.35);
    });
  }

  playClick(pitch = 480) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.035);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  playMechanicalLatch(pitch = 155) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);

    const len = Math.floor(ctx.sampleRate * 0.04);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1950;
    const g = ctx.createGain();
    g.gain.value = 0.14;
    src.connect(f).connect(g).connect(ctx.destination);
    src.start(now);
  }

  setRain(enabled) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (enabled) {
      if (!this.rainNode) {
        const len = ctx.sampleRate * 3;
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const out = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + w * 0.029;
          b1 = 0.985 * b1 + w * 0.032;
          b2 = 0.950 * b2 + w * 0.048;
          out[i] = (b0 + b1 + b2) * 0.65;
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 780;
        filter.Q.value = 0.55;
        const gain = ctx.createGain();
        gain.gain.value = 0.0001;
        src.connect(filter).connect(gain).connect(ctx.destination);
        src.start();
        this.rainNode = src;
        this.rainGain = gain;
      }
      this.rainGain.gain.setTargetAtTime(0.085, ctx.currentTime, 0.35);
    } else if (this.rainGain) {
      this.rainGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
    }
  }

  updateHiss(active) {
    if (!this.ctx && !active) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (active) {
      if (!this.hissNode) {
        const len = ctx.sampleRate * 2;
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const out = buf.getChannelData(0);
        for (let i = 0; i < len; i++) out[i] = (Math.random() * 2 - 1) * 0.14;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 2500;
        const gain = ctx.createGain();
        gain.gain.value = 0.0001;
        src.connect(filter).connect(gain).connect(ctx.destination);
        src.start();
        this.hissNode = src;
        this.hissGain = gain;
      }
      this.hissGain.gain.setTargetAtTime(0.011, ctx.currentTime, 0.25);
    } else if (this.hissGain) {
      this.hissGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
    }
  }
}

const sfx = new SoundFX();

// ==========================================================================
// THREE.JS RENDERER + ROOM ENVIRONMENT PBR (Mobile-Optimized 60fps!)
// ==========================================================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1f140d);
scene.fog = new THREE.FogExp2(0x1f140d, 0.032);

const camera = new THREE.PerspectiveCamera(isMobile ? 48 : 40, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0.15, isMobile ? 4.6 : 4.2, isMobile ? 10.6 : 9.4);

const renderer = new THREE.WebGLRenderer({
  canvas: el.canvas,
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.14;

try {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.56;
} catch (e) {
  console.warn('RoomEnvironment fallback:', e);
}

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.enabled = false; // Unlocked smoothly once scroll journey enters the room
controls.minDistance = 2.4;
controls.maxDistance = isMobile ? 14.5 : 12.2;
controls.maxPolarAngle = Math.PI / 2 - 0.04;
controls.minPolarAngle = 0.2;
controls.target.set(0, 1.5, -0.8);

controls.addEventListener('start', () => {
  el.orbitHint.classList.add('fade-out');
  cameraGoal.active = false;
});

const CAMERA_PRESETS = {
  room: { pos: new THREE.Vector3(0.15, isMobile ? 3.85 : 3.35, isMobile ? 9.2 : 7.0), target: new THREE.Vector3(0.0, 0.72, -0.05) },
  vinyl: { pos: new THREE.Vector3(-2.15, 2.55, isMobile ? 4.2 : 3.45), target: new THREE.Vector3(-2.05, 0.45, 0.22) },
  cassette: { pos: new THREE.Vector3(1.85, 1.38, isMobile ? 4.0 : 3.3), target: new THREE.Vector3(1.85, 0.85, 0.2) }
};

// Cinematic 4-Stage Scroll-to-Room Camera Path
const STORY_KEYFRAMES = [
  { p: 0.00, pos: new THREE.Vector3(-4.2, 5.2, isMobile ? 12.6 : 11.4), target: new THREE.Vector3(0.0, 1.55, -0.8) },
  { p: 0.34, pos: new THREE.Vector3(-3.0, 2.65, isMobile ? 6.2 : 5.1), target: new THREE.Vector3(-1.45, 1.1, -0.35) },
  { p: 0.68, pos: new THREE.Vector3(3.15, 1.95, isMobile ? 5.9 : 4.9), target: new THREE.Vector3(1.45, 0.85, -0.1) },
  { p: 1.00, pos: CAMERA_PRESETS.room.pos.clone(), target: CAMERA_PRESETS.room.target.clone() }
];

const storyCamTarget = {
  pos: STORY_KEYFRAMES[0].pos.clone(),
  target: STORY_KEYFRAMES[0].target.clone()
};
camera.position.copy(STORY_KEYFRAMES[0].pos);
controls.target.copy(STORY_KEYFRAMES[0].target);

function sampleStoryCamera(progress) {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < STORY_KEYFRAMES.length - 1; i++) {
    const a = STORY_KEYFRAMES[i];
    const b = STORY_KEYFRAMES[i + 1];
    if (p >= a.p && p <= b.p) {
      const localT = smoothstep((p - a.p) / (b.p - a.p));
      storyCamTarget.pos.lerpVectors(a.pos, b.pos, localT);
      storyCamTarget.target.lerpVectors(a.target, b.target, localT);
      return;
    }
  }
  storyCamTarget.pos.copy(CAMERA_PRESETS.room.pos);
  storyCamTarget.target.copy(CAMERA_PRESETS.room.target);
}

const cameraGoal = {
  active: false,
  pos: CAMERA_PRESETS.room.pos.clone(),
  target: CAMERA_PRESETS.room.target.clone()
};

function moveCameraTo(presetName) {
  const p = CAMERA_PRESETS[presetName] || CAMERA_PRESETS.room;
  cameraGoal.pos.copy(p.pos);
  cameraGoal.target.copy(p.target);
  cameraGoal.active = true;
}

// ==========================================================================
// REALISTIC LIGHTING + VENETIAN BLIND GOBO SPOTLIGHT FROM LEFT WINDOW!
// ==========================================================================
const hemiLight = new THREE.HemisphereLight(0xffe7c2, 0x3a2315, 0.58);
scene.add(hemiLight);

// Window Venetian-Blind Gobo Texture (Projects realistic golden sunlight bars!)
function createBlindGoboTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, 256, 256);
  // Soft warm sunlight slats
  for (let i = 0; i < 8; i++) {
    const y = 26 + i * 26;
    const g = ctx.createLinearGradient(0, y, 0, y + 16);
    g.addColorStop(0, 'rgba(255,215,140,0.0)');
    g.addColorStop(0.5, 'rgba(255,222,155,1.0)');
    g.addColorStop(1, 'rgba(255,215,140,0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(18, y, 220, 16);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const sunSpot = new THREE.SpotLight(0xffcb80, 115, 22, Math.PI / 3.4, 0.6, 1.35);
sunSpot.position.set(-6.1, 3.35, 0.25);
sunSpot.target.position.set(0.35, 0.1, 0.35);
sunSpot.map = createBlindGoboTex();
sunSpot.castShadow = true;
const shadowRes = isMobile ? 512 : 2048;
sunSpot.shadow.mapSize.set(shadowRes, shadowRes);
sunSpot.shadow.bias = -0.0004;
sunSpot.shadow.normalBias = 0.02;
scene.add(sunSpot);
scene.add(sunSpot.target);

// Warm Desk Lamp Light
const lampLight = new THREE.PointLight(0xffae45, 13, 11, 1.6);
lampLight.position.set(4.15, 2.15, -1.55);
scene.add(lampLight);

// Soft Warm Front Bounce Fill
const bounceLight = new THREE.PointLight(0xffd699, 3.6, 12);
bounceLight.position.set(0.0, 1.6, 3.6);
scene.add(bounceLight);

// ==========================================================================
// CUSTOM GLSL VOLUMETRIC SUNLIGHT GOD-RAY SHADER (100% ACCURATE DIRECTION!)
// ==========================================================================
const winOrigin = new THREE.Vector3(-5.6, 2.95, 0.2);
const beamEnd = new THREE.Vector3(0.55, 0.05, 0.45);
const beamVec = new THREE.Vector3().subVectors(beamEnd, winOrigin);
const beamLen = beamVec.length();

const volumetricUniforms = {
  uTime: { value: 0 },
  uColor: { value: new THREE.Color(0xffd285) },
  uIntensity: { value: 0.26 }
};

const volumetricMat = new THREE.ShaderMaterial({
  uniforms: volumetricUniforms,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide,
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormalW;
    varying vec3 vViewDir;
    void main() {
      vUv = uv;
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vNormalW = normalize(mat3(modelMatrix) * normal);
      vViewDir = normalize(cameraPosition - worldPos.xyz);
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    uniform float uIntensity;
    varying vec2 vUv;
    varying vec3 vNormalW;
    varying vec3 vViewDir;
    void main() {
      // Soft Fresnel edge fade so there are ZERO hard edges!
      float fresnel = pow(abs(dot(normalize(vNormalW), normalize(vViewDir))), 2.2);
      // Smooth length fade: bright near window (vUv.y = 1.0), dissolving smoothly toward desk (vUv.y = 0.0)
      float lengthFade = smoothstep(0.0, 0.55, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
      // Soft Venetian-blind light bars + subtle shimmering dust drift
      float slats = 0.68 + 0.32 * sin(vUv.x * 32.0 + sin(uTime * 0.2) * 0.15);
      float shimmer = 0.92 + 0.08 * sin(vUv.y * 14.0 - uTime * 0.6);
      float alpha = fresnel * lengthFade * slats * shimmer * uIntensity;
      gl_FragColor = vec4(uColor, alpha);
    }
  `
});

// Orient tapered hollow beam cone from LEFT WINDOW -> DOWN-RIGHT ONTO DESK!
const beamGeo = new THREE.CylinderGeometry(1.05, 2.35, beamLen, 36, 1, true);
const sunBeamMesh = new THREE.Mesh(beamGeo, volumetricMat);
sunBeamMesh.position.copy(winOrigin).addScaledVector(beamVec, 0.5);
// Cylinder's top is +Y, bottom is -Y. Align -Y along beamVec so narrow end is at the window!
sunBeamMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), beamVec.clone().normalize());
scene.add(sunBeamMesh);

// ==========================================================================
// PROCEDURAL PBR TEXTURES (Walnut, Plaster, VU Scale, Album Covers, Dust)
// ==========================================================================
function createWalnutPBR() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  const ctx = c.getContext('2d');
  const b = document.createElement('canvas'); b.width = 1024; b.height = 1024;
  const bctx = b.getContext('2d');

  ctx.fillStyle = '#5a351e'; ctx.fillRect(0, 0, 1024, 1024);
  bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, 1024, 1024);

  for (let y = 0; y < 1024; y += 2) {
    const wave = Math.sin(y * 0.022) * 18 + Math.sin(y * 0.073) * 7 + (Math.random() - 0.5) * 9;
    ctx.fillStyle = `rgb(${Math.max(30, Math.min(135, 86 + wave))},${Math.max(18, Math.min(92, 52 + wave * 0.62))},${Math.max(10, Math.min(60, 30 + wave * 0.38))})`;
    ctx.fillRect(0, y, 1024, 2);
    const bv = Math.max(60, Math.min(200, 128 + wave * 1.4));
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(0, y, 1024, 2);
  }
  for (let i = 0; i < 850; i++) {
    const px = Math.random() * 1024, py = Math.random() * 1024, pw = 18 + Math.random() * 60;
    ctx.fillStyle = 'rgba(26, 14, 7, 0.22)'; ctx.fillRect(px, py, pw, 1.5);
    bctx.fillStyle = 'rgba(40, 40, 40, 0.35)'; bctx.fillRect(px, py, pw, 1.5);
  }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 1);
  const bumpMap = new THREE.CanvasTexture(b); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(2, 1);
  return { map, bumpMap };
}

function createPlasterPBR() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#5c4536'); g.addColorStop(0.55, '#473327'); g.addColorStop(1, '#2b1d15');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6500; i++) {
    const a = (Math.random() - 0.5) * 0.08;
    ctx.fillStyle = a > 0 ? `rgba(255,235,205,${a})` : `rgba(15,8,4,${-a})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBrushedMetalTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2d2b30'; ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y++) {
    const v = 38 + Math.random() * 20;
    ctx.fillStyle = `rgb(${v},${v},${v + 3})`;
    ctx.fillRect(0, y, 512, 1);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Detailed Printed Analog VU Meter Scale Texture!
function createVuMeterTex() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 160;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 165, 15, 128, 130, 155);
  g.addColorStop(0, '#ffe8a3'); g.addColorStop(0.65, '#e8b34a'); g.addColorStop(1, '#9c6b1c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 160);

  // Arc scale
  ctx.strokeStyle = '#261708'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(128, 165, 112, Math.PI * 1.18, Math.PI * 1.66); ctx.stroke();
  // Red peak arc (+0 to +3 dB)
  ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(128, 165, 112, Math.PI * 1.66, Math.PI * 1.82); ctx.stroke();

  ctx.fillStyle = '#1f1206'; ctx.font = '700 14px monospace'; ctx.textAlign = 'center';
  ctx.fillText('-20', 48, 72); ctx.fillText('-10', 86, 52); ctx.fillText('-5', 128, 44);
  ctx.fillText('0', 170, 52);
  ctx.fillStyle = '#b91c1c'; ctx.fillText('+3', 206, 72);
  ctx.fillStyle = 'rgba(31,18,6,0.65)'; ctx.font = '700 13px monospace';
  ctx.fillText('VU', 128, 128);

  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDeckFaceplateTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#262429'; ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y++) {
    const v = 32 + Math.random() * 14;
    ctx.fillStyle = `rgb(${v},${v},${v + 2})`;
    ctx.fillRect(0, y, 512, 1);
  }
  ctx.fillStyle = '#d9b145'; ctx.fillRect(22, 62, 468, 3);
  ctx.fillStyle = '#f5dfa0'; ctx.font = '700 22px monospace'; ctx.fillText('AL-QAISAR KX-98', 24, 46);
  ctx.fillStyle = '#9ca3af'; ctx.font = '600 14px monospace'; ctx.fillText('DOLBY B-C NR • HX PRO', 280, 44);
  ctx.fillStyle = '#d1d5db'; ctx.font = '700 13px monospace';
  ctx.fillText('LEFT CHANNEL VU', 48, 224); ctx.fillText('RIGHT CHANNEL VU', 284, 224);
  ctx.fillStyle = '#9ca3af'; ctx.fillText('REW   PLAY   FF    STOP   EJECT', 40, 424);
  ctx.fillText('REC LEVEL', 54, 305); ctx.fillText('OUTPUT', 318, 305);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAlbumSleeveTex(track) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, track.accent); g.addColorStop(1, '#181110');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(255, 245, 225, 0.14)'; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.arc(256, 256, 225, 0, Math.PI * 2); ctx.stroke();

  ctx.strokeStyle = '#f3d285'; ctx.lineWidth = 5; ctx.strokeRect(28, 28, 456, 456);
  ctx.fillStyle = 'rgba(248, 236, 212, 0.92)'; ctx.fillRect(48, 56, 416, 118);

  ctx.fillStyle = '#1b120b'; ctx.textAlign = 'center';
  ctx.font = '700 44px Amiri, Georgia, serif'; ctx.fillText(track.album, 256, 115);
  ctx.fillStyle = track.accent; ctx.font = '700 22px Cairo, sans-serif';
  ctx.fillText('كاظم الساهر • ' + track.year, 256, 155);

  ctx.fillStyle = 'rgba(243, 210, 133, 0.22)';
  ctx.beginPath(); ctx.arc(256, 330, 88, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fae39e'; ctx.font = '700 36px Amiri, Georgia, serif';
  ctx.fillText(track.title, 256, 344);

  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPosterTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 680;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 680);
  g.addColorStop(0, '#2a161b'); g.addColorStop(0.55, '#4c261c'); g.addColorStop(1, '#1a0e10');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 680);

  ctx.fillStyle = 'rgba(245, 198, 102, 0.2)';
  ctx.beginPath(); ctx.arc(256, 255, 138, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#dfae44'; ctx.lineWidth = 6; ctx.strokeRect(26, 26, 460, 628);

  ctx.fillStyle = '#fde6a6'; ctx.textAlign = 'center';
  ctx.font = '700 26px Cairo, sans-serif'; ctx.fillText('✦ روائع التسعينات ✦', 256, 112);
  ctx.font = '700 68px Amiri, Georgia, serif'; ctx.fillText('كاظم الساهر', 256, 275);
  ctx.fillStyle = '#f5cfa0'; ctx.font = '400 34px Amiri, Georgia, serif'; ctx.fillText('قيصر الغناء العربي', 256, 355);
  ctx.fillStyle = 'rgba(253, 230, 166, 0.72)'; ctx.font = '700 22px monospace'; ctx.fillText('BAGHDAD • 1995 — 2003', 256, 562);

  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftDustTex() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255, 236, 180, 1.0)');
  g.addColorStop(0.4, 'rgba(255, 220, 145, 0.45)');
  g.addColorStop(1, 'rgba(255, 210, 130, 0.0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function createVinylGrooveBumpMap() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, 512, 512);
  for (let r = 88; r < 248; r += 2) {
    ctx.beginPath(); ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.strokeStyle = (Math.floor(r) % 2 === 0) ? '#c4c4c4' : '#3a3a3a';
    ctx.lineWidth = 1; ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

const vinylLabelCanvas = document.createElement('canvas'); vinylLabelCanvas.width = 512; vinylLabelCanvas.height = 512;
const vinylLabelTex = new THREE.CanvasTexture(vinylLabelCanvas); vinylLabelTex.colorSpace = THREE.SRGBColorSpace; vinylLabelTex.anisotropy = 8;

function drawVinylLabel(track) {
  const ctx = vinylLabelCanvas.getContext('2d');
  const cx = 256, cy = 256;
  const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 256);
  grad.addColorStop(0, '#fffaf0'); grad.addColorStop(0.7, track.labelBg); grad.addColorStop(1, track.accent);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = track.accent; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(cx, cy, 232, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = track.accent; ctx.font = '700 22px Cairo, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('✦ القيصر كاظم الساهر ✦', cx, 118);
  ctx.fillStyle = '#140d07'; ctx.font = '700 50px Amiri, Georgia, serif'; ctx.fillText(track.title, cx, 186);
  ctx.fillStyle = state.giftTo ? track.accent : '#3d2c1e'; ctx.font = '700 28px Amiri, Georgia, serif';
  ctx.fillText(state.giftTo ? `✦ إهداء إلى ${state.giftTo} ✦` : `كلمات: ${track.poet}`, cx, 354);
  ctx.fillStyle = 'rgba(20, 13, 7, 0.65)'; ctx.font = '700 20px monospace'; ctx.fillText(`33⅓ RPM • ${track.year}`, cx, 408);
  vinylLabelTex.needsUpdate = true;
}

const cassetteLabelCanvas = document.createElement('canvas'); cassetteLabelCanvas.width = 1024; cassetteLabelCanvas.height = 512;
const cassetteLabelTex = new THREE.CanvasTexture(cassetteLabelCanvas); cassetteLabelTex.colorSpace = THREE.SRGBColorSpace; cassetteLabelTex.anisotropy = 8;

function drawCassetteLabel(track) {
  const ctx = cassetteLabelCanvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#fffaf0'); grad.addColorStop(1, track.labelBg);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1024, 512);
  ctx.fillStyle = track.accent; ctx.fillRect(0, 0, 1024, 42);
  ctx.fillStyle = '#1a120b'; ctx.fillRect(36, 60, 128, 46); ctx.fillRect(860, 60, 128, 46);
  ctx.fillStyle = '#fff5e0'; ctx.font = '700 24px monospace'; ctx.textAlign = 'center';
  ctx.fillText('SIDE A', 100, 92); ctx.fillText('C-90', 924, 92);
  ctx.fillStyle = track.accent; ctx.font = '700 30px Cairo, sans-serif'; ctx.fillText('كاظم الساهر • إصدار التسعينات', 512, 92);
  ctx.fillStyle = '#140d07'; ctx.font = '700 76px Amiri, Georgia, serif'; ctx.fillText(track.title, 512, 184);
  ctx.fillStyle = state.giftTo ? track.accent : '#4a3625'; ctx.font = '700 34px Amiri, Georgia, serif';
  ctx.fillText(state.giftTo ? `✦ هدية إلى ${state.giftTo} ✦` : `كلمات: ${track.poet}`, 512, 238);
  ctx.fillStyle = '#110d0f'; ctx.beginPath(); ctx.roundRect(180, 270, 664, 195, 88); ctx.fill();
  cassetteLabelTex.needsUpdate = true;
}

// ==========================================================================
// BUILD THE 1990s ROOM, WALNUT DESK & SCULPTED PROPS
// ==========================================================================
const walnutPBR = createWalnutPBR();
const walnutMat = new THREE.MeshStandardMaterial({ map: walnutPBR.map, bumpMap: walnutPBR.bumpMap, bumpScale: 0.015, roughness: 0.36, metalness: 0.05 });
const brushedMetalTex = createBrushedMetalTex();
const gunmetalMat = new THREE.MeshStandardMaterial({ map: brushedMetalTex, color: 0x3b3840, metalness: 0.85, roughness: 0.28 });
const silverMetalMat = new THREE.MeshStandardMaterial({ map: brushedMetalTex, color: 0xcbd5e1, metalness: 0.9, roughness: 0.24 });
const goldMetalMat = new THREE.MeshStandardMaterial({ color: 0xe8c460, metalness: 0.92, roughness: 0.2 });
const plasterMat = new THREE.MeshStandardMaterial({ map: createPlasterPBR(), roughness: 0.9, metalness: 0.02 });

const backWall = new THREE.Mesh(new THREE.PlaneGeometry(24, 12), plasterMat);
backWall.position.set(0, 3.6, -2.9); backWall.receiveShadow = true; scene.add(backWall);

const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), plasterMat);
leftWall.rotation.y = Math.PI / 2; leftWall.position.set(-5.8, 3.6, 2.5); leftWall.receiveShadow = true; scene.add(leftWall);

const rail = new THREE.Mesh(new THREE.BoxGeometry(24, 0.14, 0.1), walnutMat);
rail.position.set(0, 1.35, -2.84); scene.add(rail);

// Framed Poster
const posterFrame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 3.05, 0.09), walnutMat);
posterFrame.position.set(0.0, 2.9, -2.84); posterFrame.castShadow = true; scene.add(posterFrame);
const posterArt = new THREE.Mesh(new THREE.PlaneGeometry(2.12, 2.82), new THREE.MeshStandardMaterial({ map: createPosterTexture(), roughness: 0.45 }));
posterArt.position.set(0.0, 2.9, -2.79); scene.add(posterArt);

// Left Window with Venetian Blinds
const windowGroup = new THREE.Group();
windowGroup.position.set(-5.72, 2.95, 0.2); windowGroup.rotation.y = Math.PI / 2; scene.add(windowGroup);
windowGroup.add(new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.2), new THREE.MeshBasicMaterial({ color: 0xffe0a8 })));
const fTop = new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.18, 0.18), walnutMat); fTop.position.y = 1.65; windowGroup.add(fTop);
const fBot = fTop.clone(); fBot.position.y = -1.65; windowGroup.add(fBot);
const fL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, 0.18), walnutMat); fL.position.x = -1.75; windowGroup.add(fL);
const fR = fL.clone(); fR.position.x = 1.75; windowGroup.add(fR);
for (let i = 0; i < 8; i++) {
  const slat = new THREE.Mesh(new THREE.BoxGeometry(3.35, 0.06, 0.12), walnutMat);
  slat.position.set(0, 1.3 - i * 0.36, 0.06); slat.rotation.x = 0.42; windowGroup.add(slat);
}

// Heavy Walnut Desk + Stitched Leather Desk Pad
const deskTop = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.28, 5.2), walnutMat);
deskTop.position.set(0, -0.14, 0.1); deskTop.receiveShadow = true; deskTop.castShadow = true; scene.add(deskTop);
[[-4.9, -2.1], [4.9, -2.1], [-4.9, 2.2], [4.9, 2.2]].forEach(([lx, lz]) => {
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.11, 3.2, 16), walnutMat);
  leg.position.set(lx, -1.8, lz); scene.add(leg);
});

// Subtle Stitched Leather Pad under Turntable
const deskPad = new THREE.Mesh(
  new THREE.BoxGeometry(4.0, 0.015, 3.2),
  new THREE.MeshStandardMaterial({ color: 0x1e1511, roughness: 0.78, metalness: 0.04 })
);
deskPad.position.set(-1.95, 0.008, 0.25); deskPad.receiveShadow = true; scene.add(deskPad);

// Brass Bankers Desk Lamp
const lampGroup = new THREE.Group(); lampGroup.position.set(4.35, 0, -1.75); scene.add(lampGroup);
const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 0.12, 24), goldMetalMat); lampBase.position.y = 0.06; lampGroup.add(lampBase);
const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 2.1, 16), goldMetalMat); lampStem.position.y = 1.1; lampGroup.add(lampStem);
const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.66, 0.62, 28, 1, true), new THREE.MeshPhysicalMaterial({ color: 0x165b33, roughness: 0.2, clearcoat: 0.8, side: THREE.DoubleSide }));
lampShade.position.set(-0.18, 2.18, 0.15); lampShade.rotation.z = 0.32; lampGroup.add(lampShade);
const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffe494 }));
lampBulb.position.set(-0.16, 2.0, 0.14); lampGroup.add(lampBulb);

// SCULPTED REALISTIC IRAQI TEA ISTIKAN (LatheGeometry hourglass glass + saucer + spoon!)
const teaGroup = new THREE.Group(); teaGroup.position.set(0.05, 0, 1.72); scene.add(teaGroup);
const saucerPts = [new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.18, 0.0), new THREE.Vector2(0.32, 0.055), new THREE.Vector2(0.30, 0.068), new THREE.Vector2(0.17, 0.025), new THREE.Vector2(0.0, 0.022)];
const saucerMesh = new THREE.Mesh(new THREE.LatheGeometry(saucerPts, 32), new THREE.MeshPhysicalMaterial({ color: 0xf7efe1, roughness: 0.18, clearcoat: 0.9 }));
saucerMesh.castShadow = true; saucerMesh.receiveShadow = true; teaGroup.add(saucerMesh);

// Gold rim on saucer
const saucerRim = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.008, 8, 36), goldMetalMat);
saucerRim.rotation.x = Math.PI / 2; saucerRim.position.y = 0.06; teaGroup.add(saucerRim);

// Authentic Waisted Iraqi Istikan Glass via LatheGeometry!
const istikanPts = [
  new THREE.Vector2(0.0, 0.025), new THREE.Vector2(0.105, 0.025), new THREE.Vector2(0.125, 0.11),
  new THREE.Vector2(0.095, 0.22), new THREE.Vector2(0.132, 0.35), new THREE.Vector2(0.122, 0.35),
  new THREE.Vector2(0.086, 0.22), new THREE.Vector2(0.112, 0.11), new THREE.Vector2(0.092, 0.04)
];
const istikanGlass = new THREE.Mesh(
  new THREE.LatheGeometry(istikanPts, 32),
  new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.92, transparent: true, opacity: 0.42, roughness: 0.05, ior: 1.5 })
);
istikanGlass.castShadow = true; teaGroup.add(istikanGlass);

// Amber-ruby tea inside
const teaPts = [new THREE.Vector2(0.0, 0.04), new THREE.Vector2(0.09, 0.04), new THREE.Vector2(0.11, 0.11), new THREE.Vector2(0.085, 0.22), new THREE.Vector2(0.105, 0.29), new THREE.Vector2(0.0, 0.29)];
const teaMesh = new THREE.Mesh(new THREE.LatheGeometry(teaPts, 28), new THREE.MeshPhysicalMaterial({ color: 0x6e1406, roughness: 0.08, transmission: 0.35, clearcoat: 1.0 }));
teaGroup.add(teaMesh);

// Tiny silver teaspoon resting on saucer
const spoon = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.012, 0.032), silverMetalMat);
spoon.position.set(0.14, 0.068, 0.14); spoon.rotation.y = -0.7; spoon.rotation.z = 0.12; teaGroup.add(spoon);

// ==========================================================================
// PLAYER #1 (LEFT): TURNTABLE + S-TONEARM + PRINTED LP CRATE
// ==========================================================================
const turntableGroup = new THREE.Group();
turntableGroup.position.set(-1.95, 0.015, 0.25);
scene.add(turntableGroup);

const ttPlinth = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.34, 2.75), walnutMat);
ttPlinth.position.y = 0.17; ttPlinth.castShadow = true; ttPlinth.receiveShadow = true; ttPlinth.userData.interact = 'vinyl'; turntableGroup.add(ttPlinth);

const ttTop = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.04, 2.55), gunmetalMat);
ttTop.position.y = 0.35; ttTop.receiveShadow = true; ttTop.userData.interact = 'vinyl'; turntableGroup.add(ttTop);

const ttPlatter = new THREE.Mesh(new THREE.CylinderGeometry(1.13, 1.18, 0.11, 64), silverMetalMat);
ttPlatter.position.set(-0.3, 0.42, 0.04); ttPlatter.castShadow = true; ttPlatter.receiveShadow = true; ttPlatter.userData.interact = 'vinyl'; turntableGroup.add(ttPlatter);

const rubberMat = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.02, 64), new THREE.MeshStandardMaterial({ color: 0x141316, roughness: 0.85 }));
rubberMat.position.set(-0.3, 0.48, 0.04); turntableGroup.add(rubberMat);

const ttSpindle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 18), goldMetalMat);
ttSpindle.position.set(-0.3, 0.54, 0.04); turntableGroup.add(ttSpindle);

const ttStartBtn = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.22), silverMetalMat);
ttStartBtn.position.set(-1.32, 0.39, 1.02); ttStartBtn.userData.interact = 'vinyl'; turntableGroup.add(ttStartBtn);

// S-Shaped Metallic Tonearm
const tonearmBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.16, 32), gunmetalMat);
tonearmBase.position.set(1.16, 0.43, -0.78); turntableGroup.add(tonearmBase);

const tonearmYawPivot = new THREE.Group(); tonearmYawPivot.position.set(1.16, 0.56, -0.78); turntableGroup.add(tonearmYawPivot);
const tonearmLiftPivot = new THREE.Group(); tonearmYawPivot.add(tonearmLiftPivot);

tonearmLiftPivot.add(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.16, 24), goldMetalMat));
const cw = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 24), goldMetalMat); cw.rotation.x = Math.PI / 2; cw.position.set(0, 0, -0.28); tonearmLiftPivot.add(cw);

const armCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0, -0.22), new THREE.Vector3(0, 0, 0.45),
  new THREE.Vector3(0.09, 0, 0.95), new THREE.Vector3(-0.04, 0, 1.38), new THREE.Vector3(-0.16, -0.02, 1.56)
]);
tonearmLiftPivot.add(new THREE.Mesh(new THREE.TubeGeometry(armCurve, 32, 0.024, 12, false), silverMetalMat));

const headshell = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.065, 0.26), gunmetalMat);
headshell.position.set(-0.2, -0.035, 1.62); headshell.rotation.y = 0.42; tonearmLiftPivot.add(headshell);

// Slatted Wooden LP Crate
const vinylCrateGroup = new THREE.Group(); vinylCrateGroup.position.set(-4.35, 0, -0.45); vinylCrateGroup.rotation.y = 0.26; scene.add(vinylCrateGroup);
const crateBase = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.08, 2.05), walnutMat); crateBase.position.y = 0.04; vinylCrateGroup.add(crateBase);
[-0.64, 0.64].forEach(cx => { [0.24, 0.56].forEach(cy => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 2.05), walnutMat); s.position.set(cx, cy, 0); s.castShadow = true; vinylCrateGroup.add(s); }); });
[-1.0, 1.0].forEach(cz => { const e = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.7, 0.07), walnutMat); e.position.set(0, 0.35, cz); e.castShadow = true; vinylCrateGroup.add(e); });

for (let i = 0; i < 6; i++) {
  const tr = TRACKS[i];
  const sleeveMat = new THREE.MeshStandardMaterial({ map: createAlbumSleeveTex(tr), roughness: 0.72 });
  const spineMat = new THREE.MeshStandardMaterial({ color: tr.accentHex, roughness: 0.75 });
  const sleeve = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.24, 0.045), [spineMat, spineMat, spineMat, spineMat, sleeveMat, sleeveMat]);
  sleeve.position.set(0, 0.74, -0.74 + i * 0.28); sleeve.rotation.x = -0.09; sleeve.castShadow = true; sleeve.userData.interact = 'vinyl'; vinylCrateGroup.add(sleeve);
  const peek = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.015, 32), new THREE.MeshStandardMaterial({ color: 0x0b0a0d, roughness: 0.25, metalness: 0.5 }));
  peek.rotation.x = Math.PI / 2 - 0.09; peek.position.set(0, 0.88, -0.74 + i * 0.28); vinylCrateGroup.add(peek);
}

// Active Vinyl Disc
const activeVinylDisc = new THREE.Group(); scene.add(activeVinylDisc);
const vinylDiscMesh = new THREE.Mesh(
  new THREE.CylinderGeometry(1.06, 1.06, 0.026, 72),
  new THREE.MeshPhysicalMaterial({ color: 0x0a090c, roughness: 0.18, metalness: 0.35, clearcoat: 0.9, clearcoatRoughness: 0.14, bumpMap: createVinylGrooveBumpMap(), bumpScale: 0.014 })
);
vinylDiscMesh.castShadow = true; vinylDiscMesh.userData.interact = 'vinyl'; activeVinylDisc.add(vinylDiscMesh);
activeVinylDisc.add(new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.032, 48), [goldMetalMat, new THREE.MeshStandardMaterial({ map: vinylLabelTex, roughness: 0.42 }), gunmetalMat]));

const VINYL_HOME_POS = new THREE.Vector3(-1.95 - 0.3, 0.52, 0.25 + 0.04);
const VINYL_ABOVE_POS = new THREE.Vector3(-1.95 - 0.3, 1.18, 0.25 + 0.04);
const VINYL_CRATE_POS = new THREE.Vector3(-4.35, 1.35, -0.45);
activeVinylDisc.position.copy(VINYL_HOME_POS);

// ==========================================================================
// PLAYER #2 (RIGHT): 1990s HI-FI CASSETTE DECK WITH PRINTED VU SCALES & DOOR
// ==========================================================================
const deckGroup = new THREE.Group(); deckGroup.position.set(2.05, 0, -0.35); deckGroup.rotation.y = -0.14; scene.add(deckGroup);
[-1.83, 1.83].forEach(wx => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.74, 2.14), walnutMat); c.position.set(wx, 0.87, 0.04); c.castShadow = true; deckGroup.add(c); });
const deckBack = new THREE.Mesh(new THREE.BoxGeometry(3.56, 1.72, 1.45), gunmetalMat); deckBack.position.set(0, 0.86, -0.28); deckBack.castShadow = true; deckBack.receiveShadow = true; deckBack.userData.interact = 'cassette'; deckGroup.add(deckBack);
const deckLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.72, 0.65), gunmetalMat); deckLeftWall.position.set(-1.62, 0.86, 0.72); deckGroup.add(deckLeftWall);

const faceplateMat = new THREE.MeshStandardMaterial({ map: createDeckFaceplateTex(), metalness: 0.7, roughness: 0.3 });
const deckRightPanel = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.72, 0.65), [gunmetalMat, gunmetalMat, gunmetalMat, gunmetalMat, faceplateMat, gunmetalMat]);
deckRightPanel.position.set(1.0, 0.86, 0.72); deckRightPanel.userData.interact = 'cassette'; deckGroup.add(deckRightPanel);

const deckTopBezel = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.34, 0.65), silverMetalMat); deckTopBezel.position.set(-0.62, 1.55, 0.72); deckGroup.add(deckTopBezel);
const deckBotBezel = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.32, 0.65), silverMetalMat); deckBotBezel.position.set(-0.62, 0.16, 0.72); deckGroup.add(deckBotBezel);

const bayBacklight = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 1.02), new THREE.MeshBasicMaterial({ color: 0x45280d })); bayBacklight.position.set(-0.62, 0.85, 0.46); deckGroup.add(bayBacklight);
[-0.95, -0.29].forEach(sx => { const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.14, 18), goldMetalMat); sp.rotation.x = Math.PI / 2; sp.position.set(sx, 0.82, 0.53); deckGroup.add(sp); });
const magHead = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.14), silverMetalMat); magHead.position.set(-0.62, 0.38, 0.62); deckGroup.add(magHead);

// Dual Printed Analog VU Meters!
const vuTex = createVuMeterTex();
const vuNeedles3D = [];
[0.64, 1.36].forEach(vx => {
  const vuFace = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.35), new THREE.MeshBasicMaterial({ map: vuTex }));
  vuFace.position.set(vx, 1.24, 1.052); deckGroup.add(vuFace);
  const needlePivot = new THREE.Group(); needlePivot.position.set(vx, 1.09, 1.062);
  const needle = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.27, 0.01), new THREE.MeshBasicMaterial({ color: 0x1a0b05 }));
  needle.position.y = 0.135; needlePivot.add(needle); deckGroup.add(needlePivot); vuNeedles3D.push(needlePivot);
});

[0.64, 1.36].forEach(kx => {
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.16, 28), silverMetalMat); knob.rotation.x = Math.PI / 2; knob.position.set(kx, 0.82, 1.1); deckGroup.add(knob);
  const notch = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.08, 0.02), goldMetalMat); notch.position.set(kx, 0.88, 1.185); deckGroup.add(notch);
});
for (let b = 0; b < 5; b++) {
  const key = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.24, 0.12), silverMetalMat); key.position.set(0.44 + b * 0.28, 0.44, 1.08); key.userData.interact = 'cassette'; deckGroup.add(key);
}

// Hinged Glass Door
const deckDoorPivot = new THREE.Group(); deckDoorPivot.position.set(-0.62, 0.32, 1.05); deckGroup.add(deckDoorPivot);
const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.68, 1.06, 0.036), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, transparent: true, opacity: 0.32, roughness: 0.06, clearcoat: 1.0 }));
doorGlass.position.set(0, 0.53, 0); doorGlass.userData.interact = 'cassette'; deckDoorPivot.add(doorGlass);
const dTop = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.055, 0.055), silverMetalMat); dTop.position.set(0, 1.06, 0); deckDoorPivot.add(dTop);
const dBot = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.055, 0.055), silverMetalMat); dBot.position.set(0, 0.0, 0); deckDoorPivot.add(dBot);

// Stack of Detailed Rectangular Cassettes on Table
const cassetteStackGroup = new THREE.Group(); cassetteStackGroup.position.set(3.75, 0, 1.45); scene.add(cassetteStackGroup);
for (let i = 0; i < 4; i++) {
  const tr = TRACKS[i + 1];
  const miniTape = new THREE.Group();
  miniTape.position.set((i % 2) * 0.05, 0.1 + i * 0.21, (i % 2) * -0.04); miniTape.rotation.y = -0.32 + i * 0.14;
  const shell = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.19, 0.92), new THREE.MeshStandardMaterial({ color: 0x1e1a1f, roughness: 0.3, metalness: 0.35 }));
  shell.castShadow = true; shell.userData.interact = 'cassette'; miniTape.add(shell);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.015, 0.74), new THREE.MeshStandardMaterial({ color: tr.accentHex, roughness: 0.55 })); stripe.position.y = 0.098; miniTape.add(stripe);
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.02, 0.28), new THREE.MeshStandardMaterial({ color: 0x0b090b, roughness: 0.2 })); win.position.set(0, 0.1, 0.08); miniTape.add(win);
  cassetteStackGroup.add(miniTape);
}

// Active Rectangular 3D Cassette
const activeCassette3D = new THREE.Group(); scene.add(activeCassette3D);
const activeCassetteBox = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.92, 0.19), new THREE.MeshPhysicalMaterial({ color: 0x1c181d, roughness: 0.22, metalness: 0.35, clearcoat: 0.85 }));
activeCassetteBox.castShadow = true; activeCassetteBox.userData.interact = 'cassette'; activeCassette3D.add(activeCassetteBox);
const activeCassetteLabel = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.72), new THREE.MeshStandardMaterial({ map: cassetteLabelTex, roughness: 0.42 }));
activeCassetteLabel.position.set(0, 0.04, 0.098); activeCassette3D.add(activeCassetteLabel);

function buildCassetteReel(xOff) {
  const hub = new THREE.Group(); hub.position.set(xOff, -0.08, 0.105);
  hub.add(new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 10, 24), goldMetalMat));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.065, 0.03), goldMetalMat);
    t.position.set(Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0); t.rotation.z = a + Math.PI / 2; hub.add(t);
  }
  activeCassette3D.add(hub); return hub;
}
const cassReelL = buildCassetteReel(-0.33);
const cassReelR = buildCassetteReel(0.33);

deckGroup.updateMatrixWorld(true);
const CASSETTE_INSIDE_POS = new THREE.Vector3(-0.62, 0.85, 0.74).applyMatrix4(deckGroup.matrixWorld);
const CASSETTE_ALIGN_POS = new THREE.Vector3(-0.62, 0.85, 1.95).applyMatrix4(deckGroup.matrixWorld);
const CASSETTE_EJECTED_POS = new THREE.Vector3().lerpVectors(CASSETTE_INSIDE_POS, CASSETTE_ALIGN_POS, 0.44);
const CASSETTE_STACK_POS = new THREE.Vector3(3.75, 0.96, 1.45);
const CASSETTE_INSIDE_ROT = new THREE.Euler(0, -0.14, 0);
const CASSETTE_STACK_ROT = new THREE.Euler(-Math.PI / 2, -0.25, 0);
const BAY_COLOR_OFF = new THREE.Color(0x18100a);
const BAY_COLOR_IDLE = new THREE.Color(0x3a210c);
const BAY_COLOR_PLAYING = new THREE.Color(0x7c4714);

activeCassette3D.position.copy(CASSETTE_INSIDE_POS);
activeCassette3D.rotation.copy(CASSETTE_INSIDE_ROT);

// ==========================================================================
// SUBTLE SOFT GOLDEN DUST MOTES INSIDE THE SUNBEAM (No snow dots!)
// ==========================================================================
const DUST_COUNT = 85;
const dPos = new Float32Array(DUST_COUNT * 3);
const dPhase = new Float32Array(DUST_COUNT);
for (let i = 0; i < DUST_COUNT; i++) {
  const frac = Math.random();
  dPos[i * 3] = THREE.MathUtils.lerp(winOrigin.x, beamEnd.x, frac) + (Math.random() - 0.5) * 1.9;
  dPos[i * 3 + 1] = THREE.MathUtils.lerp(winOrigin.y, beamEnd.y, frac) + (Math.random() - 0.5) * 1.4;
  dPos[i * 3 + 2] = THREE.MathUtils.lerp(winOrigin.z, beamEnd.z, frac) + (Math.random() - 0.5) * 2.1;
  dPhase[i] = Math.random() * Math.PI * 2;
}
const dGeo = new THREE.BufferGeometry();
dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
const dMat = new THREE.PointsMaterial({
  map: createSoftDustTex(),
  color: 0xffe6a8,
  size: 0.09,
  transparent: true,
  opacity: 0.55,
  blending: THREE.AdditiveBlending,
  depthWrite: false
});
scene.add(new THREE.Points(dGeo, dMat));

// ==========================================================================
// PHYSICAL ANIMATIONS + RAYCASTING
// ==========================================================================
function smoothstep(t) { const c = Math.max(0, Math.min(1, t)); return c * c * (3 - 2 * c); }
const vinylAnim = { active: false, t: 0, track: null, swapped: false, settled: false };
const cassetteAnim = { active: false, t: 0, track: null, swapped: false, clickIn: false, doorSnap: false };

function triggerPhysicalVinylLoad(track) {
  vinylAnim.active = true; vinylAnim.t = 0; vinylAnim.track = track; vinylAnim.swapped = false; vinylAnim.settled = false;
  sfx.playMechanicalLatch(138);
}

function triggerPhysicalCassetteInsert(track) {
  cassetteAnim.active = true; cassetteAnim.t = 0; cassetteAnim.track = track; cassetteAnim.swapped = false; cassetteAnim.clickIn = false; cassetteAnim.doorSnap = false;
  state.doorOpen = true;
  sfx.playMechanicalLatch(162);
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };
el.canvas.addEventListener('pointerdown', (e) => { downPos = { x: e.clientX, y: e.clientY }; });
el.canvas.addEventListener('pointerup', (e) => {
  if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 8) return;
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects(scene.children, true).find(h => h.object.userData?.interact);
  if (hit) activatePlayerMode(hit.object.userData.interact, true);
});

// ==========================================================================
// 60FPS PHYSICS & SHADER LOOP
// ==========================================================================
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();
  volumetricUniforms.uTime.value = elapsed;

  if (!state.storyDone) {
    camera.position.lerp(storyCamTarget.pos, 0.22);
    controls.target.lerp(storyCamTarget.target, 0.22);
    camera.lookAt(controls.target);
  } else if (cameraGoal.active) {
    camera.position.lerp(cameraGoal.pos, 0.06);
    controls.target.lerp(cameraGoal.target, 0.06);
    if (camera.position.distanceTo(cameraGoal.pos) < 0.03) cameraGoal.active = false;
  }

  // 1. Physical Vinyl Loading + Inertia + Two-Axis Tonearm
  if (vinylAnim.active) {
    vinylAnim.t += dt * 0.52;
    const t = Math.min(1, vinylAnim.t);
    if (t < 0.16) {
      activeVinylDisc.position.lerpVectors(VINYL_HOME_POS, VINYL_ABOVE_POS, smoothstep(t / 0.16));
      activeVinylDisc.rotation.x = 0;
    } else if (t < 0.44) {
      const k = smoothstep((t - 0.16) / 0.28);
      activeVinylDisc.position.lerpVectors(VINYL_ABOVE_POS, VINYL_CRATE_POS, k);
      activeVinylDisc.position.y += Math.sin(k * Math.PI) * 0.65;
      activeVinylDisc.rotation.x = k * (Math.PI * 0.45);
    } else if (t < 0.54) {
      if (!vinylAnim.swapped) { vinylAnim.swapped = true; drawVinylLabel(vinylAnim.track); }
      activeVinylDisc.position.copy(VINYL_CRATE_POS);
    } else if (t < 0.84) {
      const k = smoothstep((t - 0.54) / 0.30);
      activeVinylDisc.position.lerpVectors(VINYL_CRATE_POS, VINYL_ABOVE_POS, k);
      activeVinylDisc.position.y += Math.sin(k * Math.PI) * 0.72;
      activeVinylDisc.rotation.x = (1 - k) * (Math.PI * 0.45);
    } else {
      const k = smoothstep((t - 0.84) / 0.16);
      activeVinylDisc.position.lerpVectors(VINYL_ABOVE_POS, VINYL_HOME_POS, k);
      activeVinylDisc.rotation.x = 0;
      if (!vinylAnim.settled && k > 0.85) {
        vinylAnim.settled = true;
        sfx.playMechanicalLatch(112);
        if (state.pendingPlaybackTrack && state.activePlayer === 'vinyl') {
          const toPlay = state.pendingPlaybackTrack;
          state.pendingPlaybackTrack = null;
          startPlayback(toPlay);
        }
      }
    }
    if (t >= 1) { vinylAnim.active = false; activeVinylDisc.position.copy(VINYL_HOME_POS); activeVinylDisc.rotation.x = 0; }
  }

  const wantVinylSpin = state.isPlaying && state.activePlayer === 'vinyl' && !vinylAnim.active;
  state.vinylAngularVel = THREE.MathUtils.lerp(state.vinylAngularVel, wantVinylSpin ? 1.55 : 0, wantVinylSpin ? 0.045 : 0.11);
  activeVinylDisc.rotation.y -= dt * state.vinylAngularVel;

  const targetYaw = wantVinylSpin ? 0.36 : 0.02;
  const yawDiff = Math.abs(tonearmYawPivot.rotation.y - targetYaw);
  tonearmLiftPivot.rotation.x = THREE.MathUtils.lerp(tonearmLiftPivot.rotation.x, yawDiff > 0.04 ? -0.14 : 0.0, 0.14);
  if (yawDiff > 0.01) tonearmYawPivot.rotation.y = THREE.MathUtils.lerp(tonearmYawPivot.rotation.y, targetYaw, 0.085);

  // 2. Physical Straight-Rail Rectangular Cassette Insertion + Door Shut + Realistic Eject
  if (cassetteAnim.active) {
    cassetteAnim.t += dt * 0.44;
    const t = Math.min(1, cassetteAnim.t);
    if (t < 0.14) { state.doorOpen = true; }
    else if (t < 0.28) { activeCassette3D.position.lerpVectors(CASSETTE_INSIDE_POS, CASSETTE_ALIGN_POS, smoothstep((t - 0.14) / 0.14)); }
    else if (t < 0.46) {
      const k = smoothstep((t - 0.28) / 0.18);
      activeCassette3D.position.lerpVectors(CASSETTE_ALIGN_POS, CASSETTE_STACK_POS, k);
      activeCassette3D.position.y += Math.sin(k * Math.PI) * 0.55;
      activeCassette3D.rotation.x = THREE.MathUtils.lerp(0, CASSETTE_STACK_ROT.x, k);
    } else if (t < 0.54) {
      if (!cassetteAnim.swapped) { cassetteAnim.swapped = true; drawCassetteLabel(cassetteAnim.track); }
    } else if (t < 0.74) {
      const k = smoothstep((t - 0.54) / 0.20);
      activeCassette3D.position.lerpVectors(CASSETTE_STACK_POS, CASSETTE_ALIGN_POS, k);
      activeCassette3D.position.y += Math.sin(k * Math.PI) * 0.65;
      activeCassette3D.rotation.x = THREE.MathUtils.lerp(CASSETTE_STACK_ROT.x, 0, k);
      activeCassette3D.rotation.y = CASSETTE_INSIDE_ROT.y;
    } else if (t < 0.88) {
      const k = smoothstep((t - 0.74) / 0.14);
      activeCassette3D.position.lerpVectors(CASSETTE_ALIGN_POS, CASSETTE_INSIDE_POS, k);
      if (!cassetteAnim.clickIn && k > 0.8) { cassetteAnim.clickIn = true; sfx.playMechanicalLatch(118); }
    } else {
      state.doorOpen = false;
      activeCassette3D.position.copy(CASSETTE_INSIDE_POS);
      if (!cassetteAnim.doorSnap) {
        cassetteAnim.doorSnap = true;
        sfx.playMechanicalLatch(190);
        if (state.pendingPlaybackTrack && state.activePlayer === 'cassette') {
          const toPlay = state.pendingPlaybackTrack;
          state.pendingPlaybackTrack = null;
          startPlayback(toPlay);
        }
      }
    }
    if (t >= 1) { cassetteAnim.active = false; state.doorOpen = false; activeCassette3D.position.copy(CASSETTE_INSIDE_POS); activeCassette3D.rotation.copy(CASSETTE_INSIDE_ROT); }
  } else {
    // Realistic ejected cassette pop-out when door is opened manually!
    const targetCassPos = state.doorOpen ? CASSETTE_EJECTED_POS : CASSETTE_INSIDE_POS;
    const targetCassRotX = state.doorOpen ? 0.24 : 0;
    activeCassette3D.position.lerp(targetCassPos, 0.14);
    activeCassette3D.rotation.x = THREE.MathUtils.lerp(activeCassette3D.rotation.x, targetCassRotX, 0.14);
    activeCassette3D.rotation.y = CASSETTE_INSIDE_ROT.y;
  }

  deckDoorPivot.rotation.x = THREE.MathUtils.lerp(deckDoorPivot.rotation.x, state.doorOpen ? 0.82 : 0.0, 0.13);
  const wantCassSpin = state.isPlaying && state.activePlayer === 'cassette' && !cassetteAnim.active && !state.doorOpen && deckDoorPivot.rotation.x < 0.08;
  state.reelAngularVel = THREE.MathUtils.lerp(state.reelAngularVel, wantCassSpin ? 3.5 : 0, 0.12);
  cassReelL.rotation.z -= dt * state.reelAngularVel;
  cassReelR.rotation.z -= dt * state.reelAngularVel;

  // Cassette bay warm backlight strictly reflects active device & playback state
  const targetBayColor = state.activePlayer !== 'cassette'
    ? BAY_COLOR_OFF
    : (wantCassSpin ? BAY_COLOR_PLAYING : BAY_COLOR_IDLE);
  bayBacklight.material.color.lerp(targetBayColor, 0.08);

  if (wantCassSpin) {
    vuNeedles3D.forEach((n, i) => {
      const b = -0.35 + (Math.sin(elapsed * 7.2 + i * 1.4) * 0.5 + 0.5) * 0.74;
      n.rotation.z = THREE.MathUtils.lerp(n.rotation.z, -b, 0.24);
    });
  } else {
    vuNeedles3D.forEach(n => { n.rotation.z = THREE.MathUtils.lerp(n.rotation.z, 0.48, 0.14); });
  }

  // 3. Soft Dust Motes Floating in Sunbeam
  const attr = dGeo.attributes.position;
  for (let i = 0; i < DUST_COUNT; i++) {
    attr.setY(i, attr.getY(i) + Math.sin(elapsed * 0.55 + dPhase[i]) * dt * 0.05);
  }
  attr.needsUpdate = true;

  // 4. Progress Bar
  let cur = 0, dur = 0;
  if (!el.localAudio.paused && el.localAudio.duration) {
    cur = el.localAudio.currentTime; dur = el.localAudio.duration;
  } else if (state.ytReady && state.ytPlayer?.getCurrentTime) {
    cur = state.ytPlayer.getCurrentTime() || 0; dur = state.ytPlayer.getDuration() || 0;
  }
  if (dur > 0) {
    state.progress = Math.min(1, cur / dur);
    el.seek.value = state.progress * 100;
    el.seek.style.setProperty('--progress', `${(state.progress * 100).toFixed(1)}%`);
    el.timeCur.textContent = formatTime(cur);
    el.timeDur.textContent = formatTime(dur);
  }

  controls.update();
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================================================
// OFFLINE-FIRST AUDIO ENGINE (Local MP3 -> ./songs/ -> YouTube -> iTunes)
// ==========================================================================
function ensureYouTubeLoaded() {
  if (state.ytReady || state.ytLoading || !navigator.onLine) return;
  state.ytLoading = true;
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(s);
}

window.onYouTubeIframeAPIReady = function () {
  state.ytPlayer = new YT.Player('yt-player', {
    height: '180', width: '320',
    videoId: TRACKS[state.currentIndex].youtubeId,
    playerVars: { autoplay: 0, controls: 0, disablekb: 1, fs: 0, modestbranding: 1, playsinline: 1, rel: 0 },
    events: {
      onReady: () => {
        state.ytReady = true;
        state.ytPlayer.setVolume(state.volume);
        if (state.pendingAutoPlay) {
          state.pendingAutoPlay = false;
          startPlayback(TRACKS[state.currentIndex]);
        }
      },
      onStateChange: (ev) => {
        if (ev.data === YT.PlayerState.PLAYING) setPlayingUI(true);
        else if (ev.data === YT.PlayerState.PAUSED) setPlayingUI(false);
        else if (ev.data === YT.PlayerState.ENDED) { setPlayingUI(false); selectTrack(state.currentIndex + 1, true); }
      },
      onError: () => {
        setPlayingUI(false);
        showToast('ارفع ملف MP3 الكامل في مجلد songs/ لتشغيل الأغنية كاملة أوفلاين ♫');
      }
    }
  });
};

async function tryPlayLocalMp3(track) {
  // 1. User-imported full file saved permanently in IndexedDB
  if (state.localTrackUrls[track.id]) {
    if (state.ytReady && state.ytPlayer?.pauseVideo) state.ytPlayer.pauseVideo();
    el.localAudio.src = state.localTrackUrls[track.id];
    el.localAudio.volume = state.volume / 100;
    await el.localAudio.play();
    setPlayingUI(true);
    return true;
  }
  // 2. Detected bundled full song in ./songs/<id>.mp3 or .m4a
  if (state.bundledSongUrls[track.id]) {
    if (state.ytReady && state.ytPlayer?.pauseVideo) state.ytPlayer.pauseVideo();
    el.localAudio.src = state.bundledSongUrls[track.id];
    el.localAudio.volume = state.volume / 100;
    await el.localAudio.play();
    setPlayingUI(true);
    return true;
  }
  // 3. Direct check for ./songs/<id>.mp3 or ./songs/<id>.m4a (100% full song + offline + background!)
  for (const ext of ['mp3', 'm4a']) {
    const candidate = `./songs/${track.id}.${ext}`;
    try {
      const res = await fetch(candidate, { method: 'HEAD' });
      if (res.ok) {
        state.bundledSongUrls[track.id] = candidate;
        state.offlineSavedIds.add(track.id);
        if (state.ytReady && state.ytPlayer?.pauseVideo) state.ytPlayer.pauseVideo();
        el.localAudio.src = candidate;
        el.localAudio.volume = state.volume / 100;
        await el.localAudio.play();
        setPlayingUI(true);
        return true;
      }
    } catch (_) { }
  }
  return false;
}

// ==========================================================================
// MEDIA SESSION API (iPhone Lock Screen & Background Audio Controls!)
// ==========================================================================
function updateMediaSession(track, playing) {
  if (!('mediaSession' in navigator) || !track) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: 'كاظم الساهر',
      album: `${track.album} (${track.year})`,
      artwork: [
        { src: './icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: './icons/icon-512.png', sizes: '512x512', type: 'image/png' }
      ]
    });
    navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
  } catch (_) { }
}

function updateMediaSessionPosition() {
  if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return;
  try {
    const dur = el.localAudio.duration;
    const cur = el.localAudio.currentTime;
    if (isFinite(dur) && dur > 0 && isFinite(cur) && cur >= 0 && cur <= dur) {
      navigator.mediaSession.setPositionState({ duration: dur, playbackRate: el.localAudio.playbackRate || 1, position: cur });
    }
  } catch (_) { }
}

function initMediaSessionHandlers() {
  if (!('mediaSession' in navigator)) return;
  const bind = (action, fn) => { try { navigator.mediaSession.setActionHandler(action, fn); } catch (_) { } };
  bind('play', () => playCurrent());
  bind('pause', () => pauseCurrent());
  bind('previoustrack', () => selectTrack(state.currentIndex - 1, true));
  bind('nexttrack', () => selectTrack(state.currentIndex + 1, true));
  bind('seekto', (details) => {
    if (details.seekTime != null && isFinite(el.localAudio.duration)) {
      el.localAudio.currentTime = Math.max(0, Math.min(el.localAudio.duration, details.seekTime));
      updateMediaSessionPosition();
    }
  });
  bind('seekbackward', (d) => {
    if (isFinite(el.localAudio.duration)) {
      el.localAudio.currentTime = Math.max(0, el.localAudio.currentTime - (d.seekOffset || 10));
      updateMediaSessionPosition();
    }
  });
  bind('seekforward', (d) => {
    if (isFinite(el.localAudio.duration)) {
      el.localAudio.currentTime = Math.min(el.localAudio.duration, el.localAudio.currentTime + (d.seekOffset || 10));
      updateMediaSessionPosition();
    }
  });
}

// Keep HTML5 <audio> alive and sync UI if iOS/Android pauses, resumes, or changes track in background/Lock Screen
el.localAudio.addEventListener('play', () => {
  setPlayingUI(true);
  updateMediaSessionPosition();
});
el.localAudio.addEventListener('pause', () => {
  if (!el.localAudio.ended) setPlayingUI(false);
});
el.localAudio.addEventListener('loadedmetadata', () => updateMediaSessionPosition());
el.localAudio.addEventListener('ended', () => {
  // Seamlessly advance to next track even while app is in background / screen is locked!
  selectTrack(state.currentIndex + 1, true);
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && el.localAudio.src) {
    // Re-sync 3D room state when returning to the app
    const playingNow = !el.localAudio.paused && !el.localAudio.ended;
    setPlayingUI(playingNow);
    updateMediaSessionPosition();
  }
});

async function startPlayback(track) {
  el.localAudio.pause();

  // 1. ALWAYS try 100% Offline Full MP3 (IndexedDB or ./songs/<id>.mp3) first!
  if (await tryPlayLocalMp3(track)) return;

  if (!navigator.onLine) {
    setPlayingUI(false);
    showToast('أنت أوفلاين — أضف ملفات MP3 الكاملة من «أغاني القيصر» أو مجلد songs/ ♫');
    return;
  }

  // 2. Full Song via YouTube (NEVER 30-second cut preview unless user explicitly fails!)
  ensureYouTubeLoaded();
  if (state.ytReady && state.ytPlayer?.loadVideoById) {
    el.dockStatus.textContent = 'جاري تشغيل الأغنية كاملة...';
    state.ytPlayer.setVolume(state.volume);
    state.ytPlayer.loadVideoById(track.youtubeId);
    state.ytPlayer.playVideo();
  } else {
    state.pendingAutoPlay = true;
    el.dockStatus.textContent = 'جاري تجهيز الأغنية كاملة...';
  }
}

async function playViaItunes(track) {
  if (!navigator.onLine) return false;
  el.dockStatus.textContent = 'جاري جلب الصوت...';
  try {
    let url = state.itunesCache[track.id];
    if (!url) {
      const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(track.itunesQuery)}&media=music&entity=song&limit=5`);
      const data = await res.json();
      const hit = (data.results || []).find(r => r.previewUrl);
      if (hit) { url = hit.previewUrl; state.itunesCache[track.id] = url; }
    }
    if (!url) { setPlayingUI(false); return false; }
    if (state.ytReady && state.ytPlayer?.pauseVideo) state.ytPlayer.pauseVideo();
    el.localAudio.src = url;
    el.localAudio.volume = state.volume / 100;
    await el.localAudio.play();
    setPlayingUI(true);
    return true;
  } catch (_) {
    setPlayingUI(false);
    return false;
  }
}

function playCurrent() {
  const track = TRACKS[state.currentIndex];
  // Realistic physical rule: if cassette door is open, close it first before playing!
  if (state.activePlayer === 'cassette' && state.doorOpen && !cassetteAnim.active) {
    sfx.playMechanicalLatch(190);
    state.doorOpen = false;
    showToast('جاري إدخال الكاسيت وإغلاق الباب... 📼');
    setTimeout(() => {
      if (!state.doorOpen && state.activePlayer === 'cassette') {
        startPlayback(track);
      }
    }, 360);
    return;
  }
  if (el.localAudio.src && el.localAudio.paused && (state.localTrackUrls[track.id] || state.bundledSongUrls[track.id])) {
    el.localAudio.play().then(() => setPlayingUI(true)).catch(() => startPlayback(track));
    return;
  }
  startPlayback(track);
}

function pauseCurrent() {
  if (state.ytReady && state.ytPlayer?.pauseVideo) { try { state.ytPlayer.pauseVideo(); } catch (_) { } }
  el.localAudio.pause();
  setPlayingUI(false);
}

// ==========================================================================
// UI SYNC & INTERACTIONS
// ==========================================================================
function formatTime(sec) {
  if (!isFinite(sec) || sec < 0) return '00:00';
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
}

let toastTimer = null;
function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2800);
}

const SVG_PLAY = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>';
const SVG_PAUSE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>';

function setPlayingUI(playing) {
  state.isPlaying = playing;
  document.body.classList.toggle('is-playing', playing);
  el.playIcon.innerHTML = playing ? SVG_PAUSE : SVG_PLAY;
  const track = TRACKS[state.currentIndex];
  const devName = state.activePlayer === 'vinyl' ? 'الأسطوانة تدور' : 'الكاسيت يدور';
  el.dockStatus.textContent = playing ? `${devName} • ${track.poet}` : `كاظم الساهر • ${track.album}`;
  sfx.updateHiss(playing && state.hissEnabled);
  updateMediaSession(track, playing);

  document.querySelectorAll('.shelf-tape').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === state.currentIndex);
    btn.classList.toggle('spinning', idx === state.currentIndex && playing);
  });
}

function updateTrackMetaUI(track) {
  el.dockSongTitle.textContent = track.title;
  el.timeCur.textContent = '00:00'; el.timeDur.textContent = '00:00';
  el.seek.value = 0; el.seek.style.setProperty('--progress', '0%');
  el.poetryQuote.style.opacity = '0';
  setTimeout(() => {
    el.poetryQuote.textContent = track.quote;
    el.poetryMeta.textContent = `كلمات: ${track.poet} — ألبوم ${track.album} (${track.year})`;
    el.trackMoodTag.textContent = track.mood;
    el.poetryQuote.style.opacity = '1';
  }, 180);
  document.querySelectorAll('.shelf-tape').forEach((btn, idx) => btn.classList.toggle('active', idx === state.currentIndex));
  document.querySelectorAll('.quick-song-chip').forEach((chip, idx) => {
    const active = idx === state.currentIndex;
    chip.classList.toggle('active', active);
    if (active) chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  });
}

function selectTrack(index, autoPlay = true) {
  state.currentIndex = (index + TRACKS.length) % TRACKS.length;
  const track = TRACKS[state.currentIndex];
  updateTrackMetaUI(track);

  // CRITICAL FOR BACKGROUND / LOCK SCREEN PLAYBACK:
  // When app is in background (document.hidden), requestAnimationFrame is paused by iOS/Android,
  // so play the next song IMMEDIATELY without waiting for 3D animations!
  if (document.hidden) {
    drawVinylLabel(track);
    drawCassetteLabel(track);
    state.pendingPlaybackTrack = null;
    if (autoPlay) startPlayback(track);
    return;
  }

  // In foreground: STOP current song immediately while physically swapping the vinyl or cassette!
  pauseCurrent();
  state.pendingPlaybackTrack = autoPlay ? track : null;

  if (state.activePlayer === 'vinyl') {
    cassetteAnim.active = false;
    triggerPhysicalVinylLoad(track);
  } else {
    vinylAnim.active = false;
    triggerPhysicalCassetteInsert(track);
  }
}

function activatePlayerMode(focusName, triggerSwap = false) {
  document.querySelectorAll('[data-focus]').forEach(b => b.classList.toggle('active', b.dataset.focus === focusName));
  state.cameraFocus = focusName;
  moveCameraTo(focusName);
  const track = TRACKS[state.currentIndex];

  if (focusName === 'vinyl') {
    const changed = state.activePlayer !== 'vinyl';
    const wasPlaying = state.isPlaying;
    state.activePlayer = 'vinyl';
    if (changed) {
      // Strictly shut down cassette deck and switch focus to turntable
      cassetteAnim.active = false;
      state.doorOpen = false;
      pauseCurrent();
      state.pendingPlaybackTrack = (wasPlaying || triggerSwap) ? track : null;
      triggerPhysicalVinylLoad(track);
      showToast('تم التركيز على الأسطوانة وإيقاف المسجّل 💿');
    } else if (triggerSwap) {
      if (state.isPlaying) pauseCurrent();
      else playCurrent();
    }
  } else if (focusName === 'cassette') {
    const changed = state.activePlayer !== 'cassette';
    const wasPlaying = state.isPlaying;
    state.activePlayer = 'cassette';
    if (changed) {
      // Strictly stop turntable and switch focus to cassette deck
      vinylAnim.active = false;
      pauseCurrent();
      state.pendingPlaybackTrack = (wasPlaying || triggerSwap) ? track : null;
      triggerPhysicalCassetteInsert(track);
      showToast('تم التركيز على مسجّل الكاسيت وإيقاف الأسطوانة 📼');
    } else if (triggerSwap) {
      if (state.isPlaying) pauseCurrent();
      else playCurrent();
    }
  }
}

function buildQuickSongStrip() {
  if (!el.quickSongStrip) return;
  el.quickSongStrip.innerHTML = '';
  TRACKS.forEach((track, idx) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `quick-song-chip${idx === state.currentIndex ? ' active' : ''}`;
    chip.style.setProperty('--chip-accent', track.accent);
    chip.innerHTML = `<span class="quick-chip-dot"></span><span>${track.title}</span>`;
    chip.addEventListener('click', () => {
      sfx.playClick(540);
      selectTrack(idx, true);
    });
    el.quickSongStrip.appendChild(chip);
  });
}

function buildPlaylist() {
  el.shelf.innerHTML = '';
  TRACKS.forEach((track, idx) => {
    const isSavedOffline = state.offlineSavedIds.has(track.id);
    const btn = document.createElement('button');
    btn.className = `shelf-tape${idx === state.currentIndex ? ' active' : ''}`;
    btn.type = 'button';
    btn.innerHTML = `
      <div class="track-swatch" style="--swatch-accent:${track.accent};"></div>
      <div class="tape-info">
        <h4>${track.title}${isSavedOffline ? '<span class="tape-offline-badge">أوفلاين ✓</span>' : ''}</h4>
        <p>${track.poet} • ${track.mood}</p>
      </div>
      <span class="tape-year">${track.year}</span>
    `;
    btn.addEventListener('click', () => { selectTrack(idx, true); el.drawer.classList.remove('open'); });
    el.shelf.appendChild(btn);
  });
  buildQuickSongStrip();
}

// ==========================================================================
// CINEMATIC SCROLL-TO-ENTER JOURNEY (NO INITIAL BUTTON!)
// ==========================================================================
function finishStoryJourney() {
  if (state.storyDone) return;
  state.storyDone = true;
  document.body.classList.remove('story-active');
  el.storyScroller?.classList.add('finished');
  controls.enabled = true;
  moveCameraTo('room');
  sfx.playGiftChime();
  state.pendingPlaybackTrack = TRACKS[state.currentIndex];
  triggerPhysicalVinylLoad(TRACKS[state.currentIndex]);
  initOneTimeInstallUI();
}

function updateStoryJourney() {
  if (state.storyDone || !el.storyScroller) return;
  const maxScroll = el.storyScroller.scrollHeight - el.storyScroller.clientHeight;
  if (maxScroll <= 0) return;

  const p = Math.max(0, Math.min(1, el.storyScroller.scrollTop / maxScroll));
  state.storyProgress = p;
  sampleStoryCamera(p);

  if (el.storyProgressFill) {
    el.storyProgressFill.style.height = `${(p * 100).toFixed(1)}%`;
  }
  if (el.storyAtmosphere) {
    el.storyAtmosphere.style.opacity = String(Math.max(0, 1 - p * 1.12));
  }

  let activeIdx = 0;
  if (p < 0.27) activeIdx = 0;
  else if (p < 0.57) activeIdx = 1;
  else if (p < 0.84) activeIdx = 2;
  else activeIdx = 3;

  el.storyStages.forEach((stage, i) => {
    stage.classList.toggle('active', i === activeIdx);
    stage.classList.toggle('passed', i < activeIdx);
  });
  el.storyDots.forEach((dot, i) => {
    dot.classList.toggle('active', i <= activeIdx);
  });

  if (p >= 0.88) {
    finishStoryJourney();
  }
}

el.storyScroller?.addEventListener('scroll', updateStoryJourney, { passive: true });
// Unlock WebAudio silently on first touch/interaction during scroll
window.addEventListener('pointerdown', () => { sfx.ensureCtx(); }, { once: true, passive: true });

// ==========================================================================
// ONE-TIME INSTALL APP (iPhone & Android PWA)
// ==========================================================================
let deferredInstallPrompt = null;

function isInstallButtonAllowed() {
  if (isStandalone) return false;
  if (localStorage.getItem('qaisar_install_done') === '1') return false;
  return true;
}

function hideInstallButtonForever() {
  localStorage.setItem('qaisar_install_done', '1');
  el.btnInstallApp?.classList.add('hidden');
}

function initOneTimeInstallUI() {
  if (!el.btnInstallApp) return;
  if (!isInstallButtonAllowed()) {
    el.btnInstallApp.classList.add('hidden');
    return;
  }
  if (isIOS || deferredInstallPrompt || isMobile) {
    el.btnInstallApp.classList.remove('hidden');
    // Auto-show the one-time install guide shortly after entering the room (first visit only!)
    if (!sessionStorage.getItem('qaisar_install_prompted')) {
      sessionStorage.setItem('qaisar_install_prompted', '1');
      setTimeout(() => {
        if (!isInstallButtonAllowed()) return;
        if (deferredInstallPrompt) {
          el.btnInstallApp.click();
        } else if (isIOS) {
          el.iosInstallModal?.classList.add('open');
          el.iosInstallModal?.setAttribute('aria-hidden', 'false');
        }
      }, 900);
    }
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (state.storyDone && isInstallButtonAllowed()) {
    el.btnInstallApp?.classList.remove('hidden');
  }
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  hideInstallButtonForever();
  showToast('تم تثبيت تطبيق غرفة القيصر بنجاح ✦ يعمل الآن أوفلاين!');
});

el.btnInstallApp?.addEventListener('click', async () => {
  sfx.playClick();
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (choice.outcome === 'accepted') {
      hideInstallButtonForever();
      showToast('جاري إضافة التطبيق إلى شاشتك الرئيسية ✦');
    }
  } else {
    // iPhone / iPad Safari native-style 2-step install sheet
    el.iosInstallModal?.classList.add('open');
    el.iosInstallModal?.setAttribute('aria-hidden', 'false');
  }
});

el.btnCloseIosModal?.addEventListener('click', () => {
  el.iosInstallModal?.classList.remove('open');
  el.iosInstallModal?.setAttribute('aria-hidden', 'true');
});

el.btnConfirmIosInstalled?.addEventListener('click', () => {
  sfx.playClick();
  hideInstallButtonForever();
  el.iosInstallModal?.classList.remove('open');
  el.iosInstallModal?.setAttribute('aria-hidden', 'true');
  showToast('ممتاز! افتح التطبيق من شاشة هاتفك ليعمل أوفلاين وفي الخلفية ✦');
});

el.btnTogglePoetry?.addEventListener('click', () => {
  sfx.playClick();
  el.poetryCard.classList.toggle('collapsed');
});

el.btnToggleFx?.addEventListener('click', (e) => {
  e.stopPropagation();
  sfx.playClick();
  const open = el.fxPopover.classList.toggle('open');
  el.btnToggleFx.classList.toggle('active', open);
  el.fxPopover.setAttribute('aria-hidden', String(!open));
});

document.addEventListener('click', (e) => {
  if (el.fxPopover?.classList.contains('open') && !el.fxPopover.contains(e.target) && !el.btnToggleFx.contains(e.target)) {
    el.fxPopover.classList.remove('open');
    el.btnToggleFx.classList.remove('active');
    el.fxPopover.setAttribute('aria-hidden', 'true');
  }
});

document.querySelectorAll('[data-focus]').forEach(btn => {
  btn.addEventListener('click', () => { sfx.playClick(); activatePlayerMode(btn.dataset.focus, false); });
});

el.btnPlay.addEventListener('click', () => { sfx.playClick(); if (state.isPlaying) pauseCurrent(); else playCurrent(); });
el.btnPrev.addEventListener('click', () => selectTrack(state.currentIndex - 1, true));
el.btnNext.addEventListener('click', () => selectTrack(state.currentIndex + 1, true));
el.btnShuffle.addEventListener('click', () => {
  let r = state.currentIndex;
  while (r === state.currentIndex && TRACKS.length > 1) r = Math.floor(Math.random() * TRACKS.length);
  selectTrack(r, true);
  showToast(`تم اختيار «${TRACKS[r].title}» عشوائياً 🎲`);
});

el.btnEjectDoor.addEventListener('click', () => {
  if (cassetteAnim.active) return;
  const opening = !state.doorOpen;
  sfx.playMechanicalLatch(opening ? 142 : 192);

  // Switch focus directly to the cassette deck so the user sees the physical eject!
  if (state.activePlayer !== 'cassette') {
    state.activePlayer = 'cassette';
    vinylAnim.active = false;
    document.querySelectorAll('[data-focus]').forEach(b => b.classList.toggle('active', b.dataset.focus === 'cassette'));
    state.cameraFocus = 'cassette';
    moveCameraTo('cassette');
  }

  state.doorOpen = opening;
  if (opening) {
    // Realistic: Ejecting the cassette ALWAYS immediately stops the song!
    state.pendingPlaybackTrack = null;
    pauseCurrent();
    showToast('تم إخراج الكاسيت وتوقف التشغيل ⏏');
  } else {
    showToast('تم إدخال الكاسيت وإغلاق الباب — اضغط تشغيل 📼');
  }
});

el.seek.addEventListener('input', (e) => {
  const pct = parseFloat(e.target.value);
  el.seek.style.setProperty('--progress', `${pct}%`);
  if (!el.localAudio.paused && el.localAudio.duration) el.localAudio.currentTime = (pct / 100) * el.localAudio.duration;
  else if (state.ytReady && state.ytPlayer?.getDuration) { const d = state.ytPlayer.getDuration() || 0; if (d > 0) state.ytPlayer.seekTo((pct / 100) * d, true); }
});

el.vol.addEventListener('input', (e) => {
  state.volume = parseInt(e.target.value, 10);
  el.volIcon.textContent = state.volume === 0 ? '🔇' : state.volume < 45 ? '🔉' : '🔊';
  if (state.ytReady && state.ytPlayer?.setVolume) state.ytPlayer.setVolume(state.volume);
  el.localAudio.volume = state.volume / 100;
});

el.rainToggle.addEventListener('click', () => {
  sfx.playClick();
  state.rainEnabled = !state.rainEnabled;
  el.rainToggle.classList.toggle('active', state.rainEnabled);
  sfx.setRain(state.rainEnabled);
  showToast(state.rainEnabled ? 'صوت المطر الخفيف يعمل الآن 🌧️' : 'تم إيقاف صوت المطر');
});

el.hissToggle.addEventListener('click', () => {
  sfx.playClick();
  state.hissEnabled = !state.hissEnabled;
  el.hissToggle.classList.toggle('active', state.hissEnabled);
  sfx.updateHiss(state.isPlaying && state.hissEnabled);
});

el.btnCopyQuote.addEventListener('click', () => {
  sfx.playClick();
  navigator.clipboard?.writeText(`${el.poetryQuote.textContent} — كاظم الساهر`).then(() => showToast('تم نسخ البيت الشعري ✦')).catch(() => { });
});

let qIdx = 0;
el.btnRandomQuote.addEventListener('click', () => {
  sfx.playClick();
  const q = EXTRA_QUOTES[qIdx % EXTRA_QUOTES.length]; qIdx++;
  el.poetryQuote.style.opacity = '0';
  setTimeout(() => { el.poetryQuote.textContent = q.text; el.poetryMeta.textContent = q.meta; el.trackMoodTag.textContent = q.mood; el.poetryQuote.style.opacity = '1'; }, 160);
});

el.btnTogglePlaylist.addEventListener('click', () => { sfx.playClick(); el.drawer.classList.toggle('open'); });
el.btnMetaOpenList?.addEventListener('click', () => { sfx.playClick(); el.drawer.classList.toggle('open'); });
el.btnClosePlaylist.addEventListener('click', () => el.drawer.classList.remove('open'));

// Permanent Offline Local MP3 File Importer (Persisted in IndexedDB!)
el.btnLoadOfflineMp3.addEventListener('click', () => el.localAudioInput.click());
el.localAudioInput.addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const targetTrack = TRACKS[(state.currentIndex + i) % TRACKS.length];
    state.localTrackUrls[targetTrack.id] = URL.createObjectURL(file);
    state.offlineSavedIds.add(targetTrack.id);
    await OfflineAudioStore.saveTrack(targetTrack.id, file, file.name);
  }
  buildPlaylist();
  updateOfflineStatusUI();
  showToast(`تم حفظ ${files.length} ملف صوتي أوفلاين للأبد على جهازك ♫`);
  el.drawer.classList.remove('open');
  selectTrack(state.currentIndex, true);
});

// Auto-discover bundled full songs in ./songs/ and cache them for 100% offline iPhone playback!
async function discoverBundledSongs() {
  let found = 0;
  await Promise.all(TRACKS.map(async (track) => {
    for (const ext of ['mp3', 'm4a']) {
      const url = `./songs/${track.id}.${ext}`;
      try {
        const res = await fetch(url, { method: 'HEAD' });
        if (res.ok) {
          state.bundledSongUrls[track.id] = url;
          state.offlineSavedIds.add(track.id);
          found++;
          break;
        }
      } catch (_) { }
    }
  }));
  if (found > 0) {
    el.btnCacheAllOffline?.classList.remove('hidden');
    buildPlaylist();
    updateOfflineStatusUI();
    // Automatically pre-cache all bundled full songs in the background for 100% offline iPhone use!
    if ('caches' in window && navigator.onLine) {
      caches.open('qaisar-songs-offline-v1').then(async (cache) => {
        const urls = Object.values(state.bundledSongUrls);
        for (const url of urls) {
          try {
            const exists = await cache.match(url, { ignoreSearch: true });
            if (!exists) {
              const res = await fetch(url);
              if (res.ok) await cache.put(url, res);
            }
          } catch (_) { }
        }
        if (el.cacheAllText) el.cacheAllText.textContent = `تم حفظ ${urls.length} أغنية كاملة أوفلاين تلقائياً ✓`;
      }).catch(() => {});
    }
  }
}

el.btnCacheAllOffline?.addEventListener('click', async () => {
  const urls = Object.values(state.bundledSongUrls);
  if (!urls.length || !('caches' in window)) return;
  sfx.playClick();
  el.btnCacheAllOffline.disabled = true;
  try {
    const cache = await caches.open('qaisar-songs-offline-v1');
    let done = 0;
    for (const url of urls) {
      el.cacheAllText.textContent = `جاري حفظ الأغاني للأوفلاين (${done + 1}/${urls.length})...`;
      const existing = await cache.match(url, { ignoreSearch: true });
      if (!existing) {
        const res = await fetch(url);
        if (res.ok) await cache.put(url, res);
      }
      done++;
    }
    el.cacheAllText.textContent = `تم حفظ ${done} أغنية كاملة أوفلاين على هاتفك ✓`;
    showToast(`تم حفظ جميع الأغاني الكاملة (${done}) للعمل بدون إنترنت ✦`);
  } catch (_) {
    el.cacheAllText.textContent = 'أعد المحاولة لحفظ الأغاني أوفلاين';
    el.btnCacheAllOffline.disabled = false;
  }
});

el.btnModeSwitch.addEventListener('click', () => {
  sfx.playClick();
  showToast('الأولوية دائماً للأغاني الكاملة الأوفلاين ثم يوتيوب كامل (بدون قص) ✦');
});

function updateOfflineStatusUI() {
  if (!el.offlineStatusText) return;
  const savedCount = state.offlineSavedIds.size;
  if (!navigator.onLine) {
    el.offlineStatusText.textContent = savedCount > 0
      ? `وضع أوفلاين • ${savedCount} أغنية كاملة جاهزة بدون نت ✦`
      : 'وضع أوفلاين • أضف ملفات MP3 الكاملة بالأسفل للتشغيل';
  } else {
    el.offlineStatusText.textContent = savedCount > 0
      ? `جاهز أوفلاين • ${savedCount} أغنية كاملة + تشغيل بالخلفية ✦`
      : 'ارفع ملفات MP3 في مجلد songs/ أو أضفها بالأسفل للأوفلاين الكامل';
  }
}

window.addEventListener('online', updateOfflineStatusUI);
window.addEventListener('offline', updateOfflineStatusUI);

window.addEventListener('keydown', (e) => {
  if (!state.storyDone) return;
  if (e.code === 'Space') { e.preventDefault(); el.btnPlay.click(); }
  else if (e.code === 'ArrowRight') el.btnPrev.click();
  else if (e.code === 'ArrowLeft') el.btnNext.click();
});

// ==========================================================================
// BOOTSTRAP
// ==========================================================================
if (state.giftTo) el.introRecipient.textContent = `إلى ${state.giftTo} ✨`;
initMediaSessionHandlers();
drawVinylLabel(TRACKS[state.currentIndex]);
drawCassetteLabel(TRACKS[state.currentIndex]);
updateTrackMetaUI(TRACKS[state.currentIndex]);
buildPlaylist();
updateOfflineStatusUI();

// Redraw 3D labels once local Arabic calligraphy fonts finish loading
if (document.fonts?.ready) {
  document.fonts.ready.then(() => {
    drawVinylLabel(TRACKS[state.currentIndex]);
    drawCassetteLabel(TRACKS[state.currentIndex]);
  });
}

// Restore permanently saved offline MP3s from IndexedDB + detect ./songs/ full MP3s
Promise.all([
  OfflineAudioStore.loadAll().then((items) => {
    items.forEach(({ id, blob }) => {
      state.localTrackUrls[id] = URL.createObjectURL(blob);
      state.offlineSavedIds.add(id);
    });
  }),
  discoverBundledSongs()
]).then(() => {
  buildPlaylist();
  updateOfflineStatusUI();
});

if (navigator.onLine) ensureYouTubeLoaded();
animate();
