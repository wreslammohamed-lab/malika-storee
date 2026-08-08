const storeLinks = {
  whatsapp: "https://wa.me/201069070271",
  phone: "+201069070271",
  email: "shahodmahmoud47@gmail.com"
};

const collectionLabels = {
  featured: "مميز",
  new: "جديد",
  bestseller: "الأكثر طلبًا",
  offer: "عرض خاص"
};

const defaultSizeRange = "M إلى 3XL";

const products = [
  {
    id: "shahd-set",
    name: "سوت الشهد",
    category: "سوتات چيب",
    collections: ["featured", "new", "bestseller"],
    price: 800,
    comparePrice: null,
    badge: "متوفر الآن",
    image: "assets/images/products/shahd-main.jpeg",
    gallery: [
      "assets/images/products/shahd-main.jpeg",
      "assets/images/products/shahd-look-1.jpeg",
      "assets/images/products/shahd-look-2.jpeg",
      "assets/images/products/shahd-look-3.jpeg",
      "assets/images/products/shahd-look-6.jpeg",
      "assets/images/products/shahd-look-8.jpeg"
    ],
    teaser:
      "سوت كاملة عملية جدًا بطرق لبس متعددة: كاردي، دريس، أو سوت كاملة بإحساس أنيق ومريح.",
    material: "كتان لوريس",
    color: "اللون المعروض فقط",
    sizes: defaultSizeRange,
    tags: ["عملي", "متعدد الاستخدام", "كتان", "أزرق", "يومي"],
    details: [
      "الخامة: كتان لوريس، ميكس بين الكتان الفرنساوي والاسباني.",
      "الخامة مبتوبرش ولا بتنسل، ومناسبة للاستخدام المتكرر.",
      "المحتوى: چيب نصف كلوش + قطعة ثانية تُلبس كاردي أو دريس أو لونج شميز.",
      "القطعة متاحة باللون المعروض فقط."
    ],
    description:
      "هذه القطعة هي قلب الافتتاح الحقيقي للبراند: سوت عملية بخامة مريحة ولمعة هادئة جدًا، مصممة لتمنحك أكثر من لوك من نفس المجموعة بدون أن تفقد أناقتها. مناسبة للجامعة، المشاوير، الزيارات، وحتى اللوك الهادئ في يوم طويل."
  },
  {
    id: "wahj-abaya",
    name: "عباية وهج",
    category: "عبايات",
    collections: ["featured", "new"],
    price: 950,
    comparePrice: null,
    badge: "جديد الآن",
    image: "assets/images/products/wahj-main.jpeg",
    gallery: [
      "assets/images/products/wahj-main.jpeg",
      "assets/images/products/wahj-look-1.jpeg",
      "assets/images/products/wahj-look-2.jpeg",
      "assets/images/products/wahj-look-3.jpeg"
    ],
    teaser:
      "عباية ملحفة بستايل خليجي شيك جدًا ولمعة هادئة تعطي حضورًا فخمًا من أول نظرة.",
    material: "جاكار حرير",
    color: "الهافان",
    sizes: "M إلى 4XL",
    tags: ["عباية", "ملحفة", "خليجي", "هافان", "جاكار", "حرير"],
    details: [
      "عباية ملحفة بستايل خليجي شيك جدًا بانسياب مريح وراقٍ.",
      "الخامة: جاكار حرير بملمس ناعم ولمعة فخمة هادئة.",
      "متاحة بمقاسات بداية من M إلى 4XL.",
      "متاحة بجميع الأطوال وباللون المعروض فقط: الهافان."
    ],
    description:
      "عباية وهج قطعة خليجية أنيقة مصممة لمن تحب الحضور الهادئ المميز. خامة الجاكار الحرير تمنحها فخامة واضحة بدون مبالغة، بينما درجة الهافان تضيف دفئًا راقيًا يجعلها مناسبة للزيارات والخروجات الهادئة والطلعات الأنيقة."
  },
  {
    id: "ons-dress",
    name: "دريس أُنس",
    category: "دريسات",
    collections: ["featured", "new"],
    price: 750,
    comparePrice: null,
    badge: "جديد الآن",
    image: "assets/images/products/ons-main.jpeg",
    gallery: [
      "assets/images/products/ons-main.jpeg",
      "assets/images/products/ons-look-1.jpeg",
      "assets/images/products/ons-look-2.jpeg",
      "assets/images/products/ons-look-3.jpeg",
      "assets/images/products/ons-look-4.jpeg",
      "assets/images/products/ons-look-5.jpeg",
      "assets/images/products/ons-look-6.jpeg",
      "assets/images/products/ons-look-7.jpeg"
    ],
    teaser:
      "دريس ملحفة ناعم جدًا بإحساس أنثوي هادئ ولون بيبي روز يفتح الإطلالة بشكل رقيق وواضح.",
    material: "كتان فرنساوي مستورد",
    color: "بيبي روز - بينك",
    sizes: defaultSizeRange,
    tags: ["دريس", "ملحفة", "بيبي روز", "بينك", "كتان", "ناعم"],
    details: [
      "دريس ملحفة بانسياب مريح ولمسة ناعمة مناسبة للاستخدام اليومي والخروجات الهادئة.",
      "الخامة: كتان فرنساوي مستورد بخفة مريحة وشكل أنيق على الجسم.",
      "متاح بمقاسات بداية من M إلى 3XL.",
      "متاح بجميع الأطوال وباللون المعروض فقط: بيبي روز، بينك."
    ],
    description:
      "دريس أُنس قطعة ناعمة جدًا مصممة لإطلالة هادئة ومريحة من غير أي تكلف. خامة الكتان الفرنساوي المستورد تعطيه حضورًا مرتبًا وخفيفًا، بينما درجة البيبي روز تضيف لمسة أنثوية ناعمة تناسب النهار والمشاوير والطلعات البسيطة الأنيقة."
  },
  {
    id: "khuta-long-shirt",
    name: "لونج شميز خطى",
    category: "دريسات",
    collections: ["featured", "new"],
    price: 800,
    comparePrice: null,
    badge: "متعدد الاستخدام",
    image: "assets/images/products/khuta-main.jpeg",
    gallery: [
      "assets/images/products/khuta-main.jpeg",
      "assets/images/products/khuta-look-1.jpeg",
      "assets/images/products/khuta-look-2.jpeg",
      "assets/images/products/khuta-look-3.jpeg",
      "assets/images/products/khuta-look-4.jpeg",
      "assets/images/products/khuta-look-5.jpeg",
      "assets/images/products/khuta-look-6.jpeg"
    ],
    teaser:
      "لونج شميز عملي يتلبس كدريس مقفول بالزراير أو كاردي أوبن، مع خامة مقلمة تعطيه حضورًا شيكًا وواضحًا.",
    material: "كتان مقلم",
    color: "أسود، زيتي، كحلي، رصاصي",
    sizes: defaultSizeRange,
    tags: ["لونج شميز", "دريس", "كاردي", "كتان", "مقلم", "أسود", "زيتي", "كحلي", "رصاصي"],
    details: [
      "لونج شميز يمكن لبسه كدريس مقفول بالزراير أو كاردي أوبن حسب الستايل المطلوب.",
      "الخامة: كتان مقلم عملي ومريح ومناسب للاستخدام اليومي.",
      "متاح بمقاسات بداية من M إلى 3XL.",
      "متاح بجميع الأطوال وبألوان: الأسود، الزيتي، الكحلي، الرصاصي."
    ],
    description:
      "لونج شميز خطى قطعة ذكية جدًا في التنسيق، لأنها تعطيك أكثر من طريقة لبس من نفس الموديل. تصميمه المقلم وخط الزراير الأمامي يمنحانه حضورًا شيكًا، بينما الخامة العملية تجعله مناسبًا للجامعة والمشاوير والخروجات الهادئة."
  },
  {
    id: "sidra-dress",
    name: "دريس سدرة",
    category: "دريسات",
    collections: ["new", "offer"],
    price: 750,
    comparePrice: null,
    badge: "أوفر سايز",
    image: "assets/images/products/sidra-main.jpeg",
    gallery: [
      "assets/images/products/sidra-main.jpeg",
      "assets/images/products/sidra-look-1.jpeg",
      "assets/images/products/sidra-look-2.jpeg",
      "assets/images/products/sidra-look-3.jpeg",
      "assets/images/products/sidra-look-4.jpeg",
      "assets/images/products/sidra-look-5.jpeg",
      "assets/images/products/sidra-look-6.jpeg",
      "assets/images/products/sidra-look-7.jpeg",
      "assets/images/products/sidra-look-8.jpeg",
      "assets/images/products/sidra-look-9.jpeg",
      "assets/images/products/sidra-look-10.jpeg",
      "assets/images/products/sidra-look-11.jpeg",
      "assets/images/products/sidra-look-12.jpeg",
      "assets/images/products/sidra-look-13.jpeg",
      "assets/images/products/sidra-look-14.jpeg",
      "assets/images/products/sidra-look-15.jpeg"
    ],
    teaser:
      "دريس أوفر سايز ناعم مع حزام يحدد شكل الدريس، مناسب للصيف بإحساس مريح وستايل أنيق.",
    material: "SBH طرية جدًا",
    color: "برجاندي وكحلي",
    sizes: defaultSizeRange,
    tags: ["دريس", "أوفر سايز", "حزام", "SBH", "صيفي", "برجاندي", "كحلي"],
    details: [
      "دريس أوفر سايز مع حزام يحدد شكل الدريس ويمنحك أكثر من ستايل في اللبس.",
      "الخامة: SBH طرية جدًا ومناسبة للصيف وخفيفة في الحركة.",
      "متاح بمقاسات بداية من M إلى 3XL.",
      "متاح بجميع الأطوال وباللونين: البرجاندي والكحلي."
    ],
    description:
      "دريس سدرة مصمم لراحة واضحة مع شكل أنيق في نفس الوقت. قصة الأوفر سايز تمنحك حرية في الحركة، بينما الحزام يضيف لمسة أنثوية مرتبة عند الحاجة. خامته الصيفية الناعمة تجعله مناسبًا للنهار والخروجات والمشاوير الطويلة.",
    variantShowcase: {
      label: "لون إضافي",
      title: "متوفر أيضًا باللون الكحلي",
      description:
        "نفس قصة دريس سدرة متاحة أيضًا بدرجة كحلي هادئة لمحبات الألوان الداكنة الناعمة.",
      images: [
        "assets/images/products/sidra-navy-1.jpeg",
        "assets/images/products/sidra-navy-2.jpeg",
        "assets/images/products/sidra-navy-3.jpeg"
      ]
    }
  },
  {
    id: "bayan-dress",
    name: "دريس بيان",
    category: "دريسات",
    collections: ["featured", "bestseller"],
    price: 750,
    comparePrice: null,
    badge: "زراير كبس",
    image: "assets/images/products/bayan-main.jpeg",
    gallery: [
      "assets/images/products/bayan-main.jpeg",
      "assets/images/products/bayan-look-1.jpeg",
      "assets/images/products/bayan-look-2.jpeg",
      "assets/images/products/bayan-look-3.jpeg",
      "assets/images/products/bayan-look-4.jpeg",
      "assets/images/products/bayan-look-5.jpeg",
      "assets/images/products/bayan-look-6.jpeg",
      "assets/images/products/bayan-look-7.jpeg",
      "assets/images/products/bayan-look-8.jpeg",
      "assets/images/products/bayan-look-9.jpeg",
      "assets/images/products/bayan-look-10.jpeg",
      "assets/images/products/bayan-look-11.jpeg",
      "assets/images/products/bayan-look-12.jpeg"
    ],
    teaser:
      "دريس بزراير كبس مميزة وشيك جدًا، ينفع ككاردي أوبن أو يتقفل ليصبح دريس عملي وأنيق.",
    material: "فريسكا مستورد",
    color: "البني فقط",
    sizes: defaultSizeRange,
    tags: ["دريس", "كاردي", "أوبن", "زراير كبس", "فريسكا", "بني", "صيفي"],
    details: [
      "دريس بزراير كبس مميزة يمكن لبسه ككاردي أوبن أو يتقفل بالكامل كدريس.",
      "الخامة: فريسكا مستورد مناسبة جدًا للصيف وعملية في اللبس اليومي.",
      "متاح بمقاسات بداية من M إلى 3XL.",
      "متاح باللون المعروض فقط: البني."
    ],
    description:
      "دريس بيان يجمع بين العملية والستايل في قطعة واحدة. خط الزراير الكباس يسهّل تنسيقه بأكثر من طريقة، والخامة الفريسكا المستوردة تمنحه خفة مريحة جدًا للصيف، لذلك يبقى اختيارًا مناسبًا لليومي والخروجات البسيطة الأنيقة."
  },
  {
    id: "sulaf-set",
    name: "سوت سُلاف",
    category: "سوتات چيب",
    collections: ["featured", "new"],
    price: 750,
    comparePrice: null,
    badge: "لون مينت جرين",
    image: "assets/images/products/sulaf-main.jpeg",
    gallery: [
      "assets/images/products/sulaf-main.jpeg",
      "assets/images/products/sulaf-look-1.jpeg",
      "assets/images/products/sulaf-look-2.jpeg",
      "assets/images/products/sulaf-look-3.jpeg",
      "assets/images/products/sulaf-look-4.jpeg",
      "assets/images/products/sulaf-look-5.jpeg",
      "assets/images/products/sulaf-look-6.jpeg",
      "assets/images/products/sulaf-look-7.jpeg"
    ],
    teaser:
      "سوت قطعتين بإحساس صيفي هادئ ومرتب، مع چيب بتفصيلة مميزة وزراير كبس شيك جدًا تعطيه حضورًا أنيقًا من أول نظرة.",
    material: "كتان لوريس مستورد",
    color: "مينت جرين",
    sizes: "M إلى 2XL",
    tags: ["سوت", "چيب", "مينت جرين", "كتان لوريس", "صيفي", "قطعتين"],
    details: [
      "الخامة: كتان لوريس مستورد، ميكس بين الكتان الفرنساوي والاسباني.",
      "الخامة مبتوبرش ولا بتنسل، ومناسبة جدًا للاستخدام المتكرر.",
      "عبارة عن قطعتين: چيب بتفصيلة مميزة مع زراير كبس شيك جدًا.",
      "الچيب فيها سوستة من الجنب لراحة أكثر في اللبس.",
      "متاحة بمقاسات بداية من M إلى 2XL.",
      "متاحة بجميع الأطوال وباللون المعروض فقط: مينت جرين."
    ],
    description:
      "سوت سُلاف يجمع بين الهدوء والتميز في لوك صيفي مرتب وسهل التنسيق. خامة الكتان اللوريس المستوردة تعطيه ملمسًا عمليًا وشكلًا أنيقًا، بينما تفصيلة الچيب مع الزراير الكبس تضيف لمسة مختلفة وواضحة بدون مبالغة. قطعة مناسبة للمشاوير، الزيارات، والطلعات الهادئة بإحساس مريح وأنيق."
  }
];

