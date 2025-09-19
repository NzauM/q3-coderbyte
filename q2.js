function SearchingChallenge(str) { 
 
  let pattern = ""
  for(let i = str.length; i >= 2; i--){
    let seen_patterns = {}
    // seen_patterns = {"aab":[]}
    for(let j=0; j<=str.length-i; j++){
        const sub = str.slice(j,j+i)
        // console.log(sub)
        if(! seen_patterns[sub])
        seen_patterns[sub] = []
        seen_patterns[sub].push(j)    
        
        
    }
    // console.log(seen_patterns)
    for(const sub in seen_patterns){
        const ind = seen_patterns[sub]
        for(let x = 0; x<ind.length; x++){
            for(let j=x+1; j<ind.length; j++){
                if(Math.abs((ind[x]-ind[j])) >= i){
                    return `yes ${sub}`
                }
            }
        }
    }
  }
  return 'no null'

}
console.log(SearchingChallenge("aabejiabkfabed"))