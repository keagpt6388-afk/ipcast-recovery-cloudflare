/*
  @description
    : search settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.search', 'angular.filter']);

/* ========================================================================================= */

/*
@description
	: search module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.search", ['ngMO.search.controller', 'ngMO.search.service']);

angular.module("ngMO.search.controller", []);
angular.module("ngMO.search.service", []);

/* ========================================================================================= */

/*
@description
	: search controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var search_controller = angular.module('ngMO.search.controller');

/* search controller */
var SearchController = function($scope, $window, SearchService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.active_tab = 'summary';
	$scope.current_order_condition = null;
	$scope.current_order_type = null;
	
	// Search Result 조회
	$scope.getSearchResult = function(keyword, kw, crh, inv, ag, gds, gde, tppo, tppf, tppt, apgo, apgf, apgt, apio, apif, apit) {
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		// parameter setting
		var param_obj = {};
				
		// 이미 조회해온 경우 기존 파라미터 설정
		if ($scope.aBox) {
			param_obj.keyword = utfDecode($scope.aBox.keyword);
			param_obj.kw = utfDecode($scope.aBox.kw);
			param_obj.crh = utfDecode($scope.aBox.crh);
			param_obj.inv = utfDecode($scope.aBox.inv);
			param_obj.ag = utfDecode($scope.aBox.ag);
			param_obj.quickSearchYn = $scope.aBox.quickSearchYn;
			param_obj.inputKw = $scope.aBox.inputKw;
			param_obj.inputCorp = $scope.aBox.inputCorp;
			param_obj.inputRsr = $scope.aBox.inputRsr;
			param_obj.inputAgent = $scope.aBox.inputAgent;
			param_obj.gradeStart = $scope.aBox.gradeStart;
			param_obj.gradeEnd = $scope.aBox.gradeEnd;
			param_obj.totPubPatOver = $scope.aBox.totPubPatOver;
			param_obj.totPubPatFrom = $scope.aBox.totPubPatFrom;
			param_obj.totPubPatTo = $scope.aBox.totPubPatTo;
			param_obj.annPatGrOver = $scope.aBox.annPatGrOver;
			param_obj.annPatGrFrom = $scope.aBox.annPatGrFrom;
			param_obj.annPatGrTo = $scope.aBox.annPatGrTo;
			param_obj.annPatIncrOver = $scope.aBox.annPatIncrOver;
			param_obj.annPatIncrFrom = $scope.aBox.annPatIncrFrom;
			param_obj.annPatIncrTo = $scope.aBox.annPatIncrTo;
		}
		// Advanced Search 파라미터
		else if (!keyword) {
			param_obj.kw = utfDecode(kw);	// 키워드 검색어
			param_obj.crh = utfDecode(crh);	// 기업 검색어
			param_obj.inv = utfDecode(inv);	// 연구자 검색어
			param_obj.ag = utfDecode(ag);	// 대리인 검색어
			param_obj.quickSearchYn = 'N';	// 간편 검색어 입력 여부
			param_obj.inputKw = kw ? 'Y' : 'N';	// 키워드 검색어 입력 여부
			param_obj.inputCorp = crh ? 'Y' : 'N';	// 기업 검색어 입력 여부
			param_obj.inputRsr = inv ? 'Y' : 'N';	// 연구자 검색어 입력 여부
			param_obj.inputAgent = ag ? 'Y' : 'N';	// 대리인 검색어 입력 여부
			param_obj.gradeStart = gds;	// 등급
			param_obj.gradeEnd = gde;	// 등급
			param_obj.totPubPatOver = tppo;	// 총 공개 특허 수 ~ 이상
			param_obj.totPubPatFrom = tppf;	// 총 공개 특허 수 ~ 부터
			param_obj.totPubPatTo = tppt;	// 총 공개 특허 수 ~ 까지
			param_obj.annPatGrOver = apgo;	// 연 단위 특허 증가율 ~ 이상
			param_obj.annPatGrFrom = apgf;	// 연 단위 특허 증가율 ~ 부터
			param_obj.annPatGrTo = apgt;	// 연 단위 특허 증가율 ~ 까지
			param_obj.annPatIncrOver = apio;	// 연 단위 특허 증감율 ~ 이상
			param_obj.annPatIncrFrom = apif;	// 연 단위 특허 증감율 ~ 부터
			param_obj.annPatIncrTo = apit;	// 연 단위 특허 증감율 ~ 까지
		}
		// Quick Search 파라미터
		else {
			param_obj.keyword = utfDecode(keyword);
			param_obj.quickSearchYn = 'Y';	// 간편 검색어 입력 여부
			param_obj.inputKw = 'N';
			param_obj.inputCorp = 'N';
			param_obj.inputRsr = 'N';
			param_obj.inputAgent = 'N';
		}
		
		// Search Result 조회
		SearchService.getSearchResult(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				
				// 데이터 바인딩
				$scope.aBox = aBox;
				$scope.search_result_box = result.searchResultBox;	// 검색 결과
				$scope.go_home_search_result_box = result.goHomeSearchResultBox;	// 홈으로 바로가기 검색 결과
				$scope.search_result_box_size = Object.keys($scope.search_result_box).length;	// 검색 결과 Box 개수
				$scope.search_result_setting = result.searchResultSetting;	// Locale에 따라 보여줄 변수 목록
				$scope.search_result_tab_list = result.searchResultTabList;	// 탭 목록
				$scope.paging = null;	// 페이징 초기화
				
			} else {
				$scope.alert_on('red', result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// Sorting Result 조회
	$scope.getSortingResult = function(varset, order_condition, order_type) {
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		// parameter setting
		var param_obj = {
			keyword : utfDecode($scope.aBox.keyword),	// 검색어
			kw : utfDecode($scope.aBox.kw),
			crh : utfDecode($scope.aBox.crh),
			inv : utfDecode($scope.aBox.inv),
			ag : utfDecode($scope.aBox.ag),
			quickSearchYn : $scope.aBox.quickSearchYn,	// Quick 검색 입력 여부
			inputKw : $scope.aBox.inputKw,	// 키워드 검색어 입력여부
			inputCorp : $scope.aBox.inputCorp,	// 기업 검색어 입력여부
			inputRsr : $scope.aBox.inputRsr,	// 연구자 검색어 입력여부
			inputAgent : $scope.aBox.inputAgent,	// 대리인 검색어 입력여부
			gradeStart : $scope.aBox.gradeStart,
			gradeEnd : $scope.aBox.gradeEnd,
			totPubPatOver : $scope.aBox.totPubPatOver,
			totPubPatFrom : $scope.aBox.totPubPatFrom,
			totPubPatTo : $scope.aBox.totPubPatTo,
			annPatGrOver : $scope.aBox.annPatGrOver,
			annPatGrFrom : $scope.aBox.annPatGrFrom,
			annPatGrTo : $scope.aBox.annPatGrTo,
			annPatIncrOver : $scope.aBox.annPatIncrOver,
			annPatIncrFrom : $scope.aBox.annPatIncrFrom,
			annPatIncrTo : $scope.aBox.annPatIncrTo,
			inputitemVarset : varset,
			activeTab : $scope.active_tab,	// 활성화 탭
			orderCondition : $scope.isObjectResult(order_condition) ? ((order_condition + '.' + $scope.aBox.dataLang + '.raw').toLowerCase()) : order_condition.toLowerCase(),	// 정렬조건
			orderType : order_type.toLowerCase()	// 정렬 유형
		};
		
		// Sorting Result 조회
		SearchService.getSortingResult(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				
				// 데이터 바인딩
				$scope.search_result_box[varset + '_BOX'] = result.searchResultBox[varset + '_BOX'];	// 해당 탭의 검색결과만 업데이트
				$scope.search_result_box[varset + '_BOX'].orderCondition = order_condition;
				$scope.search_result_box[varset + '_BOX'].orderType = order_type;
				
				$scope.current_page_num = 1;	// 정렬 결과는 첫번째 페이지로
				
				$scope.current_order_condition = order_condition;	// 정렬조건
				$scope.current_order_type = order_type;	// 정렬유형
				
				// 활성화된 탭이 summary가 아닌경우 order_condition을 유지함
				if ($scope.active_tab !== 'summary') {
					$scope.paging = result.paging;	// 페이징
				} else {
					$scope.paging = null;
				}

			} else {
				$scope.alert_on('red', result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// Tab 클릭 이벤트
	$scope.clickTabBtn = function(varset, is_no_data) {
		
		if (is_no_data) {
			return false;
		}
		
		$scope.row_size = 20;	// 기본 목록개수
		$scope.current_page_num = 1;	// paging 초기화
		
		// Summary 탭 클릭 시
		if (varset === 'summary') {
			$scope.active_tab = varset;
			$scope.getSearchResult();
		}
		// Summary 탭이 아닌 다른  탭 클릭 시
		else {
			// 기본 정렬을 현재 정렬로 변경
			$scope.current_order_condition = $scope.search_result_box[varset + '_BOX'].defaultOrderCondition;
			$scope.current_order_type = $scope.search_result_box[varset + '_BOX'].defaultOrderType;
			// @parameter : inputitem_varset, order_condiiton, order_type
			$scope.getTabSearchResult(varset, $scope.current_order_condition, $scope.current_order_type);
		}
		
		$window.scrollTo(0,0);	// 페이지 최상단으로 이동
	};
	
	// Tab Search Result 조회
	$scope.getTabSearchResult = function(varset, order_condition, order_type) {
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		$scope.current_varset = varset;	// 현재 최상위속성대응변수 초기화
		
		// 파라미터 설정
		var param_obj = {
			keyword : $scope.aBox.keyword,	// 검색어
			kw : $scope.aBox.kw,
			crh : $scope.aBox.crh,
			inv : $scope.aBox.inv,
			ag : $scope.aBox.ag,
			quickSearchYn : $scope.aBox.quickSearchYn,	// Quick 검색 입력여부
			inputKw : $scope.aBox.inputKw,	// 키워드 검색어 입력여부
			inputCorp : $scope.aBox.inputCorp,	// 기업 검색어 입력여부
			inputRsr : $scope.aBox.inputRsr,	// 연구자 검색어 입력여부
			inputAgent : $scope.aBox.inputAgent,	// 대리인 검색어 입력여부
			gradeStart : $scope.aBox.gradeStart,
			gradeEnd : $scope.aBox.gradeEnd,
			totPubPatOver : $scope.aBox.totPubPatOver,
			totPubPatFrom : $scope.aBox.totPubPatFrom,
			totPubPatTo : $scope.aBox.totPubPatTo,
			annPatGrOver : $scope.aBox.annPatGrOver,
			annPatGrFrom : $scope.aBox.annPatGrFrom,
			annPatGrTo : $scope.aBox.annPatGrTo,
			annPatIncrOver : $scope.aBox.annPatIncrOver,
			annPatIncrFrom : $scope.aBox.annPatIncrFrom,
			annPatIncrTo : $scope.aBox.annPatIncrTo,
			num : $scope.current_page_num,
			rowSize : $scope.row_size,
			orderCondition : $scope.isObjectResult(order_condition) ? ((order_condition + '.' + $scope.aBox.dataLang + '.raw').toLowerCase()) : order_condition.toLowerCase(),	// 정렬조건
			orderType : order_type.toLowerCase()	// 정렬유형
		};
		
		// summary tab이 아닌 경우 inputitem_varset 파라미터 설정
		if (varset !== 'summary') {
			param_obj.inputitemVarset = varset;
		}
		
		// Tab Search Result 조회
		SearchService.getTabSearchResult(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				// 데이터 바인딩
				$scope.search_result_box[varset + '_BOX'] = result.searchResultBox[varset + '_BOX'];	// 해당 탭의 검색결과만 업데이트
				$scope.search_result_box[varset + '_BOX'].orderCondition = order_condition;
				$scope.search_result_box[varset + '_BOX'].orderType = order_type;
				
				$scope.active_tab = varset;	// 해당 탭 활성화
				$scope.paging = result.paging;	// 페이징
				
			} else {
				$scope.alert_on('red', result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 출력 목록 개수 버튼 클릭 이벤트
	$scope.clickRowSize = function(row_size) {
		$scope.row_size = row_size;
		$scope.current_page_num = 1;
		
		$scope.getTabSearchResult($scope.current_varset, $scope.current_order_condition ? $scope.current_order_condition : '', $scope.current_order_type ? $scope.current_order_type : '');
		$window.scrollTo(0,0);	// 페이지 최상단으로 이동
	};
	
	// 페이징
	$scope.getPage = function(page) {
		
		$scope.current_page_num = page;
		$scope.getTabSearchResult($scope.current_varset, $scope.current_order_condition ? $scope.current_order_condition : '', $scope.current_order_type ? $scope.current_order_type : '');
		$window.scrollTo(0,0);	// 페이지 상단으로 스크롤 이동
	};
	
	// 기술카테고리 Dot Wrap Click Event
	$scope.clickDotWrap = function(sub_result, inputitem_varset) {
		
		// 최상위 depth인 경우 로직 중단
		if (!sub_result.CATEPID) {
			return false;
		}
		
		// 처음으로 open 하는 경우 해당 기술 카테고리의 depth별 기술 카테고리 목록 조회
		if (!sub_result.open_depth_list) {
			$scope.getOpenDepthList(sub_result, inputitem_varset);
		} else {
			sub_result.IS_OPEN = true;
		}
	};
	
	// 기술카테고리 Open Depth List 조회
	$scope.getOpenDepthList = function(sub_result, inputitem_varset) {
		// 중복로딩 방지 하지 않음 (로딩창을 띄우지 않기 위해서)
		
		// 기술카테고리 Open Depth List 조회
		SearchService.getOpenDepthList({
			CATEID : sub_result.CATEID,
			INPUTITEM_VARSET : inputitem_varset
		})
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
	
	// 인덱스 구조가 변경되어 object 형태의 검색 결과인지 검증(ex : kw => kw.ko)
	$scope.isObjectResult = function(varset) {
		var to_show_var = varset.toUpperCase();
		var result = false;
		switch (to_show_var) {
			case 'KW' : 
				result = true;
				break;
			case 'CRH' : 
				result = true;
				break;
			case 'TECHCATE' : 
				result = true;
				break;
			case 'PROCATE' : 
				result = true;
				break;
			case 'MATCATE' : 
				result = true;
				break;
			case 'INV_NAME' : 
				result = true;
				break;
			case 'AGENT_NAME' : 
				result = true;
				break;
			default :
				result = false;
		}
		
		return result;
	};
	
	// Order Class 선정
	$scope.setDefaultOrderClasses = function(targetBox, toShowVar) {
		var classes = {
			select : false,
			down : false,
			up : false
		};
		
		if (!targetBox) {
			return false;
		}
		
		var order_condition = targetBox.orderCondition.toUpperCase();
		var order_type = targetBox.orderType.toUpperCase();
		var to_show_var = toShowVar.toUpperCase();
		
		// 'select' class 부여
		if (order_condition === to_show_var) {
			classes.select = true;
			
			// 정렬순서 class 부여
			if (order_type === 'DESC') {
				classes.down = true;
			} else if (order_type === 'ASC') {
				classes.up = true;
			}
		} else {
			classes.select = false;
			classes.down = false;
			classes.up = false;
		}
		
		return classes;
	};
	
	// 정렬 아이템 클릭 이벤트
	$scope.clickSortItem = function(e, targetBox) {
		var targetEl = angular.element(e.currentTarget); // 현재 클릭한 요소
		var varset = targetEl.attr('varset').toUpperCase();
		var orderCondition = targetEl.attr('order-condition').toUpperCase();
		
		// 기존에 설정한 검색 조건이 있을 경우
		if (targetBox.orderCondition === orderCondition) {
			if (targetBox.orderType === 'DESC') {
				$scope.getSortingResult(varset, orderCondition, 'ASC');
			} else {
				$scope.getSortingResult(varset, orderCondition, 'DESC');
			}
		} else {
			$scope.getSortingResult(varset, orderCondition, 'DESC');
		}
	};
};

search_controller.controller('SearchController', ['$scope', '$window', 'SearchService', SearchController]);

// sort list 조회 filter
search_controller.filter('selectSortList', function() {
	return function(list, tab) {
		if (!(list && tab)) return;
		var sort_list = [];
		// Sorting_yn이 Y이고 해당하는 탭의 정렬조건만 가져옴
		angular.forEach(list, function(obj) {
			if (obj[tab] === 'Y' && obj['SORTING_YN'] === 'Y') {
				obj.TO_SHOW_VAR = obj.TO_SHOW_VAR.toUpperCase();
				sort_list.push(obj);
			}
		});
		
		return sort_list;
	}
});

// 보여줄 variables list 조회 filter
search_controller.filter('selectVarList', function() {
	return function(list, tab) {
		if (!(list && tab)) return;
		var var_list = [];
		
		// 해당하는 탭의 변수 목록만 가져옴
		angular.forEach(list, function(obj) {
			if (obj[tab] === 'Y') {
				obj['TO_SHOW_VAR'] = obj['TO_SHOW_VAR'].toUpperCase();
				var_list.push(obj);
			}
		});
		
		return var_list;
	}
});

// Sub Tech Cate List 조회 filter
search_controller.filter('subTechCateFilter', function() {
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

// 정렬조건 reset 처리 디렉티브
search_controller.directive('resetSortBtn', function() {
	return {
		restrict: 'A',
		link: function(scope, el, attr) {
			el.bind('click', function(e) {
				var targetEl = angular.element(e.currentTarget);	// 현재 클릭한 요소
				var default_order_condition = scope.search_result_box[attr.varset + '_BOX'].defaultOrderCondition;
				var default_order_type = scope.search_result_box[attr.varset + '_BOX'].defaultOrderType;
				scope.getSortingResult(attr.varset, default_order_condition, default_order_type);
			});
		}
	};
});
