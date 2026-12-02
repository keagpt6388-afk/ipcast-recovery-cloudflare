/*
@description
	: ict service
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO.ict.service')
.service('IctService', ['$http', '$q', function($http, $q) {
	
	// service 지역 변수
	var service_name = 'IctService';
	
	// 표준기술 페이지 콘텐츠 조회 Service 함수
	this.getIct = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/sub/ict/getIct.hs',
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
	// [KIPRIS] 응답 본문 JSON 파싱 (실패 시 data=null, parseError=true)
	function parseKiprisBody(ok, response) {
		var data = null, parse_error = false;
		if (typeof response.data === 'string' && response.data.length > 0) {
			try { data = JSON.parse(response.data); } catch (e) { parse_error = true; }
		}
		return { ok : ok, status : response.status, data : data, parseError : parse_error };
	}
	
	// [KIPRIS] 공개 공보 패널 조회 (GET, 읽기 전용). 성공/실패 모두 {ok,status,data,parseError} 로 resolve
	this.getKiprisData = function(categoryType) {
		var deferred = $q.defer();
		
		$http({
			method : 'GET',
			url : CONTEXT.HOME + '/sub/ict/kipris-data.hs',
			params : { categoryType : categoryType },
			headers : { 'X-Requested-With' : 'XMLHttpRequest' },
			transformResponse : function(data) { return data; }
		}).then(function(response) {
			deferred.resolve(parseKiprisBody(true, response));
		}, function(response) {
			deferred.resolve(parseKiprisBody(false, response));
		});
		
		return deferred.promise;
	};
}]);