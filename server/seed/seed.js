// Run:  npm run seed   (inside /server)
// Creates categories, 10 destinations, a demo user and a demo admin.
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Category = require('../models/Category');
const Destination = require('../models/Destination');

const img = (seed) => `https://picsum.photos/seed/${seed}/900/600`; // replace with real photos from the admin dashboard

const categories = [
  { name: 'Mountains', description: 'High peaks, glaciers and alpine views' },
  { name: 'Valleys', description: 'Green valleys, rivers and villages' },
  { name: 'Lakes', description: 'Lakes and waterfalls' },
  { name: 'Cities', description: 'Culture, food and shopping' },
  { name: 'Historical', description: 'Forts, mosques and heritage sites' },
];

const data = [
  { name: 'Hunza Valley', region: 'Gilgit-Baltistan', cat: 'Valleys', description: 'A breathtaking valley surrounded by snow-capped peaks, apricot orchards and ancient forts, famous for its friendly people and views of Rakaposhi.', attractions: ['Baltit Fort', 'Altit Fort', 'Attabad Lake', 'Eagle’s Nest'], activities: ['Fort visits', 'Boating at Attabad Lake', 'Photography', 'Local food tasting'], cost: [18000, 15000, 8000, 6000] },
  { name: 'Skardu', region: 'Gilgit-Baltistan', cat: 'Mountains', description: 'Gateway to K2 and the Karakoram, Skardu offers cold deserts, turquoise lakes and some of the highest mountains in the world.', attractions: ['Shangrila Resort', 'Deosai Plains', 'Shigar Fort', 'Cold Desert'], activities: ['Jeep safari', 'Camping at Deosai', 'Lake visits', 'Trekking'], cost: [20000, 16000, 8000, 7000] },
  { name: 'Murree', region: 'Punjab', cat: 'Mountains', description: 'A popular hill station close to Islamabad with pine forests, cool weather and scenic viewpoints, perfect for a short weekend getaway.', attractions: ['Mall Road', 'Patriata Chairlift', 'Pindi Point', 'Kashmir Point'], activities: ['Chairlift ride', 'Mall Road walk', 'Picnics', 'Snow viewing'], cost: [4000, 8000, 4000, 2500] },
  { name: 'Lahore', region: 'Punjab', cat: 'Cities', description: 'The cultural capital of Pakistan, full of Mughal history, vibrant bazaars and the best street food in the country.', attractions: ['Badshahi Mosque', 'Lahore Fort', 'Shalimar Gardens', 'Food Street'], activities: ['Heritage walk', 'Food tour', 'Shopping in Anarkali', 'Wagah Border ceremony'], cost: [5000, 10000, 6000, 3000] },
  { name: 'Swat Valley', region: 'Khyber Pakhtunkhwa', cat: 'Valleys', description: 'Known as the Switzerland of the East, Swat has green meadows, rivers, waterfalls and snowy peaks in Malam Jabba and Kalam.', attractions: ['Malam Jabba', 'Kalam', 'Mahodand Lake', 'Fizagat Park'], activities: ['River rafting', 'Chairlift', 'Trekking', 'Boating'], cost: [10000, 9000, 5000, 4000] },
  { name: 'Naran & Kaghan', region: 'Khyber Pakhtunkhwa', cat: 'Lakes', description: 'A lush valley with the famous Saif-ul-Malook Lake, glacial streams and alpine meadows that attract travellers every summer.', attractions: ['Saif-ul-Malook Lake', 'Lalazar', 'Babusar Top', 'Lulusar Lake'], activities: ['Jeep ride to the lake', 'Horse riding', 'Camping', 'Trout fishing'], cost: [9000, 9000, 5000, 4000] },
  { name: 'Fairy Meadows', region: 'Gilgit-Baltistan', cat: 'Mountains', description: 'A grassy plateau beneath Nanga Parbat reached by a thrilling jeep ride and a trek, offering one of the best mountain views in the world.', attractions: ['Nanga Parbat Viewpoint', 'Beyal Camp', 'Raikot Bridge'], activities: ['Trekking', 'Camping', 'Stargazing', 'Photography'], cost: [14000, 12000, 6000, 5000] },
  { name: 'Neelum Valley', region: 'Azad Kashmir', cat: 'Valleys', description: 'A stunning river valley in Azad Kashmir with waterfalls, green forests, and peaceful villages like Keran, Sharda and Arang Kel.', attractions: ['Arang Kel', 'Sharda', 'Ratti Gali Lake', 'Keran'], activities: ['Cable car ride', 'Hiking', 'River-side stay', 'Village walks'], cost: [11000, 10000, 5500, 4000] },
  { name: 'Islamabad', region: 'Islamabad', cat: 'Cities', description: 'Pakistan’s clean and green capital at the foot of the Margalla Hills, with modern markets, hiking trails, and Faisal Mosque.', attractions: ['Faisal Mosque', 'Margalla Hills', 'Daman-e-Koh', 'Lok Virsa Museum'], activities: ['Hiking Trail 3', 'Museum visit', 'Café hopping', 'Rawal Lake picnic'], cost: [3000, 9000, 5000, 2500] },
  { name: 'Mohenjo-daro', region: 'Sindh', cat: 'Historical', description: 'The remains of a 4,500-year-old Indus Valley city, a UNESCO World Heritage Site that shows how advanced early South Asian civilisation was.', attractions: ['The Great Bath', 'Citadel Mound', 'Site Museum'], activities: ['Guided site tour', 'Museum visit', 'Photography'], cost: [8000, 6000, 3500, 1500] },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Destination.deleteMany();
    await Category.deleteMany();
    const cats = await Category.insertMany(categories);
    const byName = Object.fromEntries(cats.map((c) => [c.name, c._id]));

    await Destination.insertMany(
      data.map((d) => ({
        name: d.name,
        region: d.region,
        description: d.description,
        category: byName[d.cat],
        attractions: d.attractions,
        activities: d.activities,
        images: [img(d.name.split(' ')[0] + '1'), img(d.name.split(' ')[0] + '2'), img(d.name.split(' ')[0] + '3')],
        estimatedCost: { transport: d.cost[0], accommodation: d.cost[1], food: d.cost[2], activities: d.cost[3] },
      }))
    );

    const demoUsers = [
      { name: 'Demo Admin', email: 'admin@triptales.com', password: 'Admin@123', role: 'admin' },
      { name: 'Demo User', email: 'user@triptales.com', password: 'User@123', role: 'user' },
    ];
    for (const u of demoUsers) {
      if (!(await User.findOne({ email: u.email }))) await User.create(u);
    }

    console.log('Seed finished: categories, destinations and demo accounts are ready.');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
