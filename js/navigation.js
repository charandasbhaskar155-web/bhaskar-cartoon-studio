
window.BhaskarNavigation = {
  open(page) {
    const pages = {
      home: ["Bhaskar Cartoon Studio", "आपका Animation Studio तैयार है।"],
      create: ["New Project", "यहाँ नई कहानी का प्रोजेक्ट बनाया जाएगा।"],
      characters: ["Character Studio", "यहाँ किरदार चुनें, बनाएँ और सेव करें।"],
      story: ["Story Studio", "यहाँ कहानी को अलग-अलग Scenes में बाँटा जाएगा।"],
      animation: ["Animation Studio", "यहाँ Character Actions और Movements होंगे।"],
      backgrounds: ["Background Library", "यहाँ कहानी के अनुसार Background चुनें।"],
      audio: ["Audio Studio", "यहाँ Voice, Music और Sound Effects होंगे।"],
      projects: ["My Projects", "आपके सेव किए गए प्रोजेक्ट यहाँ दिखेंगे।"]
    };

    const data = pages[page] || pages.home;

    if (page === "home") {
      location.reload();
      return;
    }

    document.querySelector("#app").innerHTML = `
      <section class="page-message">
        <h2>${data[0]}</h2>
        <p>${data[1]}</p>
        <button onclick="BhaskarNavigation.open('home')">
          ← Home पर वापस जाएँ
        </button>
      </section>
    `;

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.dataset.page === page
      );
    });
  }
};
