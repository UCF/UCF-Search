/// <reference path="app.d.ts" />
var searchUCFApp = angular.module('SearchUCFApp', []);

searchUCFApp.config(['$locationProvider', function AppConfig($locationProvider) {
    $locationProvider.html5Mode(true).hashPrefix('!');
}]);

searchUCFApp.service('SearchService', ['$http', '$location', ($http, $location) =>
    new SearchUCF.Services.SearchService($http, $location)]);

searchUCFApp.controller('SearchController', ['$scope', '$location', 'SearchService', ($scope, $location, SearchService) => 
    new SearchUCF.Controllers.SearchController($scope, $location, SearchService)]);
