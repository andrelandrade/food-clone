const express = require('express')
const restaurantController = require('../controller/restaurantsController')

const router = express.Router()

router.param('id', restaurantController.checkID)

router
  .route('/')
  .get(restaurantController.getRestaurants)
  .post(restaurantController.createRestaurant)

router
  .route('/:id')
  .get(restaurantController.getRestaurant)
  .patch(restaurantController.updateRestaurant)
  .delete(restaurantController.removeRestaurant)

module.exports = router
