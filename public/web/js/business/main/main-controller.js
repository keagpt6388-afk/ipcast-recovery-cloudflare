/*
  @description
    : main settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.main']);

/* ========================================================================================= */

/*
@description
	: main module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.main", ['ngMO.main.controller', 'ngMO.main.service']);

angular.module("ngMO.main.controller", []);
angular.module("ngMO.main.service", []);

/* ========================================================================================= */

/*
@description
	: main controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var main_controller = angular.module('ngMO.main.controller');

/* main controller */
var MainController = function($scope, $window, MainService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.CONTEXT = CONTEXT; // 컨텍스트 경로로 접근하기 위해 변수 초기화
	
	$scope.initMainPage = function() {

	    // 공지사항 목록
	    $scope.notice_list = $scope.result.noticeList;
	    
	    // 자료실 목록
	    $scope.data_list = $scope.result.dataList;
		
	};
	
	$scope.goNoticeDetail = function(notice) {
	    $window.location.href = CONTEXT.HOME + '/sub/notice/noticeDetail.hs?noticeSeq=' + notice.NOTICE_SEQ;
	};
	
	$scope.goDataDetail = function(data) {
	    $window.location.href = CONTEXT.HOME + '/sub/data/dataDetail.hs?dataSeq=' + data.DATA_SEQ;
	};
	
	
};

main_controller.controller('MainController', ['$scope', '$window', 'MainService', MainController]);