const sectionConfigs = {
  featured: { limit: 6, emptyTitle: "لا توجد منتجات مميزة مطابقة الآن." },
  new: { limit: 6, emptyTitle: "لا توجد قطع جديدة مطابقة للبحث الحالي." },
  bestseller: { limit: 6, emptyTitle: "لا توجد منتجات من الأكثر مبيعًا مطابقة الآن." },
  offer: { limit: 6, emptyTitle: "لا توجد عروض مطابقة للفلاتر الحالية." }
};

const state = {
  category: "الكل",
  query: "",
  sort: "featured"
};

const productModal = document.getElementById("productModal");
const productModalContent = document.getElementById("productModalContent");
const productModalClose = document.getElementById("productModalClose");
const productModalOverlay = document.getElementById("productModalOverlay");
const mobileDrawer = document.getElementById("mobileDrawer");
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileDrawerClose = document.getElementById("mobileDrawerClose");
const mobileDrawerOverlay = document.getElementById("mobileDrawerOverlay");
const splashScreen = document.getElementById("splashScreen");
const enterExperience = document.getElementById("enterExperience");
const backToTop = document.getElementById("backToTop");
const catalogStatus = document.getElementById("catalogStatus");
const catalogSearch = document.getElementById("catalogSearch");
const sortSelect = document.getElementById("sortSelect");
const contactForm = document.getElementById("contactForm");
const headerSearchButton = document.getElementById("headerSearchButton");
const megaTrigger = document.getElementById("megaTrigger");

