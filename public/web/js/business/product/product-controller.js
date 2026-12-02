/*
  @description
    : product settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.product']);

/* ========================================================================================= */

/*
@description
	: product module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.product", ['ngMO.product.controller', 'ngMO.product.service']);

angular.module("ngMO.product.controller", []);
angular.module("ngMO.product.service", []);

/* ========================================================================================= */

/*
@description
	: product controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var product_controller = angular.module('ngMO.product.controller');

/* product controller */
var ProductController = function($scope, ProductService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	
	// 제품 상세 정보 초기화
	$scope.setProductDetail = function() {
		$scope.sub_menu_list = $scope.result.subMenuList;
		$scope.product_contents = $scope.result.productContents;
	};
};

product_controller.controller('ProductController', ['$scope', 'ProductService', ProductController]);

// Sub Menu Slider
product_controller.directive('slider', function() {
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
product_controller.filter("printStringToHtml", ['$sce', function($sce) {
	return function(text) {
		return $sce.trustAsHtml(text);
	}
}]);