// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const navList = document.querySelector('.nav-list');

if (navToggle && navList) {
	navToggle.addEventListener('click', () => {
		const isOpen = navList.classList.toggle('open');
		navToggle.setAttribute('aria-expanded', String(isOpen));
	});

	// Close menu on link click (mobile)
	navList.addEventListener('click', (e) => {
		const target = e.target;
		if (target instanceof Element && target.tagName.toLowerCase() === 'a') {
			navList.classList.remove('open');
			navToggle.setAttribute('aria-expanded', 'false');
		}
	});
}

// Smooth scrolling for anchor links
const links = document.querySelectorAll('a[href^="#"]');
for (const link of links) {
	link.addEventListener('click', (e) => {
		const href = link.getAttribute('href');
		if (!href || href === '#' || href.length <= 1) return;
		const target = document.querySelector(href);
		if (target) {
			e.preventDefault();
			target.scrollIntoView({ behavior: 'smooth' });
		}
	});
}

// Set current year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
	yearEl.textContent = new Date().getFullYear().toString();
}

// Lightbox for gallery images
(function initLightbox(){
	const galleries = document.querySelectorAll('.gallery-grid');
	if (!galleries.length) return;

	const overlay = document.createElement('div');
	overlay.className = 'lightbox-overlay';
	overlay.innerHTML = `
		<img class="lightbox-img" alt="Gallery image" />
		<div class="lightbox-controls">
			<button class="lightbox-btn lightbox-prev" aria-label="Previous image">‹</button>
			<button class="lightbox-btn lightbox-next" aria-label="Next image">›</button>
		</div>
		<button class="lightbox-btn lightbox-close" aria-label="Close">✕</button>
		<div class="lightbox-caption" aria-live="polite"></div>
	`;
	document.body.appendChild(overlay);

	const imgEl = overlay.querySelector('.lightbox-img');
	const prevBtn = overlay.querySelector('.lightbox-prev');
	const nextBtn = overlay.querySelector('.lightbox-next');
	const closeBtn = overlay.querySelector('.lightbox-close');
	const captionEl = overlay.querySelector('.lightbox-caption');

	let currentList = [];
	let currentIndex = 0;

	function openLightbox(list, index){
		currentList = list;
		currentIndex = index;
		updateImage();
		overlay.classList.add('open');
		document.body.style.overflow = 'hidden';
	}
	function closeLightbox(){
		overlay.classList.remove('open');
		document.body.style.overflow = '';
	}
	function updateImage(){
		const target = currentList[currentIndex];
		if (!target) return;
		imgEl.src = target.getAttribute('src');
		imgEl.alt = target.getAttribute('alt') || 'Gallery image';
		captionEl.textContent = target.getAttribute('alt') || '';
	}
	function next(){ currentIndex = (currentIndex + 1) % currentList.length; updateImage(); }
	function prev(){ currentIndex = (currentIndex - 1 + currentList.length) % currentList.length; updateImage(); }

	galleries.forEach(gallery => {
		const imgs = Array.from(gallery.querySelectorAll('img'));
		imgs.forEach((img, idx) => {
			img.loading = 'lazy';
			img.style.cursor = 'zoom-in';
			img.addEventListener('click', () => openLightbox(imgs, idx));
		});
	});

	// Preload accommodation images (if present) for snappier lightbox
	if (location.pathname.toLowerCase().includes('accommodation')) {
		const preloadImgs = document.querySelectorAll('.gallery-grid img');
		preloadImgs.forEach((img) => {
			const link = document.createElement('link');
			link.rel = 'preload';
			link.as = 'image';
			link.href = img.currentSrc || img.src;
			document.head.appendChild(link);
		});
	}

	overlay.addEventListener('click', (e) => {
		if (e.target === overlay) closeLightbox();
	});
	closeBtn.addEventListener('click', closeLightbox);
	nextBtn.addEventListener('click', next);
	prevBtn.addEventListener('click', prev);

	document.addEventListener('keydown', (e) => {
		if (!overlay.classList.contains('open')) return;
		if (e.key === 'Escape') closeLightbox();
		if (e.key === 'ArrowRight') next();
		if (e.key === 'ArrowLeft') prev();
	});
})();

// Compact header on scroll
(function compactHeader(){
	const header = document.querySelector('.header');
	if (!header) return;
	const threshold = 80;
	const onScroll = () => {
		if (window.scrollY > threshold) {
			header.classList.add('compact');
		} else {
			header.classList.remove('compact');
		}
	};
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();
})(); 