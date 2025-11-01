<script setup>

import { ref,onBeforeMount,onMounted,onBeforeUpdate,onUpdated } from 'vue';

  onBeforeMount(() => {
    console.log("----------onBeforeMount----------")
  })

  onMounted(() => {
    console.log("----------onMounted----------")
  })

  onBeforeUpdate(() => {
    console.log("----------onBeforeUpdate----------")
    let ele = document.getElementById("s1")
    console.log(message.value,ele.innerText)
  })

  onUpdated(() => {
    console.log("----------onUpdated----------")
     let ele = document.getElementById("s1")
    console.log(message.value,ele.innerText)
  })
  
  let message = ref(1)

</script>


<template>

  <div>
    <span id="s1">{{ message }}</span>
    <button @click="message++">changeMessage</button>
  </div>
  
</template>

<style scoped>

</style>
