(function () {
  const WHATSAPP_NUMBER = "5584988407500";
  const BASE_MESSAGE = "Olá! Vim pelo site da Andrades Instalações e gostaria de um orçamento para serviços elétricos.";

  function buildWhatsAppLink(text) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
  }

  document.querySelectorAll("#fab, .mobile-wa").forEach(link => {
    link.href = buildWhatsAppLink(BASE_MESSAGE);
  });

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

  const solarBill = document.getElementById("solar-bill");
  const solarBillDisplay = document.getElementById("solar-bill-display");
  const solarTariff = document.getElementById("solar-tariff");
  const phaseButtons = document.querySelectorAll(".phase-btn");
  const resKwp = document.getElementById("res-kwp");
  const resMods = document.getElementById("res-mods");
  const resGen = document.getElementById("res-gen");
  const resSave = document.getElementById("res-save");
  const resYear = document.getElementById("res-year");
  const solarWa = document.getElementById("solar-wa");

  if (solarBill && solarTariff && solarWa) {
    const HSP_NATAL = 5.65;
    const PERFORMANCE_RATIO = 0.80;
    const MODULE_KWP = 0.575;
    const MODULE_AREA = 2.6;
    const MONTHLY_FACTOR = HSP_NATAL * PERFORMANCE_RATIO * 30;
    let minFeeKwh = 50;

    function formatBRL(value) {
      return "R$ " + Math.round(value).toLocaleString("pt-BR");
    }

    function updateSolarCalc() {
      const bill = parseFloat(solarBill.value) || 600;
      const tariff = Math.min(2, Math.max(0.4, parseFloat(solarTariff.value) || 0.92));

      solarBillDisplay.textContent = formatBRL(bill) + " / mês";

      const totalKwh = bill / tariff;
      const compensableKwh = Math.max(0, totalKwh - minFeeKwh);
      const requiredKwp = compensableKwh / MONTHLY_FACTOR;
      const modules = Math.max(2, Math.round(requiredKwp / MODULE_KWP));
      const systemKwp = modules * MODULE_KWP;
      const estGen = Math.round(systemKwp * MONTHLY_FACTOR);
      const estArea = Math.round(modules * MODULE_AREA);
      const compensatedKwh = Math.min(estGen, compensableKwh);
      const monthlySave = Math.max(0, Math.round(compensatedKwh * tariff));
      const annualSave = monthlySave * 12;

      resKwp.textContent = systemKwp.toFixed(2).replace(".", ",") + " kWp";
      resMods.textContent = modules + " módulos (~" + estArea + " m²)";
      resGen.textContent = estGen.toLocaleString("pt-BR") + " kWh/mês";
      resSave.textContent = formatBRL(monthlySave) + " / mês";
      resYear.textContent = "~" + formatBRL(annualSave) + " por ano";

      const msg =
        "Olá! Fiz uma simulação no site da Andrades Instalações para Energia Solar. " +
        "Conta média: " + formatBRL(bill) + "/mês | Sistema estimado: " +
        systemKwp.toFixed(2).replace(".", ",") + " kWp (" + modules + " placas de 575 W). " +
        "Gostaria de um orçamento.";
      solarWa.href = buildWhatsAppLink(msg);
    }

    solarBill.addEventListener("input", updateSolarCalc);
    solarTariff.addEventListener("input", updateSolarCalc);
    phaseButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        phaseButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", "false");
        });
        btn.setAttribute("aria-pressed", "true");
        minFeeKwh = parseInt(btn.getAttribute("data-min"), 10) || 50;
        updateSolarCalc();
      });
    });

    updateSolarCalc();
  }

  const navLinks = document.querySelectorAll(".nav a, .mobile-dock a");
  const sectionIds = ["empresa", "servicos", "como", "obras", "solar", "orcamento"];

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
      const active = link.hash === "#" + currentId;
      link.classList.toggle("on", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", updateScrollSpy, { passive: true });
  window.addEventListener("resize", updateScrollSpy);
  updateScrollSpy();
})();

/* Nunito local primeiro. Só solicita o CSS do Google se uma face local falhar. */
(function () {
  if (!document.fonts) return;

  function checkLocalFonts() {
    const failed = Array.from(document.fonts).some(face =>
      face.family === "NunitoLocal" && face.status === "error"
    );
    if (!failed) return;
    document.fonts.removeEventListener("loadingerror", checkLocalFonts);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap";
    document.head.append(link);
  }

  document.fonts.addEventListener("loadingerror", checkLocalFonts);
  checkLocalFonts();
})();

