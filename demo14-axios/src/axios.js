import axios from 'axios'

const instance = axios.create({
    
})

instance.interceptors.request.use(
    (config) => {
        console.log("请求前拦截器")
        config.headers.Accept="application/json, text/plain, text/html,*/*"
        return config
    },
    error => {
        console.log("请求前拦截器异常方法")
        return Promise.reject("something wrong")
    }
)

instance.interceptors.response.use(
    function(response){
        console.log("response success:")
        console.log(response)
        return response
    },
    function(error){
        console.log("response fail:")
        console.log(error)

        return Promise.reject("something wrong")
    }
)

export default instance