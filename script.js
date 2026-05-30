/* =====================================================
   PORTAFOLIO ALICIA BOZA — SCRIPT.JS
   =====================================================

   ÍNDICE:
   1.  Loader / Pantalla de carga
   2.  Cursor personalizado
   3.  Navegación (scroll + móvil)
   4.  Animaciones de reveal al hacer scroll
   5.  Parallax en el Hero
   6.  Movimiento suave con el mouse
   7.  Filtros de la galería de proyectos
   8.  Modal de proyectos
   9.  Animación de barras de herramientas
   10. Formulario de contacto
   11. Inicialización

   *** PARA PERSONALIZAR PROYECTOS EN EL MODAL,
       edita el objeto PROYECTOS_DATA más abajo ***
===================================================== */

'use strict';

/* =====================================================
   DATOS DE PROYECTOS PARA EL MODAL
   *** EDITA AQUÍ LOS DATOS DE CADA PROYECTO ***
   Clave: número del data-proyecto en HTML
===================================================== */
const PROYECTOS_DATA = {
  1: {
    titulo: 'Paisajes Urbanos',
    categoria: 'Fotografía Digital',
    año: '2024',
    credito: 'Fotografía: Alicia Boza',
    descripcion: 'Serie fotográfica documental sobre arquitectura y vida urbana en Lima. Un recorrido visual por los contrastes de la ciudad: lo moderno y lo antiguo, lo público y lo íntimo.',
    // *** CAMBIA ESTA URL POR LA IMAGEN REAL: 'images/proyecto-01-modal.jpg' ***
    imagen: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85',
    detalles: 'Cámara: Sony A7III · Lentes: 35mm, 85mm · Edición: Lightroom & Photoshop'
  },
  2: {
    titulo: 'Retratos de Luz',
    categoria: 'Retrato',
    año: '2024',
    credito: 'Retrato — Estudio',
    descripcion: 'Exploración lumínica en retratos de estudio con iluminación natural filtrada. Cada imagen busca capturar la esencia del sujeto más allá de su apariencia.',
    // *** CAMBIA ESTA URL POR LA IMAGEN REAL: 'images/proyecto-02-modal.jpg' ***
    imagen: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85',
    detalles: 'Cámara: Canon EOS R5 · Luz natural difusa · Postproducción: Adobe Suite'
  },
  3: {
    titulo: 'Identidad Editorial',
    categoria: 'Diseño Gráfico',
    año: '2023',
    credito: 'Dirección de Arte: Alicia Boza',
    descripcion: 'Diseño integral de revista y sistema gráfico para publicación cultural independiente. Tipografía, color y layout pensados como una experiencia de lectura cohesiva.',
    imagen: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85',
    detalles: 'Software: InDesign, Illustrator, Photoshop · Formato: 21×28cm · 120 páginas'
  },
  4: {
    titulo: 'Documental Urbano',
    categoria: 'Audiovisual',
    año: '2023',
    credito: 'Dirección y edición: Alicia Boza',
    descripcion: 'Cortometraje documental que explora cultura y tradición en espacios públicos de Lima. Una mirada honesta sobre la identidad colectiva en tiempos de cambio.',
    imagen: 'https://images.unsplash.com/photo-1487887235947-a955ef187fea?w=1200&q=85',
    detalles: 'Cámara: Sony FX3 · Duración: 18 min · Edición: Premiere Pro · Color: DaVinci Resolve'
  },
  5: {
    titulo: 'Película 35mm',
    categoria: 'Fotografía Analógica',
    año: '2023',
    credito: 'Film photography',
    descripcion: 'Serie analógica capturada en película Kodak Portra 400. La textura orgánica del celuloide como parte deliberada de la narrativa visual.',
    imagen: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200&q=85',
    detalles: 'Cámara: Canon AE-1 · Película: Kodak Portra 400 · Revelado: C-41'
  },
  6: {
    titulo: 'Ilustración Conceptual',
    categoria: 'Ilustración',
    año: '2022',
    credito: 'Ilustración: Alicia Boza',
    descripcion: 'Serie de ilustraciones para publicación editorial independiente. Piezas que mezclan técnica digital e influencias del dibujo tradicional.',
    imagen: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=1200&q=85',
    detalles: 'Software: Illustrator, Procreate · Técnica: Mixta digital · Formato: vectorial'
  },
  7: {
    titulo: 'Corporativo Humano',
    categoria: 'Fotografía Corporativa',
    año: '2024',
    credito: 'Corporate photography',
    descripcion: 'Sesión fotográfica corporativa con un enfoque humano y contemporáneo que rompe con los estereotipos del retrato profesional tradicional.',
    imagen: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&q=85',
    detalles: 'Cámara: Nikon Z6II · Luz: Strobe + natural · Edición: Lightroom'
  },
  8: {
    titulo: 'Packaging Artesanal',
    categoria: 'Diseño de Empaque',
    año: '2023',
    credito: 'Diseño: Alicia Boza',
    descripcion: 'Diseño completo de empaque e identidad visual para marca de productos orgánicos. Sistema gráfico que comunica autenticidad y calidad artesanal.',
    imagen: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85',
    detalles: 'Software: Illustrator, Photoshop · Materiales: Papel kraft, tintas vegetales'
  },
  9: {
    titulo: 'Still Life Premium',
    categoria: 'Fotografía de Producto',
    año: '2024',
    credito: 'Product photography',
    descripcion: 'Fotografía de producto de alta gama para marca de accesorios. Composición artística donde cada pieza es tratada como objeto escultórico.',
    imagen: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=85',
    detalles: 'Cámara: Phase One · Estudio · Iluminación controlada · Postproducción: Photoshop'
  },
  10: {
    titulo: 'Post-producción',
    categoria: 'Edición',
    año: '2023',
    credito: 'Edición y color: Alicia Boza',
    descripcion: 'Edición y colorización de cortometraje de ficción independiente. El color como herramienta narrativa para amplificar la emoción de cada escena.',
    imagen: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=85',
    detalles: 'Software: Premiere Pro, DaVinci Resolve · Duración: 24 min · Formato: 4K DCI'
  }
};


