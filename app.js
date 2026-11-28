const express = require('express')
const getRestaurants = require('./modules/getRestaurants')

require('dotenv').config()

const app = express()

app.get('/api/v1/restaurants', async (req, res) => {
  res.status(200).send(await getRestaurants())
})

app.listen(process.env.PORT)
