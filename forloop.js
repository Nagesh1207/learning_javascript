let i;
for (i = 0; i <= 5; i++){
    console.log('value of i is: '+i)
}

let fruits = ['apple', 'banana', 'orange','gauva']
let x;
for (x in fruits){
    // console.log('index of fruit is: '+ x)
    console.log('index of fruit is: '+ x +' name of fruit is: '+fruits[x])
} 
let months = ['jan','feb','march','apr','may','jun','july','aug']
let y;
for (y of months){
    console.log('name of month is: '+y)
}