/*
@description
	: standard service
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO.standard.service')
.service('StandardService', ['$http', '$q', function($http, $q) {
	
	// service 지역 변수
	var service_name = 'StandardService';
	
	// 표준기술 페이지 콘텐츠 조회 Service 함수
	this.getStandard = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/sub/standard/getStandard.hs',
			data : $.param(paramObj), // 직렬화 필수
			headers : { // ajax 해더 명시 필수
				'Content-Type' : 'application/x-www-form-urlencoded; charset=UTF-8',
				'X-Requested-With' : 'XMLHttpRequest'
			}
		}).then(function successCallback(response) {
			var data = response.data;
			deferred.resolve(data);
		}, function errorCallback(response) {
			var data = response.data;
			deferred.reject(data);
		});

		return deferred.promise;
	}
	
	// 기술 하위 카테고리 목록 조회 Service 함수
	this.getSubCategoryList = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/common/getSubCategoryList.hs',
			data : $.param(paramObj), // 직렬화 필수
			headers : { // ajax 해더 명시 필수
				'Content-Type' : 'application/x-www-form-urlencoded; charset=UTF-8',
				'X-Requested-With' : 'XMLHttpRequest'
			}
		}).then(function successCallback(response) {
			var data = response.data;
			deferred.resolve(data);
		}, function errorCallback(response) {
			var data = response.data;
			deferred.reject(data);
		});

		return deferred.promise;
	}
	
	// serviceCall 함수
	this.serviceCall = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + paramObj.serviceUrl,
			data : $.param(paramObj), // 직렬화 필수
			headers : { // ajax 해더 명시 필수
				'Content-Type' : 'application/x-www-form-urlencoded; charset=UTF-8',
				'X-Requested-With' : 'XMLHttpRequest'
			}
		}).then(function successCallback(response) {
			var data = response.data;
			deferred.resolve(data);
		}, function errorCallback(response) {
			var data = response.data;
			deferred.reject(data);
		});
		
		return deferred.promise;
	};

	// [ETSI] 응답 본문 JSON 파싱 (실패 시 data=null, parseError=true)
	function parseEtsiBody(ok, response) {
		var data = null, parse_error = false;
		if (typeof response.data === 'string' && response.data.length > 0) {
			try { data = JSON.parse(response.data); } catch (e) { parse_error = true; }
		}
		return { ok : ok, status : response.status, data : data, parseError : parse_error };
	}
	
	// [ETSI] 실데이터 패널 조회 (GET, 읽기 전용). 성공/실패 모두 resolve 하여 {ok, status, data} 로 돌려준다.
	// (HTTP 400/403/503 본문도 JSON 이므로 data 에 담는다. 네트워크 오류는 status 가 0 이하)
	this.getEtsiData = function(categoryType) {
		var deferred = $q.defer();
		
		// 본문은 직접 파싱한다(비 JSON 응답·오류 페이지도 상태 코드로 구분하기 위함)
		$http({
			method : 'GET',
			url : CONTEXT.HOME + '/sub/standard/etsi-data.hs',
			params : { categoryType : categoryType },
			headers : { 'X-Requested-With' : 'XMLHttpRequest' },
			transformResponse : function(data) { return data; }
		}).then(function(response) {
			deferred.resolve(parseEtsiBody(true, response));
		}, function(response) {
			deferred.resolve(parseEtsiBody(false, response));
		});
		
		return deferred.promise;
	};
}]);