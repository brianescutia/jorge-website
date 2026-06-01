/* FINAL IRON — vanilla JS interactions */
(() => {
  const IMG = "assets/images/final-iron-curated-website-images/";

  /* -------- Icons (inline SVG strings, reused in dynamic cards) -------- */
  const icoSVG = (paths, size = 24) =>
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths.map(d => `<path d="${d}"/>`).join("")}</svg>`;

  const I = {
    stair:   () => icoSVG(["M3 20h4v-4h4v-4h4v-4h4"], 22),
    rail:    () => icoSVG(["M3 7h18", "M3 11h18", "M6 11v9", "M12 11v9", "M18 11v9"], 22),
    gate:    () => icoSVG(["M3 5v14", "M21 5v14", "M3 9h18", "M7 9v10", "M11 9v10", "M15 9v10", "M19 9v10"], 22),
    fence:   () => icoSVG(["M5 21V8l2-3 2 3v13", "M11 21V8l2-3 2 3v13", "M17 21V8l2-3 2 3v13", "M2 12h20", "M2 16h20"], 22),
    pergola: () => icoSVG(["M4 21V7", "M20 21V7", "M2 7h20", "M3 4h18", "M8 7v3", "M12 7v3", "M16 7v3"], 22),
    fab:     () => icoSVG(["M4 4h9v9H4z", "M11 11h9v9h-9z"], 22),
    arrows:  () => icoSVG(["M8 7 4 11l4 4", "M16 7l4 4-4 4", "M4 11h16"], 16),
  };

  function starSVG() {
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.2l1-5.8L3.5 9.2l5.9-.9z"/></svg>`;
  }

  /* -------- Nav: scroll-solid + mobile toggle + smooth scroll -------- */
  function setupNav() {
    const nav = document.getElementById("nav");
    const onScroll = () => nav.classList.toggle("nav-solid", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const hamb = document.getElementById("hamb");
    const mobile = document.getElementById("nav-mobile");
    hamb.addEventListener("click", () => {
      const open = mobile.classList.toggle("open");
      hamb.querySelectorAll("span").forEach(s => s.classList.toggle("on", open));
    });

    document.querySelectorAll("[data-scroll]").forEach(a => {
      a.addEventListener("click", e => {
        const href = a.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        e.preventDefault();
        const id = href.slice(1);
        const target = id === "top" ? document.body : document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (mobile.classList.contains("open")) {
          mobile.classList.remove("open");
          hamb.querySelectorAll("span").forEach(s => s.classList.remove("on"));
        }
      });
    });
  }

  /* -------- Scroll reveal -------- */
  function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach(el => io.observe(el));
  }

  /* -------- Services grid -------- */
  const SVC = [
    ["stair",   "Custom Staircases",        "Floating, straight, and spiral staircases in steel and wood — engineered to code and finished clean.", "08-gallery-spiral-staircase-exterior.jpeg"],
    ["rail",    "Railings & Balconies",     "Interior and exterior railings, guardrails, and balcony rails — built strong, styled to your space.", "09-gallery-interior-black-stair-railing.jpeg"],
    ["gate",    "Gates & Entries",          "Driveway and pedestrian gates — modern slat, wrought-iron, or wood-and-steel, with clean operation.",  "07-gallery-custom-wood-metal-double-gate.jpeg"],
    ["fence",   "Fences & Privacy Screens", "Horizontal steel, wood-and-metal, and privacy fencing — custom panels fabricated to your line.",       "15-gallery-black-wood-modern-fence.jpeg"],
    ["pergola", "Pergolas & Structures",    "Rooftop pergolas, shade structures, and architectural steel — built to handle the elements.",          "06-feature-luxury-rooftop-pergola-sunny.jpeg"],
    ["fab",     "Custom Fabrication",       "One-off brackets, frames, security bars, and bespoke metalwork — engineered, welded, and powder-coated.", "10-process-metal-fabrication-shop.jpeg"],
  ];

  function buildServices() {
    const grid = document.getElementById("svc-grid");
    grid.innerHTML = SVC.map(([k, title, body, img], i) => `
      <article class="svc-card reveal" style="transition-delay:${(i % 3) * 70}ms">
        <div class="svc-media">
          <img src="${IMG}${img}" alt="${title} by Final Iron" loading="lazy" decoding="async" />
          <span class="svc-ico">${I[k]()}</span>
        </div>
        <div class="svc-body-wrap">
          <h3 class="svc-title">${title}</h3>
          <p class="svc-body">${body}</p>
          <a class="svc-link" href="#contact" data-scroll>Get a quote ${I.arrows()}</a>
        </div>
      </article>
    `).join("");
    grid.querySelectorAll("[data-scroll]").forEach(a => {
      a.addEventListener("click", e => {
        e.preventDefault();
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* -------- Testimonials -------- */
  const REVS = [
    ["We had Final Iron build a floating staircase for our remodel. The steelwork is flawless and the install was clean. It's the centerpiece of the house now.", "Marisol R.", "Homeowner · Highland Park"],
    ["We use Final Iron for railings, gates, and fences across our builds. Reliable, shows up when he says, and the welds are clean. Our go-to metal shop.",        "Danny K.",    "GC · East LA Contracting"],
    ["Custom driveway gate and a balcony railing — both fabricated to spec and powder-coated. Honest pricing and serious craftsmanship.",                          "Aisha T.",    "Owner · Inglewood"],
    ["Needed a rooftop pergola engineered and built to code. Final Iron handled design, fabrication, and install start to finish. Highly recommend.",              "Robert M.",   "Homeowner · Eagle Rock"],
  ];

  function buildReviews() {
    const grid = document.getElementById("rev-grid");
    const stars = [0, 0, 0, 0, 0].map(starSVG).join("");
    grid.innerHTML = REVS.map(([q, name, who], i) => `
      <figure class="rev-card reveal" style="transition-delay:${(i % 2) * 80}ms">
        <div class="rev-stars">${stars}</div>
        <blockquote>"${q}"</blockquote>
        <figcaption><strong>${name}</strong><span>${who}</span></figcaption>
      </figure>
    `).join("");
  }

  /* -------- Contact form validation -------- */
  function setupForm() {
    const form = document.getElementById("quote-form");
    const sent = document.getElementById("sent");
    const sentName = document.getElementById("sent-name");
    const sentPhone = document.getElementById("sent-phone");
    const again = document.getElementById("sent-again");

    const showErr = (input, errEl, msg) => {
      if (msg) { input.classList.add("err"); errEl.textContent = msg; errEl.hidden = false; }
      else     { input.classList.remove("err"); errEl.hidden = true; }
    };

    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      const phone = (data.get("phone") || "").toString();
      const phoneDigits = phone.replace(/\D/g, "");

      const nameInput  = form.querySelector("[name=name]");
      const phoneInput = form.querySelector("[name=phone]");
      const nameErr    = form.querySelector(".err-name");
      const phoneErr   = form.querySelector(".err-phone");

      let ok = true;
      if (!name)               { showErr(nameInput,  nameErr,  "Tell us your name");        ok = false; } else showErr(nameInput,  nameErr,  null);
      if (phoneDigits.length < 7) { showErr(phoneInput, phoneErr, "Add a valid phone number"); ok = false; } else showErr(phoneInput, phoneErr, null);
      if (!ok) return;

      sentName.textContent = name.split(" ")[0];
      sentPhone.textContent = phone;
      form.hidden = true;
      sent.hidden = false;
    });

    again.addEventListener("click", () => {
      form.reset();
      form.hidden = false;
      sent.hidden = true;
    });
  }

  /* -------- Boot -------- */
  document.getElementById("year").textContent = new Date().getFullYear();
  buildServices();
  buildReviews();
  setupNav();
  setupForm();
  setupReveal();
})();