/* =====================================================
   1. LOADER
===================================================== */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Esperar a que cargue la página y luego ocultar el loader
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Liberar el scroll después de que desaparezca el loader
      document.body.style.overflow = '';
    }, 1800); // Duración total del loader en ms
  });

  // Bloquear scroll durante la carga
  document.body.style.overflow = 'hidden';
}


/* =====================================================
   2. CURSOR PERSONALIZADO
===================================================== */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;

  // Solo en dispositivos con mouse (no táctil)
  if (!window.matchMedia('(hover: hover)').matches) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  // Posición exacta del cursor pequeño
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // El follower sigue con suavidad (interpolación)
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Estado hover: agrandar el cursor sobre elementos interactivos
  const hoverTargets = document.querySelectorAll('a, button, .proyecto-card, .filtro-btn, .area-item, .contacto-dato');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}


/* =====================================================
   3. NAVEGACIÓN
===================================================== */
function initNav() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!nav) return;

  // --- Cambiar estilo de nav al hacer scroll ---
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });

  // --- Menú móvil ---
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });

    // Cerrar al hacer clic en un link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
      });
    });
  }

  // --- Resaltar sección activa en el menú ---
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
}


/* =====================================================
   4. ANIMACIONES DE REVEAL AL HACER SCROLL
===================================================== */
function initReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');

          // También aplicar a .section-label hermano
          const label = entry.target.closest('section')?.querySelector('.section-label');
          if (label && !label.classList.contains('revealed')) {
            setTimeout(() => label.classList.add('revealed'), 100);
          }

          // Dejar de observar una vez revelado
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  elements.forEach(el => observer.observe(el));

  // También observar los section-label
  document.querySelectorAll('.section-label').forEach(label => {
    const labelObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            labelObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    labelObserver.observe(label);
  });
}


/* =====================================================
   5. PARALLAX EN EL HERO
===================================================== */
function initParallax() {
  const heroImages = document.querySelectorAll('[data-parallax]');
  const heroScroll = document.getElementById('hero-scroll');

  if (!heroImages.length) return;

  // Solo activar parallax en desktop
  if (window.innerWidth < 768) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.pageYOffset;

        // Mover imágenes del hero a diferentes velocidades
        heroImages.forEach(img => {
          const speed = parseFloat(img.dataset.parallax) || 0.2;
          const yPos = scrollY * speed;
          img.style.transform = `translateY(${yPos}px)`;
        });

        // Fade out del indicador de scroll
        if (heroScroll) {
          const opacity = Math.max(0, 1 - scrollY / 300);
          heroScroll.style.opacity = opacity;
        }

        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}


