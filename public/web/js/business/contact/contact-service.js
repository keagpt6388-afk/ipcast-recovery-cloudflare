/*
@description
	: contact service
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO.contact.service')
.service('ContactService', ['$http', '$q', 'Upload', function($http, $q, Upload) {
	
	// service 지역 변수
	var service_name = 'ContactService';
	
	// 서비스 호출 함수
	this.getInquiryFormInfo = function(paramObj) {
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
	
	// 서비스 호출 함수
	this.setInquiry = function(paramObj) {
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
	
	// 파일업로드 서비스 호출 함수
	this.setServiceInquiry = function(paramObj) {
		var deferred = $q.defer();
		Upload.upload({
			url : CONTEXT.HOME + paramObj.serviceUrl,
			method: 'POST',
			headers: {
				'Content-Type': 'multipart/form-data; boundary=----Webkit',
				'X-Requested-With' : 'XMLHttpRequest'
			},
			data : paramObj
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