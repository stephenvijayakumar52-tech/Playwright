import { test , expect } from '@playwright/test';

test('has title',async({ page }) => {
    await page.goto('http://demoga.com/webtables');
  const row = await page.locator('table>tbodystr').all();
  const tableData = [];

For(const row of row){
    const text = await row.locator('td').allTextContents();

    if(text.join('').trim() 1== ''){ 
        tableData.push({
            firstName:text[0],
            lastName :text[1]

        }
        )
       }
    }
    // adding few lines of code to check the data in the table