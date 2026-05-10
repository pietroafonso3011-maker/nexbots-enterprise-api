
module.exports = (io)=>{

  io.on('connection',(socket)=>{

    console.log('User connected')

    socket.emit('welcome',{
      message:'Connected to NexBots realtime'
    })

  })

}
