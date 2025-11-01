<script setup>

import { ref } from 'vue';

  function fun1(){
    alert("hi")
  }

  let counter = ref(1)

  function fun2(){
    counter.value++
  }
  function fun3(event){
    let flag = confirm("确认要访问目标链接吗？")
    if(!flag){
      event.preventDefault()
    }
  }

  function fun4(){
    alert("超链接被点击了")
  }
  
</script>

<template>

  <div>
    <button v-on:click = "fun1()">hello</button>
    <button v-on:click = "fun2()">+</button>
    <button v-on:click = "counter++">+</button> 
    <button v-on:click.once = "counter++">+</button>
    {{ counter }}
    <br>
    <a href="https://www.google.co.jp/" v-on:click="fun3($event)">Google</a>
    <br>
    <a href="https://www.google.co.jp/" v-on:click.prevent="fun4()">Google</a>
  </div>
  
</template>

<style scoped>

</style>
