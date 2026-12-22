const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const serviceData = {
  web: {
    label: "Website development",
    title: "Websites engineered to convert.",
    description: "We create fast, responsive, and strategically structured websites that establish trust, communicate your value, and turn visits into enquiries.",
    list: ["Conversion-led UX and UI", "SEO-ready development", "E-commerce and B2B platforms"]
  },
  marketing: {
    label: "Digital marketing",
    title: "Campaigns that build demand.",
    description: "We combine search, content, and social expertise into focused campaigns that put your brand in front of the right audience.",
    list: ["Search engine optimization", "Paid media management", "Content and social strategy"]
  },
  leads: {
    label: "Lead generation",
    title: "More conversations. Better pipeline.",
    description: "Our data-led lead programs identify, engage, and qualify decision-makers so your sales team can focus on opportunities that matter.",
    list: ["Account-based marketing", "Lead scoring and nurture", "CRM and analytics setup"]
  }
};

const serviceTabs = document.querySelectorAll(".service-tab");
const serviceLabel = document.getElementById("serviceLabel");
const serviceTitle = document.getElementById("serviceTitle");
const serviceDescription = document.getElementById("serviceDescription");
const serviceList = document.getElementById("serviceList");
const serviceArt = document.getElementById("serviceArt");

serviceTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    serviceTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const data = serviceData[tab.dataset.service];
    serviceLabel.textContent = data.label;
    serviceTitle.textContent = data.title;
    serviceDescription.textContent = data.description;
    serviceList.innerHTML = data.list.map((item) => `<li>${item}</li>`).join("");
    serviceArt.animate(
      [{ opacity: 0.45, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 350, easing: "ease-out" }
    );
  });
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isActive = item.classList.contains("active");

    document.querySelectorAll(".faq-item").forEach((faq) => {
      faq.classList.remove("active");
      faq.querySelector("button").setAttribute("aria-expanded", "false");
      faq.querySelector("button i").textContent = "+";
    });

    if (!isActive) {
      item.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("i").textContent = "−";
    }
  });
});

const stats = document.querySelectorAll("[data-count]");
const statsObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    stats.forEach((stat) => {
      const target = Number(stat.dataset.count);
      const suffix = stat.dataset.suffix || "";
      const duration = 1400;
      const start = performance.now();

      function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        stat.textContent = `${Math.floor(target * eased).toLocaleString()}${suffix}`;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    });
    observer.disconnect();
  });
}, { threshold: 0.35 });

if (stats.length) statsObserver.observe(stats[0].closest(".stats-grid"));

const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Thanks — our team will be in touch shortly.";
  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