/* Preferências de privacidade */
(function () {
  const key = "andrades.privacy.choice";
  const dialog = document.getElementById("privacy");
  const details = document.getElementById("privacy-details");

  function hasChoice() {
    try {
      return ["all", "essential"].includes(localStorage.getItem(key));
    } catch {
      return false;
    }
  }

  function saveChoice(value) {
    try {
      localStorage.setItem(key, value);
      localStorage.removeItem("andrades.privacy.hiddenUntil");
    } catch {
      // O aviso ainda pode ser fechado nesta página.
    }
    dialog.close();
  }

  function openPrivacy() {
    details.open = false;
    dialog.show();
    document.getElementById("privacy-title").focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }

  document.getElementById("privacy-open").addEventListener("click", openPrivacy);
  document.getElementById("privacy-close").addEventListener("click", () => dialog.close());
  document.getElementById("privacy-essential").addEventListener("click", () => saveChoice("essential"));
  document.getElementById("privacy-all").addEventListener("click", () => saveChoice("all"));
  if (!hasChoice()) dialog.open = true;
  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape") dialog.close();
  });
})();

/* Instalação no celular */
(function () {
  const offer = document.querySelector(".install-offer");
  const button = document.getElementById("install-app");
  const help = document.getElementById("install-help");
  const mobile = matchMedia("(max-width: 800px)");
  const standalone = matchMedia("(display-mode: standalone)");
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const footer = document.getElementById("install-open");
  const privacy = document.getElementById("privacy");
  const key = "andrades.install.seen";
  let pending;
  let installed = false;
  let seen = false;
  let manual = false;
  try {
    seen = localStorage.getItem(key) === "1";
  } catch {
    // Sem armazenamento, a escolha vale apenas nesta página.
  }

  function updateOffer() {
    footer.hidden = !mobile.matches || installed || standalone.matches ||
      navigator.standalone === true || !window.isSecureContext || !/^https?:$/.test(location.protocol);
    if (footer.hidden || privacy.open) {
      offer.hidden = true;
      return;
    }
    if (!seen) {
      offer.hidden = false;
      seen = true;
      try {
        localStorage.setItem(key, "1");
      } catch {
        // A navegação continua disponível mesmo com armazenamento bloqueado.
      }
    }
  }

  function closeOffer() {
    offer.hidden = true;
    help.hidden = true;
    if (manual && !footer.hidden) footer.focus({ preventScroll: true });
    manual = false;
  }

  function showHelp() {
    help.hidden = false;
    help.textContent = apple
      ? "No Safari, toque em Compartilhar e em Adicionar à Tela de Início. Se aparecer a opção Abrir como App da Web, ative-a. Toque em Adicionar."
      : "Abra o menu do navegador e procure Instalar aplicativo ou Adicionar à tela inicial. Se a opção não aparecer, tente abrir o site no Chrome.";
  }

  window.addEventListener("beforeinstallprompt", event => {
    if (!mobile.matches || typeof event.prompt !== "function") return;
    event.preventDefault();
    pending = event;
  });

  async function install() {
    if (!pending) {
      showHelp();
      return;
    }
    const request = pending;
    pending = null;
    try {
      await request.prompt();
      await request.userChoice;
      closeOffer();
    } catch {
      showHelp();
    }
  }

  button.addEventListener("click", install);
  footer.addEventListener("click", () => {
    privacy.close();
    manual = true;
    offer.hidden = false;
    button.focus({ preventScroll: true });
    install();
  });
  document.getElementById("install-close").addEventListener("click", closeOffer);
  document.getElementById("install-decline").addEventListener("click", closeOffer);
  offer.addEventListener("keydown", event => {
    if (event.key === "Escape") closeOffer();
  });
  new MutationObserver(updateOffer).observe(privacy, { attributes: true, attributeFilter: ["open"] });
  window.addEventListener("appinstalled", () => {
    installed = true;
    pending = null;
    updateOffer();
  });
  mobile.addEventListener("change", updateOffer);
  standalone.addEventListener("change", updateOffer);
  updateOffer();
})();
