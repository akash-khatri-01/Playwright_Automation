const base = require('@playwright/test');

exports.test = base.test.extend(
    {
        testDataforOrder: async ({}, use) => {
            const data = {
                "username" : "anshika@gmail.com",
                "password" : "Iamking@000",
                "productName" : "ZARA COAT 3"
            };
            await use(data);
        }

    }
);



exports.expect = base.expect;
