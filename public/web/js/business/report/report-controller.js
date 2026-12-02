/*
  @description
    : report settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.report.common','ngMO.report.result', 'ngSanitize', 'angular.filter']);

/* ========================================================================================= */

/*
@description
	: report module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.report.result", ['ngMO.report.result.controller', 'ngMO.report.result.service']);

angular.module("ngMO.report.result.controller", []);
angular.module("ngMO.report.result.service", []);

/* ========================================================================================= */

/*
@description
	: report controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var report_controller = angular.module('ngMO.report.result.controller');

/* report controller */
var ReportController = function($scope, $window, $timeout, $location, $filter, $sce, focus, ReportService) {
	
	// 워드 다운로드 버튼 클릭 
	$scope.downloadWord = function(){
		
		// 중복로딩 방지
		if ($scope.is_word_loading)
			return false;

		$scope.is_word_loading = true;
		
		var report_result_param_list = [];
		var report_index = 0;
		var reuse_param = $scope.report_result.REUSE_PARAM;
		var link_url_param_list = "";
		
		angular.forEach($scope.report_result.REPORT_LIST, function(report){
			
			var report_result_param = {};
			
			// REUSE_PARAM : LOCALE, INPUTITEM_VARSET, UI_LANG, LANG, MENUID_3DEPTH, REQUIRED PARAMETER(CRH=, TECHCATE=, KW=...)
			angular.forEach(reuse_param, function(value, key) {
				report_result_param[key] = value;
			});
			
			// KW_GROUP
			if ($scope.kw_group_obj[report_index]) {
				report_result_param['KW_GROUP_YN'] = $scope.kw_group_obj[report_index].VALUE;
			}
			
			// KW_CLASSIFICATION
			if ($scope.kw_classification_1depth_obj[report_index]) {
				report_result_param['KW_CLASSIFICATION_1DEPTH'] = $scope.kw_classification_1depth_obj[report_index].VALUE; 
			}
			if ($scope.kw_classification_2depth_obj[report_index]) {
				report_result_param['KW_CLASSIFICATION_2DEPTH'] = $scope.kw_classification_2depth_obj[report_index].VALUE; 
			}
			if ($scope.kw_classification_3depth_obj[report_index]) {
				report_result_param['KW_CLASSIFICATION_3DEPTH'] = $scope.kw_classification_3depth_obj[report_index].VALUE; 
			}
			
			// FILTER
			if ($scope.filter_obj[report_index].selected_filter) {
				var filter_list = [];
				
				// 선택한 필터 목록 추가
				if ($scope.filter_obj[report_index].filter_1) {
					filter_list.push($scope.filter_obj[report_index].filter_1);
				}
				if ($scope.filter_obj[report_index].filter_2) {
					filter_list.push($scope.filter_obj[report_index].filter_2);
				}
				if ($scope.filter_obj[report_index].filter_3) {
					filter_list.push($scope.filter_obj[report_index].filter_3);
				}
				
				// 필터 파라미터 만들기
				angular.forEach(filter_list, function(filter_obj, index) {
					
					// id가 end_filter와 같지 않으면 부모 필터(P_FILTER_n)
					if (filter_obj.FILTERID !== $scope.filter_obj[report_index].end_filter.FILTERID) {
						report_result_param['P_FILTER_' + (index+1)] = filter_obj.FILTERID;
					}
					// id가 end_filter와 같으면 적용필터 (FILTER_KEY, FILTER_VALUE)
					else {
						report_result_param['FILTER_KEY'] = filter_obj.FILTERID;
	
						// FILTER UI가 INPUTBOX인 경우
						if (typeof($scope.filter_obj[report_index].selected_filter) === 'string') {
							report_result_param['FILTER_VALUE'] = $scope.filter_obj[report_index].selected_filter;
						} else {
							// FILTER UI가 RANGE인 경우
							if (typeof($scope.filter_obj[report_index].selected_filter.VALUE) === 'object') {
								report_result_param['FILTER_VALUE_FROM'] = $scope.filter_obj[report_index].selected_filter_from;
								report_result_param['FILTER_VALUE_TO'] = $scope.filter_obj[report_index].selected_filter_to;
							}
							// FILTER UI가 SELECTBOX 인 경우
							else {
								report_result_param['FILTER_VALUE'] = $scope.filter_obj[report_index].selected_filter.VALUE;
							}
						}
					}
				});
			}
			
			// RE_LOCALE
			if ($scope.re_locale_obj[report_index]) {		
				report_result_param['RE_LOCALE'] = $scope.re_locale_obj[report_index]; 
			}
			
			// RELLOCALE
			if ($scope.rellocale_obj[report_index]) {		
				report_result_param['RELLOCALE'] = $scope.rellocale_obj[report_index]; 
			}
			
			// ORDER_KEY, ORDER_TYPE
			if ($scope.paging_obj[report_index].order_key) {
				report_result_param['ORDER_KEY'] = $scope.paging_obj[report_index].order_key;
			}
			if ($scope.paging_obj[report_index].order_type) {
				report_result_param['ORDER_TYPE'] = $scope.paging_obj[report_index].order_type;
			}
			
			// 리스트중 체크박스에서 개별 선택한 경우 생기는 파라미터
			var SELECTED_KEY = $scope.template_list[report_index].VARIABLE_CHOICE_ATTABLE;
			var SELECTED_VALUE = '';
			if(SELECTED_KEY){
				var count = 0;
				angular.forEach(report.RESULT_LIST, function(result) {
					if (result.IS_CHECKED) {
						SELECTED_VALUE += SELECTED_VALUE == '' ? '(' + result[SELECTED_KEY].VALUE : ',' + result[SELECTED_KEY].VALUE;
						count += 1;
					}
				});
				
				if(count > 0){
					SELECTED_VALUE += ')';
				} else{
					SELECTED_KEY = undefined;
				}
			}
			
			// 워드 다운로드는 체크해서(새창으로보기처럼 특정값만 선택해서) 다운 X
			/*
			if(SELECTED_KEY != undefined){
				report_result_param['SELECTED_KEY'] = SELECTED_KEY;
				report_result_param['SELECTED_VALUE'] = SELECTED_VALUE;
			}*/
		
			// 링크 바로가기를위한 파라미터 직렬화
			var params = $.param(report_result_param);
			link_url_param_list = link_url_param_list.length > 0 ? 
										link_url_param_list + ',' + params : params;
			
			// menuid4depth 추가
			report_result_param['MENUID_4DEPTH'] = report.MENUID_4DEPTH;
			
			report_result_param_list.push(report_result_param);
			report_index += 1;
		});
		
		var param_obj = {
			paramListJson : encodeURIComponent(angular.toJson(report_result_param_list)),
			linkUrlParamList : link_url_param_list,
			reuseParam : $.param(reuse_param),
			uiLang : $scope.ui_lang,  // 워드   locale_result에 사용
			loginPublicSeq : $scope.aBox.loginPublicSeq,  // 회원등급 판단을 위함
			loginProdLevel : $scope.aBox.loginProdLevel,  // 회원등급 판단을 위함	
			currentDt : $scope.aBox.currentDt,  // 회원등급 판단을 위함
			loginEndDt : $scope.aBox.loginEndDt,  // 회원등급 판단을 위함
			groupYn : 'N'
		};
		
		// outputstream download를 위해서 jquery 방식 사용
		var tmpForm = $('<form id="tmp_form"></form>').attr({
			'action' : CONTEXT.HOME + '/report/downloadWord.hs',
			'method' : 'POST'
		});
		
		tmpForm.append('<input type="text" name="paramListJson" value="' + param_obj.paramListJson + '">');
		tmpForm.append('<input type="text" name="linkUrlParamList" value="' + param_obj.linkUrlParamList + '">');
		tmpForm.append('<input type="text" name="reuseParam" value="' + param_obj.reuseParam + '">');
		tmpForm.append('<input type="text" name="uiLang" value="' + param_obj.uiLang + '">');
		
		tmpForm.append('<input type="text" name="loginPublicSeq" value="' + param_obj.loginPublicSeq + '">');
		tmpForm.append('<input type="text" name="loginProdLevel" value="' + param_obj.loginProdLevel + '">');
		tmpForm.append('<input type="text" name="currentDt" value="' + param_obj.currentDt + '">');
		tmpForm.append('<input type="text" name="loginEndDt" value="' + param_obj.loginEndDt + '">');
		tmpForm.append('<input type="text" name="groupYn" value="' + param_obj.groupYn + '">');
		
		$('body').append(tmpForm);
		
		// outputstream download와 loading 레이어 끝나는 시점을 잡기위한 모듈
		$.fileDownload($("#tmp_form").prop('action'),{
			httpMethod: "POST",
			data:$("#tmp_form").serialize(),
			successCallback: function (url) {
				
				$scope.$apply(function(){
					$scope.is_word_loading = false;
				});
				$('#tmp_form').remove();
			},
			failCallback: function(responesHtml, url, errorMsg) {
				
				$scope.$apply(function(){
					$scope.is_word_loading = false;
				});
				$('#tmp_form').remove();
				$scope.alert_on('red', errorMsg);
			}
		});
	};
	
	$scope.debug = function(obj) {
		console.log(obj);
	};
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.re_locale_obj = {};	// 국가 재설정 관련 변수 모음 객체
	$scope.is_all_re_locale_obj = {};	// 국가 재설정 값이 ALL 인지 여부
	$scope.rellocale_obj = {};	// 관련 국가 관련 변수 모음 객체
	$scope.kw_group_obj = {};	// 키워드 그룹 관련 변수 모음 객체
	$scope.kw_classification_1depth_obj = {};	// 키워드 계열 관련 변수 모음 객체
	$scope.kw_classification_2depth_obj = {};	// 키워드 계열 관련 변수 모음 객체
	$scope.kw_classification_3depth_obj = {};	// 키워드 계열 관련 변수 모음 객체
	$scope.filter_obj = {};	// 분석결과 필터링 관련 변수 모음 객체
	$scope.paging_obj = {};	// 분석결과 페이징 관련 변수 모음 객체
	$scope.excel_obj = {};	// 분석결과 엑셀 다운로드 관련 변수 모음 객체
	$scope.data_lang_list = [
		{VALUE : 'EN', NAME : 'English'},
		{VALUE : 'KO', NAME : '한국어'},
		{VALUE : 'CN', NAME : '中文'},
		{VALUE : 'JP', NAME : '日本語'}
		// {VALUE : 'ZH', NAME : '中文'},
		// {VALUE : 'JA', NAME : '日本語'}
	];
	$scope.CATE_INPUTITEM_VARSET = 'CRH-TECHCATE';
	$scope.CATE_MENUID_3DEPTH = 'M3_CRH-TECHCATE_2_3_X';
	$scope.is_ie = false;
	
	// 리포트 주석 변수 설정
	$scope.setReportAnnotation = function() {
		
		// REPORT 순서대로 헤더 주석 설정
		var report_list_length = $scope.report_result.REPORT_LIST.length;
		for (var index=0; index<report_list_length; index++) {
			var report = $scope.report_result.REPORT_LIST[index];
			var annotation_list = [];
			
			// HEADER_SET 에서 주석으로 쓰이는 값 조회 및 설정
			var report_header_list = Object.keys(report.HEADER_SET);
			var report_header_list_length = report_header_list.length;
			
			for (var hidx=0; hidx<report_header_list_length; hidx++) {
				var header = report.HEADER_SET[report_header_list[hidx]];
				
				if (header.ANNOTATION_FOREACHVAR_YN === 'Y') {
					var annotation_obj = {
						HEADER_KEY : report_header_list[hidx],
						HEADER_NAME : header.HEADER_NAME,
						SQLSELECT_ORDER_RELATIVE : Number(header.SQLSELECT_ORDER_RELATIVE),
						ANNOTATION_FOREACHVAR : $sce.trustAsHtml(header.ANNOTATION_FOREACHVAR)
					};
					
					annotation_list.push(annotation_obj);
				}
			}
			
			if (annotation_list.length > 0) {
				// 정렬 순서대로 주석 순서 설정
				annotation_list = $filter('orderBy')(annotation_list, 'SQLSELECT_ORDER_RELATIVE');
				
				// 주석이 필요한 헤더에 주석 순서 설정
				var annotation_list_length = annotation_list.length;
				for (var aidx=0; aidx<annotation_list_length; aidx++) {
					var annotation = annotation_list[aidx];
					var annotation_header = $filter('filter') (report.HEADER_LIST, { HEADER_KEY : annotation.HEADER_KEY })[0];
					
					// 주석 순서 설정
					annotation_header.ANNOTATION_ORDER = aidx + 1; // 헤더에 설정
					annotation.ANNOTATION_ORDER = aidx + 1; // 주석 목록에 설정
				}
				
				// REPORT에 주석 목록 설정
				report.ANNOTATION_LIST = annotation_list;
			}
		}
	};
	
	// CONTEXT 변수 설정
	$scope.CONTEXT = CONTEXT;
	
	// RE_LOCALE Change Event
	$scope.changeRelocale = function(report_index) {
		// re_locale 변경 여부 변수 설정
		$scope.is_change_relocale = true;
		
		clearPaging(report_index); // 페이징 초기화
		$scope.getSingleReportResult(report_index); // 분석결과 조회
	};
	
	// RELLOCALE, KW_GROUP, KW_CLASSIFICATION 1/2/3 DEPTH Change Event
	$scope.reloadingSingleReport = function(report_index) {
		clearPaging(report_index); // 페이징 초기화
		$scope.getSingleReportResult(report_index); // 분석결과 조회
	};
	
	// RE_LOCALE Default Locale 
	$scope.setDefaultReLocale = function(report_index) {
		var init_re_locale = $scope.aBox.RE_LOCALE ? $scope.aBox.RE_LOCALE : $scope.template_list[report_index].REQUIRED.RE_LOCALE;
		$scope.re_locale_obj[report_index] = init_re_locale;
	};
	
	// RELLOCALE Default Locale 
	$scope.setDefaultRelLocale = function(report_index) {
		var init_rel_locale = $scope.aBox.RELLOCALE ? $scope.aBox.RELLOCALE : $scope.template_list[report_index].REQUIRED.RELLOCALE;
		$scope.rellocale_obj[report_index] = init_rel_locale;
	};
	
	// KW_GROUP Default setting
	$scope.setDefaultKwGroup = function(report_index) {
		var init_kw_group = $scope.aBox.KW_GROUP_YN ? $scope.aBox.KW_GROUP_YN : $scope.template_list[report_index].REQUIRED.KW_GROUP_YN;
		
		angular.forEach($scope.report_result.REPORT_LIST[report_index].KW_GROUP_YN_OPTION_LIST, function(option) {
			if (init_kw_group === option.VALUE) {
				$scope.kw_group_obj[report_index] = option;
				return;
			}
		});
	}
	
	// KW_CLASSIFICATION Default setting
	$scope.setDefaultKwClassification = function(report_index) {
		var init_kw_classification_1depth = $scope.aBox.KW_CLASSIFICATION_1DEPTH ? $scope.aBox.KW_CLASSIFICATION_1DEPTH : $scope.template_list[report_index].REQUIRED.KW_CLASSIFICATION_1DEPTH;
		var init_kw_classification_2depth = $scope.aBox.KW_CLASSIFICATION_2DEPTH ? $scope.aBox.KW_CLASSIFICATION_2DEPTH : $scope.template_list[report_index].REQUIRED.KW_CLASSIFICATION_2DEPTH;
		var init_kw_classification_3depth = $scope.aBox.KW_CLASSIFICATION_3DEPTH ? $scope.aBox.KW_CLASSIFICATION_3DEPTH : $scope.template_list[report_index].REQUIRED.KW_CLASSIFICATION_3DEPTH;
		
		// 1 depth KW_CLASSIFICATION SELECTBOX SELECTED 설정
		angular.forEach($scope.report_result.REPORT_LIST[report_index].KW_CLASSIFICATION_LIST, function(option) {
			if (init_kw_classification_1depth === option.VALUE) {
				$scope.kw_classification_1depth_obj[report_index] = option;
				return;
			}
		});
		
		// 1 depth 변수 없을 시 로직 진행 중단
		if ($scope.kw_classification_1depth_obj[report_index] == undefined) {
			return false;
		}
		
		// 2 depth KW_CLASSIFICATION SELECTBOX SELECTED 설정
		if ($scope.kw_classification_1depth_obj[report_index].HAS_SUB_YN == 'Y') {
			$scope.report_result.REPORT_LIST[report_index].KW_CLASSIFICATION_2DEPTH_LIST = $scope.kw_classification_1depth_obj[report_index].SUB_CLASSIFICATION_LIST;
			
			angular.forEach($scope.report_result.REPORT_LIST[report_index].KW_CLASSIFICATION_2DEPTH_LIST, function(option) {
				if (init_kw_classification_2depth === option.VALUE) {
					$scope.kw_classification_2depth_obj[report_index] = option;
					return;
				}
			});
			
			// 2 depth 변수 없을 시 로직 진행 중단
			if ($scope.kw_classification_2depth_obj[report_index] == undefined) {
				return false;
			}
			
			// 3 depth KW_CLASSIFICATION SELECTBOX SELECTED 설정
			if ($scope.kw_classification_2depth_obj[report_index].HAS_SUB_YN == 'Y') {
				$scope.report_result.REPORT_LIST[report_index].KW_CLASSIFICATION_3DEPTH_LIST = $scope.kw_classification_2depth_obj[report_index].SUB_CLASSIFICATION_LIST;
				
				angular.forEach($scope.report_result.REPORT_LIST[report_index].KW_CLASSIFICATION_3DEPTH_LIST, function(option) {
					if (init_kw_classification_3depth === option.VALUE) {
						$scope.kw_classification_3depth_obj[report_index] = option;
						return;
					}
				});
			}
		}
	};
	
	// Filter default setting
	$scope.setDefaultFilter = function(report_index, filter_index) {
		// filter 변수가 있는 경우에만 기본값 설정
		if (!$scope.aBox.FILTER || Object.keys($scope.aBox.FILTER).length === 0) { return false; }
		var _param_filter_list = $scope.aBox.FILTER;
		var filter_list = [];
		var bTF = true;
		
		// 필터 목록 변수 설정
		switch(filter_index) {
		case 1:
			filter_list = $scope.template_list[report_index].FILTER_GROUP_SET.SUB;
			break;
		case 2:
			if (!$scope.filter_obj[report_index].filter_1) return false;
			filter_list = $scope.filter_obj[report_index].filter_1.SUB;
			break;
		case 3:
			if (!$scope.filter_obj[report_index].filter_2) return false;
			filter_list = $scope.filter_obj[report_index].filter_2.SUB;
			break;
		}
		
		// 뎁스별 필터 목록 반복
		angular.forEach(filter_list, function(filter) {
			// 파라미터 filter 목록에 존재하는 경우
			if (_param_filter_list[filter.FILTERID]) {
				$scope.filter_obj[report_index]['filter_' + filter_index] = filter;
				// END_FILTER인 경우
				if (filter.HAS_SUB === 'FALSE') {
					$scope.filter_obj[report_index].end_filter = filter;
				}
				return false; // break;
			}
		});
		
	};
	
	// Selected filter default setting
	$scope.setDefaultSelectedFilter = function(report_index) {
		// filter 변수가 있는 경우에만 기본값 설정
		if (!$scope.aBox.FILTER || Object.keys($scope.aBox.FILTER).length === 0) { return false; }
		
		var _aBox = $scope.aBox; // aBox 객체
		var _template_obj = $scope.template_list[report_index]; // Template 객체
		var _filter_obj = $scope.filter_obj[report_index]; // Filter 객체
		var _filter_type; // Filter 유형
		var _filter_option_set = _template_obj.FILTER_OPTION_SET[_filter_obj.end_filter.FILTER_UI_TYPE]; // Filter Option Set
		
		/* End Filter의 Filter Type이 Option List가 필요한 경우
		 * 즉, Filter Option Set에 존재하는  Filter Type인 경우 로직 수행 */
		if (_filter_option_set) {
			_filter_type = _template_obj.FILTER_OPTION_SET[_filter_obj.end_filter.FILTER_UI_TYPE].FILTER_TYPE;
		}
		
		switch (_filter_type) {
		case 'SELECT':
			angular.forEach(_filter_option_set.OPTION_LIST, function(option) {
				if (_aBox.FILTER_VALUE === option.VALUE) {
					_filter_obj.selected_filter = option;
					return false;
				}
			});
			break;
			
		case 'RANGE':
			// deep url 있을때
			if (_aBox.FILTER_VALUE_FROM || _aBox.FILTER_VALUE_TO ) {
				angular.forEach(_filter_option_set.OPTION_LIST, function(option) {
					if (_aBox.FILTER_VALUE_FROM == option.VALUE[0] || _aBox.FILTER_VALUE_TO == option.VALUE[1]) {
						_filter_obj.selected_filter = option;
						return false;
					}
				});
			}
			// deep url 없을때
			else {
				_filter_obj.selected_filter = _filter_option_set.OPTION_LIST[0]; // 첫번째 Option 선택
			}	
			_filter_obj.selected_filter_from = _aBox.FILTER_VALUE_FROM;
			_filter_obj.selected_filter_to = _aBox.FILTER_VALUE_TO;
			
			break;

		default: // 보통 Input Box
			_filter_obj.selected_filter = _aBox.FILTER_VALUE;
			break;
		}
		
	};
	
	// Order default setting for deep url
	$scope.setDefaultOrder = function(report_index) {
		// ORDER_KEY 변수가 있는 경우에만 기본값 설정
		if (!$scope.aBox.ORDER_KEY) { return false; }
		
		$scope.paging_obj[report_index].order_key = $scope.aBox.ORDER_KEY; // 정렬 키 초기화
		$scope.paging_obj[report_index].order_type = $scope.aBox.ORDER_TYPE; // 정렬 유형 초기화
	};
	
	// TODO VALUE는 임시로 지정해놓음
	$scope.excel_list = [
		{VALUE : 'S', NAME : $scope.locale_result.REPORT_SELECTED_PATENTS},
		{VALUE : 'A', NAME : $scope.locale_result.REPORT_ALL_PATENTS}
	];
	
	// 첫 로딩 시 변수 세팅
	$scope.setVariables = function() {		

		var agent = $window.navigator.userAgent.toLowerCase();
		if ( ($window.navigator.appName == 'Netscape' && agent.indexOf('trident') != -1) || (agent.indexOf("msie") != -1)) {
			$scope.is_ie = true;
		}
		
		/* reuse parameter setting */
		if (!$scope.report_result.REUSE_PARAM || $scope.report_result.REUSE_PARAM.length === 0) { return false; }
		var reuse_param_list = $scope.report_result.REUSE_PARAM;
		var key_list = key_list = Object.keys($scope.report_result.REUSE_PARAM);
		
		angular.forEach(key_list, function(key) {
			// 동적 언어 파라미터 설정을 위해 Scope 변수에 언어 파라미터 할당
			if (key === 'UI_LANG' || key === 'LOCALE' || key === 'LANG') {
				$scope[key.toLowerCase()] = reuse_param_list[key];
			}
		});
		
		/* hover시 메뉴 목록 출력을 위한 변수 */
		$scope.hover_menuid_1depth = $scope.report_result.ACTIVE_MENUID_1DEPTH;
		$scope.hover_menuid_2depth = $scope.report_result.ACTIVE_MENUID_1DEPTH;
		$scope.hover_menuid_3depth = $scope.report_result.ACTIVE_MENUID_3DEPTH;
		
		/* data lang 설정 */
		angular.forEach($scope.data_lang_list, function(data_lang) {
			if (data_lang.VALUE === $scope.aBox.LANG) {
				$scope.data_lang = data_lang;
			}
		});
		
		/* 기술 카테고리 초기화 로직 */
		// 하위 카테고리 출력 유형 초기화
		if ($scope.report_result.CATEGORYDRILLDOWN_UI_EXIST_YN ==='Y') {
			$scope.sub_category_type = 'block';
		}
		
		// report_result가 없는 경우 로직 중단
		if (!$scope.report_result) { return false; }
		
		angular.forEach($scope.report_result.REPORT_LIST, function(report, idx) {
			/* TOP_RESULT length setting */
			report.TOP_RESULT_SIZE = Object.keys(report.TOP_RESULT).length;
			
			/* filter and paging and excel setting */
			// 분석결과별 filter object 생성
			$scope.filter_obj[idx] = {};
			
			// 분석결과 목록의 페이징 기본값을 1페이지 20개(목록개수)로 초기화
			$scope.paging_obj[idx] = {};
			$scope.paging_obj[idx].num = 1;
			$scope.paging_obj[idx].limit = report.REQUEST_PARAM.LIMIT;
			
			// 목록개수는 PAGE_UI를 사용하는 경우에만 설정
//			if (report.PAGE_UI_TOSHOW_YN === 'Y') {
//				$scope.paging_obj[idx].limit = $scope.template_list[idx].REQUIRED.LIMIT;
//			}
			// 비로그인 시에도 분석 결과가 1개 이상 나오는게 있고 ajax 요청이나 엑셀다운로드시 파라미터로 limit가 필요하여 강제 설정
//			if ($scope.aBox.loginPublicSeq) {	
//				$scope.paging_obj[idx].limit = $scope.aBox.LIMIT ? $scope.aBox.LIMIT : $scope.template_list[idx].REQUIRED.LIMIT;
//			}
//			else {
//				$scope.paging_obj[idx].limit = $scope.template_list[idx].REQUIRED.NONLOGINUSER_MAXROW_LIMIT;
//			}
			
			// 엑셀 다운로드 관련 변수 초기화
			$scope.excel_obj[idx] = {};
			$scope.excel_obj[idx].excel_type = $scope.excel_list[0];
			
			/* DISPLAY_TYPE에 따라 setting */
			// DISPLAY_TYPE이 CATEGORY인 경우 result_category_type 초기화
			if (report.DISPLAY_TYPE === 'CATEGORY') {
				report.result_category_type = 'list';
			}
			
			// chart_size_type 초기화
			report.chart_size_type = 'DEFAULT'; // DEFAULT, EXPAND, HIGH
		});
	};
	
	// 현재 hover한 메뉴 id 저장 함수
	$scope.changeHoverMenuId = function(menuid_depth, hover_menuid) {
		$scope['hover_menuid_' + menuid_depth + 'depth'] = hover_menuid;
	};
	
	// 메뉴 hover할 경우 출력 여부 결정 함수
	$scope.toggleMenuDepthList = function(menuid, hover_menuid) {
		
		// 대시보드 일 경우에는 하위 메뉴 출력 안함
		if (menuid.indexOf('_DASHBOARD') != -1) {
			return false;
		}
		
		// hover한 메뉴 아이디가 하위 목록일 경우 출력
		if (menuid == hover_menuid) {
			return true;
		} 
		
		return false;
		
	};
	
	// (카테고리가 포함되어있는 분석결과) 하위 카테고리 정렬
	$scope.getSortingResultInSubCate = function(order_condition, order_type) {
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		// parameter setting
		var param_obj = {
			CATE_TYPE : $scope.report_result.CATE_INFO.CATE_TYPE,
			CATEID : $scope.report_result.CATE_INFO.CATEID,
			TCD_CATEGORY_REL : $scope.report_result.CATE_INFO.TCD_CATEGORY_REL,
			TCD_CATEGORY_PATH : $scope.report_result.CATE_INFO.TCD_CATEGORY_PATH,
			TBL_NAMES_ML_CATEGORY : $scope.report_result.CATE_INFO.TBL_NAMES_ML_CATEGORY,
			TIP_FEA_CATEGORY : $scope.report_result.CATE_INFO.TIP_FEA_CATEGORY,
			CATE_MENUID_3DEPTH : $scope.report_result.CATE_INFO.MENUID_3DEPTH,
			CATE_INPUTITEM_VARSET : $scope.report_result.CATE_INFO.INPUTITEM_VARSET,
			orderCondition : order_condition,	// 정렬조건
			orderType : order_type	// 정렬 유형
		};
		
		angular.forEach($scope.report_result.REUSE_PARAM, function(value, key) {
			param_obj[key] = value;
		});
		
		// 하위 카테고리 정렬
		ReportService.getSortingResultInSubCate(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				// 데이터 바인딩
				$scope.report_result.SUB_CATE_LIST = result.SUB_CATE_LIST;
				
			} else {
				$scope.alert_on('red', result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
		
	// 분석결과 DISPLAY_TYPE TABLE 형식 랜더링
	$scope.setTableFormat = function(report) {
		
		angular.forEach(report.HEADER_LIST, function(header, header_idx) {
			// 마지막 헤더(가장 오른쪽)의 값은 병합하지 않음
			if (report.HEADER_LIST.length === (header_idx + 1)) { return false; }
			
			// angularjs에 의해 추가된 class에 접근하기 위해 $timeout 활용
			$timeout(function() {
				var prev_el = '';
				var el_list = angular.element('.el-td-' + header_idx);	// column별 elementsb
				
				angular.forEach(el_list, function(el, idx) {
					var current_el = angular.element(el);
					var text = current_el.text().trim();
					
					// 가장 첫번째 row
					if (idx === 0) {
						prev_el = current_el;
					}
					// 다른 내용인 경우 병합 안함
					else if (prev_el.text().trim() !== text) {
						prev_el = current_el;
					}
					// 같은 내용인 경우 병합
					else if (prev_el.text().trim() === text) {
						// 속성에 rowspan이 이미 있는 경우 (병합이 이미 한번 이상 된 경우)
						if (prev_el.attr('rowspan')) {
							prev_el.attr('rowspan', Number(prev_el.attr('rowspan')) + 1);							
						}
						// 속성에 rowspan이 없는 경우 (처음 병합하는 경우)
						else {
							prev_el.attr('rowspan', 2);
						}
						
						current_el.remove();	// 같은 내용의 element를 제거
					}
				});
			}, 0);
		});
	};
	
	// Filter Change Event
	$scope.changeFilter = function(selected_filter, depth, report_index) {
		
		// 말단 FILTER인 경우
		if (selected_filter && selected_filter.HAS_SUB === 'FALSE') {
			$scope.filter_obj[report_index].end_filter = selected_filter;	// 최종필터 설정
		}
		// 말단 FILTER가 아닌 경우
		else {
			$scope.filter_obj[report_index].end_filter = undefined;	// 최종 필터는 undefined로 초기화
			$scope.filter_obj[report_index]['filter_' + depth] = selected_filter;	// depth별 selected_filter 설정
			
			// 하위 depth의 filter들을 초기화
			while (depth < 3) {
				depth++;
				$scope.filter_obj[report_index]['filter_' + depth] = undefined;
			}
		}
		
		$scope.filter_obj[report_index].selected_filter = undefined;
		$scope.filter_obj[report_index].selected_filter_from = undefined;
		$scope.filter_obj[report_index].selected_filter_to = undefined;
		
	};
	
	// 최종 Filter Chnage Event
	$scope.changeFinalFilter = function(selected_filter, object_name, report_index) {
		
		// VALUE가 object형 인것 (FILTER UI가 RANGE)
		if (selected_filter && typeof(selected_filter.VALUE) === 'object') {
			$scope.filter_obj[report_index].selected_filter_from = selected_filter.VALUE[0];
			$scope.filter_obj[report_index].selected_filter_to = selected_filter.VALUE[1];
		}
	};
	
	// 필터 적용
	$scope.applyFilter = function(report_index) {
		// 필터 선택 또는 입력 여부 검증
		if (!$scope.filter_obj[report_index].selected_filter) {
			$scope.alert_on('red', '필터를 선택 또는 입력해주세요.');
			return false;
		}
		
		// VALUE가 object형 인것 (FILTER UI가 RANGE)
		if (typeof($scope.filter_obj[report_index].selected_filter.VALUE) === 'object') {
			// 양쪽 모두 입력되어있는 상태에서 from에 있는 값이 to보다 클 경우
			if ($scope.filter_obj[report_index].selected_filter_from && $scope.filter_obj[report_index].selected_filter_to && Number($scope.filter_obj[report_index].selected_filter_from) > Number($scope.filter_obj[report_index].selected_filter_to)) {
				$scope.alert_on('red', '잘못된 필터값입니다.');
				return false;
			}
		}
		
		// 페이징 초기화
		clearPaging(report_index);
		
		$scope.getSingleReportResult(report_index);
	};
	
	// 필터 초기화
	$scope.resetFilter = function(reportIndex) {
		$scope.filter_obj[reportIndex] = {}; // 해당 필터 객체 초기화
		clearPaging(reportIndex); // 페이징 초기화
		$scope.getSingleReportResult(reportIndex); // 분석결과 조회
	};
	
	// 최종 필터 Input Box 엔터 입력 이벤트
	$scope.keyupFinalFilter = function(e, report_index) {
		var key = e.which | e.keyCode;
		if (key === 13) {
			$scope.applyFilter(report_index);
		}
	};
	
	// 분석결과 전체 체크박스 변경 이벤트
	$scope.changeReportResultCheckAll = function(report_index) {
		var report = $scope.report_result.REPORT_LIST[report_index];
		
		angular.forEach(report.RESULT_LIST, function(result) {
			result.IS_CHECKED = report.IS_CHECK_ALL;
		});
	};
	
	// 분석결과 개별 체크박스 변경 이벤트
	$scope.changeReportResultCheckIndi = function(report_index) {
		var report = $scope.report_result.REPORT_LIST[report_index];
		var is_check_all = true; // 전체 체크 여부
		
		// 전체 체크 여부 검증
		angular.forEach(report.RESULT_LIST, function(result) {
			if (!result.IS_CHECKED) {
				is_check_all = false;
				return;
			}
		});
		
		report.IS_CHECK_ALL = is_check_all;
	};
	
	// 분석결과 전체/선택 셀렉트 박스 "전체" 선택시 체크 일괄 해제 함수
	$scope.changeSelectedCheckBox = function(report_index) {
		var report = $scope.report_result.REPORT_LIST[report_index];
		var selected_excel_type = $scope.excel_obj[report_index].excel_type;
		
		if (selected_excel_type.VALUE === 'A') {
			report.IS_CHECK_ALL = false; // 전체 체크 해제
			
			// 각 체크박스 해제
			angular.forEach(report.RESULT_LIST, function(result) {
				result.IS_CHECKED = false;
			});
		}
	};
	
	// 분석결과 컬럼별 정렬
	$scope.getSortingResultInReport = function(key, report_index) {
		// 이미 정렬된 key가 있는경우
		if ($scope.paging_obj[report_index].order_key) {
			// 정렬된 key와 현재 정렬할 key가 같은 경우
			if ($scope.paging_obj[report_index].order_key === key) {
				if ($scope.paging_obj[report_index].order_type === 'DESC') {
					$scope.paging_obj[report_index].order_type = 'ASC';
				} else {
					$scope.paging_obj[report_index].order_key = '';
					$scope.paging_obj[report_index].order_type = 'DESC';
				}
			}
			// 정렬된 key와 현재 정렬할 key가 다른 경우
			else {
				$scope.paging_obj[report_index].order_key = key;
				$scope.paging_obj[report_index].order_type = 'DESC';
			}
		}
		// 정렬된 key가 없는 경우
		else {
			$scope.paging_obj[report_index].order_key = key;
			$scope.paging_obj[report_index].order_type = 'DESC';
		}
		
		$scope.paging_obj[report_index].num = 1;	// 페이지 초기화
		$scope.getSingleReportResult(report_index);
	};
	
	// 출력 목록 개수 버튼 클릭 이벤트
	$scope.clickRowSize = function(report_index, limit, $event) {
		$scope.paging_obj[report_index].num = 1;	// 페이지 초기화
		$scope.paging_obj[report_index].limit = limit;
		$scope.getSingleReportResult(report_index);
	};
	
	// 페이징
	$scope.getPage = function(num, report_index) {
		$scope.paging_obj[report_index].num = num;
		$scope.getSingleReportResult(report_index);
	};
	
	// 왼쪽, 오른쪽 페이징
	$scope.getPageLeftRight = function(direction, report_index) {
		// 왼쪽 페이징
		if (direction === 'left') {
			// 현재 페이지가 1페이지와 같거나 작을 경우 로직 중단
			if ($scope.paging_obj[report_index].num <= 1) { return false; }
			
			$scope.paging_obj[report_index].num--;
		}
		// 오른쪽 페이징
		else {
			// 현재 페이지에 데이터가 없을 경우 로직 중단
			var result_list = $scope.report_result.REPORT_LIST[report_index].RESULT_LIST;
			if (!result_list || result_list.length === 0) { return false; }
			
			// 다음 데이터가 없을거라 확신되는 경우 로직 중단
			var limit = Number($scope.paging_obj[report_index].limit);
			if (result_list.length < limit) { return false; }
			
			$scope.paging_obj[report_index].num++;
		}
		
		$scope.getSingleReportResult(report_index);
	};
	
	// DISPLAY_TYPE이 CATEGORY인 경우 카테고리 텍스트 클릭 이벤트
	$scope.getSubCate = function(cate_id, report_index, has_sub_yn) {
		
		if(has_sub_yn == 'N'){
			return false;
		}
		
		$scope.clicked_cateid = cate_id;
		$scope.getSingleReportResult(report_index);
	};
	
	// DISPLAY_TYPE이 CATEGORY인 경우 기술 카테고리 버튼 클릭 이벤트
	$scope.clickCateLinkButton = function(sub_result) {
		
		var cate_link = null;
		
		if (sub_result['TECHCATE']) {
			cate_link = sub_result['TECHCATE'].LINK;  
		}
		else if (sub_result['PROCATE']) {
			cate_link = sub_result['PROCATE'].LINK;
		}
		else if (sub_result['MATCATE']) {
			cate_link = sub_result['MATCATE'].LINK;
		}
		
		if (cate_link) {
			$window.open(CONTEXT.HOME + '/report/reportResult.hs?' + cate_link, '_blank');
		}
		
	};
	
	// DISPLAY_TYPE이 CATEGORY인 경우 기술카테고리 breadcrumb 클릭 이벤트
	$scope.clickUpperCategoryName = function(cate_obj, report_index) {
		
		if (cate_obj) {
			$scope.clicked_cateid = cate_obj.CATEID;
		} else {
			$scope.clicked_cateid = undefined;
		}
		$scope.getSingleReportResult(report_index);
	};
	
	// 분석결과 필터 및 페이징 적용한 결과 조회
	$scope.getSingleReportResult = function(report_index) {
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var selected_menuid_4depth = $scope.report_result.REPORT_LIST[report_index].MENUID_4DEPTH;
		var template_json = '';
		
		angular.forEach($scope.template_list, function(template_obj) {
			if (template_obj.REQUIRED.MENUID_4DEPTH === selected_menuid_4depth) {
				template_json = angular.toJson(template_obj);
				return false;
			}
		});
		
		// parameter setting
		var param_obj = {
			REPORT_INDEX : report_index,
			TEMPLATE_JSON : template_json
		};
		
		// REUSE_PARAM 값 세팅
		angular.forEach($scope.report_result.REUSE_PARAM, function(value, key){
			if (key === 'LANG') {
				param_obj[key] = ($scope.data_lang ? $scope.data_lang.VALUE : value);
			}
			else {
				param_obj[key] = value;
			}
		});
		
		// FILTER가 존재하는 경우
		if ($scope.filter_obj[report_index].selected_filter) {
			// FILTER UI가 RANGE인 경우
			if (typeof($scope.filter_obj[report_index].selected_filter.VALUE) === 'object') {
				param_obj['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR + '_FROM'] = $scope.filter_obj[report_index].selected_filter_from;
				param_obj['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR + '_TO'] = $scope.filter_obj[report_index].selected_filter_to;
			}
			// FILTER UI가 SELECT 혹은 INPUTBOX인 경우
			else {
				if (typeof($scope.filter_obj[report_index].selected_filter) === 'string') {
					param_obj['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR] = $scope.filter_obj[report_index].selected_filter;
				} else {
					param_obj['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR] = $scope.filter_obj[report_index].selected_filter.VALUE;
				}
			}
		}
		
		// RELLOCALE이 있는 경우
		if ($scope.rellocale_obj[report_index]) {
			param_obj['RELLOCALE'] = $scope.rellocale_obj[report_index];
		}
		
		// RE_LOCALE이 있는 경우
		if ($scope.re_locale_obj[report_index]) {
			param_obj['RE_LOCALE'] = $scope.re_locale_obj[report_index];
		}
		
		// KW_GROUP이 있는 경우
		if ($scope.kw_group_obj[report_index]) {
			param_obj['KW_GROUP_YN'] = $scope.kw_group_obj[report_index].VALUE;
		}
		
		// KW_CLASSIFICATION 1 DEPTH 가 있는 경우
		if ($scope.kw_classification_1depth_obj[report_index]) {
			param_obj['KW_CLASSIFICATION_1DEPTH'] = $scope.kw_classification_1depth_obj[report_index].VALUE;
		}
		
		// KW_CLASSIFICATION 2 DEPTH 가 있는 경우
		if ($scope.kw_classification_2depth_obj[report_index]) {
			param_obj['KW_CLASSIFICATION_2DEPTH'] = $scope.kw_classification_2depth_obj[report_index].VALUE;
		}
		
		// KW_CLASSIFICATION 3 DEPTH 가 있는 경우
		if ($scope.kw_classification_3depth_obj[report_index]) {
			param_obj['KW_CLASSIFICATION_3DEPTH'] = $scope.kw_classification_3depth_obj[report_index].VALUE;
		}
		
		// 정렬 조건이 있는 경우
		if ($scope.paging_obj[report_index].order_key) {
			param_obj.ORDER_KEY = $scope.paging_obj[report_index].order_key;
			param_obj.ORDER_TYPE = $scope.paging_obj[report_index].order_type;
		}
		
		// 페이징을 사용하는 경우
		if ($scope.report_result.REPORT_LIST[report_index].PAGE_UI_TOSHOW_YN === 'Y') {
			// 목록개수 파라미터가 있는 경우
			if ($scope.paging_obj[report_index].limit) {
				param_obj.LIMIT = $scope.paging_obj[report_index].limit;
			}
			
			// 페이징이 있는 경우
			if ($scope.paging_obj[report_index].num) {
				param_obj.NUM = $scope.paging_obj[report_index].num;
			}
		}
		else {
			param_obj.LIMIT = $scope.report_result.REPORT_LIST[report_index].REQUEST_PARAM.LIMIT;
			param_obj.NUM = 1;
		}
		
		// DISPLAY_TYPE이 CATEGORY인 경우
		if ($scope.report_result.REPORT_LIST[report_index].DISPLAY_TYPE === 'CATEGORY') {
			param_obj.CONCATE_PID = $scope.clicked_cateid;
			param_obj.PROCATE_PID = $scope.clicked_cateid;
			param_obj.MATCATE_PID = $scope.clicked_cateid;
			param_obj.TECHCATE_PID = $scope.clicked_cateid;
			param_obj.CPC_PID = $scope.clicked_cateid;
			param_obj.IPC_PID = $scope.clicked_cateid;
		}
		
		// 분석결과 필터 및 페이징 적용한 결과 로딩
		ReportService.getReportResultByTrigger(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				
				var current_report = $scope.report_result.REPORT_LIST[report_index];
				var result_report = result.reportResult.REPORT_LIST[0];
				
				// 결과가 있는 경우
				if (result_report && result_report.length !== 0) {
					current_report.RESULT_LIST = result_report.RESULT_LIST; // 해당 분석결과 업데이트
					// 차트가 있는 경우
					if (result_report.CHART_LIST && result_report.CHART_LIST.length > 0) {
						current_report.CHART_LIST = result_report.CHART_LIST; 
					}
				}
				// 결과가 없는 경우
				else {
					current_report.RESULT_LIST = undefined;	// 해당 분석결과 업데이트
				}
				
				current_report.TOTAL_COUNT = result_report.TOTAL_COUNT; // 전체 개수
				current_report.HEADER_LIST = result_report.HEADER_LIST; // 헤더 목록
				current_report.HEADER_SET = result_report.HEADER_SET; // 헤더 집합
				current_report.PAGING_HTML = result_report.PAGING_HTML; // 페이징 업데이트
				
				// 상위 카테고리 목록이 있는 경우
				if (result_report.UPPER_CATEGORY_LIST) {
					current_report.UPPER_CATEGORY_LIST = result_report.UPPER_CATEGORY_LIST; // 상위 카테고리 목록
				} else {
					current_report.UPPER_CATEGORY_LIST = undefined;
				}
				
				// chart rendering
				if (result_report.CHART_USE_YN === 'Y' && result_report.RESULT_LIST.length > 0) {
					if ($scope.re_locale_obj[report_index] !== 'ALL') {
						$timeout(function() {
							$scope.setChartData(current_report, report_index);
						}, 0);
					} 
					// RE_LOCALE 값이 ALL인 경우는 TREND 차트가 아니면 출력안함
					else {
						if (result_report.CHART_LIST.length > 0 && result_report.CHART_LIST[0].CHART_TYPE === 'TREND') {
							$timeout(function() {
								$scope.setChartData(current_report, report_index);
							}, 0);
						}
					}
				}
				
				// RE_LOCALE 설정시
				if ($scope.re_locale_obj[report_index]) {
					// 분석정보언어 Selectbox Highlight 및 국가선택 Selectbox Tooltip show
					if ($scope.is_change_relocale) {
						$scope.triggerViewEventForChangeLocale();
						$scope.is_change_relocale = false; // 초기화
					}
				}
				
				// Annotation 설정
				$scope.setReportAnnotation();
				
			} else {
				if (result.REPL_CD === '050108') {
					var url_encoded_str = encodeURIComponent($location.absUrl());
					$window.location.href = '/login/loginForm.hs?reportResultReferer=' + url_encoded_str;
				}
				else if (result.REPL_CD === '050109') {					
					$scope.alert_on('red', result.REPL_MSG);
					setTimeout(function() {
						history.back();
					}, 1000);
					
				} 
				else {
					$scope.alert_on('red', result.REPL_MSG);
				}
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 국가 선택(RE_LOCALE) 변경 시 발생 event function
	$scope.triggerViewEventForChangeLocale = function() {
		angular.element('#data_lang_select_wrap').addClass('highlight');
		angular.element('#re_locale_comment').show();
		
		if ($scope.re_locale_timeout) {
			// 기존 timeout function은 삭제
			$timeout.cancel($scope.re_locale_timeout)
		}
		
		$scope.re_locale_timeout = $timeout(function() {
			angular.element('#data_lang_select_wrap').removeClass('highlight');
			angular.element('#re_locale_comment').hide(1000);
		}, 3000);
	};
	
	// 데이터 번역 언어 변경 요청
	$scope.changeDataLang = function(url, data_lang) {
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		// parameter setting
		var param_obj = {
			MENUID_3DEPTH : $scope.aBox.MENUID_3DEPTH,
			INPUTITEM_VARSET : $scope.aBox.INPUTITEM_VARSET,
			KW : $scope.aBox.KW,
			CRH : $scope.aBox.CRH,
			CLI : $scope.aBox.CLI,
			AP : $scope.aBox.AP,
			TECHCATE : $scope.aBox.TECHCATE,
			PROCATE : $scope.aBox.PROCATE,
			MATCATE : $scope.aBox.MATCATE,
			INV : $scope.aBox.INV,
			AG : $scope.aBox.AG,
			LOCALE : $scope.aBox.LOCALE,
			UI_LANG : $scope.aBox.UI_LANG,
			LANG : data_lang.VALUE
		};
		
		// 설정한 분석정보언어로 REUSE_PARAM의 LANG 변경
		$scope.report_result.REUSE_PARAM.LANG = data_lang.VALUE;
		
		// 설정한 분석정보언어로 template 값 변경
		angular.forEach($scope.template_list, function(template_obj, report_index) {
			
			template_obj.REQUIRED.LANG = data_lang.VALUE;
			
			// FILTER가 존재하는 경우
			if ($scope.filter_obj[report_index].selected_filter) {
				// FILTER UI가 RANGE인 경우
				if (typeof($scope.filter_obj[report_index].selected_filter.VALUE) === 'object') {
					template_obj.OPTIONAL['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR + '_FROM'] = $scope.filter_obj[report_index].selected_filter_from;
					template_obj.OPTIONAL['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR + '_TO'] = $scope.filter_obj[report_index].selected_filter_to;
				}
				// FILTER UI가 SELECT 혹은 INPUTBOX인 경우
				else {
					if (typeof($scope.filter_obj[report_index].selected_filter) === 'string') {
						template_obj.OPTIONAL['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR] = $scope.filter_obj[report_index].selected_filter;
					} else {
						template_obj.OPTIONAL['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR] = $scope.filter_obj[report_index].selected_filter.VALUE;
					}
				}
			}
			
			// RELLOCALE이 있는 경우
			if ($scope.rellocale_obj[report_index]) {
				template_obj.OPTIONAL['RELLOCALE'] = $scope.rellocale_obj[report_index];
			}
			
			// RE_LOCALE이 있는 경우
			if ($scope.re_locale_obj[report_index]) {
				template_obj.REQUIRED['RE_LOCALE'] = $scope.re_locale_obj[report_index];
			}
			
			// KW_GROUP이 있는 경우
			if ($scope.kw_group_obj[report_index]) {
				template_obj.REQUIRED['KW_GROUP_YN'] = $scope.kw_group_obj[report_index].VALUE;
			}
			
			// KW_CLASSIFICATION 1 DEPTH 가 있는 경우
			if ($scope.kw_classification_1depth_obj[report_index]) {
				template_obj.OPTIONAL['KW_CLASSIFICATION_1DEPTH'] = $scope.kw_classification_1depth_obj[report_index].VALUE;
			}
			
			// KW_CLASSIFICATION 2 DEPTH 가 있는 경우
			if ($scope.kw_classification_2depth_obj[report_index]) {
				template_obj.OPTIONAL['KW_CLASSIFICATION_2DEPTH'] = $scope.kw_classification_2depth_obj[report_index].VALUE;
			}
			
			// KW_CLASSIFICATION 3 DEPTH 가 있는 경우
			if ($scope.kw_classification_3depth_obj[report_index]) {
				template_obj.OPTIONAL['KW_CLASSIFICATION_3DEPTH'] = $scope.kw_classification_3depth_obj[report_index].VALUE;
			}
			
			// 정렬 조건이 있는 경우
			if ($scope.paging_obj[report_index].order_key) {
				template_obj.OPTIONAL.ORDER_KEY = $scope.paging_obj[report_index].order_key;
				template_obj.OPTIONAL.ORDER_TYPE = $scope.paging_obj[report_index].order_type;
			}
			
			// 페이징을 사용하는 경우
			if ($scope.report_result.REPORT_LIST[report_index].PAGE_UI_TOSHOW_YN === 'Y') {
				
				// 목록개수 파라미터가 있는 경우
				if ($scope.paging_obj[report_index].limit) {
					template_obj.REQUIRED.LIMIT = $scope.paging_obj[report_index].limit;
				}
				
				// 페이징이 있는 경우
				if ($scope.paging_obj[report_index].num) {
					template_obj.REQUIRED.NUM = $scope.paging_obj[report_index].num;
				}
			}
			
			// DISPLAY_TYPE이 CATEGORY인 경우
			if ($scope.report_result.REPORT_LIST[report_index].DISPLAY_TYPE === 'CATEGORY') {
				param_obj.CONCATE_PID = $scope.clicked_cateid;
				param_obj.PROCATE_PID = $scope.clicked_cateid;
				param_obj.MATCATE_PID = $scope.clicked_cateid;
				param_obj.TECHCATE_PID = $scope.clicked_cateid;
				param_obj.CPC_PID = $scope.clicked_cateid;
				param_obj.IPC_PID = $scope.clicked_cateid;
			}
		});
		
		// 템플릿 추가
		param_obj['TEMPLATE_JSON'] = angular.toJson($scope.template_list);	
		
		// 분석결과 필터 및 페이징 적용한 결과 로딩
		ReportService.getReportResultByTrigger(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				angular.forEach($scope.report_result.REPORT_LIST, function(current_report, report_index) {
					var current_report = $scope.report_result.REPORT_LIST[report_index];
					var result_report = result.reportResult.REPORT_LIST[report_index];
					
					// 결과가 있는 경우
					if (result.reportResult.REPORT_LIST[report_index]) {
						current_report.RESULT_LIST = result_report.RESULT_LIST; // 해당 분석결과 업데이트
					}
					// 결과가 없는 경우
					else {
						current_report.RESULT_LIST = undefined;	// 해당 분석결과 업데이트
					}
					
					current_report.TOTAL_COUNT = result_report.TOTAL_COUNT; // 전체 개수
					current_report.HEADER_LIST = result_report.HEADER_LIST; // 헤더 목록
					current_report.HEADER_SET = result_report.HEADER_SET; // 헤더 집합
					current_report.PAGING_HTML = result_report.PAGING_HTML; // 페이징 업데이트
					
					// 상위 카테고리 목록이 있는 경우
					if (result_report.UPPER_CATEGORY_LIST) {
						current_report.UPPER_CATEGORY_LIST = result_report.UPPER_CATEGORY_LIST; // 상위 카테고리 목록
					} else {
						current_report.UPPER_CATEGORY_LIST = undefined;
					}
					
					// chart rendering
					if (result_report.CHART_USE_YN === 'Y' && result_report.RESULT_LIST.length > 0) {
						$timeout(function() {
							$scope.setChartData(current_report, report_index);
						}, 0)
					}
				});
				
			} else {
				if (result.REPL_CD === '050108') {
					var url_encoded_str = encodeURIComponent($location.absUrl());
					$window.location.href = '/login/loginForm.hs?reportResultReferer=' + url_encoded_str;
				}
				else if (result.REPL_CD === '050109') {
					$scope.alert_on('red', result.REPL_MSG);
					setTimeout(function() {
						history.back();
					}, 1000);
				} 
				else {
					$scope.alert_on('red', result.REPL_MSG);
				}
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 비로그인 상태로 홈이 아닌 메뉴 클릭 함수
	$scope.nonLoginMenu = function() {
		$scope.alert_on('red', '로그인 후 이용해주세요.');
		var url_encoded_str = encodeURIComponent($location.absUrl());
		setTimeout(function() {
			$window.location.href = '/login/loginForm.hs?reportResultReferer=' + url_encoded_str;
		}, 1000);
	};
	
	// 페이징 초기화 함수
	var clearPaging = function(report_index) {
		$scope.paging_obj[report_index].num = 1;
		$scope.paging_obj[report_index].limit = $scope.paging_obj[report_index].limit ? $scope.paging_obj[report_index].limit : $scope.template_list[report_index].REQUIRED.LIMIT;
	};
	
	// 키워드 계열 변경 이벤트
	$scope.changeKwClassification = function(depth, report_index) {
		
		// 키워드 계열 변경 시 하위 DEPTH 선택지 초기화
		if (depth == 1) {
			$scope.kw_classification_2depth_obj[report_index] = undefined;
			$scope.kw_classification_3depth_obj[report_index] = undefined;
			
			// 2 depth selectbox option 생성
			if($scope.kw_classification_1depth_obj[report_index]){
				$scope.report_result.REPORT_LIST[report_index].KW_CLASSIFICATION_2DEPTH_LIST = $scope.kw_classification_1depth_obj[report_index].SUB_CLASSIFICATION_LIST;
			} else {
				$scope.kw_classification_1depth_obj[report_index] = undefined;
			}
			
		} else if (depth == 2) {
			$scope.kw_classification_3depth_obj[report_index] = undefined;
			
			// 2 depth selectbox option 생성
			if($scope.kw_classification_2depth_obj[report_index]){
				$scope.report_result.REPORT_LIST[report_index].KW_CLASSIFICATION_3DEPTH_LIST = $scope.kw_classification_2depth_obj[report_index].SUB_CLASSIFICATION_LIST;
			} else{
				$scope.kw_classification_2depth_obj[report_index] = undefined;
			}	
		}
		
		$scope.reloadingSingleReport(report_index);
	};
	
	// 새창으로 보기 버튼 클릭 이벤트
	$scope.newWindowReport = function(report_index) {
		
		var report_result_url = CONTEXT.HOME + '/report/newWindowReport.hs';
		
		var report_result_param = {};
		var report = $scope.report_result.REPORT_LIST[report_index];
		var reuse_param = $scope.report_result.REUSE_PARAM;
		
		// REUSE_PARAM : LOCALE, INPUTITEM_VARSET, UI_LANG, LANG, MENUID_3DEPTH, REQUIRED PARAMETER(CRH=, TECHCATE=, KW=...)
		angular.forEach(reuse_param, function(value, key) {
			report_result_param[key] = value;
		});
		
		// KW_GROUP
		if ($scope.kw_group_obj[report_index]) {
			report_result_param['KW_GROUP_YN'] = $scope.kw_group_obj[report_index].VALUE;
		}
		
		// KW_CLASSIFICATION
		if ($scope.kw_classification_1depth_obj[report_index]) {
			report_result_param['KW_CLASSIFICATION_1DEPTH'] = $scope.kw_classification_1depth_obj[report_index].VALUE; 
		}
		if ($scope.kw_classification_2depth_obj[report_index]) {
			report_result_param['KW_CLASSIFICATION_2DEPTH'] = $scope.kw_classification_2depth_obj[report_index].VALUE; 
		}
		if ($scope.kw_classification_3depth_obj[report_index]) {
			report_result_param['KW_CLASSIFICATION_3DEPTH'] = $scope.kw_classification_3depth_obj[report_index].VALUE; 
		}
		
		// FILTER
		if ($scope.filter_obj[report_index].selected_filter) {
			var filter_list = [];
			
			// 선택한 필터 목록 추가
			if ($scope.filter_obj[report_index].filter_1) {
				filter_list.push($scope.filter_obj[report_index].filter_1);
			}
			if ($scope.filter_obj[report_index].filter_2) {
				filter_list.push($scope.filter_obj[report_index].filter_2);
			}
			if ($scope.filter_obj[report_index].filter_3) {
				filter_list.push($scope.filter_obj[report_index].filter_3);
			}
			
			// 필터 파라미터 만들기
			angular.forEach(filter_list, function(filter_obj, index) {
				
				// id가 end_filter와 같지 않으면 부모 필터(P_FILTER_n)
				if (filter_obj.FILTERID !== $scope.filter_obj[report_index].end_filter.FILTERID) {
					report_result_param['P_FILTER_' + (index+1)] = filter_obj.FILTERID;
				}
				// id가 end_filter와 같으면 적용필터 (FILTER_KEY, FILTER_VALUE)
				else {
					report_result_param['FILTER_KEY'] = filter_obj.FILTERID;

					// FILTER UI가 INPUTBOX인 경우
					if (typeof($scope.filter_obj[report_index].selected_filter) === 'string') {
						report_result_param['FILTER_VALUE'] = $scope.filter_obj[report_index].selected_filter;
					} else {
						// FILTER UI가 RANGE인 경우
						if (typeof($scope.filter_obj[report_index].selected_filter.VALUE) === 'object') {
							report_result_param['FILTER_VALUE_FROM'] = $scope.filter_obj[report_index].selected_filter_from;
							report_result_param['FILTER_VALUE_TO'] = $scope.filter_obj[report_index].selected_filter_to;
						}
						// FILTER UI가 SELECTBOX 인 경우
						else {
							report_result_param['FILTER_VALUE'] = $scope.filter_obj[report_index].selected_filter.VALUE;
						}
					}
				}
			});
		}
		
		// RE_LOCALE
		if ($scope.re_locale_obj[report_index]) {		
			report_result_param['RE_LOCALE'] = $scope.re_locale_obj[report_index]; 
		}
		
		// RELLOCALE
		if ($scope.rellocale_obj[report_index]) {		
			report_result_param['RELLOCALE'] = $scope.rellocale_obj[report_index]; 
		}
		
		// ORDER_KEY, ORDER_TYPE
		if ($scope.paging_obj[report_index].order_key) {
			report_result_param['ORDER_KEY'] = $scope.paging_obj[report_index].order_key;
		}
		if ($scope.paging_obj[report_index].order_type) {
			report_result_param['ORDER_TYPE'] = $scope.paging_obj[report_index].order_type;
		}
		
		// 리스트중 체크박스에서 개별 선택한 경우 생기는 파라미터
		var SELECTED_KEY = $scope.template_list[report_index].VARIABLE_CHOICE_ATTABLE;
		var SELECTED_VALUE = '';
		if(SELECTED_KEY){
			var count = 0;
			angular.forEach(report.RESULT_LIST, function(result) {
				if (result.IS_CHECKED) {
					SELECTED_VALUE += SELECTED_VALUE == '' ? '(' + result[SELECTED_KEY].VALUE : ',' + result[SELECTED_KEY].VALUE;
					count += 1;
				}
			});
			
			if(count > 0){
				SELECTED_VALUE += ')';
			} else{
				SELECTED_KEY = undefined;
			}
		}
		
		if(SELECTED_KEY != undefined){
			report_result_param['SELECTED_KEY'] = SELECTED_KEY;
			report_result_param['SELECTED_VALUE'] = SELECTED_VALUE;
		}
		
		report_result_url += '?' + $.param(report_result_param);
		
		$window.open(report_result_url, report_result_url, '_blank');
	};
	
	// 분석결과 엑셀 다운로드
	$scope.downloadExcel = function(report_index) {

		var selected_menuid_1depth = $scope.report_result.ACTIVE_MENUID_1DEPTH;
		var selected_menuid_2depth = $scope.report_result.ACTIVE_MENUID_2DEPTH;
		var selected_menuid_3depth = $scope.aBox.MENUID_3DEPTH;
		var selected_menuid_4depth = $scope.report_result.REPORT_LIST[report_index].MENUID_4DEPTH;
		var template_json = '';
		var template_json_obj = '';
		
		angular.forEach($scope.template_list, function(template_obj) {
			if (template_obj.REQUIRED.MENUID_4DEPTH === selected_menuid_4depth) {
				template_json_obj = template_obj;
				template_json = JSON.stringify(template_obj);
				return false;
			}
		});
		
		// 전체/선택 여부 확인
		var is_empty = true;
		var selected_excel_type = $scope.excel_obj[report_index].excel_type.VALUE;
		var variable_choice_attable = template_json_obj['VARIABLE_CHOICE_ATTABLE'];
		var selected_data = '';
		var report = $scope.report_result.REPORT_LIST[report_index];
		var display_msg = '';
		
		// 전체/선택 필터가 아예 없으면 무조건 전체로 셋팅
		if(!(report.DISPLAY_TYPE === 'LIST' && template_json_obj.VARIABLE_CHOICE_ATTABLE)){
			selected_excel_type = 'A';
		}
		
		// 전체 특허
		if (selected_excel_type === 'A') {
			is_empty = ($scope.report_result.REPORT_LIST[report_index].RESULT_LIST && $scope.report_result.REPORT_LIST[report_index].RESULT_LIST.length > 0 ) ? false : true;
		}
		// 선택 특허
		else if(selected_excel_type === 'S') {
			angular.forEach(report.RESULT_LIST, function(result) {
				if (result.IS_CHECKED) {
					is_empty = false;
					selected_data += selected_data == '' ? '(' + result[variable_choice_attable].VALUE : ',' + result[variable_choice_attable].VALUE;
				}
			});
			
			if(!is_empty){
				selected_data += ')';
			}
		}
		
		if (is_empty) {
			$scope.alert_on('red', '다운로드할 항목이 없습니다.');
			return false;
		}
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		// parameter setting
		var param_obj = {
			MENUID_1DEPTH : selected_menuid_1depth,
			MENUID_2DEPTH : selected_menuid_2depth,
			MENUID_3DEPTH : selected_menuid_3depth,
			MENUID_4DEPTH : selected_menuid_4depth,
			INPUTITEM_VARSET : $scope.aBox.INPUTITEM_VARSET,
			KW : $scope.aBox.KW,
			CRH : $scope.aBox.CRH,
			CLI : $scope.aBox.CLI,
			AP : $scope.aBox.AP,
			TECHCATE : $scope.aBox.TECHCATE,
			PROCATE : $scope.aBox.PROCATE,
			MATCATE : $scope.aBox.MATCATE,
			INV : $scope.aBox.INV,
			AG : $scope.aBox.AG,
			LOCALE : $scope.aBox.LOCALE,
			UI_LANG : $scope.aBox.UI_LANG,
			LANG : ($scope.data_lang ? $scope.data_lang.VALUE : $scope.aBox.LANG),
			TEMPLATE_JSON : template_json,
			VARIABLE_CHOICE_ATTABLE : variable_choice_attable,
			SELECTED_EXCEL_TYPE : selected_excel_type,
			SELECTED_DATA : selected_data,
			LIMIT : $scope.paging_obj[report_index].limit,
			NUM : $scope.paging_obj[report_index].num
		};
		
		// FILTER가 존재하는 경우
		if ($scope.filter_obj[report_index].selected_filter) {
			// FILTER UI가 RANGE인 경우
			if (typeof($scope.filter_obj[report_index].selected_filter.VALUE) === 'object') {
				param_obj['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR + '_FROM'] = $scope.filter_obj[report_index].selected_filter_from;
				param_obj['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR + '_TO'] = $scope.filter_obj[report_index].selected_filter_to;
			}
			// FILTER UI가 SELECT 혹은 INPUTBOX인 경우
			else {
				if (typeof($scope.filter_obj[report_index].selected_filter) === 'string') {
					param_obj['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR] = $scope.filter_obj[report_index].selected_filter;
				} else {
					param_obj['I_' + $scope.filter_obj[report_index].end_filter.FILTER_CONTROLVAR] = $scope.filter_obj[report_index].selected_filter.VALUE;
				}
			}
		}
		
		// RELLOCALE이 있는 경우
		if ($scope.rellocale_obj[report_index]) {
			param_obj['RELLOCALE'] = $scope.rellocale_obj[report_index];
		}
		
		// RE_LOCALE이 있는 경우
		if ($scope.re_locale_obj[report_index]) {
			param_obj['RE_LOCALE'] = $scope.re_locale_obj[report_index];
		}
		
		// KW_GROUP이 있는 경우
		if ($scope.kw_group_obj[report_index]) {
			param_obj['KW_GROUP_YN'] = $scope.kw_group_obj[report_index].VALUE;
		}
		
		// KW_CLASSIFICATION 1 DEPTH 가 있는 경우
		if ($scope.kw_classification_1depth_obj[report_index]) {
			param_obj['KW_CLASSIFICATION_1DEPTH'] = $scope.kw_classification_1depth_obj[report_index].VALUE;
		}
		
		// KW_CLASSIFICATION 2 DEPTH 가 있는 경우
		if ($scope.kw_classification_2depth_obj[report_index]) {
			param_obj['KW_CLASSIFICATION_2DEPTH'] = $scope.kw_classification_2depth_obj[report_index].VALUE;
		}
		
		// KW_CLASSIFICATION 3 DEPTH 가 있는 경우
		if ($scope.kw_classification_3depth_obj[report_index]) {
			param_obj['KW_CLASSIFICATION_3DEPTH'] = $scope.kw_classification_3depth_obj[report_index].VALUE;
		}
		
		// 정렬 조건이 있는 경우
		if ($scope.paging_obj[report_index].order_key) {
			param_obj.ORDER_KEY = $scope.paging_obj[report_index].order_key;
			param_obj.ORDER_TYPE = $scope.paging_obj[report_index].order_type;
		}
		
		// 페이징을 사용하는 경우
		if ($scope.report_result.REPORT_LIST[report_index].PAGE_UI_TOSHOW_YN === 'Y') {
			// 목록개수 파라미터가 있는 경우
			if ($scope.paging_obj[report_index].limit) {
				param_obj.LIMIT = $scope.paging_obj[report_index].limit;
			}
			
			// 페이징이 있는 경우
			if ($scope.paging_obj[report_index].num) {
				param_obj.NUM = $scope.paging_obj[report_index].num;
			}
		}
		else {
			param_obj.LIMIT = $scope.report_result.REPORT_LIST[report_index].REQUEST_PARAM.LIMIT;
			param_obj.NUM = 1;
		}
		
		// DISPLAY_TYPE이 CATEGORY인 경우
		if ($scope.report_result.REPORT_LIST[report_index].DISPLAY_TYPE === 'CATEGORY') {
			param_obj.CONCATE_PID = $scope.clicked_cateid;
			param_obj.PROCATE_PID = $scope.clicked_cateid;
			param_obj.MATCATE_PID = $scope.clicked_cateid;
			param_obj.TECHCATE_PID = $scope.clicked_cateid;
			param_obj.CPC_PID = $scope.clicked_cateid;
			param_obj.IPC_PID = $scope.clicked_cateid;
		}
		
		// outputstream download를 위해서 jquery 방식 사용
		var tmpForm = $('<form id="tmp_form"></form>').attr({
			'action' : CONTEXT.HOME + '/report/downloadExcel.hs',
			'method' : 'POST'
		});
		
		// 파라미터 세팅
		for(var param_key in param_obj) {
			var param_value = param_obj[param_key];
			if (param_key === 'TEMPLATE_JSON') {
				tmpForm.append('<textarea name="' + param_key + '" >' + param_value.toString() + '</textarea>');
			} else {
				tmpForm.append('<input type="text" name="' + param_key + '" value="' + (typeof param_value === 'undefined' ? "" : param_value.toString()) + '">');
			}
		}
		
		$('body').append(tmpForm);
		$('#tmp_form').submit();
		
		$scope.is_loading = false;
		// 임시 폼 삭제
		$('#tmp_form').remove();
		
	};
	
	// 준비중 Alert
	$scope.ready = function() {
		$scope.alert_on('red', '준비중입니다.');
	};
	
	// 하이차트 글로벌 옵션 설정
	let highchart_global_option = {
		colors : ['#7cb5ec','#434348','#90ed7d','#f7a35c','#8085e9','#f15c80','#e4d354','#2b908f','#f45b5b','#91e8e1',
			'rgba(155, 207, 184, 0.6)', 'rgba(127, 177, 116, 0.6)', 'rgba(2, 140, 106, 0.6)', 'rgba(85, 201, 234, 0.6)',
			'rgba(71, 143, 205, 0.6)', 'rgba(81, 98, 211, 0.6)', 'rgba(164, 104, 67, 0.6)', 'rgba(1, 59, 99, 0.6)',
			'rgba(232, 30, 37, 0.6)', 'rgba(211, 183, 216, 0.6)', 'rgba(211, 107, 140, 0.6)', 'rgba(230, 204, 29, 0.6)', 
			'rgba(230, 157, 11, 0.6)', 'rgba(230, 33, 186, 0.6)', 'rgba(80, 103, 0, 0.6)', 'rgba(229, 174, 122, 0.6)', 
			'rgba(229, 0, 55, 0.6)', 'rgba(229, 112, 0, 0.6)', 'rgba(229, 255, 105, 0.6)', 'rgba(205, 230, 0, 0.6)'
		],
		// 숫자타입 천의자리 구분자 지정
		lang: {
	        thousandsSep: ','
	    },
	    // 디폴트가 highchart.com였던 문구 지정
	    credits: {
		    enabled : false,
	    },
	    exporting: {
			buttons: {
		        contextButton: {
		            // view data table 버튼은 default setting시에 나옴.
		            /*menuItems: ["viewFullscreen", "printChart", "downloadPNG", "downloadJPEG", "downloadPDF", "downloadSVG", "downloadCSV", "downloadXLS"]*/
		            // [복구] downloadPNG/downloadPDF는 export.highcharts.com(외부 서버) POST라 제외. downloadXLS는 export-data.js 로컬 처리
		            menuItems: ["viewFullscreen", "downloadXLS"]
		        }
		    }
		}
	};

	// 하이차트 글로벌 옵션 Set
	Highcharts.setOptions(highchart_global_option);
	
	// zoom chart image & color setting
	var network_image_arr = ['/report/network/network_b_02.png', '/report/network/network_b_03.png', '/report/network/network_g_01.png', '/report/network/network_g_02.png', '/report/network/network_g_03.png'];
	var net_colors = ['rgba(47, 195, 47, 0.7)','rgba(176, 220, 11, 0.7)','rgba(211, 84, 0, 0.7)','rgba(243, 156, 18, 0.7)','rgba(236, 46, 46, 0.7)','rgba(41, 128, 185, 0.7)'
		,'rgba(155, 207, 184, 0.7)', 'rgba(127, 177, 116, 0.7)', 'rgba(2, 140, 106, 0.7)', 'rgba(85, 201, 234, 0.7)',
		'rgba(71, 143, 205, 0.7)', 'rgba(81, 98, 211, 0.7)', 'rgba(164, 104, 67, 0.7)', 'rgba(1, 59, 99, 0.7)',
		'rgba(232, 30, 37, 0.7)', 'rgba(211, 183, 216, 0.7)', 'rgba(211, 107, 140, 0.7)', 'rgba(230, 204, 29, 0.7)', 
		'rgba(230, 157, 11, 0.7)', 'rgba(230, 33, 186, 0.7)', 'rgba(80, 103, 0, 0.7)', 'rgba(229, 174, 122, 0.7)', 
		'rgba(229, 0, 55, 0.7)', 'rgba(229, 112, 0, 0.7)', 'rgba(229, 255, 105, 0.7)', 'rgba(205, 230, 0, 0.7)'];
	
	// chart rendering 함수
	$scope.chart_data = {};
	$scope.setChartData = function(report, index) {
		
		report.render_chart = {
			module_type : '', // 모듈 유형 HIGH : Highchart, ZOOM : ZoomChart
			module_obj : null // 모듈에서 return 하는 object
		};
		
		// IE에서 출력 안 되는 버그 수정(출처 : https://github.com/highcharts/highcharts/issues/8652)
		var agent = navigator.userAgent.toLowerCase();
		// IE 11 버전까지 판별
		if ((navigator.appName == 'Netscape' && navigator.userAgent.search('Trident') != -1) || (agent.indexOf("msie") != -1)) {
			Number.MAX_SAFE_INTEGER = 9007199254740991;
			Number.MIN_SAFE_INTEGER = -9007199254740991;
		}
		var chart_list = report.CHART_LIST;
		var result_list = report.RESULT_LIST;
		
		var convert_chart_data = {
			menuid_4depth : report.MENUID_4DEPTH,
			chart_title : report.SUB_TITLE,
			active_chart_id : chart_list[0].CHART_KEY, // 활성화 차트 key
			chart_data_set : {} // 차트별 data 셋
		};
		
		// chart 유형 별로 data를 재생성하여 분석결과에 저장
		angular.forEach(chart_list, function(chart_info) {
			
			var chart_data = chart_info;
				chart_data['CHART_OPTION'] = {};
				
			// wordcloud 
			if (chart_data.CHART_TYPE === 'WORDCLOUD') {
				
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
				    tooltip: {
				    	formatter: function() {
				    		return '<b>' + this.point.name + '</b> : ' + addComma(this.point.display_value);
				    	}
				    },
					series: [{
						type: chart_data.VISUAL_TYPE,
				        data: [], // [{"name" : ?, "weight" : ?}, ...]
				        rotation: {
				        	from:0,
				            orientations:0,
				            to:180
				        },
				        minFontSize:5,
				        maxFontSize:25
				    }]
				};
				
				// series data 생성
				var series_data = [];
				var header_obj = $filter('filter')(report.HEADER_LIST, {HEADER_KEY : chart_data['CHART_WORDCLOUD_VALUE'][0].KEY})[0];
				
				angular.forEach(result_list, function(row) {
					var name = '';
					var weight = '';
					var display_value = '';
					var legend_key = '';
					var value_key = '';
					
					angular.forEach(chart_data['CHART_WORDCLOUD_LEGEND'], function(obj) {
						legend_key = obj.KEY;
						name = row[legend_key].VALUE;
					});
					
					angular.forEach(chart_data['CHART_WORDCLOUD_VALUE'], function(obj) {
						value_key = obj.KEY;
						weight = (row[value_key] && row[value_key].VALUE) ? parseFloat(row[value_key].VALUE) : 0;
						display_value = weight;
					});
					
					if (name) {
						series_data.push({
							"name" : name, 
							"weight" : weight, 
							"display_value" : display_value
						});
					}
				});
				
				// data 저장
				if (series_data.length > 0) {
					chart_option.series[0].data = series_data;
					chart_option.series[0].name = header_obj.HEADER_NAME;;
				} else {
					chart_option.series = [];
				}
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			// wordcloud2 -> 단어가 숫자인 wordcloud
			if (chart_data.CHART_TYPE === 'WORDCLOUD2') {
				
				var display_type = report.DISPLAY_TYPE;
				var series_data = [];
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
				    tooltip: {
				    	formatter: function() {
				    		return '<b>' + this.point.display_name + '</b> : ' + addComma(this.point.display_value);
				    	}
				    },
				    series: [{
				        type: chart_data.VISUAL_TYPE,
				        data: [], // [{"name" : ?, "weight" : ?}, ...]
				        rotation: {
				        	from:0,
				            orientations:0,
				            to:180
				        },
				        minFontSize:5,
				        maxFontSize:25
				    }]
				};
				
				if (display_type === 'TABLE') {
					var legend_key = chart_data['CHART_WORDCLOUD2_TABLE'].CHART_WORDCLOUD2_LEGEND_KEY;
					var value_key = chart_data['CHART_WORDCLOUD2_TABLE'].CHART_WORDCLOUD2_VALUE_KEY;
					var key_arr = []; // 차트에 출력할 key 목록 배열
					
					// key 목록 배열 설정
					angular.forEach(chart_data['CHART_WORDCLOUD2_LEGEND'], function(obj) {
						var legend_obj = obj.KEY;
						key_arr.push(legend_obj.KEY);
					});
					
					// 차트에 출력할 data 설정
					angular.forEach(result_list, function(row) {
						// 차트에 출력할 데이터 && 값이 존재 && legend가 존재
						if (key_arr.indexOf(row[value_key].KEY) !== -1 && row[legend_key].VALUE && row[value_key].VALUE) {
							var name = parseFloat(row[value_key].VALUE ? row[value_key].VALUE : 0);
							var weight = parseFloat(row[value_key].VALUE ? row[value_key].VALUE : 0.1);
								weight = (parseInt(weight, 10)%10) < 1 ? 1 : parseInt(weight, 10)%10;
							var display_name = row[legend_key].VALUE;
							var display_value = parseFloat(row[value_key].VALUE ? row[value_key].VALUE : 0);
							if (display_name) {
								series_data.push({"name" : name.toString(), "weight" : weight, "display_name" : display_name, "display_value" : display_value});
							}
						}
					});
					
					// data 저장
					if (series_data.length > 0) {
						chart_option.series[0].data = series_data;
					} else {
						chart_option.series = [];
					}					
					
				} else {
					// series data 생성
					angular.forEach(chart_data['CHART_WORDCLOUD2_LEGEND'], function(obj) {
						var legend_key_obj = obj.KEY; // WORDCLOUD2만 KEY안에 Object로 다시 들어옴
						var legend_key = legend_key_obj.KEY;
						angular.forEach(result_list, function(row) {
							if (row[legend_key] && row[legend_key].VALUE) {
								var name = parseFloat((row[legend_key].VALUE) ? row[legend_key].VALUE : 0);
								var weight = parseFloat((row[legend_key].VALUE) ? row[legend_key].VALUE : 1);
									weight = weight < 1 ? 1 : weight;
									weight = weight > 10 ? 10 : weight;
								var display_name = obj.NAME;
								var display_value = parseFloat((row[legend_key].VALUE) ? row[legend_key].VALUE : 0);
								if (display_name) {
									series_data.push({"name" : name.toString(), "weight" : weight, "display_name" : display_name, "display_value" : display_value});
								}
							}
						});
					});
					
					// data 저장
					if (series_data.length > 0) {
						chart_option.series[0].data = series_data;
					} else {
						chart_option.series = [];
					}
				}
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === 'TREND') {
				 
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
				    legend: {
				    	enabled: true
				    },
				    xAxis: {
				    	title: {
							text: chart_data.CHART_TREND_X_AXISNAME
						},
				    	categories: chart_data.CHART_TREND_X_VALUE.map(function(x_value_obj){ return x_value_obj.KEY; })
				    },
				    yAxis: {
				    	title: {
							text: chart_data.CHART_TREND_Y_AXISNAME
						},
				    },
				    tooltip: {
				    	formatter: function() {
				    		return '<b>' + this.point.name + '</b> : ' + addComma(this.point.y);
				    	}
				    },
				    plotOptions: {
				        series: {
				            label: {
				            	enabled : false
				            }
				        },
				        line: {
				        	dataLabels: {
						    	enabled: true,
						    	color: '#000',
						    	style: {
					                fontWeight: 'bold',
					                textOutline: false
					            }
						    },
				            enableMouseTracking: true
				        }
				    },
				    series: [{
				    	color: Highcharts.getOptions().colors[8],
				        name : report.SUB_TITLE, 
				        data: [] // [1, 2, 3, ...]
				    }]
				};
				
				// series data 생성
				var series_data = [];
				if (result_list.length == 1) {
					angular.forEach(chart_data['CHART_TREND_Y_VALUE'], function(obj) {
						var y_value_key = obj.KEY;
						angular.forEach(result_list, function(row) {
							var key = report.HEADER_SET[y_value_key].HEADER_NAME;
							var value = parseFloat((row[y_value_key].VALUE) ? row[y_value_key].VALUE : 0);
							series_data.push([key, value]);
						});
					});

					// data 저장
					chart_option.series[0].data = series_data;
				} 
				else if(result_list.length > 1) {
					angular.forEach(result_list, function(row) {
						var name = '';
						var legend_key = 'O_LOCALE'; // all로 요청할 경우 O_LOCALE로 무조건 들어오고 있음
						name = row[legend_key].VALUE ? row[legend_key].VALUE : '-';
						
						var data = [];
						angular.forEach(chart_data['CHART_TREND_Y_VALUE'], function(obj) {
							var y_value_key = obj.KEY;
							var value = parseFloat((row[y_value_key].VALUE) ? row[y_value_key].VALUE : 0);
							data.push(value);
						});
						
						series_data.push({"name" : name, "data" : data});
					});
					
					// data 저장(series 객체에 data를 직접 저장)
					chart_option.series = series_data;
					chart_option.colors = ['red', 'orange', 'green', 'blue', 'purple', 'brown'];
					chart_option.tooltip.formatter = function() {
			    		return '<b>' + this.point.category + '</b> : ' + this.point.y;
			    	};
				} else {
					// data 저장
					chart_option.series[0].data = [];
				}
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === 'WATERFALL') {
				
				// 변수 초기화
				var chart_option = {
					title: {
						text: chart_data['CHART_TITLE']
					},
					chart: {
				        type: chart_data.VISUAL_TYPE
				    },
				    tooltip: {
				    	formatter: function() {
				    		return '<b>' + this.point.name + '</b> : ' + addComma(this.point.display_value);
				    	}
				    },
				    xAxis: {
				    	title: {
							text: chart_data.CHART_WATERFALL_X_AXISNAME
						},
				    	categories: chart_data.CHART_WATERFALL_X_VALUE.map(function(x_value_obj){ return x_value_obj.KEY; }),
				    	// type : 'category'
				    },
				    yAxis: {
				    	title: {
							text: chart_data.CHART_WATERFALL_Y_AXISNAME
						},
				    },
				    plotOptions: {
				        series: {
				            label: {
				            	enabled : false,
				                connectorAllowed: false
				            }
				        }
				    },
				    series: [{
				        colorByPoint: true,
				    	name: report.SUB_TITLE,
				        data: [] // [{name : ?, y : ?, display_value : ?}, ...]
				    }]
				};
			
				// series data 생성
				var series_data = [];
				angular.forEach(result_list, function(row) {
					var prev_value = 0;
					angular.forEach(chart_data['CHART_WATERFALL_Y_VALUE'], function(obj, index) {
						var y_value_key = obj.KEY;
						var key = report.HEADER_SET[y_value_key].HEADER_NAME;
						var current_value = parseFloat((row[y_value_key].VALUE) ? row[y_value_key].VALUE : 0);
						var gap = 0;
						
						// 첫 값일 경우에는 현재와 동일
						if (index == 0) {
							gap = current_value;
						} else {
							gap = current_value- prev_value;
						}
						
						// 소수점 셋째자리에서 반올림
						gap = parseFloat(gap.toFixed(2));
						
						var data_obj = {name : key, y : gap, display_value : current_value};
						
						// 색 지정 및 라벨 지정
						if(index == 0){
							data_obj.color = Highcharts.getOptions().colors[2];
							
							data_obj.dataLabels = {
								enabled: true,
						    	allowOverlap : true,
						    	verticalAlign: 'top',
						    	color: '#2321BC',
						    	style: {
					                fontWeight: 'bold',
					                textOutline: false
					            },
					            y : -25,
					            formatter : function () {
					            	return addComma(this.point.y);
					            },
						    };
							
						} else{
							if(gap>0){
								data_obj.color = Highcharts.getOptions().colors[8];
								
								data_obj.dataLabels = [{
										enabled: true,
										allowOverlap : true,
										verticalAlign : 'top',
										color: '#B3100D',
								    	style: {
							                fontWeight: 'bold',
							                textOutline: false
							            },
							            y : -25,
										formatter : function () {
							    			return addComma(this.point.display_value);
							    		}
								},{
								    	allowOverlap : true,
								    	verticalAlign: 'middle',
								    	formatter : function () {
							    			return '+'+addComma(this.point.y);
							    		},
								    	enabled: true,
								    	color: '#000',
								    	style: {
							                fontWeight: 'bold',
							                textOutline: false
							            }
								}];
								
							} else if(gap<0){
								data_obj.color = Highcharts.getOptions().colors[0];
								data_obj.dataLabels = [{
									enabled: true,
									allowOverlap : true,
									verticalAlign : 'bottom',
									color: '#2321BC',
							    	style: {
						                fontWeight: 'bold',
						                textOutline: false
						            },
						            y : 25,
									formatter : function () {
						    			return addComma(this.point.display_value);
						    		}
								},{
							    	allowOverlap : true,
							    	verticalAlign: 'middle',
							    	formatter : function () {
						    			return addComma(this.point.y);
						    		},
							    	enabled: true,
							    	color: '#000',
							    	style: {
						                fontWeight: 'bold',
						                textOutline: false
						            }
							    }];
								
							} else{
								
								data_obj.color = Highcharts.getOptions().colors[1];
								
								if(current_value == 0){
									data_obj.dataLabels = [{
										enabled: true,
										allowOverlap : true,
										verticalAlign : 'top',
										color: '#000',
								    	style: {
							                fontWeight: 'bold',
							                textOutline: false
							            },
							            y : -25,
										formatter : function () {
							    			return addComma(this.point.display_value);
							    		}
									}]
								
								} else{
									data_obj.dataLabels = [{
										enabled: true,
										allowOverlap : true,
										verticalAlign : 'top',
										color: '#000',
								    	style: {
							                fontWeight: 'bold',
							                textOutline: false
							            },
							            y : -25,
										formatter : function () {
							    			return addComma(this.point.display_value);
							    		}
									},{
								    	allowOverlap : true,
								    	verticalAlign: 'middle',
								    	formatter : function () {
							    			return addComma(this.point.y);
							    		},
								    	enabled: true,
								    	color: '#000',
								    	style: {
							                fontWeight: 'bold',
							                textOutline: false
							            }
								    }];
									
								}
							}
						}
						
						series_data.push(data_obj);
						
						prev_value = current_value;
					});
				});
				
				// data 저장
				chart_option.series[0].data = series_data;
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === 'BAR') {

				// 변수 초기화
				var chart_option = {
					title: {
						text: chart_data['CHART_TITLE']
					},
					chart: {
				        type: chart_data.VISUAL_TYPE
				    },
				    xAxis: {
				    	title: {
							text: chart_data.CHART_BAR_X_AXISNAME
						},
				    	categories: chart_data.CHART_BAR_X_VALUE.map(function(x_value_obj){ return x_value_obj.KEY; }),
				    },
				    yAxis: {
				        min: 0,
				        title: {
							text: chart_data.CHART_BAR_Y_AXISNAME
						}
				    },
				    tooltip: {
				    	formatter: function() {
				    		return '<b>' + this.point.name + '</b> : ' + addComma(this.point.y);
				    	}
				    },
				    series: [{
				        colorByPoint: true,
				        name: report.SUB_TITLE,
				        data: [],
				        dataLabels: {
					    	enabled: true,
					    	color: '#000',
					    	style: {
				                fontWeight: 'bold',
				                textOutline: false
				            }
					    }
				    }]
				};
				
				// series data 생성
				var series_data = [];
				angular.forEach(chart_data['CHART_BAR_Y_VALUE'], function(obj) {
					var y_value_key = obj.KEY;
					angular.forEach(result_list, function(row) {
						var key = report.HEADER_SET[y_value_key].HEADER_NAME;
						var value = parseFloat((row[y_value_key].VALUE) ? row[y_value_key].VALUE : 0);
						series_data.push([key, value]);
					});
				});
				
				// data 저장
				chart_option.series[0].data = series_data;
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === 'RADAR') {

				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
					chart: {
						polar : true,
				        type: chart_data.VISUAL_TYPE
				    },
				    xAxis: {
				        categories: chart_data.CHART_RADAR_LEGEND_ROUND,
				        tickmarkPlacement: 'on',
				        lineWidth: 0
				    },
				    yAxis: {
				        gridLineInterpolation: 'polygon',
				        lineWidth: 0,
				        min: 0
				    },
				    tooltip: {
				        shared: true,
				        pointFormat: '<span style="color:{series.color}">{series.name}: <b>{point.y:,.0f}</b><br/>'
				    },
				    legend: {
				        align: 'right',
				        verticalAlign: 'middle',
				        layout: 'vertical'
				    },
				    plotOptions: {
				    	series: {
				            label: {
				            	enabled : false
				            }
				        },
				    	turboThreshold: 0
				    },
				    series: null
				};
				
				// series data 생성
				var series_data = [];
				angular.forEach(result_list, function(row) {
					
					var name = ''; // radar 이름
					var data = []; // radar 위치 좌표
					
					// radar 이름
					angular.forEach(chart_data['CHART_RADAR_LEGEND'], function(obj) {
						var legend_key = obj.KEY;
						name = (row[legend_key] && row[legend_key].VALUE ? row[legend_key].VALUE : '-');
					});
					
					// 위치좌표
					angular.forEach(chart_data['CHART_RADAR_VALUE'], function(obj) {
						var y_value_key = obj.KEY;
						var radar_value = (row[y_value_key] && row[y_value_key].VALUE) ? parseFloat(row[y_value_key].VALUE) : 0;
						data.push(radar_value);
					});
					
					series_data.push({"data" : data, "name" : name});
				});
				
				// data 저장(series 객체에 data를 직접 저장)
				chart_option.series = series_data;
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
				
			}
			else if (chart_data.CHART_TYPE === 'TREEMAP') {
				
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
					legend: {
				    	enabled: false
			    	},
			    	tooltip: {
				    	formatter: function() {
				    		return '<b>' + this.point.name + '</b> : ' + addComma(this.point.value);
				    	}
				    },
				    xAxis: {
				        title : { text : null }
				    },
				    yAxis: {
				    	title : { text : null }
				    },
				    series: [{
				        type: chart_data.VISUAL_TYPE,
				        layoutAlgorithm: 'squarified', 
				        dataLabels: {
					    	enabled: true,
					    	color: '#000',
					    	style: {
				                fontWeight: 'bold',
				                textOutline: false
				            }
					    },
						name: 'Value',
				        data: []
				    }],
			        loading: {
			        	labelStyle: {
			        		fontSize: '23px'
			        	},
			        	style: {
			        		opacity: '0.7',
			        		
			        	}
			        },
			        plotOption : {}
				};
				
				// series data 생성
				var series_data = [];
				angular.forEach(result_list, function(row, index) {
					var id = 'id_' + row['$$hashKey'].replace(/[^0-9]/gi, '');
					var name = ''; // treemap node 이름
					var value = 0; // treemap node 값
					var colorValue = 0; // treemap node 가중치
					
					// treemap 이름
					angular.forEach(chart_data['CHART_TREEMAP_LEGEND'], function(obj) {
						var legend_key = obj.KEY;
						name = row[legend_key].VALUE;
					});
					
					// treemap value, 가중치
					angular.forEach(chart_data['CHART_TREEMAP_VALUE'], function(obj) {
						var y_value_key = obj.KEY;
						value = (row[y_value_key].VALUE) ? parseFloat(row[y_value_key].VALUE) : 0;
						colorValue = parseInt(value, 10);
					});
					
					if (name) {
						series_data.push({ "id" : id, "name" : name, "value" : value, color: Highcharts.getOptions().colors[index] });
					}
				});
				
				// data 저장
				if (series_data.length > 0) {
					// Value에 따른 Label Font Size 가중치 계산
					var order_series_data = angular.copy(series_data); // 정렬용으로 데이터 리스트 copy
					var default_font_size = 10; // default label font size
					var weight_font_size_arr = [30, 28, 26, 24, 22, 20, 18, 16, 14, 12]; // label font size for top 10 weight
					var header_obj = $filter('filter')(report.HEADER_LIST, {HEADER_KEY : chart_data['CHART_TREEMAP_VALUE'][0].KEY})[0];
					
					// value 컬럼 기준으로 역순 정렬
					order_series_data = $filter('orderBy') (order_series_data, 'value', true);
					
					// Value 큰 순으로 Label 크기 지정
					angular.forEach(order_series_data, function(data, idx) {
						var selected_data_obj = $filter('filter') (series_data, { 'id' : data.id })[0];
						var set_font_size = idx >= weight_font_size_arr.length ? default_font_size : weight_font_size_arr[idx];
						
						selected_data_obj.dataLabels = {
							style : {
								fontSize : set_font_size + 'px'
							}
						};
					});
					
					// chart data 설정
					chart_option.series[0].data = series_data;
					chart_option.series[0].name = header_obj.HEADER_NAME;
				} else {
					chart_option.series = [];
				}
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
				
			}
			else if (chart_data.CHART_TYPE === 'HEATMAP') {
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
					chart: {
						type: chart_data.VISUAL_TYPE
					},
				    xAxis: {
				        categories: [],
				        title: { text : chart_data.CHART_HEATMAP_X_AXISNAME }
				    },
				    yAxis: {
				    	categories: [],
				    	title: { text : chart_data.CHART_HEATMAP_Y_AXISNAME }
				    },
					colorAxis: {
						min: 0,
				        minColor: '#FFFFFF',
				        maxColor: Highcharts.getOptions().colors[5]
				    },
				    legend: {
				    	enabled: false
			    	},
			    	tooltip: {
			    		formatter: function () {
			                return '<b>' + this.series.xAxis.categories[this.point.x] + ' - ' + this.series.yAxis.categories[this.point.y] + '</b><br>' +
			                ': ' + this.point.value;
			            }
				    },
				    series: [{
				    	// TODO name을 적절한 값으로 설정해주어야함
				    	name : chart_data.VISUAL_TYPE,
				    	borderWidth: 1,
				        data: [],	// [[0,0,?], [0,1,?], [0,2,?], ...]
				        dataLabels: {
				        	enabled: true,
				        	color: '#000000'
				        }
				    }]
				};
				
				// series data 생성
				var series_data = [];
				var x_axis_categories = [];
				var y_axis_categories = [];
				angular.forEach(result_list, function(row) {
					var legend_x = ''; // heatmap legend x
					var legend_y = ''; // heatmap legend y
					
					// heatmap legend x
					angular.forEach(chart_data['CHART_HEATMAP_LEGEND_X'], function(obj) {
						var x_key = obj.KEY;
						legend_x = row[x_key].VALUE;
					});
					
					// heatmap legend y
					angular.forEach(chart_data['CHART_HEATMAP_LEGEND_Y'], function(obj) {
						var y_key = obj.KEY;
						legend_y = row[y_key].VALUE;
					});
					
					// axis 중복 검증 후 push
					if (x_axis_categories.indexOf(legend_x) == -1) {
						x_axis_categories.push(legend_x);						
					}
					if (y_axis_categories.indexOf(legend_y) == -1) {
						y_axis_categories.push(legend_y);						
					}
				});

				// 2중 배열에 item배열이 있는지 확인용 함수
				var isItemInArray = function(array, item) {
					// array = [ [0,0,?], [0,1,?], [0,2,?], [x,y,?], ... ]
					var length = array.length;
					
					// 확인할 배열의 길이만큼 반복
					for (var i = 0; i < length; i++) {
						// x, y 좌표값만 확인
						if (array[i][0] == item[0] && array[i][1] == item[1]) {
							// item배열에 x,y좌표 뿐만 아니라 값도 들어온 경우 값도 비교
							if (item[2] && array[i][2] == item[2]) {
								return i;
							}
							
							// item배열에 x,y좌표만 들어온 경우 좌표만 비교
							if (!item[2]) {
								return i;
							}
						}
					}
					return -1;	// 없는 경우 -1 반환
				};
				
				// heatmap value
				angular.forEach(result_list, function(row) {
					var value = 0; // heatmap node 값

					angular.forEach(chart_data['CHART_HEATMAP_VALUE'], function(obj) {
						var value_key = obj.KEY;
						value = (row[value_key].VALUE) ? parseInt(row[value_key].VALUE) : 0;
					});
					
					angular.forEach(chart_data['CHART_HEATMAP_LEGEND_Y'], function(legend_y_obj) {
						var row_idx = 0;
						var legend_y_key = legend_y_obj.KEY;
						
						// x_axis를 반복하며 row_idx(가로 인덱스)를 설정
						angular.forEach(chart_data['CHART_HEATMAP_LEGEND_X'], function(legend_x_obj) {
							angular.forEach(x_axis_categories, function(x_axis, x_index) {
								var legend_x_key = legend_x_obj.KEY;
								if (row[legend_x_key].VALUE === x_axis) {
									row_idx = x_index;
								}
							});
						});
						
						// y_axis를 반복하며 value 설정
						angular.forEach(y_axis_categories, function(y_axis, y_index) {
							// row의 값이 y_axis에 해당되는 경우 데이터 push
							if (row[legend_y_key].VALUE === y_axis) {
								// 해당 point에 0으로 데이터가 들어가 있는 경우 해당 데이터 제거
								if (isItemInArray(series_data, [row_idx, y_index, 0]) != -1) {
									series_data.splice(isItemInArray(series_data, [row_idx, y_index, 0]), 1);
								}
								
								series_data.push([row_idx, y_index, value]);
							}
							// row의 값이 y_axis에 해당되지 않는 경우
							else {
								// 해당 point에 들어있는 데이터가 없을 경우만 0으로 초기화
								if (isItemInArray(series_data, [row_idx, y_index]) == -1) {
									series_data.push([row_idx, y_index, 0]);
								}
							}
						});
					});
				});
				
				// data 저장
				chart_option.series[0].data = series_data;
				chart_option.xAxis.categories = x_axis_categories;
				chart_option.yAxis.categories = y_axis_categories;
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === 'WINDROSE') {
				
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
					chart: {
				        polar: true,
				        type: chart_data.VISUAL_TYPE
				    },
				    legend: {
				    	enabled: false
				    },
				    tooltip: {
				    	formatter: function() {
				    		return '<b>' + this.point.name + '</b> : ' + addComma(this.point.y);
				    	}
				    },
				    xAxis: {
				        tickmarkPlacement: 'on',
				        categories: []
				    },
				    yAxis: {
				        min: 0,
				        endOnTick: false,
				        title: {
				            text: null
				        },
				        labels: {
				        	enabled : false
				        },
				        reversedStacks: false
				    },
				    plotOptions: {
				        series: {
				            stacking: 'normal',
				            shadow: false,
				            groupPadding: 0,
				            pointPlacement: 'on',
				            dataLabels: {
						    	enabled: true,
						    	color: '#000',
						    	style: {
					                fontWeight: 'bold',
					                textOutline: false
					            }
						    }
				        }
				    },
			        loading: {
			        	labelStyle: {
			        		fontSize: '23px'
			        	},
			        	style: {
			        		opacity: '0.7',
			        		
			        	}
			        },
			        series: [{
				    	colorByPoint: true,
				        name : 'Value',
				    	data: []
				    }]
				};
				
				// series data 생성
				var series_data = [];
				var x_axis_categories = [];
				angular.forEach(result_list, function(row) {
					
					var name = ''; // windrose node 이름
					var value = 0; // windrose node 값
					
					// windrose  이름
					angular.forEach(chart_data['CHART_WINDROSE_LEGEND'], function(obj) {
						var legend_key = obj.KEY;
						name = row[legend_key].VALUE;
					});
					
					// windrose value
					var display_value = '';
					angular.forEach(chart_data['CHART_WINDROSE_VALUE'], function(obj) {
						var y_value_key = obj.KEY;
						value = (row[y_value_key].VALUE) ? parseFloat(row[y_value_key].VALUE) : 0;
					});
					
					series_data.push({
						name : name,
						y : value
					});
					x_axis_categories.push(name);
				});
				
				// data 저장
				var header_obj = $filter('filter')(report.HEADER_LIST, {HEADER_KEY : chart_data['CHART_WINDROSE_VALUE'][0].KEY})[0];
				chart_option.series[0].data = series_data;
				chart_option.series[0].name = header_obj.HEADER_NAME;
				chart_option.xAxis.categories = x_axis_categories;
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === 'LINE') {
				
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
					chart : {
						type : chart_data.VISUAL_TYPE
					},
				    legend: {
				        layout: 'vertical',
				        align: 'right',
				        verticalAlign: 'middle'
				    },
				    tooltip: {
				    	formatter: function() {
				    		return '<b>' + this.point.category + '</b> : ' + addComma(this.point.y);
				    	}
				    },
				    xAxis: {
				    	title: {
							text: chart_data.CHART_LINE_X_AXISNAME
						},
				    	categories: chart_data.CHART_LINE_X_VALUE.map(function(x_value_obj){ return x_value_obj.KEY; })
				    },
				    yAxis: {
				    	title: {
							text: chart_data.CHART_LINE_Y_AXISNAME
						},
				    },
				    plotOptions: {
				    	series: {
				            label: {
				            	enabled : false
				            }
				        },
				        line: {
				        	dataLabels: {
						    	enabled: true,
						    	color: '#000',
						    	style: {
					                fontWeight: 'bold',
					                textOutline: false
					            }
						    },
				            enableMouseTracking: true
				        }
				    },
				    series: null
				};
				
				// series data 생성
				var series_data = [];
				angular.forEach(result_list, function(row) {
					var name = '';
					angular.forEach(chart_data['CHART_LINE_LEGEND'], function(obj) {
						var legend_key = obj.KEY;
						name = row[legend_key].VALUE ? row[legend_key].VALUE : '-';
					});
					
					var data = [];
					angular.forEach(chart_data['CHART_LINE_Y_VALUE'], function(obj) {
						var y_value_key = obj.KEY;
						var value = parseFloat((row[y_value_key].VALUE) ? row[y_value_key].VALUE : 0);
						data.push(value);
					});
					
					series_data.push({"name" : name, "data" : data});
				});
				
				// data 저장(series 객체에 data를 직접 저장)
				chart_option.series = series_data;
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === '2X2MATRIX') {
				
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
				    xAxis: {
				        gridLineWidth: 1,
				        title: {
				            enabled: true,
				            text: chart_data.CHART_2X2MATRIX_X_AXISNAME
				        }
				    },
				    yAxis: {
				    	title: {
				    		text: chart_data.CHART_2X2MATRIX_Y_AXISNAME
				    	}
				    },
				    legend: {
				    	enabled: false
				    },
				    plotOptions: {
				        series: {
				            marker: {
				                radius: 6
				            }
				        },
				        scatter: {
				        	dataLabels: {
				            	enabled: true,
				            	color: '#000',
				            	formatter: function() {
//				            		return '(' + this.point.x + ', ' + this.point.y + ')';
				            		return this.series.name;
				            	},
				            	style: {
					                fontWeight: 'bold',
					                textOutline: false
					            }
				            }
				        }
				    },
				    series: null, // [{"name" : ?, "type" : "scatter", "data" : [[x,y]]}, ...]
				    tooltip: {
				        headerFormat: '<b>{series.name}</b><br>',
				        pointFormat: chart_data.CHART_2X2MATRIX_X_AXISNAME + ' : {point.x:,.0f}<br>' + chart_data.CHART_2X2MATRIX_Y_AXISNAME + ' : {point.y}',
				    },
				    legend: {
				    	align: 'right',
				        verticalAlign: 'middle',
				        layout: 'vertical'
				    },
				};
				
				// series data 생성
				var series_data = [];
				angular.forEach(result_list, function(row) {
					
					var name = ''; // matrix node 이름
					var x_value = 0; // matrix x 값
					var y_value = 0; // matrix y 값

					// matrix 이름
					angular.forEach(chart_data['CHART_2X2MATRIX_LEGEND'], function(obj) {
						var legend_key = obj.KEY;
						name = (row[legend_key] && row[legend_key].VALUE ? row[legend_key].VALUE : '-');
					});
					
					// matrix x value
					angular.forEach(chart_data['CHART_2X2MATRIX_X_VALUE'], function(obj) {
						var x_value_key = obj.KEY;
						x_value = (row[x_value_key] && row[x_value_key].VALUE) ? parseFloat(row[x_value_key].VALUE) : 0;
					});
					
					// matrix y value
					angular.forEach(chart_data['CHART_2X2MATRIX_Y_VALUE'], function(obj) {
						var y_value_key = obj.KEY;
						y_value = (row[y_value_key] && row[y_value_key].VALUE) ? parseFloat(row[y_value_key].VALUE) : 0;
					});
					
					series_data.push({
						name : name, 
						type : chart_data.VISUAL_TYPE, 
						data : [[x_value, y_value]],
						/*
						// matrix 이미지 예시
						marker : {
							symbol : "url(/web/img/report/temp/SAMSUNG-ELECTORONICS__KGT000000000003068__PNG__100x100.png)",
							width: 40,
							height:40
						} 
						*/
					});
				});
				
				// data 저장
				chart_option.series = series_data;
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === '2X2MATRIX2') {
				
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
				    xAxis: {
				        gridLineWidth: 1,
				        title: {
				            enabled: true,
				            text: chart_data.CHART_2X2MATRIX2_X_AXISNAME
				        }
				    },
				    yAxis: {
				    	title: {
				    		text: chart_data.CHART_2X2MATRIX2_Y_AXISNAME
				    	}
				    },
				    legend: {
				    	enabled: false
				    },
				    plotOptions: {
				        series: {
				            marker: {
				                radius: 6
				            }
				        },
				        scatter: {
				        	dataLabels: {
				            	enabled: true,
				            	color: '#000',
				            	formatter: function() {
//				            		return '(' + this.point.x + ', ' + this.point.y + ')';
				            		return this.series.name;
				            	},
				            	style: {
					                fontWeight: 'bold',
					                textOutline: false
					            }
				            }
				        }
				    },
				    series: null, // [{"name" : ?, "type" : "scatter", "data" : [[x,y]]}, ...]
				    tooltip: {
				        headerFormat: '<b>{series.name}</b><br>',
				        pointFormat: chart_data.CHART_2X2MATRIX2_X_AXISNAME + ' : {point.x:,.0f}<br>' + chart_data.CHART_2X2MATRIX2_Y_AXISNAME + ' : {point.y}',
				    },
				    legend: {
				    	align: 'right',
				        verticalAlign: 'middle',
				        layout: 'vertical'
				    },
				};
				
				// series data 생성
				var series_data = [];
				angular.forEach(result_list, function(row) {
					
					var name = ''; // matrix node 이름
					var x_value = 0; // matrix x 값
					var y_value = 0; // matrix y 값

					// matrix 이름
					angular.forEach(chart_data['CHART_2X2MATRIX2_LEGEND'], function(obj) {
						var legend_key = obj.KEY;
						name = (row[legend_key] && row[legend_key].VALUE ? row[legend_key].VALUE : '-');
					});
					
					// matrix x value
					angular.forEach(chart_data['CHART_2X2MATRIX2_X_VALUE'], function(obj) {
						var x_value_key = obj.KEY;
						x_value = (row[x_value_key] && row[x_value_key].VALUE) ? parseFloat(row[x_value_key].VALUE) : 0;
					});
					
					// matrix y value
					angular.forEach(chart_data['CHART_2X2MATRIX2_Y_VALUE'], function(obj) {
						var y_value_key = obj.KEY;
						y_value = (row[y_value_key] && row[y_value_key].VALUE) ? parseFloat(row[y_value_key].VALUE) : 0;
					});
					
					series_data.push({"name" : name, "type" : chart_data.VISUAL_TYPE, "data" : [[x_value, y_value]]});
				});
				
				// data 저장
				chart_option.series = series_data;
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === '2X2MATRIX3') {
				
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
				    xAxis: {
				        gridLineWidth: 1,
				        title: {
				            enabled: true,
				            text: chart_data.CHART_2X2MATRIX3_X_AXISNAME
				        }
				    },
				    yAxis: {
				    	title: {
				    		text: chart_data.CHART_2X2MATRIX3_Y_AXISNAME
				    	}
				    },
				    legend: {
				    	enabled: false
				    },
				    plotOptions: {
				        series: {
				            marker: {
				                radius: 6
				            }
				        },
				        scatter: {
				        	dataLabels: {
				            	enabled: true,
				            	color: '#000',
				            	formatter: function() {
//				            		return '(' + this.point.x + ', ' + this.point.y + ')';
				            		return this.series.name;
				            	},
				            	style: {
					                fontWeight: 'bold',
					                textOutline: false
					            }
				            }
				        }
				    },
				    series: null, // [{"name" : ?, "type" : "scatter", "data" : [[x,y]]}, ...]
				    tooltip: {
				        headerFormat: '<b>{series.name}</b><br>',
				        pointFormat: chart_data.CHART_2X2MATRIX3_X_AXISNAME + ' : {point.x:,.0f}<br>' + chart_data.CHART_2X2MATRIX3_Y_AXISNAME + ' : {point.y}',
				    },
				    legend: {
				    	align: 'right',
				        verticalAlign: 'middle',
				        layout: 'vertical'
				    },
				};
				
				// series data 생성
				var series_data = [];
				angular.forEach(result_list, function(row) {
					
					var name = ''; // matrix node 이름
					var x_value = 0; // matrix x 값
					var y_value = 0; // matrix y 값

					// matrix 이름
					angular.forEach(chart_data['CHART_2X2MATRIX3_LEGEND'], function(obj) {
						var legend_key = obj.KEY;
						name = (row[legend_key] && row[legend_key].VALUE ? row[legend_key].VALUE : '-');
					});
					
					// matrix x value
					angular.forEach(chart_data['CHART_2X2MATRIX3_X_VALUE'], function(obj) {
						var x_value_key = obj.KEY;
						x_value = (row[x_value_key] && row[x_value_key].VALUE) ? parseFloat(row[x_value_key].VALUE) : 0;
					});
					
					// matrix y value
					angular.forEach(chart_data['CHART_2X2MATRIX3_Y_VALUE'], function(obj) {
						var y_value_key = obj.KEY;
						y_value = (row[y_value_key] && row[y_value_key].VALUE) ? parseFloat(row[y_value_key].VALUE) : 0;
					});
					
					series_data.push({"name" : name, "type" : chart_data.VISUAL_TYPE, "data" : [[x_value, y_value]]});
				});
				
				// data 저장
				chart_option.series = series_data;
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === '2X2MATRIX4') {
				
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
				    xAxis: {
				        gridLineWidth: 1,
				        title: {
				            enabled: true,
				            text: chart_data.CHART_2X2MATRIX4_X_AXISNAME
				        }
				    },
				    yAxis: {
				    	title: {
				    		text: chart_data.CHART_2X2MATRIX4_Y_AXISNAME
				    	}
				    },
				    legend: {
				    	enabled: false
				    },
				    plotOptions: {
				        series: {
				            marker: {
				                radius: 6
				            }
				        },
				        scatter: {
				        	dataLabels: {
				            	enabled: true,
				            	color: '#000',
				            	formatter: function() {
//				            		return '(' + this.point.x + ', ' + this.point.y + ')';
				            		return this.series.name;
				            	},
				            	style: {
					                fontWeight: 'bold',
					                textOutline: false
					            }
				            }
				        }
				    },
				    series: null, // [{"name" : ?, "type" : "scatter", "data" : [[x,y]]}, ...]
				    tooltip: {
				        headerFormat: '<b>{series.name}</b><br>',
				        pointFormat: chart_data.CHART_2X2MATRIX4_X_AXISNAME + ' : {point.x:,.0f}<br>' + chart_data.CHART_2X2MATRIX4_Y_AXISNAME + ' : {point.y}',
				    },
				    legend: {
				    	align: 'right',
				        verticalAlign: 'middle',
				        layout: 'vertical'
				    },
				};
				
				// series data 생성
				var series_data = [];
				angular.forEach(result_list, function(row) {
					
					var name = ''; // matrix node 이름
					var x_value = 0; // matrix x 값
					var y_value = 0; // matrix y 값

					// matrix 이름
					angular.forEach(chart_data['CHART_2X2MATRIX4_LEGEND'], function(obj) {
						var legend_key = obj.KEY;
						name = (row[legend_key] && row[legend_key].VALUE ? row[legend_key].VALUE : '-');
					});
					
					// matrix x value
					angular.forEach(chart_data['CHART_2X2MATRIX4_X_VALUE'], function(obj) {
						var x_value_key = obj.KEY;
						x_value = (row[x_value_key] && row[x_value_key].VALUE) ? parseFloat(row[x_value_key].VALUE) : 0;
					});
					
					// matrix y value
					angular.forEach(chart_data['CHART_2X2MATRIX4_Y_VALUE'], function(obj) {
						var y_value_key = obj.KEY;
						y_value = (row[y_value_key] && row[y_value_key].VALUE) ? parseFloat(row[y_value_key].VALUE) : 0;
					});
					
					series_data.push({"name" : name, "type" : chart_data.VISUAL_TYPE, "data" : [[x_value, y_value]]});
				});
				
				// data 저장
				chart_option.series = series_data;
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === 'PIE') {
				
				// 변수 초기화
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
				    chart: {
				        plotBackgroundColor: null,
				        plotBorderWidth: null,
				        plotShadow: false,
				        type: 'pie'
				    },
				    tooltip: {
				        pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
				    },
				    series: null, // [{"name" : ?, "type" : "scatter", "data" : [[x,y]]}, ...]
				    plotOptions: {
				        pie: {
				            allowPointSelect: true,
				            cursor: 'pointer',
				            dataLabels: {
				                enabled: true,
				                format: '<b>{point.name}</b>: {point.percentage:.1f} %'
				            }
				        }
				    },
				};
				
				// series data 생성
				var series_data = [];
				var header_obj = $filter('filter')(report.HEADER_LIST, {HEADER_KEY : chart_data['CHART_PIE_VALUE'][0].KEY})[0];

				angular.forEach(result_list, function(row) {
					
					var name = ''; // pie 이름
					var y_value = 0; // pie value

					// pie 이름
					angular.forEach(chart_data['CHART_PIE_LEGEND'], function(obj) {
						var legend_key = obj.KEY;
						name = (row[legend_key] && row[legend_key].VALUE ? row[legend_key].VALUE : '-');
					});
					
					// pie value
					angular.forEach(chart_data['CHART_PIE_VALUE'], function(obj) {
						var y_value_key = obj.KEY;
						y_value = (row[y_value_key] && row[y_value_key].VALUE) ? parseFloat(row[y_value_key].VALUE) : 0;
					});
					
					series_data.push({"name" : name, y : y_value});
				});
				
				// data 저장
				chart_option.series = [{
					// name : chart_data['CHART_TITLE'],
					name : header_obj.HEADER_NAME, 
					colorByPoint : true,
					data : series_data
				}];
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
			}
			// 줌차트 관련 메뉴 삭제로 인한 네트워크 차트 주석 처리
			/* else if (chart_data.CHART_TYPE === 'TREENETWORK') {
				
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
					container: null,
					auras : {
						enabled : false
					},
					data:{
						preloaded : []
					},
					layout:{ 
						mode:"dynamic", // static, dynamic, hierarchy, radial
						aspectRatio: true,
						nodeSpacing: 40
					},
					navigation:{
						initialNodes:[], // 중앙노드
						mode:"showall"
					},
					nodeMenu : {enabled : false},
					interaction : {
						resizing: {
							enabled: false
						},
						zooming : {
							zoomExtent: [0.1,5],
							autoZoomSize : 1
						},
						selection : {
							linksSelectable : false,
							tolerance : 5
						}
					},
					style:{
						nodeAutoScaling : "logaritmic",
						scaleObjectsWithZoom : false,
						linkHovered: {
							shadowColor:null,
							shadowBlur:null
						},
						nodeHovered: {
							shadowColor:null,
							shadowBlur:0,
							aspectRatio : 0
						},
						node : {
							display:"circle",
							imageCropping : true
						},
						link : {
							fillColor : "lightblue"
						},
						linkStyleFunction : function(link) {
							
							//노드 포커스및 호버 상태 사용시
							//링크도 같은 효과 발생 하려면 같이 계산해주어야 한다.
							if( link.from.focused || link.to.focused ) {
								link.fillColor = "#0099FF";
								link.radius = 1.5;
							}
							else if( link.from.hovered || link.to.hovered ) {
								link.fillColor = "#0099FF";
								link.radius = 1.5;
							}
							else {
								link.fillColor = "LightGray";
								link.radius = 1;
							}
							link.items = [
					            {
					                text: link.data.edge.toString(),
					                padding:2,
					                backgroundStyle: { fillColor: "rgba(86,185,247,1)", lineColor: "rgba(86,185,247,0.4)"},
					                textStyle: { fillColor: "white" }
					            }
					        ]
						},
						nodeLabel: {
							textStyle:{font:"14px Noto Sans KR", fillColor: "#000"},
						    backgroundStyle:{fillColor : 'rgba(255,255,255,0)', lineColor : 'transparent'},
						    scaleWithSize: false,
						    scaleWithZoom: false
						},
						nodeStyleFunction : function(node) {
							if (node.hovered) {
								var links = node.links;
								for (var i in links) {
									links[i].fillColor = "#0099FF";
									links[i].radius = 3;
								}
							}
							node.label = node.data.name.toString();
						}
					}
				};
			
				var nodes = [];
				var links = [];
				// center node 
				var center_node = {
					'id' : 'root_node',
					'name' : '',
					'loaded': true,
					style: {
						'radius': 20,
						'image' : CONTEXT.IMG + '/report/network/network_g_01.png'
					}
				};
				
				angular.forEach(result_list, function(row, index) {
					
					var link_from = center_node.id; // treenetwork는 center 고정
					var link_to = '';
					var edge_value = 0;
					
					// center node 추가
					if (index == 0) {
						angular.forEach(chart_data['CHART_TREENETWORK_CENTER'], function(obj) {
							center_node.name = (row[obj.KEY].VALUE ? row[obj.KEY].VALUE : 'root');
							
							// Center 로고가 있는 경우 로고 설정
							if (chart_data['CHART_TREENETWORK_CENLOGO_YN'] == 'Y' && row[obj.KEY].LOGO_YN && row[obj.KEY].LOGO_YN == 'Y') {
								var crh_prefixed_name = row[obj.KEY].VALUE.replace(/\s/g, '-').toUpperCase();
								var crh_id = row[obj.CONVERTID].VALUE;
								center_node.style.image = CONTEXT.LOGO + '/' + crh_prefixed_name + '__' + crh_id + '/' + crh_prefixed_name + '__' + crh_id + '__PNG__100x100.png';
								center_node.style.fillColor = 'white';
								center_node.style.lineColor = 'LightGray';
								center_node.style.label = (row[obj.KEY].VALUE ? row[obj.KEY].VALUE : '-');
							}
						});
						
						nodes.push(center_node);
					}
					
					// leaf node
					angular.forEach(chart_data['CHART_TREENETWORK_LEAF'], function(obj) {
						var leaf_name_key = obj.KEY;
						var leaf_id_key = obj.CONVERTID;

						// node
						var color_idx = Math.floor(Math.random() * (net_colors.length));
						var node_obj = {
	    					'id' : (row[leaf_id_key] && row[leaf_id_key].VALUE ? row[leaf_id_key].VALUE : row['$$hashKey']),
	    					'name' : (row[leaf_name_key] && row[leaf_name_key].VALUE ? row[leaf_name_key].VALUE : '-'),
	    					'loaded':true,
	    					style: {
	    						'radius': 15,
	    						'image' : '',
	    						aspectRatio : 0,
	    						fillColor : net_colors[color_idx],
	    						label : (row[leaf_name_key] && row[leaf_name_key].VALUE ? row[leaf_name_key].VALUE : '-')
	    					}
	    				};
						
						// 로고가 있는 경우 로고 설정
						if (chart_data['CHART_TREENETWORK_LEAFLOGO_YN'] == 'Y' && row[leaf_name_key] && row[leaf_name_key].LOGO_YN == 'Y') {
							var crh_prefixed_name = row[leaf_name_key].VALUE.replace(/\s/g, '-').toUpperCase();
							var crh_id = row[leaf_id_key].VALUE;
							node_obj.style.image = CONTEXT.LOGO + '/' + crh_prefixed_name + '__' + crh_id + '/' + crh_prefixed_name + '__' + crh_id + '__PNG__100x100.png';
							node_obj.style.fillColor = 'white';
							node_obj.style.lineColor = 'LightGray';
							node_obj.style.radius = 40;
						}
						
						// 링크 정보 저장
						link_to = node_obj.id;
						
						nodes.push(node_obj);
					});
					
					// edge
					angular.forEach(chart_data['CHART_TREENETWORK_EDGEVALUE'], function(obj) {
						var edge_key = obj.KEY;
						if (row[edge_key]) {
							edge_value = (row[edge_key].VALUE ? parseFloat(row[edge_key].VALUE) : 0);
						} else {
							edge_value = 'not valid key';
						}
					});
					
					// link
					var link_obj = {
						from : link_from,
						to : link_to,
						id : 'link_' + index,
						edge : addComma(edge_value)
					};
					
					links.push(link_obj);
				});
				
				// 중앙 노드 설정
				chart_option.navigation.initialNodes = center_node.id; 
				
				// node, link 정보 설정
				chart_option.data.preloaded = {'nodes' : nodes, 'links' : links};
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
				
			}
			else if (chart_data.CHART_TYPE === 'TREENETWORK(READY)') {
				
				var chart_option = {
					title: {
				        text: chart_data['CHART_TITLE']
				    },
					container: null,
					auras : {
						enabled : false
					},
					data:{
						preloaded : []
					},
					layout:{ 
						mode:"dynamic", // static, dynamic, hierarchy, radial
						aspectRatio: true,
						nodeSpacing: 40
					},
					navigation:{
						initialNodes:[], // 중앙노드
						mode:"showall"
					},
					nodeMenu : {enabled : false},
					interaction : {
						resizing: {
							enabled: false
						},
						zooming : {
							zoomExtent: [0.1,5],
							autoZoomSize : 1
						},
						selection : {
							linksSelectable : false,
							tolerance : 5
						}
					},
					style:{
						nodeAutoScaling : "logaritmic",
						scaleObjectsWithZoom : false,
						linkHovered: {
							shadowColor:null,
							shadowBlur:null
						},
						nodeHovered: {
							shadowColor:null,
							shadowBlur:0,
							aspectRatio : 0
						},
						node : {
							display:"circle",
							imageCropping : true
						},
						link : {
							fillColor : "lightblue"
						},
						linkStyleFunction : function(link) {
							
							//노드 포커스및 호버 상태 사용시
							//링크도 같은 효과 발생 하려면 같이 계산해주어야 한다.
							if( link.from.focused || link.to.focused ) {
								link.fillColor = "#0099FF";
								link.radius = 1.5;
							}
							else if( link.from.hovered || link.to.hovered ) {
								link.fillColor = "#0099FF";
								link.radius = 1.5;
							}
							else {
								link.fillColor = "LightGray";
								link.radius = 1;
							}
							link.items = [
					            {
					                text: link.data.edge.toString(),
					                padding:2,
					                backgroundStyle: {
					                    fillColor: "rgba(86,185,247,1)",
					                    lineColor: "rgba(86,185,247,0.4)"
					                },
					                textStyle: {
					                    fillColor: "white"
					                }
					            }
					        ]
							
						},
						nodeLabel: {
							textStyle:{font:"14px Noto Sans KR", fillColor: "#000"},
						    backgroundStyle:{fillColor : 'rgba(255,255,255,0)', lineColor : 'transparent'},
						    scaleWithSize: false,
						    scaleWithZoom: false
						},
						nodeStyleFunction : function(node) {
							if (node.hovered) {
								var links = node.links;
								for (var i in links) {
									links[i].fillColor = "#0099FF";
									links[i].radius = 3;
								}
							}
							node.label = node.data.name.toString();
						}
					}
				};
			
				var nodes = [];
				var links = [];
				// center node 
				var center_node = {
					'id' : 'root_node',
					'name' : '',
					'loaded': true,
					style: {
						'radius': 20,
						'image' : CONTEXT.IMG + '/report/network/network_g_01.png'
					}
				};
				
				angular.forEach(result_list, function(row, index) {
					
					var link_from = center_node.id; // treenetwork는 center 고정  
					var link_to = '';
					var edge_value = 0;
					
					// center node 추가
					if (index == 0) {
						angular.forEach(chart_data['CHART_TREENETWORK_CENTER'], function(obj) {
							center_node.name = (row[obj.KEY].VALUE ? row[obj.KEY].VALUE : 'root');
							
							// Center 로고가 있는 경우 로고 설정
							if (chart_data['CHART_TREENETWORK_CENLOGO_YN'] == 'Y' && row[obj.KEY].LOGO_YN && row[obj.KEY].LOGO_YN == 'Y') {
								var crh_prefixed_name = row[obj.KEY].VALUE.replace(/\s/g, '-').toUpperCase();
								var crh_id = row[obj.CONVERTID].VALUE;
								center_node.style.image = CONTEXT.LOGO + '/' + crh_prefixed_name + '__' + crh_id + '/' + crh_prefixed_name + '__' + crh_id + '__PNG__100x100.png';
								center_node.style.fillColor = 'white';
								center_node.style.lineColor = 'LightGray';
							}
						});
						
						nodes.push(center_node);
					}
					
					// leaf node
					angular.forEach(chart_data['CHART_TREENETWORK_LEAF'], function(obj) {
						var leaf_name_key = obj.KEY;
						var leaf_id_key = obj.CONVERTID;

						// node
						var color_idx = Math.floor(Math.random() * (net_colors.length));
						var node_obj = {
							'id' : (row[leaf_id_key] && row[leaf_id_key].VALUE ? row[leaf_id_key].VALUE : row['$$hashKey']),
	    					'name' : (row[leaf_name_key] && row[leaf_name_key].VALUE ? row[leaf_name_key].VALUE : '-'),
	    					'loaded':true,
	    					label : '',
	    					style: {
	    						'radius': 15,
	    						'image' : '',
	    						aspectRatio : 0,
	    						fillColor : net_colors[color_idx]
	    					}
	    				};
						
						// 로고가 있는 경우 로고 설정
						if (chart_data['CHART_TREENETWORK_LEAFLOGO_YN'] == 'Y' && row[leaf_name_key] && row[leaf_name_key].LOGO_YN == 'Y') {
							var crh_prefixed_name = row[leaf_name_key].VALUE.replace(/\s/g, '-').toUpperCase();
							var crh_id = row[leaf_id_key].VALUE;
							node_obj.style.image = CONTEXT.LOGO + '/' + crh_prefixed_name + '__' + crh_id + '/' + crh_prefixed_name + '__' + crh_id + '__PNG__100x100.png';
							node_obj.style.fillColor = 'white';
							node_obj.style.lineColor = 'LightGray';
							node_obj.style.radius = 40;
						}
						
						// 링크 정보 저장
						link_to = node_obj.id;
						
						nodes.push(node_obj);
					});
					
					// edge
					angular.forEach(chart_data['CHART_TREENETWORK_EDGEVALUE'], function(obj) {
						var edge_key = obj.KEY;
						if (row[edge_key]) {
							edge_value = (row[edge_key].VALUE ? parseFloat(row[edge_key].VALUE) : 0);
						} else {
							edge_value = 'not valid key';
						}
					});
					
					// link
					var link_obj = {
						from : link_from,
						to : link_to,
						id : 'link_' + index,
						edge : addComma(edge_value)
					};
					
					links.push(link_obj);
				});
				
				// 중앙 노드 설정
				chart_option.navigation.initialNodes = center_node.id; 
				
				// node, link 정보 설정
				chart_option.data.preloaded = {'nodes' : nodes, 'links' : links};
				
				// chart_option에 적용
				chart_data.CHART_OPTION = chart_option;
				
			}
			else if (chart_data.CHART_TYPE === 'RECOMNETWORK') {
				
				var chart_option = {
						title: {
					        text: chart_data['CHART_TITLE']
					    },
						container: null,
						auras : {
							enabled : false
						},
						data:{
							preloaded : []
						},
						layout:{ 
							mode:"dynamic", // static, dynamic, hierarchy, radial
							aspectRatio: true,
							nodeSpacing: 40
						},
						navigation:{
							initialNodes:[], // 중앙노드
							mode:"showall"
						},
						nodeMenu : {enabled : false},
						interaction : {
							resizing: {
								enabled: false
							},
							zooming : {
								zoomExtent: [0.1,5],
								autoZoomSize : 1
							},
							selection : {
								linksSelectable : false,
								tolerance : 5
							}
						},
						style:{
							nodeAutoScaling : "logaritmic",
							scaleObjectsWithZoom : false,
							linkHovered: {
								shadowColor:null,
								shadowBlur:null
							},
							nodeHovered: {
								shadowColor:null,
								shadowBlur:0,
								aspectRatio : 0
							},
							node : {
								display:"circle",
								imageCropping : true
							},
							link : {
								fillColor : "lightblue"
							},
							linkStyleFunction : function(link) {
								
								//노드 포커스및 호버 상태 사용시
								//링크도 같은 효과 발생 하려면 같이 계산해주어야 한다.
								if( link.from.focused || link.to.focused ) {
									link.fillColor = "#0099FF";
									link.radius = 1.5;
								}
								else if( link.from.hovered || link.to.hovered ) {
									link.fillColor = "#0099FF";
									link.radius = 1.5;
								}
								else {
									link.fillColor = "LightGray";
									link.radius = 1;
								}
								link.items = [
						            {
						                text: link.data.edge.toString(),
						                padding:2,
						                backgroundStyle: {
						                    fillColor: "rgba(86,185,247,1)",
						                    lineColor: "rgba(86,185,247,0.4)"
						                },
						                textStyle: {
						                    fillColor: "white"
						                }
						            }
						        ]
								
							},
							nodeLabel: {
								textStyle:{font:"14px Noto Sans KR", fillColor: "#000"},
							    backgroundStyle:{fillColor : 'rgba(255,255,255,0)', lineColor : 'transparent'},
							    scaleWithSize: false,
							    scaleWithZoom: false
							},
							nodeStyleFunction : function(node) {
								if (node.hovered) {
									var links = node.links;
									for (var i in links) {
										links[i].fillColor = "#0099FF";
										links[i].radius = 3;
									}
								}
								node.label = node.data.name.toString();
							}
						}
					};
				
					var nodes = [];
					var links = [];
					// center node 
					var center_node = {
						'id' : 'root_node',
						'name' : '',
						'loaded': true,
						style: {
							'radius': 20,
							'image' : CONTEXT.IMG + '/report/network/network_g_01.png'
						}
					};
					
					angular.forEach(result_list, function(row, index) {
						
						var link_from = center_node.id; // treenetwork는 center 고정
						var link_to = '';
						var edge_value = 0;
						var prev_node_id = '';
						
						// center node 추가
						if (index == 0) {
							angular.forEach(chart_data['CHART_RECOMNETWORK_CENTER'], function(obj) {
								center_node.name = (row[obj.KEY].VALUE ? row[obj.KEY].VALUE : 'root');
							});
							
							nodes.push(center_node);
						}
						
						// leaf node
						angular.forEach(chart_data['CHART_RECOMNETWORK_D1LEAF'], function(obj) {
							var leaf_name_key = obj.KEY;
							var leaf_id_key = obj.CONVERTID;

							// node
							var color_idx = Math.floor(Math.random() * (net_colors.length));
							var node_obj = {
		    					'id' : (row[leaf_id_key] && row[leaf_id_key].VALUE ? row[leaf_id_key].VALUE : row['$$hashKey']),
		    					'name' : (row[leaf_name_key] && row[leaf_name_key].VALUE ? row[leaf_name_key].VALUE : '-'),
		    					'loaded':true,
		    					label : '',
		    					style: {
		    						'radius': 15,
		    						'image' : '',
		    						aspectRatio : 0,
		    						fillColor : net_colors[color_idx]
		    					}
		    				};
							
							// 링크 정보 저장
							link_to = node_obj.id;
							prev_node_id = node_obj.id;
							
							nodes.push(node_obj);
						});
						
						// edge
						angular.forEach(chart_data['CHART_RECOMNETWORK_EDGECEND1'], function(obj) {
							var edge_key = obj.KEY;
							edge_value = (row[edge_key].VALUE ? parseFloat(row[edge_key].VALUE) : 0);
						});
						
						// link
						var link_obj = {
							from : link_from,
							to : link_to,
							id : 'link_1' + index,
							edge : addComma(edge_value)
						};
						
						links.push(link_obj);
						
						link_from = prev_node_id;
						
						// leaf node
						angular.forEach(chart_data['CHART_RECOMNETWORK_D2LEAF'], function(obj) {
							var leaf_name_key = obj.KEY;
							var leaf_id_key = obj.CONVERTID;

							// node
							var color_idx = Math.floor(Math.random() * (net_colors.length));
							var node_obj = {
		    					'id' : (row[leaf_id_key] && row[leaf_id_key].VALUE ? row[leaf_id_key].VALUE : row['$$hashKey']),
		    					'name' : (row[leaf_name_key] && row[leaf_name_key].VALUE ? row[leaf_name_key].VALUE : '-'),
		    					'loaded':true,
		    					label : '',
		    					style: {
		    						'radius': 15,
		    						'image' : '',
		    						aspectRatio : 0,
		    						fillColor : net_colors[color_idx]
		    					}
		    				};
							
							// 링크 정보 저장
							link_to = node_obj.id;
							
							nodes.push(node_obj);
						});
						
						// edge
						angular.forEach(chart_data['CHART_RECOMNETWORK_EDGED1D2'], function(obj) {
							var edge_key = obj.KEY;
							edge_value = (row[edge_key].VALUE ? parseFloat(row[edge_key].VALUE) : 0);
						});
						
						// link
						var link_obj = {
							from : link_from,
							to : link_to,
							id : 'link_2' + index,
							edge : addComma(edge_value)
						};
						
						links.push(link_obj);
					});
					
					// 중앙 노드 설정
					chart_option.navigation.initialNodes = center_node.id; 
					
					// node, link 정보 설정
					chart_option.data.preloaded = {'nodes' : nodes, 'links' : links};
					
					// chart_option에 적용
					chart_data.CHART_OPTION = chart_option;
			}
			else if (chart_data.CHART_TYPE === 'PURENETWORK') {
				
				var chart_option = {
						title: {
					        text: chart_data['CHART_TITLE']
					    },
						container: null,
						auras : {
							enabled : false
						},
						data:{
							preloaded : []
						},
						layout:{ 
							mode:"dynamic", // static, dynamic, hierarchy, radial
							aspectRatio: true,
							nodeSpacing: 40
						},
						navigation:{
							enabled : false
						},
						nodeMenu : {enabled : false},
						interaction : {
							resizing: {
								enabled: false
							},
							zooming : {
								zoomExtent: [0.1,5],
								autoZoomSize : 1
							},
							selection : {
								linksSelectable : false,
								tolerance : 5
							}
						},
						style:{
							nodeAutoScaling : "logaritmic",
							scaleObjectsWithZoom : false,
							linkHovered: {
								shadowColor:null,
								shadowBlur:null
							},
							nodeHovered: {
								shadowColor:null,
								shadowBlur:0,
								aspectRatio : 0
							},
							node : {
								display:"circle",
								imageCropping : true
							},
							link : {
								fillColor : "lightblue"
							},
							linkStyleFunction : function(link) {
								
								//노드 포커스및 호버 상태 사용시
								//링크도 같은 효과 발생 하려면 같이 계산해주어야 한다.
								if( link.from.focused || link.to.focused ) {
									link.fillColor = "#0099FF";
									link.radius = 1.5;
								}
								else if( link.from.hovered || link.to.hovered ) {
									link.fillColor = "#0099FF";
									link.radius = 1.5;
								}
								else {
									link.fillColor = "LightGray";
									link.radius = 1;
								}
								link.items = [
						            {
						                text: link.data.edge.toString(),
						                padding:2,
						                backgroundStyle: {
						                    fillColor: "rgba(86,185,247,1)",
						                    lineColor: "rgba(86,185,247,0.4)"
						                },
						                textStyle: {
						                    fillColor: "white"
						                }
						            }
						        ]
								
							},
							nodeLabel: {
								textStyle:{font:"14px Noto Sans KR", fillColor: "#000"},
							    backgroundStyle:{fillColor : 'rgba(255,255,255,0)', lineColor : 'transparent'},
							    scaleWithSize: false,
							    scaleWithZoom: false
							},
							nodeStyleFunction : function(node) {
								if (node.hovered) {
									var links = node.links;
									for (var i in links) {
										links[i].fillColor = "#0099FF";
										links[i].radius = 3;
									}
								}
								node.label = node.data.name.toString();
							}
						}
					};
				
					var nodes = [];
					var links = [];
					
					angular.forEach(result_list, function(row, index) {
						
						var link_from = '';
						var link_to = '';
						var edge_value = 0;
						
						// leaf node (from)
						angular.forEach(chart_data['CHART_PURENETWORK_VERTEX_J'], function(obj) {
							var leaf_name_key = obj.KEY;
							var leaf_id_key = obj.CONVERTID;

							// node
							var color_idx = Math.floor(Math.random() * (net_colors.length));
							var node_obj = {
		    					'id' : (row[leaf_id_key] && row[leaf_id_key].VALUE ? row[leaf_id_key].VALUE : row['$$hashKey']),
		    					'name' : (row[leaf_name_key] && row[leaf_name_key].VALUE ? row[leaf_name_key].VALUE : '-'),
		    					'loaded':true,
		    					label : '',
		    					style: {
		    						'radius': 15,
		    						'image' : '',
		    						aspectRatio : 0,
		    						fillColor : net_colors[color_idx]
		    					}
		    				};
							
							// 로고가 있는 경우 로고 설정
							if (chart_data['CHART_PURENETWORK_V1LOGO_YN'] == 'Y' && row[leaf_name_key] && row[leaf_name_key].LOGO_YN == 'Y') {
								var crh_prefixed_name = row[leaf_name_key].VALUE.replace(/\s/g, '-').toUpperCase();
								var crh_id = row[leaf_id_key].VALUE;
								node_obj.style.image = CONTEXT.LOGO + '/' + crh_prefixed_name + '__' + crh_id + '/' + crh_prefixed_name + '__' + crh_id + '__PNG__100x100.png';
								node_obj.style.fillColor = 'white';
								node_obj.style.lineColor = 'LightGray';
								node_obj.style.radius = 40;
							}
							
							// 링크 정보 저장
							link_from = node_obj.id;
							
							nodes.push(node_obj);
						});
						
						// leaf node (to)
						angular.forEach(chart_data['CHART_PURENETWORK_VERTEX_I'], function(obj) {
							var leaf_name_key = obj.KEY;
							var leaf_id_key = obj.CONVERTID;

							// node
							var color_idx = Math.floor(Math.random() * (net_colors.length));
							var node_obj = {
		    					'id' : (row[leaf_id_key] && row[leaf_id_key].VALUE ? row[leaf_id_key].VALUE : row['$$hashKey']),
		    					'name' : (row[leaf_name_key] && row[leaf_name_key].VALUE ? row[leaf_name_key].VALUE : '-'),
									'loaded':true,
									label : '',
									style: {
										'radius': 15,
										'image' : '',
										aspectRatio : 0,
										fillColor : net_colors[color_idx]
									}
							};
							
							// 로고가 있는 경우 로고 설정
							if (chart_data['CHART_PURENETWORK_V2LOGO_YN'] == 'Y' && row[leaf_name_key] && row[leaf_name_key].LOGO_YN == 'Y') {
								var crh_prefixed_name = row[leaf_name_key].VALUE.replace(/\s/g, '-').toUpperCase();
								var crh_id = row[leaf_id_key].VALUE;
								node_obj.style.image = CONTEXT.LOGO + '/' + crh_prefixed_name + '__' + crh_id + '/' + crh_prefixed_name + '__' + crh_id + '__PNG__100x100.png';
								node_obj.style.fillColor = 'white';
								node_obj.style.lineColor = 'LightGray';
								node_obj.style.radius = 40;
							}
							
							// 링크 정보 저장
							link_to = node_obj.id;
							
							nodes.push(node_obj);
						});
						
						// edge
						angular.forEach(chart_data['CHART_PURENETWORK_EDGEVALUE'], function(obj) {
							var edge_key = obj.KEY;
							if (row[edge_key]) {
								edge_value = (row[edge_key].VALUE ? parseFloat(row[edge_key].VALUE) : 0);
							} else {
								edge_value = 'not valid key';
							}
						});
						
						// link
						var link_obj = {
							from : link_from,
							to : link_to,
							id : 'link_' + index,
							edge : addComma(edge_value)
						};
						
						links.push(link_obj);
					});
					
					// node, link 정보 설정
					chart_option.data.preloaded = {'nodes' : nodes, 'links' : links};
					
					// chart_option에 적용
					chart_data.CHART_OPTION = chart_option;
			} */
			
			// 분석결과에 차트 데이터 리스트 저장 
			convert_chart_data.chart_data_set[chart_data.CHART_KEY] = chart_data;
		});		
		
		// 분석결과에 차트 데이터 적용
		report['CHART_DATA'] = convert_chart_data;
		$scope.report_result.REPORT_LIST[index] = report;	
		
		// 현재 활성화된 차트 데이터 그림
		$scope.renderChart(report, $scope.report_result.REPORT_LIST[index].CHART_DATA);
	};
	
	// 차트 변경  함수
	$scope.changeChart = function(report, active_chart_id) {
		
		if (report.CHART_DATA.active_chart_id == active_chart_id) {
			return false;
		}
		report.CHART_DATA.active_chart_id = active_chart_id;
		$scope.renderChart(report, report.CHART_DATA);
		
	};
	
	// 차트 크기 함수
	$scope.chart_height_setting = {
		'DEFAULT' : 400,
		'EXPAND' : 700
	};
	$scope.changeChartSize = function(report, chart_size_type) {
		
		var chart_id = report.MENUID_4DEPTH;
		report.chart_size_type = chart_size_type; // size type 변경
		
		var chart_wrap_el = angular.element('#' + chart_id);
		chart_wrap_el.css('height', $scope.chart_height_setting[chart_size_type] + 'px');
		
		if (report.render_chart.module_type === 'HIGH') {
			report.render_chart.module_obj.setSize(undefined, $scope.chart_height_setting[chart_size_type]);
		}
		else if (report.render_chart.module_type === 'ZOOM') {
			report.render_chart.module_obj.updateSize();
		}
		
	};
	
	// 차트 렌더링 함수
	$scope.renderChart = function(report, chart_json) {
		
		var active_chart_id = chart_json.active_chart_id;
		var active_chart_data = chart_json.chart_data_set[active_chart_id];
		var visual_type = active_chart_data.VISUAL_TYPE;
		
		if (active_chart_data.VISUAL_TYPE !== 'network') {
			$timeout(function() {
				report.render_chart.module_type = 'HIGH';
				
				report.render_chart.module_obj = Highcharts.chart(active_chart_data.MENUID_4DEPTH, active_chart_data.CHART_OPTION, function(chart) {
					if(chart.series.length == 0) {
						chart.showLoading($scope.locale_result.REPORT_NO_LIST);
					}
				});
				report.render_chart.module_obj.setSize(undefined, $scope.chart_height_setting[report.chart_size_type]);
			}, 0);
		}
		// network 차트 유형 렌더링
		else {
			$timeout(function() {
				var container_el = document.getElementById(active_chart_data.MENUID_4DEPTH);
				active_chart_data.CHART_OPTION.container = container_el;
				angular.element(container_el).css('height', $scope.chart_height_setting[report.chart_size_type] + 'px');
				report.render_chart.module_type = 'ZOOM';
				report.render_chart.module_obj = new NetChart(active_chart_data.CHART_OPTION);
				report.render_chart.module_obj.updateSize();
			}, 0);
		}
		
		// high chart data table remove
		angular.element('.highcharts-data-table').remove();
		
	};
	
	// 숫자인지 확인하는 함수
	$scope.isNumber = function (text) {
		// percent 기호 제외
		var number_text = text.replace('%','');
		//  쉼표 제외
		number_text = text.replace(',','');
		return !isNaN(parseFloat(number_text)) && isFinite(number_text);
	};
	
	// 날짜인지 확인하는 함수
	$scope.isDateFormat = function (header_key) {
		return (header_key.indexOf('DATE') != -1 ? true : false);
	};
	
	// 포맷팅을 해야할 데이터인지 아닌지 검증하는 함수
	$scope.isNotFormatting = function(header_key) {
		var bTF = false;
		var suffix_arr = ['NO', 'DATE', 'EXED', 'RECD', 'YR', '_KEY', 'ID']; // 숫자형태지만, 숫자로 처리하지 않아야 하는 필드 명 목록 배열
		
		// suffix 검증
		angular.forEach(suffix_arr, function(suffix) {
			var key_length = header_key.length; 
			var suffix_length = suffix.length; 
			var key_substring = header_key.substring(key_length - suffix_length, key_length);
			
			if (key_substring === suffix) {
				bTF = true;
			}
		});		
		
		// 포함되는 문자열 검증
		if (!bTF && header_key.indexOf('PAT_USED_AT_SAME_SUIT') !== -1) {
			bTF = true;
		}
		
		return bTF;
	}
	
	// 날짜, 숫자 포맷 함수
	$scope.is_masking = false;
	$scope.getFormatValue = function (data_display_type, report_value, header_key) {
		
		if (!report_value || report_value.trim().length == 0) {
			return '';
		}
		
		report_value = report_value.trim();
		var format_value = '';
		var format_type = 'PLAIN'; // PLAIN, DATE, INTEGER, FLOAT, PERCENT
		
		// 날짜(DATE)인 경우
		if ($scope.isDateFormat(header_key)) {
			format_type = 'DATE';
			if (report_value.length == 8) {
				format_value = report_value.substr(0,4) + '-' + report_value.substr(4,2) + '-' + report_value.substr(6,2);
			}
			else if (report_value.length > 8) {
				format_value = report_value.substring(0,4) + '-' + report_value.substring(4,6) + '-' + report_value.substring(6,8) + ' ' + report_value.substring(8, report_value.length);
			}
			else {
				format_value = report_value;
			}
		}
		// 포맷팅을 하지않고 그대로 출력해야하는 경우
		else if ($scope.isNotFormatting(header_key)) {
			format_type = 'PLAIN';
			format_value = report_value;
		}
		// 숫자인지 확인
		else if ($scope.isNumber(report_value)) {
			if (data_display_type === 'PERCENT') {
				format_type = 'PERCENT';
			}
			else {
				// 정수
				if (Number.isInteger(Number(report_value))) {
					format_type = 'INTEGER';
				}
				// 실수
				else {
					format_type = 'FLOAT';
				}
			}
			format_value = report_value.format();
		}
		else {
			format_value = report_value;
		}
		
		// 페이지 접근 등급에 따라서 masking 처리
		
		// free 등급(score : 0)은 프리패스 2020.12.22. 로그인 기능이 없기 때문에 masking 로직 주석처리 (김범수)
		/*if ($scope.report_result.ACCESS_LEVEL_SCORE > 0) {
			// 비로그인
			if (!$scope.report_result.LOGIN_PROD_LEVEL_SCORE) {
				$scope.is_masking = true;
			}
			// 로그인 
			else {
				// 페이지의 접근 권한이 LOGIN이 아닐경우 접근등급 및 만료일자 검증[ACCESS_LEVEL_SCORE => LOGIN = 1]
				if ($scope.report_result.ACCESS_LEVEL_SCORE > 1) {
					if (($scope.report_result.ACCESS_LEVEL_SCORE > $scope.report_result.LOGIN_PROD_LEVEL_SCORE) || ($scope.aBox.currentDt > $scope.aBox.loginEndDt)) {
						$scope.is_masking = true;
					}
				}
			}
		}*/
		
		// free url이 아니면서 마스킹이 참이면 마스킹
		if ($scope.is_masking && $scope.report_result.IS_FREE_URL !== 'Y') {
			
			// 문자는 띄어쓰기 기준 첫번째만 정상출력, 이후는 전부 masking
			if(format_type === 'PLAIN' || format_type === 'DATE') {
				var text_arr = format_value.split(' ');
				
				for (var text_index in text_arr) {
					if (text_index > 0) {
						text_arr[text_index] = text_arr[text_index].replace(/\S/gi, '*'); 
					}
				}
				format_value = text_arr.join(' ');
			}		
			else {
				
				var num = Number(report_value);

		    	// 1000단위 미만은 masking 안함
				if (num < 1000) {
					format_value = report_value.format(); // 소수부 있으면 없앰 ex) 10.0 => 10
				}
				// 1000단위 이상 쉼표를 기준으로 앞에만 출력 나머지는 xx로 출력
				else {
					format_value = report_value.format(); // 소수부 없애고 쉼표 추가
					var int_arr = format_value.split(',');
					for (var int_index in int_arr) {
						if (int_index > 0) {
							int_arr[int_index] = int_arr[int_index].replace(/\S/gi, 'x'); 
						}
					}
					format_value = int_arr.join(',');
				}
				
				// 실수이거나 퍼센트일 경우 소수점 이하 자리수 xx로 출력
				if (format_type === 'FLOAT' || format_type === 'PERCENT') {
					var float_arr = format_value.split('.');
					for (var float_index in float_arr) {
						if (float_index > 0) {
							float_arr[float_index] = float_arr[float_index].replace(/\S/gi, 'x'); 
						}
					}
					format_value = float_arr.join('.');
				}
			}
		}
		
		// 퍼센트일 경우 % 기호 붙임
		if (format_type === 'PERCENT' ) {
			format_value += '%';
		}
		
		return format_value;
	};
	
	// annotaion에 <br> 태그 삭제 함수
	$scope.replaceHtmlTag = function(text) {
		var brRegex = new RegExp(/\<(b|Br|R)\>/gi);
		
		if (text.match(brRegex) != null) {
			text = text.replace(brRegex, ' ');
		}
		return text;
	};
	
	// 텍스트 정렬 여부 함수(날짜, ID, TYPE, 문자열)
	$scope.isTextAlign = function (row, header_key) {
		var result = false;
		
		var row_obj = row[header_key];
		// VALUE가 없을 때
		if (!row_obj || !row_obj.VALUE) {
			return false;
		}
		
		// 숫자-문자 상관없이 중앙 정렬 해더(_ID, _TYPE, _DATE)
		if (header_key.indexOf('_ID') > -1 || header_key.indexOf('_TYPE') > -1 || header_key.indexOf('DATE') > -1) {
			result = false;
		}
		// GRADE 중앙 정렬
		else if (header_key === 'GRADE') {
			result = false;
		}
		// 문자열 좌측 정렬
		else if (row_obj.DATA_DISPLAY_TYPE === 'PLAIN' && !$scope.isNumber(row_obj.VALUE)) {
			result = true;
		}
		
		return result;
	};
	
	// DISPLAY_TYPE이 CATEGORY인것에서 TECHCATE, MATCATE, PROCATE 정보 재설정(CATEID, CATE)
	$scope.setCateId = function(sub_result) {
		
		// ID 설정
		if (sub_result['TECHCATEID']) {
			sub_result['CATEID'] = sub_result['TECHCATEID'];
		}
		else if (sub_result['PROCATEID']) {
			sub_result['CATEID'] = sub_result['PROCATEID'];
		}
		else if (sub_result['MATCATEID']) {
			sub_result['CATEID'] = sub_result['MATCATEID'];
		}
		
		// VALUE 설정
		if (sub_result['TECHCATE']) {
			sub_result['CATE'] = sub_result['TECHCATE'];
		}
		else if (sub_result['PROCATE']) {
			sub_result['CATE'] = sub_result['PROCATE'];
		}
		else if (sub_result['MATCATE']) {
			sub_result['CATE'] = sub_result['MATCATE'];
		}
		
	};
	
	// 기술카테고리 Dot Wrap Click Event
	$scope.clickDotWrap = function(sub_result, depth) {
		
		var cate_depth = parseInt(depth, 10);
		// 최상위 depth인 경우 로직 중단
		if (cate_depth == 1) {
			return false;
		}
		
		// 처음으로 open 하는 경우 해당 기술 카테고리의 depth별 기술 카테고리 목록 조회
		if (!sub_result.open_depth_list) {
			$scope.getOpenDepthList(sub_result);
		} else {
			sub_result.IS_OPEN = true;
		}
	};
	
	// 기술카테고리 Open Depth List 조회
	$scope.getOpenDepthList = function(sub_result) {
		// 중복로딩 방지 하지 않음 (로딩창을 띄우지 않기 위해서)
		
		// parameter setting
		var param_obj = {
			CATE_TYPE : $scope.report_result.CATE_INFO.CATE_TYPE,
			TCD_CATEGORY_REL : $scope.report_result.CATE_INFO.TCD_CATEGORY_REL,
			TCD_CATEGORY_PATH : $scope.report_result.CATE_INFO.TCD_CATEGORY_PATH,
			TBL_NAMES_ML_CATEGORY : $scope.report_result.CATE_INFO.TBL_NAMES_ML_CATEGORY,
			TIP_FEA_CATEGORY : $scope.report_result.CATE_INFO.TIP_FEA_CATEGORY,
			CATE_MENUID_3DEPTH : $scope.report_result.CATE_INFO.MENUID_3DEPTH,
			CATE_INPUTITEM_VARSET : $scope.report_result.CATE_INFO.INPUTITEM_VARSET
		};
		
		angular.forEach($scope.report_result.REUSE_PARAM, function(value, key) {
			param_obj[key] = value;
		});
		
		// 카테고리 유형에 따라서 CATEID 세팅
		if ($scope.report_result.CATE_INFO.CATE_TYPE == 'TECHCATE') {
			param_obj['CATEID'] = sub_result.TECHCATEID.VALUE;
			param_obj['TEMPLATE_URL'] = sub_result.TECHCATE.LINK;
		}
		else if ($scope.report_result.CATE_INFO.CATE_TYPE == 'PROCATE') {
			param_obj['CATEID'] = sub_result.PROCATEID.VALUE;
			param_obj['TEMPLATE_URL'] = sub_result.PROCATE.LINK;
		}
		else if ($scope.report_result.CATE_INFO.CATE_TYPE == 'MATCATE') {
			param_obj['CATEID'] = sub_result.MATCATEID.VALUE;
			param_obj['TEMPLATE_URL'] = sub_result.MATCATE.LINK;
		}
				
		// 카테고리 Open Depth List 조회
		ReportService.getOpenDepthList(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				// 데이터 바인딩
				sub_result.open_depth_list = result.openDepthList;
				sub_result.IS_OPEN = true;
			} else {
				$scope.alert_on('red', result.REPL_MSG);
			}
		});
	};
	
	$scope.generateOpenDepthUrl = function(sub_result) {
		console.log(sub_result);
		console.log(sub_result.open_depth_list);
	};
	
	// 레이어 출력 변수
	$scope.show_layer_type = null;
	$scope.is_trial = $scope.aBox.loginIsTrialYn === 'Y';
	$scope.loginStartDt = ($scope.aBox.loginStartDt && $scope.aBox.loginStartDt.length > 8) ? $scope.aBox.loginStartDt.substring(0,4) + '.' + $scope.aBox.loginStartDt.substring(4,6) + '.' + $scope.aBox.loginStartDt.substring(6,8) : null;
	$scope.loginEndDt = ($scope.aBox.loginEndDt && $scope.aBox.loginEndDt.length > 8) ? $scope.aBox.loginEndDt.substring(0,4) + '.' + $scope.aBox.loginEndDt.substring(4,6) + '.' + $scope.aBox.loginEndDt.substring(6,8) : null;
	$scope.currentDt = ($scope.aBox.currentDt && $scope.aBox.currentDt.length > 8) ? $scope.aBox.currentDt.substring(0,4) + '.' + $scope.aBox.currentDt.substring(4,6) + '.' + $scope.aBox.currentDt.substring(6,8) : null;
	
	// 출력 레이어 판단 함수
	$scope.isShowLayer = function () {
		
		// freeurl
		if ($scope.report_result.IS_FREE_URL === 'Y') {
			return false;
		}
		
		// 회원
		if ($scope.aBox.loginPublicSeq) {
			// 등급이 낮을때
			if ($scope.report_result.ACCESS_LEVEL_SCORE > $scope.report_result.LOGIN_PROD_LEVEL_SCORE) {
				$scope.show_layer_type = 'LEVEL';
			}
			// 만료일자 다 되었을때
			else if ($scope.aBox.currentDt > $scope.aBox.loginEndDt) {
				$scope.show_layer_type = 'EXPIRED';
			}
		}
		// 비회원
		else {
			if ($scope.report_result.ACCESS_LEVEL_SCORE > 0) {
				// 로그인 레이어 출력
				$scope.show_layer_type = 'LOGIN';

				// 구글 로그인 init 함수 호출
				google_signin_init($scope.aBox.googleClientId);
				
				// 페이스북 로그인 init 함수 호출
				facebook_signin_init($scope.aBox.facebookAppId);
				
				focus('login_id');
			}			
		}
	};
	
	// 레이어 열기 함수
	$scope.openLayer = function() {
		$scope.show_layer_type = 'LOGIN';
	};
	
	// 레이어 종료 함수
	$scope.closeLayer = function() {
		$scope.show_layer_type = null;
	};
	
	$scope.layer_login_id = null;
	$scope.layer_login_password = null;
	
	// 로그인 버튼 클릭
	$scope.clickLayerLoginBtn = function() {
		
		// 아이디 빈칸 검증
		if (!$scope.layer_login_id || $scope.layer_login_id.trim().length == 0) {
			$scope.alert_on('red', '아이디를 입력해주세요.');
			return false;
		}
		
		// 비밀번호 빈칸 검증
		if (!$scope.layer_login_password || $scope.layer_login_password.trim().length == 0) {
			$scope.alert_on('red', '비밀번호를 입력해주세요.');
			return false;
		}	

		// 로그인
		ReportService.login({
			loginId : $scope.layer_login_id.trim(),
			loginPassword : $scope.layer_login_password.trim()
		}).then(function(response) {
			var result = response.result;
			var aBox = response.aBox;

			if (result.REPL_CD === '000000') {
				$scope.show_layer_type = null;
				// 새로고침
				$window.location.reload();
			} else {
				$scope.alert_on('red', result.REPL_MSG);
			}

			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 구글 로그인 연동
	$scope.googleSignInCallback = function(id_token) {
		// 중복로딩 방지
		if ($scope.is_loading)
			return false;

		$scope.is_loading = true;
		
		// 구글 로그인 연동
		ReportService.googleSignInCallback({
			googleIdToken : id_token
		}).then(function(response) {
			var result = response.result;
			var aBox = response.aBox;

			if (result.REPL_CD === '000000') {
				$scope.show_layer_type = null;
				// 새로고침
				$window.location.reload();
			} else {
				$scope.alert_on('red', result.REPL_MSG);
			}

			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	// 페이스북 로그인 연동
	$scope.faceBookSignInCallback = function(accessToken){
		
		// 중복 로딩 방지
	    if($scope.is_loading) { 
	    	return false;
	    }
	    
		$scope.is_loading = true;
				
		ReportService.faceBookSignInCallback({
			'accessToken' : accessToken
		}).then(function(response){			
			var aBox = response.aBox;
			var result = response.result;
			
			if(result.REPL_CD == "000000") {				
				$scope.show_layer_type = null;
				// 새로고침
				$window.location.reload();
			}else{
				$scope.alert_on('red', result.REPL_MSG);
			}
			$scope.is_loading = false;
		});	
	}
	// 링크드인 초기화 및 팝업 
	$scope.linkedinInit = function(){
		// 중복 로딩 방지
	    if($scope.is_loading) { 
	    	return false;
	    }
	    
		$scope.is_loading = true;
				
		ReportService.linkedinInit({			
				
		}).then(function(response){
			var aBox = response.aBox;
			var result = response.result;
			
			if(result.REPL_CD == "000000") {
				winLeft = screen.width/2 - 1000/2;
			 	winTop = screen.height/2 - 830/2;
			 	var dimensions = "width=500,height=700,left="+winLeft+",top="+winTop;
			 	
				var authwindow = $window.open(result.requestUrl,"_blank",dimensions);
                authwindow.focus();
			}else{
				$scope.alert_on('red', result.REPL_MSG);
			}
			$scope.is_loading = false;
		});
	};
	
	// 링크드인 콜백
	$scope.linkedin_callback = function(email,name,id){
		if(!email || !id) {
			return false;
		}
		$scope.linkedinSignInCallbackByOauth(email,name,id)
	}
	// 링크드인 로그인 연동
	$scope.linkedinSignInCallbackByOauth = function(email,name,id){
		// 중복 로딩 방지
	    if($scope.is_loading) { 
	    	return false;
	    }
	    
		$scope.is_loading = true;
				
		ReportService.linkedinSignInCallbackByOauth({
			'snsKey' : id,
			'snsEmail' : email,
			'snsName' : name
		}).then(function(response){
			
			var aBox = response.aBox;
			var result = response.result;
			
			if(result.REPL_CD == "000000") {				
				$scope.show_layer_type = null;
				// 새로고침
				$window.location.reload();
			}else{
				$scope.alert_on('red', result.REPL_MSG);
			}
		
			$scope.is_loading = false;
		});	
	}
	
	// 네이버 간편 로그인
	$scope.integNaverLogin = function(url) {
		$window.open(url, 'naver_login_popup', 'width=960, height=670, scrollbars=yes');
	};
	
	/*
		connected - 사용자가 Facebook에 로그인하고 앱에 로그인했습니다.
		not_authorized - 사용자가 Facebook에는 로그인했지만 앱에 로그인하지 않았습니다.
		unknown - 사용자가 Facebook에 로그인하지 않았으므로 앱에 로그인했는지 알 수 없습니다. 또는 이전에 FB.logout()이 호출되었으므로 Facebook에 연결할 수 없습니다.
	*/
	$scope.clickFacebookBtn = function() {
		// Facebook SDK 미로드(연동 비활성 포함) 시 동작하지 않는다 (FB ReferenceError 방지)
		if (typeof FB === 'undefined') { return; }
		
		FB.login(function(response) {
			if(response.status ==='connected'){						
				angular.element('#facebook').scope().faceBookSignInCallback(FB.getAuthResponse().accessToken);				
			}else if(response.status === 'not_authorized'){
				
			}else{
				
			}
		},{scope: 'email'})
	};
	
	// 각 상황별 텍스트
	$scope.layer_title = {
		'LEVEL' : {
			'BTN' : {
				inquiryTitle : $scope.locale_result.REPORT_LAYER_LEVEL_BTN_INQUIRY_TITLE,
				inquiryType : 'SU',
				inquiryUrl : $location.absUrl()
			},
			'TEXT' : {
				inquiryTitle : $scope.locale_result.REPORT_LAYER_LEVEL_TEXT_INQUIRY_TITLE,
				inquiryType : 'NO'
			},
			'TRIAL' : {
				inquiryTitle : $scope.locale_result.REPORT_LAYER_LEVEL_TRIAL_INQUIRY_TITLE,
				inquiryType : 'SU',
				inquiryUrl : $location.absUrl()
			}
		},
		'EXPIRED' : {
			'BTN' : {
				inquiryTitle : $scope.locale_result.REPORT_LAYER_EXPIRED_BTN_INQUIRY_TITLE,
				inquiryType : 'SU',
				inquiryUrl : $location.absUrl()
			},
			'TEXT' : {
				inquiryTitle : $scope.locale_result.REPORT_LAYER_EXPIRED_TEXT_INQUIRY_TITLE,
				inquiryType : 'NO',
			},
			'TRIAL' : {
				inquiryTitle : $scope.locale_result.REPORT_LAYER_EXPIRED_TRIAL_INQUIRY_TITLE,
				inquiryType : 'SU',
				inquiryUrl : $location.absUrl()
			}
		},
		'DEFAULT' : {
			inquiryTitle : $scope.locale_result.REPORT_LAYER_DEFAULT_TRIAL_INQUIRY_TITLE,
			inquiryType : 'SU',
			inquiryUrl : $location.absUrl()
		},
	};
	
	// 제휴문의 페이지 이동 함수
	$scope.moveContactPage = function(layer_type, click_type) {
		
		var url = CONTEXT.HOME + '/contact/contact.hs?';
		
		var param_obj = null;
		if (layer_type && click_type) {
			param_obj = $scope.layer_title[layer_type][click_type];
		} else {
			param_obj = $scope.layer_title['DEFAULT'];
		}
		
		// parameter serialize
		var param_arr = [];
	    for (var key in param_obj) {
	    	if (param_obj[key]) {
	    		param_arr.push(encodeURIComponent(key) + "=" + encodeURIComponent(param_obj[key]));	    		
	    	}
	    }
	    url += param_arr.join("&");
	    
	    // move
	    $window.open(url, '_blank');
	};
};

//google sign-in init 함수
var google_signin_init = function(client_id) {
	// Client Id 미설정(연동 비활성) 또는 Google SDK 미로드 시 초기화하지 않는다 (gapi ReferenceError 방지)
	if (!client_id || typeof gapi === 'undefined') { return; }
	
	gapi.load('auth2', function() {
		// Retrieve the singleton for the GoogleAuth library and set up the
		// client.
		auth2 = gapi.auth2.init({
			client_id : client_id,
			cookiepolicy : 'single_host_origin',
		// Request scopes in addition to 'profile' and 'email'
		// scope: 'additional_scope'
		});
		
		// event handler 설정
		auth2.attachClickHandler(document.getElementById('btn_google_signin'),
		{}, function(googleUser) {
			var profile = googleUser.getBasicProfile();
			var id_token = googleUser.getAuthResponse().id_token;
			
			// 구글 로그인 연동 콜백 호출
			angular.element('#btn_google_signin').scope().googleSignInCallback(id_token);

		}, function(error) {
			console.log(error);
			// 에러메세지를 유저에게 띄우지 않기
			// alert(JSON.stringify(error, undefined, 2));
		});
	});
};

// facebook sign-in init 함수
var facebook_signin_init = function(app_id) {
	// App Id 미설정(연동 비활성) 시 SDK를 로드하지 않는다
	if (!app_id) { return; }
	
	window.fbAsyncInit = function() {
		FB.init({
			appId : app_id,
			cookie : true,
			xfbml : true,
			version : 'v3.2'
		});

		FB.AppEvents.logPageView();
	};

	(function(d, s, id) {
		var js, fjs = d.getElementsByTagName(s)[0];
		if (d.getElementById(id)) {
			return;
		}
		js = d.createElement(s);
		js.id = id;
		js.src = "https://connect.facebook.net/en_US/sdk.js";
		fjs.parentNode.insertBefore(js, fjs);
	}(document, 'script', 'facebook-jssdk'));

};

report_controller.controller('ReportController', ['$scope', '$window', '$timeout', '$location', '$filter', '$sce', 'focus', 'ReportService', ReportController]);

// sub category order condition click event directive
report_controller.directive('subCateOrderCondition', function() {
	return function(scope, el, attrs) {
		el.bind('click', function(e) {
			var targetEl = angular.element(e.currentTarget);	// 현재 클릭한 요소
			var orderType = '';
			
			// 선택된 요소를 제외한 다른 정렬조건들은 Active 해제
			targetEl.siblings().removeClass('select').removeClass('up').removeClass('down');
			
			// 초기화를 클릭한 경우 ACTIVE 로직은 수행하지 않음
			if (attrs.subCateOrderCondition !== 'reset') {
				// Active가 이미 되어있는 경우
				if (targetEl.hasClass('select')) {
					// 기존 ASC로 선택되어 있는경우
					if (targetEl.hasClass('up')) {
						targetEl.removeClass('up');
						targetEl.addClass('down');
						orderType = 'desc';
					}
					// 기존 DESC로 선택되어 있는 경우
					else {
						targetEl.removeClass('down');
						targetEl.addClass('up');
						orderType = 'asc';
					}
				}
				// Active가 안되어 있는 경우
				else {
					// ASC로 선택
					targetEl.addClass('select');
					targetEl.addClass('down');
					orderType = 'desc';
				}
			}
			
			// 정렬
			scope.getSortingResultInSubCate(attrs.subCateOrderCondition, orderType);
		});
	};
});

// 3DEPTH MENU 가로 Scroll 이벤트
report_controller.directive('scrollMenu', function() {
	return function(scope, el, attrs) {
		let isDown = false;
		let startX;
		let scrollLeft;
		
		el.bind('mousedown', function(e) {
			isDown = true;
			el.addClass('active');
			startX = e.pageX - el.offset().left;
			scrollLeft = el.scrollLeft();
		});
		el.bind('mouseleave', function() {
			isDown = false;
			el.removeClass('active');
		});
		el.bind('mouseup', function() {
			isDown = false;
			el.removeClass('active');
		});
		el.bind('mousemove', function(e) {
			if (!isDown) return;
			e.preventDefault();
			const x = e.pageX - el.offset().left;
			const walk = (x - startX) * 1;
			el.scrollLeft(scrollLeft - walk);
		});
	};
});

// 2DEPTH / 3DEPTH MENU OVERFLOW 이벤트
report_controller.directive('onoverflow', function() {
	return function(scope, el, attrs) {
		angular.element(function() {
			// 보이는 element만 width를 가져올 수 있기 때문에 페이지 로딩 시 보이는 메뉴만 처리함
			if (el.is(':visible')) {
				var ul = el.find('ul');
				var li_list = el.find('li');
				var tot_width = 0;
				angular.forEach(li_list, function(li) {
					var el_li = angular.element(li);
					tot_width += el_li.width();
				});
				
				// 보이지 않는 메뉴가 있는 경우 버튼 활성화
				if (ul.width() < tot_width) {
					el.find('button.right').prop('disabled', false);
				}
			}
		});
	};
});

// 2DEPTH / 3DEPTH MENU LEFT, RIGHT NAVI Button Click Event
report_controller.directive('menuNaviBtn', function() {
	return function(scope, el, attrs) {
		var ul = undefined;
		var tot_width = 0; // 목록의 전체 길이
		
		angular.element(function() {
			ul = el.siblings('ul');
			
			// 목록의 전체 길이 계산
			angular.forEach(ul.find('li'), function(li) {
				var li_el = angular.element(li);
				tot_width += li_el.width();
			});
		});
		
		el.bind('click', function(e) {
			var scroll_left = ul.scrollLeft();
			var ul_width = angular.element(ul).width();
			
			switch (attrs.menuNaviBtn) {
			
			// 오른쪽 버튼인 경우
			case 'R':
				// 이미 오른쪽 끝부분인 경우 로직 중단
				if (scroll_left === tot_width) { return false; }
				
				// 오른쪽 끝으로 이동하게 되는 경우
				if (scroll_left + ul_width > tot_width - ul_width) {
					ul.animate({
						scrollLeft: tot_width
					}, 1000);
					el.prop('disabled', true);
				}
				// 오른쪽 끝이 아닌 경우
				else {
					ul.animate({
						scrollLeft: ul_width
					}, 1000);
				}
				
				el.siblings('button.left').prop('disabled', false); // 왼쪽 버튼 활성화
				break;
				
			// 왼쪽 버튼인 경우
			case 'L':
				// 이미 왼쪽 끝부분인 경우 로직 중단
				if (scroll_left === 0) { return false; }
				
				// 왼쪽 끝으로 이동하게 되는 경우
				if (scroll_left - ul_width < 0) {
					ul.animate({
						scrollLeft: 0
					}, 1000);
					el.prop('disabled', true);
				}
				// 왼쪽 끝이 아닌 경우
				else {
					ul.animate({
						scrollLeft: scroll_left - ul_width
					}, 1000);
				}
				
				el.siblings('button.right').prop('disabled', false); // 오른쪽 버튼 활성화
				break;

			default:
				return;
			}
			
		});
	};
});

//Sub Tech Cate List 조회 filter
report_controller.filter('subTechCateFilter', function() {
	return function(list, key) {
		if (!(list && key)) return;
		var sub_list = [];
		
		// TOP_C_ID가 같은것만 뽑아냄
		angular.forEach(list, function(obj) {
			if (obj.TOP_C_ID === key) {
				sub_list.push(obj);
			}
		});
		
		return sub_list;
	}
});

report_controller.directive('loginEnter', function () {
    return function (scope, element, attrs) {
        element.bind("keydown keypress", function (event) {
            if (event.which === 13) {
                scope.$apply(function () {
                    scope.$eval(attrs.loginEnter);
                });
                event.preventDefault();
            }
        });
    };
})

/*
 * popup directive
 * url : 이동할 url
 * dimensions : 팝업 속성값
 * callback : 콜백 함수 
 */
report_controller.directive("popup", function($window){
    return {
        restrict: "AE",
        scope: {
            callback : "=",
            init : "="
        },
        link: function(scope, element){
        	
            $window.callback = function(email,name,id){
                scope.callback(email,name,id);                
            };
            element.on("click", function(e){
            	scope.init();
            });
        }
    };
});