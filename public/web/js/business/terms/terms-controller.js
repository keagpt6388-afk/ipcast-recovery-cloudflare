/*
  @description
    : main settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.terms']);

/* ========================================================================================= */

/*
@description
	: main module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.terms", ['ngMO.terms.controller', 'ngMO.terms.service']);

angular.module("ngMO.terms.controller", []);
angular.module("ngMO.terms.service", []);

/* ========================================================================================= */

/*
@description
	: main controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var	terms_controller = angular.module('ngMO.terms.controller');

/* main controller */
var TermsController = function($scope, $window, $interval, $timeout, $filter, TermsService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	
};

terms_controller.controller('TermsController', ['$scope', '$window', '$interval', '$timeout', '$filter', 'TermsService', TermsController]);