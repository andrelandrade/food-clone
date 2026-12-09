const express = require('express')
const morgan = require('morgan')

const restaurantRouter = require('./routes/restaurantsRoutes')

const app = express()

// Middlewares
app.use(express.json())
app.use(morgan('dev'))
app.use((req, res, next) => {
  req.requestTime = new Date().toISOString()
  next()
})

// Routers (middleware)
app.use('/api/v1/restaurants', restaurantRouter)

module.exports = app
