"""한 파일짜리 index.html을 역할별 파일로 잘라요. 글자는 하나도 바꾸지 않아요.

    python3 tools/split.py 옛_index.html 넣을_폴더

옛 구조에서 작업한 브랜치(예: 그림 작업)를 새 구조로 옮길 때 써요. 방법은 README의 '옛 브랜치 합치기'에 있어요.
"""
import pathlib, re, sys

# (이 글자로 시작하는 줄부터, 이 파일로). 순서는 옛 파일 안의 순서와 같아요.
PARTS = [
    ("const $=i=>document", "js/base.js"),
    ("/* ===== 규칙:", "js/jobs.js"),
    ("/* ===== 숲의 모양", "js/world.js"),
    ("/* ===== 그림 도구", "js/art-tools.js"),
    ("/* 땅과 발판: 한 번만", "js/art-forest.js"),
    ("/* ===== 등장인물 그리기", "js/art-hero.js"),
    ("/* ===== 나, 연습 친구", "js/players.js"),
    ("/* ===== 멀티: 내 상태를", "js/net-state.js"),
    ("async function viaClaude()", "js/net-link.js"),
    ("/* ===== 싸움: 스킬", "js/skills.js"),
    ("/* 수련용 골렘: 언제", "js/foes.js"),
    ("/* 혼자일 때만 나오는", "js/bot.js"),
    ("/* ===== 빛가루와 꽃", "js/bits.js"),
    ("/* ===== 소리:", "js/sound.js"),
    ("/* ===== 골렘, 허수아비", "js/art-fight.js"),
    ("/* 타이틀에서는 중앙 등불이", "js/art-title.js"),
    ("/* ===== 화면 =====", "js/screen.js"),
    ("/* ===== 조작 =====", "js/controls.js"),
    ("/* ===== 매 순간", "js/main.js"),
    ("/* ===== 인트로 → 타이틀", "js/opening.js"),
    ("/* ===== 시작 화면", "js/start.js"),
]
OPTIONAL = {"js/art-title.js", "js/opening.js"}  # 인트로가 없던 옛 파일에는 없는 부분
CSS = ["css/base.css", "css/hud.css", "css/start.css", "css/title.css"]


def split(src):
    out = {}
    styles = re.findall(r"<style>\n(.*?)</style>\n", src, re.S)
    if len(styles) not in (3, 4):
        sys.exit(f"<style>이 {len(styles)}개예요. 3개나 4개여야 해요.")
    css = CSS[:len(styles)]
    out.update(zip(css, styles))
    head, rest = src.split("<script>\n{\n", 1)
    js, tail = rest.rsplit("}\n</script>\n", 1)
    at, parts = [], []
    for mark, name in PARTS:
        hits = [m.start() for m in re.finditer("^" + re.escape(mark), js, re.M)]
        if not hits and name in OPTIONAL:
            continue
        parts.append((mark, name))
        if len(hits) != 1:
            sys.exit(f"'{mark}' 줄이 {len(hits)}개예요. 한 개여야 자를 수 있어요.")
        at.append(hits[0])
    if at != sorted(at) or at[0] != 0:
        sys.exit("자를 줄의 순서가 옛 파일과 달라요.")
    for (mark, name), a, b in zip(parts, at, at[1:] + [len(js)]):
        out[name] = js[a:b]
    if "".join(out[n] for _, n in parts) != js:
        sys.exit("자른 것을 다시 붙였더니 원본과 달라요.")
    links = "".join(f'<link rel="stylesheet" href="{c}">\n' for c in css)
    head = re.sub(r"<style>\n.*?</style>\n", lambda m, n=iter([links] + [""] * 3): next(n), head, flags=re.S)
    tags = "".join(f'<script src="{n}"></script>\n' for _, n in parts)
    out["index.html"] = head + tags + tail
    return out


if __name__ == "__main__":
    src, dst = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"), pathlib.Path(sys.argv[2])
    for name, text in split(src).items():
        p = dst / name
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text, encoding="utf-8")
        print(f"{name:20} {len(text):6}자")
