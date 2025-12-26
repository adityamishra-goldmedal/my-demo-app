import axios from "axios";
import API from "../api";

// const API_BASE_URL = "";

export const GetQrCodeDetails = async (QrCode) => {
    try{        
        const response =  await API.post("/QrCode/GetQrDetail",{ QrCode },{ headers: { "Content-Type": "application/json" } }); //authorization is now auto-attached:
        
        //If You Prefer to Send Token Manually
        //You can also directly pass token when calling API:
        // const token = localStorage.getItem("token");
        // const response = await API.post(
        //     "/QrCode/GetQrDetail",
        //     { QrCode },
        //     {
        //         headers: {
        //             "Content-Type": "application/json",
        //             "Authorization": `Bearer ${token}`
        //         }
        //     }
        // );
        console.log(response);
        return response.data;
    }
    catch(error){
        throw error;
    }
}


// export const GetQrCodeDetails = async (loginData) => {
//     try{
//         const response =  await API.post("/QrCode/GetQrDetail",loginData,{ headers: { "Content-Type": "application/json" } });
//         console.log(response);

//         return response.data;

//     }
//     catch(error){
//         throw error;
//     }
// }