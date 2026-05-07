export const createEpisodeHTML = (episode) => {
  const ratingClass = Math.floor(episode.rating);

  return `
    <div class="episode rating-${ratingClass}">
      ${episode.number}
    </div>
  `;
};