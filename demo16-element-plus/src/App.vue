<script setup>
import { ref } from 'vue'
const value = ref(true)
</script>
<template>
 <div>
 <!-- 直接使用element-plus组件即可 -->
 <el-button>按钮</el-button>
 <br>
 <el-switch
 v-model="value"
 size="large"
 active-text="Open"
 inactive-text="Close"
 />
 <br />
 <el-switch v-model="value" active-text="Open" inactive-text="Close" />
 <br />
 <el-switch
 v-model="value"
 size="small"
 active-text="Open"
 inactive-text="Close"
 />
 </div>
</template>
<style scoped>
</style>