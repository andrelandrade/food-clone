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

app.post('/api/v1/restaurants', (req, res) => {
  const id = restaurants[restaurants.length - 1].id + 1
  const restaurant = {
    ...req.body,
    id,
  }

  restaurants.push(restaurant)

  fs.writeFile(
    `${__dirname}/data/restaurants.json`,
    JSON.stringify(restaurants),
    (err) => {
      res.status(201).json({
        status: 'sucess',
        data: restaurant,
      })
    },
  )
})

app.listen(process.env.PORT)
