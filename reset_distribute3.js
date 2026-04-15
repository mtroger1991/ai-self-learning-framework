var { chromium } = require("playwright");
(async () => {
  var browser = await chromium.launch({ channel: "chrome", headless: false });
  var ctx = await browser.newContext();
  var page = await ctx.newPage();

  console.log("Navigating to password reset verify...");
  await page.goto("https://dashboard.distribute.ai/auth/forgot-password/verify?code=FK05NF", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(3000);
  console.log("URL:", page.url());
  
  var inputs = await page.locator("input").all();
  console.log("Found", inputs.length, "inputs");
  
  // Use type() to simulate real keyboard input - one char at a time
  var code = "FK05NF";
  for (var i = 0; i < Math.min(inputs.length, code.length); i++) {
    // Click on the input first to focus it
    await inputs[i].click();
    await page.waitForTimeout(100);
    // Type character using keyboard
    await page.keyboard.type(code[i]);
    await page.waitForTimeout(300);
    console.log("Typed:", code[i], "at input", i);
  }
  
  await page.waitForTimeout(2000);
  
  // Check what's in the inputs
  for (var i = 0; i < inputs.length; i++) {
    var val = await inputs[i].inputValue();
    console.log("Input", i, "value:", val);
  }
  
  // Check if Continue button is enabled
  var continueBtn = page.locator("button").filter({ hasText: "Continue" }).first();
  var isDisabled = await continueBtn.getAttribute("disabled");
  console.log("Continue button disabled:", isDisabled);
  
  // Try clicking Continue
  console.log("Clicking Continue...");
  await continueBtn.click({ force: true });
  await page.waitForTimeout(5000);
  
  console.log("After Continue URL:", page.url());
  
  // Check body text
  var bodyText = await page.locator("body").textContent();
  console.log("Body preview:", bodyText.substring(0, 300));
  
  // Check for password inputs
  var passInputs = await page.locator("input[type='password']").all();
  console.log("Password inputs:", passInputs.length);
  
  if (passInputs.length > 0) {
    console.log("SUCCESS - on password set page!");
    for (var i = 0; i < passInputs.length; i++) {
      await passInputs[i].fill("Distribute2026@");
      await page.waitForTimeout(300);
    }
    var submitBtn = page.locator("button[type='submit']").first();
    if (await submitBtn.count() > 0) {
      console.log("Submitting new password...");
      await submitBtn.click();
      await page.waitForTimeout(5000);
    }
  }
  
  console.log("Final URL:", page.url());
  
  await browser.close();
})().catch(function(e) { console.error("Error:", e.message); process.exit(1); });
