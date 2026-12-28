/**
 * The demo cookbook, in every language the screenshots are taken in. Written for this purpose,
 * so it is free to use anywhere; the photos are CC0, see assets/photos/CREDITS.md.
 */

export const LANGUAGES = ['en', 'de', 'fr'];

const UNITS = {
  g: {en: 'g', de: 'g', fr: 'g'},
  kg: {en: 'kg', de: 'kg', fr: 'kg'},
  ml: {en: 'ml', de: 'ml', fr: 'ml'},
  l: {en: 'l', de: 'Liter', fr: 'l'},
  tbsp: {en: 'tbsp', de: 'EL', fr: 'c. à soupe'},
  tsp: {en: 'tsp', de: 'TL', fr: 'c. à café'},
  clove: {en: 'cloves', de: 'Zehe/n', fr: 'gousses'},
  can: {en: 'can', de: 'Dose', fr: 'boîte'},
  pinch: {en: 'pinch', de: 'Prise(n)', fr: 'pincée'},
  bunch: {en: 'bunch', de: 'Bund', fr: 'botte'},
  piece: {en: '', de: '', fr: ''},
};

// Few on purpose, as the photos of loose recipes sell better. A tile shows its first recipe's photo, so no two
// collections, nor the favourites, start with the same one.
export const COLLECTIONS = {
  quick: {en: 'Quick & easy', de: 'Schnell & einfach', fr: 'Rapide et facile'},
  baking: {en: 'Baking & sweets', de: 'Backen & Süßes', fr: 'Pâtisserie et douceurs'},
};

