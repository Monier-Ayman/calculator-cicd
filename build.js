
import fs from "node:fs";
import path from "node:path";

const outputFolder = "dist";

fs.rmSync(outputFolder, { recursive: true, force: true });
fs.mkdirSync(outputFolder, { recursive: true });

const files = [
    "index.html",
    "style.css",
    "app.js",
    "calculator.js"
];

files.forEach((file) => {
    if (!fs.existsSync(file)) {
        throw new Error(`File not found: ${file}`);
    }

    fs.copyFileSync(
        file,
        path.join(outputFolder, file)
    );
});

console.log("Build completed successfully!");

