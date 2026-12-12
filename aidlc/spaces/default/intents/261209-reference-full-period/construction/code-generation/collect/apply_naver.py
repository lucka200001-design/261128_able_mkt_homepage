"""Apply the collected Naver figures to the 41 Naver cards in index.html.

Usage: python apply_naver.py <naver-raw.txt> <index.html> <collected-table.md> [--write]
Without --write it only reports what would change.
"""
import json
import re
import sys
from decimal import Decimal, ROUND_HALF_UP

raw_path, html_path, table_path = sys.argv[1], sys.argv[2], sys.argv[3]
write = "--write" in sys.argv

accounts = []
with open(raw_path, encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if line.startswith("{"):
            accounts.append(json.loads(line))
if len(accounts) != 41:
    sys.exit(f"expected 41 accounts, got {len(accounts)}")
for a in accounts:
    if a.get("rep") != 200 or a.get("camp") != 200 or "err" in a:
        sys.exit(f"account {a['no']} was not read cleanly")

TYPE_NAMES = [
    ("파워링크", ["NCC_WEB_SITE"]),
    ("쇼핑검색", ["NCC_SHOPPING"]),
    ("플레이스", ["NCC_PLACE"]),
    ("브랜드검색", ["NCC_BRAND_SEARCH"]),
    ("파워컨텐츠", ["NCC_POWER_CONTENTS"]),
    ("ADVoost 쇼핑", ["GFA_PMAX", "GFA_PMAX/OFFSITE_CAMPAIGN"]),
]
ORDER = [n for n, _ in TYPE_NAMES] + ["성과형 디스플레이"]


def half_up(value, places="1"):
    return Decimal(str(value)).quantize(Decimal(places), rounding=ROUND_HALF_UP)


def num(value):
    return f"{int(half_up(value)):,}"


def day(d):
    return d.replace("-", ".")


def period(first, last):
    if first[:4] == last[:4]:
        return f"{day(first)} – {day(last)[5:]} 운영"
    return f"{day(first)} – {day(last)} 운영"


def type_names(types):
    names = set()
    for key, imp in types.items():
        if imp <= 0:
            continue
        for name, keys in TYPE_NAMES:
            if key in keys:
                names.add(name)
                break
        else:
            if key.startswith("GFA_"):
                names.add("성과형 디스플레이")
            else:
                sys.exit(f"unknown campaign type {key}")
    return names


def sub_line(vals):
    imp, clk, cost, conv, cv = vals
    ctr = half_up(Decimal(clk) * 100 / Decimal(imp), "0.01")
    parts = [f"노출 {num(imp)}회", f"클릭률 {ctr}%", f"총비용 {num(cost)}원"]
    if half_up(conv) >= 1:
        parts.append(f"전환 {num(conv)}건")
    if half_up(cv) >= 1:
        parts.append(f"전환매출액 {num(cv)}원")
    return " · ".join(parts)


with open(html_path, encoding="utf-8", newline="") as f:
    html = f.read()
eol = "\r\n" if "\r\n" in html else "\n"

card_re = re.compile(
    r'( *)<li class="result-card" data-media="naver" data-industry="([a-z]+)">(.*?)</li>',
    re.S,
)
cards = list(card_re.finditer(html))
if len(cards) != 41:
    sys.exit(f"expected 41 Naver cards, got {len(cards)}")

rows = []
problems = []
out = []
pos = 0
for a, m in zip(accounts, cards):
    indent, industry, body = m.group(1), m.group(2), m.group(3)
    name = re.search(r"<h3>(.*?)</h3>", body).group(1)
    old_tag = re.search(r'<p class="result-tag">(.*?)</p>', body).group(1)
    old_key = re.search(r'<strong class="result-key">(.*?)</strong>', body)
    old_sub = re.search(r'<p class="result-sub">(.*?)</p>', body).group(1)
    t, u = a["t"], a["u"]
    inner = indent + "  "

    # The card on the page must be the 2025-12-01..2026-12-03 slice of this account.
    if u[0] > 0:
        expect_key = f"클릭 {num(u[1])}회"
        if old_key is None or old_key.group(1) != expect_key or old_sub != sub_line(u):
            problems.append(f"{a['no']} {name}: page shows '{old_key.group(1) if old_key else None} / {old_sub}', sub-range gives '{expect_key} / {sub_line(u)}'")
        check = "같음"
    else:
        if old_key is not None:
            problems.append(f"{a['no']} {name}: page has figures but the sub-range has none")
        check = "같음(실적 없음)"

    lines = []
    if t[0] > 0:
        names = type_names(a["types"])
        if old_tag != "네이버 광고":
            names |= set(old_tag.split(" · "))
        unknown = names - set(ORDER)
        if unknown:
            sys.exit(f"unknown tag names {unknown} on {name}")
        tag = " · ".join(n for n in ORDER if n in names)
        per = period(a["first"], a["last"])
        lines.append(f'{inner}<p class="result-tag">{tag}</p>')
        lines.append(f"{inner}<h3>{name}</h3>")
        lines.append(f'{inner}<strong class="result-key">클릭 {num(t[1])}회</strong>')
        lines.append(f'{inner}<p class="result-sub">{sub_line(t)}</p>')
        lines.append(f'{inner}<p class="result-period">{per}</p>')
        rows.append([name, a["first"], a["last"], "예" if a["first"] == "2024-12-08" else "", tag, num(t[0]), num(t[1]), str(half_up(Decimal(t[1]) * 100 / Decimal(t[0]), "0.01")) + "%", num(t[2]), num(t[3]), num(t[4]), check, "예" if (t[0], t[1]) != (u[0], u[1]) else ""])
    else:
        tag = old_tag
        lines.append(f'{inner}<p class="result-tag">{tag}</p>')
        lines.append(f"{inner}<h3>{name}</h3>")
        lines.append(f'{inner}<p class="result-sub">{old_sub}</p>')
        rows.append([name, "-", "-", "", tag, "0", "0", "-", "0", "0", "0", check, ""])

    block = f'{indent}<li class="result-card" data-media="naver" data-industry="{industry}">{eol}' + eol.join(lines) + f"{eol}{indent}</li>"
    out.append(html[pos:m.start()])
    out.append(block)
    pos = m.end()
out.append(html[pos:])
new_html = "".join(out)

tot = [sum(a["t"][i] for a in accounts) for i in range(5)]
sub = [sum(a["u"][i] for a in accounts) for i in range(5)]
table = ["| # | 카드 이름 | 첫 날 | 마지막 날 | 보관 한도에서 시작 | 광고 유형 | 노출수 | 클릭수 | 클릭률 | 총비용(원) | 전환수 | 전환매출액(원) | 2025.12.01 이후 구간 대조 | 수치가 늘었는가 |", "|---|---|---|---|---|---|---|---|---|---|---|---|---|---|"]
for i, r in enumerate(rows, 1):
    table.append("| " + " | ".join([str(i)] + r) + " |")
table.append("")
table.append(f"합계(41개 계정, 계정별 반올림 전): 노출 {num(tot[0])} / 클릭 {num(tot[1])} / 총비용 {num(tot[2])}원 / 전환 {num(tot[3])} / 전환매출액 {num(tot[4])}원")
table.append("")
table.append(f"2025.12.01 – 2026.12.03 구간 합계: 노출 {num(sub[0])} / 클릭 {num(sub[1])} / 총비용 {num(sub[2])}원 / 전환 {num(sub[3])} / 전환매출액 {num(sub[4])}원")
with open(table_path, "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(table) + "\n")

print(f"cards: {len(cards)}, changed figures: {sum(1 for r in rows if r[-1])}, cut at limit: {sum(1 for r in rows if r[3])}")
print(f"problems: {len(problems)}")
for p in problems:
    print("  " + p)
if problems:
    sys.exit(1)
if write:
    with open(html_path, "w", encoding="utf-8", newline="") as f:
        f.write(new_html)
    print("index.html written")
else:
    print("dry run: index.html not written")
