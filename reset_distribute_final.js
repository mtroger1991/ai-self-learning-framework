var { chromium } = require("playwright");
(async () => {
  var browser = await chromium.launch({ channel: "chrome", headless: false });
  var ctx = await browser.newContext();
  var page = await ctx.newPage();

  page.on("response", function(res) {
    if (res.url().includes("api.distribute")) {
      console.log("API Response:", res.status(), res.url().replace(/code=[^&]*/g, "X").replace(/token=[^&]*/g, "T"));
    }
  });

  // Step 1: Navigate to reset verify with new code
  console.log("Step 1: Navigating to reset page with code LJZDFX...");
  await page.goto("https://dashboard.distribute.ai/auth/forgot-password/verify?code=LJZDFX", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(3000);
  console.log("URL:", page.url());
  
  var inputs = await page.locator("input").all();
  console.log("Inputs found:", inputs.length);
  
  // Step 2: Type 6-digit code character by character
  var code = "LJZDFX";
  for (var i = 0; i < Math.min(inputs.length, code.length); i++) {
    await inputs[i].click();
    await page.waitForTimeout(100);
    await page.keyboard.type(code[i]);
    await page.waitForTimeout(200);
    var val = await inputs[i].inputValue();
    console.log("Input", i, "=", val);
  }
  
  await page.waitForTimeout(1000);
  
  // Step 3: Click Continue
  var continueBtn = page.locator("button").filter({ hasText: /continue/i }).first();
  console.log("Clicking Continue...");
  await continueBtn.click({ force: true });
  await page.waitForTimeout(5000);
  
  console.log("After Continue URL:", page.url());
  
  var bodyText = await page.locator("body").textContent();
  console.log("Body:", bodyText.replace(/\s+/g, " ").substring(0, 300));
  
  // Step 4: If on password set page, fill both password fields
  var passInputs = await page.locator("input[type='password']").all();
  console.log("Password inputs found:", passInputs.length);
  
  if (passInputs.length >= 1) {
    console.log("SUCCESS! On password set page. Filling new password...");
    for (var i = 0; i < passInputs.length; i++) {
      await passInputs[i].fill("Distribute2026@");
      await page.waitForTimeout(300);
    }
    
    // Click submit
    var submitBtn = page.locator("button[type='submit']").first();
    if (await submitBtn.count() > 0) {
      console.log("Submitting new password...");
      await submitBtn.click();
      await page.waitForTimeout(5000);
    } else {
      // Try any button with submit-like text
      var anyBtn = page.locator("button").last();
      if (await anyBtn.count() > 0) {
        await anyBtn.click();
        await page.waitForTimeout(5000);
      }
    }
  }
  
  console.log("Final URL:", page.url());
  
  // Save cookies if we made it to dashboard
  if (page.url().indexOf("login") < 0) {
    console.log("SUCCESS - not on login page!");
    var cookies = await ctx.cookies();
    console.log("Cookies saved:", cookies.length);
    for (var c = 0; c < cookies.length; c++) {
      if (cookies[c].name.indexOf("dist") >= 0 || cookies[c].name.indexOf("auth") >= 0) {
        console.log("  Key cookie:", cookies[c].name, "=", cookies[c].value.substring(0, 50));
      }
    }
  }
  
  await browser.close();
})().catch(function(e) { console.error("Error:", e.message); process.exit(1); });
