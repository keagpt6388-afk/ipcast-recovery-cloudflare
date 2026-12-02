/*
 * @description : 모든 페이지에서 사용할 module
 */
angular.module('ngMO.common' , [ 'ngMO.common.top', 'ngMO.common.controller', 'ngMO.common.service', 'ngMO.http.ajax.request', 'ngMO.http.file.request' ]);
angular.module('ngMO.common.controller' , []);
angular.module('ngMO.common.service' , []);
var common = angular.module('ngMO.common.controller');

/* ==================== 공통 설정 ===================== */
common.config(function($compileProvider){
	// a태그의 href에 정규식 안에 있는 식을 사용했을 때 앞에 'unsafe:'가 붙지 않도록 하기 위함
	// 'unsafe:'가 붙으면 Chrome브라우저에서는 문제없으나 IE나 다른 브라우저에서는 해당 a태그를 클릭 시 오류페이지로 이동됨
	$compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|file|javascript):/);
	
//	$compileProvider.debugInfoEnabled(false);
});

/* ==================== 공통 컨트롤러 ===================== */
common.controller('setCommon', ['$scope', '$window', 'AjaxRequest',
	function ( $scope, $window, AjaxRequest ) {
		// 공통으로 사용되는 함수
		// 파일웹으로 열기 함수
		$scope.downloadFile = function(path) {
			window.open(CONTEXT.FILE+ '/' + path, '_blank');
		};
		
		// 빈 배열 개수만큼 반환하는 함수
		$scope.getArray = function(count) {
			return new Array(count);
		};
		
		// 메인페이지로 이동
		$scope.goMain = function() {
		    $window.location.href = CONTEXT.HOME + '/';
		};
		
		// 서브 페이지 이동
		$scope.goSubPage = function(categoryType) {
		    var standard_category_type_arr = ['C01', 'C02'];
		    
		    // standard page
		    if (standard_category_type_arr.indexOf(categoryType) !== -1) {
		        $window.location.href = CONTEXT.HOME + '/sub/standard/standard.hs?categoryType=' + categoryType;
		    }
		    // ict page
		    else {
		        $window.location.href = CONTEXT.HOME + '/sub/ict/ict.hs?categoryType=' + categoryType;
		    }
		    
		};
		
		// 회원가입 페이지 이동
		$scope.goToJoinForm = function() {
		    $window.location.href = CONTEXT.HOME + '/join/joinForm.hs';
		};
		
		// 마이페이지 이동
		$scope.goToMypage = function() {
		    $window.location.href = CONTEXT.HOME + '/sub/mypage/mypage.hs';
		};
		
		// 로그인
		$scope.login = function() {
		    
		    if (!$scope.login_id || !$scope.login_id.trim()) {
		        alert('아이디를 입력해주세요.');
		        return;
		    }
		    
		    if (!$scope.login_pw || !$scope.login_pw.trim()) {
		        alert('비밀번호를 입력해주세요.');
		        return;
		    }

	        // 중복로딩 방지
	        if ($scope.is_loading)
	            return false;

	        $scope.is_loading = true;

	        // 로그인
	        AjaxRequest.call({
	            serviceUrl : "/login/login.hs",
	            loginId : $scope.login_id.trim(),
	            loginPassword : $scope.login_pw.trim()
	        }).then(function(response) {
	            var result = response.result;
	            var aBox = response.aBox;

	            if (result.REPL_CD === '000000') {
	                // 메인페이지로 이동
	                $window.location.href = CONTEXT.HOME + '/';
	            } else {
	                alert(result.REPL_MSG);
	            }

	            // 로딩 변수 초기화
	            $scope.is_loading = false;
	        });
	    };
		
		// 로그아웃
	    $scope.logout = function() {
	        $window.location.href = CONTEXT.HOME + '/login/logout.hs';
        };
        
        // 로그인 input 엔터키 이벤트
        $scope.detectLoginEnter = function($event) {
            var key = $event.keyCode || $event.which;
            if (key === 13) {
                $scope.login();
            }
        };
		
	}]
);

