// textures.js - Procedural PBR & Toon Textures
const StudioTextures = (() => {
  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return [c, c.getContext('2d')];
  }

  // 1. ลายเสี้ยนไม้สำหรับโต๊ะสืบสวนและเก้าอี้
  function createWoodTexture() {
    const [c, ctx] = makeCanvas(512, 512);
    ctx.fillStyle = '#9c6644';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(65, 38, 20, 0.14)' : 'rgba(220, 175, 130, 0.1)';
      ctx.fillRect(0, i * 6, 512, 2 + (i % 3));
    }
    // เส้นรอยต่อแผ่นไม้
    ctx.fillStyle = 'rgba(45, 25, 12, 0.35)';
    ctx.fillRect(0, 170, 512, 3);
    ctx.fillRect(0, 340, 512, 3);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // 2. ลายผ้าถักละเอียดสำหรับเสื้อผ้า
  function createFabricTexture(baseHex, lineHex) {
    const [c, ctx] = makeCanvas(256, 256);
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = lineHex;
    ctx.lineWidth = 1;
    for (let x = 0; x < 256; x += 6) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke();
    }
    for (let y = 0; y < 256; y += 6) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  }

  // 3. พื้นผิวผนังสีครีมอบอุ่นสไตล์สตูดิโอ
  function createWallTexture() {
    const [c, ctx] = makeCanvas(512, 512);
    ctx.fillStyle = '#efe6d5';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(180,165,140,0.08)' : 'rgba(255,255,255,0.15)';
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // 4. หน้าจอคอมพิวเตอร์ 3D (อัปเดตภาพตามฉากได้สดๆ)
  function createMonitorScreen() {
    const [c, ctx] = makeCanvas(512, 320);
    const tex = new THREE.CanvasTexture(c);

    function updateScreen(mode) {
      // พื้นหลังจอ
      ctx.fillStyle = mode === 'danger' ? '#1a0b10' : '#18202c';
      ctx.fillRect(0, 0, 512, 320);

      // แถบหัวหน้าต่างสไตล์เอกสารคดี
      ctx.fillStyle = mode === 'danger' ? '#d92638' : '#E5A93C';
      ctx.fillRect(0, 0, 512, 34);
      ctx.fillStyle = '#141920';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('CASE #C01 // RESEARCH DATABASE', 16, 23);

      ctx.fillStyle = '#f8fafc';
      if (mode === 'journal') {
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('Journal of Research in Personality', 24, 82);
        ctx.fillStyle = '#E5A93C';
        ctx.fillRect(24, 96, 360, 5);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '18px sans-serif';
        ctx.fillText('• Speed Dating Study (3 Mins / Round)', 24, 145);
        ctx.fillText('• Sample: 129 University Students', 24, 182);
        ctx.fillText('• Total Interactions: 561 Dates', 24, 219);
        ctx.fillStyle = '#FFD24C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('STATUS: SECOND-DATE SELECTION HIGH', 24, 272);
      } else if (mode === 'stats') {
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SECOND DATE REQUEST RATE (%)', 24, 72);
        // วาดกราฟแท่งบนจอคอม
        ctx.fillStyle = '#64748b'; ctx.fillRect(60, 210, 80, 70);
        ctx.fillStyle = '#E5A93C'; ctx.fillRect(210, 140, 80, 140);
        ctx.fillStyle = '#ff4757'; ctx.fillRect(360, 115, 80, 165);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 18px sans-serif';
        ctx.fillText('Normal', 68, 302);
        ctx.fillText('+25%', 225, 130);
        ctx.fillText('Psycho', 218, 302);
        ctx.fillText('+28%', 375, 105);
        ctx.fillText('Sadist', 372, 302);
      } else if (mode === 'danger') {
        ctx.fillStyle = '#ff4757';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('WARNING: PERSONALITY ILLUSION', 24, 110);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '20px sans-serif';
        ctx.fillText('First 3 Mins = Superficial Charm', 24, 165);
        ctx.fillText('Hidden Trait = Lack of Empathy', 24, 205);
      } else {
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('@tohsueb.clue', 24, 130);
        ctx.fillStyle = '#E5A93C';
        ctx.font = '18px sans-serif';
        ctx.fillText('Human Psychology & Behavioral Investigation', 24, 170);
      }
      tex.needsUpdate = true;
    }

    updateScreen('journal');
    return { tex, updateScreen };
  }

  return { createWoodTexture, createFabricTexture, createWallTexture, createMonitorScreen };
})();
