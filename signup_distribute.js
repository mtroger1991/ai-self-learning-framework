var { chromium } = require("playwright");
(async () => {
  var browser = await chromium.launch({ channel: "chrome", headless: false });
  var ctx = await browser.newContext();
  var page = await ctx.newPage();

  page.on("response", function(res) {
    if (res.url().includes("api.distribute")) {
      console.log("API:", res.status(), res.url().replace(/code=[^&]*/g, "X").replace(/token=[^&]*/g, "T"));
    }
  });

  // Try signing up with the email - it should say account already exists
  console.log("Going to signup page...");
  await page.goto("https://dashboard.distribute.ai/auth/signup", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(3000);
  
  // Fill email
  var emailInput = page.locator("input[type='email'], input[placeholder*='email' i]").first();
  await emailInput.fill("mtroger1991@gmail.com");
  await page.waitForTimeout(500);
  
  // Fill password too
  var passInputs = await page.locator("input[type='password']").all();
  console.log("Password inputs:", passInputs.length);
  for (var i = 0; i < passInputs.length; i++) {
    await passInputs[i].fill("Distribute2026@");
    await page.waitForTimeout(200);
  }
  
  // Click Sign up
  var signupBtn = page.locator("button").filter({ hasText: /sign up|sign in/i }).first();
  var txt = await signupBtn.textContent().catch(function() { return ""; });
  console.log("Clicking:", txt.trim());
  await signupBtn.click();
  await page.waitForTimeout(5000);
  
  console.log("After signup URL:", page.url());
  var bodyText = await page.locator("body").textContent();
  console.log("Body:", bodyText.replace(/\s+/g, " ").substring(0, 400));
  
  // If it says account exists, try forgot password again with the new reset link
  // Or try to login now
  if (page.url().indexOf("login") >= 0 || bodyText.indexOf("exist") >= 0) {
    console.log("On login/signup page, trying login with new password...");
    var emailInput2 = page.locator("input[type='email']").first();
    await emailInput2.fill("mtroger1991@gmail.com").catch(function() {});
    await page.waitForTimeout(500);
    var continueBtn = page.locator("button").filter({ hasText: /continue/i }).first();
    await continueBtn.click().catch(function() {});
    await page.waitForTimeout(3000);
    
    var passInput2 = page.locator("input[type='password']").first();
    if (await passInput2.count() > 0) {
      await passInput2.fill("Distribute2026@");
      await page.waitForTimeout(500);
      var loginBtn2 = page.locator("button").filter({ hasText: /login/i }).first();
      await loginBtn2.click();
      await page.waitForTimeout(5000);
      console.log("Final URL:", page.url());
    }
  }
  
  console.log("Final URL:", page.url());
  await browser.close();
})().catch(function(e) { console.error("Error:", e.message); process.exit(1); });
