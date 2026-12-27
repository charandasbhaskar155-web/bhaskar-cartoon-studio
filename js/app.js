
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

  const hairstyles = [
    ["short", "Short Hair"],
    ["long", "Long Hair"],
    ["curly", "Curly Hair"],
    ["spiky", "Spiky Hair"],
    ["bald", "Bald"]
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

  function validColor(value, fallback) {
    return /^#[0-9a-fA-F]{6}$/.test(String(value || ""))
      ? value
      : fallback;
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
     CHARACTER RENDERER CONNECTION
  ===================================== */

  function renderCharacterSVG(character = {}) {
    if (
      window.BhaskarCharacterRenderer &&
      typeof BhaskarCharacterRenderer.render === "function"
    ) {
      return BhaskarCharacterRenderer.render(character);
    }

    return `
      <div style="font-size:70px;text-align:center">👤</div>
      <p style="text-align:center">Renderer loading...</p>
    `;
  }

  function characterCardPreview(character) {
    return `
      <div style="
        width:65px;
        height:85px;
        flex-shrink:0;
        overflow:hidden;
        display:flex;
        align-items:center;
        justify-content:center;
      ">
        ${renderCharacterSVG(character)}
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

                    ${characterCardPreview(character)}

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
    const currentHair = character.hairStyle || "short";

    const professionOptions = professions.map(profession => `
      <option
        value="${profession}"
        ${currentProfession === profession ? "selected" : ""}>
        ${profession.charAt(0).toUpperCase() + profession.slice(1)}
      </option>
    `).join("");

    const hairstyleOptions = hairstyles.map(style => `
      <option
        value="${style[0]}"
        ${currentHair === style[0] ? "selected" : ""}>
        ${style[1]}
      </option>
    `).join("");

    const initialCharacter = {
      ...character,
      name: character.name || "Your Character",
      gender: character.gender || "Male",
      age: character.age ?? 10,
      profession: currentProfession,
      hairStyle: currentHair,
      appearance: {
        skinColor: validColor(appearance.skinColor, "#e9b58b"),
        hairColor: validColor(appearance.hairColor, "#29201c"),
        dressColor: validColor(appearance.dressColor, "#2876d2")
      }
    };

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
            <div class="cc-preview-title">Live Character Preview</div>

            <div class="cc-preview">
              <div id="character-preview" style="
                width:100%;
                max-width:300px;
                height:390px;
                margin:auto;
                overflow:hidden;
              ">
                ${renderCharacterSVG(initialCharacter)}
              </div>

              <h3
                id="preview-name"
                style="text-align:center;margin-top:10px">
                ${safe(initialCharacter.name)}
              </h3>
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
                  ${initialCharacter.gender === "Male" ? "selected" : ""}>
                  Male
                </option>

                <option value="Female"
                  ${initialCharacter.gender === "Female" ? "selected" : ""}>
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

              <label>Hairstyle</label>
              <select name="hairStyle">
                ${hairstyleOptions}
              </select>

              <label>Skin Color</label>
              <input
                name="skinColor"
                type="color"
                value="${initialCharacter.appearance.skinColor}"
              >

              <label>Hair Color</label>
              <input
                name="hairColor"
                type="color"
                value="${initialCharacter.appearance.hairColor}"
              >

              <label>Dress Color</label>
              <input
                name="dressColor"
                type="color"
                value="${initialCharacter.appearance.dressColor}"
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
    const preview = document.getElementById("character-preview");

    /* LIVE PREVIEW UPDATE */

    function updatePreview() {

      const data = new FormData(form);

      const liveCharacter = {
        ...initialCharacter,

        name: String(data.get("name") || "Your Character"),
        gender: data.get("gender"),
        age: Number(data.get("age")) || 0,
        hairStyle: data.get("hairStyle"),
        profession: data.get("profession"),

        appearance: {
          skinColor: validColor(data.get("skinColor"), "#e9b58b"),
          hairColor: validColor(data.get("hairColor"), "#29201c"),
          dressColor: validColor(data.get("dressColor"), "#2876d2")
        }
      };

      preview.innerHTML = renderCharacterSVG(liveCharacter);

      previewName.textContent =
        liveCharacter.name || "Your Character";
    }

    form.addEventListener("input", updatePreview);
    form.addEventListener("change", updatePreview);

    /* SAVE CHARACTER */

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
        hairStyle: data.get("hairStyle"),

        appearance: {
          ...appearance,
          skinColor: validColor(data.get("skinColor"), "#e9b58b"),
          hairColor: validColor(data.get("hairColor"), "#29201c"),
          dressColor: validColor(data.get("dressColor"), "#2876d2")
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

  if (window.BhaskarCharacters) {
    window.BhaskarCharacters.open = function() {
      openPage("characters");
    };
  }

  /* INITIAL SCREEN */

  renderHome();
  setActive("home");

});
