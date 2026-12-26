import http from "node:http";

const shoes = [
  { title: "bata", price: 342 },
  { title: "rupani", price: 4534 },
  { title: "flite", price: 345 },
  { title: "relaxo", price: 5445 },
];

const phones = [
  { title: "iphone 500 pro max", price: 73649 },
  { title: "samsung 64 ulta galaxy black hole", price: 23535 },
  { title: "Iqoo 7000", price: 54523 },
  { title: "Poco 100x infinity", price: 52532 },
];

// Returns a new instance of Server.
const server = http.createServer((req, res) => {
    // console.log("http METHOD ", req.method);
    // console.log("HEADERS ", req.headers);
    // console.log("URL ", req.url);

    let {url, method} = req;
    
    if(url === "/"){
        res.end("<h1>Welcome to ecommerce website</h1>");
    } else if(url === "/shoes" && method === "GET"){
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(shoes));
    } else if(url === "/shoes" && method === "POST"){
        req.on("data", (chuncks) => {
            shoes.push(JSON.parse(chuncks.toString()))
        })
        res.end("Data is added");
    }else if(url === "/phones"){
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(phones));
    } else {
        res.end("<h1>Not Found</h1>")
    }
    // res.statusCode = "200";
    // res.end("Hii, This is Response");
    // res.end("<h1>This is HTML</h1>")
    // res.setHeader("Content-Type", "text/plain");
    // res.setHeader("Content-Type", "application/json");
    // res.end(JSON.stringify({name: "Arjun", age: 18}));
    console.log("Request has arrived");
});   

server.listen(3000, () => {
    console.log("server started on port no", 3000)
});

