// character.js - Production-Grade 3D Cel-Shaded & Woodcut-Outlined Rigged Character
const StudioCharacter = (() => {
  // สร้าง Toon Gradient Map 3 ระดับ (ไฮไลต์ -> สีจริง -> เงาคมชัด ไม่ไล่เฉดนุ่มเหมือนดินน้ำมัน)
  function createToonGradient() {
    const colors = new Uint8Array([
      135, 135, 145, 255, // เงาลึกโทนเย็น
      215, 215, 220, 255, // สีกลาง
      255, 255, 255, 255  // ไฮไลต์สว่าง
    ]);
    const grad = new THREE.DataTexture(colors, 3, 1, THREE.RGBAFormat);
    grad.minFilter = THREE.NearestFilter;
    grad.magFilter = THREE.NearestFilter;
    grad.needsUpdate = true;
    return grad;
  }

  const toonGrad = createToonGradient();

  function toonMat(hexColor) {
    return new THREE.MeshToonMaterial({
      color: hexColor,
      gradientMap: toonGrad
    });
  }

  // เส้นขอบหมึกดำ Inverted Hull (เหมือนลายเส้นวาดมือบนโต๊ะและตู้หนังสือในห้อง)
  function addInkOutline(mesh, thickness = 1.045) {
    const outMat = new THREE.MeshBasicMaterial({
      color: 0x181512,
      side: THREE.BackSide
    });
    const out = new THREE.Mesh(mesh.geometry, outMat);
    out.scale.multiplyScalar(thickness);
    mesh.add(out);
    return mesh;
  }

  // ฟังก์ชันวาดสี่เหลี่ยมมุมมนที่ปลอดภัย 100% บน iPad Safari
  function safeRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // สร้าง Texture ใบหน้าความละเอียดสูง 1024x1024 (คิ้ว ตา แววตา จมูก ปากขยับพูด)
  function createFaceSystem(isDemon = false) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;

    let state = { mood: 'neutral', mouth: 0, blink: false };

    function renderFace() {
      ctx.clearRect(0, 0, 1024, 1024);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (isDemon) {
        // ใบหน้าเงาปีศาจ (ตาเรืองแสง + รอยยิ้มเจ้าเล่ห์)
        ctx.fillStyle = '#ff3b4e';
        ctx.shadowColor = '#ff1e38';
        ctx.shadowBlur = 24;
        ctx.beginPath();
        ctx.moveTo(310, 460); ctx.lineTo(445, 505); ctx.lineTo(345, 535); ctx.closePath();
        ctx.moveTo(714, 460); ctx.lineTo(579, 505); ctx.lineTo(679, 535); ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.strokeStyle = '#ff4d5e';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(395, 625);
        ctx.quadraticCurveTo(512, 695, 635, 610);
        ctx.stroke();
        ctx.restore();
        tex.needsUpdate = true;
        return;
      }

      // บลัชแก้มนุ่มๆ
      ctx.fillStyle = 'rgba(235, 110, 105, 0.25)';
      ctx.beginPath();
      ctx.ellipse(320, 565, 42, 22, 0, 0, Math.PI * 2);
      ctx.ellipse(704, 565, 42, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // 1. คิ้วแสดงอารมณ์
      ctx.strokeStyle = '#181512';
      ctx.lineWidth = 18;
      ctx.beginPath();
      if (state.mood === 'analyze') {
        // คิ้วซ้ายเลิกขึ้น คิ้วขวาขมวดลง (ท่าจับผิดนักสืบ!)
        ctx.moveTo(325, 425); ctx.quadraticCurveTo(375, 405, 425, 425);
        ctx.moveTo(695, 420); ctx.lineTo(595, 452);
      } else if (state.mood === 'shock') {
        ctx.moveTo(320, 412); ctx.quadraticCurveTo(375, 382, 428, 412);
        ctx.moveTo(596, 412); ctx.quadraticCurveTo(649, 382, 704, 412);
      } else if (state.mood === 'happy') {
        ctx.moveTo(325, 425); ctx.quadraticCurveTo(375, 402, 425, 425);
        ctx.moveTo(599, 425); ctx.quadraticCurveTo(649, 402, 699, 425);
      } else {
        ctx.moveTo(330, 435); ctx.lineTo(422, 430);
        ctx.moveTo(602, 430); ctx.lineTo(694, 435);
      }
      ctx.stroke();

      // 2. ดวงตา + แววตา + เส้นใต้ตา
      ctx.fillStyle = '#181512';
      ctx.strokeStyle = '#181512';
      if (state.blink) {
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(335, 502); ctx.lineTo(418, 502);
        ctx.moveTo(606, 502); ctx.lineTo(689, 502);
        ctx.stroke();
      } else if (state.mood === 'happy') {
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(376, 512, 34, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(648, 512, 34, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      } else {
        const rx = state.mood === 'shock' ? 32 : 27;
        const ry = state.mood === 'analyze' ? 24 : (state.mood === 'shock' ? 36 : 31);
        ctx.beginPath();
        ctx.ellipse(376, 502, rx, ry, 0, 0, Math.PI * 2);
        ctx.ellipse(648, 502, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();

        // แววตาสีขาว 2 จุด
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(366, 490, 9, 0, Math.PI * 2);
        ctx.arc(638, 490, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(386, 510, 4.5, 0, Math.PI * 2);
        ctx.arc(658, 510, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // ขีดล่างตาตอนหรี่ตาวิเคราะห์
        if (state.mood === 'analyze') {
          ctx.strokeStyle = '#181512';
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.moveTo(605, 530); ctx.lineTo(688, 526);
          ctx.stroke();
        }
      }

      // 3. สันจมูกการ์ตูนเล็กๆ
      ctx.strokeStyle = '#b07d5b';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(512, 535);
      ctx.lineTo(504, 562);
      ctx.lineTo(516, 566);
      ctx.stroke();

      // 4. ปากขยับตามเสียงพูดและอารมณ์
      ctx.fillStyle = '#181512';
      ctx.strokeStyle = '#181512';
      ctx.lineWidth = 14;
      if (state.mouth === 0) {
        ctx.beginPath();
        if (state.mood === 'happy' || state.mood === 'analyze') {
          ctx.arc(512, 605, 38, 0.12 * Math.PI, 0.85 * Math.PI);
        } else if (state.mood === 'shock') {
          ctx.ellipse(512, 622, 22, 26, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.moveTo(476, 620);
          ctx.quadraticCurveTo(512, 626, 548, 618);
        }
        ctx.stroke();
      } else if (state.mouth === 1) {
        ctx.beginPath();
        ctx.ellipse(512, 622, 32, 20, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(512, 626, 38, 34, 0, 0, Math.PI * 2);
        ctx.fill();
        // ลิ้นสีแดงด้านใน
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(512, 642, 22, 13, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      tex.needsUpdate = true;
    }

    renderFace();

    function updateFace(mood, mouth, blink) {
      if (state.mood !== mood || state.mouth !== mouth || state.blink !== blink) {
        state = { mood, mouth, blink };
        renderFace();
      }
    }

    return { tex, updateFace };
  }

  function create(options = {}) {
    const role = options.role || 'detective'; // 'detective' | 'man' | 'woman' | 'demon'
    const isDetective = role === 'detective';
    const isWoman = role === 'woman';
    const isDemon = role === 'demon';

    const skinColor = isDemon ? 0x26090e : 0xfce0c8;
    const shirtColor = isDemon ? 0x1a0509 : (isDetective ? 0xf8fafc : (isWoman ? 0xf48fb1 : 0x6495ed));
    const pantsColor = isDemon ? 0x120306 : 0x272b36;
    const hairColor  = isDemon ? 0x3b0710 : 0x23201e;

    const root = new THREE.Group();

    // ================= 1. สะโพกและขาทั้ง 2 ข้าง (เดินก้าวขาได้จริง) =================
    const pelvisGroup = new THREE.Group();
    pelvisGroup.position.y = 0.56;
    root.add(pelvisGroup);

    const pelvisMesh = addInkOutline(
      new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.175, 0.14, 16), toonMat(pantsColor)),
      1.05
    );
    pelvisMesh.castShadow = true;
    pelvisGroup.add(pelvisMesh);

    // หัวเข็มขัดเงิน (สำหรับนักสืบ)
    if (isDetective) {
      const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.035, 16), toonMat(0x14171d));
      belt.position.y = 0.055;
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, 0.04), toonMat(0xe5a93c));
      buckle.position.set(0, 0.055, 0.16);
      pelvisGroup.add(belt, buckle);
    }

    function buildLeg(xOffset) {
      const hipPivot = new THREE.Group();
      hipPivot.position.set(xOffset, -0.04, 0);

      const thigh = addInkOutline(
        new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.054, 0.25, 12), toonMat(pantsColor)),
        1.08
      );
      thigh.position.y = -0.12;
      thigh.castShadow = true;
      hipPivot.add(thigh);

      const kneePivot = new THREE.Group();
      kneePivot.position.y = -0.24;
      hipPivot.add(kneePivot);

      const shin = addInkOutline(
        new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.045, 0.24, 12), toonMat(pantsColor)),
        1.08
      );
      shin.position.y = -0.12;
      shin.castShadow = true;
      kneePivot.add(shin);

      // รองเท้าการ์ตูนมีหัวรองเท้าโค้งมน
      const shoeGroup = new THREE.Group();
      shoeGroup.position.set(0, -0.25, 0.03);
      const shoeMain = addInkOutline(
        new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.065, 0.19), toonMat(0x1c1917)),
        1.08
      );
      shoeMain.castShadow = true;
      shoeGroup.add(shoeMain);
      kneePivot.add(shoeGroup);

      return { hipPivot, kneePivot };
    }

    const leftLeg = buildLeg(-0.088);
    const rightLeg = buildLeg(0.088);
    pelvisGroup.add(leftLeg.hipPivot, rightLeg.hipPivot);

    // ================= 2. ลำตัว เสื้อเชิ้ต ปกเสื้อ เนกไท =================
    const torsoGroup = new THREE.Group();
    torsoGroup.position.y = 0.07;
    pelvisGroup.add(torsoGroup);

    const chestMesh = addInkOutline(
      new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.175, 0.36, 16), toonMat(shirtColor)),
      1.045
    );
    chestMesh.position.y = 0.18;
    chestMesh.castShadow = true;
    chestMesh.receiveShadow = true;
    torsoGroup.add(chestMesh);

    if (isDetective) {
      // ปกเสื้อเชิ้ต 3D ซ้าย-ขวา
      const collarL = addInkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.05), toonMat(0xffffff)), 1.08);
      collarL.position.set(-0.048, 0.34, 0.125);
      collarL.rotation.set(0.2, 0.3, -0.35);

      const collarR = addInkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.05), toonMat(0xffffff)), 1.08);
      collarR.position.set(0.048, 0.34, 0.125);
      collarR.rotation.set(0.2, -0.3, 0.35);

      // ปมเนกไท + ชายเนกไท 3D
      const tieKnot = addInkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.042, 0.04), toonMat(0x181512)), 1.08);
      tieKnot.position.set(0, 0.315, 0.145);

      const tieBody = addInkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.21, 0.025), toonMat(0x181512)), 1.08);
      tieBody.position.set(0, 0.20, 0.158);
      tieBody.rotation.x = -0.07;

      torsoGroup.add(collarL, collarR, tieKnot, tieBody);
    }

    // ================= 3. ศีรษะ ทรงผมหลายแฉก หู ใบหน้าลายเส้น =================
    const neckPivot = new THREE.Group();
    neckPivot.position.y = 0.37;
    torsoGroup.add(neckPivot);

    // ศีรษะทรงวงรีสัดส่วนการ์ตูนน่ารัก (กว้างกว่าสูงเล็กน้อยตามต้นแบบ)
    const headGeo = new THREE.SphereGeometry(0.26, 28, 24);
    headGeo.scale(1.06, 0.96, 0.98);
    const headMesh = addInkOutline(new THREE.Mesh(headGeo, toonMat(skinColor)), 1.038);
    headMesh.position.y = 0.23;
    headMesh.castShadow = true;
    headMesh.receiveShadow = true;
    neckPivot.add(headMesh);

    // หู 2 ข้าง
    [-0.265, 0.265].forEach(ex => {
      const ear = addInkOutline(new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), toonMat(skinColor)), 1.08);
      ear.scale.set(0.65, 1.1, 0.8);
      ear.position.set(ex, 0.21, 0);
      neckPivot.add(ear);
    });

    // แผ่นหน้ากากโค้งรับใบหน้า (Curved Face Decal) แสดงคิ้ว ตา ปากคมกริบ
    const faceSys = createFaceSystem(isDemon);
    const faceGeo = new THREE.SphereGeometry(0.263, 24, 20, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.22, Math.PI * 0.56);
    faceGeo.scale(1.06, 0.96, 0.98);
    // หมุนให้กึ่งกลางใบหน้าหันมาทาง +Z
    faceGeo.rotateY(-Math.PI / 2);
    const faceMesh = new THREE.Mesh(
      faceGeo,
      new THREE.MeshBasicMaterial({ map: faceSys.tex, transparent: true, depthWrite: false })
    );
    faceMesh.position.y = 0.23;
    neckPivot.add(faceMesh);

    // ทรงผม 3D แยกช่อ (ไม่เป็นหมวกกันน็อก!)
    const hairGroup = new THREE.Group();
    hairGroup.position.y = 0.23;
    neckPivot.add(hairGroup);

    if (isDemon) {
      // เขาปีศาจ 2 ข้างโค้งแหลม
      [-1, 1].forEach(dir => {
        const horn = addInkOutline(new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.18, 12), toonMat(0xdc2626)), 1.07);
        horn.position.set(dir * 0.16, 0.24, 0.02);
        horn.rotation.z = -dir * 0.42;
        hairGroup.add(horn);
      });
    } else {
      // ครอบผมด้านบนและด้านหลัง
      const capGeo = new THREE.SphereGeometry(0.272, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.56);
      capGeo.scale(1.07, 0.98, 1.02);
      const hairCap = addInkOutline(new THREE.Mesh(capGeo, toonMat(hairColor)), 1.035);
      hairCap.rotation.x = -0.18;
      hairCap.castShadow = true;
      hairGroup.add(hairCap);

      // ปอยผมด้านหน้าแสกกลาง 6 ช่อซ้อนมิติ
      const bangsConfig = [
        { x: -0.16, y: 0.11, z: 0.22, rx: 0.35, rz: 0.35, sx: 0.055, sy: 0.12 },
        { x: -0.09, y: 0.13, z: 0.24, rx: 0.28, rz: 0.22, sx: 0.06,  sy: 0.13 },
        { x: -0.03, y: 0.14, z: 0.25, rx: 0.22, rz: 0.14, sx: 0.048, sy: 0.11 },
        { x:  0.04, y: 0.14, z: 0.25, rx: 0.22, rz: -0.16, sx: 0.052, sy: 0.12 },
        { x:  0.11, y: 0.13, z: 0.24, rx: 0.28, rz: -0.26, sx: 0.058, sy: 0.125 },
        { x:  0.17, y: 0.10, z: 0.21, rx: 0.35, rz: -0.38, sx: 0.052, sy: 0.115 }
      ];
      bangsConfig.forEach(b => {
        const lock = addInkOutline(new THREE.Mesh(new THREE.ConeGeometry(b.sx, b.sy, 8), toonMat(hairColor)), 1.08);
        lock.position.set(b.x, b.y, b.z);
        lock.rotation.set(Math.PI + b.rx, 0, b.rz);
        hairGroup.add(lock);
      });

      // ปอยผมชี้ด้านบน (Ahoge เอกลักษณ์นักสืบ)
      if (isDetective) {
        const ahoge = addInkOutline(new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.13, 8), toonMat(hairColor)), 1.1);
        ahoge.position.set(0.02, 0.30, -0.02);
        ahoge.rotation.set(-0.2, 0, -0.45);
        hairGroup.add(ahoge);
      }

      // ผมหางม้าด้านหลัง (กรณีตัวละครหญิง)
      if (isWoman) {
        const ponytail = addInkOutline(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 12), toonMat(hairColor)), 1.06);
        ponytail.position.set(0.08, -0.02, -0.26);
        ponytail.rotation.set(2.6, 0, -0.25);
        hairGroup.add(ponytail);
      }
    }

    // ================= 4. แขน ข้อศอก มือ และพร็อพ 3D (สมุดมัสตาร์ด + แว่นขยาย) =================
    function buildArm(side) { // side: -1 = ซ้าย (ถือสมุด), 1 = ขวา (ถือแว่นขยาย)
      const shoulderPivot = new THREE.Group();
      shoulderPivot.position.set(side * 0.175, 0.31, 0);

      const upperArm = addInkOutline(
        new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.04, 0.18, 10), toonMat(0x1c1917)),
        1.1
      );
      upperArm.position.y = -0.09;
      upperArm.castShadow = true;
      shoulderPivot.add(upperArm);

      const elbowPivot = new THREE.Group();
      elbowPivot.position.y = -0.18;
      shoulderPivot.add(elbowPivot);

      const foreArm = addInkOutline(
        new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.17, 10), toonMat(0x1c1917)),
        1.1
      );
      foreArm.position.y = -0.085;
      foreArm.castShadow = true;
      elbowPivot.add(foreArm);

      const hand = addInkOutline(
        new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), toonMat(skinColor)),
        1.08
      );
      hand.position.y = -0.18;
      elbowPivot.add(hand);

      return { shoulderPivot, elbowPivot, hand };
    }

    const leftArm = buildArm(-1);
    const rightArm = buildArm(1);
    torsoGroup.add(leftArm.shoulderPivot, rightArm.shoulderPivot);

    if (isDetective) {
      // สมุดโน้ตมัสตาร์ด 3D สันห่วงในมือซ้าย
      const nbGroup = new THREE.Group();
      nbGroup.position.set(0.02, -0.02, 0.07);
      nbGroup.rotation.set(-0.4, 0.25, 0.1);

      const nbCover = addInkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.20, 0.024), toonMat(0xe5a93c)), 1.06);
      const nbPages = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.19, 0.018), toonMat(0xfffdf7));
      nbPages.position.x = 0.006;
      nbGroup.add(nbCover, nbPages);

      for (let r = -0.07; r <= 0.07; r += 0.035) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.004, 6, 12), toonMat(0x181512));
        ring.position.set(-0.078, r, 0);
        ring.rotation.y = Math.PI / 2;
        nbGroup.add(ring);
      }
      leftArm.hand.add(nbGroup);

      // แว่นขยายทองเหลือง 3D เลนส์ใสในมือขวา
      const magGroup = new THREE.Group();
      magGroup.position.set(0, 0.02, 0.06);
      magGroup.rotation.set(0.35, 0, -0.15);

      const magHandle = addInkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.13, 10), toonMat(0x4a2e1b)), 1.12);
      magHandle.position.y = 0.04;

      const magRim = addInkOutline(new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.015, 10, 24), toonMat(0xe5a93c)), 1.08);
      magRim.position.y = 0.175;

      const magGlass = new THREE.Mesh(
        new THREE.CircleGeometry(0.074, 24),
        new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
      );
      magGlass.position.y = 0.175;

      magGroup.add(magHandle, magRim, magGlass);
      rightArm.hand.add(magGroup);

      // ตั้งท่าเริ่มต้นให้นักสืบถือสมุดและแว่นขยายอย่างเป็นธรรมชาติ
      leftArm.shoulderPivot.rotation.set(-0.45, 0, 0.22);
      leftArm.elbowPivot.rotation.set(-0.75, 0.2, 0);
      rightArm.shoulderPivot.rotation.set(-0.4, 0, -0.22);
      rightArm.elbowPivot.rotation.set(-0.65, -0.2, 0);
    } else {
      leftArm.shoulderPivot.rotation.z = 0.14;
      rightArm.shoulderPivot.rotation.z = -0.14;
    }

    // ================= 5. ระบบแอนิเมชัน 3D เต็มรูปแบบ (เดิน / ส่องแว่น / พูด / ตกใจ) =================
    function update(t, optionsAnim = {}) {
      const voice = optionsAnim.voice || 0;
      const mood = optionsAnim.mood || 'neutral';
      const action = optionsAnim.action || 'idle'; // 'idle' | 'walk' | 'analyze' | 'shock' | 'talk'

      // คำนวณปากขยับตามคลื่นเสียง + กะพริบตา
      const mouthState = voice > 0.45 ? 2 : (voice > 0.14 ? 1 : 0);
      const blinkState = (t % 3.6) > 3.46;
      faceSys.updateFace(mood, mouthState, blinkState);

      // หายใจและพยักหน้าตามจังหวะเสียงพูด
      const breath = Math.sin(t * 3.2) * 0.012;
      pelvisGroup.position.y = 0.56 + breath;
      torsoGroup.rotation.x = Math.sin(t * 2.4) * 0.025 + (voice * 0.06);
      neckPivot.rotation.x = -torsoGroup.rotation.x * 0.6 + Math.sin(t * 5.5) * (voice * 0.08);
      neckPivot.rotation.y = Math.sin(t * 1.4) * 0.06;

      // ท่าเดินก้าวขา (Walk Cycle)
      if (action === 'walk') {
        const stride = Math.sin(t * 8.5) * 0.48;
        leftLeg.hipPivot.rotation.x = stride;
        rightLeg.hipPivot.rotation.x = -stride;
        leftLeg.kneePivot.rotation.x = Math.max(0, -stride * 0.8);
        rightLeg.kneePivot.rotation.x = Math.max(0, stride * 0.8);
        pelvisGroup.position.y = 0.56 + Math.abs(Math.cos(t * 8.5)) * 0.035;
      } else {
        leftLeg.hipPivot.rotation.x *= 0.85;
        rightLeg.hipPivot.rotation.x *= 0.85;
        leftLeg.kneePivot.rotation.x *= 0.85;
        rightLeg.kneePivot.rotation.x *= 0.85;
      }

      // ท่าทางแขนตาม Action ของนักสืบ
      if (isDetective) {
        if (action === 'analyze') {
          // ยกแว่นขยายขึ้นมาส่องใกล้หน้า!
          rightArm.shoulderPivot.rotation.x += (-1.15 - rightArm.shoulderPivot.rotation.x) * 0.12;
          rightArm.elbowPivot.rotation.x += (-1.25 - rightArm.elbowPivot.rotation.x) * 0.12;
          neckPivot.rotation.z += (0.1 - neckPivot.rotation.z) * 0.1;
        } else if (action === 'shock') {
          // ผงะตกใจ กางแขนออก!
          rightArm.shoulderPivot.rotation.x += (-0.2 - rightArm.shoulderPivot.rotation.x) * 0.15;
          rightArm.shoulderPivot.rotation.z += (-0.55 - rightArm.shoulderPivot.rotation.z) * 0.15;
          leftArm.shoulderPivot.rotation.z += (0.45 - leftArm.shoulderPivot.rotation.z) * 0.15;
          neckPivot.rotation.x = -0.15;
        } else {
          // ท่ายืนเล่าเรื่องปกติ (ขยับมือตามจังหวะพูด)
          const talkWave = Math.sin(t * 6.5) * (voice * 0.18);
          rightArm.shoulderPivot.rotation.x += (-0.42 - talkWave - rightArm.shoulderPivot.rotation.x) * 0.12;
          rightArm.shoulderPivot.rotation.z += (-0.22 - rightArm.shoulderPivot.rotation.z) * 0.12;
          rightArm.elbowPivot.rotation.x += (-0.65 - rightArm.elbowPivot.rotation.x) * 0.12;
          leftArm.shoulderPivot.rotation.z += (0.22 + talkWave * 0.5 - leftArm.shoulderPivot.rotation.z) * 0.12;
          neckPivot.rotation.z += (0 - neckPivot.rotation.z) * 0.1;
        }
      }
    }

    return { mesh: root, update };
  }

  return { create };
})();
