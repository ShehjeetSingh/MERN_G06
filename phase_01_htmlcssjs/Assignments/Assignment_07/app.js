// Node.js fs and path modules
// Run with:  node app.js

const fs = require("fs");
const path = require("path");

// path.join builds a path that works on Windows, Mac and Linux
const filePath = path.join(__dirname, "data", "student.txt");

// read the file asynchronously
fs.readFile(filePath, "utf-8", (err, content) => {
  if (err) {
    console.log("Could not read file:", err.message);
    return;
  }

  console.log("----- File Content -----");
  console.log(content.trim());

  console.log("\n----- Path Details -----");
  console.log("Base name  :", path.basename(filePath));
  console.log("Extension  :", path.extname(filePath));
  console.log("Folder     :", path.dirname(filePath));
  console.log("Absolute   :", path.resolve(filePath));

  // also write a short summary file
  const lines = content.trim().split("\n").length;
  const summaryPath = path.join(__dirname, "data", "summary.txt");
  fs.writeFile(summaryPath, `student.txt has ${lines} lines.\n`, err2 => {
    if (err2) return console.log("Write failed:", err2.message);
    console.log("\nSummary written to", path.basename(summaryPath));
  });
});
