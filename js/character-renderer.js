
/* =========================================
   BHASKAR CARTOON STUDIO
   2D CHARACTER RENDERER
========================================= */

window.BhaskarCharacterRenderer = (() => {

  const skins = {
    light: "#f3c9a5",
    medium: "#d99b70",
    brown: "#a96d49",
    dark: "#75452f"
  };

  const professionColors = {
    student: "#2876d2",
    doctor: "#ffffff",
    nurse: "#f4f4f4",
    police: "#243c75",
    teacher: "#8b5b36",
    farmer: "#3e8b45",
    engineer: "#e28b32",
    army: "#526b3e",
    minister: "#713b8f",
    lawyer: "#292929",
    pilot: "#334c79",
    chef: "#eeeeee",
    business: "#263c58",
    other: "#d5ad66"
  };

  function cleanColor(value, fallback) {
    if (typeof value === "string" &&
        /^#[0-9a-fA-F]{6}$/.test(value)) {
      return value;
    }
    return fallback;
  }

  function getHair(character) {
    const style = String(
      character.hairStyle || "short"
    ).toLowerCase();

    if (style.includes("long")) {
      return `
        <path d="M115 104 Q95 42 150 35
          Q205 35 185 104
          L195 180 Q180 195 174 165
          L172 90 Q150 75 130 90
          L128 165 Q112 195 103 175 Z"
          fill="HAIR"/>
        <path d="M112 87 Q115 35 151 35
          Q190 34 188 87
          Q170 65 150 69
          Q128 65 112 87 Z"
          fill="HAIR"/>
      `;
    }

    if (style.includes("curly")) {
      return `
        <g fill="HAIR">
          <circle cx="119" cy="72" r="19"/>
          <circle cx="136" cy="53" r="19"/>
          <circle cx="158" cy="48" r="20"/>
          <circle cx="178" cy="61" r="19"/>
          <circle cx="190" cy="81" r="17"/>
          <path d="M108 78 Q150 43 192 78
            L183 100 L117 100 Z"/>
        </g>
      `;
    }

    if (style.includes("bald")) {
      return "";
    }

    if (style.includes("spiky")) {
      return `
        <path d="M110 93 L108 56 L128 70
          L132 38 L151 65 L169 35
          L174 70 L195 53 L188 101
          Z" fill="HAIR"/>
      `;
    }

    return `
      <path d="M110 100 Q101 44 150 38
        Q199 42 190 101
        Q175 72 151 75
        Q127 73 110 100 Z"
        fill="HAIR"/>
    `;
  }

  function getClothes(character) {
    const profession = String(
      character.profession || "student"
    ).toLowerCase();

    const color = cleanColor(
      character.appearance?.dressColor,
      professionColors[profession] || "#2876d2"
    );

    if (profession === "doctor" || profession === "nurse") {
      return `
        <path d="M105 180 L195 180 L218 310
          L82 310 Z" fill="${color}" stroke="#333" stroke-width="2"/>
        <path d="M140 181 L150 210 L160 181"
          fill="#ffffff" stroke="#777"/>
        <path d="M150 222 L150 250 M138 236 L162 236"
          stroke="#d33" stroke-width="5"/>
      `;
    }

    if (profession === "police") {
      return `
        <path d="M105 180 L195 180 L218 310
          L82 310 Z" fill="${color}" stroke="#222" stroke-width="2"/>
        <path d="M120 185 L150 205 L180 185"
          fill="none" stroke="#d5ad66" stroke-width="4"/>
        <circle cx="170" cy="225" r="9" fill="#d5ad66"/>
      `;
    }

    if (profession === "farmer") {
      return `
        <path d="M105 180 L195 180 L218 310
          L82 310 Z" fill="${color}" stroke="#333" stroke-width="2"/>
        <path d="M108 190 L192 190"
          stroke="#d5ad66" stroke-width="7"/>
      `;
    }

    return `
      <path d="M105 180 L195 180 L218 310
        L82 310 Z" fill="${color}" stroke="#333" stroke-width="2"/>
      <path d="M150 190 L150 300"
        stroke="#ffffff" stroke-opacity=".25" stroke-width="3"/>
    `;
  }

  function render(character = {}, options = {}) {

    const appearance = character.appearance || {};

    const skin = cleanColor(
      appearance.skinColor,
      "#e9b58b"
    );

    const hair = cleanColor(
      appearance.hairColor,
      "#29201c"
    );

    const gender = character.gender || "Male";
    const name = String(character.name || "Character");

    const hairSVG = getHair(character).replaceAll("HAIR", hair);
    const clothes = getClothes(character);

    const beard = gender === "Male"
      ? `<path d="M130 139 Q150 163 170 139
          Q166 170 150 172 Q134 170 130 139 Z"
          fill="${hair}" opacity=".45"/>`
      : "";

    return `
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 300 400"
        role="img"
        aria-label="${name.replace(/[&<>"']/g, "")}"
        width="100%"
        height="100%"
      >

        <defs>
          <linearGradient id="skinGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${skin}"/>
            <stop offset="100%" stop-color="${skin}" stop-opacity=".85"/>
          </linearGradient>

          <linearGradient id="shirtGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" stop-opacity=".15"/>
            <stop offset="100%" stop-color="#000000" stop-opacity=".12"/>
          </linearGradient>
        </defs>

        <!-- Shadow -->
        <ellipse cx="150" cy="375" rx="65" ry="12"
          fill="#000000" opacity=".15"/>

        <!-- Legs -->
        <path d="M112 290 L145 290 L139 365
          L113 365 Z" fill="#26354b"/>

        <path d="M155 290 L188 290 L187 365
          L161 365 Z" fill="#26354b"/>

        <!-- Shoes -->
        <path d="M108 357 Q130 350 143 365
          L143 378 L102 378 Q98 367 108 357 Z"
          fill="#252525"/>

        <path d="M159 365 Q176 350 192 357
          L199 378 L158 378 Z"
          fill="#252525"/>

        <!-- Body -->
        ${clothes}

        <path d="M105 185 L75 265"
          stroke="${skin}" stroke-width="22"
          stroke-linecap="round"/>

        <path d="M195 185 L225 265"
          stroke="${skin}" stroke-width="22"
          stroke-linecap="round"/>

        <!-- Hands -->
        <circle cx="74" cy="271" r="12" fill="${skin}"/>
        <circle cx="226" cy="271" r="12" fill="${skin}"/>

        <!-- Neck -->
        <rect x="135" y="155" width="30" height="38"
          rx="10" fill="${skin}"/>

        <!-- Ears -->
        <ellipse cx="107" cy="115" rx="13" ry="20"
          fill="${skin}"/>

        <ellipse cx="193" cy="115" rx="13" ry="20"
          fill="${skin}"/>

        <!-- Face -->
        <ellipse cx="150" cy="112" rx="45" ry="57"
          fill="url(#skinGradient)"
          stroke="#8a5b42" stroke-width="1.5"/>

        <!-- Hair -->
        ${hairSVG}

        <!-- Eyes -->
        <ellipse cx="133" cy="112" rx="5" ry="7" fill="#29201c"/>
        <ellipse cx="167" cy="112" rx="5" ry="7" fill="#29201c"/>

        <circle cx="134" cy="110" r="1.5" fill="#ffffff"/>
        <circle cx="168" cy="110" r="1.5" fill="#ffffff"/>

        <!-- Eyebrows -->
        <path d="M124 99 Q134 93 143 99"
          fill="none" stroke="${hair}" stroke-width="3"
          stroke-linecap="round"/>

        <path d="M157 99 Q167 93 177 99"
          fill="none" stroke="${hair}" stroke-width="3"
          stroke-linecap="round"/>

        <!-- Nose -->
        <path d="M150 115 L145 130 L153 131"
          fill="none" stroke="#9c684c"
          stroke-width="2" stroke-linecap="round"/>

        <!-- Mouth -->
        <path d="M137 143 Q150 153 163 143"
          fill="none" stroke="#9c4545"
          stroke-width="3" stroke-linecap="round"/>

        <!-- Beard -->
        ${beard}

        <!-- Clothing shine -->
        <path d="M105 180 L195 180 L218 310
          L82 310 Z"
          fill="url(#shirtGradient)"/>

      </svg>
    `;
  }

  return {
    render
  };

})();
