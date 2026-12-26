
/* =========================================
   BHASKAR CARTOON STUDIO
   PROFESSIONAL SCENE EDITOR
========================================= */

window.BhaskarScenes = (() => {

  const STORAGE_KEY = "bhaskar_scenes_v1";

  function getAll() {
    try {
      return JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      ) || [];
    } catch (error) {
      console.error("Scene Load Error:", error);
      return [];
    }
  }

  function saveAll(scenes) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(scenes)
      );
      return true;
    } catch (error) {
      console.error("Scene Save Error:", error);
      return false;
    }
  }

  function create(name = "New Scene", options = {}) {

    const scenes = getAll();

    const scene = {
      id: crypto.randomUUID(),
      name,
      background: options.background || null,

      characters: [],
      objects: [],

      settings: {
        width: options.width || 1920,
        height: options.height || 1080,
        aspectRatio: options.aspectRatio || "16:9",
        duration: options.duration || 5,
        weather: options.weather || "Sunny"
      },

      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    scenes.push(scene);

    return saveAll(scenes) ? scene : null;
  }

  function getById(id) {
    return getAll().find(scene => scene.id === id) || null;
  }

  function update(id, changes) {

    const scenes = getAll();
    const index = scenes.findIndex(
      scene => scene.id === id
    );

    if (index === -1) return false;

    scenes[index] = {
      ...scenes[index],
      ...changes,
      id,
      updatedAt: new Date().toISOString()
    };

    return saveAll(scenes);
  }

  function rename(id, name) {
    if (!name || !name.trim()) return false;

    return update(id, {
      name: name.trim()
    });
  }

  function setBackground(id, background) {
    return update(id, { background });
  }

  function addCharacter(sceneId, characterId) {

    const scene = getById(sceneId);
    if (!scene || !characterId) return false;

    const characters = [...(scene.characters || [])];

    if (characters.some(item => item.characterId === characterId)) {
      return false;
    }

    characters.push({
      id: crypto.randomUUID(),
      characterId,
      x: 50,
      y: 80,
      scale: 1,
      rotation: 0,
      visible: true
    });

    return update(sceneId, { characters });
  }

  function addObject(sceneId, objectData) {

    const scene = getById(sceneId);
    if (!scene || !objectData) return null;

    const objects = [...(scene.objects || [])];

    const object = {
      id: crypto.randomUUID(),
      category: objectData.category || "nature",
      name: objectData.name || "New Object",
      asset: objectData.asset || null,
      x: Number(objectData.x ?? 50),
      y: Number(objectData.y ?? 50),
      width: Number(objectData.width ?? 100),
      height: Number(objectData.height ?? 100),
      rotation: 0,
      layer: objects.length,
      visible: true
    };

    objects.push(object);

    return saveAll(
      getAll().map(item =>
        item.id === sceneId
          ? { ...item, objects, updatedAt: new Date().toISOString() }
          : item
      )
    ) ? object : null;
  }

  function updateObject(sceneId, objectId, changes) {

    const scene = getById(sceneId);
    if (!scene) return false;

    const objects = (scene.objects || []).map(object =>
      object.id === objectId
        ? { ...object, ...changes, id: objectId }
        : object
    );

    return update(sceneId, { objects });
  }

  function removeObject(sceneId, objectId) {

    const scene = getById(sceneId);
    if (!scene) return false;

    const objects = (scene.objects || []).filter(
      object => object.id !== objectId
    );

    return update(sceneId, { objects });
  }

  function removeCharacter(sceneId, characterId) {

    const scene = getById(sceneId);
    if (!scene) return false;

    const characters = (scene.characters || []).filter(
      item => item.id !== characterId
    );

    return update(sceneId, { characters });
  }

  function duplicate(id) {

    const original = getById(id);
    if (!original) return null;

    const copy = JSON.parse(JSON.stringify(original));

    delete copy.id;
    delete copy.createdAt;
    delete copy.updatedAt;

    copy.name = original.name + " Copy";

    return createFromData(copy);
  }

  function createFromData(data) {

    const scenes = getAll();

    const scene = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    scenes.push(scene);

    return saveAll(scenes) ? scene : null;
  }

  function remove(id) {
    return saveAll(
      getAll().filter(scene => scene.id !== id)
    );
  }

  function move(id, newIndex) {

    const scenes = getAll();
    const oldIndex = scenes.findIndex(
      scene => scene.id === id
    );

    if (
      oldIndex === -1 ||
      newIndex < 0 ||
      newIndex >= scenes.length
    ) return false;

    const [scene] = scenes.splice(oldIndex, 1);
    scenes.splice(newIndex, 0, scene);

    return saveAll(scenes);
  }

  function exportScene(id) {

    const scene = getById(id);
    if (!scene) return null;

    return JSON.stringify(scene, null, 2);
  }

  function importScene(json) {

    try {
      const data = JSON.parse(json);

      if (
        !data ||
        typeof data !== "object" ||
        !data.name
      ) return null;

      return createFromData(data);

    } catch (error) {
      console.error("Scene Import Error:", error);
      return null;
    }
  }

  return {
    getAll,
    getById,
    create,
    update,
    rename,
    setBackground,
    addCharacter,
    addObject,
    updateObject,
    removeObject,
    removeCharacter,
    duplicate,
    remove,
    move,
    exportScene,
    importScene
  };

})();

console.log("Bhaskar Scene Editor Loaded");
