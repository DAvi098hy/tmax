import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('response', async res => {
    if (res.request().resourceType() === 'fetch' || res.request().resourceType() === 'xhr') {
      try {
        const text = await res.text();
        console.log('XHR URL:', res.url());
        console.log('XHR BODY:', text.substring(0, 500));
      } catch(e) {}
    }
  });

  await page.goto('https://app.abacatepay.com/pay/bill_uAGrtD1ggAUkjEDw2j0qs0GE', {waitUntil: 'networkidle2'});
  
  try {
    await page.type('input[name="name"]', 'Davi Test');
    await page.type('input[name="taxId"]', '04859283011');
    await page.type('input[name="email"]', 'davi098hy@gmail.com');
    await page.type('input[name="cellphone"]', '11999999999');
    await page.click('button[type="submit"]');
  } catch(e) {
    console.log('Failed to fill form:', e.message);
  }

  await new Promise(r => setTimeout(r, 6000));
  await browser.close();
})();
