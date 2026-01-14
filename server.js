'use strict'

// Read the .env file.
require('dotenv').config()

// Require the framework
const Fastify = require('fastify')

// Instantiate Fastify with some config
const app = Fastify({
  logger: true
})

// Register your application as a normal plugin.
app.register(async function (fastify, options) {
  fastify.get('/', async (request, reply) => {
    return { hello: 'world' }
  })
})

// Start listening.
app.listen({ port: process.env.PORT || 3000, host: process.env.HOST || '0.0.0.0' }, (err) => {
  if (err) {
    app.log.error(err)
    process.exit(1)
  }
})
