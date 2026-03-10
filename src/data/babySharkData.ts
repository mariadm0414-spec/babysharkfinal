export interface Recipe {
    id: string;
    title: string;
    description: string;
    ingredients: string[];
    steps: string[];
    allergens: string[];
    prepTime: string;
    emoji: string;
}

// Health recommendations based on symptoms
export const healthRecommendations: Record<string, { title: string, advice: string, allow: string[], avoid: string[] }> = {
    'daño_estomago': {
        title: 'Cuidado Digestivo 🥣',
        advice: 'Parece que su pancita está sensible. Mantén la hidratación y ofrece alimentos de fácil digestión.',
        allow: ['Papilla de arroz', 'Plátano maduro', 'Manzana cocida', 'Caldo de vegetales'],
        avoid: ['Lácteos enteros', 'Legumbres', 'Frutas cítricas', 'Alimentos altos en fibra']
    },
    'alergia': {
        title: 'Reacción Alérgica ⚠️',
        advice: 'Si notas sarpullido o hinchazón, suspende el alimento nuevo y consulta a tu pediatra.',
        allow: ['Alimentos ya probados anteriormente', 'Hidratación constante'],
        avoid: ['Ingredientes nuevos', 'Alérgenos comunes (huevo, frutos secos, fresas)']
    },
    'dientes': {
        title: 'Molestia por Dentición 🦷',
        advice: 'Sus encías pueden estar inflamadas. Alimentos frescos o fríos pueden aliviar el dolor.',
        allow: ['Fruta fría (no helada)', 'Yogurt fresco', 'Mordedores de comida natural'],
        avoid: ['Alimentos calientes', 'Texturas muy duras que requieran mucha presión']
    }
};

