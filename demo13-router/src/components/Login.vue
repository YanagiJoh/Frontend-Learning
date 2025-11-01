<script setup>
import { ref } from 'vue';

import {useRouter} from 'vue-router'

let router = useRouter()
let username = ref('')
let password = ref('')

  function login(){

    if( username.value == 'root' && password.value == '123456'){
      window.sessionStorage.setItem("username",username.value)
      router.push("/home")
    }else{
      alert("用户名或者密码有误")
    }
  }
</script>

<template>
  <div>
    账号：<input type="text" v-model="username"><br>
    密码：<input type="" v-model="password"><br>
    <button @click="login()">登录</button>
  </div>
  
</template>

<style scoped>

</style>
