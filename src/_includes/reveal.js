// Animates the content of .animate-in as it scrolls into view.
(() => {
	const root = document.querySelector('.animate-in');
	// The check for motion and browser support is in head.njk.
	if (!root || !document.documentElement.classList.contains('can-reveal')) return;

	// These wrappers don't animate themselves; their children do, one by one.
	const groups = 'div.flow, .books';
	const collect = (parent) => [...parent.children].flatMap((el) => {
		if (el.matches('script, style')) return [];
		return el.matches(groups) ? collect(el) : [el];
	});

	const show = (el, order) => {
		observer.unobserve(el);
		el.style.animationDelay = `${Math.min(order + 1, 8) * 100}ms`;
		el.classList.add('is-visible');
		el.addEventListener('animationend', function done(event) {
			if (event.target !== el) return;
			el.classList.remove('reveal', 'is-visible');
			el.style.animationDelay = '';
			el.removeEventListener('animationend', done);
		});
	};

	const observer = new IntersectionObserver((entries) => {
		// Stagger only the elements that came into view together.
		entries
			.filter((entry) => entry.isIntersecting)
			.forEach((entry, order) => show(entry.target, order));
	}, { rootMargin: '0px 0px -40px 0px' });

	collect(root).forEach((el) => {
		el.classList.add('reveal');
		// Keyboard users may tab to something before it has been scrolled to.
		el.addEventListener('focusin', () => {
			if (el.matches('.reveal:not(.is-visible)')) show(el, 0);
		});
		observer.observe(el);
	});

	// Each item is now hidden on its own, so the container can show.
	root.classList.add('is-ready');
})();
