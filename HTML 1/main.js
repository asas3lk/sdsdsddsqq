document.addEventListener('DOMContentLoaded', () => {
  
  // Language Toggle Functionality
  const langToggleBtn = document.getElementById('lang-toggle');
  langToggleBtn.addEventListener('click', () => {
    const isArabic = document.documentElement.dir === 'rtl';
    const newLang = isArabic ? 'en' : 'ar';
    const newDir = isArabic ? 'ltr' : 'rtl';
    
    document.documentElement.lang = newLang;
    document.documentElement.dir = newDir;
    
    document.querySelectorAll('.arabic-text').forEach(el => el.classList.toggle('hidden'));
    document.querySelectorAll('.english-text').forEach(el => el.classList.toggle('hidden'));
  });
  
  // Phone Modal Functionality
  const phoneTrigger = document.getElementById('phone-number-trigger');
  const phoneModal = document.getElementById('phone-modal');
  
  if (phoneTrigger && phoneModal) {
    phoneTrigger.addEventListener('click', (event) => {
      event.stopPropagation();
      phoneModal.classList.toggle('hidden');
    });
    
    document.addEventListener('click', (event) => {
      if (!phoneModal.contains(event.target) && !phoneTrigger.contains(event.target)) {
        phoneModal.classList.add('hidden');
      }
    });
  }
  
  // Settings Panel Functionality
  const settingsBtn = document.getElementById('settings-button');
  const settingsPanel = document.getElementById('settings-panel');
  const primaryColorPicker = document.getElementById('primary-color-picker');
  const secondaryColorPicker = document.getElementById('secondary-color-picker');
  const root = document.documentElement;
  
  settingsBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    settingsPanel.classList.toggle('active');
  });
  
  document.addEventListener('click', (event) => {
    if (!settingsPanel.contains(event.target) && !settingsBtn.contains(event.target)) {
      settingsPanel.classList.remove('active');
    }
  });
  
  primaryColorPicker.addEventListener('input', (event) => {
    root.style.setProperty('--neon-blue', event.target.value);
  });
  
  secondaryColorPicker.addEventListener('input', (event) => {
    root.style.setProperty('--neon-pink', event.target.value);
  });
  
  
  // Intersection Observer for Animations
  const sections = document.querySelectorAll('.cv-section, .profile-photo, .header, .cv-layout');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  sections.forEach(section => {
    observer.observe(section);
  });
});