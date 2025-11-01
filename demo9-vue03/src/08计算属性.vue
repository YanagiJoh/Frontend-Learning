<script setup>

import { computed, reactive,ref } from 'vue';

  const author = reactive({
    name:"yang",
    books:["java从入门到精通","算法","Mysql"]
  })

  function hasBooks(){
    console.log("hasBooks")
    return author.books.length > 0?"是":"否"
  }

  let bookMessage = computed(() => {
    console.log("bookMessage")
    return author.books.length > 0?"是":"否"
  })
  
</script>

<template>

  <div>
   <p>作者:{{ author.name }}</p>
    是否出版过图书：{{ hasBooks() }}<br>
    是否出版过图书：{{ bookMessage }}
  </div>
  
</template>

<style scoped>

</style>
