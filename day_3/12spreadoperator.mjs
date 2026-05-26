let ar1=[9,10,11,12]
let ar2=[12,14]

let ar3=[8,...ar1] //...is spread operator,also known as wrapper opener
console.log(ar3)

let ar4=[...ar1,...ar2]
console.log(ar4)

// total 
let info1={name:"Alok",age:20}
let info2={address:"jnk"}

let info={...info1,...info2}
console.log(info)

