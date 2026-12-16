// ===================== 作品データ =====================
//  title : 作品名（右上と詳細画面に出る）
//  desc  : 紹介文（詳細画面に出る。2〜3行くらい）
//  url   : 「見に行く」の行き先
//  model : 3Dアイコン（.glb）のファイル名。あればこれを使う。アニメーションが入っていれば常に再生する
//  rot   : 3Dアイコンの向き [上下, 左右]（ラジアン）。書かなければ正面（+Z）を向いたまま
//  size  : アイコンの大きさの倍率。形が細くて小さく見えるときに大きくする。書かなければ 1
//  autoSpin : true なら一覧に出たときから詳細画面と同じ速度で回り続ける
//  icon  : 平面アイコン（画像）のファイル名。model がないときに立方体の面に貼る
//          model も icon もないときは、番号入りの仮の立方体になる
//  bg    : 詳細画面の背景の4隅の色 ['左上', '右上', '左下', '右下']。書かなければ DETAIL_BG の色
const ASSET_DIR = '../assets/works/';     // model / icon を置くフォルダ（works/index.html から見た場所）
const WORKS = [
  { title: 'ごはんたのしい', desc: '駅前などでよく見かける怪しげな東南アジア料理店を巡り、その感想をまとめたLPです。', url: '#', model: 'thai_elephant.glb', rot: [0.15, 0.9], size: 1.35, icon: '' },
  { title: '作品02', desc: 'ここに作品の紹介文が入ります。どんな作品で、何を担当したかを2〜3行でまとめます。', url: '#', model: '', icon: '' },
  { title: '作品03', desc: 'ここに作品の紹介文が入ります。どんな作品で、何を担当したかを2〜3行でまとめます。', url: '#', model: '', icon: '' },
  { title: '作品04', desc: 'ここに作品の紹介文が入ります。どんな作品で、何を担当したかを2〜3行でまとめます。', url: '#', model: '', icon: '' },
  { title: '前職', desc: '前職で制作したページの一部です。デザインコーディングからSEO対策など一貫して担当いたしました。', url: 'https://karaokekan.jp/campaign/detail/1447', model: 'ps-memory-card.glb', rot: [1.28, -0.18], size: 0.75, autoSpin: true, icon: '' },
];

// ===================== 調整用の値 =====================
const COLS = 5;                 // PCの列数（参照元と同じ5列）
const COLS_SP = 3;              // SP（幅640px以下）の列数
const SP_GRID_WIDTH = 0.82;     // SPの一覧が画面の横幅に占める割合
const ROWS_VISIBLE = 4;         // 一度に見える行数。これより行が多いと、▲▼が出てスクロールする
const GAP_X = 1.4;             // アイコンの横の間隔
const GAP_Y = 1.35;             // アイコンの縦の間隔
const TILT = 0.6;               // グリッドの床の傾き（ラジアン）。大きいほど上の行が奥へ遠ざかって小さくなる
const ICON_SIZE = 1;            // アイコンの大きさ（どのアイコンも一番長い辺をこの長さにそろえる）
const CUBE_TILT = [0.38, -0.62]; // 立方体アイコンの傾き [上下, 左右]。3つの面が見える角度
const POP_STAGGER = 0.08;       // 登場のとき、アイコンが1つ出るごとの間隔（秒）
const LIGHT_POWER = 1;          // 選択中のライトの強さ（0で消える）
const GLOW_SIZE = 2.0;          // 下の光の大きさ（アイコン何個ぶんか）
const GLOW_SOFT = 4.0;          // 光の消え方。小さいほど外までふんわり広がり、大きいほど中心に集まる
const GLOW_GRAIN = 0.06;         // ざらつきの強さ（0でなし）
const DETAIL_SPIN = 0.9;        // 詳細画面と autoSpin の回転速度（ラジアン/秒。6.28で1秒に1周）
const DIM = 0.18;               // 詳細画面で、選んでいないアイコンをどこまで薄くするか（0で消える、1でそのまま）
const GRID_BG = ['#787878', '#26261a', '#474747', '#12120c'];   // 一覧の背景 [左上, 右上, 左下, 右下]（参照画像の4隅から拾った色）
const DETAIL_BG = ['#680708', '#005500', '#06005c', '#434146']; // 左上・右上・左下・右下 // 詳細画面の背景（作品ごとに bg で変えられる）
const RENDER_WIDTH = 640;       // 3Dを描く横の解像度（px）。小さいほど昔のゲームのようににじむ。0で画面どおりくっきり
const SP_RENDER_SCALE = 0.55;    // SPの3D描画倍率。0.5で1画素が画面上の約2pxに広がる
const AMBIENT = 3.2;            // 全体を照らす光の強さ。大きいほど陰影が弱く、のっぺり明るくなる
const SIDE_LIGHT = 0.5;         // 斜め上からの光の強さ。大きいほど陰影がはっきりする
const ENV_POWER = 1;            // 3Dアイコン（.glb）に映り込む景色の明るさ。金属が暗いときは上げる

