import { createWorker } from "tesseract.js";

export default async function performOCR(path) {
	const worker = await createWorker("eng");
	const ret = await worker.recognize(path);

	const text = ret.data.text;
	await worker.terminate();

	return text;
}