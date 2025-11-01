import {createRouter,createWebHashHistory} from 'vue-router'
import Home from "../components/Home.vue" 
import Add from "../components/Add.vue" 
import List from "../components/List.vue" 
import Update from "../components/Update.vue" 



const router = createRouter({

    history:createWebHashHistory(),
    routes:[
        {
            path:"/home",
            components:{
              default:Home,
              homeView:Home
            }
        },
        {
            path:"/list",
            components:{
              listView:List
            }
        },
        {
            path:"/add",
            components:{
              addView:Add
            }
        },
        {
            path:"/update",
            components:{
              updateView:Update
            }
        },
        {
            path:"/",
            component:Home
        },
        {
            path:"/showAll",
            redirect:"/list"
        }
    ]

})

export default router