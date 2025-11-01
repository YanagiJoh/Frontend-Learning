<script setup>

  let msg = "hello vue3"
  let haha = "haha"

  let msg2 = `hello ${haha}`
  let age = 19
  let bee = "蜜 蜂"
  let getMsg = () =>{
    return "hello"
  }
  let fontMsg = "<font color='red'>你好</font>"
</script>
<template>
  <div>
    <h1 v-text="msg"></h1>
    <h1 v-text="msg2"></h1>
    <h1 v-text="`你好 ${haha}`"></h1>
    <h1 v-text="age >= 18?'成年':'未成年'"></h1>
    <h1 v-text="bee.split(' ').reverse().join('-')"></h1>
    <h1 v-text="getMsg()"></h1>
    <h1 v-text="fontMsg"></h1>
    <h1 v-html="fontMsg"></h1>  
  </div>
  
  
</template>

<style scoped>

</style>
