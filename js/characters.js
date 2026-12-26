
window.BhaskarCharacters = {
  editingId: null,

  defaults: {
    type: "Male",
    skin: "#d99b72",
    hair: "short",
    hairColor: "#29202a",
    outfit: "shirt",
    outfitColor: "#2868a8",
    expression: "smile"
  },

  getAll() {
    try {
      return JSON.parse(
        localStorage.getItem("bhaskar_characters") || "[]"
      );
    } catch {
      return [];
    }
  },

  safe(value) {
    return String(value || "").replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    })[c]);
  },

  color(value) {
    return /^#[0-9a-f]{6}$/i.test(value) ? value : "#3978b9";
  },

  open() {
    this.editingId = null;

    document.getElementById("app").innerHTML = `
      <section class="cc-page">

        <div class="cc-heading">
          <span class="cc-tag">BHASKAR CREATIVE LAB</span>
          <h2>Character Creator</h2>
          <p>अपना खुद का Cartoon Character तैयार करें।</p>
        </div>

        <div class="cc-layout">

          <div class="cc-preview-card">
            <div class="cc-preview-title">
              <div>
                <b>LIVE PREVIEW</b>
                <small>आपका Character</small>
              </div>
              <span class="cc-live">● LIVE</span>
            </div>

            <div id="cc-preview" class="cc-preview"></div>

            <div class="cc-preview-footer">
              <span id="cc-preview-name">New Character</span>
              <small>2D CHARACTER DESIGN</small>
            </div>
          </div>

          <div class="cc-editor">

            <h3>Character Details</h3>

            <label>Character Name</label>
            <input id="cc-name" maxlength="35"
              placeholder="किरदार का नाम लिखें">

            <label>Character Type</label>
            <select id="cc-type">
              <option value="Male">Male - लड़का</option>
              <option value="Female">Female - लड़की</option>
              <option value="Child">Child - बच्चा</option>
              <option value="Old">Old - बुजुर्ग</option>
            </select>

            <div class="cc-divider"></div>

            <h3>Face & Appearance</h3>

            <label>Skin Tone</label>
            <div class="cc-color-row">
              <button type="button" class="cc-swatch" data-field="skin" data-color="#f5c6a0" style="background:#f5c6a0"></button>
              <button type="button" class="cc-swatch" data-field="skin" data-color="#d99b72" style="background:#d99b72"></button>
              <button type="button" class="cc-swatch" data-field="skin" data-color="#a96c4d" style="background:#a96c4d"></button>
              <button type="button" class="cc-swatch" data-field="skin" data-color="#70432f" style="background:#70432f"></button>
            </div>

            <label>Hair Style</label>
            <select id="cc-hair">
              <option value="short">Short Hair</option>
              <option value="long">Long Hair</option>
              <option value="spiky">Spiky Hair</option>
              <option value="bald">Bald</option>
            </select>

            <label>Hair Color</label>
            <input type="color" id="cc-hairColor" value="#29202a">

            <label>Face Expression</label>
            <select id="cc-expression">
              <option value="smile">Happy - मुस्कुराता हुआ</option>
              <option value="normal">Normal - सामान्य</option>
              <option value="angry">Angry - गुस्सा</option>
              <option value="sad">Sad - उदास</option>
            </select>

            <div class="cc-divider"></div>

            <h3>Clothing Designer</h3>

            <label>Outfit Style</label>
            <select id="cc-outfit">
              <option value="shirt">Shirt & Pants</option>
              <option value="tshirt">T-Shirt</option>
              <option value="kurta">Kurta</option>
              <option value="dress">Dress</option>
            </select>

            <label>Outfit Color</label>
            <input type="color" id="cc-outfitColor" value="#2868a8">

            <button type="button" id="cc-save" class="cc-save">
              SAVE CHARACTER
            </button>

            <p id="cc-status" class="cc-status"></p>

          </div>
        </div>

        <div class="cc-library">
          <div class="cc-library-heading">
            <div>
              <h3>My Character Library</h3>
              <p>आपके सेव किए हुए किरदार</p>
            </div>
            <span id="cc-count">0 Characters</span>
          </div>

          <div id="cc-list"></div>
        </div>

      </section>
    `;

    this.bind();
    this.preview();
    this.renderList();
  },

  readForm() {
    return {
      name: document.getElementById("cc-name").value.trim(),
      type: document.getElementById("cc-type").value,
      skin: this.color(document.querySelector('[data-selected="skin"]')?.dataset.color || this.defaults.skin),
      hair: document.getElementById("cc-hair").value,
      hairColor: this.color(document.getElementById("cc-hairColor").value),
      expression: document.getElementById("cc-expression").value,
      outfit: document.getElementById("cc-outfit").value,
      outfitColor: this.color(document.getElementById("cc-outfitColor").value)
    };
  },

  bind() {
    const page = document.querySelector(".cc-page");

    page.addEventListener("input", e => {
      if (e.target.matches("input,select")) this.preview();
    });

    page.addEventListener("change", e => {
      if (e.target.matches("input,select")) this.preview();
    });

    page.addEventListener("click", e => {
      const swatch = e.target.closest(".cc-swatch");

      if (swatch) {
        page.querySelectorAll(".cc-swatch").forEach(b =>
          b.removeAttribute("data-selected")
        );

        swatch.setAttribute("data-selected", "skin");
        this.preview();
      }

      const action = e.target.closest("[data-action]");
      if (!action) return;

      const id = action.dataset.id;

      if (action.dataset.action === "edit") this.edit(id);
      if (action.dataset.action === "lock") this.toggleLock(id);
      if (action.dataset.action === "delete") this.deleteCharacter(id);
    });

    document.getElementById("cc-save").addEventListener("click", () => {
      this.saveCharacter();
    });
  },

  draw(data) {
    const skin = this.color(data.skin);
    const hair = this.color(data.hairColor);
    const outfit = this.color(data.outfitColor);

    let hairShape = "";

    if (data.hair === "short") {
      hairShape = `<path d="M57 100 Q52 25 150 30 Q247 25 243 105 L218 85 Q150 48 82 86Z" fill="${hair}"/>`;
    }

    if (data.hair === "long") {
      hairShape = `<path d="M55 115 Q45 25 150 30 Q255 25 245 115 L238 250 L210 235 L90 235 L62 250Z" fill="${hair}"/>`;
    }

    if (data.hair === "spiky") {
      hairShape = `<path d="M58 100 L65 55 L90 70 L105 25 L130 58 L155 15 L174 57 L208 27 L205 70 L238 55 L245 110Z" fill="${hair}"/>`;
    }

    let mouth = {
      smile: `<path d="M115 160 Q150 195 185 160" fill="none" stroke="#762f34" stroke-width="6" stroke-linecap="round"/>`,
      normal: `<path d="M122 171 L178 171" stroke="#762f34" stroke-width="5" stroke-linecap="round"/>`,
      angry: `<path d="M120 180 Q150 150 180 180" fill="none" stroke="#762f34" stroke-width="6"/>`,
      sad: `<path d="M115 185 Q150 145 185 185" fill="none" stroke="#762f34" stroke-width="6"/>`
    }[data.expression] || "";

    let clothes = `
      <path d="M80 230 Q150 205 220 230 L260 390 L40 390Z" fill="${outfit}"/>
      <path d="M110 230 L150 270 L190 230" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="7"/>
    `;

    if (data.outfit === "dress") {
      clothes = `
        <path d="M90 225 L210 225 L275 390 L25 390Z" fill="${outfit}"/>
        <path d="M110 230 L150 260 L190 230" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="7"/>
      `;
    }

    if (data.outfit === "kurta") {
      clothes = `
        <path d="M85 225 L215 225 L230 390 L70 390Z" fill="${outfit}"/>
        <path d="M150 245 L150 390" stroke="#ffffff" stroke-opacity=".5" stroke-width="4"/>
      `;
    }

    const oldDetails = data.type === "Old" ? `
      <path d="M112 115 L135 120 M165 120 L188 115" stroke="#75503c" stroke-width="2"/>
      <path d="M120 145 Q150 160 180 145" stroke="#75503c" fill="none" stroke-width="2"/>
    ` : "";

    const hairFront = data.hair === "bald" ? "" : `
      <path d="M70 95 Q90 58 150 58 Q210 58 230 95 L220 110 Q150 75 80 110Z" fill="${hair}"/>
    `;

    return `
      <svg viewBox="0 0 300 410" role="img" aria-label="Cartoon character preview">
        <ellipse cx="150" cy="395" rx="100" ry="10" fill="#000" opacity=".2"/>
        ${clothes}
        <path d="M112 205 L110 245 M188 205 L190 245" stroke="${skin}" stroke-width="22" stroke-linecap="round"/>
        <rect x="128" y="190" width="44" height="52" rx="18" fill="${skin}"/>
        <ellipse cx="150" cy="116" rx="78" ry="91" fill="${skin}"/>
        ${hairShape}
        <ellipse cx="73" cy="125" rx="13" ry="22" fill="${skin}"/>
        <ellipse cx="227" cy="125" rx="13" ry="22" fill="${skin}"/>
        ${hairFront}
        <ellipse cx="120" cy="125" rx="8" ry="11" fill="#fff"/>
        <ellipse cx="180" cy="125" rx="8" ry="11" fill="#fff"/>
        <circle cx="121" cy="126" r="5" fill="#29202a"/>
        <circle cx="181" cy="126" r="5" fill="#29202a"/>
        <path d="M143 142 L150 151 L157 142" fill="none" stroke="#a96c4d" stroke-width="3" stroke-linecap="round"/>
        ${mouth}
        ${oldDetails}
      </svg>
    `;
  },

  preview() {
    const data = this.readForm();
    const preview = document.getElementById("cc-preview");

    if (!preview) return;

    preview.innerHTML = this.draw(data);

    document.getElementById("cc-preview-name").textContent =
      data.name || "New Character";
  },

  saveCharacter() {
    const data = this.readForm();

    if (!data.name) {
      document.getElementById("cc-status").textContent =
        "कृपया Character का नाम लिखें।";
      return;
    }

    const all = this.getAll();
    const existing = all.find(c => c.id === this.editingId);

    if (existing?.locked) {
      document.getElementById("cc-status").textContent =
        "पहले Character Unlock करें।";
      return;
    }

    const character = {
      ...data,
      id: this.editingId || "char_" + Date.now(),
      locked: true,
      createdAt: existing?.createdAt || new Date().toISOString()
    };

    const index = all.findIndex(c => c.id === character.id);

    if (index >= 0) all[index] = character;
    else all.push(character);

    localStorage.setItem("bhaskar_characters", JSON.stringify(all));

    this.editingId = null;
    document.getElementById("cc-save").textContent = "SAVE CHARACTER";
    document.getElementById("cc-status").textContent =
      "Character सेव हो गया और Identity Lock कर दी गई!";

    this.renderList();
  },

  edit(id) {
    const character = this.getAll().find(c => c.id === id);
    if (!character) return;

    if (character.locked) {
      alert("पहले 🔒 Unlock बटन दबाएँ।");
      return;
    }

    this.editingId = id;

    document.getElementById("cc-name").value = character.name;
    document.getElementById("cc-type").value = character.type;
    document.getElementById("cc-hair").value = character.hair;
    document.getElementById("cc-hairColor").value = character.hairColor;
    document.getElementById("cc-expression").value = character.expression;
    document.getElementById("cc-outfit").value = character.outfit;
    document.getElementById("cc-outfitColor").value = character.outfitColor;

    document.querySelectorAll(".cc-swatch").forEach(b => {
      b.removeAttribute("data-selected");
      if (b.dataset.color === character.skin) {
        b.setAttribute("data-selected", "skin");
      }
    });

    document.getElementById("cc-save").textContent = "UPDATE CHARACTER";
    this.preview();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  toggleLock(id) {
    const all = this.getAll();
    const c = all.find(item => item.id === id);
    if (!c) return;

    c.locked = !c.locked;
    localStorage.setItem("bhaskar_characters", JSON.stringify(all));
    this.renderList();
  },

  deleteCharacter(id) {
    if (!confirm("क्या आप यह Character हटाना चाहते हैं?")) return;

    const all = this.getAll().filter(c => c.id !== id);
    localStorage.setItem("bhaskar_characters", JSON.stringify(all));
    this.renderList();
  },

  renderList() {
    const list = document.getElementById("cc-list");
    const all = this.getAll();

    document.getElementById("cc-count").textContent =
      all.length + " Characters";

    if (!all.length) {
      list.innerHTML = `<div class="cc-empty">अभी कोई Character सेव नहीं है।</div>`;
      return;
    }

    list.innerHTML = all.map(c => `
      <div class="cc-saved">
        <div class="cc-mini" style="background:${this.color(c.outfitColor)}">
          ${this.draw(c)}
        </div>

        <div class="cc-saved-info">
          <b>${this.safe(c.name)}</b>
          <small>${this.safe(c.type)} · ${this.safe(c.outfit)}</small>
          <small>${c.locked ? "🔒 Identity Locked" : "🔓 Editable"}</small>
        </div>

        <div class="cc-saved-actions">
          <button data-action="lock" data-id="${c.id}">
            ${c.locked ? "🔓" : "🔒"}
          </button>
          <button data-action="edit" data-id="${c.id}">Edit</button>
          <button data-action="delete" data-id="${c.id}">Delete</button>
        </div>
      </div>
    `).join("");
  }
};
