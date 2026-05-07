/*

 */

 /*let canvote=(i)=>{
    if(i1>=18){
        return "can vote"
    }else{
        return "can not vote"
    }
}

let _canvote=canvote(20)
console.log(canvote)


/* 
make a function name
prepo
it takes one input
if input male=>return he
if input female=>return she
 */

let prepo=(gender)=>{
    if(gender=="male"){
        return"he"
    }
    else if(gender=="female"){
        return"she"
    }else{
        return"they"
    }
}
console.log(prepo("male"))
console.log(prepo("female"))
console.log(prepo("others"))