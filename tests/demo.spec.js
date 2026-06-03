import { test, expect } from "@playwright/test";

test("Flipkart", async ({ page }) => {

    await page.goto("https://www.flipkart.com/");
    await page.waitForTimeout(3000)
const product=await page.locator('//div[@dir="auto"]//ancestor::a').allTextContents()
console.log(product);
})

//   // 1. Total number of products
//   const totalProduct = page.locator("//li[@class='product-base']");
//   const count = await totalProduct.count();
//   console.log("1. Total Number of product : " + count); //50

//   // 2. price of the product (list)
//   const priceOfProduct = await page.locator("//li[@class='product-base']//span[@class='product-discountedPrice']").allTextContents();

//   console.log("2. List of Product Price is : " ,  priceOfProduct); //[Rs. 30]

//   let prices = [];
//   let minPrice = Infinity;
//   let minProduct = "";

//   for (let i = 0; i < count; i++) {

//     const product = totalProduct.nth(i);

//     const name = await product.locator("h3.product-brand").textContent(); //levis

//     const priceLocator = product.locator("span.product-discountedPrice"); //300

//     if (await priceLocator.count() === 0) continue; // timeout issue

//     const priceText = await priceLocator.textContent(); //Rs. 300

//     const price = parseInt(priceText.replace(/\D/g, ""));// 300

//     prices.push(price);

//     if (price < minPrice) {
//       minPrice = price;
//       minProduct = name;
//     }
//   }
  
//   await page.waitForTimeout(9000);

//   console.log("3. Minimum Price:", minPrice);
//   console.log("4. Product Name of Minimum Price:", minProduct);

// });


