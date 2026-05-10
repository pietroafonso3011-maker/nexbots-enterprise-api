
module.exports = {

  rank(bots){

    return bots.sort((a,b)=>{

      const scoreA =
        (a.votes * 2) +
        (a.verified ? 100 : 0) +
        (a.premium ? 50 : 0)

      const scoreB =
        (b.votes * 2) +
        (b.verified ? 100 : 0) +
        (b.premium ? 50 : 0)

      return scoreB - scoreA
    })

  },

  trending(bots){

    return bots
      .sort((a,b)=>b.votes-a.votes)
      .slice(0,20)

  }

}
