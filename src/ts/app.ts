/// <reference path="app.d.ts" />
angular.module('SearchUCFApp', ['ngMap']);

// Sevices
angular.module('SearchUCFApp').service('SearchService', SearchUCF.Services.SearchService);

// Controllers
angular.module('SearchUCFApp').controller('MainController', SearchUCF.Controllers.MainController);
angular.module('SearchUCFApp').controller('GoogleController', SearchUCF.Controllers.GoogleController);
angular.module('SearchUCFApp').controller('DirectoryController', SearchUCF.Controllers.DirectoryController);
angular.module('SearchUCFApp').controller('LocationController', SearchUCF.Controllers.LocationController);

// Directives
angular.module('SearchUCFApp').directive('searchForm', SearchUCF.Directives.SearchFormDirective);
angular.module('SearchUCFApp').directive('featuredResults', SearchUCF.Directives.FeaturedResultsDirective);
angular.module('SearchUCFApp').directive('searchResults', SearchUCF.Directives.SearchResultsDirective);
angular.module('SearchUCFApp').directive('directoryResults', SearchUCF.Directives.DirectoryResultsDirective);
angular.module('SearchUCFApp').directive('locationResults', SearchUCF.Directives.LocationResultsDirective);

angular.module('SearchUCFApp').directive('loading', SearchUCF.Directives.LoadingDirective);
angular.module('SearchUCFApp').directive('noResults', SearchUCF.Directives.NoResultsDirective);
angular.module('SearchUCFApp').directive('moreResults', SearchUCF.Directives.MoreResultsDirective);
angular.module('SearchUCFApp').directive('pagination', SearchUCF.Directives.PaginationDirective);

// Filters
angular.module('SearchUCFApp').filter('formatLocation', SearchUCF.Filters.formatLocation);
angular.module('SearchUCFApp').filter('removeDashes', SearchUCF.Filters.removeDashes);
angular.module('SearchUCFApp').filter('googleMapDirections', SearchUCF.Filters.googleMapDirections);
angular.module('SearchUCFApp').filter('numToAlpha', SearchUCF.Filters.numToAlpha);

// Load Google search from hash tag
var searchCallback = function() {
    if (document.readyState == 'complete') {
        if(window.location.hash) {
            var hashString = window.location.hash.replace('#?q=', '');
            google.search.cse.element.getElement('two-column').execute(hashString);
        }
    } else {
        return google.setOnLoadCallback(searchCallback, true);
    }
};

window.__gcse = {
    callback: searchCallback
};

// Init Google Custom Search
(function() {
    var cx = '009331416013567697279:cepteg1vnaa';
    var gcse = document.createElement('script');
    gcse.type = 'text/javascript';
    gcse.async = true;
    gcse.src = 'https://cse.google.com/cse.js?cx=' + cx;
    var s = document.getElementsByTagName('script')[0];
    s.parentNode.insertBefore(gcse, s);
})();

(function() {
    var $searchContainer;

    function setWindowHash() {
        window.location.hash = '?q=' + $searchContainer.find('input.gsc-input').val();
    }

    function setupEventHandlers() {
        // Search input handler
        $searchContainer.on('keyup', 'input.gsc-input', function(e) {
            // if enter key pressed
            if(e.keyCode == 13 || e.which == 13) {
                setWindowHash();
            }
        });
        // Search button click handler
        $searchContainer.on('click', '.gsc-search-button', function() {
            setWindowHash();
        });
        // TODO: Autocomplete click handler
        $('document').on('click', '.gsc-completion-container span', function() {
            console.log('autocomplete');
        });
        // Clear search click handler
        $searchContainer.on('click', '.gsst_a', function() {
            $searchContainer.find('input.gsc-input').val('');
            setWindowHash();
        });
    }

    function util() {
        if ( ! SearchUCF.Utils.corsSupported() ) {
            SearchUCF.Config.PROXY = true;
        }

        $('#ucfhb a[href="#"]').on('click', function(e) {
            e.preventDefault();
        });
    }

    function searchInit() {
        $searchContainer = $('.search-container');
        setupEventHandlers();
        util();
    }

    $(searchInit);
})();
