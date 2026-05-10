
module.exports = {

  search(bots,q){

    return bots.filter(bot=>{

      return (
        bot.name.toLowerCase().includes(q) ||
        bot.description.toLowerCase().includes(q) ||
        bot.tags.join(' ').toLowerCase().includes(q)
      )

    })

  }

}
