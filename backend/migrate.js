const mongoose = require("mongoose");
require("dotenv").config();


const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

async function migrate() {
  try{
const local = await mongoose.createConnection("mongodb://127.0.0.1:27017/examforge").asPromise();
  const atlas = await mongoose.createConnection(process.env.NEW_MONGO_URI).asPromise();

  const collections = await local.db.collections();

  for (const collection of collections) {
    const data = await collection.find({}).toArray();

    if (data.length > 0) {
      await atlas.db.collection(collection.collectionName).insertMany(data);
      console.log(`${collection.collectionName} migrated`);
    }
  }

  await local.close();
  await atlas.close();

  console.log("Migration Completed");

  }catch(err){
    console.error(err);
  }
}
migrate();