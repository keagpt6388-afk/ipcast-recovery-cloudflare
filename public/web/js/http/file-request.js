/*
@description
	: file service
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/

// 사용할 라이브러리 맵핑
angular.module('ngMO.http.file.request' , ['ngFileUpload']); // module/angularjs/ng-file-upload.min.js 필요

// FileRequest function
var FileRequest = function($http, $q, Upload) {
	
	// 서비스 호출 함수
	this.call = function(paramObj) {
		// serviceUrl 검증
		if (!paramObj.serviceUrl) {
			alert('[file-request.js] serviceUrl 파라미터 누락 오류');
			return false;
		}
		
		/* AJAX 통신 처리 : 동기식 */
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
	}
	
};

// file request 모듈 변수화
var file_request = angular.module('ngMO.http.file.request');

// file request 맵핑
file_request.service('FileRequest', ['$http', '$q', 'Upload', FileRequest]);