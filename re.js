// Mobile navigation
const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  burger.classList.toggle("open");
});

// Scroll reveal using IntersectionObserver
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".fade-in").forEach((el) => {
  observer.observe(el);
});

// Animated counters
const counters = document.querySelectorAll(".counter");
let hasRunCounters = false;

function runCounters() {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.floor(progress * target);
      counter.textContent = value.toString();
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toString();
      }
    }

    requestAnimationFrame(update);
  });
}

const statsSection = document.querySelector(".stats");
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasRunCounters) {
        hasRunCounters = true;
        runCounters();
        statsObserver.disconnect();
      }
    });
  },
  { threshold: 0.4 }
);

if (statsSection) {
  statsObserver.observe(statsSection);
}

// FAQ accordion
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const isOpen = btn.classList.contains("active");

    faqQuestions.forEach((b) => {
      b.classList.remove("active");
      const a = b.nextElementSibling;
      a.style.maxHeight = null;
    });

    if (!isOpen) {
      btn.classList.add("active");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// Back to top button
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.display = "flex";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentId = "";
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      currentId = section.id;
    }
  });

  navAnchors.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${currentId}`) {
      a.classList.add("active");
    }
  });
});

// ANIMATED DESIGNER NAME HOVER GLOW
document.querySelectorAll('.designer strong').forEach(el => {
  el.style.cursor = 'pointer';
  
  el.addEventListener('mouseenter', () => {
    el.style.animation = 'glowPulse 0.6s ease-in-out infinite alternate';
    el.style.textShadow = '0 0 20px rgba(74, 222, 128, 0.8)';
  });
  
  el.addEventListener('mouseleave', () => {
    el.style.animation = 'gradientShift 3s ease-in-out infinite';
    el.style.textShadow = 'none';
  });
});
