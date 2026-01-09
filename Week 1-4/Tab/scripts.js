document.addEventListener("DOMContentLoaded", () => {
const tabs = document.querySelectorAll(".thucdon");
const frame = document.querySelector(".myframe");
let selected = null;

tabs.forEach(tab => {
	tab.addEventListener("click", () => {
	if (selected) selected.classList.remove("duocchon");

	tab.classList.add("duocchon");
	selected = tab;
	switch (tab.id) {
		case "m1":
		frame.src = "https://vnexpress.net";
		break;
		case "m2":
		frame.src = "https://dantri.com.vn";
		break;
		case "m3":
		frame.src = "https://voanews.com";
		break;
		case "m4":
		frame.src = "https://znews.vn/";
		break;
	}
	});
});
});
