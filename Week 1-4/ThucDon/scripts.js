const menu = document.getElementById("menu");
const content = document.getElementById("content");
let selectedItem = null;
menu.addEventListener("click", (e) => {
	const item = e.target.closest(".block");
	if(item && menu.contains(item)) {
		content.textContent = item.textContent.trim();
		if(selectedItem) {
			selectedItem.classList.remove("selected");
		}
		selectedItem = item;
		selectedItem.classList.add("selected");
	}
});