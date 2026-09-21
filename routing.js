import http from 'http'

const server = http.createServer((req, res) => {
    console.log("Hello world");
    console.log(req.url);
    res.end("hello from server");
    if (req.url == "/"){
        res.end("hello from home Page")
    }else if (req.url === "/about")(
        res.end("About Page")``
    )
});

server.listen(9000,"127.0.0.1", () => {
    console.log("Server is running on port 9000")
})