import axios from "axios";
import API from "../api";

// const API_BASE_URL = "";

export const VerifyUser = async (loginData) => {
    try{
        const response =  await API.post("/ValidationOthers/ValidateOtherUser",loginData,{ headers: { "Content-Type": "application/json" } });
        console.log(response);

        return response.data;

    }
    catch(error){
        throw error;
    }
}