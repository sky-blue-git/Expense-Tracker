const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');
    if (req.url === '/') {
        res.end(
            `
            <form action='/message' method='POST'>
            <label>Name:</label>
            <input type="text" name="username"></input>
            <button type="submit">Add</button>
            </form>
            `
        )
    }
    else if (req.url === '/message') {
        // res.end('<h1>Hello from message</h1>');

        let body = [];
        req.on('data', (chunks) => {
            console.log(chunks);
            body.push(chunks);
        })

        req.on('end', () => {
            let buffer = Buffer.concat(body);
            console.log(buffer);
            let formData = buffer.toString();
            console.log(formData);
            const formValues = formData.split('=')[1];
            fs.writeFile('formValues.txt', formValues, (err) => {
                res.statusCode = 302;
                res.setHeader('Location', '/');
                res.end();
            });

        })
    }
    else if (req.url === '/read') {
        fs.readFile('formValues.txt', (err, data) => {
            console.log(data.toString());
            res.end(`
                <h1>${data.toString()}</h1>
            `);
        })
    }
})

port = 3000
server.listen(port, () => {
    console.log("Server is running");
})
