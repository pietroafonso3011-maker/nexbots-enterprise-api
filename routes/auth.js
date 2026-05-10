
const express = require('express')
const router = express.Router()

router.get('/discord',(req,res)=>{
  res.json({
    future:'discord oauth'
  })
})

module.exports = router
