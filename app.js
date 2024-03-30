// Mo Wu mow225

const express = require("express");
const path = require("path");
const sqlite3 = require('better-sqlite3');

const app = express();
const db = sqlite3('top40.db'); // Create a new SQLite database instance

app.use(express.static(path.resolve(__dirname, "public")));

// Route to retrieve unique artist names
app.get("/artists", (req, res) => {
  const query = db.prepare("SELECT DISTINCT artist FROM songlist ORDER BY artist");
  const artists = query.all();
  res.json(artists);
});

// Route to retrieve songs based on artist and/or keyword
app.get("/songs", (req, res) => {
  const artist = req.query.artist;
  const keyword = req.query.keyword;
  const limit = req.query.limit || 10; // Default limit to 10 songs per page
  const page = req.query.page || 1; // Default to first page

  let queryStr = "SELECT COUNT(*) as totalCount FROM songlist"; // Query to get total count
  let params = [];

  if ((artist&&artist!="none") || keyword) {
    queryStr += " WHERE";
    if (artist&&artist!="none") {
      queryStr += " artist = ?";
      params.push(artist);
    }

    if (artist && keyword&&artist!="none") queryStr += " AND";
    if (keyword) {
      queryStr += " title LIKE ?";
      params.push(`%${keyword}%`);
    }
  }
  

  const totalCountQuery = db.prepare(queryStr);
  const totalCountRow = totalCountQuery.get(params);
  const totalCount = totalCountRow.totalCount;

  queryStr = "SELECT * FROM songlist";
  

  if ((artist&&artist!="none") || keyword) {
    queryStr += " WHERE";
    if (artist&&artist!="none") {
      queryStr += " artist = ?";

    }
    if (artist && keyword&&artist!="none") queryStr += " AND";
    if (keyword) {
      queryStr += " title LIKE ?";

    }
  }

  queryStr += ` LIMIT ${limit} OFFSET ${(page - 1) * limit}`;

  const query = db.prepare(queryStr);
  const songs = query.all(params);
  res.json({ songs: songs, totalSongsCount: totalCount });
});

app.listen(3000, () => console.log("Starting up Top 40 Search"));