/*
  @description
    : intro settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.intro']);

/* ========================================================================================= */

/*
@description
	: intro module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.intro", ['ngMO.intro.controller', 'ngMO.intro.service']);

angular.module("ngMO.intro.controller", []);
angular.module("ngMO.intro.service", []);

/* ========================================================================================= */

/*
@description
	: intro controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var intro_controller = angular.module('ngMO.intro.controller');

/* intro controller */
var IntroController = function($scope, IntroService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.CONTEXT = CONTEXT; // 컨텍스트 경로로 접근하기 위해 변수 초기화
	
};

intro_controller.controller('IntroController', ['$scope', 'IntroService', IntroController]);