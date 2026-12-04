// One-time starter content for The Little Olive Book.
// Run: npm run seed -w @workshop/mern-server
// Existing documents are never overwritten; only empty collections are populated.
require('dotenv').config()
const mongoose = require('mongoose')
const OliveTree = require('../models/OliveTree')
const Technique = require('../models/Technique')

const varieties = [
  {
    "name": "Chemlali",
    "origin": "Tunisia",
    "use": "Both",
    "harvestSeason": "Autumn to winter",
    "description": "A classic of central and southern Tunisia. Its small fruit is chiefly pressed for olive oil, and the trees are associated with dry Mediterranean landscapes.",
    "careTips": "Keep the canopy airy, protect healthy fruiting branches and adapt watering to local rainfall.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Olive%20tree%20Testour.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olive%20tree%20Testour.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Olives%20vertes%2C%20fruit%20entier%20et%20coup%C3%A9.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Olives%20vertes%2C%20fruit%20entier%20et%20coup%C3%A9.jpg"
  },
  {
    "name": "Chetoui",
    "origin": "Northern Tunisia",
    "use": "Olive oil",
    "harvestSeason": "Autumn to winter",
    "description": "A northern Tunisian variety known for robust, characterful olive oil. It is an important companion to Chemlali in the country’s olive-growing story.",
    "careTips": "Observe local frost and rain conditions. Prune with clean tools and avoid cutting too many productive branches at once.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/An%20Olive%20tree.JPG?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:An%20Olive%20tree.JPG",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Olive%20fruit.JPG?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Olive%20fruit.JPG"
  },
  {
    "name": "Oueslati",
    "origin": "Tunisia",
    "use": "Olive oil",
    "harvestSeason": "Autumn to winter",
    "description": "An olive variety linked to the Oueslatia region of Tunisia, grown mainly for oil. It helps show the diversity beyond the two best-known Tunisian cultivars.",
    "careTips": "Choose a sunny site and tailor seasonal work to the orchard’s climate and tree age.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Olivier%20%C3%A0%20Djerba.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olivier%20%C3%A0%20Djerba.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Olives%20rouges%2C%20fruit%20entier%20et%20coup%C3%A9.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Olives%20rouges%2C%20fruit%20entier%20et%20coup%C3%A9.jpg"
  },
  {
    "name": "Koroneiki",
    "origin": "Greece",
    "use": "Olive oil",
    "harvestSeason": "Autumn to winter",
    "description": "This Greek variety produces small olives prized for their aromatic oil. It is widely grown around the Mediterranean and beyond.",
    "careTips": "Allow light through the canopy, avoid waterlogged roots and prune according to the growing system.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Koroneiki%20olive%20tree%20in%20Tunisia.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Koroneiki%20olive%20tree%20in%20Tunisia.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Koroneiki-Olives-Sitia-Crete-1.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Koroneiki-Olives-Sitia-Crete-1.jpg"
  },
  {
    "name": "Arbequina",
    "origin": "Spain (Catalonia)",
    "use": "Olive oil",
    "harvestSeason": "Autumn",
    "description": "A small-fruited cultivar originating in Catalonia. It is popular in modern olive orchards and often produces a mild, fruity oil.",
    "careTips": "Manage irrigation carefully and keep the canopy in balance; compact trees still need adequate light.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Arbequina%2024J%2007.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Arbequina%2024J%2007.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Olives%20arbequines006.JPG?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Olives%20arbequines006.JPG"
  },
  {
    "name": "Picual",
    "origin": "Spain (Andalusia)",
    "use": "Olive oil",
    "harvestSeason": "Autumn to winter",
    "description": "An important Spanish olive-oil cultivar, particularly associated with Jaén. Its oils often have a strong green, peppery character.",
    "careTips": "Remove unhealthy wood and maintain airflow. Match pruning intensity to the tree’s age and crop load.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Los%20Navalmorales%202022%2010.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Los%20Navalmorales%202022%2010.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Picual%20Ja%C3%A9n02.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Picual%20Ja%C3%A9n02.jpg"
  },
  {
    "name": "Hojiblanca",
    "origin": "Spain (Andalusia)",
    "use": "Both",
    "harvestSeason": "Autumn to winter",
    "description": "A well-known Andalusian olive grown for both oil and table olives. Its name refers to the pale appearance of its leaves.",
    "careTips": "Watch fruit development and avoid over-pruning mature branches.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Olive%20Trees%20in%20Pelion%2C%20Greece.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olive%20Trees%20in%20Pelion%2C%20Greece.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Olives%20on%20tree.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Olives%20on%20tree.jpg"
  },
  {
    "name": "Frantoio",
    "origin": "Italy (Tuscany)",
    "use": "Olive oil",
    "harvestSeason": "Autumn",
    "description": "A traditional Tuscan cultivar used in distinctive Italian olive oils. It is often grown alongside other varieties in mixed groves.",
    "careTips": "Train young trees for a balanced framework and keep adequate light inside the crown.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Frantoio%20en%20Hacienda%20La%20Laguna%2024J%2001.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Frantoio%20en%20Hacienda%20La%20Laguna%2024J%2001.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Oliva%20di%20pianta%20di%20olivo%20frantoio.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Oliva%20di%20pianta%20di%20olivo%20frantoio.jpg"
  },
  {
    "name": "Leccino",
    "origin": "Italy",
    "use": "Olive oil",
    "harvestSeason": "Autumn",
    "description": "A well-known Italian oil variety cultivated in Tuscany and other olive-growing areas. It is valued as one of the familiar names in Italian groves.",
    "careTips": "Encourage a healthy canopy and avoid unnecessary heavy cuts.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Olive%20trees%20in%20Italy.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olive%20trees%20in%20Italy.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Cultivar%20leccino.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Cultivar%20leccino.jpg"
  },
  {
    "name": "Kalamata (Kalamon)",
    "origin": "Greece",
    "use": "Table olives",
    "harvestSeason": "Autumn",
    "description": "An elongated, dark table olive associated with Greece. The famous Kalamata style is valued for its rich texture after curing.",
    "careTips": "Care for fruit-bearing shoots and remember that raw olives generally require curing before eating.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/OliveTreefromGreece.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:OliveTreefromGreece.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Kalamataolives.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Kalamataolives.jpg"
  },
  {
    "name": "Manzanilla",
    "origin": "Spain (Seville)",
    "use": "Table olives",
    "harvestSeason": "Autumn",
    "description": "A round, fleshy Spanish table olive whose name means little apple. It is widely known as a green olive for curing and serving.",
    "careTips": "Monitor fruit quality closely and keep branches accessible for careful harvest.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Olive%20Tree.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olive%20Tree.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Manzanilla%20olives.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Manzanilla%20olives.jpg"
  },
  {
    "name": "Picholine",
    "origin": "France",
    "use": "Both",
    "harvestSeason": "Autumn",
    "description": "A French variety known for firm green table olives and also used for oil. It is associated with the south of France.",
    "careTips": "Maintain sunlight and airflow and choose harvest timing according to intended use.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Olive%20tree%2C%20Thasos.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olive%20tree%2C%20Thasos.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Picholine%20olives.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Picholine%20olives.jpg"
  },
  {
    "name": "Coratina",
    "origin": "Italy (Apulia)",
    "use": "Olive oil",
    "harvestSeason": "Autumn to winter",
    "description": "A traditional southern Italian cultivar associated with pronounced, often peppery olive oils.",
    "careTips": "Use moderate pruning to balance vegetative growth and fruiting wood.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Olive%20tree%20old.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olive%20tree%20old.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Coratina%20at%20different%20stages%20of%20ripening.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Coratina%20at%20different%20stages%20of%20ripening.jpg"
  },
  {
    "name": "Nocellara del Belice",
    "origin": "Italy (Sicily)",
    "use": "Both",
    "harvestSeason": "Autumn",
    "description": "A Sicilian variety appreciated for its large green table olives and also used for oil.",
    "careTips": "Protect fruit quality and adjust seasonal care to local harvest goals.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Olive%20tree.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olive%20tree.jpg",
    "fruitImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Nocellara%20del%20Belice%20olives.jpg?width=900",
    "fruitImageSource": "https://commons.wikimedia.org/wiki/File:Nocellara%20del%20Belice%20olives.jpg"
  }
]
const methods = [
  {
    "title": "Formative pruning",
    "type": "Pruning",
    "bestSeason": "Usually after the coldest part of winter; adapt to local conditions",
    "difficulty": "Beginner",
    "tools": "Clean hand pruners, gloves",
    "benefits": "Gives a young olive tree a strong, balanced shape.",
    "steps": "Our young olive tree is growing in many directions. First, stand back and observe its natural shape.\nChoose a few well-spaced branches that can become its framework.\nRemove damaged, crossing or clearly misplaced shoots carefully.\nStop before taking too much foliage: a young tree needs leaves to grow.\nReturn next season to guide the shape little by little.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Potatura%20olivi%20con%20forbici.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Potatura%20olivi%20con%20forbici.jpg"
  },
  {
    "title": "Open-center pruning",
    "type": "Pruning",
    "bestSeason": "Late winter to spring after severe frost risk, depending on the region",
    "difficulty": "Intermediate",
    "tools": "Sharp hand pruners, loppers, protective gloves",
    "benefits": "Lets sunlight and air reach more of the canopy.",
    "steps": "Imagine the olive tree as a little courtyard that needs daylight.\nWalk around the crown and spot crowded or crossing branches.\nRemove dead and damaged wood first.\nSelectively thin a few inward-growing shoots to let light enter.\nKeep healthy fruiting wood and check that the tree remains balanced on all sides.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Trimming%20an%20olive%20tree%20(15298784372).jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Trimming%20an%20olive%20tree%20(15298784372).jpg"
  },
  {
    "title": "Maintenance pruning",
    "type": "Pruning",
    "bestSeason": "Usually after harvest or near spring; avoid frost and extreme heat",
    "difficulty": "Beginner",
    "tools": "Clean pruning shears and a small pruning saw",
    "benefits": "Keeps the tree manageable without drastic changes.",
    "steps": "The orchard keeper visits an established tree at the end of a growing cycle.\nLook for broken, diseased or rubbing branches.\nClean and disinfect tools between diseased trees.\nRemove small unwanted shoots and a limited amount of crowded growth.\nStep back to check light, shape and fruiting branches before finishing.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Poda%20olivo.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Poda%20olivo.jpg"
  },
  {
    "title": "Renewal pruning",
    "type": "Pruning",
    "bestSeason": "Plan carefully around the tree’s growth cycle and frost risk",
    "difficulty": "Advanced",
    "tools": "Pruning saw, disinfected tools, protective equipment",
    "benefits": "Can gradually rebuild an old or neglected tree.",
    "steps": "An old olive tree has grown dense and difficult to harvest.\nInspect its health and identify the strongest framework branches.\nPlan renewal over several seasons instead of removing everything at once.\nReduce selected old wood, protecting healthy growth that can replace it.\nMonitor new shoots and reshape the crown gradually. Seek local expert help for major cuts.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%AA%D9%82%D9%84%D9%8A%D9%85%20%D8%AA%D8%AC%D8%AF%D9%8A%D8%AF%20%D8%A3%D8%B4%D8%AC%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B2%D9%8A%D8%AA%D9%88%D9%86.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:%D8%AA%D9%82%D9%84%D9%8A%D9%85%20%D8%AA%D8%AC%D8%AF%D9%8A%D8%AF%20%D8%A3%D8%B4%D8%AC%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B2%D9%8A%D8%AA%D9%88%D9%86.jpg"
  },
  {
    "title": "Cleft grafting",
    "type": "Grafting",
    "bestSeason": "Around the start of spring growth, depending on local conditions",
    "difficulty": "Advanced",
    "tools": "Clean grafting knife, small saw, grafting tape and protective sealant",
    "benefits": "Can join a chosen variety (scion) to a compatible established rootstock.",
    "steps": "The gardener wishes to grow a new olive variety on an existing compatible stock.\nChoose healthy, compatible scion wood and a suitable rootstock.\nPrepare a clean split in the stock and a matching wedge on the scion.\nPlace the scion so its cambium meets the stock’s cambium.\nSecure and seal the union, label the graft and monitor healing. Sharp-tool work is best learned with supervision.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Olive%20tree%20grafting.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olive%20tree%20grafting.jpg"
  },
  {
    "title": "T-budding",
    "type": "Grafting",
    "bestSeason": "When the bark slips easily during active growth",
    "difficulty": "Advanced",
    "tools": "Budding knife, clean budwood, budding tape",
    "benefits": "Uses a single bud to introduce a desired variety onto a compatible rootstock.",
    "steps": "This time the gardener carries a single promising bud.\nCollect healthy budwood from the variety to be propagated.\nChoose suitable stock with bark that separates readily.\nMake a careful T-shaped bark opening and insert the prepared bud shield.\nWrap securely without crushing the bud, then observe whether the union takes.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Olive%20grafting.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olive%20grafting.jpg"
  },
  {
    "title": "Bark grafting",
    "type": "Grafting",
    "bestSeason": "Spring when the rootstock bark is slipping",
    "difficulty": "Advanced",
    "tools": "Grafting knife, small saw, grafting tape and sealant",
    "benefits": "Can help change the variety of a mature compatible tree.",
    "steps": "The grower wants to change a branch to a new olive variety.\nPlan a safe cut on suitable healthy stock.\nPrepare scion wood with a clean sloping cut.\nEase the loosened bark back and place the scion against the cambium layer.\nBind and seal every exposed surface, then protect and monitor the new shoots.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Grafting%20large%20olive%20trees.jpg?width=900",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Grafting%20large%20olive%20trees.jpg"
  }
]

async function seed() {
  if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in apps/mern-server/.env')
  await mongoose.connect(process.env.MONGODB_URI)
  try {
    for (const [Model, records, name] of [
      [OliveTree, varieties, 'olive varieties'],
      [Technique, methods, 'techniques']
    ]) {
      const count = await Model.countDocuments()
      if (count > 0) {
        console.log('Skipped ' + name + ': ' + count + ' existing entries')
      } else {
        await Model.insertMany(records)
        console.log('Added ' + records.length + ' ' + name)
      }
    }
  } finally {
    await mongoose.disconnect()
  }
}

if (require.main === module) seed().catch(err => {
  console.error(err)
  process.exitCode = 1
})

module.exports = { varieties, methods, seed }
