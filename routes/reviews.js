
const express = require('express')
const fs = require('fs')
const path = require('path')

const router = express.Router()

const db = path.join(__dirname,'../database/reviews.json')

function read(){
  return JSON.parse(fs.readFileSync(db,'utf8'))
}

function save(data){
  fs.writeFileSync(db, JSON.stringify(data,null,2))
}

router.get('/:id',(req,res)=>{

  const reviews = read().filter(
    r=>r.botId === req.params.id
  )

  res.json(reviews)
})

router.post('/add',(req,res)=>{

  const reviews = read()

  const review = {
    botId:req.body.botId,
    user:req.body.user,
    stars:req.body.stars,
    comment:req.body.comment,
    createdAt:Date.now()
  }

  reviews.push(review)

  save(reviews)

  res.json({
    success:true
  })

})

module.exports = router
