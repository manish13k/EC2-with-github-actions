const http = require("http");

const user = [
    {id: 1, name: 'Manish'},
    {id: 2, name: 'Sapna'},
    {id: 3, name: 'Pragya'},
    {id: 4, name: 'Pranav'}
]
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(user));

});



const PORT = 8443;
server.listen(PORT, () => {
  console.log(`Server running at https://localhost:${PORT}/`);
});