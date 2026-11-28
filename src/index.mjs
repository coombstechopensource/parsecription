import express from "express";
import multer from "multer";
import fs from "fs";

import performOCR from "./ocr.mjs";

const app = express();
const upload = multer({ dest: "uploads/" });

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_, response) => {
	const html = fs.readFileSync("./src/form.html");

	response.setHeader("Content-Type", "text/html");
	response.send(html);
});

app.post("/recognise", upload.single("file"), async (request, response) => {	
	response.setHeader("Content-Type", "text/html");

	try {
		const text = await performOCR(request.file.path);
		response.send(`<i>${text}</i>`);
	} catch (ex) {
		response.send(`<b style="color:red;">${ex.message}</b>`);
	}
});

app.listen(3000, () => {
	console.log("Online");
});