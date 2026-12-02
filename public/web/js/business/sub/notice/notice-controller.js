/*
  @description
    : notice settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.notice', 'ngSanitize']);

/* ========================================================================================= */

/*
@description
	: notice module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.notice", ['ngMO.notice.controller', 'ngMO.notice.service']);

angular.module("ngMO.notice.controller", []);
angular.module("ngMO.notice.service", []);

/* ========================================================================================= */

/*
@description
	: notice controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var notice_controller = angular.module('ngMO.notice.controller');

/* notice controller */
var NoticeController = function($scope, $window, $sce, NoticeService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.CONTEXT = CONTEXT; // 컨텍스트 경로로 접근하기 위해 변수 초기화
	
	// 공지사항 목록 조회 함수
	$scope.getNoticeList = function(num) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		$scope.is_loading = true;
		
		var param_obj = {
		    num : num
		};
		
		NoticeService.getNoticeList(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				$scope.notice_total_count = result.noticeTotalCount;
				$scope.notice_list = result.noticeList;
				$scope.notice_paging = result.noticePaging;
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 공지사항 상세정보 조회 함수
	$scope.getNoticeDetail = function(noticeSeq) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		$scope.is_loading = true;
		
		var param_obj = {
		    noticeSeq: noticeSeq
		};
		
		NoticeService.getNoticeDetail(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				$scope.notice_detail = result.noticeDetail;
				$scope.notice_file_list = result.noticeFileList;
				
				// 내용 iframe 생성
                var iframe_el = '<iframe id="the_iframe" onload="calcHeight();" src="' + CONTEXT.HOME + '/sub/notice/noticeDesc.hs?noticeSeq=' + $scope.notice_detail.NOTICE_SEQ + '" width="100%" scrolling="no" frameborder="0"></iframe>';
                $scope.notice_detail.NOTICE_DESC_IFRAME = $sce.trustAsHtml(iframe_el);
				
			} else {
				alert(result.REPL_MSG);
				$window.location.href = CONTEXT.HOME + '/sub/notice/noticeList.hs';
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 첨부파일 클릭 다운로드 FUNCTION
    $scope.downloadFile = function(file) {
        $window.location.href = CONTEXT.HOME + '/common/attachFileDownload.hs?oriFile=' + encodeURIComponent(file.NOTICE_FILE_ORIGIN_NAME) +'&saveFile=' + encodeURIComponent(file.NOTICE_FILE_SAVE_PATH);
    };
	
};

notice_controller.controller('NoticeController', ['$scope', '$window', '$sce', 'NoticeService', NoticeController]);

// print html directive
notice_controller.filter("printStringToHtml", ['$sce', function($sce) {
	return function(text) {
		return $sce.trustAsHtml(text);
	}
}]);