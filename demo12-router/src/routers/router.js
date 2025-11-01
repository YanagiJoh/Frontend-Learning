import {createRouter,createWebHashHistory } from 'vue-router'
import Home from '../components/Home.vue'
import Add from '../components/Add.vue'
import List from '../components/List.vue'
import Update from '../components/Update.vue'
import ShowDetail from '../components/ShowDetail.vue'
import ShowDetail2 from '../components/ShowDetail2.vue'

const router = createRouter({
    history:createWebHashHistory(),
    routes:[
        {
            path:"/showDetail2",
            component:ShowDetail2
        },
        {
            path:"/showDetail/:id/:language",
            component:ShowDetail
        },
        {
            path:"/home",
            component:Home
        },
        {
            path:"/list",
            component:List
        },
        {
            path:"/add",
            component:Add
        },
        {
            path:"/update",
            component:Update
        }

    ]
})

router.beforeEach(
    (to,from,next) =>{
        console.log("beforeEach")
        console.log(from.path)
        console.log(to.path)
        next()
    }
)

router.afterEach(
    (to,from) =>{
        console.log("afterEach")
    }
)

export default router