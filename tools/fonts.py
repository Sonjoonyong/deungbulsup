"""게임에 나오는 글자만 담은 작은 글꼴을 만들어요. 새 글자가 든 문구를 넣은 뒤에 다시 돌려요.

    pip install fonttools brotli
    python3 tools/fonts.py

fonts/sans.woff2, fonts/batang.woff2, css/font.css를 새로 써요.
빠진 글자가 있어도 구글 글꼴에서 그 글자만 따로 받아 오므로 깨지지 않아요.
글꼴: IBM Plex Sans KR, Gowun Batang (SIL Open Font License 1.1, fonts/OFL.txt)
줄인 글꼴에는 Plex라는 이름을 쓸 수 없어서 Forest Sans라고 불러요.
"""
import pathlib, re, subprocess, sys, tempfile, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = "https://raw.githubusercontent.com/google/fonts/main/ofl/"
FONTS = [("Forest Sans", 400, "sans", "ibmplexsanskr/IBMPlexSansKR-Regular.ttf"),
         ("Gowun Batang", 700, "batang", "gowunbatang/GowunBatang-Bold.ttf")]


def strip(js):  # 설명글에만 나오는 글자는 빼요
    js = re.sub(r"/\*.*?\*/", "", js, flags=re.S)
    return re.sub(r"(^|[\s;{}])//.*", r"\1", js)


def ranges(cs):
    out, cs = [], sorted(cs)
    a = b = cs[0]
    for c in cs[1:] + [None]:
        if c is not None and c == b + 1:
            b = c
            continue
        out.append(f"U+{a:X}" if a == b else f"U+{a:X}-{b:X}")
        a = b = c
    return ",".join(out)


def main():
    from fontTools.ttLib import TTFont
    text = (ROOT / "index.html").read_text() + "".join(strip(p.read_text()) for p in sorted((ROOT / "js").glob("*.js")))
    text += "".join(p.read_text() for p in sorted((ROOT / "css").glob("*.css")) if p.name != "font.css")
    want = {ord(c) for c in text if ord(c) >= 32} | set(range(32, 127))
    (ROOT / "fonts").mkdir(exist_ok=True)
    css = ["/* tools/fonts.py가 만든 파일이에요. 게임에 나오는 글자만 담은 글꼴 */"]
    with tempfile.TemporaryDirectory() as tmp:
        for family, weight, name, path in FONTS:
            src = pathlib.Path(tmp) / f"{name}.ttf"
            src.write_bytes(urllib.request.urlopen(SRC + path).read())
            have = want & set(TTFont(src).getBestCmap())
            out = ROOT / "fonts" / f"{name}.woff2"
            subprocess.run([sys.executable, "-m", "fontTools.subset", str(src), "--unicodes=" + ",".join(f"{c:X}" for c in have),
                            "--flavor=woff2", "--layout-features=", "--name-IDs=0,13,14", "--no-hinting", f"--output-file={out}"], check=True)
            css.append(f'@font-face{{font-family:"{family}";font-weight:{weight};font-display:swap;'
                       f'src:url(../fonts/{name}.woff2) format("woff2");unicode-range:{ranges(have)}}}')
            print(name, len(have), "글자", out.stat().st_size // 1024, "KB")
    lic = [urllib.request.urlopen(SRC + d + "/OFL.txt").read().decode() for d in ("ibmplexsanskr", "gowunbatang")]
    (ROOT / "fonts/OFL.txt").write_text("\n".join(l.splitlines()[0] for l in lic) + "\n" + "\n".join(lic[1].splitlines()[1:]))
    (ROOT / "css/font.css").write_text("\n".join(css) + "\n")


if __name__ == "__main__":
    main()
