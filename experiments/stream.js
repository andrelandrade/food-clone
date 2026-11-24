const fs = require('fs')
const http = require('http')
const path = require('path')

const server = http.createServer((req, res) => {
  const stream = fs.createReadStream(
    path.join(__dirname, '../data/restaurants.json'),
  )

  // stream.on('data', (chunk) => {
  //   res.write(chunk)
  // })

  // stream.on('end', () => {
  //   res.end()
  // })

  stream.pipe(res)
})

server.listen(8000)
