const fs = require("fs");
const path = require("path");
const filesDir = "./files";

fs.readdir(filesDir, (err, files) => {
  if (err) {
    console.log("No numbers for calculating");
    return;
  }

  if (!files || files.length === 0) {
    console.log("No numbers for calculating");
    return;
  }

  const allowedExts = new Set([".txt", ".csv", ".json", ".xml"]);
  const toRead = files.filter((f) => allowedExts.has(path.extname(f)));

  if (toRead.length === 0) {
    console.log("No numbers for calculating");
    return;
  }

  let pending = toRead.length;
  let total = 0;
  let found = false;

  toRead.forEach((file) => {
    const filePath = path.join(filesDir, file);
    fs.readFile(filePath, "utf8", (err, data) => {
      if (!err && data) {
        const matches = data.match(/\d+/g);
        if (matches) {
          matches.forEach((m) => {
            total += Number(m);
            found = true;
          });
        }
      }

      pending -= 1;
      if (pending === 0) {
        if (found) {
          console.log(`The sum of the numbers in the files: ${total}`);
        } else {
          console.log("No numbers for calculating");
        }
      }
    });
  });
});
