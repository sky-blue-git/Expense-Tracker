const http = require('http');
const routes = require('./routes')
const server = http.createServer(routes)

port = 3000
server.listen(port, () => {
    console.log("Server is running");
})
