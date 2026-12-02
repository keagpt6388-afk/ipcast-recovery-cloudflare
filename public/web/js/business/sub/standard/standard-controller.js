/*
  @description
    : standard settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.standard','ngMO.archiveReference']);

/* ========================================================================================= */

/*
@description
	: standard module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.standard", ['ngMO.standard.controller', 'ngMO.standard.service']);

angular.module("ngMO.standard.controller", []);
angular.module("ngMO.standard.service", []);

/* ========================================================================================= */

/*
@description
	: standard controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var standard_controller = angular.module('ngMO.standard.controller');

/* standard controller */
var StandardController = function($scope, $window, $compile, $timeout, $filter, StandardService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.CONTEXT = CONTEXT; // 컨텍스트 경로로 접근하기 위해 변수 초기화
	
	// [복구] 서버 recoveryView(설계서 §6.1)의 displayMode 가 LEGACY 가 아닌 경우(참고/오류/불가)인지 여부.
	// recoveryView 가 없거나 LEGACY 이면 false → 기존 동작 그대로.
	$scope.isRecoveryMode = function() {
		var view = $scope.recoveryView;
		return !!(view && (view.displayMode === 'ARCHIVE_REFERENCE' || view.displayMode === 'ERROR' || view.displayMode === 'UNAVAILABLE'));
	};
	
	$scope.initStandardPage = function() {
		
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
		StandardService.getSubCategoryList(param_obj)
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
			case "C01":
			 	top_name = '5G 표준 특허';
				break;
				
			case "C02":
				top_name = '표준화 기구';
				break;
		}
		
		return top_name;
	};
	
};

standard_controller.controller('StandardController', ['$scope', '$window', '$compile', '$timeout', '$filter', 'StandardService', StandardController]);

/* ========================================================================================= */

