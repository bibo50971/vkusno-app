(function (global) {
  var RECIPES_KEY = 'vkusno_recipes';
  var COMMENTS_KEY = 'vkusno_comments';
  var MESSAGES_KEY = 'vkusno_messages';
  var FAVORITES_KEY = 'vkusno_favorites';
  var SHOPPING_KEY = 'vkusno_shopping_list';
  var MEAL_PLAN_KEY = 'vkusno_meal_plan';
  var SUPPORT_KEY = 'vkusno_support_tickets';
  var SEED_DONE_KEY = 'vkusno_seeded_v1';
  var PREMIUM_KEY = 'vkusno_premium';
  var WEEK_DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  function readList(key) {
    try {
      var data = JSON.parse(localStorage.getItem(key));
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function writeList(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
  }

  function makeId(prefix) {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  function currentIsAdmin() {
    var u = VkusnoAuth.getCurrentUser();
    return !!u && u.role === 'admin';
  }

  function makeRatings(fives, fours, threes) {
    var ratings = {};
    var i = 0;
    for (var a = 0; a < fives; a++) ratings['seed_' + (i++)] = 5;
    for (var b = 0; b < fours; b++) ratings['seed_' + (i++)] = 4;
    for (var c = 0; c < (threes || 0); c++) ratings['seed_' + (i++)] = 3;
    return ratings;
  }

  function seedRecipesIfEmpty() {
    try {
      if (localStorage.getItem(SEED_DONE_KEY)) return;
      var existing = readList(RECIPES_KEY);
      if (existing.length > 0) {
        localStorage.setItem(SEED_DONE_KEY, '1');
        return;
      }

      var now = Date.now();
      var seeds = [
        {
          title: 'Томат пен райхан пастасы',
          category: 'Түскі ас',
          time: '20 мин',
          season: 'summer',
          description: 'Ингредиенттер:\n• Спагетти — 200 г\n• Пияз — 1 дана\n• Томат пастасы — 3-4 ас қасық\n• Зәйтүн майы — 2-3 ас қасық\n• Тұз бен бұрыш — дәміне қарай\n• Райхан (безендіруге) — дәміне қарай\n\nДайындау:\n1. Спагеттиді қаптамадағы нұсқаулық бойынша қайнатыңыз.\n2. Пиязды турап, зәйтүн майында алтын түске дейін қуырыңыз.\n3. Томат пастасын қосып, пиязбен араластырып 1-2 минут қуырыңыз.\n4. Аздап су қосып, тұздап-бұрыштап 3-5 минут бұқтырыңыз.\n5. Дайын спагеттиді соуспен араластырып, тәрелкеге салып, райханмен безендіріп беріңіз.',
          image: 'assets/recipes/pasta.webp',
          video: 'assets/videos/tomato-basil-pasta.mp4',
          videoChapters: [0, 30, 53, 70, 83],
          ratings: makeRatings(6, 6),
        },
        {
          title: 'Жидекті сұлы ботқасы',
          category: 'Таңғы ас',
          time: '5-10 мин',
          season: 'winter',
          description: 'Ингредиенттер:\n• Жылдам сұлы жармасы — 25 г\n• Сүт — 100 мл\n• Жаңа піскен жидек — 50 г\n• Қант пен сары май — дәміне қарай\n\nДайындау:\n1. Сүтті плитаға қойыңыз.\n2. Қайнағанда сұлы жармасын салып, араластырып 2-3 минут қайнатыңыз.\n3. Тәрелкеге салып, жаңа жидекпен безендіріп, дәміне қарай қант пен май қосыңыз.',
          image: 'assets/recipes/oat.webp',
          video: 'assets/videos/oat-porridge.mp4',
          videoChapters: [0, 27, 50],
          ratings: makeRatings(8, 0),
        },
        {
          title: 'Асқабақ крем-супы',
          category: 'Түскі ас',
          time: '1 сағат',
          season: 'autumn',
          description: 'Ингредиенттер:\n• Асқабақ — 500 г\n• Картоп — 2 дана\n• Сәбіз — 1 дана\n• Пияз — 1 дана\n• Сарымсақ — 1 тісі\n• Су — 1 л (немесе көкөніс сорпасы)\n• Қаймақ — 100 мл\n• Тұз бен бұрыш — дәміне қарай\n• Асқабақ тұқымы — беруге арналған\n\nДайындау:\n1. Асқабақты, картопты, сәбізді қабығынан тазалап, бөліктеп тураңыз; пияз бен сарымсақты ұсақтаңыз.\n2. Пиязды қазанда 5 минуттай қуырыңыз.\n3. Асқабақ, картоп, сәбізді қосып, суды құйыңыз. Қақпақпен жауып, көкөністер жұмсарғанша 20 минут пісіріңіз.\n4. Оттан алып, блендермен біртекті болғанша үгітіп, қаймақты қосып араластырыңыз.\n5. Тәрелкелерге құйып, асқабақ тұқымымен безендіріп, дереу беріңіз.',
          image: 'assets/recipes/pumpkin-soup.webp',
          video: 'assets/videos/pumpkin-soup.mp4',
          videoChapters: [30, 65, 105, 148, 205],
          ratings: makeRatings(5, 5, 5),
        },
        {
          title: 'Грек салаты',
          category: 'Түскі ас',
          time: '30 мин',
          season: 'summer',
          description: 'Ингредиенттер:\n• Салат жапырақтары — бір бума\n• Қызыл пияз — 1/2 дана\n• Шие қызанақ — 200 г\n• Сары болгар бұрышы — 1 дана\n• Қияр — 1 дана\n• Қара зәйтүн — 50 г\n• Фета ірімшігі — 150 г\n• Лимон — 1/2 дана\n• Кептірілген орегано — 1 ш қасық\n• Зәйтүн майы — 3 ас қасық\n• Тұз бен қара бұрыш — дәміне қарай\n\nДайындау:\n1. Салат жапырақтарын қолмен үзіп, үлкен тостаған ыдысқа салыңыз. Үстіне жіңішке туралған пиязды, қызанақты, бұрыш пен қиярды қосыңыз.\n2. Қара зәйтүн мен текшелеп туралған фетаны салатқа қосыңыз.\n3. Бөлек ыдыста лимон шырынын, орегано, тұз бен бұрышты араластырып, үстіне зәйтүн майын құя отырып шайқаңыз.\n4. Соусты салатқа құйып, ақырын араластырыңыз.\n5. Дереу дастарханға беріңіз.',
          image: 'assets/recipes/greek-salad.jpg',
          video: 'assets/videos/greek-salad.mp4',
          videoChapters: [5, 65, 85, 110, 125],
          ratings: makeRatings(16, 4),
        },
        {
          title: 'Розмаринді тауық',
          category: 'Кешкі ас',
          time: '40 мин + маринад',
          season: 'winter',
          description: 'Ингредиенттер:\n• Тауық сандары — 4 дана\n• Жаңа розмарин — бірнеше бұтақша\n• Сарымсақ — 2-3 тісі\n• Лимон (қабығы мен шырыны) — 1 дана\n• Зәйтүн майы — 2 ас қасық\n• Тұз бен бұрыш — дәміне қарай\n\nДайындау:\n1. Зәйтүн майын, лимон қабығы мен шырынын, ұсақталған сарымсақ пен розмаринді араластырып, тұздап-бұрыштаңыз.\n2. Тауық сандарын маринадпен сылап, 30 минутқа қалдырыңыз.\n3. Духовканы 200°C-қа дейін қыздырыңыз.\n4. Сандарды пішінге салып, үстіне розмарин бұтақшаларын жайыңыз.\n5. Қызғылт қабыршақ пайда болғанша және дайын болғанша 40 минут пісіріңіз.',
          image: 'assets/recipes/chicken.jpg',
          video: 'assets/videos/rosemary-chicken.mp4',
          videoChapters: [8, 17, 23, 24, 25],
          ratings: makeRatings(4, 6, 1),
        },
        {
          title: 'Алма шарлоткасы',
          category: 'Нан-тоқаш',
          time: '50 мин',
          season: 'autumn',
          description: 'Ингредиенттер:\n• Ұн — 1 стақан\n• Қант — 1 стақан\n• Жұмыртқа — 3 дана\n• Алма — 3-4 дана\n• Ваниль — дәміне қарай\n• Сода — бір шымшым\n\nДайындау:\n1. Жұмыртқаны миксермен, біртіндеп қант қоса отырып, қоспа ағарғанша шайқаңыз.\n2. Ұнды содамен және ванильмен елеп, жұмыртқа қоспасына ақырын араластырыңыз.\n3. Алманы жуып, екіге бөліп, ішін алып тастап, текшелеп тураңыз.\n4. Алманы қамырға ақырын араластырып, майланған пішінге құйыңыз.\n5. 190°C-та алтын түсті қабыршақ пайда болғанша 30 минут пісіріңіз.',
          image: 'assets/recipes/charlotte.webp',
          video: 'assets/videos/apple-charlotte.mp4',
          videoChapters: [21, 41, 55, 73, 91],
          ratings: makeRatings(16, 2),
        },
      ];

      var recipes = seeds.map(function (s, i) {
        return {
          id: makeId('recipe'),
          title: s.title,
          category: s.category,
          time: s.time,
          season: s.season || null,
          description: s.description,
          image: s.image || null,
          video: s.video || null,
          videoChapters: s.videoChapters || null,
          authorEmail: null,
          authorName: 'Вкусно',
          createdAt: now - (seeds.length - i) * 1000,
          status: 'approved',
          ratings: s.ratings,
        };
      });

      writeList(RECIPES_KEY, recipes);
      localStorage.setItem(SEED_DONE_KEY, '1');
    } catch (e) {
      // ignore seeding errors (e.g. localStorage unavailable)
    }
  }

  // ---------- Time / ingredient filtering helpers ----------

  function parseTimeMinutes(timeStr) {
    if (!timeStr) return null;
    var hourMatch = timeStr.match(/(\d+)\s*(?:сағат|час|hour)/i);
    if (hourMatch) return parseInt(hourMatch[1], 10) * 60;

    var rangeMatch = timeStr.match(/(\d+)\s*-\s*(\d+)/);
    if (rangeMatch) {
      return Math.round((parseInt(rangeMatch[1], 10) + parseInt(rangeMatch[2], 10)) / 2);
    }

    var numMatch = timeStr.match(/(\d+)/);
    return numMatch ? parseInt(numMatch[1], 10) : null;
  }

  function getDifficulty(recipe) {
    var minutes = parseTimeMinutes(recipe.time);
    if (minutes === null) return 'medium';
    if (minutes <= 20) return 'easy';
    if (minutes <= 60) return 'medium';
    return 'hard';
  }

  function readPremiumMap() {
    try {
      var data = JSON.parse(localStorage.getItem(PREMIUM_KEY));
      return data && typeof data === 'object' ? data : {};
    } catch (e) {
      return {};
    }
  }

  function isPremium(email) {
    if (!email) return false;
    return !!readPremiumMap()[email.toLowerCase()];
  }

  function setPremium(email, value) {
    if (!email) return;
    var map = readPremiumMap();
    if (value) {
      map[email.toLowerCase()] = true;
    } else {
      delete map[email.toLowerCase()];
    }
    localStorage.setItem(PREMIUM_KEY, JSON.stringify(map));
  }

  // Recipe description markers in all 3 supported languages, so parsing
  // still works for translated seed-recipe text (see SEED_TRANSLATIONS below).
  var MARKER_SETS = [
    { ing: 'Ингредиенттер:', step: 'Дайындау:' },
    { ing: 'Ингредиенты:', step: 'Приготовление:' },
    { ing: 'Ingredients:', step: 'Instructions:' },
  ];

  function findMarkers(description) {
    for (var i = 0; i < MARKER_SETS.length; i++) {
      var set = MARKER_SETS[i];
      var ingIdx = description.indexOf(set.ing);
      var stepIdx = description.indexOf(set.step);
      if (ingIdx !== -1 && stepIdx !== -1) {
        return { ingIdx: ingIdx, stepIdx: stepIdx, ingLen: set.ing.length, stepLen: set.step.length };
      }
    }
    return null;
  }

  function parseRecipeText(description) {
    description = description || '';
    var markers = findMarkers(description);
    if (!markers) return { intro: description, ingredients: [], steps: [] };

    var intro = description.slice(0, markers.ingIdx).trim();
    var ingredientsBlock = description.slice(markers.ingIdx + markers.ingLen, markers.stepIdx);
    var stepsBlock = description.slice(markers.stepIdx + markers.stepLen);

    var ingredients = ingredientsBlock.split('\n')
      .map(function (line) { return line.replace(/^[•\-\s]+/, '').trim(); })
      .filter(Boolean);

    var stepMatches = stepsBlock.match(/\d+\.\s[^\n]+/g);
    var steps = stepMatches
      ? stepMatches.map(function (s) { return s.replace(/^\d+\.\s*/, '').trim(); })
      : [];

    return { intro: intro, ingredients: ingredients, steps: steps };
  }

  function extractIngredientNames(description) {
    return parseRecipeText(description).ingredients.map(function (line) {
      var name = line.split(/[—-]/)[0].trim();
      name = name.replace(/\(.*?\)/g, '').trim();
      return name;
    }).filter(Boolean);
  }

  function listPopularIngredients(limit) {
    var recipes = listRecipes();
    var counts = {};
    recipes.forEach(function (r) {
      extractIngredientNames(r.description || '').forEach(function (name) {
        var key = name.toLowerCase();
        if (!counts[key]) counts[key] = { name: name, count: 0 };
        counts[key].count += 1;
      });
    });

    var list = Object.keys(counts).map(function (k) { return counts[k]; });
    list.sort(function (a, b) { return b.count - a.count; });
    if (limit) list = list.slice(0, limit);
    return list.map(function (x) { return x.name; });
  }

  function extractIngredientLines(description) {
    return parseRecipeText(description).ingredients;
  }

  // ---------- Seed recipe translations (display-only; built-in recipes only) ----------

  var SEED_TRANSLATIONS = {
    'Томат пен райхан пастасы': {
      ru: {
        title: 'Паста с томатами и базиликом',
        description: 'Ингредиенты:\n• Спагетти — 200 г\n• Лук — 1 шт.\n• Томатная паста — 3-4 ст. л.\n• Оливковое масло — 2-3 ст. л.\n• Соль и перец — по вкусу\n• Базилик (для украшения) — по вкусу\n\nПриготовление:\n1. Отварите спагетти согласно инструкции на упаковке.\n2. Нарежьте лук и обжарьте на оливковом масле до золотистого цвета.\n3. Добавьте томатную пасту, перемешайте с луком и обжарьте 1-2 минуты.\n4. Влейте немного воды, посолите и поперчите, тушите 3-5 минут.\n5. Смешайте готовые спагетти с соусом, выложите на тарелку и украсьте базиликом.',
      },
      en: {
        title: 'Tomato & Basil Pasta',
        description: 'Ingredients:\n• Spaghetti — 200 g\n• Onion — 1 piece\n• Tomato paste — 3-4 tbsp\n• Olive oil — 2-3 tbsp\n• Salt and pepper — to taste\n• Basil (for garnish) — to taste\n\nInstructions:\n1. Cook the spaghetti according to the package instructions.\n2. Chop the onion and sauté in olive oil until golden.\n3. Add the tomato paste, stir with the onion and fry for 1-2 minutes.\n4. Pour in a little water, season with salt and pepper, simmer for 3-5 minutes.\n5. Toss the cooked spaghetti with the sauce, plate, and garnish with basil.',
      },
    },
    'Жидекті сұлы ботқасы': {
      ru: {
        title: 'Овсяная каша с ягодами',
        description: 'Ингредиенты:\n• Быстрая овсяная крупа — 25 г\n• Молоко — 100 мл\n• Свежие ягоды — 50 г\n• Сахар и сливочное масло — по вкусу\n\nПриготовление:\n1. Поставьте молоко на плиту.\n2. Когда закипит, всыпьте овсянку, помешивая, варите 2-3 минуты.\n3. Выложите на тарелку, украсьте свежими ягодами, по вкусу добавьте сахар и масло.',
      },
      en: {
        title: 'Berry Oatmeal',
        description: 'Ingredients:\n• Quick oats — 25 g\n• Milk — 100 ml\n• Fresh berries — 50 g\n• Sugar and butter — to taste\n\nInstructions:\n1. Put the milk on the stove.\n2. Once it boils, add the oats, stirring, and cook for 2-3 minutes.\n3. Plate it, garnish with fresh berries, add sugar and butter to taste.',
      },
    },
    'Асқабақ крем-супы': {
      ru: {
        title: 'Тыквенный крем-суп',
        description: 'Ингредиенты:\n• Тыква — 500 г\n• Картофель — 2 шт.\n• Морковь — 1 шт.\n• Лук — 1 шт.\n• Чеснок — 1 зубчик\n• Вода — 1 л (или овощной бульон)\n• Сметана — 100 мл\n• Соль и перец — по вкусу\n• Тыквенные семечки — для подачи\n\nПриготовление:\n1. Очистите тыкву, картофель и морковь, нарежьте кусками; измельчите лук и чеснок.\n2. Обжарьте лук в кастрюле около 5 минут.\n3. Добавьте тыкву, картофель, морковь, залейте водой. Накройте крышкой и варите 20 минут до мягкости овощей.\n4. Снимите с огня, измельчите блендером до однородности и вмешайте сметану.\n5. Разлейте по тарелкам, украсьте тыквенными семечками и подавайте сразу же.',
      },
      en: {
        title: 'Pumpkin Cream Soup',
        description: 'Ingredients:\n• Pumpkin — 500 g\n• Potatoes — 2 pieces\n• Carrot — 1 piece\n• Onion — 1 piece\n• Garlic — 1 clove\n• Water — 1 L (or vegetable broth)\n• Sour cream — 100 ml\n• Salt and pepper — to taste\n• Pumpkin seeds — for serving\n\nInstructions:\n1. Peel the pumpkin, potatoes and carrot, cut into chunks; mince the onion and garlic.\n2. Sauté the onion in a pot for about 5 minutes.\n3. Add the pumpkin, potatoes and carrot, pour in water. Cover and simmer for 20 minutes until the vegetables are soft.\n4. Remove from heat, blend until smooth, and stir in the sour cream.\n5. Ladle into bowls, garnish with pumpkin seeds, and serve immediately.',
      },
    },
    'Грек салаты': {
      ru: {
        title: 'Греческий салат',
        description: 'Ингредиенты:\n• Листья салата — один пучок\n• Красный лук — 1/2 шт.\n• Черри — 200 г\n• Жёлтый болгарский перец — 1 шт.\n• Огурец — 1 шт.\n• Чёрные оливки — 50 г\n• Сыр фета — 150 г\n• Лимон — 1/2 шт.\n• Сушёный орегано — 1 ч. л.\n• Оливковое масло — 3 ст. л.\n• Соль и чёрный перец — по вкусу\n\nПриготовление:\n1. Порвите листья салата руками и выложите в большую миску. Добавьте тонко нарезанный лук, черри, перец и огурец.\n2. Добавьте в салат чёрные оливки и нарезанную кубиками фету.\n3. В отдельной миске смешайте сок лимона, орегано, соль и перец, постепенно вливая оливковое масло, взбейте.\n4. Залейте салат соусом и аккуратно перемешайте.\n5. Подавайте сразу же.',
      },
      en: {
        title: 'Greek Salad',
        description: 'Ingredients:\n• Lettuce leaves — one bunch\n• Red onion — 1/2 piece\n• Cherry tomatoes — 200 g\n• Yellow bell pepper — 1 piece\n• Cucumber — 1 piece\n• Black olives — 50 g\n• Feta cheese — 150 g\n• Lemon — 1/2 piece\n• Dried oregano — 1 tsp\n• Olive oil — 3 tbsp\n• Salt and black pepper — to taste\n\nInstructions:\n1. Tear the lettuce leaves by hand into a large bowl. Add thinly sliced onion, cherry tomatoes, pepper and cucumber.\n2. Add the black olives and cubed feta to the salad.\n3. In a separate bowl, whisk together lemon juice, oregano, salt and pepper, slowly pouring in the olive oil.\n4. Pour the dressing over the salad and toss gently.\n5. Serve immediately.',
      },
    },
    'Розмаринді тауық': {
      ru: {
        title: 'Курица с розмарином',
        description: 'Ингредиенты:\n• Куриные бёдра — 4 шт.\n• Свежий розмарин — несколько веточек\n• Чеснок — 2-3 зубчика\n• Лимон (цедра и сок) — 1 шт.\n• Оливковое масло — 2 ст. л.\n• Соль и перец — по вкусу\n\nПриготовление:\n1. Смешайте оливковое масло, цедру и сок лимона, измельчённый чеснок и розмарин, посолите и поперчите.\n2. Обмажьте куриные бёдра маринадом и оставьте на 30 минут.\n3. Разогрейте духовку до 200°C.\n4. Выложите бёдра в форму, сверху разложите веточки розмарина.\n5. Запекайте 40 минут до золотистой корочки и готовности.',
      },
      en: {
        title: 'Rosemary Chicken',
        description: 'Ingredients:\n• Chicken thighs — 4 pieces\n• Fresh rosemary — a few sprigs\n• Garlic — 2-3 cloves\n• Lemon (zest and juice) — 1 piece\n• Olive oil — 2 tbsp\n• Salt and pepper — to taste\n\nInstructions:\n1. Mix the olive oil, lemon zest and juice, crushed garlic and rosemary; season with salt and pepper.\n2. Coat the chicken thighs with the marinade and let sit for 30 minutes.\n3. Preheat the oven to 200°C (390°F).\n4. Place the thighs in a baking dish, top with rosemary sprigs.\n5. Bake for 40 minutes until golden and cooked through.',
      },
    },
    'Алма шарлоткасы': {
      ru: {
        title: 'Яблочная шарлотка',
        description: 'Ингредиенты:\n• Мука — 1 стакан\n• Сахар — 1 стакан\n• Яйца — 3 шт.\n• Яблоки — 3-4 шт.\n• Ваниль — по вкусу\n• Сода — щепотка\n\nПриготовление:\n1. Взбейте яйца миксером, постепенно добавляя сахар, до посветления массы.\n2. Просейте муку с содой и ванилью, аккуратно вмешайте в яичную массу.\n3. Вымойте яблоки, разрежьте пополам, удалите сердцевину, нарежьте кубиками.\n4. Аккуратно вмешайте яблоки в тесто, вылейте в смазанную маслом форму.\n5. Выпекайте при 190°C около 30 минут до золотистой корочки.',
      },
      en: {
        title: 'Apple Charlotte',
        description: 'Ingredients:\n• Flour — 1 cup\n• Sugar — 1 cup\n• Eggs — 3\n• Apples — 3-4\n• Vanilla — to taste\n• Baking soda — a pinch\n\nInstructions:\n1. Beat the eggs with a mixer, gradually adding sugar, until the mixture lightens.\n2. Sift the flour with the baking soda and vanilla, gently fold into the egg mixture.\n3. Wash the apples, halve them, remove the core, and dice.\n4. Gently fold the apples into the batter, pour into a greased baking dish.\n5. Bake at 190°C (375°F) for about 30 minutes until golden brown.',
      },
    },
  };

  function decorateRecipe(recipe) {
    if (!recipe) return recipe;
    var lang = (global.VkusnoI18n && global.VkusnoI18n.getLang) ? global.VkusnoI18n.getLang() : 'kk';
    if (lang === 'kk' || recipe.authorEmail) return recipe;

    var translation = SEED_TRANSLATIONS[recipe.title];
    if (!translation || !translation[lang]) return recipe;

    var copy = {};
    for (var key in recipe) {
      if (Object.prototype.hasOwnProperty.call(recipe, key)) copy[key] = recipe[key];
    }
    copy.title = translation[lang].title;
    copy.description = translation[lang].description;
    return copy;
  }

  // ---------- Shopping list ----------

  function readShopping() {
    try {
      var data = JSON.parse(localStorage.getItem(SHOPPING_KEY));
      return data && typeof data === 'object' ? data : {};
    } catch (e) {
      return {};
    }
  }

  function writeShopping(map) {
    localStorage.setItem(SHOPPING_KEY, JSON.stringify(map));
  }

  function addRecipeToShoppingList(recipeId) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false, error: 'Сатып алу тізіміне қосу үшін алдымен кіріңіз' };

    var recipe = getRecipe(recipeId);
    if (!recipe) return { ok: false, error: 'Рецепт табылмады' };

    var lines = extractIngredientLines(recipe.description || '');
    if (lines.length === 0) return { ok: false, error: 'Бұл рецептте ингредиент тізімі табылмады' };

    var map = readShopping();
    var list = map[user.email] || [];
    var existingIds = {};
    list.forEach(function (item) { existingIds[item.id] = true; });

    var added = 0;
    lines.forEach(function (text, idx) {
      var id = recipeId + '::' + idx;
      if (existingIds[id]) return;
      list.push({ id: id, recipeId: recipeId, recipeTitle: recipe.title, text: text, checked: false });
      added += 1;
    });

    map[user.email] = list;
    writeShopping(map);
    return { ok: true, added: added };
  }

  function listShoppingItems() {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return [];
    var map = readShopping();
    return map[user.email] || [];
  }

  function toggleShoppingItem(id) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false };
    var map = readShopping();
    var list = map[user.email] || [];
    var item = list.find(function (it) { return it.id === id; });
    if (!item) return { ok: false };
    item.checked = !item.checked;
    map[user.email] = list;
    writeShopping(map);
    return { ok: true };
  }

  function removeShoppingItem(id) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false };
    var map = readShopping();
    map[user.email] = (map[user.email] || []).filter(function (it) { return it.id !== id; });
    writeShopping(map);
    return { ok: true };
  }

  function clearCheckedShoppingItems() {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false };
    var map = readShopping();
    map[user.email] = (map[user.email] || []).filter(function (it) { return !it.checked; });
    writeShopping(map);
    return { ok: true };
  }

  function clearShoppingList() {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false };
    var map = readShopping();
    map[user.email] = [];
    writeShopping(map);
    return { ok: true };
  }

  // ---------- Meal plan (weekly) ----------

  function readMealPlanStore() {
    try {
      var data = JSON.parse(localStorage.getItem(MEAL_PLAN_KEY));
      return data && typeof data === 'object' ? data : {};
    } catch (e) {
      return {};
    }
  }

  function writeMealPlanStore(map) {
    localStorage.setItem(MEAL_PLAN_KEY, JSON.stringify(map));
  }

  var MEAL_SLOTS = ['breakfast', 'lunch', 'dinner'];

  function normalizeDayPlan(dayPlan) {
    if (typeof dayPlan === 'string') return { breakfast: null, lunch: dayPlan, dinner: null };
    if (dayPlan && typeof dayPlan === 'object') {
      return {
        breakfast: dayPlan.breakfast || null,
        lunch: dayPlan.lunch || null,
        dinner: dayPlan.dinner || null,
      };
    }
    return { breakfast: null, lunch: null, dinner: null };
  }

  function getMealPlan() {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return {};
    var map = readMealPlanStore();
    var rawPlan = map[user.email] || {};
    var plan = {};
    WEEK_DAYS.forEach(function (day) {
      plan[day] = normalizeDayPlan(rawPlan[day]);
    });
    return plan;
  }

  function setMealPlanDay(day, slot, recipeId) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false, error: 'Кіру қажет' };
    if (WEEK_DAYS.indexOf(day) === -1) return { ok: false, error: 'Қате күн' };
    if (MEAL_SLOTS.indexOf(slot) === -1) return { ok: false, error: 'Қате мезгіл' };

    var map = readMealPlanStore();
    var rawPlan = map[user.email] || {};
    var dayPlan = normalizeDayPlan(rawPlan[day]);
    dayPlan[slot] = recipeId || null;
    rawPlan[day] = dayPlan;
    map[user.email] = rawPlan;
    writeMealPlanStore(map);
    return { ok: true };
  }

  function clearMealPlan() {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false };
    var map = readMealPlanStore();
    map[user.email] = {};
    writeMealPlanStore(map);
    return { ok: true };
  }

  function addMealPlanToShoppingList() {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false, error: 'Кіру қажет' };

    var plan = getMealPlan();
    var ids = [];
    WEEK_DAYS.forEach(function (day) {
      MEAL_SLOTS.forEach(function (slot) {
        if (plan[day][slot]) ids.push(plan[day][slot]);
      });
    });
    var uniqueIds = ids.filter(function (id, idx) { return ids.indexOf(id) === idx; });

    if (uniqueIds.length === 0) return { ok: false, error: 'Апта мәзірі бос — алдымен рецепт таңдаңыз' };

    var totalAdded = 0;
    uniqueIds.forEach(function (id) {
      var result = addRecipeToShoppingList(id);
      if (result.ok) totalAdded += result.added;
    });

    return { ok: true, added: totalAdded, recipeCount: uniqueIds.length };
  }

  // ---------- Support tickets (tech support) ----------

  function submitSupportTicket(input) {
    var name = (input.name || '').trim();
    var email = (input.email || '').trim().toLowerCase();
    var category = (input.category || '').trim() || 'Басқа';
    var message = (input.message || '').trim();

    if (!name) return { ok: false, error: 'Атыңызды енгізіңіз' };
    if (!VkusnoAuth.isValidEmail(email)) return { ok: false, error: 'Дұрыс email енгізіңіз' };
    if (!message) return { ok: false, error: 'Хабарлама мәтінін енгізіңіз' };

    var tickets = readList(SUPPORT_KEY);
    var ticket = {
      id: makeId('ticket'),
      name: name,
      email: email,
      category: category,
      message: message,
      createdAt: Date.now(),
      status: 'open',
    };
    tickets.push(ticket);
    writeList(SUPPORT_KEY, tickets);

    return { ok: true, ticket: ticket };
  }

  function listSupportTickets() {
    if (!currentIsAdmin()) return [];
    return readList(SUPPORT_KEY).sort(function (a, b) { return b.createdAt - a.createdAt; });
  }

  function setSupportTicketStatus(id, status) {
    if (!currentIsAdmin()) return { ok: false, error: 'Тек admin өзгерте алады' };
    var tickets = readList(SUPPORT_KEY);
    var ticket = tickets.find(function (t) { return t.id === id; });
    if (!ticket) return { ok: false, error: 'Өтінім табылмады' };
    ticket.status = status;
    writeList(SUPPORT_KEY, tickets);
    return { ok: true };
  }

  // ---------- Recipes (moderated: pending -> approved) ----------

  function listRecipes(opts) {
    opts = opts || {};
    var all = readList(RECIPES_KEY);
    if (!opts.includeAll) {
      all = all.filter(function (r) { return r.status === 'approved'; });
    }
    return all.sort(function (a, b) { return b.createdAt - a.createdAt; }).map(decorateRecipe);
  }

  function listPendingRecipes() {
    return readList(RECIPES_KEY)
      .filter(function (r) { return r.status === 'pending'; })
      .sort(function (a, b) { return a.createdAt - b.createdAt; })
      .map(decorateRecipe);
  }

  function listMyRecipes(email) {
    return readList(RECIPES_KEY)
      .filter(function (r) { return r.authorEmail === email; })
      .sort(function (a, b) { return b.createdAt - a.createdAt; })
      .map(decorateRecipe);
  }

  function getRecipe(id) {
    var recipe = readList(RECIPES_KEY).find(function (r) { return r.id === id; }) || null;
    return decorateRecipe(recipe);
  }

  function addRecipe(input) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false, error: 'Рецепт қосу үшін алдымен кіріңіз' };

    var title = (input.title || '').trim();
    var category = (input.category || '').trim();
    var time = (input.time || '').trim();
    var season = (input.season || '').trim();
    var description = (input.description || '').trim();

    if (!title) return { ok: false, error: 'Рецепт атауын енгізіңіз' };
    if (!description) return { ok: false, error: 'Дайындау сипаттамасын енгізіңіз' };

    var recipes = readList(RECIPES_KEY);
    var recipe = {
      id: makeId('recipe'),
      title: title,
      category: category || 'Басқа',
      time: time || '—',
      season: season || null,
      description: description,
      image: null,
      videoChapters: (Array.isArray(input.videoChapters) && input.videoChapters.length) ? input.videoChapters : null,
      authorEmail: user.email,
      authorName: user.name,
      createdAt: Date.now(),
      status: user.role === 'admin' ? 'approved' : 'pending',
      ratings: {},
    };
    recipes.push(recipe);
    writeList(RECIPES_KEY, recipes);

    return { ok: true, recipe: recipe };
  }

  function approveRecipe(id) {
    if (!currentIsAdmin()) return { ok: false, error: 'Тек admin бекіте алады' };
    var recipes = readList(RECIPES_KEY);
    var recipe = recipes.find(function (r) { return r.id === id; });
    if (!recipe) return { ok: false, error: 'Рецепт табылмады' };
    recipe.status = 'approved';
    writeList(RECIPES_KEY, recipes);
    return { ok: true };
  }

  function rejectRecipe(id) {
    if (!currentIsAdmin()) return { ok: false, error: 'Тек admin бас тарта алады' };
    var recipes = readList(RECIPES_KEY).filter(function (r) { return r.id !== id; });
    writeList(RECIPES_KEY, recipes);
    return { ok: true };
  }

  function deleteRecipe(id) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false, error: 'Кіру қажет' };

    var recipes = readList(RECIPES_KEY);
    var recipe = recipes.find(function (r) { return r.id === id; });
    if (!recipe) return { ok: false, error: 'Рецепт табылмады' };

    var isOwner = recipe.authorEmail === user.email;
    var isAdmin = user.role === 'admin';
    if (!isOwner && !isAdmin) return { ok: false, error: 'Бұл рецептті жоюға құқығыңыз жоқ' };

    var next = recipes.filter(function (r) { return r.id !== id; });
    writeList(RECIPES_KEY, next);

    var comments = readList(COMMENTS_KEY).filter(function (c) { return c.recipeId !== id; });
    writeList(COMMENTS_KEY, comments);

    if (recipe.hasVideo) deleteRecipeVideoBlob(id);

    return { ok: true };
  }

  // ---------- User-uploaded cooking videos (IndexedDB, too large for localStorage) ----------

  var VIDEO_DB_NAME = 'vkusno_videos_db';
  var VIDEO_STORE = 'videos';

  function openVideoDb() {
    return new Promise(function (resolve, reject) {
      if (!global.indexedDB) { reject(new Error('IndexedDB жоқ')); return; }
      var req = global.indexedDB.open(VIDEO_DB_NAME, 1);
      req.onupgradeneeded = function () { req.result.createObjectStore(VIDEO_STORE); };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function saveRecipeVideoBlob(recipeId, file) {
    return openVideoDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(VIDEO_STORE, 'readwrite');
        tx.objectStore(VIDEO_STORE).put(file, recipeId);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function getRecipeVideoBlob(recipeId) {
    return openVideoDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(VIDEO_STORE, 'readonly');
        var req = tx.objectStore(VIDEO_STORE).get(recipeId);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { reject(req.error); };
      });
    });
  }

  function deleteRecipeVideoBlob(recipeId) {
    return openVideoDb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction(VIDEO_STORE, 'readwrite');
        tx.objectStore(VIDEO_STORE).delete(recipeId);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      });
    });
  }

  function setRecipeHasVideo(id, hasVideo) {
    var recipes = readList(RECIPES_KEY);
    var recipe = recipes.find(function (r) { return r.id === id; });
    if (!recipe) return;
    recipe.hasVideo = !!hasVideo;
    writeList(RECIPES_KEY, recipes);
  }

  // ---------- Ratings (5 stars) ----------

  function getRatingSummary(recipe) {
    var values = Object.keys(recipe.ratings || {}).map(function (k) { return recipe.ratings[k]; });
    if (values.length === 0) return { average: 0, count: 0 };
    var sum = values.reduce(function (a, b) { return a + b; }, 0);
    return { average: Math.round((sum / values.length) * 10) / 10, count: values.length };
  }

  function rateRecipe(recipeId, value) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false, error: 'Баға қою үшін кіріңіз' };

    value = Math.max(1, Math.min(5, Math.round(Number(value) || 0)));

    var recipes = readList(RECIPES_KEY);
    var recipe = recipes.find(function (r) { return r.id === recipeId; });
    if (!recipe) return { ok: false, error: 'Рецепт табылмады' };

    recipe.ratings = recipe.ratings || {};
    recipe.ratings[user.email] = value;
    writeList(RECIPES_KEY, recipes);

    return { ok: true, summary: getRatingSummary(recipe) };
  }

  // ---------- Favorites ----------

  function readFavorites() {
    try {
      var data = JSON.parse(localStorage.getItem(FAVORITES_KEY));
      return data && typeof data === 'object' ? data : {};
    } catch (e) {
      return {};
    }
  }

  function writeFavorites(map) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(map));
  }

  function isFavorite(recipeId) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return false;
    var map = readFavorites();
    var list = map[user.email] || [];
    return list.indexOf(recipeId) !== -1;
  }

  function toggleFavorite(recipeId) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false, error: 'Таңдаулыларға қосу үшін кіріңіз' };

    var map = readFavorites();
    var list = map[user.email] || [];
    var idx = list.indexOf(recipeId);
    var nowFavorite;
    if (idx === -1) {
      list.push(recipeId);
      nowFavorite = true;
    } else {
      list.splice(idx, 1);
      nowFavorite = false;
    }
    map[user.email] = list;
    writeFavorites(map);
    return { ok: true, favorite: nowFavorite };
  }

  function listFavoriteRecipes(email) {
    var map = readFavorites();
    var ids = map[email] || [];
    var all = readList(RECIPES_KEY);
    return ids
      .map(function (id) { return all.find(function (r) { return r.id === id; }); })
      .filter(Boolean)
      .sort(function (a, b) { return b.createdAt - a.createdAt; })
      .map(decorateRecipe);
  }

  // ---------- Content moderation (profanity filter) ----------

  var BAN_AFTER_WARNINGS = 3;

  // Obfuscation-tolerant regexes for common Russian/Kazakh profanity roots.
  // Intentionally not exhaustive — this is a basic automatic first line of
  // defense; admin can still moderate manually via the admin panel.
  var PROFANITY_PATTERNS = [
    /\bху[ий1]/i,
    /\bхуе/i,
    /п[иі]зд/i,
    /бляд/i,
    /\bбл[яи]ть?\b/i,
    /еба(ть|л|н|ну)/i,
    /ёба/i,
    /муд[ао]к/i,
    /сук[аи]\b/i,
    /мраз[ьи]/i,
    /долбо[её]б/i,
    /гандон/i,
    /ублюд/i,
    /шлюх/i,
    /сволоч/i,
    /говн/i,
    /\bfuck/i,
    /\bshit\b/i,
    /\bbitch\b/i,
    /\basshole\b/i,
    // Kazakh profanity roots.
    /қотақ/i,
    /сік/i,
    /сіге/i,
    /\bбоқ\b/i,
  ];

  function normalizeForModeration(text) {
    return text
      .toLowerCase()
      .replace(/0/g, 'о')
      .replace(/3/g, 'е')
      .replace(/1/g, 'і')
      .replace(/@/g, 'а')
      .replace(/\$/g, 'с')
      .replace(/[^a-zа-яёіәғқңөұүһ\s]/gi, '');
  }

  function containsProfanity(text) {
    var normalized = normalizeForModeration(text || '');
    return PROFANITY_PATTERNS.some(function (pattern) {
      return pattern.test(normalized);
    });
  }

  // ---------- Comments ----------

  function listComments(recipeId, opts) {
    opts = opts || {};
    var all = readList(COMMENTS_KEY).filter(function (c) { return c.recipeId === recipeId; });
    if (!opts.includeBlocked) {
      all = all.filter(function (c) { return !c.blocked; });
    }
    return all.sort(function (a, b) { return a.createdAt - b.createdAt; });
  }

  function listAllComments() {
    return readList(COMMENTS_KEY).sort(function (a, b) { return b.createdAt - a.createdAt; });
  }

  function addComment(recipeId, text) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false, error: 'Пікір қалдыру үшін алдымен кіріңіз' };

    text = (text || '').trim();
    if (!text) return { ok: false, error: 'Пікір мәтінін енгізіңіз' };
    if (!getRecipe(recipeId)) return { ok: false, error: 'Рецепт табылмады' };

    if (containsProfanity(text)) {
      var warnResult = VkusnoAuth.addWarning(user.email);
      return {
        ok: false,
        code: 'profanity',
        error: 'Пікіріңізде орынсыз сөздер табылды, сондықтан жарияланбады.',
        warnings: warnResult.warnings,
        banLimit: VkusnoAuth.BAN_AFTER_WARNINGS,
        banned: warnResult.banned,
      };
    }

    var comments = readList(COMMENTS_KEY);
    var comment = {
      id: makeId('comment'),
      recipeId: recipeId,
      authorEmail: user.email,
      authorName: user.name,
      text: text,
      createdAt: Date.now(),
      blocked: false,
    };
    comments.push(comment);
    writeList(COMMENTS_KEY, comments);

    return { ok: true, comment: comment };
  }

  function setCommentBlocked(id, blocked) {
    if (!currentIsAdmin()) return { ok: false, error: 'Тек admin бұғаттай алады' };

    var comments = readList(COMMENTS_KEY);
    var comment = comments.find(function (c) { return c.id === id; });
    if (!comment) return { ok: false, error: 'Пікір табылмады' };

    comment.blocked = !!blocked;
    writeList(COMMENTS_KEY, comments);
    return { ok: true };
  }

  function deleteComment(id) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false, error: 'Кіру қажет' };

    var comments = readList(COMMENTS_KEY);
    var comment = comments.find(function (c) { return c.id === id; });
    if (!comment) return { ok: false, error: 'Пікір табылмады' };

    var isOwner = comment.authorEmail === user.email;
    var isAdmin = user.role === 'admin';
    if (!isOwner && !isAdmin) return { ok: false, error: 'Бұл пікірді жоюға құқығыңыз жоқ' };

    var next = comments.filter(function (c) { return c.id !== id; });
    writeList(COMMENTS_KEY, next);
    return { ok: true };
  }

  // ---------- Admin -> user personal messages ----------

  function sendMessage(toEmail, text) {
    var admin = VkusnoAuth.getCurrentUser();
    if (!admin || admin.role !== 'admin') return { ok: false, error: 'Тек admin хабарлама жібере алады' };

    text = (text || '').trim();
    if (!text) return { ok: false, error: 'Хабарлама мәтінін енгізіңіз' };
    if (!VkusnoAuth.getUser(toEmail)) return { ok: false, error: 'Алушы табылмады' };

    var messages = readList(MESSAGES_KEY);
    var message = {
      id: makeId('msg'),
      toEmail: toEmail,
      fromName: admin.name,
      text: text,
      createdAt: Date.now(),
      read: false,
    };
    messages.push(message);
    writeList(MESSAGES_KEY, messages);

    return { ok: true, message: message };
  }

  function listMessagesFor(email) {
    return readList(MESSAGES_KEY)
      .filter(function (m) { return m.toEmail === email; })
      .sort(function (a, b) { return b.createdAt - a.createdAt; });
  }

  function countUnreadMessagesFor(email) {
    return listMessagesFor(email).filter(function (m) { return !m.read; }).length;
  }

  function markMessageRead(id) {
    var user = VkusnoAuth.getCurrentUser();
    if (!user) return { ok: false, error: 'Кіру қажет' };

    var messages = readList(MESSAGES_KEY);
    var message = messages.find(function (m) { return m.id === id; });
    if (!message || message.toEmail !== user.email) return { ok: false, error: 'Хабарлама табылмады' };

    message.read = true;
    writeList(MESSAGES_KEY, messages);
    return { ok: true };
  }

  global.VkusnoData = {
    listRecipes: listRecipes,
    listPendingRecipes: listPendingRecipes,
    listMyRecipes: listMyRecipes,
    getRecipe: getRecipe,
    addRecipe: addRecipe,
    approveRecipe: approveRecipe,
    rejectRecipe: rejectRecipe,
    deleteRecipe: deleteRecipe,
    getRatingSummary: getRatingSummary,
    rateRecipe: rateRecipe,
    isFavorite: isFavorite,
    toggleFavorite: toggleFavorite,
    listFavoriteRecipes: listFavoriteRecipes,
    listComments: listComments,
    listAllComments: listAllComments,
    addComment: addComment,
    setCommentBlocked: setCommentBlocked,
    deleteComment: deleteComment,
    sendMessage: sendMessage,
    listMessagesFor: listMessagesFor,
    countUnreadMessagesFor: countUnreadMessagesFor,
    markMessageRead: markMessageRead,
    parseTimeMinutes: parseTimeMinutes,
    getDifficulty: getDifficulty,
    isPremium: isPremium,
    setPremium: setPremium,
    parseRecipeText: parseRecipeText,
    containsProfanity: containsProfanity,
    listPopularIngredients: listPopularIngredients,
    addRecipeToShoppingList: addRecipeToShoppingList,
    listShoppingItems: listShoppingItems,
    toggleShoppingItem: toggleShoppingItem,
    removeShoppingItem: removeShoppingItem,
    clearCheckedShoppingItems: clearCheckedShoppingItems,
    clearShoppingList: clearShoppingList,
    getMealPlan: getMealPlan,
    setMealPlanDay: setMealPlanDay,
    clearMealPlan: clearMealPlan,
    addMealPlanToShoppingList: addMealPlanToShoppingList,
    submitSupportTicket: submitSupportTicket,
    listSupportTickets: listSupportTickets,
    setSupportTicketStatus: setSupportTicketStatus,
    saveRecipeVideoBlob: saveRecipeVideoBlob,
    getRecipeVideoBlob: getRecipeVideoBlob,
    deleteRecipeVideoBlob: deleteRecipeVideoBlob,
    setRecipeHasVideo: setRecipeHasVideo,
  };

  function attachSeedVideos() {
    try {
      var videoByTitle = {
        'Алма шарлоткасы': { video: 'assets/videos/apple-charlotte.mp4', videoChapters: [21, 41, 55, 73, 91], season: 'autumn' },
        'Розмаринді тауық': { video: 'assets/videos/rosemary-chicken.mp4', videoChapters: [8, 17, 23, 24, 25], season: 'winter' },
        'Томат пен райхан пастасы': {
          video: 'assets/videos/tomato-basil-pasta.mp4',
          videoChapters: [0, 30, 53, 70, 83],
          season: 'summer',
          description: 'Ингредиенттер:\n• Спагетти — 200 г\n• Пияз — 1 дана\n• Томат пастасы — 3-4 ас қасық\n• Зәйтүн майы — 2-3 ас қасық\n• Тұз бен бұрыш — дәміне қарай\n• Райхан (безендіруге) — дәміне қарай\n\nДайындау:\n1. Спагеттиді қаптамадағы нұсқаулық бойынша қайнатыңыз.\n2. Пиязды турап, зәйтүн майында алтын түске дейін қуырыңыз.\n3. Томат пастасын қосып, пиязбен араластырып 1-2 минут қуырыңыз.\n4. Аздап су қосып, тұздап-бұрыштап 3-5 минут бұқтырыңыз.\n5. Дайын спагеттиді соуспен араластырып, тәрелкеге салып, райханмен безендіріп беріңіз.',
        },
        'Грек салаты': {
          video: 'assets/videos/greek-salad.mp4',
          videoChapters: [5, 65, 85, 110, 125],
          season: 'summer',
          description: 'Ингредиенттер:\n• Салат жапырақтары — бір бума\n• Қызыл пияз — 1/2 дана\n• Шие қызанақ — 200 г\n• Сары болгар бұрышы — 1 дана\n• Қияр — 1 дана\n• Қара зәйтүн — 50 г\n• Фета ірімшігі — 150 г\n• Лимон — 1/2 дана\n• Кептірілген орегано — 1 ш қасық\n• Зәйтүн майы — 3 ас қасық\n• Тұз бен қара бұрыш — дәміне қарай\n\nДайындау:\n1. Салат жапырақтарын қолмен үзіп, үлкен тостаған ыдысқа салыңыз. Үстіне жіңішке туралған пиязды, қызанақты, бұрыш пен қиярды қосыңыз.\n2. Қара зәйтүн мен текшелеп туралған фетаны салатқа қосыңыз.\n3. Бөлек ыдыста лимон шырынын, орегано, тұз бен бұрышты араластырып, үстіне зәйтүн майын құя отырып шайқаңыз.\n4. Соусты салатқа құйып, ақырын араластырыңыз.\n5. Дереу дастарханға беріңіз.',
        },
        'Жидекті сұлы ботқасы': { video: 'assets/videos/oat-porridge.mp4', videoChapters: [0, 27, 50], season: 'winter' },
        'Асқабақ крем-супы': {
          video: 'assets/videos/pumpkin-soup.mp4',
          videoChapters: [30, 65, 105, 148, 205],
          season: 'autumn',
          description: 'Ингредиенттер:\n• Асқабақ — 500 г\n• Картоп — 2 дана\n• Сәбіз — 1 дана\n• Пияз — 1 дана\n• Сарымсақ — 1 тісі\n• Су — 1 л (немесе көкөніс сорпасы)\n• Қаймақ — 100 мл\n• Тұз бен бұрыш — дәміне қарай\n• Асқабақ тұқымы — беруге арналған\n\nДайындау:\n1. Асқабақты, картопты, сәбізді қабығынан тазалап, бөліктеп тураңыз; пияз бен сарымсақты ұсақтаңыз.\n2. Пиязды қазанда 5 минуттай қуырыңыз.\n3. Асқабақ, картоп, сәбізді қосып, суды құйыңыз. Қақпақпен жауып, көкөністер жұмсарғанша 20 минут пісіріңіз.\n4. Оттан алып, блендермен біртекті болғанша үгітіп, қаймақты қосып араластырыңыз.\n5. Тәрелкелерге құйып, асқабақ тұқымымен безендіріп, дереу беріңіз.',
        },
      };
      var recipes = readList(RECIPES_KEY);
      var changed = false;
      recipes.forEach(function (r) {
        var meta = !r.authorEmail && videoByTitle[r.title];
        if (!meta) return;
        if (!r.video) { r.video = meta.video; changed = true; }
        if (JSON.stringify(r.videoChapters) !== JSON.stringify(meta.videoChapters)) {
          r.videoChapters = meta.videoChapters;
          changed = true;
        }
        if (meta.description && r.description !== meta.description) {
          r.description = meta.description;
          changed = true;
        }
        if (meta.season && r.season !== meta.season) {
          r.season = meta.season;
          changed = true;
        }
      });
      if (changed) writeList(RECIPES_KEY, recipes);
    } catch (e) {
      // ignore
    }
  }

  seedRecipesIfEmpty();
  attachSeedVideos();
})(window);
