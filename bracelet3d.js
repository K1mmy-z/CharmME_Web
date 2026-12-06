import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function initBraceletViewer() {
  const container = document.getElementById('bracelet-viewer');
  const loadingEl = document.getElementById('viewer-loading');
  const errorEl = document.getElementById('viewer-error');
  const resetBtn = document.getElementById('bracelet-reset-view');

  if (!container) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    if (loadingEl) loadingEl.hidden = true;
    if (errorEl) errorEl.hidden = false;
    return;
  }

  // ล้าง canvas เก่าเผื่อมีการเรียกซ้ำ
  container.querySelectorAll('canvas').forEach((c) => c.remove());

  const width = container.clientWidth || 420;
  const height = container.clientHeight || 360;

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // มุมกล้องมาตรฐานโชว์หน้าชาร์มเอียงสวยเหมือนภาพถ่ายเครื่องประดับ
  const DEFAULT_CAM_POS = new THREE.Vector3(0.35, 2.05, 6.2);
  const DEFAULT_TARGET = new THREE.Vector3(0, -0.15, 0);

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  camera.position.copy(DEFAULT_CAM_POS);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 3.6;
  controls.maxDistance = 10.5;
  controls.target.copy(DEFAULT_TARGET);
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.85;

  // หยุดหมุนอัตโนมัติชั่วคราวเมื่อผู้ใช้ลากหมุนเอง
  let resumeTimer = null;
  controls.addEventListener('start', () => {
    controls.autoRotate = false;
    clearTimeout(resumeTimer);
  });
  controls.addEventListener('end', () => {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      controls.autoRotate = true;
    }, 3500);
  });

  /* ============================
     1. STUDIO CHROME ENVIRONMENT MAP
     (สร้างแถบแสงขาว-ดำตัดกันเพื่อให้สแตนเลส 316L เงาเหมือนจริง)
     ============================ */
  function createJewelryEnvMap() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d');

    // พื้นหลังไล่สีซอฟต์บ็อกซ์โทนมุก-ชมพูอ่อน
    const bg = ctx.createLinearGradient(0, 0, 0, 512);
    bg.addColorStop(0.0, '#ffffff');
    bg.addColorStop(0.28, '#f4eff4');
    bg.addColorStop(0.5, '#d8d4dc');
    bg.addColorStop(0.75, '#f9eef4');
    bg.addColorStop(1.0, '#c6c0ca');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 512);

    // แถบแผ่นสะท้อนสีเข้ม (Black Flags) สร้างมิติความเงาโลหะโครเมียม
    ctx.fillStyle = '#1b1a22';
    ctx.fillRect(90, 60, 120, 390);
    ctx.fillRect(420, 40, 145, 430);
    ctx.fillRect(760, 70, 115, 370);

    // แถบเทาเข้มช่วยเกลี่ยคอนทราสต์
    ctx.fillStyle = '#53515e';
    ctx.fillRect(260, 110, 65, 290);
    ctx.fillRect(625, 95, 70, 320);

    // แถบไฟ Softbox สีขาวจ้า
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 1024, 65);
    ctx.fillRect(215, 50, 40, 410);
    ctx.fillRect(570, 40, 50, 430);
    ctx.fillRect(885, 50, 60, 410);

    // แสงสะท้อนชมพูพาสเทลจางๆ ให้เข้ากับธีมร้าน
    const pinkGlow = ctx.createLinearGradient(0, 300, 0, 512);
    pinkGlow.addColorStop(0, 'rgba(255, 179, 217, 0)');
    pinkGlow.addColorStop(1, 'rgba(255, 145, 198, 0.38)');
    ctx.fillStyle = pinkGlow;
    ctx.fillRect(0, 300, 1024, 212);

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;

    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envRT = pmrem.fromEquirectangular(tex);
    tex.dispose();
    pmrem.dispose();
    return envRT.texture;
  }

  scene.environment = createJewelryEnvMap();

  // แสงเสริมสตูดิโอ
  scene.add(new THREE.AmbientLight(0xffffff, 0.45));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(4, 7, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffd6ea, 1.4);
  rimLight.position.set(-5, 3, -5);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0xffffff, 1.2, 20);
  fillLight.position.set(0, -3, 4);
  scene.add(fillLight);

  /* ============================
     2. MATERIALS (สแตนเลส 316L + โครงด้านใน)
     ============================ */
  const steelPolishedMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4f6f9,
    metalness: 1.0,
    roughness: 0.08,
    envMapIntensity: 1.45,
    clearcoat: 0.5,
    clearcoatRoughness: 0.06,
  });

  const steelBrushedMat = new THREE.MeshStandardMaterial({
    color: 0xd9dde4,
    metalness: 0.95,
    roughness: 0.28,
    envMapIntensity: 1.1,
  });

  const hingeDarkMat = new THREE.MeshStandardMaterial({
    color: 0x3b3d45,
    metalness: 0.9,
    roughness: 0.35,
  });

  const pinkCrystalMat = new THREE.MeshPhysicalMaterial({
    color: 0xff7eb9,
    metalness: 0.15,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.6,
  });

  /* ============================
     3. ENAMEL CHARM TEXTURES (วาดลายคมชัด 512x512)
     ============================ */
  function makeCharmTexture(drawFn) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 460;
    const ctx = c.getContext('2d');
    drawFn(ctx, c.width, c.height);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return tex;
  }

  // ลาย 1: หัวใจสีชมพู + Evil Eye (ด้านซ้ายหน้า)
  const heartEyeTex = makeCharmTexture((ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f3f5f8');
    g.addColorStop(0.5, '#ffffff');
    g.addColorStop(1, '#dce0e8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // วาดหัวใจสีชมพูขอบทอง
    ctx.save();
    ctx.translate(w / 2, h / 2 + 16);
    ctx.beginPath();
    ctx.moveTo(0, 125);
    ctx.bezierCurveTo(-175, 20, -170, -145, 0, -55);
    ctx.bezierCurveTo(170, -145, 175, 20, 0, 125);
    ctx.closePath();
    const hg = ctx.createLinearGradient(0, -110, 0, 125);
    hg.addColorStop(0, '#ff8ab8');
    hg.addColorStop(1, '#e85d92');
    ctx.fillStyle = hg;
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#e7c987';
    ctx.stroke();

    // ดวงตา Evil Eye ตรงกลางหัวใจ
    ctx.beginPath();
    ctx.ellipse(0, -5, 62, 34, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#d9b56c';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -5, 26, 0, Math.PI * 2);
    ctx.fillStyle = '#2b7de9';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, -5, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#111827';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(-6, -11, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
  });

  // ลาย 2: โบว์ชมพู Coquette (ตรงกลางหน้า)
  const pinkBowTex = makeCharmTexture((ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f4f6fa');
    g.addColorStop(0.5, '#ffffff');
    g.addColorStop(1, '#dee3ec');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2 - 12);

    // หางโบว์ซ้าย-ขวา
    ctx.fillStyle = '#e84d8a';
    ctx.beginPath();
    ctx.moveTo(-12, 15);
    ctx.lineTo(-92, 145);
    ctx.lineTo(-42, 130);
    ctx.lineTo(-10, 160);
    ctx.lineTo(5, 28);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(12, 15);
    ctx.lineTo(92, 145);
    ctx.lineTo(42, 130);
    ctx.lineTo(10, 160);
    ctx.lineTo(-5, 28);
    ctx.closePath();
    ctx.fill();

    // ปีกโบว์ซ้าย-ขวา
    const bowGrad = ctx.createLinearGradient(0, -90, 0, 75);
    bowGrad.addColorStop(0, '#ff80b5');
    bowGrad.addColorStop(0.5, '#f24b8c');
    bowGrad.addColorStop(1, '#c92a6a');
    ctx.fillStyle = bowGrad;

    // ซ้าย
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.bezierCurveTo(-155, -125, -185, 65, -10, 26);
    ctx.closePath();
    ctx.fill();

    // ขวา
    ctx.beginPath();
    ctx.moveTo(10, 0);
    ctx.bezierCurveTo(155, -125, 185, 65, 10, 26);
    ctx.closePath();
    ctx.fill();

    // ไฮไลต์เงาริบบิ้น
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(-78, -8, 30, Math.PI * 0.9, Math.PI * 1.6);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(78, -8, 30, Math.PI * 1.4, Math.PI * 2.1);
    ctx.stroke();

    // ปมโบว์ตรงกลาง
    ctx.fillStyle = '#ff63a5';
    ctx.beginPath();
    ctx.roundRect(-28, -22, 56, 56, 18);
    ctx.fill();
    ctx.strokeStyle = '#ffd1e6';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.restore();
  });

  // ลาย 3: การ์ดสีพีช-ชมพู + หัวใจแดงจิ๋ว (ด้านขวาหน้า)
  const peachCardTex = makeCharmTexture((ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f9c5b8');
    g.addColorStop(1, '#f09f93');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // กรอบเส้นทองด้านใน
    ctx.strokeStyle = 'rgba(255, 240, 220, 0.75)';
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, w - 72, h - 72);

    // ตัวอักษรเอียงหวานๆ
    ctx.fillStyle = '#fff5f0';
    ctx.font = 'italic 600 66px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Charm', w / 2 - 12, h / 2 - 5);
    ctx.fillText('Me', w / 2 + 12, h / 2 + 65);

    // หัวใจแดงมุมขวาบน
    ctx.save();
    ctx.translate(w - 108, 108);
    ctx.scale(0.36, 0.36);
    ctx.beginPath();
    ctx.moveTo(0, 110);
    ctx.bezierCurveTo(-150, 20, -150, -130, 0, -45);
    ctx.bezierCurveTo(150, -130, 150, 20, 0, 110);
    ctx.fillStyle = '#e11d48';
    ctx.fill();
    ctx.restore();
  });

  // ลาย 4: ผีเสื้อพาสเทล (ขวาถัดไป)
  const butterflyTex = makeCharmTexture((ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f5f7fb');
    g.addColorStop(1, '#e1e5ee');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);

    const wingGrad = ctx.createLinearGradient(0, -130, 0, 130);
    wingGrad.addColorStop(0, '#ff85c0');
    wingGrad.addColorStop(0.55, '#ffd6ec');
    wingGrad.addColorStop(1, '#c084fc');
    ctx.fillStyle = wingGrad;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 9;

    // ปีกบนซ้าย-ขวา
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.bezierCurveTo(dir * 165, -175, dir * 210, 10, dir * 25, 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // ปีกล่าง
      ctx.beginPath();
      ctx.moveTo(0, 18);
      ctx.bezierCurveTo(dir * 155, 25, dir * 130, 165, dir * 10, 95);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // ลำตัวผีเสื้อ
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.roundRect(-12, -75, 24, 150, 12);
    ctx.fill();
    ctx.restore();
  });

  /* ============================
     4. GEOMETRY HELPERS (ข้อต่ออิตาลี + จี้ดาว 3D)
     ============================ */
  function createRoundedRectShape(w, h, r) {
    const s = new THREE.Shape();
    const hw = w / 2;
    const hh = h / 2;
    s.moveTo(-hw + r, -hh);
    s.lineTo(hw - r, -hh);
    s.quadraticCurveTo(hw, -hh, hw, -hh + r);
    s.lineTo(hw, hh - r);
    s.quadraticCurveTo(hw, hh, hw - r, hh);
    s.lineTo(-hw + r, hh);
    s.quadraticCurveTo(-hw, hh, -hw, hh - r);
    s.lineTo(-hw, -hh + r);
    s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
    return s;
  }

  // ตัวข้อต่อสแตนเลสหลัก (สัดส่วน 10mm x 9mm เหมือนกำไลอิตาลีแท้)
  const linkShape = createRoundedRectShape(0.66, 0.60, 0.055);
  const linkBodyGeo = new THREE.ExtrudeGeometry(linkShape, {
    depth: 0.11,
    bevelEnabled: true,
    bevelThickness: 0.038,
    bevelSize: 0.032,
    bevelSegments: 6,
    curveSegments: 12,
  });
  linkBodyGeo.center();

  // ขอบร่องโลหะบน-ล่าง (เอกลักษณ์ของ Italian Charm Link)
  const rimGeo = new THREE.CapsuleGeometry(0.026, 0.64, 6, 14);
  rimGeo.rotateZ(Math.PI / 2);

  // แผ่นประกบด้านหลัง (มองเห็นสวยตอนหมุน 360°)
  const backPlateGeo = new THREE.BoxGeometry(0.62, 0.50, 0.04);

  // แกนสปริงเชื่อมระหว่างข้อ
  const connectorGeo = new THREE.BoxGeometry(0.80, 0.44, 0.075);

  // แผ่นหน้าชาร์มอีนาเมล
  const enamelPlateGeo = new THREE.PlaneGeometry(0.60, 0.52);

  // สร้างจี้ดาว 3D ห้อยด้านหน้า
  function createDanglingStar() {
    const pivot = new THREE.Group();

    // ห่วงยึดติดกับข้อกำไล
    const bailRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.075, 0.02, 12, 24),
      steelPolishedMat
    );
    bailRing.position.set(0, 0, 0.03);
    pivot.add(bailRing);

    // ห่วงเชื่อมต่อแนวตั้ง
    const jumpRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.06, 0.017, 12, 24),
      steelPolishedMat
    );
    jumpRing.rotation.y = Math.PI / 2;
    jumpRing.position.set(0, -0.095, 0.045);
    pivot.add(jumpRing);

    // รูปทรงดาว 5 แฉก 3D
    const starShape = new THREE.Shape();
    const spikes = 5;
    const outerR = 0.28;
    const innerR = 0.125;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const x = Math.cos(angle) * r;
      const y = -Math.sin(angle) * r;
      if (i === 0) starShape.moveTo(x, y);
      else starShape.lineTo(x, y);
    }
    starShape.closePath();

    const starFrameGeo = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 4,
    });
    starFrameGeo.center();

    const starFrame = new THREE.Mesh(starFrameGeo, steelPolishedMat);
    starFrame.position.set(0, -0.36, 0.05);
    pivot.add(starFrame);

    // หน้าดาวสีชมพูคริสตัล
    const starGemGeo = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.025,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.01,
      bevelSegments: 3,
    });
    starGemGeo.center();
    starGemGeo.scale(0.82, 0.82, 1);

    const starGem = new THREE.Mesh(starGemGeo, pinkCrystalMat);
    starGem.position.set(0, -0.36, 0.085);
    pivot.add(starGem);

    // เม็ดเพชรจิ๋วระยิบระยับบนดาว
    const dotGeo = new THREE.SphereGeometry(0.024, 10, 10);
    const dotMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.9,
      roughness: 0.05,
      emissive: 0xffd6ea,
      emissiveIntensity: 0.35,
    });
    [
      [0, 0.14],
      [0.13, 0.04],
      [-0.13, 0.04],
      [0.08, -0.11],
      [-0.08, -0.11],
      [0, 0],
    ].forEach(([dx, dy]) => {
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.set(dx, -0.36 + dy, 0.112);
      pivot.add(dot);
    });

    return pivot;
  }

  /* ============================
     5. ASSEMBLE 18-LINK OVAL BRACELET
     ============================ */
  const braceletGroup = new THREE.Group();
  const LINK_COUNT = 18;
  const rx = 2.52;
  const rz = 1.94;

  // คำนวณระยะรอบวงรีให้เท่ากันเป๊ะทุกข้อ
  const SAMPLES = 720;
  const pts = [];
  const cumLen = [0];
  for (let i = 0; i <= SAMPLES; i++) {
    const t = Math.PI / 2 + (i / SAMPLES) * Math.PI * 2;
    const x = rx * Math.cos(t);
    const z = rz * Math.sin(t);
    pts.push({ x, z, t });
    if (i > 0) {
      const dx = x - pts[i - 1].x;
      const dz = z - pts[i - 1].z;
      cumLen.push(cumLen[i - 1] + Math.hypot(dx, dz));
    }
  }
  const totalPerimeter = cumLen[SAMPLES];

  // กำหนดลายชาร์มด้านหน้า (index 0 คือกลางหน้าหันเข้ากล้อง)
  const charmMap = {
    2: heartEyeTex,    // ซ้ายหน้า: หัวใจ Evil Eye
    0: pinkBowTex,     // กลางหน้า: โบว์ชมพู Coquette
    17: peachCardTex,  // ขวาหน้า: การ์ดพีชหัวใจแดง
    16: butterflyTex,  // ขวาถัดไป: ผีเสื้อพาสเทล
  };

  let danglingStarPivot = null;

  for (let i = 0; i < LINK_COUNT; i++) {
    const targetDist = (i / LINK_COUNT) * totalPerimeter;
    let sIdx = 0;
    while (sIdx < SAMPLES && cumLen[sIdx] < targetDist) sIdx++;

    const { x, z, t } = pts[sIdx];
    const tx = -rx * Math.sin(t);
    const tz = rz * Math.cos(t);
    const tangent = new THREE.Vector3(tx, 0, tz).normalize();
    const normalOut = new THREE.Vector3(tangent.z, 0, -tangent.x).normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const localX = new THREE.Vector3().crossVectors(up, normalOut).normalize();

    const linkGroup = new THREE.Group();
    linkGroup.position.set(x, 0, z);

    const rotMatrix = new THREE.Matrix4().makeBasis(localX, up, normalOut);
    linkGroup.quaternion.setFromRotationMatrix(rotMatrix);

    // 1. แกนเชื่อมด้านใน
    const connector = new THREE.Mesh(connectorGeo, hingeDarkMat);
    connector.position.z = -0.055;
    linkGroup.add(connector);

    // 2. ตัวข้อสแตนเลสเงา
    const body = new THREE.Mesh(linkBodyGeo, steelPolishedMat);
    linkGroup.add(body);

    // 3. ขอบร่องบน-ล่าง (สะท้อนแสงเป็นเส้นยาวรอบกำไล)
    const topRim = new THREE.Mesh(rimGeo, steelPolishedMat);
    topRim.position.set(0, 0.295, 0.068);
    linkGroup.add(topRim);

    const bottomRim = new THREE.Mesh(rimGeo, steelPolishedMat);
    bottomRim.position.set(0, -0.295, 0.068);
    linkGroup.add(bottomRim);

    // 4. แผ่นหลังด้านใน
    const backPlate = new THREE.Mesh(backPlateGeo, steelBrushedMat);
    backPlate.position.z = -0.085;
    linkGroup.add(backPlate);

    // 5. แปะแผ่นชาร์มอีนาเมลถ้ามีลาย
    if (charmMap[i]) {
      const enamelMat = new THREE.MeshPhysicalMaterial({
        map: charmMap[i],
        metalness: 0.12,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.1,
      });
      const plate = new THREE.Mesh(enamelPlateGeo, enamelMat);
      plate.position.z = 0.095;
      linkGroup.add(plate);
    }

    // 6. ข้อที่ 1 (ซ้ายกลางหน้า) ติดจี้ดาวห้อย 3D
    if (i === 1) {
      danglingStarPivot = createDanglingStar();
      danglingStarPivot.position.set(0, -0.18, 0.105);
      linkGroup.add(danglingStarPivot);
    }

    braceletGroup.add(linkGroup);
  }

  // เอียงมุมกำไลให้สวยเหมือนถ่ายสตูดิโอ
  braceletGroup.rotation.x = 0.26;
  braceletGroup.rotation.z = -0.18;
  braceletGroup.position.y = 0.15;
  scene.add(braceletGroup);

  /* ============================
     6. SOFT STUDIO CONTACT SHADOW
     ============================ */
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 512;
  shadowCanvas.height = 512;
  const sCtx = shadowCanvas.getContext('2d');
  const sGrad = sCtx.createRadialGradient(256, 256, 40, 256, 256, 240);
  sGrad.addColorStop(0, 'rgba(194, 24, 91, 0.14)');
  sGrad.addColorStop(0.55, 'rgba(150, 90, 120, 0.07)');
  sGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  sCtx.fillStyle = sGrad;
  sCtx.fillRect(0, 0, 512, 512);

  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 5.2),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(shadowCanvas),
      transparent: true,
      depthWrite: false,
    })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, -1.35, 0);
  scene.add(shadowPlane);

  /* ============================
     7. RESET VIEW & RESIZE
     ============================ */
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      camera.position.copy(DEFAULT_CAM_POS);
      controls.target.copy(DEFAULT_TARGET);
      controls.update();
      controls.autoRotate = true;
    });
  }

  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w > 0 && h > 0) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
  });
  resizeObserver.observe(container);

  /* ============================
     8. ANIMATION LOOP
     ============================ */
  const clock = new THREE.Clock();
  let firstFrame = true;

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // ลอยเบาๆ เพิ่มมิติแบบพรีเมียม
    braceletGroup.position.y = 0.15 + Math.sin(t * 1.6) * 0.06;

    // จี้ดาว 3D แกว่งเบาๆ อย่างเป็นธรรมชาติ
    if (danglingStarPivot) {
      danglingStarPivot.rotation.z = Math.sin(t * 2.2) * 0.08 + 0.15;
      danglingStarPivot.rotation.x = Math.cos(t * 1.8) * 0.05;
    }

    controls.update();
    renderer.render(scene, camera);

    if (firstFrame) {
      firstFrame = false;
      if (loadingEl) loadingEl.style.display = 'none';
    }
  }

  animate();
}

initBraceletViewer();