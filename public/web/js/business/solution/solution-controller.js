/*
  @description
    : solution settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.solution']);

/* ========================================================================================= */

/*
@description
	: solution module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.solution", ['ngMO.solution.controller', 'ngMO.solution.service']);

angular.module("ngMO.solution.controller", []);
angular.module("ngMO.solution.service", []);

/* ========================================================================================= */

/*
@description
	: solution controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var solution_controller = angular.module('ngMO.solution.controller');

/* solution controller */
var SolutionController = function($scope, SolutionService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	
	// 솔루션 상세 정보 초기화
	$scope.setSolutionDetail = function() {
		$scope.sub_menu_list = $scope.result.subMenuList;
		$scope.solution_contents = $scope.result.solutionContents;
	};
};

solution_controller.controller('SolutionController', ['$scope', 'SolutionService', SolutionController]);

//Sub Menu Slider
solution_controller.directive('slider', function() {
	return function(scope, el, attrs) {
		const slider = angular.element('.items');
		let isDown = false;
		let startX;
		let scrollLeft;
		
		slider.on('mousedown', function(e) {
		  isDown = true;
		  slider.addClass('active');
		  startX = e.pageX - slider.offsetLeft;
		  scrollLeft = slider.scrollLeft;
		});
		slider.on('mouseleave', function(e) {
		  isDown = false;
		  slider.removeClass('active');
		});
		slider.on('mouseup', function(e) {
		  isDown = false;
		  slider.removeClass('active');
		});
		slider.on('mousemove', function(e) {
		  if(!isDown) return;
		  e.preventDefault();
		  const x = e.pageX - slider.offsetLeft;
		  const walk = (x - startX) * 1; //scroll-fast
		  slider.scrollLeft = scrollLeft - walk;
		});
	};
});

// print html directive
solution_controller.filter("printStringToHtml", ['$sce', function($sce) {
	return function(text) {
		return $sce.trustAsHtml(text);
	}
}]);