const EventEmitter = require('events')

const eventEmitter = new EventEmitter()

class Order {
  #status

  constructor(id, status) {
    this.id = id
    this.#status = status
  }

  get status() {
    return this.#status
  }

  set status(status) {
    if (this.#status !== status) {
      eventEmitter.emit('orderStatusChanged', this.id, this.#status, status)
      this.#status = status
    }
  }
}

eventEmitter.on('orderStatusChanged', (id, oldStatus, newStatus) => {
  console.log(`Order id ${id} change status from ${oldStatus} to ${newStatus}`)
})

const order = new Order(1, 'OPEN')
order.status = 'INVOICED'
order.status = 'SHIPPED'
