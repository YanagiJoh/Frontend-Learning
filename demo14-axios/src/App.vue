<script setup>

import request from './axios'
import { reactive, ref } from 'vue'

//let message = ref('')
let message = reactive({
  "code": 1,
  "content": "你不爱我又如何，我爱你就够了。"
})

function getLoveWords() {
  let promise = request.post("https://api.uomg.com/api/rand.qinghua?format=json")
  return promise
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
