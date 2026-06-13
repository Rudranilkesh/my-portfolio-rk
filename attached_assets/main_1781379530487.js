import { projects } from './projects.js';

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 0. SMOOTH SCROLLING (LENIS + GSAP INTEGRATION)
  // ==========================================================================
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Momentum scroll easing
    smoothWheel: true,
    smoothTouch: false
  });

  // Sync ScrollTrigger with Lenis scroll updates
  lenis.on('scroll', ScrollTrigger.update);

  // Use GSAP's ticker to drive Lenis requestAnimationFrame (RAF)
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  // Disable lag smoothing in GSAP to prevent visual jittering
  gsap.ticker.lagSmoothing(0);

  // ==========================================================================
  // 1. STATE MANAGEMENT
  // ==========================================================================
  let currentFilter = 'all';
  let currentViewMode = 'grid'; // 'grid' or 'list'

  // DOM Cache
  const projectsList = document.getElementById('projects-list');
  const btnToggleView = document.getElementById('btn-toggle-view');
  const filterButtons = document.querySelectorAll('.filter-bar .filter-btn');
  const cpuLoadVal = document.getElementById('cpu-load-val');
  const cpuBarFill = document.getElementById('cpu-bar-fill');
  const localTimeVal = document.getElementById('local-time-val');
  const btnThemeToggle = document.getElementById('btn-theme-toggle');
  
  // Modal DOM
  const btnSystemCheck = document.getElementById('btn-system-check');
  const diagnosticsModal = document.getElementById('diagnostics-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const modalReportTime = document.getElementById('modal-report-time');

  // Resume DOM
  const btnDownloadResume = document.getElementById('btn-download-resume');
  const skillsListLinks = document.querySelectorAll('#skills-list .skill-item a');

  // Contact Form DOM (REMOVED - Comm-Channel section cancelled)
  // const contactForm = document.getElementById('operator-contact-form');
  // const btnSubmitMessage = document.getElementById('btn-submit-message');
  // const formFeedback = document.getElementById('form-message-feedback');

  // ==========================================================================
  // 1.5 THEME TOGGLE FUNCTIONALITY
  // ==========================================================================
  // Initialize theme from localStorage or system preference
  function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
  }

  function setTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      btnThemeToggle.setAttribute('title', 'Switch to Light Mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      btnThemeToggle.setAttribute('title', 'Switch to Dark Mode');
      localStorage.setItem('theme', 'light');
    }
  }

  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  }

  btnThemeToggle.addEventListener('click', toggleTheme);

  // Initialize theme on page load
  initTheme();

  // ==========================================================================
  // 2. PROJECT RENDERING & INTERACTIONS (LIST #1 & BUTTON #1)
  // ==========================================================================
  function renderProjects(filter = 'all', viewMode = 'grid') {
    // Clear static or previous content
    projectsList.innerHTML = '';
    
    // Filter projects array
    const filtered = filter === 'all' 
      ? projects 
      : projects.filter(p => {
          return p.difficulty.toLowerCase() === filter.toLowerCase() || 
                 p.tags.some(tag => tag.toLowerCase() === filter.toLowerCase());
        });

    if (filtered.length === 0) {
      projectsList.innerHTML = `
        <div class="mono" style="padding: var(--space-6); text-align: center; border: var(--border-width) dashed var(--color-border); grid-column: 1 / -1; width: 100%;">
          [-] OPERATOR ERROR: NO RECORDS FOUND FOR QUERY "${filter.toUpperCase()}"
        </div>`;
      return;
    }

    filtered.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'card project-card';
      card.setAttribute('role', 'listitem');
      
      const difficultyClass = `diff-${p.difficulty.toLowerCase()}`;
      
      card.innerHTML = `
        <span class="badge project-difficulty ${difficultyClass}">${p.difficulty}</span>
        <h3>${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        ${viewMode === 'grid' ? `
          <div class="project-tags" style="display: flex; flex-wrap: wrap; gap: 4px;">
            ${p.tags.map(t => `<span class="badge" style="font-size: 10px; background: var(--color-white);">${t}</span>`).join('')}
          </div>
        ` : ''}
        <div class="project-links">
          <!-- Total 10 links for 5 projects -->
          <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" id="p-live-${idx}">Live Link</a>
          <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" id="p-code-${idx}">Source Code</a>
        </div>
      `;
      
      projectsList.appendChild(card);
    });

    // GSAP Entrance Stagger for newly rendered items
    gsap.fromTo(projectsList.children, 
      { opacity: 0, y: 15, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.35, stagger: 0.05, ease: "power2.out" }
    );
  }

  // Set filter active state and re-render
  function setFilter(filterValue) {
    currentFilter = filterValue.toLowerCase();
    
    // Sync Filter Buttons
    filterButtons.forEach(btn => {
      const btnDiff = btn.getAttribute('data-difficulty').toLowerCase();
      if (btnDiff === currentFilter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    renderProjects(currentFilter, currentViewMode);
  }

  // Bind project difficulty filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const difficulty = btn.getAttribute('data-difficulty');
      setFilter(difficulty);
    });
  });

  // Bind view layout toggle (Grid / List)
  btnToggleView.addEventListener('click', () => {
    if (currentViewMode === 'grid') {
      currentViewMode = 'list';
      btnToggleView.textContent = 'Grid View';
      projectsList.classList.add('list-mode');
    } else {
      currentViewMode = 'grid';
      btnToggleView.textContent = 'List View';
      projectsList.classList.remove('list-mode');
    }
    renderProjects(currentFilter, currentViewMode);
  });

  // ==========================================================================
  // 3. SKILLS MATRIX FILTER INTEGRATION (LIST #3)
  // =========================================================================
  skillsListLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const text = link.textContent.trim();
      
      // Determine appropriate filter tag
      let filterTag = 'all';
      if (text.includes('JavaScript')) filterTag = 'JavaScript';
      else if (text.includes('TypeScript')) filterTag = 'TypeScript';
      else if (text.includes('Node.js')) filterTag = 'JavaScript';
      else if (text.includes('Express.js')) filterTag = 'JavaScript';
      else if (text.includes('Backend')) filterTag = 'hard';
      else if (text.includes('APIs') || text.includes('API')) filterTag = 'hard';
      else if (text.includes('System Design')) filterTag = 'medium';
      else if (text.includes('DevOps')) filterTag = 'hard';
      else if (text.includes('MCT Servers')) filterTag = 'hard';
      else if (text.includes('Generative AI')) filterTag = 'creative';
      else if (text.includes('GCEP')) filterTag = 'creative';
      else if (text.includes('3D Web')) filterTag = 'creative';
      else if (text.includes('Git')) filterTag = 'easy';
      else if (text.includes('Responsive')) filterTag = 'Responsive';
      else if (text.includes('Architecture')) filterTag = 'hard';
      else if (text.includes('Database')) filterTag = 'hard';

      // Scroll smoothly to projects section
      const projectsSection = document.getElementById('projects');
      projectsSection.scrollIntoView({ behavior: 'smooth' });

      // Apply filter
      setTimeout(() => {
        setFilter(filterTag);
      }, 400);
    });
  });

  // ==========================================================================
  // 4. SIDEBAR DIAGNOSTICS & STATUS WIDGETS
  // ==========================================================================
  // Real-Time Clock
  function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
      hour12: true, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
    localTimeVal.textContent = timeString;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // Simulated CPU load fluctuation (makes dashboard feel alive)
  function fluctuateCPU() {
    const load = Math.floor(Math.random() * (22 - 7 + 1)) + 7; // Fluctuate between 7% and 22%
    cpuLoadVal.textContent = `${load}%`;
    cpuBarFill.style.width = `${load}%`;
  }
  setInterval(fluctuateCPU, 3000);

  // ==========================================================================
  // 5. ACCESSIBLE DIAGNOSTICS MODAL (BUTTON #2)
  // ==========================================================================
  let lastActiveElement = null;

  function openDiagnosticsModal() {
    lastActiveElement = document.activeElement;
    
    // Set current date in modal
    const now = new Date();
    modalReportTime.textContent = now.toISOString().slice(0, 19).replace('T', ' ');

    diagnosticsModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Focus close button for screen readers & keyboard navigation
    btnCloseModal.focus();

    // Trap keyboard focus in modal
    diagnosticsModal.addEventListener('keydown', trapFocus);
  }

  function closeDiagnosticsModal() {
    diagnosticsModal.classList.remove('active');
    document.body.style.overflow = '';
    
    diagnosticsModal.removeEventListener('keydown', trapFocus);

    // Return focus to triggering button
    if (lastActiveElement) {
      lastActiveElement.focus();
    }
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;

    const focusable = diagnosticsModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) { // Shift + Tab
      if (document.activeElement === first) {
        last.focus();
        e.preventDefault();
      }
    } else { // Tab
      if (document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  }

  btnSystemCheck.addEventListener('click', openDiagnosticsModal);
  btnCloseModal.addEventListener('click', closeDiagnosticsModal);

  // Close modal when clicking outside contents
  diagnosticsModal.addEventListener('click', (e) => {
    if (e.target === diagnosticsModal) {
      closeDiagnosticsModal();
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && diagnosticsModal.classList.contains('active')) {
      closeDiagnosticsModal();
    }
  });

  // ==========================================================================
  // 6. RESUME PDF DOWNLOAD (BUTTON #3)
  // ==========================================================================
  btnDownloadResume.addEventListener('click', () => {
    window.open('assets/images/Rudranil_resume.pdf', '_blank');
  });

  // ==========================================================================
  // 7. INTERACTIVE CONTACT FORM SUBMISSION (REMOVED - Comm-Channel section cancelled)
  // ==========================================================================
  // Contact form submission handler removed

  // ==========================================================================
  // 8. GSAP ANIMATIONS & KINETIC HOVERS
  // ==========================================================================
  
  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  // Entrance Load Animations
  function initEntranceAnimations() {
    const tl = gsap.timeline();

    // Fade in main header
    tl.from('header', {
      y: -50,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out'
    });

    // Stagger slide-in for left sidebar panels
    tl.from('aside .panel', {
      x: -60,
      opacity: 0,
      duration: 0.5,
      stagger: 0.12,
      ease: 'power2.out'
    }, '-=0.3');

    // Stagger slide-in for main content elements
    tl.from('main > *', {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power2.out'
    }, '-=0.4');
  }

  // Scroll Reveal Animations for sections as they come into viewport
  function initScrollReveals() {
    // Reveal project panel header and container
    gsap.from('#projects .section-header, #projects .filter-bar', {
      scrollTrigger: {
        trigger: '#projects',
        start: 'top 85%'
      },
      opacity: 0,
      y: 30,
      duration: 0.5,
      ease: 'power2.out'
    });

    // Reveal resume components
    gsap.from('#resume .section-header, #resume .resume-summary', {
      scrollTrigger: {
        trigger: '#resume',
        start: 'top 85%'
      },
      opacity: 0,
      y: 30,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out'
    });

    gsap.from('#timeline-list .timeline-item', {
      scrollTrigger: {
        trigger: '#timeline-list',
        start: 'top 80%'
      },
      opacity: 0,
      x: -30,
      duration: 0.5,
      stagger: 0.15,
      ease: 'power2.out'
    });

    // Reveal contact panel
    gsap.from('#contact', {
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 90%'
      },
      opacity: 0,
      y: 40,
      duration: 0.6,
      ease: 'power2.out'
    });
  }

  // ==========================================================================
  // SKILLS MATRIX ANIMATED COLORS & EFFECTS
  // ==========================================================================
  function initSkillsMatrixAnimations() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    // Define color RGB values for each category (for box-shadow effects)
    const categoryRGB = {
      frontend: '59, 130, 246',    // Blue
      backend: '168, 85, 247',     // Purple
      devops: '249, 115, 22',      // Orange
      creative: '236, 72, 153',    // Pink
      system: '6, 182, 212'        // Cyan
    };

    // Entrance stagger animation - show cards immediately
    gsap.set(skillItems, { opacity: 1, scale: 1, y: 0 });
    
    gsap.from(skillItems, {
      opacity: 0,
      scale: 0.85,
      y: 25,
      duration: 0.6,
      stagger: {
        amount: 0.8,
        from: 'start',
        grid: [5, 4]
      },
      ease: 'back.out(1.4)',
      delay: 0.2
    });

    // Hover animations for each skill item
    skillItems.forEach((item) => {
      const category = item.getAttribute('data-category');
      const rgbValues = categoryRGB[category];
      let hoverTimeline = null;

      // Mouse enter
      item.addEventListener('mouseenter', () => {
        if (hoverTimeline) hoverTimeline.kill();
        
        hoverTimeline = gsap.timeline();
        hoverTimeline.to(item, {
          scale: 1.08,
          duration: 0.35,
          ease: 'power3.out'
        }, 0);

        gsap.to(item.querySelector('a'), {
          duration: 0.35,
          ease: 'power3.out'
        }, 0);
      });

      // Mouse leave
      item.addEventListener('mouseleave', () => {
        if (hoverTimeline) hoverTimeline.kill();
        
        hoverTimeline = gsap.timeline();
        hoverTimeline.to(item, {
          scale: 1,
          duration: 0.5,
          ease: 'elastic.out(1.2, 0.6)'
        });
      });

      // Click animation - smooth ripple
      item.addEventListener('click', (e) => {
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '0';
        
        const rect = item.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.borderRadius = '50%';
        ripple.style.background = `radial-gradient(circle, rgba(${rgbValues}, 0.5) 0%, transparent 70%)`;
        
        item.appendChild(ripple);

        gsap.to(ripple, {
          scale: 2.5,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          onComplete: () => ripple.remove()
        });
      });

      // Smooth parallax scroll effect
      gsap.to(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top center+=100',
          end: 'bottom center-=100',
          scrub: 0.6,
          markers: false
        },
        y: -12,
        rotation: 0.5,
        ease: 'none'
      });
    });

    // Gentle floating animation for idle state
    skillItems.forEach((item, index) => {
      gsap.to(item, {
        y: Math.sin(index) * 3,
        repeat: -1,
        yoyo: true,
        duration: 4 + index * 0.3,
        ease: 'sine.inOut',
        delay: index * 0.05
      });
    });
  }

  // Kinetic Typography on Hero Name Header
  function initHeroKineticHover() {
    const heroTitle = document.getElementById('hero-title');
    const text = heroTitle.textContent.trim();
    heroTitle.innerHTML = '';

    // Split text into letters wrapped in spans
    [...text].forEach(char => {
      const span = document.createElement('span');
      span.className = 'letter';
      span.textContent = char === ' ' ? '\u00A0' : char; // Non-breaking space
      heroTitle.appendChild(span);
    });

    const letters = heroTitle.querySelectorAll('.letter');

    // Attach mouseenter/mouseleave animations for physical kinetic feedback
    letters.forEach(letter => {
      letter.addEventListener('mouseenter', () => {
        gsap.to(letter, {
          y: -10,
          scale: 1.15,
          skewX: -15,
          color: 'var(--color-text-secondary)',
          duration: 0.2,
          ease: 'power2.out'
        });
      });

      letter.addEventListener('mouseleave', () => {
        gsap.to(letter, {
          y: 0,
          scale: 1,
          skewX: 0,
          color: 'var(--color-text-primary)',
          duration: 0.35,
          ease: 'elastic.out(1, 0.4)'
        });
      });
    });
  }

  // Initialize
  initEntranceAnimations();
  initScrollReveals();
  initSkillsMatrixAnimations();
  initHeroKineticHover();
  
  // Render initial projects list (grid mode, all projects)
  renderProjects(currentFilter, currentViewMode);
});
