require("dotenv").config({ quiet: true });
const mongoose = require("mongoose");
const Service = require("./models/Service");

const services = [
  {
    title: "Electrician",
    icon: "⚡",
    image: "https://cdn-icons-png.flaticon.com/512/1995/1995471.png",
    price: 499,
    estimatedDuration: "60 mins",
  },
  {
    title: "Plumber",
    icon: "🚰",
    image: "https://cdn-icons-png.flaticon.com/512/1995/1995583.png",
    price: 449,
    estimatedDuration: "45 mins",
  },
  {
    title: "AC Repair",
    icon: "❄️",
    image: "https://cdn-icons-png.flaticon.com/512/2933/2933822.png",
    price: 699,
    estimatedDuration: "90 mins",
  },
  {
    title: "Home Cleaning",
    icon: "🧹",
    image: "https://cdn-icons-png.flaticon.com/512/1995/1995521.png",
    price: 799,
    estimatedDuration: "120 mins",
  },
  {
    title: "Laptop Repair",
    icon: "💻",
    image: "https://cdn-icons-png.flaticon.com/512/1995/1995486.png",
    price: 599,
    estimatedDuration: "75 mins",
  },
];

async function seed() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing");
  }

  await mongoose.connect(process.env.MONGO_URI);

  for (const service of services) {
    await Service.findOneAndUpdate(
      { title: service.title },
      { $set: service },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }

  console.log("✅ Services seeded/updated");
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(async (error) => {
  console.error(error);
  try {
    await mongoose.disconnect();
  } catch {
    // ignore disconnect errors
  }
  process.exit(1);
});