// [amount, unit, name in each of LANGUAGES]
const RECIPES = [
  {
    key: 'bolognese', photos: ['bolognese', 'bolognese2', 'bolognese3'], servings: 4, preparationTime: 20, totalTime: 70,
    recipeType: 'MEAT', mealTypes: ['LUNCH', 'DINNER'], collections: [],
    title: {en: 'Spaghetti Bolognese', de: 'Spaghetti Bolognese', fr: 'Spaghetti bolognaise'},
    ingredients: [
      [400, 'g', 'spaghetti', 'Spaghetti', 'spaghetti'],
      [500, 'g', 'ground beef', 'Rinderhackfleisch', 'bœuf haché'],
      [1, 'piece', 'onion', 'Zwiebel', 'oignon'],
      [1, 'piece', 'carrot', 'Karotte', 'carotte'],
      [2, 'clove', 'garlic', 'Knoblauch', 'ail'],
      [1, 'can', 'chopped tomatoes', 'gehackte Tomaten', 'tomates concassées'],
      [2, 'tbsp', 'tomato paste', 'Tomatenmark', 'concentré de tomates'],
      [150, 'ml', 'red wine', 'Rotwein', 'vin rouge'],
      [2, 'tbsp', 'olive oil', 'Olivenöl', 'huile d’olive'],
      [1, 'tsp', 'oregano', 'Oregano', 'origan'],
      [1, 'bunch', 'basil', 'Basilikum', 'basilic'],
      [50, 'g', 'parmesan', 'Parmesan', 'parmesan'],
    ],
    steps: {
      en: [
        'Finely dice the onion and the carrot and chop the garlic.',
        'Heat the olive oil in a large pot and brown the ground beef for 8 minutes until crumbly.',
        'Add the onion, carrot and garlic and sweat them for 5 minutes. Stir in the tomato paste.',
        'Deglaze with the red wine, then add the chopped tomatoes and oregano. Simmer gently for 45 minutes and add the basil for the last 5 minutes.',
        'Cook the spaghetti in plenty of salted water for 9 minutes until al dente.',
        'Toss the spaghetti with the sauce and serve with freshly grated parmesan.',
      ],
      de: [
        'Die Zwiebel und die Karotte fein würfeln, den Knoblauch hacken.',
        'Das Olivenöl in einem großen Topf erhitzen und das Rinderhackfleisch 8 Minuten krümelig anbraten.',
        'Zwiebel, Karotte und Knoblauch dazugeben und 5 Minuten andünsten. Das Tomatenmark einrühren.',
        'Mit dem Rotwein ablöschen, dann die gehackten Tomaten und den Oregano dazugeben. 45 Minuten sanft köcheln lassen und das Basilikum in den letzten 5 Minuten hinzufügen.',
        'Die Spaghetti in reichlich Salzwasser 9 Minuten al dente kochen.',
        'Die Spaghetti mit der Soße vermengen und mit frisch geriebenem Parmesan servieren.',
      ],
      fr: [
        'Couper finement l’oignon et la carotte en dés, hacher l’ail.',
        'Chauffer l’huile d’olive dans une grande cocotte et faire revenir le bœuf haché 8 minutes, jusqu’à ce qu’il soit bien émietté.',
        'Ajouter l’oignon, la carotte et l’ail et les faire suer 5 minutes. Incorporer le concentré de tomates.',
        'Déglacer au vin rouge, puis ajouter les tomates concassées et l’origan. Laisser mijoter doucement 45 minutes et ajouter le basilic 5 minutes avant la fin.',
        'Cuire les spaghetti 9 minutes dans un grand volume d’eau salée, jusqu’à ce qu’ils soient al dente.',
        'Mélanger les spaghetti à la sauce et servir avec du parmesan fraîchement râpé.',
      ],
    },
  },
  {
    key: 'shakshuka', photos: ['shakshuka'], servings: 2, preparationTime: 10, totalTime: 30,
    recipeType: 'VEGETARIAN', mealTypes: ['BREAKFAST', 'LUNCH'], collections: [],
    title: {en: 'Shakshuka with feta', de: 'Shakshuka mit Feta', fr: 'Chakchouka à la feta'},
    ingredients: [
      [4, 'piece', 'eggs', 'Eier', 'œufs'],
      [400, 'g', 'chopped tomatoes', 'gehackte Tomaten', 'tomates concassées'],
      [1, 'piece', 'red bell pepper', 'rote Paprika', 'poivron rouge'],
      [1, 'piece', 'onion', 'Zwiebel', 'oignon'],
      [2, 'clove', 'garlic', 'Knoblauch', 'ail'],
      [1, 'tsp', 'cumin', 'Kreuzkümmel', 'cumin'],
      [1, 'tsp', 'paprika powder', 'Paprikapulver', 'paprika'],
      [80, 'g', 'feta', 'Feta', 'feta'],
      [2, 'tbsp', 'olive oil', 'Olivenöl', 'huile d’olive'],
      [1, 'bunch', 'parsley', 'Petersilie', 'persil'],
    ],
    steps: {
      en: [
        'Dice the onion and the red bell pepper and slice the garlic.',
        'Fry them in the olive oil for 6 minutes, then stir in the cumin and paprika powder.',
        'Add the chopped tomatoes and simmer for 10 minutes until thick.',
        'Make four hollows, crack in the eggs and cover. Cook for 6 minutes until the whites have set.',
        'Crumble the feta over it, sprinkle with parsley and serve straight from the pan.',
      ],
      de: [
        'Die Zwiebel und die rote Paprika würfeln, den Knoblauch in Scheiben schneiden.',
        'Alles im Olivenöl 6 Minuten anbraten, dann Kreuzkümmel und Paprikapulver einrühren.',
        'Die gehackten Tomaten dazugeben und 10 Minuten einkochen lassen.',
        'Vier Mulden formen, die Eier hineinschlagen und abdecken. 6 Minuten garen, bis das Eiweiß gestockt ist.',
        'Den Feta darüberbröseln, mit Petersilie bestreuen und direkt in der Pfanne servieren.',
      ],
      fr: [
        'Couper l’oignon et le poivron rouge en dés, émincer l’ail.',
        'Les faire revenir 6 minutes dans l’huile d’olive, puis ajouter le cumin et le paprika.',
        'Ajouter les tomates concassées et laisser réduire 10 minutes.',
        'Creuser quatre puits, y casser les œufs et couvrir. Cuire 6 minutes, jusqu’à ce que les blancs soient pris.',
        'Émietter la feta par-dessus, parsemer de persil et servir directement dans la poêle.',
      ],
    },
  },
  {
    key: 'pancakes', photos: ['pancakes'], servings: 4, preparationTime: 10, totalTime: 25,
    recipeType: 'VEGETARIAN', mealTypes: ['BREAKFAST'], collections: ['baking'],
    title: {en: 'Fluffy pancakes with berries', de: 'Fluffige Pancakes mit Beeren', fr: 'Pancakes moelleux aux fruits rouges'},
    ingredients: [
      [250, 'g', 'flour', 'Mehl', 'farine'],
      [300, 'ml', 'milk', 'Milch', 'lait'],
      [2, 'piece', 'eggs', 'Eier', 'œufs'],
      [2, 'tbsp', 'sugar', 'Zucker', 'sucre'],
      [2, 'tsp', 'baking powder', 'Backpulver', 'levure chimique'],
      [30, 'g', 'butter', 'Butter', 'beurre'],
      [200, 'g', 'mixed berries', 'gemischte Beeren', 'fruits rouges'],
      [3, 'tbsp', 'maple syrup', 'Ahornsirup', 'sirop d’érable'],
    ],
    steps: {
      en: [
        'Whisk the flour, sugar and baking powder. Add the milk, eggs and melted butter and stir until smooth.',
        'Let the batter rest for 10 minutes.',
        'Fry small pancakes in a hot pan for 2 minutes per side until golden.',
        'Stack them up and top with the berries and maple syrup.',
      ],
      de: [
        'Mehl, Zucker und Backpulver verrühren. Milch, Eier und die geschmolzene Butter dazugeben und glatt rühren.',
        'Den Teig 10 Minuten ruhen lassen.',
        'Kleine Pancakes in einer heißen Pfanne je Seite 2 Minuten goldbraun backen.',
        'Stapeln und mit den Beeren und Ahornsirup servieren.',
      ],
      fr: [
        'Mélanger la farine, le sucre et la levure. Ajouter le lait, les œufs et le beurre fondu et fouetter jusqu’à obtenir une pâte lisse.',
        'Laisser reposer la pâte 10 minutes.',
        'Cuire de petits pancakes dans une poêle bien chaude, 2 minutes de chaque côté, jusqu’à ce qu’ils soient dorés.',
        'Les empiler et garnir de fruits rouges et de sirop d’érable.',
      ],
    },
  },
  {
    key: 'pumpkinSoup', photos: ['pumpkinSoup'], servings: 4, preparationTime: 15, totalTime: 40,
    recipeType: 'VEGAN', mealTypes: ['LUNCH', 'DINNER'], collections: [],
    title: {en: 'Creamy pumpkin soup', de: 'Cremige Kürbissuppe', fr: 'Velouté de potimarron'},
    ingredients: [
      [1, 'kg', 'hokkaido pumpkin', 'Hokkaido-Kürbis', 'potimarron'],
      [1, 'piece', 'onion', 'Zwiebel', 'oignon'],
      [20, 'g', 'ginger', 'Ingwer', 'gingembre'],
      [800, 'ml', 'vegetable stock', 'Gemüsebrühe', 'bouillon de légumes'],
      [200, 'ml', 'coconut milk', 'Kokosmilch', 'lait de coco'],
      [2, 'tbsp', 'pumpkin seeds', 'Kürbiskerne', 'graines de courge'],
      [1, 'tbsp', 'olive oil', 'Olivenöl', 'huile d’olive'],
    ],
    steps: {
      en: [
        'Dice the pumpkin with its skin, chop the onion and grate the ginger.',
        'Sweat everything in the olive oil for 5 minutes, then pour in the vegetable stock.',
        'Simmer for 20 minutes until the pumpkin is soft.',
        'Add the coconut milk, blend until smooth and season. Serve with toasted pumpkin seeds.',
      ],
      de: [
        'Den Kürbis mit Schale würfeln, die Zwiebel hacken und den Ingwer reiben.',
        'Alles im Olivenöl 5 Minuten andünsten und mit der Gemüsebrühe aufgießen.',
        '20 Minuten köcheln lassen, bis der Kürbis weich ist.',
        'Die Kokosmilch dazugeben, fein pürieren und abschmecken. Mit gerösteten Kürbiskernen servieren.',
      ],
      fr: [
        'Couper le potimarron en dés avec sa peau, hacher l’oignon et râper le gingembre.',
        'Faire suer le tout 5 minutes dans l’huile d’olive, puis verser le bouillon de légumes.',
        'Laisser mijoter 20 minutes, jusqu’à ce que le potimarron soit tendre.',
        'Ajouter le lait de coco, mixer finement et assaisonner. Servir avec des graines de courge grillées.',
      ],
    },
  },
  {
    key: 'chickenCurry', photos: ['chickenCurry'], servings: 4, preparationTime: 20, totalTime: 45,
    recipeType: 'MEAT', mealTypes: ['DINNER'], collections: [],
    title: {en: 'Chicken curry', de: 'Hähnchen-Curry', fr: 'Curry de poulet'},
    ingredients: [
      [600, 'g', 'chicken breast', 'Hähnchenbrust', 'blanc de poulet'],
      [400, 'ml', 'coconut milk', 'Kokosmilch', 'lait de coco'],
      [1, 'can', 'chopped tomatoes', 'gehackte Tomaten', 'tomates concassées'],
      [2, 'piece', 'onions', 'Zwiebeln', 'oignons'],
      [3, 'clove', 'garlic', 'Knoblauch', 'ail'],
      [20, 'g', 'ginger', 'Ingwer', 'gingembre'],
      [2, 'tbsp', 'curry powder', 'Currypulver', 'curry en poudre'],
      [250, 'g', 'basmati rice', 'Basmatireis', 'riz basmati'],
      [1, 'bunch', 'coriander', 'Koriander', 'coriandre'],
    ],
    steps: {
      en: [
        'Cut the chicken breast into bite-sized pieces. Chop the onions, garlic and ginger.',
        'Fry the onions for 5 minutes, add garlic, ginger and curry powder and toast briefly.',
        'Add the chicken breast and sear it all over.',
        'Pour in the coconut milk and chopped tomatoes and simmer for 20 minutes.',
        'Meanwhile cook the basmati rice. Serve the curry with rice and fresh coriander.',
      ],
      de: [
        'Die Hähnchenbrust in mundgerechte Stücke schneiden. Zwiebeln, Knoblauch und Ingwer hacken.',
        'Die Zwiebeln 5 Minuten anbraten, Knoblauch, Ingwer und Currypulver dazugeben und kurz rösten.',
        'Die Hähnchenbrust dazugeben und rundherum anbraten.',
        'Kokosmilch und gehackte Tomaten dazugießen und 20 Minuten köcheln lassen.',
        'Inzwischen den Basmatireis kochen. Das Curry mit Reis und frischem Koriander servieren.',
      ],
      fr: [
        'Couper le blanc de poulet en morceaux. Hacher les oignons, l’ail et le gingembre.',
        'Faire revenir les oignons 5 minutes, ajouter l’ail, le gingembre et le curry et faire griller brièvement.',
        'Ajouter le poulet et le faire dorer de tous les côtés.',
        'Verser le lait de coco et les tomates concassées et laisser mijoter 20 minutes.',
        'Pendant ce temps, cuire le riz basmati. Servir le curry avec le riz et de la coriandre fraîche.',
      ],
    },
  },
  {
    key: 'greekSalad', photos: ['greekSalad'], servings: 2, preparationTime: 15, totalTime: 15,
    recipeType: 'VEGETARIAN', mealTypes: ['LUNCH'], collections: ['quick'],
    title: {en: 'Greek salad', de: 'Griechischer Salat', fr: 'Salade grecque'},
    ingredients: [
      [4, 'piece', 'tomatoes', 'Tomaten', 'tomates'],
      [1, 'piece', 'cucumber', 'Gurke', 'concombre'],
      [1, 'piece', 'red onion', 'rote Zwiebel', 'oignon rouge'],
      [100, 'g', 'kalamata olives', 'Kalamata-Oliven', 'olives de Kalamata'],
      [200, 'g', 'feta', 'Feta', 'feta'],
      [3, 'tbsp', 'olive oil', 'Olivenöl', 'huile d’olive'],
      [1, 'tsp', 'dried oregano', 'getrockneter Oregano', 'origan séché'],
    ],
    steps: {
      en: [
        'Cut the tomatoes and cucumber into chunks and slice the red onion into rings.',
        'Arrange with the olives and place the feta on top as a whole slab.',
        'Drizzle with olive oil and sprinkle with oregano.',
      ],
      de: [
        'Tomaten und Gurke in grobe Stücke schneiden, die rote Zwiebel in Ringe.',
        'Mit den Oliven anrichten und den Feta im Ganzen daraufsetzen.',
        'Mit Olivenöl beträufeln und mit Oregano bestreuen.',
      ],
      fr: [
        'Couper les tomates et le concombre en gros morceaux, l’oignon rouge en rondelles.',
        'Disposer avec les olives et poser la feta entière par-dessus.',
        'Arroser d’huile d’olive et parsemer d’origan.',
      ],
    },
  },
  {
    key: 'pizza', photos: ['pizza'], servings: 2, preparationTime: 30, totalTime: 120,
    recipeType: 'VEGETARIAN', mealTypes: ['DINNER'], collections: [],
    title: {en: 'Pizza Margherita', de: 'Pizza Margherita', fr: 'Pizza Margherita'},
    ingredients: [
      [500, 'g', 'flour', 'Mehl', 'farine'],
      [7, 'g', 'dry yeast', 'Trockenhefe', 'levure sèche'],
      [300, 'ml', 'water', 'Wasser', 'eau'],
      [1, 'can', 'peeled tomatoes', 'geschälte Tomaten', 'tomates pelées'],
      [250, 'g', 'mozzarella', 'Mozzarella', 'mozzarella'],
      [1, 'bunch', 'basil', 'Basilikum', 'basilic'],
      [2, 'tbsp', 'olive oil', 'Olivenöl', 'huile d’olive'],
    ],
    steps: {
      en: [
        'Knead the flour, yeast, water and a pinch of salt into a smooth dough and let it rise for 60 minutes.',
        'Crush the peeled tomatoes and season them with salt and olive oil.',
        'Stretch the dough thinly, spread the tomatoes and top with torn mozzarella.',
        'Bake at the highest setting for 10 minutes and finish with fresh basil.',
      ],
      de: [
        'Mehl, Hefe, Wasser und eine Prise Salz zu einem glatten Teig kneten und 60 Minuten gehen lassen.',
        'Die geschälten Tomaten zerdrücken und mit Salz und Olivenöl würzen.',
        'Den Teig dünn ausziehen, die Tomaten verteilen und mit zerzupftem Mozzarella belegen.',
        'Bei höchster Stufe 10 Minuten backen und mit frischem Basilikum servieren.',
      ],
      fr: [
        'Pétrir la farine, la levure, l’eau et une pincée de sel jusqu’à obtenir une pâte lisse, puis la laisser lever 60 minutes.',
        'Écraser les tomates pelées et les assaisonner de sel et d’huile d’olive.',
        'Étaler finement la pâte, répartir les tomates et garnir de mozzarella déchirée.',
        'Cuire 10 minutes au four, à la température maximale, et finir avec du basilic frais.',
      ],
    },
  },
  {
    key: 'risotto', photos: ['risotto'], servings: 4, preparationTime: 15, totalTime: 40,
    recipeType: 'MEAT', mealTypes: ['DINNER'], collections: [],
    title: {en: 'Chicken & mushroom risotto', de: 'Risotto mit Hähnchen und Pilzen', fr: 'Risotto au poulet et aux champignons'},
    ingredients: [
      [300, 'g', 'risotto rice', 'Risottoreis', 'riz à risotto'],
      [300, 'g', 'mushrooms', 'Champignons', 'champignons de Paris'],
      [300, 'g', 'chicken breast', 'Hähnchenbrust', 'blanc de poulet'],
      [1, 'l', 'chicken stock', 'Hühnerbrühe', 'bouillon de volaille'],
      [100, 'ml', 'white wine', 'Weißwein', 'vin blanc'],
      [1, 'piece', 'shallot', 'Schalotte', 'échalote'],
      [60, 'g', 'parmesan', 'Parmesan', 'parmesan'],
      [30, 'g', 'butter', 'Butter', 'beurre'],
    ],
    steps: {
      en: [
        'Slice the mushrooms, dice the chicken breast and the shallot.',
        'Brown the chicken breast and mushrooms in half the butter and set aside.',
        'Sweat the shallot, add the risotto rice and deglaze with the white wine.',
        'Add the hot chicken stock ladle by ladle, stirring for about 18 minutes.',
        'Fold in the chicken, mushrooms, parmesan and the rest of the butter.',
      ],
      de: [
        'Die Champignons in Scheiben schneiden, Hähnchenbrust und Schalotte würfeln.',
        'Hähnchenbrust und Champignons in der Hälfte der Butter anbraten und beiseitestellen.',
        'Die Schalotte andünsten, den Risottoreis dazugeben und mit dem Weißwein ablöschen.',
        'Die heiße Hühnerbrühe nach und nach unter Rühren zugeben, etwa 18 Minuten.',
        'Hähnchen, Champignons, Parmesan und die restliche Butter unterheben.',
      ],
      fr: [
        'Émincer les champignons, couper le blanc de poulet et l’échalote en dés.',
        'Faire dorer le poulet et les champignons dans la moitié du beurre et réserver.',
        'Faire suer l’échalote, ajouter le riz et déglacer au vin blanc.',
        'Ajouter le bouillon chaud louche par louche, en remuant, pendant environ 18 minutes.',
        'Incorporer le poulet, les champignons, le parmesan et le reste du beurre.',
      ],
    },
  },
  {
    key: 'bananaBread', photos: ['bananaBread'], servings: 12, preparationTime: 15, totalTime: 75,
    recipeType: 'VEGETARIAN', mealTypes: ['BREAKFAST', 'SNACK'], collections: ['baking'],
    title: {en: 'Banana bread with walnuts', de: 'Bananenbrot mit Walnüssen', fr: 'Banana bread aux noix'},
    ingredients: [
      [3, 'piece', 'ripe bananas', 'reife Bananen', 'bananes'],
      [250, 'g', 'flour', 'Mehl', 'farine'],
      [100, 'g', 'brown sugar', 'brauner Zucker', 'sucre roux'],
      [80, 'g', 'butter', 'Butter', 'beurre'],
      [2, 'piece', 'eggs', 'Eier', 'œufs'],
      [2, 'tsp', 'baking powder', 'Backpulver', 'levure chimique'],
      [80, 'g', 'walnuts', 'Walnüsse', 'cerneaux de noix'],
    ],
    steps: {
      en: [
        'Mash the ripe bananas and mix them with the melted butter, brown sugar and eggs.',
        'Fold in the flour, baking powder and chopped walnuts.',
        'Bake in a loaf tin at 180 °C for 55 minutes.',
      ],
      de: [
        'Die reifen Bananen zerdrücken und mit der geschmolzenen Butter, dem braunen Zucker und den Eiern verrühren.',
        'Mehl, Backpulver und die gehackten Walnüsse unterheben.',
        'In einer Kastenform bei 180 °C 55 Minuten backen.',
      ],
      fr: [
        'Écraser les bananes et les mélanger avec le beurre fondu, le sucre roux et les œufs.',
        'Incorporer la farine, la levure et les noix concassées.',
        'Cuire 55 minutes à 180 °C dans un moule à cake.',
      ],
    },
  },
  {
    key: 'chili', photos: ['chili'], servings: 6, preparationTime: 20, totalTime: 60,
    recipeType: 'MEAT', mealTypes: ['DINNER'], collections: [],
    title: {en: 'Chili con carne', de: 'Chili con Carne', fr: 'Chili con carne'},
    ingredients: [
      [500, 'g', 'ground beef', 'Rinderhackfleisch', 'bœuf haché'],
      [2, 'can', 'kidney beans', 'Kidneybohnen', 'haricots rouges'],
      [1, 'can', 'sweetcorn', 'Mais', 'maïs'],
      [2, 'can', 'chopped tomatoes', 'gehackte Tomaten', 'tomates concassées'],
      [2, 'piece', 'onions', 'Zwiebeln', 'oignons'],
      [1, 'piece', 'red bell pepper', 'rote Paprika', 'poivron rouge'],
      [2, 'tsp', 'chili powder', 'Chilipulver', 'piment en poudre'],
      [1, 'tsp', 'cumin', 'Kreuzkümmel', 'cumin'],
    ],
    steps: {
      en: [
        'Brown the ground beef with the diced onions and red bell pepper.',
        'Add the chili powder and cumin, then the chopped tomatoes.',
        'Stir in the kidney beans and sweetcorn and simmer for 30 minutes.',
      ],
      de: [
        'Das Rinderhackfleisch mit den gewürfelten Zwiebeln und der roten Paprika anbraten.',
        'Chilipulver und Kreuzkümmel dazugeben, dann die gehackten Tomaten.',
        'Kidneybohnen und Mais unterrühren und 30 Minuten köcheln lassen.',
      ],
      fr: [
        'Faire revenir le bœuf haché avec les oignons et le poivron rouge coupés en dés.',
        'Ajouter le piment et le cumin, puis les tomates concassées.',
        'Incorporer les haricots rouges et le maïs et laisser mijoter 30 minutes.',
      ],
    },
  },
  {
    key: 'applePie', photos: ['applePie'], servings: 8, preparationTime: 30, totalTime: 90,
    recipeType: 'VEGETARIAN', mealTypes: ['DESSERT'], collections: ['baking'],
    title: {en: 'Apple cake with vanilla ice cream', de: 'Apfelkuchen mit Vanilleeis', fr: 'Gâteau aux pommes et glace vanille'},
    ingredients: [
      [4, 'piece', 'apples', 'Äpfel', 'pommes'],
      [200, 'g', 'flour', 'Mehl', 'farine'],
      [125, 'g', 'butter', 'Butter', 'beurre'],
      [100, 'g', 'sugar', 'Zucker', 'sucre'],
      [2, 'piece', 'eggs', 'Eier', 'œufs'],
      [1, 'tsp', 'cinnamon', 'Zimt', 'cannelle'],
      [500, 'ml', 'vanilla ice cream', 'Vanilleeis', 'glace à la vanille'],
    ],
    steps: {
      en: [
        'Beat the butter, sugar and eggs until creamy and fold in the flour.',
        'Peel and slice the apples and toss them with the cinnamon.',
        'Spread the batter in a tin, top with the apples and bake at 175 °C for 45 minutes.',
        'Serve warm with a scoop of vanilla ice cream.',
      ],
      de: [
        'Butter, Zucker und Eier cremig schlagen und das Mehl unterheben.',
        'Die Äpfel schälen, in Spalten schneiden und mit dem Zimt mischen.',
        'Den Teig in eine Form streichen, mit den Äpfeln belegen und bei 175 °C 45 Minuten backen.',
        'Warm mit einer Kugel Vanilleeis servieren.',
      ],
      fr: [
        'Battre le beurre, le sucre et les œufs jusqu’à obtenir un mélange crémeux, puis incorporer la farine.',
        'Éplucher les pommes, les couper en quartiers et les mélanger avec la cannelle.',
        'Étaler la pâte dans un moule, la couvrir de pommes et cuire 45 minutes à 175 °C.',
        'Servir tiède avec une boule de glace à la vanille.',
      ],
    },
  },
  {
    key: 'salmon', photos: ['salmon'], servings: 2, preparationTime: 15, totalTime: 35,
    recipeType: 'MEAT', mealTypes: ['DINNER'], collections: ['quick'],
    title: {en: 'Glazed salmon with roast vegetables', de: 'Glasierter Lachs mit Ofengemüse', fr: 'Saumon laqué et légumes rôtis'},
    ingredients: [
      [2, 'piece', 'salmon fillets', 'Lachsfilets', 'pavés de saumon'],
      [250, 'g', 'brussels sprouts', 'Rosenkohl', 'choux de Bruxelles'],
      [2, 'piece', 'carrots', 'Karotten', 'carottes'],
      [300, 'g', 'potatoes', 'Kartoffeln', 'pommes de terre'],
      [2, 'tbsp', 'honey', 'Honig', 'miel'],
      [2, 'tbsp', 'soy sauce', 'Sojasoße', 'sauce soja'],
      [2, 'tbsp', 'olive oil', 'Olivenöl', 'huile d’olive'],
    ],
    steps: {
      en: [
        'Halve the brussels sprouts, cut the carrots and potatoes into pieces and toss with olive oil.',
        'Roast the vegetables at 200 °C for 25 minutes.',
        'Stir the honey and soy sauce together and brush the salmon fillets with it.',
        'Sear the salmon fillets for 3 minutes per side and serve on the vegetables.',
      ],
      de: [
        'Den Rosenkohl halbieren, Karotten und Kartoffeln in Stücke schneiden und mit Olivenöl mischen.',
        'Das Gemüse bei 200 °C 25 Minuten im Ofen rösten.',
        'Honig und Sojasoße verrühren und die Lachsfilets damit bestreichen.',
        'Die Lachsfilets je Seite 3 Minuten braten und auf dem Gemüse servieren.',
      ],
      fr: [
        'Couper les choux de Bruxelles en deux, les carottes et les pommes de terre en morceaux, et les mélanger avec l’huile d’olive.',
        'Rôtir les légumes 25 minutes au four à 200 °C.',
        'Mélanger le miel et la sauce soja et en badigeonner les pavés de saumon.',
        'Saisir le saumon 3 minutes de chaque côté et le servir sur les légumes.',
      ],
    },
  },
];

