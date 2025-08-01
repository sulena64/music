document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search");
  if (searchInput) {
    searchInput.addEventListener("keyup", (e) => {
      const query = e.target.value.toLowerCase();
      const songs = document.querySelectorAll(".song");
      songs.forEach(song => {
        const text = song.textContent.toLowerCase();
        song.style.display = text.includes(query) ? "block" : "none";
      });
    });
  }
});
