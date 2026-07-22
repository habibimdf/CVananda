// Data for modal detail lookup
const productsData = {
  'prod-jamur-krispi': {
    name: 'Jamur Tiram Krispi (Crispy Oyster Mushroom)',
    subtitle: 'Cemilan Gurih, Renyah & Alami Kemasan 100g',
    image: '/img/jamur-tiram-krispi.jpg',
    description: 'Cemilan olahan jamur tiram krispi berkualitas tinggi dari CV. Ananda Global Resources. Diproses secara higienis menggunakan teknologi penggorengan hampa (vacuum frying) tanpa bahan pengawet. Memiliki rasa gurih, renyah, lezat, serta kaya serat alami.',
    grade: 'Gurih Renyah Alami',
    minimumOrder: 'Non Minimum'
  },
  'prod-media-tiram': {
    name: 'Media Budidaya Jamur Tiram (Baglog Jamur)',
    subtitle: 'Baglog Jamur Tiram Putih Siap Tumbuh & Panen',
    image: '/img/media-jamur-tiram.jpg',
    description: 'Media tanam baglog jamur tiram berkualitas tinggi yang diformulasikan dari serbuk kayu pilihan, dedak halus, dan nutrisi kalsium alami. Sterilisasi terkontrol 100% untuk pertumbuhan miselium cepat dan produktivitas panen yang tinggi.',
    grade: 'Grade A Premium',
    minimumOrder: '100 Baglog'
  },
  'prod-jamur-kuping': {
    name: 'Jamur Kuping Kering (Dried Black Fungus)',
    subtitle: 'Jamur Kuping Kering 100g Standar Mutu Ekspor',
    image: '/img/jamur-kuping-kering.jpg',
    description: 'Jamur kuping hitam pilihan yang dikeringkan secara terstandar dan higienis. Dikemas rapi dalam standing pouch 100g, kaya akan serat pangan alami, memiliki tekstur renyah setelah diolah, dan sangat cocok untuk industri kuliner maupun kebutuhan harian.',
    grade: '100% Alami & Higienis',
    minimumOrder: 'Non Minimum'
  },
  // Backward compatibility keys
  'prod-jamur-tiram': {
    name: 'Media Budidaya Jamur Tiram (Baglog Jamur)',
    subtitle: 'Baglog Jamur Tiram Putih Siap Tumbuh & Panen',
    image: '/img/media-jamur-tiram.jpg',
    description: 'Media tanam baglog jamur tiram berkualitas tinggi yang diformulasikan dari serbuk kayu pilihan, dedak halus, dan nutrisi kalsium alami.',
    grade: 'Grade A Premium',
    minimumOrder: '100 Baglog'
  },
  'prod-kopra': {
    name: 'Kopra Kelapa Kering (Dry Copra)',
    subtitle: 'Kopra Putih & Kopra Asap Standar Ekspor',
    image: '/img/kopra.jpg',
    description: 'Kopra kelapa berkualitas tinggi yang dikeringkan secara higienis dengan oven penjemur ramah lingkungan atau sinar matahari langsung.',
    grade: 'Edible / Oil Grade',
    minimumOrder: '5 Ton (Lokal) / 1 Container 20ft'
  },
  'prod-carbon-active': {
    name: 'Carbon Active Tempurung Kelapa',
    subtitle: 'Karbon Aktif Granular & Powder High Iodine',
    image: '/img/carbon-active.jpg',
    description: 'Karbon aktif dari tempurung kelapa pilihan yang dikarbonisasi dan diaktivasi menggunakan uap suhu tinggi.',
    grade: 'Food & Industrial Grade',
    minimumOrder: '1 Ton'
  }
};

// DOM Content Loaded Handler
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Logic
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIconOpen?.classList.add('hidden');
        menuIconClose?.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
        menuIconOpen?.classList.remove('hidden');
        menuIconClose?.classList.add('hidden');
      }
    });

    // Close menu when clicking links
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconOpen?.classList.remove('hidden');
        menuIconClose?.classList.add('hidden');
      });
    });
  }

  // Scrollspy for Navbar Active States
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentSection = 'home';
    const scrollPosition = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id') || 'home';
      }
    });

    navLinks.forEach((link) => {
      const linkNav = link.getAttribute('data-nav');
      const indicator = link.querySelector('.nav-indicator');

      if (linkNav === currentSection) {
        link.classList.add('text-white', 'font-bold');
        link.classList.remove('text-emerald-100', 'font-medium');
        indicator?.classList.remove('hidden');
      } else {
        link.classList.remove('text-white', 'font-bold');
        link.classList.add('text-emerald-100', 'font-medium');
        indicator?.classList.add('hidden');
      }
    });
  });

  // Modal Setup
  const productModal = document.getElementById('product-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-img');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalMinOrder = document.getElementById('modal-minorder');
  const modalOrderBtn = document.getElementById('modal-order-btn');

  // Attach Detail Buttons Listener
  document.querySelectorAll('.btn-detail').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const productId = btn.getAttribute('data-product');
      const prod = productsData[productId];

      if (prod && productModal) {
        modalImg.src = prod.image;
        modalBadge.innerText = prod.grade;
        modalTitle.innerText = prod.name;
        modalDesc.innerText = prod.description;
        modalMinOrder.innerText = prod.minimumOrder;

        // Build WA Order Link
        const waMsg = encodeURIComponent(
          `Halo CV. Ananda Global Resources, saya bermaksud untuk menanyakan detail dan penawaran harga terbaik untuk produk: ${prod.name}.`
        );
        modalOrderBtn.href = `https://wa.me/6281330538152?text=${waMsg}`;

        // Show Modal
        productModal.classList.remove('hidden');
        productModal.classList.add('flex');
      }
    });
  });

  // Close Modal
  if (modalCloseBtn && productModal) {
    modalCloseBtn.addEventListener('click', () => {
      productModal.classList.add('hidden');
      productModal.classList.remove('flex');
    });

    productModal.addEventListener('click', (e) => {
      if (e.target === productModal) {
        productModal.classList.add('hidden');
        productModal.classList.remove('flex');
      }
    });
  }

  // Scroll Reveal Intersection Observer (Animasi Konten Masuk saat Scroll Ke Bawah Maupun Atas)
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            // Remove class when out of view so it re-animates smoothly when scrolling back up or down
            entry.target.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver not supported
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});
