/*
  @description
    : ict settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.ict','ngMO.archiveReference']);

/* ========================================================================================= */

/*
@description
	: ict module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.ict", ['ngMO.ict.controller', 'ngMO.ict.service']);

angular.module("ngMO.ict.controller", []);
angular.module("ngMO.ict.service", []);

/* ========================================================================================= */

/*
@description
	: ict controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var ict_controller = angular.module('ngMO.ict.controller');

/* ict controller */
var IctController = function($scope, $window, $compile, $timeout, $filter, IctService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.CONTEXT = CONTEXT; // 컨텍스트 경로로 접근하기 위해 변수 초기화
	
	// [복구] 서버 recoveryView(설계서 §6.1)의 displayMode 가 LEGACY 가 아닌 경우(참고/오류/불가)인지 여부.
	// recoveryView 가 없거나 LEGACY 이면 false → 기존 동작 그대로.
	$scope.isRecoveryMode = function() {
		var view = $scope.recoveryView;
		return !!(view && (view.displayMode === 'ARCHIVE_REFERENCE' || view.displayMode === 'ERROR' || view.displayMode === 'UNAVAILABLE'));
	};
	
	$scope.initIctPage = function() {
		
		// 관련 변수 초기화
		$scope.cate_order_condition = 'origin';
		$scope.cate_order_type = 'ASC'; // 기술 카테고리 정렬 순서 - default(ASC)
		
		// [복구] 아카이브 참고 모드(ARCHIVE_REFERENCE/ERROR/UNAVAILABLE)에서는 런처·외부 분류 조회를 호출하지 않는다.
		if ($scope.isRecoveryMode()) {
			return;
		}
		
		// 런처 초기화 (SVG)
		initLauncher($scope, $timeout, $compile, $window);

		// 카테고리 목록 조회
		$scope.getSubCategoryList();
	};
	
	$scope.orderCateListPatNumTot = function(cate) {
		cate.sort(function(source, target) {
			source.PAT_NUM_TOT =  source.PAT_NUM_TOT ? source.PAT_NUM_TOT : 0;
			target.PAT_NUM_TOT =  target.PAT_NUM_TOT ? target.PAT_NUM_TOT : 0;
		    return source.PAT_NUM_TOT > target.PAT_NUM_TOT;
		});
		return cate;
	};
	
	//  카테고리 breadcrumb 목록 클릭 이벤트
	$scope.clickTechCategoryBreadCrumb = function(categoryType) {
		$scope.aBox.categoryType = categoryType ? categoryType : 'C01';
		$scope.category_id = null;
		$scope.category_depth = 1;
		
		// 정렬 초기화
		$scope.cate_order_type = 'ASC';
		$scope.cate_order_condition = 'origin';
		
		// 기술 카테고리 목록 전체 출력 여부 초기화
		$scope.is_show_all_cate = false;
		
		// 카테고리 목록 조회
		$scope.getSubCategoryList();
	};
	
	// 카테고리 목록 클릭 이벤트
	$scope.clickCategoryName = function(cate_obj) {
		if (cate_obj != undefined) {
			
			// 하위카테고리가 존재하지 않는 경우 로직 중단 breadcrumb에서는 SUB_CATE_CNT가 null로 들어오기 때문에 0인 경우에만 중단해야함
			if (cate_obj.SUB_CATE_CNT === 0) {
				return false;
			}
			
			// scope 변수에 category id 할당
			$scope.category_id = cate_obj.CATEGORY_ID;
			$scope.category_depth = cate_obj.CATEGORY_DEPTH;
		} else {
			// 파라미터 없을 경우 null로 파라미터 전송
			$scope.category_id = null;
			$scope.category_depth = 1;
			cate_obj = {};
		}
		
		// 정렬 초기화
		$scope.cate_order_type = 'ASC';
		$scope.cate_order_condition = 'origin';
		
		// 메인 유형에 따라 INPUTITEM_VARSET 및 MENUID_3DEPTH 설정
		var main_type = $scope.aBox.mainType;
		if (main_type === 'CPNT') {
			cate_obj.INPUTITEM_VARSET = $scope.aBox.PRO_INPUTITEM_VARSET;
			cate_obj.MENUID_3DEPTH = $scope.aBox.PRO_MENUID_3DEPTH;
		} else if (main_type === 'MAT') {
			cate_obj.INPUTITEM_VARSET = $scope.aBox.MAT_INPUTITEM_VARSET;
			cate_obj.MENUID_3DEPTH = $scope.aBox.MAT_MENUID_3DEPTH;
		} else {
			cate_obj.INPUTITEM_VARSET = $scope.aBox.TECH_INPUTITEM_VARSET;
			cate_obj.MENUID_3DEPTH = $scope.aBox.TECH_MENUID_3DEPTH;
		}
		
		// 카테고리 목록 조회
		$scope.getSubCategoryList(cate_obj);
	};
	
	// 카테고리 목록 조회 함수
	$scope.getSubCategoryList = function(cate_obj) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		$scope.is_loading = true;
		
		var param_obj = {
			INPUTITEM_VARSET : $scope.TECH_INPUTITEM_VARSET,
			MENUID_3DEPTH : $scope.TECH_MENUID_3DEPTH,
			categoryType : $scope.aBox.categoryType,
			categoryId : $scope.category_id,
			mainType : $scope.aBox.mainType,
			orderCondition : $scope.cate_order_condition,
			orderType : $scope.cate_order_type
		};
		
		if (!cate_obj) {
			param_obj.categoryDepth = 1;
		}
		
		// 카테고리 목록 조회
		IctService.getSubCategoryList(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				$scope.upper_cate_list = $scope.orderCateListPatNumTot(result.upperCateList);
				$scope.lower_cate_list = $scope.orderCateListPatNumTot(result.lowerCateList);
				$scope.upper_cate_path_list = result.upperCatePathList;
				$scope.lower_cate_path_list = result.lowerCatePathList;
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 기술 정렬 버튼 클릭
	$scope.clickTechCateOrder = function(order_condition) {
		var order_type = 'DESC';
		
		// 현 정렬 변수에 따라 설정
		// 같은 정렬 조건을 클릭할 경우 정렬 순서만 반대로 변경
		if (order_condition == $scope.cate_order_condition) {
			order_type = ($scope.cate_order_type == 'ASC' ? 'DESC' : 'ASC');
		}
		
		// 설정 완료 정렬 조건을 scope 변수에 할당
		$scope.cate_order_type = order_type;
		$scope.cate_order_condition = order_condition;
		
		// 카테고리 목록 조회
		// DETAIL_LINK 생성을 위해 목록의 첫번째 object를 파라미터로 넘김
		var cate_obj = $scope.cate_list.length != 0 ? $scope.cate_list[0] : $scope.rising_list[0] != 0 ? $scope.rising_list[0] : null;
		$scope.getSubCategoryList(cate_obj);
	};
	
	// 카테고리 검색 버튼 클릭
	$scope.searchCategoryKeyword = function() {
		$window.location.href = CONTEXT.HOME + '/search/searchResult.hs?k=' + $scope.search_cate_keyword;
	};
	
	// 카테고리 breadcrumb 최상위 뎁스 이름 가져오는 함수
	$scope.getTopBreadcrumbName = function() {
		var top_name = '';
		
		switch($scope.aBox.categoryType) {
			case "C03":
			 	top_name = '통신';
				break;
				
			case "C04":
				top_name = '자율주행자동차';
				break;
				
			case "C05":
				top_name = 'AI';
				break;
				
			case "C06":
				top_name = 'VR/AR/MR';
				break;
				
			case "C07":
				top_name = '웨어러블';
				break;
				
			case "C08":
				top_name = '드론';
				break;
		}
		
		return top_name;
	};
	
};

ict_controller.controller('IctController', ['$scope', '$window', '$compile', '$timeout', '$filter', 'IctService', IctController]);

/* ========================================================================================= */

/*
@description
	: [KIPRIS] ICT기술 화면 하단 KIPRIS 공개 공보 패널 controller (읽기 전용)
	: GET /sub/ict/kipris-data.hs?categoryType=C03..C08 응답을 표시한다. 기존 IctController/launcher.js 와 독립.
	: totalCount 는 countState=VERIFIED 일 때만 표시하고, providerSearchCountUnverified 는 표시하지 않는다.
	: 값을 합성·추정하지 않는다. 공개번호는 외부 링크로 만들지 않는다.
*/
var KiprisPanelController = function($scope, IctService) {
	
	var NO_INFO = '정보 없음';
	var req_seq = 0;
	
	$scope.kipris = { loading : true, notice : null, info : [], data : null, view : null };
	
	$scope.kiprisFmtNum = function(v) {
		if (v === null || v === undefined) return null;
		var str = (typeof v === 'number') ? (isFinite(v) ? String(v) : '') : String(v);
		if (!/^-?\d+$/.test(str)) return null;
		return str.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
	};
	
	// ISO 시각 -> 'YYYY-MM-DD HH:MM (UTC)' (문자열만 잘라 표기, 시간대 변환 없음)
	$scope.kiprisFmtDateTime = function(v) {
		if (typeof v !== 'string' || !v) return NO_INFO;
		var m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})(?::\d{2}(?:\.\d+)?)?Z$/.exec(v);
		return m ? (m[1] + ' ' + m[2] + ' (UTC)') : v;
	};
	
	$scope.kiprisFmtText = function(v) {
		return (v === null || v === undefined || v === '') ? NO_INFO : String(v);
	};
	
	$scope.kiprisSafeUrl = function(u) {
		return (typeof u === 'string' && /^https?:\/\//i.test(u)) ? u : '';
	};
	
	// 범위 문구 끝의 상한 안내("· 코드별 최근 공개일 순 첫 N건")만 제거. 끝 앵커 패턴이 아니면 원문 그대로 반환.
	$scope.kiprisScopeText = function(t) {
		if (typeof t !== 'string') return t;
		var out = t.replace(/\s*[·ㆍ]\s*코드별 최근 공개일 순 첫 \d+건\s*$/, '');
		return out ? out : t;
	};
	
	// 출원인: '|' 구분 -> 쉼표 표기
	function applicants(t) {
		if (t === null || t === undefined || t === '') return NO_INFO;
		var parts = String(t).split('|'), out = [];
		for (var i = 0; i < parts.length; i++) { var x = parts[i].replace(/^\s+|\s+$/g, ''); if (x) out.push(x); }
		return out.length ? out.join(', ') : NO_INFO;
	}
	
	// 표시용 모델 (적용 시 1회 계산: digest 마다 새 배열/객체를 만들지 않기 위함)
	function buildView(d) {
		var metric = d.metric || {}, recent = d.recent || {}, cov = d.coverage || {};
		var items = (recent.items && recent.items.slice) ? recent.items.slice(0, 20) : [];
		var list = [];
		for (var i = 0; i < items.length; i++) {
			var it = items[i] || {};
			var cls = (it.classifications && it.classifications.slice) ? it.classifications.slice(0, 3) : [];
			var cl = [];
			for (var j = 0; j < cls.length; j++) {
				cl.push((cls[j].scheme ? cls[j].scheme + ' ' : '') + (cls[j].code || ''));
			}
			list.push({ pub : it.publicationNumber, app : it.applicationNumber, date : it.publicationDate, title : it.title, applicant : applicants(it.applicantText), cls : cl });
		}
		var notes = [];
		if (recent.latestComplete === false) notes.push('전체 최신 목록이 아닙니다.');
		if (cov.excludedWithoutPublicationNumber > 0) notes.push('공개번호가 없는 ' + $scope.kiprisFmtNum(cov.excludedWithoutPublicationNumber) + '건은 목록에서 제외했습니다.');
		var count_ok = metric.countState === 'VERIFIED';
		return {
			list : list, notes : notes,
			codes : (metric.codes && metric.codes.slice) ? metric.codes.slice(0) : [],
			countOk : count_ok,
			count : count_ok ? $scope.kiprisFmtNum(metric.totalCount) : null,
			merged : $scope.kiprisFmtNum(cov.mergedUniqueCount),
			candidate : !!(d.snapshot && d.snapshot.ruleStatus === 'CANDIDATE')
		};
	}
	
	function setNotice(type, title, text) {
		$scope.kipris.loading = false;
		$scope.kipris.data = null;
		$scope.kipris.view = null;
		$scope.kipris.info = [];
		$scope.kipris.notice = { type : type, title : title, text : text };
	}
	
	function applyResult(res) {
		var st = res.status, d = res.data;
		
		if (!res.ok) {
			if (!st || st <= 0) return setNotice('error', '네트워크에 연결할 수 없습니다', 'KIPRIS 공개 공보 데이터를 불러오지 못했습니다. 네트워크 상태를 확인한 뒤 페이지를 새로 고쳐 주세요. (ICT 기술 분류 화면은 그대로 이용하실 수 있습니다.)');
			if (st === 400) return setNotice('error', '요청을 처리할 수 없습니다', '선택한 ICT 기술 분류에 해당하는 KIPRIS 데이터가 없어 표시하지 않습니다.');
			if (st === 403) return setNotice('info', 'KIPRIS 데이터를 공개하지 않는 상태입니다', '이 환경에서는 KIPRIS 공개 공보 데이터 표시가 아직 허용되지 않아 표시하지 않습니다.');
			if (st === 503) return setNotice('error', 'KIPRIS 데이터를 일시적으로 제공할 수 없습니다', '저장된 KIPRIS 데이터를 확인하는 중 문제가 있어 내용을 표시하지 않습니다. 잠시 후 다시 확인해 주세요.');
			return setNotice('error', 'KIPRIS 데이터를 불러오지 못했습니다', '서버가 예상하지 못한 응답(HTTP ' + st + ')을 보냈습니다. 잠시 후 다시 확인해 주세요.');
		}
		
		if (res.parseError || !d || typeof d !== 'object' || d.REPL_CD !== '000000') {
			return setNotice('error', 'KIPRIS 데이터 응답을 해석할 수 없습니다', '응답 형식이 올바르지 않아 표시하지 않습니다. 잠시 후 다시 확인해 주세요.');
		}
		
		switch (d.dataState) {
			case 'NOT_LOADED': return setNotice('info', '아직 KIPRIS 데이터가 수집되지 않았습니다', 'KIPRIS 공개 공보 데이터의 첫 수집이 끝나면 이곳에 표시됩니다.');
			case 'LOADING': return setNotice('info', 'KIPRIS 데이터를 수집하고 있습니다', '표시할 수 있는 이전 수집본이 아직 없습니다. 수집이 끝나면 이곳에 표시됩니다.');
			case 'FAILED': return setNotice('error', 'KIPRIS 데이터 수집에 실패했습니다', '마지막 수집이 실패했고 표시할 수 있는 이전 수집본이 없어 내용을 표시하지 않습니다.');
			case 'READY': case 'STALE': break;
			default: return setNotice('error', 'KIPRIS 데이터 상태를 확인할 수 없습니다', '알 수 없는 데이터 상태라 표시하지 않습니다.');
		}
		
		var info = [];
		if (d.dataState === 'STALE') {
			info.push('최근 수집·확인이 지연되어 마지막으로 성공한 수집본을 표시하고 있습니다.' + (d.lastAttempt && d.lastAttempt.status === 'FAILED' ? ' (가장 최근 수집 시도는 실패했습니다.)' : ''));
		} else if (d.lastAttempt && d.lastAttempt.status === 'LOADING') {
			info.push('새 데이터를 수집하고 있습니다. 완료되기 전까지는 마지막으로 성공한 수집본을 표시합니다.');
		} else if (d.lastAttempt && d.lastAttempt.status === 'FAILED') {
			info.push('가장 최근 수집 시도는 실패했습니다. 마지막으로 성공한 수집본을 표시합니다.');
		}
		
		$scope.kipris.loading = false;
		$scope.kipris.notice = null;
		$scope.kipris.info = info;
		$scope.kipris.data = d;
		$scope.kipris.view = buildView(d);
	}
	
	$scope.loadKiprisPanel = function() {
		var cat = ($scope.aBox && $scope.aBox.categoryType) || 'C03';
		var seq = ++req_seq;
		$scope.kipris.loading = true;
		
		IctService.getKiprisData(cat).then(function(res) {
			if (seq !== req_seq) return; // 이전 요청 응답은 무시
			try {
				applyResult(res);
			} catch (e) {
				setNotice('error', 'KIPRIS 데이터를 표시할 수 없습니다', '데이터를 화면으로 옮기는 중 문제가 생겨 표시하지 않습니다.');
			}
		});
	};
	
	$scope.$watch('aBox.categoryType', function() {
		$scope.loadKiprisPanel();
	});
};

