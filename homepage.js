let scrollTimeout;
const headers = document.querySelectorAll(".header-container");

headers.forEach((header) => {
	header.addEventListener("mouseenter", (e) => {
		const rect = header.getBoundingClientRect();
		const xRelative = (e.clientX - rect.left) / rect.width * 20;
		const yRelative = (e.clientY - rect.top) / rect.height * 20;
		const keyframes = [
			{ transform: "translate(" + xRelative + "px," + yRelative + "px)", opacity: 0},
			{ transform: "translate(0, 0)", opacity: 1}
		];
		const options = {
			duration: 1000,
		};
		header.querySelectorAll(".header-details").forEach((element) => { element.animate(keyframes, options) });
	});
	header.addEventListener("mouseleave", (e) => {
		const rect = header.getBoundingClientRect();
		const xRelative = - (e.clientX - rect.left) / rect.width * 20;
		const yRelative = - ((e.clientY - rect.top) / rect.height * 20);

		const keyframes = [
			{ transform: "translate(0, 0)", opacity: 1},
			{ transform: "translate(" + xRelative + "px," + yRelative + "px)", opacity: 0},
		];
		const options = {
			duration: 1000,
		};
		header.querySelectorAll(".header-details").forEach((element) => { element.animate(keyframes, options) });
	});

});

window.addEventListener("scroll", () => {
	document.ducumentElement.classList.add("is-scrolling");
	clearTimeout(scrollTimeout);
	scrollTimeout= setTimeout(() => {
		document.ducumentElement.classList.remove("is-scrolling");
	}, 800);
}); 
