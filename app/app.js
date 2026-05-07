import { getShowData, getEpisodeList } from "../src/tvmaze.js";

import { createHeaderHTML } from "../components/Header.js";
import { createSeasonHTML } from "../components/Season.js";

const ID = "2993";

const $header = document.querySelector("header");
const $episodes = document.querySelector(".episodes");

const show = await getShowData(ID);
const seasons = await getEpisodeList(ID);

$header.innerHTML = createHeaderHTML(show);

const seasonsHTML = Object.values(seasons)
  .map((season, index) =>
    createSeasonHTML(season, index + 1)
  )
  .join("");

$episodes.innerHTML = seasonsHTML;