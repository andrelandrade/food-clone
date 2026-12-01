const express = require('express')
const getRestaurants = require('./modules/getRestaurants')
const createRestaurant = require('./modules/createRestaurant')

require('dotenv').config()

const app = express()

app.use(express.json())

app.get('/api/v1/restaurants', async (req, res) => {
  res.status(200).json(await getRestaurants())
})

app.post('/api/v1/restaurants', (req, res) => {
  res.status(201).send(createRestaurant(req.body))
})

app.listen(process.env.PORT)
