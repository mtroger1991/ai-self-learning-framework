var { chromium } = require("playwright");
(async () => {
  var browser = await chromium.launch({ channel: "chrome", headless: false });
  var ctx = await browser.newContext();
  var page = await ctx.newPage();

  // Go to forgot password page
  console.log("Navigating to forgot password...");
  await page.goto("https://dashboard.distribute.ai/auth/forgot-password", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(3000);
  console.log("URL:", page.url());
  
  // Find email input and fill it
  var emailInput = page.locator("input[type='email'], input[placeholder*='email' i], input[placeholder*='Email' i]").first();
  var count = await emailInput.count();
  console.log("Email input found:", count);
  
  if (count > 0) {
    await emailInput.fill("mtroger1991@gmail.com");
    console.log("Filled email");
    await page.waitForTimeout(500);
    
    // Find submit button
    var buttons = await page.locator("button").all();
    for (var i = 0; i < buttons.length; i++) {
      var txt = await buttons[i].textContent().catch(function() { return ""; });
      console.log("Button", i, ":", txt.trim());
    }
    
    // Click the submit/continue button
    var submitBtn = page.locator("button").filter({ hasText: /continue|submit|send|reset/i }).first();
    if (await submitBtn.count() > 0) {
      console.log("Clicking submit...");
      await submitBtn.click();
      await page.waitForTimeout(5000);
      console.log("After submit URL:", page.url());
      
      var bodyText = await page.locator("body").textContent();
      console.log("Body:", bodyText.substring(0, 300));
    }
  } else {
    console.log("No email input found!");
    var bodyText = await page.locator("body").textContent();
    console.log("Body:", bodyText.substring(0, 500));
  }
  
  await page.waitForTimeout(3000);
  console.log("Final URL:", page.url());
  
  await browser.close();
})().catch(function(e) { console.error("Error:", e.message); process.exit(1); });
