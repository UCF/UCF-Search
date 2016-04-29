/// <reference path="app.d.ts" />
angular.module('SearchUCFApp', []);

// Sevices
angular.module('SearchUCFApp').service('SearchService', SearchUCF.Services.SearchService);

// Controllers
angular.module('SearchUCFApp').controller('SearchController', SearchUCF.Controllers.SearchController);

// Directives
angular.module('SearchUCFApp').directive('loading', SearchUCF.Directives.LoadingDirective);
angular.module('SearchUCFApp').directive('noResults', SearchUCF.Directives.NoResultsDirective);
angular.module('SearchUCFApp').directive('moreResults', SearchUCF.Directives.MoreResultsDirective);

// Filters
angular.module('SearchUCFApp').filter('asHtml', SearchUCF.Filters.asHtml);
angular.module('SearchUCFApp').filter('removeDashes', SearchUCF.Filters.removeDashes);
