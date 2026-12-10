# COMP3512-Assignment-3

## Overview
This repository contains an API that is built using Node.js and Express. The API provides access to a data list of artists, galleries and paintings. These data files are stored within JSON files.


![Node.js](https://img.shields.io/badge/Node.js-22.x-green)
![Express](https://img.shields.io/badge/Express-5.x-blue)
![Render](https://img.shields.io/badge/Hosted%20on-Render-orange)


## API Endpoints

 API | Description 
| --- | --- |
| `/api/paintings` | Returns JSON for all pairings|
| `/api/painting/id` | Returns JSON for the single painting whose id matches the provided id|
| `/api/painting/gallery/id` | Returns JSON for the paintings whose gallery id matches the provided gallery id|
| `/api/painting/artist/id` | Returns JSON for the paintings whose artist id matches the provided artist id|
| `/api/painting/year/min/max` | Returns all paintings whose yearOfWork field is between the two supplied values|
| `/api/painting/title/text` | Returns JSON for the paintings whose title contains (somewhere) the provided text. This search should be case insensitive|
| `/api/artists` | Returns JSON for all artists|
| `/api/artists/country` | Returns JSON for all artists from the specified country. This should be case insensitive|
| `/api/artists/year/min/max/country` | Returns JSON for all artists from the specified country whose years are between the two provided years. This should be case insensitive|
| `/api/galleries` | Returns JSON for all galleries|
| `/api/galleries/countries` | Returns JSON for all galleries from the specified country. This should be case insensitive|

## Error Handling

Error handling is done through a JSON message whenever there are no matching records.

## Project Files

| File | Description |
|------|-------------|
|`paintings-server.js` | Main Express server and routing |
|`artists.json` | Artists dataset |
|`galleries.json` | Galleries dataset |
|`paintings-nested.json` | Paintings dataset |

## Test Links
https://comp3512-assignment-3-lg5z.onrender.com/api/paintings
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/433
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/sdfds
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/43374534856
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/gallery/7
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/gallery/43374534856
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/artist/106
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/artist/43374534856
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/year/1850/1900
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/year/1900/1850
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/year/2200/2400
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/title/self
https://comp3512-assignment-3-lg5z.onrender.com/api/painting/title/dfjkghdfkgh
https://comp3512-assignment-3-lg5z.onrender.com/api/artists
https://comp3512-assignment-3-lg5z.onrender.com/api/artists/Netherlands
https://comp3512-assignment-3-lg5z.onrender.com/api/artists/sdfjjsdf
https://comp3512-assignment-3-lg5z.onrender.com/api/artists/year/France/1800/1900
https://comp3512-assignment-3-lg5z.onrender.com/api/artists/year/dsfdskj/1800/1900
https://comp3512-assignment-3-lg5z.onrender.com/api/artists/year/France/1900/1700
https://comp3512-assignment-3-lg5z.onrender.com/api/galleries
https://comp3512-assignment-3-lg5z.onrender.com/api/galleries/france
https://comp3512-assignment-3-lg5z.onrender.com/api/galleries/kcvhvxchbkcj

