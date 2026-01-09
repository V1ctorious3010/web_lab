function Folder_Toggle(img) {
	const $img = $(img);
	const $li = $img.closest("li");
	const $branch = $li.children("ul").first();
	if ($branch.length === 0) return;

	const isOpen = !$branch.hasClass("hidden");
	$branch.toggleClass("hidden", isOpen);

	$img.attr("src", isOpen ? "images/plus.gif" : "images/minus.gif");
	$img.attr("aria-expanded", String(!isOpen));
}

$(function () {


	$(".tree").on("keydown", "li.has-children > img", function (e) {
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			Folder_Toggle(this);
		}
	});
});
