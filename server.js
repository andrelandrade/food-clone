const http = require('http')
const getRestaurants = require('./modules/getRestaurants')

require('dotenv').config()

async function startServer() {
  const server = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json')

    if (req.method === 'GET' && req.url === '/') {
      res.end('{ "message": "Welcome" }')
    } else if (req.method === 'GET' && req.url === '/restaurants') {
      res.end(await getRestaurants())
    } else {
      res.writeHead(404)
      res.end('{ "status": "fail", "message": "Route not found" }')
    }
  })

  server.listen(process.env.PORT)
}

startServer()
