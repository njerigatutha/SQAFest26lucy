export const updateProduct = async(request, token, productId, updatedData)=>{
    const res= await request.put(`/auth/products/${productId}`,{
        headers: authHeaders(token),
        data: updatedData
    });
    return res;
};