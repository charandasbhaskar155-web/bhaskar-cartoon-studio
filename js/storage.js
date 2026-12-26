
/* =====================================
   BHASKAR CARTOON STUDIO
   STORAGE MANAGEMENT SYSTEM
===================================== */

window.BhaskarStorage = (() => {

  const KEYS = {
    projects: "bhaskar_projects",
    characters: "bhaskar_characters",
    backgrounds: "bhaskar_backgrounds",
    settings: "bhaskar_settings"
  };

  function get(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
      console.error("Storage Error:", error);
      return [];
    }
  }

  function save(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("Save Error:", error);
      return false;
    }
  }

  function createItem(key, data) {
    const items = get(key);

    const item = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...data
    };

    items.push(item);

    return save(key, items) ? item : null;
  }

  function updateItem(key, id, changes) {
    const items = get(key);
    const index = items.findIndex(item => item.id === id);

    if (index === -1) return false;

    items[index] = {
      ...items[index],
      ...changes,
      id,
      updatedAt: new Date().toISOString()
    };

    return save(key, items);
  }

  function deleteItem(key, id) {
    const items = get(key);
    return save(
      key,
      items.filter(item => item.id !== id)
    );
  }

  return {

    getProjects: () => get(KEYS.projects),
    getCharacters: () => get(KEYS.characters),
    getBackgrounds: () => get(KEYS.backgrounds),

    createProject: data => createItem(KEYS.projects, data),
    createCharacter: data => createItem(KEYS.characters, data),
    createBackground: data => createItem(KEYS.backgrounds, data),

    updateProject: (id, data) => updateItem(KEYS.projects, id, data),
    updateCharacter: (id, data) => updateItem(KEYS.characters, id, data),
    updateBackground: (id, data) => updateItem(KEYS.backgrounds, id, data),

    deleteProject: id => deleteItem(KEYS.projects, id),
    deleteCharacter: id => deleteItem(KEYS.characters, id),
    deleteBackground: id => deleteItem(KEYS.backgrounds, id)

  };

})();

console.log("Bhaskar Storage System Loaded");
