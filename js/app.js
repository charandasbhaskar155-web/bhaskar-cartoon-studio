
/* =========================================
   BHASKAR CARTOON STUDIO
   MAIN APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const app = document.getElementById("app");

  // सुरक्षा: जरूरी मॉड्यूल जाँचें
  if (!window.BhaskarStorage) {
    console.error("BhaskarStorage module not loaded");
    return;
  }

  // सभी पेजों के नाम
  const pages = {
    home: "Home",
    create: "Create New Project",
    characters: "Character Studio",
    story: "Story Studio",
    animation: "Animation Studio",
    backgrounds: "Background Library",
    audio: "Audio Studio",
    projects: "My Projects"
  };

  // HTML सुरक्षा
  function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  // सभी प्रोजेक्ट दिखाएँ
  function renderProjects() {
    const list = document.getElementById("project-list");
    if (!list) return;

    const projects = BhaskarStorage.getProjects();

    if (!projects.length) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">＋</div>
          <p>No Projects Yet</p>
          <small>अपनी पहली Animation Story बनाएँ।</small>
        </div>
      `;
      return;
    }

    list.innerHTML = projects.map(project => `
      <div class="page-message">
        <b>${safe(project.name || "Untitled Project")}</b>
        <p>आपका सेव किया हुआ प्रोजेक्ट</p>
      </div>
    `).join("");
  }

  // मुख्य पेज का कंटेंट
  function renderHome() {
    app.innerHTML = `
      <section class="welcome">
        <span class="tag">PROFESSIONAL CREATIVE STUDIO</span>
        <h2>Create Your<br>Own Animation.</h2>
        <p>अपनी कल्पना को शानदार Animation Videos में बदलें।</p>
        <button class="primary-btn" data-open="create">
          ＋ Create New Project
        </button>
        <div class="welcome-footer">BHASKAR CARTOON STUDIO</div>
      </section>

      <section class="section">
        <div class="section-heading">
          <h3>Creative Workspace</h3>
          <p>अपने वीडियो बनाने के टूल चुनें</p>
        </div>

        <div class="feature-grid">
          <button class="feature" data-open="characters">
            <span class="feature-icon">👤</span>
            <b>Character Studio</b>
            <small>किरदार बनाएँ और चुनें</small>
          </button>

          <button class="feature" data-open="story">
            <span class="feature-icon">📖</span>
            <b>Story Studio</b>
            <small>कहानी और Scenes बनाएँ</small>
          </button>

          <button class="feature" data-open="animation">
            <span class="feature-icon">🎬</span>
            <b>Animation Studio</b>
            <small>Action और Movement</small>
          </button>

          <button class="feature" data-open="backgrounds">
            <span class="feature-icon">🏞️</span>
            <b>Background Library</b>
            <small>अपनी जगह चुनें</small>
          </button>

          <button class="feature" data-open="audio">
            <span class="feature-icon">🎵</span>
            <b>Audio Studio</b>
            <small>Voice और Background Music</small>
          </button>

          <button class="feature" data-open="projects">
            <span class="feature-icon">📁</span>
            <b>My Projects</b>
            <small>आपके सभी प्रोजेक्ट</small>
          </button>
        </div>
      </section>

      <section class="section">
        <div class="section-heading">
          <h3>Recent Projects</h3>
          <p>आपके बनाए हुए वीडियो</p>
        </div>
        <div id="project-list" class="empty-state"></div>
      </section>
    `;

    renderProjects();
  }

  // Character Studio
  function renderCharacters() {
    const characters = BhaskarCharacters
      ? BhaskarCharacters.getAll()
      : [];

    app.innerHTML = `
      <section class="section">
        <div class="section-heading">
          <h3>👤 Character Studio</h3>
          <p>अपने नए Cartoon Characters बनाएँ और सेव करें।</p>
        </div>

        <button class="primary-btn" data-open="create-character">
          ＋ Create New Character
        </button>

        <div id="character-list" style="margin-top:20px">
          ${
            characters.length
            ? characters.map(character => `
              <div class="page-message" style="margin-bottom:12px">
                <b>${safe(character.name || "Unnamed Character")}</b>
                <p>${safe(character.gender || "")} · उम्र ${safe(character.age ?? 0)} वर्ष</p>
                <button class="primary-btn"
                  data-edit-character="${safe(character.id)}">
                  Edit Character
                </button>
                <button class="primary-btn"
                  data-delete-character="${safe(character.id)}">
                  Delete
                </button>
              </div>
            `).join("")
            : `<p class="empty-state">अभी कोई Character सेव नहीं है।</p>`
          }
        </div>

        <button class="primary-btn" data-open="home">
          ← Back to Home
        </button>
      </section>
    `;
  }

  // नया Character Form
  function renderCharacterForm(existing = null) {
    const character = existing || {};

    app.innerHTML = `
      <section class="section">
        <div class="section-heading">
          <h3>✨ Create Character</h3>
          <p>अपने किरदार की जानकारी भरें।</p>
        </div>

        <form id="character-form">

          <label>Character Name</label>
          <input name="name" required maxlength="50"
            placeholder="किरदार का नाम"
            value="${safe(character.name || "")}">

          <label>Gender</label>
          <select name="gender">
            <option value="Male" ${character.gender === "Male" ? "selected" : ""}>Male</option>
            <option value="Female" ${character.gender === "Female" ? "selected" : ""}>Female</option>
          </select>

          <label>Age (Years)</label>
          <input name="age" type="number" min="0" max="120"
            value="${safe(character.age ?? 10)}">

          <label>Skin Color</label>
          <input name="skinColor" type="color"
            value="${safe(character.appearance?.skinColor || "#e9b58b")}">

          <label>Hair Color</label>
          <input name="hairColor" type="color"
            value="${safe(character.appearance?.hairColor || "#29201c")}">

          <label>Profession</label>
          <select name="profession">
            <option value="student">Student</option>
            <option value="doctor">Doctor</option>
            <option value="police">Police</option>
            <option value="teacher">Teacher</option>
            <option value="farmer">Farmer</option>
            <option value="engineer">Engineer</option>
            <option value="business">Businessman</option>
            <option value="other">Other</option>
          </select>

          <button class="primary-btn" type="submit">
            Save Character
          </button>

          <button class="primary-btn" type="button" data-open="characters">
            Cancel
          </button>

        </form>
      </section>
    `;

    const form = document.getElementById("character-form");

    form.addEventListener("submit", event => {
      event.preventDefault();

      const data = new FormData(form);

      const details = {
        name: data.get("name").trim(),
        gender: data.get("gender"),
        age: Number(data.get("age")),
        appearance: {
          ...(character.appearance || {}),
          skinColor: data.get("skinColor"),
          hairColor: data.get("hairColor")
        },
        profession: data.get("profession")
      };

      try {
        if (existing) {
          BhaskarCharacters.update(existing.id, details);
        } else {
          BhaskarCharacters.create(details);
        }

        alert("Character सेव हो गया!");
        openPage("characters");

      } catch (error) {
        console.error(error);
        alert("Character सेव नहीं हो पाया।");
      }
    });
  }

  // पेज बदलना
  function openPage(page) {
    if (page === "home") {
      renderHome();
    } else if (page === "characters") {
      renderCharacters();
    } else if (page === "create-character") {
      renderCharacterForm();
    } else if (page === "projects") {
      app.innerHTML = `
        <section class="section">
          <h3>📁 My Projects</h3>
          <div id="project-list"></div>
          <button class="primary-btn" data-open="home">← Home</button>
        </section>
      `;
      renderProjects();
    } else {
      app.innerHTML = `
        <section class="section">
          <h3>${safe(pages[page] || "Studio")}</h3>
          <p>यह Studio अभी निर्माणाधीन है।</p>
          <button class="primary-btn" data-open="home">
            ← Back to Home
          </button>
        </section>
      `;
    }

    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle(
        "active",
        button.textContent.toLowerCase().includes(page)
      );
    });
  }

  // सभी क्लिक संभालना
  document.addEventListener("click", event => {
    const openButton = event.target.closest("[data-open]");

    if (openButton) {
      openPage(openButton.dataset.open);
      return;
    }

    const editButton = event.target.closest("[data-edit-character]");

    if (editButton) {
      const character = BhaskarCharacters.getById(
        editButton.dataset.editCharacter
      );

      if (character) renderCharacterForm(character);
      return;
    }

    const deleteButton = event.target.closest("[data-delete-character]");

    if (deleteButton) {
      if (confirm("क्या आप इस Character को Delete करना चाहते हैं?")) {
        BhaskarCharacters.remove(deleteButton.dataset.deleteCharacter);
        renderCharacters();
      }
    }
  });

  // Navigation के साथ कनेक्शन
  if (window.BhaskarNavigation) {
    const originalOpen = window.BhaskarNavigation.open;

    window.BhaskarNavigation.open = function(page) {
      openPage(page);
    };
  }

  // शुरुआती Home Screen
  renderHome();

});
