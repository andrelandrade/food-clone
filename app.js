const fs = require('fs')
const express = require('express')

require('dotenv').config()

const restaurants = JSON.parse(
  fs.readFileSync(`${__dirname}/data/restaurants.json`),
)

const app = express()

app.use(express.json())

app.get('/api/v1/restaurants', async (req, res) => {
  res.status(200).json(restaurants)
})

app.get('/api/v1/restaurants/:id', async (req, res) => {
  const idRestaurant = Number(req.params.id)
  const restaurant = restaurants.find((r) => r.id === idRestaurant)

  if (!restaurant) return res.status(404).send()

  return res.status(200).json(restaurant)
})

app.patch('/api/v1/restaurants/:id', async (req, res) => {
  const idRestaurant = Number(req.params.id)
  const restaurantIndex = restaurants.findIndex((r) => r.id === idRestaurant)

  if (restaurantIndex === -1) return res.status(404).send()

  const restaurant = {
    ...restaurants[restaurantIndex],
    ...req.body,
  }

  restaurants[restaurantIndex] = restaurant

  saveRestaurants(res, {
    status: 'sucess',
    data: restaurant,
  })
})

app.delete('/api/v1/restaurants/:id', async (req, res) => {
  const idRestaurant = Number(req.params.id)
  const restaurantIndex = restaurants.findIndex((r) => r.id === idRestaurant)

  if (restaurantIndex === -1) return res.status(404).send()

  restaurants.splice(restaurantIndex, 1)

  saveRestaurants(
    res,
    {
      status: 'sucess',
    },
    204,
  )
})

app.post('/api/v1/restaurants', (req, res) => {
  const id = restaurants[restaurants.length - 1].id + 1
  const restaurant = {
    id,
    ...req.body,
  }

  restaurants.push(restaurant)

  saveRestaurants(
    res,
    {
      status: 'sucess',
      data: restaurant,
    },
    201,
  )
})

app.listen(process.env.PORT)

function saveRestaurants(res, obj, status = 200) {
  fs.writeFile(
    `${__dirname}/data/restaurants.json`,
    JSON.stringify(restaurants),
    (err) => {
      res.status(status).json(obj)
    },
  )
}
