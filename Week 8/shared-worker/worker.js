const ports = [];
let lastProcessedImage = null;

self.onconnect = (e) => {
	const port = e.ports[0];
	ports.push(port);

	if (lastProcessedImage) {
		port.postMessage({
			buffer: lastProcessedImage.buffer.slice(0),
			width: lastProcessedImage.width,
			height: lastProcessedImage.height
		});
	}

	port.onmessage = (e) => {
		const { buffer, width, height } = e.data;
		const u8 = new Uint8ClampedArray(buffer);

		for (let i = 0; i < u8.length; i += 4) {
			const r = u8[i], g = u8[i + 1], b = u8[i + 2];
			const sr = r * 0.393 + g * 0.769 + b * 0.189;
			const sg = r * 0.349 + g * 0.686 + b * 0.168;
			const sb = r * 0.272 + g * 0.534 + b * 0.131;
			const k = Math.random() * 0.5 + 0.5;
			u8[i] = k * sr + (1 - k) * r;
			u8[i + 1] = k * sg + (1 - k) * g;
			u8[i + 2] = k * sb + (1 - k) * b;
		}

		lastProcessedImage = { buffer: u8.buffer, width, height };

		ports.forEach(p => {
			p.postMessage({
				buffer: u8.buffer.slice(0),
				width,
				height
			});
		});
	};

	port.onclose = () => {
		const index = ports.indexOf(port);
		if (index > -1) {
			ports.splice(index, 1);
		}
	};

	port.start();
};