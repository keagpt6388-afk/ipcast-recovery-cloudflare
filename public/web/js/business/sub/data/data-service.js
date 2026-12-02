/*
@description
	: data service
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO.data.service')
.service('DataService', ['$http', '$q', function($http, $q) {
	
	// service 지역 변수
	var service_name = 'DataService';
	
	// 자료실 목록 조회 Service 함수
	this.getDataList = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/sub/data/getDataList.hs',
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
	
	// 자료실 상세정보 조회 Service 함수
	this.getDataDetail = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/sub/data/getDataDetail.hs',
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
}]);