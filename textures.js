// textures.js - Realistic Procedural Textures & Noise Bump Maps (v30 Final)
const StudioTextures = (() => {
  function createNoiseBumpTexture(strength = 45) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 128 + (Math.random() - 0.5) * strength;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  }

  function createPlankWoodTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#b98350';
    ctx.fillRect(0, 0, 512, 512);

    const plankH = 64;
    for (let y = 0; y < 512; y += plankH) {
      const shade = ((y / plankH) % 2 === 0) ? 7 : -7;
      ctx.fillStyle = `rgb(${185 + shade}, ${131 + shade}, ${80 + shade})`;
      ctx.fillRect(0, y, 512, plankH);

      ctx.strokeStyle = 'rgba(55, 30, 10, 0.16)';
      ctx.lineWidth = 1.5;
      for (let g = 0; g < 20; g++) {
        ctx.beginPath();
        const gy = y + Math.random() * plankH;
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(170, gy + (Math.random() - 0.5) * 6, 340, gy + (Math.random() - 0.5) * 6, 512, gy);
        ctx.stroke();
      }

      ctx.strokeStyle = '#331e0d';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(0, y, 512, plankH);
    }
    return new THREE.CanvasTexture(c);
  }

  function createWarmWallTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#dfd2bc';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(80,60,40,0.07)';
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }
    return new THREE.CanvasTexture(c);
  }

  function createCorkBoardTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#a86f3a';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 8000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(50,25,8,0.14)' : 'rgba(255,220,180,0.1)';
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
    }
    const notes = [
      { x: 60, y: 60, w: 95, h: 85, col: '#fef08a' },
      { x: 220, y: 50, w: 105, h: 90, col: '#ffffff' },
      { x: 365, y: 80, w: 90, h: 85, col: '#fecaca' },
      { x: 110, y: 240, w: 110, h: 95, col: '#bae6fd' },
      { x: 300, y: 260, w: 105, h: 90, col: '#fef08a' }
    ];
    notes.forEach(n => {
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(n.x + 5, n.y + 6, n.w, n.h);
      ctx.fillStyle = n.col;
      ctx.fillRect(n.x, n.y, n.w, n.h);
    });
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(108, 95); ctx.lineTo(270, 90); ctx.lineTo(405, 115);
    ctx.lineTo(350, 295); ctx.lineTo(165, 280); ctx.lineTo(108, 95);
    ctx.stroke();
    return new THREE.CanvasTexture(c);
  }

  function createPaperTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#94a3b8';
    for (let y = 36; y < 220; y += 22) {
      ctx.fillRect(28, y, 160 + (y % 40), 6);
    }
    return new THREE.CanvasTexture(c);
  }

  return {
    createNoiseBumpTexture,
    createPlankWoodTexture,
    createWarmWallTexture,
    createCorkBoardTexture,
    createPaperTexture
  };
})();
