"""Adds the native PowerPoint charts to phase1-deck-v3.pptx.

build-deck.js leaves a named placeholder rectangle ("chartslot:<key>") where each
chart goes. This script replaces each one with a native, editable chart built by
python-pptx (Keynote and PowerPoint both read these; Keynote cannot read the
charts pptxgenjs writes).

Run: python docs/research/deck-assets/add-charts-v3.py docs/research/phase1-deck-v3.pptx
Cost-model numbers come from cost-model-outputs.json (extracted from docs/strategy/cost-model.xlsx).
"""
import json
import os
import sys

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION, XL_LEGEND_POSITION, XL_TICK_LABEL_POSITION, XL_TICK_MARK
from pptx.util import Pt

MODEL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "cost-model-outputs.json")))

NAVY, BLUE, MUTED, RULE = (RGBColor.from_string(c) for c in ("02093A", "0075DE", "757575", "E6E6E6"))
FONT = "Inter"


def style_text(font, size, color=NAVY, bold=False):
    font.name = FONT
    font.size = Pt(size)
    font.bold = bold
    font.color.rgb = color


def base(chart, title, title_size):
    chart.font.name = FONT
    chart.has_title = True
    tf = chart.chart_title.text_frame
    tf.text = title
    style_text(tf.paragraphs[0].runs[0].font, title_size)
    va, ca = chart.value_axis, chart.category_axis
    # hide the value axis in a way both PowerPoint and Keynote respect
    va.tick_label_position = XL_TICK_LABEL_POSITION.NONE
    va.format.line.fill.background()
    va.has_major_gridlines = False
    va.has_minor_gridlines = False
    va.major_tick_mark = XL_TICK_MARK.NONE
    ca.has_major_gridlines = False
    ca.major_tick_mark = XL_TICK_MARK.NONE
    ca.format.line.color.rgb = RULE
    return va, ca


def hosting(slide, x, y, w, h):
    cd = CategoryChartData()
    cd.categories = ["100 stores", "1,000 stores", "10,000 stores"]
    cd.add_series("Monthly hosting cost (US$)", (129, 706, 9001))
    gf = slide.shapes.add_chart(XL_CHART_TYPE.COLUMN_CLUSTERED, x, y, w, h, cd)
    chart = gf.chart
    va, ca = base(chart, "Monthly hosting cost, US$ (our recommended setup)", 14)
    va.maximum_scale = 10500
    va.minimum_scale = 0
    style_text(ca.tick_labels.font, 14)
    chart.has_legend = False
    plot = chart.plots[0]
    plot.gap_width = 60
    plot.vary_by_categories = False
    plot.has_data_labels = True
    dl = plot.data_labels
    dl.number_format = '"$"#,##0'
    dl.number_format_is_linked = False
    dl.position = XL_LABEL_POSITION.OUTSIDE_END
    style_text(dl.font, 16, bold=True)
    ser = plot.series[0]
    for i, col in enumerate((MUTED, BLUE, MUTED)):
        pt = ser.points[i]
        pt.format.fill.solid()
        pt.format.fill.fore_color.rgb = col
    return gf, "Column chart: monthly hosting cost is $129 at 100 stores, $706 at 1,000 stores and $9,001 at 10,000 stores"


def fees(slide, x, y, w, h):
    cd = CategoryChartData()
    cd.categories = ["Thailand", "Indonesia", "Vietnam", "Malaysia", "Singapore", "Philippines"]
    cd.add_series("2023 (Singapore c.2024)", (8.1, 10.0, 4.0, 6.4, 5.8, 11.1))
    cd.add_series("2026", (20.1, 21.0, 19.5, 21.6, 16.6, 17.8))
    gf = slide.shapes.add_chart(XL_CHART_TYPE.COLUMN_CLUSTERED, x, y, w, h, cd)
    chart = gf.chart
    va, ca = base(chart, "Total Shopee take rate, small non-Mall fashion seller, % of order (midpoints)", 12)
    va.maximum_scale = 25
    va.minimum_scale = 0
    style_text(ca.tick_labels.font, 11)
    chart.has_legend = True
    chart.legend.position = XL_LEGEND_POSITION.BOTTOM
    chart.legend.include_in_layout = False
    style_text(chart.legend.font, 11)
    plot = chart.plots[0]
    plot.gap_width = 70
    plot.overlap = -10
    plot.has_data_labels = True
    dl = plot.data_labels
    dl.number_format = "0"
    dl.number_format_is_linked = False
    dl.position = XL_LABEL_POSITION.OUTSIDE_END
    style_text(dl.font, 11)
    for ser, col in zip(plot.series, (MUTED, BLUE)):
        ser.format.fill.solid()
        ser.format.fill.fore_color.rgb = col
    return gf, "Column chart: Shopee take rate for a small fashion seller rose from about 4-11% in 2023 to about 17-22% in 2026 in all six countries"


