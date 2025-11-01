<script setup>
import {reactive, ref, toRef, toRefs} from 'vue'

  let counter = ref(10)

  let person = reactive({
    name:"",
    age:10
  })
  
  function incr(){
    counter.value++
  }
  function incrAge(){
    person.age++
    alert(person.age)
  }

  let p_age = toRef(person,'age')

  function incrRefAge(){
    p_age.value++
  }

  let {name,age} = toRefs(person)

  function incrRefAge2(){
    age.value++
  }

</script>

<template>

  <div>
    <button @click="incr()">+</button>
    <button @click="counter++">+</button>
    {{ counter }}
    <hr>
    <button @click="incrAge()">+</button>
    <button @click="person.age++">+</button>
    <button @click="incrRefAge()">+</button>
    <button @click="incrRefAge2()">+</button>
    {{ person.age }}
    {{ p_age }}
  </div>
  
</template>

<style scoped>

</style>
