import http from "http";
import {login } from "./login.js";

const PORT = 8600;
const server = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") return;
    if (req.url === "/login" && req.method === "POST") {
        let body = "";
        req.on("data", (dataChunk) => {
            body += dataChunk.toString();
        });
        req.on("end",async()=>{
            const userData = JSON.parse(body);
            const response =await login(userData,"./users.json");
            res.writeHead(200,{"Content-type":"application/json"});
            res.end(JSON.stringify(response));
        })
    } else {
        res.end("Server is live");
    }

})
server.listen(PORT, console.log(`server is running at http://localhost:${PORT}`));