def spend(slide, x, y, w, h):
    hdr = MODEL["phase_hdr"]
    col = hdr.index("Until the lowest cash point")
    items = [("Team", "Team"), ("Research and go-to-market", "Go-to-market"), ("Contingency", "Contingency (15%)"),
             ("Infrastructure", "Hosting"), ("Setup and admin", "Company setup"), ("Payment (partner fees)", "Payment partners")]
    vals = [round(MODEL["phase:" + k][col] / 1000) for k, _ in items]
    cd = CategoryChartData()
    cd.categories = [lab for _, lab in items][::-1]
    cd.add_series("Base case, US$ thousands", vals[::-1])
    gf = slide.shapes.add_chart(XL_CHART_TYPE.BAR_CLUSTERED, x, y, w, h, cd)
    chart = gf.chart
    va, ca = base(chart, "Base case: spending until the lowest cash point (Jul 2030), US$ thousands", 14)
    va.minimum_scale = 0
    va.maximum_scale = 1100
    style_text(ca.tick_labels.font, 14)
    chart.has_legend = False
    plot = chart.plots[0]
    plot.gap_width = 50
    plot.vary_by_categories = False
    plot.has_data_labels = True
    dl = plot.data_labels
    dl.number_format = '"$"#,##0"k"'
    dl.number_format_is_linked = False
    dl.position = XL_LABEL_POSITION.OUTSIDE_END
    style_text(dl.font, 14, bold=True)
    ser = plot.series[0]
    n = len(vals)
    for i in range(n):
        pt = ser.points[i]
        pt.format.fill.solid()
        pt.format.fill.fore_color.rgb = BLUE if i == n - 1 else MUTED
    alt = "Bar chart of base-case spending until July 2030: " + ", ".join(f"{lab} ${v}k" for (_, lab), v in zip(items, vals))
    return gf, alt


def cash(slide, x, y, w, h):
    dates = MODEL["dates"]
    cd = CategoryChartData()
    cd.categories = [d if d.startswith("Jan") else "" for d in dates]
    for name in ("Lean", "Fast", "Base"):
        cd.add_series(name + " case", [round(v / 1000) for v in MODEL["cums"][name]])
    gf = slide.shapes.add_chart(XL_CHART_TYPE.LINE, x, y, w, h, cd)
    chart = gf.chart
    va, ca = base(chart, "Cumulative cash, US$ thousands, Jan 2027 to Dec 2031", 14)
    va.tick_label_position = XL_TICK_LABEL_POSITION.LOW
    style_text(va.tick_labels.font, 11, MUTED)
    va.tick_labels.number_format = '#,##0'
    va.tick_labels.number_format_is_linked = False
    va.has_major_gridlines = True
    va.major_gridlines.format.line.color.rgb = RULE
    style_text(ca.tick_labels.font, 11, MUTED)
    ca.tick_label_position = XL_TICK_LABEL_POSITION.LOW
    chart.has_legend = True
    chart.legend.position = XL_LEGEND_POSITION.BOTTOM
    chart.legend.include_in_layout = False
    style_text(chart.legend.font, 12)
    plot = chart.plots[0]
    for ser, col, wd in zip(plot.series, (MUTED, NAVY, BLUE), (1.5, 1.5, 3.5)):
        ser.smooth = False
        ser.format.line.color.rgb = col
        ser.format.line.width = Pt(wd)
        ser.marker.style = None
        from pptx.enum.chart import XL_MARKER_STYLE
        ser.marker.style = XL_MARKER_STYLE.NONE
    low = min(MODEL["cums"]["Base"])
    return gf, f"Line chart of cumulative cash for three scenarios; the base case bottoms out at about -${-low/1000:.0f}k in Jul 2030 and turns up after break-even in Aug 2030"


def phasecost(slide, x, y, w, h):
    hdr = MODEL["phase_hdr"]
    months = [3, 6, 3, 12, 12]
    labels = ["Phase 2", "Build", "Beta", "Year 1", "Year 2"]
    vals = [round(MODEL["phase:Total"][i] / months[i] / 1000, 1) for i in range(5)]
    cd = CategoryChartData()
    cd.categories = labels
    cd.add_series("Average cost a month, US$ thousands", vals)
    gf = slide.shapes.add_chart(XL_CHART_TYPE.COLUMN_CLUSTERED, x, y, w, h, cd)
    chart = gf.chart
    va, ca = base(chart, "Average cost a month by phase, US$ thousands (base case)", 11)
    va.minimum_scale = 0
    va.maximum_scale = max(vals) * 1.3
    style_text(ca.tick_labels.font, 10)
    chart.has_legend = False
    plot = chart.plots[0]
    plot.gap_width = 60
    plot.vary_by_categories = False
    plot.has_data_labels = True
    dl = plot.data_labels
    dl.number_format = '"$"0.0"k"'
    dl.number_format_is_linked = False
    dl.position = XL_LABEL_POSITION.OUTSIDE_END
    style_text(dl.font, 10, bold=True)
    ser = plot.series[0]
    ser.format.fill.solid()
    ser.format.fill.fore_color.rgb = MUTED
    return gf, "Column chart of average monthly cost by phase: " + ", ".join(f"{l} ${v}k" for l, v in zip(labels, vals))


BUILDERS = {"hosting": hosting, "fees": fees, "spend": spend, "cash": cash, "phasecost": phasecost}


def main(path):
    prs = Presentation(path)
    done = []
    for slide in prs.slides:
        for shp in list(slide.shapes):
            if not shp.name.startswith("chartslot:"):
                continue
            key = shp.name.split(":", 1)[1]
            x, y, w, h = shp.left, shp.top, shp.width, shp.height
            shp._element.getparent().remove(shp._element)
            gf, alt = BUILDERS[key](slide, x, y, w, h)
            gf.name = f"Chart: {key}"
            gf._element.nvGraphicFramePr.cNvPr.set("descr", alt)
            done.append(key)
    prs.save(path)
    print("charts added:", done)


if __name__ == "__main__":
    main(sys.argv[1])
