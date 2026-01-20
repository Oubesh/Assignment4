const express = require("express");
const path = require("node:path")
const fs = require("node:fs/promises")
const app = express();
const port = 3000;

const filepath = path.resolve("./users.json")

async function readUsers(){
    const data = await fs.readFile(filepath,"utf-8")
    const users = JSON.parse(data)
    return users
}

async function writeUser(users){
    await fs.writeFile(filepath,JSON.stringify(users))
}
app.use(express.json())


// app.post("/users",async(req,res)=>{
//     const {name,email,age}=req.body
//     const users = await readUsers()
//     const EmailExists = users.find(user => user.email == email)
//     if(EmailExists){
//         return res.status(409).json({message:"Email already exists"})
//     }
//     const newUser = {name,email,age}
//     users.push(newUser)
//     await writeUser(users)

//     return res.status(201).json({message:"sucess"})
    
// })                                                      (1)

// app.patch("/users/:id",async(req,res)=>{
//     const {id}=req.params
//     const {name,email,age}=req.body
//     const users = await readUsers()
//     const user = users.find(user => user.id == id)
//     if (!user){
//         return res.status(404).json({message:"user not found"})
//     }
    
//     if(email){
//         const EmailExists = users.find(user => user.email == email)
//         if (EmailExists){
//             return res.status(409).json({message:"Email already exists"})
//         }
//     user.email = email    
//     }
// if(name) user.name=name
// if(age) user.age=age
//     await writeUser(users)
//     return res.json({message:"updated"})
// })                                                       (2)                                 

// app.delete("/users/:id",async(req,res)=>{
//     const {id}=req.params
//     const users = await readUsers()
//     const userIndex = users.findIndex(user => user.id == id)
//     if(userIndex == -1){
//         return res.status(404).json({message:"user not found"})
//     }
//     users.splice(userIndex,1)
//     await writeUser(users)
//     return res.json({message:"deleted"})
// })                                                       (3)

// app.get("/users/name",async(req,res)=>{
//     const {name}= req.query
//     const users = await readUsers()
//     const user = users.find(user => user.name == name)
//     if(!user){
//         return res.status(404).json({message:"user not found"})
//     }
//     return res.json({message:"done",user})
// })                                                       (4)                                            
 
// app.get("/users",async(req,res)=>{
//     try {
//          const users = await readUsers()
//          return res.json(users)
//     } catch (error) {
//          return res.status(500).json({error:error.message})
//     }
   
// })                                                       (5)

// app.get("/users/filter", async (req, res) => {
//     const { minAge } = req.query;
//     const users = await readUsers();

//     const filteredUsers = users.filter(
//         user => user.age >= Number(minAge)
//     );

//     if (filteredUsers.length === 0) {
//         return res.status(404).json({ message: "no user found" });
//     }

//     return res.json({ message: "Done", users: filteredUsers });
// });                                                       (6)

// app.get("/users/:id",async(req,res)=>{
//     const {id}= req.params
//     const users = await readUsers()
//     const user = users.find(user => user.id == id)
//     if(!user){
//         return res.status(404).json({message:"user not found"})
//     }
//     return res.json({message:"done",user})
// })                                                       (7)

// const users=[{name:"oubesh",password:12345, salary:40000}]
// app.get("/user",(req,res,next)=>{
//     res.setHeader("content-type","application/json")
//     res.write(JSON.stringify(users));
//     res.end();
// })
// app.post("/user",()=>{
    
// })

// app.put("/user",()=>{
    
// })
// app.delete("/user",()=>{
    
// })



app.listen(port,()=>{
    console.log("app is running on port",port);
    
})