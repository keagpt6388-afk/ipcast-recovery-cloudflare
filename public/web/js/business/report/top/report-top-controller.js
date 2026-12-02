/*
@description
	: report_top module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.report.top", ['ngCookies', 'ngMO.report.top.controller', 'ngMO.report.top.service']);

angular.module("ngMO.report.top.controller", []);
angular.module("ngMO.report.top.service", []);

/* ========================================================================================= */

/*
@description
	: report_top controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var report_top_controller = angular.module('ngMO.report.top.controller');

/* report_top controller */
var ReportTopController = function($rootScope, $cookies, $window, $location, $filter, focus, ReportTopService) {
	
	/* Global 변수 초기화 */
	$rootScope.SESSION = SESSION;
	
	/* 검색 관련 변수 설정 */
	$rootScope.prospect_grade_list = [
		{ LABEL : '-', VALUE : '' },
		{ LABEL : 'S(1%)', VALUE : '13' },
		{ LABEL : 'A+(2.5%)', VALUE : '12' },
		{ LABEL : 'A0(5%)', VALUE : '11' },
		{ LABEL : 'A-(10%)', VALUE : '10' },
		{ LABEL : 'A or better(top 10%)', VALUE : '10+' },
		{ LABEL : 'B+(17%)', VALUE : '9' },
		{ LABEL : 'B0(30%)', VALUE : '8' },
		{ LABEL : 'B-(50%)', VALUE : '7' },
		{ LABEL : 'B or better(top 50%)', VALUE : '7+' },
		{ LABEL : 'C+(70%)', VALUE : '6' },
		{ LABEL : 'C0(83%)', VALUE : '5' },
		{ LABEL : 'C-(90%)', VALUE : '4' },
		{ LABEL : 'C or better(top 90%)', VALUE : '4+' },
		{ LABEL : 'D+(95%)', VALUE : '3' },
		{ LABEL : 'D0(98%)', VALUE : '2' }
	]; // 유망성 등급 option 목록
	
	// 검색창 초기화
	$rootScope.clearSearch = function() {
		$rootScope.is_show_search_form = false; // 검색창 출력 여부
		$rootScope.prospect_grade = $rootScope.prospect_grade_list[0];

		$rootScope.header_search_keyword = '';
		$rootScope.search_keyword_list = [
			{ PLACEHOLDER : '키워드를 입력해주세요.' }
		]; // 키워드 검색 입력창 목록
		$rootScope.search_corp_list = [
			{ PLACEHOLDER : '기업을 입력해주세요.' }
		]; // 기업 검색 입력창 목록
		$rootScope.search_rsr_list = [
			{ PLACEHOLDER : '연구자를 입력해주세요.' }
		]; // 연구자 검색 입력창 목록
		$rootScope.search_agent_list = [
			{ PLACEHOLDER : '대리인을 입력해주세요.' }
		]; // 대리인 검색 입력창 목록
		
		$rootScope.is_show_kw_input = true; // 키워드 입력창 출력 여부
		$rootScope.is_show_corp_input = true; // 기업 입력창 출력 여부
		$rootScope.is_show_rsr_input = true; // 연구자 입력창 출력 여부
		$rootScope.is_show_agent_input = true; // 대리인 입력창 출력 여부
		$rootScope.is_show_prospect_grade = false; // 유망성 등급 출력 여부
		$rootScope.is_show_limit_cate = false; // 카테고리 한정 출력 여부
		$rootScope.is_show_tot_pub_pat = false; // 총 공개 특허수 출력 여부
		$rootScope.is_show_ann_pat_gr = false; // 연단위 특허 증가율 출력 여부
		$rootScope.is_show_ann_pat_incr = false; // 연단위 특허 증감율 출력 여부
		$rootScope.is_diabled_search_btn = true; // 검색버튼 비활성화 여부

		$rootScope.is_type_kw = false; // 키워드 입력창 입력 여부
		$rootScope.is_type_corp = false; // 기업 입력창 입력 여부
		$rootScope.is_type_rsr = false; // 연구자 입력창 입력 여부
		$rootScope.is_type_agent = false; // 대리인 입력창 입력 여부
		
		angular.element('#advanced_search_toggle').prop('checked', false);
	};
	$rootScope.clearSearch();
	/* 검색 관련 변수 설정 */
	
	/* 언어 설정 영역 */
	/* 언어 변수 설정 */
	$rootScope.is_loading = false;
	$rootScope.is_show_lang_form = false; // 언어 설정 레이어 출력 여부
	if($cookies.get('UI_LOCALE')){
		$rootScope.selected_locale = $cookies.get('UI_LOCALE').toUpperCase();
		$rootScope.selected_ui_lang = $cookies.get('UI_LANG').toUpperCase();
		$rootScope.selected_data_lang = $cookies.get('DATA_LANG').toUpperCase();
	}
	
	$rootScope.selected_ui_lang_txt = '';
	
	/* 즐겨찾기 변수 설정 */
	$rootScope.bookmark_current_list =[];	// 즐겨찾기 목록
	
	// 기본 LOCALE, LANG 값 설정
	$rootScope.setDefaultLocale = function(locale, ui_lang, data_lang) {
		if(locale) {
			$rootScope.selected_locale = locale.toUpperCase();
		}
		if (ui_lang) {
			$rootScope.selected_ui_lang = ui_lang.toUpperCase();
		}	
		if (data_lang) {
			$rootScope.selected_data_lang = data_lang.toUpperCase();
		}		
	};
	
	// 언어(LOCALE/UI_LANG) 목록 조회
	$rootScope.getLocaleLang = function(request_locale, request_uilang) {
		
		// 중복로딩 방지
		if ($rootScope.is_loading) return false;
		
		var paramObj = {
			uiLocale : (request_locale) ? request_locale : $cookies.get('UI_LOCALE').toUpperCase(),
			uiLang : (request_uilang) ? request_uilang : $cookies.get('UI_LANG').toUpperCase()
		};
		
		// 언어(LOCALE/UI_LANG) 목록 조회
		ReportTopService.getLocaleLang(paramObj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				
				$rootScope.selected_locale = aBox.uiLocale.toUpperCase();	// 기존 선택 locale
				$rootScope.selected_ui_lang = aBox.uiLang.toUpperCase();	// 기존 선택 lang
				$rootScope.checked_locale = aBox.uiLocale.toUpperCase();	// 레이어 선택 locale
				$rootScope.checked_ui_lang = aBox.uiLang.toUpperCase();	// 레이어 선택 lang
				$rootScope.checked_data_lang = aBox.dataLang.toUpperCase();	// data lang
				$rootScope.locale_list = result.localeList;	// 지역 목록
				$rootScope.ui_lang_list = result.langList;	// 언어 목록
				
				// 선택한 Locale(지역) 설정
				for (var i=0; i<$rootScope.ui_lang_list.length; i++) {
					var lang_val = $rootScope.ui_lang_list[i].VALUE.toUpperCase();
					
					if (lang_val == $rootScope.selected_ui_lang) {
						$rootScope.selected_ui_lang_text = $rootScope.ui_lang_list[i].TEXT;
						$rootScope.selected_ui_lang_short_text = $rootScope.ui_lang_list[i].SHORT_TEXT;
						break;
					}
				}
				
				// 선택한 Language(언어) 설정
				for (var i=0; i<$rootScope.locale_list.length; i++) {
					var locale_val = $rootScope.locale_list[i].VALUE.toUpperCase();
					
					if (locale_val == $rootScope.selected_locale) {
						$rootScope.selected_locale_text = $rootScope.locale_list[i].SHORT_TEXT;
						$rootScope.selected_locale_img_name = $rootScope.locale_list[i].IMG_NAME;
						break;
					}
				}
			} else {				
				$rootScope.alert_on('red', result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$rootScope.is_loading = false;
		});
	};
	
	// 언어(LOCALE/UI_LANG) 선택
	$rootScope.checkLocaleLang = function(lang_type, lang_value) {
		switch(lang_type) {
			case 'LOCALE' :
				$rootScope.checked_locale = lang_value.toUpperCase();
				break;
			case 'UI_LANG' :
				$rootScope.checked_ui_lang = lang_value.toUpperCase();
				break;
			case 'DATA_LANG' :
				$rootScope.checked_data_lang = lang_value.toUpperCase();
				break;
		}
	};
	
	// 언어(LOCALE/UI_LANG) 설정
	$rootScope.setLocaleLang = function() {
		
		// 중복로딩 방지
		if ($rootScope.is_loading) return false;
		
		// 언어(LOCALE/UI_LANG) 설정
		ReportTopService.setLocaleLang({
			uiLocale : $rootScope.checked_locale,
			uiLang : $rootScope.checked_ui_lang,
			dataLang : $rootScope.checked_data_lang
		})
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				var pairs = location.search.slice(1).split('&');
				var paramString = '';
				pairs.forEach(function(pair) {
					pair = pair.split('=');
					if (paramString) paramString += '&';
					
					if (pair[0] == 'LOCALE') {
						paramString += pair[0] + '=' + $rootScope.checked_locale.toUpperCase(); 
					} else if (pair[0] == 'UI_LANG') {
						paramString += pair[0] + '=' + $rootScope.checked_ui_lang.toUpperCase(); 
					} else if (pair[0] == 'DATA_LANG') {
						paramString += pair[0] + '=' + $rootScope.checked_data_lang.toUpperCase(); 
					} else {
						paramString += pair[0] + '=' + pair[1];
					}
				});
				location.replace($location.path() + '?' + paramString);
			} else {
				$rootScope.alert_on('red', result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$rootScope.is_loading = false;
			
		});
	};
	/* 언어 설정 영역 */
	
	/* 검색창 영역 */
	// Advanced Search Condition 목록 조회
	$rootScope.getAdvancedSearchConditionList = function() {
		// Advanced Search Condition 목록 로딩
		ReportTopService.getAdvancedSearchConditionList({})
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				// 데이터 바인딩
				$rootScope.advanced_search_condition_list = result.advancedSearchConditionList; // Advanced Search Condition 목록
				
			} else {
				$rootScope.alert_on('red', result.REPL_MSG);
			}
		});
	};
	
	// Advanced Search 검색창 > input 추가 버튼 클릭
	$rootScope.addItemToSearchList = function(target_list) {
		target_list.push({
			PLACEHOLDER : target_list[0].PLACEHOLDER
		});
	};
	
	// Advanced Search 검색창 > input 삭제 버튼 클릭
	$rootScope.removeItemToSearchList = function(target_idx, target_list) {
		target_list.splice(target_idx, 1);
	};
	
	// Advanced Search Form 구성
	$rootScope.makeDynamicSearchForm = function() {
		// 키워드 input 입력 판별
		var is_typed_kw = false;
		var search_keyword_list_length = $rootScope.search_keyword_list.length;
		for (var i=0; i<search_keyword_list_length; i++) {
			var s_obj = $rootScope.search_keyword_list[i];
			var input_value = s_obj.VALUE;
			
			if (input_value != undefined && input_value.trim().length > 0) {
				is_typed_kw = true;
				break;
			}
		}
		
		$rootScope.is_type_kw = is_typed_kw; // 키워드 입력창 입력 여부
		
		// 기업 input 입력 판별
		var is_typed_corp = false;
		var search_corp_list_length = $rootScope.search_corp_list.length;
		for (var i=0; i<search_corp_list_length; i++) {
			var s_obj = $rootScope.search_corp_list[i];
			var input_value = s_obj.VALUE;
			
			if (input_value != undefined && input_value.trim().length > 0) {
				is_typed_corp = true;
				break;
			}
		}
		
		$rootScope.is_type_corp = is_typed_corp; // 기업 입력창 입력 여부
		
		// 연구자 input 입력 판별
		var is_typed_rsr = false;
		var search_rsr_list_length = $rootScope.search_rsr_list.length;
		for (var i=0; i<search_rsr_list_length; i++) {
			var s_obj = $rootScope.search_rsr_list[i];
			var input_value = s_obj.VALUE;
			
			if (input_value != undefined && input_value.trim().length > 0) {
				is_typed_rsr = true;
				break;
			}
		}
		
		$rootScope.is_type_rsr = is_typed_rsr; // 연구자 입력창 입력 여부
		
		// 대리인 input 입력 판별
		var is_typed_agent = false;
		var search_agent_list_length = $rootScope.search_agent_list.length;
		for (var i=0; i<search_agent_list_length; i++) {
			var s_obj = $rootScope.search_agent_list[i];
			var input_value = s_obj.VALUE;
			
			if (input_value != undefined && input_value.trim().length > 0) {
				is_typed_agent = true;
				break;
			}
		}
		$rootScope.is_type_agent = is_typed_agent; // 대리인 입력창 입력 여부
		
		var search_condition_obj = $filter('filter')($rootScope.advanced_search_condition_list, { 
				KW_INPUT_YN : ($rootScope.is_type_kw ? 'Y' : 'N'),
				CORP_INPUT_YN : ($rootScope.is_type_corp ? 'Y' : 'N'),
				RSR_INPUT_YN : ($rootScope.is_type_rsr ? 'Y' : 'N'),
				AGENT_INPUT_YN : ($rootScope.is_type_agent ? 'Y' : 'N')
			})[0];
		
		$rootScope.is_show_prospect_grade = (search_condition_obj.PROSPECT_GRADE_SHOW_YN == 'Y' ? true : false); // 유망성 등급 출력 여부
		/*$rootScope.is_show_limit_cate = (search_condition_obj.LIMIT_CATE_SHOW_YN == 'Y' ? true : false);*/ // 카테고리 한정 출력 여부 TODO 현재 출력되는 조합이 없어서 일단 주석처리 (2019.03.14.김범수)
		$rootScope.is_show_tot_pub_pat = (search_condition_obj.TOT_PUB_PATENT_SHOW_YN == 'Y' ? true : false); // 총 공개 특허수 출력 여부
		$rootScope.is_show_ann_pat_gr = (search_condition_obj.ANN_PAT_GR_SHOW_YN == 'Y' ? true : false); // 연단위 특허 증가율 출력 여부
		$rootScope.is_show_ann_pat_incr = (search_condition_obj.ANN_PAT_INCR_SHOW_YN == 'Y' ? true : false); // 연단위 특허 증감율 출력 여부
		
		if (search_condition_obj.INPUT_VALID == 'Y') {
			$rootScope.is_diabled_search_btn = false; // 검색버튼 비활성화 여부
			
		} else {
			$rootScope.is_diabled_search_btn = true; // 검색버튼 비활성화 여부
		}
	};
	
	// Quick Search Detect Enter Keyup Event
	$rootScope.detectQuickSearchEnterKeyup = function(evt) {		
		if (evt.which === 13) {
			$rootScope.clickSearchButton();
		}
	};
	
	// Quick Search 검색하기 버튼 클릭
	$rootScope.clickSearchButton = function() {
		if (!$rootScope.header_search_keyword) {
			$rootScope.alert_on('red', '검색어를 입력해주세요.');
			return false;
		}
		
		$window.open(CONTEXT.HOME + '/search/searchResult.hs?q=' + utfEncode($rootScope.header_search_keyword), '_blank');	// 새탭으로 검색결과 이동
		$rootScope.clearSearch();	// 검색 레이어 초기화 및 숨김
	};
	
	// Advanced Search Detect Enter Keyup Event
	$rootScope.detectAdvancedSearchEnterKeyup = function(evt) {
		if (evt.which === 13) {
			$rootScope.clickAdvancedSearchButton();
		}
	};
	
	// Advanced Search 검색하기 버튼 클릭
	$rootScope.clickAdvancedSearchButton = function() {
		// 검색버튼 비활성화시 로직 진행 중단
		if ($rootScope.is_diabled_search_btn) {
			return false;
		}
		
		// URI Parameter setting
		var uri_param = '';
		
		// 키워드 검색어 파라미터 설정
		if ($rootScope.is_type_kw) {
			uri_param += 'k=';
			var is_setting = false;	// 파라미터 설정 여부
			angular.forEach($rootScope.search_keyword_list, function(keyword, idx) {
				if (keyword.VALUE) {
					if (is_setting) {
						uri_param += ',';
					}
					uri_param += keyword.VALUE;
					is_setting = true;
				}
				
				if (($rootScope.search_keyword_list.length-1) === idx) {
					uri_param += '&';
				}
			});
		}
		
		// 기업 검색어 파라미터 설정
		if ($rootScope.is_type_corp) {
			uri_param += 'c=';
			var is_setting = false;	// 파라미터 설정 여부
			angular.forEach($rootScope.search_corp_list, function(keyword, idx) {
				if (keyword.VALUE) {
					if (is_setting) {
						uri_param += ',';
					}
					uri_param += keyword.VALUE;
					is_setting = true;
				}
				
				if (($rootScope.search_corp_list.length-1) === idx) {
					uri_param += '&';
				}
			});
		}
		
		// 연구자 검색어 파라미터 설정
		if ($rootScope.is_type_rsr) {
			uri_param += 'r=';
			var is_setting = false;	// 파라미터 설정 여부
			angular.forEach($rootScope.search_rsr_list, function(keyword, idx) {
				if (keyword.VALUE) {
					if (is_setting) {
						uri_param += ',';
					}
					uri_param += keyword.VALUE;
					is_setting = true;
				}
				
				if (($rootScope.search_rsr_list.length-1) === idx) {
					uri_param += '&';
				}
			});
		}
		
		// 대리인 검색어 파라미터 설정
		if ($rootScope.is_type_agent) {
			uri_param += 'a=';
			var is_setting = false;	// 파라미터 설정 여부
			angular.forEach($rootScope.search_rsr_list, function(keyword, idx) {
				if (keyword.VALUE) {
					if (is_setting) {
						uri_param += ',';
					}
					uri_param += keyword.VALUE;
					is_setting = true;
				}
				
				if (($rootScope.search_rsr_list.length-1) === idx) {
					uri_param += '&';
				}
			});
		}
		
		// 유망성 등급 파라미터 설정
		if ($rootScope.is_show_prospect_grade && $rootScope.prospect_grade.VALUE) {
			uri_param += 'gds=' + $rootScope.prospect_grade.VALUE.toString().replace('+', '') + '&';
			
			// better
			if ($rootScope.prospect_grade.VALUE.indexOf('+') !== -1) {
				uri_param += 'gde=' + $rootScope.prospect_grade_list[1].VALUE + '&';
			}
			// normal
			else {
				uri_param += 'gde=' + $rootScope.prospect_grade.VALUE + '&';
			}
		}

		// 총 공개 특허수 파라미터 설정
		if ($rootScope.is_show_tot_pub_pat) {
			// 범위 검증
			if ($rootScope.tot_pub_pat_from || $rootScope.tot_pub_pat_to) {
				// 범위를  한쪽만 입력한 경우 or 올바른 범위를 입력하지 않은 경우
				if ((!$rootScope.tot_pub_pat_from || !$rootScope.tot_pub_pat_to) || (Number($rootScope.tot_pub_pat_to) < Number($rootScope.tot_pub_pat_from))) {
					$rootScope.alert_on('red', '총 공개 특허수 범위를 확인해주세요.');
					return false;
				}
				
				// 파라미터 설정
				uri_param += 'tppf=' + $rootScope.tot_pub_pat_from + '&';
				uri_param += 'tppt=' + $rootScope.tot_pub_pat_to + '&';
			}
			
			// ~이상으로 입력한 값보다 ~까지로 입력한 값이 더 작을 경우 검증
			if ($rootScope.tot_pub_pat_over) {
				if (Number($rootScope.tot_pub_pat_over) > Number($rootScope.tot_pub_pat_to)) {
					$rootScope.alert_on('red', '총 공개 특허수 범위를 확인해주세요.');
					return false;
				}
				
				// 파라미터 설정
				uri_param += 'tppo=' + $rootScope.tot_pub_pat_over + '&';
			}
			
		}
		
		// 연 단위 특허 증가율 파라미터 설정
		if ($rootScope.is_show_ann_pat_gr) {
			// 범위 검증
			if ($rootScope.ann_pat_gr_from || $rootScope.ann_pat_gr_to) {
				// 범위를  한쪽만 입력한 경우 or 올바른 범위를 입력하지 않은 경우
				if ((!$rootScope.ann_pat_gr_from || !$rootScope.ann_pat_gr_to) || (Number($rootScope.ann_pat_gr_to) < Number($rootScope.ann_pat_gr_from))) {
					$rootScope.alert_on('red', '연 단위 특허 증가율 범위를 확인해주세요.');
					return false;
				}
				
				// 파라미터 설정
				uri_param += 'apgf=' + $rootScope.ann_pat_gr_from + '&';
				uri_param += 'apgt=' + $rootScope.ann_pat_gr_to + '&';
			}
			
			// ~이상으로 입력한 값보다 ~까지로 입력한 값이 더 작을 경우 검증
			if ($rootScope.ann_pat_gr_over) {
				if (Number($rootScope.ann_pat_gr_over) > Number($rootScope.ann_pat_gr_to)) {
					$rootScope.alert_on('red', '연 단위 특허 증가율 범위를 확인해주세요.');
					return false;
				}
				
				// 파라미터 설정
				uri_param += 'apgo=' + $rootScope.ann_pat_gr_over + '&';
			}
		}
		
		// 연 단위 특허 증감율 파라미터 설정
		if ($rootScope.is_show_ann_pat_incr) {
			// 범위 검증
			if ($rootScope.ann_pat_incr_from || $rootScope.ann_pat_incr_to) {
				// 범위를  한쪽만 입력한 경우 or 올바른 범위를 입력하지 않은 경우
				if ((!$rootScope.ann_pat_incr_from || !$rootScope.ann_pat_incr_to) || (Number($rootScope.ann_pat_incr_to) < Number($rootScope.ann_pat_incr_from))) {
					$rootScope.alert_on('red', '연 단위 특허 증감율 범위를 확인해주세요.');
					return false;
				}
				
				// 파라미터 설정
				uri_param += 'apif=' + $rootScope.ann_pat_incr_from + '&';
				uri_param += 'apit=' + $rootScope.ann_pat_incr_to + '&';
			}
			
			// ~이상으로 입력한 값보다 ~까지로 입력한 값이 더 작을 경우 검증
			if ($rootScope.ann_pat_incr_over) {
				if (Number($rootScope.ann_pat_incr_over) > Number($rootScope.ann_pat_incr_to)) {
					$rootScope.alert_on('red', '연 단위 특허 증감율 범위를 확인해주세요.');
					return false;
				}
				
				// 파라미터 설정
				uri_param += 'apio=' + $rootScope.ann_pat_incr_over + '&';
			}
		}
		
		var uri = CONTEXT.HOME + '/search/searchResult.hs?' + uri_param.slice(0, -1);	// 마지막 '&' 제거
		$window.open(CONTEXT.HOME + '/search/searchResult.hs?' + uri_param.slice(0, -1), '_blank');	// 새탭으로 검색결과 이동
		$rootScope.clearSearch();	// 검색 레이어 초기화 및 숨김
	};
	/* 검색창 영역 */
	
	/* 포트폴리오 Modal 영역 START */
	$rootScope.setPortfolioModal = function() {
		$rootScope.portfolio_modal = {
			is_open : false,
			portfolio_search_keyword : '',
			selected_portfolio : undefined,
			selected_url_folder : undefined,
			current_portfolio_page_num : 1,
			current_url_folder_page_num : 1,
			is_show_portfolio_modal : false,
			is_show_url_folder_modal : false
			
		};
	};
	$rootScope.setPortfolioModal();
	
	/**
	 * 포트폴리오 목록 조회
	 */
	$rootScope.getPortfolioList = function() {
		// 중복 로딩 방지
		if($rootScope.is_loading) return false;
		$rootScope.is_loading = true;
		
		ReportTopService.getPortfolioList({
			portfolioSearchKeyword : $rootScope.portfolio_modal.portfolio_search_keyword,
			num : $rootScope.portfolio_modal.current_portfolio_page_num
		})
		.then(function(response){
			var aBox = response.aBox;
			var result = response.result;
			
			if(result.REPL_CD == "000000") {				
				$rootScope.portfolio_list = result.portfolioList;
				$rootScope.portfolio_paging_html = result.paging;
				
			}else{
				$rootScope.alert_on('red', result.REPL_MSG);
			}
			
			$rootScope.is_loading = false;
		});
	};
	
	/**
	 * 포트폴리오 목록 페이징
	 */
	$rootScope.getPageInPortfolioModal = function(num) {
		$rootScope.portfolio_modal.current_portfolio_page_num = num;
		$rootScope.getPortfolioList();
	};
	
	/**
	 * 포트폴리오 선택 Modal - 닫기 버튼 클릭 이벤트
	 */
	$rootScope.closePortfolioModal = function() {
		$rootScope.setPortfolioModal();
	};
	
	/**
	 * 포트폴리오 선택 Modal - 포트폴리오 이름 검색 enter key detect
	 * @param evt : 이벤트 객체
	 */
	$rootScope.detectPortfolioKeywordEnterKey = function(evt) {
		if (evt.which === 13) {
			$rootScope.getPageInPortfolioModal(1);
		}
	};
	
	/**
	 * 포트폴리오 선택 Modal - 포트폴리오 선택 버튼 클릭 이벤트
	 * @param _portfolio : 선택한 포트폴리오 객체, evt : 이벤트 객체
	 */
	$rootScope.selectPortfolio = function(_portfolio, evt) {
		evt.preventDefault();
		evt.stopPropagation();
		
		// 동일한 포트폴리오를 선택한 경우 선택 해제
		if ($rootScope.portfolio_modal.selected_portfolio === _portfolio) {
			$rootScope.portfolio_modal.selected_portfolio = undefined;
		} else {
			$rootScope.portfolio_modal.selected_portfolio = _portfolio;
		}
	};
	
	/**
	 * 포트폴리오 선택 Modal - 다음 버튼 클릭 이벤트
	 * @param evt : 이벤트 객체
	 */
	$rootScope.clickNextButtonInPortfolioModal = function(evt) {
		evt.preventDefault();
		evt.stopPropagation();
		
		// 선택한 포트폴리오 검증
		if (!$rootScope.portfolio_modal.selected_portfolio) {
			$rootScope.alert_on('red', '포트폴리오를 선택해주세요.');
			return false;
		}
		
		// URL 폴더 목록 조회
		$rootScope.getUrlFolderList();
	};
	
	/**
	 * URL 폴더 선택 Modal - 이전 버튼 클릭 이벤트
	 * @param evt : 이벤트 객체
	 */
	$rootScope.clickPrevButtonInPortfolioModal = function(evt) {
		evt.preventDefault();
		evt.stopPropagation();
		
		// 선택한 URL 폴더 선택해제
		$rootScope.portfolio_modal.selected_url_folder = undefined;
		
		// URL 폴더 선택 Modal 출력
		$rootScope.portfolio_modal.is_show_url_folder_modal = false;
		$rootScope.portfolio_modal.is_show_portfolio_modal = true;
	};
	
	/**
	 * URL 폴더 선택 Modal - URL 폴더 목록 조회
	 */
	$rootScope.getUrlFolderList = function() {
		// 중복 로딩 방지
		if($rootScope.is_loading) return false;
		$rootScope.is_loading = true;
		
		ReportTopService.getUrlFolderList({
			portfolioSeq : $rootScope.portfolio_modal.selected_portfolio.PORTFOLIO_SEQ,
			num : $rootScope.portfolio_modal.current_url_folder_page_num
		})
		.then(function(response){
			var aBox = response.aBox;
			var result = response.result;
			
			if(result.REPL_CD == "000000") {				
				$rootScope.url_folder_list = result.urlFolderList;
				$rootScope.url_folder_paging_html = result.paging;
				
				// URL 폴더 선택 Modal 출력
				$rootScope.portfolio_modal.is_show_portfolio_modal = false;
				$rootScope.portfolio_modal.is_show_url_folder_modal = true;
				
			}else{
				$rootScope.alert_on('red', result.REPL_MSG);
			}
			
			$rootScope.is_loading = false;
		});
	};
	
	/**
	 * URL 폴더 선택 Modal - URL 폴더 목록 페이징
	 */
	$rootScope.getPageInUrlModal = function(num) {
		$rootScope.portfolio_modal.current_url_folder_page_num = num;
		$rootScope.getUrlFolderList();
	};
	
	/**
	 * URL 폴더 선택 Modal - URL 폴더 선택 버튼 클릭 이벤트
	 * @param _urlFolder : 선택한 URL 폴더 객체, evt : 이벤트 객체
	 */
	$rootScope.selectUrlFolder = function(_urlFolder, evt) {
		evt.preventDefault();
		evt.stopPropagation();
		
		// 동일한 폴더를 선택한 경우 선택 해제
		if ($rootScope.portfolio_modal.selected_url_folder === _urlFolder) {
			$rootScope.portfolio_modal.selected_url_folder = undefined;
		} else {
			$rootScope.portfolio_modal.selected_url_folder = _urlFolder;
		}
	};
	
	/**
	 * URL 폴더 선택 Modal - URL 폴더 Dot Wrap 버튼 클릭 이벤트
	 * @param _urlFolder : 선택한 URL 폴더 객체, evt : 이벤트 객체
	 */
	$rootScope.toggleUrlFolderTree = function(_urlFolder, evt) {
		evt.preventDefault();
		evt.stopPropagation();
		
		// 최상위 폴더인 경우 로직 중단
		if (!_urlFolder.PARENT_FOLDER) {
			return false;
		}
		
		_urlFolder.IS_OPEN = !_urlFolder.IS_OPEN;
	};
	
	/**
	 * URL 폴더 선택 Modal - 선택한 폴더에 담기 버튼 클릭 이벤트
	 * @param evt : 이벤트 객체
	 */
	$rootScope.addUrlItem = function(evt) {
		
		// 선택한 URL 폴더 검증
		if (!$rootScope.portfolio_modal.selected_url_folder) {
			$rootScope.alert_on('red', '폴더를 선택해주세요.');
			return false;
		}
		
		// URL TITLE 검증
		if (!$rootScope.portfolio_modal.url_title.trim()) {
			$rootScope.alert_on('red', 'URL 제목을 입력해주세요.');
			focus('url_title');
			return false;
		}
		
		if (!confirm('현재 페이지를 [ ' + $rootScope.portfolio_modal.url_title.trim() + ' ] 으로 저장하시겠습니까?')) return false;
		
		// 중복 로딩 방지
		if($rootScope.is_loading) return false;
		$rootScope.is_loading = true;
		
		var param_obj = {
			folderSeq : $rootScope.portfolio_modal.selected_url_folder.FOLDER_SEQ,
			portfolioSeq : $rootScope.portfolio_modal.selected_portfolio.PORTFOLIO_SEQ,
			pageName : $rootScope.portfolio_modal.url_title.trim(),
			pageType : $rootScope.aBox.INPUTITEM_VARSET,
			menuid3depth : $rootScope.aBox.MENUID_3DEPTH,
			pageLocale : $rootScope.aBox.LOCALE,
			pageUiLang : $rootScope.aBox.UI_LANG,
			pageDataLang : $rootScope.aBox.LANG
		}
		
		// REQ_PARAM 설정
		var main_title_split = $rootScope.report_result.TOP_INFO.MAIN_TITLE.split(':');
		angular.forEach($rootScope.aBox.INPUTITEM_VARSET.split('-'), function(item, idx) {
			param_obj['reqParamKey' + (idx + 1)] = item;
			param_obj['reqParamValue' + (idx + 1)] = $rootScope.aBox[item];
			param_obj['reqValue' + (idx + 1)] = main_title_split[idx];
		});
		
		// D1_MENU_NAME 설정
		angular.forEach($rootScope.report_result.MENU_1DEPTH, function(menu) {
			if (menu.MENUID == $rootScope.report_result.ACTIVE_MENUID_1DEPTH) {
				param_obj.d1MenuName = menu.MENU_TITLE;
			}
		});
		
		// D2_MENU_NAME 설정
		angular.forEach($rootScope.report_result.MENU_2DEPTH, function(menu) {
			if (menu.MENUID == $rootScope.report_result.ACTIVE_MENUID_2DEPTH) {
				param_obj.d2MenuName = menu.MENU_TITLE;
			}
		});
		
		// D3_MENU_NAME 설정
		angular.forEach($rootScope.report_result.MENU_3DEPTH, function(menu) {
			if (menu.MENUID == $rootScope.report_result.ACTIVE_MENUID_3DEPTH) {
				param_obj.d3MenuName = menu.MENU_TITLE;
			}
		});
		
		ReportTopService.addUrlItem(param_obj)
		.then(function(response){
			var aBox = response.aBox;
			var result = response.result;
			
			if(result.REPL_CD == "000000") {
				$rootScope.closePortfolioModal();
				
			}else{
				$rootScope.alert_on('red', utfDecode(result.REPL_MSG));
			}
			
			$rootScope.is_loading = false;
		});
	};
	
	/* 포트폴리오 Modal 영역 END */
	
	/* alert on  (common에 정의하면 top은 영향을 받지 않아 top에 정의, top에하면 모두 적용가능)*/
	$rootScope.alert_on = function(color, message) {
		angular.element('.alert-pop-wrap').removeClass('reg-bg green-bg blue-main-bg');	// 백그라운드 색 초기화
		
		$rootScope.alert_message = message;	// alert에 띄울 메시지 설정
		angular.element('.alert-pop-wrap').addClass(color + '-bg'); // 백그라운드 색 설정
		angular.element('.alert-pop-wrap').addClass('on');	// alert 창 on
		
		if ($rootScope.$$phase !== '$apply' && $rootScope.$$phase !== '$digest') {
			$rootScope.$apply();
		}
		
		$rootScope.alert_interval = setInterval(function() {	// 3초 뒤에 alert off
			angular.element('.alert-pop-wrap').removeClass('on');
			clearInterval($rootScope.alert_interval);	// 이전 interval 클리어
		}, 2000);
	};
};

