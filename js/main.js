// ========================================
// BEFANY DENTAL - MAIN JAVASCRIPT
// ========================================

// ========================================
// 1. MOBILE MENU TOGGLE
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');

      // Toggle icon
      if (navMenu.classList.contains('active')) {
        navToggle.textContent = '✕';
      } else {
        navToggle.textContent = '☰';
      }
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.textContent = '☰';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.textContent = '☰';
      }
    });
  }
});

// ========================================
// 2. FAQ ACCORDION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all FAQ items (optional - remove if you want multiple open)
      // document.querySelectorAll('.faq-item').forEach(item => {
      //   item.classList.remove('active');
      // });

      // Toggle current item
      if (isActive) {
        faqItem.classList.remove('active');
      } else {
        faqItem.classList.add('active');
      }
    });
  });
});

// ========================================
// 3. INFO BAR (AKTUALITY) - KRITICKÉ!
// ========================================

async function loadInfoBar() {
  try {
    const response = await fetch('data/aktuality.json');

    if (!response.ok) {
      console.log('Aktuality nenalezeny, info bar zůstane skrytý');
      return;
    }

    const data = await response.json();
    const infoBar = document.getElementById('infoBar');
    const infoBarText = document.getElementById('infoBarText');

    if (!data.active || !infoBar || !infoBarText) {
      return;
    }

    // Nastavit text a typ
    infoBarText.textContent = data.message;

    // Odstranit všechny type třídy
    infoBar.classList.remove('type-info', 'type-alert', 'type-warning', 'type-success');

    // Přidat správnou type třídu
    infoBar.classList.add(`type-${data.type}`);

    // Zobrazit info bar
    infoBar.classList.add('active');

    // Změnit emoji podle typu
    const icon = infoBar.querySelector('.info-bar__icon');
    const icons = {
      'info': 'ℹ️',
      'alert': '🚨',
      'warning': '⚠️',
      'success': '✅'
    };
    if (icon) {
      icon.textContent = icons[data.type] || 'ℹ️';
    }

  } catch (error) {
    console.log('Info bar loading error:', error);
  }
}

// Načíst info bar při načtení stránky
document.addEventListener('DOMContentLoaded', loadInfoBar);

// ========================================
// 4. KONTAKTNÍ FORMULÁŘ
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Získat data z formuláře
      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
      };

      // Validace
      if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        alert('Prosím vyplňte všechna povinná pole (označená *).');
        return;
      }

      // Email validace
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        alert('Prosím zadejte platnou emailovou adresu.');
        return;
      }

      // Sestavit tělo emailu
      const emailBody = `
Jméno: ${formData.name}
Email: ${formData.email}
Telefon: ${formData.phone || 'Neuvedeno'}

Předmět: ${formData.subject}

Zpráva:
${formData.message}
      `.trim();

      // Otevřít email klienta (fallback řešení)
      const mailtoLink = `mailto:ordinace@befany.cz?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(emailBody)}`;
      window.location.href = mailtoLink;

      // POZNÁMKA: Pro plně funkční formulář byste potřebovali backend (PHP, Node.js, apod.)
      // nebo službu jako Formspree, Netlify Forms, EmailJS, atd.

      // Zobrazit potvrzení
      alert('Děkujeme za vaši zprávu! Váš emailový klient by se měl otevřít. Pokud ne, pošlete prosím email přímo na ordinace@befany.cz.');

      // Reset formuláře
      contactForm.reset();
    });
  }
});

// ========================================
// 5. SMOOTH SCROLL PRO ANCHOR LINKS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      // Ignorovat prázdné nebo jen "#"
      if (!href || href === '#') {
        return;
      }

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        const headerOffset = 80; // Výška sticky header
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});

// ========================================
// 6. LAZY LOADING PRO OBRÁZKY (Performance)
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('img[loading="lazy"]');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
});

// ========================================
// 7. UTILITY FUNKCE
// ========================================

// Debounce funkce pro optimalizaci event listeners
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Kontrola, zda je element ve viewportu
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// ========================================
// 8. ANALYTICS / TRACKING (Připraveno pro budoucnost)
// ========================================

// Zde můžete přidat Google Analytics, Facebook Pixel, atd.
// Příklad:
/*
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'GA_MEASUREMENT_ID');
*/

// ========================================
// CONSOLE LOG PRO DEBUG (Odstranit v produkci)
// ========================================

console.log('✅ Befany Dental - JavaScript loaded');
console.log('📱 Mobile menu, FAQ accordion, Info bar, Forms ready');
