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

  // Go to reset password page directly (since we know code LJZDFX worked)
  console.log("Going to reset-password page...");
  await page.goto("https://dashboard.distribute.ai/auth/reset-password", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(3000);
  console.log("URL:", page.url());
  
  var bodyText = await page.locator("body").textContent();
  console.log("Body:", bodyText.replace(/\s+/g, " ").substring(0, 400));
  
  var inputs = await page.locator("input").all();
  console.log("Total inputs:", inputs.length);
  
  var passInputs = await page.locator("input[type='password']").all();
  console.log("Password inputs:", passInputs.length);
  
  if (passInputs.length >= 2) {
    console.log("Filling password and confirm...");
    await passInputs[0].fill("Distribute2026@");
    await page.waitForTimeout(300);
    await passInputs[1].fill("Distribute2026@");
    await page.waitForTimeout(300);
    console.log("Password filled");
    
    // Check button text
    var buttons = await page.locator("button").all();
    for (var i = 0; i < buttons.length; i++) {
      var txt = await buttons[i].textContent().catch(function() { return ""; });
      console.log("Button", i, ":", txt.trim());
    }
    
    // Click the main action button (usually last or submit)
    var submitBtn = page.locator("button").last();
    console.log("Clicking last button...");
    await submitBtn.click({ force: true });
    await page.waitForTimeout(5000);
    
    console.log("After submit URL:", page.url());
    
    if (page.url().indexOf("login") >= 0) {
      console.log("SUCCESS! Redirected to login.");
    } else if (page.url().indexOf("dashboard") >= 0) {
      console.log("SUCCESS! Redirected to dashboard!");
    }
  }
  
  await page.waitForTimeout(3000);
  console.log("Final URL:", page.url());
  
  await browser.close();
})().catch(function(e) { console.error("Error:", e.message); process.exit(1); });
