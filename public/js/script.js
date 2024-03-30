document.addEventListener('DOMContentLoaded', () => {
    const artistDropdown = document.getElementById('artists-dropdown');
    const keywordTextbox = document.getElementById('keyword-textbox');
    const searchButton = document.getElementById('search-form');
    const prevButton = document.getElementById('prev-button');
    const nextButton = document.getElementById('next-button');
    const songsPerPageDropdown = document.getElementById('songs-per-page-dropdown');
    const songsTableBody = document.querySelector('#songs-table tbody');
  
    let currentPage = 1;
    let artist ;
    let keyword;
    let limit ;
    // Function to update songs info text
    function updateSongsInfo(n1, n2, n3) {
        const songsInfo = document.getElementById('songs-info');
        songsInfo.textContent = `Songs ${n1} to ${n2} out of ${n3}`;
    }
    
  
    // Function to fetch songs from the server
    function fetchSongs() {
      artist = artistDropdown.value;
      keyword = keywordTextbox.value;
      limit = songsPerPageDropdown.value;
      
  
      fetch(`/songs?artist=${artist}&keyword=${keyword}&limit=${limit}&page=${currentPage}`)
        .then(response => response.json())
        .then(data => {
          // Clear existing table rows
          const { songs, totalSongsCount } = data;
          songsTableBody.innerHTML = '';
  
          // Populate table with songs
          songs.forEach((song, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
              <td>${(currentPage - 1) * limit + index + 1}</td>
              <td>${song.title}</td>
              <td>${song.artist}</td>
            `;
            if (index === 0&&currentPage===1) {
              row.classList.add('highlighted');
              
          }
            songsTableBody.appendChild(row);
          });
      // Calculate indices
      const startIndex = (currentPage - 1) * limit + 1;
      const endIndex = (currentPage - 1) * limit + songs.length;

      // Update songs info
      updateSongsInfo(startIndex, endIndex, totalSongsCount);
        });
    }

    // Function to render songs using the current page from the server
    function renderSongs() {

      fetch(`/songs?artist=${artist}&keyword=${keyword}&limit=${limit}&page=${currentPage}`)
        .then(response => response.json())
        .then(data => {
          // Clear existing table rows
          const { songs, totalSongsCount } = data;
          songsTableBody.innerHTML = '';
  
          // Populate table with songs
          songs.forEach((song, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
              <td>${(currentPage - 1) * limit + index + 1}</td>
              <td>${song.title}</td>
              <td>${song.artist}</td>
            `;
            if (index === 0&&currentPage===1) {
              row.classList.add('highlighted');
              
          }
            songsTableBody.appendChild(row);
          });
      // Calculate indices
      const startIndex = (currentPage - 1) * limit + 1;
      const endIndex = (currentPage - 1) * limit + songs.length;

      // Update songs info
      updateSongsInfo(startIndex, endIndex, totalSongsCount);
        });
    }
  
    // Event listener for search form submission
    searchButton.addEventListener('submit', event => {
      event.preventDefault();
      currentPage = 1;
      fetchSongs();
    });
  
    // Event listener for previous button click
    prevButton.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        renderSongs();
      }
    });
  
    // Event listener for next button click
    nextButton.addEventListener('click', () => {
      currentPage++;
      renderSongs();
    });
  
    // Fetch artists for dropdown on page load
    fetch('/artists')
      .then(response => response.json())
      .then(artists => {
        // Populate artists dropdown
        artists.forEach(artist => {
          const option = document.createElement('option');
          option.textContent = artist.artist;
          artistDropdown.appendChild(option);
        });
      });
  
    fetchSongs();
  });