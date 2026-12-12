// Read-only: daily dashboard figures per Naver ad account, summed for the whole retained range.
const p2 = await openTab("https://ads.naver.com");
const res2 = await p2.evaluate(async () => {
  const ids = [2400182, 2484900, 2258651, 531824, 2571822, 2470789, 247591, 259878, 935283, 778187, 1162125, 812183, 1967058, 2354587, 884369, 889955, 395155, 638402, 2524878, 981848, 890412, 2012535, 514240, 396194, 2504511, 1931090, 2382328, 2607969, 2576859, 60964, 2332814, 1873913, 1620141, 2023536, 2607968, 2604452, 2623180, 1837781, 1837780, 2515820, 2531872];
  const S = "2023-01-01", E = "2026-12-03", SUB = "2025-12-01";
  const x = decodeURIComponent((document.cookie.match(/XSRF-TOKEN=([^;]+)/) || [])[1] || "");
  const H = { "Accept": "application/json, text/plain, */*", "Content-Type": "application/json", "X-XSRF-TOKEN": x };
  const one = async (no) => {
    const o = { no };
    try {
      const a = await fetch(`/apis/ad-account/v2/adAccounts/${no}`, { headers: H });
      if (a.ok) { const j = await a.json(); o.name = j.adAccount && j.adAccount.name; o.company = j.business && j.business.companyName; } else { o.acct = a.status; }
      const r = await fetch(`/apis/dashboard/v1/adAccounts/${no}/reports/search`, { method: "POST", headers: H, body: JSON.stringify({ startDate: S, endDate: E }) });
      o.rep = r.status;
      if (r.ok) {
        const days = (await r.json()).results || [];
        const t = { imp: 0, clk: 0, cost: 0, conv: 0, cv: 0 };
        const u = { imp: 0, clk: 0, cost: 0, conv: 0, cv: 0 };
        let first = null, last = null;
        for (const d of days) {
          const m = d.metrics, day = d.segments.day;
          t.imp += m.impressions; t.clk += m.clicks; t.cost += m.grossCostMicros; t.conv += m.conversions; t.cv += m.conversionsValueMicros;
          if (day >= SUB) { u.imp += m.impressions; u.clk += m.clicks; u.cost += m.grossCostMicros; u.conv += m.conversions; u.cv += m.conversionsValueMicros; }
          if (m.impressions > 0 || m.grossCostMicros > 0) { if (!first) first = day; last = day; }
        }
        o.n = days.length; o.d0 = days[0] && days[0].segments.day; o.dn = days.length && days[days.length - 1].segments.day;
        o.first = first; o.last = last;
        o.t = [t.imp, t.clk, t.cost / 1e6, t.conv, t.cv / 1e6];
        o.u = [u.imp, u.clk, u.cost / 1e6, u.conv, u.cv / 1e6];
      }
      const c = await fetch(`/apis/dashboard/v1/adAccounts/${no}/campaigns/search`, { method: "POST", headers: H, body: JSON.stringify({ startDate: S, endDate: E, pageNumber: 1, pageSize: 1000 }) });
      o.camp = c.status;
      if (c.ok) {
        const j = await c.json();
        const types = {};
        let ci = 0, cc = 0;
        for (const k of (j.results || [])) {
          const key = k.campaign.type + (k.campaign.subType ? "/" + k.campaign.subType : "");
          types[key] = (types[key] || 0) + k.metrics.impressions;
          ci += k.metrics.impressions; cc += k.metrics.clicks;
        }
        o.types = types; o.ncamp = (j.results || []).length; o.total = j.totalCount; o.ct = [ci, cc];
      } else { o.campErr = (await c.text()).slice(0, 200); }
    } catch (err) { o.err = String(err); }
    return o;
  };
  const out = [];
  for (let i = 0; i < ids.length; i += 6) {
    out.push(...await Promise.all(ids.slice(i, i + 6).map(one)));
  }
  return out;
});
for (const o of res2) console.log(JSON.stringify(o));
await closeTab(p2);