/**
 * The week around today, by weekday (0 is Monday). A string is a meal without a recipe.
 * `leftoverOf` names the weekday whose cooking is eaten again.
 */
const WEEK = [
  [{recipe: 'chickenCurry', servings: 4}],
  [{recipe: 'pancakes', servings: 2}, {recipe: 'chickenCurry', leftoverOf: 0}],
  [{recipe: 'pumpkinSoup', servings: 4}],
  [{recipe: 'bolognese', servings: 4}],
  [{recipe: 'pizza', servings: 2}],
  [{recipe: 'shakshuka', servings: 2}, {text: {en: 'Dinner at Sam\'s', de: 'Abendessen bei Sam', fr: 'Dîner chez Sam'}}],
  [{recipe: 'salmon', servings: 2}, {recipe: 'applePie', servings: 8}],
];

// Without the bolognese: the list leaves out what is in a collection, and the README animation opens it there.
export const FAVOURITES = ['shakshuka', 'bananaBread', 'pizza'];

/** How many days ago a recipe was last cooked. */
export const COOKED_DAYS_AGO = {bolognese: 16, shakshuka: 12, bananaBread: 9, pizza: 23};

export const NOTES = {
  bananaBread: {
    en: '80 g of sugar is sweet enough for us. Needs 10 minutes longer in our oven.',
    de: 'Uns reichen 80 g Zucker. In unserem Ofen braucht es 10 Minuten länger.',
    fr: '80 g de sucre nous suffisent. Dans notre four, compter 10 minutes de plus.',
  },
};

