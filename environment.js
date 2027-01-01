// environment.js - Isometric Cutaway Detective Room Diorama (Matching Reference Image)
const StudioEnvironment = (() => {
  // ฟังก์ชันใส่เส้นขอบหมึกดำรอบชิ้นส่วนฉาก (Hand-Drawn Woodcut Outline)
  function inkOutline(mesh, scale = 1.025) {
    const mat = new THREE.MeshBasicMaterial({ color: 0x1c1917, side: THREE.BackSide });
    const out = new THREE.Mesh(mesh.geometry, mat);
    out.scale.multiplyScalar(scale);
    mesh.add(out);
    return mesh;
  }

  function build(scene) {
    const roomGroup = new THREE.Group();

    const plankTex = StudioTextures.createPlankWoodTexture();
    const wallTex = StudioTextures.createWarmWallTexture();
    const corkTex = StudioTextures.createCorkBoardTexture();
    const paperTex = StudioTextures.createPaperTexture();

    const matFloor = new THREE.MeshStandardMaterial({ map: plankTex, roughness: 0.8 });
    const matWood = new THREE.MeshStandardMaterial({ color: 0x9c663b, roughness: 0.75 });
    const matDarkWood = new THREE.MeshStandardMaterial({ color: 0x6b4223, roughness: 0.8 });
    const matWall = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.9 });
    const matWallTrim = new THREE.MeshStandardMaterial({ color: 0xd6c7b2, roughness: 0.85 });
    const matBrass = new THREE.MeshStandardMaterial({ color: 0xe5a93c, metalness: 0.6, roughness: 0.3 });
    const matInk = new THREE.MeshStandardMaterial({ color: 0x262320, roughness: 0.7 });

    // 1. ฐานพื้นไม้สี่เหลี่ยมจัตุรัสตัดขอบ (Isometric Cutaway Base 4.4 x 4.4)
    const basePlinth = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.24, 4.5), matDarkWood), 1.012);
    basePlinth.position.y = -0.12;
    basePlinth.receiveShadow = true;
    roomGroup.add(basePlinth);

    const floorTop = new THREE.Mesh(new THREE.BoxGeometry(4.36, 0.04, 4.36), matFloor);
    floorTop.position.y = 0.01;
    floorTop.receiveShadow = true;
    roomGroup.add(floorTop);

    // 2. ผนังตัดขวาง 2 ด้าน (มุมซ้ายหลัง -X และขวาหลัง -Z)
    const wallHeight = 3.1;
    // ผนังฝั่งซ้าย (มีหน้าต่างเปิดรับแสงแดด)
    const leftWall = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.16, wallHeight, 4.5), matWall), 1.01);
    leftWall.position.set(-2.17, wallHeight / 2, 0);
    leftWall.receiveShadow = true;
    leftWall.castShadow = true;
    roomGroup.add(leftWall);

    // ผนังฝั่งขวา (ติดบอร์ดสืบสวนด้ายแดง)
    const rightWall = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(4.5, wallHeight, 0.16), matWall), 1.01);
    rightWall.position.set(0, wallHeight / 2, -2.17);
    rightWall.receiveShadow = true;
    rightWall.castShadow = true;
    roomGroup.add(rightWall);

    // บัวพื้นและขอบบนผนัง
    const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 4.52), matWallTrim);
    trimL.position.set(-2.17, wallHeight + 0.04, 0);
    const trimR = new THREE.Mesh(new THREE.BoxGeometry(4.52, 0.12, 0.18), matWallTrim);
    trimR.position.set(0, wallHeight + 0.04, -2.17);
    roomGroup.add(trimL, trimR);

    // 3. หน้าต่างไม้เปิดแง้มบนผนังซ้าย + ลำแสงแดดส่องเฉียง (Volumetric Light Beam)
    const winGroup = new THREE.Group();
    winGroup.position.set(-2.06, 1.85, 0.15);

    const winFrame = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.45, 1.25), matWood), 1.03);
    const winGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(1.12, 1.32),
      new THREE.MeshBasicMaterial({ color: 0xfff5d6 })
    );
    winGlass.rotation.y = Math.PI / 2;
    winGlass.position.x = 0.07;

    // บานหน้าต่างเปิดแง้มออกมาด้านในห้อง
    const sash = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.28, 0.56), matWood), 1.04);
    sash.position.set(0.24, 0, -0.25);
    sash.rotation.y = 0.55;
    winGroup.add(winFrame, winGlass, sash);
    roomGroup.add(winGroup);

    // ลำแสงแดดอุ่นส่องเฉียงผ่านหน้าต่างลงมาบนโต๊ะ
    const beamGeo = new THREE.ConeGeometry(1.45, 4.2, 4, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffe4a3,
      transparent: true,
      opacity: 0.11,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const sunBeam = new THREE.Mesh(beamGeo, beamMat);
    sunBeam.position.set(-0.6, 1.35, 0.25);
    sunBeam.rotation.z = -0.82;
    sunBeam.rotation.y = 0.35;
    roomGroup.add(sunBeam);

    // 4. กรอบรูปเล็กมุมห้อง + บอร์ดสืบสวนไม้ก๊อกโยงด้ายแดงบนผนังขวา
    const smallFrame = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.58), matWood), 1.04);
    smallFrame.position.set(-2.06, 2.05, -1.35);
    const smallPic = new THREE.Mesh(
      new THREE.PlaneGeometry(0.46, 0.6),
      new THREE.MeshBasicMaterial({ color: 0xcbd5e1 })
    );
    smallPic.rotation.y = Math.PI / 2;
    smallPic.position.set(-2.01, 2.05, -1.35);
    roomGroup.add(smallFrame, smallPic);

    const boardGroup = new THREE.Group();
    boardGroup.position.set(0.55, 1.98, -2.05);
    const boardOuter = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.18, 0.08), matWood), 1.025);
    const boardFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.72, 1.05),
      new THREE.MeshStandardMaterial({ map: corkTex, roughness: 0.85 })
    );
    boardFace.position.z = 0.045;
    boardGroup.add(boardOuter, boardFace);
    roomGroup.add(boardGroup);

    // 5. ตู้หนังสือไม้เตี้ยๆ + หนังสือหลากสี + กระถางต้นไม้เล็ก (มุมขวาตามภาพต้นแบบ)
    const shelfGroup = new THREE.Group();
    shelfGroup.position.set(1.35, 0, -1.65);

    const shelfBody = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 0.42), matWood), 1.03);
    shelfBody.position.y = 0.525;
    shelfBody.castShadow = true;
    shelfBody.receiveShadow = true;
    shelfGroup.add(shelfBody);

    // ช่องชั้นหนังสือ 2 ชั้น + สันหนังสือหลากสี
    const bookColors = [0xd97706, 0x2563eb, 0xdc2626, 0x059669, 0xeab308, 0x475569];
    [0.28, 0.72].forEach((shelfY, row) => {
      const cavity = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.34, 0.38), matDarkWood);
      cavity.position.set(0, shelfY, 0.03);
      shelfGroup.add(cavity);

      for (let b = 0; b < 5; b++) {
        const bw = 0.11;
        const bh = 0.26 + (b % 2) * 0.04;
        const book = inkOutline(
          new THREE.Mesh(
            new THREE.BoxGeometry(bw, bh, 0.32),
            new THREE.MeshStandardMaterial({ color: bookColors[(b + row * 2) % bookColors.length] })
          ),
          1.05
        );
        book.position.set(-0.34 + b * 0.14, shelfY - 0.16 + bh / 2, 0.05);
        shelfGroup.add(book);
      }
    });

    // กรอบรูปเล็ก + กระถางต้นไม้บนหลังตู้หนังสือ
    const miniFrame = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.05), matWood), 1.06);
    miniFrame.position.set(-0.22, 1.19, 0);
    miniFrame.rotation.y = 0.2;

    const pot = inkOutline(
      new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.18, 12), new THREE.MeshStandardMaterial({ color: 0xc2410c })),
      1.06
    );
    pot.position.set(0.24, 1.14, 0.02);

    const plant = inkOutline(
      new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), new THREE.MeshStandardMaterial({ color: 0x16a34a })),
      1.06
    );
    plant.position.set(0.24, 1.28, 0.02);
    shelfGroup.add(miniFrame, pot, plant);
    roomGroup.add(shelfGroup);

    // 6. โต๊ะทำงานไม้มีลิ้นชัก + โคมไฟแสงอุ่น + แก้วกาแฟ + เอกสาร + นาฬิกาพก (ฝั่งซ้ายหน้า)
    const deskGroup = new THREE.Group();
    deskGroup.position.set(-0.85, 0, 0.55);

    // ท็อปโต๊ะไม้
    const deskTop = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.09, 1.85), matWood), 1.02);
    deskTop.position.y = 0.78;
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    deskGroup.add(deskTop);

    // ตู้ลิ้นชักใต้โต๊ะฝั่งซ้าย
    const drawerBox = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.72, 0.58), matWood), 1.025);
    drawerBox.position.set(0, 0.36, 0.56);
    drawerBox.castShadow = true;
    deskGroup.add(drawerBox);

    // ขาโต๊ะอีกฝั่ง
    [[-0.45, -0.82], [0.45, -0.82]].forEach(([lx, lz]) => {
      const leg = inkOutline(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.74, 0.08), matDarkWood), 1.05);
      leg.position.set(lx, 0.37, lz);
      leg.castShadow = true;
      deskGroup.add(leg);
    });

    // โคมไฟตั้งโต๊ะส่องแสงสีเหลืองอุ่น
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-0.18, 0.83, 0.58);
    const lBase = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.04, 14), matBrass), 1.06);
    const lArm1 = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 8), matInk), 1.1);
    lArm1.position.set(-0.05, 0.16, 0);
    lArm1.rotation.z = 0.28;
    const lArm2 = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.3, 8), matInk), 1.1);
    lArm2.position.set(0.04, 0.38, -0.04);
    lArm2.rotation.z = -0.55;
    const lShade = inkOutline(new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.18, 14), matBrass), 1.05);
    lShade.position.set(0.16, 0.44, -0.1);
    lShade.rotation.set(0.4, 0, -0.75);

    const deskBulb = new THREE.PointLight(0xffcf6e, 1.35, 3.2);
    deskBulb.position.set(0.22, 0.34, -0.15);
    lampGroup.add(lBase, lArm1, lArm2, lShade, deskBulb);
    deskGroup.add(lampGroup);

    // แก้วกาแฟสีขาวบนโต๊ะ
    const mug = inkOutline(
      new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.14, 14), new THREE.MeshStandardMaterial({ color: 0xf8fafc })),
      1.06
    );
    mug.position.set(-0.05, 0.9, 0.12);
    deskGroup.add(mug);

    // กองเอกสารงานวิจัย + นาฬิกาพกทองเหลือง
    const paper1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.012, 0.48), new THREE.MeshStandardMaterial({ map: paperTex }));
    paper1.position.set(0.05, 0.832, -0.32);
    paper1.rotation.y = 0.18;

    const paper2 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.012, 0.48), new THREE.MeshStandardMaterial({ map: paperTex }));
    paper2.position.set(0.08, 0.842, -0.28);
    paper2.rotation.y = -0.12;

    const pocketWatch = inkOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 18), matBrass), 1.07);
    pocketWatch.position.set(0.24, 0.84, -0.68);
    deskGroup.add(paper1, paper2, pocketWatch);

    roomGroup.add(deskGroup);
    scene.add(roomGroup);

    function setDarkMode(isDark) {
      sunBeam.visible = !isDark;
      deskBulb.intensity = isDark ? 0.3 : 1.35;
    }

    return { roomGroup, setDarkMode };
  }

  return { build };
})();
