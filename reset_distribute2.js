var { chromium } = require("playwright");
(async () => {
  var browser = await chromium.launch({ channel: "chrome", headless: false });
  var ctx = await browser.newContext();
  var page = await ctx.newPage();

  // Navigate to password reset verify with code FK05NF
  console.log("Navigating to password reset verify...");
  await page.goto("https://dashboard.distribute.ai/auth/forgot-password/verify?code=FK05NF", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(3000);
  console.log("URL:", page.url());
  
  var inputs = await page.locator("input").all();
  console.log("Found", inputs.length, "inputs");
  
  // Fill each input with one character of the code
  var code = "FK05NF";  // 6-character code from email
  for (var i = 0; i < Math.min(inputs.length, code.length); i++) {
    await inputs[i].fill(code[i]);
    await page.waitForTimeout(200);
    console.log("Filled input", i, "with:", code[i]);
  }
  
  await page.waitForTimeout(1000);
  
  // Click Continue
  var buttons = await page.locator("button").all();
  for (var i = 0; i < buttons.length; i++) {
    var txt = await buttons[i].textContent().catch(function() { return ""; });
    console.log("Button", i, ":", txt.trim());
  }
  
  // Find Continue button
  var continueBtn = page.locator("button").filter({ hasText: "Continue" }).first();
  if (await continueBtn.count() > 0) {
    console.log("Clicking Continue...");
    await continueBtn.click();
    await page.waitForTimeout(5000);
  }
  
  console.log("After Continue URL:", page.url());
  
  // Check what page we're on now - should be new password form
  var bodyText = await page.locator("body").textContent();
  console.log("Body:", bodyText.substring(0, 400));
  
  // If we're on password set page, fill it
  if (bodyText.indexOf("password") >= 0 || bodyText.indexOf("New password") >= 0) {
    console.log("On password set page!");
    var passInputs = await page.locator("input[type='password']").all();
    console.log("Password inputs:", passInputs.length);
    for (var i = 0; i < passInputs.length; i++) {
      await passInputs[i].fill("Distribute2026@");
      console.log("Filled password input", i);
      await page.waitForTimeout(300);
    }
    // Find submit button
    var submitBtn = page.locator("button[type='submit']").first();
    if (await submitBtn.count() > 0) {
      await submitBtn.click();
      await page.waitForTimeout(5000);
      console.log("After submit URL:", page.url());
    }
  }
  
  console.log("Final URL:", page.url());
  
  await browser.close();
})().catch(function(e) { console.error("Error:", e.message); process.exit(1); });
