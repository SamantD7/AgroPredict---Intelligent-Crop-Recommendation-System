// src/data/cropData.js

export const cropDatabase = {
  rice: {
    name: "Rice",
    scientificName: "Oryza sativa",
    emoji: "🌾",
    theme: {
      primary: "#10b981",
      gradient: "linear-gradient(135deg, #022c22 0%, #115e59 100%)",
      glow: "rgba(16, 185, 129, 0.2)"
    },
    description: "Rice is the primary dietary staple for more than half of the world's population. It thrives in warm, humid climates with heavy rainfall and requires flooded fields (paddy fields) for optimal growth during its initial stages.",
    ideal: { N: 80, P: 40, K: 40, temp: 24, humidity: 82, ph: 6.2, rainfall: 220 },
    tips: [
      "Keep the crop submerged in 5-10 cm of water during the vegetative phase.",
      "Ensure timely application of nitrogen fertilizers to support stem elongation.",
      "Harvest when panicles turn golden-yellow and moisture drops to about 20%."
    ]
  },
  maize: {
    name: "Maize (Corn)",
    scientificName: "Zea mays",
    emoji: "🌽",
    theme: {
      primary: "#eab308",
      gradient: "linear-gradient(135deg, #422006 0%, #713f12 100%)",
      glow: "rgba(234, 179, 8, 0.2)"
    },
    description: "Also known as corn, maize is a versatile cereal grain that is rich in starch. It prefers well-drained, loamy soils and requires abundant sunshine and warm temperatures to develop sweet, full kernels.",
    ideal: { N: 90, P: 45, K: 20, temp: 25, humidity: 60, ph: 6.1, rainfall: 80 },
    tips: [
      "Ensure proper row spacing (approx. 60-75 cm) for optimal light interception.",
      "Maize is highly sensitive to waterlogging; provide efficient soil drainage.",
      "Control weeds early in the crop cycle (first 4-6 weeks) to prevent yield loss."
    ]
  },
  chickpea: {
    name: "Chickpea (Garbanzo Bean)",
    scientificName: "Cicer arietinum",
    emoji: "🧆",
    theme: {
      primary: "#d97706",
      gradient: "linear-gradient(135deg, #451a03 0%, #78350f 100%)",
      glow: "rgba(217, 119, 6, 0.2)"
    },
    description: "Chickpea is a nutrient-dense legume valued for its high protein content. It is a highly drought-tolerant cool-season crop, thriving in dry climates with residual soil moisture and moderate temperatures.",
    ideal: { N: 20, P: 60, K: 80, temp: 20, humidity: 18, ph: 6.5, rainfall: 70 },
    tips: [
      "Requires minimal nitrogen as it naturally fixes nitrogen through root nodules.",
      "Avoid planting in heavy clay soils that retain excessive moisture.",
      "Keep an eye out for pod borer insects during the reproductive phase."
    ]
  },
  kidneybeans: {
    name: "Kidney Beans (Rajma)",
    scientificName: "Phaseolus vulgaris",
    emoji: "🫘",
    theme: {
      primary: "#991b1b",
      gradient: "linear-gradient(135deg, #450a0a 0%, #7f1d1d 100%)",
      glow: "rgba(153, 27, 27, 0.2)"
    },
    description: "A popular legume packed with dietary fiber and essential minerals. Kidney beans grow best in loose, organic-rich soil under warm, temperate conditions with moderate, regular watering.",
    ideal: { N: 25, P: 60, K: 20, temp: 21, humidity: 22, ph: 5.8, rainfall: 120 },
    tips: [
      "Mulch soil around the roots to retain moisture and suppress weeds.",
      "Avoid overhead watering to minimize risk of fungal leaf diseases.",
      "Harvest when pods are completely dry and seeds cannot be easily dented by fingernails."
    ]
  },
  pigeonpeas: {
    name: "Pigeon Peas (Arhar/Toor)",
    scientificName: "Cajanus cajan",
    emoji: "🌱",
    theme: {
      primary: "#84cc16",
      gradient: "linear-gradient(135deg, #1a2e05 0%, #3f6212 100%)",
      glow: "rgba(132, 204, 22, 0.2)"
    },
    description: "Pigeon pea is an important grain legume in tropical and subtropical regions. It has a deep taproot system, making it exceptionally drought-resistant and excellent for preventing soil erosion.",
    ideal: { N: 25, P: 70, K: 20, temp: 30, humidity: 55, ph: 6.0, rainfall: 145 },
    tips: [
      "Incorporate organic compost before sowing to give young roots a nutrient boost.",
      "Space plants generously as they grow into large, bushy shrubs.",
      "Intercrop with sorghum or maize to optimize land productivity."
    ]
  },
  mothbeans: {
    name: "Moth Beans",
    scientificName: "Vigna aconitifolia",
    emoji: "🌾",
    theme: {
      primary: "#b45309",
      gradient: "linear-gradient(135deg, #3f1a01 0%, #78350f 100%)",
      glow: "rgba(180, 83, 9, 0.2)"
    },
    description: "A highly resilient, drought-resistant legume native to arid regions. It acts as a soil cover crop, conserving soil moisture and fixing nitrogen in highly challenging dryland farming setups.",
    ideal: { N: 15, P: 45, K: 20, temp: 28, humidity: 50, ph: 7.0, rainfall: 50 },
    tips: [
      "Best grown in sandy or sandy-loam soils with rapid drainage.",
      "Requires very little irrigation; excessive water can induce root rot.",
      "Excellent cover crop to reduce soil temperature and wind erosion."
    ]
  },
  mungbean: {
    name: "Mungbean (Green Gram)",
    scientificName: "Vigna radiata",
    emoji: "🫛",
    theme: {
      primary: "#16a34a",
      gradient: "linear-gradient(135deg, #052e16 0%, #14532d 100%)",
      glow: "rgba(22, 163, 74, 0.2)"
    },
    description: "A short-duration warm-season legume widely consumed as sprouts or split dal. Mungbeans require warm weather and minimal water, making them ideal for crop rotation between major seasons.",
    ideal: { N: 15, P: 45, K: 20, temp: 28, humidity: 82, ph: 6.7, rainfall: 50 },
    tips: [
      "Can be harvested in as little as 60-75 days from planting.",
      "Keep water application minimal; irrigation is only needed during critical dry spells.",
      "Pick pods as they turn black and dry, usually in multiple pickings."
    ]
  },
  blackgram: {
    name: "Black Gram (Urad Dal)",
    scientificName: "Vigna mungo",
    emoji: "🍲",
    theme: {
      primary: "#4b5563",
      gradient: "linear-gradient(135deg, #111827 0%, #374151 100%)",
      glow: "rgba(75, 85, 99, 0.2)"
    },
    description: "Black Gram is a major pulse crop rich in phosphoric acid. It thrives in hot, humid climates and is highly valued for its sticky texture, which is essential for making traditional fermented batters.",
    ideal: { N: 35, P: 65, K: 20, temp: 27, humidity: 65, ph: 7.0, rainfall: 68 },
    tips: [
      "Prefers heavy clayey soils that have high moisture retention capabilities.",
      "Ensure seed inoculation with Rhizobium bacteria before sowing for better nitrogen fixation.",
      "Store harvested grains in dry, airtight containers to avoid insect infestations."
    ]
  },
  lentil: {
    name: "Lentil (Masoor Dal)",
    scientificName: "Lens culinaris",
    emoji: "🥣",
    theme: {
      primary: "#f97316",
      gradient: "linear-gradient(135deg, #431407 0%, #7c2d12 100%)",
      glow: "rgba(249, 115, 22, 0.2)"
    },
    description: "Lentils are ancient pulse crops that produce small, lens-shaped seeds. They are cool-season crops that grow best in fertile, well-aerated soils and are highly tolerant of cold temperatures.",
    ideal: { N: 15, P: 60, K: 20, temp: 22, humidity: 65, ph: 6.5, rainfall: 45 },
    tips: [
      "Sow early in the winter/cool season to ensure vegetative growth occurs during cold months.",
      "Lentils cannot tolerate waterlogging; prioritize well-sloped fields.",
      "Harvest when the plants turn yellow-brown and the pods sound dry when shaken."
    ]
  },
  pomegranate: {
    name: "Pomegranate",
    scientificName: "Punica granatum",
    emoji: "🍅",
    theme: {
      primary: "#dc2626",
      gradient: "linear-gradient(135deg, #450a0a 0%, #991b1b 100%)",
      glow: "rgba(220, 38, 38, 0.2)"
    },
    description: "Pomegranate is a fruit-bearing shrub that produces delicious, ruby-red arils loaded with antioxidants. It is suited for semi-arid climates, requiring warm, dry conditions during fruit ripening.",
    ideal: { N: 15, P: 15, K: 40, temp: 22, humidity: 87, ph: 6.0, rainfall: 105 },
    tips: [
      "Prune regularly to encourage strong scaffolding branches and allow air circulation.",
      "Regulate irrigation carefully; irregular watering can cause the developing fruits to split.",
      "Apply potassium fertilizers to improve fruit color, size, and sweetness."
    ]
  },
  banana: {
    name: "Banana",
    scientificName: "Musa acuminata",
    emoji: "🍌",
    theme: {
      primary: "#eab308",
      gradient: "linear-gradient(135deg, #713f12 0%, #ca8a04 100%)",
      glow: "rgba(234, 179, 8, 0.2)"
    },
    description: "Bananas are fast-growing herbaceous plants requiring tropical, high-moisture environments. They are heavy nutrient feeders, requiring massive amounts of potassium and constant soil moisture.",
    ideal: { N: 110, P: 82, K: 50, temp: 26, humidity: 80, ph: 6.0, rainfall: 100 },
    tips: [
      "Apply organic mulch around the pseudo-stem base to maintain humidity and suppress weeds.",
      "Provide windbreaks to protect the large, fragile leaves from tearing during storms.",
      "Support heavy fruiting bunches with bamboo props to prevent the plant from tipping."
    ]
  },
  mango: {
    name: "Mango",
    scientificName: "Mangifera indica",
    emoji: "🥭",
    theme: {
      primary: "#f97316",
      gradient: "linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)",
      glow: "rgba(249, 115, 22, 0.2)"
    },
    description: "The 'King of Fruits' mango thrives in tropical and subtropical regions. It requires a distinct dry period for flower induction and warm temperatures for high-quality fruit development.",
    ideal: { N: 25, P: 25, K: 30, temp: 31, humidity: 50, ph: 5.5, rainfall: 90 },
    tips: [
      "Avoid watering during the flowering stage as it encourages vegetative growth instead of fruit.",
      "Watch out for powdery mildew and mango hopper insects during early spring blooms.",
      "Harvest manually using a picker with a net to prevent fruit injury and sap burn."
    ]
  },
  grapes: {
    name: "Grapes",
    scientificName: "Vitis vinifera",
    emoji: "🍇",
    theme: {
      primary: "#8b5cf6",
      gradient: "linear-gradient(135deg, #2e1065 0%, #5b21b6 100%)",
      glow: "rgba(139, 92, 120, 0.2)"
    },
    description: "Grapes are woody deciduous vines grown for table consumption, juices, and winemaking. They demand careful trellising, rich potassium soils, dry weather during ripening, and structured pruning.",
    ideal: { N: 25, P: 125, K: 200, temp: 25, humidity: 82, ph: 5.8, rainfall: 70 },
    tips: [
      "Construct a sturdy trellis system (like Y-trellis) to support heavy vine weights.",
      "Prune heavily during winter dormancy, keeping only the strongest fruiting spurs.",
      "Requires high potassium (K) ratios to develop high sugar content and grape color."
    ]
  },
  watermelon: {
    name: "Watermelon",
    scientificName: "Citrullus lanatus",
    emoji: "🍉",
    theme: {
      primary: "#10b981",
      gradient: "linear-gradient(135deg, #022c22 0%, #15803d 100%)",
      glow: "rgba(16, 185, 129, 0.2)"
    },
    description: "Watermelon is a sprawling vine crop requiring long, warm growing seasons. Containing over 90% water, it requires rich nitrogen soils initially and plenty of sunlight to develop sweet, crisp flesh.",
    ideal: { N: 90, P: 15, K: 50, temp: 25, humidity: 82, ph: 6.2, rainfall: 50 },
    tips: [
      "Grow on raised soil beds covered with black plastic mulch to warm the soil and retain moisture.",
      "Reduce irrigation frequency as fruits approach maturity to concentrate sugars.",
      "Check for a creamy-yellow spot on the underside (field spot) to verify ripeness before picking."
    ]
  },
  muskmelon: {
    name: "Muskmelon",
    scientificName: "Cucumis melo",
    emoji: "🍈",
    theme: {
      primary: "#f59e0b",
      gradient: "linear-gradient(135deg, #451a03 0%, #b45309 100%)",
      glow: "rgba(245, 158, 11, 0.2)"
    },
    description: "A sweet, aromatic melon variety that thrives in hot, dry weather with high humidity during early growth. It prefers sandy riverbeds or well-drained loams rich in organic matter.",
    ideal: { N: 90, P: 15, K: 50, temp: 28, humidity: 92, ph: 6.3, rainfall: 25 },
    tips: [
      "Provide light, frequent irrigations, avoiding water pooling near the stem.",
      "Use bee-friendly practices to ensure high pollination and fruit set ratios.",
      "Harvest at the 'full-slip' stage, when the stem easily detaches from the fruit with light pressure."
    ]
  },
  apple: {
    name: "Apple",
    scientificName: "Malus domestica",
    emoji: "🍎",
    theme: {
      primary: "#ef4444",
      gradient: "linear-gradient(135deg, #450a0a 0%, #b91c1c 100%)",
      glow: "rgba(239, 68, 68, 0.2)"
    },
    description: "Apples are deciduous orchard trees that require temperate climates with a specific number of winter chilling hours. They need deeply fertile soil, balanced N-P-K ratios, and moderate rainfall.",
    ideal: { N: 110, P: 125, K: 200, temp: 22, humidity: 92, ph: 6.0, rainfall: 112 },
    tips: [
      "Needs cross-pollination; ensure compatible pollinizer varieties are planted nearby.",
      "Thin young fruits in early summer to prevent biennial bearing and increase fruit size.",
      "Apply calcium sprays to avoid physiological disorders like bitter pit."
    ]
  },
  orange: {
    name: "Orange",
    scientificName: "Citrus sinensis",
    emoji: "🍊",
    theme: {
      primary: "#f97316",
      gradient: "linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)",
      glow: "rgba(249, 115, 22, 0.2)"
    },
    description: "Citrus oranges grow on evergreen trees in subtropical and tropical zones. They prefer well-drained, slightly acidic to alkaline soils and are highly sensitive to frost and waterlogged conditions.",
    ideal: { N: 28, P: 15, K: 10, temp: 25, humidity: 92, ph: 7.0, rainfall: 110 },
    tips: [
      "Avoid planting deep; the graft union must remain well above the soil level.",
      "Citrus roots are shallow; avoid deep tillage or hoeing around the tree canopy.",
      "Monitor for micro-nutrient deficiencies (zinc and iron), common in alkaline soils."
    ]
  },
  papaya: {
    name: "Papaya",
    scientificName: "Carica papaya",
    emoji: " papaya", // note: standard emoji is 🥭 or custom
    emojiFallback: "🍈",
    theme: {
      primary: "#eab308",
      gradient: "linear-gradient(135deg, #713f12 0%, #ca8a04 100%)",
      glow: "rgba(234, 179, 8, 0.2)"
    },
    description: "Papaya is a fast-growing, short-lived tropical herbaceous tree. It requires constant warmth, outstanding drainage, high humidity, and high rainfall to yield juicy, sweet, orange-fleshed melons.",
    ideal: { N: 35, P: 50, K: 50, temp: 33, humidity: 92, ph: 6.8, rainfall: 245 },
    tips: [
      "Extremely prone to damping-off disease; propagate in sterile soil mixtures.",
      "Differentiate between male, female, and hermaphrodite trees for proper fruiting.",
      "Apply nitrogen and potassium monthly to maintain continuous heavy fruit production."
    ]
  },
  coconut: {
    name: "Coconut",
    scientificName: "Cocos nucifera",
    emoji: "🥥",
    theme: {
      primary: "#115e59",
      gradient: "linear-gradient(135deg, #022c22 0%, #134e4a 100%)",
      glow: "rgba(17, 94, 89, 0.2)"
    },
    description: "The 'Tree of Life' coconut thrives in coastal sandy environments. It is highly salt-tolerant, requires consistent high temperatures, high relative humidity, and abundant rainfall to yield coconuts.",
    ideal: { N: 5, P: 10, K: 30, temp: 27, humidity: 92, ph: 6.0, rainfall: 180 },
    tips: [
      "Thrives in sandy-loam soils; can withstand high salinity from coastal sea breezes.",
      "Apply common salt (NaCl) around the palm base to improve potassium absorption.",
      "Provide ring basins around palms to harvest and retain rainwater in dry seasons."
    ]
  },
  cotton: {
    name: "Cotton",
    scientificName: "Gossypium hirsutum",
    emoji: "☁️",
    theme: {
      primary: "#f8fafc",
      gradient: "linear-gradient(135deg, #334155 0%, #475569 100%)",
      glow: "rgba(248, 250, 252, 0.2)"
    },
    description: "Cotton is a major natural fiber crop. It requires a long frost-free period, high temperatures, moderate water during growth, and completely dry weather during the boll-opening and harvesting phase.",
    ideal: { N: 110, P: 40, K: 20, temp: 24, humidity: 80, ph: 6.1, rainfall: 80 },
    tips: [
      "Avoid harvesting damp cotton bolls as it stains the fiber and lowers quality.",
      "Incorporate growth regulators (like mepiquat chloride) to manage vegetative growth.",
      "Watch out for the destructive pink bollworm insect throughout the cycle."
    ]
  },
  jute: {
    name: "Jute",
    scientificName: "Corchorus olitorius",
    emoji: "🌾",
    theme: {
      primary: "#a3e635",
      gradient: "linear-gradient(135deg, #3f6212 0%, #4d7c0f 100%)",
      glow: "rgba(163, 230, 53, 0.2)"
    },
    description: "Known as the 'Golden Fiber', jute is a long, soft, shiny bast fiber. It requires tropical monsoon climates with standing water, fertile alluvial soils, and massive humidity levels to grow tall stems.",
    ideal: { N: 70, P: 40, K: 40, temp: 25, humidity: 80, ph: 6.5, rainfall: 175 },
    tips: [
      "Requires retting (submerging stalks in slow-running water for 15-20 days) to extract fibers.",
      "Keep the crop weed-free during the first two months of rapid vegetative growth.",
      "Harvest at the small pod stage to obtain the finest quality fibers with high tensile strength."
    ]
  },
  coffee: {
    name: "Coffee",
    scientificName: "Coffea arabica",
    emoji: "☕",
    theme: {
      primary: "#78350f",
      gradient: "linear-gradient(135deg, #1c1917 0%, #451a03 100%)",
      glow: "rgba(120, 53, 15, 0.2)"
    },
    description: "Coffee grows best in tropical highlands on sloped terrains. It prefers shaded forest canopies, slightly acidic soils, rich nitrogen-potassium nutrients, and a wet-and-dry weather pattern.",
    ideal: { N: 100, P: 20, K: 30, temp: 25, humidity: 55, ph: 6.5, rainfall: 165 },
    tips: [
      "Plant under shade trees (like silver oak) to regulate temperature and humidity.",
      "Provide sloped planting beds to prevent water accumulation, which harms roots.",
      "Pick only fully ripe, bright red cherries to ensure premium grade coffee beans."
    ]
  }
};
