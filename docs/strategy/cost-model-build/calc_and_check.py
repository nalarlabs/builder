"""Calculate every formula in the cost model with the `formulas` engine,
report error values, and write the results into the file as cached values
(so previews and readers that do not recalculate still show numbers).

Run:  python calc_and_check.py <in.xlsx> <out.xlsx> [Sheet!A1=value ...]
Overrides (optional) change input cells before calculating, to test that totals move.
"""
import sys, re, zipfile, shutil, os, tempfile, math
import formulas
import openpyxl
from lxml import etree

src, out = sys.argv[1], sys.argv[2]
overrides = sys.argv[3:]

work = src
if overrides:
    wb = openpyxl.load_workbook(src)
    for o in overrides:
        ref, val = o.split("=", 1)
        sh, cell = ref.split("!")
        wb[sh][cell].value = float(val)
    work = tempfile.mktemp(suffix=".xlsx")
    wb.save(work)

model = formulas.ExcelModel().loads(work).finish()
sol = model.calculate()
base = os.path.basename(work).upper()

vals = {}
for k, v in sol.items():
    m = re.match(r"'\[(.+?)\](.+?)'!([A-Z]+\d+)(?::([A-Z]+\d+))?$", k)
    if not m or m.group(4):
        continue
    sheet, cell = m.group(2), m.group(3)
    try:
        x = v.value[0][0]
    except Exception:
        x = v
    vals[(sheet, cell)] = x

wbf = openpyxl.load_workbook(work)
errs, nform = [], 0
name_map = {ws.title.upper(): ws.title for ws in wbf.worksheets}
for ws in wbf.worksheets:
    for row in ws.iter_rows():
        for c in row:
            if isinstance(c.value, str) and c.value.startswith("="):
                nform += 1
                x = vals.get((ws.title.upper(), c.coordinate))
                s = str(x)
                if x is None or s.startswith("#") or "Error" in type(x).__name__ or (isinstance(x, float) and math.isnan(x)):
                    errs.append((ws.title, c.coordinate, s, c.value[:80]))
print(f"formulas: {nform}, errors or empty: {len(errs)}")
for e in errs[:40]:
    print("  ", e)

# ---- write cached values into the sheet XML
def norm(x):
    try:
        import numpy as np
        if isinstance(x, (np.floating, np.integer)):
            return float(x)
        if isinstance(x, np.bool_):
            return bool(x)
    except Exception:
        pass
    return x

shutil.copy(work, out)
z = zipfile.ZipFile(work)
ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
      "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships"}
wbx = etree.fromstring(z.read("xl/workbook.xml"))
rels = etree.fromstring(z.read("xl/_rels/workbook.xml.rels"))
rid2t = {r.get("Id"): r.get("Target") for r in rels}
sheetfiles = {}
for s in wbx.find("m:sheets", ns):
    t = rid2t[s.get("{%s}id" % ns["r"])]
    sheetfiles["xl/" + t.lstrip("/").replace("xl/", "")] = s.get("name")
tmp = out + ".tmp"
zo = zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED)
for item in z.infolist():
    data = z.read(item.filename)
    if item.filename in sheetfiles:
        sname = sheetfiles[item.filename].upper()
        root = etree.fromstring(data)
        for c in root.iter("{%s}c" % ns["m"]):
            f = c.find("m:f", ns)
            if f is None:
                continue
            x = norm(vals.get((sname, c.get("r"))))
            for v in c.findall("m:v", ns):
                c.remove(v)
            if x is None:
                continue
            v = etree.SubElement(c, "{%s}v" % ns["m"])
            if isinstance(x, bool):
                c.set("t", "b"); v.text = "1" if x else "0"
            elif isinstance(x, (int, float)):
                c.attrib.pop("t", None); v.text = repr(float(x)) if not float(x).is_integer() else str(int(x))
            else:
                s = str(x)
                if s.startswith("#"):
                    c.set("t", "e")
                else:
                    c.set("t", "str")
                v.text = s
        data = etree.tostring(root, xml_declaration=True, encoding="UTF-8", standalone=True)
    zo.writestr(item, data)
zo.close(); z.close()
os.replace(tmp, out)

def g(sheet, cell):
    return vals.get((sheet.upper(), cell))

# print the Summary block
wsY = wbf["Summary"]
print("\nSUMMARY")
for r in range(4, 30):
    a = wsY[f"A{r}"].value
    if a and not str(a).startswith("="):
        row = [g("Summary", f"{c}{r}") for c in "BCD"]
        print(f"  {a[:58]:58s}", ["%.0f" % x if isinstance(x, float) and abs(x) > 100 else x for x in row])
