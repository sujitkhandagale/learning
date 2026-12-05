# MongoDB — lesson 23: Geospatial and text query models

A 2dsphere index supports GeoJSON locations on a spherical model; a text index supports the server’s text search behavior. Coordinate order is longitude then latitude. Specialized search models have their own ranking, language, and index restrictions. Atlas Search is a separate capability from a built-in text index and should be configured from its own documentation.

## Source files

- [search.js](search.js)

## Environment and run instructions

Run through mongosh on a compatible practice server.

## Expected result

Both independent queries return Mumbai study library.

## Exercise

Add a distant point and verify the one-kilometer query excludes it.

## Check your approach

Insert a second valid GeoJSON point well outside the distance bound and rerun the near query.

## Watch for this

Text search tokenization and language behavior are not substring matching. Choose the appropriate search system for product requirements.