/*
@description
	: [ETSI] 표준기술 화면 하단 ETSI 실데이터 패널 controller (읽기 전용)
	: GET /sub/standard/etsi-data.hs?categoryType=C01|C02 (summary-v2) 응답을 표시한다.
	: 기존 StandardController/launcher.js 와 독립. 상위 scope 의 aBox.categoryType 만 읽는다.
	: 값을 합성·추정하지 않는다. NULL/NOT_MAPPED 는 0 이 아닌 중립 표기, ID·큰 수는 문자열 그대로 다룬다.
*/
var EtsiPanelController = function($scope, StandardService) {
	
	var NEUTRAL = '집계 대상 아님';
	var NO_INFO = '정보 없음';
	var req_seq = 0;
	
	$scope.etsi = { loading : true, notice : null, info : [], data : null, label : null, selected_key : null, view : null };
	
	// 숫자/큰 수 문자열 -> 천 단위 구분 (숫자 변환 없이 문자열로 처리, null/비숫자는 null)
	$scope.etsiFmtNum = function(v) {
		if (v === null || v === undefined) return null;
		var str = (typeof v === 'number') ? (isFinite(v) ? String(v) : '') : String(v);
		if (!/^-?\d+$/.test(str)) return null;
		return str.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
	};
	
	// 건수 표기: null -> 중립 문구 (0 으로 바꾸지 않음)
	$scope.etsiCount = function(v) {
		var f = $scope.etsiFmtNum(v);
		return f === null ? NEUTRAL : f;
	};
	
	// 품질 행 수: null -> 정보 없음
	$scope.etsiQualityNum = function(v) {
		var f = $scope.etsiFmtNum(v);
		return f === null ? NO_INFO : f;
	};
	
	// ISO 시각 문자열 -> 'YYYY-MM-DD HH:MM (UTC)' (Date 변환 없이 문자열만 잘라 표기, 시간대 변환 없음)
	$scope.etsiFmtDateTime = function(v) {
		if (typeof v !== 'string' || !v) return NO_INFO;
		var m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})(?::\d{2}(?:\.\d+)?)?Z$/.exec(v);
		return m ? (m[1] + ' ' + m[2] + ' (UTC)') : v;
	};
	
	$scope.etsiFmtText = function(v) {
		return (v === null || v === undefined || v === '') ? NO_INFO : String(v);
	};
	
	$scope.etsiSafeUrl = function(u) {
		return (typeof u === 'string' && /^https?:\/\//i.test(u)) ? u : '';
	};
	
	// 번호 예시의 원천 정규화 상태 -> 배지
	$scope.etsiNormBadge = function(status) {
		switch (status) {
			case 'Yes': return { cls : 'ok', text : '원천 정규화 Yes' };
			case 'No': return { cls : 'neutral', text : '원천 정규화 No' };
			case 'Error': return { cls : 'warn', text : '원천 번호 정규화 오류' };
			case null: case undefined: case '': return { cls : 'neutral', text : '원천 정규화 미제공' };
			default: return { cls : 'neutral', text : '원천 정규화 ' + status };
		}
	};
	
	// 선언 1건의 잘림/보류 배지 목록 (잘림과 해석 보류는 서로 다른 배지)
	$scope.etsiDeclBadges = function(d) {
		var badges = [];
		var std_t = d.standardExamplesTruncated === true;
		var pub_t = d.publicationExamplesTruncated === true;
		if (std_t) badges.push({ cls : 'trunc', text : '표준 예시 잘림(3개까지만 표시)' });
		if (pub_t) badges.push({ cls : 'trunc', text : '번호 예시 잘림(3개까지만 표시)' });
		if (!std_t && !pub_t && d.exampleTruncated === true) badges.push({ cls : 'trunc', text : '예시 일부만 표시(잘림)' });
		if (d.publicationExamplesIncomplete === true) badges.push({ cls : 'hold', text : '번호 해석 보류(일부 번호 미표시)' });
		return badges;
	};
	
	// 번호 예시 품질 안내 문구
	$scope.etsiPubQualityText = function(d) {
		var q = d.publicationExamplesQuality, out = [];
		if (!q) return '';
		if (q.unsupportedSeparatorRows > 0) out.push('구분자를 확정할 수 없어 보류된 행 ' + $scope.etsiCount(q.unsupportedSeparatorRows) + '건');
		if (q.skippedEmptyTokenCount > 0) out.push('빈 번호 항목 ' + $scope.etsiCount(q.skippedEmptyTokenCount) + '건 제외');
		return out.join(' · ');
	};
	
	// 품질 행 (적용 시 1회 계산)
	function buildQualityRows(q) {
		if (!q) return [];
		var defs = [
			['rowCount', '원천 전체 행 수'],
			['normalizedPatentErrorRows', '원천 번호 정규화 오류 행 수'],
			['unknown5gRows', '5G 여부 미확인 행 수'],
			['tgppMalformedRows', '3GPP 사양번호 비정규 행 수'],
			['tgppMissingRows', '3GPP 사양번호 비어 있는 행 수'],
			['fiveGWithMalformedOrMissingTgppRows', '5G 행 중 사양번호 비정규·비어 있는 행 수'],
			['suspectSignatureDateRows', '이상 서명일 행 수'],
			['suspectSignatureDateDeclarations', '이상 서명일 선언 수']
		];
		var rows = [];
		for (var i = 0; i < defs.length; i++) {
			rows.push({ name : defs[i][1], value : $scope.etsiQualityNum(q[defs[i][0]]) });
		}
		return rows;
	}
	
	// 선택 라벨의 최근 선언 목록 표시용 모델 (원본 객체는 변경하지 않음. digest 마다 새 객체를 만들지 않도록 선택 시 1회 생성)
	function buildRecent(lb) {
		var list = (lb && lb.recentDeclarations && lb.recentDeclarations.slice) ? lb.recentDeclarations.slice(0, 20) : [];
		var out = [];
		for (var i = 0; i < list.length; i++) {
			var d = list[i] || {};
			var std = (d.standardExamples && d.standardExamples.slice) ? d.standardExamples.slice(0, 3) : [];
			var pub = (d.publicationNumberExamples && d.publicationNumberExamples.slice) ? d.publicationNumberExamples.slice(0, 3) : [];
			var pubs = [];
			for (var j = 0; j < pub.length; j++) {
				pubs.push({ number : pub[j].number, countryRaw : pub[j].countryRaw, badge : $scope.etsiNormBadge(pub[j].normalizedPatentStatus) });
			}
			out.push({ d : d, badges : $scope.etsiDeclBadges(d), pubQuality : $scope.etsiPubQualityText(d), std : std, pub : pubs });
		}
		return out;
	}
	
	function setNotice(type, title, text) {
		$scope.etsi.loading = false;
		$scope.etsi.data = null;
		$scope.etsi.label = null;
		$scope.etsi.view = null;
		$scope.etsi.info = [];
		$scope.etsi.notice = { type : type, title : title, text : text };
	}
	
	// 라벨 선택 (선택 키가 없으면 첫 연결 라벨, 그것도 없으면 첫 라벨)
	$scope.selectEtsiLabel = function(key) {
		var data = $scope.etsi.data, labels = data && data.labels;
		if (!labels || !labels.length) { $scope.etsi.label = null; $scope.etsi.view = null; return; }
		var found = null, i;
		for (i = 0; i < labels.length; i++) { if (labels[i].labelKey === key) { found = labels[i]; break; } }
		if (!found) {
			for (i = 0; i < labels.length; i++) { if (labels[i].mappingState === 'MAPPED') { found = labels[i]; break; } }
		}
		if (!found) found = labels[0];
		$scope.etsi.selected_key = found.labelKey;
		$scope.etsi.label = found;
		$scope.etsi.view = { recent : buildRecent(found), quality : buildQualityRows(data.quality) };
	};
	
	// 라벨 상태 설명 (NOT_MAPPED / MAPPING_PENDING / EMPTY / 날짜 제외로 목록이 빈 경우)
	$scope.etsiLabelNote = function(lb) {
		if (!lb) return '';
		if (lb.mappingState === 'NOT_MAPPED') return '이 항목은 ETSI 데이터와 연결되어 있지 않아 집계 대상이 아닙니다.';
		if (lb.mappingState === 'MAPPING_PENDING') return '이 항목은 ETSI 데이터 적재가 완료되면 집계됩니다. 아직 집계 전입니다.';
		if (lb.resultState === 'EMPTY') return '이 범위에 해당하는 선언이 없습니다(선언 0건).';
		if (lb.resultState === 'NOT_AVAILABLE') return '이 항목은 집계 대상이 아닙니다.';
		return '';
	};
	
	// 응답 -> 화면 상태
	function applyResult(res) {
		var st = res.status, d = res.data;
		
		if (!res.ok) {
			if (!st || st <= 0) {
				return setNotice('error', '네트워크에 연결할 수 없습니다', 'ETSI 데이터를 불러오지 못했습니다. 네트워크 상태를 확인한 뒤 페이지를 새로 고쳐 주세요. (표준기술 분류 화면은 그대로 이용하실 수 있습니다.)');
			}
			if (st === 400) return setNotice('error', '요청을 처리할 수 없습니다', '선택한 표준기술 분류에 해당하는 ETSI 데이터가 없어 표시하지 않습니다.');
			if (st === 403) return setNotice('info', 'ETSI 데이터를 공개하지 않는 상태입니다', '이 환경에서는 ETSI 공개 데이터 표시가 아직 허용되지 않아 표시하지 않습니다.');
			if (st === 503) return setNotice('error', 'ETSI 데이터를 일시적으로 제공할 수 없습니다', '저장된 ETSI 데이터를 확인하는 중 문제가 있어 수치를 표시하지 않습니다. 잠시 후 다시 확인해 주세요.');
			return setNotice('error', 'ETSI 데이터를 불러오지 못했습니다', '서버가 예상하지 못한 응답(HTTP ' + st + ')을 보냈습니다. 잠시 후 다시 확인해 주세요.');
		}
		
		if (res.parseError || !d || typeof d !== 'object' || d.REPL_CD !== '000000' || !d.labels || !d.labels.slice) {
			return setNotice('error', 'ETSI 데이터 응답을 해석할 수 없습니다', '응답 형식이 올바르지 않아 표시하지 않습니다. 잠시 후 다시 확인해 주세요.');
		}
		
		switch (d.dataState) {
			case 'NOT_LOADED':
				return setNotice('info', '아직 ETSI 데이터가 수집되지 않았습니다', 'ETSI IPR 공개 데이터의 첫 수집이 끝나면 이곳에 표시됩니다.');
			case 'LOADING':
				return setNotice('info', 'ETSI 데이터를 수집하고 있습니다', '표시할 수 있는 이전 수집본이 아직 없습니다. 수집이 끝나면 이곳에 표시됩니다.');
			case 'FAILED':
				return setNotice('error', 'ETSI 데이터 수집에 실패했습니다', '마지막 수집이 실패했고 표시할 수 있는 이전 수집본이 없어 수치를 표시하지 않습니다.');
			case 'READY':
			case 'STALE':
				break;
			default:
				return setNotice('error', 'ETSI 데이터 상태를 확인할 수 없습니다', '알 수 없는 데이터 상태라 표시하지 않습니다.');
		}
		
		var info = [];
		if (d.dataState === 'STALE') {
			info.push('최근 수집·확인이 지연되어 마지막으로 성공한 수집본을 표시하고 있습니다.' + (d.lastAttempt && d.lastAttempt.status === 'FAILED' ? ' (가장 최근 수집 시도는 실패했습니다.)' : ''));
		} else if (d.lastAttempt && d.lastAttempt.status === 'LOADING') {
			info.push('새 데이터를 수집하고 있습니다. 완료되기 전까지는 마지막으로 성공한 수집본을 표시합니다.');
		} else if (d.lastAttempt && d.lastAttempt.status === 'FAILED') {
			info.push('가장 최근 수집 시도는 실패했습니다. 마지막으로 성공한 수집본을 표시합니다.');
		}
		
		$scope.etsi.loading = false;
		$scope.etsi.notice = null;
		$scope.etsi.info = info;
		$scope.etsi.data = d;
		$scope.selectEtsiLabel($scope.etsi.selected_key);
	}
	
	$scope.loadEtsiPanel = function() {
		var cat = ($scope.aBox && $scope.aBox.categoryType) || 'C01';
		var seq = ++req_seq;
		$scope.etsi.loading = true;
		$scope.etsi.selected_key = null;
		
		StandardService.getEtsiData(cat).then(function(res) {
			if (seq !== req_seq) return; // 이전 요청 응답은 무시
			try {
				applyResult(res);
			} catch (e) {
				setNotice('error', 'ETSI 데이터를 표시할 수 없습니다', '데이터를 화면으로 옮기는 중 문제가 생겨 표시하지 않습니다.');
			}
		});
	};
	
	// 카테고리 유형(C01/C02) 변경 시 다시 조회
	$scope.$watch('aBox.categoryType', function(nv, ov) {
		$scope.loadEtsiPanel();
	});
};

standard_controller.controller('EtsiPanelController', ['$scope', 'StandardService', EtsiPanelController]);


// index별 키워드 목록 filter
standard_controller.filter('keywordFilterByIdx', function() {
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
standard_controller.directive('elGroup', function($window) {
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
standard_controller.filter("printStringToHtml", ['$sce', function($sce) {
	return function(text) {
		return $sce.trustAsHtml(text);
	}
}]);

// 컬랩스 펼치기 디렉티브
standard_controller.directive('iconClick', ['$parse', function ($parse) {
    return launcherIconClick;
}]);

// 컬랩스 접기 버튼 디렉티브
standard_controller.directive('collapseButton', ['$parse', function ($parse) {
    return launcherCollapseButton;
}]);

// 링크 정보 레이어 펼치기 아이콘 클릭 감지 디렉티브
standard_controller.directive('detectClick', ['$window', function ($window) {
    return launcherDetectClick;
}]);