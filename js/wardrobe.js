
/* =========================================
   BHASKAR CARTOON STUDIO
   HAIRSTYLE & DRESS LIBRARY
========================================= */

window.BhaskarWardrobe = (() => {

  // HAIRSTYLE LIBRARY
  const hairstyles = [
    "Classic Short", "Side Part", "Crew Cut", "Buzz Cut",
    "French Crop", "Textured Crop", "Ivy League", "Caesar Cut",
    "Undercut", "High Fade", "Low Fade", "Mid Fade",
    "Taper Fade", "Pompadour", "Quiff", "Slick Back",
    "Spiky Hair", "Messy Hair", "Curly Short", "Wavy Short",
    "Medium Waves", "Long Waves", "Straight Long", "Curly Long",
    "Layered Hair", "Shoulder Length", "Bob Cut", "Pixie Cut",
    "Lob Cut", "Blunt Bob", "Asymmetrical Bob", "Bangs",
    "Side Bangs", "Curtain Bangs", "French Bob", "Shag Cut",
    "Wolf Cut", "Mullet", "Afro", "Dreadlocks",
    "Cornrows", "Box Braids", "Twist Braids", "Dutch Braid",
    "French Braid", "Fishtail Braid", "Single Braid", "Double Braids",
    "High Ponytail", "Low Ponytail", "Side Ponytail", "Bubble Ponytail",
    "High Bun", "Low Bun", "Messy Bun", "Top Knot",
    "Double Bun", "Braided Bun", "Traditional Bun", "Chignon",
    "Half Up Half Down", "Half Ponytail", "Pigtails", "Space Buns",
    "Traditional Indian Hair", "Juda Hairstyle", "Floral Bun",
    "Wedding Hairstyle", "Party Hairstyle", "School Hairstyle",
    "College Hairstyle", "Professional Hairstyle", "Military Cut",
    "Bald", "Receding Hairline", "Grey Short Hair", "White Long Hair",
    "Old Man Side Part", "Old Woman Bun", "Silver Waves",
    "Curly Bob", "Natural Curls", "Loose Curls", "Tight Curls",
    "Beach Waves", "Straight Fringe", "Feather Cut", "Step Cut",
    "Layered Bob", "Korean Two Block", "Korean Curtain Hair",
    "Modern Fade", "Long Ponytail", "Classic Comb Over",
    "Textured Quiff", "Soft Waves", "Traditional Plait",
    "Vintage Waves", "Elegant Updo", "Natural Short Hair"
  ];

  // AGE GROUPS
  const ageGroups = [
    "newborn", "toddler", "child",
    "teen", "young", "adult", "old"
  ];

  // PROFESSION DRESS LIBRARY
  const dresses = {
    newborn: [
      "Baby Romper", "Baby Sleepsuit", "Baby Gown",
      "Baby Onesie", "Baby Traditional Dress",
      "Baby Party Dress", "Baby Winter Suit"
    ],

    school: [
      "School Uniform", "School Sports Uniform",
      "School Blazer", "School House Uniform",
      "School Traditional Uniform"
    ],

    college: [
      "College Casual", "College Formal",
      "College Uniform", "Graduation Gown",
      "College Sports Dress"
    ],

    police: [
      "Police Uniform", "Traffic Police Uniform",
      "Police Formal Uniform", "Police Winter Uniform",
      "Police Training Uniform"
    ],

    army: [
      "Army Combat Uniform", "Army Formal Uniform",
      "Army Training Uniform", "Army Winter Uniform"
    ],

    engineer: [
      "Engineer Safety Uniform", "Construction Safety Dress",
      "Engineer Formal Dress", "Industrial Workwear",
      "Site Engineer Dress"
    ],

    farmer: [
      "Traditional Farmer Dress", "Dhoti Kurta",
      "Shirt Pajama", "Field Work Dress",
      "Farmer Winter Dress"
    ],

    doctor: [
      "Doctor White Coat", "Surgeon Uniform",
      "Medical Scrubs", "Hospital Formal Dress"
    ],

    nurse: [
      "Nurse Uniform", "Medical Scrubs",
      "Nurse White Dress"
    ],

    minister: [
      "Minister Kurta Pajama", "Political Formal Dress",
      "Nehru Jacket", "Traditional White Dress"
    ],

    teacher: [
      "Teacher Formal Dress", "Teacher Casual Dress",
      "Traditional Teacher Dress"
    ],

    lawyer: [
      "Lawyer Black Coat", "Court Formal Dress"
    ],

    pilot: [
      "Pilot Uniform", "Airline Formal Uniform"
    ],

    chef: [
      "Chef Coat", "Chef Apron", "Kitchen Uniform"
    ],

    business: [
      "Business Suit", "Formal Shirt Pant",
      "Business Casual", "Blazer"
    ],

    traditional: [
      "Kurta Pajama", "Dhoti Kurta", "Sherwani",
      "Saree", "Salwar Suit", "Lehenga",
      "Anarkali Suit", "Churidar",
      "Chhattisgarhi Traditional Dress",
      "Traditional Wedding Dress"
    ],

    modern: [
      "T-Shirt Jeans", "Shirt Pant", "Hoodie",
      "Jacket Jeans", "Casual Dress", "Party Wear",
      "Winter Wear", "Sports Wear", "Denim Outfit"
    ],

    other: [
      "Shopkeeper Dress", "Driver Uniform",
      "Electrician Uniform", "Carpenter Workwear",
      "Scientist Lab Coat", "Journalist Dress",
      "Artist Outfit", "Cricketer Uniform",
      "Football Uniform", "Security Guard Uniform"
    ]
  };

  // CLOTHING COLOR LIBRARY (50 COLORS)
  const colors = [
    "#FF0000", "#CC0000", "#FF4500", "#FF8000",
    "#FFA500", "#FFD700", "#FFFF00", "#ADFF2F",
    "#00FF00", "#008000", "#006400", "#00FFFF",
    "#00CED1", "#0000FF", "#00008B", "#4169E1",
    "#800080", "#9932CC", "#FF00FF", "#FF69B4",
    "#FFC0CB", "#FF1493", "#A52A2A", "#8B4513",
    "#D2691E", "#DEB887", "#F5DEB3", "#FFFFFF",
    "#F5F5F5", "#D3D3D3", "#808080", "#404040",
    "#000000", "#191970", "#2F4F4F", "#708090",
    "#B22222", "#DC143C", "#E6E6FA", "#E0FFFF",
    "#F0E68C", "#BDB76B", "#556B2F", "#20B2AA",
    "#87CEEB", "#4682B4", "#C71585", "#DAA520",
    "#CD853F", "#DDA0DD"
  ];

  // PROFESSION LIST
  const professions = [
    "student", "police", "army", "engineer",
    "farmer", "doctor", "nurse", "minister",
    "teacher", "lawyer", "pilot", "chef",
    "business", "traditional", "modern", "other"
  ];

  function getHairstyles(gender, ageGroup) {
    return hairstyles.map((name, index) => ({
      id: "hair_" + (index + 1),
      name,
      gender: gender || "all",
      ageGroup: ageGroup || "all"
    }));
  }

  function getDresses(profession) {
    const key = String(profession || "modern").toLowerCase();

    if (dresses[key]) return [...dresses[key]];

    return [
      ...(dresses.modern || []),
      ...(dresses.traditional || [])
    ];
  }

  function getColors() {
    return colors.map((color, index) => ({
      id: index + 1,
      hex: color
    }));
  }

  function getAllDresses() {
    return Object.entries(dresses).flatMap(([category, items]) =>
      items.map(name => ({ category, name }))
    );
  }

  function addCustomDress(category, name) {
    if (!category || !name) return false;

    if (!dresses[category]) {
      dresses[category] = [];
    }

    if (dresses[category].includes(name)) return false;

    dresses[category].push(name);
    return true;
  }

  function addCustomHairstyle(name) {
    if (!name || hairstyles.includes(name)) return false;

    hairstyles.push(name);
    return true;
  }

  return {
    ageGroups,
    professions,
    getHairstyles,
    getDresses,
    getColors,
    getAllDresses,
    addCustomDress,
    addCustomHairstyle
  };

})();

console.log("Bhaskar Wardrobe Library Loaded");