ict_controller.controller('KiprisPanelController', ['$scope', 'IctService', KiprisPanelController]);


// index별 키워드 목록 filter
ict_controller.filter('keywordFilterByIdx', function() {
	return function(array, idx) {
		var result_arr = [];
		
		angular.forEach(array, function(obj) {
			if (obj.KEYWORD_IDX === idx) {
				result_arr.push(obj);
			}
		});
		
		return result_arr;
	};
});

// [부품/소재홈 배너] svg 맵핑 요소 그룹화용 디렉티브
ict_controller.directive('elGroup', function($window) {
	return function(scope, el, attrs) {
		var idx_arr = attrs.elGroup.split(',');
		
		// select $watch 등록
		angular.forEach(idx_arr, function(idx) {
			scope.$watch('display_kw_list[' + idx + '].IS_HOVER', function(new_val) {
				if (new_val) {
					el.addClass('select');
				} else {
					el.removeClass('select');
				}
			});
		});
		
		// 화면 전환 시 기존 select 클래스 삭제
		scope.$watch('display_kw_list', function(new_val) {
			if (new_val) {
				el.removeClass('select');
				angular.element('.el-keyword-list').scrollTop(0);
			}
		});
		
		el.on('mouseover', function(e) {
			angular.forEach(idx_arr, function(idx) {
				scope.display_kw_list[idx].IS_HOVER = true;
			});
			scope.$apply();
		});
		
		el.on('mouseleave', function(e) {
			angular.forEach(idx_arr, function(idx) {
				scope.display_kw_list[idx].IS_HOVER = false;
			});
			scope.$apply();
		});
		
		el.on('click', function(e) {
			$window.open(scope.display_kw_list[idx_arr[0]].KEYWORD_LINK, '_blank');
		});
	};
});

// print html directive
ict_controller.filter("printStringToHtml", ['$sce', function($sce) {
	return function(text) {
		return $sce.trustAsHtml(text);
	}
}]);

// 컬랩스 펼치기 디렉티브
ict_controller.directive('iconClick', ['$parse', function ($parse) {
    return launcherIconClick;
}]);

// 컬랩스 접기 버튼 디렉티브
ict_controller.directive('collapseButton', ['$parse', function ($parse) {
    return launcherCollapseButton;
}]);

// 링크 정보 레이어 펼치기 아이콘 클릭 감지 디렉티브
ict_controller.directive('detectClick', ['$window', function ($window) {
    return launcherDetectClick;
}]);