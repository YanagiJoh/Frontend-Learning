<script setup>

</script>

<template>
  <div>
    App 开头的内容
    <br>
    <router-link to="/home">home页</router-link><br>
    <router-link to="/list">list页</router-link><br>
    <router-link to="/update">update页</router-link><br>
    <router-link to="/add">add页</router-link><br>
    <router-link to="/showAll">showAll</router-link><br>
    <hr>
    <router-view></router-view>
    <hr>
     home页<router-view name="homeView"></router-view>
    <hr>
     list页<router-view name="listView"></router-view>
    <hr>
     update页<router-view name="updateView"></router-view>
    <hr>
     add页<router-view name="addView"></router-view>
    <hr>

    App 结尾的内容
  </div>
  
</template>

<style scoped>

</style>
