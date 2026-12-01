function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error('Image creation failed')),
      type,
      quality,
    ),
  );
}

function waitForImages(element) {
  return Promise.all(
    [...element.querySelectorAll('img')].map((image) => {
      if (image.complete) return Promise.resolve();
      return new Promise((resolve) => {
        image.addEventListener('load', resolve, { once: true });
        image.addEventListener('error', resolve, { once: true });
      });
    }),
  );
}

function waitForImage(image) {
  if (image.complete && image.naturalWidth) return Promise.resolve();
  return new Promise((resolve) => {
    image.addEventListener('load', resolve, { once: true });
    image.addEventListener('error', resolve, { once: true });
  });
}

function dataUrlToBlob(dataUrl, type) {
  const bytes = Uint8Array.from(atob(dataUrl.split(',')[1]), (character) =>
    character.charCodeAt(0),
  );
  return new Blob([bytes], { type });
}

async function dataUrlToCanvas(dataUrl) {
  const image = new Image();
  image.src = dataUrl;
  await waitForImage(image);
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  canvas.getContext('2d').drawImage(image, 0, 0);
  return canvas;
}

function joinBytes(chunks) {
  const output = new Uint8Array(
    chunks.reduce((total, chunk) => total + chunk.length, 0),
  );
  let offset = 0;
  chunks.forEach((chunk) => {
    output.set(chunk, offset);
    offset += chunk.length;
  });
  return output;
}

function canvasToPdfBlob(canvas) {
  const encoder = new TextEncoder();
  const text = (value) => encoder.encode(value);
  const jpeg = Uint8Array.from(
    atob(canvas.toDataURL('image/jpeg', 0.96).split(',')[1]),
    (character) => character.charCodeAt(0),
  );
  const pageWidth = Math.max(1, Math.round((canvas.width / 3) * 0.75));
  const pageHeight = Math.max(1, Math.round((canvas.height / 3) * 0.75));
  const content = text(
    `q\n${pageWidth} 0 0 ${pageHeight} 0 0 cm\n/Im0 Do\nQ\n`,
  );
  const image = joinBytes([
    text(
      `5 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,
    ),
    jpeg,
    text('\nendstream\nendobj\n'),
  ]);
  const objects = [
    text('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'),
    text('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n'),
    text(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /ProcSet [/PDF /ImageC] /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>\nendobj\n`,
    ),
    joinBytes([
      text(`4 0 obj\n<< /Length ${content.length} >>\nstream\n`),
      content,
      text('endstream\nendobj\n'),
    ]),
    image,
  ];
  const header = text('%PDF-1.3\n%GTI\n');
  const chunks = [header];
  const offsets = [0];
  let length = header.length;
  objects.forEach((object) => {
    offsets.push(length);
    chunks.push(object);
    length += object.length;
  });
  chunks.push(
    text(
      `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets
        .slice(1)
        .map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`)
        .join(
          '',
        )}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${length}\n%%EOF`,
    ),
  );
  return new Blob(chunks, { type: 'application/pdf' });
}

export async function downloadCard(format, employeeName) {
  const card = document.getElementById('ecard');
  if (!card) throw new Error('Card preview not found');
  await document.fonts?.ready;
  await waitForImages(card);
  // Snapshot the live preview DOM. Unlike the previous canvas renderer, this
  // preserves the browser's own layout of inline SVGs, filters, waves, and dots
  // without changing any card element before export.
  const { toPng } = await import('html-to-image');
  const png = await toPng(card, { pixelRatio: 3, cacheBust: false });
  const name = employeeName
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const basename = name ? `WELCOME CARD_${name}` : 'WELCOME CARD';
  if (format === 'png')
    return downloadBlob(dataUrlToBlob(png, 'image/png'), `${basename}.png`);
  const canvas = await dataUrlToCanvas(png);
  if (format === 'pdf')
    return downloadBlob(canvasToPdfBlob(canvas), `${basename}.pdf`);
  return downloadBlob(
    await canvasToBlob(canvas, 'image/jpeg', 0.96),
    `${basename}.jpg`,
  );
}
