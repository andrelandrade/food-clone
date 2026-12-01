const express = require('express')
const getRestaurants = require('./modules/getRestaurants')
const createRestaurant = require('./modules/createRestaurant')
const findRestaurant = require('./modules/findRestaurant')

require('dotenv').config()

const app = express()

app.use(express.json())

app.get('/api/v1/restaurants', async (req, res) => {
  res.status(200).json(await getRestaurants())
})

app.get('/api/v1/restaurants/:id', async (req, res) => {
  const restaurant = await findRestaurant(req.params.id)
  if (!restaurant) return res.status(404).send()

  return res.status(200).json(restaurant)
})

app.post('/api/v1/restaurants', (req, res) => {
  res.status(201).send(createRestaurant(req.body))
})

app.listen(process.env.PORT)
