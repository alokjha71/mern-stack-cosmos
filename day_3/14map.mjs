//map loop:modify the elements,if input and output are of same length of array,the 
// use map

let ar1=[10,20,30]

let ar=ar1.map((item,i)=>{
 return item*i
})
console.log(ar)

//[10,20,30]=>[20,40,60]

let a2=[10,20,30]

let a3=a2.map((item,i)=>{
    return item*2
})
console.log(a3)

//[20,30,10,5]=>[40,60,0,0]

let a5=[20,30,10,5]

let a6=a5.map((item,i)=>{
    if(item>=18){
        return item*2
    }
    else{
        return 0
    }
})
console.log(a6)


