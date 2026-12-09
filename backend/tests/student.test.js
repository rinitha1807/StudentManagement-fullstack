import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

beforeAll(async () =>{
    await connectTestDB();
});

beforeEach(async () =>{
    await clearTestDB();
})

afterAll(async () =>{
    await closeTestDB();  
})

describe("Student API Testing", ()=>{
    //Test Case 1
    test("GET students",async () =>{

        const response = await request(app)
        .get("/api/students")

        expect(response.statusCode).toBe(200);
    })

    //Test case 2
    test("POST student",async()=>{
        const newStudent = {
            name : "Rinitha",
            email : "rinitha1807@gmail.com",
            department : "CSE",
            age : 19,
            password : "Rini1807",
            imageUrl : "http://example.com/image.jpg",
            imagePublicId : "image123"

        }
        const response = await request(app)
        .post("/api/students")
        .send(newStudent)

        expect(response.statusCode).toBe(201)
        expect(response.body.message).toBe("Student created successfully")
    })


//test case 3
     test("PUT student",async()=>{
        const newStudent = {
            name : "Rinitha",
            email : "rinitha1807@gmail.com",
            department : "CSE",
            age : 19,
            password : "Rini1807",
            imageUrl : "http://example.com/image.jpg",
            imagePublicId : "image123"

        }

        const response = await request(app)
        .post("/api/students")
        .send(newStudent)

        let studentId=response.body.student._id;
        
        const updatedStudent = {
             name : "Rini",
            email : "rinitha1007@gmail.com",
            department : "CSBS",
            age : 22,
            password : "Rini1007",
            imageUrl : "http://example.com/image.jpg",
            imagePublicId : "image123"
        }

        const respon = await request(app)
        .put(`/api/students/${studentId}`)
        .send(updatedStudent)

        expect(respon.statusCode).toBe(200)
        
    })

    //test case 4
    
})

// //Runs before all tests
// beforeAll(async () => {
//     await connectDB();
// })

// //Runs after all tests
// afterAll(async () =>{
//     await mongoose.disconnect();
// })

// describe("Student API Testing",()=>{

//     //Test 1: Public API
//     test("GET /api/student should return success",async()=>{
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("Student API routes")
//     });

//     //Test 2:API route for Studentroutes
//     test("GET /api/students should return 401",async()=>{
//         const response = await request(app)
//         .get("/api/students");

//         expect(response.status).toBe(401);
//     })
// });