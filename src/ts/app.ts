/// <reference path="app.d.ts" />
angular.module('SearchUCFApp', []);
angular.module('SearchUCFApp').service('SearchService', SearchUCF.Services.SearchService);
angular.module('SearchUCFApp').controller('SearchController', SearchUCF.Controllers.SearchController);
angular.module('SearchUCFApp').directive('loading', SearchUCF.Directives.LoadingDirective);
angular.module('SearchUCFApp').directive('noResults', SearchUCF.Directives.NoResultsDirective);
angular.module('SearchUCFApp').directive('moreResults', SearchUCF.Directives.MoreResultsDirective);
angular.module('SearchUCFApp').filter('asHtml', SearchUCF.Filters.asHtml);
