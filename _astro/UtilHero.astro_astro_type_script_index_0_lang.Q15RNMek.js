var e = Math.PI * 2, t = 1e3 / 31, n = 7, r = (e, t, n) => Math.min(n, Math.max(t, e)), i = (e) => 1 - (1 - r(e, 0, 1)) ** 3, a = (e, t) => {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
};
function o(e, t) {
	e.beginPath(), e.moveTo(t[0], t[1]);
	for (let n = 2; n < t.length; n += 2) e.lineTo(t[n], t[n + 1]);
	e.closePath(), e.fill();
}
var s = () => (e) => {
	let { ctx: t, w: n, h: s, t: c, intro: l, pointer: u, colours: d } = e, f = r(n / 34, 26, 58), p = Math.ceil(Math.max(n / f, 2 * s / f) / 2) + 6, m = n * .66, h = s * .5;
	for (let e = -p * 2; e <= p * 2; e += 1) {
		let r = h + e * f / 2;
		if (!(r < -f * 2 || r > s + f * 5)) for (let s = -p * 2; s <= p * 2; s += 1) {
			if ((e + s) % 2 != 0) continue;
			let h = m + s * f;
			if (h < -f * 2 || h > n + f * 2) continue;
			let g = (e + s) / 2, _ = (e - s) / 2, v = a(g, _), y = Math.sin(g * .42 + c * .7) + Math.sin(_ * .36 - c * .55) + Math.sin((g + _) * .21 + c * .4), b = Math.exp(-((h - u.x) ** 2 + (r - u.y) ** 2) / (f * 4.4) ** 2) * u.force, x = i(l * 2.4 - Math.hypot(g, _) / p), S = x * f * (.16 + Math.max(0, y * .3 + .35) * (.5 + v) + b * 1.9), C = r - S, w = v > .89 && d.palette.length > 0 ? d.palette[Math.floor(a(_, g) * d.palette.length)] : null, T = f * .94;
			t.globalAlpha = x, t.fillStyle = w ?? d.left, o(t, [
				h - T,
				C,
				h,
				C + T / 2,
				h,
				C + T / 2 + S + f,
				h - T,
				C + S + f
			]), t.fillStyle = w ?? d.right, o(t, [
				h + T,
				C,
				h,
				C + T / 2,
				h,
				C + T / 2 + S + f,
				h + T,
				C + S + f
			]), w && (t.fillStyle = `#000`, t.globalAlpha = x * .22, o(t, [
				h - T,
				C,
				h,
				C + T / 2,
				h,
				C + T / 2 + S + f,
				h - T,
				C + S + f
			]), t.globalAlpha = x * .42, o(t, [
				h + T,
				C,
				h,
				C + T / 2,
				h,
				C + T / 2 + S + f,
				h + T,
				C + S + f
			]), t.globalAlpha = x), t.fillStyle = w ?? d.top, o(t, [
				h,
				C - T / 2,
				h + T,
				C,
				h,
				C + T / 2,
				h - T,
				C
			]);
		}
	}
};
function c(e) {
	return e < .12 ? Math.sin(e / .12 * Math.PI) * .16 : e < .2 ? 0 : e < .23 ? -((e - .2) / .03) * .18 : e < .27 ? -.18 + (e - .23) / .04 * 1.18 : e < .32 ? 1 - (e - .27) / .05 * 1.36 : e < .36 ? -.36 + (e - .32) / .04 * .36 : e < .46 ? 0 : e < .62 ? Math.sin((e - .46) / .16 * Math.PI) * .26 : 0;
}
var l = (t) => {
	let n = t.map((e) => {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? t : null;
	}), o = n.length ? n : [
		180,
		240,
		320,
		200,
		610,
		280,
		170,
		430
	];
	return ({ ctx: t, w: n, h: s, t: l, intro: u, pointer: d, colours: f }) => {
		let p = s / (o.length + .5), m = Math.max(3, n / 420);
		t.lineJoin = `round`, o.forEach((s, h) => {
			let g = p * (h + 1), _ = s === null ? 1 : r(130 + s * .35, 150, 460), v = 150 - r((s ?? 0) / 12, 0, 70), y = a(h, 3) * _, b = n * .42, x = n + b, S = (l * v + a(h, 9) * x) % x, C = Math.exp(-(((g - d.y) / (p * 2.2)) ** 2)) * d.force, w = p * (.8 + C * .9) * i(u * 1.6 - h / o.length / 2), T = (e) => {
				if (s === null) return g;
				let t = (e + y) % _ / _, n = Math.exp(-(((e - S) / (b * .4)) ** 2));
				return g - c(t) * w * (.55 + n * .7);
			};
			t.strokeStyle = f.line, t.globalAlpha = .6, t.lineWidth = 1.5, t.beginPath();
			for (let e = 0; e <= n + m; e += m) t.lineTo(e, T(e));
			t.stroke(), t.strokeStyle = f.accent, t.lineWidth = 3;
			for (let e = 0; e < 9; e += 1) {
				let r = S - b * (e + 1) / 9, i = S - b * e / 9;
				if (!(i < 0 || r > n)) {
					t.globalAlpha = (1 - e / 9) ** 1.6, t.beginPath();
					for (let e = r; e < i; e += m) t.lineTo(e, T(e));
					t.lineTo(i, T(i)), t.stroke();
				}
			}
			S <= n && (t.globalAlpha = 1, t.fillStyle = f.accent, t.beginPath(), t.arc(S, T(S), 3.6, 0, e), t.fill());
		});
	};
}, u = () => ({ ctx: t, w: n, h: r, t: a, intro: o, pointer: s, colours: c }) => {
	let l = Math.min(n * .44, r * .62), u = n * .73 + (s.x - n * .73) * .03 * s.force, d = r * .5 + (s.y - r * .5) * .03 * s.force;
	t.lineWidth = 1, [
		{
			radius: 1,
			wave: .13,
			petals: 24,
			lines: 12,
			turn: .022,
			alpha: .5,
			accent: !1
		},
		{
			radius: .78,
			wave: .2,
			petals: 9,
			lines: 16,
			turn: -.034,
			alpha: .6,
			accent: !0
		},
		{
			radius: .47,
			wave: .17,
			petals: 14,
			lines: 12,
			turn: .05,
			alpha: .6,
			accent: !1
		},
		{
			radius: .22,
			wave: .12,
			petals: 6,
			lines: 10,
			turn: -.07,
			alpha: .8,
			accent: !0
		}
	].forEach((n, r) => {
		let s = i(o * 1.8 - r * .16);
		t.strokeStyle = n.accent ? c.accent : c.line, t.globalAlpha = n.alpha * s;
		for (let i = 0; i < n.lines; i += 1) {
			let o = i / n.lines * e;
			t.beginPath();
			for (let i = 0; i <= 300; i += 1) {
				let c = i / 300 * e, f = 1 + .18 * Math.sin(a * .35 + r), p = l * s * (n.radius + n.wave * f * Math.sin(n.petals * c + o) * Math.cos(c * 3 + a * .12 + r) + n.wave * .35 * Math.sin(n.petals * 2 * c - o)), m = c + a * n.turn;
				t.lineTo(u + Math.cos(m) * p, d + Math.sin(m) * p);
			}
			t.stroke();
		}
	});
	for (let e of [.06, .94]) {
		t.strokeStyle = c.line, t.globalAlpha = .4 * o;
		for (let i = 0; i < 9; i += 1) {
			t.beginPath();
			for (let o = 0; o <= n; o += 6) t.lineTo(o, r * e + Math.sin(o / 46 + a * .4 + i * .35) * 15 * Math.cos(o / 210 - a * .2 + i * .18));
			t.stroke();
		}
	}
}, d = () => ({ ctx: t, w: n, h: o, t: s, intro: c, pointer: l, colours: u }) => {
	let d = r(n / 30, 34, 58), f = {
		x: n * (.68 + .24 * Math.sin(s * .31)),
		y: o * (.5 + .36 * Math.sin(s * .47 + 1))
	}, p = {
		x: f.x + (l.x - f.x) * l.force,
		y: f.y + (l.y - f.y) * l.force
	};
	t.lineCap = `round`;
	for (let r = 0; r * d < o + d; r += 1) for (let o = 0; o * d < n + d; o += 1) {
		let l = o * d + (r % 2 ? d / 2 : 0), f = r * d + d / 3, m = p.x - l, h = p.y - f, g = Math.hypot(m, h), _ = Math.exp(-((g / (d * 7)) ** 2)), v = i(c * 2 - o * d / n), y = Math.atan2(h, m) + (1 - v) * 4 + Math.sin(g / 90 - s * 1.4) * .28, b = Math.floor(a(r, o) * 12), x = d * (.24 + _ * .2) * v;
		if (t.save(), t.translate(l, f), t.rotate(y), t.strokeStyle = _ > .3 ? u.accent : u.line, t.globalAlpha = .38 + _ * .62, t.lineWidth = 2.6 + _ * 2, t.beginPath(), b === 0) t.arc(0, 0, x * .8, 0, e);
		else if (b === 1) for (let n = 0; n <= 6; n += 1) t.lineTo(Math.cos(n * e / 6) * x, Math.sin(n * e / 6) * x);
		else b === 2 ? (t.moveTo(-x, 0), t.lineTo(x, 0), t.moveTo(0, -x), t.lineTo(0, x)) : b === 3 ? (t.moveTo(-x, 0), t.lineTo(x * .35, 0), t.arc(x * .85, 0, x * .5, Math.PI * .75, Math.PI * 1.25, !0)) : (t.moveTo(-x, 0), t.lineTo(x, 0));
		t.stroke(), t.restore();
	}
}, f = [
	{
		x: 13,
		y: 13,
		w: 20,
		h: 20,
		r: 2.5
	},
	{
		x: 37,
		y: 13,
		w: 14,
		h: 20,
		r: 2
	},
	{
		x: 13,
		y: 37,
		w: 38,
		h: 7.5,
		r: 2
	},
	{
		x: 13,
		y: 48,
		w: 19,
		h: 6,
		r: 2
	}
], p = {
	blocks: s,
	signal: l,
	guilloche: u,
	needles: d,
	blueprint: () => ({ ctx: t, w: n, h: a, t: o, intro: s, pointer: c, colours: l }) => {
		t.strokeStyle = l.line, t.lineWidth = 1;
		for (let [e, r] of [[1, .13], [5, .3]]) {
			t.globalAlpha = r * s, t.beginPath();
			for (let r = .5; r < n; r += 24 * e) t.moveTo(r, 0), t.lineTo(r, a);
			for (let r = .5; r < a; r += 24 * e) t.moveTo(0, r), t.lineTo(n, r);
			t.stroke();
		}
		let u = o % 16, d = r((16 - u) / 1.6, 0, 1), p = Math.min(a * .92, n * .6) / 46, m = n * .7 - 19 * p, h = a * .5 - 20.5 * p, g = (e, t) => i((u - e) / t) * d, _ = (e, n, r) => {
			r <= 0 || (t.setLineDash([n * r, n]), t.beginPath(), e(), t.stroke(), t.setLineDash([]));
		};
		f.forEach((e, n) => {
			let r = m + (e.x - 13) * p, i = h + (e.y - 13) * p, a = e.w * p, o = e.h * p, s = g(.4 + n * 1.1, 1.8);
			t.strokeStyle = l.accent, t.lineWidth = 2.5, t.globalAlpha = .95 * d, _(() => t.roundRect(r, i, a, o, e.r * p), 2 * (a + o), s), t.globalAlpha = .12 * g(5.6 + n * .35, 1.4), t.fillStyle = l.accent, t.beginPath(), t.roundRect(r, i, a, o, e.r * p), t.fill(), t.strokeStyle = l.line, t.lineWidth = 1.25, t.globalAlpha = .6 * d;
			let c = g(1.6 + n * 1.1, 1.2);
			if (_(() => {
				t.moveTo(r, i - 14), t.lineTo(r + a, i - 14);
			}, a, c), c > .95) {
				t.beginPath();
				for (let e of [r, r + a]) t.moveTo(e - 5, i - 9), t.lineTo(e + 5, i - 19);
				t.stroke(), t.fillStyle = l.line, t.font = `500 12px ui-monospace, monospace`, t.textAlign = `center`, t.globalAlpha = .75 * d, t.fillText(String(e.w), r + a / 2, i - 20);
			}
		}), [38.5, 47.5].forEach((n, r) => {
			t.strokeStyle = l.accent, t.lineWidth = 2.5, t.globalAlpha = d, _(() => t.arc(m + (n - 13) * p, h + 38 * p, 3 * p, 0, e), e * 3 * p, g(4.6 + r * .4, 1.2));
		}), c.force > .02 && (t.strokeStyle = l.accent, t.lineWidth = 1, t.globalAlpha = .6 * c.force, t.setLineDash([6, 6]), t.beginPath(), t.moveTo(c.x, 0), t.lineTo(c.x, a), t.moveTo(0, c.y), t.lineTo(n, c.y), t.stroke(), t.setLineDash([]));
	},
	routes: () => ({ ctx: t, w: n, h: o, t: s, intro: c, pointer: l, colours: u }) => {
		let d = r(n / 24, 44, 74), f = Math.ceil(n / d) + 1, p = Math.ceil(o / d) + 1;
		t.fillStyle = u.line;
		for (let n = 0; n < p; n += 1) for (let r = 0; r < f; r += 1) {
			let i = r * d, a = n * d, o = Math.exp(-((i - l.x) ** 2 + (a - l.y) ** 2) / (d * 2.6) ** 2) * l.force;
			t.globalAlpha = (.3 + o * .6) * c, t.beginPath(), t.arc(i, a, 1.8 + o * 3, 0, e), t.fill();
		}
		t.lineJoin = `round`, t.lineCap = `round`;
		for (let n = 0; n < 11; n += 1) {
			let o = 7 + a(n, 2) * 5, l = (s + a(n, 5) * o) / o, m = Math.floor(l) * 13 + n, h = l - Math.floor(l), g = Math.floor((.36 + a(m, 1) * .5) * f), _ = Math.floor(a(m, 4) * p), v = [{
				x: g * d,
				y: _ * d
			}], y = 0;
			for (let e = 0; e < 5; e += 1) {
				let t = 1 + Math.floor(a(m, e + 7) * 3), n = a(m, e + 17), r = e % 2 == 0 || n > .6 ? t : 0, i = e % 2 == 1 ? n > .5 || _ < 2 ? t : -t : 0;
				g += r, _ += i, y += Math.hypot(r, i) * d, v.push({
					x: g * d,
					y: _ * d
				});
			}
			let b = i(r(h * 2.2, 0, 1)), x = r((1 - h) * 5, 0, 1) * c;
			t.strokeStyle = u.line, t.globalAlpha = .55 * x, t.lineWidth = 3, t.setLineDash([y * b, y]), t.beginPath(), v.forEach((e) => t.lineTo(e.x, e.y)), t.stroke();
			let S = r((h - .35) * 2.6, 0, 1);
			S > 0 && S < 1 && (t.strokeStyle = u.accent, t.globalAlpha = x, t.lineWidth = 4.5, t.setLineDash([d * .9, y]), t.lineDashOffset = -S * y, t.beginPath(), v.forEach((e) => t.lineTo(e.x, e.y)), t.stroke(), t.lineDashOffset = 0), t.setLineDash([]);
			let C = v[0], w = v[v.length - 1];
			if (t.globalAlpha = x, t.fillStyle = u.line, t.beginPath(), t.arc(C.x, C.y, 5, 0, e), t.fill(), b > .98) {
				let n = i(r((h - .72) * 6, 0, 1));
				t.strokeStyle = u.accent, t.lineWidth = 3, t.beginPath(), t.arc(w.x, w.y, 6 + n * 5, 0, e), t.stroke(), t.fillStyle = u.accent, t.globalAlpha = x * n, t.beginPath(), t.arc(w.x, w.y, 5, 0, e), t.fill();
			}
		}
	},
	lines: () => ({ ctx: e, w: t, h: n, t: i, intro: o, pointer: s, colours: c }) => {
		let l = r(n / 17, 24, 36), u = Math.ceil(n / l) + 2, d = i * 9 / l, f = Math.floor(d), p = u - 3;
		e.lineCap = `round`;
		for (let n = 0; n < u; n += 1) {
			let r = f + n, u = n * l - (d - f) * l + l / 2, m = a(Math.floor(r / 6), 3);
			if (r % 6 == 5) continue;
			let h = r % 6 == 0 && m > .35, g = t * (r % 6 == 4 ? .62 + a(r, 8) * .2 : .92 + a(r, 8) * .06), _ = n < p ? 1 : n === p ? d - f : 0;
			if (_ === 0) continue;
			let v = t * (t > 900 ? .49 : .04), y = Math.exp(-(((u - s.y) / (l * 1.6)) ** 2)) * s.force, b = v, x = 0, S = v + (g - v) * _;
			for (e.lineWidth = h ? l * .34 : l * .2; b < S;) {
				let t = l * (.7 + a(r, x) * 2.6), n = Math.min(b + t, S), i = a(x, r) > .93;
				e.strokeStyle = i || h ? c.accent : c.line, e.globalAlpha = ((i || h ? .8 : .4) + y * .4) * o, e.beginPath(), e.moveTo(b, u), e.lineTo(n, u), e.stroke(), b += t + l * .55, x += 1;
			}
			n === p && (e.globalAlpha = (Math.sin(i * 6) > 0 ? 1 : .25) * o, e.strokeStyle = c.accent, e.lineWidth = 3, e.beginPath(), e.moveTo(S + l * .4, u - l * .42), e.lineTo(S + l * .4, u + l * .42), e.stroke());
		}
	}
};
function m(e) {
	let t = getComputedStyle(e), n = document.createElement(`i`);
	e.parentElement.append(n);
	let r = (e.dataset.palette ?? ``).split(` `).filter(Boolean).map((e) => (n.style.color = `var(--sk-${e})`, getComputedStyle(n).color));
	return n.remove(), {
		line: t.color,
		accent: t.borderTopColor,
		top: t.borderRightColor,
		left: t.borderBottomColor,
		right: t.borderLeftColor,
		palette: [...new Set(r)]
	};
}
function h(e, i) {
	let a = p[i.dataset.motif ?? ``], o = i.getContext(`2d`);
	if (!a || !o) return;
	let s = a((i.dataset.values ?? ``).split(` `).filter(Boolean)), c = document.documentElement, l = matchMedia(`(prefers-reduced-motion: reduce)`), u = {
		x: 0,
		y: 0,
		force: 0
	}, d = {
		x: 0,
		y: 0,
		force: 0
	}, f = m(i), h = 0, g = 0, _ = 0, v = 0, y = 0, b = !0, x = () => l.matches || c.classList.contains(`a11y-reduce-motion`), S = () => b && !document.hidden && !x() && c.dataset.skMotion !== `paused`, C = () => {
		o.clearRect(0, 0, h, g), o.globalAlpha = 1, s({
			ctx: o,
			w: h,
			h: g,
			t: _,
			intro: r(_ / 2.2, 0, 1),
			pointer: u,
			colours: f
		});
	}, w = (e) => {
		if (y = 0, !S()) return;
		y = requestAnimationFrame(w);
		let n = e - v;
		n < t || (v = e, _ += Math.min(n, 100) / 1e3, u.x += (d.x - u.x) * .14, u.y += (d.y - u.y) * .14, u.force += (d.force - u.force) * .08, C());
	}, T = () => {
		e.toggleAttribute(`data-paused`, !b || document.hidden), S() ? y ||= (v = performance.now(), requestAnimationFrame(w)) : (_ < n && b && !document.hidden && (_ = n, u.force = 0), C());
	}, E = () => {
		let e = i.getBoundingClientRect();
		if (!e.width || !e.height) return;
		let t = Math.min(devicePixelRatio || 1, e.width > 1600 ? 1.25 : 1.75);
		h = e.width, g = e.height, i.width = Math.round(h * t), i.height = Math.round(g * t), o.setTransform(t, 0, 0, t, 0, 0), u.force || Object.assign(u, {
			x: h * .7,
			y: g * .5
		}), C();
	};
	new ResizeObserver(E).observe(i), new IntersectionObserver((e) => {
		b = e[e.length - 1]?.isIntersecting ?? !0, T();
	}).observe(e), document.addEventListener(`visibilitychange`, T), l.addEventListener(`change`, T), matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`, () => {
		f = m(i), C();
	}), new MutationObserver(() => {
		f = m(i), T();
	}).observe(c, {
		attributes: !0,
		attributeFilter: [
			`class`,
			`data-theme`,
			`data-sk-motion`
		]
	}), e.addEventListener(`pointermove`, (e) => {
		if (e.pointerType === `touch`) return;
		let t = i.getBoundingClientRect();
		Object.assign(d, {
			x: e.clientX - t.left,
			y: e.clientY - t.top,
			force: 1
		});
	}), e.addEventListener(`pointerleave`, () => {
		d.force = 0;
	}), E(), e.dataset.field = `on`, T();
}
var g = document.querySelector(`.util-hero`), _ = g?.querySelector(`.util__field`), v = () => g && _ && h(g, _);
document.readyState === `complete` ? v() : window.addEventListener(`load`, v, { once: !0 });
var y = g?.querySelector(`.util__stage`);
g && y && matchMedia(`(hover: hover) and (min-width: 64rem)`).matches && g.addEventListener(`pointermove`, (e) => {
	let t = g.getBoundingClientRect();
	y.style.setProperty(`--util-lean-x`, ((e.clientX - t.left) / t.width - .5).toFixed(3)), y.style.setProperty(`--util-lean-y`, ((e.clientY - t.top) / t.height - .5).toFixed(3));
});
