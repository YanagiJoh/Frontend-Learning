<script setup>

  import {defineProps} from 'vue'
  defineProps({
    message:String
  }) 
</script>

<template>
  <div>
   这里是展示主要内容
   <br>
   {{ message }}
  </div>
  
</template>

<style scoped>

</style>
