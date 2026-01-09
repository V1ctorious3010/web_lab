document.addEventListener("DOMContentLoaded", () => {
const tables = document.querySelectorAll("table.sortable");

tables.forEach((table) => {
	const headers = table.querySelectorAll("thead th");

	headers.forEach((th, colIdx) => {
	if (!th.classList.contains("sortcol")) return;

	let arrow = th.querySelector(".arrow");
	if (!arrow) {
		arrow = document.createElement("span");
		arrow.className = "arrow";
		arrow.style.marginLeft = "6px";
		th.appendChild(arrow);
	}

	const handleSort = (e) => {
		e.stopPropagation();

		const tbody = table.querySelector("tbody");
		if (!tbody) return;

		const rows = Array.from(tbody.querySelectorAll("tr"));

		const isAsc = th.classList.contains("asc");

		table.querySelectorAll("thead th.sortcol").forEach((h) => {
		h.classList.remove("asc", "desc");
		});

		th.classList.toggle("asc", !isAsc);
		th.classList.toggle("desc", isAsc);

		const collator = new Intl.Collator("vi", { sensitivity: "base", numeric: false });

		const cell = (tr) => (tr.children[colIdx]?.innerText || "").trim();

		const withIndex = rows.map((r, i) => ({ r, i }));

		withIndex.sort((A, B) => {
		const a = cell(A.r);
		const b = cell(B.r);

		const na = parseFloat(a.replace(",", "."));
		const nb = parseFloat(b.replace(",", "."));
		let cmp;

		if (!Number.isNaN(na) && !Number.isNaN(nb)) {
			cmp = na - nb;
		} else {
			cmp = collator.compare(a, b);
		}

		const nowAsc = th.classList.contains("asc");
		cmp = nowAsc ? cmp : -cmp;

		if (cmp === 0) return A.i - B.i;
		return cmp;
		});

		tbody.innerHTML = "";
		withIndex.forEach(({ r }) => tbody.appendChild(r));
	};

	th.addEventListener("click", handleSort);
	arrow.addEventListener("click", handleSort);
	});
});
});
