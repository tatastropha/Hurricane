(function () {
  "use strict";

  /* ---------- Sticky header scroll state ---------- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");

  navToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Hero health gauge animation ---------- */
  const gaugeCircle = document.getElementById("gaugeCircle");
  const gaugeNumber = document.getElementById("gaugeNumber");
  const scanCard = document.getElementById("scanCard");
  const CIRCUMFERENCE = 314; // 2 * PI * r(50), matches stroke-dasharray in CSS
  const TARGET_SCORE = 92;
  let gaugeAnimated = false;

  const animateGauge = () => {
    if (gaugeAnimated) return;
    gaugeAnimated = true;

    const offset = CIRCUMFERENCE - (TARGET_SCORE / 100) * CIRCUMFERENCE;
    gaugeCircle.style.strokeDashoffset = String(offset);

    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      gaugeNumber.textContent = Math.round(eased * TARGET_SCORE);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    gaugeCircle.style.transition = "none";
    gaugeNumber.textContent = String(TARGET_SCORE);
    gaugeCircle.style.strokeDashoffset = String(
      CIRCUMFERENCE - (TARGET_SCORE / 100) * CIRCUMFERENCE
    );
  } else if (scanCard) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) animateGauge();
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(scanCard);
  }

  /* ---------- Featured platform preview carousel ---------- */
  const track = document.getElementById("carouselTrack");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");

  const scrollByCard = (direction) => {
    const card = track.querySelector(".preview-card");
    if (!card) return;
    const gap = 18;
    const distance = card.offsetWidth + gap;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  prevBtn.addEventListener("click", () => scrollByCard(-1));
  nextBtn.addEventListener("click", () => scrollByCard(1));

  /* ---------- Demo modal ---------- */
  const demoModal = document.getElementById("demoModal");
  const watchDemoBtn = document.getElementById("watchDemoBtn");
  const modalClose = document.getElementById("modalClose");
  let lastFocused = null;

  const openModal = () => {
    lastFocused = document.activeElement;
    demoModal.classList.add("is-open");
    demoModal.setAttribute("aria-hidden", "false");
    modalClose.focus();
    document.addEventListener("keydown", onModalKeydown);
  };

  const closeModal = () => {
    demoModal.classList.remove("is-open");
    demoModal.setAttribute("aria-hidden", "true");
    document.removeEventListener("keydown", onModalKeydown);
    if (lastFocused) lastFocused.focus();
  };

  const onModalKeydown = (e) => {
    if (e.key === "Escape") closeModal();
  };

  watchDemoBtn.addEventListener("click", openModal);
  modalClose.addEventListener("click", closeModal);
  demoModal.addEventListener("click", (e) => {
    if (e.target === demoModal) closeModal();
  });

  /* ---------- Contact form ---------- */
  const contactForm = document.getElementById("contactForm");
  const contactStatus = document.getElementById("contactStatus");

  const phonePattern = /^[+\d][\d\s()-]{6,}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("helpMessage").value.trim();

    if (!firstName || !lastName || !phone || !email || !message) {
      contactStatus.textContent = "გთხოვთ, შეავსოთ ყველა ველი.";
      contactStatus.classList.add("is-error");
      return;
    }
    if (!phonePattern.test(phone)) {
      contactStatus.textContent = "გთხოვთ, შეიყვანოთ სწორი ტელეფონის ნომერი.";
      contactStatus.classList.add("is-error");
      return;
    }
    if (!emailPattern.test(email)) {
      contactStatus.textContent = "გთხოვთ, შეიყვანოთ სწორი იმეილი.";
      contactStatus.classList.add("is-error");
      return;
    }

    contactStatus.classList.remove("is-error");
    contactStatus.textContent = `მადლობა, ${firstName}! თქვენი მოთხოვნა მიღებულია — მალე დაგიკავშირდებით.`;
    contactForm.reset();
  });

  /* ---------- Newsletter form ---------- */
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterStatus = document.getElementById("newsletterStatus");
  const newsletterEmail = document.getElementById("newsletterEmail");

  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    if (!email) return;

    newsletterStatus.textContent = `Subscribed — weekly tips are on their way to ${email}.`;
    newsletterForm.reset();
  });
})();
