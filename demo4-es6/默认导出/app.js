import * as m1 from './module.js'

console.log(m1.default(10,20))
console.log(m1.PI)

//import {default as add} from './module.js'
import add from './module.js'
console.log(add(10,30))

import { Person } from './module.js'
let person = new Person("yang",30)
person.sayHello()
