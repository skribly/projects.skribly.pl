var e = document.querySelector(`.util-hero`);
if (e) {
	let t = !0, n = () => e.toggleAttribute(`data-paused`, !t || document.hidden);
	`IntersectionObserver` in window && new IntersectionObserver((e) => {
		t = e[e.length - 1]?.isIntersecting ?? !0, n();
	}).observe(e), document.addEventListener(`visibilitychange`, n);
}
