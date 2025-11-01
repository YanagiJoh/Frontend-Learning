<script setup>

import { reactive,ref } from 'vue';

  let pro = ref("产品")

  let items = reactive([
    {
      id:"item1",
      message:"薯片"
    },
    {
      id:"item2",
      message:"可乐"
    },
    {
      id:"item3",
      message:"炸鸡"
    }
  ])

  let carts = reactive([
    {
      name:"薯片",
      price:3,
      number:10
    },
    {
      name:"可乐",
      price:6,
      number:12
    },
    {
      name:"炸鸡",
      price:12,
      number:2
    }
  ])

  function compute(){
    let total = 0
    for(let index in carts){
      total += carts[index].price * carts[index].number
    }
    return total
  }

  function removeCart(index){
    carts.splice(index,1)
}

  function clearCart(){
    carts.splice(0,carts.length)
  }
</script>

<template>

  <div>
   <h1>您的购物车如下</h1>
   <table border="1px">
    <thead>
      <tr>
        <th>序号</th>
        <th>名称</th>
        <th>价格</th>
        <th>数量</th>
        <th>小计</th>
        <th>操作</th>
      </tr>
    </thead>
    <tbody v-if="carts.length > 0">
      <tr v-for="(cart,index) in carts" :key="index">
        <td v-text="index + 1"></td>
        <td v-text="cart.name"></td>
        <td v-text="cart.price"></td>
        <td v-text="cart.number"></td>
        <td v-text="cart.price * cart.number"></td>
        <td>
          <button @click="removeCart()">删除</button>
        </td>
      </tr>
    </tbody>
    <tbody v-else>
      <tr>
        <td colspan="6">
          购物车空了
        </td>
      </tr>
    </tbody>
    
   </table>
   <button @click="clearCart()">一键清空购物车</button>
   购物车的总金额{{ compute() }}元
   <hr>
   <ur>
    <li v-for="(item,index) in items" :key="item.id">
    {{pro}}{{index + 1}}{{ item.message }}
    </li>
   </ur>
  
  </div>
  
</template>

<style scoped>

</style>
