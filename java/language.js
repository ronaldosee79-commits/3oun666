// إعدادات الترجمة (ابقِ عليها كما هي لديك...)
const translations = { 
    // ... الترجمات الموجودة مسبقاً ...
};

let currentLang = 'ar';
let currentFontSize = parseInt(localStorage.getItem('fontSize')) || 16;

// دالة تغيير اللغة
function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  document.querySelectorAll('[data-ar]').forEach(el => {
    el.textContent = currentLang === 'ar' ? el.dataset.ar : el.dataset.en;
  });
  
  const btn = document.querySelector('.toggle-lang-btn');
  if (btn) {
    btn.textContent = currentLang === 'ar' ? 'EN' : 'عربي';
  }
  
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = currentLang;
}

// --- دوال التكبير والتصغير الجديدة ---

function applyFontSize() {
  const mainContent = document.getElementById("main-content");
  if (mainContent) {
    mainContent.style.fontSize = currentFontSize + "px";
  }
  // حفظ الحجم في المتصفح
  localStorage.setItem('fontSize', currentFontSize);
}

function increaseFont() {
  currentFontSize += 2;
  applyFontSize();
}

function decreaseFont() {
  if (currentFontSize > 10) {
    currentFontSize -= 2;
    applyFontSize();
  }
}
window.onload = function() {
  applyFontSize();
};