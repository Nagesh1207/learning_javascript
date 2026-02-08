// if else, if..else if..else

let age = 18;
let requiredAge = 18;
if (age > requiredAge){
    console.log('Congrats! you are eligible for voting')
}
else if(age == requiredAge){
    console.log('Congrats! you are eligible for voting go for voting ')
}
else{
    console.log('Sorry! you are not eligible now Try after ', (requiredAge - age) ,' year later')
}