// 音（HOMEで SOUND ON にしているときだけ鳴る）
const POP_PITCH = 523.25;       // 「ポッ」の高さ（Hz）。523.25＝ド（参照元と同じ高さ）
const POP_VOLUME = 0.1;         // 「ポッ」の音量
const FAN_VOLUME = 0.12;        // 「ファン」の音量（閉じる音はこの4割）
// =====================================================

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mqSP = window.matchMedia('(max-width: 640px)'); // works.css の切り替え幅と合わせる
const SPEED = reduceMotion ? 0.4 : 1;                  // 演出の長さの倍率
const TAU = Math.PI * 2;
const N = WORKS.length;
const BLACK = ['#000', '#000', '#000', '#000'];

const $ = (sel) => document.querySelector(sel);
const canvas = $('#scene');
const headEl = $('.head');
const guideEl = $('.guide');
const selTitle = $('#sel-title');
const loadingEl = $('#loading');
const arrowUp = $('#arrow-up');
const arrowDown = $('#arrow-down');
const detailEl = $('#detail');
const detailTitle = $('#detail-title');
const detailDesc = $('#detail-desc');
const goLink = $('#detail-go');
const okBtn = $('#btn-ok');
const backBtn = $('#btn-back');

// GSAPが読み込めなかったときは、アニメーションなしで値だけ切り替える（HOMEと同じしくみ）
const TWEEN_KEYS = ['duration', 'ease', 'delay', 'overwrite', 'onComplete'];
function to(target, vars) {
  if (window.gsap) return window.gsap.to(target, { ...vars, duration: (vars.duration ?? 0.5) * SPEED, delay: (vars.delay ?? 0) * SPEED });
  const v = { ...vars };
  TWEEN_KEYS.forEach((k) => delete v[k]);
  Object.assign(target, v);
  if (vars.onComplete) vars.onComplete();
  return null;
}
function fade(el, on, delay = 0) {
  if (window.gsap) window.gsap.to(el, { opacity: on ? 1 : 0, duration: 0.3 * SPEED, delay: delay * SPEED, overwrite: 'auto' });
  else el.style.opacity = on ? '1' : '0';
}
const wait = (sec) => new Promise((r) => setTimeout(r, sec * 1000 * SPEED));

// ===================== 音（Web Audioで合成。音声ファイルなし） =====================
// HOMEの SOUND ON / OFF は sessionStorage に残してあり、ONのときだけ鳴らす
const sound = (() => {
  let ctx = null, out = null, armed = false;
  const wanted = () => { try { return sessionStorage.getItem('omori-sound') === 'on'; } catch (err) { return false; } };

  function init() {
    if (ctx || !wanted()) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    out = ctx.createGain();
    out.connect(ctx.destination);
    armed = ctx.state === 'running'; // HOMEで操作していれば、そのまま鳴らせるブラウザもある（Chromeなど）
  }
  // ブラウザは、このページでクリックかキー操作があるまで音を止めておくことがある。最初の操作で鳴らせる状態にする
  function unlock() {
    init();
    if (!ctx) return;
    armed = true;
    if (ctx.state !== 'running') ctx.resume();
  }
  init();
  window.addEventListener('pointerdown', unlock, { capture: true });
  window.addEventListener('keydown', unlock, { capture: true });
  const ready = () => ctx && armed && wanted();

  // サイン波の音を1つ鳴らす。points は [何秒後, 音量] の並びで、その順に音量が変わって消えていく
  function partial(freq, points, t, dest, detune = 0) {
    const o = ctx.createOscillator();
    o.frequency.value = freq;
    o.detune.value = detune;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    points.forEach(([sec, vol]) => g.gain.exponentialRampToValueAtTime(Math.max(vol, 0.0001), t + sec));
    o.connect(g).connect(dest);
    o.start(t);
    o.stop(t + points[points.length - 1][0] + 0.05);
  }

  return {
    // ポッ（カーソル移動）：高さの変わらない「ド」が一瞬強く鳴り、小さな余韻が残る。
    // 7倍の高さ（約3.7kHz）の音を出だしだけ重ねて、鈴のようなキラッとした感じを出す
    pop() {
      if (!ready()) return;
      const t = ctx.currentTime;
      const v = POP_VOLUME;
      partial(POP_PITCH, [[0.004, v], [0.085, v * 0.85], [0.1, v * 0.06], [0.9, 0.0001]], t, out);   // 0.1秒しっかり鳴って、すっと引く
      partial(POP_PITCH * 7, [[0.002, v * 0.35], [0.03, v * 0.25], [0.045, v * 0.01], [0.5, 0.0001]], t, out);
    },
    // ファン（詳細を開く・閉じる）：4度ずつ重ねた、浮遊感のある和音。音の高さは動かさない。
    // 開く＝ラ♭・レ♭・ソ♭あたりで長く、閉じる＝ファ・シ♭・ミ♭あたりで短く（参照元の音から測った高さ）
    fan(open) {
      if (!ready()) return;
      const t = ctx.currentTime;
      const chord = open
        ? [[415.3, 0.45], [553.7, 1], [730, 0.4], [364, 0.1]]   // [高さHz, 強さ]
        : [[174.6, 1], [230, 0.8], [310, 0.65]];
      const sparkle = open                          // 出だしだけ鳴る高い音（明るさ） [高さHz, 強さ]
        ? [[1210, 0.08], [1238, 0.08], [1423, 0.08], [2340, 0.08]]
        : [[985, 0.04], [1750, 0.03], [2050, 0.03], [2400, 0.08]];
      const len = open ? 1.5 : 0.75;                 // 消えるまでの秒数
      const hold = open ? 0.35 : 0.3;                // 強く鳴っている長さ
      const vol = FAN_VOLUME * (open ? 1 : 0.4);     // 閉じる音は、開く音より小さい

      // 1秒に20回ほど音量を揺らして、「ファン」という震えを出す
      const bus = ctx.createGain();
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 20;
      const depth = ctx.createGain();
      depth.gain.value = 0.3;
      lfo.connect(depth).connect(bus.gain);
      bus.connect(out);
      lfo.start(t);
      lfo.stop(t + len + 0.1);

      chord.forEach(([f, a]) => {
        // 少しだけ高さをずらした2本を重ねて、ゆっくりうなる揺らぎを出す
        [-6, 6].forEach((cents) => partial(f, [[0.04, (vol * a) / 2], [hold, vol * a * 0.18], [len, 0.0001]], t, bus, cents));
      });
      sparkle.forEach(([f, a]) => partial(f, [[0.03, vol * a], [hold, 0.0001]], t, bus));
    },
  };
})();

