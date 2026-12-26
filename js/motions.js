
/* =========================================
   BHASKAR CARTOON STUDIO
   CHARACTER MOTION MODULE
========================================= */

window.BhaskarMotions = (() => {

  const STORAGE_KEY = "bhaskar_motions_v1";

  const library = {
    movement: [
      "idle",
      "walk",
      "run",
      "jump",
      "sit",
      "stand",
      "turn",
      "dance"
    ],

    hands: [
      "wave",
      "raise_hand",
      "point",
      "clap",
      "fold_arms",
      "hands_on_hips"
    ],

    body: [
      "bend",
      "lean_left",
      "lean_right",
      "look_up",
      "look_down",
      "shake_head",
      "nod"
    ],

    emotions: [
      "happy",
      "sad",
      "angry",
      "surprised",
      "scared",
      "laugh",
      "cry",
      "thinking",
      "confused",
      "sleepy"
    ],

    actions: [
      "talk",
      "listen",
      "eat",
      "drink",
      "read",
      "write",
      "work",
      "sleep"
    ]
  };

  function getAll() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
      return [];
    }
  }

  function saveAll(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return items;
  }

  function getLibrary() {
    return JSON.parse(JSON.stringify(library));
  }

  function getPresets() {
    return [
      {
        name: "Normal Standing",
        action: "idle",
        duration: 2
      },
      {
        name: "Walking",
        action: "walk",
        duration: 3
      },
      {
        name: "Running",
        action: "run",
        duration: 2
      },
      {
        name: "Happy Jump",
        action: "jump",
        duration: 2
      },
      {
        name: "Greeting",
        action: "wave",
        duration: 2
      },
      {
        name: "Clapping",
        action: "clap",
        duration: 2
      },
      {
        name: "Talking",
        action: "talk",
        duration: 4
      },
      {
        name: "Laughing",
        action: "laugh",
        duration: 3
      }
    ];
  }

  function addMotion(characterId, sceneId, action, options = {}) {
    if (!characterId || !action) return null;

    const items = getAll();

    const motion = {
      id: crypto.randomUUID(),
      characterId,
      sceneId: sceneId || null,
      action,
      startTime: Math.max(0, Number(options.startTime) || 0),
      duration: Math.max(0.1, Number(options.duration) || 2),
      repeat: options.repeat || false,
      speed: Math.max(0.1, Number(options.speed) || 1),
      createdAt: new Date().toISOString()
    };

    items.push(motion);
    saveAll(items);

    return motion;
  }

  function getByScene(sceneId) {
    return getAll().filter(item => item.sceneId === sceneId);
  }

  function getByCharacter(characterId) {
    return getAll().filter(
      item => item.characterId === characterId
    );
  }

  function updateMotion(id, changes = {}) {
    const items = getAll();
    const index = items.findIndex(item => item.id === id);

    if (index === -1) return null;

    items[index] = {
      ...items[index],
      ...changes,
      id,
      updatedAt: new Date().toISOString()
    };

    saveAll(items);
    return items[index];
  }

  function removeMotion(id) {
    return saveAll(
      getAll().filter(item => item.id !== id)
    );
  }

  function removeCharacterMotions(characterId) {
    return saveAll(
      getAll().filter(
        item => item.characterId !== characterId
      )
    );
  }

  function removeSceneMotions(sceneId) {
    return saveAll(
      getAll().filter(item => item.sceneId !== sceneId)
    );
  }

  function clearAll() {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  }

  return {
    getLibrary,
    getPresets,
    getAll,
    addMotion,
    getByScene,
    getByCharacter,
    updateMotion,
    removeMotion,
    removeCharacterMotions,
    removeSceneMotions,
    clearAll
  };

})();
