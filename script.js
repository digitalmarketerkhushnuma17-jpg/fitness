
// ===================================
// AURA FITNESS & YOGA ACADEMY
// ===================================

// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const icon = menuBtn.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");

    const icon = menuBtn.querySelector("i");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});


// 2. ANIMATED STATISTICS

const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const element = entry.target;
      const target = Number(element.dataset.count);
      const duration = 1600;
      const start = performance.now();

      function updateCounter(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        element.textContent = Math.floor(target * eased) + "+";

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
      statObserver.unobserve(element);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll("[data-count]").forEach(item => {
  statObserver.observe(item);
});


// 3. SCROLL REVEAL ANIMATION

const revealItems = document.querySelectorAll(
  ".section, .program-card, .trainer-card, .price-card, .experience-card"
);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach(item => {
  revealObserver.observe(item);
});


// 4. SCROLL EFFECTS AND BACK TO TOP

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
});

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// 5. ACTIVE NAVIGATION

const pageSections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    }
  });
}, {
  rootMargin: "-25% 0px -65% 0px"
});

pageSections.forEach(section => {
  sectionObserver.observe(section);
});


// 6. ADMISSION FORM

const admissionForm = document.getElementById("admissionForm");
const formMessage = document.getElementById("formMessage");

admissionForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!admissionForm.checkValidity()) {
    admissionForm.reportValidity();
    return;
  }

  const phone = document.getElementById("phone").value;

  if (!/^[0-9]{10}$/.test(phone)) {
    formMessage.textContent =
      "Please enter a valid 10-digit phone number.";
    formMessage.classList.add("show");
    return;
  }

  const name = document.getElementById("fullName").value.trim();

  formMessage.textContent =
    `Thank you, ${name}! Your demo admission form has been validated. ` +
    "Connect a backend to send your enquiry to the academy.";

  formMessage.classList.add("show");

  admissionForm.reset();
});


// 7. MEMBERSHIP PLAN SELECTION

document.querySelectorAll(".price-btn").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".price-card");
    const plan = card.querySelector("h3").textContent;

    const planSelect = document.getElementById("plan");

    const plans = {
      "GYM STARTER": "Gym Starter",
      "FIT + YOGA": "Fit + Yoga",
      "PERSONAL PRO": "Personal Pro"
    };

    planSelect.value = plans[plan] || "";

  });
});
