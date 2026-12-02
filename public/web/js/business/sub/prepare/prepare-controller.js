/*
  @description
    : prepare(준비중 안내) page settings
    : 별도 로직 없이 공통 모듈(ngMO.common)만으로 부트스트랩한다.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.prepare']);

/*
  [복구] 공통 헤더·푸터는 이미지 경로를 {{CONTEXT.IMG}} 로 참조하므로 페이지 컨트롤러가 $scope.CONTEXT 를 제공해야 한다.
  (누락 시 로고 img 의 src 가 비어 깨져 보임 — 소송검색/분쟁예측 준비중 화면 로고 깨짐 원인)
*/
angular.module('ngMO.prepare', []).controller('PrepareController', ['$scope', function ($scope) {
	$scope.CONTEXT = CONTEXT;
}]);
