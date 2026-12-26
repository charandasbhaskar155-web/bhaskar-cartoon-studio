
window.BhaskarCharacters = {
  presets: [
    { type: "Male", name: "युवा लड़का", clothes: "नीली शर्ट", color: "#3978b9" },
    { type: "Female", name: "युवा लड़की", clothes: "लाल ड्रेस", color: "#bb526c" },
    { type: "Child", name: "छोटा बच्चा", clothes: "पीली टी-शर्ट", color: "#d4a33e" },
    { type: "Old", name: "बुजुर्ग", clothes: "सफेद कुर्ता", color: "#7c8d9e" }
  ],

  getAll() {
    try {
      return JSON.parse(localStorage.getItem("bhaskar_characters") || "[]");
    } catch {
      return [];
    }
  },

  save(character) {
    const all = this.getAll();
    const index = all.findIndex(item => item.id === character.id);

    if (index >= 0) {
      all[index] = character;
    } else {
      all.push(character);
    }

    localStorage.setItem("bhaskar_characters", JSON.stringify(all));
    return all;
  },

  open() {
    const app = document.getElementById("app");

    app.innerHTML = `
      <section class="character-page">
        <div class="character-heading">
          <span class="tag">CHARACTER WORKSPACE</span>
          <h2>Character Studio</h2>
          <p>अपने पसंदीदा किरदार बनाएँ और सेव करें।</p>
        </div>

        <div class="character-box">
          <h3>Create New Character</h3>

          <label>Character Name</label>
          <input id="characterName" placeholder="किरदार का नाम लिखें">

          <label>Character Type</label>
          <select id="characterType">
            <option value="Male">Male - लड़का</option>
            <option value="Female">Female - लड़की</option>
            <option value="Child">Child - बच्चा</option>
            <option value="Old">Old - बुजुर्ग</option>
          </select>

          <label>Clothes</label>
          <select id="characterClothes">
            <option>नीली शर्ट</option>
            <option>लाल ड्रेस</option>
            <option>पीला कुर्ता</option>
            <option>सफेद कुर्ता</option>
            <option>अपनी पसंद के कपड़े</option>
          </select>

          <label>Clothes Color</label>
          <input type="color" id="characterColor" value="#3978b9">

          <label>Character Voice</label>
          <select id="characterVoice">
            <option value="male">Male Voice</option>
            <option value="female">Female Voice</option>
            <option value="child">Child Voice</option>
          </select>

          <button id="saveCharacter" class="save-character">
            Save Character
          </button>
          <p id="characterStatus" class="character-status"></p>
        </div>

        <div class="character-box">
          <h3>Character Library</h3>
          <p class="library-info">आपके सेव किए हुए किरदार</p>
          <div id="characterList"></div>
        </div>
      </section>
    `;

    this.renderList();
    this.bindEvents();
  },

  bindEvents() {
    const saveButton = document.getElementById("saveCharacter");

    saveButton.addEventListener("click", () => {
      const name = document.getElementById("characterName").value.trim();

      if (!name) {
        document.getElementById("characterStatus").textContent =
          "कृपया किरदार का नाम लिखें।";
        return;
      }

      const character = {
        id: "char_" + Date.now(),
        name,
        type: document.getElementById("characterType").value,
        clothes: document.getElementById("characterClothes").value,
        color: document.getElementById("characterColor").value,
        voice: document.getElementById("characterVoice").value,
        locked: true,
        createdAt: new Date().toISOString()
      };

      this.save(character);

      document.getElementById("characterName").value = "";
      document.getElementById("characterStatus").textContent =
        "Character सफलतापूर्वक सेव हो गया!";

      this.renderList();
    });

    document.getElementById("characterList").addEventListener("click", event => {
      const button = event.target.closest("[data-action]");
      if (!button) return;

      const id = button.dataset.id;
      const action = button.dataset.action;

      if (action === "lock") this.toggleLock(id);
      if (action === "delete") this.deleteCharacter(id);
    });
  },

  renderList() {
    const list = document.getElementById("characterList");
    const characters = this.getAll();

    if (!characters.length) {
      list.innerHTML = `<p class="library-info">अभी कोई Character सेव नहीं है।</p>`;
      return;
    }

    list.innerHTML = characters.map(character => `
      <div class="saved-character">
        <div class="character-avatar"
             style="background:${character.color}">
          ${this.escape(character.name.charAt(0))}
        </div>

        <div class="character-details">
          <b>${this.escape(character.name)}</b>
          <small>${this.escape(character.type)} · ${this.escape(character.clothes)}</small>
          <small>Identity: ${this.escape(character.id)}</small>
          <small>${character.locked ? "Identity Locked" : "Identity Unlocked"}</small>
        </div>

        <div class="character-actions">
          <button data-action="lock" data-id="${character.id}">
            ${character.locked ? "🔒" : "🔓"}
          </button>
          <button data-action="delete" data-id="${character.id}">
            Delete
          </button>
        </div>
      </div>
    `).join("");
  },

  toggleLock(id) {
    const characters = this.getAll();
    const character = characters.find(item => item.id === id);

    if (!character) return;

    character.locked = !character.locked;
    this.save(character);
    this.renderList();
  },

  deleteCharacter(id) {
    if (!confirm("क्या आप इस Character को हटाना चाहते हैं?")) return;

    const characters = this.getAll().filter(item => item.id !== id);

    localStorage.setItem("bhaskar_characters", JSON.stringify(characters));
    this.renderList();
  },

  escape(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }
};
