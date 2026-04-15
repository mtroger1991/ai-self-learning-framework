var { chromium } = require("playwright");
(async () => {
  var browser = await chromium.launch({ channel: "chrome", headless: false });
  var ctx = await browser.newContext();
  var page = await ctx.newPage();

  page.on("response", function(res) {
    if (res.url().includes("distribute")) {
      console.log("Response:", res.status(), res.url().replace(/token=|code=[^&]*/g, "X"));
    }
  });
  page.on("framenavigated", function() {
    console.log("Nav:", page.url().replace(/token=|code=[^&]*/g, "X"));
  });

  // Navigate to password reset verify page
  console.log("Navigating to password reset link...");
  await page.goto("https://dashboard.distribute.ai/auth/forgot-password/verify?code=FK05NF", { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(3000);
  console.log("URL:", page.url());
  
  // Take a snapshot
  var snap = await page.locator("body").textContent();
  console.log("Body text:", snap.substring(0, 500));
  
  var buttons = await page.locator("button").all();
  console.log("Buttons:", buttons.length);
  for (var i = 0; i < buttons.length; i++) {
    var txt = await buttons[i].textContent().catch(function() { return ""; });
    console.log("  Button", i, ":", txt.trim());
  }
  
  var inputs = await page.locator("input").all();
  console.log("Inputs:", inputs.length);
  for (var i = 0; i < inputs.length; i++) {
    var type = await inputs[i].getAttribute("type").catch(function() { return ""; });
    var placeholder = await inputs[i].getAttribute("placeholder").catch(function() { return ""; });
    console.log("  Input", i, "type:", type, "placeholder:", placeholder);
  }

  // Try filling new password
  if (inputs.length > 0) {
    console.log("Filling password fields...");
    for (var i = 0; i < inputs.length; i++) {
      var type = await inputs[i].getAttribute("type").catch(function() { return ""; });
      if (type === "password" || type === "text") {
        await inputs[i].fill("Distribute2026@");
        console.log("Filled input", i, "with new password");
      }
    }
  }
  
  // Click submit
  if (buttons.length > 0) {
    var lastBtn = buttons[buttons.length - 1];
    console.log("Clicking last button:", await lastBtn.textContent().catch(function() { return ""; }));
    await lastBtn.click();
    await page.waitForTimeout(5000);
    console.log("After submit URL:", page.url());
  }
  
  // Check if redirected to dashboard or login
  if (page.url().indexOf("dashboard") >= 0 && page.url().indexOf("login") < 0) {
    console.log("SUCCESS! On dashboard:", page.url());
  } else {
    console.log("On:", page.url());
  }
  
  await page.waitForTimeout(3000);
  console.log("Final URL:", page.url());
  
  await browser.close();
})().catch(function(e) { console.error("Error:", e.message); process.exit(1); });
