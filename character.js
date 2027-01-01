// character.js - Bright Crisp 2.5D Sticker Character Loader & Voice-Reactive Rigging
const StudioCharacter = (() => {
  const loader = new THREE.TextureLoader();

  function create(options = {}) {
    const imgFile = options.file || 'detective.png';
    const heightScale = options.height || 1.68;
    const baseZ = options.z || 0;
    const baseX = options.x || 0;

    const tex = loader.load(imgFile + '?v=' + Date.now());
    tex.anisotropy = 8;
    tex.encoding = THREE.sRGBEncoding;

    const geo = new THREE.PlaneGeometry(heightScale, heightScale);
    geo.translate(0, heightScale * 0.5, 0);

    // ใช้ emissiveMap ช่วยดันความสว่างให้ขอบสติกเกอร์ขาวใสและสีสันคมชัด ไม่โดนแสงในห้องกดจนมืด
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.72,
      transparent: true,
      alphaTest: 0.2,
      roughness: 0.85,
      metalness: 0.0,
      side: THREE.DoubleSide
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(baseX, 0, baseZ);
    mesh.castShadow = true;

    // เงาตกกระทบตามรูปทรงตัวละครจริง
    mesh.customDepthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: tex,
      alphaTest: 0.2
    });

    const checkImg = setInterval(() => {
      if (tex.image && tex.image.width > 0) {
        const aspect = tex.image.width / tex.image.height;
        mesh.scale.x = aspect;
        mesh.userData.baseScaleX = aspect;
        clearInterval(checkImg);
      }
    }, 50);

    function update(t, voiceLevel = 0, isSpeaking = false) {
      const bx = mesh.userData.baseScaleX || 1;
      const breath = Math.sin(t * 3.5) * 0.015;
      const talkBounce = isSpeaking ? (voiceLevel * 0.065) : 0;

      mesh.scale.set(
        bx * (1 - breath * 0.5 - talkBounce * 0.35),
        1 + breath + talkBounce,
        1
      );

      const tiltSpeed = isSpeaking ? 6.5 : 2.2;
      const tiltAmp = isSpeaking ? (0.02 + voiceLevel * 0.045) : 0.015;
      mesh.rotation.z = Math.sin(t * tiltSpeed) * tiltAmp;
    }

    function setPos(x, y, z) {
      mesh.position.set(x, y, z);
    }

    function setBrightness(val) {
      mat.emissiveIntensity = val;
    }

    return { mesh, update, setPos, setBrightness };
  }

  return { create };
})();
