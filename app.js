(() => {
  'use strict';

  // 1. Menú móvil accesible
  const menuToggle = document.getElementById('menu-toggle');
  const navMobile = document.getElementById('nav-mobile');

  if (menuToggle && navMobile) {
    const closeMenu = () => {
      navMobile.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const open = navMobile.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });

    navMobile.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // 2. Pestañas accesibles de los 7 dashboards (clic + teclado)
  const tabs = Array.from(document.querySelectorAll('.dash-tab'));
  const panels = Array.from(document.querySelectorAll('.dash-panel'));

  function activateTab(tab, focusTab = false) {
    const targetId = 'dash-' + tab.dataset.dash;
    tabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });
    if (focusTab) tab.focus();
  }

  tabs.forEach((tab, idx) => {
    tab.setAttribute('tabindex', idx === 0 ? '0' : '-1');
    tab.addEventListener('click', () => activateTab(tab, false));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        activateTab(tabs[(idx + 1) % tabs.length], true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        activateTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        activateTab(tabs[0], true);
      } else if (e.key === 'End') {
        e.preventDefault();
        activateTab(tabs[tabs.length - 1], true);
      }
    });
  });

  // 3. Botones de selección rápida de servicio -> formulario + socio afín
  const serviceSelect = document.getElementById('service-select');
  const partnerSelect = document.getElementById('partner-select');
  const contactSection = document.getElementById('contacto');

  document.querySelectorAll('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-select-service');
      if (serviceSelect && serviceName) {
        serviceSelect.value = serviceName;
      }
      if (partnerSelect && serviceName) {
        const isTributario =
          serviceName.includes('Impuestos') || serviceName.includes('Mensual');
        partnerSelect.value = isTributario ? '51940570342' : '51947249357';
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 4. Formulario de contacto directo por WhatsApp o Correo (100% gratis)
  const contactForm = document.getElementById('contact-form');
  const emailBtn = document.getElementById('email-btn');
  const formOk = document.getElementById('form-ok');

  function getFormData() {
    return {
      name: (document.getElementById('client-name')?.value || '').trim() || 'Cliente',
      biz: (document.getElementById('client-biz')?.value || '').trim() || 'No indicado',
      service: serviceSelect?.value || 'Información general de planes',
      phone: partnerSelect?.value || '51947249357',
      msg: (document.getElementById('client-msg')?.value || '').trim() || 'Solicito información.'
    };
  }

  function showFeedback() {
    if (formOk) formOk.classList.add('is-visible');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = getFormData();
      const text = encodeURIComponent(
        `Hola, soy ${d.name} (rubro: ${d.biz}). Quisiera solicitar información sobre: ${d.service}. Detalle: ${d.msg}`
      );
      window.open(`https://wa.me/${d.phone}?text=${text}`, '_blank', 'noopener,noreferrer');
      showFeedback();
    });
  }

  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      if (contactForm && !contactForm.reportValidity()) return;
      const d = getFormData();
      const email =
        d.phone === '51940570342' ? 'pierodc06@gmail.com' : 'joelrojassalas701@gmail.com';
      const subject = encodeURIComponent(`Consulta web — ${d.service}`);
      const body = encodeURIComponent(
        `Hola,\n\nSoy ${d.name} (rubro: ${d.biz}).\nMe interesa solicitar información sobre: ${d.service}.\n\nDetalle:\n${d.msg}`
      );
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      showFeedback();
    });
  }

  // 5. Botón flotante rápido de WhatsApp
  const waFab = document.getElementById('wa-fab');
  const waPopover = document.getElementById('wa-popover');

  if (waFab && waPopover) {
    const closeWa = () => {
      waPopover.classList.remove('is-open');
      waFab.setAttribute('aria-expanded', 'false');
    };

    waFab.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = waPopover.classList.toggle('is-open');
      waFab.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (!waPopover.contains(e.target) && e.target !== waFab) {
        closeWa();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeWa();
    });
  }
})();
