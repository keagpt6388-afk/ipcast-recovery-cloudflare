/*
@description
	: report service
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO.report.result.group.service')
.service('ReportService', ['$http', '$q', function($http, $q) {
	
	// service 지역 변수
	var service_name = 'reportService';
	
	// 하위 카테고리 정렬 Service 함수 
	// 그룹분석 카테고리 타입 사용 안하는중
/*	this.getSortingResultInSubCate = function(paramObj) {
		 AJAX 통신 처리 : 동기식 
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/report/getSortingResultInSubCate.hs',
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
	}*/
	
	// 그룹 분석결과 필터 / 페이징 / 번역 적용 Service 함수
	this.getGroupReportResultByTrigger = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/report/getGroupReportResultByTrigger.hs',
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
	
	// 기술 카테고리 Open Depth 목록 조회 Service 함수
	// 그룹분석 카테고리 타입 사용 안하는중
/*	this.getOpenDepthList = function(paramObj) {
		 AJAX 통신 처리 : 동기식 
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/report/getOpenDepthList.hs',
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
	};*/
	
	// 회원가입 Service 함수
	this.login = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/login/login.hs',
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
	
	// 구글 로그인 연동
	this.googleSignInCallback = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/user/login/googleSignInCallback.hs',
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
	
	// 페이스북 로그인 연동
	this.faceBookSignInCallback = function(paramObj){
		
		var deferred = $q.defer();		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/user/login/faceBookSignInCallbackController.hs',
			data : $.param(paramObj),
			headers:{
				'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
			}
		})
		.then(function successCallback(response){
			
			var data = response.data;
			deferred.resolve(data);
		},function errorCallback(response){
			
			var data = response.data;
			deferred.reject(data);
		});
		
		return deferred.promise;
	};
	
	// 링크드인 인증 코드 쵸청 
	this.linkedinInit = function(paramObj){
		
		var deferred = $q.defer();		
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/user/login/linkedinSignInCallbackForAuthorization.hs',
			data : $.param(paramObj),
			headers:{
				'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
				'X-Requested-With' : 'XMLHttpRequest'
			}
		})
		.then(function successCallback(response){
			
			var data = response.data;
			deferred.resolve(data);
		},function errorCallback(response){
			
			var data = response.data;
			deferred.reject(data);
		});
		
		return deferred.promise;
	};
	
	// 링크드인 로그인 연동
	this.linkedinSignInCallbackByOauth = function(paramObj){
		
		var deferred = $q.defer();		
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/user/login/linkedinSignInCallbackController.hs',
			data : $.param(paramObj),
			headers:{
				'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'				
			}
		})
		.then(function successCallback(response){			
			var data = response.data;
			deferred.resolve(data);
		},function errorCallback(response){
		
			var data = response.data;
			deferred.reject(data);
		});
		
		return deferred.promise;
	};
}]);