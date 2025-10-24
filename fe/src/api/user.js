import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

const Login = async(loginData) => {
    const res = await axios.post(`${API_URL}/login`, loginData={loginData});
    if(res.data?.data?.token){
        localStorage.setItem("token",res.data.data.token)
    }
    return res.data;
}

export {Login};