/* =====================================================
   6. MOVIMIENTO SUAVE DE IMÁGENES CON EL MOUSE (Hero)
===================================================== */
function initMouseMove() {
  const heroImages = document.getElementById('hero-images');
  const heroSection = document.querySelector('.hero');

  if (!heroImages || !heroSection) return;
  if (window.innerWidth < 768) return;

  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Posición del mouse relativa al centro (-1 a 1)
    const moveX = (e.clientX - rect.left - centerX) / centerX;
    const moveY = (e.clientY - rect.top - centerY) / centerY;

    // Mover imágenes individuales en direcciones distintas
    const imgMain = heroImages.querySelector('.hero-img--main');
    const imgSecondary = heroImages.querySelector('.hero-img--secondary');
    const imgAccent = heroImages.querySelector('.hero-img--accent');

    if (imgMain) {
      imgMain.style.transform = `translate(${moveX * -8}px, ${moveY * -5}px)`;
    }
    if (imgSecondary) {
      imgSecondary.style.transform = `translate(${moveX * 15}px, ${moveY * 10}px) rotate(-2deg)`;
    }
    if (imgAccent) {
      imgAccent.style.transform = `translate(${moveX * -20}px, ${moveY * -12}px) rotate(1.5deg)`;
    }
  }, { passive: true });

  // Resetear al salir
  heroSection.addEventListener('mouseleave', () => {
    const imgs = heroImages.querySelectorAll('.hero-img');
    imgs.forEach(img => {
      img.style.transition = 'transform 1s cubic-bezier(0.16,1,0.3,1)';
      img.style.transform = '';
    });
  });
}


/* =====================================================
   7. FILTROS DE LA GALERÍA
===================================================== */
function initFiltros() {
  const botonesFilter = document.querySelectorAll('.filtro-btn');
  const tarjetas = document.querySelectorAll('.proyecto-card');

  if (!botonesFilter.length || !tarjetas.length) return;

  botonesFilter.forEach(boton => {
    boton.addEventListener('click', () => {
      // Actualizar botón activo
      botonesFilter.forEach(b => b.classList.remove('active'));
      boton.classList.add('active');

      const filtro = boton.dataset.filter;

      // Filtrar tarjetas con animación
      tarjetas.forEach((tarjeta, index) => {
        const categoria = tarjeta.dataset.category;

        if (filtro === 'todos' || categoria === filtro) {
          // Mostrar con delay en cascada
          tarjeta.classList.remove('hidden');
          tarjeta.style.opacity = '0';
          tarjeta.style.transform = 'translateY(20px)';

          setTimeout(() => {
            tarjeta.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            tarjeta.style.opacity = '1';
            tarjeta.style.transform = 'translateY(0)';
          }, index * 60);

        } else {
          // Ocultar
          tarjeta.style.transition = 'opacity 0.3s ease';
          tarjeta.style.opacity = '0';
          setTimeout(() => {
            tarjeta.classList.add('hidden');
          }, 300);
        }
      });
    });
  });
}


