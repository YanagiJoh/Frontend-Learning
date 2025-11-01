<script setup>

import axios from 'axios'
import { reactive, ref } from 'vue'

//let message = ref('')
let message = reactive({
  "code":1,
  "content":"你不爱我又如何，我爱你就够了。"
})

function getLoveMessage() {
  let promise = axios({
    method:"post",
    url:"https://api.uomg.com/api/rand.qinghua",
    data:{
       
    },
    params:{
        format: 'json',
        username : "yang"
    }
  })

  promise.then(
    function (response) {
      console.log(response)
      console.log(response.data)
      console.log(response.data.code)
      console.log(response.data.content)
      //message.value = response.data.content
      // message.content = response.data.content
      // message.code = response.data.code
      Object.assign(message,response.data)

    }
  ).catch(
    function (error) {
      console.log(error)
    })
}

</script>

<template>
  <div>
    <h1 v-text="message.content"></h1>
    <button @click="getLoveMessage()">变</button>
  </div>

</template>

<style scoped></style>
