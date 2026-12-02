/*
@description
	: ajax service
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/

// 사용할 라이브러리 맵핑
angular.module('ngMO.http.ajax.request' , []);

// AjaxRequest function
var AjaxRequest = function($http, $q) {
	
	// 서비스 호출 함수
	this.call = function(paramObj, msgParamObj) {
		// serviceUrl 검증
		if (!paramObj.serviceUrl) {
			alert('[ajax-request.js] serviceUrl 파라미터 누락 오류');
			return false;
		}
		
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + paramObj.serviceUrl, // 파라미터로 serviceUrl를 필수로 셋팅해주어야함.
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
	
};

// ajax request 모듈 변수화
var ajax_request = angular.module('ngMO.http.ajax.request');

// ajax request 맵핑
ajax_request.service('AjaxRequest', ['$http', '$q', AjaxRequest]);