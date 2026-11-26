const fs = require('fs')

function readRestaurants(filePath) {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, 'utf-8', (err, data) => {
      if (err) reject(err)
      resolve(JSON.parse(data))
    })
  })
}

module.exports = readRestaurants