// [name in each of LANGUAGES, spec, recipe it is for (or none), bought already]
const SHOPPING = [
  ['Chicken breast', 'Hähnchenbrust', 'Blanc de poulet', '600 g', 'chickenCurry'],
  ['Coconut milk', 'Kokosmilch', 'Lait de coco', '600 ml', 'chickenCurry'],
  ['Basmati rice', 'Basmatireis', 'Riz basmati', '250 g', 'chickenCurry'],
  ['Hokkaido pumpkin', 'Hokkaido-Kürbis', 'Potimarron', '1 kg', 'pumpkinSoup'],
  ['Ginger', 'Ingwer', 'Gingembre', '40 g', 'pumpkinSoup'],
  ['Ground beef', 'Hackfleisch', 'Bœuf haché', '500 g', 'bolognese'],
  ['Spaghetti', 'Spaghetti', 'Spaghetti', '400 g', 'bolognese'],
  ['Chopped tomatoes', 'Gehackte Tomaten', 'Tomates concassées', '3 cans', 'bolognese'],
  ['Carrots', 'Karotten', 'Carottes', '3', 'salmon'],
  ['Mozzarella', 'Mozzarella', 'Mozzarella', '250 g', 'pizza'],
  ['Basil', 'Basilikum', 'Basilic', '2 bunches', 'pizza'],
  ['Salmon fillets', 'Lachsfilets', 'Pavés de saumon', '2', 'salmon'],
  // In the singular in French, as the app takes "Pommes" for the German word for fries.
  ['Apples', 'Äpfel', 'Pomme', '4', 'applePie'],
  ['Vanilla ice cream', 'Vanilleeis', 'Glace à la vanille', '500 ml', 'applePie'],
  ['Bananas', 'Bananen', 'Bananes', null, null],
  ['Eggs', 'Eier', 'Œufs', '10', 'shakshuka', true],
  ['Feta', 'Feta', 'Feta', '80 g', 'shakshuka', true],
];

