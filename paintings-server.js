const fs = require('fs');
const path = require('path');
const express = require('express');

//Paintings Data
const paintingFile = 'paintings-nested.json'; //Setting the paintingFile variable to the paintings json file
const paintingPath = path.join(__dirname, 'data', paintingFile);

const paintingData = fs.readFileSync(paintingPath, 'utf8');

const painting = JSON.parse(paintingData);

//Artists Data
const artistsFile = 'artists.json'; //Setting the artistsFile variable to the artists json file
const artistsPath = path.join(__dirname, 'data', artistsFile);

const artistsData = fs.readFileSync(artistsPath, 'utf8');

const artists = JSON.parse(artistsData);

//Galleries Data
const galleriesFile = 'galleries.json'; //Setting the galleriesFile variable to the galleries json file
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
            painting.paintingID == idFind //Filtering the painting by looking at the paintingID field within the painting file
        );

    if(matches.length > 0) {
        resp.json(matches);

    }
    else {
        resp.json({
            message: "No matching paintings found" //message that plays when no matches are found
        })
    }
});

app.get('/api/painting/gallery/:id', (req, resp) => {
    const galleryIDFind = req.params.id;

    const matches = 
        painting.filter(painting =>
            painting.gallery.galleryID == galleryIDFind //Similar to paintingID but filter by galleryID
        );
    
    if(matches.length > 0) {
        resp.json(matches);

    }
    else {
        resp.json({
            message: "No matching paintings found" //message that plays when no matches are found
        })
    }
});

// This should return the lists of paintings based on the artist id 
app.get('/api/painting/artist/:id', (req, resp) => {
    const artistIDFind = req.params.id;

    const matches = 
        painting.filter(painting => 
            painting.artist.artistID == artistIDFind //Similar to paintingID and galleryID but by artistID
        );
    
    if(matches.length > 0) {
        resp.json(matches);

    }
        else {
        resp.json({
            message: "No matching paintings found"
        })
    }
});

//This should return paintings that are within the specific year ranges
app.get('/api/painting/year/:min/:max', (req, resp) => {
    const findMin = req.params.min;
    const findMax = req.params.max;

    const matches = 
        painting.filter(painting => 
            painting.yearOfWork >= findMin && //Filter out paintings by finding paintings that are within min and max ranges
            painting.yearOfWork <= findMax
        );
    
    if(matches.length > 0) {
        resp.json(matches);

    }
    else {
        resp.json({
            message: "No matching paintings found"
        })
    }

});

//This should return the list of paintings based on the text on the title 
app.get('/api/painting/title/:text', (req, resp) => {
    const findTitleText = req.params.text;

    const matches = 
        painting.filter(painting => 
            painting.title.toLowerCase().includes(findTitleText) //Filter paintings by text and ensuring it's case insensitive
        );
    
    if(matches.length > 0) {
        resp.json(matches);

    }
    else {
        resp.json({
            message: "No matching paintings found"
        })
    }

});

//This should return the list of all artists in artists json file
app.get('/api/artists', (req, resp) => {
    resp.json(artists);

});

//This should return the list of artists based on the country
app.get('/api/artists/:country/', (req, resp) => {
    const findCountry = req.params.country.toLowerCase();

    const matches = 
        artists.filter(artist => 
            artist.Nationality.toLowerCase() == findCountry //Filter out by searching for the artists nationality and setting it as the country parameter
        );
    
    if(matches.length > 0) {
        resp.json(matches);

    }
    else {
        resp.json({
            message: "No matching artists found"
        })
    }

});

//This should return artists that are within the specific birth year ranges and country
app.get('/api/artists/year/:min/:max/:country', (req, resp) => {
    const findMin = req.params.min;
    const findMax = req.params.max;
    const findCountry = req.params.country.toLowerCase();

    const matches = 
        artists.filter(artist => 
            artist.Nationality.toLowerCase() == findCountry && //Filters artist based on the nationality
            parseInt(artist.YearOfBirth) >= findMin && //And within a range of birth years from the YearOfBirth parameter while
            parseInt(artist.YearOfBirth) <= findMax && //Value within YearOfBirth is string value so to set range, convert to int type
            artist.Nationality.toLowerCase() == findCountry

        );
    
    if(matches.length > 0) {
        resp.json(matches);

    }
    else {
        resp.json({
            message: "No matching artists found"
        })
    }

});

//This should return the list of all of the galleries in the galleries json file
app.get('/api/galleries', (req, resp) => {
    resp.json(galleries);

});

//This should return the list of galleries based on the gallery's country
app.get('/api/galleries/:country/', (req, resp) => {
    const findCountry = req.params.country.toLowerCase();

    const matches = 
        galleries.filter(gallery => 
            gallery.GalleryCountry.toLowerCase() == findCountry //Filtering out the list of galleries from the GalleryCountry and ensuring case insensitivity
        );
    
    if(matches.length > 0) {
        resp.json(matches);

    }
    else {
        resp.json({
            message: "No matching galleries found"
        })
    }

});

let port = 8080;

app.listen(port, () => {
    console.log("Server running at port= " + port);
});
