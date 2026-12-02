/*
@description
	: top module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.common.top", ['ngMO.common.top.controller', 'ngMO.common.top.service']);

angular.module("ngMO.common.top.controller", []);
angular.module("ngMO.common.top.service", []);

/* ========================================================================================= */

/*
@description
	: top controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var top_controller = angular.module('ngMO.common.top.controller');

/* top controller */
var TopController = function($rootScope, $window, $filter, TopService) {
	
	/* 검색창 영역 */
	/* 검색 변수 설정 */
	$rootScope.is_show_search_form = false; // 검색창 출력 여부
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
	$rootScope.prospect_grade = $rootScope.prospect_grade_list[0];
	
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
	
	/* 메뉴 변수 설정 */
	$rootScope.is_show_m_prod_menu = true; // (모바일) 제품 메뉴 출력 여부
	$rootScope.m_prod_highlight_index = 0; // (모바일) 선택된 제품 아이템 index 
	$rootScope.m_sub_prod_highlight_index = 0; // (모바일) 선택된 서브 제품 아이템 index
	$rootScope.is_show_m_solution_menu = false; // (모바일) 솔루션 메뉴 출력 여부
	$rootScope.m_solution_highlight_index = 0; // (모바일) 선택된 솔루션 아이템 index 
	$rootScope.m_sub_solution_highlight_index = 0; // (모바일) 선택된 서브 솔루션 아이템 index
	
	// 헤더 목록 조회
	$rootScope.getHeader = function() {
		// 헤더 목록 조회
		TopService.getHeader({})
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				// TODO
				// tb_solution 테이블에서 해당 uiLang에 맞는 데이터가 없을 경우 에러 alert가 출력되는 것을 방지하기 위해 임시 분기 처리  
				if(result.productMenuList.length > 0) {
					$rootScope.product_menu_list = result.productMenuList; // 제품 메뉴 목록
					$rootScope.current_sub_product_menu = $rootScope.product_menu_list[0].SUB_PRODUCT_LIST[0]; // 출력 제품 서브 메뉴 object
					$rootScope.product_menu_list[$rootScope.m_prod_highlight_index].SUB_PRODUCT_LIST[$rootScope.m_sub_prod_highlight_index].IS_M_SELECT = 'Y'; // 모바일 제품 메뉴 default 선택 설정
					
					$rootScope.solution_menu_list = result.solutionMenuList; // 솔루션 메뉴 목록
					$rootScope.current_sub_solution_menu = $rootScope.solution_menu_list[0].SUB_SOLUTION_LIST[0]; // 출력 솔루션 메뉴 object
					$rootScope.solution_menu_list[$rootScope.m_solution_highlight_index].SUB_SOLUTION_LIST[$rootScope.m_sub_solution_highlight_index].IS_M_SELECT = 'Y'; // 모바일 솔루션 메뉴 default 선택 설정
					
					$rootScope.advanced_search_condition_list = result.advancedSearchConditionList; // Advanced Search Condition 목록
				}
				
			} else {
				$rootScope.alert_on('red', result.REPL_MSG);
			}
		});
	};
	
	// 제품 메뉴 hover 이벤트
	$rootScope.showSubProductList = function(product_obj) {
		$rootScope.current_sub_product_menu = product_obj;
	};
	
	// (Mobile) 제품 메뉴 click 이벤트
	$rootScope.clickMobileProdMenu = function(evt, p_menu_idx, p_sub_menu_idx) {
		evt.stopPropagation(); // bubbling 방지
		
		if ($rootScope.m_prod_highlight_index == p_menu_idx && $rootScope.m_sub_prod_highlight_index == p_sub_menu_idx) {
			return false;
		}
		
		// 기존 제품 메뉴 선택 변수 초기화
		$rootScope.product_menu_list[$rootScope.m_prod_highlight_index].SUB_PRODUCT_LIST[$rootScope.m_sub_prod_highlight_index].IS_M_SELECT = 'N';
		
		// 클릭 제품 메뉴 선택 변수 설정
		$rootScope.product_menu_list[p_menu_idx].SUB_PRODUCT_LIST[p_sub_menu_idx].IS_M_SELECT = 'Y';
		
		// 클릭 제품 메뉴 인덱스로 rootScope 변수 설정
		$rootScope.m_prod_highlight_index = p_menu_idx;
		$rootScope.m_sub_prod_highlight_index = p_sub_menu_idx;
	};
	
	// 솔루션 메뉴 hover 이벤트
	$rootScope.showSubSolutionList = function(solution_obj) {
		$rootScope.current_sub_solution_menu = solution_obj;
	};
	
	// (Mobile) 솔루션 메뉴 click 이벤트
	$rootScope.clickMobileSolutionMenu = function(evt, p_menu_idx, p_sub_menu_idx) {
		evt.stopPropagation(); // bubbling 방지
		
		if ($rootScope.m_solution_highlight_index == p_menu_idx && $rootScope.m_sub_solution_highlight_index == p_sub_menu_idx) {
			return false;
		}
		
		// 기존 제품 메뉴 선택 변수 초기화
		$rootScope.solution_menu_list[$rootScope.m_solution_highlight_index].SUB_SOLUTION_LIST[$rootScope.m_sub_solution_highlight_index].IS_M_SELECT = 'N';
		
		// 클릭 제품 메뉴 선택 변수 설정
		$rootScope.solution_menu_list[p_menu_idx].SUB_SOLUTION_LIST[p_sub_menu_idx].IS_M_SELECT = 'Y';
		
		// 클릭 제품 메뉴 인덱스로 rootScope 변수 설정
		$rootScope.m_solution_highlight_index = p_menu_idx;
		$rootScope.m_sub_solution_highlight_index = p_sub_menu_idx;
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
		
		var search_condition_obj = $filter('filter')($rootScope.advanced_search_condition_list, { KW_INPUT_YN : ($rootScope.is_type_kw ? 'Y' : 'N'), CORP_INPUT_YN : ($rootScope.is_type_corp ? 'Y' : 'N'), RSR_INPUT_YN : ($rootScope.is_type_rsr ? 'Y' : 'N'), AGENT_INPUT_YN : ($rootScope.is_type_agent ? 'Y' : 'N') })[0];
		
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
		
		$window.location.href = CONTEXT.HOME + '/search/searchResult.hs?q=' + utfEncode($rootScope.header_search_keyword);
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
					uri_param += utfEncode(keyword.VALUE);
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
					uri_param += utfEncode(keyword.VALUE);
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
					uri_param += utfEncode(keyword.VALUE);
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
			angular.forEach($rootScope.search_agent_list, function(keyword, idx) {
				if (keyword.VALUE) {
					if (is_setting) {
						uri_param += ',';
					}
					uri_param += utfEncode(keyword.VALUE);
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
		
		$window.location.href = CONTEXT.HOME + '/search/searchResult.hs?' + uri_param.slice(0, -1);	// 마지막 '&' 제거
	};
	/* 검색창 영역 */
	
	/* 언어 설정 영역 */
	/* 언어 변수 설정 */
	$rootScope.is_loading = false;
	$rootScope.is_show_lang_form = false; // 언어 설정 레이어 출력 여부
	
	// 언어(LOCALE/UI_LANG) 목록 조회
	$rootScope.getLocaleLang = function() {
		
		// 중복로딩 방지
		if ($rootScope.is_loading) return false;
		
		// 언어(LOCALE/UI_LANG) 목록 조회
		TopService.getLocaleLang({})
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				$rootScope.selected_locale = aBox.uiLocale;	// 기존 선택 locale
				$rootScope.selected_ui_lang = aBox.uiLang;	// 기존 선택 lang
				$rootScope.checked_locale = aBox.uiLocale;	// 레이어 선택 locale
				$rootScope.checked_ui_lang = aBox.uiLang;	// 레이어 선택 lang
				$rootScope.locale_list = result.localeList;	// 지역 목록
				$rootScope.lang_list = result.langList;	// 언어 목록
				
				// 선택한 Locale(지역) 설정
				for (var i=0; i<$rootScope.lang_list.length; i++) {
					var lang_val = $rootScope.lang_list[i].VALUE;
					
					if (lang_val == $rootScope.selected_ui_lang) {
						$rootScope.selected_ui_lang_text = $rootScope.lang_list[i].TEXT;
						$rootScope.selected_ui_lang_short_text = $rootScope.lang_list[i].SHORT_TEXT;
						break;
					}
				}
				
				// 선택한 Language(언어) 설정
				for (var i=0; i<$rootScope.locale_list.length; i++) {
					var locale_val = $rootScope.locale_list[i].VALUE;
					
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
	
	// 언어 설정 레이어 열기/닫기
	$rootScope.langLayerToggleCheck = function() {
		$rootScope.is_show_lang_form = !$rootScope.is_show_lang_form;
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
		TopService.setLocaleLang({
			uiLocale : $rootScope.checked_locale,
			uiLang : $rootScope.checked_ui_lang
		})
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;

			if (result.REPL_CD === '000000') {
				location.reload();
			} else {
				$rootScope.alert_on('red', result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$rootScope.is_loading = false;
			
		});
	};
	/* 언어 설정 영역 */
	
	/* alert on  (common에 정의하면 top은 영향을 받지 않아 top에 정의, top에하면 모두 적용가능)*/
	$rootScope.alert_on = function(color, message) {
		angular.element('.alert-pop-wrap').removeClass('reg-bg green-bg blue-main-bg');	// 백그라운드 색 초기화
		angular.element('.alert-pop-wrap').addClass('on ' + color + '-bg');	// alert 창 on 및 백그라운드 색 설정
		$rootScope.alert_message = message;	// alert에 띄울 메시지 설정
		clearInterval($rootScope.alert_interval);	// 이전 interval 클리어
		$rootScope.alert_interval = setInterval(function() {	// 3초 뒤에 alert off
			angular.element('.alert-pop-wrap').removeClass('on');
		}, 2000);
	};
	
	$rootScope.confirm_alert_on = function(callback, message) {
		$rootScope.confirm_callback = callback;	// 확인 버튼 클릭 시 연결할 함수 이름
		$rootScope.confirm_message = message;	// confirm alert 메시지
		
		angular.element('.confirm-pop-wrap').show();
	};
	
	// 배너 rendered js
    $(function() {
        /*===================================*
        background animation js
        *===================================*/
        var $particles_js = $("#banner-bg-effect");
        // [복구] particles 라이브러리 미로드 시 배경 효과만 생략(ReferenceError 방지)
        if ($particles_js.length > 0 && typeof particlesJS === 'function') {
            particlesJS(
                "banner-bg-effect",
                // Update your personal code.
                {
                    particles: {
                            number: {
                                    value: 80,
                                    density: {
                                            enable: true,
                                            value_area: 800
                                    }
                            },


                            color: {
                                    value: "#ffffff"
                            },

                            shape: {
                                    type: "circle",
                                    stroke: {
                                            width: 0,
                                            color: "#ffffff"
                                    },

                                    polygon: {
                                            nb_sides: 5
                                    },

                                    image: {
                                            src: "img/github.svg",
                                            width: 100,
                                            height: 100
                                    }
                            },


                            opacity: {
                                    value: 0.4,
                                    random: false,
                                    anim: {
                                            enable: false,
                                            speed: 1,
                                            opacity_min: 0.5,
                                            sync: false
                                    }
                            },


                            size: {
                                    value: 3,
                                    random: true,
                                    anim: {
                                            enable: false,
                                            speed: 20,
                                            size_min: 0.2,
                                            sync: false
                                    }
                            },


                            line_linked: {
                                    enable: true,
                                    distance: 150,
                                    color: "#ffffff",
                                    opacity: 0.2,
                                    width: 1
                            },

                            move: {
                                    enable: true,
                                    speed: 6,
                                    direction: "none",
                                    random: false,
                                    straight: false,
                                    out_mode: "out",
                                    bounce: false,
                                    attract: {
                                            enable: false,
                                            rotateX: 600,
                                            rotateY: 1200
                                    }
                            }
                    },

                    interactivity: {
                            detect_on: "canvas",
                            events: {
                                    onhover: {
                                            enable: false,
                                            mode: "repulse"
                                    },

                                    onclick: {
                                            enable: false,
                                            mode: "push"
                                    },

                                    resize: true
                            },

                            modes: {
                                    grab: {
                                            distance: 400,
                                            line_linked: {
                                                    opacity: 1
                                            }
                                    },


                                    bubble: {
                                            distance: 400,
                                            size: 20,
                                            duration: 2,
                                            opacity: 1,
                                            speed: 3
                                    },

                                    repulse: {
                                            distance: 200,
                                            duration: 0.4
                                    },

                                    push: {
                                            particles_nb: 4
                                    },

                                    remove: {
                                            particles_nb: 2
                                    }
                            }
                    },
                    retina_detect: true
            });
        }
    });
};

top_controller.controller('TopController', ['$rootScope', '$window', '$filter', 'TopService', TopController]);

// 헤더 검색 input box click directive
top_controller.directive('searchBox', ['$timeout', function($timeout) {
	return {
		restrict: 'A',
		link: function(scope, element, attrs) {
			element.bind('click', function(e) {
				scope.$apply(function() {
					scope.is_show_search_form = true;
					$timeout(function() {
						angular.element('.el-quick-search-input')[0].focus();
					});
				});
			});
		}
	};
}]);

// 검색창 element focus out directive
top_controller.directive('focusoutSearchEl', function($document) {
	return {
		restrict: 'A',
		link: function(scope, el, attr, controller) {
			el.bind('click', function(e) {
				// this part keeps it from firing the click on the document
				e.stopPropagation();
			});
			
			$document.bind('click', function() {
				scope.$apply(attr.focusoutSearchEl);
			});
		}
	};
});

// 검색창 key up directive
top_controller.directive('keyupDetector', function($document) {
	return {
		restrict: 'A',
		link: function(scope, el, attr) {
			$document.bind('keyup', function(e) {
				if (e.keyCode == 27) {
					scope.$apply(function() {
						scope.is_show_search_form = false;
					});
				}
			});
		}
	};
});

//alert 닫기 버튼 클릭 이벤트 처리 directive
top_controller.directive('alertClose', ['$compile', function($compile) {
	return function(scope, element, attrs) {
		element.on('click', function(event) {
			angular.element('.alert-pop-wrap').removeClass('on');
			clearInterval(scope.alert_interval);
		});
	};
}]);

// confirm alert 닫기(취소,확인,X버튼) 이벤트 처리 directive
common.directive('confirmClose', ['$compile', function($compile) {
	return function(scope, element, attrs) {
		element.on('click', function(event) {
			angular.element('.confirm-pop-wrap').hide();
		});
	};
}]);