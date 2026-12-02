const fs = require('fs')
const readData = require('./readData')

async function save(entityName, entity) {
  const allData = await readData(`data/${entityName}.json`)

  const data = {
    id: allData[allData.length - 1].id + 1,
    ...entity,
  }

  allData.push(data)

  fs.writeFile(
    `${__dirname}/../data/${entityName}.json`,
    JSON.stringify(allData),
    (err) => {
      if (err) console.log(err)
    },
  )

  return data.id
}

module.exports = { save }
