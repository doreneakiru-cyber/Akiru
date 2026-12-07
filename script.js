document.addEventListener('DOMContentLoaded', () => {
  /* 1. Sticky Header Scroll Effect */
  const header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  /* 2. Mobile Navigation Toggle */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  /* 3. Live Mouse Parallax for the 7 Tech Crosses */
  const crosses = document.querySelectorAll('.parallax-cross');
  let mouseX = 0;
  let mouseY = 0;

  if (crosses.length > 0) {
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX - window.innerWidth / 2;
      mouseY = e.clientY - window.innerHeight / 2;
    });

    function animateCrossParallax() {
      crosses.forEach((cross) => {
        const speed = parseFloat(cross.dataset.speed) || 0.03;
        const offsetX = mouseX * speed;
        const offsetY = mouseY * speed;
        cross.style.marginLeft = `${offsetX}px`;
        cross.style.marginTop = `${offsetY}px`;
      });
      requestAnimationFrame(animateCrossParallax);
    }
    animateCrossParallax();
  }

  /* 4. Scroll Reveal Animation */
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* 5. Selected Work Category Filtering (Matches .work-card-item) */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card-item, .project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selected = btn.dataset.filter;
      workCards.forEach((card) => {
        if (selected === 'all' || card.dataset.category === selected) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* 6. Case Study Modal & Testimonial Screenshot Lightbox */
  const modal = document.getElementById('detailModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalStack = document.getElementById('modalStack');
  const modalDescription = document.getElementById('modalDescription');
  const modalImage = document.getElementById('modalImage');

  if (modal && modalCategory && modalTitle && modalStack && modalDescription && modalImage) {
    // Open project details
    document.querySelectorAll('.open-modal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalImage.style.display = 'none';
        modalStack.style.display = 'block';
        modalDescription.style.display = 'block';

        modalCategory.textContent = btn.dataset.category || 'Project';
        modalTitle.textContent = btn.dataset.title || 'Project Details';
        modalStack.textContent = `Tools & Stack: ${btn.dataset.stack || ''}`;
        modalDescription.textContent = btn.dataset.description || '';

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      });
    });

    // Open testimonial screenshot lightbox
    document.querySelectorAll('.screenshot-box').forEach((box) => {
      box.addEventListener('click', () => {
        const imgEl = box.querySelector('img');
        if (!imgEl) return;

        modalCategory.textContent = 'Verified Client Feedback';
        modalTitle.textContent = 'Client Screenshot Preview';
        modalStack.style.display = 'none';
        modalDescription.style.display = 'none';

        modalImage.src = imgEl.src;
        modalImage.style.display = 'block';

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      });
    });

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  /* 7. One-Click Copy Email Button */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const emailText = 'doreneakiru@gmail.com';
      const showCopied = () => {
        copyEmailBtn.textContent = 'Copied!';
        copyEmailBtn.classList.add('copied');
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy Email';
          copyEmailBtn.classList.remove('copied');
        }, 2500);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailText).then(showCopied).catch(showCopied);
      } else {
        showCopied();
      }
    });
  }

  /* 8. Contact Form Submission Feedback */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('name');
      const serviceSelect = document.getElementById('service');
      const name = nameInput ? nameInput.value.trim() : 'there';
      const service = serviceSelect ? serviceSelect.value : 'your project';

      formStatus.textContent = `Thank you, ${name}! Your inquiry regarding ${service} has been recorded. You can also reach me directly at doreneakiru@gmail.com.`;
      contactForm.reset();
    });
  }
});