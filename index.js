#!usr/bin/env node

const axios = require("axios");
const cheerio = require("cheerio");
const fs = require("fs/promises");

// https://www.onma.top/manga/blue_lock

// Get arguments from the user
let start_page = Number(process.argv[2]);
let end_page = Number(process.argv[3]);
const plan_url = String(process.argv[4]);

let img_links = [];

// Fetch All manga img Url's
const fetchUrl = async () => {
  try {
    const url = plan_url + `/${start_page}/1`;

    const req = await axios.get(url);
    const $ = cheerio.load(req.data);

    $("img.img-responsive").each((_i, e) => {
      const link = $(e).attr("data-src");

      img_links.push(link);
    });
  } catch (e) {
    console.log(e);
  }
};

// Download one Manga Image
const download = async (index) => {
  try {
    const response = await axios({
      url: img_links[index],
      responseType: "arraybuffer",
    });

    fs.writeFile(
      `Chapter ${start_page}/${index + 1}.${img_links[index]
        .split("/")
        .pop()
        .split(".")
        .pop()}`,
      response.data
    );
  } catch (e) {
    console.log(e);
  }
};

// Download all Manga Images in one Chapter

const get_images = async () => {
  fs.mkdir(__dirname + `/Chapter ${start_page}`);
  await fetchUrl();

  for (let i = 0; i < img_links.length; i++) {
    await download(i);
    console.log(`Chapter ${start_page} : (${i + 1}/${img_links.length})`);
  }

  img_links = [];
};

const getAllChapters = async () => {
  while (start_page <= end_page) {
    await get_images();
    start_page += 1;
  }
};

getAllChapters();
