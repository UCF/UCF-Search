# UCF-Search
Google Custom Search Engine and single page Angular application for fetching and displaying search results, directory and location information.

## Dependencies
* node v0.10.22+
* gulp v3.9.0+
* Other dependencies installed via `gulp default` command.

## Development Setup
1. Pull down repository using git or by downloading an unzipping.
2. Install node dependencies by browsing to the root directory of the project and running `npm install`.
3. Install typings and compile artifacts by running `gulp default`.
4. During development, have gulp watch for file changes by running `gulp watch`.

## Changelog ##


### 2.0.5 ###
* Enhancement:
    * Added support for a search parameters [Google CSE Documentation](https://developers.google.com/custom-search/docs/element).

### 2.0.4 ###
* Bug Fixes:
    * Replaced `file_get_contents` with a curl based function for retrieving remote resources.

### 2.0.3 ###
* Bug Fixes:
    * Fixed issue where search results were not showing with passed in query params
* Removal:
    * Removed Google Maps API

### 2.0.2 ###
* Bug Fixes:
    * Fixed search query parsing on queries that include encoded ampersands
* Enhancements:
    * Upgraded to latest version of Athena Framework

### 2.0.1 ###
* Bug Fixes:
    * Fixed styling issues on search submit button

### 2.0.0 ###
* Bug Fixes:
    * Updated search to use Google Custom Search instead of the Google API.
