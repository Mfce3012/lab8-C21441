import { createEpisodeHTML } from "./Episode.js";

export const createSeasonHTML = (episodes, seasonNumber) => {

  const episodesHTML = episodes
    .map(createEpisodeHTML)
    .join("");

  return `
    <article class="season">

      <header class="season-header">
        T${seasonNumber}
      </header>

      ${episodesHTML}

    </article>
  `;
};