function formatPrice(value) {
  return `${new Intl.NumberFormat("ar-EG").format(value)} ج.م`;
}

function getProductById(productId) {
  return products.find((product) => product.id === productId);
}

function getFilteredProducts() {
  const normalizedQuery = state.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      state.category === "الكل" || product.category === state.category;

    const haystack = [
      product.name,
      product.category,
      product.teaser,
      product.material,
      product.color,
      ...product.tags
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery =
      !normalizedQuery || haystack.includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  const sorters = {
    featured: (a, b) => products.indexOf(a) - products.indexOf(b),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name, "ar")
  };

  return [...filtered].sort(sorters[state.sort] || sorters.featured);
}

function buildWhatsappUrl(message) {
  return `${storeLinks.whatsapp}?text=${encodeURIComponent(message)}`;
}

function buildProductCard(product, collectionKey) {
  const sizeRange = product.sizes || defaultSizeRange;
  const compareMarkup = product.comparePrice
    ? `<span class="product-price__compare">${formatPrice(product.comparePrice)}</span>`
    : "";

  const pointsMarkup = product.details
    .slice(0, 3)
    .map((detail) => `<li>${detail}</li>`)
    .join("");

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-card__media">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="product-card__badge">${product.badge}</span>
        <span class="product-card__collection">${collectionLabels[collectionKey]}</span>
      </div>
      <div class="product-card__body">
        <div class="product-card__meta">
          <span>${product.category}</span>
          <span>${product.material}</span>
        </div>
        <div class="product-card__title-wrap">
          <h3 class="product-card__title">${product.name}</h3>
          <div class="product-card__teaser">${product.teaser}</div>
        </div>
        <ul class="product-card__points">
          ${pointsMarkup}
        </ul>
        <p class="product-card__sizes">
          متاحة بمقاسات بداية من <strong>${sizeRange}</strong>
        </p>
        <div class="product-card__footer">
          <div class="product-price">
            <strong>${formatPrice(product.price)}</strong>
            <span>${product.color}</span>
            ${compareMarkup}
          </div>
          <div class="product-card__actions">
            <button type="button" class="product-card__secondary" data-open-modal="${product.id}">
              تفاصيل القطعة
            </button>
            <a
              class="product-card__action"
              href="${buildWhatsappUrl(`مرحبًا، أريد طلب ${product.name}. هل هي متاحة الآن؟`)}"
              target="_blank"
              rel="noreferrer"
            >
              اطلبي الآن
            </a>
          </div>
        </div>
      </div>
    </article>
  `;
}

function buildEmptyState(message) {
  return `
    <div class="empty-state">
      <strong>${message}</strong>
      <span>جرّبي تغيير كلمة البحث أو اختاري فئة مختلفة لعرض قطع أخرى.</span>
      <div style="margin-top: 1rem;">
        <button type="button" class="product-card__secondary" data-reset-filters="true">
          إعادة ضبط الفلاتر
        </button>
      </div>
    </div>
  `;
}

function renderSections() {
  const filteredProducts = getFilteredProducts();
  document.querySelectorAll(".js-product-grid").forEach((grid) => {
    const collectionKey = grid.dataset.collection;
    const sectionProducts = filteredProducts
      .filter((product) => product.collections.includes(collectionKey))
      .slice(0, sectionConfigs[collectionKey].limit);

    if (!sectionProducts.length) {
      grid.innerHTML = buildEmptyState(sectionConfigs[collectionKey].emptyTitle);
      return;
    }

    grid.innerHTML = sectionProducts
      .map((product) => buildProductCard(product, collectionKey))
      .join("");
  });

  updateCatalogStatus(filteredProducts);
}

function updateCatalogStatus(filteredProducts) {
  const categoryText =
    state.category === "الكل" ? "كل الفئات" : `فئة ${state.category}`;
  const queryText = state.query
    ? ` وكلمة البحث "${state.query.trim()}"`
    : "";
  catalogStatus.textContent = `يعرض الموقع الآن ${new Intl.NumberFormat("ar-EG").format(
    filteredProducts.length
  )} قطعة مطابقة ضمن ${categoryText}${queryText}.`;
}

function setActiveFilterButton() {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle(
      "is-active",
      button.dataset.filter === state.category
    );
  });
}

function openProductModal(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const sizeRange = product.sizes || defaultSizeRange;

  const galleryMarkup = product.gallery
    .map((image, index) => `<img src="${image}" alt="${product.name} - صورة ${index + 1}" loading="lazy" />`)
    .join("");

  const detailsMarkup = product.details
    .map((detail) => `<li>${detail}</li>`)
    .join("");

  const variantShowcaseMarkup = product.variantShowcase
    ? `
        <div class="product-modal__variant">
          <div class="product-modal__variant-copy">
            <span>${product.variantShowcase.label}</span>
            <strong>${product.variantShowcase.title}</strong>
            <p>${product.variantShowcase.description}</p>
          </div>
          <div class="product-modal__variant-grid">
            ${product.variantShowcase.images
              .map(
                (image, index) =>
                  `<img src="${image}" alt="${product.variantShowcase.title} - صورة ${index + 1}" loading="lazy" />`
              )
              .join("")}
          </div>
        </div>
      `
    : "";

  productModalContent.innerHTML = `
    <div class="product-modal__layout">
      <div class="product-modal__gallery">
        <div class="product-modal__hero">
          <img src="${product.gallery[0]}" alt="${product.name}" />
        </div>
        <div class="product-modal__thumbs">
          ${galleryMarkup}
        </div>
      </div>
      <div class="product-modal__copy">
        <span class="product-modal__eyebrow">${product.category} • ${product.material}</span>
        <h3 id="productModalTitle">${product.name}</h3>
        <span class="product-modal__submeta">${product.badge} • ${product.color}</span>
        <div class="product-price">
          <strong>${formatPrice(product.price)}</strong>
          ${
            product.comparePrice
              ? `<span class="product-price__compare">${formatPrice(product.comparePrice)}</span>`
              : `<span>سعر حالي</span>`
          }
        </div>
        <div class="product-modal__size-note">
          متاحة بمقاسات بداية من <strong>${sizeRange}</strong>
        </div>
        <p class="product-modal__description">${product.description}</p>
        <ul class="product-modal__details">
          ${detailsMarkup}
        </ul>
        ${variantShowcaseMarkup}
        <div class="product-modal__cta">
          <a
            class="btn btn--primary"
            href="${buildWhatsappUrl(`مرحبًا، أريد طلب ${product.name}. أرجو إرسال التفاصيل المتاحة.`)}"
            target="_blank"
            rel="noreferrer"
          >
            اطلبي ${product.name} عبر واتساب
          </a>
          <a
            class="btn btn--ghost"
            href="tel:${storeLinks.phone}"
          >
            اتصال مباشر
          </a>
        </div>
      </div>
    </div>
  `;

  productModal.classList.add("is-open");
  productModal.setAttribute("aria-hidden", "false");
  syncBodyLock();
}

function closeProductModal() {
  productModal.classList.remove("is-open");
  productModal.setAttribute("aria-hidden", "true");
  syncBodyLock();
}

function openMobileDrawer() {
  mobileDrawer.classList.add("is-open");
  mobileDrawer.setAttribute("aria-hidden", "false");
  mobileMenuToggle.setAttribute("aria-expanded", "true");
  syncBodyLock();
}

function closeMobileDrawer() {
  mobileDrawer.classList.remove("is-open");
  mobileDrawer.setAttribute("aria-hidden", "true");
  mobileMenuToggle.setAttribute("aria-expanded", "false");
  syncBodyLock();
}

function syncBodyLock() {
  const splashVisible = !splashScreen.classList.contains("is-hidden");
  const shouldLock =
    splashVisible ||
    productModal.classList.contains("is-open") ||
    mobileDrawer.classList.contains("is-open");

  document.body.classList.toggle("is-locked", shouldLock);
}

function dismissSplash() {
  splashScreen.classList.add("is-hidden");
  splashScreen.setAttribute("aria-hidden", "true");
  sessionStorage.setItem("elmalika-splash-dismissed", "true");
  syncBodyLock();
}

function maybeSkipSplash() {
  if (sessionStorage.getItem("elmalika-splash-dismissed") === "true") {
    splashScreen.classList.add("is-hidden");
    splashScreen.setAttribute("aria-hidden", "true");
  }
  syncBodyLock();
}

function handleFaqToggle(trigger) {
  const item = trigger.closest(".faq-item");
  const answer = item?.querySelector(".faq-answer");
  if (!item || !answer) return;

  const willOpen = !item.classList.contains("is-open");

  document.querySelectorAll(".faq-item").forEach((faqItem) => {
    faqItem.classList.remove("is-open");
    faqItem.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
    const faqAnswer = faqItem.querySelector(".faq-answer");
    if (faqAnswer) faqAnswer.style.maxHeight = "0px";
  });

  if (willOpen) {
    item.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    answer.style.maxHeight = `${answer.scrollHeight}px`;
  }
}

function resetFilters() {
  state.category = "الكل";
  state.query = "";
  state.sort = "featured";

  catalogSearch.value = "";
  sortSelect.value = "featured";
  setActiveFilterButton();
  renderSections();
}

function setupRevealAnimations() {
  const revealItems = document.querySelectorAll("[data-reveal]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function setupEventListeners() {
  enterExperience?.addEventListener("click", dismissSplash);

  headerSearchButton?.addEventListener("click", () => {
    document.getElementById("catalogControl")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => catalogSearch?.focus(), 350);
  });

  catalogSearch?.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderSections();
  });

  sortSelect?.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderSections();
  });

  document.getElementById("categoryFilters")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    state.category = button.dataset.filter;
    setActiveFilterButton();
    renderSections();
  });

  document.addEventListener("click", (event) => {
    const modalButton = event.target.closest("[data-open-modal]");
    if (modalButton) {
      openProductModal(modalButton.dataset.openModal);
      return;
    }

    const jumpButton = event.target.closest("[data-category-jump]");
    if (jumpButton) {
      const targetCategory = jumpButton.dataset.categoryJump;
      state.category = targetCategory;
      setActiveFilterButton();
      renderSections();
      document.getElementById("catalogControl")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (event.target.closest("[data-reset-filters]")) {
      resetFilters();
    }

    const faqTrigger = event.target.closest(".faq-trigger");
    if (faqTrigger) {
      handleFaqToggle(faqTrigger);
    }
  });

  productModalClose?.addEventListener("click", closeProductModal);
  productModalOverlay?.addEventListener("click", closeProductModal);

  mobileMenuToggle?.addEventListener("click", openMobileDrawer);
  mobileDrawerClose?.addEventListener("click", closeMobileDrawer);
  mobileDrawerOverlay?.addEventListener("click", closeMobileDrawer);

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileDrawer);
  });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProductModal();
      closeMobileDrawer();
      if (!splashScreen.classList.contains("is-hidden")) {
        dismissSplash();
      }
    }
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("contactName").value.trim() || "عميلة";
    const phone = document.getElementById("contactPhone").value.trim();
    const product = document.getElementById("contactProduct").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const contactMessage = [
      `مرحبًا، أنا ${name}.`,
      phone ? `رقم التواصل: ${phone}.` : "",
      product ? `أرغب في الاستفسار أو طلب: ${product}.` : "أرغب في الاستفسار عن إحدى القطع.",
      message ? `تفاصيل إضافية: ${message}` : ""
    ]
      .filter(Boolean)
      .join(" ");

    window.open(buildWhatsappUrl(contactMessage), "_blank", "noopener");
  });

  window.addEventListener("scroll", () => {
    const shouldShow = window.scrollY > 700;
    backToTop.classList.toggle("is-visible", shouldShow);
  });

  megaTrigger?.querySelector(".desktop-nav__button")?.addEventListener("click", () => {
    megaTrigger.classList.toggle("is-open");
  });

  document.addEventListener("click", (event) => {
    if (!megaTrigger?.contains(event.target)) {
      megaTrigger?.classList.remove("is-open");
    }
  });
}

function init() {
  maybeSkipSplash();
  setActiveFilterButton();
  renderSections();
  setupRevealAnimations();
  setupEventListeners();
}

init();
