// Read-only probe: is the browser signed in to the Karrot ads manager, and what does it load?
const d1 = await openTab("https://ads-pro.business.daangn.com/display-home");
await d1.waitForTimeout(9000);
console.log("url", d1.url());
console.log("title", await d1.title());
const info = await d1.evaluate(() => ({
  text: document.body.innerText.slice(0, 1500),
  perf: performance.getEntriesByType("resource").map((e) => e.name).filter((n) => !/\.(js|css|png|svg|woff2?|jpg|ico)(\?|$)/.test(n)).slice(0, 80)
}));
console.log(JSON.stringify(info, null, 1));
await closeTab(d1);
