const repository = require('./repository')

async function saveRestaurant(data) {
  return await repository.save('restaurants', data)
}

async function saveDishes(restaurantId, data) {
  for (const d of data) {
    const dish = {
      restaurantId: restaurantId,
      ...d,
    }

    await repository.save('dishes', dish)
  }
}

module.exports = async (body) => {
  const { dishes, ...restaurant } = body

  const restaurantId = await saveRestaurant(restaurant)
  saveDishes(restaurantId, dishes)
}
