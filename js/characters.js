
/* =========================================
   BHASKAR CARTOON STUDIO
   UNLIMITED CHARACTER MANAGEMENT
========================================= */

window.BhaskarCharacters = (() => {

  const storage = window.BhaskarStorage;

  const AGE_CATEGORIES = [
    { id: "newborn", name: "Newborn Baby", min: 0, max: 0 },
    { id: "toddler", name: "1–6 Years", min: 1, max: 6 },
    { id: "child", name: "6–12 Years", min: 6, max: 12 },
    { id: "teen", name: "12–20 Years", min: 12, max: 20 },
    { id: "young", name: "20–30 Years", min: 20, max: 30 },
    { id: "adult", name: "30–50 Years", min: 30, max: 50 },
    { id: "old", name: "50+ Years", min: 50, max: 120 }
  ];

  const PROFESSIONS = [
    "Student",
    "Engineer",
    "Police Officer",
    "Farmer",
    "Minister",
    "Doctor",
    "Teacher",
    "Army Officer",
    "Scientist",
    "Businessman",
    "Lawyer",
    "Pilot",
    "Driver",
    "Shopkeeper",
    "Chef",
    "Actor",
    "Singer",
    "Cricketer",
    "Football Player",
    "Architect",
    "Electrician",
    "Carpenter",
    "Journalist",
    "Artist",
    "Other"
  ];

  const GENDERS = [
    { id: "male", name: "Male" },
    { id: "female", name: "Female" }
  ];

  function getAgeCategory(age) {
    if (age === 0) return AGE_CATEGORIES[0];
    if (age <= 6) return AGE_CATEGORIES[1];
    if (age <= 12) return AGE_CATEGORIES[2];
    if (age <= 20) return AGE_CATEGORIES[3];
    if (age <= 30) return AGE_CATEGORIES[4];
    if (age <= 50) return AGE_CATEGORIES[5];
    return AGE_CATEGORIES[6];
  }

  function create(data = {}) {
    if (!storage) {
      throw new Error("Storage module not loaded");
    }

    const age = Math.max(0, Number(data.age) || 0);

    const character = {
      name: data.name || "My Character",
      gender: data.gender || "male",
      age,
      ageCategory: getAgeCategory(age).id,
      profession: data.profession || "Student",

      identity: {
        face: data.face || {},
        skinTone: data.skinTone || "#d69b75",
        eyeColor: data.eyeColor || "#35251d",
        bodyType: data.bodyType || "normal"
      },

      appearance: {
        hairstyle: data.hairstyle || "default",
        hairColor: data.hairColor || "#211711",
        beard: data.beard || "none",
        clothing: data.clothing || "default",
        clothingColor: data.clothingColor || "#2563eb",
        accessories: data.accessories || []
      },

      lifeJourney: [
        {
          age,
          profession: data.profession || "Student",
          createdAt: new Date().toISOString()
        }
      ],

      description: data.description || "",
      tags: data.tags || []
    };

    return storage.createCharacter(character);
  }

  function getAll() {
    return storage.getCharacters();
  }

  function getById(id) {
    return getAll().find(character => character.id === id) || null;
  }

  function update(id, changes) {
    const character = getById(id);
    if (!character) return false;

    const updated = { ...changes };

    if (updated.age !== undefined) {
      updated.age = Math.max(0, Number(updated.age) || 0);
      updated.ageCategory = getAgeCategory(updated.age).id;
    }

    return storage.updateCharacter(id, updated);
  }

  function growUp(id, newAge) {
    const character = getById(id);
    if (!character) return false;

    const age = Math.max(
      character.age,
      Number(newAge) || character.age
    );

    const journey = [
      ...(character.lifeJourney || []),
      {
        age,
        profession: character.profession,
        createdAt: new Date().toISOString()
      }
    ];

    return update(id, {
      age,
      ageCategory: getAgeCategory(age).id,
      lifeJourney: journey
    });
  }

  function changeProfession(id, profession) {
    const character = getById(id);
    if (!character) return false;

    const journey = [
      ...(character.lifeJourney || []),
      {
        age: character.age,
        profession,
        createdAt: new Date().toISOString()
      }
    ];

    return update(id, {
      profession,
      lifeJourney: journey
    });
  }

  function duplicate(id) {
    const original = getById(id);
    if (!original) return null;

    const copy = JSON.parse(JSON.stringify(original));

    delete copy.id;
    delete copy.createdAt;
    delete copy.updatedAt;

    copy.name = original.name + " Copy";

    return storage.createCharacter(copy);
  }

  function remove(id) {
    return storage.deleteCharacter(id);
  }

  function search(query) {
    const value = String(query || "").toLowerCase();

    return getAll().filter(character =>
      character.name.toLowerCase().includes(value) ||
      character.profession.toLowerCase().includes(value)
    );
  }

  return {
    AGE_CATEGORIES,
    PROFESSIONS,
    GENDERS,
    getAgeCategory,
    create,
    getAll,
    getById,
    update,
    growUp,
    changeProfession,
    duplicate,
    remove,
    search
  };

})();

console.log("Bhaskar Character System Loaded");
