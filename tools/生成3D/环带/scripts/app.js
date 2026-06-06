const OrbitControls = THREE.OrbitControls;
    const GLTFLoader = THREE.GLTFLoader;

    const stage = document.getElementById("stage");

    const ui = {
      tabButtons: document.querySelectorAll(".tab-button"),
      stepButtons: document.querySelectorAll(".step-tab-button"),
      step1Panel: document.getElementById("step1Panel"),
      step2Panel: document.getElementById("step2Panel"),
      axisPanel: document.getElementById("axisPanel"),
      diskPanel: document.getElementById("diskPanel"),
      assetDock: document.querySelector(".asset-dock"),
      dockToggle: document.getElementById("dockToggle"),
      dockTabButtons: document.querySelectorAll(".dock-tab"),
      dockGrid: document.getElementById("dockGrid"),
      pauseRotation: document.getElementById("pauseRotation"),
      viewAxisParallel: document.getElementById("viewAxisParallel"),
      viewBeautyAngle: document.getElementById("viewBeautyAngle"),
      exportButtons: document.querySelectorAll(".export-trigger"),
      exportFormats: document.querySelectorAll(".export-format"),
      videoRecordButtons: document.querySelectorAll(".video-record-start"),
      unitStyleButtons: document.querySelectorAll("[data-unit-style]"),
      unitAssetPanel: document.getElementById("unitAssetPanel"),
      unitName: document.getElementById("unitName"),
      newUnit: document.getElementById("newUnit"),
      updateUnitPreview: document.getElementById("updateUnitPreview"),
      unitAssetName: document.getElementById("unitAssetName"),
      removeUnitAsset: document.getElementById("removeUnitAsset"),
      unitUpload: document.getElementById("unitUpload"),
      unitUseMask: document.getElementById("unitUseMask"),
      unitWarpToRing: document.getElementById("unitWarpToRing"),
      unitWarpSeamlessRow: document.getElementById("unitWarpSeamlessRow"),
      unitWarpSeamless: document.getElementById("unitWarpSeamless"),
      openMaterialEditor: document.getElementById("openMaterialEditor"),
      materialEditorOverlay: document.getElementById("materialEditorOverlay"),
      materialPanel: document.getElementById("materialPanel"),
      materialPanelHandle: document.getElementById("materialPanelHandle"),
      closeMaterialEditor: document.getElementById("closeMaterialEditor"),
      gradientLine: document.getElementById("gradientLine"),
      gradientStart: document.getElementById("gradientStart"),
      gradientEnd: document.getElementById("gradientEnd"),
      materialTopView: document.getElementById("materialTopView"),
      materialFrontView: document.getElementById("materialFrontView"),
      materialColorA: document.getElementById("materialColorA"),
      materialColorB: document.getElementById("materialColorB"),
      materialNoise: document.getElementById("materialNoise"),
      materialNoiseScale: document.getElementById("materialNoiseScale"),
      materialRoughness: document.getElementById("materialRoughness"),
      materialMetallic: document.getElementById("materialMetallic"),
      materialEmission: document.getElementById("materialEmission"),
      materialPaper: document.getElementById("materialPaper"),
      materialOpacity: document.getElementById("materialOpacity"),
      materialBlend: document.getElementById("materialBlend"),
      applyMaterialEdit: document.getElementById("applyMaterialEdit"),
      unitConnection: document.getElementById("unitConnection"),
      unitStaggerAngleRow: document.getElementById("unitStaggerAngleRow"),
      unitConnectionRow: document.getElementById("unitConnectionRow"),
      unitDensityRow: document.getElementById("unitDensityRow"),
      unitRingAngleRow: document.getElementById("unitRingAngleRow"),
      unitAnglePanel: document.getElementById("unitAnglePanel"),
      pipePanel: document.getElementById("pipePanel"),
      pipeRadialDirection: document.getElementById("pipeRadialDirection"),
      pipeRadialLength: document.getElementById("pipeRadialLength"),
      pipeRadialLengthNum: document.getElementById("pipeRadialLengthNum"),
      pipeAxisDirection: document.getElementById("pipeAxisDirection"),
      pipeAxisLength: document.getElementById("pipeAxisLength"),
      pipeAxisLengthNum: document.getElementById("pipeAxisLengthNum"),
      pipeRingAngle: document.getElementById("pipeRingAngle"),
      pipeRingAngleNum: document.getElementById("pipeRingAngleNum"),
      pipeRingAngleRow: document.getElementById("pipeRingAngleRow"),
      pipeGapAngle: document.getElementById("pipeGapAngle"),
      pipeGapAngleNum: document.getElementById("pipeGapAngleNum"),
      pipeGapAngleRow: document.getElementById("pipeGapAngleRow"),
      unitGapAngle: document.getElementById("unitGapAngle"),
      unitGapAngleNum: document.getElementById("unitGapAngleNum"),
      unitGapAngleRow: document.getElementById("unitGapAngleRow"),
      pipeArrayCountRow: document.getElementById("pipeArrayCountRow"),
      pipeArrayCount: document.getElementById("pipeArrayCount"),
      pipeArrayCountNum: document.getElementById("pipeArrayCountNum"),
      pipeArraySpacingRow: document.getElementById("pipeArraySpacingRow"),
      pipeArraySpacing: document.getElementById("pipeArraySpacing"),
      pipeArraySpacingNum: document.getElementById("pipeArraySpacingNum"),
      pipeRadialArrayCountRow: document.getElementById("pipeRadialArrayCountRow"),
      pipeRadialArrayCount: document.getElementById("pipeRadialArrayCount"),
      pipeRadialArrayCountNum: document.getElementById("pipeRadialArrayCountNum"),
      pipeRadialArraySpacingRow: document.getElementById("pipeRadialArraySpacingRow"),
      pipeRadialArraySpacing: document.getElementById("pipeRadialArraySpacing"),
      pipeRadialArraySpacingNum: document.getElementById("pipeRadialArraySpacingNum"),
      pipeArrayTwistRow: document.getElementById("pipeArrayTwistRow"),
      pipeArrayTwist: document.getElementById("pipeArrayTwist"),
      pipeArrayTwistNum: document.getElementById("pipeArrayTwistNum"),
      openPipeMaterialEditor: document.getElementById("openPipeMaterialEditor"),
      pipeOpacity: document.getElementById("pipeOpacity"),
      pipeOpacityNum: document.getElementById("pipeOpacityNum"),
      unitRadius: document.getElementById("unitRadius"),
      unitRadiusNum: document.getElementById("unitRadiusNum"),
      unitDensity: document.getElementById("unitDensity"),
      unitDensityNum: document.getElementById("unitDensityNum"),
      unitRingAngle: document.getElementById("unitRingAngle"),
      unitRingAngleNum: document.getElementById("unitRingAngleNum"),
      unitStaggerAngle: document.getElementById("unitStaggerAngle"),
      unitStaggerAngleNum: document.getElementById("unitStaggerAngleNum"),
      unitRotX: document.getElementById("unitRotX"),
      unitRotXNum: document.getElementById("unitRotXNum"),
      unitRotY: document.getElementById("unitRotY"),
      unitRotYNum: document.getElementById("unitRotYNum"),
      unitRotZ: document.getElementById("unitRotZ"),
      unitRotZNum: document.getElementById("unitRotZNum"),
      unitVisible: document.getElementById("unitVisible"),
      unitSize: document.getElementById("unitSize"),
      unitSizeNum: document.getElementById("unitSizeNum"),
      unitOpacity: document.getElementById("unitOpacity"),
      unitOpacityNum: document.getElementById("unitOpacityNum"),

      axisName: document.getElementById("axisName"),
      rotationSpeed: document.getElementById("rotationSpeed"),
      rotationSpeedNum: document.getElementById("rotationSpeedNum"),
      newAxis: document.getElementById("newAxis"),
      axisVisible: document.getElementById("axisVisible"),
      axisStyle: document.getElementById("axisStyle"),
      axisOpacity: document.getElementById("axisOpacity"),
      axisOpacityNum: document.getElementById("axisOpacityNum"),
      axisColor: document.getElementById("axisColor"),
      axisColorPicker: document.getElementById("axisColorPicker"),
      axisThickness: document.getElementById("axisThickness"),
      axisThicknessNum: document.getElementById("axisThicknessNum"),
      axisZeroOffset: document.getElementById("axisZeroOffset"),
      axisZeroOffsetNum: document.getElementById("axisZeroOffsetNum"),
      axisPositiveLength: document.getElementById("axisPositiveLength"),
      axisPositiveLengthNum: document.getElementById("axisPositiveLengthNum"),
      axisNegativeLength: document.getElementById("axisNegativeLength"),
      axisNegativeLengthNum: document.getElementById("axisNegativeLengthNum"),
      showPositiveTip: document.getElementById("showPositiveTip"),
      showNegativeTip: document.getElementById("showNegativeTip"),
      showCenterPoint: document.getElementById("showCenterPoint"),
      pointSize: document.getElementById("pointSize"),
      pointSizeNum: document.getElementById("pointSizeNum"),
      axisTilt: document.getElementById("axisTilt"),
      axisTiltNum: document.getElementById("axisTiltNum"),
      axisYaw: document.getElementById("axisYaw"),
      axisYawNum: document.getElementById("axisYawNum"),

      diskName: document.getElementById("diskName"),
      newDisk: document.getElementById("newDisk"),
      diskVisible: document.getElementById("diskVisible"),
      diskOpacity: document.getElementById("diskOpacity"),
      diskOpacityNum: document.getElementById("diskOpacityNum"),
      diskRadius: document.getElementById("diskRadius"),
      diskRadiusNum: document.getElementById("diskRadiusNum"),
      diskColorMode: document.getElementById("diskColorMode"),
      diskInnerColor: document.getElementById("diskInnerColor"),
      diskInnerColorPicker: document.getElementById("diskInnerColorPicker"),
      diskOuterColor: document.getElementById("diskOuterColor"),
      diskOuterColorPicker: document.getElementById("diskOuterColorPicker"),
      openDiskMaterialEditor: document.getElementById("openDiskMaterialEditor"),
      diskNormalAngle: document.getElementById("diskNormalAngle"),
      diskNormalAngleNum: document.getElementById("diskNormalAngleNum"),
      resetDiskNormal: document.getElementById("resetDiskNormal")
    };

    const state = {
      axisVisible: true,
      axisStyle: "solid",
      axisOpacity: 0.86,
      axisColor: "#ffffff",
      axisThickness: 0.004,
      axisZeroOffset: 0,
      axisPositiveLength: 1.75,
      axisNegativeLength: 1.25,
      showPositiveTip: false,
      showNegativeTip: false,
      showCenterPoint: false,
      pointSize: 0.045,
      axisTilt: 0,
      axisYaw: 0,
      unitCenterOffset: 0,
      rotationSpeed: 0.72,
      rotationPaused: false,

      diskVisible: false,
      diskOpacity: 0.24,
      diskRadius: 1.64,
      diskColorMode: "solid",
      diskInnerColor: "#ffffff",
      diskOuterColor: "#3f7dff",
      diskNormalAngle: 0,

      activeStep: "step1",
      unitStyle: "discrete",
      unitConnection: "x",
      unitStagger: "off",
      unitStaggerEnabled: true,
      unitRadius: 1.64,
      unitDensity: 0.56,
      unitRingAngle: 270,
      unitStaggerAngle: 12,
      pipeRadialDirection: "in",
      pipeRadialLength: 0,
      pipeAxisDirection: "positive",
      pipeAxisLength: 0,
      pipeGapAngle: 0,
      unitGapAngle: 0,
      pipeArrayCount: 1,
      pipeArraySpacing: 0.5,
      pipeRadialArrayCount: 1,
      pipeRadialArraySpacing: 0.35,
      pipeArrayTwist: 0,
      unitRotX: 0,
      unitRotY: 0,
      unitRotZ: 0,
      unitSize: 0.46,
      unitOpacity: 0.96,
      unitVisible: false,
      unitAspect: 1,
      unitSource: "image",
      unitReady: false,
      unitYaw: 0,
      unitPitch: 0,
      draggingUnit: false,
      unitDragStart: null,
      unitImage: null,
      unitTexture: null,
      unitModel: null,
      unitAssetName: "默认素材",
      unitMaskEnabled: false,
      unitWarpToRing: false,
      unitWarpSeamless: false,
      unitMaskImage: null,
      materialEditorOpen: false,
      materialGradientActive: false,
      materialViewMode: null,
      materialEditorTarget: "unit",
      materialGradientStart: { x: 0.24, y: 0.38 },
      materialGradientEnd: { x: 0.56, y: 0.30 },
      materialPanelPosition: { x: 28, y: 28 },
      materialColorA: "#ff2d2d",
      materialColorB: "#ffffff",
      materialNoise: 0,
      materialNoiseScale: 7,
      materialRoughness: 0.35,
      materialMetallic: 0,
      materialEmission: 0,
      materialPaper: 0,
      materialOpacity: 1,
      materialBlend: "normal",
      diskMaterialGradientStart: { x: 0.24, y: 0.38 },
      diskMaterialGradientEnd: { x: 0.56, y: 0.30 },
      diskMaterialColorA: "#ff2d2d",
      diskMaterialColorB: "#ffffff",
      diskMaterialNoise: 0,
      diskMaterialNoiseScale: 7,
      diskMaterialRoughness: 0.35,
      diskMaterialMetallic: 0,
      diskMaterialEmission: 0,
      diskMaterialPaper: 0,
      diskMaterialOpacity: 1,
      diskMaterialBlend: "normal",
      diskMaterialEdited: false,

      activeDock: "unit",
      dockCollapsed: false,
      activeAxisIndex: null,
      activeDiskIndex: null,
      activeUnitDraftIndex: null,
      recording: false,
      recordingPending: false,
      recorder: null,
      recordingChunks: [],
      recordingStopTimer: null,
      recordingElapsedTimer: null,
      recordingStartedAt: 0,
      activeRecordButton: null,
      activeRecordElapsed: null,
      savedAxes: [],
      savedDisks: [],
      savedUnits: []
    };

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    stage.appendChild(renderer.domElement);

    const orbitControls = new OrbitControls(camera, renderer.domElement);
    orbitControls.enableDamping = true;
    orbitControls.dampingFactor = 0.08;
    orbitControls.enablePan = false;
    orbitControls.minDistance = 4;
    orbitControls.maxDistance = 12;

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3.5, 4.5, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x9fb8ff, 0.85);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    const axisFrame = new THREE.Group();
    scene.add(axisFrame);

    const targetPlaneGroup = new THREE.Group();
    axisFrame.add(targetPlaneGroup);

    const circleGroup = new THREE.Group();
    targetPlaneGroup.add(circleGroup);

    const axisVisualGroup = new THREE.Group();
    axisFrame.add(axisVisualGroup);

    const pointGroup = new THREE.Group();
    axisFrame.add(pointGroup);

    const extraDiskGroup = new THREE.Group();
    axisFrame.add(extraDiskGroup);

    const unitEditorGroup = new THREE.Group();
    scene.add(unitEditorGroup);

    const unitItemsGroup = new THREE.Group();
    unitEditorGroup.add(unitItemsGroup);

    const savedUnitDisplayGroup = new THREE.Group();
    circleGroup.add(savedUnitDisplayGroup);

    const unitRuntimeGroup = new THREE.Group();
    circleGroup.add(unitRuntimeGroup);

    const radius = 2.15;
    const diskGeometry = new THREE.CircleGeometry(1, 160);
    let diskTexture = createDiskTexture(state.diskColorMode, state.diskInnerColor, state.diskOuterColor);
    const diskMaterial = new THREE.MeshBasicMaterial({
      map: diskTexture,
      transparent: true,
      opacity: state.diskOpacity,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const diskMesh = new THREE.Mesh(diskGeometry, diskMaterial);
    diskMesh.scale.setScalar(state.diskRadius);
    diskMesh.renderOrder = 0;
    targetPlaneGroup.add(diskMesh);

    const arcGeometry = createArcGeometry();
    const arcMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.96,
      depthTest: false
    });
    const arc = new THREE.Line(arcGeometry, arcMaterial);
    arc.renderOrder = 2;
    arc.visible = false;
    circleGroup.add(arc);

    const glowMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.18,
      depthTest: false
    });
    const glowArc = new THREE.Line(arcGeometry.clone(), glowMaterial);
    glowArc.scale.setScalar(1);
    glowArc.renderOrder = 1;
    glowArc.visible = false;
    circleGroup.add(glowArc);

    const pointMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color(state.axisColor),
      transparent: true,
      opacity: state.axisOpacity
    });
    const positiveTip = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 24), pointMaterial.clone());
    const negativeTip = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 24), pointMaterial.clone());
    const centerPoint = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 24), pointMaterial.clone());
    pointGroup.add(positiveTip, negativeTip, centerPoint);

    const starGeometry = new THREE.BufferGeometry();
    const starCount = 120;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 16;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      starPositions[i * 3 + 2] = -Math.random() * 10 - 2;
    }
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.01,
      transparent: true,
      opacity: 0.18
    }));
    scene.add(stars);

    function createArcGeometry() {
      const startAngle = THREE.MathUtils.degToRad(18);
      const endAngle = THREE.MathUtils.degToRad(288);
      const segments = 180;
      const points = [];
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const angle = startAngle + (endAngle - startAngle) * t;
        points.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
      }
      return new THREE.BufferGeometry().setFromPoints(points);
    }

    function createDefaultUnitTexture() {
      const size = 256;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, size, size);
      ctx.strokeStyle = "rgba(255,255,255,0.92)";
      ctx.lineWidth = 12;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 72, THREE.MathUtils.degToRad(34), THREE.MathUtils.degToRad(304));
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 92, 0, Math.PI * 2);
      ctx.stroke();
      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    }

    // 移除素材后用的空白透明纹理（不显示任何形状）
    function createEmptyUnitTexture() {
      const canvas = document.createElement("canvas");
      canvas.width = 2; canvas.height = 2;
      // 不绘制任何内容，保持全透明
      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    }

    function getUnitTexture() {
      if (!state.unitTexture) {
        state.unitTexture = createDefaultUnitTexture();
      }
      return state.unitTexture;
    }

    function setUnitTexture(texture) {
      if (state.unitTexture && !state.savedUnits.some((item) => item.texture === state.unitTexture || item.unitTexture === state.unitTexture)) {
        state.unitTexture.dispose();
      }
      if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
      if (THREE.sRGBEncoding) texture.encoding = THREE.sRGBEncoding;
      texture.needsUpdate = true;
      state.unitTexture = texture;
    }

    function hexToRgb(hex) {
      const normalized = String(hex || "#ffffff").replace("#", "").padEnd(6, "f").slice(0, 6);
      return {
        r: parseInt(normalized.slice(0, 2), 16),
        g: parseInt(normalized.slice(2, 4), 16),
        b: parseInt(normalized.slice(4, 6), 16)
      };
    }

    function mixColor(a, b, t) {
      return {
        r: a.r + (b.r - a.r) * t,
        g: a.g + (b.g - a.g) * t,
        b: a.b + (b.b - a.b) * t
      };
    }

    function blendMaterialColor(base, mask, mode) {
      if (mode === "multiply") {
        return {
          r: base.r * mask.r / 255,
          g: base.g * mask.g / 255,
          b: base.b * mask.b / 255
        };
      }
      if (mode === "screen") {
        return {
          r: 255 - (255 - base.r) * (255 - mask.r) / 255,
          g: 255 - (255 - base.g) * (255 - mask.g) / 255,
          b: 255 - (255 - base.b) * (255 - mask.b) / 255
        };
      }
      if (mode === "overlay") {
        const overlay = (c, m) => c < 128 ? 2 * c * m / 255 : 255 - 2 * (255 - c) * (255 - m) / 255;
        return { r: overlay(base.r, mask.r), g: overlay(base.g, mask.g), b: overlay(base.b, mask.b) };
      }
      return base;
    }

    function pseudoNoise(x, y, scale) {
      const value = Math.sin((x * 12.9898 + y * 78.233) * scale) * 43758.5453;
      return value - Math.floor(value);
    }

    function createMaterialTextureFromMask() {
      const image = state.unitMaskImage || state.unitImage;
      if (!image) return null;

      const width = Math.max(1, image.naturalWidth || image.width || 512);
      const height = Math.max(1, image.naturalHeight || image.height || 512);
      const source = document.createElement("canvas");
      source.width = width;
      source.height = height;
      const sourceCtx = source.getContext("2d", { willReadFrequently: true });
      sourceCtx.drawImage(image, 0, 0, width, height);
      const sourceData = sourceCtx.getImageData(0, 0, width, height);

      const output = document.createElement("canvas");
      output.width = width;
      output.height = height;
      const outputCtx = output.getContext("2d");
      const outputData = outputCtx.createImageData(width, height);
      const colorA = hexToRgb(state.materialColorA);
      const colorB = hexToRgb(state.materialColorB);
      const start = state.materialGradientStart;
      const end = state.materialGradientEnd;
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const lenSq = Math.max(0.0001, dx * dx + dy * dy);

      for (let i = 0; i < sourceData.data.length; i += 4) {
        const pixel = i / 4;
        const x = pixel % width;
        const y = Math.floor(pixel / width);
        const r = sourceData.data[i];
        const g = sourceData.data[i + 1];
        const b = sourceData.data[i + 2];
        const a = sourceData.data[i + 3];
        const luminance = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
        const alpha = (a / 255) * luminance * state.materialOpacity;
        const nx = x / Math.max(1, width - 1);
        const ny = y / Math.max(1, height - 1);
        const t = THREE.MathUtils.clamp(((nx - start.x) * dx + (ny - start.y) * dy) / lenSq, 0, 1);
        let color = mixColor(colorA, colorB, t);
        color = blendMaterialColor(color, { r, g, b }, state.materialBlend);

        const grain = pseudoNoise(x, y, state.materialNoiseScale);
        const fine = (grain - 0.5) * 2;
        const paper = pseudoNoise(x + 91, y - 37, Math.max(1, state.materialNoiseScale * 0.38));
        const paperWave = (paper - 0.5) * 2 * state.materialPaper * 36;
        const rough = (pseudoNoise(x - 23, y + 17, 2) - 0.5) * 2 * state.materialRoughness * 26;
        const metallic = Math.pow(Math.max(0, 1 - Math.abs(t - 0.5) * 2), 3) * state.materialMetallic * 92;
        const noise = fine * state.materialNoise * 80;
        const emission = state.materialEmission * 96;
        const shade = noise + rough + paperWave + metallic + emission;

        outputData.data[i] = THREE.MathUtils.clamp(color.r + shade, 0, 255);
        outputData.data[i + 1] = THREE.MathUtils.clamp(color.g + shade, 0, 255);
        outputData.data[i + 2] = THREE.MathUtils.clamp(color.b + shade, 0, 255);
        outputData.data[i + 3] = THREE.MathUtils.clamp(alpha * 255, 0, 255);
      }

      outputCtx.putImageData(outputData, 0, 0);
      const texture = new THREE.CanvasTexture(output);
      if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
      if (THREE.sRGBEncoding) texture.encoding = THREE.sRGBEncoding;
      texture.needsUpdate = true;
      return texture;
    }

    function createDiskMaterialTexture() {
      const size = 512;
      const output = document.createElement("canvas");
      output.width = size;
      output.height = size;
      const outputCtx = output.getContext("2d");
      const outputData = outputCtx.createImageData(size, size);
      const colorA = hexToRgb(state.diskMaterialColorA);
      const colorB = hexToRgb(state.diskMaterialColorB);
      const start = state.diskMaterialGradientStart;
      const end = state.diskMaterialGradientEnd;
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const lenSq = Math.max(0.0001, dx * dx + dy * dy);
      const center = (size - 1) / 2;
      const radiusPx = size * 0.48;

      for (let i = 0; i < outputData.data.length; i += 4) {
        const pixel = i / 4;
        const x = pixel % size;
        const y = Math.floor(pixel / size);
        const dist = Math.hypot(x - center, y - center);
        if (dist > radiusPx) {
          outputData.data[i + 3] = 0;
          continue;
        }

        const nx = x / Math.max(1, size - 1);
        const ny = y / Math.max(1, size - 1);
        const t = THREE.MathUtils.clamp(((nx - start.x) * dx + (ny - start.y) * dy) / lenSq, 0, 1);
        let color = mixColor(colorA, colorB, t);
        const grain = pseudoNoise(x, y, state.diskMaterialNoiseScale);
        const fine = (grain - 0.5) * 2;
        const paper = pseudoNoise(x + 91, y - 37, Math.max(1, state.diskMaterialNoiseScale * 0.38));
        const paperWave = (paper - 0.5) * 2 * state.diskMaterialPaper * 36;
        const rough = (pseudoNoise(x - 23, y + 17, 2) - 0.5) * 2 * state.diskMaterialRoughness * 26;
        const metallic = Math.pow(Math.max(0, 1 - Math.abs(t - 0.5) * 2), 3) * state.diskMaterialMetallic * 92;
        const noise = fine * state.diskMaterialNoise * 80;
        const emission = state.diskMaterialEmission * 96;
        const shade = noise + rough + paperWave + metallic + emission;

        outputData.data[i] = THREE.MathUtils.clamp(color.r + shade, 0, 255);
        outputData.data[i + 1] = THREE.MathUtils.clamp(color.g + shade, 0, 255);
        outputData.data[i + 2] = THREE.MathUtils.clamp(color.b + shade, 0, 255);
        outputData.data[i + 3] = THREE.MathUtils.clamp(state.diskMaterialOpacity * 255, 0, 255);
      }

      outputCtx.putImageData(outputData, 0, 0);
      const texture = new THREE.CanvasTexture(output);
      if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
      if (THREE.sRGBEncoding) texture.encoding = THREE.sRGBEncoding;
      texture.needsUpdate = true;
      return texture;
    }

    function applyMaterialTexture() {
      if (state.materialEditorTarget === "disk") {
        const oldTexture = diskTexture;
        state.diskMaterialEdited = true;
        diskTexture = createDiskMaterialTexture();
        diskMaterial.map = diskTexture;
        diskMaterial.needsUpdate = true;
        oldTexture?.dispose?.();
        updateDiskAfterEdit();
        return;
      }
      if (state.unitStyle === "pipe") {
        updateUnitAfterEdit();
        return;
      }
      if (!state.unitMaskEnabled) return;
      const texture = createMaterialTextureFromMask();
      if (!texture) return;
      setUnitTexture(texture);
      updateUnitAfterEdit();
    }

    function getUnitCount() {
      const ringRatio = Math.max(0.08, state.unitRingAngle / 360);
      return Math.max(2, Math.round(THREE.MathUtils.lerp(8, 54, state.unitDensity) * ringRatio));
    }

    function clearUnitGroup(group) {
      while (group.children.length > 0) {
        const child = group.children[0];
        group.remove(child);
        child.traverse?.((node) => {
          if (node.geometry) node.geometry.dispose();
          if (node.material) {
            const materials = Array.isArray(node.material) ? node.material : [node.material];
            materials.forEach((material) => {
              if (material.map && material.map !== state.unitTexture) {
                material.map.dispose();
              }
              material.dispose();
            });
          }
        });
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          const materials = Array.isArray(child.material) ? child.material : [child.material];
          materials.forEach((material) => {
            if (material.map && material.map !== state.unitTexture) {
              material.map.dispose();
            }
            material.dispose();
          });
        }
      }
    }

    function createFallbackUnitMaterial() {
      return new THREE.MeshStandardMaterial({
        color: 0xf4f4f4,
        emissive: new THREE.Color(state.materialColorA),
        emissiveIntensity: THREE.MathUtils.clamp(Number(state.materialEmission), 0, 1),
        roughness: 0.58,
        metalness: 0.04,
        transparent: true,
        opacity: state.unitOpacity,
        side: THREE.DoubleSide,
        depthWrite: false
      });
    }

    function prepareUnitModelMaterials(model) {
      model.traverse((node) => {
        if (!node.isMesh) return;

        if (!node.material || (Array.isArray(node.material) && node.material.length === 0)) {
          node.material = createFallbackUnitMaterial();
        }

        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach((material, index) => {
          if (!material) {
            const fallback = createFallbackUnitMaterial();
            if (Array.isArray(node.material)) node.material[index] = fallback;
            else node.material = fallback;
            return;
          }

          if (!material.color && !material.map) {
            material.color = new THREE.Color(0xf4f4f4);
          }
          material.transparent = true;
          material.opacity = state.unitOpacity;
          if ("emissive" in material) material.emissive = new THREE.Color(state.materialColorA);
          if ("emissiveIntensity" in material) material.emissiveIntensity = THREE.MathUtils.clamp(Number(state.materialEmission), 0, 1);
          material.side = THREE.DoubleSide;
          material.depthWrite = false;
          material.needsUpdate = true;
        });
      });
    }

    function cloneUnitModel() {
      if (!state.unitModel) return null;
      const clone = state.unitModel.clone(true);
      clone.traverse((node) => {
        if (!node.isMesh) return;
        node.geometry = node.geometry.clone();
        if (!node.material || (Array.isArray(node.material) && node.material.length === 0)) {
          node.material = createFallbackUnitMaterial();
        } else {
          node.material = Array.isArray(node.material)
            ? node.material.map((material) => material?.clone?.() || createFallbackUnitMaterial())
            : node.material.clone();
        }
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach((material) => {
          if (!material.color && !material.map) {
            material.color = new THREE.Color(0xf4f4f4);
          }
          material.transparent = true;
          material.opacity = state.unitOpacity;
          if ("emissive" in material) material.emissive = new THREE.Color(state.materialColorA);
          if ("emissiveIntensity" in material) material.emissiveIntensity = THREE.MathUtils.clamp(Number(state.materialEmission), 0, 1);
          material.side = THREE.DoubleSide;
          material.depthWrite = false;
          material.needsUpdate = true;
        });
      });
      return clone;
    }

    function createPipeMaterial() {
      return new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: new THREE.Color(state.materialColorA),
        emissiveIntensity: THREE.MathUtils.clamp(Number(state.materialEmission), 0, 1),
        metalness: THREE.MathUtils.clamp(Number(state.materialMetallic), 0, 1),
        roughness: THREE.MathUtils.clamp(Number(state.materialRoughness), 0, 1),
        transparent: true,
        opacity: THREE.MathUtils.clamp(state.unitOpacity * state.materialOpacity, 0, 1),
        side: THREE.DoubleSide,
        depthWrite: false
      });
    }

    function applyPipeGradientColors(group) {
      const colorA = new THREE.Color(state.materialColorA);
      const colorB = new THREE.Color(state.materialColorB);
      const values = getMaterialEditorValues();
      const start = values.gradientStart;
      const end = values.gradientEnd;
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const lenSq = Math.max(0.0001, dx * dx + dy * dy);
      camera.updateMatrixWorld(true);
      scene.updateMatrixWorld(true);
      group.updateMatrixWorld(true);

      group.traverse((mesh) => {
        if (!mesh.isMesh || !mesh.geometry?.attributes?.position) return;
        const position = mesh.geometry.attributes.position;
        const colors = new Float32Array(position.count * 3);
        const worldPoint = new THREE.Vector3();
        const screenPoint = new THREE.Vector3();
        const finalColor = new THREE.Color();

        for (let i = 0; i < position.count; i++) {
          worldPoint.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
          screenPoint.copy(worldPoint).project(camera);
          const nx = THREE.MathUtils.clamp(screenPoint.x * 0.5 + 0.5, 0, 1);
          const ny = THREE.MathUtils.clamp(0.5 - screenPoint.y * 0.5, 0, 1);
          const t = THREE.MathUtils.clamp(((nx - start.x) * dx + (ny - start.y) * dy) / lenSq, 0, 1);
          finalColor.copy(colorA).lerp(colorB, t);
          colors[i * 3] = finalColor.r;
          colors[i * 3 + 1] = finalColor.g;
          colors[i * 3 + 2] = finalColor.b;
        }

        mesh.geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        mesh.geometry.attributes.color.needsUpdate = true;
        if (mesh.material) {
          mesh.material.vertexColors = true;
          mesh.material.needsUpdate = true;
        }
      });
    }

    function getUnitBasis(angle) {
      return {
        tangent: new THREE.Vector3(-Math.sin(angle), Math.cos(angle), 0).normalize(),
        radial: new THREE.Vector3(Math.cos(angle), Math.sin(angle), 0).normalize(),
        normal: new THREE.Vector3(0, 0, 1)
      };
    }

    function applyUnitConnection(object, angle) {
      const isModel = state.unitSource === "model" && state.unitModel;
      const basis = getUnitBasis(angle);
      const inwardRadial = basis.radial.clone().multiplyScalar(-1);

      if (!isModel) {
        const matrix = new THREE.Matrix4();
        if (state.unitConnection === "y") {
          matrix.makeBasis(inwardRadial, basis.tangent.clone().multiplyScalar(-1), basis.normal);
        } else {
          matrix.makeBasis(basis.tangent, inwardRadial, basis.normal);
        }

        object.quaternion.setFromRotationMatrix(matrix);
        const tangentRotation = new THREE.Quaternion().setFromAxisAngle(basis.tangent, THREE.MathUtils.degToRad(state.unitRotX));
        const radialRotation = new THREE.Quaternion().setFromAxisAngle(basis.radial, THREE.MathUtils.degToRad(state.unitRotY));
        const normalRotation = new THREE.Quaternion().setFromAxisAngle(basis.normal, THREE.MathUtils.degToRad(state.unitRotZ));
        object.quaternion.premultiply(tangentRotation).premultiply(radialRotation).premultiply(normalRotation);
        return;
      }

      const connectionAxisMap = isModel
        ? {
            x: new THREE.Vector3(1, 0, 0),
            y: new THREE.Vector3(0, 1, 0),
            z: new THREE.Vector3(0, 0, 1)
          }
        : {
            x: new THREE.Vector3(0, 1, 0),
            y: new THREE.Vector3(1, 0, 0),
            z: new THREE.Vector3(0, 0, 1)
          };
      const localAxis = connectionAxisMap[state.unitConnection] || connectionAxisMap.x;
      const alignQuaternion = new THREE.Quaternion().setFromUnitVectors(localAxis, inwardRadial);
      const tangentRotation = new THREE.Quaternion().setFromAxisAngle(basis.tangent, THREE.MathUtils.degToRad(state.unitRotX));
      const radialRotation = new THREE.Quaternion().setFromAxisAngle(basis.radial, THREE.MathUtils.degToRad(state.unitRotY));
      const normalRotation = new THREE.Quaternion().setFromAxisAngle(basis.normal, THREE.MathUtils.degToRad(state.unitRotZ));

      object.quaternion.copy(normalRotation.multiply(radialRotation).multiply(tangentRotation).multiply(alignQuaternion));
    }

    function createWarpedUnitGeometry(centerAngle, ringRadius, width, height, stepAngle = 0) {
      const xBendsToArc = state.unitConnection !== "y";
      const arcLength = xBendsToArc ? width : height;
      const radialDepth = xBendsToArc ? height : width;
      const naturalSpan = arcLength / Math.max(0.05, ringRadius);
      const seamlessSpan = stepAngle > 0 ? Math.abs(stepAngle) : naturalSpan;
      const angularSpan = THREE.MathUtils.clamp(state.unitWarpSeamless ? seamlessSpan : naturalSpan, 0.005, Math.PI * 0.95);
      const innerRadius = Math.max(0.02, ringRadius - radialDepth * 0.5);
      const outerRadius = Math.max(innerRadius + 0.002, ringRadius + radialDepth * 0.5);
      const arcSegments = 18;
      const radialSegments = 5;
      const positions = [];
      const uvs = [];
      const indices = [];

      for (let y = 0; y <= radialSegments; y++) {
        const v = y / radialSegments;
        const r = THREE.MathUtils.lerp(innerRadius, outerRadius, v);
        for (let x = 0; x <= arcSegments; x++) {
          const u = x / arcSegments;
          const a = centerAngle - angularSpan * 0.5 + angularSpan * u;
          positions.push(Math.cos(a) * r, Math.sin(a) * r, 0);
          uvs.push(xBendsToArc ? u : v, xBendsToArc ? 1 - v : u);
        }
      }

      const row = arcSegments + 1;
      for (let y = 0; y < radialSegments; y++) {
        for (let x = 0; x < arcSegments; x++) {
          const a = y * row + x;
          const b = a + 1;
          const c = a + row;
          const d = c + 1;
          indices.push(a, c, b, b, c, d);
        }
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      return geometry;
    }

    function buildUnitRing(group) {
      clearUnitGroup(group);
      const texture = getUnitTexture();
      const count = getUnitCount();
      const size = state.unitSize;
      const isPipe = state.unitStyle === "pipe";
      const isModel = state.unitSource === "model" && state.unitModel;
      if (isPipe) {
        buildPipeRing(group);
        return;
      }
      const stagger = state.unitStaggerEnabled || state.unitStagger === "on";
      const ringAngle = THREE.MathUtils.degToRad(Math.max(0, state.unitRingAngle));
      const gapOffset = THREE.MathUtils.degToRad(state.unitGapAngle || 0);
      const startAngle = gapOffset - ringAngle / 2;
      const stepAngle = count > 1 ? ringAngle / (count - 1) : 0;
      const fullRingStep = count > 0 ? (Math.PI * 2) / count : 0;
      const offsetAngle = stagger ? THREE.MathUtils.degToRad(state.unitStaggerAngle) : 0;
      const baseRadius = state.unitRadius;
      const scaleX = size * state.unitAspect;
      const scaleY = size;

      // 阵列参数（非连续模式）
      const arrayCount = Math.max(1, Math.round(state.pipeArrayCount));
      const arraySpacing = Math.max(0.05, state.pipeArraySpacing);
      const radialArrayCount = Math.max(1, Math.round(state.pipeRadialArrayCount));
      const radialArraySpacing = Math.max(0.05, state.pipeRadialArraySpacing);

      for (let ai = 0; ai < arrayCount; ai++) {
        const zOff = (ai - (arrayCount - 1) / 2) * arraySpacing;
        for (let ri = 0; ri < radialArrayCount; ri++) {
          const ringRadius = baseRadius + ri * radialArraySpacing;

          for (let i = 0; i < count; i++) {
            const angle = state.unitRingAngle >= 360 ? i * fullRingStep : startAngle + i * stepAngle;
            const nextAngle = angle + offsetAngle;
            let unit = null;

            const shouldWarp = state.unitWarpToRing && !isModel && state.unitConnection !== "z";
            if (isModel) {
              unit = cloneUnitModel();
            } else {
              const geometry = shouldWarp
                ? createWarpedUnitGeometry(nextAngle, ringRadius, scaleX, scaleY, state.unitRingAngle >= 360 ? fullRingStep : stepAngle)
                : new THREE.PlaneGeometry(1, 1);
              const material = new THREE.MeshBasicMaterial({
                map: texture,
                transparent: true,
                side: THREE.DoubleSide,
                depthWrite: false,
                depthTest: false,
                opacity: state.unitOpacity
              });
              unit = new THREE.Mesh(geometry, material);
            }

            if (!unit) continue;

            if (!shouldWarp) {
              unit.position.set(Math.cos(angle) * ringRadius, Math.sin(angle) * ringRadius, zOff);
              if (isModel || state.unitConnection === "z") {
                unit.scale.setScalar(size);
              } else {
                unit.scale.set(scaleX, scaleY, 1);
              }
              applyUnitConnection(unit, nextAngle);
            }
            unit.renderOrder = 0;
            unit.updateMatrixWorld(true);
            group.add(unit);
          }
        }
      }
    }

    function buildPipeRing(group) {
      const angle = THREE.MathUtils.clamp(Number(state.unitRingAngle), 0, 360);
      if (angle <= 0) return;
      const radius = Math.max(0.05, state.unitRadius);
      const angleRad = THREE.MathUtils.degToRad(angle);
      const segments = Math.max(12, Math.ceil(angle / 4));
      const radialLength = Math.max(0, state.pipeRadialLength);
      const axisLength = Math.max(0, state.pipeAxisLength);
      const radialSign = state.pipeRadialDirection === "out" ? 1 : -1;
      const axisSign = state.pipeAxisDirection === "negative" ? -1 : 1;
      const arrayCount = Math.max(1, Math.round(state.pipeArrayCount));
      const arraySpacing = Math.max(0.05, state.pipeArraySpacing);
      const radialArrayCount = Math.max(1, Math.round(state.pipeRadialArrayCount));
      const radialArraySpacing = Math.max(0.05, state.pipeRadialArraySpacing);
      const arrayTwist = THREE.MathUtils.degToRad(state.pipeArrayTwist);

      const makePipeMesh = (gapOffset, zOffset, radiusOffset = 0) => {
        const localRadius = Math.max(0.05, radius + radiusOffset);
        const gapCenter = THREE.MathUtils.degToRad(state.pipeGapAngle) + gapOffset;
        const start = gapCenter + (Math.PI * 2 - angleRad) / 2;

        if (radialLength <= 0.001 && axisLength <= 0.001) {
          const curve = new THREE.Curve();
          curve.getPoint = (t) => {
            const a = start + angleRad * t;
            return new THREE.Vector3(Math.cos(a) * localRadius, Math.sin(a) * localRadius, zOffset);
          };
          const geometry = new THREE.TubeGeometry(curve, segments, 0.008, 8, angle >= 360);
          return new THREE.Mesh(geometry, createPipeMaterial());
        }

        let innerRadius = localRadius - 0.004;
        let outerRadius = localRadius + 0.004;
        if (radialLength > 0.001 && radialSign < 0) {
          innerRadius = Math.max(0.02, localRadius - radialLength);
          outerRadius = localRadius;
        } else if (radialLength > 0.001) {
          innerRadius = localRadius;
          outerRadius = localRadius + radialLength;
        }

        const z0 = Math.min(0, axisSign * axisLength) + zOffset;
        const z1 = Math.max(0, axisSign * axisLength) + zOffset;
        const positions = [];
        const indices = [];

        if (axisLength <= 0.001) {
          for (let i = 0; i <= segments; i++) {
            const a = start + angleRad * (i / segments);
            const c = Math.cos(a);
            const s = Math.sin(a);
            positions.push(innerRadius * c, innerRadius * s, zOffset);
            positions.push(outerRadius * c, outerRadius * s, zOffset);
          }
          for (let i = 0; i < segments; i++) {
            const base = i * 2;
            const next = base + 2;
            indices.push(base, next, base + 1, next, next + 1, base + 1);
          }
          const geometry = new THREE.BufferGeometry();
          geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
          geometry.setIndex(indices);
          geometry.computeVertexNormals();
          return new THREE.Mesh(geometry, createPipeMaterial());
        }

        for (let i = 0; i <= segments; i++) {
          const a = start + angleRad * (i / segments);
          const c = Math.cos(a);
          const s = Math.sin(a);
          positions.push(innerRadius * c, innerRadius * s, z0);
          positions.push(outerRadius * c, outerRadius * s, z0);
          positions.push(innerRadius * c, innerRadius * s, z1);
          positions.push(outerRadius * c, outerRadius * s, z1);
        }

        for (let i = 0; i < segments; i++) {
          const base = i * 4;
          const next = base + 4;
          indices.push(base, next, base + 2, next, next + 2, base + 2);
          indices.push(base + 1, base + 3, next + 1, next + 1, base + 3, next + 3);
          indices.push(base, base + 1, next, next, base + 1, next + 1);
          indices.push(base + 2, next + 2, base + 3, next + 2, next + 3, base + 3);
        }

        if (angle < 360) {
          const first = 0;
          const last = segments * 4;
          indices.push(first, first + 2, first + 1, first + 1, first + 2, first + 3);
          indices.push(last, last + 1, last + 2, last + 1, last + 3, last + 2);
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
        geometry.setIndex(indices);
        geometry.computeVertexNormals();
        return new THREE.Mesh(geometry, createPipeMaterial());
      };

      for (let i = 0; i < arrayCount; i++) {
        const centered = i - (arrayCount - 1) / 2;
        for (let j = 0; j < radialArrayCount; j++) {
          group.add(makePipeMesh(centered * arrayTwist, centered * arraySpacing, j * radialArraySpacing));
        }
      }
      applyPipeGradientColors(group);
    }

    function updateUnitEditorGeometry() {
      syncActiveUnitDraftFromState();
      buildUnitRing(unitItemsGroup);
      buildUnitRing(unitRuntimeGroup);
      renderSavedUnitDisplays();
      updateUnitCenterOffset();
      updateSceneMode();
    }

    function withUnitConfig(config, callback) {
      const keys = [
        "unitStyle", "unitConnection", "unitStagger", "unitStaggerEnabled",
        "unitRadius", "unitDensity", "unitRingAngle", "unitGapAngle", "unitStaggerAngle", "unitCenterOffset",
        "pipeRadialDirection", "pipeRadialLength",
        "pipeAxisDirection", "pipeAxisLength", "pipeGapAngle",
        "pipeArrayCount", "pipeArraySpacing", "pipeRadialArrayCount", "pipeRadialArraySpacing", "pipeArrayTwist",
        "unitRotX", "unitRotY",
        "unitRotZ", "unitSize", "unitOpacity", "unitAspect", "unitSource", "unitTexture",
        "unitModel", "unitYaw", "unitPitch", "unitAssetName", "unitMaskEnabled", "unitWarpToRing", "unitWarpSeamless",
        "unitMaskImage", "materialColorA", "materialColorB", "materialNoise",
        "materialNoiseScale", "materialRoughness", "materialMetallic", "materialEmission", "materialPaper",
        "materialOpacity", "materialBlend", "materialGradientStart", "materialGradientEnd"
      ];
      const oldValues = {};
      keys.forEach((key) => {
        oldValues[key] = state[key];
        if (Object.prototype.hasOwnProperty.call(config, key)) state[key] = config[key];
      });
      callback();
      keys.forEach((key) => {
        state[key] = oldValues[key];
      });
    }

    function renderSavedUnitDisplays() {
      clearUnitGroup(savedUnitDisplayGroup);
      state.savedUnits.forEach((item) => {
        if (item.visible === false) return;
        const group = new THREE.Group();
        group.userData.sourceItem = item;
        withUnitConfig(item, () => buildUnitRing(group));
        group.position.z = Number(item.unitCenterOffset ?? item.zeroOffset ?? 0);
        group.rotation.set(0, 0, 0);
        savedUnitDisplayGroup.add(group);
      });
    }

    function updateUnitEditorOrientation() {
      unitEditorGroup.rotation.set(
        THREE.MathUtils.degToRad(state.unitPitch),
        THREE.MathUtils.degToRad(state.unitYaw),
        0
      );
    }

    function updateUnitConnectionOptions() {
      const labels = state.unitSource === "model"
        ? {
            x: "X \u65b9\u5411\u6307\u5411\u5706\u5fc3",
            y: "Y \u65b9\u5411\u6307\u5411\u5706\u5fc3",
            z: "Z \u65b9\u5411\u6307\u5411\u5706\u5fc3"
          }
        : {
            x: "X \u65b9\u5411\u76f8\u8fde\u63a5",
            y: "Y \u65b9\u5411\u76f8\u8fde\u63a5",
            z: "Z \u65b9\u5411\u6307\u5411\u5706\u5fc3"
          };

      Array.from(ui.unitConnection.options).forEach((option) => {
        option.textContent = labels[option.value] || option.textContent;
        option.hidden = state.unitSource !== "model" && option.value === "z";
        option.disabled = option.hidden;
      });

      if (state.unitSource !== "model" && state.unitConnection === "z") {
        state.unitConnection = "x";
      }
      ui.unitConnection.value = state.unitConnection;
    }
    function clearGroup(group) {
      while (group.children.length > 0) {
        const child = group.children[0];
        group.remove(child);
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          const materials = Array.isArray(child.material) ? child.material : [child.material];
          materials.forEach((material) => {
            if (material.map) material.map.dispose();
            material.dispose();
          });
        }
      }
    }

    function hexToRgb(hex) {
      const clean = hex.replace("#", "");
      const value = parseInt(clean, 16);
      return {
        r: (value >> 16) & 255,
        g: (value >> 8) & 255,
        b: value & 255
      };
    }

    function rgbString(hex) {
      const { r, g, b } = hexToRgb(hex);
      return `rgb(${r}, ${g}, ${b})`;
    }

    function normalizeHexColor(value, fallback) {
      const clean = String(value || "").trim().replace(/^#/, "");
      return /^[0-9a-fA-F]{6}$/.test(clean) ? `#${clean.toUpperCase()}` : fallback;
    }

    function syncColorPicker(picker, color) {
      if (picker) picker.value = color.toLowerCase();
    }

    function bindHexInput(input, picker, getFallback, onValidColor) {
      input.addEventListener("input", () => {
        input.value = input.value.replace(/[^0-9a-fA-F]/g, "").slice(0, 6).toUpperCase();
        const normalized = normalizeHexColor(input.value, "");
        if (!normalized) return;
        syncColorPicker(picker, normalized);
        onValidColor(normalized);
      });

      input.addEventListener("blur", () => {
        const normalized = normalizeHexColor(input.value, getFallback());
        input.value = normalized.replace("#", "");
        syncColorPicker(picker, normalized);
        onValidColor(normalized);
      });

      if (picker) {
        picker.addEventListener("input", () => {
          const normalized = normalizeHexColor(picker.value, getFallback());
          input.value = normalized.replace("#", "");
          onValidColor(normalized);
        });
      }
    }

    function createDiskTexture(mode, innerColor, outerColor) {
      const size = 512;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      const center = size / 2;
      const radiusPx = size * 0.48;

      ctx.clearRect(0, 0, size, size);
      ctx.beginPath();
      ctx.arc(center, center, radiusPx, 0, Math.PI * 2);
      ctx.closePath();

      if (mode === "radial") {
        const gradient = ctx.createRadialGradient(center, center, 0, center, center, radiusPx);
        gradient.addColorStop(0, rgbString(innerColor));
        gradient.addColorStop(1, rgbString(outerColor));
        ctx.fillStyle = gradient;
      } else {
        ctx.fillStyle = rgbString(innerColor);
      }

      ctx.fill();
      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    }

    function updateDiskTexture() {
      const oldTexture = diskTexture;
      diskTexture = state.diskMaterialEdited
        ? createDiskMaterialTexture()
        : createDiskTexture(state.diskColorMode, state.diskInnerColor, state.diskOuterColor);
      diskMaterial.map = diskTexture;
      diskMaterial.needsUpdate = true;
      oldTexture.dispose();
    }

    function makeAxisMaterial() {
      const options = {
        color: new THREE.Color(state.axisColor),
        transparent: true,
        opacity: state.axisOpacity,
        depthWrite: false
      };

      if (state.axisStyle === "dashed") {
        return new THREE.LineDashedMaterial({
          ...options,
          dashSize: 0.16,
          gapSize: 0.1
        });
      }

      return new THREE.LineBasicMaterial(options);
    }

    function addAxisSegment(startZ, endZ) {
      const length = Math.abs(endZ - startZ);
      if (length <= 0.001) return;

      const geometry = new THREE.CylinderGeometry(state.axisThickness, state.axisThickness, length, 24, 1);
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color(state.axisColor),
        transparent: true,
        opacity: state.axisOpacity,
        depthWrite: false
      });
      const segment = new THREE.Mesh(geometry, material);
      segment.rotation.x = Math.PI / 2;
      segment.position.z = (startZ + endZ) / 2;
      axisVisualGroup.add(segment);
    }

    function updateAxisGeometry() {
      clearGroup(axisVisualGroup);

      const start = -state.axisNegativeLength;
      const center = 0;
      const end = state.axisPositiveLength;

      if (state.axisStyle === "dashed") {
        const dash = 0.16;
        const gap = 0.1;
        for (let z = start; z < end; z += dash + gap) {
          addAxisSegment(z, Math.min(z + dash, end));
        }
      } else {
        addAxisSegment(start, end);
      }

      positiveTip.position.set(0, 0, end);
      negativeTip.position.set(0, 0, start);
      centerPoint.position.set(0, 0, center);
      targetPlaneGroup.position.z = 0;
      updateUnitCenterOffset();
    }

    function updateUnitCenterOffset() {
      const offset = new THREE.Vector3(0, 0, state.unitCenterOffset).applyQuaternion(axisFrame.quaternion);
      unitEditorGroup.position.copy(offset);
      unitRuntimeGroup.position.z = state.unitCenterOffset;
      savedUnitDisplayGroup.position.set(0, 0, 0);
    }

    function updateAxisStyle() {
      axisVisualGroup.visible = state.axisVisible;
      pointGroup.visible = state.axisVisible;

      [positiveTip, negativeTip, centerPoint].forEach((point) => {
        point.material.color.set(state.axisColor);
        point.material.opacity = state.axisOpacity;
        point.scale.setScalar(state.pointSize);
      });

      positiveTip.visible = state.showPositiveTip && state.axisPositiveLength > 0;
      negativeTip.visible = state.showNegativeTip && state.axisNegativeLength > 0;
      centerPoint.visible = state.showCenterPoint;
      updateAxisGeometry();
    }

    function getAxisDirectionFromAngles() {
      const tilt = THREE.MathUtils.degToRad(state.axisTilt);
      const yaw = THREE.MathUtils.degToRad(state.axisYaw);
      return new THREE.Vector3(
        Math.sin(tilt) * Math.sin(yaw),
        -Math.sin(tilt) * Math.cos(yaw),
        Math.cos(tilt)
      ).normalize();
    }

    function getAnglesFromAxisDirection(direction) {
      const dir = direction.clone().normalize();
      const tilt = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(dir.z, -1, 1)));
      const yaw = THREE.MathUtils.radToDeg(Math.atan2(dir.x, -dir.y));
      state.axisTilt = Math.round(THREE.MathUtils.clamp(tilt, 0, 160));
      state.axisYaw = Math.round(THREE.MathUtils.clamp(yaw, -180, 180));
      syncPair(ui.axisTilt, ui.axisTiltNum, state.axisTilt);
      syncPair(ui.axisYaw, ui.axisYawNum, state.axisYaw);
    }

    function updateAxisDirection() {
      const direction = getAxisDirectionFromAngles();
      axisFrame.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), direction);
      updateUnitCenterOffset();
    }

    function updateDiskState() {
      diskMesh.visible = state.diskVisible;
      diskMaterial.opacity = state.diskOpacity;
      diskMesh.scale.setScalar(state.diskRadius);
      targetPlaneGroup.rotation.x = THREE.MathUtils.degToRad(state.diskNormalAngle);
    }

    function setUnitStyle(style) {
      const changedToPipe = style === "pipe" && state.unitStyle !== "pipe";
      state.unitStyle = style;
      if (changedToPipe) {
        state.unitVisible = true;
        state.unitReady = true;
        state.unitRingAngle = 360;
        state.pipeArrayCount = 1;
        state.pipeRadialArrayCount = 1;
        state.unitYaw = 0;
        state.unitPitch = 45;
        ui.unitVisible.checked = true;
        syncPair(ui.unitRingAngle, ui.unitRingAngleNum, state.unitRingAngle);
        syncPair(ui.pipeArrayCount, ui.pipeArrayCountNum, state.pipeArrayCount);
        syncPair(ui.pipeRadialArrayCount, ui.pipeRadialArrayCountNum, state.pipeRadialArrayCount);
        updateUnitEditorOrientation();
      }
      ui.unitStyleButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.unitStyle === style);
      });
      syncUnitModePanels();
      updateUnitEditorGeometry();
    }

    function syncUnitModePanels() {
      const isPipe = state.unitStyle === "pipe";
      document.body.classList.toggle("pipe-mode", isPipe);
      ui.unitAssetPanel.classList.toggle("hidden", isPipe);
      ui.unitAssetPanel.style.display = isPipe ? "none" : "";
      ui.unitAnglePanel.classList.toggle("hidden", isPipe);
      ui.unitAnglePanel.style.display = isPipe ? "none" : "";
      ui.pipePanel.classList.toggle("hidden", !isPipe);
      ui.unitConnectionRow.classList.toggle("hidden", isPipe);
      ui.unitConnectionRow.style.display = isPipe ? "none" : "";
      ui.unitDensityRow.classList.toggle("hidden", isPipe);         // 连续模式隐藏疏密
      ui.pipeArrayCountRow.classList.toggle("hidden", false);       // 两种模式都显示
      ui.pipeArraySpacingRow.classList.toggle("hidden", false);     // 两种模式都显示
      ui.pipeRadialArrayCountRow.classList.toggle("hidden", false); // 两种模式都显示
      ui.pipeRadialArraySpacingRow.classList.toggle("hidden", false);// 两种模式都显示
      ui.unitRingAngleRow.classList.toggle("hidden", isPipe);        // 非连续模式专用
      ui.unitGapAngleRow.classList.toggle("hidden", isPipe);        // 非连续缺口位置
      ui.unitStaggerAngleRow.classList.toggle("hidden", isPipe);    // 非连续错位角度（直接滑条）
      ui.pipeRingAngleRow.classList.toggle("hidden", !isPipe);      // 连续模式专用
      ui.pipeGapAngleRow.classList.toggle("hidden", !isPipe);       // 连续模式专用
      ui.pipeArrayTwistRow.classList.toggle("hidden", !isPipe || state.pipeArrayCount <= 1);
    }

    function setStep(step) {
      if (step === "step2" && state.materialEditorTarget === "unit") setMaterialEditorOpen(false);
      state.activeStep = step;
      document.body.classList.toggle("step1-active", step === "step1");
      document.body.classList.toggle("step2-active", step === "step2");
      ui.stepButtons.forEach((tab) => tab.classList.toggle("active", tab.dataset.step === step));
      ui.step1Panel.classList.toggle("active", step === "step1");
      ui.step2Panel.classList.toggle("active", step === "step2");
      updateSceneMode();
    }

    function updateSceneMode() {
      const isStep1 = state.activeStep === "step1";
      axisFrame.visible = !isStep1 || state.savedAxes.length > 0;
      unitEditorGroup.visible = isStep1 && state.unitVisible;
      savedUnitDisplayGroup.visible = !isStep1;
      unitRuntimeGroup.visible = !isStep1 && state.unitReady && state.unitVisible && state.savedUnits.length === 0;
      arc.visible = false;
      glowArc.visible = false;
      orbitControls.enabled = !isStep1 && !state.materialGradientActive;
      renderer.domElement.classList.remove("axis-editing");
      renderer.domElement.classList.toggle("dragging-unit", isStep1 && state.draggingUnit && !state.materialGradientActive);
    }

    function syncPair(rangeEl, numberEl, value) {
      rangeEl.value = value;
      numberEl.value = value;
    }

    function clampNumber(input, min, max) {
      return THREE.MathUtils.clamp(Number(input), min, max);
    }

    function speedSliderToValue(sliderValue) {
      const normalized = THREE.MathUtils.clamp(Number(sliderValue), 0, 100) / 100;
      return Number((normalized * normalized * 5).toFixed(3));
    }

    function speedValueToSlider(speedValue) {
      const normalized = Math.sqrt(THREE.MathUtils.clamp(Number(speedValue), 0, 5) / 5);
      return Math.round(normalized * 100);
    }

    function syncRotationSpeedControls() {
      ui.rotationSpeed.value = speedValueToSlider(state.rotationSpeed);
      ui.rotationSpeedNum.value = state.rotationSpeed.toFixed(3);
    }

    function syncRotationSpeedToActiveObject() {
      if (state.activeDock === "unit" && Number.isInteger(state.activeUnitDraftIndex) && state.savedUnits[state.activeUnitDraftIndex]) {
        state.savedUnits[state.activeUnitDraftIndex].rotationSpeed = state.rotationSpeed;
      }
      if (state.activeDock === "disk" && Number.isInteger(state.activeDiskIndex) && state.savedDisks[state.activeDiskIndex]) {
        state.savedDisks[state.activeDiskIndex].rotationSpeed = state.rotationSpeed;
      }
      renderDock();
    }

    function getCleanName(value, fallback) {
      const name = String(value || "").trim();
      return name || fallback;
    }

    function makeDuplicateName(baseName, collection) {
      const base = getCleanName(baseName, "Untitled");
      const usedNames = new Set(collection.map((item) => item.name));
      for (let i = 1; i <= 99; i++) {
        const nextName = `${base}${String(i).padStart(2, "0")}`;
        if (!usedNames.has(nextName)) return nextName;
      }
      return `${base}${Date.now()}`;
    }

    function flashButton(button, text) {
      const oldText = button.textContent;
      button.textContent = text;
      window.setTimeout(() => {
        button.textContent = oldText;
      }, 850);
    }

    function flashExportButton(button, text) {
      const label = button.querySelector("span:last-child");
      if (!label) return;
      const oldText = label.textContent;
      label.textContent = text;
      window.setTimeout(() => {
        label.textContent = oldText;
      }, 850);
    }

    function updatePauseButton() {
      ui.pauseRotation.textContent = state.rotationPaused ? "▶" : "Ⅱ";
      ui.pauseRotation.title = state.rotationPaused ? "继续旋转" : "暂停旋转";
      ui.pauseRotation.setAttribute("aria-label", ui.pauseRotation.title);
    }

    function getActiveUnitAxisDirection() {
      return getAxisDirectionFromAngles().normalize();
    }

    function getUnitEditorBasis() {
      unitEditorGroup.updateMatrixWorld(true);
      const quaternion = new THREE.Quaternion();
      unitEditorGroup.getWorldQuaternion(quaternion);
      return {
        tangent: new THREE.Vector3(1, 0, 0).applyQuaternion(quaternion).normalize(),
        radial: new THREE.Vector3(0, -1, 0).applyQuaternion(quaternion).normalize(),
        axis: new THREE.Vector3(0, 0, 1).applyQuaternion(quaternion).normalize()
      };
    }

    function setCameraView(position, up = new THREE.Vector3(0, 1, 0)) {
      const target = new THREE.Vector3(0, 0, 0);
      const previousDamping = orbitControls.enableDamping;
      orbitControls.enableDamping = false;
      camera.up.copy(up);
      camera.position.copy(position);
      orbitControls.target.copy(target);
      camera.lookAt(target);
      camera.updateMatrixWorld(true);
      camera.updateProjectionMatrix();
      orbitControls.update();
      orbitControls.enableDamping = previousDamping;
    }

    function setAxisParallelView() {
      const basis = getUnitEditorBasis();
      setCameraView(basis.axis.clone().multiplyScalar(8), basis.radial);
    }

    function setBeautyView() {
      setCameraView(new THREE.Vector3(4.6, -5.2, 4.2));
    }

    function setMaterialTopView() {
      state.materialViewMode = "axis";
      setMaterialGradientActive(true);
      setAxisParallelView();
      syncMaterialViewButtons();
      updateSceneMode();
      applyMaterialTexture();
    }

    function setMaterialFrontView() {
      state.materialViewMode = "radial";
      setMaterialGradientActive(true);
      const basis = getUnitEditorBasis();
      setCameraView(basis.radial.clone().multiplyScalar(8), basis.axis);
      syncMaterialViewButtons();
      updateSceneMode();
      applyMaterialTexture();
    }

    function getSupportedVideoMime() {
      const candidates = [
        "video/webm;codecs=vp9",
        "video/webm;codecs=vp8",
        "video/webm"
      ];
      return candidates.find((mime) => window.MediaRecorder?.isTypeSupported?.(mime)) || "";
    }

    function finishVideoDownload(mimeType) {
      const blob = new Blob(state.recordingChunks, { type: mimeType || "video/webm" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `ring-generator-alpha-${Date.now()}.webm`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }

    function formatRecordElapsed(ms) {
      const total = Math.max(0, ms) / 1000;
      const minutes = Math.floor(total / 60);
      const seconds = Math.floor(total % 60);
      const tenths = Math.floor((total % 1) * 10);
      return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${tenths}`;
    }

    function updateRecordElapsed() {
      if (!state.activeRecordElapsed) return;
      state.activeRecordElapsed.textContent = formatRecordElapsed(performance.now() - state.recordingStartedAt);
    }

    function resetRecordingUi() {
      state.recording = false;
      state.recordingPending = false;
      state.recorder = null;
      window.clearTimeout(state.recordingStopTimer);
      window.clearInterval(state.recordingElapsedTimer);
      state.recordingStopTimer = null;
      state.recordingElapsedTimer = null;
      if (state.activeRecordButton) {
        state.activeRecordButton.classList.remove("recording");
        state.activeRecordButton.textContent = "Start Recording";
      }
      if (state.activeRecordElapsed) {
        state.activeRecordElapsed.textContent = "00:00.0";
      }
      state.activeRecordButton = null;
      state.activeRecordElapsed = null;
    }

    function stopAlphaVideoRecording() {
      if (state.recorder && state.recorder.state !== "inactive") {
        state.recorder.stop();
      } else {
        resetRecordingUi();
      }
    }

    function startAlphaVideoRecording(row) {
      if (!renderer.domElement.captureStream || !window.MediaRecorder) {
        flashExportButton(row.querySelector(".export-trigger"), "No video");
        return;
      }
      const fps = THREE.MathUtils.clamp(Number(row.querySelector(".video-fps")?.value || 30), 1, 60);
      const mimeType = getSupportedVideoMime();
      const stream = renderer.domElement.captureStream(fps);
      state.recordingChunks = [];
      state.recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      state.recorder.addEventListener("dataavailable", (event) => {
        if (event.data?.size) state.recordingChunks.push(event.data);
      });
      state.recorder.addEventListener("stop", () => {
        finishVideoDownload(state.recorder?.mimeType || mimeType);
        stream.getTracks().forEach((track) => track.stop());
        resetRecordingUi();
      });
      state.recording = true;
      state.recordingPending = false;
      state.activeRecordButton = row.querySelector(".video-record-start");
      state.activeRecordElapsed = row.querySelector(".record-elapsed");
      state.recordingStartedAt = performance.now();
      state.activeRecordButton?.classList.add("recording");
      if (state.activeRecordButton) state.activeRecordButton.textContent = "Stop Recording";
      updateRecordElapsed();
      state.recordingElapsedTimer = window.setInterval(updateRecordElapsed, 100);
      state.recorder.start();
    }

    function prepareAlphaVideoRecording(button) {
      const row = button.closest(".export-row");
      if (state.recording) stopAlphaVideoRecording();
      else startAlphaVideoRecording(row);
    }

    function exportStage(button) {
      const row = button.closest(".export-row");
      const scale = Math.max(1, Number(row.querySelector(".export-scale")?.value || 1));
      const selectedFormat = row.querySelector(".export-format")?.value || "png";
      if (selectedFormat === "alpha-video") {
        prepareAlphaVideoRecording(button);
        return;
      }
      const format = selectedFormat === "svg" ? "svg" : (selectedFormat === "jpg" ? "jpg" : "png");
      const width = Math.max(1, Math.round(stage.clientWidth * scale));
      const height = Math.max(1, Math.round(stage.clientHeight * scale));
      const output = document.createElement("canvas");
      output.width = width;
      output.height = height;

      renderer.render(scene, camera);

      const ctx = output.getContext("2d");
      ctx.clearRect(0, 0, width, height);
      if (format === "jpg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(renderer.domElement, 0, 0, width, height);

      if (format === "svg") {
        const embeddedPng = output.toDataURL("image/png");
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><image href="${embeddedPng}" width="${width}" height="${height}"/></svg>`;
        const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `ring-generator-${Date.now()}.svg`;
        link.click();
        URL.revokeObjectURL(link.href);
        flashExportButton(button, "Done");
        return;
      }

      const mime = format === "jpg" ? "image/jpeg" : "image/png";
      const dataUrl = output.toDataURL(mime, 0.92);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `ring-generator-${Date.now()}.${format}`;
      link.click();
      flashExportButton(button, "Done");
    }

    function getAxisSnapshot(name) {
      return {
        type: "axis",
        name,
        visible: state.axisVisible,
        style: state.axisStyle,
        opacity: state.axisOpacity,
        color: state.axisColor,
        thickness: state.axisThickness,
        zeroOffset: 0,
        positiveLength: state.axisPositiveLength,
        negativeLength: state.axisNegativeLength,
        tilt: state.axisTilt,
        yaw: state.axisYaw,
        rotationSpeed: 0.72
      };
    }

    function getDiskSnapshot(name) {
      return {
        type: "disk",
        name,
        visible: state.diskVisible,
        opacity: state.diskOpacity,
        radius: state.diskRadius,
        colorMode: state.diskColorMode,
        innerColor: state.diskInnerColor,
        outerColor: state.diskOuterColor,
        materialColorA: state.diskMaterialColorA,
        materialColorB: state.diskMaterialColorB,
        materialNoise: state.diskMaterialNoise,
        materialNoiseScale: state.diskMaterialNoiseScale,
        materialRoughness: state.diskMaterialRoughness,
        materialMetallic: state.diskMaterialMetallic,
        materialEmission: state.diskMaterialEmission,
        materialPaper: state.diskMaterialPaper,
        materialOpacity: state.diskMaterialOpacity,
        materialBlend: state.diskMaterialBlend,
        materialGradientStart: { ...state.diskMaterialGradientStart },
        materialGradientEnd: { ...state.diskMaterialGradientEnd },
        materialEdited: state.diskMaterialEdited,
        normalAngle: state.diskNormalAngle,
        zeroOffset: 0,
        rotationSpeed: state.rotationSpeed,
        paused: state.rotationPaused
      };
    }

    function createUnitPreviewDataUrl() {
      const canvas = document.createElement("canvas");
      canvas.width = 180;
      canvas.height = 180;
      const ctx = canvas.getContext("2d");
      const source = renderer.domElement;

      renderer.render(scene, camera);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (source.width && source.height) {
        const sourceSize = Math.min(source.width, source.height);
        const sx = (source.width - sourceSize) / 2;
        const sy = (source.height - sourceSize) / 2;
        ctx.drawImage(source, sx, sy, sourceSize, sourceSize, 0, 0, canvas.width, canvas.height);
      }

      return canvas.toDataURL("image/png");
    }

    function createActiveUnitOnlyPreviewDataUrl() {
      const item = state.savedUnits[state.activeUnitDraftIndex];
      if (!item) return "";

      const previewGroup = new THREE.Group();
      previewGroup.userData.sourceItem = item;
      withUnitConfig(item, () => buildUnitRing(previewGroup));
      previewGroup.position.z = Number(item.unitCenterOffset ?? item.centerOffset ?? 0);
      previewGroup.rotation.set(0, 0, 0);
      scene.add(previewGroup);

      const visibility = [
        [axisFrame, axisFrame.visible],
        [unitEditorGroup, unitEditorGroup.visible],
        [savedUnitDisplayGroup, savedUnitDisplayGroup.visible],
        [circleGroup, circleGroup.visible],
        [arc, arc.visible],
        [glowArc, glowArc.visible]
      ];
      visibility.forEach(([object]) => {
        object.visible = false;
      });
      previewGroup.visible = true;

      const dataUrl = createUnitPreviewDataUrl();

      visibility.forEach(([object, visible]) => {
        object.visible = visible;
      });
      scene.remove(previewGroup);
      clearUnitGroup(previewGroup);
      return dataUrl;
    }

    function getUnitSnapshot(name, includePreview = true) {
      const snapshot = {
        type: "unit",
        name,
        visible: state.unitVisible,
        opacity: state.unitOpacity,
        rotationSpeed: state.rotationSpeed,
        paused: state.rotationPaused,
        source: state.unitSource,
        style: state.unitStyle,
        connection: state.unitConnection,
        stagger: state.unitStagger,
        unitStagger: state.unitStagger,
        unitStaggerEnabled: state.unitStaggerEnabled,
        unitTexture: state.unitTexture,
        unitModel: state.unitModel,
        unitSource: state.unitSource,
        radius: state.unitRadius,
        unitRadius: state.unitRadius,
        density: state.unitDensity,
        unitDensity: state.unitDensity,
        ringAngle: state.unitRingAngle,
        unitRingAngle: state.unitRingAngle,
        centerOffset: state.unitCenterOffset,
        unitCenterOffset: state.unitCenterOffset,
        pipeRadialDirection: state.pipeRadialDirection,
        pipeRadialLength: state.pipeRadialLength,
        pipeAxisDirection: state.pipeAxisDirection,
        pipeAxisLength: state.pipeAxisLength,
        pipeGapAngle: state.pipeGapAngle,
        pipeArrayCount: state.pipeArrayCount,
        pipeArraySpacing: state.pipeArraySpacing,
        pipeRadialArrayCount: state.pipeRadialArrayCount,
        pipeRadialArraySpacing: state.pipeRadialArraySpacing,
        pipeArrayTwist: state.pipeArrayTwist,
        staggerAngle: state.unitStaggerAngle,
        unitStaggerAngle: state.unitStaggerAngle,
        rotX: state.unitRotX,
        unitRotX: state.unitRotX,
        rotY: state.unitRotY,
        unitRotY: state.unitRotY,
        rotZ: state.unitRotZ,
        unitRotZ: state.unitRotZ,
        size: state.unitSize,
        unitSize: state.unitSize,
        aspect: state.unitAspect,
        unitAspect: state.unitAspect,
        yaw: state.unitYaw,
        unitYaw: state.unitYaw,
        pitch: state.unitPitch,
        unitPitch: state.unitPitch,
        assetName: state.unitAssetName,
        unitAssetName: state.unitAssetName,
        unitMaskEnabled: state.unitMaskEnabled,
        unitWarpToRing: state.unitWarpToRing,
        unitWarpSeamless: state.unitWarpSeamless,
        unitMaskImage: state.unitMaskImage,
        materialColorA: state.materialColorA,
        materialColorB: state.materialColorB,
        materialNoise: state.materialNoise,
        materialNoiseScale: state.materialNoiseScale,
        materialRoughness: state.materialRoughness,
        materialMetallic: state.materialMetallic,
        materialEmission: state.materialEmission,
        materialPaper: state.materialPaper,
        materialOpacity: state.materialOpacity,
        materialBlend: state.materialBlend,
        materialGradientStart: { ...state.materialGradientStart },
        materialGradientEnd: { ...state.materialGradientEnd },
        hasImage: Boolean(state.unitImage),
        draft: !includePreview
      };
      if (includePreview) {
        snapshot.previewDataUrl = createUnitPreviewDataUrl();
      }
      return snapshot;
    }

    function syncActiveUnitDraftFromState() {
      const index = state.activeUnitDraftIndex;
      const item = Number.isInteger(index) ? state.savedUnits[index] : null;
      if (!item) return;

      const id = item.id;
      const previewDataUrl = item.previewDataUrl;
      const draft = item.draft;
      const name = getCleanName(ui.unitName.value, item.name || "Unit");
      Object.assign(item, getUnitSnapshot(name, false));
      item.id = id;
      item.previewDataUrl = previewDataUrl;
      item.draft = draft;
    }

    function updateUnitAssetLabel() {
      ui.unitAssetName.textContent = state.unitAssetName || "默认素材";
    }
    function getMaterialEditorValues() {
      if (state.materialEditorTarget === "disk") {
        return {
          colorA: state.diskMaterialColorA,
          colorB: state.diskMaterialColorB,
          noise: state.diskMaterialNoise,
          noiseScale: state.diskMaterialNoiseScale,
          roughness: state.diskMaterialRoughness,
          metallic: state.diskMaterialMetallic,
          emission: state.diskMaterialEmission,
          paper: state.diskMaterialPaper,
          opacity: state.diskMaterialOpacity,
          blend: state.diskMaterialBlend,
          gradientStart: state.diskMaterialGradientStart,
          gradientEnd: state.diskMaterialGradientEnd
        };
      }
      return {
        colorA: state.materialColorA,
        colorB: state.materialColorB,
        noise: state.materialNoise,
        noiseScale: state.materialNoiseScale,
        roughness: state.materialRoughness,
        metallic: state.materialMetallic,
        emission: state.materialEmission,
        paper: state.materialPaper,
        opacity: state.materialOpacity,
        blend: state.materialBlend,
        gradientStart: state.materialGradientStart,
        gradientEnd: state.materialGradientEnd
      };
    }

    function setMaterialEditorValues(values) {
      if (state.materialEditorTarget === "disk") {
        state.diskMaterialColorA = values.colorA;
        state.diskMaterialColorB = values.colorB;
        state.diskMaterialNoise = values.noise;
        state.diskMaterialNoiseScale = values.noiseScale;
        state.diskMaterialRoughness = values.roughness;
        state.diskMaterialMetallic = values.metallic;
        state.diskMaterialEmission = values.emission;
        state.diskMaterialPaper = values.paper;
        state.diskMaterialOpacity = values.opacity;
        state.diskMaterialBlend = values.blend;
        state.diskMaterialGradientStart = { ...values.gradientStart };
        state.diskMaterialGradientEnd = { ...values.gradientEnd };
        return;
      }
      state.materialColorA = values.colorA;
      state.materialColorB = values.colorB;
      state.materialNoise = values.noise;
      state.materialNoiseScale = values.noiseScale;
      state.materialRoughness = values.roughness;
      state.materialMetallic = values.metallic;
      state.materialEmission = values.emission;
      state.materialPaper = values.paper;
      state.materialOpacity = values.opacity;
      state.materialBlend = values.blend;
      state.materialGradientStart = { ...values.gradientStart };
      state.materialGradientEnd = { ...values.gradientEnd };
    }

    function syncMaterialEditorControls() {
      const values = getMaterialEditorValues();
      ui.unitUseMask.checked = state.unitMaskEnabled;
      ui.unitWarpToRing.checked = state.unitWarpToRing;
      ui.unitWarpSeamless.checked = state.unitWarpSeamless;
      ui.unitWarpSeamlessRow.classList.toggle("hidden", !state.unitWarpToRing);
      ui.materialColorA.value = values.colorA;
      ui.materialColorB.value = values.colorB;
      ui.materialNoise.value = values.noise;
      ui.materialNoiseScale.value = values.noiseScale;
      ui.materialRoughness.value = values.roughness;
      ui.materialMetallic.value = values.metallic;
      ui.materialEmission.value = values.emission;
      ui.materialPaper.value = values.paper;
      ui.materialOpacity.value = values.opacity;
      ui.materialBlend.value = values.blend;
      ui.materialPanel.style.left = `${state.materialPanelPosition.x}px`;
      ui.materialPanel.style.top = `${state.materialPanelPosition.y}px`;
      ui.gradientLine.style.background = `linear-gradient(90deg, ${values.colorA}, ${values.colorB})`;
      const rect = stage.getBoundingClientRect();
      const sx = values.gradientStart.x * rect.width;
      const sy = values.gradientStart.y * rect.height;
      const ex = values.gradientEnd.x * rect.width;
      const ey = values.gradientEnd.y * rect.height;
      const dx = ex - sx;
      const dy = ey - sy;
      ui.gradientLine.style.left = `${sx}px`;
      ui.gradientLine.style.top = `${sy}px`;
      ui.gradientLine.style.width = `${Math.max(20, Math.hypot(dx, dy))}px`;
      ui.gradientLine.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
      ui.gradientLine.classList.toggle("hidden", !state.materialGradientActive);
    }

    function syncMaterialViewButtons() {
      ui.materialTopView.classList.toggle("active", state.materialViewMode === "axis");
      ui.materialFrontView.classList.toggle("active", state.materialViewMode === "radial");
    }

    function setMaterialGradientActive(active) {
      state.materialGradientActive = active && state.materialEditorOpen;
      ui.gradientLine.classList.toggle("hidden", !state.materialGradientActive);
      updateSceneMode();
    }

    function setMaterialEditorOpen(open) {
      state.materialEditorOpen = open;
      state.materialGradientActive = open;
      if (!open) {
        state.materialViewMode = null;
        state.materialGradientActive = false;
      }
      ui.materialEditorOverlay.classList.toggle("hidden", !open);
      if (open) syncMaterialEditorControls();
      syncMaterialViewButtons();
      updateSceneMode();
    }

    function updateMaterialStateFromControls() {
      const oldValues = getMaterialEditorValues();
      setMaterialEditorValues({
        ...oldValues,
        colorA: ui.materialColorA.value,
        colorB: ui.materialColorB.value,
        noise: clampNumber(ui.materialNoise.value, 0, 1),
        noiseScale: clampNumber(ui.materialNoiseScale.value, 1, 18),
        roughness: clampNumber(ui.materialRoughness.value, 0, 1),
        metallic: clampNumber(ui.materialMetallic.value, 0, 1),
        emission: clampNumber(ui.materialEmission.value, 0, 1),
        paper: clampNumber(ui.materialPaper.value, 0, 1),
        opacity: clampNumber(ui.materialOpacity.value, 0, 1),
        blend: ui.materialBlend.value
      });
      syncMaterialEditorControls();
      applyMaterialTexture();
    }
    function createNewUnit() {
      if (state.savedUnits.length >= 12) {
        flashButton(ui.newUnit, "Max 12");
        return;
      }

      state.savedUnits.forEach((item) => {
        item.visible = false;
      });
      state.unitVisible = true;
      ui.unitVisible.checked = true;
      state.unitCenterOffset = 0;
      syncPair(ui.axisZeroOffset, ui.axisZeroOffsetNum, state.unitCenterOffset.toFixed(2));
      state.unitYaw = 0;
      state.unitPitch = 0;
      updateUnitEditorOrientation();
      const name = `Unit ${String(state.savedUnits.length + 1).padStart(2, "0")}`;
      ui.unitName.value = name;
      const snapshot = getUnitSnapshot(name, true);
      snapshot.draft = false;
      state.savedUnits.push(snapshot);
      state.activeUnitDraftIndex = state.savedUnits.length - 1;
      state.activeDock = "unit";
      renderSavedUnitDisplays();
      renderDock();
      flashButton(ui.newUnit, "已新建");
    }

    function ensureActiveUnit() {
      if (Number.isInteger(state.activeUnitDraftIndex) && state.savedUnits[state.activeUnitDraftIndex]) return;
      createNewUnit();
    }

    function updateUnitAfterEdit() {
      ensureActiveUnit();
      updateUnitEditorGeometry();
      renderDock();
    }

    function updateActiveUnitPreview() {
      ensureActiveUnit();
      syncActiveUnitDraftFromState();
      const item = state.savedUnits[state.activeUnitDraftIndex];
      if (!item) return;
      item.previewDataUrl = createActiveUnitOnlyPreviewDataUrl();
      item.draft = false;
      renderDock();
      flashButton(ui.updateUnitPreview, "已更新");
    }

    function createNewAxis() {
      if (state.savedAxes.length >= 12) {
        flashButton(ui.newAxis, "Max 12");
        return;
      }
      state.savedAxes.push(getAxisSnapshot(getCleanName(ui.axisName.value, "Axis")));
      state.activeAxisIndex = state.savedAxes.length - 1;
      state.activeDock = "axis";
      renderDock();
      flashButton(ui.newAxis, "已新建");
    }

    function ensureActiveAxis() {
      if (Number.isInteger(state.activeAxisIndex) && state.savedAxes[state.activeAxisIndex]) return;
      createNewAxis();
    }

    function syncActiveAxisFromState() {
      const item = Number.isInteger(state.activeAxisIndex) ? state.savedAxes[state.activeAxisIndex] : null;
      if (!item) return;
      Object.assign(item, getAxisSnapshot(getCleanName(ui.axisName.value, item.name || "Axis")));
    }

    function updateAxisAfterEdit() {
      ensureActiveAxis();
      updateAxisStyle();
      syncActiveAxisFromState();
      renderDock();
    }

    function createUploadAxisIfNeeded() {
      const previousDock = state.activeDock;
      state.axisVisible = true;
      state.axisColor = "#ffffff";
      state.axisThickness = 0.004;
      ui.axisVisible.checked = true;
      ui.axisColor.value = "FFFFFF";
      syncColorPicker(ui.axisColorPicker, state.axisColor);
      syncPair(ui.axisThickness, ui.axisThicknessNum, state.axisThickness.toFixed(3));
      updateAxisStyle();
      if (!state.savedAxes.length) {
        const name = `Axis ${String(state.savedAxes.length + 1).padStart(2, "0")}`;
        ui.axisName.value = name;
        state.savedAxes.push(getAxisSnapshot(name));
        state.activeAxisIndex = state.savedAxes.length - 1;
      } else if (!Number.isInteger(state.activeAxisIndex)) {
        state.activeAxisIndex = 0;
      } else {
        syncActiveAxisFromState();
      }
      state.activeDock = previousDock || "unit";
      updateSceneMode();
      renderDock();
    }

    function createNewDisk() {
      if (state.savedDisks.length >= 12) {
        flashButton(ui.newDisk, "Max 12");
        return;
      }
      state.diskRadius = state.unitRadius;
      syncPair(ui.diskRadius, ui.diskRadiusNum, state.diskRadius.toFixed(2));
      updateDiskState();
      state.savedDisks.push(getDiskSnapshot(getCleanName(ui.diskName.value, "Disk")));
      state.activeDiskIndex = state.savedDisks.length - 1;
      state.activeDock = "disk";
      renderDock();
      flashButton(ui.newDisk, "已新建");
    }

    function ensureActiveDisk() {
      if (Number.isInteger(state.activeDiskIndex) && state.savedDisks[state.activeDiskIndex]) return;
      createNewDisk();
    }

    function syncActiveDiskFromState() {
      const item = Number.isInteger(state.activeDiskIndex) ? state.savedDisks[state.activeDiskIndex] : null;
      if (!item) return;
      Object.assign(item, getDiskSnapshot(getCleanName(ui.diskName.value, item.name || "Disk")));
    }

    function updateDiskAfterEdit() {
      ensureActiveDisk();
      updateDiskState();
      syncActiveDiskFromState();
      renderDock();
    }

    function getActiveDockCollection() {
      if (state.activeDock === "axis") return state.savedAxes;
      if (state.activeDock === "disk") return state.savedDisks;
      return state.savedUnits;
    }

    function syncUnitControlsFromState() {
      ui.unitName.value = getCleanName(ui.unitName.value, "Unit");
      ui.unitStyleButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.unitStyle === state.unitStyle);
      });
      updateUnitConnectionOptions();
      syncPair(ui.unitRadius, ui.unitRadiusNum, state.unitRadius.toFixed(2));
      syncPair(ui.unitDensity, ui.unitDensityNum, state.unitDensity.toFixed(2));
      syncPair(ui.unitRingAngle, ui.unitRingAngleNum, state.unitRingAngle);
      syncPair(ui.unitStaggerAngle, ui.unitStaggerAngleNum, state.unitStaggerAngle);
      ui.pipeRadialDirection.value = state.pipeRadialDirection;
      syncPair(ui.pipeRadialLength, ui.pipeRadialLengthNum, state.pipeRadialLength.toFixed(2));
      ui.pipeAxisDirection.value = state.pipeAxisDirection;
      syncPair(ui.pipeAxisLength, ui.pipeAxisLengthNum, state.pipeAxisLength.toFixed(2));
      syncPair(ui.pipeRingAngle, ui.pipeRingAngleNum, state.unitRingAngle);
      syncPair(ui.pipeGapAngle, ui.pipeGapAngleNum, state.pipeGapAngle);
      syncPair(ui.pipeArrayCount, ui.pipeArrayCountNum, state.pipeArrayCount);
      syncPair(ui.pipeArraySpacing, ui.pipeArraySpacingNum, state.pipeArraySpacing.toFixed(2));
      syncPair(ui.pipeRadialArrayCount, ui.pipeRadialArrayCountNum, state.pipeRadialArrayCount);
      syncPair(ui.pipeRadialArraySpacing, ui.pipeRadialArraySpacingNum, state.pipeRadialArraySpacing.toFixed(2));
      syncPair(ui.pipeArrayTwist, ui.pipeArrayTwistNum, state.pipeArrayTwist);
      syncPair(ui.pipeOpacity, ui.pipeOpacityNum, state.unitOpacity.toFixed(2));
      syncPair(ui.unitRotX, ui.unitRotXNum, state.unitRotX);
      syncPair(ui.unitRotY, ui.unitRotYNum, state.unitRotY);
      syncPair(ui.unitRotZ, ui.unitRotZNum, state.unitRotZ);
      syncPair(ui.unitSize, ui.unitSizeNum, state.unitSize.toFixed(2));
      syncPair(ui.unitOpacity, ui.unitOpacityNum, state.unitOpacity.toFixed(2));
      ui.unitVisible.checked = state.unitVisible;
      updateStaggerControls();
      syncUnitModePanels();
    }

    function applyDockItemToLiveState(item) {
      if (!item) return;

      if (item.type === "axis") {
        const itemIndex = state.savedAxes.indexOf(item);
        if (itemIndex !== -1) state.activeAxisIndex = itemIndex;
        ui.axisName.value = item.name || "Axis";
        state.axisVisible = item.visible !== false;
        state.axisOpacity = THREE.MathUtils.clamp(Number(item.opacity ?? state.axisOpacity), 0, 1);
        ui.axisVisible.checked = state.axisVisible;
        syncPair(ui.axisOpacity, ui.axisOpacityNum, state.axisOpacity.toFixed(2));
        updateAxisStyle();
        return;
      }

      if (item.type === "disk") {
        const itemIndex = state.savedDisks.indexOf(item);
        if (itemIndex !== -1) state.activeDiskIndex = itemIndex;
        ui.diskName.value = item.name || "Disk";
        state.diskVisible = item.visible !== false;
        state.diskOpacity = THREE.MathUtils.clamp(Number(item.opacity ?? state.diskOpacity), 0, 1);
        state.diskRadius = THREE.MathUtils.clamp(Number(item.radius ?? state.diskRadius), 0.1, 12);
        state.diskColorMode = item.colorMode ?? state.diskColorMode;
        state.diskInnerColor = item.innerColor ?? state.diskInnerColor;
        state.diskOuterColor = item.outerColor ?? state.diskOuterColor;
        state.diskMaterialColorA = item.materialColorA ?? state.diskMaterialColorA;
        state.diskMaterialColorB = item.materialColorB ?? state.diskMaterialColorB;
        state.diskMaterialNoise = Number(item.materialNoise ?? state.diskMaterialNoise);
        state.diskMaterialNoiseScale = Number(item.materialNoiseScale ?? state.diskMaterialNoiseScale);
        state.diskMaterialRoughness = Number(item.materialRoughness ?? state.diskMaterialRoughness);
        state.diskMaterialMetallic = Number(item.materialMetallic ?? state.diskMaterialMetallic);
        state.diskMaterialEmission = Number(item.materialEmission ?? state.diskMaterialEmission);
        state.diskMaterialPaper = Number(item.materialPaper ?? state.diskMaterialPaper);
        state.diskMaterialOpacity = Number(item.materialOpacity ?? state.diskMaterialOpacity);
        state.diskMaterialBlend = item.materialBlend ?? state.diskMaterialBlend;
        state.diskMaterialGradientStart = { ...(item.materialGradientStart ?? state.diskMaterialGradientStart) };
        state.diskMaterialGradientEnd = { ...(item.materialGradientEnd ?? state.diskMaterialGradientEnd) };
        state.diskMaterialEdited = Boolean(item.materialEdited);
        state.rotationSpeed = THREE.MathUtils.clamp(Number(item.rotationSpeed ?? state.rotationSpeed), 0, 5);
        state.rotationPaused = Boolean(item.paused);
        ui.diskVisible.checked = state.diskVisible;
        syncPair(ui.diskOpacity, ui.diskOpacityNum, state.diskOpacity.toFixed(2));
        syncPair(ui.diskRadius, ui.diskRadiusNum, state.diskRadius.toFixed(2));
        ui.diskColorMode.value = state.diskColorMode;
        ui.diskInnerColor.value = state.diskInnerColor.replace("#", "").toUpperCase();
        syncColorPicker(ui.diskInnerColorPicker, state.diskInnerColor);
        ui.diskOuterColor.value = state.diskOuterColor.replace("#", "").toUpperCase();
        syncColorPicker(ui.diskOuterColorPicker, state.diskOuterColor);
        syncRotationSpeedControls();
        updatePauseButton();
        updateDiskTexture();
        updateDiskState();
        return;
      }

      if (item.type === "unit") {
        const itemIndex = state.savedUnits.indexOf(item);
        if (itemIndex !== -1) state.activeUnitDraftIndex = itemIndex;
        ui.unitName.value = item.name || "Unit";
        state.unitStyle = item.unitStyle ?? item.style ?? state.unitStyle;
        state.unitConnection = item.unitConnection ?? item.connection ?? state.unitConnection;
        state.unitStagger = item.unitStagger ?? item.stagger ?? state.unitStagger;
        state.unitStaggerEnabled = Boolean(item.unitStaggerEnabled ?? item.stagger === "on");
        state.unitRadius = THREE.MathUtils.clamp(Number(item.unitRadius ?? item.radius ?? state.unitRadius), 0.6, 12);
        state.unitDensity = THREE.MathUtils.clamp(Number(item.unitDensity ?? item.density ?? state.unitDensity), 0, 2);
        state.unitRingAngle = THREE.MathUtils.clamp(Number(item.unitRingAngle ?? item.ringAngle ?? state.unitRingAngle), 0, 360);
        state.unitCenterOffset = THREE.MathUtils.clamp(Number(item.unitCenterOffset ?? item.centerOffset ?? 0), -3, 3);
        state.pipeRadialDirection = item.pipeRadialDirection ?? state.pipeRadialDirection;
        state.pipeRadialLength = THREE.MathUtils.clamp(Number(item.pipeRadialLength ?? state.pipeRadialLength), 0, 4);
        state.pipeAxisDirection = item.pipeAxisDirection ?? state.pipeAxisDirection;
        state.pipeAxisLength = THREE.MathUtils.clamp(Number(item.pipeAxisLength ?? state.pipeAxisLength), 0, 4);
        state.pipeGapAngle = THREE.MathUtils.clamp(Number(item.pipeGapAngle ?? state.pipeGapAngle), 0, 360);
        state.pipeArrayCount = THREE.MathUtils.clamp(Math.round(Number(item.pipeArrayCount ?? state.pipeArrayCount)), 1, 20);
        state.pipeArraySpacing = THREE.MathUtils.clamp(Number(item.pipeArraySpacing ?? state.pipeArraySpacing), 0.05, 2);
        state.pipeRadialArrayCount = THREE.MathUtils.clamp(Math.round(Number(item.pipeRadialArrayCount ?? state.pipeRadialArrayCount)), 1, 20);
        state.pipeRadialArraySpacing = THREE.MathUtils.clamp(Number(item.pipeRadialArraySpacing ?? state.pipeRadialArraySpacing), 0.05, 2);
        state.pipeArrayTwist = THREE.MathUtils.clamp(Number(item.pipeArrayTwist ?? state.pipeArrayTwist), -180, 180);
        state.unitStaggerAngle = THREE.MathUtils.clamp(Number(item.unitStaggerAngle ?? item.staggerAngle ?? state.unitStaggerAngle), -90, 90);
        state.unitRotX = THREE.MathUtils.clamp(Number(item.unitRotX ?? item.rotX ?? state.unitRotX), -180, 180);
        state.unitRotY = THREE.MathUtils.clamp(Number(item.unitRotY ?? item.rotY ?? state.unitRotY), -180, 180);
        state.unitRotZ = THREE.MathUtils.clamp(Number(item.unitRotZ ?? item.rotZ ?? state.unitRotZ), -180, 180);
        state.unitSize = THREE.MathUtils.clamp(Number(item.unitSize ?? item.size ?? state.unitSize), 0.18, 1.1);
        state.unitAspect = Number(item.unitAspect ?? item.aspect ?? state.unitAspect) || 1;
        state.unitSource = item.unitSource ?? item.source ?? state.unitSource;
        state.unitYaw = THREE.MathUtils.clamp(Number(item.unitYaw ?? item.yaw ?? 0), -360, 360);
        state.unitPitch = THREE.MathUtils.clamp(Number(item.unitPitch ?? item.pitch ?? 0), -70, 70);
        state.unitAssetName = item.unitAssetName ?? item.assetName ?? "默认素材";
        state.unitMaskEnabled = Boolean(item.unitMaskEnabled);
        state.unitWarpToRing = Boolean(item.unitWarpToRing);
        state.unitWarpSeamless = Boolean(item.unitWarpSeamless);
        state.unitMaskImage = item.unitMaskImage ?? null;
        state.materialColorA = item.materialColorA ?? state.materialColorA;
        state.materialColorB = item.materialColorB ?? state.materialColorB;
        state.materialNoise = Number(item.materialNoise ?? state.materialNoise);
        state.materialNoiseScale = Number(item.materialNoiseScale ?? state.materialNoiseScale);
        state.materialRoughness = Number(item.materialRoughness ?? state.materialRoughness);
        state.materialMetallic = Number(item.materialMetallic ?? state.materialMetallic);
        state.materialEmission = Number(item.materialEmission ?? state.materialEmission);
        state.materialPaper = Number(item.materialPaper ?? state.materialPaper);
        state.materialOpacity = Number(item.materialOpacity ?? state.materialOpacity);
        state.materialBlend = item.materialBlend ?? state.materialBlend;
        state.materialGradientStart = { ...(item.materialGradientStart ?? state.materialGradientStart) };
        state.materialGradientEnd = { ...(item.materialGradientEnd ?? state.materialGradientEnd) };
        if (item.unitTexture) state.unitTexture = item.unitTexture;
        if (item.unitModel) state.unitModel = item.unitModel;
        state.unitReady = Boolean(state.unitTexture || state.unitModel || state.unitSource === "default");
        state.unitVisible = item.visible !== false;
        state.unitOpacity = THREE.MathUtils.clamp(Number(item.opacity ?? state.unitOpacity), 0, 1);
        state.rotationSpeed = THREE.MathUtils.clamp(Number(item.rotationSpeed ?? state.rotationSpeed), 0, 5);
        state.rotationPaused = Boolean(item.paused);
        syncRotationSpeedControls();
        syncPair(ui.axisZeroOffset, ui.axisZeroOffsetNum, state.unitCenterOffset.toFixed(2));
        syncUnitControlsFromState();
        updateUnitAssetLabel();
        syncMaterialEditorControls();
        updatePauseButton();
        updateUnitEditorOrientation();
        updateUnitEditorGeometry();
        renderSavedUnitDisplays();
      }
    }

    function focusUnitDockItem(item) {
      const itemIndex = state.savedUnits.indexOf(item);
      if (itemIndex === -1) return;
      item.visible = true;
      state.activeDock = "unit";
      state.activeUnitDraftIndex = itemIndex;
      applyDockItemToLiveState(item);
      setStep("step1");
      document.querySelector(".control-panel")?.scrollTo({ top: 0, behavior: "smooth" });
      renderSavedUnitDisplays();
      renderDock();
    }

    function renderDock() {
      ui.dockTabButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.dockTab === state.activeDock);
      });

      const dataMap = {
        axis: state.savedAxes,
        disk: state.savedDisks,
        unit: state.savedUnits
      };
      const classMap = {
        axis: "preview-axis",
        disk: "preview-disk",
        unit: "preview-unit"
      };
      const labelMap = {
        axis: "Axis",
        disk: "Disk",
        unit: "Unit"
      };

      const list = dataMap[state.activeDock] || [];
      const previewClass = classMap[state.activeDock];
      const fallbackLabel = labelMap[state.activeDock];
      ui.dockGrid.innerHTML = "";

      const slotCount = Math.max(2, Math.min(12, list.length + 1));
      for (let i = 0; i < slotCount; i++) {
        const item = list[i];
        const assetItem = document.createElement("div");
        assetItem.className = `asset-item${item ? "" : " empty"}`;
        assetItem.classList.toggle("active", Boolean(item && (
          (state.activeDock === "unit" && state.activeUnitDraftIndex === i) ||
          (state.activeDock === "axis" && state.activeAxisIndex === i) ||
          (state.activeDock === "disk" && state.activeDiskIndex === i)
        )));

        const preview = document.createElement("div");
        preview.className = `asset-preview ${previewClass}`;

        if (item?.draft && !item.previewDataUrl) {
          preview.classList.add("blank-preview");
        }

        if (item?.previewDataUrl) {
          preview.classList.add("has-image");
          preview.style.backgroundImage = `url("${item.previewDataUrl}")`;
          preview.style.opacity = String(item.visible === false ? 0.32 : Math.max(0.18, item.opacity ?? 1));
        }

        if (item && item.visible === false) {
          preview.style.opacity = "0.32";
        }

        if (item && state.activeDock === "axis") {
          preview.style.setProperty("--asset-color", item.color);
          preview.style.setProperty("--asset-opacity", String(item.opacity));
          preview.style.setProperty("--axis-thickness", `${Math.max(1, item.thickness * 80)}px`);
          preview.style.setProperty("--axis-rotate", `${34 + item.yaw * 0.12}deg`);
        }

        if (item && state.activeDock === "disk") {
          preview.style.setProperty("--disk-inner", item.innerColor);
          preview.style.setProperty("--disk-outer", item.colorMode === "radial" ? item.outerColor : item.innerColor);
          preview.style.setProperty("--disk-opacity", String(Math.max(0.18, item.opacity)));
        }

        const name = document.createElement("div");
        name.className = "asset-name";
        name.textContent = item ? item.name : `${fallbackLabel} ${String(i + 1).padStart(2, "0")}`;

        const previewWrap = document.createElement("div");
        previewWrap.className = "asset-preview-wrap";
        previewWrap.appendChild(preview);
        previewWrap.appendChild(name);

        if (item) {
          const deleteButton = document.createElement("button");
          deleteButton.className = "asset-delete";
          deleteButton.type = "button";
          deleteButton.textContent = "×";
          deleteButton.title = "删除";
          deleteButton.addEventListener("click", () => {
            getActiveDockCollection().splice(i, 1);
            if (state.activeDock === "unit") {
              if (state.activeUnitDraftIndex === i) {
                state.activeUnitDraftIndex = null;
              } else if (state.activeUnitDraftIndex > i) {
                state.activeUnitDraftIndex -= 1;
              }
            } else if (state.activeDock === "axis") {
              if (state.activeAxisIndex === i) {
                state.activeAxisIndex = null;
              } else if (state.activeAxisIndex > i) {
                state.activeAxisIndex -= 1;
              }
            } else if (state.activeDock === "disk") {
              if (state.activeDiskIndex === i) {
                state.activeDiskIndex = null;
              } else if (state.activeDiskIndex > i) {
                state.activeDiskIndex -= 1;
              }
            }
            renderSavedUnitDisplays();
            renderDock();
          });
          assetItem.appendChild(deleteButton);

          const controls = document.createElement("div");
          controls.className = "asset-control-stack";

          const makeRow = (icon, title, input) => {
            const row = document.createElement("div");
            row.className = "asset-control-row";

            if (icon === "pause") {
              if (input) {
                input.style.gridColumn = "1 / 3";
                input.style.width = "44px";
                row.appendChild(input);
              }
              return row;
            }

            if (icon === "eye") {
              const visibleButton = document.createElement("button");
              visibleButton.className = "asset-icon-button";
              visibleButton.type = "button";
              visibleButton.title = title;
              visibleButton.innerHTML = '<span class="eye-icon"></span>';
              visibleButton.style.opacity = item.visible === false ? "0.38" : "1";
              visibleButton.addEventListener("click", () => {
                item.visible = item.visible === false;
                if (state.activeDock !== "unit" || state.activeUnitDraftIndex === i) {
                  applyDockItemToLiveState(item);
                }
                renderSavedUnitDisplays();
                renderDock();
              });
              row.appendChild(visibleButton);
            } else {
              const iconEl = document.createElement("span");
              iconEl.className = "asset-icon-button";
              iconEl.title = title;
              iconEl.textContent = icon;
              row.appendChild(iconEl);
            }

            if (input) row.appendChild(input);
            return row;
          };

          const opacityInput = document.createElement("input");
          opacityInput.className = "asset-mini-input";
          opacityInput.type = "text";
          opacityInput.inputMode = "decimal";
          opacityInput.min = "0";
          opacityInput.max = "1";
          opacityInput.step = "0.01";
          opacityInput.title = "透明度";
          opacityInput.value = Number(item.opacity ?? 1).toFixed(2);
          opacityInput.addEventListener("input", () => {
            item.opacity = THREE.MathUtils.clamp(Number(opacityInput.value), 0, 1);
            preview.style.setProperty("--asset-opacity", String(item.opacity));
            preview.style.setProperty("--disk-opacity", String(Math.max(0.18, item.opacity)));
            if (state.activeDock !== "unit" || state.activeUnitDraftIndex === i) {
              applyDockItemToLiveState(item);
            } else {
              renderSavedUnitDisplays();
            }
            if (item.previewDataUrl && item.visible !== false) {
              preview.style.opacity = String(Math.max(0.18, item.opacity));
            }
          });

          // Row 1: eye + pause side by side
          const eyePauseRow = document.createElement("div");
          eyePauseRow.className = "asset-control-row row-icon-pair";
          // Eye button
          const visibleBtn = document.createElement("button");
          visibleBtn.className = "asset-icon-button";
          visibleBtn.type = "button";
          visibleBtn.title = "显示/隐藏";
          visibleBtn.innerHTML = '<span class="eye-icon"></span>';
          visibleBtn.style.opacity = item.visible === false ? "0.38" : "1";
          visibleBtn.addEventListener("click", () => {
            item.visible = item.visible === false;
            if (state.activeDock !== "unit" || state.activeUnitDraftIndex === i) {
              applyDockItemToLiveState(item);
            }
            renderSavedUnitDisplays();
            renderDock();
          });
          eyePauseRow.appendChild(visibleBtn);
          // Pause button (in same row, only for non-axis)
          if (state.activeDock !== "axis") {
            const pauseButton = document.createElement("button");
            pauseButton.className = "asset-icon-button";
            pauseButton.type = "button";
            pauseButton.title = item.paused ? "继续旋转" : "暂停旋转";
            pauseButton.textContent = item.paused ? "▶" : "Ⅱ";
            pauseButton.addEventListener("click", () => {
              item.paused = !item.paused;
              if (state.activeDock !== "unit" || state.activeUnitDraftIndex === i) {
                applyDockItemToLiveState(item);
              }
              renderDock();
            });
            eyePauseRow.appendChild(pauseButton);
          }
          controls.appendChild(eyePauseRow);
          // Row 2: A + opacity
          controls.appendChild(makeRow("A", "透明度", opacityInput));

          assetItem.addEventListener("click", (event) => {
            if (event.target.closest(".asset-control-stack, .asset-delete")) return;
            if (state.activeDock === "unit") {
              focusUnitDockItem(item);
              return;
            }
            applyDockItemToLiveState(item);
            renderDock();
          });

          assetItem.appendChild(previewWrap);
          assetItem.appendChild(controls);
        } else {
          assetItem.appendChild(previewWrap);
        }

        ui.dockGrid.appendChild(assetItem);
      }
    }

    function setDockCollapsed(collapsed) {
      state.dockCollapsed = collapsed;
      ui.assetDock.classList.toggle("collapsed", collapsed);
      ui.dockToggle.textContent = "";
      ui.dockToggle.title = collapsed ? "展开资源栏" : "收起资源栏";
      ui.dockToggle.setAttribute("aria-label", ui.dockToggle.title);
    }

    function setAxisDirectionFromPointer(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      const center = new THREE.Vector3(0, 0, 0).project(camera);
      const centerX = (center.x * 0.5 + 0.5) * rect.width;
      const centerY = (-center.y * 0.5 + 0.5) * rect.height;
      const pointerX = event.clientX - rect.left;
      const pointerY = event.clientY - rect.top;
      const scale = Math.min(rect.width, rect.height) * 0.34;
      const dx = (pointerX - centerX) / scale;
      const dy = (pointerY - centerY) / scale;

      const cameraDirection = new THREE.Vector3();
      camera.getWorldDirection(cameraDirection);
      const towardCamera = cameraDirection.clone().multiplyScalar(-1).normalize();
      const cameraRight = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion).normalize();
      const cameraUp = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion).normalize();
      const direction = towardCamera
        .multiplyScalar(0.9)
        .add(cameraRight.multiplyScalar(dx))
        .add(cameraUp.multiplyScalar(-dy))
        .normalize();

      getAnglesFromAxisDirection(direction);
      updateAxisDirection();
    }

    function setUnitDirectionFromDrag(event) {
      if (!state.unitDragStart) return;
      const dx = event.clientX - state.unitDragStart.x;
      const dy = event.clientY - state.unitDragStart.y;
      state.unitYaw = state.unitDragStart.yaw + dx * 0.35;
      state.unitPitch = THREE.MathUtils.clamp(state.unitDragStart.pitch + dy * 0.28, -70, 70);
      updateUnitEditorOrientation();
      syncActiveUnitDraftFromState();
      renderSavedUnitDisplays();
      renderDock();
    }

    function getStageNormalizedPoint(event) {
      const rect = stage.getBoundingClientRect();
      return {
        x: THREE.MathUtils.clamp((event.clientX - rect.left) / rect.width, 0, 1),
        y: THREE.MathUtils.clamp((event.clientY - rect.top) / rect.height, 0, 1)
      };
    }

    function beginGradientHandleDrag(kind, event) {
      event.preventDefault();
      event.stopPropagation();
      const move = (moveEvent) => {
        const point = getStageNormalizedPoint(moveEvent);
        const values = getMaterialEditorValues();
        if (kind === "start") values.gradientStart = point;
        else values.gradientEnd = point;
        setMaterialEditorValues(values);
        syncMaterialEditorControls();
        applyMaterialTexture();
      };
      const stop = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", stop);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", stop);
      move(event);
    }

    function beginMaterialPanelDrag(event) {
      if (event.target.closest("button")) return;
      event.preventDefault();
      const startX = event.clientX;
      const startY = event.clientY;
      const panelStart = { ...state.materialPanelPosition };
      const move = (moveEvent) => {
        const rect = stage.getBoundingClientRect();
        state.materialPanelPosition = {
          x: THREE.MathUtils.clamp(panelStart.x + moveEvent.clientX - startX, 8, Math.max(8, rect.width - 260)),
          y: THREE.MathUtils.clamp(panelStart.y + moveEvent.clientY - startY, 8, Math.max(8, rect.height - 360))
        };
        syncMaterialEditorControls();
      };
      const stop = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", stop);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", stop);
    }

    function clearStoredModel(model) {
      if (!model) return;
      model.traverse((node) => {
        if (node.geometry) node.geometry.dispose();
        if (node.material) {
          const materials = Array.isArray(node.material) ? node.material : [node.material];
          materials.forEach((material) => material.dispose());
        }
      });
    }

    function normalizeUnitModel(model) {
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      const maxSize = Math.max(size.x, size.y, size.z, 0.001);
      const wrapper = new THREE.Group();
      model.position.sub(center);
      model.scale.setScalar(1.2 / maxSize);
      wrapper.add(model);
      return wrapper;
    }

    function loadUnitModel(file) {
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        const loader = new GLTFLoader();
        loader.parse(
          reader.result,
          "",
          (gltf) => {
            clearStoredModel(state.unitModel);
            state.unitSource = "model";
            state.unitAssetName = file.name;
            prepareUnitModelMaterials(gltf.scene);
            state.unitModel = normalizeUnitModel(gltf.scene);
            state.unitImage = null;
            state.unitAspect = 1;
            updateUnitConnectionOptions();
            updateUnitAssetLabel();
            updateUnitAfterEdit();
            createUploadAxisIfNeeded();
          },
          (error) => {
            console.error("GLB load failed", error);
          }
        );
      });
      reader.readAsArrayBuffer(file);
    }

    function isImageFile(file) {
      const name = file?.name?.toLowerCase() || "";
      return Boolean(file && (
        file.type?.startsWith("image/") ||
        /\.(png|jpe?g|webp|gif|bmp)$/i.test(name)
      ));
    }

    function loadUnitImage(file) {
      if (!isImageFile(file)) return;
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        new THREE.TextureLoader().load(
          reader.result,
          (texture) => {
            const image = texture.image;
            state.unitSource = "image";
            state.unitAssetName = file.name;
            state.unitVisible = true;
            ui.unitVisible.checked = true;
            state.unitImage = image;
            state.unitMaskImage = image;
            state.unitAspect = image?.naturalWidth && image?.naturalHeight ? image.naturalWidth / image.naturalHeight : 1;
            clearStoredModel(state.unitModel);
            state.unitModel = null;
            updateUnitConnectionOptions();
            updateUnitAssetLabel();
            if (state.unitMaskEnabled) {
              texture.dispose();
              applyMaterialTexture();
            } else {
              setUnitTexture(texture);
            }
            updateUnitAfterEdit();
            createUploadAxisIfNeeded();
          },
          undefined,
          () => {
            console.error("Image load failed", file.name);
          }
        );
      });
      reader.addEventListener("error", () => {
        console.error("Image read failed", file.name);
      });
      reader.readAsDataURL(file);
    }

    function loadUnitFile(file) {
      if (!file) return;
      const name = file.name.toLowerCase();
      if (isImageFile(file)) {
        loadUnitImage(file);
        return;
      }
      if (name.endsWith(".glb") || file.type === "model/gltf-binary") {
        loadUnitModel(file);
      }
    }

    ui.tabButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (state.materialEditorTarget === "unit") setMaterialEditorOpen(false);
        ui.tabButtons.forEach((tab) => tab.classList.toggle("active", tab === button));
        ui.axisPanel.classList.toggle("active", button.dataset.tab === "axis");
        ui.diskPanel.classList.toggle("active", button.dataset.tab === "disk");
      });
    });

    ui.stepButtons.forEach((button) => {
      button.addEventListener("click", () => setStep(button.dataset.step));
    });

    document.querySelectorAll(".last-step-button").forEach((button) => {
      button.addEventListener("click", () => setStep("step1"));
    });

    document.querySelectorAll(".step-action-button.next-step").forEach((button) => {
      button.addEventListener("click", () => {
        state.unitReady = true;
        circleGroup.rotation.z = 0;
        elapsedSeconds = 0;
        updateUnitEditorGeometry();
        setStep("step2");
      });
    });

    ui.unitStyleButtons.forEach((button) => {
      button.addEventListener("click", () => {
        setUnitStyle(button.dataset.unitStyle);
        updateUnitAfterEdit();
      });
    });

    ui.unitName.addEventListener("input", () => {
      ensureActiveUnit();
      syncActiveUnitDraftFromState();
      renderDock();
    });

    ui.unitUpload.addEventListener("change", () => {
      loadUnitFile(ui.unitUpload.files?.[0]);
    });

    ui.unitUseMask.addEventListener("change", () => {
      state.unitMaskEnabled = ui.unitUseMask.checked;
      if (state.unitMaskEnabled) applyMaterialTexture();
      else updateUnitAfterEdit();
    });

    ui.unitWarpToRing.addEventListener("change", () => {
      state.unitWarpToRing = ui.unitWarpToRing.checked;
      ui.unitWarpSeamlessRow.classList.toggle("hidden", !state.unitWarpToRing);
      updateUnitAfterEdit();
    });

    ui.unitWarpSeamless.addEventListener("change", () => {
      state.unitWarpSeamless = ui.unitWarpSeamless.checked;
      updateUnitAfterEdit();
    });

    ui.openMaterialEditor.addEventListener("click", () => {
      state.materialEditorTarget = "unit";
      state.unitMaskEnabled = true;
      ui.unitUseMask.checked = true;
      setMaterialEditorOpen(true);
      applyMaterialTexture();
    });

    ui.openPipeMaterialEditor.addEventListener("click", () => {
      state.materialEditorTarget = "unit";
      state.unitMaskEnabled = false;
      ui.unitUseMask.checked = false;
      setMaterialEditorOpen(true);
      syncActiveUnitDraftFromState();
      renderDock();
    });

    ui.openDiskMaterialEditor.addEventListener("click", () => {
      state.materialEditorTarget = "disk";
      ensureActiveDisk();
      setMaterialEditorOpen(true);
      applyMaterialTexture();
    });

    ui.closeMaterialEditor.addEventListener("click", () => {
      setMaterialEditorOpen(false);
    });

    ui.materialPanel.addEventListener("pointerdown", (event) => {
      if (event.target === ui.closeMaterialEditor || event.target.closest("#closeMaterialEditor")) return;
      setMaterialGradientActive(true);
      syncMaterialEditorControls();
    });

    [
      ui.materialColorA,
      ui.materialColorB,
      ui.materialNoise,
      ui.materialNoiseScale,
      ui.materialRoughness,
      ui.materialMetallic,
      ui.materialEmission,
      ui.materialPaper,
      ui.materialOpacity,
      ui.materialBlend
    ].forEach((control) => {
      control.addEventListener("input", updateMaterialStateFromControls);
      control.addEventListener("change", updateMaterialStateFromControls);
    });

    ui.applyMaterialEdit.addEventListener("click", () => {
      updateMaterialStateFromControls();
      flashButton(ui.applyMaterialEdit, "已应用");
    });

    ui.gradientStart.addEventListener("pointerdown", (event) => beginGradientHandleDrag("start", event));
    ui.gradientEnd.addEventListener("pointerdown", (event) => beginGradientHandleDrag("end", event));
    ui.materialPanelHandle.addEventListener("pointerdown", beginMaterialPanelDrag);

    ui.removeUnitAsset.addEventListener("click", () => {
      state.unitAssetName = "默认素材";
      state.unitSource = "image";
      state.unitImage = null;
      state.unitMaskImage = null;
      state.unitMaskEnabled = false;
      clearStoredModel(state.unitModel);
      state.unitModel = null;
      state.unitAspect = 1;
      setUnitTexture(createEmptyUnitTexture()); // 改为空白纹理，不恢复默认 C 形
      updateUnitAssetLabel();
      syncMaterialEditorControls();
      updateUnitAfterEdit();
      ui.unitUpload.value = "";
    });

    ui.unitConnection.addEventListener("change", () => {
      state.unitConnection = ui.unitConnection.value;
      updateUnitConnectionOptions();
      updateUnitAfterEdit();
    });

    function updateStaggerControls() {
      // 错位角度滑条已改为直接显示，不再依赖 checkbox
      state.unitStagger = "on";
      state.unitStaggerEnabled = true;
    }

    ui.unitRadius.addEventListener("input", () => {
      state.unitRadius = clampNumber(ui.unitRadius.value, 0.6, 12);
      syncPair(ui.unitRadius, ui.unitRadiusNum, state.unitRadius.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.unitRadiusNum.addEventListener("input", () => {
      state.unitRadius = clampNumber(ui.unitRadiusNum.value, 0.6, 12);
      syncPair(ui.unitRadius, ui.unitRadiusNum, state.unitRadius.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.unitDensity.addEventListener("input", () => {
      state.unitDensity = clampNumber(ui.unitDensity.value, 0, 2);
      syncPair(ui.unitDensity, ui.unitDensityNum, state.unitDensity.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.unitDensityNum.addEventListener("input", () => {
      state.unitDensity = clampNumber(ui.unitDensityNum.value, 0, 2);
      syncPair(ui.unitDensity, ui.unitDensityNum, state.unitDensity.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.unitRingAngle.addEventListener("input", () => {
      state.unitRingAngle = clampNumber(ui.unitRingAngle.value, 0, 360);
      syncPair(ui.unitRingAngle, ui.unitRingAngleNum, state.unitRingAngle);
      syncPair(ui.pipeRingAngle, ui.pipeRingAngleNum, state.unitRingAngle);
      updateUnitAfterEdit();
    });

    ui.unitRingAngleNum.addEventListener("input", () => {
      state.unitRingAngle = clampNumber(ui.unitRingAngleNum.value, 0, 360);
      syncPair(ui.unitRingAngle, ui.unitRingAngleNum, state.unitRingAngle);
      syncPair(ui.pipeRingAngle, ui.pipeRingAngleNum, state.unitRingAngle);
      updateUnitAfterEdit();
    });

    ui.unitStaggerAngle.addEventListener("input", () => {
      state.unitStaggerAngle = clampNumber(ui.unitStaggerAngle.value, -90, 90);
      syncPair(ui.unitStaggerAngle, ui.unitStaggerAngleNum, state.unitStaggerAngle);
      updateUnitAfterEdit();
    });

    ui.unitStaggerAngleNum.addEventListener("input", () => {
      state.unitStaggerAngle = clampNumber(ui.unitStaggerAngleNum.value, -90, 90);
      syncPair(ui.unitStaggerAngle, ui.unitStaggerAngleNum, state.unitStaggerAngle);
      updateUnitAfterEdit();
    });

    ui.pipeRadialDirection.addEventListener("change", () => {
      state.pipeRadialDirection = ui.pipeRadialDirection.value;
      updateUnitAfterEdit();
    });

    ui.pipeRadialLength.addEventListener("input", () => {
      state.pipeRadialLength = clampNumber(ui.pipeRadialLength.value, 0, 4);
      syncPair(ui.pipeRadialLength, ui.pipeRadialLengthNum, state.pipeRadialLength.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.pipeRadialLengthNum.addEventListener("input", () => {
      state.pipeRadialLength = clampNumber(ui.pipeRadialLengthNum.value, 0, 4);
      syncPair(ui.pipeRadialLength, ui.pipeRadialLengthNum, state.pipeRadialLength.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.pipeAxisDirection.addEventListener("change", () => {
      state.pipeAxisDirection = ui.pipeAxisDirection.value;
      updateUnitAfterEdit();
    });

    ui.pipeAxisLength.addEventListener("input", () => {
      state.pipeAxisLength = clampNumber(ui.pipeAxisLength.value, 0, 4);
      syncPair(ui.pipeAxisLength, ui.pipeAxisLengthNum, state.pipeAxisLength.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.pipeAxisLengthNum.addEventListener("input", () => {
      state.pipeAxisLength = clampNumber(ui.pipeAxisLengthNum.value, 0, 4);
      syncPair(ui.pipeAxisLength, ui.pipeAxisLengthNum, state.pipeAxisLength.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.pipeRingAngle.addEventListener("input", () => {
      state.unitRingAngle = clampNumber(ui.pipeRingAngle.value, 0, 360);
      syncPair(ui.pipeRingAngle, ui.pipeRingAngleNum, state.unitRingAngle);
      updateUnitAfterEdit();
    });

    ui.pipeRingAngleNum.addEventListener("input", () => {
      state.unitRingAngle = clampNumber(ui.pipeRingAngleNum.value, 0, 360);
      syncPair(ui.pipeRingAngle, ui.pipeRingAngleNum, state.unitRingAngle);
      updateUnitAfterEdit();
    });

    ui.pipeGapAngle.addEventListener("input", () => {
      state.pipeGapAngle = clampNumber(ui.pipeGapAngle.value, 0, 360);
      syncPair(ui.pipeGapAngle, ui.pipeGapAngleNum, state.pipeGapAngle);
      updateUnitAfterEdit();
    });

    ui.pipeGapAngleNum.addEventListener("input", () => {
      state.pipeGapAngle = clampNumber(ui.pipeGapAngleNum.value, 0, 360);
      syncPair(ui.pipeGapAngle, ui.pipeGapAngleNum, state.pipeGapAngle);
      updateUnitAfterEdit();
    });

    ui.unitGapAngle.addEventListener("input", () => {
      state.unitGapAngle = clampNumber(ui.unitGapAngle.value, 0, 360);
      syncPair(ui.unitGapAngle, ui.unitGapAngleNum, state.unitGapAngle);
      updateUnitAfterEdit();
    });
    ui.unitGapAngleNum.addEventListener("input", () => {
      state.unitGapAngle = clampNumber(ui.unitGapAngleNum.value, 0, 360);
      syncPair(ui.unitGapAngle, ui.unitGapAngleNum, state.unitGapAngle);
      updateUnitAfterEdit();
    });

    ui.pipeArrayCount.addEventListener("input", () => {
      state.pipeArrayCount = clampNumber(Math.round(Number(ui.pipeArrayCount.value)), 1, 20);
      syncPair(ui.pipeArrayCount, ui.pipeArrayCountNum, state.pipeArrayCount);
      syncUnitModePanels();
      updateUnitAfterEdit();
    });

    ui.pipeArrayCountNum.addEventListener("input", () => {
      state.pipeArrayCount = clampNumber(Math.round(Number(ui.pipeArrayCountNum.value)), 1, 20);
      syncPair(ui.pipeArrayCount, ui.pipeArrayCountNum, state.pipeArrayCount);
      syncUnitModePanels();
      updateUnitAfterEdit();
    });

    ui.pipeArraySpacing.addEventListener("input", () => {
      state.pipeArraySpacing = clampNumber(ui.pipeArraySpacing.value, 0.05, 2);
      syncPair(ui.pipeArraySpacing, ui.pipeArraySpacingNum, state.pipeArraySpacing.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.pipeArraySpacingNum.addEventListener("input", () => {
      state.pipeArraySpacing = clampNumber(ui.pipeArraySpacingNum.value, 0.05, 2);
      syncPair(ui.pipeArraySpacing, ui.pipeArraySpacingNum, state.pipeArraySpacing.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.pipeRadialArrayCount.addEventListener("input", () => {
      state.pipeRadialArrayCount = clampNumber(Math.round(Number(ui.pipeRadialArrayCount.value)), 1, 20);
      syncPair(ui.pipeRadialArrayCount, ui.pipeRadialArrayCountNum, state.pipeRadialArrayCount);
      updateUnitAfterEdit();
    });

    ui.pipeRadialArrayCountNum.addEventListener("input", () => {
      state.pipeRadialArrayCount = clampNumber(Math.round(Number(ui.pipeRadialArrayCountNum.value)), 1, 20);
      syncPair(ui.pipeRadialArrayCount, ui.pipeRadialArrayCountNum, state.pipeRadialArrayCount);
      updateUnitAfterEdit();
    });

    ui.pipeRadialArraySpacing.addEventListener("input", () => {
      state.pipeRadialArraySpacing = clampNumber(ui.pipeRadialArraySpacing.value, 0.05, 2);
      syncPair(ui.pipeRadialArraySpacing, ui.pipeRadialArraySpacingNum, state.pipeRadialArraySpacing.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.pipeRadialArraySpacingNum.addEventListener("input", () => {
      state.pipeRadialArraySpacing = clampNumber(ui.pipeRadialArraySpacingNum.value, 0.05, 2);
      syncPair(ui.pipeRadialArraySpacing, ui.pipeRadialArraySpacingNum, state.pipeRadialArraySpacing.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.pipeArrayTwist.addEventListener("input", () => {
      state.pipeArrayTwist = clampNumber(ui.pipeArrayTwist.value, -180, 180);
      syncPair(ui.pipeArrayTwist, ui.pipeArrayTwistNum, state.pipeArrayTwist);
      updateUnitAfterEdit();
    });

    ui.pipeArrayTwistNum.addEventListener("input", () => {
      state.pipeArrayTwist = clampNumber(ui.pipeArrayTwistNum.value, -180, 180);
      syncPair(ui.pipeArrayTwist, ui.pipeArrayTwistNum, state.pipeArrayTwist);
      updateUnitAfterEdit();
    });

    ui.pipeOpacity.addEventListener("input", () => {
      state.unitOpacity = clampNumber(ui.pipeOpacity.value, 0, 1);
      syncPair(ui.pipeOpacity, ui.pipeOpacityNum, state.unitOpacity.toFixed(2));
      syncPair(ui.unitOpacity, ui.unitOpacityNum, state.unitOpacity.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.pipeOpacityNum.addEventListener("input", () => {
      state.unitOpacity = clampNumber(ui.pipeOpacityNum.value, 0, 1);
      syncPair(ui.pipeOpacity, ui.pipeOpacityNum, state.unitOpacity.toFixed(2));
      syncPair(ui.unitOpacity, ui.unitOpacityNum, state.unitOpacity.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.unitRotX.addEventListener("input", () => {
      state.unitRotX = clampNumber(ui.unitRotX.value, -180, 180);
      syncPair(ui.unitRotX, ui.unitRotXNum, state.unitRotX);
      updateUnitAfterEdit();
    });

    ui.unitRotXNum.addEventListener("input", () => {
      state.unitRotX = clampNumber(ui.unitRotXNum.value, -180, 180);
      syncPair(ui.unitRotX, ui.unitRotXNum, state.unitRotX);
      updateUnitAfterEdit();
    });

    ui.unitRotY.addEventListener("input", () => {
      state.unitRotY = clampNumber(ui.unitRotY.value, -180, 180);
      syncPair(ui.unitRotY, ui.unitRotYNum, state.unitRotY);
      updateUnitAfterEdit();
    });

    ui.unitRotYNum.addEventListener("input", () => {
      state.unitRotY = clampNumber(ui.unitRotYNum.value, -180, 180);
      syncPair(ui.unitRotY, ui.unitRotYNum, state.unitRotY);
      updateUnitAfterEdit();
    });

    ui.unitRotZ.addEventListener("input", () => {
      state.unitRotZ = clampNumber(ui.unitRotZ.value, -180, 180);
      syncPair(ui.unitRotZ, ui.unitRotZNum, state.unitRotZ);
      updateUnitAfterEdit();
    });

    ui.unitRotZNum.addEventListener("input", () => {
      state.unitRotZ = clampNumber(ui.unitRotZNum.value, -180, 180);
      syncPair(ui.unitRotZ, ui.unitRotZNum, state.unitRotZ);
      updateUnitAfterEdit();
    });

    ui.unitVisible.addEventListener("change", () => {
      state.unitVisible = ui.unitVisible.checked;
      updateUnitAfterEdit();
      updateSceneMode();
    });

    ui.unitSize.addEventListener("input", () => {
      state.unitSize = clampNumber(ui.unitSize.value, 0.18, 1.1);
      syncPair(ui.unitSize, ui.unitSizeNum, state.unitSize.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.unitSizeNum.addEventListener("input", () => {
      state.unitSize = clampNumber(ui.unitSizeNum.value, 0.18, 1.1);
      syncPair(ui.unitSize, ui.unitSizeNum, state.unitSize.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.unitOpacity.addEventListener("input", () => {
      state.unitOpacity = clampNumber(ui.unitOpacity.value, 0, 1);
      syncPair(ui.unitOpacity, ui.unitOpacityNum, state.unitOpacity.toFixed(2));
      syncPair(ui.pipeOpacity, ui.pipeOpacityNum, state.unitOpacity.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.unitOpacityNum.addEventListener("input", () => {
      state.unitOpacity = clampNumber(ui.unitOpacityNum.value, 0, 1);
      syncPair(ui.unitOpacity, ui.unitOpacityNum, state.unitOpacity.toFixed(2));
      syncPair(ui.pipeOpacity, ui.pipeOpacityNum, state.unitOpacity.toFixed(2));
      updateUnitAfterEdit();
    });

    ui.dockTabButtons.forEach((button) => {
      button.addEventListener("click", () => {
        state.activeDock = button.dataset.dockTab;
        renderDock();
      });
    });

    ui.dockToggle.addEventListener("click", () => {
      setDockCollapsed(!state.dockCollapsed);
    });

    ui.exportButtons.forEach((button) => {
      button.addEventListener("click", () => exportStage(button));
    });

    ui.exportFormats.forEach((select) => {
      select.addEventListener("change", () => {
        const row = select.closest(".export-row");
        const isVideo = select.value === "alpha-video";
        row?.querySelector(".video-export-settings")?.classList.toggle("hidden", !isVideo);
        row?.querySelector(".video-fps")?.classList.toggle("hidden", !isVideo);
        row?.querySelector(".export-scale")?.classList.toggle("hidden", isVideo);
      });
    });

    ui.videoRecordButtons.forEach((button) => {
      button.addEventListener("click", () => prepareAlphaVideoRecording(button));
    });

    ui.pauseRotation.addEventListener("click", () => {
      state.rotationPaused = !state.rotationPaused;
      state.savedDisks.forEach((item) => {
        item.paused = state.rotationPaused;
      });
      state.savedUnits.forEach((item) => {
        item.paused = state.rotationPaused;
      });
      updatePauseButton();
      renderDock();
    });

    ui.viewAxisParallel.addEventListener("click", setAxisParallelView);
    ui.viewBeautyAngle.addEventListener("click", setBeautyView);
    ui.materialTopView.addEventListener("click", setMaterialTopView);
    ui.materialFrontView.addEventListener("click", setMaterialFrontView);

    ui.rotationSpeed.addEventListener("input", () => {
      state.rotationSpeed = speedSliderToValue(ui.rotationSpeed.value);
      syncRotationSpeedControls();
      syncRotationSpeedToActiveObject();
    });

    ui.rotationSpeedNum.addEventListener("input", () => {
      state.rotationSpeed = clampNumber(ui.rotationSpeedNum.value, 0, 5);
      syncRotationSpeedControls();
      syncRotationSpeedToActiveObject();
    });

    ui.newAxis.addEventListener("click", createNewAxis);
    ui.newDisk.addEventListener("click", createNewDisk);
    ui.newUnit.addEventListener("click", createNewUnit);
    ui.updateUnitPreview.addEventListener("click", updateActiveUnitPreview);

    ui.axisName.addEventListener("input", () => {
      ensureActiveAxis();
      syncActiveAxisFromState();
      renderDock();
    });

    ui.diskName.addEventListener("input", () => {
      ensureActiveDisk();
      syncActiveDiskFromState();
      renderDock();
    });

    ui.axisVisible.addEventListener("change", () => {
      state.axisVisible = ui.axisVisible.checked;
      updateAxisAfterEdit();
    });

    ui.axisStyle.addEventListener("change", () => {
      state.axisStyle = ui.axisStyle.value;
      updateAxisAfterEdit();
    });

    bindHexInput(ui.axisColor, ui.axisColorPicker, () => state.axisColor, (color) => {
      state.axisColor = color;
      updateAxisAfterEdit();
    });

    ui.axisOpacity.addEventListener("input", () => {
      state.axisOpacity = Number(ui.axisOpacity.value);
      syncPair(ui.axisOpacity, ui.axisOpacityNum, state.axisOpacity.toFixed(2));
      updateAxisAfterEdit();
    });

    ui.axisOpacityNum.addEventListener("input", () => {
      state.axisOpacity = clampNumber(ui.axisOpacityNum.value, 0, 1);
      syncPair(ui.axisOpacity, ui.axisOpacityNum, state.axisOpacity.toFixed(2));
      updateAxisAfterEdit();
    });

    ui.axisThickness.addEventListener("input", () => {
      state.axisThickness = Number(ui.axisThickness.value);
      syncPair(ui.axisThickness, ui.axisThicknessNum, state.axisThickness.toFixed(3));
      updateAxisAfterEdit();
    });

    ui.axisThicknessNum.addEventListener("input", () => {
      state.axisThickness = clampNumber(ui.axisThicknessNum.value, 0.001, 0.16);
      syncPair(ui.axisThickness, ui.axisThicknessNum, state.axisThickness.toFixed(3));
      updateAxisAfterEdit();
    });

    ui.axisZeroOffset.addEventListener("input", () => {
      state.unitCenterOffset = Number(ui.axisZeroOffset.value);
      syncPair(ui.axisZeroOffset, ui.axisZeroOffsetNum, state.unitCenterOffset.toFixed(2));
      updateUnitCenterOffset();
      ensureActiveUnit();
      syncActiveUnitDraftFromState();
      renderSavedUnitDisplays();
      renderDock();
    });

    ui.axisZeroOffsetNum.addEventListener("input", () => {
      state.unitCenterOffset = clampNumber(ui.axisZeroOffsetNum.value, -3, 3);
      syncPair(ui.axisZeroOffset, ui.axisZeroOffsetNum, state.unitCenterOffset.toFixed(2));
      updateUnitCenterOffset();
      ensureActiveUnit();
      syncActiveUnitDraftFromState();
      renderSavedUnitDisplays();
      renderDock();
    });

    ui.axisPositiveLength.addEventListener("input", () => {
      state.axisPositiveLength = Number(ui.axisPositiveLength.value);
      syncPair(ui.axisPositiveLength, ui.axisPositiveLengthNum, state.axisPositiveLength.toFixed(2));
      updateAxisAfterEdit();
    });

    ui.axisPositiveLengthNum.addEventListener("input", () => {
      state.axisPositiveLength = clampNumber(ui.axisPositiveLengthNum.value, 0, 30);
      syncPair(ui.axisPositiveLength, ui.axisPositiveLengthNum, state.axisPositiveLength.toFixed(2));
      updateAxisAfterEdit();
    });

    ui.axisNegativeLength.addEventListener("input", () => {
      state.axisNegativeLength = Number(ui.axisNegativeLength.value);
      syncPair(ui.axisNegativeLength, ui.axisNegativeLengthNum, state.axisNegativeLength.toFixed(2));
      updateAxisAfterEdit();
    });

    ui.axisNegativeLengthNum.addEventListener("input", () => {
      state.axisNegativeLength = clampNumber(ui.axisNegativeLengthNum.value, 0, 30);
      syncPair(ui.axisNegativeLength, ui.axisNegativeLengthNum, state.axisNegativeLength.toFixed(2));
      updateAxisAfterEdit();
    });

    ui.showPositiveTip.addEventListener("change", () => {
      state.showPositiveTip = ui.showPositiveTip.checked;
      updateAxisAfterEdit();
    });

    ui.showNegativeTip.addEventListener("change", () => {
      state.showNegativeTip = ui.showNegativeTip.checked;
      updateAxisAfterEdit();
    });

    ui.showCenterPoint.addEventListener("change", () => {
      state.showCenterPoint = ui.showCenterPoint.checked;
      updateAxisAfterEdit();
    });

    ui.pointSize.addEventListener("input", () => {
      state.pointSize = Number(ui.pointSize.value);
      syncPair(ui.pointSize, ui.pointSizeNum, state.pointSize.toFixed(3));
      updateAxisAfterEdit();
    });

    ui.pointSizeNum.addEventListener("input", () => {
      state.pointSize = clampNumber(ui.pointSizeNum.value, 0.02, 0.18);
      syncPair(ui.pointSize, ui.pointSizeNum, state.pointSize.toFixed(3));
      updateAxisAfterEdit();
    });

    ui.axisTilt.addEventListener("input", () => {
      state.axisTilt = Number(ui.axisTilt.value);
      syncPair(ui.axisTilt, ui.axisTiltNum, state.axisTilt);
      updateAxisDirection();
      ensureActiveAxis();
      syncActiveAxisFromState();
      renderDock();
    });

    ui.axisTiltNum.addEventListener("input", () => {
      state.axisTilt = clampNumber(ui.axisTiltNum.value, 0, 160);
      syncPair(ui.axisTilt, ui.axisTiltNum, state.axisTilt);
      updateAxisDirection();
      ensureActiveAxis();
      syncActiveAxisFromState();
      renderDock();
    });

    ui.axisYaw.addEventListener("input", () => {
      state.axisYaw = Number(ui.axisYaw.value);
      syncPair(ui.axisYaw, ui.axisYawNum, state.axisYaw);
      updateAxisDirection();
      ensureActiveAxis();
      syncActiveAxisFromState();
      renderDock();
    });

    ui.axisYawNum.addEventListener("input", () => {
      state.axisYaw = clampNumber(ui.axisYawNum.value, -180, 180);
      syncPair(ui.axisYaw, ui.axisYawNum, state.axisYaw);
      updateAxisDirection();
      ensureActiveAxis();
      syncActiveAxisFromState();
      renderDock();
    });

    ui.diskVisible.addEventListener("change", () => {
      state.diskVisible = ui.diskVisible.checked;
      updateDiskAfterEdit();
    });

    ui.diskOpacity.addEventListener("input", () => {
      state.diskOpacity = Number(ui.diskOpacity.value);
      syncPair(ui.diskOpacity, ui.diskOpacityNum, state.diskOpacity.toFixed(2));
      updateDiskAfterEdit();
    });

    ui.diskOpacityNum.addEventListener("input", () => {
      state.diskOpacity = clampNumber(ui.diskOpacityNum.value, 0, 1);
      syncPair(ui.diskOpacity, ui.diskOpacityNum, state.diskOpacity.toFixed(2));
      updateDiskAfterEdit();
    });

    ui.diskRadius.addEventListener("input", () => {
      state.diskRadius = Number(ui.diskRadius.value);
      syncPair(ui.diskRadius, ui.diskRadiusNum, state.diskRadius.toFixed(2));
      updateDiskAfterEdit();
    });

    ui.diskRadiusNum.addEventListener("input", () => {
      state.diskRadius = clampNumber(ui.diskRadiusNum.value, 0.1, 12);
      syncPair(ui.diskRadius, ui.diskRadiusNum, state.diskRadius.toFixed(2));
      updateDiskAfterEdit();
    });

    ui.diskColorMode.addEventListener("change", () => {
      state.diskMaterialEdited = false;
      state.diskColorMode = ui.diskColorMode.value;
      updateDiskTexture();
      ensureActiveDisk();
      syncActiveDiskFromState();
      renderDock();
    });

    bindHexInput(ui.diskInnerColor, ui.diskInnerColorPicker, () => state.diskInnerColor, (color) => {
      state.diskMaterialEdited = false;
      state.diskInnerColor = color;
      updateDiskTexture();
      ensureActiveDisk();
      syncActiveDiskFromState();
      renderDock();
    });

    bindHexInput(ui.diskOuterColor, ui.diskOuterColorPicker, () => state.diskOuterColor, (color) => {
      state.diskMaterialEdited = false;
      state.diskOuterColor = color;
      updateDiskTexture();
      ensureActiveDisk();
      syncActiveDiskFromState();
      renderDock();
    });

    ui.diskNormalAngle.addEventListener("input", () => {
      state.diskNormalAngle = Number(ui.diskNormalAngle.value);
      syncPair(ui.diskNormalAngle, ui.diskNormalAngleNum, state.diskNormalAngle);
      updateDiskAfterEdit();
    });

    ui.diskNormalAngleNum.addEventListener("input", () => {
      state.diskNormalAngle = clampNumber(ui.diskNormalAngleNum.value, 0, 90);
      syncPair(ui.diskNormalAngle, ui.diskNormalAngleNum, state.diskNormalAngle);
      updateDiskAfterEdit();
    });

    ui.resetDiskNormal.addEventListener("click", () => {
      state.diskNormalAngle = 0;
      syncPair(ui.diskNormalAngle, ui.diskNormalAngleNum, 0);
      updateDiskAfterEdit();
    });

    renderer.domElement.addEventListener("pointerdown", () => {
      if (state.materialGradientActive) setMaterialGradientActive(false);
    }, { capture: true });

    renderer.domElement.addEventListener("pointerdown", (event) => {
      if (state.materialGradientActive) setMaterialGradientActive(false);
      if (state.activeStep === "step1") {
        state.draggingUnit = true;
        state.unitDragStart = {
          x: event.clientX,
          y: event.clientY,
          yaw: state.unitYaw,
          pitch: state.unitPitch
        };
        renderer.domElement.setPointerCapture(event.pointerId);
        updateSceneMode();
        return;
      }

    });

    renderer.domElement.addEventListener("pointermove", (event) => {
      if (state.activeStep === "step1" && state.draggingUnit) {
        setUnitDirectionFromDrag(event);
        return;
      }

    });

    renderer.domElement.addEventListener("pointerup", (event) => {
      state.draggingUnit = false;
      state.unitDragStart = null;
      if (renderer.domElement.hasPointerCapture(event.pointerId)) {
        renderer.domElement.releasePointerCapture(event.pointerId);
      }
      updateSceneMode();
    });

    renderer.domElement.addEventListener("pointerleave", () => {
      state.draggingUnit = false;
      state.unitDragStart = null;
      updateSceneMode();
    });

    renderer.domElement.addEventListener("wheel", () => {
      if (state.materialGradientActive) setMaterialGradientActive(false);
    }, { capture: true, passive: true });

    renderer.domElement.addEventListener("wheel", (event) => {
      event.preventDefault();
      if (state.materialGradientActive) setMaterialGradientActive(false);
      const target = orbitControls.target;
      const offset = camera.position.clone().sub(target);
      const scale = event.deltaY > 0 ? 1.08 : 0.92;
      const nextDistance = THREE.MathUtils.clamp(
        offset.length() * scale,
        orbitControls.minDistance,
        orbitControls.maxDistance
      );
      offset.setLength(nextDistance);
      camera.position.copy(target).add(offset);
      camera.lookAt(target);
      orbitControls.update();
    }, { passive: false });

    function resize() {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }

    let elapsedSeconds = 0;
    let lastFrameTime = performance.now();
    function animate() {
      requestAnimationFrame(animate);
      const now = performance.now();
      const deltaSeconds = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      orbitControls.update();
      if (!state.rotationPaused) {
        elapsedSeconds += deltaSeconds;
      }
      if (state.activeStep === "step2") {
        if (!state.rotationPaused) {
          savedUnitDisplayGroup.children.forEach((group) => {
            const item = group.userData.sourceItem;
            if (!item || item.paused) return;
            group.rotation.z += deltaSeconds * THREE.MathUtils.clamp(Number(item.rotationSpeed ?? state.rotationSpeed), 0, 5);
          });
          if (state.savedUnits.length === 0) {
            circleGroup.rotation.z = elapsedSeconds * state.rotationSpeed;
          }
        }
      }
      arc.scale.setScalar(1);
      glowArc.scale.setScalar(1);
      stars.rotation.y += 0.0005;
      stars.rotation.x += 0.0002;
      renderer.render(scene, camera);
    }

    updateAxisDirection();
    updateAxisStyle();
    updateDiskState();
    updateUnitEditorGeometry();
    updateUnitEditorOrientation();
    renderDock();
    setDockCollapsed(false);
    updateUnitConnectionOptions();
    updateStaggerControls();
    updateUnitAssetLabel();
    syncMaterialEditorControls();
    syncRotationSpeedControls();
    setUnitStyle("discrete");
    setStep("step1");
    resize();
    animate();
    window.addEventListener("resize", resize);
