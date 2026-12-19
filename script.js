(function () {
  const WHATSAPP_NUMBER = "5584988407500";
  const BASE_MESSAGE = "Olá! Vim pelo site da Andrades Instalações e gostaria de um orçamento para serviços elétricos.";

  function buildWhatsAppLink(text) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
  }

  document.getElementById("fab").href = buildWhatsAppLink(BASE_MESSAGE);

  const waButton = document.getElementById("wa");
  const optionButtons = document.querySelectorAll(".opt");
  const nameInput = document.getElementById("wa-name");
  const cityInput = document.getElementById("wa-city");
  const contactBg = document.getElementById("contact-bg");
  let selectedOption = "";

  const OPTION_SCENES = {
    "Casa ou apartamento":
      '<svg viewBox="0 0 400 320" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M48 164L200 44l152 120" stroke="#FF5722" stroke-width="6"/>' +
      '<path d="M84 136v144h232V136" stroke="#FFFFFF" stroke-width="4.5"/>' +
      '<rect x="168" y="196" width="64" height="84" rx="4" stroke="#FFFFFF" stroke-width="4"/>' +
      '<circle cx="200" cy="118" r="22" stroke="#FF5722" stroke-width="4.5"/>' +
      '<path d="M200 76v16M160 118h-16M256 118h-16M172 90l-10-10M228 90l10-10" stroke="#FF5722" stroke-width="4"/>' +
      '<rect x="108" y="180" width="38" height="38" rx="6" stroke="#FFFFFF" stroke-width="3.5"/>' +
      '<rect x="254" y="180" width="38" height="38" rx="6" stroke="#FFFFFF" stroke-width="3.5"/>' +
      '<path d="M127 218v40h41" stroke="#FF5722" stroke-width="3" stroke-dasharray="6 6"/>' +
      '</svg>',
    "Condomínio ou comércio":
      '<svg viewBox="0 0 400 320" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="74" y="54" width="144" height="226" rx="6" stroke="#FFFFFF" stroke-width="4.5"/>' +
      '<rect x="218" y="114" width="112" height="166" rx="6" stroke="#FF5722" stroke-width="4.5"/>' +
      '<path d="M104 92h28M160 92h28M104 130h28M160 130h28M104 168h28M160 168h28M104 206h28M160 206h28" stroke="#FFFFFF" stroke-width="4"/>' +
      '<path d="M244 148h24M284 148h24M244 186h24M284 186h24M244 224h24M284 224h24" stroke="#FF5722" stroke-width="4"/>' +
      '<rect x="124" y="238" width="44" height="42" stroke="#FF5722" stroke-width="4"/>' +
      '<path d="M38 280h324" stroke="#FFFFFF" stroke-width="4.5"/>' +
      '</svg>',
    "Indústria":
      '<svg viewBox="0 0 400 320" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M44 276V138l84-48v48l84-48v48l84-48v186H44Z" stroke="#FFFFFF" stroke-width="4.5"/>' +
      '<rect x="304" y="64" width="44" height="212" rx="4" stroke="#FF5722" stroke-width="4.5"/>' +
      '<path d="M210 156l-24 38h28l-18 36" stroke="#FF5722" stroke-width="5"/>' +
      '<circle cx="118" cy="204" r="28" stroke="#FFFFFF" stroke-width="4"/>' +
      '<circle cx="118" cy="204" r="10" stroke="#FF5722" stroke-width="4"/>' +
      '<path d="M32 276h336" stroke="#FFFFFF" stroke-width="4.5"/>' +
      '</svg>',
    "Energia solar":
      '<svg viewBox="0 0 400 320" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="296" cy="82" r="34" stroke="#FF5722" stroke-width="5"/>' +
      '<path d="M296 24v14M296 126v14M238 82h14M340 82h14M254 40l10 10M328 114l10 10M254 124l10-10M328 50l10-10" stroke="#FF5722" stroke-width="4"/>' +
      '<path d="M44 244l46-112h176l-46 112H44Z" stroke="#FFFFFF" stroke-width="4.5"/>' +
      '<path d="M106 132l-46 112M164 132l-46 112M222 132l-46 112M68 188h176" stroke="#FF5722" stroke-width="3.5"/>' +
      '<path d="M132 244v34M96 278h72" stroke="#FFFFFF" stroke-width="4.5"/>' +
      '</svg>',
    "Automação, som ou rede":
      '<svg viewBox="0 0 400 320" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M84 152a164 164 0 0 1 232 0" stroke="#FF5722" stroke-width="5"/>' +
      '<path d="M122 190a110 110 0 0 1 156 0" stroke="#FFFFFF" stroke-width="4.5"/>' +
      '<path d="M160 228a56 56 0 0 1 80 0" stroke="#FF5722" stroke-width="5"/>' +
      '<circle cx="200" cy="262" r="14" stroke="#FFFFFF" stroke-width="5"/>' +
      '<rect x="52" y="216" width="52" height="52" rx="10" stroke="#FFFFFF" stroke-width="4"/>' +
      '<rect x="296" y="216" width="52" height="52" rx="10" stroke="#FFFFFF" stroke-width="4"/>' +
      '<path d="M104 242h52M244 242h52" stroke="#FF5722" stroke-width="3.5" stroke-dasharray="6 6"/>' +
      '</svg>',
    "Manutenção ou outro":
      '<svg viewBox="0 0 400 320" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="104" y="64" width="192" height="196" rx="14" stroke="#FFFFFF" stroke-width="4.5"/>' +
      '<rect x="132" y="102" width="136" height="56" rx="8" stroke="#FF5722" stroke-width="4"/>' +
      '<path d="M206 112l-18 22h16l-10 18" stroke="#FF5722" stroke-width="4"/>' +
      '<circle cx="152" cy="206" r="16" stroke="#FFFFFF" stroke-width="4"/>' +
      '<circle cx="248" cy="206" r="16" stroke="#FFFFFF" stroke-width="4"/>' +
      '<path d="M200 184v44M178 206h44" stroke="#FF5722" stroke-width="4.5"/>' +
      '</svg>'
  };

  function updateContactBackground() {
    if (!contactBg) {
      return;
    }
    const scene = OPTION_SCENES[selectedOption] || "";
    if (scene) {
      contactBg.innerHTML = scene;
      contactBg.classList.add("on");
    } else {
      contactBg.classList.remove("on");
    }
  }

  function updateWhatsAppLink() {
    const parts = [BASE_MESSAGE];
    const name = nameInput.value.trim();
    const city = cityInput.value.trim();

    if (name) {
      parts.push("Nome: " + name + ".");
    }
    if (city) {
      parts.push("Local: " + city + ".");
    }
    if (selectedOption) {
      parts.push("Tipo de serviço: " + selectedOption + ".");
    }

    waButton.href = buildWhatsAppLink(parts.join(" "));
  }

  nameInput.addEventListener("input", updateWhatsAppLink);
  cityInput.addEventListener("input", updateWhatsAppLink);
  updateWhatsAppLink();

  optionButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const isActive = button.getAttribute("aria-pressed") === "true";
      optionButtons.forEach(function (opt) {
        opt.setAttribute("aria-pressed", "false");
      });
      selectedOption = isActive ? "" : button.textContent;
      if (!isActive) {
        button.setAttribute("aria-pressed", "true");
      }
      updateWhatsAppLink();
      updateContactBackground();
    });
  });

  const tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));

  function showTab(index) {
    tabs.forEach(function (tab, i) {
      const active = i === index;
      tab.setAttribute("aria-selected", active);
      tab.tabIndex = active ? 0 : -1;
      document.getElementById("p" + i).hidden = !active;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      showTab(index);
    });
    tab.addEventListener("keydown", function (event) {
      const next = event.key === "ArrowRight"
        ? index + 1
        : event.key === "ArrowLeft"
          ? index - 1
          : null;
      if (next !== null) {
        const target = (next + tabs.length) % tabs.length;
        showTab(target);
        tabs[target].focus();
      }
    });
  });

  showTab(0);

  const revealElements = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("in");
    });
  }

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTag = document.getElementById("lb-tag");
  const lbTitle = document.getElementById("lb-title");
  const lbClose = document.getElementById("lb-close");

  if (lightbox && lbImg && lbTag && lbTitle) {
    document.querySelectorAll(".shot").forEach(function (card) {
      card.addEventListener("click", function () {
        lbImg.src = card.getAttribute("data-img");
        lbImg.alt = card.querySelector("img").alt;
        lbTag.textContent = card.getAttribute("data-tag");
        lbTitle.textContent = card.getAttribute("data-title");
        lightbox.showModal();
      });
    });

    lbClose.addEventListener("click", function () {
      lightbox.close();
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });
  }

  const navLinks = document.querySelectorAll(".nav a");
  const sectionIds = ["empresa", "servicos", "como", "obras", "orcamento"];

  function updateScrollSpy() {
    const triggerY = window.innerHeight * 0.35;
    let currentId = "";

    sectionIds.forEach(function (id) {
      const section = document.getElementById(id);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          currentId = id;
        }
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle("on", link.getAttribute("href") === "#" + currentId);
    });
  }

  window.addEventListener("scroll", updateScrollSpy, { passive: true });
  window.addEventListener("resize", updateScrollSpy);
  updateScrollSpy();
})();
