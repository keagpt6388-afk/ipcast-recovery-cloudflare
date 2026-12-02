/*
@description
	: top service
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO.report.top.service')
.service('ReportTopService', ['$http', '$q', function($http, $q) {
	
	// service 지역 변수
	var service_name = 'ReportTopService';
	
	// 로케일/언어(LOCALE/UI_LANG) 목록 조회 Service 함수
	this.getLocaleLang = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/common/getLocaleLang.hs',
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
	
	// 로케일/언어(LOCALE/UI_LANG) 설정 Service 함수
	this.setLocaleLang = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/common/setLocaleLang.hs',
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
	
	// Advanced Search Condition 목록 조회 Service 함수
	this.getAdvancedSearchConditionList = function(paramObj) {
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/report/getAdvancedSearchConditionList.hs',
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
	
	// 포트폴리오 목록 조회	
	this.getPortfolioList = function(paramObj){
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();		
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/report/getPortfolioList.hs',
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
	}
	
	// URL 폴더 목록 조회	
	this.getUrlFolderList = function(paramObj){
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();		
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/report/getUrlFolderList.hs',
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
	}
	
	// URL 추가	
	this.addUrlItem = function(paramObj){
		/* AJAX 통신 처리 : 동기식 */
		var deferred = $q.defer();		
		
		$http({
			method : 'POST',
			url : CONTEXT.HOME + '/report/addUrlItem.hs',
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
	}
}]);