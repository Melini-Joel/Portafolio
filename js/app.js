document.addEventListener('DOMContentLoaded', () => {
  const topbar = document.querySelector('.topbar');
  const portfolioSection = document.querySelector('#portfolio');
  const viewpage = document.getElementById('viewpage');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalLink = document.getElementById('modal-link');
  const modalIframe = document.getElementById('modal-iframe');
  const closeBtn = document.querySelector('.modal-close');
  const prevBtn = document.querySelector('.modal-nav-btn.prev');
  const nextBtn = document.querySelector('.modal-nav-btn.next');
  
  const projects = [
    { title: 'Marlook', description: 'Plataforma de ventas de productos como ropa o accesorios.', url: '#', iframe: 'https://marlook.vercel.app/' },
    { title: 'To-do list', description: 'Plataforma de organización de eventos o actividades.', url: 'https://lista-de-tareas-liard.vercel.app/', iframe: 'https://lista-de-tareas-liard.vercel.app/' },
    { title: 'CalmSpace', description: 'Proyecto creado para relajar la mente en momentos dificiles y apoyarte con consejos.', url: '#', iframe: 'https://calm-space-dun.vercel.app/' }
  ];
  
  let currentProjectIndex = 0;
  let isAnimating = false;

  const onScroll = () => {
    if (window.scrollY > 90) {
      topbar.classList.add('sticky');
      document.body.classList.add('sticky-active');
    } else {
      topbar.classList.remove('sticky');
      document.body.classList.remove('sticky-active');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  document.querySelectorAll('nav a[href="#portfolio"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      portfolioSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('.portfolio-grid a').forEach((link, index) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      currentProjectIndex = index;
      openModal();
    });
  });

  function updateModalContent() {
    const project = projects[currentProjectIndex];
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalLink.href = project.url;
    modalIframe.src = project.iframe;
  }

  function openModal() {
    if (isAnimating) return;
    isAnimating = true;
    
    updateModalContent();
    viewpage.classList.add('active');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      isAnimating = false;
    }, 300);
  }

  function closeModal() {
    if (isAnimating) return;
    isAnimating = true;

    viewpage.classList.remove('active');
    document.body.style.overflow = '';
    
    setTimeout(() => {
      modalIframe.src = '';
      isAnimating = false;
    }, 300);
  }

  function nextProject() {
    if (isAnimating) return;
    currentProjectIndex = (currentProjectIndex + 1) % projects.length;
    updateModalContent();
  }

  function prevProject() {
    if (isAnimating) return;
    currentProjectIndex = (currentProjectIndex - 1 + projects.length) % projects.length;
    updateModalContent();
  }

  closeBtn.addEventListener('click', closeModal);
  
  viewpage.addEventListener('click', (e) => {
    if (e.target === viewpage) closeModal();
  });

  prevBtn.addEventListener('click', prevProject);
  nextBtn.addEventListener('click', nextProject);

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (!viewpage.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      prevProject();
    } else if (e.key === 'ArrowRight') {
      nextProject();
    }
  });
});
