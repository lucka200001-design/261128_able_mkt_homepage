// Read-only probe: which Karrot ad accounts can the signed-in browser open?
const d1 = await openTab("https://business.daangn.com/profile/login");
console.log("url", d1.url());
const sd1 = await snapshot(d1);
console.log(sd1.tree);
await closeTab(d1);
