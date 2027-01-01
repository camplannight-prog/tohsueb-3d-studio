// textures.js - Hand-Crafted Isometric Diorama Textures
const StudioTextures = (() => {
  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return [c, c.getContext('2d')];
  }

  // 1. พื้นไม้กระดานเรียงแผ่นมีเส้นหมึกดำ
  function createPlankWoodTexture() {
    const [c, ctx] = makeCanvas(512, 512);
    ctx.fillStyle = '#b07d4f';
    ctx.fillRect(0, 0, 512, 512);

    const rows = 8;
    const rowH = 512 / rows;
    for (let r = 0; r < rows; r++) {
      const y = r * rowH;
      // สลับเฉดสีแผ่นไม้แต่ละแถว
      ctx.fillStyle = r % 2 === 0 ? 'rgba(255, 230, 195, 0.08)' : 'rgba(60, 35, 15, 0.08)';
      ctx.fillRect(0, y, 512, rowH);

      // เสี้ยนไม้บางๆ
      ctx.strokeStyle = 'rgba(55, 30, 12, 0.16)';
      ctx.lineWidth = 2;
      for (let s = 0; s < 4; s++) {
        ctx.beginPath();
        ctx.moveTo(0, y + 12 + s * 14);
        ctx.lineTo(512, y + 12 + s * 14);
        ctx.stroke();
      }

      // เส้นร่องแผ่นไม้สีหมึกเข้ม
      ctx.fillStyle = '#2b1d12';
      ctx.fillRect(0, y, 512, 3);

      // รอยต่อแนวตั้งสลับฟันปลา
      const jointX = ((r * 170) + 90) % 512;
      ctx.fillRect(jointX, y, 3, rowH);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // 2. ผนังปูนสีครีมอบอุ่นมีแสงเงาไล่ระดับ
  function createWarmWallTexture() {
    const [c, ctx] = makeCanvas(512, 512);
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#efe5d4');
    grad.addColorStop(1, '#dfd1bc');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // เม็ดกระดาษ/ปูนละเอียด
    for (let i = 0; i < 3000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(130, 110, 85, 0.06)' : 'rgba(255, 255, 255, 0.12)';
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }

    const tex = new THREE.CanvasTexture(c);
    return tex;
  }

  // 3. บอร์ดไม้ก๊อกพร้อมโพสต์อิทและด้ายแดงโยงเบาะแส
  function createCorkBoardTexture() {
    const [c, ctx] = makeCanvas(512, 320);
    ctx.fillStyle = '#c89258';
    ctx.fillRect(0, 0, 512, 320);

    // จุดลายไม้ก๊อก
    for (let i = 0; i < 1200; i++) {
      ctx.fillStyle = 'rgba(80, 45, 15, 0.12)';
      ctx.fillRect(Math.random() * 512, Math.random() * 320, 3, 3);
    }

    const notes = [
      { x: 55,  y: 45,  w: 85, h: 95, col: '#fef08a', rot: -0.06 },
      { x: 205, y: 38,  w: 90, h: 90, col: '#ffffff', rot: 0.04 },
      { x: 355, y: 50,  w: 85, h: 95, col: '#fecdd3', rot: -0.05 },
      { x: 85,  y: 175, w: 90, h: 85, col: '#ffffff', rot: 0.07 },
      { x: 235, y: 170, w: 85, h: 90, col: '#fef08a', rot: -0.04 },
      { x: 365, y: 180, w: 85, h: 85, col: '#ffffff', rot: 0.05 }
    ];

    // วาดกระดาษโพสต์อิท
    notes.forEach(n => {
      ctx.save();
      ctx.translate(n.x + n.w / 2, n.y + n.h / 2);
      ctx.rotate(n.rot);
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(-n.w / 2 + 4, -n.h / 2 + 5, n.w, n.h);
      ctx.fillStyle = n.col;
      ctx.strokeStyle = '#1e1b18';
      ctx.lineWidth = 3;
      ctx.fillRect(-n.w / 2, -n.h / 2, n.w, n.h);
      ctx.strokeRect(-n.w / 2, -n.h / 2, n.w, n.h);

      // เส้นข้อความจำลองบนกระดาษ
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-n.w / 2 + 12, -n.h / 2 + 22, n.w - 24, 4);
      ctx.fillRect(-n.w / 2 + 12, -n.h / 2 + 34, n.w - 34, 4);
      ctx.fillRect(-n.w / 2 + 12, -n.h / 2 + 46, n.w - 28, 4);
      ctx.restore();
    });

    // โยงด้ายแดงเชื่อมเบาะแส
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(98, 60);
    ctx.lineTo(250, 55);
    ctx.lineTo(395, 200);
    ctx.moveTo(250, 55);
    ctx.lineTo(130, 195);
    ctx.lineTo(275, 190);
    ctx.lineTo(395, 70);
    ctx.stroke();

    // หมุดปักสีแดง
    [[98, 60], [250, 55], [395, 70], [130, 195], [275, 190], [395, 200]].forEach(([px, py]) => {
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#1e1b18';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    return new THREE.CanvasTexture(c);
  }

  // 4. แผ่นเอกสารงานวิจัยบนโต๊ะ
  function createPaperTexture() {
    const [c, ctx] = makeCanvas(256, 320);
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(0, 0, 256, 320);
    ctx.strokeStyle = '#1e1b18';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 250, 314);

    ctx.fillStyle = '#E5A93C';
    ctx.fillRect(24, 28, 130, 16);
    ctx.fillStyle = '#475569';
    for (let y = 64; y < 270; y += 22) {
      ctx.fillRect(24, y, 200 - (y % 40), 7);
    }
    return new THREE.CanvasTexture(c);
  }

  return { createPlankWoodTexture, createWarmWallTexture, createCorkBoardTexture, createPaperTexture };
})();
