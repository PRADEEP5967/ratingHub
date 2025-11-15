npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev

npx prisma validate
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
npx prisma studio



Authentication Routes (/api/auth)
✅ POST /signup - Create a new user
✅ POST /login - Login with existing credentials
✅ POST /update-password - Update user password (authenticated)
✅ GET /me - Get current user info (authenticated)
Admin Routes (/api/admin)
✅ POST /users - Add a new user
✅ POST /stores - Add a new store
✅ DELETE /stores/:id - Delete a store
✅ GET /stats - Get dashboard statistics
✅ GET /users - List all users with search/pagination
✅ GET /users/:id - Get user by ID
✅ PUT /users/:id - Update user by ID
✅ DELETE /users/:id - Delete user by ID
✅ GET /stores - List all stores with search/pagination
✅ GET /stores/:id - Get store by ID
User Routes (/api/user)
✅ GET /stores - List stores with search/pagination
✅ GET /stores/search - Search stores (same as list)
✅ GET /stores/:id - Get store by ID
✅ GET /stores/:storeId/ratings - Get ratings for a store
✅ POST /ratings - Submit a rating for a store
✅ PUT /ratings/:storeId - Update a rating for a store
✅ GET /ratings - Get current user's ratings
Owner Routes (/api/owner)
✅ POST /stores - Create a new store (as owner)
✅ GET /stores - List stores owned by the current owner
✅ DELETE /stores/:id - Delete a store
✅ GET /raters - View users who rated the owner's stores
✅ GET /average-rating - View average ratings for the owner's stores
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjE1ZDE5ODZmLTAwZWEtNGFmOC1hMjkzLTE2NzM3MjZkNDhkOSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzYzMTI1MDkxLCJleHAiOjE3NjM3Mjk4OTF9.kbG2vzN0UN4A4zPUKTigd3Jz3LjSGFoTuTrwHKTNxWs",
    "user": {
        "id": "15d1986f-00ea-4af8-a293-1673726d48d9",
        "name": "Regular User",
        "email": "user@example.com",
        "address": "User Ave",
        "role": "user"
    }
}



{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImViYjg1MmY0LTdjMDUtNGVjZS1hMGE4LWQwYTg0ZmE0ZTk2NCIsInJvbGUiOiJvd25lciIsImlhdCI6MTc2MzEyNTI5NywiZXhwIjoxNzYzNzMwMDk3fQ.wLfENvUnf4lfwPAxI_Ffj_qkAsDTdiQ6QtJVg20NsDM",
    "user": {
        "id": "ebb852f4-7c05-4ece-a0a8-d0a84fa4e964",
        "name": "Owner One",
        "email": "owner@example.com",
        "address": "Owner St",
        "role": "owner"
    }
}

{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjE1ZDE5ODZmLTAwZWEtNGFmOC1hMjkzLTE2NzM3MjZkNDhkOSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzYzMTI1NDEwLCJleHAiOjE3NjM3MzAyMTB9.Fh5XoGhZzgKU3Wtp2XBXfY_3msPs3t_Y-CAOhSC46e0",
    "user": {
        "id": "15d1986f-00ea-4af8-a293-1673726d48d9",
        "name": "Regular User",
        "email": "user@example.com",
        "address": "User Ave",
        "role": "user"
    }
}