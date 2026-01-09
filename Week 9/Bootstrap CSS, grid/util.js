function ChuanhoaTen(ten) {
	let dname = ten;
	const ss = dname.split(' ');
	dname = '';
	for (let i = 0; i < ss.length; i++) {
		if (ss[i].length > 0) {
			if (dname.length > 0) dname += ' ';
			dname += ss[i].substring(0, 1).toUpperCase();
			dname += ss[i].substring(1).toLowerCase();
		}
	}
	return dname;
}

function laNgayThang(d) {
	const s = d.split('/');
	if (s.length !== 3) return false;
	if (isNaN(s[0]) || isNaN(s[1]) || isNaN(s[2])) return false;

	s[1] = s[1].substring(s[1].length - 2);
	if (s[1][0] === '0') s[1] = s[1].substring(s[1].length - 1);

	const ngay = parseInt(s[0]);
	const thang = parseInt(s[1]);
	const nam = parseInt(s[2]);

	if (thang > 12 || thang < 1) return false;

	if ([1, 3, 5, 7, 8, 10, 12].includes(thang)) {
		if (ngay > 31) return false;
	} else if (thang === 2) {
		if (nam % 4 === 0 && nam % 100 !== 0) {
			if (ngay > 29) return false;
		} else if (ngay > 28) return false;
	} else if (ngay > 30) return false;

	const date = new Date();
	if (nam > date.getFullYear() || nam < 1900) return false;

	return true;
}
