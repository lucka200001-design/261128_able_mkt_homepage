// Read-only probe: which date ranges does the Naver ads dashboard report accept?
const p1 = await openTab("https://ads.naver.com");
console.log("url", p1.url());
const probe = await p1.evaluate(async () => {
  const x = decodeURIComponent((document.cookie.match(/XSRF-TOKEN=([^;]+)/) || [])[1] || "");
  const H = { "Accept": "application/json, text/plain, */*", "Content-Type": "application/json", "X-XSRF-TOKEN": x };
  const out = { xsrf: !!x };
  const ranges = [["2010-01-01", "2026-12-03"], ["2018-01-01", "2026-12-03"], ["2022-01-01", "2026-12-03"], ["2024-01-01", "2026-12-03"], ["2024-12-01", "2026-12-03"], ["2025-06-01", "2026-12-03"]];
  for (const no of [2354587, 1873913]) {
    for (const [s, e] of ranges) {
      try {
        const r = await fetch(`/apis/dashboard/v1/adAccounts/${no}/reports/search`, { method: "POST", headers: H, body: JSON.stringify({ startDate: s, endDate: e }) });
        if (!r.ok) { out[no + " " + s] = r.status + " " + (await r.text()).slice(0, 300); continue; }
        const j = await r.json();
        const days = j.results || [];
        let first = null, last = null, imp = 0, clk = 0;
        for (const d of days) { const m = d.metrics; imp += m.impressions; clk += m.clicks; if (m.impressions > 0 || m.grossCostMicros > 0) { if (!first) first = d.segments.day; last = d.segments.day; } }
        out[no + " " + s] = { n: days.length, d0: days[0] && days[0].segments.day, dn: days.length && days[days.length - 1].segments.day, first, last, imp, clk };
      } catch (err) { out[no + " " + s] = "ERR " + String(err); }
    }
  }
  return out;
});
console.log(JSON.stringify(probe, null, 1));
await closeTab(p1);