export const babyRecipes: Record<string, Recipe[]> = {
    // These will be the "pool" of recipes used by dailyPlans
    desayuno: [
        { id: 'd1', title: 'Papilla de Avena y Plátano', description: 'Suave y nutritiva para empezar el día.', ingredients: ['Avena', 'Plátano', 'Agua/Leche materna'], steps: ['Calienta el líquido.', 'Agrega avena y cocina.', 'Tritura el plátano y mezcla.'], allergens: ['Gluten'], prepTime: '10 min', emoji: '🥣' },
        { id: 'd2', title: 'Panqueques de Espinaca', description: 'Divertidos y llenos de hierro.', ingredients: ['Espinaca', 'Avena', 'Huevo'], steps: ['Licúa ingredientes.', 'Cocina en sartén.', 'Sirve en bastones.'], allergens: ['Huevo', 'Gluten'], prepTime: '15 min', emoji: '🥞' },
        { id: 'd3', title: 'Tostada de Aguacate', description: 'Grasas saludables para el cerebro.', ingredients: ['Pan integral', 'Aguacate'], steps: ['Tuesta el pan.', 'Tritura aguacate.', 'Corta en tiras.'], allergens: ['Gluten'], prepTime: '5 min', emoji: '🥑' },
        { id: 'd4', title: 'Compota de Manzana', description: 'Dulce natural.', ingredients: ['Manzana', 'Canela'], steps: ['Cocina al vapor.', 'Tritura.', 'Agrega canela.'], allergens: [], prepTime: '20 min', emoji: '🍎' },
        { id: 'd5', title: 'Yogurt con Arándanos', description: 'Fresco y ligero.', ingredients: ['Yogurt natural', 'Arándanos'], steps: ['Tritura arándanos.', 'Mezcla con yogurt.'], allergens: ['Leche'], prepTime: '5 min', emoji: '🫐' }
    ],
    almuerzo: [
        { id: 'a1', title: 'Pollo con Calabaza', description: 'Proteína y vitaminas.', ingredients: ['Pollo', 'Calabaza'], steps: ['Hierve ambos.', 'Tritura o pica.'], allergens: [], prepTime: '25 min', emoji: '🍗' },
        { id: 'a2', title: 'Lentejas Suaves', description: 'Ricas en hierro.', ingredients: ['Lentejas', 'Zanahoria'], steps: ['Cocina bien.', 'Tritura un poco.'], allergens: [], prepTime: '30 min', emoji: '🍲' },
        { id: 'a3', title: 'Pescado al Vapor', description: 'Omega 3.', ingredients: ['Pescado blanco', 'Brócoli'], steps: ['Cocina al vapor.', 'Quita espinas.'], allergens: ['Pescado'], prepTime: '15 min', emoji: '🐟' },
        { id: 'a4', title: 'Pasta con Tomate', description: 'Energía pura.', ingredients: ['Pasta', 'Tomate'], steps: ['Hierve pasta.', 'Mezcla con puré.'], allergens: ['Gluten'], prepTime: '20 min', emoji: '🍝' },
        { id: 'a5', title: 'Arroz con Guisantes', description: 'Textura suave.', ingredients: ['Arroz', 'Guisantes'], steps: ['Cocina todo junto.', 'Sirve tibio.'], allergens: [], prepTime: '20 min', emoji: '🍚' }
    ],
    merienda: [
        { id: 'm1', title: 'Batido de Mango', description: 'Refrescante.', ingredients: ['Mango', 'Agua'], steps: ['Licúa el mango.'], allergens: [], prepTime: '5 min', emoji: '🥭' },
        { id: 'm2', title: 'Galletas de Avena', description: 'Snack sano.', ingredients: ['Avena', 'Manzana'], steps: ['Ralla manzana.', 'Hornea.'], allergens: ['Gluten'], prepTime: '20 min', emoji: '🍪' },
        { id: 'm3', title: 'Muffins de Huevo', description: 'Práctico.', ingredients: ['Huevo', 'Queso'], steps: ['Hornea en moldes.'], allergens: ['Huevo', 'Leche'], prepTime: '20 min', emoji: '🧁' },
        { id: 'm4', title: 'Hummus Suave', description: 'Proteína vegetal.', ingredients: ['Garbanzos', 'Limón'], steps: ['Procesa garbanzos.'], allergens: [], prepTime: '10 min', emoji: '🥄' },
        { id: 'm5', title: 'Bastoncitos de Pera', description: 'Para agarrar.', ingredients: ['Pera'], steps: ['Cocina al vapor.'], allergens: [], prepTime: '15 min', emoji: '🍐' }
    ],
    cena: [
        { id: 'c1', title: 'Sopa de Estrellitas', description: 'Liviana.', ingredients: ['Pasta fina', 'Caldo'], steps: ['Hierve en caldo.'], allergens: ['Gluten'], prepTime: '15 min', emoji: '⭐' },
        { id: 'c2', title: 'Pudin de Chía', description: 'Digestión sana.', ingredients: ['Chía', 'Leche vegetal'], steps: ['Reposa 2 horas.'], allergens: [], prepTime: '5 min', emoji: '🥥' },
        { id: 'c3', title: 'Tortilla de Camote', description: 'Rica en potasio.', ingredients: ['Camote', 'Huevo'], steps: ['Une y cocina.'], allergens: ['Huevo'], prepTime: '15 min', emoji: '🍠' },
        { id: 'c4', title: 'Puré de Ciruela', description: 'Ayuda técnica.', ingredients: ['Ciruela', 'Pera'], steps: ['Cocina y une.'], allergens: [], prepTime: '20 min', emoji: '🥣' },
        { id: 'c5', title: 'Crema de Brócoli', description: 'Minerales.', ingredients: ['Brócoli', 'Leche maternal'], steps: ['Licúa brócoli.'], allergens: ['Leche'], prepTime: '15 min', emoji: '🥦' }
    ]
};

// Generate 21 Days of Plans, each with 5 specific options
export const dailyPlans = Array.from({ length: 21 }, (_, i) => ({
    day: i + 1,
    meals: {
        desayuno: [...babyRecipes.desayuno].sort(() => Math.random() - 0.5),
        almuerzo: [...babyRecipes.almuerzo].sort(() => Math.random() - 0.5),
        merienda: [...babyRecipes.merienda].sort(() => Math.random() - 0.5),
        cena: [...babyRecipes.cena].sort(() => Math.random() - 0.5)
    }
}));


