
const express = require('express')
const cors = require('cors')
const http = require('http')
const socketio = require('socket.io')

const botsRoute = require('./routes/bots')
const reviewsRoute = require('./routes/reviews')
const authRoute = require('./routes/auth')
const usersRoute = require('./routes/users')

const realtime = require('./websocket/realtime')

const app = express()
const server = http.createServer(app)

const io = socketio(server,{
  cors:{origin:'*'}
})

app.use(cors())
app.use(express.json())

app.use('/api/bots', botsRoute)
app.use('/api/reviews', reviewsRoute)
app.use('/api/auth', authRoute)
app.use('/api/users', usersRoute)

app.get('/', (req,res)=>{
  res.json({
    online:true,
    name:'NexBots Enterprise API'
  })
})

realtime(io)

server.listen(3000, ()=>{
  console.log('NexBots Enterprise API Online')
})
