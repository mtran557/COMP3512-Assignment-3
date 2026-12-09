const fs = require('fs');
const path = require('path');
const express = require('express');

//Paintings Data
const paintingFile = 'paintings-nested.json';
const paintingPath = path.join(__dirname, 'data', paintingFile);

const paintingData = fs.readFileSync(paintingPath, 'utf8');

const painting = JSON.parse(paintingData);

//Artists Data
const artistsFile = 'artists.json';
const artistsPath = path.join(__dirname, 'data', artistsFile);

const artistsData = fs.readFileSync(artistsPath, 'utf8');

const artists = JSON.parse(artistsData);

//Galleries Data
const galleriesFile = 'galleries.json';
const galleriesPath = path.join(__dirname, 'data', galleriesFile);

const galleriesData = fs.readFileSync(galleriesPath, 'utf8');

const galleries = JSON.parse(galleriesData);

//Creating the express app 
const app = express();

//This should get all of the paintings
app.get('/api/paintings', (req, resp) => {
    resp.json(painting);
});

//This should return any paintings that match a specific painting id number
app.get('/api/painting/:id', (req, resp) => {
    const idFind = req.params.id;

    const matches = 
        painting.filter(painting => 
            painting.paintingID == idFind
        );

    resp.json(matches);
});

app.get('/api/painting/gallery/:id', (req, resp) => {
    const galleryIDFind = req.params.id;

    const matches = 
        painting.filter(painting =>
            painting.gallery.galleryID == galleryIDFind
        );

    resp.json(matches);
});

// This should return the lists of paintings based on the artist id 
app.get('/api/painting/artist/:id', (req, resp) => {
    const artistIDFind = req.params.id;

    const matches = 
        painting.filter(painting => 
            painting.artist.artistID == artistIDFind
        );
    
    resp.json(matches);

});

//This should return paintings that are within the specific year ranges
app.get('/api/painting/year/:min/:max', (req, resp) => {
    const findMin = req.params.min;
    const findMax = req.params.max;

    const matches = 
        painting.filter(painting => 
            painting.yearOfWork >= findMin &&
            painting.yearOfWork <= findMax
        );
    
    resp.json(matches);

});

let port = 8080;

app.listen(port, () => {
    console.log("Server running at port= " + port);
});
