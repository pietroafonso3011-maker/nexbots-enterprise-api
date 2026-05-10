
const express = require('express')
const fs = require('fs')
const path = require('path')
const rankingEngine = require('../services/rankingEngine')
const discoveryEngine = require('../services/discoveryEngine')

const router = express.Router()

const db = path.join(__dirname,'../database/bots.json')

function read(){
  return JSON.parse(fs.readFileSync(db,'utf8'))
}

function save(data){
  fs.writeFileSync(db, JSON.stringify(data,null,2))
}

router.get('/', (req,res)=>{

  const q = (req.query.search || '').toLowerCase()

  let bots = read()

  if(q){
    bots = discoveryEngine.search(bots,q)
  }

  bots = rankingEngine.rank(bots)

  res.json(bots)
})

router.get('/trending', (req,res)=>{

  const bots = rankingEngine.trending(read())

  res.json(bots)
})

router.get('/premium', (req,res)=>{

  const premium = read().filter(bot=>bot.premium)

  res.json(premium)
})

router.post('/add', (req,res)=>{

  const bots = read()

  const newBot = {
    id:Date.now().toString(),
    name:req.body.name,
    description:req.body.description,
    avatar:req.body.avatar,
    invite:req.body.invite,
    tags:req.body.tags || [],
    votes:0,
    premium:false,
    verified:false,
    createdAt:Date.now()
  }

  bots.push(newBot)

  save(bots)

  res.json({
    success:true,
    bot:newBot
  })

})

router.post('/:id/vote',(req,res)=>{

  const bots = read()

  const bot = bots.find(b=>b.id === req.params.id)

  if(!bot){
    return res.status(404).json({
      error:'Bot not found'
    })
  }

  bot.votes += 1

  save(bots)

  res.json({
    success:true,
    votes:bot.votes
  })

})

module.exports = router
