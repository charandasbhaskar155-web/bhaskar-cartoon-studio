
/* ==========================================
   BHASKAR CARTOON STUDIO
   ENVIRONMENT & BACKGROUND SYSTEM
========================================== */

window.BhaskarEnvironment = (() => {

  // ENVIRONMENT LIBRARY
  const library = {
    nature: [
      "Forest", "Jungle", "Dense Jungle", "Green Garden",
      "Flower Garden", "Grassland", "Desert", "Snow Land",
      "Bamboo Forest", "Tropical Forest"
    ],

    trees: [
      "Mango Tree", "Banyan Tree", "Peepal Tree",
      "Neem Tree", "Coconut Tree", "Banana Tree",
      "Palm Tree", "Pine Tree", "Apple Tree",
      "Bamboo", "Small Tree", "Dry Tree"
    ],

    plants: [
      "Green Plant", "Flower Plant", "Rose Plant",
      "Sunflower", "Lotus", "Tulsi Plant",
      "Grass", "Bush", "Thorny Bush",
      "Climbing Vine", "Small Shrub"
    ],

    mountains: [
      "Small Hill", "Green Mountain", "Rocky Mountain",
      "Snow Mountain", "Mountain Range", "Valley",
      "Cave", "Rock Formation", "Cliff"
    ],

    water: [
      "River", "Small River", "Stream", "Waterfall",
      "Large Waterfall", "Pond", "Lake", "Water Canal",
      "Water Waves", "Small Drain", "Water Pool"
    ],

    village: [
      "Indian Village", "Village Road", "Mud House",
      "Village Pond", "Village Market", "Farm House",
      "Village Field", "Village Courtyard"
    ],

    buildings: [
      "Modern House", "School", "College",
      "Hospital", "Police Station", "Office",
      "Engineering College", "Government Building",
      "Market", "Shopping Mall"
    ],

    objects: [
      "Stone", "Large Rock", "Small Rock",
      "Wooden Bridge", "Fence", "Bench",
      "Street Light", "Road", "Footpath",
      "Garden Gate", "Wooden Cart"
    ],

    sky: [
      "Blue Sky", "Cloudy Sky", "Sunset",
      "Sunrise", "Night Sky", "Starry Sky",
      "Rainy Sky", "Stormy Sky", "Snowy Sky"
    ]
  };

  // WEATHER OPTIONS
  const weather = [
    "Sunny",
    "Cloudy",
    "Rainy",
    "Storm",
    "Snowfall",
    "Fog",
    "Windy",
    "Sunset",
    "Sunrise",
    "Night"
  ];

  // SCENE BACKGROUND MANAGEMENT
  const scenes = new Map();

  function createScene(sceneId, options = {}) {
    if (!sceneId) return false;

    scenes.set(sceneId, {
      id: sceneId,
      background: options.background || null,
      objects: options.objects || [],
      weather: options.weather || "Sunny",
      createdAt: new Date().toISOString()
    });

    return getScene(sceneId);
  }

  function getScene(sceneId) {
    const scene = scenes.get(sceneId);
    return scene ? structuredClone(scene) : null;
  }

  function setBackground(sceneId, background) {
    const scene = scenes.get(sceneId);
    if (!scene) return false;

    scene.background = background;
    return true;
  }

  function addObject(sceneId, object) {
    const scene = scenes.get(sceneId);
    if (!scene || !object) return false;

    scene.objects.push({
      id: crypto.randomUUID(),
      ...object
    });

    return true;
  }

  function removeObject(sceneId, objectId) {
    const scene = scenes.get(sceneId);
    if (!scene) return false;

    scene.objects = scene.objects.filter(
      item => item.id !== objectId
    );

    return true;
  }

  function updateWeather(sceneId, condition) {
    const scene = scenes.get(sceneId);
    if (!scene || !weather.includes(condition)) return false;

    scene.weather = condition;
    return true;
  }

  function exportScene(sceneId) {
    const scene = scenes.get(sceneId);
    if (!scene) return null;

    return JSON.stringify(scene, null, 2);
  }

  function importScene(json) {
    try {
      const scene = JSON.parse(json);

      if (!scene.id || !Array.isArray(scene.objects)) {
        return false;
      }

      scenes.set(scene.id, scene);
      return getScene(scene.id);

    } catch (error) {
      console.error("Scene Import Error:", error);
      return false;
    }
  }

  // CUSTOM BACKGROUND IMAGE IMPORT
  function importBackground(file) {
    return new Promise((resolve, reject) => {

      if (!file || !file.type.startsWith("image/")) {
        reject(new Error("Please select an image file."));
        return;
      }

      if (file.size > 15 * 1024 * 1024) {
        reject(new Error("Image size must be under 15 MB."));
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        resolve({
          id: crypto.randomUUID(),
          name: file.name,
          type: file.type,
          dataUrl: reader.result,
          importedAt: new Date().toISOString()
        });
      };

      reader.onerror = () => {
        reject(new Error("Unable to read image."));
      };

      reader.readAsDataURL(file);
    });
  }

  function getLibrary() {
    return structuredClone(library);
  }

  function getCategories() {
    return Object.keys(library);
  }

  return {
    library,
    weather,
    createScene,
    getScene,
    setBackground,
    addObject,
    removeObject,
    updateWeather,
    exportScene,
    importScene,
    importBackground,
    getLibrary,
    getCategories
  };

})();

console.log("Bhaskar Environment Studio Loaded");
