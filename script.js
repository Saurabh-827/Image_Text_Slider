document.addEventListener("DOMContentLoaded", function () {
	const swiper = new Swiper(".mySwiper", {
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		},
		loop: true,
	});

	let selectedText = null;
	let textCounter = {
		0: 1,
		1: 1,
		2: 1,
	};

	// Add text button
	document.getElementById("add-text").addEventListener("click", function () {
		const activeSlideIndex = swiper.activeIndex;
		const slide = swiper.slides[activeSlideIndex];
		const textId = `text-${activeSlideIndex + 1}-${
			textCounter[activeSlideIndex]
		}`;
		textCounter[activeSlideIndex]++;

		const textElement = document.createElement("div");
		textElement.className = "text-element";
		textElement.id = textId;
		textElement.style.left = "50px";
		textElement.style.top = "50px";
		textElement.innerHTML =
			"<span class='text-content' contenteditable>New Text</span>";

		slide.appendChild(textElement);
		makeDraggable(textElement);
		selectText(textElement);
	});

	// Font family change
	document
		.getElementById("font-family")
		.addEventListener("change", function () {
			if (selectedText) {
				selectedText.querySelector(".text-content").style.fontFamily =
					this.value;
			}
		});

	// Font size change
	document.getElementById("font-size").addEventListener("input", function () {
		if (selectedText) {
			selectedText.querySelector(".text-content").style.fontSize =
				this.value + "px";
		}
	});

	// Font color change
	document.getElementById("font-color").addEventListener("input", function () {
		if (selectedText) {
			selectedText.querySelector(".text-content").style.color = this.value;
		}
	});

	// Make text elements draggable
	function makeDraggable(element) {
		let isDragging = false;
		let startX, startY, initialX, initialY;

		element.addEventListener("mousedown", function (e) {
			isDragging = true;
			startX = e.clientX;
			startY = e.clientY;
			initialX = parseInt(element.style.left);
			initialY = parseInt(element.style.top);
			selectText(element);
			e.preventDefault();
		});

		document.addEventListener("mousemove", function (e) {
			if (isDragging) {
				const dx = e.clientX - startX;
				const dy = e.clientY - startY;
				let newX = initialX + dx;
				let newY = initialY + dy;

				// Boundary check
				const parent = element.parentElement;
				const parentRect = parent.getBoundingClientRect();
				const elementRect = element.getBoundingClientRect();

				if (newX < 0) newX = 0;
				if (newY < 0) newY = 0;
				if (newX + elementRect.width > parentRect.width)
					newX = parentRect.width - elementRect.width;
				if (newY + elementRect.height > parentRect.height)
					newY = parentRect.height - elementRect.height;

				element.style.left = newX + "px";
				element.style.top = newY + "px";
			}
		});

		document.addEventListener("mouseup", function () {
			isDragging = false;
		});

		element.addEventListener("click", function (e) {
			selectText(element);
		});
	}

	function selectText(element) {
		if (selectedText) {
			selectedText.classList.remove("selected");
		}
		selectedText = element;
		selectedText.classList.add("selected");

		// Update controls
		document.getElementById("font-family").value = getComputedStyle(
			selectedText
		)
			.fontFamily.split(",")[0]
			.replace(/"/g, "");
		document.getElementById("font-size").value = parseInt(
			getComputedStyle(selectedText).fontSize
		);
		document.getElementById("font-color").value = rgbToHex(
			getComputedStyle(selectedText).color
		);
	}

	function rgbToHex(rgb) {
		const result = rgb.match(/\d+/g);
		if (!result) return "#000000";
		return (
			"#" +
			result
				.map((x) => {
					const hex = parseInt(x).toString(16);
					return hex.length === 1 ? "0" + hex : hex;
				})
				.join("")
		);
	}

	// Initialize existing text elements
	document.querySelectorAll(".text-element").forEach(function (element) {
		element.querySelector(".text-content").contentEditable = true;
		makeDraggable(element);
		element.addEventListener("click", function (e) {
			if (!e.target.classList.contains("text-content")) {
				selectText(element);
			}
		});
	});
});
