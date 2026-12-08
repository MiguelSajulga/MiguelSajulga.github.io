// 1. Boot-Up Ball Drop & Expansion Intro
const bootScreen = document.getElementById("bootScreen");

window.addEventListener("load", () => {
  setTimeout(() => {
    if (bootScreen) {
      bootScreen.classList.add("done");
    }
    document.body.classList.remove("is-booting");
  }, 1350);
});

// 2. Interactive Ambient Cursor Spotlight (Desktop)
const cursorGlow = document.getElementById("cursorGlow");

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });
}

// 3. Top Exhibition Scroll Progress Bar
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && docHeight > 0) {
    const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
    scrollProgress.style.width = `${pct}%`;
  }
});

// 4. Scroll-Triggered Museum Reveal
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => revealObserver.observe(el));

// 5. Looping Role Phrase in Hero
const roles = [
  "UI/UX Design",
  "Quality Assurance",
  "Frontend Development",
  "Structured Data & Docs"
];

const loopRoleEl = document.getElementById("loopRole");
let roleIdx = 0;
let charIdx = roles[0].length;
let deleting = true;

function loopRoles() {
  const word = roles[roleIdx];

  if (deleting) {
    charIdx--;
    loopRoleEl.textContent = word.substring(0, charIdx);
  } else {
    charIdx++;
    loopRoleEl.textContent = word.substring(0, charIdx);
  }

  let speed = deleting ? 45 : 80;

  if (!deleting && charIdx === word.length) {
    deleting = true;
    speed = 1800;
  } else if (deleting && charIdx === 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    speed = 350;
  }

  setTimeout(loopRoles, speed);
}

setTimeout(loopRoles, 2200);

// 6. 3-Photo Portrait Loop
const portraitSlides = document.querySelectorAll(".portrait-slide");
const portraitDots = document.querySelectorAll(".p-dot");
const portraitNum = document.getElementById("portraitNum");
let currentPortrait = 0;

if (portraitSlides.length > 0) {
  setInterval(() => {
    portraitSlides[currentPortrait].classList.remove("active");
    portraitDots[currentPortrait].classList.remove("active");

    currentPortrait = (currentPortrait + 1) % portraitSlides.length;

    portraitSlides[currentPortrait].classList.add("active");
    portraitDots[currentPortrait].classList.add("active");
    if (portraitNum) portraitNum.textContent = currentPortrait + 1;
  }, 3500);
}

// 7. Looping Geometric Shape Rotations (Foreground + Background)
const spinItems = Array.from(document.querySelectorAll("[data-spin]")).map((el) => ({
  el,
  speed: parseFloat(el.getAttribute("data-spin")) || 0.3,
  angle: 0
}));

function animateShapes() {
  spinItems.forEach((item) => {
    item.angle = (item.angle + item.speed) % 360;
    item.el.style.transform = `rotate(${item.angle}deg)`;
  });
  requestAnimationFrame(animateShapes);
}

requestAnimationFrame(animateShapes);

// 8. Interactive Museum Gallery Carousels (Auto-Loop + Progress Bar + Captions)
document.querySelectorAll("[data-carousel]").forEach((gallery) => {
  const slides = gallery.querySelectorAll(".carousel-slide");
  const prevBtn = gallery.querySelector(".prev");
  const nextBtn = gallery.querySelector(".next");
  const counter = gallery.querySelector(".carousel-count");
  const timerFill = gallery.querySelector(".gallery-timer-fill");
  const captionText = gallery.querySelector(".gallery-caption-text");
  const intervalMs = parseInt(gallery.getAttribute("data-interval"), 10) || 3600;

  let captions = [];
  if (gallery.dataset.captions) {
    try {
      captions = JSON.parse(gallery.dataset.captions);
    } catch {
      captions = [];
    }
  }

  let index = 0;
  let elapsed = 0;
  let paused = false;
  let lastTick = performance.now();

  function showSlide(nextIdx) {
    slides[index].classList.remove("active");
    index = (nextIdx + slides.length) % slides.length;
    slides[index].classList.add("active");
    if (counter) counter.textContent = `0${index + 1} / 0${slides.length}`;
    if (captionText && captions[index]) {
      captionText.textContent = captions[index];
    }
    elapsed = 0;
    if (timerFill) timerFill.style.width = "0%";
  }

  prevBtn.addEventListener("click", () => showSlide(index - 1));
  nextBtn.addEventListener("click", () => showSlide(index + 1));

  gallery.addEventListener("mouseenter", () => {
    paused = true;
  });

  gallery.addEventListener("mouseleave", () => {
    paused = false;
    lastTick = performance.now();
  });

  function tickGallery(now) {
    const dt = now - lastTick;
    lastTick = now;

    if (!paused && slides.length > 1) {
      elapsed += dt;
      const pct = Math.min(100, (elapsed / intervalMs) * 100);
      if (timerFill) timerFill.style.width = `${pct}%`;

      if (elapsed >= intervalMs) {
        showSlide(index + 1);
      }
    }

    requestAnimationFrame(tickGallery);
  }

  requestAnimationFrame(tickGallery);
});

// 9. Resume Pop-Up Modal
const resumeModal = document.getElementById("resumeModal");
const openResumeBtn = document.getElementById("openResumeBtn");
const navResumeBtn = document.getElementById("navResumeBtn");
const closeResumeBtn = document.getElementById("closeResumeBtn");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function openModal() {
  if (!resumeModal) return;
  resumeModal.classList.add("open");
  resumeModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!resumeModal) return;
  resumeModal.classList.remove("open");
  resumeModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

if (openResumeBtn) openResumeBtn.addEventListener("click", openModal);

if (navResumeBtn) {
  navResumeBtn.addEventListener("click", () => {
    navLinks.classList.remove("open");
    openModal();
  });
}

if (closeResumeBtn) closeResumeBtn.addEventListener("click", closeModal);

if (resumeModal) {
  resumeModal.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && resumeModal.classList.contains("open")) {
      closeModal();
    }
  });
}

// 10. Formspree Contact Submission
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const submitBtn = document.getElementById("submitBtn");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (contactForm.action.includes("YOUR_FORM_ID")) {
      formFeedback.textContent = "Replace YOUR_FORM_ID in index.html with your Formspree ID.";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formFeedback.textContent = "";

    try {
      const res = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" }
      });

      if (res.ok) {
        formFeedback.textContent = "Message sent. Thank you for reaching out.";
        contactForm.reset();
      } else {
        formFeedback.textContent = "Could not send message. Please try again.";
      }
    } catch {
      formFeedback.textContent = "Network error. Please check your connection.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
}

// 11. Mobile Menu Toggle & Scroll-Spy
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let activeId = "";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 130) {
      activeId = sec.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    const href = item.getAttribute("href");
    item.classList.toggle("active", href === `#${activeId}`);
  });
});