/* ==================== 공통으로 사용되는 디렉티브 ===================== */

// paging의 ng-click attribute를 살리기 위한 directive
common.directive('pagingHtml', ['$compile', function ($compile) {
	return function(scope, element, attrs) {
		scope.$watch(attrs.pagingHtml, function(pagingHtml) {
			element.html(pagingHtml);
			$compile(element.contents()) (scope);
		});
	};
}]);

// 달력 버튼 클릭 이벤트 처리 directive
common.directive('calendarBtn', ['$compile', function ($compile) {
	return function(scope, element, attrs) {
		element.on('click', function(event) {
			angular.element(event.currentTarget).siblings('.hasDatepicker').trigger('focus');
		});
	}
}]);

//숫자만 입력받도록 처리하는 directive
common.directive('integer', function() {
	return {
        require: 'ngModel',
        link: function (scope, element, attr, ngModelCtrl) {
            function fromUser(text) {
                if (text) {
                    var transformedInput = text.replace(/[^0-9]/g, '');
                    
                    if (transformedInput !== text) {
                    	alert('숫자만 입력 가능합니다.');
                        ngModelCtrl.$setViewValue(transformedInput);
                        ngModelCtrl.$render();
                    }
                    return transformedInput;
                }
                return undefined;
            }
            ngModelCtrl.$parsers.push(fromUser);
        }
    };
});

//JSTL의 JSON 데이터를 Object로 변환
common.directive('jstlToObject', function() {
	return function(scope, el, attrs) {
		// Object Name이 설정되지 않은경우 로직 중단
		if (!attrs.objectName) { return false; }
		// scope에 Object Name객체가 없는경우 객체생성 
		else if (!scope[attrs.objectName]) {
			scope[attrs.objectName] = {};
		}
		
		if (attrs.jstlToObject) {
			scope[attrs.objectName] = angular.fromJson(attrs.jstlToObject);	// JSTL Json Data -> Object
		}
//		console.log(attrs.objectName);
//		console.log(scope[attrs.objectName]);
		
		angular.element('#' + attrs.id).remove();	// 파라미터가 HTML에 노출되지 않도록 element를 삭제
	};
});

// Custom Number Filter (string은 그대로 출력, 소수점은 3자리까지)
common.filter('customNumberFilter', function($filter) {
	return function(input) {
		if (!input) {
			return '';
		}
		var string_input = input.toString();
		var input_to_number = Number(string_input);
		// 숫자로 컨버팅이 되면서 문자일 때
		if (input_to_number) {
			// 소수점이 있으면 소수점 아래 자리수를 구함
			var point_right_length = 0;
			var point_right = string_input.split('.')[1];
			
			if (point_right) {
				point_right_length = point_right.length;
			}
			return $filter('number')(string_input, point_right_length);
		}
		// 숫자일 때 (소수점이 포함된건지 아닌지는 모름)
		else {
			return (input.length == 0 ? '-' : input);
		}
		
	};
});

// focus 이벤트 발생 factory
common.factory('focus', function($timeout, $window) {
	return function(id) {
		$timeout(function() {
			var element = $window.document.getElementById(id);
			if(element) element.focus();
		});
	};
});

//empty to dash filter
common.filter('emptyToDash', function() {
	return function(input) {
		return input ? input : '-';
	};
});

// 빈 목록 directive
common.directive('emptyList', ['$compile', function ($compile) {
    return function(scope, element, attrs) {
        var header_count = element.closest('table').find('th').length;
        element.attr('colspan', header_count);
        element.closest('tr').css('text-align', 'center');
    }
}]);

//zero value to dash filter
common.filter('zeroToDash', function() {
	return function(input) {
		return input != 0 ? input : '-';
	};
});