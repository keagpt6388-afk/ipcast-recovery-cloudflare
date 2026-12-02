/*
  @description
    : fee settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.fee']);

/* ========================================================================================= */

/*
@description
	: fee module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.fee", ['ngMO.fee.controller', 'ngMO.fee.service']);

angular.module("ngMO.fee.controller", []);
angular.module("ngMO.fee.service", []);

/* ========================================================================================= */

/*
@description
	: fee controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var fee_controller = angular.module('ngMO.fee.controller');

/* fee controller */
var FeeController = function($scope, $window, $interval, $timeout, FeeService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	
};

fee_controller.controller('FeeController', ['$scope', 'FeeService', FeeController]);