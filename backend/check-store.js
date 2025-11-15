const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function checkStores() {
  try {
    // Check if the store was created
    const stores = await prisma.store.findMany({
      where: {
        name: 'Test Store'
      }
    });
    
    console.log('Stores found:', stores);
    
    // Check if the owner exists
    const owners = await prisma.user.findMany({
      where: {
        email: 'owner3@test.com'
      }
    });
    
    console.log('Owners found:', owners);
    
    // Check the relationship between store and owner
    if (stores.length > 0 && owners.length > 0) {
      const store = stores[0];
      const owner = owners[0];
      
      console.log('Store-Owner relationship verified:', store.ownerId === owner.id);
    }
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkStores();