const http = require('http');
//
const add = require('./maths').add;
const substract = require('./maths').substract;
//on importe tout le module maths
const {add, substract} = require('./maths');


//la creation du serveur basique 
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end(`operation !\n 5 + 3 = ${add(5, 3)}\n 5 - 3 = ${substract(5, 3)}`);
});

//le serveur ecoute sur le port 3000
server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
})