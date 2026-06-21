/*
  =========================================
  EDEN YUAN NATURAL MINERAL WATER GHANA
  Interactivity & Dynamic Logic (Vanilla JS)
  =========================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Sticky Header Control ---
  const header = document.getElementById('main-header');

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once on load


  // --- 2. Mobile Menu & Body Scroll Lock ---
  const mobileMenuTrigger = document.getElementById('mobile-menu-trigger');
  const navigationMenu = document.getElementById('navigation-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMobileMenu = () => {
    navigationMenu.classList.remove('open');
    mobileMenuTrigger.classList.remove('open');
    document.body.style.overflow = '';
  };

  mobileMenuTrigger.addEventListener('click', () => {
    const isOpen = navigationMenu.classList.toggle('open');
    mobileMenuTrigger.classList.toggle('open');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.forEach(link => link.addEventListener('click', closeMobileMenu));


  // --- 3. Scrollspy ---
  const sectionIds = ['home', 'about', 'products', 'why-choose-us', 'activities', 'locations', 'partners', 'gallery', 'contact'];

  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  });

  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) scrollSpyObserver.observe(el);
  });


  // --- 4. Interactive Product Quantity & Price Calculator ---
  const qtyInput = document.getElementById('spotlight-qty');
  const btnMinus = document.getElementById('qty-minus');
  const btnPlus = document.getElementById('qty-plus');
  const totalPriceVal = document.getElementById('total-price-val');
  const orderWaBtn = document.getElementById('btn-spotlight-wa');
  const pricePerPack = 45;
  const waHotline = '233560257390';

  const updateOrderDetails = () => {
    if (!qtyInput || !totalPriceVal || !orderWaBtn) return;
    const qty = parseInt(qtyInput.value) || 1;
    const total = qty * pricePerPack;
    totalPriceVal.textContent = `GHS ${total}`;

    // Update WhatsApp link dynamic prefilled message
    const msg = `Hello Eden Yuan Water, I would like to order ${qty} pack${qty > 1 ? 's' : ''} of 550ml Green Label water (Total: GHS ${total}).`;
    orderWaBtn.href = `https://wa.me/${waHotline}?text=${encodeURIComponent(msg)}`;
  };

  if (btnMinus && btnPlus && qtyInput) {
    btnMinus.addEventListener('click', () => {
      let currentVal = parseInt(qtyInput.value) || 1;
      if (currentVal > 1) {
        qtyInput.value = currentVal - 1;
        updateOrderDetails();
      }
    });

    btnPlus.addEventListener('click', () => {
      let currentVal = parseInt(qtyInput.value) || 1;
      qtyInput.value = currentVal + 1;
      updateOrderDetails();
    });
  }


  // --- 5. Recent Activities Slideshow Logic ---
  const slides = document.querySelectorAll('#activities-slider .slide-item');
  const dots = document.querySelectorAll('#slide-dots .slide-dot');
  const btnPrevSlide = document.getElementById('slide-prev');
  const btnNextSlide = document.getElementById('slide-next');
  let currentSlideIndex = 0;
  let autoplayInterval;

  const showSlide = (index) => {
    if (slides.length === 0) return;
    
    // Bounds wrap
    if (index >= slides.length) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = slides.length - 1;
    else currentSlideIndex = index;

    // Toggle active class
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentSlideIndex);
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlideIndex);
    });
  };

  const nextSlide = () => {
    showSlide(currentSlideIndex + 1);
  };

  const prevSlide = () => {
    showSlide(currentSlideIndex - 1);
  };

  // Click listeners for arrows
  if (btnPrevSlide && btnNextSlide) {
    btnPrevSlide.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
    btnNextSlide.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });
  }

  // Click listeners for dots
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const targetIdx = parseInt(e.target.getAttribute('data-index'));
      showSlide(targetIdx);
      resetAutoplay();
    });
  });

  // Autoplay functionality
  const startAutoplay = () => {
    autoplayInterval = setInterval(nextSlide, 5000); // changes slide every 5 seconds
  };

  const stopAutoplay = () => {
    clearInterval(autoplayInterval);
  };

  const resetAutoplay = () => {
    stopAutoplay();
    startAutoplay();
  };

  // Pause autoplay on mouse hover over slideshow
  const sliderContainer = document.getElementById('activities-slider');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoplay);
    sliderContainer.addEventListener('mouseleave', startAutoplay);
  }

  // Initialize slides
  showSlide(currentSlideIndex);
  startAutoplay();


  // --- 6. Contact Form → WhatsApp Checkout ---
  const orderForm     = document.getElementById('water-order-form');
  const submitBtn     = document.getElementById('btn-submit-order');
  const successToast  = document.getElementById('order-toast-success');

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name     = document.getElementById('form-name').value.trim();
      const phone    = document.getElementById('form-phone').value.trim();
      const location = document.getElementById('form-location').value.trim();
      const message  = document.getElementById('form-message').value.trim();

      if (!name || !phone || !message) {
        showToast('error', 'Please fill in Name, Phone, and Order Details before submitting.');
        return;
      }

      const formattedMsg = encodeURIComponent(
        `💧 *EDEN YUAN MINERAL WATER — ORDER REQUEST* 💧\n\n` +
        `👤 *Name:* ${name}\n` +
        `📞 *Phone:* ${phone}\n` +
        (location ? `📍 *Location / Depot:* ${location}\n` : '') +
        `\n📦 *Order Details:*\n${message}`
      );

      const waUrl = `https://wa.me/${waHotline}?text=${formattedMsg}`;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Preparing…';
      }

      if (successToast) successToast.classList.add('show');

      setTimeout(() => {
        orderForm.reset();
        window.open(waUrl, '_blank');
        setTimeout(() => {
          if (successToast) successToast.classList.remove('show');
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i> Send Order via WhatsApp';
          }
        }, 1200);
      }, 1800);
    });
  }

  // --- Helper: Toast ---
  function showToast(type, message) {
    let toast = document.getElementById('generic-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'generic-toast';
      toast.style.cssText = `
        position:fixed;bottom:30px;left:30px;background:#12221A;color:#fff;
        padding:16px 24px;border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,.15);
        display:flex;align-items:center;gap:10px;z-index:9999;
        transform:translateY(100px);opacity:0;transition:.4s cubic-bezier(.16,1,.3,1);
      `;
      document.body.appendChild(toast);
    }
    const icon = type === 'error' ? '⚠️' : '✅';
    toast.innerHTML = `<span style="font-size:1.2rem">${icon}</span><span>${message}</span>`;
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
    setTimeout(() => {
      toast.style.transform = 'translateY(100px)';
      toast.style.opacity = '0';
    }, 3000);
  }

});
