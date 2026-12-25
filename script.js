(() => {
  const PHONE_DISPLAY = "+91 9014343051";
  const PHONE_TEL = "tel:+919014343051";
  const WHATSAPP_NUMBER = "919014343051";

  const PHONE_ICON = `<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"/></svg>`;
  const WA_ICON = `<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.14h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23a7.4 7.4 0 0 1-1.38-1.71c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z"/></svg>`;
  const CHECK_ICON = `<svg viewBox="0 0 16 16" aria-hidden="true"><polyline points="3.5 8.5 6.8 11.8 12.5 4.5"/></svg>`;

  const services = [
    // From Design 1
    {
      title: "Slab Cutting",
      image: "images/slab-cutting.jpg",
      alt: "Heavy-duty walk-behind concrete saw cutting an RCC slab with water cooling",
      points: ["RCC Slab Cutting", "Opening & Alteration"],
      icon: `<svg viewBox="0 0 24 24"><polygon points="12 3 21 8 12 13 3 8 12 3"/><polyline points="3 12 12 17 21 12"/><polyline points="3 16 12 21 21 16"/></svg>`
    },
    {
      title: "Core Cutting",
      image: "images/core-cutting.jpg",
      alt: "Core drilling machine cutting a precise circular hole in a concrete wall",
      points: ["Circular Holes", "Pipes & Ducts"],
      icon: `<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/></svg>`
    },
    {
      title: "Groove Cutting",
      image: "images/groove-cutting.jpg",
      alt: "Worker using a wall chaser groove cutter along a concrete wall",
      points: ["Electrical Conduits", "Plumbing Lines"],
      icon: `<svg viewBox="0 0 24 24"><line x1="5" y1="19" x2="14" y2="5"/><line x1="10" y1="19" x2="19" y2="5"/><line x1="15" y1="19" x2="21" y2="9"/></svg>`
    },
    {
      title: "Column & Beam Cutting",
      image: "images/column-beam-cutting.jpg",
      alt: "Concrete saw cutting through a thick reinforced concrete beam and column",
      points: ["RCC Columns", "RCC Beams"],
      icon: `<svg viewBox="0 0 24 24"><line x1="5" y1="5" x2="19" y2="5"/><line x1="5" y1="19" x2="19" y2="19"/><rect x="9.5" y="5" width="5" height="14"/></svg>`
    },
    {
      title: "Hilti Anchoring",
      image: "images/hilti-anchoring.jpg",
      alt: "Red rotary hammer tool installing an anchor bolt into concrete",
      points: ["Chemical & Mechanical", "Heavy-Duty Fixing"],
      icon: `<svg viewBox="0 0 24 24"><path d="M14.5 4.5l5 5-9.5 9.5H5v-5L14.5 4.5z"/><line x1="12" y1="7" x2="17" y2="12"/><line x1="7" y1="12" x2="12" y2="17"/></svg>`
    },
    {
      title: "Floor Cutting",
      image: "images/floor-cutting.jpg",
      alt: "Industrial orange floor saw cutting straight expansion joints on a concrete floor",
      points: ["Industrial Floors", "Expansion & Removal"],
      icon: `<svg viewBox="0 0 24 24"><polygon points="5 5 19 5 21 19 3 19 5 5"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="9.5" y1="5" x2="8.5" y2="19"/><line x1="14.5" y1="5" x2="15.5" y2="19"/></svg>`
    },
    // From Additional Service List
    {
      title: "Rock Cutting",
      image: "images/rock-cutting.jpg",
      alt: "Heavy-duty rock cutting machine slicing solid rock at a construction site",
      points: ["Hard Rock Splitting", "Site Excavation"],
      icon: `<svg viewBox="0 0 24 24"><path d="M3 19l6-11 4 6 3-4 5 9H3z"/><polyline points="11 11 13 14 14 12"/></svg>`
    },
    {
      title: "Road Cutting",
      image: "images/road-cutting.jpg",
      alt: "Road cutter machine making straight cuts on an asphalt and concrete road surface",
      points: ["Asphalt & Concrete", "Trenching Works"],
      icon: `<svg viewBox="0 0 24 24"><path d="M6 20L9 4h6l3 16"/><line x1="12" y1="6" x2="12" y2="9"/><line x1="12" y1="12" x2="12" y2="15"/><line x1="12" y1="18" x2="12" y2="20"/></svg>`
    },
    {
      title: "VDF Groove Cutting",
      image: "images/vdf-groove-cutting.jpg",
      alt: "Precision groove cutting on a finished vacuum dewatered concrete industrial floor",
      points: ["Industrial VDF Floors", "Anti-Skid & Control Joints"],
      icon: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9.5" x2="21" y2="9.5"/><line x1="3" y1="14.5" x2="21" y2="14.5"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`
    },
    {
      title: "Demolition Service",
      image: "images/demolition-service.jpg",
      alt: "Controlled concrete breaking and demolition using professional breakers and safety gear",
      points: ["Controlled Demolition", "Safe Debris Clearing"],
      icon: `<svg viewBox="0 0 24 24"><path d="M14 4l6 6-3 3-6-6 3-3z"/><line x1="12.5" y1="11.5" x2="5" y2="19"/><path d="M4 18l2 2"/></svg>`
    },
    {
      title: "Wall Cutting",
      image: "images/wall-cutting.jpg",
      alt: "Wall track saw mounted on a concrete wall cutting a straight vertical opening",
      points: ["Door & Window Openings", "Track Saw Precision"],
      icon: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="1.5"/><rect x="8" y="9" width="8" height="11"/><line x1="3" y1="9" x2="21" y2="9"/></svg>`
    },
    {
      title: "Diamond Wire Saw Cutting",
      image: "images/diamond-wire-saw.jpg",
      alt: "Industrial diamond wire saw system cutting a massive concrete block with water cooling",
      points: ["Thick RCC Structures", "Vibration-Free Cutting"],
      icon: `<svg viewBox="0 0 24 24"><circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/><line x1="9.2" y1="9.2" x2="14.8" y2="14.8"/><path d="M10 6h7a2 2 0 0 1 2 2v6"/><path d="M14 18H7a2 2 0 0 1-2-2v-6"/></svg>`
    }
  ];

  function buildWhatsAppUrl(serviceName) {
    const message = `Hello TRUFIX, I am interested in ${serviceName}.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  // Render all 12 service cards
  const grid = document.getElementById("servicesGrid");
  const serviceSelect = document.getElementById("serviceSelect");

  if (grid) {
    const cardsHtml = services
      .map(
        (service) => `
      <article class="service-card" role="listitem">
        <div class="card-media">
          <img src="${service.image}" alt="${service.alt}" loading="lazy" decoding="async" />
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <span class="card-icon-badge" aria-hidden="true">${service.icon}</span>
            <h3 class="card-title">${service.title}</h3>
          </div>
          <ul class="card-features">
            ${service.points
              .map(
                (point) => `
              <li>
                <span class="check-dot">${CHECK_ICON}</span>
                <span>${point}</span>
              </li>`
              )
              .join("")}
          </ul>
          <div class="card-actions">
            <a href="${PHONE_TEL}" class="btn-call" aria-label="Call Now for ${service.title} at ${PHONE_DISPLAY}">
              ${PHONE_ICON}
              <span>Call Now</span>
            </a>
            <a href="${buildWhatsAppUrl(service.title)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp" aria-label="WhatsApp TRUFIX for ${service.title}">
              ${WA_ICON}
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.innerHTML = cardsHtml;
  }

  // Populate enquiry dropdown
  if (serviceSelect) {
    serviceSelect.innerHTML = services
      .map((s) => `<option value="${s.title}">${s.title}</option>`)
      .join("");
  }

  // Header scroll backdrop transition
  const header = document.getElementById("topHeader");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Mobile navigation drawer
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("drawerBackdrop");

  function openDrawer() {
    if (!drawer || !backdrop || !menuToggle) return;
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("open");
      drawer.classList.add("open");
    });
    drawer.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!drawer || !backdrop || !menuToggle) return;
    backdrop.classList.remove("open");
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      if (!drawer.classList.contains("open")) {
        backdrop.hidden = true;
      }
    }, 260);
  }

  menuToggle?.addEventListener("click", openDrawer);
  menuClose?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);
  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer?.classList.contains("open")) {
      closeDrawer();
    }
  });

  // Quick WhatsApp Enquiry Form
  const quoteForm = document.getElementById("quoteForm");
  quoteForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("customerName")?.value.trim() || "Customer";
    const service = document.getElementById("serviceSelect")?.value || "Concrete Cutting Services";
    const details = document.getElementById("siteDetails")?.value.trim();

    let message = `Hello TRUFIX, my name is ${name}. I am interested in ${service}.`;
    if (details) {
      message += ` Site details: ${details}`;
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  // Footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
