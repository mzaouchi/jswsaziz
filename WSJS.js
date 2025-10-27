console.log("Hello Mahmoud")

var a = 5

var b = 7

console.log(a + b)


var name = "Farouk"

console.log(name)

console.log(typeof(name))

var nameType = typeof(name)

console.log(nameType)


var x = 9.7

console.log(x)

console.log(typeof(x))

var q = typeof(x)

console.log(q)

var verif = false

console.log(verif)

console.log(typeof(verif))

var t = [2,4,8,"Ismail", 6.5, true,"Afif", false, 6+9]

console.log(t)

console.log(typeof(t))

console.log(t[4])

console.log(t.length)

var user = {name: "3éziz", age : 22, city : "Jardin de carthage"}

// console.log(user)

// console.log(user.name)

// console.log(user.age)

// console.log(typeof(user))

console.log(Object.keys(user))

console.log(Object.values(user))

console.log(Object.entries(user))


var x


console.log(x)

console.log(typeof(x))


var ss = null
console.log(ss)
console.log(typeof(ss))


var a = 5 
var b = 2

a = a + 6

console.log(a)

a = b

console.log(a)

// a++
a = a + 1  

console.log(a)

a ++

console.log(a)

a--

console.log(a)

a += 8
// a = a + 8

console.log(a)




// console.log(a + b) 
// console.log(a - b)
// console.log(a * b)
// console.log(a / b)
// console.log(a % b)



var a = 5
var b = 7
var c = "5"

// console.log(a < b)
// console.log(a > b)

// console.log(a == b)
// //Value
// console.log(a == c)
// //Value && Type
// console.log(a === c)

// console.log(a != c)

// console.log(a !== c)


var a = 7

var b = 9

var c = 90000
// AND
console.log(a < b && c > a)

console.log(a < b && c < a)

console.log(a < b || c < a)

var age  = 60


if(age < 18){
  console.log("Afif")
}else if(age >= 18 && age <= 60){
  console.log("Adulte")
}else{
  console.log("Vieux")
}

var num = 45

if( num % 2 == 0){
  console.log("Pair")
}else{
  console.log("Impair")
}


var year = 12

switch(year){
  case 1 : console.log('Janvier')
          break
  case 6 : console.log("Juin")
          break
  case 12 :  console.log("Decembre")
    break
  default : console.log("Error")
}

// for(var i = 1; i <= 10; i++){
//   console.log("Bonjour")
// }

// var arrrray = [2,8,6,4,9]

// for(var i = 0; i < arrrray.length;i++){
//   console.log(arrrray[i])
// }

// for(var djeja in arrrray){
//   console.log(arrrray[djeja])
// }

// for(var sardouk of arrrray){
//   console.log(sardouk)
// }

