let hour = document.getElementById("hours")
let min = document.getElementById("min")
let sec = document.getElementById("sec")
let format = document.getElementById("format")

setInterval(()=>{
    let date = new Date()
    let h = date.getHours()
    let m = date.getMinutes()
    let s = date.getSeconds()
    // let pm = "pm"
    if(h>=12){
        format.innerText = "pm"
    }
    else{
        format.innerText = "am"
    }
    if(h>12){
        h-=12
    }
    
    if(s<10){
        sec.innerText = "0"+ s;
    }
    else{
        sec.innerText = s
    }

    if(m<10){
        min.innerText = "0"+ m;
    }
    else{
        min.innerText = m
    }

    if(h<10){
        hour.innerText = "0"+ h
    }
    else{
        hour.innerText = h
    }
    

},1000)

