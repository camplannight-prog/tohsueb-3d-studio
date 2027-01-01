// environment.js - Multi-Set Isometric Diorama (Detective HQ + Speed Dating Cafe + Dark Arena)
const StudioEnvironment = (() => {
  function inkOutline(mesh, scale = 1.025) {
    const mat = new THREE.MeshBasicMaterial({ color: 0x181512, side: THREE.BackSide });
    const out = new THREE.Mesh(mesh.geometry, mat);
    out.scale.multiplyScalar(scale);
    mesh.add(out);
    return mesh;
  }

  // สร้างลายกระเบื้องคาเฟ่สลับสีครีม-น้ำตาลอบอุ่น
  function createCafeTileTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const size = 64;
    for (let y = 0; y < 512; y += size) {
      for (let x = 0; x < 512; x += size) {
        const isEven = ((x / size) + (y / size)) % 2 === 0;
        ctx.fillStyle = isEven ? '#eadbc8' : '#b5835a';
        ctx.fillRect(x, y, size, size);
        ctx.strokeStyle = '#3b2818';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, size, size);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }

  // สร้างป้ายเบอร์โต๊ะคาเฟ่ Speed Dating
  function createTableSignTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1e2430';
    ctx.fillRect(20, 20, 216, 216);
    ctx.strokeStyle = '#E5A93C';
    ctx.lineWidth = 12;
    ctx.strokeRect(20, 20, 216, 216);
    ctx.fillStyle = '#E5A93C';
    ctx.font = 'bold 34px Prompt, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DATE', 128, 92);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 84px Prompt, sans-serif';
    ctx.fillText('#04', 128, 182);
    return new THREE.CanvasTexture(c);
  }

  function build(scene) {
    const plankTex = StudioTextures.createPlankWoodTexture();
    const wallTex = StudioTextures.createWarmWallTexture();
    const corkTex = StudioTextures.createCorkBoardTexture();
    const paperTex = StudioTextures.createPaperTexture();
    const tileTex = createCafeTileTexture();
    const signTex = createTableSignTexture();

    const matFloor = new THREE.MeshStandardMaterial({ map: plankTex, roughness: 0.8 });
    const matWood = new THREE.MeshStandardMaterial({ color: 0x9c663b, roughness: 0.75 });
    const matDarkWood = new THREE.MeshStandardMaterial({ color: 0x5c371c, roughness: 0.8 });
    const matWall = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.9 });
    const matWallTrim = new THREE.MeshStandardMaterial({ color: 0xd6c7b2, roughness: 0.85 });
    const matBrass = new THREE.MeshStandardMaterial({ color: 0xe5a93c, metalness: 0.6, roughness: 0.3 });
    const matInk = new THREE.MeshStandardMaterial({ color: 0x262320, roughness: 0.7 });

    // =========================================================================
    // ฉากที่ 1: ห้องสืบสวนนักสืบ (Detective HQ Diorama)
    // =========================================================================
    const hqGroup = new THREE.Group();

    const basePlinth = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.24, 4.5), matDarkWood), 1.012);
    basePlinth.position.y = -0.12;
    basePlinth.receiveShadow = true;
    hqGroup.add(basePlinth);

    const floorTop = new THREE.Mesh(new THREE.BoxGeometry(4.36, 0.04, 4.36), matFloor);
    floorTop.position.y = 0.01;
    floorTop.receiveShadow = true;
    hqGroup.add(floorTop);

    const wallHeight = 3.1;
    const leftWall = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.16, wallHeight, 4.5), matWall), 1.01);
    leftWall.position.set(-2.17, wallHeight / 2, 0);
    leftWall.receiveShadow = true;
    hqGroup.add(leftWall);

    const rightWall = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(4.5, wallHeight, 0.16), matWall), 1.01);
    rightWall.position.set(0, wallHeight / 2, -2.17);
    rightWall.receiveShadow = true;
    hqGroup.add(rightWall);

    const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 4.52), matWallTrim);
    trimL.position.set(-2.17, wallHeight + 0.04, 0);
    const trimR = new THREE.Mesh(new THREE.BoxGeometry(4.52, 0.12, 0.18), matWallTrim);
    trimR.position.set(0, wallHeight + 0.04, -2.17);
    hqGroup.add(trimL, trimR);

    // หน้าต่าง + ลำแสงแดด
    const winGroup = new THREE.Group();
    winGroup.position.set(-2.06, 1.85, 0.15);
    const winFrame = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.45, 1.25), matWood), 1.03);
    const winGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 1.32), new THREE.MeshBasicMaterial({ color: 0xfff5d6 }));
    winGlass.rotation.y = Math.PI / 2;
    winGlass.position.x = 0.07;
    const sash = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.28, 0.56), matWood), 1.04);
    sash.position.set(0.24, 0, -0.25);
    sash.rotation.y = 0.55;
    winGroup.add(winFrame, winGlass, sash);
    hqGroup.add(winGroup);

    const sunBeam = new THREE.Mesh(
      new THREE.ConeGeometry(1.45, 4.2, 4, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffe4a3, transparent: true, opacity: 0.11, side: THREE.DoubleSide, depthWrite: false })
    );
    sunBeam.position.set(-0.6, 1.35, 0.25);
    sunBeam.rotation.set(0, 0.35, -0.82);
    hqGroup.add(sunBeam);

    // บอร์ดด้ายแดง + กรอบรูป
    const smallFrame = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.58), matWood), 1.04);
    smallFrame.position.set(-2.06, 2.05, -1.35);
    const smallPic = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.6), new THREE.MeshBasicMaterial({ color: 0xcbd5e1 }));
    smallPic.rotation.y = Math.PI / 2;
    smallPic.position.set(-2.01, 2.05, -1.35);
    hqGroup.add(smallFrame, smallPic);

    const boardGroup = new THREE.Group();
    boardGroup.position.set(0.55, 1.98, -2.05);
    const boardOuter = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.18, 0.08), matWood), 1.025);
    const boardFace = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.05), new THREE.MeshStandardMaterial({ map: corkTex, roughness: 0.85 }));
    boardFace.position.z = 0.045;
    boardGroup.add(boardOuter, boardFace);
    hqGroup.add(boardGroup);

    // ตู้หนังสือ
    const shelfGroup = new THREE.Group();
    shelfGroup.position.set(1.35, 0, -1.65);
    const shelfBody = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 0.42), matWood), 1.03);
    shelfBody.position.y = 0.525;
    shelfGroup.add(shelfBody);

    const bookColors = [0xd97706, 0x2563eb, 0xdc2626, 0x059669, 0xeab308];
    [0.28, 0.72].forEach((shelfY, row) => {
      const cavity = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.34, 0.38), matDarkWood);
      cavity.position.set(0, shelfY, 0.03);
      shelfGroup.add(cavity);
      for (let b = 0; b < 5; b++) {
        const bh = 0.26 + (b % 2) * 0.04;
        const book = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.11, bh, 0.32), new THREE.MeshStandardMaterial({ color: bookColors[(b + row) % bookColors.length] })), 1.05);
        book.position.set(-0.34 + b * 0.14, shelfY - 0.16 + bh / 2, 0.05);
        shelfGroup.add(book);
      }
    });
    const pot = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.18, 12), new THREE.MeshStandardMaterial({ color: 0xc2410c })), 1.06);
    pot.position.set(0.24, 1.14, 0.02);
    const plant = inkOutline(new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), new THREE.MeshStandardMaterial({ color: 0x16a34a })), 1.06);
    plant.position.set(0.24, 1.28, 0.02);
    shelfGroup.add(pot, plant);
    hqGroup.add(shelfGroup);

    // โต๊ะทำงานนักสืบ
    const deskGroup = new THREE.Group();
    deskGroup.position.set(-0.85, 0, 0.55);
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

    const lampGroup = new THREE.Group();
    lampGroup.position.set(-0.18, 0.83, 0.58);
    const lBase = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.04, 14), matBrass), 1.06);
    const lArm1 = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 8), matInk), 1.1);
    lArm1.position.set(-0.05, 0.16, 0); lArm1.rotation.z = 0.28;
    const lShade = inkOutline(new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.18, 14), matBrass), 1.05);
    lShade.position.set(0.12, 0.38, -0.06); lShade.rotation.set(0.3, 0, -0.75);
    const deskBulb = new THREE.PointLight(0xffcf6e, 1.35, 3.2);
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
    // ฉากที่ 2: คาเฟ่ Speed Dating (Isometric Cozy Cafe Diorama)
    // =========================================================================
    const cafeGroup = new THREE.Group();
    cafeGroup.visible = false;

    const cafeBase = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.24, 4.6), matDarkWood), 1.012);
    cafeBase.position.y = -0.12;
    cafeGroup.add(cafeBase);

    const cafeFloor = new THREE.Mesh(
      new THREE.BoxGeometry(4.46, 0.04, 4.46),
      new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.7 })
    );
    cafeFloor.position.y = 0.01;
    cafeFloor.receiveShadow = true;
    cafeGroup.add(cafeFloor);

    // ผนังคาเฟ่สีเขียวมะกอกเข้มตัดไม้ระแนงอบอุ่น
    const matCafeWall = new THREE.MeshStandardMaterial({ color: 0x3a4a40, roughness: 0.85 });
    const cWallL = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.0, 4.6), matCafeWall), 1.01);
    cWallL.position.set(-2.22, 1.5, 0);
    cWallL.receiveShadow = true;

    const cWallR = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.0, 0.16), matCafeWall), 1.01);
    cWallR.position.set(0, 1.5, -2.22);
    cWallR.receiveShadow = true;
    cafeGroup.add(cWallL, cWallR);

    // ผนังไม้ครึ่งล่าง (Wainscoting)
    const wainL = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.95, 4.55), matWood), 1.015);
    wainL.position.set(-2.19, 0.475, 0);
    const wainR = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(4.55, 0.95, 0.2), matWood), 1.015);
    wainR.position.set(0, 0.475, -2.19);
    cafeGroup.add(wainL, wainR);

    // หน้าต่างกระจกใหญ่ร้านกาแฟมองเห็นแสงไฟยามค่ำ + ป้ายไฟนีออน SPEED DATE
    const cWin = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.55, 2.2), matDarkWood), 1.02);
    cWin.position.set(-2.12, 1.85, -0.2);
    const cWinGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(2.05, 1.4),
      new THREE.MeshBasicMaterial({ color: 0x1e293b })
    );
    cWinGlass.rotation.y = Math.PI / 2;
    cWinGlass.position.set(-2.05, 1.85, -0.2);
    cafeGroup.add(cWin, cWinGlass);

    // ไฟแขวนเพดานคาเฟ่สีทองอุ่น 2 ดวง
    [[-0.3, -0.3], [0.8, 0.6]].forEach(([lx, lz]) => {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.8, 6), matInk);
      cord.position.set(lx, 2.65, lz);
      const shade = inkOutline(new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 16), matBrass), 1.05);
      shade.position.set(lx, 2.25, lz);
      const bulb = new THREE.PointLight(0xffbe55, 0.95, 4.5);
      bulb.position.set(lx, 2.1, lz);
      cafeGroup.add(cord, shade, bulb);
    });

    // ต้นไม้กระถางใหญ่ตกแต่งมุมร้านคาเฟ่
    const cPot = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.38, 14), new THREE.MeshStandardMaterial({ color: 0xd97706 })), 1.04);
    cPot.position.set(-1.55, 0.2, -1.55);
    const cBush1 = inkOutline(new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 1), new THREE.MeshStandardMaterial({ color: 0x15803d })), 1.04);
    cBush1.position.set(-1.55, 0.62, -1.55);
    const cBush2 = inkOutline(new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), new THREE.MeshStandardMaterial({ color: 0x22c55e })), 1.04);
    cBush2.position.set(-1.38, 0.85, -1.48);
    cafeGroup.add(cPot, cBush1, cBush2);

    // โต๊ะกลม Speed Dating ตรงกลางร้าน + เก้าอี้ไม้ 2 ตัว (ซ้าย-ขวา)
    const tableCenter = new THREE.Group();
    tableCenter.position.set(0.35, 0, 0.25);

    const tTop = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.06, 24), matWood), 1.025);
    tTop.position.y = 0.72;
    tTop.castShadow = true;
    tTop.receiveShadow = true;
    const tPillar = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.7, 12), matInk), 1.06);
    tPillar.position.y = 0.36;
    const tFoot = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.04, 16), matInk), 1.05);
    tFoot.position.y = 0.03;
    tableCenter.add(tTop, tPillar, tFoot);

    // ป้ายเบอร์โต๊ะ #04 + แก้วกาแฟ 2 ใบ + แจกันดอกไม้เล็กบนโต๊ะคาเฟ่
    const signBoard = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.03), new THREE.MeshStandardMaterial({ map: signTex })), 1.06);
    signBoard.position.set(0, 0.85, -0.25);
    signBoard.rotation.y = Math.PI / 4;

    const cup1 = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.11, 14), new THREE.MeshStandardMaterial({ color: 0xffffff })), 1.07);
    cup1.position.set(-0.24, 0.805, 0.15);
    const cup2 = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.11, 14), new THREE.MeshStandardMaterial({ color: 0xfef08a })), 1.07);
    cup2.position.set(0.24, 0.805, -0.15);

    const vase = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 0.14, 12), new THREE.MeshStandardMaterial({ color: 0x38bdf8 })), 1.07);
    vase.position.set(-0.12, 0.82, -0.18);
    const rose = inkOutline(new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), new THREE.MeshStandardMaterial({ color: 0xf43f5e })), 1.08);
    rose.position.set(-0.12, 0.92, -0.18);

    tableCenter.add(signBoard, cup1, cup2, vase, rose);
    cafeGroup.add(tableCenter);

    // ฟังก์ชันสร้างเก้าอี้คาเฟ่ไม้ (ซ้ายสำหรับชาย, ขวาสำหรับหญิง)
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

    // เก้าอี้ชายฝั่งซ้ายหน้า (-0.25, 0.85) หันเข้าหาโต๊ะ, เก้าอี้หญิงฝั่งขวาหลัง (0.95, -0.35) หันเข้าหาโต๊ะ
    const chairMan = makeCafeChair(-0.25, 0.85, Math.PI * 0.75);
    const chairWoman = makeCafeChair(0.95, -0.35, -Math.PI * 0.25);
    cafeGroup.add(chairMan, chairWoman);

    scene.add(cafeGroup);

    // =========================================================================
    // ฉากที่ 3: เวทีข้อมูลกราฟ 3D (Dark Mind-Palace Arena)
    // =========================================================================
    const arenaGroup = new THREE.Group();
    arenaGroup.visible = false;

    const arenaBase = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.5, 0.22, 32), matDarkWood), 1.015);
    arenaBase.position.y = -0.11;
    const arenaTop = new THREE.Mesh(
      new THREE.CylinderGeometry(2.32, 2.32, 0.04, 32),
      new THREE.MeshStandardMaterial({ color: 0x1e2536, roughness: 0.5 })
    );
    arenaTop.position.y = 0.01;
    arenaTop.receiveShadow = true;

    const ringGold = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.025, 8, 48),
      new THREE.MeshBasicMaterial({ color: 0xE5A93C })
    );
    ringGold.rotation.x = Math.PI / 2;
    ringGold.position.y = 0.035;

    arenaGroup.add(arenaBase, arenaTop, ringGold);
    scene.add(arenaGroup);

    // สลับฉากหลักทั้ง 3 โลก
    function setSet(setName, isDark = false) {
      hqGroup.visible = (setName === 'hq');
      cafeGroup.visible = (setName === 'cafe');
      arenaGroup.visible = (setName === 'arena');

      sunBeam.visible = !isDark;
      deskBulb.intensity = isDark ? 0.25 : 1.35;
    }
        function setDarkMode(isDark) {
      sunBeam.visible = !isDark;
      deskBulb.intensity = isDark ? 0.25 : 1.35;
    }

    return { setSet, setDarkMode };

    return { setSet };
  }

  return { build };
})();
