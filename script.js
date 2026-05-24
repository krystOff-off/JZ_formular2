const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
const heroDots = Array.from(document.querySelectorAll(".dot"));
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const heroCta = document.querySelector(".hero-cta");
const inquiryForm = document.getElementById("inquiry-form");
const offerSelect = document.getElementById("offer-select");
const formStatus = document.getElementById("form-status");
const inquirySubmit = document.getElementById("inquiry-submit");
const formToast = document.getElementById("form-toast");
const formNext = document.getElementById("form-next");

const galleryProducts = [
  {
    title: "Stojan na brýle",
    description:
      "Originální stojan z ručně opracovaného dřeva, který spojuje praktické využití s figurální řezbou a osobitým výrazem.",
    price: "Cena na dotaz",
    offerCategory: "Dekorace a doplňky",
    images: [
      { src: "assets/produkt-1.jpeg", alt: "Stojan na brýle z profilu" },
      { src: "assets/produkt-2.jpeg", alt: "Stojan na brýle z bočního pohledu" },
      { src: "assets/produkt-3.jpeg", alt: "Stojan na brýle z čelního pohledu" }
    ]
  },
  {
    title: "Autorský detail",
    description:
      "Ukázka autorského přístupu, kde i drobný užitkový předmět dokáže působit jako malá plastika s vlastním charakterem.",
    price: "Cena na dotaz",
    offerCategory: "Dekorace a doplňky",
    images: [
      { src: "assets/produkt-2.jpeg", alt: "Stojan s brýlemi z boku" },
      { src: "assets/produkt-3.jpeg", alt: "Stojan s brýlemi zepředu" },
      { src: "assets/produkt-1.jpeg", alt: "Samotný dřevěný stojan" }
    ]
  },
  {
    title: "Dárek s osobitostí",
    description:
      "Příklad předmětu, který zaujme jako originální dárek a zároveň zůstává praktický pro každodenní používání.",
    price: "Cena na dotaz",
    offerCategory: "Dekorace a doplňky",
    images: [
      { src: "assets/produkt-3.jpeg", alt: "Stojan s brýlemi z čelního pohledu" },
      { src: "assets/produkt-1.jpeg", alt: "Profil dřevěného stojanu" },
      { src: "assets/produkt-2.jpeg", alt: "Stojan s brýlemi z bočního pohledu" }
    ]
  }
];

const offerProducts = [
  {
    title: "Zakázkové dárky",
    description: "Osobní dárky k narozeninám, svatbám, výročím nebo významným rodinným událostem.",
    price: "Od 890 Kč",
    offerCategory: "Zakázkové dárky",
    images: [
      { src: "assets/nabidka-01-ruce.jpg", alt: "Dřevěné ruce jako zakázkový dárek" }
    ]
  },
  {
    title: "Dekorace a doplňky",
    description: "Stylové stojany, dekorativní objekty, interiérové prvky a originální předměty pro každý den.",
    price: "Od 650 Kč",
    offerCategory: "Dekorace a doplňky",
    images: [
      { src: "assets/nabidka-02-deda-rychleba.jpeg", alt: "Dřevěná dekorace Děda Rychleba" }
    ]
  },
  {
    title: "Sochy do interiéru i exteriéru",
    description: "Výrazné autorské sochy a solitéry, které dodají prostoru osobitost, nápad a sílu přírodního materiálu.",
    price: "Od 3 900 Kč",
    offerCategory: "Sochy do interiéru i exteriéru",
    images: [
      { src: "assets/nabidka-03-housle.jpg", alt: "Socha ve tvaru houslí" }
    ]
  },
  {
    title: "Šperky",
    description: "Jemné dřevěné šperky s lehkostí, elegancí a ručně zpracovaným detailem pro každodenní nošení.",
    price: "Od 490 Kč",
    offerCategory: "Šperky",
    images: [
      { src: "assets/nabidka-04-sperky.jpg", alt: "Dřevěné náušnice v krabičce" }
    ]
  },
  {
    title: "Loutky",
    description: "Ruční loutky a dřevěné postavy s výrazem, které zaujmou jako originální dárek i sběratelský kus.",
    price: "Od 1 290 Kč",
    offerCategory: "Loutky",
    images: [
      { src: "assets/nabidka-05-loutka.png", alt: "Dřevěná loutka Pinokio" }
    ]
  },
  {
    title: "Dýmky",
    description: "Originální dýmky z pečlivě vybraného dřeva, které spojují funkčnost, pohodlí a osobitý vzhled.",
    price: "Od 1 990 Kč",
    offerCategory: "Dýmky",
    images: [
      { src: "assets/nabidka-06-dymka.jpg", alt: "Dřevěná dýmka v ruce" }
    ]
  }
];

let currentHeroIndex = 0;
let heroIntervalId = null;
let currentProductIndex = 0;
let currentImageIndex = 0;
let currentCollection = galleryProducts;

const modal = document.getElementById("gallery-modal");
const modalMainImage = document.getElementById("modal-main-image");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalPrice = document.getElementById("modal-price");
const modalThumbs = document.getElementById("modal-thumbs");
const openLightboxButton = document.getElementById("open-lightbox");
const openInquiryButton = document.getElementById("open-inquiry");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

function applyNonBreakingSpaces(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) {
        return NodeFilter.FILTER_REJECT;
      }

      const parentTag = node.parentElement?.tagName;
      if (parentTag && ["SCRIPT", "STYLE", "NOSCRIPT", "IFRAME"].includes(parentTag)) {
        return NodeFilter.FILTER_REJECT;
      }

      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }

  nodes.forEach((node) => {
    node.nodeValue = node.nodeValue.replace(/(^|[\s\u00A0])([AaEeIiOoUuKkSsVvZz])\s+/g, "$1$2\u00A0");
  });
}

