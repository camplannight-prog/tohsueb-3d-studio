// environment.js - Movie-Grade Atmospheric 3-Island World (v30 Final)
const StudioEnvironment = (() => {
  function inkOutline(mesh, scale = 1.022) {
    const mat = new THREE.MeshBasicMaterial({ color: 0x161311, side: THREE.BackSide });
    const out = new THREE.Mesh(mesh.geometry, mat);
    out.scale.multiplyScalar(scale);
    mesh.add(out);
    return mesh;
  }

  function createCafeTileTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const size = 64;
    for (let y = 0; y < 512; y += size) {
      for (let x = 0; x < 512; x += size) {
        const isEven = ((x / size) + (y / size)) % 2 === 0;
        ctx.fillStyle = isEven ? '#f0dec6' : '#a8764a';
        ctx.fillRect(x, y, size, size);
        ctx.strokeStyle = '#332011';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, size, size);
      }
    }
    return new THREE.CanvasTexture(c);
  }

  function createTableSignTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#181e29';
    ctx.fillRect(16, 16, 224, 224);
    ctx.strokeStyle = '#E5A93C';
    ctx.lineWidth = 12;
    ctx.strokeRect(16, 16, 224, 224);
    ctx.fillStyle = '#E5A93C';
    ctx.font = 'bold 34px Prompt, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DATE', 128, 92);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 88px Prompt, sans-serif';
    ctx.fillText('#04', 128, 184);
    return new THREE.CanvasTexture(c);
  }

  function createMenuBoardTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(12, 12, 232, 232);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, 232, 232);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 32px Prompt, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CAFE MENU', 128, 64);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 22px Prompt, sans-serif';
    ctx.fillText('Latte ....... 85.-', 128, 118);
    ctx.fillText('Mocha ...... 95.-', 128, 158);
    ctx.fillText('Matcha .... 105.-', 128, 198);
    return new THREE.CanvasTexture(c);
  }

  function build(scene) {
    const plankTex = StudioTextures.createPlankWoodTexture();
    const wallTex = StudioTextures.createWarmWallTexture();
    const corkTex = StudioTextures.createCorkBoardTexture();
    const paperTex = StudioTextures.createPaperTexture();
    const bumpTex = StudioTextures.createNoiseBumpTexture(55);
    const tileTex = createCafeTileTexture();
    const signTex = createTableSignTexture();
    const menuTex = createMenuBoardTexture();

    const matFloor = new THREE.MeshStandardMaterial({ map: plankTex, bumpMap: bumpTex, bumpScale: 0.016, roughness: 0.7 });
    const matWood = new THREE.MeshStandardMaterial({ color: 0x8f5b32, bumpMap: bumpTex, bumpScale: 0.012, roughness: 0.68 });
    const matDarkWood = new THREE.MeshStandardMaterial({ color: 0x4a2912, bumpMap: bumpTex, bumpScale: 0.012, roughness: 0.76 });
    const matWall = new THREE.MeshStandardMaterial({ map: wallTex, bumpMap: bumpTex, bumpScale: 0.014, roughness: 0.86 });
    const matWallTrim = new THREE.MeshStandardMaterial({ color: 0xd6c7b2, roughness: 0.85 });
    const matBrass = new THREE.MeshStandardMaterial({ color: 0xe5a93c, metalness: 0.68, roughness: 0.25 });
    const matInk = new THREE.MeshStandardMaterial({ color: 0x221f1d, roughness: 0.7 });

    // =========================================================================
    // เกาะที่ 1 (X = 0): ห้องสืบสวนสไตล์ภาพยนตร์ (มู่ลี่แสงแดด + ละอองฝุ่น + โคมไฟเขียว)
    // =========================================================================
    const hqGroup = new THREE.Group();
    hqGroup.position.set(0, 0, 0);

    const base1 = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.26, 4.5), matDarkWood), 1.012);
    base1.position.y = -0.13;
    const floor1 = new THREE.Mesh(new THREE.BoxGeometry(4.36, 0.04, 4.36), matFloor);
    floor1.position.y = 0.01;
    floor1.receiveShadow = true;
    hqGroup.add(base1, floor1);

    const wallH = 2.9;
    const leftWall = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.14, wallH, 4.36), matWall), 1.008);
    leftWall.position.set(-2.18, wallH / 2, -0.07);
    leftWall.receiveShadow = true;

    const rightWall = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(4.22, wallH, 0.14), matWall), 1.008);
    rightWall.position.set(-0.14, wallH / 2, -2.18);
    rightWall.receiveShadow = true;

    const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 4.38), matWallTrim);
    trimL.position.set(-2.18, wallH + 0.04, -0.07);
    const trimR = new THREE.Mesh(new THREE.BoxGeometry(4.24, 0.11, 0.16), matWallTrim);
    trimR.position.set(-0.14, wallH + 0.04, -2.18);
    hqGroup.add(leftWall, rightWall, trimL, trimR);

    // หน้าต่างมู่ลี่ไม้สไตล์หนังนักสืบ
    const winGroup = new THREE.Group();
    winGroup.position.set(-2.09, 1.82, 0.2);
    const winFrame = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.42, 1.32), matWood), 1.03);
    const winGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.28), new THREE.MeshBasicMaterial({ color: 0xfff3cc }));
    winGlass.rotation.y = Math.PI / 2;
    winGlass.position.x = 0.065;
    winGroup.add(winFrame, winGlass);

    // ใบมู่ลี่ไม้เรียงเป็นชั้นรับแสงแดด
    for (let by = -0.52; by <= 0.56; by += 0.12) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 1.14), matWood);
      slat.position.set(0.09, by, 0);
      slat.rotation.z = 0.45;
      winGroup.add(slat);
    }
    hqGroup.add(winGroup);

    // ลำแสงแดดอุ่นพาดผ่านห้อง (Volumetric Sunbeam)
    const sunBeam = new THREE.Mesh(
      new THREE.ConeGeometry(1.55, 4.4, 4, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffe099, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
    );
    sunBeam.position.set(-0.55, 1.35, 0.25);
    sunBeam.rotation.set(0, 0.35, -0.82);
    hqGroup.add(sunBeam);

    // ละอองฝุ่นลอยระยิบระยับในลำแสงแดด (Movie Dust Motes)
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = [];
    for (let i = 0; i < 85; i++) {
      dustPos.push((Math.random() - 0.5) * 3.2, 0.3 + Math.random() * 2.2, (Math.random() - 0.5) * 3.2);
    }
    dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(dustPos, 3));
    const dustMotes = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xffe8a3, size: 0.032, transparent: true, opacity: 0.75 })
    );
    hqGroup.add(dustMotes);

    const smallFrame = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.58), matWood), 1.04);
    smallFrame.position.set(-2.09, 1.98, -1.35);
    const smallPic = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.6), new THREE.MeshBasicMaterial({ color: 0xcbd5e1 }));
    smallPic.rotation.y = Math.PI / 2;
    smallPic.position.set(-2.04, 1.98, -1.35);
    hqGroup.add(smallFrame, smallPic);

    const boardGroup = new THREE.Group();
    boardGroup.position.set(0.42, 1.92, -2.07);
    const boardOuter = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.18, 0.08), matWood), 1.025);
    const boardFace = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.06), new THREE.MeshStandardMaterial({ map: corkTex, bumpMap: bumpTex, bumpScale: 0.015, roughness: 0.85 }));
    boardFace.position.z = 0.045;
    boardGroup.add(boardOuter, boardFace);
    hqGroup.add(boardGroup);

    const shelfGroup = new THREE.Group();
    shelfGroup.position.set(1.38, 0, -1.62);
    const shelfBody = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 0.42), matWood), 1.03);
    shelfBody.position.y = 0.5;
    shelfGroup.add(shelfBody);

    const bookColors = [0xd97706, 0x2563eb, 0xdc2626, 0x059669, 0xeab308];
    [0.26, 0.68].forEach((sy, row) => {
      for (let b = 0; b < 5; b++) {
        const bh = 0.25 + (b % 2) * 0.04;
        const book = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.11, bh, 0.34), new THREE.MeshStandardMaterial({ color: bookColors[(b + row) % bookColors.length] })), 1.05);
        book.position.set(-0.32 + b * 0.14, sy - 0.14 + bh / 2, 0.05);
        shelfGroup.add(book);
      }
    });
    const pot = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.18, 12), new THREE.MeshStandardMaterial({ color: 0xc2410c })), 1.06);
    pot.position.set(0.24, 1.09, 0.02);
    const plant = inkOutline(new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), new THREE.MeshStandardMaterial({ color: 0x16a34a })), 1.06);
    plant.position.set(0.24, 1.25, 0.02);
    shelfGroup.add(pot, plant);
    hqGroup.add(shelfGroup);

    const deskGroup = new THREE.Group();
    deskGroup.position.set(-0.95, 0, 0.55);
    const deskTop = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.09, 1.85), matWood), 1.02);
    deskTop.position.y = 0.78;
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    const drawerBox = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.72, 0.58), matWood), 1.025);
    drawerBox.position.set(0, 0.36, 0.56);
    deskGroup.add(deskTop, drawerBox);

    [[-0.45, -0.82], [0.45, -0.82]].forEach(([lx, lz]) => {
      const leg = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.74, 0.08), matDarkWood), 1.05);
      leg.position.set(lx, 0.37, lz);
      deskGroup.add(leg);
    });

    // โคมไฟนักสืบโคมสีเขียวมรกตคลาสสิก (Banker's Lamp) เหมือนภาพอ้างอิงหนังนักสืบ
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-0.18, 0.83, 0.58);
    const lBase = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.04, 14), matBrass), 1.06);
    const lArm1 = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 8), matBrass), 1.1);
    lArm1.position.set(-0.05, 0.16, 0); lArm1.rotation.z = 0.28;
    const lShade = inkOutline(new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.2, 14), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.3 })), 1.05);
    lShade.position.set(0.12, 0.38, -0.06); lShade.rotation.set(0.3, 0, -0.75);
    const deskBulb = new THREE.PointLight(0xffcf6e, 1.55, 3.8);
    deskBulb.position.set(0.22, 0.3, -0.15);
    lampGroup.add(lBase, lArm1, lShade, deskBulb);
    deskGroup.add(lampGroup);

    const mug = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.14, 14), new THREE.MeshStandardMaterial({ color: 0xf8fafc })), 1.06);
    mug.position.set(-0.05, 0.9, 0.12);
    const paper1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.012, 0.48), new THREE.MeshStandardMaterial({ map: paperTex }));
    paper1.position.set(0.05, 0.832, -0.32); paper1.rotation.y = 0.18;
    deskGroup.add(mug, paper1);
    hqGroup.add(deskGroup);
    scene.add(hqGroup);

    // =========================================================================
    // เกาะที่ 2 (X = 11.0): Rooftop Speed Dating Cafe
    // =========================================================================
    const CAFE_X = 11.0;
    const cafeGroup = new THREE.Group();
    cafeGroup.position.set(CAFE_X, 0, 0);

    const cafeBase = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.28, 5.6), matDarkWood), 1.012);
    cafeBase.position.y = -0.14;
    const cafeFloor = new THREE.Mesh(
      new THREE.BoxGeometry(5.45, 0.04, 5.45),
      new THREE.MeshStandardMaterial({ map: tileTex, bumpMap: bumpTex, bumpScale: 0.018, roughness: 0.62 })
    );
    cafeFloor.position.y = 0.01;
    cafeFloor.receiveShadow = true;
    cafeGroup.add(cafeBase, cafeFloor);

    const railBackL = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 5.4), matDarkWood), 1.04);
    railBackL.position.set(-2.65, 0.65, 0);
    const railBackR = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.08, 0.08), matDarkWood), 1.04);
    railBackR.position.set(0, 0.65, -2.65);
    cafeGroup.add(railBackL, railBackR);

    for (let i = -2.4; i <= 2.4; i += 0.55) {
      const balL = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.65, 8), matDarkWood);
      balL.position.set(-2.65, 0.325, i);
      const balR = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.65, 8), matDarkWood);
      balR.position.set(i, 0.325, -2.65);
      cafeGroup.add(balL, balR);
    }

    [[-2.6, -2.6], [-2.6, 2.6], [2.6, -2.6]].forEach(([cx, cz]) => {
      const pole = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.9, 10), matDarkWood), 1.05);
      pole.position.set(cx, 1.45, cz);
      cafeGroup.add(pole);
    });

    for (let s = 0; s <= 10; s++) {
      const frac = s / 10;
      const pos = -2.6 + frac * 5.2;
      const sag = Math.sin(frac * Math.PI) * 0.32;
      const bulb1 = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffdf73 }));
      bulb1.position.set(pos, 2.82 - sag, -2.55);
      const bulb2 = bulb1.clone();
      bulb2.position.set(-2.55, 2.82 - sag, pos);
      cafeGroup.add(bulb1, bulb2);
    }

    const cafeWarmLight = new THREE.PointLight(0xffb84d, 1.45, 8.5);
    cafeWarmLight.position.set(0.2, 2.6, 0.2);
    cafeGroup.add(cafeWarmLight);

    const barGroup = new THREE.Group();
    barGroup.position.set(0.85, 0, -2.05);
    const barCounter = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.92, 0.68), matWood), 1.025);
    barCounter.position.y = 0.46;
    const barTop = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.07, 0.78), matDarkWood), 1.03);
    barTop.position.y = 0.95;
    const espresso = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.38, 0.35), new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.45, roughness: 0.3 })), 1.05);
    espresso.position.set(-0.45, 1.17, 0);
    const menuStand = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.62, 0.05), new THREE.MeshStandardMaterial({ map: menuTex })), 1.05);
    menuStand.position.set(0.55, 1.28, 0.05);
    menuStand.rotation.y = -0.18;
    barGroup.add(barCounter, barTop, espresso, menuStand);
    cafeGroup.add(barGroup);

    [[-2.1, -2.1], [-2.1, 2.0], [2.2, -2.0]].forEach(([tx, tz]) => {
      const pot = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.36, 12), new THREE.MeshStandardMaterial({ color: 0xd97706 })), 1.05);
      pot.position.set(tx, 0.19, tz);
      const bush = inkOutline(new THREE.Mesh(new THREE.DodecahedronGeometry(0.35, 1), new THREE.MeshStandardMaterial({ color: 0x16a34a })), 1.05);
      bush.position.set(tx, 0.6, tz);
      cafeGroup.add(pot, bush);
    });

    const cityGroup = new THREE.Group();
    cityGroup.position.set(-4.2, -0.3, -4.4);
    const bldgData = [
      { x: -4.2, z: 3.5,  w: 1.8, h: 4.6, d: 1.8 },
      { x: -2.2, z: 1.2,  w: 2.0, h: 5.8, d: 2.0 },
      { x: 0.2,  z: -1.0, w: 2.2, h: 5.2, d: 2.2 },
      { x: 2.8,  z: -2.4, w: 2.0, h: 6.4, d: 2.0 },
      { x: 5.4,  z: -3.6, w: 2.2, h: 5.0, d: 2.2 },
      { x: 8.0,  z: -4.6, w: 2.0, h: 5.6, d: 2.0 }
    ];
    bldgData.forEach(b => {
      const bMesh = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), new THREE.MeshBasicMaterial({ color: 0x151b29 }));
      bMesh.position.set(b.x, b.h / 2, b.z);
      cityGroup.add(bMesh);

      for (let wy = 1.0; wy < b.h - 0.5; wy += 0.55) {
        const winLit1 = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.26), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
        winLit1.position.set(b.x + 0.35, wy, b.z + b.d / 2 + 0.02);
        const winLit2 = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.26), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
        winLit2.position.set(b.x + b.w / 2 + 0.02, wy, b.z + 0.35);
        winLit2.rotation.y = Math.PI / 2;
        cityGroup.add(winLit1, winLit2);
      }
    });
    cafeGroup.add(cityGroup);

    const tableCenter = new THREE.Group();
    tableCenter.position.set(0, 0, 0.15);

    const tTop = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.06, 24), matWood), 1.025);
    tTop.position.y = 0.72;
    tTop.castShadow = true;
    tTop.receiveShadow = true;
    const tPillar = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.7, 12), matInk), 1.06);
    tPillar.position.y = 0.36;
    const tFoot = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.04, 16), matInk), 1.05);
    tFoot.position.y = 0.03;
    tableCenter.add(tTop, tPillar, tFoot);

    const signBoard = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.03), new THREE.MeshStandardMaterial({ map: signTex })), 1.06);
    signBoard.position.set(0, 0.85, -0.22);
    signBoard.rotation.y = Math.PI / 4;

    const cup1 = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.11, 14), new THREE.MeshStandardMaterial({ color: 0xffffff })), 1.07);
    cup1.position.set(-0.22, 0.805, 0.12);
    const cup2 = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.11, 14), new THREE.MeshStandardMaterial({ color: 0xfef08a })), 1.07);
    cup2.position.set(0.22, 0.805, -0.12);

    const vase = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 0.14, 12), new THREE.MeshStandardMaterial({ color: 0x38bdf8 })), 1.07);
    vase.position.set(-0.08, 0.82, -0.16);
    const rose = inkOutline(new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), new THREE.MeshStandardMaterial({ color: 0xf43f5e })), 1.08);
    rose.position.set(-0.08, 0.92, -0.16);

    tableCenter.add(signBoard, cup1, cup2, vase, rose);
    cafeGroup.add(tableCenter);

    function makeCafeChair(cx, cz, rotY) {
      const ch = new THREE.Group();
      ch.position.set(cx, 0, cz);
      ch.rotation.y = rotY;
      const seat = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.05, 16), matWood), 1.04);
      seat.position.y = 0.42;
      seat.castShadow = true;
      const back = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.04), matWood), 1.04);
      back.position.set(0, 0.65, -0.21);
      ch.add(seat, back);

      [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]].forEach(([lx, lz]) => {
        const leg = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.42, 8), matDarkWood), 1.08);
        leg.position.set(lx, 0.21, lz);
        ch.add(leg);
      });
      return ch;
    }

    const chairMan = makeCafeChair(-0.62, 0.15, Math.PI / 2);
    const chairWoman = makeCafeChair(0.62, 0.15, -Math.PI / 2);
    cafeGroup.add(chairMan, chairWoman);

    scene.add(cafeGroup);

    // =========================================================================
    // เกาะที่ 3 (X = 22.0): Mind-Palace Data Arena
    // =========================================================================
    const ARENA_X = 22.0;
    const arenaGroup = new THREE.Group();
    arenaGroup.position.set(ARENA_X, 0, 0);

    const arenaBase = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.6, 0.24, 32), matDarkWood), 1.015);
    arenaBase.position.y = -0.12;
    const arenaTop = new THREE.Mesh(
      new THREE.CylinderGeometry(2.42, 2.42, 0.04, 32),
      new THREE.MeshStandardMaterial({ color: 0x1e2536, bumpMap: bumpTex, bumpScale: 0.012, roughness: 0.45 })
    );
    arenaTop.position.y = 0.01;
    arenaTop.receiveShadow = true;

    const ringGold = new THREE.Mesh(
      new THREE.TorusGeometry(2.22, 0.028, 8, 48),
      new THREE.MeshBasicMaterial({ color: 0xE5A93C })
    );
    ringGold.rotation.x = Math.PI / 2;
    ringGold.position.y = 0.035;

    arenaGroup.add(arenaBase, arenaTop, ringGold);
    scene.add(arenaGroup);

    const starGeo = new THREE.BufferGeometry();
    const starPos = [];
    for (let i = 0; i < 240; i++) {
      starPos.push((Math.random() - 0.15) * 38, Math.random() * 12 - 1, (Math.random() - 0.5) * 20 - 4);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xfff3c4, size: 0.085 }));
    scene.add(stars);

    function setDarkMode(isDark) {
      sunBeam.visible = !isDark;
      dustMotes.visible = !isDark;
      deskBulb.intensity = isDark ? 0.25 : 1.55;
      cafeWarmLight.intensity = isDark ? 0.15 : 1.45;
    }

    function updateEnvironment(t) {
      dustMotes.position.y = Math.sin(t * 0.8) * 0.06;
      dustMotes.rotation.y = t * 0.04;
    }

    return { CAFE_X, ARENA_X, setDarkMode, updateEnvironment };
  }

  return { build };
})();
