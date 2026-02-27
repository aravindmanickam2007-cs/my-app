let currentLang = localStorage.getItem('language') || 'en';

function initLanguage() {
  currentLang = localStorage.getItem('language') || 'en';
  updateLanguageSwitcher();
  applyTranslations();
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'ta' : 'en';
  localStorage.setItem('language', currentLang);
  updateLanguageSwitcher();
  applyTranslations();
  document.dispatchEvent(new CustomEvent('languageChanged'));
}

function updateLanguageSwitcher() {
  const switcher = document.getElementById('langSwitch');
  if (switcher) {
    switcher.textContent = currentLang === 'en' ? 'தமிழ்' : 'English';
    switcher.setAttribute('aria-label', currentLang === 'en' ? 'Switch to Tamil' : 'Switch to English');
  }
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = getTranslation(key);
    if (translation) {
      el.textContent = translation;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const translation = getTranslation(key);
    if (translation) {
      el.placeholder = translation;
    }
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    const translation = getTranslation(key);
    if (translation) {
      el.title = translation;
    }
  });
}

function getTranslation(key) {
  const lang = currentLang;
  const keys = key.split('.');
  let value = appData.translations;
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value?.[lang] || value?.en || key;
}

function translateDisease(id) {
  const diseases = appData.translations.diseases;
  const disease = diseases[id];
  if (!disease) return id;
  return currentLang === 'ta' ? disease.ta : disease.en;
}

function translateHerb(key) {
  const herb = appData.herbs[key];
  if (!herb) return key;
  return currentLang === 'ta' ? herb.name.ta : herb.name.en;
}

function getLang() {
  return currentLang;
}

function getDiseaseIcon(diseaseId) {
  const disease = appData.diseases.find(d => d.id === diseaseId);
  return disease?.icon || '🏥';
}

function getDiseaseName(diseaseId) {
  const diseases = appData.translations.diseases;
  const disease = diseases[diseaseId];
  if (!disease) return diseaseId;
  return currentLang === 'ta' ? disease.ta : disease.en;
}

function getDiseaseData(diseaseId) {
  return appData.diseases.find(d => d.id === diseaseId);
}

function getHerbData(herbKey) {
  return appData.herbs[herbKey];
}

function getWarning(type) {
  return appData.warnings[type]?.[currentLang] || appData.warnings[type]?.en || '';
}

function getHospitals() {
  return appData.hospitals.map(h => ({
    name: h.name[currentLang] || h.name.en,
    type: h.type,
    phone: h.phone,
    services: h.services[currentLang] || h.services.en
  }));
}

function getDisclaimers() {
  return {
    general: appData.warnings.general[currentLang] || appData.warnings.general.en,
    serious: appData.warnings.serious[currentLang] || appData.warnings.serious.en,
    disclaimer: appData.warnings.disclaimer[currentLang] || appData.warnings.disclaimer.en
  };
}

function getWhenToSeeDoctor() {
  const list = appData.translations.about.whenToSeeDoctorList[currentLang] || appData.translations.about.whenToSeeDoctorList.en;
  return list;
}

document.addEventListener('DOMContentLoaded', initLanguage);

function filterDiseases() {
  const searchInput = document.getElementById('diseaseSearch');
  const diseaseGrid = document.querySelector('.disease-grid');
  if (!searchInput || !diseaseGrid) return;

  const searchTerm = searchInput.value.toLowerCase().trim();
  const diseaseCards = diseaseGrid.querySelectorAll('.disease-card');

  diseaseCards.forEach(card => {
    const diseaseName = card.querySelector('.disease-name');
    if (!diseaseName) return;

    const nameText = diseaseName.textContent.toLowerCase();
    if (searchTerm === '' || nameText.includes(searchTerm)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

function handleSearch() {
  filterDiseases();
}

function insertChar(char) {
  const searchInput = document.getElementById('diseaseSearch');
  if (searchInput) {
    searchInput.value += char;
    filterDiseases();
    searchInput.focus();
  }
}

function backspaceChar() {
  const searchInput = document.getElementById('diseaseSearch');
  if (searchInput) {
    searchInput.value = searchInput.value.slice(0, -1);
    filterDiseases();
    searchInput.focus();
  }
}

function clearSearch() {
  const searchInput = document.getElementById('diseaseSearch');
  if (searchInput) {
    searchInput.value = '';
    filterDiseases();
    searchInput.focus();
  }
}

function toggleTamilKeyboard() {
  const keyboard = document.getElementById('tamilKeyboard');
  if (keyboard) {
    keyboard.style.display = currentLang === 'ta' ? 'grid' : 'none';
  }
}

document.addEventListener('languageChanged', function() {
  const searchInput = document.getElementById('diseaseSearch');
  if (searchInput) {
    searchInput.value = '';
  }
  filterDiseases();
  toggleTamilKeyboard();
});

document.addEventListener('DOMContentLoaded', function() {
  initLanguage();
  toggleTamilKeyboard();

  const searchInput = document.getElementById('diseaseSearch');
  if (searchInput) {
    searchInput.addEventListener('input', filterDiseases);
  }
});
