// gridlines probe: measures ink edges inside each container and reports which
// items miss the container's dominant lines. Read-only; guides are overlays.
//   Inject, then call:  window.__gridlines({ draw: true, tol: 1, containers: "css, selectors" })
//   Remove overlays:    window.__gridlines.clear()
// Returns { report, containers } (report is the text to read; containers is the raw data).
// Based on pritamux/gridlines probe.js (MIT). Changes: text report first, clear(), tolerance option.
(function () {
  const ROW_BAND = 6; // items whose vertical centres sit within 6px share a row
  const DEFAULT_CONTAINERS = [
    "aside", "nav", "header", "section", "article",
    '[role="dialog"]', '[role="menu"]', '[role="listbox"]',
    '[data-slot="dialog-content"]', '[data-slot="sheet-content"]',
    '[data-slot="popover-content"]', '[data-slot="dropdown-menu-content"]', '[data-slot="card"]',
  ].join(", ");

  const clear = () => document.querySelectorAll("[data-gridline]").forEach((n) => n.remove());

  function run(opts = {}) {
    const tol = opts.tol ?? 1; // glyph side bearing; 2px or more is a miss
    const draw = opts.draw !== false;
    clear();

    const isClear = (c) => !c || /rgba\(0, 0, 0, 0\)|transparent/.test(c);
    const visible = (el) => {
      const cs = getComputedStyle(el);
      return cs.visibility !== "hidden" && parseFloat(cs.opacity) > 0;
    };
    const ignored = (el) => el.closest('[aria-hidden="true"], .sr-only, [data-gridline], canvas');

    // A "box" is anything the eye reads as a shape: fill, a full border or a shadow.
    // Tabs are text, not boxes, even when they carry a fill.
    const isBox = (el) => {
      if (el.matches('[role="tab"], [role="tablist"], [data-slot="tabs-indicator"]')) return false;
      if (/^(TR|TD|TH|TBODY|THEAD|TABLE)$/.test(el.tagName)) return false;
      const cs = getComputedStyle(el);
      const fill = !isClear(cs.backgroundColor);
      const border = ["Left", "Right", "Top", "Bottom"].every(
        (s) => parseFloat(cs[`border${s}Width`]) > 0 && !isClear(cs[`border${s}Color`]),
      );
      return fill || border || (cs.boxShadow && cs.boxShadow !== "none");
    };

    // Outermost small box between an element and its container.
    const boxAround = (el, container, cr) => {
      let found = null;
      for (let a = el; a && a !== container; a = a.parentElement) {
        const r = a.getBoundingClientRect();
        if (r.width < cr.width - 4 && r.height <= 64 && isBox(a)) found = a;
      }
      return found;
    };

    const selector = opts.containers || DEFAULT_CONTAINERS;
    const containers = [...new Set(document.querySelectorAll(selector))].filter((c) => {
      const r = c.getBoundingClientRect();
      return r.width > 120 && r.height > 24 && visible(c);
    });

    const data = [];
    for (const c of containers) {
      const cr = c.getBoundingClientRect();
      const items = [];
      const seen = new Set();
      const pushBox = (box, label) => {
        if (seen.has(box)) return;
        seen.add(box);
        items.push({ r: box.getBoundingClientRect(), kind: "box", t: label });
      };

      // Text ink: measure the glyph run, not the element box.
      const walker = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const text = n.textContent.trim();
        const el = n.parentElement;
        if (!text || !el || ignored(el) || !visible(el)) continue;
        const box = boxAround(el, c, cr);
        if (box) { pushBox(box, `[${text.slice(0, 18)}]`); continue; }
        const range = document.createRange();
        range.selectNodeContents(n);
        for (const r of range.getClientRects()) if (r.width > 1) items.push({ r, kind: "text", t: text.slice(0, 18) });
      }

      // Icons, images and form marks.
      c.querySelectorAll("svg, img, input, [role='checkbox'], [role='switch']").forEach((el) => {
        if (ignored(el) || !visible(el) || el.parentElement?.closest("svg")) return;
        const r = el.getBoundingClientRect();
        if (r.width < 6 || r.width > 64 || r.height > 64) return;
        const box = boxAround(el.parentElement, c, cr);
        if (box) pushBox(box, "[icon]");
        else items.push({ r, kind: "icon", t: `<${el.tagName.toLowerCase()}>` });
      });

      const inside = items.filter((i) =>
        i.r.height > 0 && i.r.left >= cr.left - 1 && i.r.right <= cr.right + 1 &&
        i.r.top >= cr.top - 1 && i.r.bottom <= cr.bottom + 1);

      // Group into rows by vertical centre.
      const rows = [];
      for (const i of inside.sort((a, b) => a.r.top + a.r.bottom - (b.r.top + b.r.bottom))) {
        const cy = (i.r.top + i.r.bottom) / 2;
        let row = rows.find((x) => Math.abs(x.cy - cy) < ROW_BAND);
        if (!row) rows.push((row = { cy, items: [] }));
        row.items.push(i);
      }

      const edges = rows.map((row) => {
        const first = row.items.reduce((a, b) => (a.r.left <= b.r.left ? a : b));
        const last = row.items.reduce((a, b) => (a.r.right >= b.r.right ? a : b));
        const centres = row.items.map((i) => (i.r.top + i.r.bottom) / 2);
        const label = first.kind === "icon"
          ? row.items.filter((i) => i.kind === "text" && i.r.left > first.r.right).sort((a, b) => a.r.left - b.r.left)[0]
          : undefined;
        return {
          y: Math.round(row.cy - cr.top),
          left: Math.round(first.r.left - cr.left), leftKind: first.kind, first: first.t,
          iconCentre: first.kind === "icon" ? Math.round((first.r.left + first.r.right) / 2 - cr.left) : undefined,
          label: label ? Math.round(label.r.left - cr.left) : undefined, labelText: label?.t,
          right: Math.round(cr.right - last.r.right), last: last.t,
          trailCentre: Math.round(cr.right - (last.r.left + last.r.right) / 2),
          centreSpread: +(Math.max(...centres) - Math.min(...centres)).toFixed(1),
        };
      });

      // The dominant value of an edge is its line: the line is where most rows already sit.
      const mode = (key, keep = () => true) => {
        const h = {};
        edges.filter((e) => e[key] !== undefined && keep(e)).forEach((e) => (h[e[key]] = (h[e[key]] || 0) + 1));
        const top = Object.entries(h).sort((a, b) => b[1] - a[1])[0];
        return top ? +top[0] : undefined;
      };
      // Ragged-right text is not a trailing item: only rows ending in the last quarter count.
      const reachesTrail = (e) => e.right < cr.width / 4;
      const lines = {
        text: mode("left", (e) => e.leftKind !== "box"),
        box: mode("left", (e) => e.leftKind === "box"),
        iconCentre: mode("iconCentre"),
        label: mode("label"),
        trailing: mode("right", reachesTrail),
        trailCentre: mode("trailCentre", reachesTrail),
      };

      const near = (v, line) => line !== undefined && Math.abs(v - line) <= tol;
      const misses = edges.flatMap((e) => {
        const out = [];
        const lead = e.leftKind === "box" ? lines.box : lines.text;
        if (lead !== undefined && ![lines.text, lines.box, lines.label].some((l) => near(e.left, l)))
          out.push({ y: e.y, edge: "leading", px: e.left, line: lead, item: e.first });
        if (e.label !== undefined && !near(e.label, lines.label))
          out.push({ y: e.y, edge: "label", px: e.label, line: lines.label, item: e.labelText });
        if (e.iconCentre !== undefined && !near(e.iconCentre, lines.iconCentre))
          out.push({ y: e.y, edge: "icon-column", px: e.iconCentre, line: lines.iconCentre, item: e.first });
        if (reachesTrail(e) && !near(e.right, lines.trailing) && !near(e.trailCentre, lines.trailCentre))
          out.push({ y: e.y, edge: "trailing", px: e.right, line: lines.trailing, item: e.last });
        if (e.centreSpread > tol)
          out.push({ y: e.y, edge: "vertical-centre", px: e.centreSpread, line: 0, item: `${e.first} .. ${e.last}` });
        return out;
      });

      const name = c.getAttribute("aria-label") ||
        c.querySelector("h1, h2, h3, [role='heading']")?.textContent.trim().slice(0, 30) ||
        c.dataset.slot || c.tagName.toLowerCase();
      data.push({ container: name, x: Math.round(cr.left), w: Math.round(cr.width), lines, misses, rows: edges });

      if (draw) {
        const guide = (x, colour) => {
          const d = document.createElement("div");
          d.dataset.gridline = "";
          Object.assign(d.style, {
            position: "fixed", left: `${x}px`, top: `${cr.top}px`, height: `${cr.height}px`, width: "0",
            borderLeft: `1px dashed ${colour}`, zIndex: 2147483646, pointerEvents: "none",
          });
          document.body.appendChild(d);
        };
        if (lines.text !== undefined) guide(cr.left + lines.text, "rgba(255,90,90,0.95)");
        if (lines.box !== undefined && lines.box !== lines.text) guide(cr.left + lines.box, "rgba(255,90,90,0.5)");
        if (lines.iconCentre !== undefined) guide(cr.left + lines.iconCentre, "rgba(255,90,90,0.35)");
        if (lines.label !== undefined) guide(cr.left + lines.label, "rgba(255,90,90,0.95)");
        if (lines.trailing !== undefined) guide(cr.right - lines.trailing, "rgba(90,200,255,0.95)");
        if (lines.trailCentre !== undefined) guide(cr.right - lines.trailCentre, "rgba(255,190,60,0.6)");
      }
    }

    const px = (v) => (v === undefined ? "-" : `${v}px`);
    const report = data.map((d) => {
      const l = d.lines;
      const head = `## ${d.container}  x${d.x} w${d.w}\n   text ${px(l.text)}  box ${px(l.box)}  icon-centre ${px(l.iconCentre)}  label ${px(l.label)}  trailing ${px(l.trailing)}  trail-centre ${px(l.trailCentre)}`;
      const rows = d.misses.map((m) => `   MISS y${m.y} ${m.edge}: ${m.px}px vs ${m.line}px  ${m.item}`);
      return [head, ...rows].join("\n");
    }).join("\n") || "no containers found";
    return { report, containers: data };
  }

  window.__gridlines = run;
  window.__gridlines.clear = clear;
})();
