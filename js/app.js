
/* =========================================
   BHASKAR CARTOON STUDIO
   MAIN APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const app = document.getElementById("app");

  if (!app || !window.BhaskarStorage) {
    console.error("Required application modules not loaded.");
    return;
  }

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

  const professions = [
    "student", "doctor", "nurse", "police", "teacher",
    "farmer", "engineer", "army", "minister", "lawyer",
    "pilot", "chef", "business", "other"
  ];

  function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function getCharacters() {
    if (!window.BhaskarCharacters) return [];
    return BhaskarCharacters.getAll() || [];
  }

  function setActive(page) {
    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === page
      );
    });
  }

  function pageHeader(title, description) {
    return `
      <div class="section-heading">
        <h3>${safe(title)}</h3>
        <p>${safe(description)}</p>
      </div>
    `;
  }

  /* =====================================
     HOME
  ===================================== */

  function renderHome() {
    app.innerHTML = `
      <section class="welcome">
        <span class="tag">PROFESSIONAL CREATIVE STUDIO</span>

        <h2>Create Your<br>Own Animation.</h2>

        <p>
          अपनी कल्पना को शानदार Animation Videos में बदलें।
        </p>

        <button class="primary-btn" data-open="create">
          ＋ Create New Project
        </button>

        <div class="welcome-footer">
          BHASKAR CARTOON STUDIO
        </div>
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

        <div id="project-list"></div>
      </section>
    `;

    renderProjects();
  }

  /* =====================================
     PROJECTS
  ===================================== */

  function renderProjects() {
    const list = document.getElementById("project-list");
    if (!list) return;

    const projects = BhaskarStorage.getProjects() || [];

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

  function renderProjectsPage() {
    app.innerHTML = `
      <section class="section">
        ${pageHeader("📁 My Projects", "आपके सेव किए हुए प्रोजेक्ट")}

        <button class="primary-btn" data-open="create">
          ＋ New Project
        </button>

        <div id="project-list" style="margin-top:20px"></div>

        <button class="primary-btn" data-open="home">
          ← Back to Home
        </button>
      </section>
    `;

    renderProjects();
  }

  /* =====================================
     CHARACTER STUDIO
  ===================================== */

  function renderCharacters() {
    const characters = getCharacters();

    app.innerHTML = `
      <section class="cc-page">

        <div class="cc-heading">
          <div>
            <h2>Character Studio</h2>
            <p>अपने Cartoon Characters बनाएँ और Manage करें।</p>
          </div>
          <span class="cc-tag">CHARACTER CREATOR</span>
        </div>

        <div class="cc-layout">

          <div class="cc-preview-card">
            <div class="cc-preview-title">
              Character Library
            </div>

            <div class="cc-preview">
              <div style="
                font-size:76px;
                text-align:center;
                padding:25px 0;
              ">👤</div>

              <p style="text-align:center">
                अपना नया किरदार बनाएँ
              </p>
            </div>

            <div class="cc-preview-footer">
              <span>My Characters</span>
              <b>${characters.length}</b>
            </div>
          </div>

          <div class="cc-editor">
            <h3>Create Your Character</h3>

            <p>
              नाम, उम्र, लिंग और लुक चुनकर अपना किरदार सेव करें।
            </p>

            <button class="cc-save" data-action="new-character">
              ＋ Create New Character
            </button>

            <div class="cc-library">
              <h3>Saved Characters</h3>

              ${
                characters.length
                ? characters.map(character => `
                  <div class="cc-saved">
                    <div class="cc-mini">👤</div>

                    <div class="cc-saved-info">
                      <b>${safe(character.name || "Unnamed Character")}</b>
                      <small>
                        ${safe(character.gender || "")}
                        · ${safe(character.age ?? 0)} वर्ष
                      </small>
                    </div>

                    <div class="cc-saved-actions">
                      <button
                        data-edit-character="${safe(character.id)}">
                        Edit
                      </button>

                      <button
                        data-delete-character="${safe(character.id)}">
                        Delete
                      </button>
                    </div>
                  </div>
                `).join("")
                : `
                  <div class="empty-state">
                    <p>अभी कोई Character सेव नहीं है।</p>
                    <small>अपना पहला Character बनाएँ।</small>
                  </div>
                `
              }
            </div>
          </div>

        </div>

        <button class="primary-btn" data-open="home">
          ← Back to Home
        </button>

      </section>
    `;
  }

  /* =====================================
     CHARACTER FORM
  ===================================== */

  function renderCharacterForm(existing = null) {
    if (!window.BhaskarCharacters) {
      alert("Character module लोड नहीं हुआ।");
      return;
    }

    const character = existing || {};
    const appearance = character.appearance || {};

    const currentProfession = character.profession || "student";

    let professionOptions = professions.map(profession => `
      <option
        value="${profession}"
        ${currentProfession === profession ? "selected" : ""}>
        ${profession.charAt(0).toUpperCase() + profession.slice(1)}
      </option>
    `).join("");

    app.innerHTML = `
      <section class="cc-page">

        <div class="cc-heading">
          <div>
            <h2>${existing ? "Edit Character" : "Create Character"}</h2>
            <p>अपने किरदार की जानकारी तैयार करें।</p>
          </div>
          <span class="cc-tag">CHARACTER DESIGN</span>
        </div>

        <div class="cc-layout">

          <div class="cc-preview-card">
            <div class="cc-preview-title">Preview</div>

            <div class="cc-preview">
              <div id="character-preview" style="
                text-align:center;
                padding:35px 10px;
              ">
                <div style="
                  width:100px;
                  height:100px;
                  margin:auto;
                  border-radius:50%;
                  background:${safe(appearance.skinColor || "#e9b58b")};
                  border:5px solid ${safe(appearance.hairColor || "#29201c")};
                  display:flex;
                  align-items:center;
                  justify-content:center;
                  font-size:55px;
                ">👤</div>

                <h3 id="preview-name" style="margin-top:15px">
                  ${safe(character.name || "Your Character")}
                </h3>
              </div>
            </div>

            <div class="cc-preview-footer">
              <span>Character Preview</span>
              <span>2D Studio</span>
            </div>
          </div>

          <div class="cc-editor">

            <h3>Basic Information</h3>

            <form id="character-form">

              <label>Character Name</label>
              <input
                name="name"
                type="text"
                required
                maxlength="50"
                placeholder="किरदार का नाम"
                value="${safe(character.name || "")}"
              >

              <label>Gender</label>
              <select name="gender">
                <option value="Male"
                  ${character.gender === "Male" ? "selected" : ""}>
                  Male
                </option>

                <option value="Female"
                  ${character.gender === "Female" ? "selected" : ""}>
                  Female
                </option>
              </select>

              <label>Age (Years)</label>
              <input
                name="age"
                type="number"
                min="0"
                max="120"
                required
                value="${safe(character.age ?? 10)}"
              >

              <label>Skin Color</label>
              <input
                name="skinColor"
                type="color"
                value="${safe(appearance.skinColor || "#e9b58b")}"
              >

              <label>Hair Color</label>
              <input
                name="hairColor"
                type="color"
                value="${safe(appearance.hairColor || "#29201c")}"
              >

              <label>Profession</label>
              <select name="profession">
                ${professionOptions}
              </select>

              <button class="cc-save" type="submit">
                ${existing ? "Update Character" : "Save Character"}
              </button>

              <button
                class="primary-btn"
                type="button"
                data-open="characters">
                Cancel
              </button>

            </form>

          </div>
        </div>
      </section>
    `;

    const form = document.getElementById("character-form");
    const nameInput = form.querySelector('[name="name"]');
    const previewName = document.getElementById("preview-name");

    nameInput.addEventListener("input", () => {
      previewName.textContent = nameInput.value || "Your Character";
    });

    form.addEventListener("submit", event => {
      event.preventDefault();

      const data = new FormData(form);
      const age = Number(data.get("age"));

      if (!Number.isFinite(age) || age < 0 || age > 120) {
        alert("कृपया सही उम्र दर्ज करें।");
        return;
      }

      const details = {
        name: String(data.get("name") || "").trim(),
        gender: data.get("gender"),
        age: age,
        appearance: {
          ...appearance,
          skinColor: data.get("skinColor"),
          hairColor: data.get("hairColor")
        },
        profession: data.get("profession")
      };

      if (!details.name) {
        alert("Character का नाम लिखें।");
        return;
      }

      try {
        if (existing) {
          BhaskarCharacters.update(existing.id, details);
        } else {
          BhaskarCharacters.create(details);
        }

        alert("Character सेव हो गया!");
        renderCharacters();

      } catch (error) {
        console.error("Character save error:", error);
        alert("Character सेव नहीं हो पाया।");
      }
    });
  }

  /* =====================================
     PLACEHOLDER PAGES
  ===================================== */

  function renderComingSoon(page) {
    const title = pages[page] || "Studio";

    const descriptions = {
      create: "यहाँ नया Animation Project बनाया जाएगा।",
      story: "यहाँ कहानी को अलग-अलग Scenes में बनाया जाएगा।",
      animation: "यहाँ Character Actions और Movements जोड़े जाएँगे।",
      backgrounds: "यहाँ Background और Environment Library तैयार होगी।",
      audio: "यहाँ Voice और Background Music जोड़े जाएँगे।"
    };

    app.innerHTML = `
      <section class="section">
        ${pageHeader(title, descriptions[page] || "यह Studio निर्माणाधीन है।")}

        <div class="page-message">
          <h3>Coming Soon</h3>
          <p>इस Studio का अगला चरण अभी तैयार किया जाएगा।</p>
        </div>

        <button class="primary-btn" data-open="home">
          ← Back to Home
        </button>
      </section>
    `;
  }

  /* =====================================
     MAIN PAGE ROUTER
  ===================================== */

  function openPage(page) {

    if (page === "home") {
      renderHome();

    } else if (page === "characters") {
      renderCharacters();

    } else if (page === "projects") {
      renderProjectsPage();

    } else if (page === "create-character") {
      renderCharacterForm();

    } else {
      renderComingSoon(page);
    }

    setActive(page);
    window.scrollTo(0, 0);
  }

  /* =====================================
     CLICK EVENTS
  ===================================== */

  document.addEventListener("click", event => {

    const openButton = event.target.closest("[data-open]");

    if (openButton) {
      openPage(openButton.dataset.open);
      return;
    }

    const actionButton = event.target.closest("[data-action]");

    if (actionButton) {
      if (actionButton.dataset.action === "new-character") {
        renderCharacterForm();
      }
      return;
    }

    const editButton = event.target.closest("[data-edit-character]");

    if (editButton) {
      const character = BhaskarCharacters.getById(
        editButton.dataset.editCharacter
      );

      if (character) {
        renderCharacterForm(character);
      }
      return;
    }

    const deleteButton = event.target.closest("[data-delete-character]");

    if (deleteButton) {
      const id = deleteButton.dataset.deleteCharacter;

      if (confirm("क्या आप इस Character को Delete करना चाहते हैं?")) {
        try {
          BhaskarCharacters.remove(id);
          renderCharacters();
        } catch (error) {
          console.error(error);
          alert("Character Delete नहीं हो पाया।");
        }
      }
    }

  });

  /* =====================================
     NAVIGATION CONNECTION
  ===================================== */

  if (window.BhaskarNavigation) {
    window.BhaskarNavigation.open = function(page) {
      openPage(page);
    };
  }

  // Character module के लिए भी Open method
  if (window.BhaskarCharacters) {
    window.BhaskarCharacters.open = function() {
      openPage("characters");
    };
  }

  // Initial Screen
  renderHome();
  setActive("home");

});
