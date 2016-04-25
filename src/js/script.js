var SEARCH_RESULTS_URL = 'http://wwwdev.smca.ucf.edu/search-service/',
    searchUCFApp = angular.module('searchUCFApp', []);

// Search Results Factory
function SearchResultsFactory($http, $location) {
    return {
        getSearchResults: function (searchQuery) {
            return $http.post(SEARCH_RESULTS_URL + '?' + searchQuery);
        }
    };
}
SearchResultsFactory.$inject = ['$http', '$location'];
searchUCFApp.factory('SearchResultsFactory', SearchResultsFactory);

function resetQuery(searchResultsCtrl) {
    searchResultsCtrl.resultsFound = '';
    searchResultsCtrl.searchResults = {};
    searchResultsCtrl.searchStatus = "Loading search data";
    searchResultsCtrl.featuredResults = {};
    searchResultsCtrl.peopleResults = {};
    searchResultsCtrl.peopleStatus = "Loading people data";
    searchResultsCtrl.locationResults = {};
    searchResultsCtrl.locationStatus = "Loading location data";
    searchResultsCtrl.searchError = false;
    searchResultsCtrl.peopleError = false;
    searchResultsCtrl.locationError = false;
}

// Search Results Controller
function SearchResultsCtrl($location, $scope, $filter, SearchResultsFactory) {
    var searchResultsCtrl = this,
        path = $location.path();

    searchResultsCtrl.searchQuery = '';
    resetQuery(searchResultsCtrl);

    function getSearchResults(query) {
        resetQuery(searchResultsCtrl);

        if (query) {
            SearchResultsFactory.getSearchResults(query)
                .success(handleSearchResultsSuccess)
                .error(handleSearchResultsError);
            SearchResultsFactory.getSearchResults(query + "&type=people")
                .success(handlePeopleSearchResultsSuccess)
                .error(handlePeopleSearchResultsError);
            SearchResultsFactory.getSearchResults(query + "&type=locations")
                .success(handleLocationSearchResultsSuccess)
                .error(handleLocationSearchResultsError);
        } else if (searchResultsCtrl.searchQuery.length > 2) {
            SearchResultsFactory.getSearchResults('query=' + searchResultsCtrl.searchQuery)
                .success(handleSearchResultsSuccess)
                .error(handleSearchResultsError);
            SearchResultsFactory.getSearchResults(query + "&type=people")
                .success(handlePeopleSearchResultsSuccess)
                .error(handlePeopleSearchResultsError);
            SearchResultsFactory.getSearchResults(query + "&type=locations")
                .success(handleLocationSearchResultsSuccess)
                .error(handleLocationSearchResultsError);
        }
    }

    // Update search results on hash change
    $scope.$watch('searchResultsCtrl.searchQuery', function (newValue, oldValue) {
        if (searchResultsCtrl.searchQuery) {
            $location.path('query=' + searchResultsCtrl.searchQuery);
        }
        if (newValue !== oldValue) {
            getSearchResults('query=' + searchResultsCtrl.searchQuery);
        }
    });

    // Load search results if query string exists on page load
    if (path) {
        searchResultsCtrl.searchQuery = QueryString.query;
        getSearchResults(path.replace('/', ''));
    }

    // Display suggest search
    searchResultsCtrl.suggestedSearch = function (suggestion) {
        searchResultsCtrl.searchQuery = suggestion;
        getSearchResults();
    };

    function getResultCount(searchResultsCtrl) {
        var preface = $filter('number')(searchResultsCtrl.searchQueries.request[0].count) + " of ",
            result = "results";
        if (searchResultsCtrl.searchQueries.request[0].totalResults === 1) {
            result = "result";
            preface = "";
        }
        return preface + $filter('number')(searchResultsCtrl.searchQueries.request[0].totalResults) + " " + result + " for ";
    }

    // handle all ucf search results
    function handleSearchResultsSuccess(data, status) {
        console.log('search: ');
        console.log(data);
        var resultPromos = data.promotions;

        if (!resultPromos) {
            searchResultsCtrl.featuredResults = [];
        } else if (resultPromos.length) {
            searchResultsCtrl.featuredResults = resultPromos;
        }

        if (data.error) {
            searchResultsCtrl.searchError = true;
        } else if (data) {
            searchResultsCtrl.searchError = false;
            searchResultsCtrl.results = data.items;
            searchResultsCtrl.spelling = data.spelling;

            if (searchResultsCtrl.results) {
                searchResultsCtrl.searchStatus = '';
            } else {
                searchResultsCtrl.searchStatus = 'No search results found for <strong>&ldquo;' + searchResultsCtrl.searchQuery + '&rdquo;</strong>';
            }

            // Pagination
            searchResultsCtrl.searchQueries = data.queries;

            // Display the result count
            searchResultsCtrl.resultsFound = getResultCount(searchResultsCtrl);
        } else {
            searchResultsCtrl.searchError = true;
        }
    }

    function handleSearchResultsError() {
        searchResultsCtrl.searchError = true;
    }

    // handle people search results
    function handlePeopleSearchResultsSuccess(data, status) {
        console.log('people: ');
        console.log(data);
        if (data) {
            if (data.error && data.error !== null) {
                searchResultsCtrl.peopleError = true;
            } else {
                searchResultsCtrl.peopleError = false;
                searchResultsCtrl.peopleResults = data;
                if (searchResultsCtrl.peopleResults.results === null) {
                    searchResultsCtrl.peopleStatus = 'No people found for <strong>&ldquo;' + searchResultsCtrl.searchQuery + '&rdquo;</strong>';
                } else {
                    searchResultsCtrl.peopleStatus = '';
                }
            }
        } else {
            searchResultsCtrl.peopleError = true;
        }
    }

    function handlePeopleSearchResultsError() {
        searchResultsCtrl.peopleError = true;
    }

    // handle location search results
    function handleLocationSearchResultsSuccess(data, status) {
        console.log('location: ');
        console.log(data);
        var resultsData = data.results.locations;
        if (data.error) {
            searchResultsCtrl.locationError = true;
        } else if (resultsData) {
            searchResultsCtrl.locationError = false;
            searchResultsCtrl.locationResults = resultsData;
            if (resultsData.length > 0) {
                searchResultsCtrl.locationStatus = '';
            } else {
                searchResultsCtrl.locationStatus = 'No locations found for <strong>&ldquo;' + searchResultsCtrl.searchQuery + '&rdquo;</strong>';
            }
        } else {
            searchResultsCtrl.locationError = true;
        }
    }

    function handleLocationSearchResultsError() {
        searchResultsCtrl.locationError = true;
    }

    // pagination click handler
    searchResultsCtrl.paginationClickHandler = function ($event) {
        $event.preventDefault();
        var dataStart = $($event.target).attr('data-start');
        SearchResultsFactory.getSearchResults("query=" + searchResultsCtrl.searchQuery + "&startIndex=" + dataStart).success(handleSearchResultsSuccess);
        $("html, body").animate({ scrollTop: $('#search-results').offset().top - 10 }, 500);
    };

}
SearchResultsCtrl.$inject = ['$location', '$scope', '$filter', 'SearchResultsFactory'];
searchUCFApp.controller('SearchResultsCtrl', SearchResultsCtrl);

// Filters
function replaceAllFilter() {
    return function (input, needle) {
        return input.replace(new RegExp(needle, "g"), '');
    };
}
searchUCFApp.filter('replaceAll', replaceAllFilter);

function outputHTML($sce) {
    return function (val) {
        return $sce.trustAsHtml(val);
    };
}
searchUCFApp.filter('outputHTML', outputHTML);

var QueryString = function () {
    // This function is anonymous, is executed immediately and
    // the return value is assigned to QueryString!
    var query_string = {},
        query = window.location.hash.substring(2),
        vars = query.split("&");
    for (var i = 0; i < vars.length; i++) {
        var pair = vars[i].split("=");
        // If first entry with this name
        if (typeof query_string[pair[0]] === "undefined") {
            query_string[pair[0]] = decodeURIComponent(pair[1]);
            // If second entry with this name
        } else if (typeof query_string[pair[0]] === "string") {
            var arr = [query_string[pair[0]], decodeURIComponent(pair[1])];
            query_string[pair[0]] = arr;
            // If third or later entry with this name
        } else {
            query_string[pair[0]].push(decodeURIComponent(pair[1]));
        }
    }
    return query_string;
} ();
