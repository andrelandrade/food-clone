const fs = require('fs')

const getRestaurants = require('./getRestaurants')
const readData = require('./readData')

async function saveRestaurant(data) {
  const restaurants = JSON.parse(await getRestaurants())
  const restaurant = {
    id: restaurants[restaurants.length - 1].id + 1,
    ...data,
  }

  restaurants.push(restaurant)

  fs.writeFile(
    `${__dirname}/../data/restaurants.json`,
    JSON.stringify(restaurants),
    (err) => {
      if (err) console.log(err)
    },
  )

  return restaurant.id
}

async function saveDishes(id, data) {
  const dataDishes = await readData('data/dishes.json')
  let lastId = dataDishes[dataDishes.length - 1].id

  const newDishes = data.map((d) => {
    return {
      id: ++lastId,
      restaurantId: id,
      ...d,
    }
  })

  const dishes = [...dataDishes, ...newDishes]

  fs.writeFile(
    `${__dirname}/../data/dishes.json`,
    JSON.stringify(dishes),
    (err) => {
      if (err) console.log(err)
    },
  )
}

module.exports = async (body) => {
  const { dishes, ...restaurant } = body

  const restaurantId = await saveRestaurant(restaurant)
  saveDishes(restaurantId, dishes)
}
