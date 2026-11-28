const readData = require('./readData')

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

module.exports = getRestaurants
