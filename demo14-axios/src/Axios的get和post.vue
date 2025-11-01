<script setup>

import axios from 'axios'
import { reactive, ref } from 'vue'

//let message = ref('')
let message = reactive({
  "code": 1,
  "content": "你不爱我又如何，我爱你就够了。"
})

function getLoveWords() {
  // return axios.get("https://api.uomg.com/api/rand.qinghua",
  //   {
  //     params: {
  //       format: "json",
  //       username: "yang",
  //       userpwd: "123456"
  //     },

  //     headers: {
  //       Accept: "application/json, text/plain, text/html,*/*"
  //     }
  //   }
  // )

  // return axios.post(
  //   "https://api.uomg.com/api/rand.qinghua",
  //   {
  //     username: "yang",
  //     userpwd: "123456"
  //   },

  //   {
  //     params:{
  //       format: "json",
  //     },
  //     headers:{
  //       Accept: "application/json, text/plain, text/html,*/*"
  //     }
  //   }
  // )

  return axios.post("https://api.uomg.com/api/rand.qinghua?format=json")
}

async function getLoveMessage() {

  let { data } = await getLoveWords()

  Object.assign(message, data)
}

</script>

<template>
  <div>
    <h1 v-text="message.content"></h1>
    <button @click="getLoveMessage()">变</button>
  </div>

</template>

<style scoped></style>
