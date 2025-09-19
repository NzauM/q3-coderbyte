function ArrayChallenge(strArr) { 
    let gas_stations_no = parseInt(strArr[0])
    // loop through arr to find sum of g and sum of c
    const gas_stations = []
    for(let i = 1; i <= gas_stations_no; i++){
        const [g,c] = strArr[i].split(':').map(Number)
        gas_stations.push([g,c])
    }
    // console.log(gas_stations)
    const gas_available = gas_stations.reduce((res,[g])=>{
       return res+g
    },0)
    const gas_needed = gas_stations.reduce((res,[,c])=>{
        // console.log(c)
       return res+c
    },0)
    if (gas_available < gas_needed){
        return "Impossible"
    }
    let gas_left = 0
    let start_station = 0
    for(let i = 0; i<gas_stations_no; i++){
        // 
        const [g,c] = gas_stations[i]
        // where g is gas we can get and c is gas we will use
        gas_left += g-c
        if (gas_left < 0){
            start_station = i+1
            gas_left = 0
        }
        // gas_left < 0 ? start_station = i+1 : start_station = start_station
        // gas_left = 0
    }
    return String(start_station+1)





//   if sum of g is less than sum of c return impossible

//   return strArr; 

}
console.log(ArrayChallenge(["4","1:1","2:2","1:2","0:1"]))