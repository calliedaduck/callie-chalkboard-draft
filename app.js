(function () {
  const STORAGE_KEY = 'chalkboard-draft-state-v1';

  const chalkInput = document.getElementById('chalk-input');
  const chalkPreview = document.getElementById('chalk-preview');
  const alignButtons = document.querySelectorAll('.align-btn');
  const chalkSizeInput = document.getElementById('chalk-size');
  const lineSpacingInput = document.getElementById('line-spacing');
  const dustLevelInput = document.getElementById('dust-level');
  const lightAngleInput = document.getElementById('light-angle');
  const dustLayer = document.querySelector('.chalk-dust-layer');
  const lightWash = document.querySelector('.light-wash');
  const morningLight = document.querySelector('.morning-light');
  const controlsPanel = document.querySelector('.controls-panel');

  const state = {
    text: chalkInput ? chalkInput.value : '',
    align: 'center',
    size: chalkSizeInput ? Number(chalkSizeInput.value) : 32,
    lineSpacing: lineSpacingInput ? Number(lineSpacingInput.value) : 1.35,
    dust: dustLevelInput ? Number(dustLevelInput.value) : 35,
    lightAngle: lightAngleInput ? Number(lightAngleInput.value) : 35
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore storage quota or private-mode errors
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.text === 'string') state.text = parsed.text;
      if (['left', 'center', 'right'].includes(parsed.align)) state.align = parsed.align;
      if (typeof parsed.size === 'number' && !Number.isNaN(parsed.size)) state.size = parsed.size;
      if (typeof parsed.lineSpacing === 'number' && !Number.isNaN(parsed.lineSpacing)) state.lineSpacing = parsed.lineSpacing;
      if (typeof parsed.dust === 'number' && !Number.isNaN(parsed.dust)) state.dust = parsed.dust;
      if (typeof parsed.lightAngle === 'number' && !Number.isNaN(parsed.lightAngle)) state.lightAngle = parsed.lightAngle;
    } catch (err) {
      // Ignore malformed storage data
    }
  }

  function syncInputsFromState() {
    if (chalkInput) chalkInput.value = state.text;
    if (chalkSizeInput) chalkSizeInput.value = String(state.size);
    if (lineSpacingInput) lineSpacingInput.value = String(state.lineSpacing);
    if (dustLevelInput) dustLevelInput.value = String(state.dust);
    if (lightAngleInput) lightAngleInput.value = String(state.lightAngle);
  }

  function updateText() {
    if (!chalkInput || !chalkPreview) return;
    state.text = chalkInput.value;
    chalkPreview.textContent = state.text;
    saveState();
  }

  function setAlignment(align) {
    if (!chalkPreview) return;
    state.align = align;
    chalkPreview.style.textAlign = align;
    alignButtons.forEach((btn) => {
      const isActive = btn.dataset.align === align;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
    saveState();
  }

  function updateChalkSize() {
    if (!chalkSizeInput || !chalkPreview) return;
    const size = Number(chalkSizeInput.value);
    state.size = size;
    chalkPreview.style.fontSize = `${size}px`;
    const blur = (size / 32) * 2;
    chalkPreview.style.textShadow = `0 0 ${blur.toFixed(1)}px rgba(244, 241, 234, 0.48), 1px 1px 0 rgba(255, 255, 255, 0.12)`;
    saveState();
  }

  function updateLineSpacing() {
    if (!lineSpacingInput || !chalkPreview) return;
    state.lineSpacing = Number(lineSpacingInput.value);
    chalkPreview.style.lineHeight = String(state.lineSpacing);
    saveState();
  }

  function updateDustLevel() {
    if (!dustLevelInput) return;
    const level = Number(dustLevelInput.value);
    state.dust = level;
    if (dustLayer) {
      dustLayer.style.opacity = String((level / 100) * 0.85);
    }
    if (chalkPreview) {
      const chalkOpacity = 1 - (level / 100) * 0.14;
      chalkPreview.style.opacity = chalkOpacity.toFixed(2);
    }
    saveState();
  }

  function updateLightAngle() {
    if (!lightAngleInput) return;
    const angle = Number(lightAngleInput.value);
    state.lightAngle = angle;
    const slateAngle = 90 + angle * 0.5;
    if (lightWash) {
      lightWash.style.background = `linear-gradient(${slateAngle}deg, rgba(255, 248, 225, 0.16) 0%, rgba(255, 248, 225, 0) 60%)`;
    }
    if (morningLight) {
      morningLight.style.background = `linear-gradient(${slateAngle}deg, rgba(255, 246, 220, 0.55) 0%, rgba(255, 246, 220, 0) 58%)`;
    }
    saveState();
  }

  function exportBoardAsPng() {
    const width = 840;
    const height = 1040;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Morning background
    const bgGrad = ctx.createRadialGradient(160, 140, 40, 420, 520, 760);
    bgGrad.addColorStop(0, '#fbf7ef');
    bgGrad.addColorStop(0.5, '#f3ede2');
    bgGrad.addColorStop(1, '#e3d9c8');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Wooden frame
    const frameX = 80;
    const frameY = 70;
    const frameW = 680;
    const frameH = 880;
    const woodGrad = ctx.createLinearGradient(frameX, frameY, frameX + frameW, frameY + frameH);
    woodGrad.addColorStop(0, '#b9895b');
    woodGrad.addColorStop(0.52, '#96663b');
    woodGrad.addColorStop(1, '#6b4423');
    ctx.fillStyle = woodGrad;
    ctx.beginPath();
    ctx.roundRect(frameX, frameY, frameW, frameH, 16);
    ctx.fill();

    // Slate
    const slateX = frameX + 40;
    const slateY = frameY + 40;
    const slateW = frameW - 80;
    const slateH = frameH - 96;
    const slateGrad = ctx.createLinearGradient(slateX, slateY, slateX, slateY + slateH);
    slateGrad.addColorStop(0, '#262b28');
    slateGrad.addColorStop(1, '#1b1f1d');
    ctx.fillStyle = slateGrad;
    ctx.beginPath();
    ctx.roundRect(slateX, slateY, slateW, slateH, 6);
    ctx.fill();

    // Subtle chalk dust speckles
    const dustAlpha = (state.dust / 100) * 0.22;
    if (dustAlpha > 0) {
      ctx.fillStyle = `rgba(244, 241, 234, ${dustAlpha.toFixed(3)})`;
      for (let i = 0; i < 240; i += 1) {
        const dx = slateX + ((i * 73) % slateW);
        const dy = slateY + ((i * 137) % slateH);
        ctx.fillRect(dx, dy, 2, 2);
      }
    }

    // Morning light wash across slate
    const rad = ((90 + state.lightAngle * 0.5) * Math.PI) / 180;
    const lx = Math.cos(rad) * 280;
    const ly = Math.sin(rad) * 280;
    const washGrad = ctx.createLinearGradient(
      slateX + slateW / 2 - lx,
      slateY + slateH / 2 - ly,
      slateX + slateW / 2 + lx,
      slateY + slateH / 2 + ly
    );
    washGrad.addColorStop(0, 'rgba(255, 248, 225, 0.16)');
    washGrad.addColorStop(0.6, 'rgba(255, 248, 225, 0)');
    ctx.fillStyle = washGrad;
    ctx.fillRect(slateX, slateY, slateW, slateH);

    // Chalk text
    const fontSize = state.size * 1.65;
    const lineHeightPx = fontSize * state.lineSpacing;
    const lines = (state.text || '').split('\n');
    const totalTextHeight = lines.length * lineHeightPx;
    let startY = slateY + (slateH - totalTextHeight) / 2 + fontSize * 0.8;

    ctx.save();
    ctx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
    ctx.fillStyle = `rgba(244, 241, 234, ${(1 - (state.dust / 100) * 0.14).toFixed(2)})`;
    ctx.shadowColor = 'rgba(244, 241, 234, 0.45)';
    ctx.shadowBlur = (state.size / 32) * 3;
    ctx.textAlign = state.align;

    const textX =
      state.align === 'left'
        ? slateX + 48
        : state.align === 'right'
          ? slateX + slateW - 48
          : slateX + slateW / 2;

    lines.forEach((line) => {
      ctx.fillText(line, textX, startY, slateW - 96);
      startY += lineHeightPx;
    });
    ctx.restore();

    // Chalk stick & small green glass marble on the ledge
    const ledgeY = slateY + slateH + 18;
    ctx.fillStyle = '#f4f1ea';
    ctx.beginPath();
    ctx.roundRect(slateX + 36, ledgeY, 64, 12, 4);
    ctx.fill();

    const marbleX = slateX + slateW - 34;
    const marbleY = ledgeY + 4;
    const marbleGrad = ctx.createRadialGradient(marbleX - 3, marbleY - 3, 2, marbleX, marbleY, 12);
    marbleGrad.addColorStop(0, '#c8f0d4');
    marbleGrad.addColorStop(0.45, '#4b9b6e');
    marbleGrad.addColorStop(1, '#1f5336');
    ctx.fillStyle = marbleGrad;
    ctx.beginPath();
    ctx.arc(marbleX, marbleY, 11, 0, Math.PI * 2);
    ctx.fill();

    const link = document.createElement('a');
    link.download = 'chalkboard-draft.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function mountExportControl() {
    if (!controlsPanel) return;
    const group = document.createElement('div');
    group.className = 'control-group';

    const label = document.createElement('span');
    label.className = 'control-label';
    label.textContent = 'Export';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'align-btn';
    btn.textContent = 'Save Board as PNG';
    btn.style.width = '100%';
    btn.addEventListener('click', exportBoardAsPng);

    group.appendChild(label);
    group.appendChild(btn);
    controlsPanel.appendChild(group);
  }

  if (chalkInput) {
    chalkInput.addEventListener('input', updateText);
  }

  alignButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setAlignment(btn.dataset.align || 'center');
    });
  });

  if (chalkSizeInput) {
    chalkSizeInput.addEventListener('input', updateChalkSize);
  }

  if (lineSpacingInput) {
    lineSpacingInput.addEventListener('input', updateLineSpacing);
  }

  if (dustLevelInput) {
    dustLevelInput.addEventListener('input', updateDustLevel);
  }

  if (lightAngleInput) {
    lightAngleInput.addEventListener('input', updateLightAngle);
  }

  loadState();
  syncInputsFromState();
  updateText();
  setAlignment(state.align);
  updateChalkSize();
  updateLineSpacing();
  updateDustLevel();
  updateLightAngle();
  mountExportControl();
})();
