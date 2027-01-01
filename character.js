// character.js - Stylized 3D Toon Character with Outlines, Brows, Articulated Arms & Mitten Hands
const StudioCharacter = (() => {
  // ฟังก์ชันเพิ่มเส้นขอบสีดำ (Toon Outline) รอบชิ้นส่วน 3D
  function addOutline(mesh, thickness = 1.045, color = 0x16181d) {
    const outlineMat = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
    const outlineMesh = new THREE.Mesh(mesh.geometry, outlineMat);
    outlineMesh.scale.multiplyScalar(thickness);
    mesh.add(outlineMesh);
    return mesh;
  }

  function create(options = {}) {
    const root = new THREE.Group();

    const skinMat = new THREE.MeshToonMaterial({ color: 0xfad7bd });
    const hairMat = new THREE.MeshToonMaterial({ color: 0x1c2026 });
    const shirtTex = StudioTextures.createFabricTexture(
      options.shirtColor || '#ffffff',
      options.shirtLine || 'rgba(0,0,0,0.06)'
    );
    const shirtMat = new THREE.MeshToonMaterial({ map: shirtTex });
    const darkMat = new THREE.MeshToonMaterial({ color: 0x181b20 });
    const mustardMat = new THREE.MeshToonMaterial({ color: 0xE5A93C });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xf5b942, metalness: 0.85, roughness: 0.25 });

    // 1. ลำตัวทรงป้อมน่ารัก (มีเส้นขอบดำ)
    const torsoGeo = new THREE.CylinderGeometry(0.28, 0.36, 0.92, 24);
    const torso = addOutline(new THREE.Mesh(torsoGeo, shirtMat), 1.04);
    torso.position.y = 1.08;
    torso.castShadow = true;
    root.add(torso);

    // ปกเสื้อเชิ้ต + เนกไทดำ (เฉพาะตัวละครนักสืบเอกลักษณ์ของนาย)
    if (options.isDetective) {
      const collarL = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.16, 4), shirtMat);
      collarL.position.set(-0.08, 1.5, 0.26);
      collarL.rotation.set(0.3, 0, 0.5);
      const collarR = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.16, 4), shirtMat);
      collarR.position.set(0.08, 1.5, 0.26);
      collarR.rotation.set(0.3, 0, -0.5);

      const tie = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.46, 0.04), darkMat), 1.08);
      tie.position.set(0, 1.24, 0.32);
      root.add(collarL, collarR, tie);
    }

    // 2. หัวกลมสไตไลซ์ + เส้นขอบดำ + ทรงผมมีมิติ
    const headGroup = new THREE.Group();
    headGroup.position.y = 1.96;

    const head = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.44, 32, 32), skinMat), 1.035);
    head.castShadow = true;
    headGroup.add(head);

    // ทรงผม (มีช่อผมด้านหน้า ไม่เป็นหมวกกันน็อก)
    const hairMain = addOutline(
      new THREE.Mesh(new THREE.SphereGeometry(0.455, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.54), hairMat),
      1.03
    );
    hairMain.rotation.x = -0.25;
    headGroup.add(hairMain);

    if (options.isDetective) {
      // ช่อผมแสกกลาง + ปอยผมชี้ด้านบน
      const bangL = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), hairMat);
      bangL.scale.set(1.2, 0.65, 0.7);
      bangL.position.set(-0.16, 0.25, 0.36);
      bangL.rotation.z = 0.35;

      const bangR = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), hairMat);
      bangR.scale.set(1.2, 0.65, 0.7);
      bangR.position.set(0.16, 0.25, 0.36);
      bangR.rotation.z = -0.35;

      const ahoge = addOutline(new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.22, 10), hairMat), 1.08);
      ahoge.position.set(0.03, 0.5, -0.02);
      ahoge.rotation.z = -0.35;
      headGroup.add(bangL, bangR, ahoge);
    } else if (options.isFemale) {
      const ponytail = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), hairMat), 1.05);
      ponytail.scale.set(0.8, 1.3, 0.8);
      ponytail.position.set(0, 0.12, -0.45);
      headGroup.add(ponytail);
    }

    // 3. ดวงตา + เปลือกตากะพริบ + คิ้วแสดงอารมณ์
    const eyeGeo = new THREE.SphereGeometry(0.045, 14, 14);
    const eyeL = new THREE.Mesh(eyeGeo, darkMat);
    eyeL.position.set(-0.15, 0.02, 0.41);
    const eyeR = new THREE.Mesh(eyeGeo, darkMat);
    eyeR.position.set(0.15, 0.02, 0.41);

    // เปลือกตา (ใช้กะพริบตา)
    const lidGeo = new THREE.SphereGeometry(0.052, 14, 14, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const lidL = new THREE.Mesh(lidGeo, skinMat);
    lidL.position.copy(eyeL.position);
    lidL.scale.y = 0.01;
    const lidR = new THREE.Mesh(lidGeo, skinMat);
    lidR.position.copy(eyeR.position);
    lidR.scale.y = 0.01;

    // คิ้ว 3D
    const browGeo = new THREE.BoxGeometry(0.12, 0.026, 0.03);
    const browL = new THREE.Mesh(browGeo, darkMat);
    browL.position.set(-0.15, 0.12, 0.42);
    const browR = new THREE.Mesh(browGeo, darkMat);
    browR.position.set(0.15, 0.12, 0.42);

    // ปาก 3D
    const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), darkMat);
    mouth.scale.set(1.25, 0.35, 0.5);
    mouth.position.set(0, -0.14, 0.41);

    headGroup.add(eyeL, eyeR, lidL, lidR, browL, browR, mouth);
    root.add(headGroup);

    // 4. แขนงอข้อศอกได้ + มือก้อนกลม (Mitten Hands แบบต้นแบบ)
    function makeArm(side) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.36, 1.45, 0);

      const upperArm = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.36, 12), darkMat), 1.15);
      upperArm.position.y = -0.18;
      shoulder.add(upperArm);

      const elbow = new THREE.Group();
      elbow.position.y = -0.36;
      const foreArm = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.34, 12), darkMat), 1.15);
      foreArm.position.y = -0.17;
      elbow.add(foreArm);

      // มือก้อนกลมสีเนื้อมีเส้นขอบดำ
      const hand = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), skinMat), 1.08);
      hand.position.y = -0.36;
      elbow.add(hand);

      shoulder.add(elbow);
      return { shoulder, elbow, hand };
    }

    const leftArm = makeArm(-1);
    const rightArm = makeArm(1);
    root.add(leftArm.shoulder, rightArm.shoulder);

    // พร็อพประจำตัวนักสืบ: สมุดมัสตาร์ดสันห่วง + แว่นขยายเลนส์ใส
    if (options.isDetective) {
      const bookGroup = new THREE.Group();
      const bookBody = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 0.045), mustardMat), 1.04);
      bookGroup.add(bookBody);
      // สันห่วงสมุด
      for (let r = -0.15; r <= 0.15; r += 0.075) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.006, 6, 12), darkMat);
        ring.position.set(-0.16, r, 0);
        bookGroup.add(ring);
      }
      bookGroup.position.set(0.05, -0.36, 0.14);
      bookGroup.rotation.set(-0.4, 0.2, 0);
      leftArm.elbow.add(bookGroup);

      // แว่นขยายขอบทองเหลือง + เลนส์กระจกใส
      const magGroup = new THREE.Group();
      const rim = addOutline(new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.022, 12, 28), brassMat), 1.06);
      rim.position.y = 0.18;
      const lensMat = new THREE.MeshPhysicalMaterial({
        color: 0xdff9fb, transparent: true, opacity: 0.35, roughness: 0.1
      });
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), lensMat);
      lens.position.y = 0.18;
      const handle = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.18, 10), darkMat), 1.1);
      magGroup.add(rim, lens, handle);
      magGroup.position.set(0, -0.36, 0.12);
      magGroup.rotation.x = 0.5;
      rightArm.elbow.add(magGroup);
    }

    // 5. ขาก้างปลา + รองเท้า
    [-0.14, 0.14].forEach(xPos => {
      const leg = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.65, 12), darkMat), 1.15);
      leg.position.set(xPos, 0.34, 0);
      const shoe = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), darkMat), 1.08);
      shoe.scale.set(0.9, 0.55, 1.45);
      shoe.position.set(xPos, 0.04, 0.04);
      root.add(leg, shoe);
    });

    // ฟังก์ชันตั้งค่าอารมณ์สีหน้า ('neutral', 'analyze', 'shock', 'happy')
    function setMood(mood) {
      if (mood === 'analyze') {
        browL.rotation.z = -0.22; browR.rotation.z = 0.22;
        browL.position.y = 0.105; browR.position.y = 0.105;
      } else if (mood === 'shock') {
        browL.rotation.z = 0.25; browR.rotation.z = -0.25;
        browL.position.y = 0.15; browR.position.y = 0.15;
      } else if (mood === 'happy') {
        browL.rotation.z = 0.12; browR.rotation.z = -0.12;
        browL.position.y = 0.135; browR.position.y = 0.135;
      } else {
        browL.rotation.z = 0; browR.rotation.z = 0;
        browL.position.y = 0.12; browR.position.y = 0.12;
      }
    }

    // อัปเดตกะพริบตาอัตโนมัติ
    function updateBlink(t) {
      const cycle = t % 3.6;
      const blink = (cycle > 3.45) ? Math.sin(((cycle - 3.45) / 0.15) * Math.PI) : 0.01;
      lidL.scale.y = Math.max(0.01, blink);
      lidR.scale.y = Math.max(0.01, blink);
    }

    return { root, headGroup, mouth, leftArm, rightArm, setMood, updateBlink };
  }

  return { create, addOutline };
})();
