/* Pinned four-point feature sequence and accessible wallet interactions. */
(() => {
  const wheel = document.querySelector(".wheel-items");
  const featureSection = document.querySelector(".wallet-feature");
  const stepCount = document.querySelector(".feature-step-count");
  const stepTitle = document.querySelector(".feature-step-copy h3");
  const stepText = document.querySelector(".feature-step-copy p");
  const wheelCore = document.querySelector(".wheel-core");
  const wallet = document.querySelector(".wallet");
  const points = Array.from(document.querySelectorAll(".wheel-point"));

  if (wallet) {
    const walletMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let walletCycle;
    const showWallet = (visible) => wallet.classList.toggle("wallet-is-focused", visible);

    if (walletMotionPreference.matches) {
      // Keep the useful balance visible without running automatic motion.
      showWallet(true);
    } else {
      // Cycle between the tucked-away cards and the revealed balance automatically.
      showWallet(false);
      walletCycle = window.setInterval(() => {
        showWallet(!wallet.classList.contains("wallet-is-focused"));
      }, 3600);
    }

    wallet.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showWallet(!wallet.classList.contains("wallet-is-focused"));
      }
    });
    wallet.addEventListener("blur", () => {
      if (!walletMotionPreference.matches) showWallet(false);
    });
  }

  const steps = [
    { label: "01 — GET PAID", title: "Payments without the runaround.", text: "Give clients a clearer way to pay, while keeping every incoming payment easy to follow.", core: "Get paid." },
    { label: "02 — STAY CLEAR", title: "Know where things stand.", text: "Bring payment activity into a clearer view, so the important details are easier to keep up with.", core: "Stay clear." },
    { label: "03 — MOVE FASTER", title: "Spend less time switching.", text: "Keep everyday money tasks closer together and give more of your attention back to the work.", core: "Move faster." },
    { label: "04 — GROW READY", title: "Build with room to grow.", text: "A more connected view of your business finances helps you make your next move with confidence.", core: "Grow ready." }
  ];

  if (!wheel || !featureSection || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeStep = -1;

  const setStep = (index) => {
    const next = Math.max(0, Math.min(steps.length - 1, index));
    if (next === activeStep) return;
    activeStep = next;
    const item = steps[next];
    stepCount.textContent = item.label;
    stepTitle.textContent = item.title;
    stepText.textContent = item.text;
    wheelCore.querySelector("span").textContent = String(next + 1).padStart(2, "0") + " / 04";
    wheelCore.querySelector("strong").textContent = item.core;
    points.forEach((point, pointIndex) => point.classList.toggle("is-active", pointIndex === next));
  };

  if (reducedMotion) {
    setStep(0);
    return;
  }

  gsap.to(wheel, {
    rotation: 360,
    ease: "none",
    scrollTrigger: {
      trigger: featureSection,
      start: "top top",
      end: "+=260%",
      pin: true,
      pinSpacing: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => setStep(Math.min(3, Math.floor(self.progress * 4))),
      onLeave: () => setStep(3),
      onEnterBack: () => setStep(3)
    }
  });
  setStep(0);
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
})();