/* =====================================================
   8. MODAL DE PROYECTOS
===================================================== */
function initModal() {
  const modal = document.getElementById('proyecto-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const backdrop = document.getElementById('modal-backdrop');

  if (!modal) return;

  // Abrir modal
  document.querySelectorAll('.proyecto-ver').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const proyectoId = btn.dataset.proyecto;
      const data = PROYECTOS_DATA[proyectoId];

      if (!data) return;

      // Inyectar contenido dinámico en el modal
      modalBody.innerHTML = `
        <img
          src="${data.imagen}"
          alt="${data.titulo}"
          loading="lazy"
        />
        <h2>${data.titulo}</h2>
        <p>${data.descripcion}</p>
        <div class="modal-meta">
          <div class="modal-meta-item">
            <span class="modal-meta-label">Categoría</span>
            <span class="modal-meta-value">${data.categoria}</span>
          </div>
          <div class="modal-meta-item">
            <span class="modal-meta-label">Año</span>
            <span class="modal-meta-value">${data.año}</span>
          </div>
          <div class="modal-meta-item">
            <span class="modal-meta-label">Créditos</span>
            <span class="modal-meta-value">${data.credito}</span>
          </div>
          <div class="modal-meta-item">
            <span class="modal-meta-label">Detalles técnicos</span>
            <span class="modal-meta-value">${data.detalles}</span>
          </div>
        </div>
      `;

      // Mostrar modal
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // También abrir al hacer clic en la tarjeta completa
  document.querySelectorAll('.proyecto-card').forEach(card => {
    card.addEventListener('click', () => {
      const btn = card.querySelector('.proyecto-ver');
      if (btn) btn.click();
    });
  });

  // Cerrar modal
  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (backdrop)   backdrop.addEventListener('click', closeModal);

  // Cerrar con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}


/* =====================================================
   9. ANIMACIÓN DE BARRAS DE HERRAMIENTAS
===================================================== */
function initHerramientas() {
  const barras = document.querySelectorAll('.herramienta-fill');
  if (!barras.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const barra = entry.target;
          const nivel = barra.dataset.level || 70;

          // Animar la barra al nivel indicado
          setTimeout(() => {
            barra.style.width = nivel + '%';
          }, 200);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  barras.forEach(barra => observer.observe(barra));
}


/* =====================================================
   10. FORMULARIO DE CONTACTO
===================================================== */
function initFormulario() {
  const form = document.getElementById('contacto-form');
  const successMsg = document.getElementById('form-success');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validación básica
    const nombre = form.querySelector('#nombre').value.trim();
    const email = form.querySelector('#email').value.trim();
    const mensaje = form.querySelector('#mensaje').value.trim();

    if (!nombre || !email || !mensaje) {
      // Resaltar campos vacíos
      [form.querySelector('#nombre'), form.querySelector('#email'), form.querySelector('#mensaje')].forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = '#D4654A';
          setTimeout(() => field.style.borderColor = '', 2000);
        }
      });
      return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      const emailField = form.querySelector('#email');
      emailField.style.borderColor = '#D4654A';
      setTimeout(() => emailField.style.borderColor = '', 2000);
      return;
    }

    // *** PARA ENVIAR EMAILS REALES:
    //     Opción 1: Usa Formspree — agrega action="https://formspree.io/f/TUCODIGO" al <form>
    //     Opción 2: Usa EmailJS — inicializa aquí y llama a emailjs.send()
    //     Opción 3: Tu propio backend
    // 
    //     Por ahora simula el envío exitoso: ***

    const submitBtn = form.querySelector('.form-submit');
    const originalText = submitBtn.querySelector('span:first-child').textContent;

    submitBtn.querySelector('span:first-child').textContent = 'Enviando...';
    submitBtn.disabled = true;

    // Simular delay de envío
    setTimeout(() => {
      form.reset();
      submitBtn.querySelector('span:first-child').textContent = originalText;
      submitBtn.disabled = false;

      if (successMsg) {
        successMsg.classList.add('visible');
        setTimeout(() => successMsg.classList.remove('visible'), 5000);
      }
    }, 1500);
  });

  // Quitar el borde de error al escribir
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.style.borderColor = '';
    });
  });
}


/* =====================================================
   11. EFECTO DE HOVER EN TARJETAS DE HERRAMIENTAS
===================================================== */
function initHerramientasHover() {
  const cards = document.querySelectorAll('.herramienta-card');
  if (!cards.length) return;

  // Colores de acento por herramienta
  const toolColors = {
    photoshop:    '#31A8FF',
    illustrator:  '#FF9A00',
    lightroom:    '#5AB0FF',
    premiere:     '#9999FF',
    aftereffects: '#9999FF',
    davinci:      '#E8C48E',
    figma:        '#F24E1E'
  };

  cards.forEach(card => {
    const toolName = card.dataset.tool;
    const color = toolColors[toolName] || 'var(--color-coral)';
    const icon = card.querySelector('.herramienta-icon');

    card.addEventListener('mouseenter', () => {
      if (icon) icon.style.color = color;
    });

    card.addEventListener('mouseleave', () => {
      if (icon) icon.style.color = '';
    });
  });
}


/* =====================================================
   UTILIDAD: Smooth scroll para links internos
===================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navHeight = document.getElementById('nav')?.offsetHeight || 80;
      const targetTop = target.offsetTop - navHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    });
  });
}


/* =====================================================
   INICIALIZACIÓN PRINCIPAL
   (Se ejecuta cuando el DOM está listo)
===================================================== */
document.addEventListener('DOMContentLoaded', () => {

  // Inicializar todos los módulos
  initLoader();
  initCursor();
  initNav();
  initReveal();
  initParallax();
  initMouseMove();
  initFiltros();
  initModal();
  initHerramientas();
  initHerramientasHover();
  initFormulario();
  initSmoothScroll();

  console.log('%c Alicia Boza — Portafolio ', 'background:#D4654A;color:#F2EDE4;padding:4px 12px;font-family:serif;font-size:14px;');
  console.log('%c Desarrollado con HTML + CSS + JS puro ', 'color:#1D3A3F;font-size:12px;');

});


/* =====================================================
   UTILIDAD: Detectar si el dispositivo es táctil
   (para deshabilitar efectos de mouse en móvil)
===================================================== */
if ('ontouchstart' in window) {
  document.documentElement.classList.add('touch-device');
}
