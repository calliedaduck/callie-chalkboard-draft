(function () {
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

  function updateText() {
    if (!chalkInput || !chalkPreview) return;
    chalkPreview.textContent = chalkInput.value;
  }

  function setAlignment(align) {
    if (!chalkPreview) return;
    chalkPreview.style.textAlign = align;
    alignButtons.forEach((btn) => {
      const isActive = btn.dataset.align === align;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function updateChalkSize() {
    if (!chalkSizeInput || !chalkPreview) return;
    const size = Number(chalkSizeInput.value);
    chalkPreview.style.fontSize = `${size}px`;
    const blur = (size / 32) * 2;
    chalkPreview.style.textShadow = `0 0 ${blur.toFixed(1)}px rgba(244, 241, 234, 0.48), 1px 1px 0 rgba(255, 255, 255, 0.12)`;
  }

  function updateLineSpacing() {
    if (!lineSpacingInput || !chalkPreview) return;
    chalkPreview.style.lineHeight = lineSpacingInput.value;
  }

  function updateDustLevel() {
    if (!dustLevelInput) return;
    const level = Number(dustLevelInput.value);
    if (dustLayer) {
      dustLayer.style.opacity = String((level / 100) * 0.85);
    }
    if (chalkPreview) {
      const chalkOpacity = 1 - (level / 100) * 0.14;
      chalkPreview.style.opacity = chalkOpacity.toFixed(2);
    }
  }

  function updateLightAngle() {
    if (!lightAngleInput) return;
    const angle = Number(lightAngleInput.value);
    const slateAngle = 90 + angle * 0.5;
    if (lightWash) {
      lightWash.style.background = `linear-gradient(${slateAngle}deg, rgba(255, 248, 225, 0.16) 0%, rgba(255, 248, 225, 0) 60%)`;
    }
    if (morningLight) {
      morningLight.style.background = `linear-gradient(${slateAngle}deg, rgba(255, 246, 220, 0.55) 0%, rgba(255, 246, 220, 0) 58%)`;
    }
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

  updateText();
  setAlignment('center');
  updateChalkSize();
  updateLineSpacing();
  updateDustLevel();
  updateLightAngle();
})();