report_top_controller.controller('ReportTopController', ['$rootScope', '$cookies', '$window', '$location', '$filter', 'focus', 'ReportTopService', ReportTopController]);

// 언어 설정 레이어 열기/닫기 click directive
report_top_controller.directive('langLayerToggleCheck', function($rootScope) {
	return {
		restrict: 'A',
		link: function(scope, element, attrs) {
			element.bind('click', function(e) {
				$rootScope.$apply(function() {
					$rootScope.is_show_lang_form = !scope.is_show_lang_form;
				});
			});
		}
	};
});

// 헤더 검색 input box click directive
report_top_controller.directive('searchBox', ['$timeout', '$rootScope', function($timeout, $rootScope) {
	return {
		restrict: 'A',
		link: function(scope, element, attrs) {
			element.bind('click', function(e) {
				$rootScope.$apply(function() {
					$rootScope.is_show_search_form = true;
					$timeout(function() {
						angular.element('.el-quick-search-input')[0].focus();
					});
				});
			});
		}
	};
}]);

// element focus out directive
report_top_controller.directive('focusoutEl', function($rootScope, $document) {
	return {
		restrict: 'A',
		link: function(scope, el, attr) {
			el.bind('click', function(e) {
				// this part keeps it from firing the click on the document
				e.stopPropagation();
			});
			
			$document.bind('click', function() {
				$rootScope.$apply(attr.focusoutEl);
			});
		}
	};
});

