const searchResultsManager = {
  recentSearches: [],
  maxRecentSearches: 5,

  init() {
    this.loadRecentSearches();
    this.processQuery();
    this.initLanguage();
  },

  loadRecentSearches() {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      this.recentSearches = JSON.parse(saved);
    }
  },

  saveRecentSearch(query) {
    const normalizedQuery = query.toLowerCase().trim();
    
    if (!this.recentSearches.includes(normalizedQuery)) {
      this.recentSearches.unshift(normalizedQuery);
      if (this.recentSearches.length > this.maxRecentSearches) {
        this.recentSearches.pop();
      }
      localStorage.setItem('recentSearches', JSON.stringify(this.recentSearches));
    }
  },

  getRecentSearches() {
    return this.recentSearches;
  },

  processQuery() {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('disease');

    if (!query) {
      this.showError('empty');
      return;
    }

    this.saveRecentSearch(query);

    setTimeout(() => {
      const result = this.searchDisease(query);
      this.displayResults(result, query);
    }, 800);
  },

  searchDisease(query) {
    const normalizedQuery = query.toLowerCase().trim();
    
    const exactMatch = diseaseDatabase.find(d => 
      d.name.toLowerCase() === normalizedQuery
    );
    
    if (exactMatch) {
      return { found: true, disease: exactMatch };
    }
    
    const partialMatch = diseaseDatabase.find(d => 
      d.name.toLowerCase().includes(normalizedQuery) ||
      d.sanskritName.toLowerCase().includes(normalizedQuery)
    );
    
    if (partialMatch) {
      return { found: true, disease: partialMatch };
    }
    
    return { found: false };
  },

  initLanguage() {
    const lang = localStorage.getItem('language') || 'en';
    currentLang = lang;
    applyTranslations();
    this.updateLoadingText();
  },

  updateLoadingText() {
    const loadingText = document.getElementById('loadingText');
    if (loadingText) {
      loadingText.textContent = currentLang === 'ta' ? 'உங்கள் கேள்வியை பகுப்பாய்வு செய்கிறோம்...' : 'Searching...';
    }
  },

  showError(type) {
    const loading = document.getElementById('loadingSpinner');
    const results = document.getElementById('searchResults');
    
    loading.style.display = 'none';
    results.style.display = 'block';

    const errorMessages = {
      empty: {
        en: 'Please enter a search query',
        ta: 'தயவுசெய்து தேடல் வினையை உள்ளிடவும்'
      },
      not_found: {
        en: 'No results found for your search',
        ta: 'உங்கள் தேடலுக்கு முடிவுகள் கிடைக்கவில்லை'
      }
    };

    const message = errorMessages[type] || errorMessages.not_found;

    results.innerHTML = `
      <div class="not-found-card">
        <div class="icon">🔍</div>
        <h2>${currentLang === 'ta' ? 'முடிவுகள் கிடைக்கவில்லை' : 'No Results Found'}</h2>
        <p>${message[currentLang]}</p>
        <a href="index.html" class="btn btn-primary">${currentLang === 'ta' ? 'முகப்பு பக்கத்திற்கு செல்லவும்' : 'Go to Home'}</a>
      </div>
    `;
  },

  displayResults(result, query) {
    const loading = document.getElementById('loadingSpinner');
    const results = document.getElementById('searchResults');
    
    loading.style.display = 'none';
    results.style.display = 'block';

    if (!result.found) {
      this.showError('not_found');
      return;
    }

    const disease = result.disease;
    this.displayDiseaseResult(disease);
  },

  displayDiseaseResult(disease) {
    const results = document.getElementById('searchResults');
    const lang = currentLang === 'ta' ? 'ta' : 'en';
    
    const isAyurvedic = disease.herbs !== undefined;
    const isModern = disease.medicine !== undefined;
    
    let treatmentSection = '';
    let badge = '';
    let disclaimer = '';
    
    if (isAyurvedic) {
      badge = '🌿 Ayurvedic Remedy';
      treatmentSection = `
        <div class="result-section">
          <h3><span class="icon">🌱</span> ${lang === 'ta' ? 'மூலிகைகள்' : 'Herbs'}</h3>
          <p class="herbs-text">${disease.herbs}</p>
        </div>
        <div class="result-section">
          <h3><span class="icon">💡</span> ${lang === 'ta' ? 'பராமரிப்பு' : 'Care & Lifestyle'}</h3>
          <p>${disease.care}</p>
        </div>
      `;
      disclaimer = lang === 'ta' 
        ? 'இந்த தகவல் Charaka Samhita, Sushruta Samhita, Ashtanga Hridaya மற்றும் AYUSH வழிகாட்டுதல்களை அடிப்படையாகக் கொண்டது.'
        : 'This information is based on Charaka Samhita, Sushruta Samhita, Ashtanga Hridaya and AYUSH Guidelines.';
    } else if (isModern) {
      badge = '💊 Modern Medicine';
      treatmentSection = `
        <div class="result-section">
          <h3><span class="icon">💊</span> ${lang === 'ta' ? 'மருந்து' : 'Medicine'}</h3>
          <p class="herbs-text">${disease.medicine}</p>
        </div>
      `;
      disclaimer = lang === 'ta'
        ? 'இந்த தகவல் WHO, CDC மற்றும் NHS வழிகாட்டுதல்களை அடிப்படையாகக் கொண்டது.'
        : 'This information is based on WHO, CDC and NHS Guidelines.';
    }

    results.innerHTML = `
      <div class="ai-result-card">
        <div class="ai-result-header">
          <div class="ai-badge">${badge}</div>
          <h1>${disease.name}</h1>
          <div class="disease-id">${disease.sanskritName || disease.reference}</div>
        </div>

        ${treatmentSection}

        <div class="result-section">
          <h3><span class="icon">📋</span> ${lang === 'ta' ? 'செயல்முறை வழிமுறைகள்' : 'Process Steps'}</h3>
          <p class="process-steps">${disease.processSteps}</p>
        </div>

        <div class="result-section">
          <h3><span class="icon">📚</span> ${lang === 'ta' ? 'ஆதாரம்' : 'Reference'}</h3>
          <p>${disease.reference}</p>
        </div>

        <div class="warning-box">
          <h3>⚠️ ${lang === 'ta' ? 'முக்கியமான எச்சரிக்கை' : 'Important Warning'}</h3>
          <p>${lang === 'ta' ? 'இந்த தகவல் கல்வி நோக்கங்களுக்கு மட்டுமே. மருத்துவ ஆலோசனைக்கு மருத்துவரை அணுகவும்.' : 'This information is for educational purposes only. Please consult a doctor for medical advice.'}</p>
        </div>

        <div class="disclaimer-box">
          <h3>📋 ${lang === 'ta' ? 'பொறுப்புத் திறவு' : 'Disclaimer'}</h3>
          <p>${disclaimer}</p>
        </div>

        <div class="action-buttons">
          <a href="index.html" class="action-btn secondary">
            <span>🏠</span>
            ${lang === 'ta' ? 'முகப்பு' : 'Home'}
          </a>
        </div>
      </div>
    `;
  },

  tryAgain() {
    window.location.href = 'index.html';
  }
};

document.addEventListener('DOMContentLoaded', function() {
  searchResultsManager.init();
});
