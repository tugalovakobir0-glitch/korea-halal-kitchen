console.log("Home frontend javascript file");

function fitElementToParent(el, padding) {
  let timeout = null;

  function resize() {
    if (timeout) clearTimeout(timeout);
    anime.set(el, { scale: 1 });
    const pad = padding || 0;
    const parentEl = el.parentNode;
    const elOffsetWidth = el.offsetWidth - pad;
    const parentOffsetWidth = parentEl.offsetWidth;
    const ratio = Math.min(1.05, parentOffsetWidth / elOffsetWidth);
    timeout = setTimeout(function () {
      anime.set(el, { scale: ratio });
    }, 10);
  }

  resize();
  window.addEventListener("resize", resize);
}

(function () {
  const animEl = document.querySelector(".halal-kitchen-animation");
  if (!animEl || typeof anime === "undefined") return;

  fitElementToParent(animEl);

  // 1. Intro line-drawing & reveal timeline (Korean Dancheong & Halal mandala + Ttukbaegi)
  const introTimeline = anime.timeline({
    easing: "easeOutExpo",
  });

  introTimeline
    .add({
      targets: [".kitchen-svg .dancheong-ring-outer", ".kitchen-svg .dancheong-ring-inner"],
      opacity: [0, 0.95],
      scale: [0.85, 1],
      duration: 1000,
    })
    .add(
      {
        targets: ".kitchen-svg .draw-line",
        strokeDashoffset: [anime.setDashoffset, 0],
        duration: 1800,
        delay: anime.stagger(160),
        easing: "easeInOutSine",
      },
      "-=750",
    )
    .add(
      {
        targets: ".kitchen-svg .ttukbaegi-group",
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 900,
      },
      "-=1100",
    )
    .add(
      {
        targets: ".kitchen-svg .chopsticks-group",
        opacity: [0, 1],
        translateX: [45, 0],
        translateY: [-25, 0],
        duration: 850,
      },
      "-=700",
    )
    .add(
      {
        targets: ".kitchen-svg .halal-crest",
        opacity: [0, 1],
        scale: [0.6, 1],
        duration: 800,
        easing: "easeOutBack",
      },
      "-=650",
    )
    .add(
      {
        targets: [".kitchen-svg .arc-title", ".kitchen-svg .arc-subtitle"],
        opacity: [0, 1],
        duration: 900,
      },
      "-=600",
    );

  // 2. Counter-rotating Korean Dancheong & Islamic geometric rings
  anime({
    targets: ".kitchen-svg .dancheong-ring-outer",
    rotate: 360,
    duration: 48000,
    easing: "linear",
    loop: true,
  });

  anime({
    targets: ".kitchen-svg .dancheong-ring-inner",
    rotate: -360,
    duration: 36000,
    easing: "linear",
    loop: true,
  });

  anime({
    targets: ".kitchen-svg .mandala-frame",
    rotate: 360,
    duration: 90000,
    easing: "linear",
    loop: true,
  });

  // 3. Halal Crescent & Star floating + warm aura pulse
  anime({
    targets: ".kitchen-svg .halal-crest",
    translateY: [-5, 5],
    scale: [0.98, 1.04],
    duration: 2800,
    direction: "alternate",
    easing: "easeInOutSine",
    loop: true,
  });

  anime({
    targets: ".kitchen-svg .outer-aura",
    scale: [0.94, 1.06],
    opacity: [0.75, 1],
    duration: 3200,
    direction: "alternate",
    easing: "easeInOutQuad",
    loop: true,
  });

  // 4. Rising aromatic steam wisps from the Korean stone bowl
  anime({
    targets: ".kitchen-svg .steam-line",
    translateY: [10, -24],
    opacity: [
      { value: 0, duration: 0 },
      { value: 0.85, duration: 700 },
      { value: 0, duration: 1500 },
    ],
    strokeDashoffset: [anime.setDashoffset, 0],
    duration: 2200,
    delay: anime.stagger(320),
    easing: "easeInOutSine",
    loop: true,
  });

  // 5. Floating spice & sesame sparks
  anime({
    targets: ".kitchen-svg .spark-dot",
    translateY: [8, -42],
    translateX: function (_el, i) {
      return i % 2 === 0 ? [0, 8] : [0, -8];
    },
    opacity: [
      { value: 0, duration: 0 },
      { value: 0.9, duration: 600 },
      { value: 0, duration: 1800 },
    ],
    scale: [0.6, 1.25],
    duration: 2400,
    delay: anime.stagger(350),
    easing: "easeOutQuad",
    loop: true,
  });

  // 6. Hearth flames flickering beneath the Ttukbaegi
  anime({
    targets: ".kitchen-svg .flame",
    scaleY: [0.88, 1.16],
    scaleX: [1.04, 0.94],
    opacity: [0.75, 1],
    duration: 650,
    delay: anime.stagger(160),
    direction: "alternate",
    easing: "easeInOutSine",
    loop: true,
  });

  // 7. Simmering broth ripple & cardinal gems shimmer
  anime({
    targets: ".kitchen-svg .broth-ripple",
    scale: [0.9, 1.08],
    opacity: [0.65, 0.15],
    duration: 1800,
    direction: "alternate",
    easing: "easeInOutQuad",
    loop: true,
  });

  anime({
    targets: ".kitchen-svg .cardinal-gems .gem",
    opacity: [0.35, 1],
    scale: [0.85, 1.15],
    duration: 1200,
    delay: anime.stagger(250),
    direction: "alternate",
    easing: "easeInOutSine",
    loop: true,
  });
})();