function setHeroSlide(index) {
  currentHeroIndex = index;
  heroSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === index);
  });
  heroDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
  });
}

function startHeroSlider() {
  heroIntervalId = window.setInterval(() => {
    const nextIndex = (currentHeroIndex + 1) % heroSlides.length;
    setHeroSlide(nextIndex);
  }, 4200);
}

function resetHeroSlider() {
  if (heroIntervalId) {
    window.clearInterval(heroIntervalId);
  }
  startHeroSlider();
}

heroDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    setHeroSlide(Number(dot.dataset.target));
    resetHeroSlider();
  });
});

function renderModalImage(productIndex, imageIndex) {
  const product = currentCollection[productIndex];
  const image = product.images[imageIndex];

  currentProductIndex = productIndex;
  currentImageIndex = imageIndex;

  modalTitle.textContent = product.title;
  modalDescription.textContent = product.description;
  modalPrice.textContent = product.price ? `Cena: ${product.price}` : "";
  modalMainImage.src = image.src;
  modalMainImage.alt = image.alt;

  const thumbs = Array.from(modalThumbs.querySelectorAll(".modal-thumb"));
  thumbs.forEach((thumb, index) => {
    thumb.classList.toggle("is-active", index === imageIndex);
  });
}

function scrollToInquiry(product = null) {
  if (product?.offerCategory && offerSelect) {
    offerSelect.value = product.offerCategory;
  }

  if (product?.title && inquiryForm) {
    let detailField = inquiryForm.querySelector("input[name='Vybraný detail']");
    if (!detailField) {
      detailField = document.createElement("input");
      detailField.type = "hidden";
      detailField.name = "Vybraný detail";
      inquiryForm.appendChild(detailField);
    }
    detailField.value = product.title;
  }

  closeModal();
  closeLightbox();
  document.getElementById("poptavka")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showToast(message) {
  if (!formToast) {
    return;
  }

  formToast.textContent = message;
  formToast.classList.add("is-visible");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    formToast.classList.remove("is-visible");
  }, 3200);
}

function setupFormSubmitReturn() {
  const currentPath = window.location.pathname;
  const directoryPath = currentPath.endsWith("/")
    ? currentPath
    : currentPath.slice(0, currentPath.lastIndexOf("/") + 1);
  const cleanUrl = `${window.location.origin}${currentPath}`;
  const thankYouUrl = `${window.location.origin}${directoryPath}dekujeme.html`;

  if (formNext) {
    formNext.value = thankYouUrl;
  }
}

function openModal(productIndex, collection = galleryProducts) {
  currentCollection = collection;
  const product = currentCollection[productIndex];

  modalThumbs.innerHTML = "";
  product.images.forEach((image, index) => {
    const thumb = document.createElement("button");
    thumb.className = "modal-thumb";
    thumb.type = "button";
    thumb.innerHTML = `<img src="${image.src}" alt="${image.alt}">`;
    thumb.addEventListener("click", () => renderModalImage(productIndex, index));
    modalThumbs.appendChild(thumb);
  });

  renderModalImage(productIndex, 0);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");

  if (!lightbox.classList.contains("is-open")) {
    document.body.style.overflow = "";
  }
}

function renderLightbox() {
  const product = currentCollection[currentProductIndex];
  const image = product.images[currentImageIndex];
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
}

function openLightbox() {
  renderLightbox();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");

  if (!modal.classList.contains("is-open")) {
    document.body.style.overflow = "";
  }
}

function stepLightbox(direction) {
  const product = currentCollection[currentProductIndex];
  const total = product.images.length;
  currentImageIndex = (currentImageIndex + direction + total) % total;
  renderModalImage(currentProductIndex, currentImageIndex);
  renderLightbox();
}

document.querySelectorAll(".gallery-card").forEach((card) => {
  card.addEventListener("click", () => openModal(Number(card.dataset.product), galleryProducts));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(Number(card.dataset.product), galleryProducts);
    }
  });
});

document.querySelectorAll(".offer-card").forEach((card) => {
  card.addEventListener("click", () => openModal(Number(card.dataset.offer), offerProducts));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(Number(card.dataset.offer), offerProducts);
    }
  });
});

document.querySelectorAll("[data-close='modal']").forEach((element) => {
  element.addEventListener("click", closeModal);
});

document.querySelectorAll("[data-close='lightbox']").forEach((element) => {
  element.addEventListener("click", closeLightbox);
});

openLightboxButton.addEventListener("click", openLightbox);
openInquiryButton?.addEventListener("click", () => {
  const currentProduct = currentCollection[currentProductIndex];
  scrollToInquiry(currentProduct);
});
lightboxPrev.addEventListener("click", () => stepLightbox(-1));
lightboxNext.addEventListener("click", () => stepLightbox(1));

heroCta?.addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("ukazka")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

inquiryForm?.addEventListener("submit", (event) => {
  if (!inquiryForm.reportValidity()) {
    event.preventDefault();
    return;
  }

  formStatus.textContent = "Odesílám zprávu...";
  inquirySubmit?.setAttribute("disabled", "disabled");
});

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  siteNav?.classList.toggle("is-open", !expanded);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (lightbox.classList.contains("is-open")) {
      closeLightbox();
      return;
    }

    if (modal.classList.contains("is-open")) {
      closeModal();
    }
  }

  if (lightbox.classList.contains("is-open")) {
    if (event.key === "ArrowLeft") {
      stepLightbox(-1);
    }

    if (event.key === "ArrowRight") {
      stepLightbox(1);
    }
  }
});

setHeroSlide(0);
applyNonBreakingSpaces();
setupFormSubmitReturn();
startHeroSlider();
