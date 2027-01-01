// environment.js - Full 3D Detective & Cafe World
const StudioEnvironment = (() => {
  function build(scene) {
    const woodTex = StudioTextures.createWoodTexture();
    const wallTex = StudioTextures.createWallTexture();
    const monitorData = StudioTextures.createMonitorScreen();

    const matWood = new THREE.MeshToonMaterial({ map: woodTex });
    const matWall = new THREE.MeshToonMaterial({ map: wallTex });
    const matFloor = new THREE.MeshToonMaterial({ color: 0x3b4252 });
    const matDarkMetal = new THREE.MeshToonMaterial({ color: 0x222730 });
    const matCork = new THREE.MeshToonMaterial({ color: 0xc9965b });
    const matMustard = new THREE.MeshToonMaterial({ color: 0xE5A93C });

    // 1. พื้นและผนังห้องสืบสวนโทนอบอุ่น
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), matFloor);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(20, 12), matWall);
    backWall.position.set(0, 5, -3.5);
    backWall.receiveShadow = true;
    scene.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), matWall);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-5.5, 5, 1);
    scene.add(leftWall);

    // 2. หน้าต่างแสงแดดด้านซ้าย (สร้างมิติแสงคาเฟ่)
    const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.2, 2.4), matDarkMetal);
    windowFrame.position.set(-5.4, 2.6, -0.5);
    const windowGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 3.0),
      new THREE.MeshBasicMaterial({ color: 0xfff5d6 })
    );
    windowGlass.rotation.y = Math.PI / 2;
    windowGlass.position.set(-5.31, 2.6, -0.5);
    scene.add(windowFrame, windowGlass);

    // 3. บอร์ดสืบสวนไม้ก๊อกด้านหลัง (แปะกระดาษเบาะแส + ด้ายแดง)
    const boardGroup = new THREE.Group();
    boardGroup.position.set(0, 2.55, -3.42);
    const boardFrame = StudioCharacter.addOutline(new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.9, 0.08), matWood), 1.02);
    const boardInner = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.7, 0.09), matCork);
    boardGroup.add(boardFrame, boardInner);

    // โพสต์อิทเบาะแสสีเหลือง/ขาว/ชมพูบนบอร์ด
    const notePositions = [
      [-1.0, 0.35, 0xfef08a], [-0.2, 0.45, 0xffffff], [0.85, 0.3, 0xfecdd3],
      [-0.7, -0.3, 0xffffff], [0.3, -0.25, 0xfef08a], [1.05, -0.35, 0xffffff]
    ];
    notePositions.forEach(([nx, ny, col], idx) => {
      const note = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.38, 0.02),
        new THREE.MeshBasicMaterial({ color: col })
      );
      note.position.set(nx, ny, 0.06);
      note.rotation.z = (idx % 2 === 0 ? 1 : -1) * 0.08;
      boardGroup.add(note);
    });
    scene.add(boardGroup);

    // 4. โต๊ะทำงาน/โต๊ะคาเฟ่ + เก้าอี้
    const deskGroup = new THREE.Group();
    const deskTop = StudioCharacter.addOutline(new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.14, 1.75), matWood), 1.015);
    deskTop.position.set(0, 0.88, 0.55);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    deskGroup.add(deskTop);

    // ขาโต๊ะ 4 ขา
    [[-1.6, -0.2], [1.6, -0.2], [-1.6, 1.3], [1.6, 1.3]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.88, 0.1), matDarkMetal);
      leg.position.set(lx, 0.44, lz);
      deskGroup.add(leg);
    });
    scene.add(deskGroup);

    // 5. จอคอมพิวเตอร์ตั้งโต๊ะ 3D (หันหน้าเข้าหานักสืบ เพื่อใช้มุม Over-the-Shoulder)
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(0.85, 0.95, 0.85);
    monitorGroup.rotation.y = -2.45; // หันจอเข้าหานักสืบและกล้องมุมเฉียง

    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.25, 0.12), matDarkMetal);
    stand.position.y = 0.12;
    const bezel = StudioCharacter.addOutline(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 0.06), matDarkMetal), 1.03);
    bezel.position.y = 0.52;
    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.06, 0.64),
      new THREE.MeshBasicMaterial({ map: monitorData.tex })
    );
    screenPlane.position.set(0, 0.52, 0.032);
    monitorGroup.add(stand, bezel, screenPlane);
    scene.add(monitorGroup);

    // 6. โคมไฟตั้งโต๊ะ + แก้วกาแฟควันลอย (Particle System)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-1.35, 0.95, 0.35);
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.06, 16), matDarkMetal);
    const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 10), matDarkMetal);
    lampPole.position.y = 0.27;
    const lampShade = StudioCharacter.addOutline(new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.24, 16), matMustard), 1.04);
    lampShade.position.set(0.08, 0.55, 0.05);
    lampShade.rotation.z = -0.3;
    lampGroup.add(lampBase, lampPole, lampShade);
    scene.add(lampGroup);

    // แก้วกาแฟ + ควันลอย
    const mug = StudioCharacter.addOutline(
      new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.18, 16), new THREE.MeshToonMaterial({ color: 0xffffff })),
      1.05
    );
    mug.position.set(-0.85, 1.04, 0.85);
    scene.add(mug);

    const steamParticles = [];
    const steamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 });
    for (let i = 0; i < 6; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), steamMat.clone());
      p.position.set(-0.85 + (Math.random() - 0.5) * 0.05, 1.15 + i * 0.08, 0.85);
      p.userData.offset = i * 0.9;
      scene.add(p);
      steamParticles.push(p);
    }

    function updateEnvironment(t, isDarkMode) {
      backWall.material.color.setHex(isDarkMode ? 0x1a1e26 : 0xffffff);
      leftWall.material.color.setHex(isDarkMode ? 0x151820 : 0xffffff);
      windowGlass.material.color.setHex(isDarkMode ? 0x1e293b : 0xfff5d6);

      // ขยับควันกาแฟลอยขึ้นเรื่อยๆ
      steamParticles.forEach(p => {
        const cycle = (t * 0.6 + p.userData.offset) % 1;
        p.position.y = 1.15 + cycle * 0.45;
        p.position.x = -0.85 + Math.sin(t * 2 + p.userData.offset) * 0.04;
        p.material.opacity = (1 - cycle) * 0.4;
        const s = 0.6 + cycle * 0.9;
        p.scale.set(s, s, s);
      });
    }

    return { monitorGroup, monitorData, updateEnvironment };
  }

  return { build };
})();
