const axios = require('axios');

async function testStoreEndpoints() {
  try {
    // Signup as an owner
    console.log('Signing up as owner...');
    const signupResponse = await axios.post('http://localhost:4002/api/auth/signup', {
      name: 'Test Owner',
      email: 'owner3@test.com',
      address: '123 Test Street',
      password: 'password123',
      role: 'owner'
    });
    
    console.log('Signup successful. Token:', signupResponse.data.token);
    
    // Login as the owner
    console.log('Logging in as owner...');
    const loginResponse = await axios.post('http://localhost:4002/api/auth/login', {
      email: 'owner3@test.com',
      password: 'password123'
    });
    
    const token = loginResponse.data.token;
    console.log('Login successful. Token:', token);
    
    // Add a store
    console.log('Adding a store...');
    const storeResponse = await axios.post('http://localhost:4002/api/owner/stores', {
      name: 'Test Store',
      email: 'store@test.com',
      address: '456 Store Avenue'
    }, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('Store added successfully:', storeResponse.data);
    
    // List stores
    console.log('Listing stores...');
    const listResponse = await axios.get('http://localhost:4002/api/owner/stores', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('Stores listed successfully:', listResponse.data);
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
}

testStoreEndpoints();