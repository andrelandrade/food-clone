const getRestaurants = require('./getRestaurants')

module.exports = async (id) => {
  return getRestaurants().then((restaurants) =>
    restaurants.find((r) => r.id === Number(id)),
  )
}
