const fs = require('fs')

setImmediate(() => console.log('7. immediate'))

console.log('1. sync code')

fs.readFile('../data/restaurants.json', () => console.log('6. io'))

Promise.resolve('promise done').then(() => console.log('4. Promise'))

setTimeout(() => console.log('5. timer'), 0) // not exactly 0 ms...

console.log('2. sync code')

process.nextTick(() => console.log('3. nextTick'))
