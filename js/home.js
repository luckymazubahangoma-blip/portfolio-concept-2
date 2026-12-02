/* Scroll-led four-point feature sequence and accessible automatic wallet preview. */
(() => {
  const featureSection = document.querySelector(".wallet-feature");
  const stepCount = document.querySelector(".feature-step-count");
  const stepTitle = document.querySelector(".feature-step-copy h3");
  const stepText = document.querySelector(".feature-step-copy p");
  const progressPoints = Array.from(document.querySelectorAll(".feature-progress-point"));
  const progressRail = document.querySelector(".feature-progress");
  const wallet = document.querySelector(".wallet");

  if (wallet) {
    const walletMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const showWallet = (visible) => wallet.classList.toggle("wallet-is-focused", visible);
    if (walletMotionPreference.matches) {
      showWallet(true);
    } else {
      showWallet(false);
      window.setInterval(() => {
        showWallet(!wallet.classList.contains("wallet-is-focused"));
      }, 3600);
    }
    wallet.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showWallet(!wallet.classList.contains("wallet-is-focused"));
      }
    });
  }

  const steps = [
    { label: "01 — GET PAID", title: "Payments without the runaround.", text: "Give clients a clearer way to pay, while keeping every incoming payment easy to follow." },
    { label: "02 — STAY CLEAR", title: "Know where things stand.", text: "Bring payment activity into a clearer view, so the important details are easier to keep up with." },
    { label: "03 — MOVE FASTER", title: "Spend less time switching.", text: "Keep everyday money tasks closer together and give more of your attention back to the work." },
    { label: "04 — GROW READY", title: "Build with room to grow.", text: "A more connected view of your business finances helps you make your next move with confidence." }
  ];

  if (!featureSection || !stepCount || !stepTitle || !stepText || !progressPoints.length || !window.gsap || !window.ScrollTrigger) return;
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
    if (progressRail) progressRail.style.setProperty("--progress", (next / 3 * 100) + "%");
    progressPoints.forEach((point, pointIndex) => {
      point.classList.toggle("is-active", pointIndex === next);
      point.classList.toggle("is-complete", pointIndex < next);
    });
  };

  setStep(0);
  if (reducedMotion) return;

  // The section stays in normal document flow. Scrolling through it updates
  // the active point; there is no pinning, wheel rotation or forced scroll.
  ScrollTrigger.create({
    trigger: featureSection,
    start: "top 72%",
    end: "bottom 38%",
    scrub: false,
    onUpdate: (self) => setStep(Math.min(3, Math.floor(self.progress * 4))),
    onLeave: () => setStep(3),
    onEnterBack: () => setStep(0),
    onLeaveBack: () => setStep(0)
  });
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
})();