// Bought every week, so the list suggests them again. Not in SHOPPING: what is on the list is not suggested.
const REGULARS = [
  ['Milk', 'Milch', 'Lait'],
  ['Coffee', 'Kaffee', 'Café'],
  ['Butter', 'Butter', 'Beurre'],
];

// The specs above as they are written in the other languages.
const SPECS = {
  de: {'3 cans': '3 Dosen', '2 bunches': '2 Bund'},
  fr: {'3 cans': '3 boîtes', '2 bunches': '2 bottes'},
};

/** A recipe that is not in the cookbook yet: it is on the page being scanned. */
export const SCAN_PAGE = {
  en: {
    chapter: 'Cakes & Bakes',
    title: 'Grandma\'s Plum Cake',
    subtitle: 'Serves 12 · Baking time 40 minutes',
    ingredients: ['500 g flour', '1 sachet dry yeast', '250 ml lukewarm milk', '75 g sugar', '75 g soft butter',
      '1 egg', '1 pinch of salt', '1.5 kg plums', '2 tbsp cinnamon sugar'],
    steps: [
      'Mix the flour with the yeast. Add the milk, sugar, butter, egg and salt and knead into a smooth dough. Leave to rise in a warm place for one hour.',
      'Meanwhile wash, halve and stone the plums.',
      'Roll out the dough on a greased baking tray and cover it tightly with the plums, cut side up, like roof tiles.',
      'Leave to rise for another 15 minutes, then bake at 200 °C for about 40 minutes.',
      'Sprinkle with cinnamon sugar while still warm. Best served with whipped cream.',
    ],
    ingredientsHeading: 'Ingredients',
    stepsHeading: 'Method',
    tip: 'Tip: In late summer, when plums are at their best, bake a second tray straight away. The cake freezes very well and thaws in an hour.',
    page: 87,
  },
  de: {
    chapter: 'Kuchen & Gebäck',
    title: 'Omas Zwetschgenkuchen',
    subtitle: 'Für 12 Stücke · Backzeit 40 Minuten',
    ingredients: ['500 g Mehl', '1 Päckchen Trockenhefe', '250 ml lauwarme Milch', '75 g Zucker',
      '75 g weiche Butter', '1 Ei', '1 Prise Salz', '1,5 kg Zwetschgen', '2 EL Zimtzucker'],
    steps: [
      'Das Mehl mit der Hefe mischen. Milch, Zucker, Butter, Ei und Salz dazugeben und zu einem glatten Teig kneten. An einem warmen Ort eine Stunde gehen lassen.',
      'Inzwischen die Zwetschgen waschen, halbieren und entsteinen.',
      'Den Teig auf einem gefetteten Backblech ausrollen und dicht wie Dachziegel mit den Zwetschgen belegen, die Schnittfläche nach oben.',
      'Nochmals 15 Minuten gehen lassen, dann bei 200 °C etwa 40 Minuten backen.',
      'Noch warm mit Zimtzucker bestreuen. Am besten mit Schlagsahne servieren.',
    ],
    ingredientsHeading: 'Zutaten',
    stepsHeading: 'Zubereitung',
    tip: 'Tipp: Im Spätsommer, wenn die Zwetschgen am besten sind, gleich ein zweites Blech backen. Der Kuchen lässt sich sehr gut einfrieren und ist in einer Stunde aufgetaut.',
    page: 87,
  },
  fr: {
    chapter: 'Gâteaux et pâtisseries',
    title: 'Le gâteau aux quetsches de mamie',
    subtitle: 'Pour 12 parts · Cuisson 40 minutes',
    ingredients: ['500 g de farine', '1 sachet de levure sèche', '250 ml de lait tiède', '75 g de sucre',
      '75 g de beurre mou', '1 œuf', '1 pincée de sel', '1,5 kg de quetsches', '2 c. à soupe de sucre à la cannelle'],
    steps: [
      'Mélanger la farine et la levure. Ajouter le lait, le sucre, le beurre, l’œuf et le sel et pétrir jusqu’à obtenir une pâte lisse. Laisser lever une heure dans un endroit chaud.',
      'Pendant ce temps, laver les quetsches, les couper en deux et les dénoyauter.',
      'Étaler la pâte sur une plaque beurrée et la recouvrir de quetsches bien serrées, face coupée vers le haut, comme des tuiles.',
      'Laisser lever encore 15 minutes, puis cuire environ 40 minutes à 200 °C.',
      'Saupoudrer de sucre à la cannelle tant que le gâteau est chaud. Délicieux avec de la crème fouettée.',
    ],
    ingredientsHeading: 'Ingrédients',
    stepsHeading: 'Préparation',
    tip: 'Astuce : à la fin de l’été, quand les quetsches sont à leur meilleur, en préparer tout de suite une deuxième plaque. Le gâteau se congèle très bien et décongèle en une heure.',
    page: 87,
  },
};

