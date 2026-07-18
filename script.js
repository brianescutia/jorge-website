/* FINAL IRON — vanilla JS interactions */
(() => {
  /* -------- Icons (inline SVG strings) -------- */
  const icoSVG = (paths, size = 26) =>
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths.map(d => `<path d="${d}"/>`).join("")}</svg>`;

  const I = {
    gate:    () => icoSVG(["M3 4v16", "M21 4v16", "M3 8h18", "M7 8v12", "M11 8v12", "M15 8v12", "M19 8v12", "M3 8l4-4 4 4", "M13 8l4-4 4 4"]),
    fence:   () => icoSVG(["M5 21V8l2-3 2 3v13", "M11 21V8l2-3 2 3v13", "M17 21V8l2-3 2 3v13", "M2 12h20", "M2 16h20"]),
    stair:   () => icoSVG(["M3 20h4v-4h4v-4h4v-4h4", "M21 4v16"]),
    door:    () => icoSVG(["M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17", "M4 21h16", "M12 7v8", "M10 9h4M10 13h4"]),
    rail:    () => icoSVG(["M3 7h18", "M4 11h16", "M7 11v9", "M12 11v9", "M17 11v9"]),
    fab:     () => icoSVG(["M4 4h9v9H4z", "M11 11h9v9h-9z"]),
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

  /* -------- Services (copper icon cards — mirrors the card back) -------- */
  const SVC = [
    ["gate",  "Gates & Entries",          "Driveway and pedestrian gates — modern slat, wrought-iron, or wood-and-steel, with clean, reliable operation."],
    ["fence", "Fences & Privacy Screens", "Horizontal steel, wood-and-metal, and privacy fencing — custom panels fabricated to your property line."],
    ["stair", "Custom Staircases",        "Straight, floating, and spiral staircases in steel and wood — engineered to code and finished clean."],
    ["door",  "Iron Doors",               "Custom iron entry doors and security doors — hand-built, ornamental or modern, made to fit your opening."],
    ["rail",  "Railings & Balconies",     "Interior and exterior railings, guardrails, and balcony rails — built strong and styled to your space."],
    ["fab",   "Custom Fabrication",       "Security bars, frames, brackets, and one-off metalwork — engineered, welded, and finished to last."],
  ];

  function buildServices() {
    const grid = document.getElementById("svc-grid");
    grid.innerHTML = SVC.map(([k, title, body], i) => `
      <article class="svc-card reveal" style="transition-delay:${(i % 3) * 70}ms">
        <span class="svc-ico">${I[k]()}</span>
        <h3 class="svc-title">${title}</h3>
        <p class="svc-body">${body}</p>
        <a class="svc-link" href="#contact" data-scroll>Get a free estimate ${I.arrows()}</a>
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
    ["Final Iron built our driveway gate and front fence. The steelwork is flawless, the install was clean, and the price was fair. Best in the area.", "Marisol R.", "Homeowner · Highland Park"],
    ["We use Final Iron for railings, gates, and fences across our builds. Reliable, shows up when he says, and the welds are clean. Our go-to iron shop.", "Danny K.", "GC · East LA Contracting"],
    ["Custom iron entry door and a balcony railing — both fabricated to spec and installed perfectly. Honest pricing and serious craftsmanship.", "Aisha T.", "Owner · Inglewood"],
    ["Needed an exterior staircase engineered and built to code. Jorge and Alex handled design, fabrication, and install start to finish. Highly recommend.", "Robert M.", "Homeowner · Eagle Rock"],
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

  /* -------- Render contact blocks from central config -------- */
  const svgPhone = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>';
  const svgMail  = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/></svg>';
  const svgPin   = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z"/><path d="M12 10a2 2 0 1 0 0-.01"/></svg>';

  function personBlock(p, label) {
    return `
      <div class="contact-person">${p.name}${label ? ` · <span style="letter-spacing:.08em;color:var(--text-mute)">${label}</span>` : ""}</div>
      <a class="contact-row" href="tel:${p.phoneHref}">
        <span class="cr-ico">${svgPhone}</span>
        <span><small>Call or text</small>${p.phoneDisplay}</span>
      </a>
      <a class="contact-row" href="mailto:${p.email}">
        <span class="cr-ico">${svgMail}</span>
        <span><small>Email a photo</small>${p.email}</span>
      </a>`;
  }

  function renderContacts() {
    const bc = window.businessContact;
    if (!bc) return;
    const people = document.getElementById("contact-people");
    if (people) {
      people.innerHTML =
        personBlock(bc.primary, "Estimates") +
        personBlock(bc.owner, "Owner") +
        `<div class="contact-row"><span class="cr-ico">${svgPin}</span><span><small>Service area</small>${bc.serviceArea}</span></div>`;
    }
    const foot = document.getElementById("footer-contacts");
    if (foot) {
      foot.innerHTML =
        `<a href="tel:${bc.primary.phoneHref}">${bc.primary.name} · ${bc.primary.phoneDisplay}</a>` +
        `<a href="tel:${bc.owner.phoneHref}">${bc.owner.name} · ${bc.owner.phoneDisplay}</a>` +
        `<a href="mailto:${bc.primary.email}">${bc.primary.email}</a>` +
        `<a href="mailto:${bc.owner.email}">${bc.owner.email}</a>`;
    }
  }

  /* -------- Contact form: validation + Google Sheets submission -------- */
  function setupForm() {
    const form = document.getElementById("quote-form");
    const sent = document.getElementById("sent");
    const sentName = document.getElementById("sent-name");
    const sentPhone = document.getElementById("sent-phone");
    const again = document.getElementById("sent-again");
    const submitBtn = document.getElementById("quote-submit");
    const statusEl = document.getElementById("form-status");
    let submitting = false;

    const showErr = (input, errEl, msg) => {
      if (msg) { input.classList.add("err"); input.setAttribute("aria-invalid", "true"); errEl.textContent = msg; errEl.hidden = false; }
      else     { input.classList.remove("err"); input.removeAttribute("aria-invalid"); errEl.hidden = true; }
    };
    const setStatus = (msg, kind) => {
      if (!msg) { statusEl.hidden = true; statusEl.textContent = ""; statusEl.className = "form-status"; return; }
      statusEl.hidden = false; statusEl.textContent = msg;
      statusEl.className = "form-status " + (kind === "ok" ? "form-status-ok" : "form-status-err");
    };

    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (submitting) return;

      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      const contact = (data.get("phone") || "").toString().trim();
      const location = (data.get("location") || "").toString().trim();
      const digits = contact.replace(/\D/g, "");
      const isEmail = /\S+@\S+\.\S+/.test(contact);

      const nameInput = form.querySelector("[name=name]");
      const phoneInput = form.querySelector("[name=phone]");
      const locInput = form.querySelector("[name=location]");
      const nameErr = form.querySelector(".err-name");
      const phoneErr = form.querySelector(".err-phone");
      const locErr = form.querySelector(".err-location");

      let ok = true;
      if (!name) { showErr(nameInput, nameErr, "Tell us your name"); ok = false; } else showErr(nameInput, nameErr, null);
      if (digits.length < 7 && !isEmail) { showErr(phoneInput, phoneErr, "Add a valid phone or email"); ok = false; } else showErr(phoneInput, phoneErr, null);
      if (!location) { showErr(locInput, locErr, "Add a city or ZIP"); ok = false; } else showErr(locInput, locErr, null);
      if (!ok) { setStatus(null); return; }

      // hidden metadata
      form.querySelector("[name=_ts]").value = new Date().toISOString();
      form.querySelector("[name=_source]").value = window.location.href;

      const primaryPhone = (window.businessContact && window.businessContact.primary.phoneDisplay) || "661-903-6191";
      const ERR_MSG = `We couldn't send your request. Please try again or call Jorge at ${primaryPhone}.`;

      submitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending\u2026";
      setStatus(null);

      try {
        const url = window.SHEETS_WEBHOOK_URL;
        if (!url) throw new Error("Webhook not configured");
        // URL-encoded body -> no CORS preflight; Apps Script reads e.parameter
        const body = new URLSearchParams();
        for (const [k, v] of data.entries()) body.append(k, v.toString());
        const res = await fetch(url, { method: "POST", body });
        if (!res.ok) throw new Error("Bad response " + res.status);

        // success
        sentName.textContent = name.split(" ")[0];
        sentPhone.textContent = contact;
        form.reset();
        form.hidden = true;
        sent.hidden = false;
      } catch (err) {
        setStatus(ERR_MSG, "err");
      } finally {
        submitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Get My Free Estimate";
      }
    });

    again.addEventListener("click", () => {
      form.reset();
      setStatus(null);
      form.hidden = false;
      sent.hidden = true;
    });
  }

  /* -------- Boot -------- */
  document.getElementById("year").textContent = new Date().getFullYear();
  renderContacts();
  buildServices();
  buildReviews();
  setupNav();
  setupForm();
  setupReveal();
})();