// Programmatic generation to reach 60 recipes per category for a full premium experience
const recipeTemplates = {
    desayuno: [
        { title: 'Papilla de {fruit} y {cereal}', ingredients: ['{cereal}', '{fruit}', 'Agua'], emoji: '🥣' },
        { title: 'Panqueques de {veg}', ingredients: ['{veg}', 'Avena', 'Huevo'], emoji: '🥞' },
        { title: 'Batido de {fruit} y Coco', ingredients: ['{fruit}', 'Leche de coco'], emoji: '🥤' }
    ],
    almuerzo: [
        { title: 'Guiso de {protein} y {veg}', ingredients: ['{protein}', '{veg}', 'Papa'], emoji: '🍲' },
        { title: 'Puré de {veg} con Arroz', ingredients: ['{veg}', 'Arroz'], emoji: '🍚' },
        { title: '{protein} al vapor con Brócoli', ingredients: ['{protein}', 'Brócoli'], emoji: '🐟' }
    ],
    merienda: [
        { title: 'Bastoncitos de {fruit}', ingredients: ['{fruit}'], emoji: '🍐' },
        { title: 'Galletas de {cereal} y {fruit}', ingredients: ['{cereal}', '{fruit}'], emoji: '🍪' },
        { title: 'Yogurt con {fruit}', ingredients: ['Yogurt', '{fruit}'], emoji: '🍦' }
    ],
    cena: [
        { title: 'Crema de {veg}', ingredients: ['{veg}', 'Leche materna'], emoji: '🥦' },
        { title: 'Sopita de {grain}', ingredients: ['{grain}', 'Caldo'], emoji: '🍜' },
        { title: 'Compota de {fruit}', ingredients: ['{fruit}'], emoji: '🍎' }
    ]
};

const fruitList = ['Mango', 'Banana', 'Pera', 'Papaya', 'Fresas', 'Durazno', 'Ciruela', 'Sandía'];
const cerealList = ['Avena', 'Maíz', 'Quinua', 'Arroz', 'Mijo'];
const vegList = ['Zanahoria', 'Calabacín', 'Espinaca', 'Brócoli', 'Camote', 'Lentejas'];
const proteinList = ['Pollo', 'Pescado blanco', 'Pavo', 'Huevo', 'Tofu'];

Object.keys(recipeTemplates).forEach(cat => {
    const list = babyRecipes[cat];
    for (let i = list.length; i < 60; i++) {
        const t = recipeTemplates[cat as keyof typeof recipeTemplates][i % 3];
        const fruit = fruitList[i % fruitList.length];
        const cereal = cerealList[i % cerealList.length];
        const veg = vegList[i % vegList.length];
        const protein = proteinList[i % proteinList.length];

        const title = t.title
            .replace('{fruit}', fruit)
            .replace('{cereal}', cereal)
            .replace('{veg}', veg)
            .replace('{protein}', protein)
            .replace('{grain}', cereal);

        list.push({
            id: `${cat.charAt(0)}${i + 1}`,
            title,
            description: `Una opción saludable y deliciosa de ${cat} para tu bebé.`,
            ingredients: t.ingredients.map(ing =>
                ing.replace('{fruit}', fruit).replace('{cereal}', cereal).replace('{veg}', veg).replace('{protein}', protein)
            ),
            steps: [
                `Limpia y prepara los ingredientes: ${fruit || veg || protein}.`,
                `Cocina a fuego lento o al vapor hasta que estén muy suaves.`,
                `Tritura o corta según la edad de tu bebé.`,
                `Sirve a una temperatura segura y disfruta.`
            ],
            allergens: [],
            prepTime: '15 min',
            emoji: t.emoji
        });
    }
});


