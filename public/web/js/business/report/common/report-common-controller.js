/*
 * @description : 모든 페이지에서 사용할 module
 */
angular.module('ngMO.report.common' , [ 'ngMO.report.top', 'ngMO.report.common.controller', 'ngMO.report.common.service' ]);
angular.module('ngMO.report.common.controller' , []);
angular.module('ngMO.report.common.service' , []);
var report_common = angular.module('ngMO.report.common.controller');

/* ==================== 공통 설정 ===================== */
report_common.config(function($compileProvider){
	// a태그의 href에 정규식 안에 있는 식을 사용했을 때 앞에 'unsafe:'가 붙지 않도록 하기 위함
	// 'unsafe:'가 붙으면 Chrome브라우저에서는 문제없으나 IE나 다른 브라우저에서는 해당 a태그를 클릭 시 오류페이지로 이동됨
	$compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|file|javascript):/);
//	$compileProvider.debugInfoEnabled(false);
});

/* ==================== 공통 컨트롤러 ===================== */
report_common.controller('setCommon', ['$scope',
	function ( $scope ) {
		// 공통으로 사용되는 함수
		// 파일웹으로 열기 함수
		$scope.downloadFile = function(path) {
			window.open(CONTEXT.FILE+ '/' + path, '_blank');
		};
	}]
);

/* ==================== 공통으로 사용되는 디렉티브 ===================== */

// paging의 ng-click attribute를 살리기 위한 directive
report_common.directive('pagingHtml', ['$compile', function ($compile) {
	return function(scope, element, attrs) {
		scope.$watch(attrs.pagingHtml, function(pagingHtml) {
			element.html(pagingHtml);
			$compile(element.contents()) (scope);
		});
	};
}]);

// 달력 버튼 클릭 이벤트 처리 directive
report_common.directive('calendarBtn', ['$compile', function ($compile) {
	return function(scope, element, attrs) {
		element.on('click', function(event) {
			angular.element(event.currentTarget).siblings('.hasDatepicker').trigger('focus');
		});
	}
}]);

// JSTL의 JSON 데이터를 Object로 변환
report_common.directive('jstlToObject', function() {
	return function(scope, el, attrs) {
		// Object Name이 설정되지 않은경우 로직 중단
		if (!attrs.objectName) { return false; }
		// scope에 Object Name객체가 없는경우 객체생성 
		else if (!scope[attrs.objectName]) {
			scope[attrs.objectName] = {};
		}
		
		if (attrs.jstlToObject) {
			scope[attrs.objectName] = JSON.parse(attrs.jstlToObject);	// JSTL Json Data -> Object
			scope.$root[attrs.objectName] = angular.copy(scope[attrs.objectName]); // rootScope에 복사
			// console.log(attrs.objectName);
			// console.log(scope[attrs.objectName]);
		}
		
		angular.element('#' + attrs.id).remove();	// 파라미터가 HTML에 노출되지 않도록 element를 삭제
	};
});

// BIBLIO href를 생성하는 directive
report_common.directive('convertHref', function($parse, $filter) {
	return function(scope, el, attrs) {
		// Object Name이 설정되지 않은경우 로직 중단
		if (!attrs.convertHref) { return false; }
		
		var url = '';
		var getter = $parse(attrs.convertHref);
		var json = getter(scope);
		var link = json.LINK;
		var link_type = json.LINK_TYPE;
		
		if (link_type === 'REPORT') {
			url = CONTEXT.HOME + '/report/reportResult.hs?' + link;
			el.attr('href', url);
			el.attr('target', '_blank');
		}
		else if (link_type === 'REPORT_DASHBOARD') {
			url = CONTEXT.HOME + '/report/reportDashboard.hs?' + link;
			el.attr('href', url);
			el.attr('target', '_blank');
		}
		else if (link_type === 'PATENT_BIBLIO') {
			var biblio_obj = $filter('extractParamValue')(link);
				biblio_obj['LANG'] = $filter('setDefaultDataLang')(biblio_obj['LOCALE']);
			url = CONTEXT.BIBLIO + biblio_obj['LOCALE'] + '/' + biblio_obj['LANG'] + '/' + biblio_obj['PATENTDOCID'];
			
			el.on('click', function(e){
				var win = window.open(url, url, '_blank'); // url, 창이름, target
			});
		} else if (link_type === 'NUMBER_CLICK') {
			url = CONTEXT.PATENT_LIST + '?' + link;
			el.attr('href', url);
			el.attr('target', '_blank');
		}
		
		el.removeAttr('convert-href');
	};
});

// 파라미터 Value 추출 필터
report_common.filter('extractParamValue', function($filter) {
	return function(input) {
		
		var param_array = input.split('&');
		var value_obj = {};
		for(var array_index in param_array) {
			var temp_str_array = param_array[array_index].split('=');
			value_obj[temp_str_array[0]] = temp_str_array[1];
		}
		
		return value_obj;
		
	};
});

// 기본 data_lang 설정 필터
report_common.filter('setDefaultDataLang', function($filter) {
	return function(input) {
		if (input == 'US') {
			return 'EN';
		}
		else if (input == 'KR') {
			return 'KO';
		}
		else if (input == 'CN') {
			return 'CN';
		}
		else if (input == 'JP') {
			return 'JP';
		}
		else {
			return 'EN';
		}
	};
});

// Custom Number Filter (string은 그대로 출력, 소수점은 3자리까지)
report_common.filter('customNumberFilter', function($filter) {
	return function(input) {
		var input_to_number = Number(input);
		
		if (input_to_number) {
			return $filter('number')(input);
		} else {
			return input;
		}
	};
});

//비로그인 값 convert filter
/*report_common.filter('convertNonloginValue', function($filter) {
	return function(input, login_public_seq) {
		var result = '';
		var input_arr = null;
		if (!login_public_seq) {
			var input_to_number = Number(input.replace(/\,/gi, ''));
			
			if (input_to_number) {
				input_arr = splitMulti(input, [',', '.']);
				if (input_arr.length > 1) {
					result = input_arr[0] + '***';
				} else {
					if (input) {						
						result = input + '***';
					}
				}
			} else {
				input_arr = input.split(' ');
				if (input_arr.length > 1) {
					result = input_arr[0] + '***';
				} else {
					if (input) {						
						result = input + '***';
					}
				}
			}
		}
		else {
			result = input;
		}
		// return input;
		return result;
	};
});

function splitMulti(str, tokens){
    var tempChar = tokens[0]; // We can use the first token as a temporary join character
    for(var i = 1; i < tokens.length; i++){
        str = str.split(tokens[i]).join(tempChar);
    }
    str = str.split(tempChar);
    return str;
}*/

//focus 이벤트 발생 factory
report_common.factory('focus', function($timeout, $window) {
	return function(id) {
		$timeout(function() {
			var element = $window.document.getElementById(id);
			if(element) element.focus();
		});
	};
});

// ng 디렉티브를 없애지 않는 bind html 디렉티브
report_common.directive('bindHtmlSaveDirective', ['$compile', function ($compile) {
    return function(scope, element, attrs) {
        scope.$watch(
            function(scope) {
                return scope.$eval(attrs.bindHtmlSaveDirective);
            },
            function(value) {
                element.html(value);

                $compile(element.contents())(scope);
            }
        );
    };
}])