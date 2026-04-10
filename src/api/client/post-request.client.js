import { defaultHeaders } from "../../utils/headers.utils"

export const postLogin = async(request,username,password)=>{
    const loginResponse= await request.post('/auth/login',{
        headers: defaultHeaders(),
        data: {
            username,
            password
        }
    });
    return loginResponse;
};
export const postCreateProduct = async(request, token, productData)=>{
    const res= await request.post('/auth/products/add',{
        headers: authHeaders(token),
        data: productData
    });
    return res;
}