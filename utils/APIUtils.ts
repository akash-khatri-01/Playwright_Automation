class APIUtils {
    apicontext: any;
    loginPayload: any;

    constructor(apicontext:any, loginPayload:any) {
        this.apicontext = apicontext;
        this.loginPayload = loginPayload;
    }
    
      async getToken() {
        const loginresponse = await this.apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
                {
                data: this.loginPayload
            })
            if (!loginresponse.ok()) {
                const errorBody = await loginresponse.text();
                throw new Error(`Login failed with status ${loginresponse.status()}: ${errorBody}`);
            }
            const loginresponsejson = await loginresponse.json();
            const token = loginresponsejson.token;
            if (!token) {
                throw new Error(`Login response did not contain a token: ${JSON.stringify(loginresponsejson)}`);
            }
            return token;
    }

    async createOrder(orderPayload:any, token:any) {
        const authToken = token || await this.getToken();
        const response: { Authorization: any; OrderId?: any } = { Authorization: authToken };
        const orderResponse = await this.apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", 
        {
        data: orderPayload,
        headers: {
            'Authorization': response.Authorization,
            'Content-Type': 'application/json'
        }
    });
   if (!orderResponse.ok()) {
       const errorBody = await orderResponse.text();
       throw new Error(`Create order failed with status ${orderResponse.status()}: ${errorBody}`);
   }
   const orderResponseJson = await orderResponse.json();
   // API returns orders as an array of id strings
   response.OrderId = Array.isArray(orderResponseJson.orders)
       ? orderResponseJson.orders[0]
       : orderResponseJson.orderId;

   if (!response.OrderId) {
       throw new Error(`Create order response did not contain an order ID: ${JSON.stringify(orderResponseJson)}`);
   }

   return response;

}}

export { APIUtils };