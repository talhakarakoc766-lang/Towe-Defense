"""Read-only: check the proposed story waves against the design's economy."""
from itertools import combinations
from pathlib import Path
import re
import sys


def check(body):
    rows = [[c.strip() for c in line.strip().strip("|").split("|")]
            for line in body.splitlines() if line.strip().startswith("|")]
    towers = {r[0]: int(r[1]) for r in rows if len(r) == 4 and r[0] in ("Okçu", "Büyücü", "Topçu", "Kışla") and r[1].isdigit() and r[2].isdigit()}
    bounty = {r[0]: int(r[6]) for r in rows if len(r) == 8 and r[6].isdigit() and int(r[6]) > 0}
    waves = [r for r in rows if len(r) == 9 and r[0].isdigit()]
    start = re.search(r"Başlangıçta\s+\d+\s+kale canı ve\s+(\d+)\s+altın", body)
    if not start or len(towers) != 4 or len(bounty) != 5 or len(waves) != 10:
        raise ValueError("Başlangıç bütçesi veya 4 kule / 5 normal düşman / 10 dalga tablosu eksik.")
    header = next((r for r in rows if len(r) == 9 and r[0] == "Dalga"), [])
    if len(header) != 9 or set(header[2:7]) != set(bounty):
        raise ValueError("Dalga sütunları düşman ödülleriyle eşleşmiyor.")
    initial = gold = int(start[1])
    errors, total = [], 0
    for n, r in enumerate(waves, 1):
        counts = list(map(int, r[2:7]))
        earned = sum(x * bounty[k] for x, k in zip(counts, header[2:7]))
        total += sum(counts)
        gold += earned
        minutes, seconds = divmod((n - 1) * 70, 60)
        if (min(counts) < 0 or r[:2] != [str(n), f"{minutes}:{seconds:02d}"]
                or [earned, gold] != list(map(int, r[7:]))):
            errors.append(f"Dalga {n}: beklenen zaman {minutes}:{seconds:02d}, gelir {earned}, toplam {gold}.")
    if (total, gold - initial) != (257, 1219):
        errors.append(f"Normal düşman = {total}, gelir = {gold-initial}; temel değer 257 ve 1219.")
    pairs = list(combinations(towers, 2))
    for a, b in pairs:
        if towers[a] + towers[b] > initial:
            errors.append(f"Açılış bütçesi yetersiz: {a} + {b}")
    if errors:
        raise ValueError("\n".join(errors))
    return f"{len(waves)} dalga | {total} normal düşman | {gold-initial} gelir | {gold} toplam | {len(pairs)} farklı kule ikilisi"


if __name__ == "__main__":
    try:
        target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[4] / "docs/01-oyun-tasarimi.md"
        print(check(target.read_text(encoding="utf-8")))
    except (OSError, ValueError) as err:
        sys.exit(str(err))
