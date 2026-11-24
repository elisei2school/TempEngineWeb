let scrollTimeout;

window.addEventListener("scroll", () => {
	document.ducumentElement.classList.add("is-scrolling");
	clearTimeout(scrollTimeout);
	scrollTimeout= setTimeout(() => {
		document.ducumentElement.classList.remove("is-scrolling");
	}, 800);
}); 
