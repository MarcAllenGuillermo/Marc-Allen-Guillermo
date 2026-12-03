/**
 * Marc Allen Guillermo Portfolio - Interactive JavaScript
 * Handles terminal, Easter eggs, form submission, and dynamic content
 */

(function() {
  'use strict';

  // ============================================
  // Configuration
  // ============================================
  const CONFIG = {
    terminalShortcut: 'Alt+T',
    formspreeEndpoint: window.PORTFOLIO?.config?.formspree || 'https://formspree.io/f/your-form-id-here'
  };

  // ============================================
  // Content Population
  // ============================================
  function populateContent() {
    const data = window.PORTFOLIO;
    if (!data) {
      console.error('Portfolio data not loaded. Check src/data/portfolio.js');
      return;
    }

    // Hero Section
    document.getElementById('hero-name').textContent = data.name;
    document.getElementById('hero-title-text').textContent = data.professionalTitle;
    document.getElementById('hero-description').textContent = data.hero.subheadline;
    document.getElementById('hero-availability').textContent = data.hero.availability;
    document.getElementById('hero-annotation').textContent = data.hero.annotation;

    // About Section
    document.getElementById('about-biography').textContent = data.about.biography.split('.')[0] + '.';
    document.getElementById('about-biography-continued').textContent = data.about.biography.split('.').slice(1).join('.').trim();
    document.getElementById('about-fun-fact').textContent = data.about.funFact;

    // Education Section
    document.getElementById('education-institution').textContent = data.education.institution;
    document.getElementById('education-year').textContent = `Class of ${data.education.graduationYear}`;
    document.getElementById('education-degree').textContent = data.education.degree;
    document.getElementById('education-specialization').textContent = `Specialization: ${data.education.specialization}`;
    document.getElementById('education-distinction').textContent = data.education.distinction;

    // Footer
    document.getElementById('footer-name').textContent = data.name;
    document.getElementById('footer-title').textContent = data.professionalTitle;
    document.getElementById('footer-tagline').textContent = data.footer.tagline;
    document.getElementById('footer-year').textContent = new Date().getFullYear();

    // Populate Skills
    populateSkills(data.skills);

    // Populate Experience
    populateExperience(data.experience);

    // Populate Projects
    populateProjects(data.projects);

    // Populate Social Links
    populateSocialLinks(data.socialMedia);

    // Update Profile Image if available
    if (data.profileImage) {
      const imagePlaceholder = document.getElementById('hero-image');
      imagePlaceholder.innerHTML = `<img src="${data.profileImage}" alt="${data.name} profile photo" style="width: 100%; height: 100%; object-fit: cover;">`;
    }
  }

  function populateSkills(skills) {
    const skillMapping = {
      networking: 'skills-networking',
      itSupport: 'skills-it-support',
      development: 'skills-development',
      infrastructure: 'skills-infrastructure'
    };

    Object.entries(skillMapping).forEach(([key, elementId]) => {
      const element = document.getElementById(elementId);
      if (element && skills[key]) {
        element.innerHTML = skills[key]
          .map(skill => `<li>${skill}</li>`)
          .join('');
      }
    });
  }

  function populateExperience(experience) {
    const container = document.getElementById('experience-list');
    if (!container || !experience) return;

    container.innerHTML = experience.map(exp => `
      <div class="experience-card">
        <div class="experience-header">
          <div>
            <h3 class="experience-company">${exp.company}</h3>
            <p class="experience-role">${exp.role}</p>
          </div>
          <div>
            <p class="experience-duration">${exp.startDate} – ${exp.endDate}</p>
            <span class="experience-hours">${exp.hours}</span>
          </div>
        </div>
        <ul class="experience-responsibilities">
          ${exp.responsibilities.map(resp => `<li>${resp.description}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  }

  function populateProjects(projects) {
    const container = document.getElementById('projects-grid');
    if (!container || !projects) return;

    container.innerHTML = projects.map(project => `
      <div class="project-card">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
        </div>
        ${project.link ? `
          <a href="${project.link}" class="project-link" target="_blank" rel="noopener noreferrer">
            View Project →
          </a>
        ` : ''}
      </div>
    `).join('');
  }

  function populateSocialLinks(socialMedia) {
    const linkMapping = {
      linkedin: ['contact-linkedin', 'footer-linkedin'],
      github: ['contact-github', 'footer-github'],
      facebook: ['contact-facebook', 'footer-facebook']
    };

    Object.entries(linkMapping).forEach(([platform, elementIds]) => {
      const url = socialMedia[platform];
      if (!url) return;

      elementIds.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
          element.href = url;
        }
      });
    });

    // Email link
    const emailElement = document.getElementById('contact-email');
    if (emailElement && socialMedia.email) {
      emailElement.href = `mailto:${socialMedia.email}`;
    }
  }

  // ============================================
  // Navigation
  // ============================================
  function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (!navToggle || !navMenu) return;

    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('nav-menu--active');
    });

    // Close menu on link click
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('nav-menu--active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ============================================
  // Interactive Terminal
  // ============================================
  function initTerminal() {
    const terminal = document.getElementById('terminal');
    const terminalClose = document.getElementById('terminal-close');
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = terminal?.querySelector('.terminal-output');

    if (!terminal || !terminalInput || !terminalOutput) return;

    let isTerminalOpen = false;

    // Toggle terminal with keyboard shortcut (Alt+T)
    document.addEventListener('keydown', (e) => {
      if (e.altKey && (e.key === 't' || e.key === 'T')) {
        e.preventDefault();
        toggleTerminal();
      }
    });

    function toggleTerminal() {
      isTerminalOpen = !isTerminalOpen;
      terminal.hidden = !isTerminalOpen;
      if (isTerminalOpen) {
        terminalInput.focus();
      }
    }

    // Close button
    terminalClose.addEventListener('click', toggleTerminal);

    // Command handling
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const command = terminalInput.value.trim().toLowerCase();
        if (command) {
          processCommand(command, terminalOutput);
          terminalInput.value = '';
        }
      }
    });

    function processCommand(command, output) {
      const commands = {
        help: () => `
          <p>Available commands:</p>
          <p>  <code>help</code>     - Show this help message</p>
          <p>  <code>about</code>    - Learn about Allen</p>
          <p>  <code>skills</code>   - View technical skills</p>
          <p>  <code>projects</code> - See projects</p>
          <p>  <code>education</code> - View education</p>
          <p>  <code>contact</code>  - Get contact information</p>
          <p>  <code>clear</code>    - Clear terminal</p>
          <p>  <code>easter</code>   - Find a surprise</p>
        `,
        about: () => {
          const data = window.PORTFOLIO;
          return `<p>${data.about.biography.substring(0, 200)}...</p>`;
        },
        skills: () => {
          const data = window.PORTFOLIO;
          let skillsList = '';
          Object.entries(data.skills).forEach(([category, skills]) => {
            skillsList += `<p><strong>${category.charAt(0).toUpperCase() + category.slice(1)}:</strong> ${skills.join(', ')}</p>`;
          });
          return skillsList;
        },
        projects: () => {
          const data = window.PORTFOLIO;
          return data.projects.map(p => `<p>• <strong>${p.title}</strong> - ${p.description.substring(0, 80)}...</p>`).join('');
        },
        education: () => {
          const data = window.PORTFOLIO;
          return `<p>${data.education.degree}</p><p>${data.education.institution} (${data.education.graduationYear})</p><p>${data.education.distinction}</p>`;
        },
        contact: () => {
          const data = window.PORTFOLIO;
          return `<p>Email: ${data.email}</p><p>LinkedIn: ${data.socialMedia.linkedin}</p><p>GitHub: ${data.socialMedia.github}</p>`;
        },
        clear: () => {
          output.innerHTML = '';
          return null;
        },
        easter: () => {
          return `<p>🎉 You found the terminal Easter egg! There's also a secret button somewhere...</p>`;
        }
      };

      const handler = commands[command];
      const response = handler
        ? handler()
        : `<p>Command not found: '${command}'. Type <code>help</code> for available commands.</p><p class="terminal-hint">P.S. Even Allen gets this error sometimes. Debugging is 90% of the job.</p>`;

      if (response) {
        const responseElement = document.createElement('div');
        responseElement.innerHTML = response;
        output.appendChild(responseElement);
        terminal.scrollTop = terminal.scrollHeight;
      }
    }
  }

  // ============================================
  // Easter Eggs
  // ============================================
  function initEasterEggs() {
    const secretButton = document.getElementById('secret-button');
    const easterEggMessage = document.getElementById('easter-egg-message');
    const easterEggClose = document.getElementById('easter-egg-close');

    if (!secretButton || !easterEggMessage || !easterEggClose) return;

    // Secret button click
    secretButton.addEventListener('click', () => {
      easterEggMessage.hidden = false;
      secretButton.style.opacity = '0';
    });

    // Close Easter egg
    easterEggClose.addEventListener('click', () => {
      easterEggMessage.hidden = true;
    });

    // Close on outside click
    easterEggMessage.addEventListener('click', (e) => {
      if (e.target === easterEggMessage) {
        easterEggMessage.hidden = true;
      }
    });

    // Konami code Easter egg
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

    document.addEventListener('keydown', (e) => {
      konamiCode.push(e.key);
      if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
      }

      if (konamiCode.join(',') === konamiSequence.join(',')) {
        showKonamiEasterEgg();
        konamiCode = [];
      }
    });

    function showKonamiEasterEgg() {
      const message = document.createElement('div');
      message.style.cssText = `
        position: fixed;
        inset: 0;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        color: white;
        font-size: 2rem;
        font-weight: bold;
        animation: fadeIn 0.5s ease;
      `;
      message.innerHTML = '<p>🎮 Classic gamer detected! Allen approves.</p><p style="font-size: 1rem; margin-top: 1rem;">Click to close</p>';
      document.body.appendChild(message);

      message.addEventListener('click', () => {
        message.remove();
      });
    }
  }

  // ============================================
  // Contact Form
  // ============================================
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitButton = document.getElementById('form-submit');
    const statusElement = document.getElementById('form-status');

    if (!form || !submitButton || !statusElement) return;

    // Update form action with actual endpoint
    const data = window.PORTFOLIO;
    if (data?.config?.formspree) {
      form.action = data.config.formspree;
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Check for honeypot field (spam protection)
      const honeypot = form.querySelector('[name="_gotcha"]');
      if (honeypot && honeypot.value) {
        // Silent fail for bots
        return;
      }

      // Validate form
      const formData = new FormData(form);
      const name = formData.get('name')?.trim();
      const email = formData.get('email')?.trim();
      const message = formData.get('message')?.trim();

      if (!name || !email || !message) {
        showFormStatus('Please fill in all required fields.', 'error');
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFormStatus('Please enter a valid email address.', 'error');
        return;
      }

      // Submit form
      const btnText = submitButton.querySelector('.btn-text');
      const btnLoading = submitButton.querySelector('.btn-loading');

      btnText.style.display = 'none';
      btnLoading.style.display = 'block';
      submitButton.disabled = true;

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          showFormStatus('Thanks for reaching out! Allen will get back to you soon.', 'success');
          form.reset();
        } else {
          const errorData = await response.json();
          showFormStatus(errorData.errors?.[0]?.message || 'Something went wrong. Please try again or email directly.', 'error');
        }
      } catch (error) {
        showFormStatus('Network error. Please check your connection and try again.', 'error');
      } finally {
        btnText.style.display = 'block';
        btnLoading.style.display = 'none';
        submitButton.disabled = false;
      }
    });

    function showFormStatus(message, type) {
      statusElement.textContent = message;
      statusElement.className = `form-status form-status--${type}`;

      // Scroll to status message on mobile
      if (window.innerWidth < 768) {
        statusElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  // ============================================
  // Back to Top Button
  // ============================================
  function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    if (!backToTop) return;

    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.style.opacity = '1';
        backToTop.style.pointerEvents = 'auto';
      } else {
        backToTop.style.opacity = '0.5';
        backToTop.style.pointerEvents = 'none';
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // Lazy Loading Images
  // ============================================
  function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
      const images = document.querySelectorAll('img[loading="lazy"]');
      images.forEach(img => {
        img.src = img.dataset.src;
      });
    } else {
      // Fallback for browsers that don't support lazy loading
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
      document.body.appendChild(script);
    }
  }

  // ============================================
  // Smooth Scroll Enhancement
  // ============================================
  function initSmoothScroll() {
    // Add active state to navigation based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;

      sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    });
  }

  // ============================================
  // Reveal Animations (IntersectionObserver)
  // ============================================
  function initRevealAnimations() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe elements with .reveal class
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Observe grids with .reveal-grid class
    document.querySelectorAll('.reveal-grid').forEach(el => revealObserver.observe(el));
  }

  // ============================================
  // Loading Message (Playful)
  // ============================================
  function showLoadingMessage() {
    // This runs before the page is fully loaded
    console.log('%c👋 Hi there! Looking at the source code?', 'font-size: 16px; color: #526B91;');
    console.log('%cAllen built this portfolio himself. Pretty cool, right?', 'font-size: 12px; color: #77756F;');
  }

  // ============================================
  // Initialize Everything
  // ============================================
  function init() {
    showLoadingMessage();
    populateContent();
    initNavigation();
    initTerminal();
    initEasterEggs();
    initContactForm();
    initBackToTop();
    initLazyLoading();
    initSmoothScroll();
    initRevealAnimations();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();