export const safeCuts = [
    { months: 6, title: '6 Meses: Introducción', desc: 'Cortes en forma de bastón (del tamaño de un dedo) para que el bebé pueda agarrar con todo el puño. Los alimentos deben estar muy suaves.', img: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=400' },
    { months: 9, title: '9 Meses: Pinza Gruesa', desc: 'Podemos empezar con trozos más pequeños (tamaño garbanzo) ya que el bebé empieza a usar sus dedos. Alimentos con más consistencia.', img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=400' },
    { months: 12, title: '12 Meses: Autonomía', desc: 'El bebé ya puede masticar casi cualquier textura. Ofrecer variedad de formas y colores para fomentar la curiosidad.', img: 'https://images.unsplash.com/photo-1544126592-807daf21565c?auto=format&fit=crop&q=80&w=400' }
];

export const bedtimeStories = [
    {
        day: 1,
        title: 'El Pequeño Tiburón Curioso y el Secreto del Coral',
        content: `Había una vez un pequeño tiburón llamado Blue que vivía en el Mar de Turquesa. A diferencia de otros tiburones, Blue tenía aletas que brillaban con un suave color azul cuando la luna tocaba el agua. Una noche, mientras todos dormían, Blue decidió explorar un rincón del arrecife que nunca había visitado.\n\nSiguiendo un rastro de burbujas doradas, encontró a una Vieja Tortuga llamada Sabia que descansaba sobre una roca. "Hola Blue", dijo la tortuga con voz pausada, "para encontrar el secreto del coral, debes aprender a escuchar el silencio del mar". Blue se quedó quieto, cerró sus ojitos y por primera vez escuchó el suave latido del océano. Era una canción de cuna natural que lo envolvió por completo. Con una sonrisa, Blue comprendió que la aventura más grande era la paz del hogar. Se acurrucó en su cuna de arena y soñó con estrellas de mar que bailaban al ritmo de su corazón tibio.`
    },
    {
        day: 2,
        title: 'La Ballena Mamá Luna y el Canto de las Olas',
        content: `En lo más profundo del océano Índigo, vivía una ballena gigante llamada Mamá Luna. Se decía que ella era la encargada de traer la noche al mar. Cada vez que el sol se ocultaba, Mamá Luna emergía a la superficie para recoger los rayos de luz plateada de la luna y esparcirla por el agua.\n\nEl pequeño Blue amaba esperar este momento. Una noche, Mamá Luna se acercó a él y le dijo: "Pequeño Blue, hoy los sueños viajarán en mis canciones". Blue se apoyó suavemente en el costado de la gran ballena y sintió las vibraciones de su canto. Era un sonido profundo, como un tambor suave que decía 'duerme, duerme, pequeño habitante del mar'. Juntos recorrieron millas de arrecifes silenciosos, viendo cómo cada pez, cada caracol y cada caballito de mar cerraba sus ojos. Blue sintió que el mundo entero era una cuna inmensa y segura. Finalmente, Mamá Luna lo dejó de vuelta en su arrecife, cubriéndolo con una manta de espuma mágica que garantizaba los sueños más dulces.`
    },
    {
        day: 3,
        title: 'El Arrecife de Cristal y las Burbujas de Deseos',
        content: `¿Sabías que bajo la corriente de la calma existe un lugar llamado el Arrecife de Cristal? Blue fue allí una tarde justo cuando el cielo empezaba a bostezar. En este arrecife, las rocas no eran de piedra, sino de una arena tan fina que brillaba como espejos. Lo más mágico eran las burbujas que allí nacían; no eran de aire común, sino burbujas de deseos.\n\nBlue sopló una pequeña burbuja y vio cómo dentro de ella se formaba la imagen de una montaña de gelatina de algas. "¡Oh!", exclamó Blue. Pero una medusa luminosa se acercó y le susurró: "Las burbujas más brillantes son las que guardan el descanso". Blue sopló de nuevo, esta vez deseando que todos los bebés del mundo estuvieran calientitos y felices. La burbuja creció tanto que envolvió a Blue en una esfera de luz cálida. Dentro de ella, el sonido del exterior desapareció y fue reemplazado por el susurro de las caracolas. Blue se sintió tan ligero como una pluma de gaviota y, sin darse cuenta, su cabeza cayó suavemente sobre una almohada de esponjas marinas. El Arrecife de Cristal se convirtió en su palacio de sueños esa noche.`
    },
    {
        day: 4,
        title: 'La Gran Carrera de Bostezos en el Abismo',
        content: `Hoy no fue un día de natación rápida ni de saltos sobre las olas. Hoy, el Rey del Abismo había declarado la 'Gran Carrera de Bostezos'. Todos los animales marinos se reunieron en el anfiteatro de coral para ver quién podía dar el bostezo más largo y contagioso. Blue estaba en la primera fila, muy atento.\n\nPrimero fue el turno del Pez Globo, que se infló tanto que su bostezo soltó una ráfaga de agua. Luego, el Pulpo estiró sus ocho brazos y dio un bostezo que duró un minuto entero. Pero cuando le tocó a Blue, el pequeño tiburón no solo bostezó, sino que también cerró uno de sus ojitos y se estiró de aleta a rabo. Fue un bostezo tan, pero tan perezoso, que hasta los jueces se quedaron dormidos antes de dar el veredicto. "¡Parece que tenemos un ganador!", susurró un cangrejo que también luchaba por no cerrar las pinzas. Blue subió al podio, que en realidad era una cama de algas frescas, y aceptó su trofeo: una noche entera de descanso ininterrumpido. Todo el abismo quedó en silencio, demostrando que a veces, ganar significa simplemente dejarse llevar por el sueño.`
    },
    {
        day: 5,
        title: 'El Escondite Secreto de la Luna Plateada',
        content: `¿Alguna vez te has preguntado a dónde va la luna cuando las nubes la tapan? Blue lo descubrió la noche pasada. Resulta que la luna tiene un escondite secreto justo debajo de la espuma de las olas más suaves. Cuando la luna está cansada de brillar en el cielo alto, baja a remojar sus pies plateados en el océano frío.\n\nBlue estaba nadando cerca de la orilla cuando vio un brillo circular bajo el agua. ¡Era la luna! "Shhh", dijo la luna con una voz que sonaba a campanitas de cristal, "estoy tomando una siesta antes de volver al cielo". Blue se quedó a su lado para cuidarla. En agradecimiento, la luna envolvió a Blue con un rayo de luz que lo hacía sentir como si estuviera dentro de un abrazo tibio. Juntos, la luna y el tiburón flotaron al ritmo de la marea, subiendo y bajando muy despacio, muy despacio. La arena blanca brillaba como diamantes bajo ellos. Blue sintió que sus párpados pesaban como anclas de oro. "Es hora de soñar", pensó Blue. Y mientras la luna volvía lentamente a su lugar en el firmamento, Blue se hundió en un sueño profundo donde él mismo era un pequeño astro brillando en el azul infinito.`
    },
    ...Array.from({ length: 360 }, (_, i) => ({
        day: i + 6,
        title: `Aventura en el Mar Profundo: Noche ${i + 6}`,
        content: `En esta noche número ${i + 6}, el pequeño Blue continuó su viaje por las maravillas del océano. Después de sus aventuras anteriores, hoy se encontró con un grupo de medusas que bailaban en la oscuridad, emitiendo luces de colores que iluminaban su camino hacia el descanso. "Ven a descansar con nosotros", decían las luces.\n\nBlue aprendió que cada criatura del mar tiene su propia forma de decir buenas noches. Algunos se esconden en la arena, otros flotan a la deriva, y otros, como él, buscan un lugar seguro entre los corales más suaves para cerrar los ojos y dejar que la corriente se lleve todas las preocupaciones del día. Esta noche, Blue soñó que las estrellas bajaban a nadar con él, convirtiendo el océano en un espejo del universo. Con cada respiración lenta, Blue se sumergía más y más en un mundo de fantasía donde el agua era dulce y el sueño era eterno. Buenas noches, pequeño tiburón, que la paz del mar sea contigo hoy y siempre.`
    }))
];


