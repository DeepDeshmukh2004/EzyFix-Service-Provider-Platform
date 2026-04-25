const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const dbName = 'HomeAssist';

const states = [
  { stateName: 'Punjab' },
  { stateName: 'Haryana' },
  { stateName: 'Maharashtra' },
  { stateName: 'Uttar Pradesh' },
  { stateName: 'Delhi' },
  { stateName: 'Karnataka' },
  { stateName: 'Tamil Nadu' },
  { stateName: 'West Bengal' },
  { stateName: 'Rajasthan' },
  { stateName: 'Gujarat' },
  { stateName: 'Madhya Pradesh' },
  { stateName: 'Bihar' },
  { stateName: 'Andhra Pradesh' },
  { stateName: 'Telangana' },
  { stateName: 'Kerala' },
  { stateName: 'Odisha' },
  { stateName: 'Jharkhand' },
  { stateName: 'Assam' },
  { stateName: 'Chhattisgarh' },
  { stateName: 'Uttarakhand' }
];

async function seedStates() {
  const client = new MongoClient(url);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    const collection = db.collection('state');
    
    // Check if states already exist
    const existingStates = await collection.find().toArray();
    
    if (existingStates.length > 0) {
      console.log(`Found ${existingStates.length} existing states. Skipping insert.`);
      console.log('Existing states:', existingStates.map(s => s.stateName).join(', '));
    } else {
      // Insert states
      const result = await collection.insertMany(states);
      console.log(`${result.insertedCount} states inserted successfully!`);
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
    console.log('Connection closed');
  }
}

seedStates();
