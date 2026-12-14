import axios from "axios"

export let axiosInstance = axios.create({
    baseURL: "http://localhost:3000/api",
    withCredentials: true,
})

// axiosInstance.interceptors.response.use(
//     (response)=>response,
//     async (error)=>{
//         // console.log(error.response.status)
//         let originalReq =error.config
//         if(error.response.status===401 && !originalReq._retry){
//             originalReq._retry=true;
//             try {
//                 await axiosInstance.get("/auth/get-accessToken")
//                 return axiosInstance(originalReq)
//             } catch (error) {
//                 window.location.href="/";
//                 return Promise.reject(error)
//             }
//         }
//     }
// )