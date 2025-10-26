#!usr/bin/env node
// this script is When the images that the you download don't support PDF and turn them into .png

const sharp = require("sharp");
const fs = require("fs");

// The directory you want to fix the extension

const dir = process.argv[2];

const dirLength = fs.readdirSync(__dirname + `/Chapter ${dir}`);

for (let i = 0; i < dirLength.length; i++) {
  const current_file =
    __dirname + `/Chapter ${dir}/${i + 1}.${dirLength[i].split(".").pop()}`;

  sharp(current_file)
    .toFormat("png")
    .toFile(__dirname + `/Chapter ${dir}/${i + 1}.png`);
}

// at the end delete all the image that are not compatible with pdf