// 검색창 key up directive
report_top_controller.directive('keyupDetector', function($rootScope, $document) {
	return {
		restrict: 'A',
		link: function(rootScope, el, attr) {
			$document.bind('keyup', function(e) {
				if (e.keyCode == 27) {
					$rootScope.$apply(function() {
						$rootScope.is_show_search_form = false;
					});
				}
			});
		}
	};
});

// 포트폴리오 버튼 클릭 directive
report_top_controller.directive('portfolioModalToggle', function($rootScope) {
	return {
		restrict: 'A',
		link: function(scope, el, attr) {
			el.bind('click', function() {
				if (!$rootScope.SESSION.LOGIN_PUBLIC_SEQ) {
					$rootScope.alert_on('red', '로그인 한 회원만 사용하실 수 있습니다.');
					return false;
				}
				
				$rootScope.$apply(function() {
					$rootScope.portfolio_modal.is_show_portfolio_modal = !$rootScope.portfolio_modal.is_show_portfolio_modal;
					$rootScope.portfolio_modal.url_title = $rootScope.report_result.TOP_INFO.MAIN_TITLE;
				});
			});
		}
	};
});

//alert 닫기 버튼 클릭 이벤트 처리 directive
report_top_controller.directive('alertClose', ['$compile', function($compile) {
	return function(scope, element, attrs) {
		element.on('click', function(event) {
			angular.element('.alert-pop-wrap').removeClass('on');
			clearInterval(scope.alert_interval);
		});
	};
}]);