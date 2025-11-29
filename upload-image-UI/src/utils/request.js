// axios的封装处理
import axios from "axios"

const request = axios.create({
  baseURL: 'http://114.55.245.149:7833',
  timeout: 80000
})
// 和baseURL统一
const request_baseURL = 'http://114.55.245.149:7833'

// // 请求拦截器

// request.interceptors.request.use((config) => {
//   return config
// }, (error) => {
//   return Promise.reject(error)
// })

// // 响应拦截器
// request.interceptors.response.use((response) => {
//   return response.data
// }, (error) => {

//   return Promise.reject(error)
// })

export { request,request_baseURL }



