<script setup>

  let msg = "hello vue3"
  let getMsg = () =>{
    return "hello vue3 message"
  }
  let age = 17
  let bee = "蜜 蜂"
  let carts = [{name:"可乐",price:3,number:10},{name:"薯片",price:6,number:8}]

  function compute(){
    let count = 0;
    for(let index in carts){
      count += carts[index].price * carts[index].number
    }
    return count
  }
</script>

<template>

  <div>
    <h1>{{ msg }}</h1>
    msg的值为{{ msg }}<br>
    msg的值为{{ getMsg() }}<br>
    年龄：{{ age }}, 是否成年：{{ age > 18 ? '是':'否' }}<br>
    {{ bee.split(' ').reverse().join('')}}<br>
    {{ carts[0].price * carts[0].number + carts[1].price * carts[1].number}}<br>
    {{ compute() }}<br>
  </div>
  
</template>

<style scoped>

</style>
