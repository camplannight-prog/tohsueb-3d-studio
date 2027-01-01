// character.js - 2.5D Hand-Drawn Ink & Cel-Shaded Character Sprite (iPad Safari Safe)
const StudioCharacter = (() => {
  // ฟังก์ชันวาดสี่เหลี่ยมมุมมนที่รองรับทุกเบราว์เซอร์ (แทน roundRect)
  function drawRoundRect(ctx, x, y, w, h, r) {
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

  function create(options = {}) {
    const isDetective = !!options.isDetective;
    const isFemale = !!options.isFemale;
    const shirtColor = options.shirtColor || '#f8fafc';
    const shadowColor = options.shadowColor || '#cbd5e1';

    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 4;

    let currentMood = 'neutral';
    let currentMouth = 0;
    let isBlinking = false;

    function drawCharacter() {
      ctx.clearRect(0, 0, 1024, 1024);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // เงาวงรีใต้เท้าบนพื้น
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.beginPath();
      ctx.ellipse(512, 955, 135, 28, 0, 0, Math.PI * 2);
      ctx.fill();

      // 1. ขาก้างปลาหมึกดำ + รองเท้า
      ctx.strokeStyle = '#14171d';
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.moveTo(465, 760);
      ctx.lineTo(455, 935);
      ctx.moveTo(559, 760);
      ctx.lineTo(569, 935);
      ctx.stroke();

      ctx.fillStyle = '#14171d';
      ctx.beginPath();
      ctx.ellipse(438, 940, 42, 20, -0.08, 0, Math.PI * 2);
      ctx.ellipse(586, 940, 42, 20, 0.08, 0, Math.PI * 2);
      ctx.fill();

      // ผมยาวด้านหลัง (กรณีตัวละครหญิง)
      if (isFemale) {
        ctx.fillStyle = '#1c2026';
        ctx.strokeStyle = '#14171d';
        ctx.lineWidth = 18;
        drawRoundRect(ctx, 330, 260, 364, 330, 110);
        ctx.fill();
        ctx.stroke();
      }

      // 2. ลำตัวและเสื้อผ้า (Cel-Shading)
      ctx.beginPath();
      ctx.moveTo(415, 535);
      ctx.lineTo(609, 535);
      ctx.lineTo(638, 770);
      ctx.quadraticCurveTo(512, 792, 386, 770);
      ctx.closePath();
      ctx.fillStyle = shirtColor;
      ctx.fill();

      ctx.save();
      ctx.clip();
      ctx.fillStyle = shadowColor;
      ctx.fillRect(545, 520, 120, 280);
      ctx.restore();

      ctx.strokeStyle = '#14171d';
      ctx.lineWidth = 18;
      ctx.stroke();

      // ปกเสื้อเชิ้ต + เนกไทดำ (เอกลักษณ์นักสืบ)
      if (isDetective) {
        ctx.fillStyle = '#ffffff';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(455, 535); ctx.lineTo(512, 585); ctx.lineTo(475, 610); ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(569, 535); ctx.lineTo(512, 585); ctx.lineTo(549, 610); ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#181b20';
        ctx.beginPath();
        ctx.moveTo(498, 578);
        ctx.lineTo(526, 578);
        ctx.lineTo(536, 715);
        ctx.lineTo(512, 742);
        ctx.lineTo(488, 715);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // เงาใต้คาง
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.beginPath();
      ctx.ellipse(512, 550, 95, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      // 3. หัวการ์ตูนลายเส้นหมึกดำ + แรเงา
      ctx.beginPath();
      ctx.arc(512, 365, 185, 0, Math.PI * 2);
      ctx.fillStyle = '#fbd8be';
      ctx.fill();

      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#eab896';
      ctx.beginPath();
      ctx.arc(475, 355, 195, -0.45, 0.65);
      ctx.lineTo(720, 560);
      ctx.lineTo(720, 150);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(244, 114, 114, 0.22)';
      ctx.beginPath();
      ctx.ellipse(415, 425, 28, 16, 0, 0, Math.PI * 2);
      ctx.ellipse(609, 425, 28, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#14171d';
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.arc(512, 365, 185, 0, Math.PI * 2);
      ctx.stroke();

      // 4. ทรงผมลายเส้นวาดมือ
      ctx.fillStyle = '#1c2026';
      ctx.strokeStyle = '#14171d';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(512, 358, 188, Math.PI * 1.03, Math.PI * 1.97);
      if (isDetective) {
        ctx.lineTo(635, 315);
        ctx.quadraticCurveTo(565, 285, 518, 325);
        ctx.quadraticCurveTo(465, 280, 385, 315);
      } else {
        ctx.quadraticCurveTo(512, 275, 325, 345);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (isDetective) {
        ctx.beginPath();
        ctx.moveTo(505, 174);
        ctx.quadraticCurveTo(525, 115, 565, 128);
        ctx.quadraticCurveTo(535, 150, 532, 176);
        ctx.fill();
        ctx.stroke();
      }

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(512, 355, 145, Math.PI * 1.22, Math.PI * 1.48);
      ctx.stroke();

      // 5. คิ้ว ดวงตา และปาก
      ctx.strokeStyle = '#14171d';
      ctx.fillStyle = '#14171d';
      ctx.lineWidth = 14;
      ctx.beginPath();
      if (currentMood === 'analyze') {
        ctx.moveTo(415, 345); ctx.lineTo(475, 362);
        ctx.moveTo(609, 345); ctx.lineTo(549, 362);
      } else if (currentMood === 'shock') {
        ctx.moveTo(415, 332); ctx.quadraticCurveTo(445, 312, 475, 332);
        ctx.moveTo(549, 332); ctx.quadraticCurveTo(579, 312, 609, 332);
      } else if (currentMood === 'happy') {
        ctx.moveTo(415, 340); ctx.quadraticCurveTo(445, 325, 475, 340);
        ctx.moveTo(549, 340); ctx.quadraticCurveTo(579, 325, 609, 340);
      } else {
        ctx.moveTo(418, 348); ctx.lineTo(472, 345);
        ctx.moveTo(552, 345); ctx.lineTo(606, 348);
      }
      ctx.stroke();

      if (isBlinking) {
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(422, 392); ctx.lineTo(472, 392);
        ctx.moveTo(552, 392); ctx.lineTo(602, 392);
        ctx.stroke();
      } else if (currentMood === 'happy') {
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(447, 398, 22, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(577, 398, 22, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      } else {
        const eyeR = currentMood === 'shock' ? 23 : 19;
        ctx.beginPath();
        ctx.arc(447, 392, eyeR, 0, Math.PI * 2);
        ctx.arc(577, 392, eyeR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(441, 385, 6, 0, Math.PI * 2);
        ctx.arc(571, 385, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#14171d';
      ctx.strokeStyle = '#14171d';
      ctx.lineWidth = 12;
      if (currentMouth === 0) {
        ctx.beginPath();
        if (currentMood === 'happy') {
          ctx.arc(512, 452, 28, 0.15 * Math.PI, 0.85 * Math.PI);
        } else if (currentMood === 'analyze') {
          ctx.moveTo(486, 468); ctx.quadraticCurveTo(512, 460, 538, 470);
        } else {
          ctx.moveTo(488, 465); ctx.lineTo(536, 465);
        }
        ctx.stroke();
      } else if (currentMouth === 1) {
        ctx.beginPath();
        ctx.ellipse(512, 468, 22, 14, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(512, 472, 26, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(512, 484, 15, 9, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. แขนก้างปลา มือก้อนกลม และพร็อพนักสืบ
      ctx.strokeStyle = '#14171d';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(402, 585);
      ctx.quadraticCurveTo(340, 650, 385, 700);
      ctx.stroke();

      const magLift = (currentMood === 'analyze') ? -85 : 0;
      ctx.beginPath();
      ctx.moveTo(622, 585);
      ctx.quadraticCurveTo(685, 645 + magLift * 0.5, 645, 695 + magLift);
      ctx.stroke();

      if (isDetective) {
        ctx.save();
        ctx.translate(365, 685);
        ctx.rotate(-0.18);
        ctx.fillStyle = '#E5A93C';
        ctx.strokeStyle = '#14171d';
        ctx.lineWidth = 12;
        drawRoundRect(ctx, -55, -70, 110, 140, 12);
        ctx.fill();
        ctx.stroke();
        for (let y = -45; y <= 45; y += 22) {
          ctx.beginPath();
          ctx.moveTo(-65, y); ctx.lineTo(-45, y);
          ctx.stroke();
        }
        ctx.restore();

        ctx.save();
        ctx.translate(655, 675 + magLift);
        ctx.rotate(0.35);
        ctx.strokeStyle = '#14171d';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(0, 15); ctx.lineTo(0, 85);
        ctx.stroke();

        ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(0, -35, 48, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#14171d';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, -35, 55, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = '#fbd8be';
      ctx.strokeStyle = '#14171d';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(388, 702, 26, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.arc(645, 695 + magLift, 26, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      ctx.restore();
      texture.needsUpdate = true;
    }

    drawCharacter();

    const planeGeo = new THREE.PlaneGeometry(2.5, 2.5);
    const planeMat = new THREE.MeshStandardMaterial({
      map: texture,
      transparent: true,
      alphaTest: 0.1,
      roughness: 0.85,
      metalness: 0.0
    });
    const mesh = new THREE.Mesh(planeGeo, planeMat);
    mesh.position.y = 1.25;
    mesh.castShadow = true;

    function update(t, voiceLevel = 0, mood = 'neutral') {
      const targetMouth = voiceLevel > 0.45 ? 2 : (voiceLevel > 0.15 ? 1 : 0);
      const cycle = t % 3.4;
      const targetBlink = (cycle > 3.25);

      if (targetMood !== currentMood || targetMouth !== currentMouth || targetBlink !== isBlinking) {
        currentMood = mood;
        currentMouth = targetMouth;
        isBlinking = targetBlink;
        drawCharacter();
      }

      mesh.position.y = 1.25 + Math.abs(Math.sin(t * 4.5)) * 0.035;
      mesh.rotation.z = Math.sin(t * 2.2) * 0.03;
    }

    return { mesh, update };
  }

  return { create };
})();