// HOMEへ戻る。HOMEから来たときは「ブラウザの戻る」と同じ動きにして、履歴を増やさない
const HOME_URL = new URL('../', location.href);
function goHome() {
  let fromHome = false;
  try {
    const ref = new URL(document.referrer);
    fromHome = ref.origin === location.origin && ref.pathname.replace(/index\.html$/, '') === HOME_URL.pathname;
  } catch (err) { /* 直接開いたときは referrer が空 */ }
  if (fromHome && history.length > 1) history.back();
  else location.href = HOME_URL.href;
}

// 作品一覧（ふだんは見えない。Tabキーや読み上げで作品を選べるようにする）
const links = WORKS.map((w) => {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.href = w.url || '#';
  a.textContent = w.title;
  li.append(a);
  $('#work-list').append(li);
  return a;
});
$('#count').textContent = `${N} WORKS`;

let mode = 'boot'; // boot → intro → grid ⇄ (opening → detail → closing)。HOMEへ戻るときは leaving
let sel = 0;
let leaveAfterClose = false;

// ===================== 3D（Three.js / WebGL） =====================
async function createView() {
  const THREE = await import('three');
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200); // 画角を広めにして、奥の行ほど小さく見えるようにする

  // 金属は周りの景色を映して色が出るので、映り込み用に「明るい部屋」の景色を1枚作っておく。
  // scene.environment にすると立方体まで明るくなるため、3Dアイコン（.glb）の素材にだけ使う
  const envMap = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;

  // ---- 背景：画面いっぱいの板に、4隅の色をなめらかにつないで塗る（PS2の背景と同じしくみ） ----
  const bgU = { tl: { value: new THREE.Color(0, 0, 0) }, tr: { value: new THREE.Color(0, 0, 0) }, bl: { value: new THREE.Color(0, 0, 0) }, br: { value: new THREE.Color(0, 0, 0) } };
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: bgU,
    depthTest: false,
    depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `
      uniform vec3 tl; uniform vec3 tr; uniform vec3 bl; uniform vec3 br;
      varying vec2 vUv;
      void main() {
        vec3 c = mix(mix(bl, br, vUv.x), mix(tl, tr, vUv.x), vUv.y);
        // ごく小さなノイズを混ぜて、グラデーションの縞（バンディング）を目立たなくする
        c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  bg.frustumCulled = false;
  bg.renderOrder = -1;
  scene.add(bg);
  // 色を4隅それぞれ、なめらかに変える（colors は ['左上', '右上', '左下', '右下']）
  function paintBg(colors, duration) {
    ['tl', 'tr', 'bl', 'br'].forEach((k, n) => {
      const c = new THREE.Color().setStyle(colors[n], THREE.LinearSRGBColorSpace); // 書いた色の値をそのまま使う
      if (window.gsap) window.gsap.killTweensOf(bgU[k].value);
      if (duration > 0) to(bgU[k].value, { r: c.r, g: c.g, b: c.b, duration, ease: 'power1.inOut' });
      else bgU[k].value.copy(c);
    });
  }

  // ---- 光：全体を照らす光と、選択中のアイコンだけを照らすライト ----
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8880, AMBIENT));
  const sun = new THREE.DirectionalLight(0xffffff, SIDE_LIGHT);
  sun.position.set(-2, 4, 6);
  scene.add(sun);
  const lamp = new THREE.PointLight(0xffffff, 0, 3.4, 1);
  scene.add(lamp);

  // 選択中のアイコンの後ろに灯る光。
  // 中心から外へガウス曲線でなめらかに消し、1ピクセルごとに動く粒（ざらつき）を混ぜる
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0 },
        uTime: { value: 0 },
        uSoft: { value: GLOW_SOFT },
        uGrain: { value: GLOW_GRAIN },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          // 板がいつもカメラの方を向くようにする（Spriteと同じ動き）
          vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          mv.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        uniform float uTime;
        uniform float uSoft;
        uniform float uGrain;
        varying vec2 vUv;

        // 座標から0〜1の乱数を作る
        float hash(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        void main() {
          vec2 p = vUv * 2.0 - 1.0;                  // 板の中心が0、端が1
          float r = length(p);
          // ガウス曲線で消えていく光。端（r=1）では必ず0にして、板の四角い縁を出さない
          float a = exp(-r * r * uSoft) * (1.0 - smoothstep(0.6, 1.0, r));
          // ざらつき：ピクセルごとの乱数を1秒に24回入れ替える
          float tick = mod(floor(uTime * 24.0), 64.0);
          float n = hash(gl_FragCoord.xy + tick * vec2(37.0, 17.0)) - 0.5;
          // 明るいところほど粒を強く。1/255ぶんの揺らぎでグラデーションの縞も消す
          a = max(a + n * (a * uGrain + 1.0 / 255.0), 0.0);
          gl_FragColor = vec4(1.0, 0.98, 0.94, a * uOpacity);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  scene.add(glow);

  // ---- アイコン ----
  // 仮の立方体に番号を描くので、先にフォントを読み込んでおく（1.5秒待っても来なければそのまま進む）
  if (document.fonts) await Promise.race([document.fonts.load('800 48px "M PLUS Rounded 1c"'), wait(1.5)]).catch(() => {});

  const gltfLoader = new GLTFLoader();
  const texLoader = new THREE.TextureLoader();
  const hitGeo = new THREE.BoxGeometry(1.25, 1.25, 1.25);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false }); // クリック判定用の見えない箱

  // どのアイコンも、中心を原点に合わせ、一番長い辺を ICON_SIZE にそろえる
  function fit(obj) {
    const holder = new THREE.Group();
    holder.add(obj);
    obj.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(obj);
    if (box.isEmpty()) return holder;
    const size = box.getSize(new THREE.Vector3());
    obj.position.sub(box.getCenter(new THREE.Vector3()));
    holder.scale.setScalar(ICON_SIZE / Math.max(size.x, size.y, size.z, 1e-6));
    return holder;
  }

  // 仮のアイコン：色付きの面に番号
  function placeholderTexture(i) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const hue = (i * 47 + 200) % 360;
    g.fillStyle = `hsl(${hue}, 50%, 42%)`;
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = `hsl(${hue}, 65%, 72%)`;
    g.lineWidth = 12;
    g.strokeRect(16, 16, 224, 224);
    g.fillStyle = '#fff';
    g.font = '800 96px "M PLUS Rounded 1c", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(String(i + 1).padStart(2, '0'), 128, 134);
    return new THREE.CanvasTexture(c);
  }

  // 3Dアイコンがない作品：平面アイコン（なければ仮の絵）を6面に貼った立方体
  async function makeCube(w, i) {
    let map = null;
    if (w.icon) {
      try { map = await texLoader.loadAsync(ASSET_DIR + w.icon); }
      catch (err) { console.warn(`平面アイコンを読み込めませんでした: ${w.icon}`, err); }
    }
    if (!map) map = placeholderTexture(i);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const cube = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ map, roughness: 0.6, metalness: 0 }));
    cube.rotation.set(CUBE_TILT[0], CUBE_TILT[1], 0);
    return cube;
  }

  async function loadIcon(it) {
    const { w } = it;
    let obj = null;
    if (w.model) {
      try {
        const gltf = await gltfLoader.loadAsync(ASSET_DIR + w.model);
        obj = gltf.scene;
        if (w.rot) obj.rotation.set(w.rot[0], w.rot[1], 0);
        // 映り込みを設定する（ないと金属が真っ黒に見える）
        obj.traverse((o) => {
          if (!o.isMesh) return;
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
            m.envMap = envMap;
            m.envMapIntensity = ENV_POWER;
          });
        });
        // glbに入っている動きは、すべてくり返し再生する（毎フレーム mixer.update で進める）
        if (gltf.animations.length) {
          it.mixer = new THREE.AnimationMixer(obj);
          gltf.animations.forEach((clip) => it.mixer.clipAction(clip).play());
        }
      } catch (err) {
        console.warn(`3Dアイコンを読み込めませんでした: ${w.model}`, err);
      }
    }
    if (!obj) obj = await makeCube(w, it.i);
    const holder = fit(obj);
    holder.scale.multiplyScalar(w.size || 1);
    // 詳細画面でほかのアイコンを薄くするため、素材を半透明にできる設定にしておく
    holder.traverse((o) => {
      if (!o.isMesh) return;
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
        m.transparent = true;
        it.mats.push([m, m.opacity]);
      });
    });
    it.spin.add(holder);
  }

  //  root : 置き場所と大きさ（一覧 ⇄ 詳細で動く） / spin : アイコンの回転
  const items = WORKS.map((w, i) => {
    const root = new THREE.Group();
    const spin = new THREE.Group();
    const hit = new THREE.Mesh(hitGeo, hitMat);
    root.add(spin, hit);
    root.visible = false;
    scene.add(root);
    const it = { w, i, root, spin, hit, mats: [], mixer: null, pop: 0, vis: 1, visTarget: 1, dim: -1 };
    it.loaded = loadIcon(it).catch((err) => console.warn(err));
    return it;
  });

  // ---- 配置 ----
  const L = { cols: COLS, rows: ROWS_VISIBLE, sp: false, detail: new THREE.Vector3(), detailScale: 2 };
  const S = { scroll: 0, target: 0 }; // スクロール位置（行単位）。target は行き先
  const D = { t: 0, spin: 0 };        // 詳細画面への移り具合（0 = 一覧、1 = 詳細）と回転の角度
  const G = { on: 0, flash: 1 };      // 選択中のライトの点き具合
  let W = 1, H = 1;
  const v3 = new THREE.Vector3();

  // i番目のアイコンの、一覧での位置。上の行ほど奥（zがマイナス）へ下がる
  function slot(i, out) {
    const c = i % L.cols;
    const r = Math.floor(i / L.cols);
    const ly = ((L.rows - 1) / 2 - (r - S.scroll)) * GAP_Y;
    return out.set((c - (L.cols - 1) / 2) * GAP_X, ly * Math.cos(TILT), -ly * Math.sin(TILT));
  }
  function toScreen(x, y, z) {
    v3.set(x, y, z).project(camera);
    return [((v3.x + 1) / 2) * W, ((1 - v3.y) / 2) * H];
  }

  // 画面の大きさに合わせて、カメラの距離・▲▼の位置・詳細画面でのアイコンの置き場所を決める
  function layout() {
    W = canvas.clientWidth || window.innerWidth;
    H = canvas.clientHeight || window.innerHeight;
    L.sp = mqSP.matches;
    // SPでも、幅1280pxのPCを横640pxで描いたときと同じ粒の大きさにそろえる
    const renderWidth = L.sp ? Math.min(RENDER_WIDTH, W * SP_RENDER_SCALE) : RENDER_WIDTH;
    renderer.setPixelRatio(renderWidth > 0 ? Math.min(renderWidth / W, 2) : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    const aspect = W / H;
    L.cols = L.sp ? COLS_SP : COLS;
    L.rows = Math.min(ROWS_VISIBLE, Math.ceil(N / L.cols)); // 行が少ないときは、ある行だけで画面の中央にそろえる

    // グリッドが画面の横（PC 60% / SP_GRID_WIDTH）・縦（PC 64% / SP 56%）に収まる距離までカメラを引く
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const gridW = (L.cols - 1) * GAP_X + ICON_SIZE * 1.4;
    const gridH = ((L.rows - 1) * GAP_Y + ICON_SIZE * 1.4) * Math.cos(TILT);
    const camZ = Math.max(gridW / 2 / ((L.sp ? SP_GRID_WIDTH : 0.6) * tan * aspect), gridH / 2 / ((L.sp ? 0.56 : 0.64) * tan));
    camera.aspect = aspect;
    camera.position.set(0, 0, camZ);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    // 詳細画面：PCは左寄せ、SPは上寄せ。カメラに少し近づけて大きく見せる
    const dist = camZ * 0.7;
    const hh = dist * tan;
    const hw = hh * aspect;
    if (L.sp) {
      // 縦が短い端末ではアイコンをもう少し上に寄せて説明文の場所を確保する
      L.detail.set(0, hh * (H < 680 ? 0.38 : 0.3), camZ - dist);
      L.detailScale = Math.min(hh * 0.5, hw * 0.82) / ICON_SIZE;
    } else {
      L.detail.set(-hw * 0.46, 0, camZ - dist);
      L.detailScale = Math.min(hh * 0.72, hw * 0.55) / ICON_SIZE;
    }
    // SP：詳細画面の文字をアイコンのすぐ下から始めるため、アイコンの下の端の位置（px）をCSSに渡す
    const iconBottom = toScreen(L.detail.x, L.detail.y - (ICON_SIZE * L.detailScale) / 2, L.detail.z)[1];
    detailEl.style.setProperty('--icon-bottom', `${Math.round(iconBottom)}px`);

    // ▲▼は一番上の行の上、一番下の行の下。Loading... はグリッドの中央
    const edge = ((L.rows - 1) / 2 + 0.72) * GAP_Y;
    const [ux, uy] = toScreen(0, edge * Math.cos(TILT), -edge * Math.sin(TILT));
    const [dx, dy] = toScreen(0, -edge * Math.cos(TILT), edge * Math.sin(TILT));
    arrowUp.style.transform = `translate(${ux - 9}px, ${uy - 11}px)`;
    arrowDown.style.transform = `translate(${dx - 9}px, ${dy}px)`;
    loadingEl.style.top = `${toScreen(0, 0, 0)[1]}px`;

    ensureVisible(true);
  }

  // 選択中の行が見える範囲に入るようにスクロールし、範囲外の行のアイコンをしまう
  function ensureVisible(instant = false) {
    const rowsAll = Math.ceil(N / L.cols);
    const r = Math.floor(sel / L.cols);
    let top = S.target;
    if (r < top) top = r;
    else if (r >= top + L.rows) top = r - L.rows + 1;
    top = Math.max(0, Math.min(top, rowsAll - L.rows));
    const changed = top !== S.target;
    S.target = top;
    if (instant) {
      if (window.gsap) window.gsap.killTweensOf(S);
      S.scroll = top;
    } else if (changed) {
      to(S, { scroll: top, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
    }
    items.forEach((it) => {
      const row = Math.floor(it.i / L.cols);
      const v = row >= top && row < top + L.rows ? 1 : 0;
      if (v === it.visTarget && !instant) return;
      it.visTarget = v;
      if (instant) {
        if (window.gsap) window.gsap.killTweensOf(it, 'vis');
        it.vis = v;
        return;
      }
      // 新しく見える行は、左から順にポンと出す（参照元のスクロールと同じ）
      to(it, { vis: v, duration: v ? 0.35 : 0.22, ease: v ? 'back.out(2)' : 'power2.in', delay: v ? 0.12 + (it.i % L.cols) * 0.06 : 0, overwrite: 'auto' });
    });
    updateArrows();
  }

  function updateArrows() {
    const show = mode === 'grid' || mode === 'intro';
    arrowUp.classList.toggle('is-on', show && S.target > 0);
    arrowDown.classList.toggle('is-on', show && S.target + L.rows < Math.ceil(N / L.cols));
  }

  // 画面上の位置にあるアイコンの番号（なければ -1）
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function pick(x, y) {
    ndc.set((x / W) * 2 - 1, -(y / H) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const targets = items.filter((it) => it.root.visible && it.vis > 0.5).map((it) => it.hit);
    const hit = ray.intersectObjects(targets, false)[0];
    return hit ? items.findIndex((it) => it.hit === hit.object) : -1;
  }

  // ---- 毎フレームの描画 ----
  const pos = new THREE.Vector3();
  const lampAt = new THREE.Vector3();
  let last = performance.now();
  let t = 0;
  function frame(now) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
    last = now;
    t += dt;
    if (mode === 'opening' || mode === 'detail') D.spin += dt * DETAIL_SPIN * D.t;

    for (const it of items) {
      slot(it.i, pos);
      let s = it.pop * it.vis;
      const inDetail = it.i === sel && D.t > 0;
      if (inDetail) {
        // 選んだアイコンは、一覧の位置から詳細画面の位置へ移りながら大きくなる
        pos.lerp(L.detail, D.t);
        s *= 1 + (L.detailScale - 1) * D.t;
      }
      it.root.position.copy(pos);
      it.root.scale.setScalar(Math.max(s, 1e-4));
      it.root.visible = s > 0.002;
      // 常時回転する作品は、詳細を開閉しても同じ角度から回し続ける
      if (it.w.autoSpin && !reduceMotion) {
        if (it.root.visible) it.spin.rotation.y += dt * DETAIL_SPIN;
      } else {
        it.spin.rotation.y = inDetail ? D.spin : 0;
      }
      const dim = it.i === sel ? 1 : 1 - (1 - DIM) * D.t;
      if (dim !== it.dim) {
        it.dim = dim;
        it.mats.forEach(([m, base]) => { m.opacity = base * dim; });
      }
      if (it.mixer) it.mixer.update(dt); // アニメーションは全部のアイコンで常に動かす
    }

    // ライトは選択中のアイコンへすっと移る
    const cur = items[sel].root;
    lampAt.lerp(cur.position, 1 - Math.exp(-dt * 22));
    const power = LIGHT_POWER * G.on * G.flash * (1 - D.t) * (1 + 0.05 * Math.sin(t * 3.2));
    glow.position.set(lampAt.x, lampAt.y - 0.24 * ICON_SIZE, lampAt.z - 0.5 * ICON_SIZE);
    glow.scale.setScalar(ICON_SIZE * GLOW_SIZE * Math.min(1, items[sel].pop));
    glow.material.uniforms.uOpacity.value = Math.min(1, 0.85 * power);
    glow.material.uniforms.uTime.value = t;
    lamp.position.set(lampAt.x, lampAt.y + 0.35 * ICON_SIZE, lampAt.z + 1.0 * ICON_SIZE);
    lamp.intensity = 7 * power;

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  layout();
  window.addEventListener('resize', layout);
  mqSP.addEventListener('change', layout);
  requestAnimationFrame(frame);

  return {
    canvas, items, pick, ensureVisible, updateArrows, layout,
    get cols() { return L.cols; },

    // 登場：背景が明るくなり、Loading... の間にアイコンが左上から1つずつ出る
    async intro() {
      mode = 'intro';
      items.forEach((it) => { it.pop = 0; });
      D.t = 0;
      D.spin = 0;
      G.on = 0;
      detailEl.hidden = true;
      headEl.style.opacity = '0';
      guideEl.style.opacity = '0';
      selTitle.textContent = WORKS[sel].title;
      paintBg(BLACK, 0);
      paintBg(GRID_BG, 0.9);
      fade(headEl, true, 0.3);
      fade(guideEl, true, 0.3);
      ensureVisible(true);
      loadingEl.classList.add('is-on');
      await wait(0.35);
      for (const it of items.filter((x) => x.visTarget === 1)) {
        await Promise.race([it.loaded, wait(4)]); // 読み込みに時間がかかっても4秒で次へ
        if (mode !== 'intro') return;
        to(it, { pop: 1, duration: 0.4, ease: 'back.out(2.2)' });
        if (it.i === sel) to(G, { on: 1, duration: 0.5 });
        await wait(POP_STAGGER);
      }
      if (mode !== 'intro') return;
      items.forEach((it) => { if (it.visTarget === 0) it.pop = 1; }); // 見えていない行は、スクロールで出すときにポンと出る
      loadingEl.classList.remove('is-on');
      to(G, { on: 1, duration: 0.3 });
      mode = 'grid';
      updateArrows();
    },

    // 選択中のライトを一瞬弱めてから戻す（カーソルが移ったことがわかるように）
    flash() {
      G.flash = 0.45;
      to(G, { flash: 1, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
    },

    // 決定：背景が作品の色に変わり、アイコンが左へ移って大きくなり、右に詳細が出る
    open(done) {
      const w = WORKS[sel];
      paintBg(w.bg || DETAIL_BG, 0.7);
      to(D, { t: 1, duration: 0.8, ease: 'power3.inOut', overwrite: 'auto', onComplete: done });
    },

    // 戻る：逆の動きで一覧へ。回転はちょうど正面を向くところで止める
    close(done) {
      paintBg(GRID_BG, 0.6);
      to(D, { t: 0, spin: Math.ceil(D.spin / TAU) * TAU, duration: 0.7, ease: 'power3.inOut', overwrite: 'auto', onComplete: () => { D.spin = 0; done(); } });
    },

    // HOMEへ：アイコンを引っ込めて、背景を黒に戻す
    leave() {
      to(G, { on: 0, duration: 0.2, overwrite: 'auto' });
      items.filter((it) => it.root.visible).forEach((it, k) => {
        to(it, { pop: 0, duration: 0.25, ease: 'back.in(2)', delay: k * 0.02, overwrite: 'auto' });
      });
      paintBg(BLACK, 0.6);
    },
  };
}

// ===================== 操作 =====================
let view = null;

function select(i, opts = {}) {
  if (!view || mode !== 'grid' || i < 0 || i >= N) return;
  if (i !== sel) {
    sel = i;
    selTitle.textContent = WORKS[i].title;
    view.ensureVisible();
    view.flash();
    sound.pop();
  }
  if (opts.focus) links[i].focus({ preventScroll: true });
}

// 行単位で上下に動く（↑↓キー・スワイプ・ホイール）
function moveRows(n) {
  select(Math.max(0, Math.min(N - 1, sel + n * view.cols)), { focus: true });
}

function open(fromPointer = false) {
  if (mode !== 'grid') return;
  mode = 'opening';
  const w = WORKS[sel];
  detailTitle.textContent = w.title;
  detailDesc.textContent = w.desc;
  goLink.href = w.url || '#';
  sound.fan(true);
  detailEl.classList.add('is-transitioning');
  view.open(() => {
    if (mode !== 'opening') return;
    mode = 'detail';
    detailEl.classList.remove('is-transitioning');
  });
  view.updateArrows();
  fade(headEl, false);
  detailEl.hidden = false;
  detailEl.scrollTop = 0;
  detailEl.style.opacity = '0';
  fade(detailEl, true, 0.45);
  // タップ時は詳細全体にフォーカスし、Tabでリンクへ進めるようにする。
  const focusTarget = fromPointer ? detailEl : goLink;
  focusTarget.focus({ preventScroll: true });
}

function close(fromPointer) {
  if (mode !== 'detail' && mode !== 'opening') return;
  mode = 'closing';
  sound.fan(false);
  detailEl.classList.add('is-transitioning');
  fade(detailEl, false);
  fade(headEl, true, 0.35);
  setTimeout(() => { if (mode !== 'detail' && mode !== 'opening') detailEl.hidden = true; }, 300 * SPEED);
  if (!fromPointer) links[sel].focus({ preventScroll: true });
  view.close(() => {
    mode = 'grid';
    if (leaveAfterClose) {
      leaveAfterClose = false;
      leave();
    } else {
      view.updateArrows();
    }
  });
}

function leave() {
  if (mode !== 'grid' && mode !== 'intro') return;
  mode = 'leaving';
  sound.fan(false);
  loadingEl.classList.remove('is-on');
  view.updateArrows();
  view.leave();
  fade(headEl, false);
  fade(guideEl, false);
  setTimeout(goHome, 650 * SPEED);
}

// ○ 決定
function ok(e) {
  if (mode === 'grid') open(e.detail > 0);
  else if (mode === 'detail' || mode === 'opening') goLink.click();
}
// × 戻る：詳細画面なら一覧へ、一覧ならHOMEへ
function back(fromPointer = false) {
  if (!view) { goHome(); return; }
  if (mode === 'detail' || mode === 'opening') close(fromPointer);
  // 一覧のボタンが先に表示されるため、閉じ終わるまで次のBackを1回分だけ保留する。
  else if (mode === 'closing') leaveAfterClose = true;
  else leave();
}

okBtn.addEventListener('click', ok);
backBtn.addEventListener('click', (e) => back(e.detail > 0));

function bindInput() {
  const { canvas: cv } = view;

  // マウス：乗せると選択、選択中のアイコンをクリックで決定
  cv.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || mode !== 'grid') return;
    const i = view.pick(e.clientX, e.clientY);
    cv.style.cursor = i >= 0 ? 'pointer' : '';
    if (i >= 0) select(i);
  });

  // タップ：1回目で選択、選択中をもう一度タップで決定。縦にスワイプすると行が動く
  let press = null;
  // アイコンの操作はpointerupで完結する。タップ後の疑似クリックとズームをcanvas内だけで抑える。
  cv.addEventListener('touchend', (e) => {
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  cv.addEventListener('pointerdown', (e) => { if (e.isPrimary) press = { x: e.clientX, y: e.clientY }; });
  cv.addEventListener('pointercancel', () => { press = null; });
  cv.addEventListener('pointerup', (e) => {
    if (!press || !e.isPrimary) return;
    const dx = e.clientX - press.x;
    const dy = e.clientY - press.y;
    press = null;
    if (mode !== 'grid') return;
    if (Math.abs(dy) > 30 && Math.abs(dy) > Math.abs(dx)) {
      moveRows(-Math.sign(dy) * Math.max(1, Math.round(Math.abs(dy) / 80)));
      return;
    }
    if (Math.hypot(dx, dy) > 10) return;
    const i = view.pick(e.clientX, e.clientY);
    if (i < 0) return;
    if (i === sel) open(true);
    else select(i);
  });

  // マウスホイール：1行ずつ動く
  let wheelLock = 0;
  cv.addEventListener('wheel', (e) => {
    if (mode !== 'grid' || Math.abs(e.deltaY) < 4) return;
    e.preventDefault();
    if (performance.now() < wheelLock) return;
    wheelLock = performance.now() + 160;
    moveRows(Math.sign(e.deltaY));
  }, { passive: false });

  // 見えない作品一覧：Tabで移ると選択、Enterで決定
  links.forEach((a, i) => {
    a.addEventListener('focus', () => select(i));
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (mode !== 'grid') return;
      select(i);
      open(e.detail > 0);
    });
  });

  // キーボード：矢印で選択、Enter / Space / O で決定、Esc / Backspace / X で戻る
  document.addEventListener('keydown', (e) => {
    const k = e.key;
    const onControl = e.target instanceof HTMLAnchorElement || e.target instanceof HTMLButtonElement;
    const decideKey = k === 'o' || k === 'O' || ((k === 'Enter' || k === ' ') && !onControl);
    if (k === 'Escape' || k === 'Backspace' || k === 'x' || k === 'X') { e.preventDefault(); back(); return; }
    if (mode === 'grid') {
      if (k === 'ArrowRight') { e.preventDefault(); select(Math.min(N - 1, sel + 1), { focus: true }); }
      else if (k === 'ArrowLeft') { e.preventDefault(); select(Math.max(0, sel - 1), { focus: true }); }
      else if (k === 'ArrowDown') { e.preventDefault(); moveRows(1); }
      else if (k === 'ArrowUp') { e.preventDefault(); moveRows(-1); }
      else if (decideKey) { e.preventDefault(); open(); }
    } else if ((mode === 'detail' || mode === 'opening') && decideKey) {
      e.preventDefault();
      goLink.click();
    }
  });
}

// ===================== 起動 =====================
try {
  view = await createView();
} catch (err) {
  console.warn('3Dを表示できませんでした', err);
}
if (view) {
  bindInput();
  view.intro();
} else {
  // WebGLが使えない環境：作品一覧をそのまま表示して、リンクで各作品へ
  document.documentElement.classList.add('no-webgl');
  canvas.hidden = true;
}

// HOMEへ戻ったあと「ブラウザの進む」で戻ってきたとき、引っ込めたアイコンをもう一度出す
window.addEventListener('pageshow', (e) => {
  if (e.persisted && view && mode === 'leaving') view.intro();
});
