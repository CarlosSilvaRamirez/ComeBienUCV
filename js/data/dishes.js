// ============================================
// Come Bien UCV — Dishes Data (~60 dishes)
// Complete nutritional info per dish
// ============================================

const DISHES = [
  // ══════════════════════════════════════
  // COMEDOR CENTRAL UCV (r1)
  // ══════════════════════════════════════

  // --- Desayuno ---
  { id: 'd1', img: 'https://image.pollinations.ai/prompt/Whole_wheat_bread_toast_with_fresh_avocado', restaurantId: 'r1', mealTime: 'desayuno', category: 'entrada',
    name: 'Pan integral con palta', emoji: '🥑', price: 4.50, kcal: 220,
    protein: 6, carbs: 28, fat: 12, fiber: 5, waitTime: 5,
    tag: 'popular', description: 'Pan integral artesanal con palta fresca y un toque de limón.' },
  { id: 'd2', img: 'https://image.pollinations.ai/prompt/Oatmeal_bowl_with_fruits_and_honey', restaurantId: 'r1', mealTime: 'desayuno', category: 'plato_principal',
    name: 'Avena con frutas y miel', emoji: '🥣', price: 5.00, kcal: 310,
    protein: 9, carbs: 55, fat: 6, fiber: 7, waitTime: 8,
    tag: 'recomendado', description: 'Avena cocida con plátano, fresas y un toque de miel de abeja.' },
  { id: 'd3', img: 'https://image.pollinations.ai/prompt/Glass_of_fresh_natural_orange_juice', restaurantId: 'r1', mealTime: 'desayuno', category: 'bebida',
    name: 'Jugo de naranja natural', emoji: '🍊', price: 3.00, kcal: 110,
    protein: 2, carbs: 26, fat: 0, fiber: 1, waitTime: 3,
    tag: null, description: 'Jugo de naranja recién exprimido, sin azúcar añadida.' },
  { id: 'd4', img: 'https://image.pollinations.ai/prompt/Spinach_omelette_with_cheese', restaurantId: 'r1', mealTime: 'desayuno', category: 'plato_principal',
    name: 'Tortilla de espinaca', emoji: '🥚', price: 5.50, kcal: 280,
    protein: 18, carbs: 8, fat: 20, fiber: 3, waitTime: 10,
    tag: null, description: 'Tortilla de huevos con espinaca fresca, cebolla y queso fresco.' },

  // --- Almuerzo ---
  { id: 'd5', img: 'https://image.pollinations.ai/prompt/Peruvian_quinoa_soup_with_vegetables', restaurantId: 'r1', mealTime: 'almuerzo', category: 'entrada',
    name: 'Sopa de quinua', emoji: '🍲', price: 4.00, kcal: 180,
    protein: 8, carbs: 30, fat: 3, fiber: 4, waitTime: 5,
    tag: 'popular', description: 'Sopa nutritiva con quinua, verduras y hierbas aromáticas.' },
  { id: 'd6', img: 'https://image.pollinations.ai/prompt/Quinoa_bowl_with_vegetables_and_avocado', restaurantId: 'r1', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Bowl de quinoa y vegetales', emoji: '🥗', price: 8.50, kcal: 380,
    protein: 22, carbs: 48, fat: 8, fiber: 6, waitTime: 10,
    tag: 'popular', description: 'Bowl nutritivo con quinoa, verduras salteadas, palta y semillas.' },
  { id: 'd7', img: 'https://image.pollinations.ai/prompt/Grilled_chicken_breast_with_brown_rice_and_salad', restaurantId: 'r1', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Pollo a la plancha con arroz integral', emoji: '🍗', price: 9.00, kcal: 450,
    protein: 35, carbs: 50, fat: 10, fiber: 3, waitTime: 12,
    tag: 'recomendado', description: 'Pechuga de pollo a la plancha con arroz integral y ensalada.' },
  { id: 'd8', img: 'https://image.pollinations.ai/prompt/Peruvian_chicha_morada_purple_corn_drink', restaurantId: 'r1', mealTime: 'almuerzo', category: 'bebida',
    name: 'Chicha morada natural', emoji: '🍇', price: 3.00, kcal: 120,
    protein: 1, carbs: 30, fat: 0, fiber: 1, waitTime: 2,
    tag: null, description: 'Bebida tradicional peruana de maíz morado con piña y canela.' },
  { id: 'd9', img: 'https://perudelights.com/wp-content/uploads/2013/09/Mazamorra-morada.-jpg-1.jpg', restaurantId: 'r1', mealTime: 'almuerzo', category: 'postre',
    name: 'Mazamorra morada', emoji: '🍮', price: 3.50, kcal: 200,
    protein: 2, carbs: 48, fat: 1, fiber: 2, waitTime: 3,
    tag: null, description: 'Postre tradicional peruano de maíz morado con frutas secas.' },

  // --- Cena ---
  { id: 'd10', img: 'https://elcomercio.pe/resizer/v2/WFWXJNMIPFECJLONPZN7YDSVII.jpg?auth=a79369312aa3b529c299631e9cd1699f9abb64f18b1590d06ab79da38e4b044e&width=1200&height=800&quality=75&smart=true', restaurantId: 'r1', mealTime: 'cena', category: 'entrada',
    name: 'Crema de zapallo', emoji: '🎃', price: 4.50, kcal: 160,
    protein: 5, carbs: 22, fat: 6, fiber: 4, waitTime: 5,
    tag: null, description: 'Crema suave de zapallo con un toque de jengibre y crutones.' },
  { id: 'd11', img: 'https://i.ytimg.com/vi/bjiwrWzwcsc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAUebbqREs_Z0BbPZ49UH8JYZ-KHg', restaurantId: 'r1', mealTime: 'cena', category: 'plato_principal',
    name: 'Pescado al vapor con verduras', emoji: '🐟', price: 9.50, kcal: 320,
    protein: 30, carbs: 18, fat: 14, fiber: 5, waitTime: 15,
    tag: 'recomendado', description: 'Filete de pescado al vapor con brócoli, zanahoria y papa.' },
  { id: 'd12', img: 'https://matchaflix.com/cdn/shop/articles/manzanilla-matchaflix_b4ed9f14-87fc-4f02-90ba-959058be65ec.jpg?v=1727273741', restaurantId: 'r1', mealTime: 'cena', category: 'bebida',
    name: 'Infusión de manzanilla', emoji: '🍵', price: 2.00, kcal: 5,
    protein: 0, carbs: 1, fat: 0, fiber: 0, waitTime: 3,
    tag: null, description: 'Infusión relajante de manzanilla natural, ideal para la noche.' },

  // ══════════════════════════════════════
  // ENSALADAS & CO. (r2)
  // ══════════════════════════════════════

  // --- Desayuno ---
  { id: 'd13', img: 'https://image.pollinations.ai/prompt/Greek_yogurt_bowl_with_granola_and_berries', restaurantId: 'r2', mealTime: 'desayuno', category: 'entrada',
    name: 'Yogurt griego con granola', emoji: '🥣', price: 6.00, kcal: 260,
    protein: 14, carbs: 35, fat: 8, fiber: 3, waitTime: 3,
    tag: 'popular', description: 'Yogurt griego natural con granola artesanal y frutos rojos.' },
  { id: 'd14', img: 'https://image.pollinations.ai/prompt/Whole_wheat_toast_topped_with_a_fried_egg', restaurantId: 'r2', mealTime: 'desayuno', category: 'plato_principal',
    name: 'Tostada integral con huevo', emoji: '🍳', price: 5.50, kcal: 290,
    protein: 16, carbs: 30, fat: 12, fiber: 4, waitTime: 8,
    tag: null, description: 'Tostada de pan integral con huevo pochado y aguacate.' },
  { id: 'd15', img: 'https://image.pollinations.ai/prompt/Red_berries_smoothie_in_a_glass', restaurantId: 'r2', mealTime: 'desayuno', category: 'bebida',
    name: 'Smoothie de frutos rojos', emoji: '🫐', price: 5.00, kcal: 170,
    protein: 4, carbs: 36, fat: 2, fiber: 5, waitTime: 5,
    tag: 'nuevo', description: 'Smoothie de arándanos, fresas y frambuesas con leche de almendras.' },

  // --- Almuerzo ---
  { id: 'd16', img: 'https://image.pollinations.ai/prompt/Caprese_salad_with_tomato_mozzarella_and_basil', restaurantId: 'r2', mealTime: 'almuerzo', category: 'entrada',
    name: 'Ensalada caprese', emoji: '🍅', price: 5.00, kcal: 180,
    protein: 10, carbs: 8, fat: 14, fiber: 2, waitTime: 5,
    tag: null, description: 'Tomate, mozzarella fresca, albahaca y aceite de oliva.' },
  { id: 'd17', img: 'https://image.pollinations.ai/prompt/Mediterranean_salad_with_feta_olives_cucumbers_and_tomatoes', restaurantId: 'r2', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Ensalada mediterránea', emoji: '🥗', price: 6.50, kcal: 290,
    protein: 12, carbs: 25, fat: 18, fiber: 6, waitTime: 8,
    tag: null, description: 'Lechuga, tomate cherry, pepino, aceitunas, queso feta y vinagreta.' },
  { id: 'd18', img: 'https://image.pollinations.ai/prompt/Caesar_salad_with_grilled_chicken_croutons_and_parmesan', restaurantId: 'r2', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Ensalada César con pollo', emoji: '🥬', price: 8.00, kcal: 350,
    protein: 28, carbs: 15, fat: 20, fiber: 3, waitTime: 10,
    tag: 'popular', description: 'Lechuga romana, pollo grillado, crutones y aderezo César casero.' },
  { id: 'd19', img: 'https://image.pollinations.ai/prompt/Pineapple_infused_water_with_mint_leaves', restaurantId: 'r2', mealTime: 'almuerzo', category: 'bebida',
    name: 'Agua de piña con hierbabuena', emoji: '🍍', price: 3.50, kcal: 80,
    protein: 1, carbs: 20, fat: 0, fiber: 1, waitTime: 3,
    tag: null, description: 'Agua fresca de piña natural con hojas de hierbabuena.' },
  { id: 'd20', img: 'https://image.pollinations.ai/prompt/Fruit_parfait_in_a_glass_with_yogurt_and_granola', restaurantId: 'r2', mealTime: 'almuerzo', category: 'postre',
    name: 'Parfait de frutas', emoji: '🍓', price: 5.50, kcal: 210,
    protein: 8, carbs: 32, fat: 6, fiber: 3, waitTime: 3,
    tag: 'nuevo', description: 'Capas de yogurt, granola y frutas frescas de temporada.' },

  // --- Cena ---
  { id: 'd21', img: 'https://image.pollinations.ai/prompt/Light_minestrone_vegetable_soup', restaurantId: 'r2', mealTime: 'cena', category: 'entrada',
    name: 'Sopa minestrone light', emoji: '🍜', price: 5.00, kcal: 150,
    protein: 6, carbs: 22, fat: 4, fiber: 5, waitTime: 5,
    tag: null, description: 'Sopa italiana de verduras con pasta integral y hierbas.' },
  { id: 'd22', img: 'https://image.pollinations.ai/prompt/Healthy_bowl_with_canned_tuna_and_fresh_vegetables', restaurantId: 'r2', mealTime: 'cena', category: 'plato_principal',
    name: 'Bowl de atún y vegetales', emoji: '🐟', price: 9.00, kcal: 340,
    protein: 30, carbs: 22, fat: 15, fiber: 4, waitTime: 10,
    tag: 'recomendado', description: 'Atún sellado con mix de hojas verdes, edamame y sésamo.' },
  { id: 'd23', img: 'https://image.pollinations.ai/prompt/Cup_of_green_tea_with_lemon_slice', restaurantId: 'r2', mealTime: 'cena', category: 'bebida',
    name: 'Té verde con limón', emoji: '🍵', price: 2.50, kcal: 10,
    protein: 0, carbs: 2, fat: 0, fiber: 0, waitTime: 3,
    tag: null, description: 'Té verde japonés con un toque de limón fresco.' },

  // ══════════════════════════════════════
  // JUGOS NATURALES PLAZA (r3)
  // ══════════════════════════════════════

  // --- Desayuno ---
  { id: 'd24', img: 'https://image.pollinations.ai/prompt/Acai_bowl_topped_with_berries_and_banana_slices', restaurantId: 'r3', mealTime: 'desayuno', category: 'entrada',
    name: 'Tazón de açaí', emoji: '🫐', price: 6.00, kcal: 300,
    protein: 5, carbs: 50, fat: 10, fiber: 7, waitTime: 5,
    tag: 'popular', description: 'Açaí blended con plátano, granola, coco rallado y miel.' },
  { id: 'd25', img: 'https://image.pollinations.ai/prompt/Healthy_green_detox_juice_in_a_glass', restaurantId: 'r3', mealTime: 'desayuno', category: 'bebida',
    name: 'Jugo verde detox', emoji: '🥬', price: 4.50, kcal: 90,
    protein: 3, carbs: 18, fat: 1, fiber: 4, waitTime: 5,
    tag: 'nuevo', description: 'Espinaca, pepino, apio, manzana verde y jengibre.' },
  { id: 'd26', img: 'https://image.pollinations.ai/prompt/Mango_and_passion_fruit_yellow_smoothie', restaurantId: 'r3', mealTime: 'desayuno', category: 'bebida',
    name: 'Smoothie de mango y maracuyá', emoji: '🥭', price: 5.00, kcal: 180,
    protein: 3, carbs: 40, fat: 2, fiber: 3, waitTime: 5,
    tag: 'popular', description: 'Smoothie tropical de mango, maracuyá y leche de coco.' },

  // --- Almuerzo ---
  { id: 'd27', img: 'https://image.pollinations.ai/prompt/Healthy_chicken_sandwich_on_whole_wheat_bread', restaurantId: 'r3', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Sándwich integral de pollo', emoji: '🥪', price: 5.50, kcal: 320,
    protein: 22, carbs: 35, fat: 10, fiber: 4, waitTime: 8,
    tag: null, description: 'Pan integral con pollo deshilachado, lechuga, tomate y palta.' },
  { id: 'd28', img: 'https://image.pollinations.ai/prompt/Green_energy_smoothie_drink', restaurantId: 'r3', mealTime: 'almuerzo', category: 'bebida',
    name: 'Smoothie verde energizante', emoji: '🥤', price: 4.00, kcal: 180,
    protein: 5, carbs: 32, fat: 4, fiber: 5, waitTime: 5,
    tag: 'nuevo', description: 'Espinaca, plátano, mantequilla de maní y leche de avena.' },
  { id: 'd29', img: 'https://image.pollinations.ai/prompt/Frozen_lemonade_with_chia_seeds', restaurantId: 'r3', mealTime: 'almuerzo', category: 'bebida',
    name: 'Limonada frozen con chía', emoji: '🍋', price: 3.50, kcal: 95,
    protein: 2, carbs: 20, fat: 2, fiber: 4, waitTime: 4,
    tag: null, description: 'Limonada frozen con semillas de chía y hierbabuena.' },

  // --- Cena ---
  { id: 'd30', img: 'https://image.pollinations.ai/prompt/Golden_milk_turmeric_latte_in_a_mug', restaurantId: 'r3', mealTime: 'cena', category: 'bebida',
    name: 'Leche dorada (Golden Milk)', emoji: '🥛', price: 4.00, kcal: 130,
    protein: 4, carbs: 18, fat: 5, fiber: 1, waitTime: 5,
    tag: 'nuevo', description: 'Leche de almendras con cúrcuma, canela, jengibre y miel.' },
  { id: 'd31', img: 'https://image.pollinations.ai/prompt/Tortilla_wrap_filled_with_peanut_butter_and_banana', restaurantId: 'r3', mealTime: 'cena', category: 'plato_principal',
    name: 'Wrap de frutas y mantequilla de maní', emoji: '🫔', price: 4.50, kcal: 280,
    protein: 10, carbs: 35, fat: 14, fiber: 4, waitTime: 5,
    tag: null, description: 'Tortilla integral con mantequilla de maní, plátano y fresas.' },

  // ══════════════════════════════════════
  // WRAP STATION (r4)
  // ══════════════════════════════════════

  // --- Desayuno ---
  { id: 'd32', img: 'https://image.pollinations.ai/prompt/Healthy_wrap_with_scrambled_eggs_and_spinach', restaurantId: 'r4', mealTime: 'desayuno', category: 'plato_principal',
    name: 'Wrap de huevo y espinaca', emoji: '🌯', price: 6.00, kcal: 310,
    protein: 18, carbs: 28, fat: 14, fiber: 3, waitTime: 8,
    tag: null, description: 'Tortilla integral con huevo revuelto, espinaca y queso fresco.' },
  { id: 'd33', img: 'https://image.pollinations.ai/prompt/Fresh_fruit_bowl_sprinkled_with_chia_seeds', restaurantId: 'r4', mealTime: 'desayuno', category: 'entrada',
    name: 'Bowl de frutas con chía', emoji: '🍇', price: 5.00, kcal: 220,
    protein: 5, carbs: 42, fat: 5, fiber: 8, waitTime: 3,
    tag: 'popular', description: 'Mix de frutas de temporada con semillas de chía y miel.' },
  { id: 'd34', img: 'https://image.pollinations.ai/prompt/Coffee_with_almond_milk_latte_art', restaurantId: 'r4', mealTime: 'desayuno', category: 'bebida',
    name: 'Café con leche de almendras', emoji: '☕', price: 4.00, kcal: 80,
    protein: 2, carbs: 10, fat: 4, fiber: 1, waitTime: 3,
    tag: null, description: 'Café de especialidad con leche de almendras sin azúcar.' },

  // --- Almuerzo ---
  { id: 'd35', img: 'https://image.pollinations.ai/prompt/Bowl_of_hummus_with_carrot_sticks_for_dipping', restaurantId: 'r4', mealTime: 'almuerzo', category: 'entrada',
    name: 'Hummus con palitos de zanahoria', emoji: '🥕', price: 4.50, kcal: 160,
    protein: 6, carbs: 18, fat: 8, fiber: 5, waitTime: 3,
    tag: null, description: 'Hummus casero con palitos de zanahoria y apio crujientes.' },
  { id: 'd36', img: 'https://image.pollinations.ai/prompt/Whole_wheat_wrap_filled_with_grilled_chicken_and_lettuce', restaurantId: 'r4', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Wrap integral con pollo', emoji: '🌯', price: 7.00, kcal: 420,
    protein: 28, carbs: 40, fat: 16, fiber: 5, waitTime: 10,
    tag: 'oferta', description: 'Tortilla integral con pollo grillado, lechuga, tomate y salsa yogurt.' },
  { id: 'd37', img: 'https://image.pollinations.ai/prompt/Protein_bowl_with_lentils_and_vegetables', restaurantId: 'r4', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Bowl proteico de lenteja', emoji: '🥘', price: 8.00, kcal: 390,
    protein: 24, carbs: 50, fat: 8, fiber: 12, waitTime: 10,
    tag: 'recomendado', description: 'Lentejas con arroz integral, verduras salteadas y huevo pochado.' },
  { id: 'd38', img: 'https://image.pollinations.ai/prompt/Hibiscus_iced_tea_agua_de_jamaica_red_drink', restaurantId: 'r4', mealTime: 'almuerzo', category: 'bebida',
    name: 'Agua de jamaica', emoji: '🌺', price: 3.00, kcal: 70,
    protein: 0, carbs: 18, fat: 0, fiber: 0, waitTime: 2,
    tag: null, description: 'Agua de flor de jamaica con un toque de canela.' },

  // --- Cena ---
  { id: 'd39', img: 'https://image.pollinations.ai/prompt/Falafel_wrap_with_vegetables_and_tahini', restaurantId: 'r4', mealTime: 'cena', category: 'plato_principal',
    name: 'Wrap de falafel', emoji: '🧆', price: 7.50, kcal: 380,
    protein: 15, carbs: 42, fat: 18, fiber: 8, waitTime: 12,
    tag: null, description: 'Wrap integral con falafel casero, hummus, lechuga y tahini.' },
  { id: 'd40', img: 'https://image.pollinations.ai/prompt/Steamed_edamame_pods_with_sea_salt', restaurantId: 'r4', mealTime: 'cena', category: 'entrada',
    name: 'Edamame con sal de mar', emoji: '🫛', price: 4.00, kcal: 120,
    protein: 11, carbs: 9, fat: 5, fiber: 5, waitTime: 5,
    tag: 'popular', description: 'Edamame al vapor con sal de mar y un toque de sésamo.' },
  { id: 'd41', img: 'https://image.pollinations.ai/prompt/Mint_and_ginger_hot_herbal_tea', restaurantId: 'r4', mealTime: 'cena', category: 'bebida',
    name: 'Infusión de menta y jengibre', emoji: '🍵', price: 2.50, kcal: 8,
    protein: 0, carbs: 2, fat: 0, fiber: 0, waitTime: 3,
    tag: null, description: 'Infusión digestiva de menta fresca con jengibre rallado.' },

  // ══════════════════════════════════════
  // EL BUEN PLATO (r5)
  // ══════════════════════════════════════

  // --- Desayuno ---
  { id: 'd42', img: 'https://image.pollinations.ai/prompt/Peruvian_green_tamale_tamalito_verde_with_salsa_criolla', restaurantId: 'r5', mealTime: 'desayuno', category: 'plato_principal',
    name: 'Tamal verde con ají', emoji: '🫔', price: 4.50, kcal: 280,
    protein: 10, carbs: 38, fat: 12, fiber: 3, waitTime: 5,
    tag: 'popular', description: 'Tamal de maíz relleno de pollo, cocido en hoja de plátano.' },
  { id: 'd43', img: 'https://image.pollinations.ai/prompt/Peruvian_pan_con_chicharron_sandwich_with_sweet_potato_and_onion', restaurantId: 'r5', mealTime: 'desayuno', category: 'entrada',
    name: 'Pan con chicharrón light', emoji: '🥖', price: 5.00, kcal: 320,
    protein: 18, carbs: 30, fat: 14, fiber: 2, waitTime: 8,
    tag: null, description: 'Pan francés con chicharrón de cerdo magro, camote y cebolla.' },
  { id: 'd44', img: 'https://image.pollinations.ai/prompt/Peruvian_emoliente_hot_herbal_drink_in_a_glass', restaurantId: 'r5', mealTime: 'desayuno', category: 'bebida',
    name: 'Emoliente tradicional', emoji: '☕', price: 2.00, kcal: 60,
    protein: 1, carbs: 14, fat: 0, fiber: 1, waitTime: 2,
    tag: null, description: 'Bebida caliente de cebada, linaza, boldo y limón.' },

  // --- Almuerzo ---
  { id: 'd45', img: 'https://image.pollinations.ai/prompt/Peruvian_ceviche_raw_fish_marinated_in_lime_juice_with_corn_and_sweet_potato', restaurantId: 'r5', mealTime: 'almuerzo', category: 'entrada',
    name: 'Ceviche de pescado', emoji: '🐟', price: 8.00, kcal: 180,
    protein: 22, carbs: 12, fat: 4, fiber: 2, waitTime: 10,
    tag: 'popular', description: 'Ceviche fresco de pescado con cebolla morada, choclo y camote.' },
  { id: 'd46', img: 'https://image.pollinations.ai/prompt/Healthy_Peruvian_lomo_saltado_beef_stir_fry_with_tomatoes', restaurantId: 'r5', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Lomo saltado fitness', emoji: '🥩', price: 12.00, kcal: 420,
    protein: 35, carbs: 38, fat: 14, fiber: 3, waitTime: 15,
    tag: 'recomendado', description: 'Lomo saltado con arroz integral, menos aceite y más verduras.' },
  { id: 'd47', img: 'https://image.pollinations.ai/prompt/Peruvian_aji_de_gallina_creamy_yellow_chicken_stew_with_rice', restaurantId: 'r5', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Ají de gallina integral', emoji: '🍛', price: 10.00, kcal: 450,
    protein: 28, carbs: 45, fat: 18, fiber: 4, waitTime: 12,
    tag: 'popular', description: 'Ají de gallina con arroz integral, huevo y aceituna.' },
  { id: 'd48', img: 'https://image.pollinations.ai/prompt/Healthy_balanced_lunch_tray_with_soup_main_dish_and_drink', restaurantId: 'r5', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Combo estudiante completo', emoji: '🍱', price: 9.50, kcal: 520,
    protein: 30, carbs: 60, fat: 16, fiber: 5, waitTime: 10,
    tag: 'recomendado', description: 'Entrada + segundo + bebida, menú completo balanceado del día.' },
  { id: 'd49', img: 'https://image.pollinations.ai/prompt/Passion_fruit_juice_in_a_glass', restaurantId: 'r5', mealTime: 'almuerzo', category: 'bebida',
    name: 'Refresco de maracuyá', emoji: '🧃', price: 3.00, kcal: 100,
    protein: 1, carbs: 24, fat: 0, fiber: 2, waitTime: 3,
    tag: null, description: 'Refresco natural de maracuyá con un toque de azúcar morena.' },
  { id: 'd50', img: 'https://image.pollinations.ai/prompt/Healthy_rice_pudding_arroz_con_leche_with_cinnamon', restaurantId: 'r5', mealTime: 'almuerzo', category: 'postre',
    name: 'Arroz con leche light', emoji: '🍚', price: 3.50, kcal: 180,
    protein: 5, carbs: 35, fat: 3, fiber: 1, waitTime: 3,
    tag: null, description: 'Arroz con leche con leche descremada y canela, menos azúcar.' },

  // --- Cena ---
  { id: 'd51', img: 'https://image.pollinations.ai/prompt/Peruvian_sopa_criolla_noodle_soup_with_beef_and_egg', restaurantId: 'r5', mealTime: 'cena', category: 'entrada',
    name: 'Sopa criolla light', emoji: '🍲', price: 5.00, kcal: 200,
    protein: 12, carbs: 25, fat: 6, fiber: 3, waitTime: 8,
    tag: null, description: 'Sopa criolla con fideos, carne y huevo, versión ligera.' },
  { id: 'd52', img: 'https://image.pollinations.ai/prompt/Peruvian_arroz_chaufa_vegetable_fried_rice', restaurantId: 'r5', mealTime: 'cena', category: 'plato_principal',
    name: 'Arroz chaufa de verduras', emoji: '🍳', price: 8.50, kcal: 380,
    protein: 14, carbs: 52, fat: 12, fiber: 4, waitTime: 12,
    tag: 'nuevo', description: 'Arroz chaufa vegetariano con huevo, verduras y sillao.' },
  { id: 'd53', img: 'https://image.pollinations.ai/prompt/Peruvian_causa_rellena_mashed_yellow_potato_layered_with_tuna', restaurantId: 'r5', mealTime: 'cena', category: 'plato_principal',
    name: 'Causa rellena de atún', emoji: '🥔', price: 7.00, kcal: 310,
    protein: 18, carbs: 35, fat: 12, fiber: 3, waitTime: 8,
    tag: null, description: 'Causa de papa amarilla rellena de atún con palta y mayonesa light.' },
  { id: 'd54', img: 'https://image.pollinations.ai/prompt/Cup_of_hot_anise_tea', restaurantId: 'r5', mealTime: 'cena', category: 'bebida',
    name: 'Infusión de anís', emoji: '🍵', price: 2.00, kcal: 5,
    protein: 0, carbs: 1, fat: 0, fiber: 0, waitTime: 3,
    tag: null, description: 'Infusión digestiva de anís estrellado, perfecta después de cenar.' },

  // ══════════════════════════════════════
  // EXTRA DISHES (r1-r5 mix for variety)
  // ══════════════════════════════════════

  { id: 'd55', img: 'https://image.pollinations.ai/prompt/Lentil_stew_with_rice_and_plantain', restaurantId: 'r1', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Menestra de lentejas con arroz', emoji: '🫘', price: 7.00, kcal: 400,
    protein: 20, carbs: 58, fat: 8, fiber: 14, waitTime: 10,
    tag: 'oferta', description: 'Lentejas guisadas con arroz integral, ensalada y plátano.' },
  { id: 'd56', img: 'https://image.pollinations.ai/prompt/Hawaiian_salmon_poke_bowl_with_rice_and_avocado', restaurantId: 'r2', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Poke bowl de salmón', emoji: '🍣', price: 11.00, kcal: 420,
    protein: 28, carbs: 45, fat: 14, fiber: 4, waitTime: 10,
    tag: 'nuevo', description: 'Arroz de sushi con salmón, palta, pepino, edamame y sésamo.' },
  { id: 'd57', img: 'https://image.pollinations.ai/prompt/Banana_protein_shake_in_a_glass', restaurantId: 'r3', mealTime: 'almuerzo', category: 'bebida',
    name: 'Batido proteico de plátano', emoji: '🍌', price: 5.50, kcal: 250,
    protein: 20, carbs: 30, fat: 6, fiber: 3, waitTime: 5,
    tag: 'popular', description: 'Plátano, proteína vegetal, mantequilla de maní y leche de avena.' },
  { id: 'd58', img: 'https://image.pollinations.ai/prompt/Mediterranean_chickpea_bowl_with_cucumber_and_feta', restaurantId: 'r4', mealTime: 'almuerzo', category: 'plato_principal',
    name: 'Bowl mediterráneo de garbanzos', emoji: '🧆', price: 8.50, kcal: 380,
    protein: 16, carbs: 48, fat: 14, fiber: 10, waitTime: 10,
    tag: 'nuevo', description: 'Garbanzos, tomate cherry, pepino, feta, aceitunas y tahini.' },
  { id: 'd59', img: 'https://image.pollinations.ai/prompt/Peruvian_papa_a_la_huancaina_sliced_potatoes_with_yellow_cheese_sauce', restaurantId: 'r5', mealTime: 'almuerzo', category: 'entrada',
    name: 'Papa a la huancaína light', emoji: '🥔', price: 5.00, kcal: 220,
    protein: 8, carbs: 28, fat: 10, fiber: 2, waitTime: 5,
    tag: 'popular', description: 'Papa cocida con crema huancaína light, huevo y aceituna.' },
  { id: 'd60', img: 'https://image.pollinations.ai/prompt/Whole_wheat_pancakes_topped_with_fresh_fruit', restaurantId: 'r2', mealTime: 'desayuno', category: 'plato_principal',
    name: 'Pancakes integrales con fruta', emoji: '🥞', price: 7.00, kcal: 350,
    protein: 12, carbs: 50, fat: 12, fiber: 5, waitTime: 10,
    tag: 'oferta', description: 'Pancakes de avena y plátano con frutos rojos y miel.' },

  // ══════════════════════════════════════
  // POLLERÍA FIT GRILL (r6)
  // ══════════════════════════════════════
  { id:'d61', img: 'https://image.pollinations.ai/prompt/Quarter_grilled_chicken_with_salad', restaurantId:'r6', mealTime:'almuerzo', category:'plato_principal', name:'1/4 de pollo a la parrilla', emoji:'🍗', price:12.00, kcal:480, protein:42, carbs:20, fat:26, fiber:4, waitTime:15, tag:'recomendado', allergens:[], description:'Cuarto de pollo a la parrilla con ensalada fresca y camote al horno.' },
  { id:'d62', img: 'https://image.pollinations.ai/prompt/Grilled_chicken_and_vegetable_skewers', restaurantId:'r6', mealTime:'almuerzo', category:'plato_principal', name:'Brochetas de pollo y verduras', emoji:'🍗', price:10.00, kcal:360, protein:35, carbs:16, fat:14, fiber:3, waitTime:12, tag:'popular', allergens:['soya'], description:'Brochetas de pechuga marinada con pimiento, cebolla y calabacín.' },
  { id:'d63', img: 'https://image.pollinations.ai/prompt/Fresh_salad_topped_with_sliced_grilled_chicken', restaurantId:'r6', mealTime:'almuerzo', category:'entrada', name:'Ensalada de pollo grillado', emoji:'🥗', price:9.00, kcal:300, protein:32, carbs:12, fat:12, fiber:4, waitTime:8, tag:null, allergens:[], description:'Mix de hojas verdes con pollo grillado, tomate cherry y vinagreta ligera.' },
  { id:'d64', img: 'https://image.pollinations.ai/prompt/Healthy_baked_BBQ_chicken_wings', restaurantId:'r6', mealTime:'cena', category:'plato_principal', name:'Alitas al horno BBQ light', emoji:'🍗', price:11.00, kcal:420, protein:30, carbs:22, fat:22, fiber:2, waitTime:15, tag:null, allergens:[], description:'Alitas horneadas con salsa BBQ casera baja en azúcar y papas rústicas.' },
  { id:'d65', img: 'https://image.pollinations.ai/prompt/Glass_of_classic_lemonade_with_ice', restaurantId:'r6', mealTime:'almuerzo', category:'bebida', name:'Limonada clásica', emoji:'🍋', price:3.50, kcal:90, protein:0, carbs:22, fat:0, fiber:1, waitTime:3, tag:null, allergens:[], description:'Limonada natural con hielo y hierbabuena.' },

  // ══════════════════════════════════════
  // SANGUCHERÍA LA ESQUINA (r7)
  // ══════════════════════════════════════
  { id:'d66', img: 'https://image.pollinations.ai/prompt/Shredded_chicken_sandwich_peruvian_style', restaurantId:'r7', mealTime:'desayuno', category:'plato_principal', name:'Pan con pollo deshilachado', emoji:'🥪', price:6.00, kcal:340, protein:22, carbs:36, fat:10, fiber:3, waitTime:6, tag:'popular', allergens:['gluten','huevo'], description:'Pan artesanal con pollo deshilachado, lechuga, tomate y mayonesa light.' },
  { id:'d67', img: 'https://image.pollinations.ai/prompt/Egg_and_avocado_sandwich', restaurantId:'r7', mealTime:'desayuno', category:'plato_principal', name:'Sánguche de huevo y palta', emoji:'🥪', price:5.50, kcal:320, protein:14, carbs:30, fat:16, fiber:4, waitTime:6, tag:null, allergens:['gluten','huevo'], description:'Pan integral con huevo, palta fresca y un toque de limón.' },
  { id:'d68', img: 'https://image.pollinations.ai/prompt/Tuna_salad_sandwich', restaurantId:'r7', mealTime:'almuerzo', category:'plato_principal', name:'Sánguche de atún', emoji:'🥪', price:6.50, kcal:360, protein:26, carbs:34, fat:12, fiber:3, waitTime:6, tag:null, allergens:['gluten','pescado','huevo'], description:'Pan integral con atún, cebolla morada, lechuga y mayonesa light.' },
  { id:'d69', img: 'https://image.pollinations.ai/prompt/Fresh_papaya_juice_in_a_glass', restaurantId:'r7', mealTime:'desayuno', category:'bebida', name:'Jugo de papaya', emoji:'🧃', price:3.50, kcal:110, protein:1, carbs:26, fat:0, fiber:2, waitTime:4, tag:null, allergens:[], description:'Jugo natural de papaya con naranja, sin azúcar añadida.' },
  { id:'d70', img: 'https://image.pollinations.ai/prompt/Vegetarian_sandwich_with_fresh_vegetables', restaurantId:'r7', mealTime:'almuerzo', category:'plato_principal', name:'Sánguche vegetariano', emoji:'🥪', price:6.00, kcal:300, protein:12, carbs:38, fat:11, fiber:6, waitTime:6, tag:'nuevo', allergens:['gluten'], description:'Pan integral con palta, tomate, champiñones grillados y rúcula.' },

  // ══════════════════════════════════════
  // VEGGIE GARDEN (r8)
  // ══════════════════════════════════════
  { id:'d71', img: 'https://image.pollinations.ai/prompt/Vegan_bowl_with_tofu_and_quinoa', restaurantId:'r8', mealTime:'almuerzo', category:'plato_principal', name:'Bowl de tofu y quinua', emoji:'🥘', price:9.50, kcal:390, protein:22, carbs:46, fat:12, fiber:8, waitTime:10, tag:'recomendado', allergens:['soya'], description:'Tofu salteado con quinua, verduras al wok y salsa de sésamo.' },
  { id:'d72', img: 'https://image.pollinations.ai/prompt/Vegan_lentil_burger', restaurantId:'r8', mealTime:'almuerzo', category:'plato_principal', name:'Hamburguesa de lentejas', emoji:'🌱', price:8.50, kcal:410, protein:18, carbs:50, fat:14, fiber:10, waitTime:12, tag:'popular', allergens:['gluten'], description:'Medallón de lentejas en pan integral con vegetales y mayonesa vegana.' },
  { id:'d73', img: 'https://image.pollinations.ai/prompt/Vegan_chickpea_salad', restaurantId:'r8', mealTime:'almuerzo', category:'entrada', name:'Ensalada vegana de garbanzos', emoji:'🥗', price:7.00, kcal:290, protein:14, carbs:34, fat:10, fiber:9, waitTime:6, tag:null, allergens:[], description:'Garbanzos, pepino, tomate, palta y limón sobre hojas verdes.' },
  { id:'d74', img: 'https://image.pollinations.ai/prompt/Vegan_chickpea_curry_with_rice', restaurantId:'r8', mealTime:'cena', category:'plato_principal', name:'Curry de garbanzos', emoji:'🍛', price:9.00, kcal:380, protein:16, carbs:52, fat:12, fiber:11, waitTime:12, tag:'nuevo', allergens:[], description:'Garbanzos en curry de coco con arroz integral y cilantro.' },
  { id:'d75', img: 'https://image.pollinations.ai/prompt/Vegan_green_smoothie_plant_based', restaurantId:'r8', mealTime:'desayuno', category:'bebida', name:'Smoothie verde vegano', emoji:'🥤', price:5.00, kcal:190, protein:6, carbs:30, fat:5, fiber:6, waitTime:5, tag:null, allergens:['frutos_secos'], description:'Espinaca, plátano, mantequilla de almendras y leche de avena.' },

  // ══════════════════════════════════════
  // CAFÉ UNIVERSITARIO (r9)
  // ══════════════════════════════════════
  { id:'d76', img: 'https://image.pollinations.ai/prompt/Cup_of_cappuccino_coffee_with_foam', restaurantId:'r9', mealTime:'desayuno', category:'bebida', name:'Capuccino', emoji:'☕', price:5.00, kcal:120, protein:6, carbs:12, fat:5, fiber:0, waitTime:5, tag:'popular', allergens:['lacteos'], description:'Espresso con leche vaporizada y espuma cremosa.' },
  { id:'d77', img: 'https://image.pollinations.ai/prompt/Whole_wheat_croissant', restaurantId:'r9', mealTime:'desayuno', category:'entrada', name:'Croissant integral', emoji:'🥖', price:4.00, kcal:260, protein:6, carbs:30, fat:12, fiber:3, waitTime:3, tag:null, allergens:['gluten','lacteos','huevo'], description:'Croissant de harina integral, crocante por fuera y suave por dentro.' },
  { id:'d78', img: 'https://image.pollinations.ai/prompt/Healthy_french_toast_with_berries', restaurantId:'r9', mealTime:'desayuno', category:'plato_principal', name:'Tostadas francesas light', emoji:'🍳', price:6.50, kcal:330, protein:12, carbs:44, fat:11, fiber:3, waitTime:8, tag:'nuevo', allergens:['gluten','huevo','lacteos'], description:'Pan integral en huevo y canela, con frutas y un hilo de miel.' },
  { id:'d79', img: 'https://image.pollinations.ai/prompt/Cup_of_black_americano_coffee', restaurantId:'r9', mealTime:'desayuno', category:'bebida', name:'Café americano', emoji:'☕', price:3.00, kcal:10, protein:0, carbs:1, fat:0, fiber:0, waitTime:3, tag:null, allergens:[], description:'Café de especialidad filtrado, negro y aromático.' },
  { id:'d80', img: 'https://image.pollinations.ai/prompt/Bowl_of_yogurt_topped_with_granola', restaurantId:'r9', mealTime:'desayuno', category:'entrada', name:'Yogurt con granola', emoji:'🥣', price:5.50, kcal:270, protein:14, carbs:36, fat:8, fiber:4, waitTime:3, tag:'popular', allergens:['lacteos','frutos_secos'], description:'Yogurt natural con granola artesanal y frutas de estación.' },

  // ══════════════════════════════════════
  // POKE & SUSHI BOWL (r10)
  // ══════════════════════════════════════
  { id:'d81', img: 'https://image.pollinations.ai/prompt/Hawaiian_tuna_poke_bowl_with_rice', restaurantId:'r10', mealTime:'almuerzo', category:'plato_principal', name:'Poke bowl de atún', emoji:'🍣', price:13.00, kcal:430, protein:30, carbs:48, fat:12, fiber:4, waitTime:10, tag:'recomendado', allergens:['pescado','soya'], description:'Atún fresco, arroz, palta, edamame, mango y salsa ponzu.' },
  { id:'d82', img: 'https://image.pollinations.ai/prompt/Hawaiian_salmon_poke_bowl_with_rice', restaurantId:'r10', mealTime:'almuerzo', category:'plato_principal', name:'Poke bowl de salmón', emoji:'🍣', price:14.00, kcal:450, protein:28, carbs:46, fat:16, fiber:4, waitTime:10, tag:'popular', allergens:['pescado','soya'], description:'Salmón, arroz de sushi, pepino, palta, sésamo y salsa teriyaki.' },
  { id:'d83', img: 'https://image.pollinations.ai/prompt/California_sushi_roll_with_crab_and_avocado', restaurantId:'r10', mealTime:'cena', category:'plato_principal', name:'Sushi roll California', emoji:'🍣', price:12.00, kcal:380, protein:14, carbs:56, fat:10, fiber:3, waitTime:12, tag:null, allergens:['pescado','mariscos','soya'], description:'Roll de kanikama, palta y pepino, 8 piezas con sésamo.' },
  { id:'d84', img: 'https://image.pollinations.ai/prompt/Steamed_edamame_in_a_bowl', restaurantId:'r10', mealTime:'cena', category:'entrada', name:'Edamame al vapor', emoji:'🫛', price:5.00, kcal:120, protein:11, carbs:9, fat:5, fiber:5, waitTime:5, tag:null, allergens:['soya'], description:'Vainas de soya al vapor con sal de mar.' },
  { id:'d85', img: 'https://image.pollinations.ai/prompt/Glass_of_iced_green_tea', restaurantId:'r10', mealTime:'cena', category:'bebida', name:'Té verde frío', emoji:'🍵', price:3.00, kcal:15, protein:0, carbs:3, fat:0, fiber:0, waitTime:3, tag:null, allergens:[], description:'Té verde helado con limón, sin azúcar.' },

  // ══════════════════════════════════════
  // CEVICHERÍA EL MUELLE (r11)
  // ══════════════════════════════════════
  { id:'d86', img: 'https://image.pollinations.ai/prompt/Peruvian_mixed_seafood_ceviche', restaurantId:'r11', mealTime:'almuerzo', category:'entrada', name:'Ceviche mixto', emoji:'🐟', price:14.00, kcal:220, protein:28, carbs:14, fat:5, fiber:2, waitTime:12, tag:'recomendado', allergens:['pescado','mariscos'], description:'Pescado y mariscos en leche de tigre con cebolla, choclo y camote.' },
  { id:'d87', img: 'https://image.pollinations.ai/prompt/Peruvian_tiradito_thinly_sliced_raw_fish_in_yellow_sauce', restaurantId:'r11', mealTime:'almuerzo', category:'entrada', name:'Tiradito de pescado', emoji:'🐟', price:12.00, kcal:190, protein:26, carbs:8, fat:6, fiber:1, waitTime:10, tag:'popular', allergens:['pescado'], description:'Láminas de pescado en salsa de ají amarillo y limón.' },
  { id:'d88', img: 'https://image.pollinations.ai/prompt/Peruvian_arroz_con_mariscos_seafood_rice', restaurantId:'r11', mealTime:'almuerzo', category:'plato_principal', name:'Arroz con mariscos', emoji:'🍚', price:16.00, kcal:480, protein:26, carbs:58, fat:14, fiber:3, waitTime:15, tag:null, allergens:['mariscos'], description:'Arroz meloso con mix de mariscos y ají panca.' },
  { id:'d89', img: 'https://image.pollinations.ai/prompt/Peruvian_chicha_morada_purple_corn_drink_with_fruit_bits', restaurantId:'r11', mealTime:'almuerzo', category:'bebida', name:'Chicha morada', emoji:'🍇', price:3.50, kcal:120, protein:1, carbs:30, fat:0, fiber:1, waitTime:2, tag:null, allergens:[], description:'Chicha morada casera con piña y canela.' },
  { id:'d90', img: 'https://image.pollinations.ai/prompt/Peruvian_sudado_de_pescado_steamed_fish_stew_with_tomatoes', restaurantId:'r11', mealTime:'cena', category:'plato_principal', name:'Sudado de pescado', emoji:'🍲', price:15.00, kcal:320, protein:32, carbs:18, fat:12, fiber:3, waitTime:18, tag:'recomendado', allergens:['pescado'], description:'Filete de pescado sudado con tomate, cebolla y culantro.' },

  // ══════════════════════════════════════
  // LA MENESTRERÍA (r12)
  // ══════════════════════════════════════
  { id:'d91', img: 'https://image.pollinations.ai/prompt/Peruvian_seco_de_pollo_cilantro_chicken_stew_with_beans_and_rice', restaurantId:'r12', mealTime:'almuerzo', category:'plato_principal', name:'Frejoles con seco de pollo', emoji:'🫘', price:9.00, kcal:520, protein:28, carbs:62, fat:16, fiber:12, waitTime:12, tag:'popular', allergens:[], description:'Frejoles canarios con seco de pollo al culantro y arroz.' },
  { id:'d92', img: 'https://image.pollinations.ai/prompt/Lentil_stew_with_rice_peruvian_style', restaurantId:'r12', mealTime:'almuerzo', category:'plato_principal', name:'Lentejas guisadas con arroz', emoji:'🫘', price:7.00, kcal:400, protein:20, carbs:58, fat:8, fiber:14, waitTime:10, tag:'oferta', allergens:[], description:'Lentejas guisadas con arroz integral, ensalada y plátano.' },
  { id:'d93', img: 'https://image.pollinations.ai/prompt/Healthy_chickpea_salad', restaurantId:'r12', mealTime:'almuerzo', category:'entrada', name:'Ensalada de garbanzos', emoji:'🥗', price:6.00, kcal:260, protein:12, carbs:32, fat:9, fiber:9, waitTime:6, tag:null, allergens:[], description:'Garbanzos con tomate, pepino, cebolla y perejil.' },
  { id:'d94', img: 'https://image.pollinations.ai/prompt/Peruvian_pure_de_pallares_lima_bean_puree', restaurantId:'r12', mealTime:'cena', category:'plato_principal', name:'Puré de pallares', emoji:'🥘', price:8.00, kcal:360, protein:18, carbs:48, fat:9, fiber:12, waitTime:12, tag:null, allergens:[], description:'Puré cremoso de pallares con verduras salteadas.' },
  { id:'d95', img: 'https://image.pollinations.ai/prompt/Peruvian_refresco_de_cebada_barley_drink', restaurantId:'r12', mealTime:'almuerzo', category:'bebida', name:'Refresco de cebada', emoji:'🧃', price:2.50, kcal:70, protein:1, carbs:16, fat:0, fiber:1, waitTime:2, tag:null, allergens:['gluten'], description:'Refresco de cebada tostada con limón y un toque de azúcar morena.' },

  // ══════════════════════════════════════
  // DESAYUNOS LA GRANJA (r13)
  // ══════════════════════════════════════
  { id:'d96', img: 'https://image.pollinations.ai/prompt/Scrambled_eggs_with_whole_wheat_toast', restaurantId:'r13', mealTime:'desayuno', category:'plato_principal', name:'Huevos revueltos con pan integral', emoji:'🍳', price:6.00, kcal:340, protein:20, carbs:28, fat:16, fiber:3, waitTime:8, tag:'popular', allergens:['gluten','huevo'], description:'Dos huevos revueltos con pan integral tostado y palta.' },
  { id:'d97', img: 'https://image.pollinations.ai/prompt/Healthy_oatmeal_pancakes', restaurantId:'r13', mealTime:'desayuno', category:'plato_principal', name:'Panqueques de avena', emoji:'🥞', price:6.50, kcal:360, protein:14, carbs:52, fat:10, fiber:5, waitTime:10, tag:'nuevo', allergens:['gluten','huevo','lacteos'], description:'Panqueques de avena con plátano, arándanos y miel.' },
  { id:'d98', img: 'https://image.pollinations.ai/prompt/Bowl_of_fresh_fruits_and_yogurt', restaurantId:'r13', mealTime:'desayuno', category:'entrada', name:'Bowl de frutas y yogurt', emoji:'🥣', price:5.50, kcal:250, protein:12, carbs:40, fat:5, fiber:5, waitTime:4, tag:null, allergens:['lacteos'], description:'Frutas de estación con yogurt natural y semillas de chía.' },
  { id:'d99', img: 'https://image.pollinations.ai/prompt/Freshly_squeezed_orange_juice_in_a_glass', restaurantId:'r13', mealTime:'desayuno', category:'bebida', name:'Jugo de naranja natural', emoji:'🍊', price:3.00, kcal:110, protein:2, carbs:26, fat:0, fiber:1, waitTime:3, tag:null, allergens:[], description:'Jugo de naranja recién exprimido, sin azúcar.' },
  { id:'d100', img: 'https://image.pollinations.ai/prompt/Cheese_and_tomato_sandwich', restaurantId:'r13', mealTime:'desayuno', category:'plato_principal', name:'Sándwich de queso y tomate', emoji:'🥪', price:5.00, kcal:300, protein:14, carbs:34, fat:12, fiber:3, waitTime:6, tag:null, allergens:['gluten','lacteos'], description:'Pan integral con queso fresco, tomate y orégano.' },

  // ══════════════════════════════════════
  // PARRILLA & PROTEÍNA (r14)
  // ══════════════════════════════════════
  { id:'d101', img: 'https://image.pollinations.ai/prompt/Grilled_lean_beef_steak_with_vegetables', restaurantId:'r14', mealTime:'almuerzo', category:'plato_principal', name:'Bife de lomo magro', emoji:'🥩', price:18.00, kcal:520, protein:45, carbs:22, fat:26, fiber:4, waitTime:18, tag:'recomendado', allergens:[], description:'Lomo magro a la parrilla con ensalada y camote al horno.' },
  { id:'d102', img: 'https://image.pollinations.ai/prompt/Large_grilled_chicken_breast_with_side_salad', restaurantId:'r14', mealTime:'almuerzo', category:'plato_principal', name:'Pechuga a la parrilla XL', emoji:'🍗', price:13.00, kcal:420, protein:48, carbs:12, fat:16, fiber:3, waitTime:15, tag:'popular', allergens:[], description:'Pechuga XL grillada con vegetales asados y quinua.' },
  { id:'d103', img: 'https://image.pollinations.ai/prompt/Mixed_meat_and_vegetable_skewers', restaurantId:'r14', mealTime:'cena', category:'plato_principal', name:'Brochetas mixtas', emoji:'🥩', price:15.00, kcal:440, protein:38, carbs:18, fat:22, fiber:3, waitTime:15, tag:null, allergens:['soya'], description:'Brochetas de res y pollo con pimientos y cebolla.' },
  { id:'d104', img: 'https://image.pollinations.ai/prompt/High_protein_salad_with_chicken_and_eggs', restaurantId:'r14', mealTime:'almuerzo', category:'entrada', name:'Ensalada proteica', emoji:'🥗', price:9.00, kcal:320, protein:26, carbs:14, fat:16, fiber:4, waitTime:8, tag:null, allergens:['huevo'], description:'Hojas verdes, huevo, pollo, palta y semillas.' },
  { id:'d105', img: 'https://image.pollinations.ai/prompt/Frozen_blended_lemonade_drink', restaurantId:'r14', mealTime:'almuerzo', category:'bebida', name:'Limonada frozen', emoji:'🍋', price:4.00, kcal:100, protein:0, carbs:24, fat:0, fiber:1, waitTime:4, tag:null, allergens:[], description:'Limonada frozen con hierbabuena.' },

  // ══════════════════════════════════════
  // FRUTA & YOGURT BAR (r15)
  // ══════════════════════════════════════
  { id:'d106', img: 'https://image.pollinations.ai/prompt/Red_berries_and_yogurt_parfait_in_a_glass', restaurantId:'r15', mealTime:'almuerzo', category:'postre', name:'Parfait de frutos rojos', emoji:'🍓', price:6.00, kcal:230, protein:9, carbs:36, fat:6, fiber:4, waitTime:4, tag:'popular', allergens:['lacteos','frutos_secos'], description:'Capas de yogurt, granola y frutos rojos frescos.' },
  { id:'d107', img: 'https://image.pollinations.ai/prompt/Bowl_of_mixed_fresh_fruits', restaurantId:'r15', mealTime:'desayuno', category:'entrada', name:'Bowl de fruta fresca', emoji:'🍇', price:5.00, kcal:160, protein:3, carbs:38, fat:1, fiber:6, waitTime:4, tag:null, allergens:[], description:'Mix de frutas de estación con limón y chía.' },
  { id:'d108', img: 'https://image.pollinations.ai/prompt/Light_frozen_yogurt_in_a_cup', restaurantId:'r15', mealTime:'almuerzo', category:'postre', name:'Helado de yogurt light', emoji:'🍮', price:5.50, kcal:180, protein:7, carbs:30, fat:4, fiber:1, waitTime:3, tag:'nuevo', allergens:['lacteos'], description:'Frozen yogurt natural con toppings de fruta.' },
  { id:'d109', img: 'https://image.pollinations.ai/prompt/Fruit_jelly_dessert_with_real_fruit_pieces', restaurantId:'r15', mealTime:'almuerzo', category:'postre', name:'Gelatina de frutas', emoji:'🍮', price:3.50, kcal:120, protein:3, carbs:26, fat:0, fiber:1, waitTime:2, tag:null, allergens:[], description:'Gelatina ligera con trozos de fruta natural.' },
  { id:'d110', img: 'https://image.pollinations.ai/prompt/Strawberry_smoothie_in_a_glass', restaurantId:'r15', mealTime:'almuerzo', category:'bebida', name:'Smoothie de fresa', emoji:'🥤', price:5.00, kcal:190, protein:6, carbs:34, fat:3, fiber:3, waitTime:5, tag:null, allergens:['lacteos'], description:'Fresa, plátano y yogurt natural.' },

  // ══════════════════════════════════════
  // PANADERÍA INTEGRAL EL TRIGO (r16)
  // ══════════════════════════════════════
  { id:'d111', img: 'https://image.pollinations.ai/prompt/Whole_wheat_sourdough_bread_loaf', restaurantId:'r16', mealTime:'desayuno', category:'entrada', name:'Pan de masa madre integral', emoji:'🥖', price:2.50, kcal:180, protein:6, carbs:34, fat:2, fiber:5, waitTime:2, tag:'popular', allergens:['gluten'], description:'Rebanada de pan de masa madre integral recién horneado.' },
  { id:'d112', img: 'https://image.pollinations.ai/prompt/Baked_chicken_empanada', restaurantId:'r16', mealTime:'almuerzo', category:'plato_principal', name:'Empanada de pollo al horno', emoji:'🥟', price:5.00, kcal:290, protein:16, carbs:32, fat:11, fiber:2, waitTime:6, tag:null, allergens:['gluten','huevo'], description:'Empanada al horno rellena de pollo y verduras.' },
  { id:'d113', img: 'https://image.pollinations.ai/prompt/Whole_wheat_banana_muffin', restaurantId:'r16', mealTime:'desayuno', category:'postre', name:'Muffin integral de plátano', emoji:'🥖', price:4.00, kcal:250, protein:6, carbs:38, fat:9, fiber:4, waitTime:2, tag:'nuevo', allergens:['gluten','huevo','lacteos'], description:'Muffin de harina integral con plátano y nueces.' },
  { id:'d114', img: 'https://image.pollinations.ai/prompt/Baked_spinach_empanada', restaurantId:'r16', mealTime:'desayuno', category:'entrada', name:'Empanada de espinaca', emoji:'🥟', price:4.50, kcal:260, protein:9, carbs:30, fat:11, fiber:3, waitTime:6, tag:null, allergens:['gluten','lacteos','huevo'], description:'Empanada al horno de espinaca y queso fresco.' },
  { id:'d115', img: 'https://image.pollinations.ai/prompt/Glass_of_clear_apple_juice', restaurantId:'r16', mealTime:'desayuno', category:'bebida', name:'Jugo de manzana', emoji:'🧃', price:3.00, kcal:100, protein:0, carbs:24, fat:0, fiber:1, waitTime:3, tag:null, allergens:[], description:'Jugo de manzana natural con canela.' },

  // ══════════════════════════════════════
  // TACOS & WRAPS MÉXICO (r17)
  // ══════════════════════════════════════
  { id:'d116', img: 'https://image.pollinations.ai/prompt/Three_chicken_tacos_with_salsa', restaurantId:'r17', mealTime:'almuerzo', category:'plato_principal', name:'Tacos de pollo (3u)', emoji:'🌮', price:9.00, kcal:420, protein:28, carbs:42, fat:16, fiber:5, waitTime:10, tag:'popular', allergens:['gluten'], description:'Tres tacos de pollo con pico de gallo, palta y cilantro.' },
  { id:'d117', img: 'https://image.pollinations.ai/prompt/Bean_and_cheese_burrito', restaurantId:'r17', mealTime:'almuerzo', category:'plato_principal', name:'Burrito de frijoles', emoji:'🌯', price:8.50, kcal:460, protein:18, carbs:64, fat:14, fiber:12, waitTime:10, tag:null, allergens:['gluten'], description:'Burrito de frijoles, arroz, maíz y guacamole.' },
  { id:'d118', img: 'https://image.pollinations.ai/prompt/Tex_mex_chicken_bowl_with_black_beans_and_corn', restaurantId:'r17', mealTime:'almuerzo', category:'plato_principal', name:'Bowl tex-mex de pollo', emoji:'🥘', price:10.00, kcal:430, protein:32, carbs:44, fat:14, fiber:8, waitTime:10, tag:'recomendado', allergens:[], description:'Bowl con pollo, frijoles, arroz, maíz, palta y pico de gallo.' },
  { id:'d119', img: 'https://image.pollinations.ai/prompt/Tortilla_chips_with_fresh_guacamole', restaurantId:'r17', mealTime:'cena', category:'entrada', name:'Nachos con guacamole', emoji:'🌮', price:7.00, kcal:340, protein:8, carbs:40, fat:18, fiber:6, waitTime:6, tag:null, allergens:['gluten'], description:'Nachos horneados con guacamole fresco y pico de gallo.' },
  { id:'d120', img: 'https://image.pollinations.ai/prompt/Glass_of_cold_hibiscus_tea', restaurantId:'r17', mealTime:'almuerzo', category:'bebida', name:'Agua de jamaica', emoji:'🌺', price:3.00, kcal:70, protein:0, carbs:18, fat:0, fiber:0, waitTime:2, tag:null, allergens:[], description:'Agua de flor de jamaica con un toque de canela.' },

  // ══════════════════════════════════════
  // SOPAS & CREMAS (r18)
  // ══════════════════════════════════════
  { id:'d121', img: 'https://image.pollinations.ai/prompt/Creamy_asparagus_soup_in_a_bowl', restaurantId:'r18', mealTime:'almuerzo', category:'entrada', name:'Crema de espárragos', emoji:'🍲', price:6.00, kcal:190, protein:6, carbs:22, fat:8, fiber:4, waitTime:8, tag:null, allergens:['lacteos'], description:'Crema suave de espárragos con crutones integrales.' },
  { id:'d122', img: 'https://image.pollinations.ai/prompt/Chicken_noodle_soup_in_a_bowl', restaurantId:'r18', mealTime:'almuerzo', category:'plato_principal', name:'Sopa de pollo con fideos', emoji:'🍜', price:7.00, kcal:320, protein:22, carbs:40, fat:8, fiber:3, waitTime:10, tag:'popular', allergens:['gluten'], description:'Caldo de pollo con fideos, verduras y hierbas.' },
  { id:'d123', img: 'https://image.pollinations.ai/prompt/Peruvian_caldo_de_gallina_hen_soup_with_noodles_and_egg', restaurantId:'r18', mealTime:'desayuno', category:'plato_principal', name:'Caldo de gallina', emoji:'🍲', price:8.00, kcal:360, protein:28, carbs:34, fat:12, fiber:2, waitTime:12, tag:'recomendado', allergens:['gluten','huevo'], description:'Caldo reconfortante con presa de gallina, fideos y huevo.' },
  { id:'d124', img: 'https://image.pollinations.ai/prompt/Cream_of_pumpkin_soup', restaurantId:'r18', mealTime:'cena', category:'entrada', name:'Crema de zapallo', emoji:'🎃', price:5.50, kcal:170, protein:5, carbs:24, fat:6, fiber:5, waitTime:8, tag:null, allergens:[], description:'Crema de zapallo con jengibre y semillas tostadas.' },
  { id:'d125', img: 'https://image.pollinations.ai/prompt/Peruvian_chifa_wonton_soup', restaurantId:'r18', mealTime:'cena', category:'plato_principal', name:'Sopa wantán', emoji:'🍜', price:8.50, kcal:340, protein:18, carbs:44, fat:9, fiber:3, waitTime:12, tag:null, allergens:['gluten','huevo'], description:'Caldo con wantanes de cerdo, verduras y cebolla china.' },

  // ══════════════════════════════════════
  // BOWLS & PROTEÍNA (r19)
  // ══════════════════════════════════════
  { id:'d126', img: 'https://image.pollinations.ai/prompt/Chicken_teriyaki_bowl_with_rice_and_broccoli', restaurantId:'r19', mealTime:'almuerzo', category:'plato_principal', name:'Bowl de pollo teriyaki', emoji:'🥘', price:11.00, kcal:450, protein:34, carbs:52, fat:12, fiber:5, waitTime:10, tag:'recomendado', allergens:['soya','gluten'], description:'Pollo teriyaki con arroz, brócoli, zanahoria y sésamo.' },
  { id:'d127', img: 'https://image.pollinations.ai/prompt/Beef_and_quinoa_healthy_bowl', restaurantId:'r19', mealTime:'almuerzo', category:'plato_principal', name:'Bowl de res y quinua', emoji:'🥘', price:12.00, kcal:470, protein:36, carbs:44, fat:16, fiber:7, waitTime:12, tag:'popular', allergens:[], description:'Res salteada con quinua, palta, camote y vegetales.' },
  { id:'d128', img: 'https://image.pollinations.ai/prompt/Falafel_bowl_with_hummus_and_salad', restaurantId:'r19', mealTime:'almuerzo', category:'plato_principal', name:'Bowl de falafel', emoji:'🧆', price:9.50, kcal:400, protein:16, carbs:50, fat:16, fiber:10, waitTime:12, tag:null, allergens:['gluten'], description:'Falafel casero con hummus, tabbouleh y salsa de yogurt.' },
  { id:'d129', img: 'https://image.pollinations.ai/prompt/Cooked_salmon_bowl_with_rice_and_vegetables', restaurantId:'r19', mealTime:'cena', category:'plato_principal', name:'Bowl de salmón', emoji:'🍣', price:14.00, kcal:440, protein:30, carbs:42, fat:16, fiber:5, waitTime:12, tag:'recomendado', allergens:['pescado','soya'], description:'Salmón sellado con arroz, edamame, palta y vegetales.' },
  { id:'d130', img: 'https://image.pollinations.ai/prompt/Ginger_kombucha_drink_in_a_glass', restaurantId:'r19', mealTime:'almuerzo', category:'bebida', name:'Kombucha de jengibre', emoji:'🧃', price:5.00, kcal:60, protein:0, carbs:14, fat:0, fiber:0, waitTime:2, tag:'nuevo', allergens:[], description:'Bebida fermentada de té con jengibre, baja en azúcar.' },

  // ══════════════════════════════════════
  // CRIOLLO LIGHT (r20)
  // ══════════════════════════════════════
  { id:'d131', img: 'https://image.pollinations.ai/prompt/Healthy_peruvian_lomo_saltado_beef_stir_fry', restaurantId:'r20', mealTime:'almuerzo', category:'plato_principal', name:'Lomo saltado light', emoji:'🥩', price:12.00, kcal:420, protein:35, carbs:38, fat:14, fiber:3, waitTime:15, tag:'recomendado', allergens:['soya','gluten'], description:'Lomo saltado con arroz integral, menos aceite y más verduras.' },
  { id:'d132', img: 'https://image.pollinations.ai/prompt/Healthy_peruvian_aji_de_gallina_chicken_stew', restaurantId:'r20', mealTime:'almuerzo', category:'plato_principal', name:'Ají de gallina light', emoji:'🍛', price:10.00, kcal:430, protein:28, carbs:44, fat:16, fiber:4, waitTime:12, tag:'popular', allergens:['gluten','lacteos','frutos_secos'], description:'Ají de gallina con arroz integral, huevo y aceituna.' },
  { id:'d133', img: 'https://image.pollinations.ai/prompt/Peruvian_seco_de_pollo_cilantro_stew_with_beans', restaurantId:'r20', mealTime:'almuerzo', category:'plato_principal', name:'Seco de pollo con frejoles', emoji:'🍗', price:11.00, kcal:480, protein:32, carbs:52, fat:14, fiber:10, waitTime:14, tag:null, allergens:[], description:'Seco de pollo al culantro con frejoles y arroz.' },
  { id:'d134', img: 'https://image.pollinations.ai/prompt/Peruvian_tallarin_saltado_chicken_noodle_stir_fry', restaurantId:'r20', mealTime:'cena', category:'plato_principal', name:'Tallarín saltado de pollo', emoji:'🍜', price:10.00, kcal:460, protein:26, carbs:58, fat:14, fiber:4, waitTime:12, tag:null, allergens:['gluten','soya','huevo'], description:'Tallarín saltado estilo criollo con pollo y verduras.' },
  { id:'d135', img: 'https://image.pollinations.ai/prompt/Peruvian_mazamorra_morada_dessert', restaurantId:'r20', mealTime:'almuerzo', category:'postre', name:'Mazamorra morada', emoji:'🍮', price:3.50, kcal:200, protein:2, carbs:48, fat:1, fiber:2, waitTime:3, tag:null, allergens:[], description:'Postre tradicional de maíz morado con frutas secas.' },
];
