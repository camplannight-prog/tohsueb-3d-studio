// character.js - Full Acting 3D Cel-Shaded Character (Sit, Laugh, Gesture, Recoil, Walk, Analyze)
const StudioCharacter = (() => {
  function createToonGradient() {
    const colors = new Uint8Array([
      135, 135, 145, 255,
      215, 215, 220, 255,
      255, 255, 255, 255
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
        ctx.fillStyle = '#ff3b4e';
        ctx.shadowColor = '#ff1e38';
        ctx.shadowBlur = 24;
        ctx.beginPath();
        ctx.moveTo(310, 480); ctx.lineTo(445, 525); ctx.lineTo(345, 555); ctx.closePath();
        ctx.moveTo(714, 480); ctx.lineTo(579, 525); ctx.lineTo(679, 555); ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.strokeStyle = '#ff4d5e';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(395, 645);
        ctx.quadraticCurveTo(512, 715, 635, 630);
        ctx.stroke();
        ctx.restore();
        tex.needsUpdate = true;
        return;
      }

      // บลัชแก้ม (เข้มขึ้นตอนเขิน/หัวเราะ)
      const blushAlpha = (state.mood === 'blush' || state.mood === 'happy') ? 0.45 : 0.25;
      ctx.fillStyle = `rgba(244, 90, 95, ${blushAlpha})`;
      ctx.beginPath();
      ctx.ellipse(315, 595, 48, 24, 0, 0, Math.PI * 2);
      ctx.ellipse(709, 595, 48, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      // 1. คิ้วแสดงอารมณ์
      ctx.strokeStyle = '#181512';
      ctx.lineWidth = 20;
      ctx.beginPath();
      if (state.mood === 'analyze') {
        ctx.moveTo(320, 455); ctx.quadraticCurveTo(375, 430, 425, 455);
        ctx.moveTo(698, 448); ctx.lineTo(595, 482);
      } else if (state.mood === 'shock') {
        ctx.moveTo(320, 438); ctx.quadraticCurveTo(375, 405, 428, 438);
        ctx.moveTo(596, 438); ctx.quadraticCurveTo(649, 405, 704, 438);
      } else if (state.mood === 'happy' || state.mood === 'blush') {
        ctx.moveTo(325, 455); ctx.quadraticCurveTo(375, 430, 425, 455);
        ctx.moveTo(599, 455); ctx.quadraticCurveTo(649, 430, 699, 455);
      } else {
        ctx.moveTo(328, 465); ctx.lineTo(422, 460);
        ctx.moveTo(602, 460); ctx.lineTo(696, 465);
      }
      ctx.stroke();

      // 2. ดวงตา + แววตา
      ctx.fillStyle = '#181512';
      ctx.strokeStyle = '#181512';
      if (state.blink) {
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(332, 535); ctx.lineTo(418, 535);
        ctx.moveTo(606, 535); ctx.lineTo(692, 535);
        ctx.stroke();
      } else if (state.mood === 'happy' || state.mood === 'blush') {
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(375, 545, 36, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(649, 545, 36, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      } else {
        const rx = state.mood === 'shock' ? 34 : 29;
        const ry = state.mood === 'analyze' ? 26 : (state.mood === 'shock' ? 38 : 33);
        ctx.beginPath();
        ctx.ellipse(375, 535, rx, ry, 0, 0, Math.PI * 2);
        ctx.ellipse(649, 535, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(365, 522, 10, 0, Math.PI * 2);
        ctx.arc(639, 522, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(386, 544, 5, 0, Math.PI * 2);
        ctx.arc(660, 544, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. สันจมูกการ์ตูน
      ctx.strokeStyle = '#a87554';
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(512, 568);
      ctx.lineTo(503, 598);
      ctx.lineTo(517, 602);
      ctx.stroke();

      // 4. ปากขยับตามเสียงพูดและอารมณ์
      ctx.fillStyle = '#181512';
      ctx.strokeStyle = '#181512';
      ctx.lineWidth = 16;
      if (state.mouth === 0) {
        ctx.beginPath();
        if (state.mood === 'happy' || state.mood === 'analyze' || state.mood === 'blush') {
          ctx.arc(512, 642, 42, 0.1 * Math.PI, 0.9 * Math.PI);
        } else if (state.mood === 'shock') {
          ctx.ellipse(512, 662, 26, 32, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.moveTo(474, 658);
          ctx.quadraticCurveTo(512, 665, 550, 656);
        }
        ctx.stroke();
      } else if (state.mouth === 1) {
        ctx.beginPath();
        ctx.ellipse(512, 660, 34, 22, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(512, 664, 42, 38, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(512, 682, 24, 14, 0, 0, Math.PI * 2);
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
    const role = options.role || 'detective';
    const isDetective = role === 'detective';
    const isWoman = role === 'woman';
    const isDemon = role === 'demon';

    const skinColor = isDemon ? 0x26090e : 0xfce0c8;
    const shirtColor = isDemon ? 0x1a0509 : (isDetective ? 0xf8fafc : (isWoman ? 0xf48fb1 : 0x5c8df6));
    const pantsColor = isDemon ? 0x120306 : 0x272b36;
    const hairColor  = isDemon ? 0x3b0710 : 0x23201e;

    const root = new THREE.Group();

    // 1. สะโพกและขาทั้ง 2 ข้าง
    const pelvisGroup = new THREE.Group();
    pelvisGroup.position.y = 0.56;
    root.add(pelvisGroup);

    const pelvisMesh = addInkOutline(
      new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.175, 0.14, 16), toonMat(pantsColor)),
      1.05
    );
    pelvisMesh.castShadow = true;
    pelvisGroup.add(pelvisMesh);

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

    // 2. ลำตัว เสื้อเชิ้ต ปกเสื้อ เนกไท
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
      const collarL = addInkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.05), toonMat(0xffffff)), 1.08);
      collarL.position.set(-0.048, 0.34, 0.125);
      collarL.rotation.set(0.2, 0.3, -0.35);

      const collarR = addInkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.05), toonMat(0xffffff)), 1.08);
      collarR.position.set(0.048, 0.34, 0.125);
      collarR.rotation.set(0.2, -0.3, 0.35);

      const tieKnot = addInkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.042, 0.04), toonMat(0x181512)), 1.08);
      tieKnot.position.set(0, 0.315, 0.145);

      const tieBody = addInkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.21, 0.025), toonMat(0x181512)), 1.08);
      tieBody.position.set(0, 0.20, 0.158);
      tieBody.rotation.x = -0.07;

      torsoGroup.add(collarL, collarR, tieKnot, tieBody);
    }

    // 3. ศีรษะ ทรงผม และใบหน้าลายเส้น
    const neckPivot = new THREE.Group();
    neckPivot.position.y = 0.37;
    torsoGroup.add(neckPivot);

    const headGeo = new THREE.SphereGeometry(0.26, 28, 24);
    headGeo.scale(1.06, 0.96, 0.98);
    const headMesh = addInkOutline(new THREE.Mesh(headGeo, toonMat(skinColor)), 1.038);
    headMesh.position.y = 0.23;
    headMesh.castShadow = true;
    headMesh.receiveShadow = true;
    neckPivot.add(headMesh);

    [-0.265, 0.265].forEach(ex => {
      const ear = addInkOutline(new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), toonMat(skinColor)), 1.08);
      ear.scale.set(0.65, 1.1, 0.8);
      ear.position.set(ex, 0.21, 0);
      neckPivot.add(ear);
    });

    const faceSys = createFaceSystem(isDemon);
    const faceGeo = new THREE.SphereGeometry(0.264, 24, 20, -Math.PI * 0.38, Math.PI * 0.76, Math.PI * 0.22, Math.PI * 0.58);
    faceGeo.scale(1.06, 0.96, 0.98);
    faceGeo.rotateY(Math.PI / 2);
    const faceMesh = new THREE.Mesh(
      faceGeo,
      new THREE.MeshBasicMaterial({ map: faceSys.tex, transparent: true, depthWrite: false })
    );
    faceMesh.position.y = 0.23;
    neckPivot.add(faceMesh);

    const hairGroup = new THREE.Group();
    hairGroup.position.y = 0.23;
    neckPivot.add(hairGroup);

    if (isDemon) {
      [-1, 1].forEach(dir => {
        const horn = addInkOutline(new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.18, 12), toonMat(0xdc2626)), 1.07);
        horn.position.set(dir * 0.16, 0.24, 0.02);
        horn.rotation.z = -dir * 0.42;
        hairGroup.add(horn);
      });
    } else {
      const capGeo = new THREE.SphereGeometry(0.273, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.52);
      capGeo.scale(1.07, 0.98, 1.02);
      const hairCap = addInkOutline(new THREE.Mesh(capGeo, toonMat(hairColor)), 1.035);
      hairCap.rotation.x = -0.22;
      hairCap.castShadow = true;
      hairGroup.add(hairCap);

      const fringeL = addInkOutline(new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), toonMat(hairColor)), 1.05);
      fringeL.scale.set(1.25, 0.55, 0.65);
      fringeL.position.set(-0.095, 0.135, 0.225);
      fringeL.rotation.set(0.25, -0.25, 0.28);

      const fringeR = addInkOutline(new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), toonMat(hairColor)), 1.05);
      fringeR.scale.set(1.25, 0.55, 0.65);
      fringeR.position.set(0.095, 0.135, 0.225);
      fringeR.rotation.set(0.25, 0.25, -0.28);

      hairGroup.add(fringeL, fringeR);

      if (isDetective) {
        const ahoge = addInkOutline(new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 10), toonMat(hairColor)), 1.1);
        ahoge.position.set(0.02, 0.29, -0.02);
        ahoge.rotation.set(-0.2, 0, -0.45);
        hairGroup.add(ahoge);
      }

      if (isWoman) {
        const ponytail = addInkOutline(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 12), toonMat(hairColor)), 1.06);
        ponytail.position.set(0.08, -0.02, -0.26);
        ponytail.rotation.set(2.6, 0, -0.25);
        hairGroup.add(ponytail);
      }
    }

    // 4. แขน ข้อศอก มือ และพร็อพ 3D
    function buildArm(side) {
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
    }

    // 5. ระบบแอคติ้ง 3D เต็มรูปแบบ (Sit, Laugh, Gesture, Recoil, Walk, Analyze, Shock)
    function update(t, optionsAnim = {}) {
      const voice = optionsAnim.voice || 0;
      const mood = optionsAnim.mood || 'neutral';
      const action = optionsAnim.action || 'idle';
      const isSitting = !!optionsAnim.sit;

      const mouthState = voice > 0.45 ? 2 : (voice > 0.14 ? 1 : 0);
      const blinkState = (t % 3.6) > 3.46;
      faceSys.updateFace(mood, mouthState, blinkState);

      const breath = Math.sin(t * 3.2) * 0.012;
      const baseHipY = isSitting ? 0.46 : 0.56;
      pelvisGroup.position.y = baseHipY + breath;

      // ท่านั่งเก้าอี้คาเฟ่ vs ท่ายืน/เดิน
      if (isSitting) {
        leftLeg.hipPivot.rotation.x = -Math.PI * 0.48;
        rightLeg.hipPivot.rotation.x = -Math.PI * 0.48;
        leftLeg.kneePivot.rotation.x = Math.PI * 0.48;
        rightLeg.kneePivot.rotation.x = Math.PI * 0.48;
      } else if (action === 'walk') {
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

      // การขยับลำตัวและศีรษะตามแอคติ้ง
      if (action === 'laugh') {
        // หัวเราะตัวโยกไปมาอย่างสนุกสนาน
        const laughBob = Math.abs(Math.sin(t * 14)) * 0.08;
        torsoGroup.rotation.x = -0.12 - laughBob;
        neckPivot.rotation.x = -0.15 - laughBob;
        neckPivot.rotation.z = Math.sin(t * 7) * 0.08;
      } else if (action === 'recoil') {
        // ผงะถอยหลังตัวสั่นกลัว!
        torsoGroup.rotation.x = -0.22;
        neckPivot.rotation.x = -0.12;
        neckPivot.rotation.z = Math.sin(t * 32) * 0.06;
      } else if (action === 'gesture') {
        // เอนตัวไปข้างหน้าคุยออกรสออกชาติ
        torsoGroup.rotation.x = 0.14 + Math.sin(t * 5) * 0.04;
        neckPivot.rotation.x = -0.1 + Math.sin(t * 6) * 0.06;
        neckPivot.rotation.y = Math.sin(t * 3) * 0.12;
      } else {
        torsoGroup.rotation.x = Math.sin(t * 2.4) * 0.025 + (voice * 0.06);
        neckPivot.rotation.x = -torsoGroup.rotation.x * 0.6 + Math.sin(t * 5.5) * (voice * 0.08);
        neckPivot.rotation.y = Math.sin(t * 1.4) * 0.06;
      }

      // การขยับแขนตามบทบาทและ Action
      if (isDetective) {
        if (action === 'analyze') {
          rightArm.shoulderPivot.rotation.x += (-1.15 - rightArm.shoulderPivot.rotation.x) * 0.12;
          rightArm.elbowPivot.rotation.x += (-1.25 - rightArm.elbowPivot.rotation.x) * 0.12;
          neckPivot.rotation.z += (0.1 - neckPivot.rotation.z) * 0.1;
        } else if (action === 'shock') {
          rightArm.shoulderPivot.rotation.x += (-0.2 - rightArm.shoulderPivot.rotation.x) * 0.15;
          rightArm.shoulderPivot.rotation.z += (-0.55 - rightArm.shoulderPivot.rotation.z) * 0.15;
          leftArm.shoulderPivot.rotation.z += (0.45 - leftArm.shoulderPivot.rotation.z) * 0.15;
        } else {
          const talkWave = Math.sin(t * 6.5) * (voice * 0.18);
          rightArm.shoulderPivot.rotation.x += (-0.42 - talkWave - rightArm.shoulderPivot.rotation.x) * 0.12;
          rightArm.shoulderPivot.rotation.z += (-0.22 - rightArm.shoulderPivot.rotation.z) * 0.12;
          rightArm.elbowPivot.rotation.x += (-0.65 - rightArm.elbowPivot.rotation.x) * 0.12;
          leftArm.shoulderPivot.rotation.z += (0.22 + talkWave * 0.5 - leftArm.shoulderPivot.rotation.z) * 0.12;
          neckPivot.rotation.z += (0 - neckPivot.rotation.z) * 0.1;
        }
      } else {
        // แอคติ้งแขนสำหรับคู่เดตชาย-หญิง และปีศาจ
        if (action === 'gesture') {
          // ยกมือประกอบการเล่าเรื่องตลกบนโต๊ะคาเฟ่
          rightArm.shoulderPivot.rotation.x = -0.85 + Math.sin(t * 9) * 0.28;
          rightArm.elbowPivot.rotation.x = -0.75;
          leftArm.shoulderPivot.rotation.x = -0.65 + Math.cos(t * 8) * 0.25;
          leftArm.elbowPivot.rotation.x = -0.75;
        } else if (action === 'laugh') {
          // ยกมือป้องปากหัวเราะ
          rightArm.shoulderPivot.rotation.x = -1.1;
          rightArm.elbowPivot.rotation.x = -1.2;
          leftArm.shoulderPivot.rotation.x = -0.35;
        } else if (action === 'recoil' || action === 'shock') {
          // ยกมือตกใจ
          rightArm.shoulderPivot.rotation.x = -0.7;
          rightArm.shoulderPivot.rotation.z = -0.45;
          leftArm.shoulderPivot.rotation.x = -0.7;
          leftArm.shoulderPivot.rotation.z = 0.45;
        } else if (isDemon) {
          // ปีศาจกางกรงเล็บโอบเหยื่อ
          rightArm.shoulderPivot.rotation.x = -0.95 + Math.sin(t * 3) * 0.08;
          rightArm.shoulderPivot.rotation.z = -0.35;
          leftArm.shoulderPivot.rotation.x = -0.95 + Math.cos(t * 3) * 0.08;
          leftArm.shoulderPivot.rotation.z = 0.35;
        } else if (isSitting) {
          // วางมือบนโต๊ะคาเฟ่
          rightArm.shoulderPivot.rotation.x = -0.55;
          rightArm.elbowPivot.rotation.x = -0.6;
          leftArm.shoulderPivot.rotation.x = -0.55;
          leftArm.elbowPivot.rotation.x = -0.6;
        } else {
          leftArm.shoulderPivot.rotation.z = 0.14;
          rightArm.shoulderPivot.rotation.z = -0.14;
        }
      }
    }

    return { mesh: root, update };
  }

  return { create };
})();
