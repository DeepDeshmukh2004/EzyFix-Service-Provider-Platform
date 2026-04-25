const { MongoClient, ObjectId } = require('mongodb');

const url = 'mongodb://localhost:27017';
const dbName = 'HomeAssist';

// Cities organized by state
const citiesByState = {
  'Punjab': [
    { cityName: 'Ludhiana', pincode: '141001' },
    { cityName: 'Amritsar', pincode: '143001' },
    { cityName: 'Jalandhar', pincode: '144001' },
    { cityName: 'Patiala', pincode: '147001' },
    { cityName: 'Bathinda', pincode: '151001' },
    { cityName: 'Mohali', pincode: '160055' }
  ],
  'Haryana': [
    { cityName: 'Gurugram', pincode: '122001' },
    { cityName: 'Faridabad', pincode: '121001' },
    { cityName: 'Panipat', pincode: '132103' },
    { cityName: 'Ambala', pincode: '134003' },
    { cityName: 'Karnal', pincode: '132001' },
    { cityName: 'Hisar', pincode: '125001' }
  ],
  'Maharashtra': [
    { cityName: 'Mumbai', pincode: '400001' },
    { cityName: 'Pune', pincode: '411001' },
    { cityName: 'Nagpur', pincode: '440001' },
    { cityName: 'Nashik', pincode: '422001' },
    { cityName: 'Aurangabad', pincode: '431001' },
    { cityName: 'Thane', pincode: '400601' }
  ],
  'Uttar Pradesh': [
    { cityName: 'Lucknow', pincode: '226001' },
    { cityName: 'Kanpur', pincode: '208001' },
    { cityName: 'Agra', pincode: '282001' },
    { cityName: 'Varanasi', pincode: '221001' },
    { cityName: 'Noida', pincode: '201301' },
    { cityName: 'Ghaziabad', pincode: '201001' }
  ],
  'Delhi': [
    { cityName: 'New Delhi', pincode: '110001' },
    { cityName: 'North Delhi', pincode: '110006' },
    { cityName: 'South Delhi', pincode: '110019' },
    { cityName: 'East Delhi', pincode: '110051' },
    { cityName: 'West Delhi', pincode: '110015' }
  ],
  'Karnataka': [
    { cityName: 'Bangalore', pincode: '560001' },
    { cityName: 'Mysore', pincode: '570001' },
    { cityName: 'Hubli', pincode: '580020' },
    { cityName: 'Mangalore', pincode: '575001' },
    { cityName: 'Belgaum', pincode: '590001' }
  ],
  'Tamil Nadu': [
    { cityName: 'Chennai', pincode: '600001' },
    { cityName: 'Coimbatore', pincode: '641001' },
    { cityName: 'Madurai', pincode: '625001' },
    { cityName: 'Tiruchirappalli', pincode: '620001' },
    { cityName: 'Salem', pincode: '636001' }
  ],
  'West Bengal': [
    { cityName: 'Kolkata', pincode: '700001' },
    { cityName: 'Howrah', pincode: '711101' },
    { cityName: 'Durgapur', pincode: '713201' },
    { cityName: 'Siliguri', pincode: '734001' },
    { cityName: 'Asansol', pincode: '713301' }
  ]
};

async function seedCities() {
  const client = new MongoClient(url);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db(dbName);
    const stateCollection = db.collection('state');
    const cityCollection = db.collection('city');
    
    // Get all states
    const states = await stateCollection.find().toArray();
    console.log(`Found ${states.length} states`);
    
    if (states.length === 0) {
      console.log('No states found! Please add states first.');
      return;
    }
    
    let totalInserted = 0;
    
    // For each state, insert its cities
    for (const state of states) {
      const stateName = state.stateName;
      const cities = citiesByState[stateName];
      
      if (cities) {
        console.log(`\nProcessing ${stateName}...`);
        
        for (const city of cities) {
          // Check if city already exists
          const existing = await cityCollection.findOne({
            cityName: city.cityName,
            stateId: state._id
          });
          
          if (!existing) {
            await cityCollection.insertOne({
              cityName: city.cityName,
              pincode: city.pincode,
              stateId: state._id
            });
            console.log(`  ✓ Added ${city.cityName} (${city.pincode})`);
            totalInserted++;
          } else {
            console.log(`  - ${city.cityName} already exists`);
          }
        }
      } else {
        console.log(`No cities defined for ${stateName}`);
      }
    }
    
    console.log(`\n✅ Total cities inserted: ${totalInserted}`);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
    console.log('Connection closed');
  }
}

seedCities();
