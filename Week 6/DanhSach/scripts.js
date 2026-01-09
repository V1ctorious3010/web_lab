let chks = document.getElementsByName("chk");
let groupOp = document.querySelector("div.group-op");
let deleteBtn = document.querySelector(".group-op-delete");

function updateDeleteButton() {
	let anyChecked = document.querySelectorAll('tbody input[name="chk"]:checked').length > 0;
	if (anyChecked) groupOp.classList.remove("nodisplay");
	else groupOp.classList.add("nodisplay");
}

for (let i = 0; i < chks.length; i++) {
	chks[i].onchange = function () {
		if (this.checked) {
			this.parentNode.parentNode.classList.add("selectedr");
		} else {
			this.parentNode.parentNode.classList.remove("selectedr");
			document.getElementById("chkall").checked = false;
		}
		updateDeleteButton();
	};
}

let dataRowList = document.querySelectorAll("tbody tr");
for (let i = 0; i < dataRowList.length; i++) {
	dataRowList[i].onclick = function (e) {
		if (e.target.tagName.toLowerCase() === "input") return;
		let inputBttn = this.querySelector("input");
		inputBttn.checked = !inputBttn.checked;
		if (inputBttn.checked) this.classList.add("selectedr");
		else this.classList.remove("selectedr");
		document.getElementById("chkall").checked =
			document.querySelectorAll('tbody input[name="chk"]:checked').length === chks.length;
		updateDeleteButton();
	};
}

document.getElementById("chkall").onchange = function () {
	let c = document.getElementsByName("chk");
	for (let i = 0; i < c.length; i++) {
		c[i].checked = this.checked;
		if (c[i].checked) c[i].parentNode.parentNode.classList.add("selectedr");
		else c[i].parentNode.parentNode.classList.remove("selectedr");
	}
	updateDeleteButton();
};

deleteBtn.onclick = function () {
	let checkedRows = document.querySelectorAll('tbody input[name="chk"]:checked');
	checkedRows.forEach(chk => {
		chk.parentNode.parentNode.remove();
	});
	document.getElementById("chkall").checked = false;
	updateDeleteButton();
};
