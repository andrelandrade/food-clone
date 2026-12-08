const fs = require('fs')
const express = require('express')
const morgan = require('morgan')

require('dotenv').config()

const restaurants = JSON.parse(
  fs.readFileSync(`${__dirname}/data/restaurants.json`),
)

const app = express()

app.use(express.json())
app.use(morgan('dev'))
app.use(reqTimeMiddleware)

function reqTimeMiddleware(req, res, next) {
  req.requestTime = new Date().toISOString()
  next()
}

function saveRestaurants(res, obj, status = 200) {
  fs.writeFile(
    `${__dirname}/data/restaurants.json`,
    JSON.stringify(restaurants),
    (err) => {
      res.status(status).json(obj)
    },
  )
}

const getRestaurants = async (req, res) => {
  res.status(200).json(restaurants)
}

const getRestaurantsById = async (req, res) => {
  const idRestaurant = Number(req.params.id)
  const restaurant = restaurants.find((r) => r.id === idRestaurant)

  if (!restaurant) return res.status(404).send()

  return res.status(200).json(restaurant)
}

const updateRestaurant = async (req, res) => {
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
}

const deleteRestaurant = async (req, res) => {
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
}

const createRestaurant = (req, res) => {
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
}

app.route('/api/v1/restaurants').get(getRestaurants).post(createRestaurant)

app
  .route('/api/v1/restaurants/:id')
  .get(getRestaurantsById)
  .patch(updateRestaurant)
  .delete(deleteRestaurant)

app.listen(process.env.PORT)
