function Folder_Toggle(img) {
	const li = img.closest('li');
	if (!li) return;

	const branch = li.querySelector(':scope > ul');
	if (!branch) return;

	const isOpen = !branch.classList.contains('hidden');
	branch.classList.toggle('hidden', isOpen);

	img.src = isOpen ? 'images/plus.gif' : 'images/minus.gif';
	img.setAttribute('aria-expanded', String(!isOpen));
}

document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.tree li.has-children > a').forEach(a => {
		a.addEventListener('click', (e) => {
			e.preventDefault();
			const img = a.previousElementSibling;
			if (img) Folder_Toggle(img);
		});
	});

	document.querySelectorAll('.tree li.has-children > img').forEach(img => {
		img.setAttribute('role', 'button');
		img.setAttribute('tabindex', '0');
		img.setAttribute('aria-expanded', 'true');

		img.addEventListener('keydown', (e) => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				Folder_Toggle(img);
			}
		});
	});
});
