// \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, n = "lit-localize-status", r = (e, ...t) => ({
	strTag: !0,
	strings: e,
	values: t
}), i = (e) => typeof e != "string" && "strTag" in e, a = (e, t, n) => {
	let r = e[0];
	for (let i = 1; i < e.length; i++) r += t[n ? n[i - 1] : i - 1], r += e[i];
	return r;
}, o = ((e) => i(e) ? a(e.strings, e.values) : e), s = o, c = !1;
function l(e) {
	if (c) throw Error("lit-localize can only be configured once");
	s = e, c = !0;
}
// ../../node_modules/.pnpm/@lit+localize@0.12.2/node_modules/@lit/localize/internal/localized-controller.js
var ee = class {
	constructor(e) {
		this.__litLocalizeEventHandler = (e) => {
			e.detail.status === "ready" && this.host.requestUpdate();
		}, this.host = e;
	}
	hostConnected() {
		window.addEventListener(n, this.__litLocalizeEventHandler);
	}
	hostDisconnected() {
		window.removeEventListener(n, this.__litLocalizeEventHandler);
	}
}, te = (e) => e.addController(new ee(e)), u = () => (e, t) => (e.addInitializer(te), e), ne = class {
	constructor() {
		this.settled = !1, this.promise = new Promise((e, t) => {
			this._resolve = e, this._reject = t;
		});
	}
	resolve(e) {
		this.settled = !0, this._resolve(e);
	}
	reject(e) {
		this.settled = !0, this._reject(e);
	}
}, d = [];
for (let e = 0; e < 256; e++) d[e] = (e >> 4 & 15).toString(16) + (e & 15).toString(16);
function re(e) {
	let t = 0, n = 8997, r = 0, i = 33826, a = 0, o = 40164, s = 0, c = 52210;
	for (let l = 0; l < e.length; l++) n ^= e.charCodeAt(l), t = n * 435, r = i * 435, a = o * 435, s = c * 435, a += n << 8, s += i << 8, r += t >>> 16, n = t & 65535, a += r >>> 16, i = r & 65535, c = s + (a >>> 16) & 65535, o = a & 65535;
	return d[c >> 8] + d[c & 255] + d[o >> 8] + d[o & 255] + d[i >> 8] + d[i & 255] + d[n >> 8] + d[n & 255];
}
var ie = "h", ae = "s";
function oe(e, t) {
	return (t ? ie : ae) + re(typeof e == "string" ? e : e.join(""));
}
// ../../node_modules/.pnpm/@lit+localize@0.12.2/node_modules/@lit/localize/internal/runtime-msg.js
var se = /* @__PURE__ */ new WeakMap(), ce = /* @__PURE__ */ new Map();
function le(e, t, n) {
	if (e) {
		let r = e[n?.id ?? ue(t)];
		if (r) {
			if (typeof r == "string") return r;
			if ("strTag" in r) return a(r.strings, t.values, r.values);
			{
				let e = se.get(r);
				return e === void 0 && (e = r.values, se.set(r, e)), {
					...r,
					values: e.map((e) => t.values[e])
				};
			}
		}
	}
	return o(t);
}
function ue(e) {
	let t = typeof e == "string" ? e : e.strings, n = ce.get(t);
	return n === void 0 && (n = oe(t, typeof e != "string" && !("strTag" in e)), ce.set(t, n)), n;
}
// ../../node_modules/.pnpm/@lit+localize@0.12.2/node_modules/@lit/localize/init/runtime.js
function de(e) {
	window.dispatchEvent(new CustomEvent(n, { detail: e }));
}
var fe = "", pe, me, he, ge, _e, f = new ne();
f.resolve();
var ve = 0, ye = (e) => (l(((e, t) => le(_e, e, t))), fe = me = e.sourceLocale, he = new Set(e.targetLocales), he.add(e.sourceLocale), ge = e.loadLocale, {
	getLocale: be,
	setLocale: xe
}), be = () => fe, xe = (e) => {
	if (e === (pe ?? fe)) return f.promise;
	if (!he || !ge) throw Error("Internal error");
	if (!he.has(e)) throw Error("Invalid locale code");
	ve++;
	let t = ve;
	return pe = e, f.settled && (f = new ne()), de({
		status: "loading",
		loadingLocale: e
	}), (e === me ? Promise.resolve({ templates: void 0 }) : ge(e)).then((n) => {
		ve === t && (fe = e, pe = void 0, _e = n.templates, de({
			status: "ready",
			readyLocale: e
		}), f.resolve());
	}, (n) => {
		ve === t && (de({
			status: "error",
			errorLocale: e,
			errorMessage: n.toString()
		}), f.reject(n));
	}), f.promise;
}, Se = ".nl-number-badge{background-color:var(--nl-number-badge-background-color);border-color:var(--nl-number-badge-border-color);border-radius:var(--nl-number-badge-border-radius);border-style:solid;border-width:var(--nl-number-badge-border-width,1px);box-sizing:border-box;color:var(--nl-number-badge-color);font-family:var(--nl-number-badge-font-family);font-size:max(var(--nl-number-badge-font-size),1rem);font-variant-numeric:lining-nums tabular-nums;font-style:normal;font-weight:var(--nl-number-badge-font-weight);max-block-size:max-content;max-inline-size:max-content;min-block-size:var(--nl-number-badge-min-block-size);min-inline-size:var(--nl-number-badge-min-inline-size);padding-block:var(--nl-number-badge-padding-block);padding-inline:var(--nl-number-badge-padding-inline);white-space:nowrap;justify-content:center;align-items:center;line-height:1;display:inline-flex}.nl-number-badge__hidden-label{clip-path:inset(50%)!important;white-space:nowrap!important;border-width:0!important;block-size:1px!important;inline-size:1px!important;margin:-1px!important;padding:0!important;position:absolute!important;overflow:hidden!important}.nl-number-badge__visible-label{display:inline}@media screen and (forced-colors:active){.nl-number-badge{border-color:currentColor!important;border-width:max(var(--nl-number-badge-min-border-width,0),1px)!important;color:currentColor!important}}", p = ".nl-paragraph{box-sizing:border-box;color:var(--nl-paragraph-color,inherit);font-family:var(--nl-paragraph-font-family,inherit);font-size:var(--nl-paragraph-font-size,inherit);font-weight:var(--nl-paragraph-font-weight,inherit);line-height:var(--nl-paragraph-line-height,inherit);margin-block-start:var(--nl-paragraph-margin-block-start,revert);margin-block-end:var(--nl-paragraph-margin-block-end,revert)}.nl-paragraph--lead{font-size:var(--nl-paragraph-lead-font-size,var(--nl-paragraph-font-size,inherit));font-weight:var(--nl-paragraph-lead-font-weight,var(--nl-paragraph-font-weight,inherit));line-height:var(--nl-paragraph-lead-line-height,var(--nl-paragraph-line-height,inherit));margin-block-start:var(--nl-paragraph-lead-margin-block-start,var(--nl-paragraph-margin-block-start,revert));margin-block-end:var(--nl-paragraph-lead-margin-block-end,var(--nl-paragraph-margin-block-end,revert))}.nl-paragraph__lead{font-weight:inherit}", m = {
	BOLD: "b, strong",
	DESCRIPTION_DETAILS: "dd",
	DESCRIPTION_LIST: "dl",
	DESCRIPTION_TERM: "dt",
	HEADING: "h1, h2, h3, h4, h5, h6",
	HEADING_ONE: "h1",
	IMAGE: "img",
	ITALIC: "em, i",
	LINK: "a",
	ORDERED_LIST_ITEM: "ol > li",
	PARAGRAPH: "p",
	PARAGRAPH_FORMATTING: "p :is(b, code, del, em, i, mark, s, strike, strong, u)",
	PARAGRAPH_UNDERLINE: "p u",
	TABLE: "table",
	TABLE_CAPTION: "caption",
	TABLE_CELL: "td, th",
	TABLE_HEADER: "th",
	TABLE_ROW: "tr",
	UNORDERED_LIST_ITEM: "ul > li"
}, h = {
	ERROR: "error",
	INFO: "info",
	WARNING: "warning"
}, g = (e) => e, Ce = (e) => e?.[0], we = (e) => e?.slice(1) ?? [], _ = {
	DESCRIPTION_LIST_MUST_CONTAIN_TERM: "DESCRIPTION_LIST_MUST_CONTAIN_TERM",
	DESCRIPTION_SHOULD_NOT_BE_EMPTY: "DESCRIPTION_SHOULD_NOT_BE_EMPTY",
	DESCRIPTION_TERM_MUST_HAVE_DESCRIPTION: "DESCRIPTION_TERM_MUST_HAVE_DESCRIPTION",
	DESCRIPTION_TERM_SHOULD_NOT_BE_EMPTY: "DESCRIPTION_TERM_SHOULD_NOT_BE_EMPTY"
}, Te = /^\s*$/, v = (e) => Te.test(e), y = (e) => !v(e.textContent ?? ""), Ee = g({
	condition: y,
	corrections: [{
		execute: (e) => () => e.remove(),
		label: {
			en: "Remove empty description",
			nl: "Lege beschrijving verwijderen"
		}
	}],
	documentationId: "d43d4831-2d06-460a-980d-d52f4b18e3b6",
	messages: { nl: {} },
	rule: _.DESCRIPTION_SHOULD_NOT_BE_EMPTY,
	scope: "element",
	selector: m.DESCRIPTION_DETAILS,
	severity: h.INFO
}), De = (e) => {
	let t = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT), n = [];
	for (; t.nextNode();) {
		let e = t.currentNode;
		v(e.data) || n.push(e);
	}
	return n;
}, Oe = (e) => e.textContent?.trim() ?? "", ke = (e) => {
	let t = e.parentNode;
	if (t) {
		for (; e.firstChild;) t.insertBefore(e.firstChild, e);
		e.remove();
	}
}, Ae = (e, t) => {
	let n = e.ownerDocument.createElement(t);
	for (let { name: t, value: r } of e.attributes) n.setAttribute(t, r);
	n.replaceChildren(...e.childNodes), e.replaceWith(n);
}, je = (e, t, n) => [...e.querySelectorAll(t)].filter((t) => t.closest(n) === e), Me = (e) => {
	let t = [], n = "";
	for (let r of e.childNodes) r instanceof Element && r.tagName === "BR" ? (v(n) || t.push(n), n = "") : n += r.textContent ?? "";
	return v(n) || t.push(n), t;
}, Ne = (e) => je(e, m.DESCRIPTION_TERM, m.DESCRIPTION_LIST), Pe = (e) => {
	let t = e.nextElementSibling;
	return t instanceof HTMLElement && t.matches(m.DESCRIPTION_DETAILS) ? t : null;
}, Fe = (e) => !y(e), Ie = (e) => {
	let t = Pe(e);
	return t !== null && y(t);
}, Le = (e) => Ne(e).filter((e) => Fe(e) && Ie(e)), Re = (e) => Ne(e).filter((e) => Fe(e) && !Ie(e)), ze = g({
	condition: (e) => {
		let t = Ne(e);
		return t.length === 0 || t.some((e) => y(e));
	},
	corrections: [{
		execute: (e) => () => {
			let t = Ne(e).find((e) => !y(e));
			t && (t.textContent = "...");
		},
		label: {
			en: "Add placeholder term",
			nl: "Tijdelijke term toevoegen"
		}
	}],
	documentationId: "5ee9f34a-f0ae-43cf-a99f-08d69ebae5b6",
	messages: { nl: {} },
	rule: _.DESCRIPTION_LIST_MUST_CONTAIN_TERM,
	scope: "element",
	selector: m.DESCRIPTION_LIST,
	severity: h.ERROR
}), Be = g({
	condition: (e) => Le(e).length === 0,
	corrections: [{
		execute: (e) => () => Le(e).forEach((e) => {
			e.textContent = "...";
		}),
		label: {
			en: "Add placeholder terms",
			nl: "Tijdelijke termen toevoegen"
		}
	}],
	documentationId: "71b05efc-a912-4978-a483-f882abf8f7ab",
	messages: { nl: {} },
	rule: _.DESCRIPTION_TERM_MUST_HAVE_DESCRIPTION,
	scope: "element",
	selector: m.DESCRIPTION_LIST,
	severity: h.ERROR
}), Ve = g({
	condition: (e) => Re(e).length === 0,
	corrections: [{
		execute: (e) => () => Re(e).forEach((e) => e.remove()),
		label: {
			en: "Remove empty terms",
			nl: "Lege termen verwijderen"
		}
	}],
	documentationId: "17fb0798-7a0a-4900-b963-1cbb77cdcc7b",
	messages: { nl: {} },
	rule: _.DESCRIPTION_TERM_SHOULD_NOT_BE_EMPTY,
	scope: "element",
	selector: m.DESCRIPTION_LIST,
	severity: h.INFO
}), He = {
	[_.DESCRIPTION_LIST_MUST_CONTAIN_TERM]: ze,
	[_.DESCRIPTION_SHOULD_NOT_BE_EMPTY]: Ee,
	[_.DESCRIPTION_TERM_MUST_HAVE_DESCRIPTION]: Be,
	[_.DESCRIPTION_TERM_SHOULD_NOT_BE_EMPTY]: Ve
}, b = {
	HEADING_LEVEL_MUST_NOT_SKIP: "HEADING_LEVEL_MUST_NOT_SKIP",
	HEADING_LEVEL_ONE_MUST_BE_UNIQUE: "HEADING_LEVEL_ONE_MUST_BE_UNIQUE",
	HEADING_MUST_NOT_BE_EMPTY: "HEADING_MUST_NOT_BE_EMPTY",
	HEADING_SHOULD_NOT_BE_TOO_LONG: "HEADING_SHOULD_NOT_BE_TOO_LONG",
	HEADING_SHOULD_NOT_CONTAIN_BOLD_OR_ITALIC: "HEADING_SHOULD_NOT_CONTAIN_BOLD_OR_ITALIC"
}, Ue = 60, We = 6, Ge = (e) => Oe(e).length <= Ue, Ke = (e) => Number.parseInt(e.tagName.slice(1), 10), qe = ({ precedingMatches: e }) => e(m.HEADING)[0] ?? null, Je = (e) => {
	let t = qe(e);
	return t === null ? 1 : Math.min(Ke(t) + 1, We);
}, Ye = (e) => e.querySelector(`${m.BOLD}, ${m.ITALIC}`) !== null, Xe = g({
	condition: (e, t) => {
		let n = qe(t);
		return n === null || Ke(e) <= Ke(n) + 1;
	},
	corrections: [{
		execute: (e, t) => () => Ae(e, `h${Je(t)}`),
		label: {
			en: "Change to heading level {expectedHeadingLevel}",
			nl: "Omzetten naar kopniveau {expectedHeadingLevel}"
		}
	}],
	documentationId: "2bd2f0a4-fa95-4ce5-8e16-1dfd7d959193",
	messages: { nl: {
		explanation: "<p class=\"nl-paragraph\">Kopniveau <strong>{headingLevel}</strong> volgt direct op kopniveau <strong>{precedingHeadingLevel}</strong></p>",
		href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/#kopniveaus",
		solutions: ["<p class=\"nl-paragraph\">Gebruik kopniveau <strong>{expectedHeadingLevel}</strong>, zodat er geen kopniveau wordt overgeslagen.</p>"]
	} },
	payload: (e, t) => ({
		expectedHeadingLevel: Je(t),
		headingLevel: Ke(e),
		precedingHeadingLevel: Ke(qe(t) ?? e)
	}),
	rule: b.HEADING_LEVEL_MUST_NOT_SKIP,
	scope: "document",
	selector: m.HEADING,
	severity: h.WARNING
}), Ze = g({
	condition: (e, { precedingMatches: t }) => t(m.HEADING_ONE).length === 0,
	corrections: [{
		execute: (e) => () => Ae(e, "h2"),
		label: {
			en: "Change to heading level 2",
			nl: "Omzetten naar kopniveau 2"
		}
	}],
	documentationId: "0f185b42-34f9-4c50-a3fb-4d0d384d62bf",
	messages: { nl: {
		href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen",
		solutions: ["<p class=\"nl-paragraph\">Gebruik kopniveau 1 alleen voor de titel van het document en maak van deze kop een kopniveau 2.</p>"]
	} },
	rule: b.HEADING_LEVEL_ONE_MUST_BE_UNIQUE,
	scope: "document",
	selector: m.HEADING_ONE,
	severity: h.ERROR
}), Qe = g({
	condition: y,
	corrections: [{
		execute: (e) => () => e.remove(),
		label: {
			en: "Remove empty heading",
			nl: "Lege kop verwijderen"
		}
	}],
	documentationId: "c4ef9fcd-016e-4f8f-aea7-6f7e5bcd6fe2",
	messages: { nl: { href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/#voor-wie-zijn-toegankelijke-koppen-belangrijk" } },
	rule: b.HEADING_MUST_NOT_BE_EMPTY,
	scope: "element",
	selector: m.HEADING,
	severity: h.ERROR
}), $e = g({
	condition: Ge,
	corrections: [{
		execute: (e) => () => Ae(e, "p"),
		label: {
			en: "Convert to paragraph",
			nl: "Omzetten naar alinea"
		}
	}],
	documentationId: "586da28e-8e70-4844-a0dd-61eb4ecd7017",
	messages: { nl: { href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/" } },
	rule: b.HEADING_SHOULD_NOT_BE_TOO_LONG,
	scope: "element",
	selector: m.HEADING,
	severity: h.INFO
}), et = (e) => (...t) => !e(...t), tt = (...e) => (...t) => e.some((e) => e(...t)), nt = g({
	condition: et(Ye),
	corrections: [{
		execute: (e) => () => e.querySelectorAll(`${m.BOLD}, ${m.ITALIC}`).forEach(ke),
		label: {
			en: "Remove formatting",
			nl: "Opmaak verwijderen"
		}
	}],
	documentationId: "e012b43e-e5bc-415e-b520-40ee857b7c9d",
	messages: { nl: { href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/#opmaak-van-koppen" } },
	rule: b.HEADING_SHOULD_NOT_CONTAIN_BOLD_OR_ITALIC,
	scope: "element",
	selector: m.HEADING,
	severity: h.INFO
}), rt = {
	[b.HEADING_LEVEL_MUST_NOT_SKIP]: Xe,
	[b.HEADING_LEVEL_ONE_MUST_BE_UNIQUE]: Ze,
	[b.HEADING_MUST_NOT_BE_EMPTY]: Qe,
	[b.HEADING_SHOULD_NOT_BE_TOO_LONG]: $e,
	[b.HEADING_SHOULD_NOT_CONTAIN_BOLD_OR_ITALIC]: nt
}, it = { IMAGE_MUST_HAVE_ALT_TEXT: "IMAGE_MUST_HAVE_ALT_TEXT" }, at = (e) => !v(e.alt), ot = g({
	condition: at,
	messages: { nl: {
		solutions: ["<p class=\"nl-paragraph\">Beschrijf in de alternatieve tekst wat er op de afbeelding te zien is.</p>"],
		title: "Deze afbeelding heeft geen alternatieve tekst."
	} },
	rule: it.IMAGE_MUST_HAVE_ALT_TEXT,
	scope: "element",
	selector: m.IMAGE,
	severity: h.INFO
}), st = { [it.IMAGE_MUST_HAVE_ALT_TEXT]: ot }, ct = {
	LINK_SHOULD_NOT_BE_EMPTY: "LINK_SHOULD_NOT_BE_EMPTY",
	LINK_SHOULD_NOT_BE_TOO_GENERIC: "LINK_SHOULD_NOT_BE_TOO_GENERIC"
}, lt = g({
	condition: (e) => y(e) || [...e.querySelectorAll(m.IMAGE)].some(at),
	corrections: [{
		execute: (e) => () => e.remove(),
		label: {
			en: "Remove empty link",
			nl: "Lege link verwijderen"
		}
	}],
	documentationId: "d43f3487-06f8-4298-9172-be918f62f406",
	messages: { nl: { href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/linkteksten/" } },
	rule: ct.LINK_SHOULD_NOT_BE_EMPTY,
	scope: "element",
	selector: m.LINK,
	severity: h.WARNING
}), ut = { nl: {
	explanation: "<p class=\"nl-paragraph\">De linktekst <strong>{text}</strong> zegt niet waar de link naartoe gaat.</p>",
	href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/linkteksten/"
} }, dt = /* @__PURE__ */ new Set(["klik hier", "lees meer"]), ft = g({
	condition: (e) => !dt.has(Oe(e).toLowerCase()),
	documentationId: "424870f7-c4c5-4822-b74b-9cd1f6e30d29",
	messages: ut,
	payload: (e) => ({ text: Oe(e) }),
	rule: ct.LINK_SHOULD_NOT_BE_TOO_GENERIC,
	scope: "element",
	selector: m.LINK,
	severity: h.INFO
}), pt = {
	[ct.LINK_SHOULD_NOT_BE_EMPTY]: lt,
	[ct.LINK_SHOULD_NOT_BE_TOO_GENERIC]: ft
}, mt = { ORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY: "ORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY" }, ht = g({
	condition: y,
	corrections: [{
		execute: (e) => () => e.remove(),
		label: {
			en: "Remove empty list item",
			nl: "Leeg lijst-item verwijderen"
		}
	}],
	documentationId: "d7c09976-3560-4e91-adcb-f2f97221cf65",
	messages: { nl: { href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/opsommingen/" } },
	rule: mt.ORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY,
	scope: "element",
	selector: m.ORDERED_LIST_ITEM,
	severity: h.INFO
}), gt = /^\d+[.)\]/ ]-?\s*/, _t = { [mt.ORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY]: ht }, x = {
	PARAGRAPH_SHOULD_NOT_BE_EMPTY: "PARAGRAPH_SHOULD_NOT_BE_EMPTY",
	PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD: "PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD",
	PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_ITALIC: "PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_ITALIC",
	PARAGRAPH_SHOULD_NOT_CONTAIN_EMPTY_FORMATTING: "PARAGRAPH_SHOULD_NOT_CONTAIN_EMPTY_FORMATTING",
	PARAGRAPH_SHOULD_NOT_CONTAIN_MULTIPLE_TEXT_BLOCKS: "PARAGRAPH_SHOULD_NOT_CONTAIN_MULTIPLE_TEXT_BLOCKS",
	PARAGRAPH_SHOULD_NOT_CONTAIN_UNDERLINED_TEXT: "PARAGRAPH_SHOULD_NOT_CONTAIN_UNDERLINED_TEXT",
	PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING: "PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING",
	PARAGRAPH_SHOULD_NOT_RESEMBLE_LIST: "PARAGRAPH_SHOULD_NOT_RESEMBLE_LIST"
}, vt = g({
	condition: y,
	documentationId: "a023d975-1365-4057-bb23-d4c23bb52784",
	messages: { nl: {} },
	rule: x.PARAGRAPH_SHOULD_NOT_BE_EMPTY,
	scope: "element",
	selector: m.PARAGRAPH,
	severity: h.INFO
}), yt = { UNORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY: "UNORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY" }, bt = g({
	condition: y,
	corrections: [{
		execute: (e) => () => e.remove(),
		label: {
			en: "Remove empty list item",
			nl: "Leeg lijst-item verwijderen"
		}
	}],
	documentationId: "bfba7c3e-c172-43bd-9c45-e4e1699e3b8d",
	messages: { nl: { href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/opsommingen/" } },
	rule: yt.UNORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY,
	scope: "element",
	selector: m.UNORDERED_LIST_ITEM,
	severity: h.INFO
}), xt = /^\s*[•\-*+]\s+/, St = { [yt.UNORDERED_LIST_ITEM_SHOULD_NOT_BE_EMPTY]: bt }, Ct = 2, S = (e) => e.substring(0, Ct), wt = (e) => gt.test(e), Tt = (e) => xt.test(e), Et = (e) => e.startsWith("2") ? e.replace("2", "1") : e, Dt = (e) => wt(S(e.textContent ?? "")), Ot = (e, t) => e.replace(t ? gt : xt, ""), kt = (e, t, n) => {
	if (!e.parentNode) return;
	let r = e.ownerDocument.createElement(t ? "ol" : "ul"), i = [e];
	for (let e of n) {
		let t = S(e.textContent ?? "");
		if (!wt(t) && !Tt(t)) break;
		i.push(e);
	}
	for (let e of i) for (let n of Me(e)) {
		if (v(n)) continue;
		let e = r.ownerDocument.createElement("li");
		e.textContent = Ot(n.trim(), t), r.append(e);
	}
	e.before(r);
	for (let e of i) e.remove();
}, At = (e, { subsequentSiblingMatches: t }) => {
	let n = S(e.textContent ?? "");
	if (!wt(n) && !Tt(n)) return !1;
	let [r] = t(e.localName);
	if (r !== void 0 && Et(S(r.textContent ?? "")) === n) return !0;
	let i = Me(e);
	return i.length > 1 && Et(S(i[1] ?? "")) === n;
}, jt = (e, t) => {
	let n = De(e);
	return n.length !== 0 && n.every((n) => {
		let r = n.parentElement?.closest(t);
		return r != null && e.contains(r);
	});
}, Mt = (e) => jt(e, m.BOLD), Nt = (e) => jt(e, m.ITALIC), Pt = (e) => e instanceof Element && e.tagName === "BR", Ft = (e) => e.nodeType === Node.TEXT_NODE && v(e.textContent ?? ""), It = (e) => {
	let t = [], n = [], r = [];
	for (let i of e.childNodes) Pt(i) || r.length > 0 && Ft(i) ? r.push(i) : (r.filter(Pt).length > 1 ? (t.push(n), n = []) : n.push(...r), r = [], n.push(i));
	return t.push(n), t.filter((e) => e.some((e) => !v(e.textContent ?? "")));
}, Lt = (e, t) => {
	let n = e.ownerDocument.createElement(`h${Je(t)}`);
	n.textContent = Oe(e), e.replaceWith(n);
}, Rt = { nl: { href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/#opmaak-van-koppen" } }, zt = (e) => Mt(e) && Ge(e), Bt = g({
	condition: et(zt),
	corrections: [{
		execute: (e, t) => () => Lt(e, t),
		label: {
			en: "Convert to heading",
			nl: "Omzetten naar kop"
		}
	}],
	documentationId: "eaff75d3-c9ae-4a03-81b0-05050d7d8b5a",
	messages: Rt,
	rule: x.PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING,
	scope: "document",
	selector: m.PARAGRAPH,
	severity: h.INFO
}), Vt = g({
	condition: tt(et(Mt), zt),
	corrections: [{
		execute: (e) => () => e.querySelectorAll(m.BOLD).forEach(ke),
		label: {
			en: "Remove bold",
			nl: "Dikgedrukt verwijderen"
		}
	}, {
		execute: (e, t) => () => Lt(e, t),
		label: {
			en: "Convert to heading",
			nl: "Omzetten naar kop"
		}
	}],
	documentationId: "d9c53eaf-16dd-42eb-bcc4-7d9f97283309",
	messages: { nl: {} },
	rule: x.PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD,
	scope: "element",
	selector: m.PARAGRAPH,
	severity: h.WARNING
}), Ht = g({
	condition: et(Nt),
	corrections: [{
		execute: (e) => () => e.querySelectorAll(m.ITALIC).forEach(ke),
		label: {
			en: "Remove italic",
			nl: "Schuingedrukt verwijderen"
		}
	}, {
		execute: (e) => () => {
			e.querySelectorAll(m.ITALIC).forEach(ke);
			let t = e.ownerDocument.createElement("blockquote");
			e.replaceWith(t), t.append(e);
		},
		label: {
			en: "Convert to blockquote",
			nl: "Omzetten naar citaat"
		}
	}],
	documentationId: "aeb01c78-8633-47bc-8fff-7aa1eec10130",
	messages: { nl: {} },
	rule: x.PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_ITALIC,
	scope: "element",
	selector: m.PARAGRAPH,
	severity: h.WARNING
}), Ut = g({
	condition: y,
	corrections: [{
		execute: (e) => () => e.remove(),
		label: {
			en: "Remove empty paragraph",
			nl: "Lege alinea verwijderen"
		}
	}],
	documentationId: "3f813e8f-216d-4ffa-b928-9f2af13f8ef5",
	messages: { nl: { explanation: "<p class=\"nl-paragraph\">Het <code class=\"nl-code\">&lt;{tag}&gt;</code>-element is leeg.</p>" } },
	payload: (e) => ({ tag: e.tagName.toLowerCase() }),
	rule: x.PARAGRAPH_SHOULD_NOT_CONTAIN_EMPTY_FORMATTING,
	scope: "element",
	selector: m.PARAGRAPH_FORMATTING,
	severity: h.WARNING
}), Wt = g({
	condition: (e) => It(e).length <= 1,
	documentationId: "70e82a45-5dad-4615-b1b2-cc4c6b6a7e89",
	messages: { nl: {} },
	rule: x.PARAGRAPH_SHOULD_NOT_CONTAIN_MULTIPLE_TEXT_BLOCKS,
	scope: "element",
	selector: m.PARAGRAPH,
	severity: h.WARNING
}), Gt = g({
	condition: () => !1,
	corrections: [{
		execute: (e) => () => ke(e),
		label: {
			en: "Remove underline",
			nl: "Onderstreping verwijderen"
		}
	}],
	documentationId: "fe56a126-ed5b-406f-8240-fedd5b25d7cd",
	messages: { nl: {
		href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/tekst-benadrukken/#onderstrepen",
		solutions: ["<p class=\"nl-paragraph\">Verwijder de onderstreping van de tekst.</p>"]
	} },
	rule: x.PARAGRAPH_SHOULD_NOT_CONTAIN_UNDERLINED_TEXT,
	scope: "element",
	selector: m.PARAGRAPH_UNDERLINE,
	severity: h.INFO
}), Kt = g({
	condition: et(At),
	corrections: [{
		execute: (e, { subsequentSiblingMatches: t }) => () => kt(e, Dt(e), t(e.localName)),
		label: {
			en: "Convert to list",
			nl: "Omzetten naar lijst"
		}
	}],
	documentationId: "af5a0a05-bf3a-4218-b0de-f635f00a1456",
	messages: { nl: {
		explanation: "<p class=\"nl-paragraph\">Deze regels beginnen met <strong>{prefix}</strong> en vormen een lijst die niet als lijst is opgemaakt.</p>",
		href: "https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/opsommingen/#genummerde-en-ongenummerde-lijsten"
	} },
	payload: (e) => ({ prefix: S(e.textContent ?? "").trim() }),
	rule: x.PARAGRAPH_SHOULD_NOT_RESEMBLE_LIST,
	scope: "document",
	selector: m.PARAGRAPH,
	severity: h.INFO
}), qt = {
	[x.PARAGRAPH_SHOULD_NOT_BE_EMPTY]: vt,
	[x.PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_BOLD]: Vt,
	[x.PARAGRAPH_SHOULD_NOT_BE_ENTIRELY_ITALIC]: Ht,
	[x.PARAGRAPH_SHOULD_NOT_CONTAIN_EMPTY_FORMATTING]: Ut,
	[x.PARAGRAPH_SHOULD_NOT_CONTAIN_MULTIPLE_TEXT_BLOCKS]: Wt,
	[x.PARAGRAPH_SHOULD_NOT_CONTAIN_UNDERLINED_TEXT]: Gt,
	[x.PARAGRAPH_SHOULD_NOT_RESEMBLE_HEADING]: Bt,
	[x.PARAGRAPH_SHOULD_NOT_RESEMBLE_LIST]: Kt
}, C = {
	TABLE_CAPTION_SHOULD_NOT_BE_EMPTY: "TABLE_CAPTION_SHOULD_NOT_BE_EMPTY",
	TABLE_CELL_SHOULD_NOT_BE_EMPTY: "TABLE_CELL_SHOULD_NOT_BE_EMPTY",
	TABLE_MUST_HAVE_HEADINGS: "TABLE_MUST_HAVE_HEADINGS",
	TABLE_MUST_HAVE_MULTIPLE_ROWS: "TABLE_MUST_HAVE_MULTIPLE_ROWS"
}, Jt = g({
	condition: y,
	documentationId: "97c6b3f1-d6c7-4ed1-9ddf-a167a0bd56fa",
	messages: { nl: {} },
	rule: C.TABLE_CAPTION_SHOULD_NOT_BE_EMPTY,
	scope: "element",
	selector: m.TABLE_CAPTION,
	severity: h.INFO
}), Yt = g({
	condition: y,
	documentationId: "a084b29d-120b-4ee2-97da-316e3e383cdf",
	messages: { nl: {} },
	rule: C.TABLE_CELL_SHOULD_NOT_BE_EMPTY,
	scope: "element",
	selector: m.TABLE_CELL,
	severity: h.INFO
}), w = (e) => [...e.querySelectorAll(m.TABLE_ROW)], Xt = (e) => {
	let [t] = w(e);
	return t !== void 0 && [...t.children].every((e) => e.matches(m.TABLE_HEADER));
}, Zt = (e) => w(e).every((e) => e.firstElementChild?.matches(m.TABLE_HEADER) === !0), Qt = g({
	condition: (e) => w(e).length === 0 || Xt(e) || Zt(e),
	corrections: [{
		execute: (e) => () => {
			let [t] = w(e);
			if (t) for (let e of t.children) Ae(e, "th");
		},
		label: {
			en: "Make first row a header row",
			nl: "Eerste rij omzetten naar koprij"
		}
	}],
	documentationId: "ce51022e-eff9-454c-97ec-9c19ff86c18b",
	messages: { nl: {} },
	rule: C.TABLE_MUST_HAVE_HEADINGS,
	scope: "element",
	selector: m.TABLE,
	severity: h.WARNING
}), $t = { nl: {} }, en = 2, tn = g({
	condition: (e) => w(e).length >= en,
	corrections: [{
		execute: (e) => () => {
			let [t] = w(e);
			if (!t) return;
			let n = e.ownerDocument.createElement("tr");
			n.append(...Array.from(t.children, () => e.ownerDocument.createElement("td"))), (e.querySelector("tbody") ?? e).append(n);
		},
		label: {
			en: "Add row",
			nl: "Rij toevoegen"
		}
	}],
	documentationId: "0b5efab9-89c7-43d5-bd25-d83c061bfa4c",
	messages: $t,
	rule: C.TABLE_MUST_HAVE_MULTIPLE_ROWS,
	scope: "element",
	selector: m.TABLE,
	severity: h.WARNING
}), nn = {
	[C.TABLE_CAPTION_SHOULD_NOT_BE_EMPTY]: Jt,
	[C.TABLE_CELL_SHOULD_NOT_BE_EMPTY]: Yt,
	[C.TABLE_MUST_HAVE_HEADINGS]: Qt,
	[C.TABLE_MUST_HAVE_MULTIPLE_ROWS]: tn
}, rn = {
	..._,
	...b,
	...it,
	...ct,
	...mt,
	...x,
	...C,
	...yt
}, an = {
	...He,
	...rt,
	...st,
	...pt,
	..._t,
	...qt,
	...nn,
	...St
}, on = new Map([
	{
		id: "71b05efc-a912-4978-a483-f882abf8f7ab",
		solutions: [{
			id: "47dd7a67-10db-4ba0-9915-89f70bae7a62",
			$comment: "Schrijf in de term het woord dat de beschrijving uitlegt.",
			html: "<p class=\"nl-paragraph\">Schrijf in de term het woord dat de beschrijving uitlegt.</p>"
		}],
		subject: "description-list",
		title: "Beschrijving staat bij een lege term",
		explanation: "<p class=\"nl-paragraph\">De term bij deze beschrijving is leeg. Je bezoeker weet dan niet welk woord de beschrijving uitlegt.</p>"
	},
	{
		id: "d43d4831-2d06-460a-980d-d52f4b18e3b6",
		solutions: [{
			id: "d6dd1429-6250-449b-8c14-f85729278d43",
			$comment: "Verwijder de beschrijving",
			html: "<p class=\"nl-paragraph\">Verwijder de lege beschrijving.</p>"
		}, {
			id: "3c73f0b9-d05f-4d64-9af2-e9b09ecbb5a4",
			$comment: "Schrijf de uitleg bij de term.",
			html: "<p class=\"nl-paragraph\">Schrijf de uitleg bij de term.</p>"
		}],
		subject: "description-list",
		title: "Beschrijving is leeg",
		explanation: "<p class=\"nl-paragraph\">Bij de term staat geen uitleg. Je bezoeker weet dan niet wat het woord betekent.</p>"
	},
	{
		id: "17fb0798-7a0a-4900-b963-1cbb77cdcc7b",
		solutions: [{
			id: "adc9814f-48f3-43f9-934f-d7e12a4b77a5",
			$comment: "Verwijder de term",
			html: "<p class=\"nl-paragraph\">Verwijder de lege term.</p>"
		}, {
			id: "9c467047-b0be-46f4-9986-5da72a470357",
			$comment: "Schrijf in de term het woord dat je uitlegt.",
			html: "<p class=\"nl-paragraph\">Schrijf in de term het woord dat je uitlegt.</p>"
		}],
		subject: "description-list",
		title: "Term is leeg",
		explanation: "<p class=\"nl-paragraph\">Deze term heeft geen tekst en geen beschrijving. De term voegt niets toe aan de lijst.</p>"
	},
	{
		id: "5ee9f34a-f0ae-43cf-a99f-08d69ebae5b6",
		solutions: [{
			id: "28c47937-b5bd-4993-9f0a-023fc0af52ee",
			$comment: "Schrijf bij de beschrijving de term die ze uitlegt.",
			html: "<p class=\"nl-paragraph\">Schrijf bij de beschrijving de term die ze uitlegt.</p>"
		}],
		subject: "description-list",
		title: "Alle termen in de definitielijst zijn leeg",
		explanation: "<p class=\"nl-paragraph\">Geen enkele term in deze definitielijst heeft tekst. Je bezoeker weet bij geen enkele beschrijving welk woord ze uitlegt.</p>"
	},
	{
		id: "e012b43e-e5bc-415e-b520-40ee857b7c9d",
		solutions: [{
			id: "5e4a865e-a8e9-475b-83ca-bb89d8a374ac",
			$comment: "Verwijder de vette en cursieve opmaak",
			html: "<p class=\"nl-paragraph\">Verwijder de vette en cursieve opmaak uit de kop.</p>"
		}],
		subject: "heading",
		title: "Kop bevat vette of cursieve tekst",
		explanation: "<p class=\"nl-paragraph\">Een kop valt al op door de opmaak van de kop. Vette of cursieve tekst in de kop geeft extra nadruk die niets toevoegt.</p>"
	},
	{
		id: "e2d23c1f-ca97-4a2e-b82a-511f6a9f5dc3",
		solutions: [{
			id: "ed3aeb08-32d2-44d4-b685-eadb0ece03c7",
			$comment: "Pas de kleur van de tekst of achtergrond aan, voor een contrastratio van ten minste 4,5:1, of 3:1 voor grote tekst.",
			html: "<p class=\"nl-paragraph\">Pas de kleur van de tekst of achtergrond aan, voor een contrastratio van ten minste:</p>\n<ul class=\"ams-unordered-list\" role=\"list\">\n<li class=\"ams-unordered-list__item\">3:1 voor tekst van 24 pixels of groter.</li>\n<li class=\"ams-unordered-list__item\">3:1 voor dikgedrukte tekst van 19 pixels of groter.</li>\n<li class=\"ams-unordered-list__item\">4,5:1 voor de overige tekst.</li>\n</ul>\n<p class=\"nl-paragraph\">Test de contrastratio van je voor- en achtergrondkleur met de <a href=\"https://nldesignsystem.nl/contrast/\" class=\"nl-link\">NL Design System contrasttool</a>.</p>"
		}],
		subject: "heading",
		title: "De koptekst heeft een te laag contrast",
		explanation: "<p class=\"nl-paragraph\">De tekst is niet goed leesbaar omdat de kleur van de tekst te weinig contrasteert met de kleur van de achtergrond. Mensen die kleurenblind of slechtziend zijn, kunnen de tekst hierdoor niet goed lezen.</p>"
	},
	{
		id: "fb095afe-ac78-4a77-97f6-769253aa3a54",
		solutions: [{
			id: "da4b6e8a-2621-4037-8730-6ea7821b0d0e",
			$comment: "Zorg ervoor dat de kop de inhoud eronder beschrijft.",
			html: "<p class=\"nl-paragraph\">Zorg ervoor dat de kop de inhoud eronder beschrijft.</p>"
		}],
		subject: "heading",
		title: "De koptekst geeft niet genoeg informatie",
		explanation: "<p class=\"nl-paragraph\">De koptekst geeft niet genoeg informatie over de content die eronder staat. Goede koppen zijn belangrijk om snel in te kunnen schatten of de informatie die de bezoeker zoekt op de pagina staat.</p>"
	},
	{
		id: "c4ef9fcd-016e-4f8f-aea7-6f7e5bcd6fe2",
		solutions: [{
			id: "b67939a5-91e1-4570-812e-f74fd314a749",
			$comment: "Verwijder de kop",
			html: "<p class=\"nl-paragraph\">Verwijder de lege kop.</p>"
		}, {
			id: "5cf185a4-d719-4a97-b6f6-fd82005abda3",
			$comment: "Voeg een duidelijke koptekst toe.",
			html: "<p class=\"nl-paragraph\">Voeg een duidelijke koptekst toe.</p>"
		}],
		subject: "heading",
		title: "Kop heeft geen inhoud",
		explanation: "<p class=\"nl-paragraph\">Er is een kop zonder inhoud.</p>"
	},
	{
		id: "d6dbbd5b-fe0e-4a8e-b463-ab838434b134",
		solutions: [{
			id: "6b5d1113-fbfa-41ea-8545-a178b245f76d",
			$comment: "Plaats een beschrijvende koptekst voor de pagina in de kop van niveau 1.",
			html: "<p class=\"nl-paragraph\">Plaats een beschrijvende koptekst voor de pagina in de kop van niveau 1.</p>"
		}],
		subject: "heading",
		title: "Kop van niveau 1 geeft niet genoeg informatie over de inhoud van de pagina",
		explanation: "<p class=\"nl-paragraph\">De tekst in de kop van niveau 1 geeft niet genoeg informatie over de inhoud van de pagina. Kopniveau 1 is de belangrijkste koptekst op de pagina en helpt bezoekers inschatten welke content er op de pagina staat.</p>"
	},
	{
		id: "0f185b42-34f9-4c50-a3fb-4d0d384d62bf",
		solutions: [{
			id: "5b9da4ce-4a1d-4d21-ae56-158c79683048",
			$comment: "Verander in kopniveau 2",
			html: "<p class=\"nl-paragraph\">Gebruik een kop van niveau 1 als eerste koptekst op de pagina. Pas het niveau van de andere kopteksten op de pagina aan.</p>"
		}],
		subject: "heading",
		title: "Meer dan één kop van niveau 1 op de pagina",
		explanation: "<p class=\"nl-paragraph\">Er is meer dan één kop van niveau 1 op de pagina. De tekst in een kop van niveau 1 beschrijft de content op de pagina. Gebruik daarom altijd maar één kop van niveau 1 per pagina.</p>"
	},
	{
		id: "8098ec60-6e7b-435f-9727-499a7f723cda",
		solutions: [{
			id: "d2ad7394-532a-4d32-87b3-fbce82dff0ab",
			$comment: "Voeg een koptekst van niveau 1 toe aan het begin van de pagina.",
			html: "<p class=\"nl-paragraph\">Voeg een koptekst van niveau 1 toe aan het begin van de pagina.</p>"
		}],
		subject: "heading",
		title: "Geen kop van niveau 1 op de pagina",
		explanation: "<p class=\"nl-paragraph\">Er is geen kop van niveau 1 op de pagina. De koptekst in de kop van niveau 1 beschrijft de inhoud van de pagina en is daarom een belangrijk navigatiemiddel voor bezoekers die gebruikmaken van hulpsoftware.</p>"
	},
	{
		id: "aa16aadc-a188-44e5-b8f7-b78ccbb7a6b9",
		solutions: [{
			id: "b0c4ad2b-f260-40d3-a866-aa38b325d154",
			$comment: "Zorg ervoor dat de paginatitel en de koptekst in kopniveau 1 hetzelfde zijn.",
			html: "<p class=\"nl-paragraph\">Zorg ervoor dat de paginatitel en de koptekst in kopniveau 1 hetzelfde zijn.</p>"
		}],
		subject: "heading",
		title: "Koptekst in kopniveau 1 is niet hetzelfde als de paginatitel",
		explanation: "<p class=\"nl-paragraph\">De koptekst in de kop van niveau 1 komt niet overeen met de paginatitel in het <code class=\"nl-code\" dir=\"ltr\" translate=\"no\">title</code>-element in de <code class=\"nl-code\" dir=\"ltr\" translate=\"no\">head</code> van de pagina. De paginatitel is de tekst die in het browsertabblad staat en is een belangrijk navigatiemiddel voor bezoekers die gebruikmaken van hulpsoftware. Het is daarom verwarrend als de paginatitel en de eerste koptekst op de pagina niet hetzelfde zijn.</p>"
	},
	{
		id: "016811b4-980c-4f23-9034-42d4e83585a3",
		solutions: [{
			id: "066bc53c-6848-4db6-b852-a8e6cbd7dd62",
			$comment: "Geef aan welke taal dit stuk tekst heeft.",
			html: "<p class=\"nl-paragraph\">Geef aan welke taal dit stuk tekst heeft.</p>"
		}, {
			id: "ccec3484-8d50-49bc-829e-55184fffbdf0",
			$comment: "Vertaal de tekst naar de hoofdtaal van de pagina.",
			html: "<p class=\"nl-paragraph\">Vertaal de tekst naar de hoofdtaal van de pagina.</p>"
		}],
		subject: "heading",
		title: "Koptekst heeft een andere taal dan de taal die is aangegeven",
		explanation: "<p class=\"nl-paragraph\">De koptekst heeft een andere taal dan de tekst eromheen, maar de pagina geeft die taal niet aan. Een screenreader leest de tekst daarom niet voor in de taal van de tekst.</p>"
	},
	{
		id: "586da28e-8e70-4844-a0dd-61eb4ecd7017",
		solutions: [{
			id: "6581c26a-13b9-482d-a433-147f29110227",
			$comment: "Verander in een alinea",
			html: "<p class=\"nl-paragraph\">Verander de kop in een gewone alinea.</p>"
		}, {
			id: "9b40ed7f-74d9-46df-8e0c-fa87582a05c0",
			$comment: "Gebruik een citaatblok als de tekst een citaat is.",
			html: "<p class=\"nl-paragraph\">Wil je een tekst uitlichten omdat het een citaat is? Gebruik dan een citaatblok.</p>"
		}],
		subject: "heading",
		title: "Kop gebruikt voor grotere tekst, maar de tekst is geen kop",
		explanation: "<p class=\"nl-paragraph\">De tekst is geen kop voor de content eronder, maar is wel als koptekst opgemaakt. Dit is verwarrend voor bezoekers die gebruikmaken van een screenreader, want de screenreader leest de tekst voor als koptekst.</p>"
	},
	{
		id: "2bd2f0a4-fa95-4ce5-8e16-1dfd7d959193",
		solutions: [{
			id: "b54d2300-40dc-40e0-a1b9-2b05ce2be165",
			$comment: "Verander het kopniveau",
			html: "<p class=\"nl-paragraph\">Sla geen kopniveaus over.</p>"
		}],
		subject: "heading",
		title: "Koppen slaan een of meer niveaus over",
		explanation: "<p class=\"nl-paragraph\">De koppen slaan een of meer niveaus over. De kopniveaus op een pagina geven structuur aan de content op de pagina en zijn daarom een belangrijk navigatiemiddel voor bezoekers die gebruikmaken van hulpsoftware. Ga je een niveau dieper, sla dan geen niveau over: na een kop 2 komt een kop 3. Terug naar een hoger niveau mag wel in één keer, bijvoorbeeld van een kop 4 naar een kop 2.</p>"
	},
	{
		id: "d43f3487-06f8-4298-9172-be918f62f406",
		solutions: [{
			id: "4a348bca-6488-4592-a51e-af75a13a8439",
			$comment: "Verwijder de link",
			html: "<p class=\"nl-paragraph\">Verwijder de link.</p>"
		}, {
			id: "addf563c-d03d-4f4b-9f0c-c7bf10846b4b",
			$comment: "Voeg een linktekst toe.",
			html: "<p class=\"nl-paragraph\">Voeg een linktekst toe.</p>"
		}],
		subject: "link",
		title: "Er is geen linktekst voor hulpsoftware beschikbaar",
		explanation: "<p class=\"nl-paragraph\">De link heeft geen inhoud en daardoor is er geen linktekst aanwezig voor hulpsoftware. Hierdoor weten gebruikers die gebruik maken van een screenreader niet waar de link naartoe gaat.</p>"
	},
	{
		id: "a164eb81-92c1-4378-aad1-5a9e512d90d9",
		solutions: [{
			id: "6d4fc363-ceff-4fd4-ba4a-b164e6e15f49",
			$comment: "Pas de kleur van de tekst of achtergrond aan, voor een contrastratio van ten minste 4,5:1, of 3:1 voor grote tekst.",
			html: "<p class=\"nl-paragraph\">Pas de kleur van de tekst of achtergrond aan, voor een contrastratio van ten minste:</p>\n<ul class=\"ams-unordered-list\" role=\"list\">\n<li class=\"ams-unordered-list__item\">3:1 voor tekst van 24 pixels of groter.</li>\n<li class=\"ams-unordered-list__item\">3:1 voor dikgedrukte tekst van 19 pixels of groter.</li>\n<li class=\"ams-unordered-list__item\">4,5:1 voor de overige tekst.</li>\n</ul>\n<p class=\"nl-paragraph\">Test de contrastratio van je voor- en achtergrondkleur met de <a href=\"https://nldesignsystem.nl/contrast/\" class=\"nl-link\">NL Design System contrasttool</a>.</p>"
		}],
		subject: "link",
		title: "De linktekst heeft een te laag contrast",
		explanation: "<p class=\"nl-paragraph\">De tekst is niet goed leesbaar omdat de kleur van de tekst te weinig contrasteert met de kleur van de achtergrond. Mensen die kleurenblind of slechtziend zijn, kunnen de tekst hierdoor niet goed lezen.</p>"
	},
	{
		id: "424870f7-c4c5-4822-b74b-9cd1f6e30d29",
		solutions: [{
			id: "29e4a294-72c6-4168-9148-559f9e4af096",
			$comment: "Zorg ervoor dat de linktekst beschrijft waar de bezoeker naartoe gaat.",
			html: "<p class=\"nl-paragraph\">Zorg ervoor dat de linktekst beschrijft waar de bezoeker naartoe gaat.</p>"
		}],
		subject: "link",
		title: "De linktekst geeft niet voldoende informatie",
		explanation: "<p class=\"nl-paragraph\">De tekst in de link beschrijft niet voldoende waar de link naartoe gaat. Dit is verwarrend voor screenreadergebruikers. Zij kunnen met de Tab-toets langs links en knoppen navigeren, maar missen dan de context van andere tekst die informatie geeft over waar de link naartoe gaat.</p>"
	},
	{
		id: "e1e7a57c-e261-437e-96bd-e8bef2316dc4",
		solutions: [{
			id: "afe816dc-0ee5-4267-815d-55f7b173dffe",
			$comment: "Zorg ervoor dat de link duidelijk herkenbaar is, bijvoorbeeld door de linktekst te onderstrepen.",
			html: "<p class=\"nl-paragraph\">Zorg ervoor dat de link duidelijk herkenbaar is, bijvoorbeeld door de linktekst te onderstrepen.</p>"
		}],
		subject: "link",
		title: "De linktekst is niet herkenbaar als link",
		explanation: "<p class=\"nl-paragraph\">De tekst is een link, maar het is niet goed zichtbaar dat het een link is. Bezoekers weten daarom niet dat ze op de link kunnen klikken.</p>"
	},
	{
		id: "167ac866-d83d-4b5b-902e-0e7840876ca2",
		solutions: [{
			id: "4512b111-4e60-473d-9159-03047d45ce63",
			$comment: "Zorg ervoor dat de link bereikbaar en bedienbaar is met het toetsenbord.",
			html: "<p class=\"nl-paragraph\">Zorg ervoor dat de link bereikbaar en bedienbaar is met het toetsenbord.</p>"
		}],
		subject: "link",
		title: "De link is niet bedienbaar met het toetsenbord",
		explanation: "<p class=\"nl-paragraph\">De tekst is een link, maar de link is niet bereikbaar en/of bedienbaar met het toetsenbord. Sommige bezoekers kunnen geen muis gebruiken, en kunnen hierdoor de link nu ook niet openen.</p>"
	},
	{
		id: "60a9635b-5dc9-4b8f-9491-e79c83338466",
		solutions: [{
			id: "5aa10801-b812-4540-94b7-77dc70713c81",
			$comment: "Geef aan welke taal dit stuk tekst heeft.",
			html: "<p class=\"nl-paragraph\">Geef aan welke taal dit stuk tekst heeft.</p>"
		}, {
			id: "e97a0b69-8efa-4b29-a372-cab7912963ba",
			$comment: "Vertaal de tekst naar de hoofdtaal van de pagina.",
			html: "<p class=\"nl-paragraph\">Vertaal de tekst naar de hoofdtaal van de pagina.</p>"
		}],
		subject: "link",
		title: "Linktekst heeft een andere taal dan de taal die is aangegeven",
		explanation: "<p class=\"nl-paragraph\">De linktekst heeft een andere taal dan de tekst er omheen, maar dat is niet aangegeven. Een screenreader leest de tekst daarom niet voor in de taal van de tekst.</p>"
	},
	{
		id: "1cca2df8-1d99-4c06-8573-5926a876717c",
		solutions: [{
			id: "9d2c535a-ea16-4850-98eb-c8a6d6824786",
			$comment: "Zorg ervoor dat de link een duidelijke focusrand of focusstijl heeft.",
			html: "<p class=\"nl-paragraph\">Zorg ervoor dat de link een duidelijke focusrand of focusstijl heeft.</p>"
		}],
		subject: "link",
		title: "De link heeft geen zichtbare focusrand",
		explanation: "<p class=\"nl-paragraph\">Het is niet zichtbaar wanneer de link toetsenbordfocus heeft. Bezoekers die met het toetsenbord navigeren, kunnen daardoor niet zien of de link focus heeft.</p>"
	},
	{
		id: "6fa9cdb8-452e-4953-8693-d5d722e662b5",
		solutions: [{
			id: "f16e70fc-5352-441a-825a-e310dd327593",
			$comment: "Pas de kleur van de tekst of achtergrond aan",
			html: "<p class=\"nl-paragraph\">Pas de kleur van de tekst of achtergrond aan, voor een contrastratio van ten minste:</p>\n<ul class=\"ams-unordered-list\" role=\"list\">\n<li class=\"ams-unordered-list__item\">3:1 voor tekst van 24 pixels of groter.</li>\n<li class=\"ams-unordered-list__item\">3:1 voor dikgedrukte tekst van 19 pixels of groter.</li>\n<li class=\"ams-unordered-list__item\">4,5:1 voor de overige tekst.</li>\n</ul>\n<p class=\"nl-paragraph\">Dit geldt zowel voor het teken of cijfer dat de ordening aangeeft, als de tekst in het lijst-item.</p>\n<p class=\"nl-paragraph\">Test de contrastratio van je voor- en achtergrondkleur met de <a href=\"https://nldesignsystem.nl/contrast/\" class=\"nl-link\">NL Design System contrasttool</a>.</p>"
		}],
		subject: "ordered-list",
		title: "Tekst in de opsomming heeft een te laag contrast",
		explanation: "<p class=\"nl-paragraph\">De tekst is niet goed leesbaar omdat de kleur van de tekst te weinig contrasteert met de kleur van de achtergrond. Mensen die kleurenblind of slechtziend zijn, kunnen de tekst hierdoor niet goed lezen.</p>"
	},
	{
		id: "d7c09976-3560-4e91-adcb-f2f97221cf65",
		solutions: [{
			id: "b3e08e74-4aef-474f-abd6-6068ecbf7e72",
			$comment: "Verwijder het lijst-item",
			html: "<p class=\"nl-paragraph\">Verwijder het lege lijst-item.</p>"
		}, {
			id: "42058ab9-bca3-44b7-aeb7-5c51283fd378",
			$comment: "Schrijf tekst in het lijst-item.",
			html: "<p class=\"nl-paragraph\">Schrijf tekst in het lijst-item.</p>"
		}],
		subject: "ordered-list",
		title: "Lijst-item is leeg",
		explanation: "<p class=\"nl-paragraph\">Een screenreader telt het lege lijst-item mee en leest het voor zonder tekst.</p>"
	},
	{
		id: "550516c3-0a31-4b3d-b03c-330e6ea34706",
		solutions: [{
			id: "2d53683a-c4a9-4c35-8705-f0c6ea595b83",
			$comment: "Geef aan welke taal dit stuk tekst heeft",
			html: "<p class=\"nl-paragraph\">Geef aan welke taal dit stuk tekst heeft.</p>"
		}, {
			id: "7d726a7c-a780-4dd2-a94d-3ced78e22139",
			$comment: "Vertaal de tekst naar de hoofdtaal van de pagina",
			html: "<p class=\"nl-paragraph\">Vertaal de tekst naar de hoofdtaal van de pagina.</p>"
		}],
		subject: "ordered-list",
		title: "Tekst in de opsomming heeft een andere taal dan de taal die is aangegeven",
		explanation: "<p class=\"nl-paragraph\">Tekst in de opsomming is in een andere taal dan de tekst er omheen, maar dat is niet aangegeven. Een screenreader leest de tekst daarom niet in de juiste taal voor.</p>"
	},
	{
		id: "052b29ce-9583-4ffa-b14f-53ea1cb43bf5",
		solutions: [{
			id: "fbb7eea3-6aa7-4793-8ffa-18e11abd2e2d",
			$comment: "Maak de tekst op als lijst",
			html: "<p class=\"nl-paragraph\">Maak gebruik van de optie in je editor om tekst op te maken als lijst.</p>"
		}],
		subject: "ordered-list",
		title: "De opsomming bestaat niet uit een lijst-element en lijst-items",
		explanation: "<p class=\"nl-paragraph\">De opsomming is niet opgemaakt als een echte lijst, maar met zelf getypte tekens. Hierdoor is de opsomming niet herkenbaar als lijst voor bezoekers die gebruik maken van een screenreader.</p>"
	},
	{
		id: "6d61fe26-eda8-40b7-898f-a84ba58562f6",
		solutions: [{
			id: "da9afe7a-bd04-4aab-86e5-90aa7ba27111",
			$comment: "Pas de kleur van de tekst of achtergrond aan, zodat de contrastratio ten minste 4,5:1 is.",
			html: "<p class=\"nl-paragraph\">Pas de kleur van de tekst of achtergrond aan, zodat de contrastratio ten minste 4,5:1 is.</p>"
		}],
		subject: "paragraph",
		title: "De tekst heeft een te laag contrast",
		explanation: "<p class=\"nl-paragraph\">De tekst is niet goed leesbaar omdat de kleur van de tekst te weinig contrasteert met de kleur van de achtergrond. Mensen die kleurenblind of slechtziend zijn, kunnen de tekst hierdoor niet goed lezen.</p>",
		relatedguidelines: "<p class=\"nl-paragraph\">NL Design System richtlijnen:</p>\n<ul class=\"ams-unordered-list\" role=\"list\">\n<li class=\"ams-unordered-list__item\"><a href=\"https://nldesignsystem.nl/richtlijnen/stijl/kleuren/contrast-tekst/\" class=\"nl-link\">Design: Zorg voor voldoende kleurcontrast voor tekst tegen de achtergrond</a></li>\n<li class=\"ams-unordered-list__item\"><a href=\"https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/kleurgebruik-in-tekst/\" class=\"nl-link\">Content: Gebruik van kleur in tekst</a></li>\n</ul>"
	},
	{
		id: "aeb01c78-8633-47bc-8fff-7aa1eec10130",
		solutions: [
			{
				id: "c105953a-7124-421c-b4ce-1999ffe1793f",
				$comment: "Gebruik de optie om tekst schuingedrukt te maken alleen voor de belangrijkste woorden of zinnen die extra aandacht moeten krijgen.",
				html: "<p class=\"nl-paragraph\">Gebruik de optie om tekst schuingedrukt te maken alleen voor de belangrijkste woorden of zinnen die extra aandacht moeten krijgen.</p>"
			},
			{
				id: "37f5e3a8-f7aa-4a9e-80c1-967bc5079b87",
				$comment: "Verander in een Lead Paragraph",
				html: "<p class=\"nl-paragraph\">Wil je de hele alinea anders stylen omdat het de introductie van de pagina is? Gebruik dan de Lead Paragraph variant.</p>"
			},
			{
				id: "77bb06bc-47df-4d55-9902-48f641399160",
				$comment: "Zet de tekst in een citaatblok zonder schuingedrukte opmaak.",
				html: "<p class=\"nl-paragraph\">Wil je de hele alinea anders vormgeven omdat de tekst een citaat is? Verwijder dan de schuingedrukte opmaak in de alinea en zet de tekst in een citaatblok.</p>"
			}
		],
		subject: "paragraph",
		title: "Hele alinea is schuingedrukt",
		explanation: "<p class=\"nl-paragraph\">De hele alinea is schuingedrukt. Hierdoor krijgt de tekst in code een andere betekenis, namelijk dat de tekst extra nadruk nodig heeft.</p>"
	},
	{
		id: "a023d975-1365-4057-bb23-d4c23bb52784",
		solutions: [{
			id: "6ecd0339-9464-429b-964c-078ff1b8bea9",
			$comment: "Verwijder de alinea",
			html: "<p class=\"nl-paragraph\">Verwijder de lege alinea.</p>"
		}],
		subject: "paragraph",
		title: "Alinea heeft geen inhoud",
		explanation: "<p class=\"nl-paragraph\">Er is een alinea zonder inhoud.</p>"
	},
	{
		id: "3f813e8f-216d-4ffa-b928-9f2af13f8ef5",
		solutions: [{
			id: "50e14f8a-f248-4c6f-bc76-5e1e79347514",
			$comment: "Verwijder de lege opmaak",
			html: "<p class=\"nl-paragraph\">Verwijder de lege opmaak.</p>"
		}],
		subject: "paragraph",
		title: "Lege opmaak in de tekst",
		explanation: "<p class=\"nl-paragraph\">Het gaat om opmaak zonder woorden erin, bijvoorbeeld vet of een markering. Je bezoeker ziet die niet, maar hulpsoftware kan de opmaak wel tegenkomen.</p>"
	},
	{
		id: "791abb4e-8e26-44d4-9478-900525b34740",
		solutions: [{
			id: "15ef7f3a-280e-486f-ac2b-fd8e605d5bbd",
			$comment: "Geef aan welke taal dit stuk tekst heeft.",
			html: "<p class=\"nl-paragraph\">Geef aan welke taal dit stuk tekst heeft.</p>"
		}, {
			id: "e3dab036-5a90-498e-b70f-6330c7d29bc6",
			$comment: "Vertaal de tekst naar de hoofdtaal van de pagina.",
			html: "<p class=\"nl-paragraph\">Vertaal de tekst naar de hoofdtaal van de pagina.</p>"
		}],
		subject: "paragraph",
		title: "Tekst heeft een andere taal dan de taal die is aangegeven",
		explanation: "<p class=\"nl-paragraph\">De tekst heeft een andere taal dan de tekst er omheen, maar dat is niet aangegeven. Een screenreader leest de tekst daarom niet voor in de taal van de tekst.</p>"
	},
	{
		id: "70e82a45-5dad-4615-b1b2-cc4c6b6a7e89",
		solutions: [{
			id: "fb4a51ac-9462-4d15-98c9-d007269b974a",
			$comment: "Maak aparte alinea's",
			html: "<p class=\"nl-paragraph\">Plaats ieder tekstblok in een eigen alinea.</p>"
		}],
		subject: "paragraph",
		title: "Meerdere tekstblokken in één alinea",
		explanation: "<p class=\"nl-paragraph\">Meerdere tekstblokken zijn alleen gescheiden met witregels, in plaats van dat ze ieder als aparte alinea zijn opgemaakt. Hierdoor is er in code geen onderscheid tussen de tekstblokken. Een screenreader mist daardoor natuurlijke pauze-momenten in de tekst tijdens het voorlezen. Daarnaast kan een screenreadergebruiker niet met een sneltoets naar het volgende tekstblok gaan, omdat de tekstblokken samen als één alinea opgemaakt zijn.</p>"
	},
	{
		id: "eaff75d3-c9ae-4a03-81b0-05050d7d8b5a",
		solutions: [{
			id: "89e584a4-f1a9-4a55-a785-e68494af52a7",
			$comment: "Verander in een kop",
			html: "<p class=\"nl-paragraph\">Verander de alinea in een kop.</p>"
		}, {
			id: "3c92684e-62b1-4d69-b621-de17081e08d3",
			$comment: "Verwijder de vette opmaak",
			html: "<p class=\"nl-paragraph\">Verwijder de vette opmaak als de tekst geen kop is.</p>"
		}],
		subject: "paragraph",
		title: "Alinea ziet eruit als een kop",
		explanation: "<p class=\"nl-paragraph\">De alinea is kort en helemaal vet. Een screenreader herkent de tekst niet als kop. Wie met sneltoetsen door de koppen gaat, komt deze tekst niet tegen.</p>"
	},
	{
		id: "af5a0a05-bf3a-4218-b0de-f635f00a1456",
		solutions: [{
			id: "e7347d49-e751-4f82-9105-0f8ef77e3bba",
			$comment: "Verander in een opsomming",
			html: "<p class=\"nl-paragraph\">Verander de regels in een opsomming.</p>"
		}, {
			id: "77ec1d80-1931-40f3-bf4a-502cdffb98c6",
			$comment: "Verander in een genummerde lijst",
			html: "<p class=\"nl-paragraph\">Verander de regels in een genummerde lijst.</p>"
		}],
		subject: "paragraph",
		title: "Regels zien eruit als een lijst",
		explanation: "<p class=\"nl-paragraph\">Elke regel begint met een getypt teken, zoals een streepje of een nummer. Hulpsoftware herkent dat niet als lijst.</p>"
	},
	{
		id: "d9c53eaf-16dd-42eb-bcc4-7d9f97283309",
		solutions: [
			{
				id: "74aecf37-a8b4-4f1e-bb94-ece433dae463",
				$comment: "Verander in een kop",
				html: "<p class=\"nl-paragraph\">Wil je een kop toevoegen boven een sectie? Gebruik dan een kop van het juiste niveau.</p>"
			},
			{
				id: "1fe5239b-fc3f-4855-b25f-e2f5e12fe754",
				$comment: "Gebruik de optie om tekst dikgedrukt te maken alleen voor de woorden of zinnen die extra aandacht nodig hebben.",
				html: "<p class=\"nl-paragraph\">Gebruik de optie om tekst dikgedrukt te maken alleen voor de woorden of zinnen die extra aandacht nodig hebben.</p>"
			},
			{
				id: "30bbfc7a-5416-4526-a96d-3483fe3ca3a6",
				$comment: "Verander in een Lead Paragraph",
				html: "<p class=\"nl-paragraph\">Wil je de hele alinea een ander design geven omdat het de introductietekst is? Gebruik dan de Lead Paragraph variant.</p>"
			}
		],
		subject: "paragraph",
		title: "Hele alinea is dikgedrukt",
		explanation: "<p class=\"nl-paragraph\">De hele alinea is dikgedrukt. Hierdoor krijgt de tekst in code een andere betekenis, namelijk dat de tekst belangrijker is dan tekst die niet dikgedrukt is.</p>"
	},
	{
		id: "fe56a126-ed5b-406f-8240-fedd5b25d7cd",
		solutions: [{
			id: "e9754076-2d72-48f5-a64f-ca05a875e0b0",
			$comment: "Verwijder de onderstreping",
			html: "<p class=\"nl-paragraph\">Haal de onderstreping weg.</p>"
		}, {
			id: "7d6268c4-7e5f-4db1-ae8d-2717e10c832b",
			$comment: "Benadruk tekst op een andere manier, bijvoorbeeld door de tekst dik- of schuingedrukt te maken.",
			html: "<p class=\"nl-paragraph\">Benadruk tekst op een andere manier, bijvoorbeeld door de tekst dik- of schuingedrukt te maken.</p>"
		}],
		subject: "paragraph",
		title: "Tekst is onderstreept",
		explanation: "<p class=\"nl-paragraph\">De tekst is onderstreept, maar geen link. Bezoekers verwachten dat onderstreepte woorden in een zin links zijn waar ze op kunnen klikken.</p>"
	},
	{
		id: "97c6b3f1-d6c7-4ed1-9ddf-a167a0bd56fa",
		solutions: [{
			id: "dec7dd0b-0bac-4acd-9395-e2b22f2647e2",
			$comment: "Vul het bijschrift in",
			html: "<p class=\"nl-paragraph\">Schrijf in het bijschrift waar de tabel over gaat.</p>"
		}],
		subject: "table",
		title: "Bijschrift van de tabel is leeg",
		explanation: "<p class=\"nl-paragraph\">Het bijschrift zegt in een paar woorden waar de tabel over gaat. Is het bijschrift leeg, dan weet de lezer niet waar de tabel over gaat.</p>"
	},
	{
		id: "a084b29d-120b-4ee2-97da-316e3e383cdf",
		solutions: [{
			id: "c17be727-98df-4bce-9a38-8c0b23990ce1",
			$comment: "Vul de cel in",
			html: "<p class=\"nl-paragraph\">Vul de cel in. Heb je voor deze cel geen gegevens, schrijf dan “geen” of “niet van toepassing”.</p>"
		}],
		subject: "table",
		title: "Tabelcel is leeg",
		explanation: "<p class=\"nl-paragraph\">Bij een lege cel weet de lezer niet of er gegevens ontbreken, of dat er niets in hoort.</p>"
	},
	{
		id: "2b68e510-594f-48b2-854f-c33ea399c961",
		solutions: [{
			id: "5d35b774-692d-43c1-8183-82c055d23794",
			$comment: "Splits de tabel",
			html: "<p class=\"nl-paragraph\">Splits de tabel in meerdere eenvoudige tabellen.</p>"
		}],
		subject: "table",
		title: "Tabel heeft samengevoegde cellen",
		explanation: "<p class=\"nl-paragraph\">Een samengevoegde cel loopt over meer dan één kolom of rij. Een screenreader leest bij elke cel de kop van de kolom en de rij voor. Volgens de richtlijn Tabellen kunnen samengevoegde cellen een tabel minder toegankelijk maken.</p>"
	},
	{
		id: "46448cfb-a158-4fd8-93e3-1e9996b6cbd5",
		solutions: [{
			id: "8f859040-bbb2-498a-ac8b-0a71697c7074",
			$comment: "Maak van de eerste kolom een kopkolom",
			html: "<p class=\"nl-paragraph\">Zegt de eerste kolom waar de rij over gaat? Maak er dan een kopkolom van.</p>"
		}],
		subject: "table",
		title: "Tabel heeft geen kopkolom",
		explanation: "<p class=\"nl-paragraph\">De kopkolom is de eerste kolom van de tabel. Daarin staat waar elke rij over gaat. Een screenreader leest bij elke cel de kop van de rij voor. Niet elke tabel heeft een kopkolom nodig. Zegt de eerste kolom niet waar de rij over gaat, dan is een koprij genoeg.</p>"
	},
	{
		id: "ce51022e-eff9-454c-97ec-9c19ff86c18b",
		solutions: [{
			id: "91905c23-3668-49a3-8cc0-856dc8ddf42e",
			$comment: "Maak van de eerste rij een koprij",
			html: "<p class=\"nl-paragraph\">Maak van de eerste rij een koprij.</p>"
		}],
		subject: "table",
		title: "Tabel heeft geen koprij",
		explanation: "<p class=\"nl-paragraph\">De koprij is de bovenste rij van de tabel. Daarin staat waar elke kolom over gaat. Een screenreader leest bij elke cel de kop van de kolom voor. Zonder koprij weet de lezer niet bij welke kolom een cel hoort.</p>"
	},
	{
		id: "0b5efab9-89c7-43d5-bd25-d83c061bfa4c",
		solutions: [{
			id: "8ff21dad-b9e5-421e-af8f-c4cf5b93cb5c",
			$comment: "Voeg een rij toe",
			html: "<p class=\"nl-paragraph\">Voeg rijen toe met de gegevens die je wilt vergelijken.</p>"
		}, {
			id: "027ef5b8-fec4-48ec-8a01-115b0808f394",
			$comment: "Zet de inhoud in gewone tekst",
			html: "<p class=\"nl-paragraph\">Zet de inhoud van de tabel in gewone tekst.</p>"
		}],
		subject: "table",
		title: "Tabel heeft minder dan twee rijen",
		explanation: "<p class=\"nl-paragraph\">Met een tabel laat je het verband zien tussen gegevens in rijen en kolommen. Een tabel met één rij heeft geen gegevens om te vergelijken. Bestaat de tabel alleen uit een koprij, dan staan er helemaal geen gegevens in. Een screenreader meldt toch dat er een tabel is, en noemt bij elke cel de rij en de kolom. Dat is verwarrend voor de lezer.</p>"
	},
	{
		id: "3ccb42d6-2ef8-4c24-ac25-4a9beb3d234a",
		solutions: [{
			id: "3daee841-3202-44a8-8ff8-1ff3aec5ad72",
			$comment: "Pas het contrast aan",
			html: "<p class=\"nl-paragraph\">Pas de kleur van het opsommingsteken of de achtergrond aan, zodat de contrastratio ten minste 3:1 is.</p>"
		}],
		subject: "unordered-list",
		title: "Opsommingsteken heeft een te laag contrast",
		explanation: "<p class=\"nl-paragraph\">Het opsommingsteken van het lijst-item heeft een te laag contrast. Mensen die kleurenblind of slechtziend zijn zien hierdoor niet goed dat het om een opsomming gaat.</p>"
	},
	{
		id: "fc38c290-658a-4b1c-ae6f-eac5eb0fb629",
		solutions: [{
			id: "d91bf650-c591-4206-8767-47caff334a12",
			$comment: "Pas het contrast aan",
			html: "<p class=\"nl-paragraph\">Pas de kleur van de tekst of achtergrond aan, zodat de contrastratio ten minste 4,5:1 is.</p>"
		}],
		subject: "unordered-list",
		title: "Tekst in de opsomming heeft een te laag contrast",
		explanation: "<p class=\"nl-paragraph\">De tekst is niet goed leesbaar omdat de kleur van de tekst te weinig contrasteert met de kleur van de achtergrond. Mensen die kleurenblind of slechtziend zijn kunnen de tekst hierdoor niet goed lezen.</p>"
	},
	{
		id: "bfba7c3e-c172-43bd-9c45-e4e1699e3b8d",
		solutions: [{
			id: "f818917f-0579-4e46-9447-42afc2907175",
			$comment: "Verwijder het lijst-item",
			html: "<p class=\"nl-paragraph\">Verwijder het lege lijst-item.</p>"
		}, {
			id: "490a44e0-3c86-4786-abd5-ae299cf13d86",
			$comment: "Schrijf tekst in het lijst-item.",
			html: "<p class=\"nl-paragraph\">Schrijf tekst in het lijst-item.</p>"
		}],
		subject: "unordered-list",
		title: "Lijst-item is leeg",
		explanation: "<p class=\"nl-paragraph\">Een screenreader telt het lege lijst-item mee en leest het voor zonder tekst.</p>"
	},
	{
		id: "df01b322-bdd6-4989-947c-d61d429fcd75",
		solutions: [{
			id: "246c8003-9739-4786-bf0b-6605823a5fee",
			$comment: "Geef aan welke taal dit stuk tekst heeft",
			html: "<p class=\"nl-paragraph\">Geef aan welke taal dit stuk tekst heeft.</p>"
		}, {
			id: "33562646-8021-4ed2-b65d-d9eb8bbb9e26",
			$comment: "Vertaal de tekst naar de hoofdtaal van de pagina",
			html: "<p class=\"nl-paragraph\">Vertaal de tekst naar de hoofdtaal van de pagina.</p>"
		}],
		subject: "unordered-list",
		title: "Tekst in de opsomming heeft een andere taal dan de taal die is aangegeven",
		explanation: "<p class=\"nl-paragraph\">De tekst heeft een andere taal dan de tekst er omheen, maar dat is niet aangegeven. Een screenreader leest de tekst daarom niet in de juiste taal voor.</p>"
	},
	{
		id: "fd53f85c-a0bb-45b5-bb92-b8526fa0fd22",
		solutions: [{
			id: "d970f641-5c8b-45ba-b1a2-f0e5200bbf3e",
			$comment: "Maak de tekst op als lijst",
			html: "<p class=\"nl-paragraph\">Maak gebruik van de optie in je editor om tekst op te maken als lijst.</p>"
		}],
		subject: "unordered-list",
		title: "De opsomming bestaat niet uit een lijst-element en lijst-items",
		explanation: "<p class=\"nl-paragraph\">De opsomming is niet opgemaakt als een echte lijst, maar met zelf getypte tekens. Hierdoor is de opsomming niet herkenbaar als lijst voor bezoekers die gebruikmaken van een screenreader.</p>"
	}
].map(({ id: e, explanation: t, solutions: n, title: r }) => [e, {
	explanation: t,
	solutions: n.map(({ html: e }) => e),
	title: r
}])), sn = (e) => e === void 0 ? void 0 : on.get(e), cn = /\{(\w+)\}/g, ln = (e) => {
	let t = document.createElement("span");
	return t.textContent = e, t.innerHTML;
}, un = (e, t) => e.replace(cn, (e, n) => {
	let r = t?.[n];
	return r === void 0 ? e : ln(String(r));
}), dn = (e, t) => e.replace(cn, (e, n) => String(t?.[n] ?? e)), fn = (e, t, n) => e[t] ?? e[n] ?? e.nl, pn = (e, t, n, r, i) => {
	let { explanation: a, href: o, solutions: s, title: c } = fn(e, t, n), l = sn(i);
	return {
		...l,
		title: l?.title ?? c ?? "",
		...a === void 0 ? {} : { explanation: un(a, r) },
		...o === void 0 ? {} : { href: o },
		...s === void 0 ? {} : { solutions: s.map((e) => un(e, r)) }
	};
}, mn = (e, t) => e.flatMap((e) => [...e.querySelectorAll(t)].filter((e) => e instanceof HTMLElement)), hn = (e, t, n) => {
	let r = n === "before" ? "previousElementSibling" : "nextElementSibling", i = [], a = e[r];
	for (; a instanceof HTMLElement && a.matches(t);) i.push(a), a = a[r];
	return i;
}, gn = class {
	#e;
	constructor(e) {
		this.#e = e;
	}
	for(e) {
		return {
			precedingMatches: (t) => this.#t(e, t, "before"),
			precedingSiblingMatches: (t) => hn(e, t, "before"),
			subsequentMatches: (t) => this.#t(e, t, "after"),
			subsequentSiblingMatches: (t) => hn(e, t, "after")
		};
	}
	#t(e, t, n) {
		let r = mn(this.#e, "*"), i = r.indexOf(e);
		return i === -1 ? [] : (n === "before" ? r.slice(0, i).reverse() : r.slice(i + 1)).filter((n) => n.matches(t) && !n.contains(e) && !e.contains(n));
	}
}, _n = (e, { fallbackLocale: t, locale: n }, r) => e === void 0 ? {} : { label: dn(fn(e, n, t), r) }, vn = (e, t, n, r) => {
	if (e.scope === "element") {
		let { condition: i, corrections: a, focus: o, payload: s } = e;
		if (i(t)) return;
		let c = s?.(t);
		return {
			corrections: a?.map(({ execute: e, label: i }) => ({
				execute: e(t, n.for(t)),
				..._n(i, r, c)
			})),
			focus: o?.(t),
			payload: c
		};
	}
	let { condition: i, corrections: a, focus: o, payload: s } = e, c = n.for(t);
	if (i(t, c)) return;
	let l = s?.(t, c);
	return {
		corrections: a?.map(({ execute: e, label: n }) => ({
			execute: e(t, c),
			..._n(n, r, l)
		})),
		focus: o?.(t, c),
		payload: l
	};
}, yn = (e, t, n, r) => {
	let i = vn(e, t, n, r);
	if (!i) return;
	let { corrections: a, focus: o, payload: s } = i, { documentationId: c, messages: l, rule: ee, scope: te, severity: u } = e;
	return {
		element: t,
		focus: o,
		messages: pn(l, r.locale, r.fallbackLocale, s, c),
		rule: ee,
		scope: te,
		severity: u,
		...a === void 0 || a.length === 0 ? {} : { corrections: a },
		...s === void 0 ? {} : { payload: s }
	};
}, bn = (e, t, n) => {
	let { severities: r } = n, i = t.filter(({ severity: e }) => r === void 0 || r.includes(e)), a = new gn(e);
	return mn(e, "*").flatMap((e) => i.filter(({ selector: t }) => e.matches(t)).flatMap((t) => yn(t, e, a, n) ?? []));
}, xn = class {
	#e = /* @__PURE__ */ new Map();
	#t;
	#n;
	constructor({ fallbackLocale: e = "nl", locale: t = "nl", validations: n = [] } = {}) {
		this.#t = t, this.#n = e, n.forEach((e) => this.register(e));
	}
	register(e) {
		return this.#e.set(e.rule, e), () => {
			this.#e.get(e.rule) === e && this.#e.delete(e.rule);
		};
	}
	validate(e, { severities: t } = {}) {
		return bn(e, [...this.#e.values()], {
			fallbackLocale: this.#n,
			locale: this.#t,
			...t === void 0 ? {} : { severities: t }
		});
	}
}, T = (e) => (t) => {
	let n = globalThis.customElements;
	n && !n.get(e) && n.define(e, t);
}, Sn = globalThis, Cn = Sn.ShadowRoot && (Sn.ShadyCSS === void 0 || Sn.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, wn = Symbol(), Tn = /* @__PURE__ */ new WeakMap(), En = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== wn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (Cn && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = Tn.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Tn.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, E = (e) => new En(typeof e == "string" ? e : e + "", void 0, wn), D = (e, ...t) => new En(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, wn), Dn = (e, t) => {
	if (Cn) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = Sn.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, On = Cn ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return E(t);
})(e) : e, { is: kn, defineProperty: An, getOwnPropertyDescriptor: jn, getOwnPropertyNames: Mn, getOwnPropertySymbols: Nn, getPrototypeOf: Pn } = Object, Fn = globalThis, In = Fn.trustedTypes, Ln = In ? In.emptyScript : "", Rn = Fn.reactiveElementPolyfillSupport, zn = (e, t) => e, Bn = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? Ln : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, Vn = (e, t) => !kn(e, t), Hn = {
	attribute: !0,
	type: String,
	converter: Bn,
	reflect: !1,
	useDefault: !1,
	hasChanged: Vn
};
Symbol.metadata ??= Symbol("metadata"), Fn.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var O = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = Hn) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && An(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = jn(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? Hn;
	}
	static _$Ei() {
		if (this.hasOwnProperty(zn("elementProperties"))) return;
		let e = Pn(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(zn("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(zn("properties"))) {
			let e = this.properties, t = [...Mn(e), ...Nn(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(On(e));
		} else e !== void 0 && t.push(On(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return Dn(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? Bn : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? Bn : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? Vn)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
O.elementStyles = [], O.shadowRootOptions = { mode: "open" }, O[zn("elementProperties")] = /* @__PURE__ */ new Map(), O[zn("finalized")] = /* @__PURE__ */ new Map(), Rn?.({ ReactiveElement: O }), (Fn.reactiveElementVersions ??= []).push("2.1.2");
// ../../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/lit-html.js
var Un = globalThis, Wn = (e) => e, Gn = Un.trustedTypes, Kn = Gn ? Gn.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, qn = "$lit$", k = `lit$${Math.random().toFixed(9).slice(2)}$`, Jn = "?" + k, Yn = `<${Jn}>`, A = document, Xn = () => A.createComment(""), Zn = (e) => e === null || typeof e != "object" && typeof e != "function", Qn = Array.isArray, $n = (e) => Qn(e) || typeof e?.[Symbol.iterator] == "function", er = "[ 	\n\f\r]", tr = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, nr = /-->/g, rr = />/g, j = RegExp(`>|${er}(?:([^\\s"'>=/]+)(${er}*=${er}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ir = /'/g, ar = /"/g, or = /^(?:script|style|textarea|title)$/i, M = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), N = Symbol.for("lit-noChange"), P = Symbol.for("lit-nothing"), sr = /* @__PURE__ */ new WeakMap(), F = A.createTreeWalker(A, 129);
function cr(e, t) {
	if (!Qn(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return Kn === void 0 ? t : Kn.createHTML(t);
}
var lr = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = tr;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, ee = 0;
		for (; ee < n.length && (o.lastIndex = ee, c = o.exec(n), c !== null);) ee = o.lastIndex, o === tr ? c[1] === "!--" ? o = nr : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = j) : (or.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = j) : o = rr : o === j ? c[0] === ">" ? (o = i ?? tr, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? j : c[3] === "\"" ? ar : ir) : o === ar || o === ir ? o = j : o === nr || o === rr ? o = tr : (o = j, i = void 0);
		let te = o === j && e[t + 1].startsWith("/>") ? " " : "";
		a += o === tr ? n + Yn : l >= 0 ? (r.push(s), n.slice(0, l) + qn + n.slice(l) + k + te) : n + k + (l === -2 ? t : te);
	}
	return [cr(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, ur = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, ee] = lr(t, n);
		if (this.el = e.createElement(l, r), F.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = F.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(qn)) {
					let t = ee[o++], n = i.getAttribute(e).split(k), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? mr : r[1] === "?" ? hr : r[1] === "@" ? gr : pr
					}), i.removeAttribute(e);
				} else e.startsWith(k) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (or.test(i.tagName)) {
					let e = i.textContent.split(k), t = e.length - 1;
					if (t > 0) {
						i.textContent = Gn ? Gn.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], Xn()), F.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], Xn());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === Jn) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(k, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += k.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = A.createElement("template");
		return n.innerHTML = e, n;
	}
};
function I(e, t, n = e, r) {
	if (t === N) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = Zn(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = I(e, i._$AS(e, t.values), i, r)), t;
}
var dr = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? A).importNode(t, !0);
		F.currentNode = r;
		let i = F.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new fr(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new _r(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = F.nextNode(), a++);
		}
		return F.currentNode = A, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, fr = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = P, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = I(this, e, t), Zn(e) ? e === P || e == null || e === "" ? (this._$AH !== P && this._$AR(), this._$AH = P) : e !== this._$AH && e !== N && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? $n(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== P && Zn(this._$AH) ? this._$AA.nextSibling.data = e : this.T(A.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ur.createElement(cr(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new dr(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = sr.get(e.strings);
		return t === void 0 && sr.set(e.strings, t = new ur(e)), t;
	}
	k(t) {
		Qn(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(Xn()), this.O(Xn()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = Wn(e).nextSibling;
			Wn(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, pr = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = P, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = P;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = I(this, e, t, 0), a = !Zn(e) || e !== this._$AH && e !== N, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = I(this, r[n + o], t, o), s === N && (s = this._$AH[o]), a ||= !Zn(s) || s !== this._$AH[o], s === P ? e = P : e !== P && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === P ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, mr = class extends pr {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === P ? void 0 : e;
	}
}, hr = class extends pr {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== P);
	}
}, gr = class extends pr {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = I(this, e, t, 0) ?? P) === N) return;
		let n = this._$AH, r = e === P && n !== P || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== P && (n === P || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, _r = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		I(this, e);
	}
}, vr = {
	M: qn,
	P: k,
	A: Jn,
	C: 1,
	L: lr,
	R: dr,
	D: $n,
	V: I,
	I: fr,
	H: pr,
	N: hr,
	U: gr,
	B: mr,
	F: _r
};
(0, Un.litHtmlPolyfillSupport)?.(ur, fr), (Un.litHtmlVersions ??= []).push("3.3.3");
var yr = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new fr(t.insertBefore(Xn(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, br = globalThis, L = class extends O {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = yr(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return N;
	}
};
L._$litElement$ = !0, L.finalized = !0, br.litElementHydrateSupport?.({ LitElement: L }), (0, br.litElementPolyfillSupport)?.({ LitElement: L }), (br.litElementVersions ??= []).push("4.2.2");
// ../../node_modules/.pnpm/@nl-design-system-community+clippy-components@3.11.2/node_modules/@nl-design-system-community/clippy-components/dist/lib/sr-only/index.js
var xr = D`
  /* stylelint-disable selector-class-pattern */
  .sr-only {
    block-size: 1px;
    border-width: 0;
    clip-path: rect(0, 0, 0, 0);
    inline-size: 1px;
    margin-block: -1px;
    margin-inline: -1px;
    overflow: hidden;
    padding-block: 0;
    padding-inline: 0;
    position: absolute;
    white-space: nowrap;
  }
`, Sr = {
	attribute: !0,
	type: String,
	converter: Bn,
	reflect: !1,
	hasChanged: Vn
}, Cr = (e = Sr, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function R(e) {
	return (t, n) => typeof n == "object" ? Cr(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// ../../node_modules/.pnpm/@lit+reactive-element@2.1.2/node_modules/@lit/reactive-element/decorators/state.js
function z(e) {
	return R({
		...e,
		state: !0,
		attribute: !1
	});
}
// ../../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directive.js
var wr = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, Tr = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), Er = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, Dr = "important", Or = " !" + Dr, kr = Tr(class extends Er {
	constructor(e) {
		if (super(e), e.type !== wr.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return Object.keys(e).reduce((t, n) => {
			let r = e[n];
			return r == null ? t : t + `${n = n.includes("-") ? n : n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${r};`;
		}, "");
	}
	update(e, [t]) {
		let { style: n } = e.element;
		if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
		for (let e of this.ft) t[e] ?? (this.ft.delete(e), e.includes("-") ? n.removeProperty(e) : n[e] = null);
		for (let e in t) {
			let r = t[e];
			if (r != null) {
				this.ft.add(e);
				let t = typeof r == "string" && r.endsWith(Or);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? Dr : "") : n[e] = r;
			}
		}
		return N;
	}
}), Ar = class extends Er {
	constructor(e) {
		if (super(e), this.it = P, e.type !== wr.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === P || e == null) return this._t = void 0, this.it = e;
		if (e === N) return e;
		if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
		if (e === this.it) return this._t;
		this.it = e;
		let t = [e];
		return t.raw = t, this._t = {
			_$litType$: this.constructor.resultType,
			strings: t,
			values: []
		};
	}
};
Ar.directiveName = "unsafeHTML", Ar.resultType = 1;
var jr = Tr(Ar), Mr = class extends Ar {};
Mr.directiveName = "unsafeSVG", Mr.resultType = 2;
var B = Tr(Mr), V = {
	DRAWER: "drawer",
	LIST: "list",
	READONLY: "readonly"
}, Nr = 100, Pr = class {
	constructor(e) {
		this.host = e, e.addController(this);
	}
	observe(...e) {
		this.disconnect(), this.observer = new ResizeObserver(() => {
			clearTimeout(this.timeout), this.timeout = setTimeout(() => {
				this.host.requestUpdate();
			}, Nr);
		});
		for (let t of e) this.observer.observe(t, { box: "border-box" });
	}
	disconnect() {
		this.observer?.disconnect(), this.observer = void 0, clearTimeout(this.timeout), this.timeout = void 0;
	}
	hostDisconnected() {
		this.disconnect();
	}
}, H = {
	CLOSE_VALIDATIONS_DRAWER: "CLOSE_VALIDATIONS_DRAWER",
	CORRECT_VALIDATION_ISSUE: "CORRECT_VALIDATION_ISSUE",
	FILTER_CHANGE: "FILTER_CHANGE",
	FOCUS_BUBBLE_MENU: "FOCUS_BUBBLE_MENU",
	FOCUS_NODE: "FOCUS_NODE",
	FOCUS_TOOLBAR: "FOCUS_TOOLBAR",
	FOCUS_VALIDATION_ITEM_IN_DRAWER: "FOCUS_VALIDATION_ITEM_IN_DRAWER",
	FOCUS_VALIDATION_ITEM_IN_LIST: "FOCUS_VALIDATION_ITEM_IN_LIST",
	OPEN_DOCUMENT_OVERVIEW: "OPEN_DOCUMENT_OVERVIEW",
	OPEN_IMAGE_DIALOG: "OPEN_IMAGE_DIALOG",
	OPEN_VALIDATION_GROUP: "OPEN_VALIDATION_GROUP",
	OPEN_VALIDATIONS_DIALOG: "OPEN_VALIDATIONS_DIALOG",
	TEXT_FORMAT_CHANGE: "TEXT_FORMAT_CHANGE",
	VALIDATION_ERROR: "VALIDATION_ERROR",
	VALIDATIONS_DRAWER_TOGGLE: "VALIDATIONS_DRAWER_TOGGLE"
}, Fr = /* @__PURE__ */ t({ templates: () => Ir }), Ir = {
	s05e9759cfd99c48f: "Uitvullen",
	s0628c840adfd38af: "Links naar rechts",
	s086f8585af43643f: "Beschrijf de afbeelding voor schermlezers",
	s0bdca49248ba4820: "Sneltoetsen",
	s0c33193c5b0c8726: "Structuur",
	s0df0e8c4f3c2eba6: "Niet ingesteld",
	s11fdceabe7befeff: "Toegankelijkheid",
	s13b294079af53394: "Focus werkbalk",
	s13e995395f0308c9: "Taal: ",
	s176287a6bf508b05: "Afbeelding invoegen",
	s17900b503b1e1576: "Taalwijzigingen",
	s1f7dddc454d49c86: "Fouten, waarschuwingen of tips",
	s21768e86d19b6e2f: "Tekststijl",
	s21905715d95b4173: "Focus",
	s29a1a2dd90ffd24b: "Validatiemeldingen",
	s2dd973ed898d0cf5: "Horizontale lijn",
	s3026ff0b142acfbb: "Dit overzicht toont alle links in de tekst, met het adres waar ze naartoe gaan. Elke link heeft een tekst nodig die zegt waar de link naartoe gaat, ook als die tekst los wordt gelezen, bijvoorbeeld in de lijst met links van een screenreader.",
	s30b26d80216b4307: "(documenttaal)",
	s339e7dd71ea9b039: "Meer correcties",
	s33c26204494fd8c0: "Toon toegankelijkheidsmeldingen",
	s35c3125c7750681e: "Citaatblok",
	s3643189d1abbb7f4: "Code",
	s39bbeaebc5bc3b41: "Tekstopmaak",
	s3bdd07186f7cfa5b: "Rechts naar links",
	s3cf89cb47fdde7e9: "Link",
	s3d93f9ea0c5a13fa: "Afbeelding",
	s3e46fbb1d60af112: "Richtlijnen voor het instellen van de juiste taal",
	s3e89edd997093044: "Selecteer linkdoel",
	s4158d5fc29a1f991: "Corrigeren",
	s417b90913e05bc17: "Voorbeeld",
	s460bf77c46d93bb4: "Sneltoetsen dialoog sluiten",
	s47fcbdbeb22c1210: "Afmetingen",
	s4827add401eae7c7: "Markeren",
	s48d094fb2ffff8fb: "Tips",
	s4f538163e5545779: r`Kopniveau ${0}`,
	s50d3ec3a622ed705: "Focus contextuele werkbalk",
	s521bc67da47df79c: "Tabel invoegen",
	s523eb9043213ff0d: "Cursief",
	s587ac858dd80f6fa: "Subscript",
	s58a3c1ecd4dd06cf: "Doorhalen",
	s59984fd194764227: "Valideringen filteren op ernst",
	s599dcd2472c75c19: "Paragraaf",
	s5e8250fb85d64c23: "Sluiten",
	s5f43af3669b1e098: "Bron",
	s5fc9e5ed7b80e521: "Uitgebreide uitleg",
	s6074f9804681f4f7: "Toegankelijkheidsmeldingen",
	s6167abecb9d05d51: "Opties voor uitlijning van afbeelding",
	s61eacb19db252f5e: "URL",
	s620c25bb9799375e: "Geordende lijst",
	s626daf42b1ab7df7: "Links uitlijnen",
	s63a1c77c657a8c07: r`Geen validatiemeldingen gevonden`,
	s64666f3c1e287e34: "Link naar:",
	s669b18c6d2d9c95b: "Geen",
	s67104c1ba3a78a63: "Alle validatiemeldingen tonen",
	s6be0f6b61f69de1c: "Richtlijnen voor koppen",
	s7417792bbe720149: "Opnieuw",
	s77958f74fde3c368: "Definitielijst",
	s7859e0b546108aae: "Links",
	s81ee2fcab3f1742b: "Start typing...",
	s8a7f6fa052132a14: "Waarschuwingen",
	s8b0432eecbd8b034: "Bijwerken",
	s8bea2885ff2d1272: "Commando",
	s8f4be9f086eb530f: "Ongedaan maken",
	s94914694fc9dfbc7: "Link invoegen/bewerken",
	s9631312039bb9736: "Alternatieve tekst toevoegen",
	s99f110d27e30b289: "Titel",
	s9ac7f1d0c67c0118: "Afbeelding bewerken",
	s9cd89b6df498ce8c: "URL titel",
	s9ed777a34727c1a4: "Kopstructuur",
	s9f55d0ed608bdd3b: "Nieuw venster",
	s9ff6674bf3e58c36: r`Validatiemelding '${0}' openen`,
	sa1cc184ce2a00abb: "Genummerde lijst",
	sa30d8130c1344c71: "Dit overzicht toont alle koppen in de tekst, op volgorde en ingesprongen naar hun niveau. Koppen laten de structuur van de tekst zien. Mensen die een screenreader gebruiken, gebruiken koppen om een overzicht te krijgen en direct naar een onderdeel te gaan. Begin daarom met kopniveau 1 en sla geen niveau over.",
	sa337be4053fe8d6a: "Voorbeeld linktekst",
	sa4d58219ed66ed0f: "Tekstuitlijning",
	sa937fce28916575e: "Oplossing",
	sac687b8649989de8: "Rechts uitlijnen",
	sacf637865b8d2075: "Code-blok",
	saee580759589d4cc: "Link toevoegen",
	sb01262b62ae62ba6: "Documenttaal",
	sb05ee36313adad06: "Fouten",
	sb10cd9325092a878: "Afbeelding bewerken",
	sb206d700d26b14ff: "Onderstrepen",
	sb38d497d992ab4a4: "Centreren",
	sb4c530df28af9c49: "Aspect ratio vergrendelen",
	sb64768e6451e3ffe: "Dit overzicht toont de taal van het document en elk deel van de tekst in een andere taal. Geef tekst in een andere taal dan het document die taal mee, zodat screenreaders de tekst goed uitspreken en vertaaltools de taal herkennen.",
	sb9ebdd08bb1dbe7c: "Afbeelding verwijderen",
	sbc2807a81d10a828: "Aspect ratio ontgrendelen",
	sbd432fec05ae41a3: "Alt-tekst keuzehulp",
	sbe4967a005d09e76: "Kantlijn met validatiemeldingen",
	sbf61820a44f73942: r`${0} validatiemeldingen op deze regel openen`,
	sd34470879ed56c05: "Geen koppen gevonden in dit document.",
	sd3bb6f0d2e810165: "Afbeelding invoegen",
	sd4de7e5f58aa9a72: "Huidig venster",
	sd4f05efa968b90ff: r`Totaal ${0} toegankelijkheidsmeldingen gevonden.`,
	sd6048d71ae60e1d2: "Doorhalen",
	sd79022be2c5470fc: "Werkbalk tekstbewerker",
	sd830252189685028: "Fouten, waarschuwingen en tips",
	sd866c761109e386d: "Inhoud van de editor",
	sdb81093099bff15f: "Documentoverzicht",
	sdf946172dfa0328f: "Superscript",
	se3b4c857f91f80d7: "Sneltoetsen",
	se44dd3f2702d6bdb: "Link verwijderen",
	se6c7473600624125: "Ongeordende lijst",
	se750d38689a2c65b: "Alt-tekst:",
	se9dade05a99b3cf7: "Richtlijnen voor toegankelijke linkteksten",
	seadaff3e4a442e77: "Geen links gevonden in dit document.",
	sece974fe6c94a259: "Geen taalwijzigingen gevonden in dit document.",
	sefcf950b3cc4fc3b: "Taal",
	sf21fb4f4b9e8911f: "Breedte",
	sf76e08ece4d476b7: "(leeg)",
	sf7c0eba7c822e3d6: "Vetgedrukt",
	sf993bb199fefbe04: "Alle",
	sfc63e31ac7c956ed: "Selecteer",
	sff5bb7742c2896c8: "Linkdoel",
	sffdadf0a576fd802: "Hoogte"
}, Lr = ["nl"], Rr = /* @__PURE__ */ new Map([["nl", Fr]]), zr = ["nl"], Br = "nl";
function Vr() {
	let e = document.documentElement.lang.split("-")[0];
	return zr.find((t) => e === t) ?? Br;
}
var { setLocale: Hr } = ye({
	loadLocale: async (e) => Rr.get(e),
	sourceLocale: "en",
	targetLocales: Lr
}), Ur = async () => {
	await Hr(Vr());
}, U = (e) => {
	e.hasAttribute("lang") || (e.lang = Vr()), Ur().catch(console.error);
}, Wr = {
	[h.ERROR]: "clippy-validation-error",
	[h.INFO]: "clippy-validation-info",
	[h.WARNING]: "clippy-validation-warning"
}, Gr = {
	[h.ERROR]: "clippy-validation-blank-error",
	[h.INFO]: "clippy-validation-blank-info",
	[h.WARNING]: "clippy-validation-blank-warning"
}, Kr = {
	[h.ERROR]: "clippy-validation-hover-error",
	[h.INFO]: "clippy-validation-hover-info",
	[h.WARNING]: "clippy-validation-hover-warning"
}, qr = {
	[h.ERROR]: 2,
	[h.INFO]: 0,
	[h.WARNING]: 1
}, Jr = 10, Yr = [
	h.ERROR,
	h.WARNING,
	h.INFO
], Xr = `
  ::highlight(${Wr.error}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-negative-border-default) 20%, transparent);
    text-decoration-line: overline;
    text-decoration-style: double;
    text-decoration-color: var(--basis-color-negative-border-default);
  }
  ::highlight(${Wr.warning}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-warning-border-default) 20%, transparent);
    text-decoration-line: overline;
    text-decoration-style: solid;
    text-decoration-color: var(--basis-color-warning-border-default);
  }
  ::highlight(${Wr.info}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-info-border-default) 20%, transparent);
    text-decoration-line: overline;
    text-decoration-style: dotted;
    text-decoration-color: var(--basis-color-info-border-default);
  }
  ::highlight(${Kr.error}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-negative-border-default) 40%, transparent);
    text-decoration-line: overline;
    text-decoration-style: double;
    text-decoration-color: var(--basis-color-negative-border-default);
  }
  ::highlight(${Kr.warning}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-warning-border-default) 40%, transparent);
    text-decoration-line: overline;
    text-decoration-style: solid;
    text-decoration-color: var(--basis-color-warning-border-default);
  }
  ::highlight(${Kr.info}) {
    color: inherit;
    background-color: color-mix(in srgb, var(--basis-color-info-border-default) 40%, transparent);
    text-decoration-line: overline;
    text-decoration-style: dotted;
    text-decoration-color: var(--basis-color-info-border-default);
  }
  ::highlight(${Gr.error}) {
    color: inherit;
    background-color: var(--basis-color-negative-border-default);
  }
  ::highlight(${Gr.warning}) {
    color: inherit;
    background-color: var(--basis-color-warning-border-default);
  }
  ::highlight(${Gr.info}) {
    color: inherit;
    background-color: var(--basis-color-info-border-default);
  }
`, Zr, Qr = () => (Zr || (Zr = new CSSStyleSheet(), Zr.replaceSync(Xr)), Zr), $r = (e) => {
	let t = e.startContainer.getRootNode();
	if (!(t instanceof Document || t instanceof ShadowRoot)) return;
	let n = Qr();
	t.adoptedStyleSheets.includes(n) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, n]);
}, ei = () => typeof CSS < "u" && "highlights" in CSS && typeof Highlight < "u", ti = (e) => {
	try {
		return v(e.toString());
	} catch {
		return !1;
	}
}, ni = /* @__PURE__ */ new Map(), ri = () => {
	for (let e of Yr) for (let [t, n] of [["text", Wr], ["blank", Gr]]) {
		let r = [...ni.values()].flatMap((n) => n[t].get(e) ?? []), i = n[e];
		if (r.length === 0) {
			CSS.highlights.delete(i);
			continue;
		}
		let a = new Highlight(...r);
		a.priority = qr[e], CSS.highlights.set(i, a);
	}
}, ii = (e, t) => {
	if (!ei()) return;
	let n = {
		blank: /* @__PURE__ */ new Map(),
		text: /* @__PURE__ */ new Map()
	};
	for (let [e, r] of t ?? []) {
		if (r.display !== "inline") continue;
		$r(e);
		let t = ti(e) ? n.blank : n.text, i = t.get(r.severity) ?? [];
		i.push(e), t.set(r.severity, i);
	}
	n.blank.size === 0 && n.text.size === 0 ? ni.delete(e) : ni.set(e, n), ri();
}, ai = (e) => {
	ei() && ni.delete(e) && ri();
}, oi = (e, t) => {
	if (!ei() || ti(t)) return;
	$r(t), W();
	let n = new Highlight(t);
	n.priority = qr[e] + Jr, CSS.highlights.set(Kr[e], n);
}, W = () => {
	if (ei()) for (let e of Object.values(Kr)) CSS.highlights.delete(e);
};
// src/utils/ranges.ts
function si(e) {
	try {
		let t = document.createRange();
		return t.selectNode(e), t;
	} catch {
		return;
	}
}
function ci(e, t) {
	try {
		return e.compareBoundaryPoints(Range.END_TO_START, t) < 0 && e.compareBoundaryPoints(Range.START_TO_END, t) > 0;
	} catch {
		return !1;
	}
}
function li(e, t) {
	let n = [...t].filter((t) => t === e || ci(e, t));
	return n.length ? n : [e];
}
function ui(e, t) {
	try {
		return e.compareBoundaryPoints(Range.START_TO_START, t) === 0 && e.compareBoundaryPoints(Range.END_TO_END, t) === 0;
	} catch {
		return !1;
	}
}
// ../../node_modules/.pnpm/@tabler+icons@3.50.0/node_modules/@tabler/icons/icons/outline/alert-circle.svg?raw
var di = "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n  class=\"icon icon-tabler icons-tabler-outline icon-tabler-alert-circle\"\n>\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" />\n  <path d=\"M12 8v4\" />\n  <path d=\"M12 16h.01\" />\n</svg>", fi = "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n  class=\"icon icon-tabler icons-tabler-outline icon-tabler-alert-triangle\"\n>\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M12 9v4\" />\n  <path d=\"M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0\" />\n  <path d=\"M12 16h.01\" />\n</svg>", pi = "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n  class=\"icon icon-tabler icons-tabler-outline icon-tabler-info-circle\"\n>\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" />\n  <path d=\"M12 9h.01\" />\n  <path d=\"M11 12h1v4h1\" />\n</svg>", mi = /* @__PURE__ */ new Set([
	"audio",
	"canvas",
	"embed",
	"iframe",
	"img",
	"object",
	"svg",
	"video"
]), hi = (e) => {
	if (mi.has(e.localName)) return "block";
	let { display: t } = e.ownerDocument.defaultView?.getComputedStyle(e) ?? {};
	return t === "inline" ? "inline" : "block";
}, gi = (e) => {
	switch (e) {
		case h.ERROR: return fi;
		case h.WARNING: return di;
		default: return pi;
	}
}, _i = [
	h.ERROR,
	h.WARNING,
	h.INFO
];
function vi(e, t) {
	if (!e?.size || !t) return [];
	let n = t instanceof Element ? t : t.parentElement;
	return n ? [...e.values()].filter((e) => {
		if (!e.range) return !1;
		try {
			return e.range.intersectsNode(n);
		} catch {
			return !1;
		}
	}).sort((e, t) => _i.indexOf(e.severity) - _i.indexOf(t.severity)) : [];
}
// src/components/validations/gutter/styles.ts
var yi = D`
  :host {
    --_clippy-gutter-flag-inline-size: var(--basis-space-inline-xl);

    block-size: 100%;
    inset-block-start: 0;
    inset-inline: 0;
    position: absolute;
    display: block;
    pointer-events: none;
  }

  :host([overlay]) {
    background: none !important;
    block-size: auto;
    inset: auto;
  }

  :host([overlay]) .clippy-validations-gutter__list {
    inset-block: 0;
    inset-inline-end: var(--basis-space-none);
    inset-inline-start: calc(-1 * min(var(--_clippy-gutter-flag-inline-size), var(--_clippy-gutter-inline-space, 0px)));
    position: absolute;
  }

  .clippy-validations-gutter__list {
    list-style: none;
    margin-block: var(--basis-space-none);
    margin-inline: var(--basis-space-none);
    padding-block: var(--basis-space-none);
    padding-inline: var(--basis-space-none);
  }

  .clippy-validations-gutter__indicator {
    --_clippy-gutter-severity-bg: var(--basis-color-info-bg-default);

    block-size: var(--basis-size-xs);
    inline-size: 100%;
    inset-inline-start: 0;
    position: absolute;

    &[data-severity='error'] {
      --_clippy-gutter-severity-bg: var(--basis-color-negative-bg-default);
    }

    &[data-severity='warning'] {
      --_clippy-gutter-severity-bg: var(--basis-color-warning-bg-default);
    }

    &[data-display='block']::before {
      content: '';
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      block-size: 100%;
      inline-size: 100%;
      background-color: color-mix(in srgb, var(--_clippy-gutter-severity-bg), transparent 50%);
      pointer-events: none;
      z-index: -1;
    }
  }

  .clippy-validations-gutter__flag {
    --_clippy-gutter-flag-color: var(--basis-color-info-border-default);

    block-size: 100%;
    inline-size: var(--_clippy-gutter-flag-inline-size);
    inset-block-start: 0;
    inset-inline-start: 0;
    position: absolute;
    z-index: 1;

    &::before {
      content: '';
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      block-size: 100%;
      inline-size: var(--basis-border-width-md);
      border-end-end-radius: var(--basis-border-radius-round);
      border-end-start-radius: var(--basis-border-radius-round);
      background-color: var(--_clippy-gutter-flag-color);
      transition: opacity 0.2s;
    }

    &::after {
      content: '';
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      block-size: var(--basis-size-3xs);
      inline-size: var(--basis-size-3xs);
      clip-path: polygon(0 0, 100% 0, 0 100%);
      background-color: var(--_clippy-gutter-flag-color);
      transition: opacity 0.2s;
    }

    /* clip-path has no logical form, so mirror the flag for right-to-left. */

    &:dir(rtl)::after {
      clip-path: polygon(0 0, 100% 0, 100% 100%);
    }

    &.clippy-validations-gutter__flag--error {
      --_clippy-gutter-flag-color: var(--basis-color-negative-border-default);
    }

    &.clippy-validations-gutter__flag--warning {
      --_clippy-gutter-flag-color: var(--basis-color-warning-border-default);
    }
  }

  .clippy-validations-gutter__toggle-anchor {
    align-items: center;
    display: flex;
    inset-block: 0;
    inset-inline-end: var(--basis-space-inline-md);
    position: absolute;
    z-index: 1;
  }

  .clippy-validations-gutter__toggle {
    --_clippy-gutter-severity-color: var(--basis-color-info-color-default);

    background: none;
    border-radius: var(--basis-border-radius-sm);
    border-width: var(--basis-border-width-none);
    padding-block: var(--basis-space-block-sm);
    padding-inline: var(--basis-space-inline-sm);
    column-gap: var(--basis-space-column-sm);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    line-height: 1;
    cursor: pointer;
    pointer-events: auto;

    &:hover {
      outline-offset: var(--basis-size-5xs);
      outline: currentColor solid var(--basis-border-width-md);
    }

    &:focus-visible {
      outline-offset: var(--basis-focus-outline-offset);
      outline: var(--basis-focus-outline-color) var(--basis-focus-outline-style) var(--basis-focus-outline-width);
    }

    &.clippy-validations-gutter__toggle--error {
      --_clippy-gutter-severity-color: var(--basis-color-negative-color-default);
    }

    &.clippy-validations-gutter__toggle--warning {
      --_clippy-gutter-severity-color: var(--basis-color-warning-color-default);
    }
  }

  .clippy-validations-gutter__icon {
    display: flex;
    align-items: center;
    block-size: var(--basis-size-icon-sm);
    inline-size: var(--basis-size-icon-sm);
    color: var(--_clippy-gutter-severity-color);

    svg {
      block-size: 100%;
      inline-size: 100%;
    }
  }

  .clippy-validations-gutter__badge {
    --nl-number-badge-background-color: transparent;
    --nl-number-badge-border-width: var(--basis-border-width-none);
    --nl-number-badge-color: var(--_clippy-gutter-severity-color);
    --nl-number-badge-min-block-size: auto;
    --nl-number-badge-min-inline-size: auto;
    --nl-number-badge-padding-block: var(--basis-space-none);
    --nl-number-badge-padding-inline: var(--basis-space-none);
  }

  @media (forced-colors: active) {
    .clippy-validations-gutter__indicator[data-display='block']::before {
      background-color: transparent !important;
    }

    .clippy-validations-gutter__flag::before,
    .clippy-validations-gutter__flag::after {
      background-color: CanvasText !important;
    }

    .clippy-validations-gutter__toggle:hover,
    .clippy-validations-gutter__toggle:focus-visible {
      outline-color: Highlight;
    }
  }
`;
// \0@oxc-project+runtime@0.160.0/helpers/esm/decorate.js
function G(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/components/validations/gutter/index.ts
var bi = "clippy-validations-gutter", xi = 8, Si = {
	[h.ERROR]: 2,
	[h.INFO]: 0,
	[h.WARNING]: 1
}, Ci = () => "focusGroup" in HTMLElement.prototype, wi = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = Math.floor(n.position.top), r = t.get(e);
		r ? r.push(n) : t.set(e, [n]);
	}
	let n = /* @__PURE__ */ new Map();
	for (let e of t.values()) {
		let t = e.reduce((e, t) => Si[t.violation.severity] > Si[e.violation.severity] ? t : e, e[0]);
		n.set(t.range, e.length);
	}
	return n;
}, K = class extends L {
	constructor(...e) {
		super(...e), this.mode = V.READONLY, this.overlay = !1, this.tabbable = !0, this.focusedRange = null, this.#t = new Pr(this), this.#c = (e) => {
			if (Ci()) return;
			let t = [...this.renderRoot.querySelectorAll(".clippy-validations-gutter__toggle")], n = t.indexOf(this.shadowRoot?.activeElement);
			if (n === -1) return;
			let r = {
				ArrowDown: Math.min(n + 1, t.length - 1),
				ArrowUp: Math.max(n - 1, 0),
				End: t.length - 1,
				Home: 0
			}[e.key];
			r !== void 0 && (e.preventDefault(), t[r].focus());
		};
	}
	static {
		this.styles = [
			yi,
			E(p),
			E(Se),
			xr
		];
	}
	#e;
	#t;
	#n(e) {
		this.mode === V.LIST ? this.dispatchEvent(new CustomEvent(H.FOCUS_VALIDATION_ITEM_IN_LIST, {
			bubbles: !0,
			composed: !0,
			detail: { range: e }
		})) : this.mode === V.DRAWER && globalThis.dispatchEvent(new CustomEvent(H.OPEN_VALIDATION_GROUP, { detail: {
			identifier: this.identifier,
			ranges: this.#r(e)
		} }));
	}
	#r(e) {
		let t = this.violationsMap;
		return t ? li(e, t.keys()) : [e];
	}
	connectedCallback() {
		super.connectedCallback(), U(this), this.hasUpdated && (this.#i(), this.requestUpdate());
	}
	firstUpdated() {
		this.contentElement || this.#t.observe(this);
	}
	willUpdate(e) {
		super.willUpdate(e), this.overlay && this.contentElement && this.isConnected && this.#a(this.contentElement);
	}
	updated(e) {
		super.updated(e), e.has("violationsMap") && ii(this, this.violationsMap), (e.has("contentElement") || e.has("overlay") && this.contentElement) && (this.contentElement ? this.#i() : this.#t.observe(this));
	}
	#i() {
		this.contentElement && (this.overlay ? this.#t.observe(this.contentElement, document.body) : this.#t.observe(this.contentElement));
	}
	#a(e) {
		let t = e.getBoundingClientRect();
		Object.assign(this.style, {
			blockSize: `${t.height}px`,
			inlineSize: `${t.width}px`,
			insetBlockStart: this.style.insetBlockStart || "0px",
			insetInlineStart: this.style.insetInlineStart || "0px",
			margin: "0",
			position: "absolute"
		}), this.style.setProperty("--_clippy-gutter-inline-space", `${Math.max(t.left, 0)}px`);
		let n = this.getBoundingClientRect();
		this.style.insetInlineStart = `${Number.parseFloat(this.style.insetInlineStart) + t.left - n.left}px`, this.style.insetBlockStart = `${Number.parseFloat(this.style.insetBlockStart) + t.top - n.top}px`;
	}
	disconnectedCallback() {
		super.disconnectedCallback(), W(), ai(this);
	}
	#o(e) {
		try {
			let t = e.getBoundingClientRect();
			if (t.width === 0 && t.height === 0) return null;
			let n = this.getBoundingClientRect();
			return {
				height: Math.max(t.height, xi),
				top: t.top - n.top
			};
		} catch {
			return null;
		}
	}
	#s(e) {
		return this.tabbable ? Ci() ? P : e === this.#e ? "0" : "-1" : "-1";
	}
	#c;
	#l(e, t) {
		t.display === "inline" && oi(t.severity, e);
	}
	#u(e, t, n) {
		let { severity: i } = t, a = t.messages.title.replace(/\.$/, "");
		return M`<div class="clippy-validations-gutter__toggle-anchor">
      <button
        class="clippy-validations-gutter__toggle clippy-validations-gutter__toggle--${i}"
        tabindex=${this.#s(e)}
        @click=${() => this.#n(e)}
        @mouseenter=${() => this.#l(e, t)}
        @mouseleave=${() => W()}
        @focus=${() => {
			this.focusedRange = e, this.#l(e, t);
		}}
        @blur=${() => W()}
      >
        ${n > 1 ? M`<span
                class="nl-number-badge clippy-validations-gutter__badge clippy-validations-gutter__badge--${i}"
                aria-hidden="true"
                >${n}</span
              >` : P}
        <span class="clippy-validations-gutter__icon" aria-hidden="true">${B(gi(i))}</span>
        <span class="sr-only"
          >${s(n > 1 ? r`Open ${n} validations on this line` : r`Open validation '${a}'`)}</span
        >
      </button>
    </div>`;
	}
	#d(e, t, n, r) {
		let { display: i, severity: a } = t;
		return M`<li
      class="clippy-validations-gutter__indicator"
      data-display=${i}
      data-severity=${a}
      style=${kr({
			"block-size": `${n.height}px`,
			"inset-block-start": `${n.top}px`
		})}
    >
      <span
        class="clippy-validations-gutter__flag clippy-validations-gutter__flag--${a}"
        aria-hidden="true"
      ></span>
      ${r === void 0 ? P : this.#u(e, t, r)}
    </li>`;
	}
	render() {
		let e = this.violationsMap;
		if (!e || e.size === 0) return P;
		let t = [...e.entries()].filter(([e]) => e !== void 0).map(([e, t]) => ({
			position: this.#o(e),
			range: e,
			violation: t
		})).filter((e) => e.position !== null).sort((e, t) => e.position.top - t.position.top), n = wi(t), r = t.filter(({ range: e }) => n.has(e)).map(({ range: e }) => e);
		return this.#e = this.focusedRange && r.includes(this.focusedRange) ? this.focusedRange : r[0], M`
      <ol
        class="clippy-validations-gutter__list"
        aria-label=${s("Validations gutter")}
        focusgroup=${Ci() ? "toolbar block" : P}
        data-testid="clippy-validations-gutter"
        @keydown=${this.#c}
      >
        ${t.map(({ position: e, range: t, violation: r }) => this.#d(t, r, e, n.get(t)))}
      </ol>
    `;
	}
};
G([R({ type: String })], K.prototype, "mode", void 0), G([R({ attribute: !1 })], K.prototype, "contentElement", void 0), G([R({
	reflect: !0,
	type: Boolean
})], K.prototype, "overlay", void 0), G([R({ attribute: !1 })], K.prototype, "tabbable", void 0), G([z()], K.prototype, "focusedRange", void 0), G([R({ attribute: !1 })], K.prototype, "violationsMap", void 0), G([R({ attribute: !1 })], K.prototype, "identifier", void 0), K = G([u(), T(bi)], K);
// ../../node_modules/.pnpm/@nl-design-system-candidate+button-css@2.0.0/node_modules/@nl-design-system-candidate/button-css/dist/button.css?inline
var Ti = ".nl-button{--nl-icon-block-size:var(--nl-button-icon-size);--nl-icon-inline-size:var(--nl-button-icon-size);--nl-icon-color:currentColor;border-radius:var(--nl-button-border-radius);box-sizing:border-box;align-items:center;column-gap:var(--nl-button-column-gap);cursor:pointer;block-size:fit-content;font-family:var(--nl-button-font-family);font-feature-settings:inherit;inline-size:fit-content;min-block-size:var(--nl-button-min-block-size,max(44px, fit-content));min-inline-size:var(--nl-button-min-inline-size,max(44px, fit-content));overflow-wrap:break-word;text-align:start;text-box-trim:trim-both;-webkit-user-select:none;user-select:none;vertical-align:middle;background-color:var(--nl-button-default-background-color);border-style:solid;border-color:var(--nl-button-default-border-color);border-width:var(--nl-button-default-border-width);color:var(--nl-button-default-color);font-size:var(--nl-button-default-font-size);font-weight:var(--nl-button-default-font-weight);line-height:var(--nl-button-default-line-height);justify-content:center;padding-block-start:var(--nl-button-padding-block-start);padding-block-end:var(--nl-button-padding-block-end);padding-inline-start:var(--nl-button-padding-inline-start);padding-inline-end:var(--nl-button-padding-inline-end);text-decoration:none;display:inline-flex;position:relative}:is(.nl-button:not(:has(*)),.nl-button:has(>:where(:first-child)):not(:has(>:where(.nl-button__icon-end,.nl-button__icon-start,.nl-button__label)))){display:inline-block}@media screen and (forced-colors:active){.nl-button{color:buttontext!important;background-color:buttonface!important;border-color:buttontext!important}.nl-button--disabled{color:graytext!important;background-color:buttonface!important;border-color:graytext!important}.nl-button--pressed{forced-color-adjust:none;color:buttonface!important;background-color:buttontext!important;border-color:buttontext!important}.nl-button--pressed.nl-button--disabled{forced-color-adjust:none;color:buttonface!important;background-color:graytext!important;border-color:graytext!important}.nl-button:not(.nl-button--disabled):hover{border-color:highlight!important}}.nl-button[hidden]{display:none}.nl-button--icon-only{padding-block-start:var(--nl-button-icon-only-padding-block-start,0);padding-block-end:var(--nl-button-icon-only-padding-block-end,0);padding-inline-start:var(--nl-button-icon-only-padding-inline-start,0);padding-inline-end:var(--nl-button-icon-only-padding-inline-end,0)}.nl-button--icon-only .nl-button__label{clip-path:inset(50%)!important;white-space:nowrap!important;border-width:0!important;block-size:1px!important;inline-size:1px!important;margin:-1px!important;padding:0!important;position:absolute!important;overflow:hidden!important}.nl-button__icon-start,.nl-button__icon-end{line-height:0}.nl-button__label{background-color:inherit;overflow-wrap:break-word;text-box-trim:trim-both}.nl-button:after{content:\"\";block-size:24px;inline-size:24px;display:block;position:absolute;top:50%;left:50%;right:0;transform:translate(-50%)translateY(-50%)}.nl-button:hover{background-color:var(--nl-button-default-hover-background-color);border-color:var(--nl-button-default-hover-border-color);color:var(--nl-button-default-hover-color)}.nl-button:active{background-color:var(--nl-button-default-active-background-color);border-color:var(--nl-button-default-active-border-color);color:var(--nl-button-default-active-color)}.nl-button.nl-button--pressed{background-color:var(--nl-button-default-pressed-background-color);border-color:var(--nl-button-default-pressed-border-color);color:var(--nl-button-default-pressed-color)}.nl-button:where(.nl-button--pressed):hover{background-color:var(--nl-button-default-pressed-hover-background-color);border-color:var(--nl-button-default-pressed-hover-border-color);color:var(--nl-button-default-pressed-hover-color)}.nl-button:where(.nl-button--pressed):active{background-color:var(--nl-button-default-pressed-active-background-color);border-color:var(--nl-button-default-pressed-active-border-color);color:var(--nl-button-default-pressed-active-color)}.nl-button.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-default-pressed-disabled-background-color);border-color:var(--nl-button-default-pressed-disabled-border-color);color:var(--nl-button-default-pressed-disabled-color)}.nl-button.nl-button--disabled{cursor:not-allowed;background-color:var(--nl-button-default-disabled-background-color);border-color:var(--nl-button-default-disabled-border-color);color:var(--nl-button-default-disabled-color)}.nl-button.nl-button--busy{cursor:wait}.nl-button:where(.nl-button--primary){background-color:var(--nl-button-primary-background-color);border-color:var(--nl-button-primary-border-color);border-width:var(--nl-button-primary-border-width);color:var(--nl-button-primary-color);font-size:var(--nl-button-primary-font-size);font-weight:var(--nl-button-primary-font-weight);line-height:var(--nl-button-primary-line-height)}.nl-button:where(.nl-button--primary):hover{background-color:var(--nl-button-primary-hover-background-color);border-color:var(--nl-button-primary-hover-border-color);color:var(--nl-button-primary-hover-color)}.nl-button:where(.nl-button--primary):active{background-color:var(--nl-button-primary-active-background-color);border-color:var(--nl-button-primary-active-border-color);color:var(--nl-button-primary-active-color)}.nl-button:where(.nl-button--primary).nl-button--pressed{background-color:var(--nl-button-primary-pressed-background-color);border-color:var(--nl-button-primary-pressed-border-color);color:var(--nl-button-primary-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--pressed):hover{background-color:var(--nl-button-primary-pressed-hover-background-color);border-color:var(--nl-button-primary-pressed-hover-border-color);color:var(--nl-button-primary-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--pressed):active{background-color:var(--nl-button-primary-pressed-active-background-color);border-color:var(--nl-button-primary-pressed-active-border-color);color:var(--nl-button-primary-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--positive{background-color:var(--nl-button-primary-positive-background-color);border-color:var(--nl-button-primary-positive-border-color);color:var(--nl-button-primary-positive-color)}.nl-button:where(.nl-button--primary).nl-button--positive:hover{background-color:var(--nl-button-primary-positive-hover-background-color);border-color:var(--nl-button-primary-positive-hover-border-color);color:var(--nl-button-primary-positive-hover-color)}.nl-button:where(.nl-button--primary).nl-button--positive:active{background-color:var(--nl-button-primary-positive-active-background-color);border-color:var(--nl-button-primary-positive-active-border-color);color:var(--nl-button-primary-positive-active-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-primary-positive-pressed-background-color);border-color:var(--nl-button-primary-positive-pressed-border-color);color:var(--nl-button-primary-positive-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-primary-positive-pressed-hover-background-color);border-color:var(--nl-button-primary-positive-pressed-hover-border-color);color:var(--nl-button-primary-positive-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-primary-positive-pressed-active-background-color);border-color:var(--nl-button-primary-positive-pressed-active-border-color);color:var(--nl-button-primary-positive-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--negative{background-color:var(--nl-button-primary-negative-background-color);border-color:var(--nl-button-primary-negative-border-color);color:var(--nl-button-primary-negative-color)}.nl-button:where(.nl-button--primary).nl-button--negative:hover{background-color:var(--nl-button-primary-negative-hover-background-color);border-color:var(--nl-button-primary-negative-hover-border-color);color:var(--nl-button-primary-negative-hover-color)}.nl-button:where(.nl-button--primary).nl-button--negative:active{background-color:var(--nl-button-primary-negative-active-background-color);border-color:var(--nl-button-primary-negative-active-border-color);color:var(--nl-button-primary-negative-active-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-primary-negative-pressed-background-color);border-color:var(--nl-button-primary-negative-pressed-border-color);color:var(--nl-button-primary-negative-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-primary-negative-pressed-hover-background-color);border-color:var(--nl-button-primary-negative-pressed-hover-border-color);color:var(--nl-button-primary-negative-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-primary-negative-pressed-active-background-color);border-color:var(--nl-button-primary-negative-pressed-active-border-color);color:var(--nl-button-primary-negative-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--secondary){background-color:var(--nl-button-secondary-background-color);border-color:var(--nl-button-secondary-border-color);border-width:var(--nl-button-secondary-border-width);color:var(--nl-button-secondary-color);font-size:var(--nl-button-secondary-font-size);font-weight:var(--nl-button-secondary-font-weight);line-height:var(--nl-button-secondary-line-height)}.nl-button:where(.nl-button--secondary):hover{background-color:var(--nl-button-secondary-hover-background-color);border-color:var(--nl-button-secondary-hover-border-color);color:var(--nl-button-secondary-hover-color)}.nl-button:where(.nl-button--secondary):active{background-color:var(--nl-button-secondary-active-background-color);border-color:var(--nl-button-secondary-active-border-color);color:var(--nl-button-secondary-active-color)}.nl-button:where(.nl-button--secondary).nl-button--pressed{background-color:var(--nl-button-secondary-pressed-background-color);border-color:var(--nl-button-secondary-pressed-border-color);color:var(--nl-button-secondary-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--pressed):hover{background-color:var(--nl-button-secondary-pressed-hover-background-color);border-color:var(--nl-button-secondary-pressed-hover-border-color);color:var(--nl-button-secondary-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--pressed):active{background-color:var(--nl-button-secondary-pressed-active-background-color);border-color:var(--nl-button-secondary-pressed-active-border-color);color:var(--nl-button-secondary-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--positive{background-color:var(--nl-button-secondary-positive-background-color);border-color:var(--nl-button-secondary-positive-border-color);color:var(--nl-button-secondary-positive-color)}.nl-button:where(.nl-button--secondary).nl-button--positive:hover{background-color:var(--nl-button-secondary-positive-hover-background-color);border-color:var(--nl-button-secondary-positive-hover-border-color);color:var(--nl-button-secondary-positive-hover-color)}.nl-button:where(.nl-button--secondary).nl-button--positive:active{background-color:var(--nl-button-secondary-positive-active-background-color);border-color:var(--nl-button-secondary-positive-active-border-color);color:var(--nl-button-secondary-positive-active-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-secondary-positive-pressed-background-color);border-color:var(--nl-button-secondary-positive-pressed-border-color);color:var(--nl-button-secondary-positive-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-secondary-positive-pressed-hover-background-color);border-color:var(--nl-button-secondary-positive-pressed-hover-border-color);color:var(--nl-button-secondary-positive-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-secondary-positive-pressed-active-background-color);border-color:var(--nl-button-secondary-positive-pressed-active-border-color);color:var(--nl-button-secondary-positive-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--negative{background-color:var(--nl-button-secondary-negative-background-color);border-color:var(--nl-button-secondary-negative-border-color);color:var(--nl-button-secondary-negative-color)}.nl-button:where(.nl-button--secondary).nl-button--negative:hover{background-color:var(--nl-button-secondary-negative-hover-background-color);border-color:var(--nl-button-secondary-negative-hover-border-color);color:var(--nl-button-secondary-negative-hover-color)}.nl-button:where(.nl-button--secondary).nl-button--negative:active{background-color:var(--nl-button-secondary-negative-active-background-color);border-color:var(--nl-button-secondary-negative-active-border-color);color:var(--nl-button-secondary-negative-active-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-secondary-negative-pressed-background-color);border-color:var(--nl-button-secondary-negative-pressed-border-color);color:var(--nl-button-secondary-negative-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-secondary-negative-pressed-hover-background-color);border-color:var(--nl-button-secondary-negative-pressed-hover-border-color);color:var(--nl-button-secondary-negative-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-secondary-negative-pressed-active-background-color);border-color:var(--nl-button-secondary-negative-pressed-active-border-color);color:var(--nl-button-secondary-negative-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--subtle){background-color:var(--nl-button-subtle-background-color);border-color:var(--nl-button-subtle-border-color);border-width:var(--nl-button-subtle-border-width);color:var(--nl-button-subtle-color);font-size:var(--nl-button-subtle-font-size);font-weight:var(--nl-button-subtle-font-weight);line-height:var(--nl-button-subtle-line-height)}.nl-button:where(.nl-button--subtle):hover{background-color:var(--nl-button-subtle-hover-background-color);border-color:var(--nl-button-subtle-hover-border-color);color:var(--nl-button-subtle-hover-color)}.nl-button:where(.nl-button--subtle):active{background-color:var(--nl-button-subtle-active-background-color);border-color:var(--nl-button-subtle-active-border-color);color:var(--nl-button-subtle-active-color)}.nl-button:where(.nl-button--subtle).nl-button--pressed{background-color:var(--nl-button-subtle-pressed-background-color);border-color:var(--nl-button-subtle-pressed-border-color);color:var(--nl-button-subtle-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--pressed):hover{background-color:var(--nl-button-subtle-pressed-hover-background-color);border-color:var(--nl-button-subtle-pressed-hover-border-color);color:var(--nl-button-subtle-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--pressed):active{background-color:var(--nl-button-subtle-pressed-active-background-color);border-color:var(--nl-button-subtle-pressed-active-border-color);color:var(--nl-button-subtle-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--positive{background-color:var(--nl-button-subtle-positive-background-color);border-color:var(--nl-button-subtle-positive-border-color);color:var(--nl-button-subtle-positive-color)}.nl-button:where(.nl-button--subtle).nl-button--positive:hover{background-color:var(--nl-button-subtle-positive-hover-background-color);border-color:var(--nl-button-subtle-positive-hover-border-color);color:var(--nl-button-subtle-positive-hover-color)}.nl-button:where(.nl-button--subtle).nl-button--positive:active{background-color:var(--nl-button-subtle-positive-active-background-color);border-color:var(--nl-button-subtle-positive-active-border-color);color:var(--nl-button-subtle-positive-active-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-subtle-positive-pressed-background-color);border-color:var(--nl-button-subtle-positive-pressed-border-color);color:var(--nl-button-subtle-positive-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-subtle-positive-pressed-hover-background-color);border-color:var(--nl-button-subtle-positive-pressed-hover-border-color);color:var(--nl-button-subtle-positive-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-subtle-positive-pressed-active-background-color);border-color:var(--nl-button-subtle-positive-pressed-active-border-color);color:var(--nl-button-subtle-positive-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--negative{background-color:var(--nl-button-subtle-negative-background-color);border-color:var(--nl-button-subtle-negative-border-color);color:var(--nl-button-subtle-negative-color)}.nl-button:where(.nl-button--subtle).nl-button--negative:hover{background-color:var(--nl-button-subtle-negative-hover-background-color);border-color:var(--nl-button-subtle-negative-hover-border-color);color:var(--nl-button-subtle-negative-hover-color)}.nl-button:where(.nl-button--subtle).nl-button--negative:active{background-color:var(--nl-button-subtle-negative-active-background-color);border-color:var(--nl-button-subtle-negative-active-border-color);color:var(--nl-button-subtle-negative-active-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-subtle-negative-pressed-background-color);border-color:var(--nl-button-subtle-negative-pressed-border-color);color:var(--nl-button-subtle-negative-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-subtle-negative-pressed-hover-background-color);border-color:var(--nl-button-subtle-negative-pressed-hover-border-color);color:var(--nl-button-subtle-negative-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-subtle-negative-pressed-active-background-color);border-color:var(--nl-button-subtle-negative-pressed-active-border-color);color:var(--nl-button-subtle-negative-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:focus-visible{background-color:var(--nl-button-focus-background-color);border-color:var(--nl-button-focus-border-color);color:var(--nl-button-focus-color)}", Ei = "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n  class=\"icon icon-tabler icons-tabler-outline icon-tabler-accessible\"\n>\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" />\n  <path d=\"M10 16.5l2 -3l2 3m-2 -3v-2l3 -1m-6 0l3 1\" />\n  <path d=\"M11.5 7.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0\" fill=\"currentColor\" />\n</svg>", Di = "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n  class=\"icon icon-tabler icons-tabler-outline icon-tabler-chevron-down\"\n>\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M6 9l6 6l6 -6\" />\n</svg>";
// ../../node_modules/.pnpm/@nl-design-system-community+clippy-components@3.11.2/node_modules/@nl-design-system-community/clippy-components/dist/decorate-CCFeLed1.js
function q(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// ../../node_modules/.pnpm/@nl-design-system-community+clippy-components@3.11.2/node_modules/@nl-design-system-community/clippy-components/dist/lib/FormElement/index.js
var Oi = class extends L {
	constructor(...e) {
		super(...e), this.name = "", this.hiddenLabel = "", this.disabled = !1, this.readonly = !1, this.internals_ = this.attachInternals(), this.#e = null;
	}
	#e;
	static {
		this.formAssociated = !0;
	}
	get form() {
		return this.internals_.form;
	}
	set value(e) {
		this.#e !== e && (this.#e = e, this.internals_.setFormValue(this.valueToFormValue(e)));
	}
	get value() {
		return this.#e;
	}
	valueToFormValue(e) {
		switch (!0) {
			case e == null: return null;
			case typeof e == "string" || e instanceof File: return e;
			case typeof e == "object": try {
				return JSON.stringify(e);
			} catch {
				return null;
			}
			default: return String(e);
		}
	}
};
q([R()], Oi.prototype, "name", void 0), q([R({ attribute: "hidden-label" })], Oi.prototype, "hiddenLabel", void 0), q([R({ type: Boolean })], Oi.prototype, "disabled", void 0), q([R({ type: Boolean })], Oi.prototype, "readonly", void 0), q([R({ converter: (e) => typeof e == "string" ? e : (console.error("Reimplement value setter with property decorator. The inherited implementation only supports string values by design."), null) })], Oi.prototype, "value", null);
// ../../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directives/class-map.js
var ki = Tr(class extends Er {
	constructor(e) {
		if (super(e), e.type !== wr.ATTRIBUTE || e.name !== "class" || e.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return " " + Object.keys(e).filter((t) => e[t]).join(" ") + " ";
	}
	update(e, [t]) {
		if (this.st === void 0) {
			this.st = /* @__PURE__ */ new Set(), e.strings !== void 0 && (this.nt = new Set(e.strings.join(" ").split(/\s/).filter((e) => e !== "")));
			for (let e in t) t[e] && !this.nt?.has(e) && this.st.add(e);
			return this.render(t);
		}
		let n = e.element.classList;
		for (let e of this.st) e in t || (n.remove(e), this.st.delete(e));
		for (let e in t) {
			let r = !!t[e];
			r === this.st.has(e) || this.nt?.has(e) || (r ? (n.add(e), this.st.add(e)) : (n.remove(e), this.st.delete(e)));
		}
		return N;
	}
}), Ai = ".nl-button{--nl-icon-block-size: var(--nl-button-icon-size);--nl-icon-inline-size: var(--nl-button-icon-size);--nl-icon-color: currentColor;align-items:center;block-size:fit-content;border-radius:var(--nl-button-border-radius);border-style:solid;box-sizing:border-box;column-gap:var(--nl-button-column-gap);cursor:pointer;display:inline-flex;font-family:var(--nl-button-font-family);font-feature-settings:inherit;inline-size:fit-content;justify-content:center;min-block-size:var(--nl-button-min-block-size, max(44px, fit-content));min-inline-size:var(--nl-button-min-inline-size, max(44px, fit-content));overflow-wrap:break-word;padding-block-end:var(--nl-button-padding-block-end);padding-block-start:var(--nl-button-padding-block-start);padding-inline-end:var(--nl-button-padding-inline-end);padding-inline-start:var(--nl-button-padding-inline-start);position:relative;text-align:start;text-box-trim:trim-both;text-decoration:none;-webkit-user-select:none;user-select:none;vertical-align:middle;background-color:var(--nl-button-default-background-color);border-color:var(--nl-button-default-border-color);border-width:var(--nl-button-default-border-width);color:var(--nl-button-default-color);font-size:var(--nl-button-default-font-size);font-weight:var(--nl-button-default-font-weight);line-height:var(--nl-button-default-line-height)}.nl-button:not(:has(*)),.nl-button:has(>:where(:first-child)):not(:has(>:where(.nl-button__icon-end,.nl-button__icon-start,.nl-button__label))){display:inline-block}@media screen and (forced-colors: active){.nl-button{background-color:ButtonFace !important;border-color:ButtonText !important;color:ButtonText !important}.nl-button--disabled{background-color:ButtonFace !important;border-color:GrayText !important;color:GrayText !important}.nl-button--pressed{background-color:ButtonText !important;border-color:ButtonText !important;color:ButtonFace !important;forced-color-adjust:none}.nl-button--pressed.nl-button--disabled{background-color:GrayText !important;border-color:GrayText !important;color:ButtonFace !important;forced-color-adjust:none}.nl-button:not(.nl-button--disabled):hover{border-color:Highlight !important}}.nl-button[hidden]{display:none}.nl-button--icon-only{padding-block-end:var(--nl-button-icon-only-padding-block-end, 0);padding-block-start:var(--nl-button-icon-only-padding-block-start, 0);padding-inline-end:var(--nl-button-icon-only-padding-inline-end, 0);padding-inline-start:var(--nl-button-icon-only-padding-inline-start, 0)}.nl-button--icon-only .nl-button__label{block-size:1px !important;border-width:0 !important;clip-path:inset(50%) !important;inline-size:1px !important;margin:-1px !important;overflow:hidden !important;padding:0 !important;position:absolute !important;white-space:nowrap !important}.nl-button__icon-start{line-height:0}.nl-button__icon-end{line-height:0}.nl-button__label{background-color:inherit;overflow-wrap:break-word;text-box-trim:trim-both}.nl-button::after{content:\"\";block-size:24px;display:block;inline-size:24px;left:50%;position:absolute;right:0;top:50%;transform:translateX(-50%) translateY(-50%)}.nl-button:hover{background-color:var(--nl-button-default-hover-background-color);border-color:var(--nl-button-default-hover-border-color);color:var(--nl-button-default-hover-color)}.nl-button:active{background-color:var(--nl-button-default-active-background-color);border-color:var(--nl-button-default-active-border-color);color:var(--nl-button-default-active-color)}.nl-button.nl-button--pressed{background-color:var(--nl-button-default-pressed-background-color);border-color:var(--nl-button-default-pressed-border-color);color:var(--nl-button-default-pressed-color)}.nl-button:where(.nl-button--pressed):hover{background-color:var(--nl-button-default-pressed-hover-background-color);border-color:var(--nl-button-default-pressed-hover-border-color);color:var(--nl-button-default-pressed-hover-color)}.nl-button:where(.nl-button--pressed):active{background-color:var(--nl-button-default-pressed-active-background-color);border-color:var(--nl-button-default-pressed-active-border-color);color:var(--nl-button-default-pressed-active-color)}.nl-button.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-default-pressed-disabled-background-color);border-color:var(--nl-button-default-pressed-disabled-border-color);color:var(--nl-button-default-pressed-disabled-color)}.nl-button.nl-button--disabled{cursor:not-allowed;background-color:var(--nl-button-default-disabled-background-color);border-color:var(--nl-button-default-disabled-border-color);color:var(--nl-button-default-disabled-color)}.nl-button.nl-button--busy{cursor:wait}.nl-button:where(.nl-button--primary){background-color:var(--nl-button-primary-background-color);border-color:var(--nl-button-primary-border-color);border-width:var(--nl-button-primary-border-width);color:var(--nl-button-primary-color);font-size:var(--nl-button-primary-font-size);font-weight:var(--nl-button-primary-font-weight);line-height:var(--nl-button-primary-line-height)}.nl-button:where(.nl-button--primary):hover{background-color:var(--nl-button-primary-hover-background-color);border-color:var(--nl-button-primary-hover-border-color);color:var(--nl-button-primary-hover-color)}.nl-button:where(.nl-button--primary):active{background-color:var(--nl-button-primary-active-background-color);border-color:var(--nl-button-primary-active-border-color);color:var(--nl-button-primary-active-color)}.nl-button:where(.nl-button--primary).nl-button--pressed{background-color:var(--nl-button-primary-pressed-background-color);border-color:var(--nl-button-primary-pressed-border-color);color:var(--nl-button-primary-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--pressed):hover{background-color:var(--nl-button-primary-pressed-hover-background-color);border-color:var(--nl-button-primary-pressed-hover-border-color);color:var(--nl-button-primary-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--pressed):active{background-color:var(--nl-button-primary-pressed-active-background-color);border-color:var(--nl-button-primary-pressed-active-border-color);color:var(--nl-button-primary-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--positive{background-color:var(--nl-button-primary-positive-background-color);border-color:var(--nl-button-primary-positive-border-color);color:var(--nl-button-primary-positive-color)}.nl-button:where(.nl-button--primary).nl-button--positive:hover{background-color:var(--nl-button-primary-positive-hover-background-color);border-color:var(--nl-button-primary-positive-hover-border-color);color:var(--nl-button-primary-positive-hover-color)}.nl-button:where(.nl-button--primary).nl-button--positive:active{background-color:var(--nl-button-primary-positive-active-background-color);border-color:var(--nl-button-primary-positive-active-border-color);color:var(--nl-button-primary-positive-active-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-primary-positive-pressed-background-color);border-color:var(--nl-button-primary-positive-pressed-border-color);color:var(--nl-button-primary-positive-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-primary-positive-pressed-hover-background-color);border-color:var(--nl-button-primary-positive-pressed-hover-border-color);color:var(--nl-button-primary-positive-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-primary-positive-pressed-active-background-color);border-color:var(--nl-button-primary-positive-pressed-active-border-color);color:var(--nl-button-primary-positive-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--negative{background-color:var(--nl-button-primary-negative-background-color);border-color:var(--nl-button-primary-negative-border-color);color:var(--nl-button-primary-negative-color)}.nl-button:where(.nl-button--primary).nl-button--negative:hover{background-color:var(--nl-button-primary-negative-hover-background-color);border-color:var(--nl-button-primary-negative-hover-border-color);color:var(--nl-button-primary-negative-hover-color)}.nl-button:where(.nl-button--primary).nl-button--negative:active{background-color:var(--nl-button-primary-negative-active-background-color);border-color:var(--nl-button-primary-negative-active-border-color);color:var(--nl-button-primary-negative-active-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-primary-negative-pressed-background-color);border-color:var(--nl-button-primary-negative-pressed-border-color);color:var(--nl-button-primary-negative-pressed-color)}.nl-button:where(.nl-button--primary.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-primary-negative-pressed-hover-background-color);border-color:var(--nl-button-primary-negative-pressed-hover-border-color);color:var(--nl-button-primary-negative-pressed-hover-color)}.nl-button:where(.nl-button--primary.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-primary-negative-pressed-active-background-color);border-color:var(--nl-button-primary-negative-pressed-active-border-color);color:var(--nl-button-primary-negative-pressed-active-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-primary-pressed-disabled-background-color);border-color:var(--nl-button-primary-pressed-disabled-border-color);color:var(--nl-button-primary-pressed-disabled-color)}.nl-button:where(.nl-button--primary).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-primary-disabled-background-color);border-color:var(--nl-button-primary-disabled-border-color);color:var(--nl-button-primary-disabled-color)}.nl-button:where(.nl-button--secondary){background-color:var(--nl-button-secondary-background-color);border-color:var(--nl-button-secondary-border-color);border-width:var(--nl-button-secondary-border-width);color:var(--nl-button-secondary-color);font-size:var(--nl-button-secondary-font-size);font-weight:var(--nl-button-secondary-font-weight);line-height:var(--nl-button-secondary-line-height)}.nl-button:where(.nl-button--secondary):hover{background-color:var(--nl-button-secondary-hover-background-color);border-color:var(--nl-button-secondary-hover-border-color);color:var(--nl-button-secondary-hover-color)}.nl-button:where(.nl-button--secondary):active{background-color:var(--nl-button-secondary-active-background-color);border-color:var(--nl-button-secondary-active-border-color);color:var(--nl-button-secondary-active-color)}.nl-button:where(.nl-button--secondary).nl-button--pressed{background-color:var(--nl-button-secondary-pressed-background-color);border-color:var(--nl-button-secondary-pressed-border-color);color:var(--nl-button-secondary-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--pressed):hover{background-color:var(--nl-button-secondary-pressed-hover-background-color);border-color:var(--nl-button-secondary-pressed-hover-border-color);color:var(--nl-button-secondary-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--pressed):active{background-color:var(--nl-button-secondary-pressed-active-background-color);border-color:var(--nl-button-secondary-pressed-active-border-color);color:var(--nl-button-secondary-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--positive{background-color:var(--nl-button-secondary-positive-background-color);border-color:var(--nl-button-secondary-positive-border-color);color:var(--nl-button-secondary-positive-color)}.nl-button:where(.nl-button--secondary).nl-button--positive:hover{background-color:var(--nl-button-secondary-positive-hover-background-color);border-color:var(--nl-button-secondary-positive-hover-border-color);color:var(--nl-button-secondary-positive-hover-color)}.nl-button:where(.nl-button--secondary).nl-button--positive:active{background-color:var(--nl-button-secondary-positive-active-background-color);border-color:var(--nl-button-secondary-positive-active-border-color);color:var(--nl-button-secondary-positive-active-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-secondary-positive-pressed-background-color);border-color:var(--nl-button-secondary-positive-pressed-border-color);color:var(--nl-button-secondary-positive-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-secondary-positive-pressed-hover-background-color);border-color:var(--nl-button-secondary-positive-pressed-hover-border-color);color:var(--nl-button-secondary-positive-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-secondary-positive-pressed-active-background-color);border-color:var(--nl-button-secondary-positive-pressed-active-border-color);color:var(--nl-button-secondary-positive-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--negative{background-color:var(--nl-button-secondary-negative-background-color);border-color:var(--nl-button-secondary-negative-border-color);color:var(--nl-button-secondary-negative-color)}.nl-button:where(.nl-button--secondary).nl-button--negative:hover{background-color:var(--nl-button-secondary-negative-hover-background-color);border-color:var(--nl-button-secondary-negative-hover-border-color);color:var(--nl-button-secondary-negative-hover-color)}.nl-button:where(.nl-button--secondary).nl-button--negative:active{background-color:var(--nl-button-secondary-negative-active-background-color);border-color:var(--nl-button-secondary-negative-active-border-color);color:var(--nl-button-secondary-negative-active-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-secondary-negative-pressed-background-color);border-color:var(--nl-button-secondary-negative-pressed-border-color);color:var(--nl-button-secondary-negative-pressed-color)}.nl-button:where(.nl-button--secondary.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-secondary-negative-pressed-hover-background-color);border-color:var(--nl-button-secondary-negative-pressed-hover-border-color);color:var(--nl-button-secondary-negative-pressed-hover-color)}.nl-button:where(.nl-button--secondary.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-secondary-negative-pressed-active-background-color);border-color:var(--nl-button-secondary-negative-pressed-active-border-color);color:var(--nl-button-secondary-negative-pressed-active-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-secondary-pressed-disabled-background-color);border-color:var(--nl-button-secondary-pressed-disabled-border-color);color:var(--nl-button-secondary-pressed-disabled-color)}.nl-button:where(.nl-button--secondary).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-secondary-disabled-background-color);border-color:var(--nl-button-secondary-disabled-border-color);color:var(--nl-button-secondary-disabled-color)}.nl-button:where(.nl-button--subtle){background-color:var(--nl-button-subtle-background-color);border-color:var(--nl-button-subtle-border-color);border-width:var(--nl-button-subtle-border-width);color:var(--nl-button-subtle-color);font-size:var(--nl-button-subtle-font-size);font-weight:var(--nl-button-subtle-font-weight);line-height:var(--nl-button-subtle-line-height)}.nl-button:where(.nl-button--subtle):hover{background-color:var(--nl-button-subtle-hover-background-color);border-color:var(--nl-button-subtle-hover-border-color);color:var(--nl-button-subtle-hover-color)}.nl-button:where(.nl-button--subtle):active{background-color:var(--nl-button-subtle-active-background-color);border-color:var(--nl-button-subtle-active-border-color);color:var(--nl-button-subtle-active-color)}.nl-button:where(.nl-button--subtle).nl-button--pressed{background-color:var(--nl-button-subtle-pressed-background-color);border-color:var(--nl-button-subtle-pressed-border-color);color:var(--nl-button-subtle-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--pressed):hover{background-color:var(--nl-button-subtle-pressed-hover-background-color);border-color:var(--nl-button-subtle-pressed-hover-border-color);color:var(--nl-button-subtle-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--pressed):active{background-color:var(--nl-button-subtle-pressed-active-background-color);border-color:var(--nl-button-subtle-pressed-active-border-color);color:var(--nl-button-subtle-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--positive{background-color:var(--nl-button-subtle-positive-background-color);border-color:var(--nl-button-subtle-positive-border-color);color:var(--nl-button-subtle-positive-color)}.nl-button:where(.nl-button--subtle).nl-button--positive:hover{background-color:var(--nl-button-subtle-positive-hover-background-color);border-color:var(--nl-button-subtle-positive-hover-border-color);color:var(--nl-button-subtle-positive-hover-color)}.nl-button:where(.nl-button--subtle).nl-button--positive:active{background-color:var(--nl-button-subtle-positive-active-background-color);border-color:var(--nl-button-subtle-positive-active-border-color);color:var(--nl-button-subtle-positive-active-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--pressed{background-color:var(--nl-button-subtle-positive-pressed-background-color);border-color:var(--nl-button-subtle-positive-pressed-border-color);color:var(--nl-button-subtle-positive-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--positive).nl-button--pressed:hover{background-color:var(--nl-button-subtle-positive-pressed-hover-background-color);border-color:var(--nl-button-subtle-positive-pressed-hover-border-color);color:var(--nl-button-subtle-positive-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--positive).nl-button--pressed:active{background-color:var(--nl-button-subtle-positive-pressed-active-background-color);border-color:var(--nl-button-subtle-positive-pressed-active-border-color);color:var(--nl-button-subtle-positive-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--positive.nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--negative{background-color:var(--nl-button-subtle-negative-background-color);border-color:var(--nl-button-subtle-negative-border-color);color:var(--nl-button-subtle-negative-color)}.nl-button:where(.nl-button--subtle).nl-button--negative:hover{background-color:var(--nl-button-subtle-negative-hover-background-color);border-color:var(--nl-button-subtle-negative-hover-border-color);color:var(--nl-button-subtle-negative-hover-color)}.nl-button:where(.nl-button--subtle).nl-button--negative:active{background-color:var(--nl-button-subtle-negative-active-background-color);border-color:var(--nl-button-subtle-negative-active-border-color);color:var(--nl-button-subtle-negative-active-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--pressed{background-color:var(--nl-button-subtle-negative-pressed-background-color);border-color:var(--nl-button-subtle-negative-pressed-border-color);color:var(--nl-button-subtle-negative-pressed-color)}.nl-button:where(.nl-button--subtle.nl-button--negative).nl-button--pressed:hover{background-color:var(--nl-button-subtle-negative-pressed-hover-background-color);border-color:var(--nl-button-subtle-negative-pressed-hover-border-color);color:var(--nl-button-subtle-negative-pressed-hover-color)}.nl-button:where(.nl-button--subtle.nl-button--negative).nl-button--pressed:active{background-color:var(--nl-button-subtle-negative-pressed-active-background-color);border-color:var(--nl-button-subtle-negative-pressed-active-border-color);color:var(--nl-button-subtle-negative-pressed-active-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--pressed.nl-button--disabled{background-color:var(--nl-button-subtle-pressed-disabled-background-color);border-color:var(--nl-button-subtle-pressed-disabled-border-color);color:var(--nl-button-subtle-pressed-disabled-color)}.nl-button:where(.nl-button--subtle).nl-button--negative.nl-button--disabled{background-color:var(--nl-button-subtle-disabled-background-color);border-color:var(--nl-button-subtle-disabled-border-color);color:var(--nl-button-subtle-disabled-color)}.nl-button:focus-visible{background-color:var(--nl-button-focus-background-color);border-color:var(--nl-button-focus-border-color);color:var(--nl-button-focus-color)}/*# sourceMappingURL=button.css.map */\n", ji = D`
  .clippy-button--small {
    --nl-button-min-inline-size: var(--clippy-button-small-min-inline-size, 32px);
    --nl-button-min-block-size: var(--clippy-button-small-min-block-size, 32px);
    --clippy-icon-size: var(--clippy-button-small-icon, 18px);
  }

  /**
   * Subtle inverse
   * An easy solution to add an extra purpose for a subtle button on a inverse background.
   * 'nl-button--subtle-inverse' is combined in the component with the 'nl-button--subtle' class.
   * Tokens are proposed in this PR: https://github.com/nl-design-system/themes/pull/1368.
   * TODO: when there is a definitive solution update/remove this code.
   */
  .nl-button:where(.nl-button--subtle-inverse) {
    color: var(--basis-color-accent-1-inverse-color-default);
  }
  .nl-button:where(.nl-button--subtle-inverse):hover {
    background-color: var(--basis-color-accent-1-inverse-bg-hover);
    color: var(--basis-color-accent-1-inverse-color-hover);
  }
  .nl-button:where(.nl-button--subtle-inverse):active {
    background-color: var(--basis-color-accent-1-inverse-bg-active);
    color: var(--basis-color-accent-1-inverse-color-active);
  }
`, Mi = "clippy-button", Ni = "medium", J = class extends Oi {
	constructor(...e) {
		super(...e), this.iconOnly = !1, this.toggle = void 0, this.pressed = !1, this.busy = !1, this.expanded = !1, this.controls = void 0, this.size = Ni, this.type = "button";
	}
	static {
		this.styles = [E(Ai), ji];
	}
	render() {
		return M`
      <button
        type=${this.type}
        aria-pressed=${this.toggle ? this.pressed : P}
        aria-disabled=${this.disabled || P}
        aria-expanded=${this.expanded || P}
        aria-controls=${this.controls || P}
        class=${ki({
			[`clippy-button--${this.size}`]: this.size !== Ni,
			[`nl-button--${this.hint}`]: !!this.hint,
			[`nl-button--${this.purpose}`]: !!this.purpose && this.purpose !== "subtle-inverse",
			"nl-button": !0,
			"nl-button--busy": this.busy,
			"nl-button--disabled": this.disabled,
			"nl-button--icon-only": this.iconOnly,
			"nl-button--pressed": this.toggle ? this.pressed : !1,
			"nl-button--subtle nl-button--subtle-inverse": !!this.purpose && this.purpose === "subtle-inverse"
		})}
      >
        <slot name="iconStart" class="nl-button__icon-start"></slot>
        <span class="nl-button__label"><slot></slot></span>
        <slot name="iconEnd" class="nl-button__icon-end"></slot>
      </button>
    `;
	}
};
q([R({
	attribute: "icon-only",
	type: Boolean
})], J.prototype, "iconOnly", void 0), q([R({ type: Boolean })], J.prototype, "toggle", void 0), q([R({ type: Boolean })], J.prototype, "pressed", void 0), q([R({ type: Boolean })], J.prototype, "busy", void 0), q([R({ type: Boolean })], J.prototype, "expanded", void 0), q([R({ type: String })], J.prototype, "controls", void 0), q([R({
	converter: { fromAttribute: (e) => {
		if (e === "positive" || e === "negative") return e;
		console.warn(`Invalid hint "${e}".`);
	} },
	type: String
})], J.prototype, "hint", void 0), q([R({
	converter: { fromAttribute: (e) => e === "small" || e === "medium" ? e : (console.warn(`Invalid size "${e}". Using default "medium".`), "medium") },
	type: String
})], J.prototype, "size", void 0), q([R({
	converter: { fromAttribute: (e) => {
		if (e === "primary" || e === "secondary" || e === "subtle" || e === "subtle-inverse") return e;
		console.warn(`Invalid purpose "${e}".`);
	} },
	reflect: !0,
	type: String
})], J.prototype, "purpose", void 0), q([R({
	converter: { fromAttribute: (e) => e === "button" || e === "submit" || e === "reset" ? e : (console.warn(`Invalid button type "${e}". Using default "button".`), "button") },
	type: String
})], J.prototype, "type", void 0), J = q([T(Mi)], J);
// ../../node_modules/.pnpm/@nl-design-system-community+clippy-components@3.11.2/node_modules/@nl-design-system-community/clippy-components/dist/clippy-icon-DjjLbhhQ.js
var Pi = D`
  :host {
    block-size: var(--clippy-icon-size);
    color: var(--clippy-icon-color);
    display: inline-block;
    font-size: var(--clippy-icon-size);
    inline-size: var(--clippy-icon-size);
    inset-block-start: var(--clippy-icon-inset-block-start, 0);
    position: relative;
  }

  ::slotted(svg) {
    block-size: 100%;
    inline-size: 100%;
    pointer-events: none;
  }
`, Fi = "clippy-icon", Ii = class extends L {
	static {
		this.styles = [Pi];
	}
	render() {
		return M`<slot></slot>`;
	}
	connectedCallback() {
		super.connectedCallback(), this.hasAttribute("aria-hidden") || this.setAttribute("aria-hidden", "true");
	}
};
Ii = q([T(Fi)], Ii);
// src/components/toolbar/toolbar-accessibility-notifications/styles.ts
var Li = D`
  :host([floating]) {
    background-color: var(--basis-color-default-bg-document, Canvas);
    inset-block-end: var(--basis-space-block-md);
    inset-inline-end: var(--basis-space-inline-md);
    position: fixed;
    z-index: 2147482000;
  }

  :host([floating][floating-position='top-right']) {
    inset-block-end: auto;
    inset-block-start: var(--basis-space-block-md);
  }

  .clippy-accessibility-notifications {
    anchor-name: --clippy-notifications-trigger;
    position: relative;
  }

  .clippy-accessibility-notifications__panel {
    position: fixed;
    inset-block-start: anchor(--clippy-notifications-trigger bottom);
    inset-inline-end: anchor(--clippy-notifications-trigger right);
    position-try-fallbacks: flip-block;
    display: flex;
    flex-direction: column;
    min-inline-size: max-content;
    border-radius: var(--nl-button-border-radius);
    box-shadow: var(--basis-box-shadow-lg);
    background-color: var(--basis-color-default-bg-document);
    z-index: 1000;

    & .nl-button {
      --nl-button-border-radius: 0;
      inline-size: 100%;
      justify-content: flex-start;
    }
  }

  .clippy-accessibility-notifications__dot-badge {
    --clippy-notifications-dot-badge-size: var(--basis-space-inline-md);
    --clippy-notifications-dot-badge-inset: var(--basis-space-inline-sm);

    position: absolute;
    inset-block-start: var(--clippy-notifications-dot-badge-inset);
    inset-inline-end: var(--clippy-notifications-dot-badge-inset);
    inline-size: var(--clippy-notifications-dot-badge-size);
    block-size: var(--clippy-notifications-dot-badge-size);
    border-radius: var(--basis-border-radius-round);
    background-color: var(--basis-color-negative-inverse-bg-default);
    pointer-events: none;
  }
`, Ri = "clippy-accessibility-notifications", zi = ["top-right", "bottom-right"], Bi = "bottom-right", Vi = (e) => zi.includes(e), Y = class extends L {
	constructor(...e) {
		super(...e), this.floating = !1, this.floatingPosition = Bi, this.disabled = !1, this._expanded = !1, this.#e = () => {
			this.disabled || (this._expanded = !this._expanded);
		}, this.#t = (e = "validations") => {
			this._expanded = !1, globalThis.dispatchEvent(new CustomEvent(H.OPEN_DOCUMENT_OVERVIEW, { detail: {
				identifier: this.identifier,
				mode: e
			} }));
		}, this.#n = (e) => {
			e.key === "Escape" && (this._expanded = !1);
		};
	}
	static {
		this.styles = [
			Li,
			E(Se),
			E(Ti),
			xr
		];
	}
	updated(e) {
		super.updated(e), e.has("disabled") && this.disabled && (this._expanded = !1);
	}
	#e;
	#t;
	#n;
	connectedCallback() {
		super.connectedCallback(), U(this), this.addEventListener("keydown", this.#n);
	}
	disconnectedCallback() {
		this.removeEventListener("keydown", this.#n), super.disconnectedCallback();
	}
	focus() {
		this.shadowRoot?.querySelector("clippy-button")?.shadowRoot?.querySelector("button")?.focus();
	}
	render() {
		let { size: e = 0 } = this.violationsMap ?? {};
		return M`
      <span data-toolbar-item="accessibility-notifications" class="clippy-accessibility-notifications">
        <clippy-button
          @click=${this.#e}
          aria-expanded=${this._expanded}
          .pressed=${this._expanded}
          .disabled=${this.disabled}
          icon-only
          size="small"
          purpose="subtle"
          toggle
        >
          <clippy-icon slot="iconStart">${B(Ei)}</clippy-icon>
          ${s("Show accessibility notifications")}
          <clippy-icon slot="iconEnd">${B(Di)}</clippy-icon>
        </clippy-button>
        ${e > 0 ? M`<span class="clippy-accessibility-notifications__dot-badge" aria-hidden="true"></span>` : P}
        ${this._expanded ? M`
                <div class="clippy-accessibility-notifications__panel">
                  <button class="nl-button nl-button--subtle" @click=${() => this.#t()}>
                    ${s("Errors, warnings and tips")}
                    ${e > 0 ? M`<span class="nl-number-badge">${e}</span>` : P}
                  </button>
                  <button class="nl-button nl-button--subtle" @click=${() => this.#t("heading-structure")}>
                    ${s("Heading structure")}
                  </button>
                  <button class="nl-button nl-button--subtle" @click=${() => this.#t("link-list")}>
                    ${s("Links")}
                  </button>
                  <button class="nl-button nl-button--subtle" @click=${() => this.#t("language-changes")}>
                    ${s("Language changes")}
                  </button>
                </div>
              ` : P}
      </span>
      <div class="sr-only" aria-live=${e > 0 ? "polite" : "off"}>
        ${s(r`Total ${e} accessibility notifications found.`)}
      </div>
    `;
	}
};
G([R({ attribute: !1 })], Y.prototype, "violationsMap", void 0), G([R({ attribute: !1 })], Y.prototype, "identifier", void 0), G([R({
	reflect: !0,
	type: Boolean
})], Y.prototype, "floating", void 0), G([R({
	attribute: "floating-position",
	reflect: !0
})], Y.prototype, "floatingPosition", void 0), G([R({
	reflect: !0,
	type: Boolean
})], Y.prototype, "disabled", void 0), G([z()], Y.prototype, "_expanded", void 0), Y = G([u(), T(Ri)], Y);
// ../../node_modules/.pnpm/@amsterdam+design-system-css@4.5.0/node_modules/@amsterdam/design-system-css/dist/tabs/tabs.css?inline
var Hi = ".ams-tabs{gap:var(--ams-tabs-gap);display:grid}.ams-tabs__list{box-shadow:var(--ams-tabs-list-box-shadow);overscroll-behavior-x:contain;scroll-snap-type:x mandatory;flex-wrap:nowrap;display:flex;overflow:auto hidden}.ams-tabs__button{color:var(--ams-tabs-button-color);cursor:var(--ams-tabs-button-cursor);font-family:var(--ams-tabs-button-font-family);font-size:var(--ams-tabs-button-font-size);font-weight:var(--ams-tabs-button-font-weight);line-height:var(--ams-tabs-button-line-height);outline-offset:var(--ams-tabs-button-outline-offset);padding-block:0;padding-inline:0;padding-block:var(--ams-tabs-button-padding-block);padding-inline:var(--ams-tabs-button-padding-inline);scroll-snap-align:start;background-color:#0000;border-style:none;flex-shrink:0;margin-block:0;margin-inline:0;display:grid}.ams-tabs__button:disabled{color:var(--ams-tabs-button-disabled-color);cursor:var(--ams-tabs-button-disabled-cursor)}@media (forced-colors:active){.ams-tabs__button:disabled{color:graytext}}@media (hover:hover){.ams-tabs__button:hover:not([disabled]){color:var(--ams-tabs-button-hover-color)}.ams-tabs__button:hover:not([aria-selected=true],[disabled]){box-shadow:var(--ams-tabs-button-hover-box-shadow)}}.ams-tabs__button[aria-selected=true]{box-shadow:var(--ams-tabs-button-selected-box-shadow);font-weight:var(--ams-tabs-button-selected-font-weight)}@media (forced-colors:active){.ams-tabs__button[aria-selected=true]{background-color:selecteditem}}.ams-tabs__button-label,.ams-tabs__button-label-hidden{grid-area:1/1}.ams-tabs__button-label-hidden{font-weight:var(--ams-tabs-button-selected-font-weight);pointer-events:none;-webkit-user-select:none;user-select:none;visibility:hidden}.ams-tabs__panel{overscroll-behavior-x:contain;overflow:auto hidden}", Ui = ".nl-data-badge{background-color:var(--nl-data-badge-background-color);border-color:var(--nl-data-badge-border-color,currentColor);border-radius:var(--nl-data-badge-border-radius,0);border-style:solid;border-width:var(--nl-data-badge-border-width,1px);box-sizing:border-box;color:var(--nl-data-badge-color);font-family:var(--nl-data-badge-font-family);font-size:var(--nl-data-badge-font-size);font-weight:var(--nl-data-badge-font-weight);line-height:var(--nl-data-badge-line-height);max-block-size:max-content;max-inline-size:max-content;min-block-size:var(--nl-data-badge-min-block-size);min-inline-size:var(--nl-data-badge-min-inline-size);padding-block:var(--nl-data-badge-padding-block);padding-inline:var(--nl-data-badge-padding-inline);text-decoration:none;display:inline-block}@media screen and (forced-colors:active){.nl-data-badge{border-color:currentColor;border-width:min(var(--nl-data-badge-border-width,1px),1px)}}", Wi = ".nl-heading{box-sizing:border-box;break-after:avoid;break-inside:avoid}.nl-heading--level-1{color:var(--nl-heading-level-1-color,inherit);font-family:var(--nl-heading-level-1-font-family);font-size:var(--nl-heading-level-1-font-size,revert);font-weight:var(--nl-heading-level-1-font-weight,bold);line-height:var(--nl-heading-level-1-line-height);margin-block-start:var(--nl-heading-level-1-margin-block-start,revert);margin-block-end:var(--nl-heading-level-1-margin-block-end,revert)}.nl-heading--level-2{color:var(--nl-heading-level-2-color,inherit);font-family:var(--nl-heading-level-2-font-family);font-size:var(--nl-heading-level-2-font-size,revert);font-weight:var(--nl-heading-level-2-font-weight,bold);line-height:var(--nl-heading-level-2-line-height);margin-block-start:var(--nl-heading-level-2-margin-block-start,revert);margin-block-end:var(--nl-heading-level-2-margin-block-end,revert)}.nl-heading--level-3{color:var(--nl-heading-level-3-color,inherit);font-family:var(--nl-heading-level-3-font-family);font-size:var(--nl-heading-level-3-font-size,revert);font-weight:var(--nl-heading-level-3-font-weight,bold);line-height:var(--nl-heading-level-3-line-height);margin-block-start:var(--nl-heading-level-3-margin-block-start,revert);margin-block-end:var(--nl-heading-level-3-margin-block-end,revert)}.nl-heading--level-4{color:var(--nl-heading-level-4-color,inherit);font-family:var(--nl-heading-level-4-font-family);font-size:var(--nl-heading-level-4-font-size,revert);font-weight:var(--nl-heading-level-4-font-weight,bold);line-height:var(--nl-heading-level-4-line-height);margin-block-start:var(--nl-heading-level-4-margin-block-start,revert);margin-block-end:var(--nl-heading-level-4-margin-block-end,revert)}.nl-heading--level-5{color:var(--nl-heading-level-5-color,inherit);font-family:var(--nl-heading-level-5-font-family);font-size:var(--nl-heading-level-5-font-size,revert);font-weight:var(--nl-heading-level-5-font-weight,bold);line-height:var(--nl-heading-level-5-line-height);margin-block-start:var(--nl-heading-level-5-margin-block-start,revert);margin-block-end:var(--nl-heading-level-5-margin-block-end,revert)}.nl-heading--level-6{color:var(--nl-heading-level-6-color,inherit);font-family:var(--nl-heading-level-6-font-family);font-size:var(--nl-heading-level-6-font-size,revert);font-weight:var(--nl-heading-level-6-font-weight,bold);line-height:var(--nl-heading-level-6-line-height);margin-block-start:var(--nl-heading-level-6-margin-block-start,revert);margin-block-end:var(--nl-heading-level-6-margin-block-end,revert)}", Gi = ".nl-link:any-link{--_nl-link-forced-colors-color:LinkText;box-sizing:border-box;color:var(--_nl-link-state-color,var(--nl-link-color,var(--_nl-link-forced-colors-color)));-webkit-text-decoration-color:var(--_nl-link-state-text-decoration-color,var(--nl-link-text-decoration-color,currentcolor));text-decoration-color:var(--_nl-link-state-text-decoration-color,var(--nl-link-text-decoration-color,currentcolor));-webkit-text-decoration-line:var(--_nl-link-state-text-decoration-line,var(--nl-link-text-decoration-line,underline));text-decoration-line:var(--_nl-link-state-text-decoration-line,var(--nl-link-text-decoration-line,underline));-webkit-text-decoration-skip-ink:all;text-decoration-skip-ink:all;text-decoration-thickness:max(var(--_nl-link-state-text-decoration-thickness,var(--nl-link-text-decoration-thickness)),1px);text-underline-offset:var(--nl-link-text-underline-offset)}.nl-link:any-link:hover{--_nl-link-forced-colors-color:LinkText;--_nl-link-state-color:var(--nl-link-hover-color);--_nl-link-state-text-decoration-line:var(--nl-link-hover-text-decoration-line);--_nl-link-state-text-decoration-thickness:var(--nl-link-hover-text-decoration-thickness);-webkit-text-decoration-skip-ink:none;text-decoration-skip-ink:none}.nl-link:any-link:active{--_nl-link-forced-colors-color:ActiveText;--_nl-link-state-color:var(--nl-link-active-color)}.nl-link--current:any-link{cursor:var(--nl-link-current-cursor,normal)}.nl-link--inline-box:any-link{color:unset;-webkit-text-decoration-line:unset;text-decoration-line:unset;text-decoration-skip-ink:unset;text-decoration-thickness:unset;text-underline-offset:unset;display:inline-block}.nl-link--disabled{--_nl-link-forced-colors-color:GrayText;--_nl-link-state-color:var(--nl-link-disabled-color);cursor:var(--nl-link-disabled-cursor,not-allowed);text-decoration-line:none}", Ki = "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n  class=\"icon icon-tabler icons-tabler-outline icon-tabler-external-link\"\n>\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6\" />\n  <path d=\"M11 13l9 -9\" />\n  <path d=\"M15 4h5v5\" />\n</svg>";
// ../../node_modules/.pnpm/lit-html@3.3.3/node_modules/lit-html/directives/map.js
function* qi(e, t) {
	if (e !== void 0) {
		let n = 0;
		for (let r of e) yield t(r, n++);
	}
}
// src/components/validations/validation-button/styles.ts
var Ji = D`
  :host {
    display: inline-flex;
    flex-shrink: 0;
  }

  .clippy-validation-button {
    align-items: center;
    background: none;
    block-size: var(--basis-size-icon-md);
    border-radius: var(--basis-border-radius-sm);
    border-width: var(--basis-border-width-none);
    color: var(--basis-color-info-color-default);
    cursor: pointer;
    display: inline-flex;
    inline-size: var(--basis-size-icon-md);
    justify-content: center;
    padding: 0;

    &:focus-visible {
      outline: var(--basis-focus-outline-color) var(--basis-focus-outline-style) var(--basis-focus-outline-width);
      outline-offset: var(--basis-focus-outline-offset);
    }

    svg {
      block-size: var(--basis-size-icon-sm);
      inline-size: var(--basis-size-icon-sm);
    }
  }

  .clippy-validation-button__icon {
    display: flex;
  }

  .clippy-validation-button--error {
    color: var(--basis-color-negative-color-default);
  }

  .clippy-validation-button--warning {
    color: var(--basis-color-warning-color-default);
  }
`, Yi = "clippy-validation-button", Xi = class extends L {
	constructor(...e) {
		super(...e), this.violations = [], this.#e = () => {
			let [{ display: e, range: t, severity: n }] = this.violations;
			e === "inline" && t && oi(n, t);
		}, this.#t = () => {
			let e = this.violations.map(({ range: e }) => e).filter((e) => e !== void 0);
			globalThis.dispatchEvent(new CustomEvent(H.OPEN_VALIDATION_GROUP, { detail: {
				identifier: this.identifier,
				ranges: e
			} }));
		};
	}
	static {
		this.styles = [Ji, xr];
	}
	connectedCallback() {
		super.connectedCallback(), U(this);
	}
	disconnectedCallback() {
		W(), super.disconnectedCallback();
	}
	#e;
	#t;
	render() {
		if (this.violations.length === 0) return P;
		let [{ messages: e, severity: t }] = this.violations, n = e.title.replace(/\.$/, "");
		return M`<button
      class="clippy-validation-button clippy-validation-button--${t}"
      type="button"
      @click=${this.#t}
      @mouseenter=${this.#e}
      @mouseleave=${W}
      @focus=${this.#e}
      @blur=${W}
    >
      <span class="clippy-validation-button__icon" aria-hidden="true">${B(gi(t))}</span>
      <span class="sr-only">${s(r`Open validation '${n}'`)}</span>
    </button>`;
	}
};
G([R({ attribute: !1 })], Xi.prototype, "violations", void 0), G([R({ attribute: !1 })], Xi.prototype, "identifier", void 0), Xi = G([u(), T(Yi)], Xi);
// src/utils/ignores.ts
var Zi = (e, t) => !!t && e.closest(t) !== null, Qi = D`
  :host {
    --nl-data-badge-min-inline-size: initial;
    --nl-button-column-gap: var(--basis-space-inline-sm);
    --nl-button-padding-block-start: var(--basis-space-block-sm);
    --nl-button-padding-block-end: var(--basis-space-block-sm);
    --nl-button-padding-inline-start: var(--basis-space-block-sm);
    --nl-button-padding-inline-end: var(--basis-space-block-sm);
    --nl-button-min-block-size: initial;
    display: block;
  }
  @media (prefers-reduced-motion: no-preference) {
    :host {
      scroll-behavior: smooth;
    }
  }
  .clippy-heading-structure__list {
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-sm);
    list-style: none;
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);
  }

  .clippy-heading-structure__item {
    align-items: center;
    display: flex;
    gap: var(--basis-space-inline-sm);
    min-inline-size: 0;
  }

  .clippy-heading-structure__button {
    align-items: baseline;
    display: flex;
    inline-size: 100%;
    justify-content: start;
    min-inline-size: 0;
    text-align: start;
    text-box-trim: none;
  }

  .clippy-heading-structure__button .nl-data-badge {
    flex-shrink: 0;
  }

  .clippy-heading-structure__text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-inline-size: 0;
  }

  .clippy-heading-structure__item[data-level='2'] {
    padding-inline-start: var(--basis-space-inline-lg);
  }
  .clippy-heading-structure__item[data-level='3'] {
    padding-inline-start: calc(2 * var(--basis-space-inline-lg));
  }
  .clippy-heading-structure__item[data-level='4'] {
    padding-inline-start: calc(3 * var(--basis-space-inline-lg));
  }
  .clippy-heading-structure__item[data-level='5'] {
    padding-inline-start: calc(4 * var(--basis-space-inline-lg));
  }
  .clippy-heading-structure__item[data-level='6'] {
    padding-inline-start: calc(5 * var(--basis-space-inline-lg));
  }

  .clippy-heading-structure__button--error {
    --nl-button-subtle-active-color: var(--basis-color-negative-color-active);
    --nl-button-subtle-color: var(--basis-color-negative-color-default);
    --nl-button-subtle-hover-color: var(--basis-color-negative-color-hover);
  }

  .clippy-heading-structure__button--warning {
    --nl-button-subtle-active-color: var(--basis-color-warning-color-active);
    --nl-button-subtle-color: var(--basis-color-warning-color-default);
    --nl-button-subtle-hover-color: var(--basis-color-warning-color-hover);
  }

  .clippy-heading-structure__button--info {
    --nl-button-subtle-active-color: var(--basis-color-info-color-active);
    --nl-button-subtle-color: var(--basis-color-info-color-default);
    --nl-button-subtle-hover-color: var(--basis-color-info-color-hover);
  }

  .clippy-heading-structure__intro {
    align-items: start;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-md);
    padding-block-start: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);

    .nl-heading,
    .nl-paragraph {
      margin-block: var(--basis-space-none);
    }
  }

  .clippy-heading-structure__empty {
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-xl);
  }
`, $i = "clippy-heading-structure", ea = class extends L {
	static {
		this.styles = [
			E(Ui),
			E(Gi),
			E(p),
			E(Ti),
			E(Wi),
			Qi
		];
	}
	connectedCallback() {
		super.connectedCallback(), U(this);
	}
	get #e() {
		let e = this.htmlDocument;
		return e ? Array.from(e.querySelectorAll("h1, h2, h3, h4, h5, h6")).filter((e) => !Zi(e, this.ignores)).map((e) => ({
			element: e,
			level: Number.parseInt(e.tagName[1], 10),
			text: e.textContent ?? "",
			violations: vi(this.violationsMap, e)
		})) : [];
	}
	#t(e) {
		e.scrollIntoView({ block: "start" });
		let t = document.createRange();
		t.selectNodeContents(e), this.dispatchEvent(new CustomEvent(H.FOCUS_NODE, {
			bubbles: !0,
			composed: !0,
			detail: {
				identifier: this.identifier,
				range: t
			}
		}));
	}
	render() {
		let e = this.#e;
		return M`
      <div class="clippy-heading-structure__intro">
        <h3 class="nl-heading nl-heading--level-3">${s("Heading structure")}</h3>
        <p class="nl-paragraph">
          ${s("This view shows all headings in the text, in order and indented by their level. Headings show the structure of the text. People who use a screen reader use them to get an overview and to go straight to a section, so start with heading level 1 and do not skip a level.")}
        </p>
        <a
          class="nl-button nl-button--secondary"
          href="https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/koppen/"
          target="_blank"
          rel="noreferrer"
        >
          <span class="nl-button__label">${s("Guidelines for headings")}</span>
          <clippy-icon class="nl-button__icon-end">${B(Ki)}</clippy-icon>
        </a>
      </div>
      <nav aria-label=${s("Heading structure")}>
        ${e.length > 0 ? M`
                <ol class="clippy-heading-structure__list" role="list">
                  ${qi(e, ({ element: e, level: t, text: n, violations: i }) => {
			let [a] = i;
			return M`
                      <li class="clippy-heading-structure__item" data-level="${t}">
                        <button
                          class=${ki({
				[`clippy-heading-structure__button--${a?.severity}`]: !!a,
				"clippy-heading-structure__button": !0,
				"nl-button": !0,
				"nl-button--subtle": !0
			})}
                          @click=${(t) => {
				t.preventDefault(), this.#t(e);
			}}
                        >
                          <span class="nl-data-badge" aria-label=${s(r`Heading level ${t}`)}>H${t}</span>
                          <span class="clippy-heading-structure__text">${n || s("(empty)")}</span>
                        </button>
                        ${i.length > 0 ? M`<clippy-validation-button
                                .violations=${i}
                                .identifier=${this.identifier}
                              ></clippy-validation-button>` : P}
                      </li>
                    `;
		})}
                </ol>
              ` : M`
                <p class="nl-paragraph clippy-heading-structure__empty">
                  ${s("No headings found in this document.")}
                </p>
              `}
      </nav>
    `;
	}
};
G([R({ attribute: !1 })], ea.prototype, "htmlDocument", void 0), G([R({ attribute: !1 })], ea.prototype, "identifier", void 0), G([R({ attribute: !1 })], ea.prototype, "ignores", void 0), G([R({ attribute: !1 })], ea.prototype, "violationsMap", void 0), ea = G([u(), T($i)], ea);
// src/components/content-views/link-list/styles.ts
var ta = D`
  :host {
    display: block;
  }

  .clippy-link-list__list {
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-xl);
    list-style: none;
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);
  }

  .clippy-link-list__item {
    align-items: center;
    background-color: var(--basis-color-default-bg-subtle);
    border-block-start: var(--basis-border-width-md) solid var(--basis-color-default-border-default);
    display: flex;
    gap: var(--basis-space-inline-lg);
    justify-content: space-between;
    padding: var(--basis-space-inline-lg);

    &.clippy-link-list__item--info {
      background-color: var(--basis-color-info-bg-subtle);
      border-block-start-color: var(--basis-color-info-color-default);
    }

    &.clippy-link-list__item--warning {
      background-color: var(--basis-color-warning-bg-subtle);
      border-block-start-color: var(--basis-color-warning-color-default);
    }

    &.clippy-link-list__item--error {
      background-color: var(--basis-color-negative-bg-subtle);
      border-block-start-color: var(--basis-color-negative-color-default);
    }
  }

  .clippy-link-list__item-content {
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-xs);
    min-inline-size: 0;
  }

  .clippy-link-list__href {
    color: var(--basis-color-default-color-subtle, #666);
    font-size: var(--basis-font-size-sm, 0.875rem);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .clippy-link-list__intro {
    align-items: start;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-md);
    padding-block-start: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);

    .nl-heading,
    .nl-paragraph {
      margin-block: var(--basis-space-none);
    }
  }

  .clippy-link-list__empty {
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-xl);
  }
`, na = "clippy-link-list", ra = class extends L {
	static {
		this.styles = [
			ta,
			E(Gi),
			E(p),
			E(Ti),
			E(Wi)
		];
	}
	connectedCallback() {
		super.connectedCallback(), U(this);
	}
	get #e() {
		let e = this.htmlDocument;
		return e ? Array.from(e.querySelectorAll("a[href]")).filter((e) => !Zi(e, this.ignores)).map((e) => ({
			element: e,
			href: e.getAttribute("href") ?? "",
			text: e.textContent ?? "",
			violations: vi(this.violationsMap, e)
		})) : [];
	}
	#t(e) {
		e.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
		let t = document.createRange();
		t.selectNodeContents(e), this.dispatchEvent(new CustomEvent(H.FOCUS_NODE, {
			bubbles: !0,
			composed: !0,
			detail: {
				identifier: this.identifier,
				range: t
			}
		}));
	}
	render() {
		let e = this.#e;
		return M`
      <div class="clippy-link-list__intro">
        <h3 class="nl-heading nl-heading--level-3">${s("Links")}</h3>
        <p class="nl-paragraph">
          ${s("This view shows all links in the text, with the address they go to. Every link needs a text that says where it goes, also when it is read on its own, for example in the list of links of a screen reader.")}
        </p>
        <a
          class="nl-button nl-button--secondary"
          href="https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/linkteksten/"
          target="_blank"
          rel="noreferrer"
        >
          <span class="nl-button__label">${s("Guidelines for accessible link texts")}</span>
          <clippy-icon class="nl-button__icon-end">${B(Ki)}</clippy-icon>
        </a>
      </div>
      <nav aria-label=${s("Links")}>
        ${e.length > 0 ? M`
                <ol class="clippy-link-list__list" role="list">
                  ${qi(e, ({ element: e, href: t, text: n, violations: r }) => {
			let [i] = r;
			return M`
                      <li class=${ki({
				[`clippy-link-list__item--${i?.severity}`]: !!i,
				"clippy-link-list__item": !0
			})}>
                        <div class="clippy-link-list__item-content">
                          <a
                            class="nl-link"
                            href="#"
                            @click=${(t) => {
				t.preventDefault(), this.#t(e);
			}}
                          >
                            ${n.trim() || s("(empty)")}
                          </a>
                          ${t ? M`<span class="clippy-link-list__href" title=${t}>${t}</span>` : ""}
                        </div>
                        ${r.length > 0 ? M`<clippy-validation-button
                                .violations=${r}
                                .identifier=${this.identifier}
                              ></clippy-validation-button>` : P}
                      </li>
                    `;
		})}
                </ol>
              ` : M` <p class="nl-paragraph clippy-link-list__empty">${s("No links found in this document.")}</p> `}
      </nav>
    `;
	}
};
G([R({ attribute: !1 })], ra.prototype, "htmlDocument", void 0), G([R({ attribute: !1 })], ra.prototype, "identifier", void 0), G([R({ attribute: !1 })], ra.prototype, "ignores", void 0), G([R({ attribute: !1 })], ra.prototype, "violationsMap", void 0), ra = G([u(), T(na)], ra);
// src/utils/domTraverser.ts
function ia(e, t) {
	let n = e;
	for (; n;) {
		if (t(n)) return n;
		let e = n.getRootNode();
		n = e instanceof ShadowRoot ? e.host : n.parentElement;
	}
	return null;
}
function aa(e, t) {
	return ia(e, (e) => e.hasAttribute(t))?.getAttribute(t) ?? null;
}
// src/components/content-views/language-changes/styles.ts
var oa = D`
  :host {
    --nl-data-badge-min-inline-size: initial;
    display: block;
  }

  .clippy-language-changes__list {
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-sm);
    list-style: none;
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);
  }

  .clippy-language-changes__item,
  .clippy-language-changes__document-language {
    align-items: center;
    background-color: var(--basis-color-default-bg-subtle);
    display: flex;
    gap: var(--basis-space-inline-lg);
    padding: var(--basis-space-inline-lg);
  }

  .clippy-language-changes__document-language {
    margin-block: var(--basis-space-block-lg) var(--basis-space-none);
    margin-inline: var(--basis-space-inline-lg);
  }

  .clippy-language-changes__item-content {
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-xs, 0.125rem);
  }

  .clippy-language-changes__doc-label {
    color: var(--basis-color-default-color-subtle, #666);
    font-size: var(--basis-font-size-sm, 0.875rem);
  }

  .clippy-language-changes__intro {
    align-items: start;
    display: flex;
    flex-direction: column;
    gap: var(--basis-space-block-md);
    padding-block-start: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-lg);

    .nl-heading,
    .nl-paragraph {
      margin-block: var(--basis-space-none);
    }
  }

  .clippy-language-changes__empty {
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-xl);
  }
`, sa = 20, ca = "clippy-language-changes", la = class extends L {
	static {
		this.styles = [
			oa,
			E(Ui),
			E(Gi),
			E(p),
			E(Ti),
			E(Wi)
		];
	}
	connectedCallback() {
		super.connectedCallback(), U(this);
	}
	#e() {
		return aa(this.htmlDocument ?? null, "lang");
	}
	get #t() {
		let e = this.htmlDocument;
		if (!e) return [];
		let t = [], n = this.#e(), r = n ?? "", i = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => Zi(e, this.ignores) ? NodeFilter.FILTER_REJECT : e.hasAttribute("lang") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }), a = i.nextNode();
		for (; a;) {
			let e = a.getAttribute("lang") ?? "";
			if (e !== r) {
				let i = a.textContent ?? "";
				t.push({
					element: a,
					isDocumentLanguage: n !== null && e === n,
					lang: e,
					preview: i.slice(0, sa),
					truncated: i.length > sa
				}), r = e;
			}
			a = i.nextNode();
		}
		return t;
	}
	#n(e) {
		e.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
		let t = document.createRange();
		t.selectNodeContents(e), this.dispatchEvent(new CustomEvent(H.FOCUS_NODE, {
			bubbles: !0,
			composed: !0,
			detail: {
				identifier: this.identifier,
				range: t
			}
		}));
	}
	render() {
		let e = this.#t, t = this.#e();
		return M`
      <div class="clippy-language-changes__intro">
        <h3 class="nl-heading nl-heading--level-3">${s("Language changes")}</h3>
        <p class="nl-paragraph">
          ${s("This view shows the language of the document and every part of the text in another language. Give text in another language than the document that language, so screen readers pronounce it correctly and translation tools recognise it.")}
        </p>
        <a
          class="nl-button nl-button--secondary"
          href="https://nldesignsystem.nl/richtlijnen/content/tekstopmaak/taal/"
          target="_blank"
          rel="noreferrer"
        >
          <span class="nl-button__label">${s("Guidelines for setting the right language")}</span>
          <clippy-icon class="nl-button__icon-end">${B(Ki)}</clippy-icon>
        </a>
      </div>
      <nav aria-label=${s("Language changes")}>
        <p class="clippy-language-changes__document-language">
          <span class="nl-data-badge">${t ?? s("Not set")}</span>
          ${s("Document language")}
        </p>
        ${e.length > 0 ? M`
                <ol class="clippy-language-changes__list" role="list">
                  ${qi(e, ({ element: e, isDocumentLanguage: t, lang: n, preview: r, truncated: i }) => M`
                      <li class="clippy-language-changes__item">
                        <span class="nl-data-badge" aria-label=${s("Language: ") + n}>${n}</span>
                        <div class="clippy-language-changes__item-content">
                          <a
                            class="nl-link"
                            href="#"
                            @click=${(t) => {
			t.preventDefault(), this.#n(e);
		}}
                          >
                            ${r || s("(empty)")}${i ? "…" : ""}
                          </a>
                          ${t ? M`<span class="clippy-language-changes__doc-label"
                                  >${s("(document language)")}</span
                                >` : ""}
                        </div>
                      </li>
                    `)}
                </ol>
              ` : M`
                <p class="nl-paragraph clippy-language-changes__empty">
                  ${s("No language changes found in this document.")}
                </p>
              `}
      </nav>
    `;
	}
};
G([R({ attribute: !1 })], la.prototype, "htmlDocument", void 0), G([R({ attribute: !1 })], la.prototype, "identifier", void 0), G([R({ attribute: !1 })], la.prototype, "ignores", void 0), la = G([u(), T(ca)], la);
// src/components/content-views/styles.ts
var ua = D`
  :host([hidden]) {
    display: none;
  }

  .clippy-content-views__tabs {
    --ams-tabs-list-box-shadow: inset 0 calc(-1 * var(--basis-border-width-sm)) 0 0
      var(--basis-color-default-border-subtle);
    --ams-tabs-button-color: var(--basis-color-action-1-color-default);
    --ams-tabs-button-cursor: var(--basis-action-activate-cursor);
    --ams-tabs-button-font-family: var(--basis-text-font-family-default);
    --ams-tabs-button-font-size: var(--basis-text-font-size-md);
    --ams-tabs-button-font-weight: var(--basis-text-font-weight-default);
    --ams-tabs-button-line-height: var(--basis-text-line-height-md);
    --ams-tabs-button-outline-offset: calc(-1 * var(--basis-focus-outline-offset));
    --ams-tabs-button-padding-block: var(--basis-space-block-sm);
    --ams-tabs-button-padding-inline: var(--basis-space-inline-md);
    --ams-tabs-button-hover-box-shadow: inset 0 calc(-1 * var(--basis-border-width-sm)) 0 0 currentColor;
    --ams-tabs-button-hover-color: var(--basis-color-action-1-color-hover);
    --ams-tabs-button-selected-box-shadow: inset 0 calc(-1 * var(--basis-border-width-lg)) 0 0 currentColor;
    --ams-tabs-button-selected-font-weight: var(--basis-text-font-weight-bold);
  }

  .ams-tabs__button:focus-visible {
    outline: var(--basis-focus-outline-color) var(--basis-focus-outline-style) var(--basis-focus-outline-width);
  }

  .ams-tabs__panel {
    padding-block-start: var(--basis-space-block-lg);
  }
`, da = "clippy-content-views", X = [
	"heading-structure",
	"link-list",
	"language-changes"
], fa = (e) => X.includes(e), pa = (e) => `clippy-content-views-tab-${e}`, ma = (e) => `clippy-content-views-panel-${e}`, Z = class extends L {
	constructor(...e) {
		super(...e), this.view = X[0], this.#t = async (e) => {
			let t = this.#n(e.key, X.indexOf(this.view));
			t && (e.preventDefault(), this.view = t, await this.updateComplete, this.shadowRoot?.getElementById(pa(t))?.focus());
		};
	}
	static {
		this.styles = [ua, E(Hi)];
	}
	get label() {
		return s("Document overview");
	}
	connectedCallback() {
		super.connectedCallback(), U(this);
	}
	#e(e) {
		switch (e) {
			case "heading-structure": return s("Heading structure");
			case "link-list": return s("Links");
			default: return s("Language changes");
		}
	}
	#t;
	#n(e, t) {
		let { length: n } = X;
		switch (e) {
			case "ArrowRight": return X[(t + 1) % n];
			case "ArrowLeft": return X[(t - 1 + n) % n];
			case "Home": return X[0];
			case "End": return X[n - 1];
			default: return;
		}
	}
	#r() {
		return M`<div class="clippy-content-views__tabs ams-tabs__list" role="tablist">
      ${X.map((e) => {
			let t = e === this.view, n = this.#e(e);
			return M`<button
          class="ams-tabs__button"
          id=${pa(e)}
          role="tab"
          type="button"
          aria-controls=${ma(e)}
          aria-selected=${t}
          tabindex=${t ? 0 : -1}
          @click=${() => this.view = e}
          @keydown=${this.#t}
        >
          <span class="ams-tabs__button-label">${n}</span>
          <span class="ams-tabs__button-label-hidden">${n}</span>
        </button>`;
		})}
    </div>`;
	}
	#i(e, t) {
		return M`<div
      class="ams-tabs__panel"
      id=${ma(e)}
      role="tabpanel"
      aria-labelledby=${pa(e)}
      tabindex="0"
      ?hidden=${this.view !== e}
    >
      ${t}
    </div>`;
	}
	render() {
		let { htmlDocument: e, ignores: t, violationsMap: n } = this;
		return M`
      ${this.#r()}
      ${this.#i("heading-structure", M`<clippy-heading-structure
          .htmlDocument=${e}
          .identifier=${this.identifier}
          .ignores=${t}
          .violationsMap=${n}
        ></clippy-heading-structure>`)}
      ${this.#i("link-list", M`<clippy-link-list
          .htmlDocument=${e}
          .identifier=${this.identifier}
          .ignores=${t}
          .violationsMap=${n}
        ></clippy-link-list>`)}
      ${this.#i("language-changes", M`<clippy-language-changes
          .htmlDocument=${e}
          .identifier=${this.identifier}
          .ignores=${t}
        ></clippy-language-changes>`)}
    `;
	}
};
G([R()], Z.prototype, "view", void 0), G([R({ attribute: !1 })], Z.prototype, "violationsMap", void 0), G([R({ attribute: !1 })], Z.prototype, "htmlDocument", void 0), G([R({ attribute: !1 })], Z.prototype, "identifier", void 0), G([R({ attribute: !1 })], Z.prototype, "ignores", void 0), Z = G([u(), T(da)], Z);
// ../../node_modules/.pnpm/@tabler+icons@3.50.0/node_modules/@tabler/icons/icons/outline/x.svg?raw
var ha = "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n  class=\"icon icon-tabler icons-tabler-outline icon-tabler-x\"\n>\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M18 6l-12 12\" />\n  <path d=\"M6 6l12 12\" />\n</svg>", Q = /* @__PURE__ */ new Set(), ga = (e, t) => {
	let { overflowY: n } = getComputedStyle(e);
	if (n !== "auto" && n !== "scroll") return !1;
	let { clientHeight: r, scrollHeight: i, scrollTop: a } = e;
	return t < 0 ? a > 0 : t > 0 && a + r < i - 1;
}, _a = () => {
	let { left: e, right: t } = document.documentElement.getBoundingClientRect(), n = (Math.max(e, 0) + Math.min(t, globalThis.innerWidth)) / 2, r = document.elementFromPoint(n, globalThis.innerHeight / 2);
	return r && ![...Q].some((e) => e.contains(r)) ? r : null;
}, va = () => {
	let [e] = Q, t = document.documentElement, { style: n } = t, r = e?.getBoundingClientRect().width ?? 0, i = !r || r >= t.clientWidth ? "" : `${r}px`;
	if (n.marginInlineEnd === i) return;
	let a = _a(), o = a?.getBoundingClientRect().top ?? 0;
	i ? (n.marginInlineEnd = i, n.maxInlineSize = `calc(100% - ${i})`) : (n.removeProperty("margin-inline-end"), n.removeProperty("max-inline-size"));
	let s = a ? a.getBoundingClientRect().top - o : 0;
	s && globalThis.scrollBy({
		behavior: "instant",
		top: s
	});
}, ya = class {
	#e;
	#t = new ResizeObserver(() => va());
	#n = !1;
	constructor(e) {
		this.#e = e;
	}
	hostConnected() {
		this.#t.observe(this.#e), this.#e.addEventListener("wheel", this.#r, { passive: !1 }), this.#e.open && (Q.add(this.#e), va());
	}
	hostDisconnected() {
		this.#t.disconnect(), this.#e.removeEventListener("wheel", this.#r), Q.delete(this.#e), va();
	}
	hostUpdated() {
		let { open: e } = this.#e;
		if (this.#n !== e) {
			if (this.#n = e, e) {
				for (let e of Q) e !== this.#e && (e.open = !1);
				Q.add(this.#e);
			} else Q.delete(this.#e);
			va(), this.#e.dispatchEvent(new ToggleEvent("toggle", {
				newState: e ? "open" : "closed",
				oldState: e ? "closed" : "open"
			}));
		}
	}
	#r = (e) => {
		let t = e.composedPath();
		t.slice(0, t.indexOf(this.#e)).filter((e) => e instanceof Element).some((t) => ga(t, e.deltaY)) || e.preventDefault();
	};
}, ba = D`
  :host {
    display: none;
    position: fixed;
    inset-block-start: var(--clippy-drawer-offset-block-start, 0);
    inset-block-end: 0;
    inset-inline-end: 0;
    inline-size: var(--clippy-drawer-inline-size, min(24rem, 100vw));
    z-index: 2147483000;
  }

  :host([open]) {
    display: flex;
  }

  .clippy-drawer {
    box-sizing: border-box;
    block-size: 100%;
    inline-size: 100%;
    border: 0;
    box-shadow: var(--basis-box-shadow-lg);
    background-color: var(--basis-color-action-1-bg-default);
    border-block-start: var(--basis-border-width-md) solid var(--basis-color-accent-1-border-default);
    margin: 0;
    padding-inline: 0;
    padding-block: 0;
    overflow: hidden;

    &:not([hidden]) {
      display: flex;
      flex-direction: column;
    }
  }

  .clippy-drawer__header {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--basis-space-inline-md);
    padding-inline-start: var(--basis-space-inline-xl);
  }

  .clippy-drawer__header-content {
    flex: 1;
    min-inline-size: 0;
  }

  .clippy-drawer__heading {
    margin-block: var(--basis-space-none);
    color: var(--basis-color-default-color-document);
    font-family: var(--nl-paragraph-font-family, inherit);
  }

  .clippy-drawer__close-button {
    border: none;
    background: none;
  }

  .clippy-drawer__body {
    flex: 1;
    min-block-size: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding-inline: var(--basis-space-inline-xl);
    padding-block-end: var(--basis-space-block-xl);
  }

  .clippy-drawer__footer {
    flex-shrink: 0;
    border-block-start: var(--basis-border-width-sm) solid var(--basis-color-default-border-subtle);
    padding-block: var(--basis-space-block-lg);
    padding-inline: var(--basis-space-inline-xl);
  }
`, xa = "clippy-sidebar", Sa = class extends L {
	static {
		this.styles = [ba];
	}
	constructor() {
		super(), this.open = !1, this.label = "", this.hasFooter = !1, this.#e = () => {
			this.open = !1, this.dispatchEvent(new Event("close", {
				bubbles: !0,
				composed: !0
			}));
		}, this.#t = (e) => {
			e.key === "Escape" && (e.preventDefault(), this.#e());
		}, this.#n = (e) => {
			this.hasFooter = e.target.assignedElements().length > 0;
		}, this.addController(new ya(this));
	}
	focus() {
		this.shadowRoot?.querySelector(".clippy-drawer__heading")?.focus();
	}
	connectedCallback() {
		super.connectedCallback(), U(this);
	}
	#e;
	#t;
	#n;
	render() {
		return M`
      <div
        class="clippy-drawer"
        role="region"
        aria-label=${this.label}
        ?hidden=${!this.open}
        @keydown=${this.#t}
      >
        <div class="clippy-drawer__header">
          <div class="clippy-drawer__header-content">
            <slot name="header"><h3 class="clippy-drawer__heading" tabindex="-1">${this.label}</h3></slot>
          </div>
          <clippy-button class="clippy-drawer__close-button" icon-only purpose="subtle" @click=${this.#e}>
            <clippy-icon slot="iconStart">${B(ha)}</clippy-icon>
            ${s("Close")}
          </clippy-button>
        </div>
        <div class="clippy-drawer__body"><slot></slot></div>
        <div class="clippy-drawer__footer" ?hidden=${!this.hasFooter}>
          <slot name="footer" @slotchange=${this.#n}></slot>
        </div>
      </div>
    `;
	}
};
G([R({
	reflect: !0,
	type: Boolean
})], Sa.prototype, "open", void 0), G([R()], Sa.prototype, "label", void 0), G([z()], Sa.prototype, "hasFooter", void 0), Sa = G([u(), T(xa)], Sa);
// ../../node_modules/.pnpm/@nl-design-system-candidate+code-css@4.0.0/node_modules/@nl-design-system-candidate/code-css/dist/code.css?inline
var Ca = ".nl-code{background-color:var(--nl-code-background-color);box-sizing:border-box;color:var(--nl-code-color);font-family:var(--nl-code-font-family,monospace),monospace;-webkit-hyphens:none;hyphens:none;white-space:pre-wrap}", { I: wa } = vr, Ta = (e) => e.strings === void 0, Ea = (e, t) => {
	let n = e._$AN;
	if (n === void 0) return !1;
	for (let e of n) e._$AO?.(t, !1), Ea(e, t);
	return !0;
}, Da = (e) => {
	let t, n;
	do {
		if ((t = e._$AM) === void 0) break;
		n = t._$AN, n.delete(e), e = t;
	} while (n?.size === 0);
}, Oa = (e) => {
	for (let t; t = e._$AM; e = t) {
		let n = t._$AN;
		if (n === void 0) t._$AN = n = /* @__PURE__ */ new Set();
		else if (n.has(e)) break;
		n.add(e), ja(t);
	}
};
function ka(e) {
	this._$AN === void 0 ? this._$AM = e : (Da(this), this._$AM = e, Oa(this));
}
function Aa(e, t = !1, n = 0) {
	let r = this._$AH, i = this._$AN;
	if (i !== void 0 && i.size !== 0) {
		if (t) {
			if (Array.isArray(r)) for (let e = n; e < r.length; e++) Ea(r[e], !1), Da(r[e]);
			else r != null && (Ea(r, !1), Da(r));
		} else Ea(this, e);
	}
}
var ja = (e) => {
	e.type == wr.CHILD && (e._$AP ??= Aa, e._$AQ ??= ka);
}, Ma = class extends Er {
	constructor() {
		super(...arguments), this._$AN = void 0;
	}
	_$AT(e, t, n) {
		super._$AT(e, t, n), Oa(this), this.isConnected = e._$AU;
	}
	_$AO(e, t = !0) {
		e !== this.isConnected && (this.isConnected = e, e ? this.reconnected?.() : this.disconnected?.()), t && (Ea(this, e), Da(this));
	}
	setValue(e) {
		if (Ta(this._$Ct)) this._$Ct._$AI(e, this);
		else {
			let t = [...this._$Ct._$AH];
			t[this._$Ci] = e, this._$Ct._$AI(t, this, 0);
		}
	}
	disconnected() {}
	reconnected() {}
}, Na = () => new Pa(), Pa = class {}, Fa = /* @__PURE__ */ new WeakMap(), Ia = Tr(class extends Ma {
	render(e) {
		return P;
	}
	update(e, [t]) {
		let n = t !== this.G;
		return n && this.rt(void 0), (n || this.lt !== this.ct) && (this.G = t, this.ht = e.options?.host, this.rt(this.ct = e.element)), P;
	}
	rt(e) {
		if (this.G !== void 0) {
			if (this.isConnected || (e = void 0), typeof this.G == "function") {
				let t = this.ht ?? globalThis, n = Fa.get(t);
				n === void 0 && (n = /* @__PURE__ */ new WeakMap(), Fa.set(t, n)), n.get(this.G) !== void 0 && this.G.call(this.ht, void 0), n.set(this.G, e), e !== void 0 && this.G.call(this.ht, e);
			} else this.G.value = e;
		}
	}
	get lt() {
		return typeof this.G == "function" ? Fa.get(this.ht ?? globalThis)?.get(this.G) : this.G?.value;
	}
	disconnected() {
		this.lt === this.ct && this.rt(void 0);
	}
	reconnected() {
		this.rt(this.ct);
	}
}), La = D`
  :host(:not([hidden])) {
    display: inline-flex;
  }

  :host {
    --clippy-split-button-border-radius: var(--nl-button-border-radius);
    --clippy-split-button-divider-color: var(--basis-color-action-1-border-subtle);
    --clippy-split-button-divider-width: 1px;
    --clippy-split-button-menu-background-color: var(--basis-color-default-bg-document);
    --clippy-split-button-menu-border-color: var(--basis-color-default-border-default);
    --clippy-split-button-menu-border-radius: var(--basis-border-radius-md);
    --clippy-split-button-menu-border-width: var(--basis-border-width-sm);
    --clippy-split-button-menu-box-shadow: var(--basis-box-shadow-md);
    --clippy-split-button-menu-item-border-radius: 0;
    --_clippy-split-button-min-block-size: var(--nl-button-min-block-size, 44px);

    anchor-name: --clippy-split-button;
  }

  /* Stretch both buttons to the height of the tallest, e.g. a start button with a wrapping label. */
  ::slotted(:is([slot='start'], [slot='end'])) {
    --nl-button-min-block-size: max(var(--_clippy-split-button-min-block-size), 100%);
  }

  /* border-radius takes its corners in physical order: top-left, top-right, bottom-right, bottom-left. */
  ::slotted([slot='start']) {
    --nl-button-border-radius: var(--clippy-split-button-border-radius) 0 0 var(--clippy-split-button-border-radius);
  }

  /* Raised above the end button, so the divider covers its border where they overlap. */
  ::slotted([slot='start'][purpose='primary']) {
    border-inline-end: var(--clippy-split-button-divider-width) solid var(--clippy-split-button-divider-color);
    display: inline-flex;
    position: relative;
    z-index: 2;
  }

  /* Overlap the adjacent borders so they form a single divider. */
  ::slotted([slot='end']) {
    --_clippy-split-button-end-border-width: var(--nl-button-primary-border-width, 1px);
    --nl-button-border-radius: 0 var(--clippy-split-button-border-radius) var(--clippy-split-button-border-radius) 0;

    margin-inline-start: calc(-1 * var(--_clippy-split-button-end-border-width));
  }

  ::slotted([slot='end'][purpose='secondary']) {
    --_clippy-split-button-end-border-width: var(--nl-button-secondary-border-width, 1px);
  }

  ::slotted(:is([slot='start'], [slot='end']):is(:hover, :focus-within)) {
    position: relative;
    z-index: 1;
  }

  :host(:dir(rtl)) ::slotted([slot='start']) {
    --nl-button-border-radius: 0 var(--clippy-split-button-border-radius) var(--clippy-split-button-border-radius) 0;
  }

  :host(:dir(rtl)) ::slotted([slot='end']) {
    --nl-button-border-radius: var(--clippy-split-button-border-radius) 0 0 var(--clippy-split-button-border-radius);
  }

  ::slotted([slot='menu']) {
    background-color: var(--clippy-split-button-menu-background-color);
    border-color: var(--clippy-split-button-menu-border-color);
    border-radius: var(--clippy-split-button-menu-border-radius);
    border-style: solid;
    border-width: var(--clippy-split-button-menu-border-width);
    box-shadow: var(--clippy-split-button-menu-box-shadow);
    box-sizing: border-box;
    inset-block: auto;
    inset-inline: auto;
    list-style-type: none;
    margin-block: 0;
    margin-inline: 0;
    min-inline-size: anchor-size(inline);
    overflow: hidden;
    padding-block: 0;
    padding-inline: 0;
    position: absolute;
    position-anchor: --clippy-split-button;
    position-area: block-end span-inline-end;
    position-try-fallbacks:
      flip-block,
      flip-inline,
      flip-block flip-inline;
    z-index: 1;
  }
`, Ra = "clippy-split-button", za = class extends L {
	static {
		this.styles = [La];
	}
	render() {
		return M`<slot name="start"></slot><slot name="end"></slot><slot name="menu"></slot>`;
	}
};
za = q([T(Ra)], za);
// src/components/validations/validation-item/styles.ts
var Ba = D`
  .clippy-validation-item {
    --nl-paragraph-margin-block-start: var(--basis-space-block-lg);
    --nl-paragraph-margin-block-end: var(--basis-space-block-lg);
    display: grid;
    position: relative;
    gap: var(--basis-space-inline-md);
    background-color: var(--basis-color-info-bg-document);
    border-block-start: var(--basis-border-width-md) solid var(--basis-color-info-color-default);
    min-inline-size: min(320px, 100%);

    &:focus {
      outline: oklch(from var(--basis-color-info-color-subtle) l c h) solid 1px;
    }
  }

  .clippy-validation-item__title {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: var(--basis-space-inline-lg);
    background-color: var(--basis-color-info-bg-subtle);
    padding: var(--basis-space-inline-lg);
  }

  .clippy-validation-item__message {
    padding: var(--basis-space-inline-lg);
  }

  .clippy-validation-item__footer {
    padding: var(--basis-space-inline-lg);
  }

  .clippy-validation-item--warning {
    border-block-start: var(--basis-border-width-md) solid var(--basis-color-warning-color-default);

    &:focus {
      outline-color: oklch(from var(--basis-color-warning-border-default) l c h);
    }

    & .clippy-validation-item__title {
      background-color: var(--basis-color-warning-bg-subtle);
    }
  }

  .clippy-validation-item--error {
    border-block-start: var(--basis-border-width-md) solid var(--basis-color-negative-color-default);

    &:focus {
      outline-color: oklch(from var(--basis-color-negative-border-default) l c h);
    }

    & .clippy-validation-item__title {
      background-color: var(--basis-color-negative-bg-subtle);
    }
  }

  .clippy-validation-item-severity {
    color: var(--basis-color-info-color-subtle);
    &.clippy-validation-item-severity--warning {
      color: var(--basis-color-warning-border-default);
    }

    &.clippy-validation-item-severity--error {
      color: var(--basis-color-negative-border-default);
    }
  }

  /* The documentation ships its lists with Amsterdam's class, which no NL Design System package covers. */
  .ams-unordered-list {
    margin-block: var(--basis-space-block-md);
    padding-inline-start: var(--basis-space-inline-xl);
    list-style-type: disc;
  }

  .ams-unordered-list__item {
    margin-block-end: var(--basis-space-block-sm);
  }

  .clippy-validation-item__links {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: var(--basis-space-inline-md);
    margin-block-start: var(--basis-space-block-lg);
  }

  .clippy-validation-item__extensive-explanation {
    align-items: center;
    display: inline-flex;
    gap: var(--basis-space-inline-sm);

    & clippy-icon {
      flex-shrink: 0;
    }
  }

  .clippy-validation-item__solution {
    margin-block-start: var(--basis-space-block-lg);
  }

  .clippy-validation-item__solution-toggle[aria-expanded='true'] clippy-icon {
    rotate: 180deg;
  }

  .clippy-validation-item-actions {
    display: flex;
    justify-content: flex-start;
    gap: var(--basis-space-inline-md);
  }

  .clippy-validation-item__corrections-menu-item {
    --nl-button-border-radius: var(--clippy-split-button-menu-item-border-radius);

    inline-size: 100%;
    justify-content: flex-start;
    white-space: nowrap;
  }
`, Va = "clippy-validation-item", Ha = "validation-item-header", Ua = "validation-item-solution", $ = class extends L {
	constructor(...e) {
		super(...e), this.mode = V.LIST, this.solutionExpanded = !1, this.correctionsMenuOpen = !1, this.#e = Na(), this.#t = Na(), this.#n = Na(), this.#r = !1, this.#i = () => {
			this.range && this.dispatchEvent(new CustomEvent(H.FOCUS_NODE, {
				bubbles: !0,
				composed: !0,
				detail: {
					identifier: this.identifier,
					range: this.range
				}
			}));
		}, this.#a = (e) => {
			this.#n.value?.hidePopover(), this.dispatchEvent(new CustomEvent(H.CORRECT_VALIDATION_ISSUE, {
				bubbles: !0,
				composed: !0,
				detail: { identifier: this.identifier }
			})), e.execute();
		}, this.#o = () => {
			this.#r = this.#n.value?.matches(":popover-open") ?? !1;
		}, this.#s = () => {
			let e = this.#n.value, t = this.#r || e?.matches(":popover-open");
			this.#r = !1, t ? e?.hidePopover() : (e?.showPopover(), this.#u()[0]?.focus());
		}, this.#c = (e) => {
			this.correctionsMenuOpen = e.newState === "open";
		}, this.#l = () => {
			this.#n.value?.hidePopover(), this.#t.value?.shadowRoot?.querySelector("button")?.focus();
		}, this.#d = (e) => {
			let t = this.#u(), n = t.indexOf(this.shadowRoot?.activeElement);
			switch (e.key) {
				case "ArrowDown":
					t[(n + 1) % t.length]?.focus();
					break;
				case "ArrowUp":
					t[(n - 1 + t.length) % t.length]?.focus();
					break;
				case "Home":
					t[0]?.focus();
					break;
				case "End":
					t.at(-1)?.focus();
					break;
				case "Escape":
					this.#l();
					break;
				default: return;
			}
			e.preventDefault();
		}, this.#f = () => {
			this.solutionExpanded = !this.solutionExpanded;
		}, this.#p = () => {
			switch (this.severity) {
				case "error": return fi;
				case "warning": return di;
				default: return pi;
			}
		};
	}
	static {
		this.styles = [
			E(Ti),
			Ba,
			E(p),
			E(Wi),
			E(Gi),
			E(Ca)
		];
	}
	#e;
	#t;
	#n;
	#r;
	focus() {
		this.#e.value?.focus();
	}
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u() {
		return Array.from(this.#n.value?.querySelectorAll("button") ?? []);
	}
	#d;
	#f;
	#p;
	#m() {
		let e = this.solutions ?? [];
		return e.length <= 1 ? jr(e[0] ?? "") : M`<ul class="ams-unordered-list" role="list">
      ${e.map((e) => M`<li class="ams-unordered-list__item">${jr(e)}</li>`)}
    </ul>`;
	}
	#h() {
		return M`<slot name="solution-html">${this.explanation === void 0 ? this.#m() : jr(this.explanation)}</slot>`;
	}
	#g() {
		return this.href ? M`
      <div class="clippy-validation-item__links">
        <a
          class="nl-link clippy-validation-item__extensive-explanation"
          href="${this.href}"
          target="_blank"
          rel="noreferrer"
          aria-describedby=${Ha}
        >
          ${s("Extensive explanation")}
          <clippy-icon>${B(Ki)}</clippy-icon>
        </a>
      </div>
    ` : P;
	}
	#_() {
		return this.explanation === void 0 ? P : M`
      <div class="clippy-validation-item__solution">
        <button
          type="button"
          class="nl-button nl-button--subtle clippy-validation-item__solution-toggle"
          aria-expanded=${String(this.solutionExpanded)}
          aria-controls=${Ua}
          aria-describedby=${Ha}
          @click=${this.#f}
        >
          <clippy-icon class="nl-button__icon-start">${B(Di)}</clippy-icon>
          <span class="nl-button__label">${s("Solution")}</span>
        </button>
        <div id=${Ua} ?hidden=${!this.solutionExpanded}>${this.#m()}</div>
      </div>
    `;
	}
	#v(e) {
		return M`<ul
      slot="menu"
      popover
      aria-label=${s("More corrections")}
      @keydown=${this.#d}
      @toggle=${this.#c}
      ${Ia(this.#n)}
    >
      ${e.map((e) => M`<li>
            <button
              type="button"
              class="nl-button nl-button--subtle clippy-validation-item__corrections-menu-item"
              @click=${() => this.#a(e)}
            >
              ${e.label ?? s("Correct")}
            </button>
          </li>`)}
    </ul>`;
	}
	#y(e, t) {
		return M`<clippy-button
      slot=${t ?? P}
      purpose="primary"
      @click=${() => this.#a(e)}
      aria-describedby=${Ha}
    >
      ${e.label ?? s("Correct")}
    </clippy-button>`;
	}
	#b() {
		let e = Ce(this.corrections), t = we(this.corrections);
		return e ? t.length === 0 ? this.#y(e) : M`<clippy-split-button>
      ${this.#y(e, "start")}
      <clippy-button
        slot="end"
        purpose="primary"
        icon-only
        .expanded=${this.correctionsMenuOpen}
        @pointerdown=${this.#o}
        @click=${this.#s}
        ${Ia(this.#t)}
      >
        <clippy-icon slot="iconStart">${B(Di)}</clippy-icon>
        ${s("More corrections")}
      </clippy-button>
      ${this.#v(t)}
    </clippy-split-button>` : P;
	}
	#x() {
		return this.mode === V.READONLY ? P : M`
      <div class="clippy-validation-item-actions">
        ${this.#b()}
        <clippy-button purpose="secondary" @click=${this.#i} aria-describedby=${Ha}>
          ${s("Focus")}
        </clippy-button>
      </div>
    `;
	}
	render() {
		return M`
      <div
        ${Ia(this.#e)}
        class="clippy-validation-item clippy-validation-item--${this.severity}"
        tabindex="-1"
      >
        <div class="clippy-validation-item__title">
          <span class="clippy-validation-item-severity clippy-validation-item-severity--${this.severity}">
            ${B(this.#p())}
          </span>
          <h4 class="nl-heading nl-heading--level-4" id=${Ha}>${this.heading}</h4>
        </div>
        <div class="clippy-validation-item__message">
          ${this.#h()} ${this.#g()} ${this.#_()}
        </div>
        <div class="clippy-validation-item__footer">${this.#x()}</div>
      </div>
    `;
	}
};
G([R({ type: String })], $.prototype, "mode", void 0), G([R({ attribute: !1 })], $.prototype, "range", void 0), G([R({ type: String })], $.prototype, "severity", void 0), G([R({ type: String })], $.prototype, "heading", void 0), G([R({ type: String })], $.prototype, "href", void 0), G([R({ type: String })], $.prototype, "explanation", void 0), G([R({ attribute: !1 })], $.prototype, "solutions", void 0), G([R({ attribute: !1 })], $.prototype, "corrections", void 0), G([z()], $.prototype, "solutionExpanded", void 0), G([z()], $.prototype, "correctionsMenuOpen", void 0), G([R({ attribute: !1 })], $.prototype, "identifier", void 0), $ = G([u(), T(Va)], $);
// src/components/validations/list/styles.ts
var Wa = D`
  .clippy-validations-list {
    display: grid;
    gap: var(--basis-space-inline-xl);
    list-style: none;
    margin-block: 0;
    padding-block: 0;
    padding-inline: 0;
  }
`, Ga = "clippy-validations-list", Ka = class extends L {
	constructor(...e) {
		super(...e), this.severity = null, this.focusedValidationGroup = null, this.#e = (e) => {
			let { range: t } = e.detail, n = [...this.shadowRoot?.querySelectorAll("clippy-validation-item") ?? []].find((e) => e.range === t);
			n instanceof HTMLElement && (n.scrollIntoView({
				behavior: "smooth",
				block: "center"
			}), n.focus());
		};
	}
	static {
		this.styles = [Wa, E(p)];
	}
	connectedCallback() {
		super.connectedCallback(), globalThis.addEventListener(H.FOCUS_VALIDATION_ITEM_IN_LIST, this.#e);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), globalThis.removeEventListener(H.FOCUS_VALIDATION_ITEM_IN_LIST, this.#e);
	}
	#e;
	render() {
		let e = [...this.violationsMap?.entries() ?? []].filter(([e, { severity: t }]) => this.focusedValidationGroup ? this.focusedValidationGroup.some((t) => ui(t, e)) : !this.severity || t === this.severity);
		return e.length === 0 ? M`<p class="nl-paragraph">${s(r`No validation issues found`)}</p>` : M`
      <ul class="clippy-validations-list" role="list">
        ${qi(e, ([, { corrections: e, messages: t, range: n, severity: r }]) => {
			let { explanation: i, href: a, solutions: o, title: s } = t;
			return M`
            <li class="clippy-validations-list__item">
              <clippy-validation-item
                .identifier=${this.identifier}
                .range=${n}
                .severity=${r}
                .heading=${s}
                .explanation=${i}
                .solutions=${o}
                .href=${a}
                .corrections=${e}
              ></clippy-validation-item>
            </li>
          `;
		})}
      </ul>
    `;
	}
};
G([R({ attribute: !1 })], Ka.prototype, "violationsMap", void 0), G([R({ attribute: !1 })], Ka.prototype, "identifier", void 0), G([R({ type: String })], Ka.prototype, "severity", void 0), G([R({ attribute: !1 })], Ka.prototype, "focusedValidationGroup", void 0), Ka = G([u(), T(Ga)], Ka);
// ../../node_modules/.pnpm/@tabler+icons@3.50.0/node_modules/@tabler/icons/icons/outline/list.svg?raw
var qa = "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n  class=\"icon icon-tabler icons-tabler-outline icon-tabler-list\"\n>\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M9 6l11 0\" />\n  <path d=\"M9 12l11 0\" />\n  <path d=\"M9 18l11 0\" />\n  <path d=\"M5 6l0 .01\" />\n  <path d=\"M5 12l0 .01\" />\n  <path d=\"M5 18l0 .01\" />\n</svg>", Ja = D`
  .clippy-validation-filters {
    display: flex;
    flex-wrap: wrap;
    gap: var(--basis-space-inline-md);
  }

  .clippy-validation-filters__filter {
    display: inline-flex;
  }
`, Ya = "clippy-validation-filters", Xa = class extends L {
	constructor(...e) {
		super(...e), this.activeFilter = "all";
	}
	static {
		this.styles = [Ja, E(Se)];
	}
	get #e() {
		return [
			{
				key: "all",
				label: s("All")
			},
			{
				key: h.ERROR,
				label: s("Errors")
			},
			{
				key: h.WARNING,
				label: s("Warnings")
			},
			{
				key: h.INFO,
				label: s("Tips")
			}
		];
	}
	#t(e) {
		return this.violationsMap ? Array.from(this.violationsMap.values()).filter((t) => t.severity === e).length : 0;
	}
	#n() {
		return this.violationsMap?.size ?? 0;
	}
	#r(e) {
		return e === "all" ? this.#n() : this.#t(e);
	}
	#i(e) {
		switch (e) {
			case h.ERROR: return fi;
			case h.WARNING: return di;
			case h.INFO: return pi;
			default: return qa;
		}
	}
	#a(e) {
		this.activeFilter = e, this.dispatchEvent(new CustomEvent(H.FILTER_CHANGE, {
			bubbles: !0,
			composed: !0,
			detail: {
				identifier: this.identifier,
				severity: e === "all" ? null : e
			}
		}));
	}
	render() {
		return M`
      <div class="clippy-validation-filters" role="group" aria-label=${s("Filter validations by severity")}>
        ${qi(this.#e, ({ key: e, label: t }) => {
			let n = this.#r(e);
			return M`
            <clippy-button
              class="clippy-validation-filters__filter"
              purpose="secondary"
              size="small"
              toggle
              ?pressed=${this.activeFilter === e}
              ?disabled=${n === 0}
              @click=${() => n > 0 && this.#a(e)}
            >
              <span slot="iconStart">${B(this.#i(e))}</span>
              ${t}
              <span class="nl-number-badge" slot="iconEnd">${n}</span>
            </clippy-button>
          `;
		})}
      </div>
    `;
	}
};
G([R({ attribute: !1 })], Xa.prototype, "violationsMap", void 0), G([R({ attribute: !1 })], Xa.prototype, "identifier", void 0), G([z()], Xa.prototype, "activeFilter", void 0), Xa = G([u(), T(Ya)], Xa);
// src/components/validations/view/styles.ts
var Za = D`
  :host([hidden]) {
    display: none;
  }

  .clippy-validations-view__filters {
    padding-block-end: var(--basis-space-block-lg);
  }
`, Qa = "clippy-validations-view", $a = /* @__PURE__ */ new Map(), eo = class extends L {
	constructor(...e) {
		super(...e), this.selectedSeverity = null, this.focusedValidationGroup = null, this.#t = () => {
			this.focusedValidationGroup = null;
		}, this.#n = (e) => {
			let { range: t } = e.detail;
			if (!t) return;
			let n = globalThis.getSelection();
			n && n.collapse(t.startContainer, t.startOffset);
		}, this.#r = async (e) => {
			let { identifier: t, range: n } = e.detail || {};
			if (!n || t !== this.identifier) return;
			await this.updateComplete;
			let r = [...(this.shadowRoot?.querySelector("clippy-validations-list"))?.shadowRoot?.querySelectorAll("clippy-validation-item") ?? []].find((e) => e.range === n);
			r instanceof HTMLElement && (r.scrollIntoView({
				behavior: "smooth",
				block: "center"
			}), r.focus());
		}, this.#i = (e) => {
			let { identifier: t, severity: n } = e.detail;
			t === this.identifier && (this.selectedSeverity = n || null);
		};
	}
	static {
		this.styles = [
			Za,
			E(Se),
			E(p)
		];
	}
	get label() {
		return s("Errors, warnings or tips");
	}
	get #e() {
		return this.violationsMap ?? $a;
	}
	willUpdate(e) {
		e.has("focusedValidationGroup") && this.focusedValidationGroup && (this.selectedSeverity = null);
	}
	connectedCallback() {
		super.connectedCallback(), U(this), globalThis.addEventListener(H.FILTER_CHANGE, this.#i), globalThis.addEventListener(H.FOCUS_NODE, this.#n), globalThis.addEventListener(H.FOCUS_VALIDATION_ITEM_IN_DRAWER, this.#r);
	}
	disconnectedCallback() {
		globalThis.removeEventListener(H.FILTER_CHANGE, this.#i), globalThis.removeEventListener(H.FOCUS_NODE, this.#n), globalThis.removeEventListener(H.FOCUS_VALIDATION_ITEM_IN_DRAWER, this.#r), super.disconnectedCallback();
	}
	#t;
	#n;
	#r;
	#i;
	get #a() {
		return this.focusedValidationGroup !== null;
	}
	get #o() {
		return this.#a ? null : this.selectedSeverity;
	}
	#s() {
		return this.#a ? M`<clippy-button
      class="clippy-validations-view__show-all"
      purpose="secondary"
      size="small"
      @click=${this.#t}
    >
      ${s("Show all validations")}
    </clippy-button>` : P;
	}
	render() {
		let e = this.#e;
		return M`
      <div class="clippy-validations-view__filters">
        <clippy-validation-filters
          .identifier=${this.identifier}
          .violationsMap=${e}
          ?hidden=${this.#a}
        ></clippy-validation-filters>
        ${this.#s()}
      </div>
      <div role="region" aria-label=${s("Validations")}>
        <clippy-validations-list
          .identifier=${this.identifier}
          .violationsMap=${e}
          .severity=${this.#o}
          .focusedValidationGroup=${this.focusedValidationGroup}
        ></clippy-validations-list>
      </div>
    `;
	}
};
G([z()], eo.prototype, "selectedSeverity", void 0), G([R({ attribute: !1 })], eo.prototype, "focusedValidationGroup", void 0), G([R({ attribute: !1 })], eo.prototype, "violationsMap", void 0), G([R({ attribute: !1 })], eo.prototype, "identifier", void 0), eo = G([u(), T(Qa)], eo);
// src/utils/colorScheme.ts
var to = "(prefers-color-scheme: dark)", no = [
	"ma-theme",
	"clippy-theme",
	"utrecht-theme"
], ro = "ma-theme--color-scheme-dark", io = () => document.querySelector(".ma-theme") ?? document.documentElement, ao = () => typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia(to) : null, oo = () => ao()?.matches ?? !1, so = (e, t = io()) => {
	t.classList.toggle(ro, e);
}, co = (e, t, n) => {
	let r = new MutationObserver(n);
	return r.observe(e, { attributeFilter: t }), () => r.disconnect();
}, lo = (e) => {
	let t = ao();
	return t ? (t.addEventListener("change", e), () => t.removeEventListener("change", e)) : () => {};
}, uo = (e) => e.parentElement?.closest(".ma-theme") ?? null, fo = {
	resolve: (e) => {
		let t = uo(e);
		return t ? t.classList.contains("ma-theme--color-scheme-dark") ? "dark" : "light" : oo() ? "dark" : "light";
	},
	subscribe: (e, t) => {
		let n = uo(e);
		return n ? co(n, ["class"], t) : lo(t);
	}
}, po = (e, t, n = fo) => {
	let r = n.resolve(e);
	return t(r), n.subscribe(e, () => {
		let i = n.resolve(e);
		i !== r && (r = i, t(i));
	});
};
// src/utils/debounce.ts
function mo(e, t = 200) {
	let n;
	return (...r) => {
		n && clearTimeout(n), n = setTimeout(() => e(...r), t);
	};
}
// src/utils/waitForMedia.ts
var ho = (e) => new Promise((t) => {
	if (e instanceof HTMLImageElement) {
		if (e.complete) {
			t();
			return;
		}
		e.addEventListener("load", () => t(), { once: !0 }), e.addEventListener("error", () => t(), { once: !0 });
	} else if (e instanceof HTMLMediaElement) {
		if (e.readyState >= HTMLMediaElement.HAVE_METADATA) {
			t();
			return;
		}
		e.addEventListener("loadedmetadata", () => t(), { once: !0 }), e.addEventListener("error", () => t(), { once: !0 });
	} else t();
}), go = (e) => {
	if (!e) return;
	let t = e.startContainer, n = t instanceof HTMLElement ? t : t.parentElement;
	(n?.closest("[contenteditable]") ?? n?.closest("[tabindex]") ?? n)?.focus();
	let r = globalThis.getSelection();
	r && (r.removeAllRanges(), r.addRange(e));
}, _o = { [rn.IMAGE_MUST_HAVE_ALT_TEXT]: (e, t) => ({
	execute: () => {
		go(t);
		let { alt: n, src: r } = e;
		globalThis.dispatchEvent(new CustomEvent(H.OPEN_IMAGE_DIALOG, { detail: {
			files: [{
				name: n,
				type: "image/*",
				url: r
			}],
			replace: !0
		} }));
	},
	label: s("Add alt text")
}) }, vo = ({ element: e, rule: t }, n) => _o[t]?.(e, n), yo = (e) => {
	let t = si(e.element), n = hi(e.element), r = we(e.corrections), { execute: i, ...a } = {
		...Ce(e.corrections),
		...vo(e, t)
	}, o = i === void 0 ? r : [{
		...a,
		execute: i
	}, ...r];
	return {
		...e,
		display: n,
		...o.length === 0 ? {} : { corrections: o },
		...t === void 0 ? {} : { range: t }
	};
}, bo = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	try {
		let n = new xn({
			locale: Vr(),
			validations: t ?? Object.values(an)
		});
		for (let t of n.validate([e])) {
			let e = yo(t);
			e.range && r.set(e.range, e);
		}
	} catch (e) {
		console.error("Validation error:", e);
	}
	n(r);
}, xo = 2e3, So = "[data-clippy-ignore]", Co = /* @__PURE__ */ new Set(), wo = ({ element: e }) => {
	e.scrollIntoView({
		behavior: "smooth",
		block: "center"
	});
}, To = async (e) => {
	let t;
	await Promise.race([Promise.all([...e.querySelectorAll("img, video, audio")].map((e) => ho(e))), new Promise((e) => {
		t = setTimeout(() => {
			console.warn(`Media did not settle within ${xo}ms, validating anyway`), e();
		}, xo);
	})]), clearTimeout(t);
}, Eo = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u;
	#d;
	#f;
	constructor({ adaptViolations: e = (e) => e, colorSchemeElement: t, createDrawer: n = !0, focusViolation: r = wo, identifier: i, ignores: a, target: o, validations: s }) {
		if (this.drawer = null, this.#e = null, this.#t = null, this.#l = {}, this.#d = 0, this.#f = !1, this.scheduleValidation = mo(() => this.validate().catch(console.error), 500), this.#m = (e) => {
			let { identifier: t, mode: n } = e.detail;
			t === this.#a && (fa(n) ? (this.#t && (this.#t.view = n), this.#p(this.#t)) : (this.#e && (this.#e.focusedValidationGroup = null), this.#p(this.#e)));
		}, this.#h = (e) => {
			let { identifier: t, ranges: n } = e.detail;
			t === this.#a && this.#e && (this.#e.focusedValidationGroup = n, this.#p(this.#e));
		}, this.#g = (e) => {
			let t = this.#e;
			e.detail.identifier === this.#a && t && (!this.drawer?.open || t.hidden) && (t.focusedValidationGroup = null, this.#p(t));
		}, this.#_ = (e) => {
			e.detail.identifier === this.#a && this.drawer && (this.drawer.open = !1);
		}, this.#v = (e) => {
			let t = e.newState === "open";
			globalThis.dispatchEvent(new CustomEvent(H.VALIDATIONS_DRAWER_TOGGLE, { detail: {
				identifier: this.#a,
				open: t
			} }));
			let { trigger: n } = this.#l;
			if (t) {
				this.validate().catch(console.error), this.drawer?.focus();
				return;
			}
			let r = document.activeElement;
			(!r || r === document.body || this.drawer?.contains(r)) && n?.focus();
		}, this.#y = (e) => {
			let { identifier: t, range: n } = e.detail;
			if (t !== this.#a) return;
			let r = this.#u?.get(n);
			r && this.#i(r);
		}, this.#b = (e) => {
			e.detail?.identifier === this.#a && (this.drawer && (this.drawer.open = !1), this.scheduleValidation());
		}, Co.has(i)) throw Error(`[clippy-hub] Duplicate identifier "${i}". Each Clippy hub on a page needs a unique identifier.`);
		if (Co.add(i), this.#r = e, this.#i = r, this.#a = i, this.#o = a ? `${So}, ${a}` : So, this.#s = o, this.#c = s, globalThis.addEventListener(H.FOCUS_NODE, this.#y), globalThis.addEventListener(H.CORRECT_VALIDATION_ISSUE, this.#b), !n) return;
		globalThis.addEventListener(H.OPEN_DOCUMENT_OVERVIEW, this.#m), globalThis.addEventListener(H.OPEN_VALIDATION_GROUP, this.#h), globalThis.addEventListener(H.FOCUS_VALIDATION_ITEM_IN_DRAWER, this.#g), globalThis.addEventListener(H.CLOSE_VALIDATIONS_DRAWER, this.#_);
		let c = document.createElement("clippy-sidebar");
		this.drawer = c, this.#e = document.createElement("clippy-validations-view"), this.#t = document.createElement("clippy-content-views"), this.#t.htmlDocument = o, this.#t.ignores = this.#o;
		for (let e of [this.#e, this.#t]) e.identifier = i, e.hidden = !0;
		c.classList.add(...no), this.#n = po(t ?? o, (e) => so(e === "dark", c)), c.addEventListener("toggle", this.#v), c.append(this.#e, this.#t), document.body.append(c);
	}
	set validations(e) {
		this.#c = e;
	}
	connect(e) {
		Object.assign(this.#l, e);
		for (let t of Object.values(e)) t && (t.identifier = this.#a);
		this.#x();
	}
	destroy() {
		this.#f || (this.#f = !0, Co.delete(this.#a), globalThis.removeEventListener(H.FOCUS_NODE, this.#y), globalThis.removeEventListener(H.CORRECT_VALIDATION_ISSUE, this.#b), globalThis.removeEventListener(H.OPEN_DOCUMENT_OVERVIEW, this.#m), globalThis.removeEventListener(H.OPEN_VALIDATION_GROUP, this.#h), globalThis.removeEventListener(H.FOCUS_VALIDATION_ITEM_IN_DRAWER, this.#g), globalThis.removeEventListener(H.CLOSE_VALIDATIONS_DRAWER, this.#_), this.#n?.(), this.drawer?.remove());
	}
	async validate() {
		let e = ++this.#d;
		await To(this.#s), this.#f || e !== this.#d || (bo(this.#s, this.#c, (e) => {
			let t = new Map([...e].filter(([, { element: e }]) => !Zi(e, this.#o)));
			this.#u = this.#r(t);
		}), this.#x());
	}
	#p(e) {
		let { drawer: t } = this;
		if (t && e) {
			for (let t of [this.#e, this.#t]) t && (t.hidden = t !== e);
			t.label = e.label, t.open ? t.updateComplete.then(() => t.focus()).catch(console.error) : t.open = !0;
		}
	}
	#m;
	#h;
	#g;
	#_;
	#v;
	#y;
	#b;
	#x() {
		let e = this.#u;
		if (!e) return;
		let { gutter: t, list: n, trigger: r } = this.#l;
		t && (t.violationsMap = e), n && (n.violationsMap = e), r && (r.violationsMap = e), this.#e && (this.#e.violationsMap = e), this.#t && (this.#t.violationsMap = e);
	}
}, Do = "clippy-page-review", Oo = "main, [role=main]", ko = (e) => (e ? document.querySelector(e) : null) ?? document.querySelector(Oo) ?? document.body, Ao = (e) => {
	for (let t of e.values()) delete t.corrections;
	return e;
}, jo = class e extends Eo {
	#e = document.createElement("clippy-accessibility-notifications");
	#t = document.createElement("clippy-validations-gutter");
	#n;
	static mount(t = {}) {
		return new e(t);
	}
	constructor({ floatingPosition: e = Bi, gutter: t = "always", mount: n, reviewIgnores: r, reviewRoot: i }) {
		let a = ko(i);
		super({
			adaptViolations: Ao,
			identifier: Do,
			ignores: r || void 0,
			target: a
		}), this.#n = a, n ? n.append(this.#e) : (this.#e.floating = !0, Vi(e) && (this.#e.floatingPosition = e), this.#e.classList.add(...no), document.body.append(this.#e)), this.#t.classList.add(...no), this.#t.mode = V.DRAWER, this.#t.overlay = !0, this.#t.contentElement = this.#n, this.connect({
			gutter: this.#t,
			trigger: this.#e
		}), t === "always" ? this.#n.append(this.#t) : globalThis.addEventListener(H.VALIDATIONS_DRAWER_TOGGLE, this.#r), (globalThis.requestIdleCallback ?? setTimeout)(() => this.validate().catch(console.error));
	}
	#r = (e) => {
		let { identifier: t, open: n } = e.detail;
		t === Do && (n ? this.#n.append(this.#t) : this.#t.remove());
	};
	destroy() {
		super.destroy(), globalThis.removeEventListener(H.VALIDATIONS_DRAWER_TOGGLE, this.#r), this.#t.remove(), this.#e.remove();
	}
};
export { jo as PageReview };
