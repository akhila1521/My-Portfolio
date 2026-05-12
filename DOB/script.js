const words=[

"Frontend Developer",

"React Developer",

"Angular Developer"

]

let i=0
let j=0
let current=""
let del=false

function typing(){

current=words[i]

if(del) j--
else j++

document.querySelector(".typing")
.textContent=current.substring(0,j)

if(!del && j==current.length){

del=true

setTimeout(typing,1000)

return

}

if(del && j==0){

del=false

i++

if(i==words.length)i=0

}

setTimeout(typing,del?50:100)

}

typing()