export const DISPLAY_NAME = 'Alex';

export const recipesIn = (lang) => RECIPES.map((recipe) => ({
  key: recipe.key,
  photos: recipe.photos,
  collections: recipe.collections,
  body: {
    title: recipe.title[lang],
    servings: recipe.servings,
    preparationTime: recipe.preparationTime,
    totalTime: recipe.totalTime,
    recipeType: recipe.recipeType,
    mealTypes: recipe.mealTypes,
    preparationSteps: recipe.steps[lang],
    neededIngredients: recipe.ingredients.map(([amount, unit, ...names]) => ({
      amount, unit: UNITS[unit][lang], ingredient: {name: names[LANGUAGES.indexOf(lang)]},
    })),
  },
}));

export const recipeTitle = (key, lang) => RECIPES.find((recipe) => recipe.key === key).title[lang];

export const weekIn = (lang) => WEEK.map((meals) => meals.map((meal) => meal.text ?
  {text: meal.text[lang]} :
  {...meal, title: recipeTitle(meal.recipe, lang)}));

export const shoppingIn = (lang) => SHOPPING.map((row) => {
  const [spec, recipe, bought] = row.slice(LANGUAGES.length);
  return {
    name: row[LANGUAGES.indexOf(lang)],
    spec: SPECS[lang]?.[spec] ?? spec,
    recipe,
    bought: bought === true,
  };
});

export const regularsIn = (lang) => REGULARS.map((names) => names[LANGUAGES.indexOf(lang)]);

// The second member of the demo household, who is also in the week plan ("Dinner at Sam's").
export const PARTNER_NAME = 'Sam';
export const HOUSEHOLD_NAME = 'Alex & Sam';

// A recipe link for the import screen. Nothing is imported, the link is only typed in.
export const IMPORT_URL = 'https://example.com/shakshuka';

// What the week planner is asked for: lunch and dinner every day, quick on workdays.
export const PLANNING_PROFILE = {
  name: {en: 'Our usual week', de: 'Unsere übliche Woche', fr: 'Notre semaine habituelle'},
  workdays: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
  weekend: ['SATURDAY', 'SUNDAY'],
  meals: ['LUNCH', 'DINNER'],
};
