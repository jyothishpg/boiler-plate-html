const dropdownBtn = document.getElementById('languageDropdown');

    // Function to apply selected language
    function applyLanguage(lang, flag, bodyClass) {
      // Update dropdown button
      dropdownBtn.innerHTML = `<img src="${flag}" class="me-2 flag-icon" alt="${lang}"> ${lang}`;

      // Update body class
      document.body.classList.remove('english', 'arabic');
      if (bodyClass) {
        document.body.classList.add(bodyClass);
      }

      // Update all translatable text
      document.querySelectorAll("[data-en]").forEach(el => {
        if (bodyClass === "arabic") {
          el.textContent = el.getAttribute("data-ar");
        } else {
          el.textContent = el.getAttribute("data-en");
        }
      });
    }

    // Restore language from localStorage on page load
    document.addEventListener("DOMContentLoaded", () => {
      const savedLang = localStorage.getItem("lang");
      const savedFlag = localStorage.getItem("flag");
      const savedClass = localStorage.getItem("bodyClass");

      if (savedLang && savedFlag && savedClass) {
        applyLanguage(savedLang, savedFlag, savedClass);
      } else {
        // default = English
        applyLanguage("English", "assets/images/english.png", "english");
      }
    });

    // Change language on click
    document.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', function (e) {
        e.preventDefault();

        const lang = this.getAttribute('data-lang');
        const flag = this.getAttribute('data-flag');
        const bodyClass = this.getAttribute('data-class');

        applyLanguage(lang, flag, bodyClass);

        // Save choice
        localStorage.setItem("lang", lang);
        localStorage.setItem("flag", flag);
        localStorage.setItem("bodyClass", bodyClass);
      });
    });