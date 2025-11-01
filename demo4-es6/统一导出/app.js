// import * as m1 from './module.js'

// console.log(m1.PI)


// console.log(m1.sum(10,20))

// let person = new m1.Person("yang",30)
// person.sayHello()

import {PI,PI as pi,sum,Person} from './module.js'

console.log(PI)
console.log(pi)
console.log(sum(10,20))

let person = new Person("yang",30)
person.sayHello()

