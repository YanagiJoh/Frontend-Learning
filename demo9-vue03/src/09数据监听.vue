<script setup>

import { reactive,ref,watch, watchEffect } from 'vue';
let fullname = ref("")
let firstname = ref("yang")
let lastname = reactive({
    name:""
})

watchEffect(() => {
  fullname.value = firstname.value + lastname.name
})

// watch(firstname,(newValue,oldValue) => {
//   console.log(`${oldValue}变为${newValue}`)
//   fullname.value = newValue + lastname.name
// })

// watch(() => lastname.name,(newValue,oldValue) => {
//   console.log(`${oldValue}变为${newValue}`)
//   fullname.value = firstname.value + newValue
// })

// watch(() => lastname.name,(newValue,oldValue) => {
//   console.log(`${oldValue}变为${newValue}`)
//   fullname.value = firstname.value + lastname.name
// },{deep:true,immediate:true})

</script>

<template>

  <div>
    姓氏:<input type="text" v-model="firstname"><br>
    名字:<input type="text" v-model="lastname.name"><br>
    全名:{{ fullname }}
  </div>
  
</template>

<style scoped>

</style>
