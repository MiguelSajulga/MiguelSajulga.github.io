// Looping role phrase in hero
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

setTimeout(loopRoles, 1800);

// 3-photo portrait loop
const portraitSlides = document.querySelectorAll(".portrait-slide");
const portraitDots = document.querySelectorAll(".p-dot");
let currentPortrait = 0;

if (portraitSlides.length > 0) {
  setInterval(() => {
    portraitSlides[currentPortrait].classList.remove("active");
    portraitDots[currentPortrait].classList.remove("active");

    currentPortrait = (currentPortrait + 1) % portraitSlides.length;

    portraitSlides[currentPortrait].classList.add("active");
    portraitDots[currentPortrait].classList.add("active");
  }, 3500);
}

// Restrained looping shape rotations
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

// Project image carousels with left/right arrows
document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const slides = carousel.querySelectorAll(".carousel-slide");
  const prevBtn = carousel.querySelector(".prev");
  const nextBtn = carousel.querySelector(".next");
  const counter = carousel.querySelector(".carousel-count");
  let index = 0;

  function showSlide(nextIdx) {
    slides[index].classList.remove("active");
    index = (nextIdx + slides.length) % slides.length;
    slides[index].classList.add("active");
    counter.textContent = `${index + 1} / ${slides.length}`;
  }

  prevBtn.addEventListener("click", () => showSlide(index - 1));
  nextBtn.addEventListener("click", () => showSlide(index + 1));
});

// Resume modal pop-up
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

if (openResumeBtn) {
  openResumeBtn.addEventListener("click", openModal);
}

if (navResumeBtn) {
  navResumeBtn.addEventListener("click", () => {
    navLinks.classList.remove("open");
    openModal();
  });
}

if (closeResumeBtn) {
  closeResumeBtn.addEventListener("click", closeModal);
}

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

// Formspree contact submission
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

// Mobile menu toggle
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Active nav link on scroll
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