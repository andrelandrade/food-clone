const http = require('http')
const readData = require('./modules/readData')

require('dotenv').config()

function getRestaurants() {
  return Promise.all([
    readData('data/restaurants.json'),
    readData('data/dishes.json'),
  ])
    .then(([restaurants, dishes]) => {
      return restaurants.map((r) => ({
        ...r,
        dishes: dishes.filter((d) => d.restaurantId == r.id),
      }))
    })
    .then((restaurants) => {
      return JSON.stringify(restaurants)
    })
}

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
