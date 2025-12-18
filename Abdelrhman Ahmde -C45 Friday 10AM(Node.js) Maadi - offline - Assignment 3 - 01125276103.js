const fs = require("node:fs")
const zlib = require("zlib");
const http = require("node:http")

// part 1
// Q1
// const readableStream = fs.createReadStream("big.txt",{
//     encoding: "utf-8",
// })
// const writeableStream = fs.createWriteStream("dest.txt")
// readableStream.on("data",(chunk)=>{
//     console.log(chunk);
// });
// readableStream.on("end",()=>{
//     console.log("loged each chunk");
// });
// Q2
// readableStream.on("data",(chunk)=>{
//     writeableStream.write(chunk)
// });
// readableStream.on("end",()=>{
//     console.log("File copied using streams");
// });
// -----------------------------
// Q3
// const readStream = fs.createReadStream("big.txt");
// const gzip = zlib.createGzip();
// const writeStream = fs.createWriteStream("data.txt.gz");

// readStream.pipe(gzip).pipe(writeStream);

// writeStream.on("finish", () => {
//   console.log("Done");
// });
// -----------------------------
//Part 2
// const PORT =3000;
// const server =http.createServer((req,res)=>{
//     const {method,url}=req;
//     if(method === "POST" && url === "/users"){
//         let body = ""
//         req.on("data", (chunk) =>{
//              body += chunk.toString()
//         });
//         req.on("end", () => {
//             const newUser = JSON.parse(body);
//             const users = JSON.parse(fs.readFileSync("users.json", "utf8"));
//             const emailExists = users.some(u => u.email === newUser.email);
//         if (emailExists) {
//             res.writeHead(400, { "Content-Type": "application/json" });
//             res.end(JSON.stringify({ message: "Email already exists" }));
//             return;
//         }
//             users.push(newUser);
//             fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
//             res.writeHead(201, { "Content-Type": "application/json" });
//             res.end(JSON.stringify({
//                 message: "User added successfully",
//             }));
//     });
//     }else if(method === "PATCH" && url.startsWith("/users/")){
//         const id = Number(url.split("/")[2]);
//         let body = "";
//         req.on("data", (chunk) => {
//           body += chunk.toString();
//         });
//         req.on("end", () => {
//         const updates = JSON.parse(body);
//         const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

//         const user = users.find(u => u.id === id);
//         if (!user) {
//           res.writeHead(404, { "Content-Type": "application/json" });
//           res.end(JSON.stringify({ message: "User ID not found" }));
//           return;
//         }
//         Object.assign(user, updates);
//         fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({
//             message: "User updated successfully",
//           }));
//         });
//     }else if(method === "DELETE" && url.startsWith("/users/")){
//         const id = Number(url.split("/")[2]);
//         const users = JSON.parse(fs.readFileSync("users.json", "utf8"));
//         const index = users.findIndex(u => u.id === id);
//         if (index === -1) {
//           res.writeHead(404, { "Content-Type": "application/json" });
//           res.end(JSON.stringify({ message: "User ID not found" }));
//           return;
//         }
//         users.splice(index, 1);
//         fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({
//           message: "User deleted successfully"
//         }));
//     }else if(method === "GET" && url === "/users"){
//         const users = JSON.parse(fs.readFileSync("users.json", "utf8"));
//         res.writeHead(200, { "Content-Type": "application/json" })
//         res.end(JSON.stringify(users));
//     }else if(method === "GET" && url.startsWith("/users/")){
//         const id = Number(url.split("/")[2]);
//         const users = JSON.parse(fs.readFileSync("users.json", "utf8"));
//         const user = users.find(u => u.id === id);
//         if (!user) {
//           res.writeHead(404);
//           res.end(JSON.stringify({ message: "User not found" }));
//           return;
//         }
//         res.writeHead(200, { "Content-Type": "application/json" })
//         res.end(JSON.stringify(user));
//     }
// })
     
// server.listen(PORT,()=>{
// console.log(`Server running at http://localhost:${PORT}/`);

// })
//------------------------------------
//Part 3
//Q1
// الEvent Loop هية اللي بتنظم الكود من حيث مين يشتغل الاول ولم بتبدأ تدخل في Event معين لازم يخلص الاول عشان تبدأEvent جديدة
//------------------------------------
//Q2
// كل اللي فاهمه انها عبارة عن مكتبة معمولة بلغة الC بتساعد Node Js في انها بتهندل عمليات ال Inputs و ال Outputs غير المتزامنة من غير ما يحصل اي ضغط
//------------------------------------
//Q3
//Node Js لما بيتعرض لسطر كود هياخد منه وقت زي انه يقرأ ملف او طلب API مبيستناش انه يخلص و يمكل لا بيوكل حد تاني انه يهندل الحتة دي و يكمل ثهو باقي الكود و لما يرجعله الناتج بيبدأ يشغله عادي وتقريبا ده اللي بيعمله مع مكتبة زي Libuv هية بتهندل العمليات اللي باتخد وقت وتبعتها ل Node js 
//------------------------------------
//Q4
// Call Stack هو المكان اللي بيتنفذ فيه الكود حاليًا.
// Event Queue فيه الكود اللي العمليات غير المتزامنة خلصت تنفيذها ومستني دورُه.
// Event Loop هو المسؤول عن مراقبة الـ Call Stack، ولما يفضى بياخد الكود الجاهز من الـ Event Queue وينفذه.
//------------------------------------
//Q5
// Thread Pool هي مجموعة من الـ threads موجودة في مكتبة Libuv، بتسمح لـ Node.js بتنفيذ العمليات الثقيلة في الخلفية بعيدًا عن الـ main thread، وده بيمكنه من تنفيذ أكتر من عملية تقيلة في نفس الوقت من غير ما يوقف البرنامج.
//------------------------------------
//Q6

//------------------------------------