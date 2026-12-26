
window.BhaskarNavigation = {
  open(page) {
    if (page === "characters") {
      BhaskarCharacters.open();
      this.setActive(page);
      return;
    }

    const pages = {
      home: ["Home", "आपका Animation Studio तैयार है।"],
      create: ["New Project", "यहाँ नया Animation Project बनाया जाएगा।"],
      story: ["Story Studio", "यहाँ कहानी को Scenes में बाँटा जाएगा।"],
      animation: ["Animation Studio", "यहाँ Character Actions और Movements होंगे।"],
      backgrounds: ["Background Library", "यहाँ Background चुनें।"],
      audio: ["Audio Studio", "यहाँ Voice और Music जोड़ें।"],
      projects: ["My Projects", "आपके सेव किए हुए प्रोजेक्ट यहाँ दिखेंगे।"]
    };

    if (page === "home") {
      location.reload();
      return;
    }

    const data = pages[page] || pages.home;

    document.getElementById("app").innerHTML = `
      <section class="page-message">
        <h2>${data[0]}</h2>
        <p>${data[1]}</p>
        <button onclick="BhaskarNavigation.open('home')">
          ← Home पर वापस जाएँ
        </button>
      </section>
    `;

    this.setActive(page);
  },

  setActive(page) {
    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === page
      );
    });
  }
};
