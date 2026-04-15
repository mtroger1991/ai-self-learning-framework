var { chromium } = require("playwright");
(async () => {
  var browser = await chromium.launch({ channel: "chrome", headless: false });
  var ctx = await browser.newContext();
  var page = await ctx.newPage();

  // Intercept ALL requests and responses
  page.on("request", function(req) {
    if (req.url().includes("api.distribute") || req.url().includes("dashboard.distribute")) {
      console.log(">>> REQ:", req.method(), req.url().replace(/code=[^&]*/g, "X").replace(/token=[^&]*/g, "T"));
      var headers = req.headers();
      if (headers['content-type']) console.log("    Content-Type:", headers['content-type']);
      if (req.postData()) console.log("    Body:", req.postData().substring(0, 200));
    }
  });
  
  page.on("response", function(res) {
    if (res.url().includes("api.distribute") || res.url().includes("dashboard.distribute")) {
      console.log("<<< RES:", res.status(), res.url().replace(/code=[^&]*/g, "X"));
      res.text().then(function(body) {
        if (body) console.log("    Body:", body.substring(0, 300));
      }).catch(function() {});
    }
  });

  console.log("Going to login page...");
  await page.goto("https://dashboard.distribute.ai/auth/login", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(3000);
  
  // Fill email
  await page.locator("input").first().fill("mtroger1991@gmail.com");
  await page.waitForTimeout(500);
  
  // Click Continue
  await page.locator("button").filter({ hasText: /login|continue/i }).first().click();
  await page.waitForTimeout(3000);
  
  console.log("Now on:", page.url());
  
  // Fill password
  var passInput = page.locator("input[type='password']").first();
  if (await passInput.count() > 0) {
    await passInput.fill("Distribute2026@");
    await page.waitForTimeout(500);
    
    // Click Login
    var btn = page.locator("button").last();
    await btn.click();
    await page.waitForTimeout(5000);
    
    console.log("Final URL:", page.url());
  }
  
  await page.waitForTimeout(3000);
  console.log("Final:", page.url());
  
  await browser.close();
})().catch(function(e) { console.error("Error:", e.message); process.exit(1); });
