// @ts-check
import { test, expect } from '@playwright/test';
import { postCreateProduct, postLogin } from '../client/post-request.client';
import { title } from 'node:process';

test.describe('products', () => {
  let token;
  let productId;
  test.beforeEach(async ({ request }) => {
    const loginRes = await postLogin(request,
      process.env.API_USERNAME,
      process.env.API_PASSWORD
    )
    const loginData = await loginRes.jsno();
    console.log('accessToken', loginData.accessToken)
    token = loginData.accessToken
  })

  test('Create Product', async ({ request }) => {
    const productData = {
      title: 'Pixel 8 Pro',
      price: 699,
    }
    const createNewProduct = await postCreateProduct(request, token, productData);
    const newProductRes = await createNewProduct.json();
    console.log('created product',newProductRes);
    productId = newProductRes.id;
    expect(createNewProduct.status()).toBe(201);
    
  });
  test('Update Product', async ({ request }) => {
    const updateProductData = {
      title: 'Google Pixel 8 Pro'      
    };
    const updateNewProduct = await postCreateProduct(request, token, productId,updateProductData);
    const newProductRes = await updateNewProduct.json();
    productId = newProductRes.id;
    console.log('updated product',newProductRes);
    expect(updateNewProduct.status()).toBe(200);
  });
});