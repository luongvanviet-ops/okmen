// ===========================
// MOBILE MENU
// ===========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Đóng menu khi chọn link

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// ===========================
// DARK MODE
// ===========================

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  body.classList.add("dark-mode");

  themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  const isDark = body.classList.contains("dark-mode");

  if (isDark) {
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';

    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';

    localStorage.setItem("theme", "light");
  }
});

// ===========================
// TYPING EFFECT
// ===========================

const typingText = document.getElementById("typingText");

const professions = [
  "Web Developer",
  "Front-End Developer",
  "UI Designer",
  "Freelancer",
  "JavaScript Developer",
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeWriter() {
  const currentWord = professions[wordIndex];

  if (!deleting) {
    typingText.textContent = currentWord.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentWord.length) {
      deleting = true;

      setTimeout(typeWriter, 1500);

      return;
    }
  } else {
    typingText.textContent = currentWord.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {
      deleting = false;

      wordIndex++;

      if (wordIndex >= professions.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(typeWriter, deleting ? 60 : 120);
}

typeWriter();

// ===========================
// PROJECT FILTER
// ===========================

const filterButtons = document.querySelectorAll(".filter-btn");

const projects = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.dataset.filter;

    projects.forEach((project) => {
      const category = project.dataset.category;

      if (filter === "all" || category === filter) {
        project.style.display = "block";
      } else {
        project.style.display = "none";
      }
    });
  });
});

// ===========================
// MODAL PROJECT
// ===========================

const modal = document.getElementById("projectModal");

const closeModal = document.querySelector(".close-modal");

const modalTitle = document.getElementById("modalTitle");

const modalDesc = document.getElementById("modalDesc");

const modalTech = document.getElementById("modalTech");

const detailButtons = document.querySelectorAll(".view-project");

detailButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;

    modalDesc.textContent = button.dataset.desc;

    modalTech.textContent = button.dataset.tech;

    modal.style.display = "flex";
  });
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

// ===========================
// CONTACT FORM
// ===========================

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;

  formStatus.textContent = `✅ Cảm ơn ${name}! Tin nhắn của bạn đã được gửi thành công.`;

  formStatus.style.color = "#00c853";

  contactForm.reset();

  setTimeout(() => {
    formStatus.textContent = "";
  }, 5000);
});

// ===========================
// SCROLL ANIMATION
// ===========================

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";

        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  {
    threshold: 0.2,
  },
);

document
  .querySelectorAll(".project-card,.skill-card,.stat-item")
  .forEach((item) => {
    item.style.opacity = "0";

    item.style.transform = "translateY(40px)";

    item.style.transition = ".6s ease";

    observer.observe(item);
  });

// ===========================
// PROGRESS BAR ANIMATION
// ===========================

const progressBars = document.querySelectorAll(".progress");

const progressObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;

        const width = bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {
          bar.style.width = width;
        }, 200);
      }
    });
  },
  {
    threshold: 0.5,
  },
);

progressBars.forEach((bar) => {
  progressObserver.observe(bar);
});

// ===========================
// CURRENT YEAR
// ===========================

document.getElementById("current-year").textContent = new Date().getFullYear();

// ===========================
// STICKY NAVBAR SHADOW
// ===========================

window.addEventListener("scroll", () => {
  const header = document.querySelector("header");

  if (window.scrollY > 50) {
    header.style.boxShadow = "0 5px 15px rgba(0,0,0,.15)";
  } else {
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,.08)";
  }
});

// ===========================
// SMOOTH SCROLLING
// ===========================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    target.scrollIntoView({
      behavior: "smooth",
    });
  });
});

// ===========================
// HERO BUTTON EFFECT
// ===========================

document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("mouseenter", () => {
    button.style.transform = "translateY(-3px)";
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translateY(0)";
  });
});

console.log("✅ Portfolio Loaded Successfully");
