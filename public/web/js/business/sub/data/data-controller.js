/*
  @description
    : data settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.data', 'ngSanitize']);

/* ========================================================================================= */

/*
@description
	: data module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.data", ['ngMO.data.controller', 'ngMO.data.service']);

angular.module("ngMO.data.controller", []);
angular.module("ngMO.data.service", []);

/* ========================================================================================= */

/*
@description
	: data controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var data_controller = angular.module('ngMO.data.controller');

/* data controller */
var DataController = function($scope, $window, $sce, DataService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.CONTEXT = CONTEXT; // 컨텍스트 경로로 접근하기 위해 변수 초기화
	
	// 자료실 목록 조회 함수
	$scope.getDataList = function(num) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		$scope.is_loading = true;
		
		var param_obj = {
		    num : num
		};
		
		DataService.getDataList(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				$scope.data_total_count = result.dataTotalCount;
				$scope.data_list = result.dataList;
				$scope.data_paging = result.dataPaging;
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 자료실 상세정보 조회 함수
	$scope.getDataDetail = function(dataSeq) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		$scope.is_loading = true;
		
		var param_obj = {
		    dataSeq: dataSeq
		};
		
		DataService.getDataDetail(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				$scope.data_detail = result.dataDetail;
				$scope.data_file_list = result.dataFileList;
				
				// 내용 iframe 생성
				var iframe_el = '<iframe id="the_iframe" onload="calcHeight();" src="' + CONTEXT.HOME + '/sub/data/dataDesc.hs?dataSeq=' + $scope.data_detail.DATA_SEQ + '" width="100%" scrolling="no" frameborder="0"></iframe>';
				$scope.data_detail.DATA_DESC_IFRAME = $sce.trustAsHtml(iframe_el);
				
			} else {
				alert(result.REPL_MSG);
				$window.location.href = CONTEXT.HOME + '/sub/data/dataList.hs';
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 첨부파일 클릭 다운로드 FUNCTION
    $scope.downloadFile = function(file) {
        $window.location.href = CONTEXT.HOME + '/common/attachFileDownload.hs?oriFile=' + encodeURIComponent(file.DATA_FILE_ORIGIN_NAME) +'&saveFile=' + encodeURIComponent(file.DATA_FILE_SAVE_PATH);
    };
    
};

data_controller.controller('DataController', ['$scope', '$window', '$sce', 'DataService', DataController]);

// print html directive
data_controller.filter("printStringToHtml", ['$sce', function($sce) {
	return function(text) {
		return $sce.trustAsHtml(text);
	}
}]);