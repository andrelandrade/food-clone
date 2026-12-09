const fs = require('fs')

const restaurants = JSON.parse(
  fs.readFileSync(`${__dirname}/../data/restaurants.json`),
)

exports.checkID = (req, res, next, val) => {
  if (req.params.id * 1 > restaurants.length) {
    return res.status(404).json({
      status: 'fail',
      message: 'Invalid ID',
    })
  }

  next()
}

exports.getRestaurants = async (req, res) => {
  res.status(200).json(restaurants)
}

exports.createRestaurant = (req, res) => {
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

exports.getRestaurant = async (req, res) => {
  const idRestaurant = Number(req.params.id)
  const restaurant = restaurants.find((r) => r.id === idRestaurant)

  if (!restaurant) return res.status(404).send()

  return res.status(200).json(restaurant)
}

exports.updateRestaurant = async (req, res) => {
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

exports.removeRestaurant = async (req, res) => {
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

function saveRestaurants(res, obj, status = 200) {
  fs.writeFile(
    `${__dirname}/data/restaurants.json`,
    JSON.stringify(restaurants),
    (err) => {
      res.status(status).json(obj)
    },
  )
}
