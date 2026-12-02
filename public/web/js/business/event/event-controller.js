/*
  @description
    : settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.event', 'ngSanitize']);

/* ========================================================================================= */

/*
@description
	: module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.event", ['ngMO.event.controller']);

angular.module("ngMO.event.controller", []);

/* ========================================================================================= */

/*
@description
	: controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var event_controller = angular.module('ngMO.event.controller');

/* event controller */
var EventController = function($scope, $timeout, $window, $anchorScroll, AjaxRequest) { 
	
	// CONTEXT 변수 설정
	$scope.CONTEXT = CONTEXT;
	
	/* 공통 영역 시작*/
	$scope.$ecScope = $scope; // EventController scope (alias)
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.is_tab_order_filter = false;
	$scope.is_tab_target_filter = false;
	
	// 선택된 특허, 소송, 심판, 양도 목록 셋팅
	$scope.setView = function() {
		
		var result = $scope.result;
		var aBox = $scope.aBox;
		
		if (result.REPL_CD == '000000'){
			
			$scope.email_request_history_info = result.emailRequestHistoryInfo;
			$scope.email_response_data = JSON.parse($scope.email_request_history_info.RESPONSE_DATA);
			$scope.event_type_name = $scope.email_response_data['TITLE_MAP'][aBox.eventType];
			$scope.header_box = result.headerBox; // 헤더 정보
			$scope.body_box = result.bodyBox; // 바디 정보
			
			// 탭 이름 설정
			var tab_name = $scope.email_response_data.TITLE_MAP[aBox.eventType];
			if (aBox.UI_LANG === 'KO') {
				tab_name += ' 요약';
			} else {
				tab_name += ' summary';
			}
			// 서블릿 결과로 탭 구성
			$scope.tap_list = [
				{KEY : tab_name, VALUE : 'BIBLIO'}
			];
			$scope.tap_type = $scope.tap_list[0].VALUE;
			
			$scope.tap_paging = result.tapPaging;
			$scope.patent_list = result.patentList;
			$scope.reuse_param = result.reuseParamBox;
			$scope.header_list = result.HEADER_LIST; // 정렬용
			
			// 필터 정렬 조건 초기화
			/*if ($scope.reuse_param.IS_SINGLE != 'Y'){
				if ($scope.reuse_param.ORDER_KEY){
					
					angular.forEach($scope.header_list, function(header){
						
						if (header.HEADER_KEY == $scope.reuse_param.ORDER_KEY){
							$scope.selected_order_filter_obj = header;
						}
					});
					
				} else {
					$scope.selected_order_filter_obj = $scope.header_list[0];
				}
			}*/
			
			// 탭 유형 초기화
			// $scope.tap_type = $scope.tap_list[0].VALUE; // 현재 show중인 텝
			// $scope.target_tap = $scope.tap_list[0]; // 왼쪽 메뉴바 타겟텝(목록에 항목을 클릭시 해당 타겟텝으로 자동설정)
			
			/*// 목록이 1개면 탭을 닫아서 출력
			if ($scope.patent_list.length == 1){
				$scope.is_tap_close = true;
			} else {
				$scope.is_tap_close = false;
			}*/
			
			// $scope.getView($scope.patent_list[0]);
			
			// 타겟 변경으로 인한 (헤더 height이 달라짐) #info_container의 padding top 값 조정
			$timeout(function(){
				$scope.container_style = {'padding-top': angular.element('#header_container').height() + 'px'};
				$anchorScroll.yOffset = angular.element('#header_container').height(); // 헤더가 position:fixed이므로 그 height만큼 yOffset을 지정해주어야 함(지정 안하면 헤더만큼 가려짐)
			});
			
		} else {
			alert(result.REPL_MSG);
		}
		
	};
	
	// 상세 조회
	$scope.getView = function(target){
		
		$scope.view_target = target;
		$scope.tap_type = $scope.target_tap.VALUE;
				
		// 탭 변경 (변수 초기화 후 정보 조회)
		$scope.clickViewTap($scope.tap_type);
		
		// 선택 표시 변수 셋팅
		angular.forEach($scope.patent_list, function(patent) {
			patent.IS_SELECTED = false;
		});
		$scope.view_target.IS_SELECTED = true;
		
		// docId가 변경 될때마다 공보조회
		// $scope.getGongboUrl($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
		
		// 타겟 변경으로 인한 (헤더 height이 달라짐) #info_container의 padding top 값 조정
		setTimeout(function(){
			$scope.container_style = {'padding-top': angular.element('#header_container').height() + 'px'};
			$anchorScroll.yOffset = angular.element('#header_container').height(); // 헤더가 position:fixed이므로 그 height만큼 yOffset을 지정해주어야 함(지정 안하면 헤더만큼 가려짐)
		});
	};
	
	// 탭 변경 (변수 초기화 후 정보 조회)
	$scope.clickViewTap = function(tapType){
		
		// 공보 없는 경우
		if(tapType == 'GONGBO' && !$scope.gongbo_box){
			return false;
		}
		
		// 좌측 탭보기설정 셀렉트박스 갑 동기화
		angular.forEach($scope.tap_list, function(tap){
			if(tapType == tap.VALUE){
				$scope.target_tap = tap;
			}
		});
		
		$scope.tap_type = tapType;		
		
		if($scope.tap_type == 'BIBLIO'){
			$scope.getBiblioInfo($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
		} else if($scope.tap_type == 'DETAIL') {
			
			$scope.getDetail($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
		} else if($scope.tap_type == 'GONGBO') {
			
			//$scope.getGongboUrl($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
		} else if($scope.tap_type == 'EVENT') {
			
			$scope.event_limit_count_list = [20, 50, 100, 500]; //n개씩 보기
			$scope.event_limit_count = $scope.event_limit_count_list[0];
			
			// 변수 초기화
			$scope.event_reuse_param = {
				num : 1,
				eventType : 'SUIT', // 소송 : SUIT, 심판 : TRIAL, 양도 : ASN
				columnType : null,
				orderStatus : null,
				limit : $scope.event_limit_count_list[0]
			};
			
			$scope.event_excel = $scope.excel_list[0];
			
			$scope.getEvent($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
		} else if($scope.tap_type == 'REL') {
			
			$scope.rel_limit_count_list = [20, 50, 100, 500]; //n개씩 보기
			$scope.rel_limit_count = $scope.rel_limit_count_list[0];
			
			// 변수 초기화
			$scope.rel_reuse_param = {
				num : 1,
				relType : 'FAM', // 패밀리 : FAM, 레퍼런스 : REF, 피인용 : USE, 비특허 : OTHER, 유사 : SIM
				columnType : null,
				orderStatus : null,
				limit : $scope.rel_limit_count_list[0],
				relLocale : $scope.locale_list[0],
				exam : null
			};
			
			$scope.rel_excel = $scope.excel_list[0];
			
			$scope.getRel($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
		}
	}
	
	// 왼쪽 메뉴바 target tap toggle
	$scope.clickTargetTap = function(){
		$scope.is_tab_target_filter = !$scope.is_tab_target_filter; 
	};
	
	// 왼쪽 메뉴바 target tap 변경
	$scope.changeTargetTap = function(tap){
		$scope.is_tab_move_filter = false;
		$scope.target_tap = tap;
	};
	
	// 왼쪽 메뉴바 특허목록 조회
	$scope.getPatentList = function() {
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/getPatentTapList.hs',
		};
		
		// 파라미터 셋팅
		angular.forEach($scope.reuse_param, function(value, key){
			param_obj[key] = value;
		});
		
		// 특허목록 로딩
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = $scope.aBox;
			
			if(result.REPL_CD == '000000'){

				$scope.tap_paging = result.tapPaging;
				$scope.patent_list = result.patentList;
				$scope.reuse_param = result.reuseParamBox;
				
				// 전에 선택해놓은 특허가 있으면 selected표시
				angular.forEach($scope.patent_list, function(patent) {
					if(patent.PATENTDOCID == $scope.view_target.PATENTDOCID){
						patent.IS_SELECTED = true;
					}
				});
				
			} else {
				alert(result.REPL_MSG);
			}
			
			$scope.is_loading = false;
		});
	};
	
	// 왼쪽 메뉴바 목록 페이징
	$scope.getPage = function(num) {
		
		$scope.reuse_param.num = num;
		$scope.getPatentList();
	};
	
	// 왼쪽 메뉴바 정렬 레이어 토글
	$scope.clickOrederFilter = function(){
		
		$scope.is_tab_order_filter = !$scope.is_tab_order_filter;
	};
	
	// 왼쪽 메뉴바 정렬 변경
	$scope.clickOrderFilter = function(selected_header){
			
		$scope.selected_order_filter_obj = selected_header;
		$scope.clickOrederFilter(); // 레이어 토글
		$scope.changeSorting($scope.selected_order_filter_obj.HEADER_KEY, 'Y');
	};
	
	// 정렬 변경
	$scope.changeSorting = function(key, isChange){
		
		// 체크박스 변경 여부(체크박스 변경이면 기본셋팅)
		if(isChange == 'Y'){
			$scope.reuse_param.ORDER_KEY = '';
			$scope.reuse_param.ORDER_TYPE = 'DESC';
			
		} else{
			// 이미 정렬된 key가 있는경우
			if ($scope.reuse_param.ORDER_KEY) {
				// 정렬된 key와 현재 정렬할 key가 같은 경우
				if ($scope.reuse_param.ORDER_KEY === key) {
					if ($scope.reuse_param.ORDER_TYPE === 'DESC') {
						$scope.reuse_param.ORDER_TYPE = 'ASC';
					} else {
						$scope.reuse_param.ORDER_KEY = '';
						$scope.reuse_param.ORDER_TYPE = 'DESC';
					}
				}
				// 정렬된 key와 현재 정렬할 key가 다른 경우
				else {
					$scope.reuse_param.ORDER_KEY = key;
					$scope.reuse_param.ORDER_TYPE = 'DESC';
				}
			}
			// 정렬된 key가 없는 경우
			else {
				$scope.reuse_param.ORDER_KEY = key;
				$scope.reuse_param.ORDER_TYPE = 'DESC';
			}
		}
		
		$scope.reuse_param.num = 1;	// 페이지 초기화
		$scope.getPatentList();
	};	
	
	// 웹 요소 LOAD 확인 함수
	$scope.onWebLoad = function(type){
		
		if(type == 'gongbo'){
			$scope.is_gongbo_loading = false;
		} else if(type == 'drawing'){
			$scope.is_drawing_loading = false;
		}
	};
	
	// html trust 함수
	$scope.toTrusted = function(html_code) {
	    return $sce.trustAsHtml(html_code);
	}
	
	/* 공통 영역 끝*/
	
	
	/* [1] 서지 탭 영역 시작 */
	
	// 변수 초기화
	$scope.lang_list = ["EN", "KO", "JP", "CN"];
	$scope.locale_list = ["ALL", "US", "KR", "CN", "JP", "EP"];
	$scope.excel_list = [ { "KEY" : "전체" , "VALUE" : "ALL" } , { "KEY" : "선택", "VALUE" : "SELECTED"} ];
	$scope.ref_exam_list = [ { "KEY" : "전체" , "VALUE" : "ALL" } , { "KEY" : "심사관 레퍼런스", "VALUE" : "ONLY"} ];
	$scope.use_exam_list = [ { "KEY" : "전체" , "VALUE" : "ALL" } , { "KEY" : "심사관 피인용", "VALUE" : "ONLY"} ];
	
	// 정렬상태
	$scope.cpc_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	$scope.ipc_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	$scope.fi_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	$scope.fterm_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	
	$scope.fam_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	$scope.ref_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	$scope.use_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	$scope.other_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	$scope.sim_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	
	$scope.suit_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	$scope.trial_order_status = { "COLUMN" : "none", "STATUS" : "none"};
	$scope.asn_order_status = { "COLUMN" : "none", "STATUS" : "none"};

	// 서지 상세 조회
	$scope.getBiblioInfo = function(docId, locale) {
		
		// lang값 초기 셋팅
		$scope.abstract_lang = $scope.reuse_param.UI_LANG;
		$scope.keyword_lang = $scope.reuse_param.UI_LANG;
		$scope.pat_classify_lang = $scope.reuse_param.UI_LANG;
		$scope.rep_claim_lang = $scope.reuse_param.UI_LANG; 
		$scope.claim_lang = $scope.reuse_param.UI_LANG;
		$scope.description_lang = $scope.reuse_param.UI_LANG;
		
		// relLocale값 초기 셋팅
		$scope.fam_relLocale = $scope.locale_list[0];
		$scope.ref_relLocale = $scope.locale_list[0];
		$scope.use_relLocale = $scope.locale_list[0];
		$scope.sim_relLocale = $scope.locale_list[0];

		// 엑셀 전체특허, 선택특허 셋팅
		$scope.fam_excel_view = $scope.excel_list[0].KEY;
		$scope.fam_excel = $scope.excel_list[0];
		
		$scope.ref_excel_view = $scope.excel_list[0].KEY;
		$scope.ref_excel = $scope.excel_list[0];
		
		$scope.use_excel_view = $scope.excel_list[0].KEY;
		$scope.use_excel = $scope.excel_list[0];
		
		$scope.sim_excel_view = $scope.excel_list[0].KEY;
		$scope.sim_excel = $scope.excel_list[0];
		
		$scope.suit_excel_view = $scope.excel_list[0].KEY;
		$scope.suit_excel = $scope.excel_list[0];
		
		$scope.trial_excel_view = $scope.excel_list[0].KEY;
		$scope.trial_excel = $scope.excel_list[0];
		
		$scope.asn_excel_view = $scope.excel_list[0].KEY;
		$scope.asn_excel = $scope.excel_list[0];
		
		// 심사관 특허 필터 셋팅
		$scope.ref_exam = $scope.ref_exam_list[0];
		$scope.use_exam = $scope.use_exam_list[0];
		
		// more toggle 상태값 변수
		$scope.number_more_btf = false;
		$scope.abstract_more_btf = false; // 초록 more
		$scope.subject_more_btf = false; // 주체 more		
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		$scope.drawing_list = []; // 도면 초기화
		
		$scope.abstract_origin_show = false; // 초록 원문 동시보기 디폴트 셋팅 
		
		var param_obj = {
			serviceUrl : '/patent/getBiblioInfo.hs',
			locale : locale,
			lang : $scope.reuse_param.UI_LANG, // 서지에서는 ui_lang이 기본 data_lang 역할을 수행
			docId : docId
		};
		
		// 특허목록 로딩
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if(result.REPL_CD == '000000'){

				// 원문 언어
				$scope.original_lang = aBox.originalLang;

				// [1] 발명의 명칭
				$scope.name_of_invention = result.nameOfInvention;
				$scope.second_name_of_invention = result.secondNameOfInvention;
				
				// [2] 번호(날짜) 영역 조회
				// [2-1] 출원, 공개, 등록 번호-일자 조회
				$scope.appl_open_regi_info = result.applOpenRegiInfo;
				
				// [2-2] 우선권 조회
				$scope.priority_count = result.priorityCount;
				$scope.priority_list = result.priorityList;
				
				// [2-3] PCT 출원 조회
				$scope.pct_appl_list = result.pctApplList;
				
				// [2-4] PCT 공개 조회
				$scope.pct_open_list = result.pctOpenList;
				
				// [2-5] 원출원 조회
				$scope.ori_appl_info_list = result.oriApplInfoList;
				
				// [3] 권리자 영역 조회
				// [3-1] 현재권리자 조회
				$scope.crh_info_count = result.crhInfoCount;
				$scope.crh_info_list = result.crhInfoList;
				
				// [3-2] 직전권리자 조회
				
				// [3-3] 출원인 조회
				$scope.appl_info_count = result.applInfoCount;
				$scope.appl_info_list = result.applInfoList;
				
				// [3-4] 발명자 조회
				$scope.inv_info_count = result.invInfoCount;
				$scope.inv_info_list = result.invInfoList;

				// [3-5] 대리인 조회
				$scope.agent_info_count = result.agentInfoCount;
				$scope.agent_info_list = result.agentInfoList;

				// [3-6] 심사관 조회
				$scope.exam_info_count = result.examInfoCount;
				$scope.exam_info_list = result.examInfoList;
				
				// 도면은 ajax로 조회 (로딩속도때문)
				$scope.getDrawingList();		
				
				// [5] 초록 조회
				$scope.abstract_list = result.abstractList;				
				
				$timeout(function(){								
					// css max-height 고정값
					if( 260 <= angular.element('#abstract_contents_area')[0].offsetHeight ) {
					    $scope.is_abstract_more = true;
						
					} else{
						$scope.is_abstract_more = false;
					}
				});
				$scope.original_lang_abstract_text = '원문 동시 보기'; // 원문 동시 보기 텍스트
				
				// [6] 키워드 클라우드 조회
				var data = result.keywordCloudList;
				// 워드 클라우드 랜더링
				Highcharts.chart('container', {
					series: [{
						type: 'wordcloud',
						data: data,
						name: 'Occurrences',
						title : 'abc',
						rotation:{
				            from:0,
				            orientations:0,
				            to:180
				            }
					}],
					title: {
				        text: 'Keyword Cloud'
				    }
				});

				// [7] 대표 청구항 조회
				// 각 언어별로 대표 청구항 객체 생성
				$scope.rep_claim_list = {};
				for (var lang_index in $scope.lang_list) {
					var lang_str = $scope.lang_list[lang_index];
					$scope.rep_claim_list[lang_str] = [];
				}
				angular.forEach(result.repClaimList, function(rep_claim) {
					$scope.rep_claim_list['has_rep_claim'] = true;
					$scope.rep_claim_list[rep_claim.LANG].push(rep_claim);
				});
				$scope.original_lang_rep_claim_show = false; // 원문 동시 보기 여부
				$scope.original_lang_rep_claim_text = '원문 동시 보기'; // 원문 동시 보기 텍스트
				
				// [8] 특허 청구 범위 조회
				// 각 언어별로 청구항 목록 생성
				$scope.claim_list = {};
				for (var lang_index in $scope.lang_list) {
					var lang_str = $scope.lang_list[lang_index];
					$scope.claim_list[lang_str] = [];
				}
				
				angular.forEach(result.claimList, function(claim) {
					$scope.claim_list['has_claim'] = true;
					$scope.claim_list[claim.LANG].push(claim);
				});
				$scope.is_show_claim = false; // 청구항 조회 여부
				$scope.is_show_claim_text = '전체 특허 청구 범위를 보려면 여기를 클릭하세요.';
				$scope.original_lang_claim_show = false; // 원문 동시 보기 여부
				$scope.original_lang_claim_text = '원문 동시 보기'; // 원문 동시 보기 텍스트
				
				// [9] 발명의 상세한 설명 조회
				// 각 언어별로 발명의 상세한 설명 목록 생성
				$scope.description_list = {};
				for (var lang_index in $scope.lang_list) {
					var lang_str = $scope.lang_list[lang_index];
					$scope.description_list[lang_str] = [];
				}
				
				angular.forEach(result.descriptionList, function(description) {
					$scope.description_list['has_description'] = true;
					$scope.description_list[description.LANG].push(description);
				});
				$scope.is_show_description = false; // 발명의 상세한 설명 조회 여부
				$scope.is_show_description_text = '발명의 상세한 설명를 보려면 여기를 클릭하세요.';
				$scope.original_lang_description_show = false; // 원문 동시 보기 여부
				$scope.original_lang_description_text = '원문 동시 보기'; // 원문 동시 보기 텍스트				
				
				// [8] 특허분류 영역 조회
				// [8-1] CPC 조회
				$scope.cpc_count = result.cpcCount;
				$scope.cpc_list = result.cpcList;
				
				// [8-2] IPC 조회
				$scope.ipc_count = result.ipcCount;
				$scope.ipc_list = result.ipcList;
				
				// [8-3] FI 조회
				$scope.fi_count = result.fiCount;
				$scope.fi_list = result.fiList;
				
				// [8-4] F-term 조회
				$scope.fterm_count = result.ftermCount;
				$scope.fterm_list = result.ftermList;
				
				// [9] 패밀리 특허 조회
				$scope.fam_pat_count = result.famPatCount;
				$scope.fam_pat_list = result.famPatList;
				
				// [10] 레퍼런스 특허 조회
				$scope.ref_pat_count = result.refPatCount;
				$scope.ref_pat_list = result.refPatList;
				
				// [11] 패밀리 특허 조회
				$scope.use_pat_count = result.usePatCount;
				$scope.use_pat_list = result.usePatList;
				
				// [12] 비특허 레퍼런스 조회
				$scope.other_ref_count = result.otherRefCount;
				$scope.other_ref_list = result.otherRefList;
				
				// [13] 유사 특허 조회
				$scope.sim_pat_count = result.simPatCount;
				$scope.sim_pat_list = result.simPatList;
				
				//*********************** 추가
				
				// 특허가 사용된 소송 조회
				$scope.suit_count = result.suitCount;
				$scope.suit_list = result.suitList;
				
				// 특허가 사용된 심판 조회
				$scope.trial_count = result.trialCount;
				$scope.trial_list = result.trialList;
				
				// 특허 양도 이력
				$scope.asn_count = result.asnCount;
				$scope.asn_list = result.asnList;

				// 키워드 분류 정보 셋팅
				$scope.kw_all = true;
				$scope.initKwClassification(result.classificationList);
				$scope.kw_classification_list = result.classificationList;
				
			} else {
				alert(result.REPL_MSG);
			}
			
			$scope.is_loading = false;
		});
	};
	
	// 키워드 분류 초기화(하위뎁스에 부모 value추가)
	$scope.initKwClassification = function(list){
		
		angular.forEach(list, function(kw){	
			angular.forEach(kw.SUB_CLASSIFICATION_LIST, function(sub_kw){
				sub_kw.PARENT_VALUE = kw.VALUE
				
				if(sub_kw.HAS_SUB_YN == 'Y'){
					$scope.addParentValue(kw.SUB_CLASSIFICATION_LIST);
				}
			});
		});
	};	
	
	// 번호(날짜)영역 more버튼 클릭
	$scope.clickNumberMore = function(){
		
		$scope.number_more_btf = !$scope.number_more_btf;
	};
	
	// 주체영역 more버튼 클릭
	$scope.clickSubjectMore = function(){
		
		$scope.subject_more_btf = !$scope.subject_more_btf;
	};
	
	// 대표도면 크게 보기 함수
	$scope.toggleDisplayDrawing = function() {
		$scope.is_expand_image = !$scope.is_expand_image;
	};
	
	// 대표도면 변경 함수
	$scope.changeDisplayDrawing = function(drawing) {
		$scope.display_drawing = drawing;
	};
	
	// 도면 슬라이드 함수
	$scope.slideDrawingList = function(slide_type) {
		var target_drawing = null;

		// 목록의 처음을 맨뒤로
		if (slide_type === 'right') {
			target_drawing = $scope.drawing_list.shift(); // 첫번째 목록 가져옴
			$scope.drawing_list.push(target_drawing); // 맨뒤에 붙임
		}
		// 목록의 마지막을 맨처음으로
		else {
			target_drawing = $scope.drawing_list.pop(); // 마지막 목록 가져옴
			$scope.drawing_list.unshift(target_drawing); // 맨앞에 붙임
		}
	};
	
	// 확장 도면 슬라이드 함수
	$scope.changeExpandDrawing = function(slide_type) {
		var target_drawing = null;
		
		// 목록의 처음을 맨뒤로
		if (slide_type === 'right') {
			target_drawing = $scope.drawing_list.shift(); // 첫번째 목록 가져옴
			$scope.drawing_list.push(target_drawing); // 맨뒤에 붙임
		}
		// 목록의 마지막을 맨처음으로
		else {
			target_drawing = $scope.drawing_list.pop(); // 마지막 목록 가져옴
			$scope.drawing_list.unshift(target_drawing); // 맨앞에 붙임
		}
		
		// 대표도면 설정
		$scope.display_drawing = $scope.drawing_list[0];
		
	};	
	
	// 특허 청구 범위 open toggle
	$scope.toggleClaimList = function(){
				
		// 변수 변경
		$scope.is_show_claim = !$scope.is_show_claim;
		
		//text 변경
		if($scope.is_show_claim){
			$scope.is_show_claim_text = '접기';
		} else {
			$scope.is_show_claim_text = '전체 특허 청구 범위를 보려면 여기를 클릭하세요.';
		}
	};
	
	// 발명의 상세한 설명 open toggle
	$scope.toggleDescriptionList = function(){
				
		// 변수 변경
		$scope.is_show_description = !$scope.is_show_description;
		
		//text 변경
		if($scope.is_show_description){
			$scope.is_show_description_text = '접기';
		} else {
			$scope.is_show_description_text = '발명의 상세한 설명를 보려면 여기를 클릭하세요.';
		}
	};
	
	// 정해진 횟수만큼 repeat하기위한 함수
	$scope.getArray = function(num) {
	    return new Array(num);
	};
	
	// 특허분류 more 버튼 클릭 이벤트
	$scope.clickPatClassifyMore = function(list, moreType){
		
		// 열기
		if(list.length <= 5){
			// 정렬 값 셋팅
			var columnType = '';
			var orderStatus = '';
			
			if(moreType=='CPC'){
				columnType = $scope.cpc_order_status['COLUMN'];
				orderStatus = $scope.cpc_order_status['STATUS'];
				
			} else if(moreType=='IPC'){
				columnType = $scope.ipc_order_status['COLUMN'];
				orderStatus = $scope.ipc_order_status['STATUS'];
				
			} else if(moreType=='FI'){
				columnType = $scope.fi_order_status['COLUMN'];
				orderStatus = $scope.fi_order_status['STATUS'];
				
			} else if(moreType=='F-term'){
				columnType = $scope.fterm_order_status['COLUMN'];
				orderStatus = $scope.fterm_order_status['STATUS'];
				
			}
			
			$scope.getPatClassifyMore(moreType, columnType, orderStatus);
		}
		// 접기
		else{
			list.splice(5, list.length - 5);
		}
	};
	
	// 특허분류 정렬 변경 버튼 클릭 이벤트
	$scope.clickPatClassifyOrder = function(orderType, column){
		var columnType = '';
		var orderStatus = '';
		
		if(orderType=='CPC'){
			
			// 새로운 컬럼 클릭 여부 확인
			if($scope.cpc_order_status['COLUMN'] != column){
				$scope.cpc_order_status['COLUMN'] = column;
				$scope.cpc_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.cpc_order_status['STATUS'] == 'none'){
				$scope.cpc_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.cpc_order_status['STATUS'] == 'desc'){
				$scope.cpc_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.cpc_order_status['COLUMN'] = 'none';
				$scope.cpc_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
			
		} else if(orderType=='IPC'){
			
			// 새로운 컬럼 클릭 여부 확인
			if($scope.ipc_order_status['COLUMN'] != column){
				$scope.ipc_order_status['COLUMN'] = column;
				$scope.ipc_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.ipc_order_status['STATUS'] == 'none'){
				$scope.ipc_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.ipc_order_status['STATUS'] == 'desc'){
				$scope.ipc_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.ipc_order_status['COLUMN'] = 'none';
				$scope.ipc_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
			
		} else if(orderType=='FI'){
			// 새로운 컬럼 클릭 여부 확인
			if($scope.fi_order_status['COLUMN'] != column){
				$scope.fi_order_status['COLUMN'] = column;
				$scope.fi_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.fi_order_status['STATUS'] == 'none'){
				$scope.fi_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.fi_order_status['STATUS'] == 'desc'){
				$scope.fi_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.fi_order_status['COLUMN'] = 'none';
				$scope.fi_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
			
		} else if(orderType=='F-term'){
			
			// 새로운 컬럼 클릭 여부 확인
			if($scope.fterm_order_status['COLUMN'] != column){
				$scope.fterm_order_status['COLUMN'] = column;
				$scope.fterm_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.fterm_order_status['STATUS'] == 'none'){
				$scope.fterm_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.fterm_order_status['STATUS'] == 'desc'){
				$scope.fterm_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.fterm_order_status['COLUMN'] = 'none';
				$scope.fterm_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
		}
		
		// 정렬 변경 조회
		$scope.getPatClassifyOrder(orderType, columnType, orderStatus)
	};
	
	// 특허분류 more 조회 
	$scope.getPatClassifyMore = function(moreType, columnType, orderStatus) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/getPatClassifyMore.hs',
			locale : $scope.view_target.LOCALE,
			lang : $scope.reuse_param.UI_LANG,
			docId : $scope.view_target.PATENTDOCID,
			moreType : moreType,
			columnType : columnType,
			orderStatus : orderStatus
		};
		
		// 메인 페이지 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {

				if(moreType == 'CPC'){
					$scope.cpc_list = result.list;
					
				} else if(moreType == 'IPC'){
					$scope.ipc_list = result.list;
					
				} else if(moreType == 'FI'){
					$scope.fi_list = result.list;
					
				} else if(moreType == 'F-term'){
					$scope.fterm_list = result.list;
					
				} 
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 특허분류 정렬 변경 조회
	$scope.getPatClassifyOrder = function(orderType, columnType, orderStatus) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/getPatClassifyOrder.hs',
			locale : $scope.view_target.LOCALE,
			lang : $scope.reuse_param.UI_LANG,
			docId : $scope.view_target.PATENTDOCID,
			orderType : orderType,
			columnType : columnType,
			orderStatus : orderStatus
		};
		
		// 메인 페이지 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {

				if(orderType == 'CPC'){
					$scope.cpc_list = result.list;
					
				} else if(orderType == 'IPC'){
					$scope.ipc_list = result.list;
					
				} else if(orderType == 'FI'){
					$scope.fi_list = result.list;
					
				} else if(orderType == 'F-term'){
					$scope.fterm_list = result.list;
					
				} 
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 특허분류 번역 언어 변경 
	$scope.getChangePatClassify = function() {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/getChangePatClassify.hs',
			locale : $scope.view_target.LOCALE,
			lang : $scope.pat_classify_lang,
			docId : $scope.view_target.PATENTDOCID
		};
		
		// 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				
				// [1] 특허분류 영역 조회
				// [1-1] CPC 조회
				$scope.cpc_count = result.cpcCount;
				$scope.cpc_list = result.cpcList;
				
				// [1-2] IPC 조회
				$scope.ipc_count = result.ipcCount;
				$scope.ipc_list = result.ipcList;
				
				// [1-3] FI 조회
				$scope.fi_count = result.fiCount;
				$scope.fi_list = result.fiList;
				
				// [1-4] F-term 조회
				$scope.fterm_count = result.ftermCount;
				$scope.fterm_list = result.ftermList;
				
				// 정렬조건 초기화
				$scope.cpc_order_status = { "COLUMN" : "none", "STATUS" : "none"};
				$scope.ipc_order_status = { "COLUMN" : "none", "STATUS" : "none"};
				$scope.fi_order_status = { "COLUMN" : "none", "STATUS" : "none"};
				$scope.fterm_order_status = { "COLUMN" : "none", "STATUS" : "none"};
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 패밀리, 레퍼런스, 피인용, 비특허, 유사 특허 more 버튼 클릭 이벤트
	$scope.clickEtcPatMore = function(list, moreType){
		
		// 열기
		if(list.length <= 5){
			// 정렬 값 셋팅, 선택된 국가 셋팅
			var columnType = '';
			var orderStatus = '';
			var relLocale = '';
			var exam = '';
			
			if(moreType=='FAM'){
				columnType = $scope.fam_order_status['COLUMN'];
				orderStatus = $scope.fam_order_status['STATUS'];
				relLocale = $scope.fam_relLocale;
				
			} else if(moreType=='REF'){
				columnType = $scope.ref_order_status['COLUMN'];
				orderStatus = $scope.ref_order_status['STATUS'];
				relLocale = $scope.ref_relLocale;
				exam = $scope.ref_exam.VALUE;
				
			} else if(moreType=='USE'){
				columnType = $scope.use_order_status['COLUMN'];
				orderStatus = $scope.use_order_status['STATUS'];
				relLocale = $scope.use_relLocale;
				exam = $scope.use_exam.VALUE;
				
			} else if(moreType=='OTHER'){
				columnType = $scope.other_order_status['COLUMN'];
				orderStatus = $scope.other_order_status['STATUS'];
				
			} else if(moreType=='SIM'){
				columnType = $scope.sim_order_status['COLUMN'];
				orderStatus = $scope.sim_order_status['STATUS'];
				relLocale = $scope.sim_relLocale;
			}
			
			$scope.getEtcPatMore(moreType, relLocale, columnType, orderStatus, exam);
		}
		// 접기
		else{
			list.splice(5, list.length - 5);
		}
	};
	
	// 패밀리, 레퍼런스, 피인용, 비특허, 유사특허 정렬 변경 버튼 클릭 이벤트
	$scope.clickEtcPatOrder = function(orderType, column){
		var columnType = '';
		var orderStatus = '';
		var relLocale = '';
		var exam = '';
		
		if(orderType=='FAM'){
			
			// relLocale 셋팅
			relLocale = $scope.fam_relLocale;
			
			// 새로운 컬럼 클릭 여부 확인
			if($scope.fam_order_status['COLUMN'] != column){
				$scope.fam_order_status['COLUMN'] = column;
				$scope.fam_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.fam_order_status['STATUS'] == 'none'){
				$scope.fam_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.fam_order_status['STATUS'] == 'desc'){
				$scope.fam_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.fam_order_status['COLUMN'] = 'none';
				$scope.fam_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
			
		} else if(orderType=='REF'){
			
			// relLocale 셋팅
			relLocale = $scope.ref_relLocale;
			
			// 심사관 필터 셋팅
			exam = $scope.ref_exam.VALUE;
			
			// 새로운 컬럼 클릭 여부 확인
			if($scope.ref_order_status['COLUMN'] != column){
				$scope.ref_order_status['COLUMN'] = column;
				$scope.ref_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.ref_order_status['STATUS'] == 'none'){
				$scope.ref_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.ref_order_status['STATUS'] == 'desc'){
				$scope.ref_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.ref_order_status['COLUMN'] = 'none';
				$scope.ref_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
			
		} else if(orderType=='USE'){
			
			// relLocale 셋팅
			relLocale = $scope.use_relLocale;
			
			// 심사관 필터 셋팅
			exam = $scope.use_exam.VALUE;
			
			// 새로운 컬럼 클릭 여부 확인
			if($scope.use_order_status['COLUMN'] != column){
				$scope.use_order_status['COLUMN'] = column;
				$scope.use_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.use_order_status['STATUS'] == 'none'){
				$scope.use_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.use_order_status['STATUS'] == 'desc'){
				$scope.use_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.use_order_status['COLUMN'] = 'none';
				$scope.use_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
			
		} else if(orderType=='OTHER'){
			
			// TODO order Sort aborted 에러로 인한 일시 중단
			alert('준비중입니다.');
			return false;
			
			// 새로운 컬럼 클릭 여부 확인
			if($scope.other_order_status['COLUMN'] != column){
				$scope.other_order_status['COLUMN'] = column;
				$scope.other_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.other_order_status['STATUS'] == 'none'){
				$scope.other_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.other_order_status['STATUS'] == 'desc'){
				$scope.other_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.other_order_status['COLUMN'] = 'none';
				$scope.other_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
			
		} else if(orderType=='SIM'){
			
			// relLocale 셋팅
			relLocale = $scope.sim_relLocale;
			
			// 새로운 컬럼 클릭 여부 확인
			if($scope.sim_order_status['COLUMN'] != column){
				$scope.sim_order_status['COLUMN'] = column;
				$scope.sim_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.sim_order_status['STATUS'] == 'none'){
				$scope.sim_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.sim_order_status['STATUS'] == 'desc'){
				$scope.sim_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.sim_order_status['COLUMN'] = 'none';
				$scope.sim_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
		}
		
		// 정렬 변경 조회
		$scope.getEtcPatOrder(orderType, relLocale, columnType, orderStatus, exam)
	};
	
	// 패밀리, 레퍼런스, 피인용, 유사특허 엑셀옵션 변경 + 소송, 심판, 양도
	$scope.changeEtcPatExcel = function(excelOption, patType){
		
		if(patType=='FAM'){
			$scope.fam_excel_view = excelOption.KEY;
			if(excelOption.VALUE == 'ALL'){
				// 체크박스 해제
				angular.element('#fam_all').prop('checked', false);
				angular.element('.check-fam').prop('checked', false);
			}
			
		} else if(patType=='REF'){
			$scope.ref_excel_view = excelOption.KEY;
			if(excelOption.VALUE == 'ALL'){
				// 체크박스 해제				
				angular.element('#ref_all').prop('checked', false);
				angular.element('.check-ref').prop('checked', false);
			}
			
		} else if(patType=='USE'){
			$scope.use_excel_view = excelOption.KEY;
			if(excelOption.VALUE == 'ALL'){
				// 체크박스 해제
				angular.element('#use_all').prop('checked', false);
				angular.element('.check-use').prop('checked', false);
			}
		} else if(patType=='SIM'){
			$scope.sim_excel_view = excelOption.KEY;
			if(excelOption.VALUE == 'ALL'){
				// 체크박스 해제
				angular.element('#sim_all').prop('checked', false);
				angular.element('.check-sim').prop('checked', false);
			}
		}else if(patType=='SUIT'){
			$scope.suit_excel_view = excelOption.KEY;
			if(excelOption.VALUE == 'ALL'){
				// 체크박스 해제
				angular.element('#suit_all').prop('checked', false);
				angular.element('.check-suit').prop('checked', false);
			}
		}else if(patType=='TRIAL'){
			$scope.trial_excel_view = excelOption.KEY;
			if(excelOption.VALUE == 'ALL'){
				// 체크박스 해제
				angular.element('#trial_all').prop('checked', false);
				angular.element('.check-trial').prop('checked', false);
			}
		}else if(patType=='ASN'){
			$scope.asn_excel_view = excelOption.KEY;
			if(excelOption.VALUE == 'ALL'){
				// 체크박스 해제
				angular.element('#asn_all').prop('checked', false);
				angular.element('.check-asn').prop('checked', false);
			}
		}else if(patType=='REL'){
			if(excelOption.VALUE == 'ALL'){
				// 체크박스 해제
				angular.element('#rel_all').prop('checked', false);
				angular.element('.check-rel').prop('checked', false);
			}
		}else if(patType=='EVENT'){
			if(excelOption.VALUE == 'ALL'){
				// 체크박스 해제
				angular.element('#event_all').prop('checked', false);
				angular.element('.check-event').prop('checked', false);
			}
		}
	};
	
	// 패밀리, 레퍼런스, 피인용, 비특허, 유사특허 more 조회 
	$scope.getEtcPatMore = function(moreType, relLocale, columnType, orderStatus, exam) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/getEtcPatMore.hs',
			locale : $scope.view_target.LOCALE,
			lang : $scope.reuse_param.UI_LANG,
			docId : $scope.view_target.PATENTDOCID,
			moreType : moreType,
			relLocale : relLocale,
			columnType : columnType,
			orderStatus : orderStatus,
			exam : exam
		};
		
		// 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {

				if(moreType == 'FAM'){
					$scope.fam_pat_list = result.list;
					angular.element('#fam_all').prop('checked', false);
					
				} else if(moreType == 'REF'){
					$scope.ref_pat_list = result.list;
					angular.element('#ref_all').prop('checked', false);
					
				} else if(moreType == 'USE'){
					$scope.use_pat_list = result.list;
					angular.element('#use_all').prop('checked', false);
					
				} else if(moreType == 'OTHER'){
					$scope.other_ref_list = result.list;
					
				} else if(moreType == 'SIM'){
					$scope.sim_pat_list = result.list;
					angular.element('#sim_all').prop('checked', false);
					
				} 
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};	
	
	// 패밀리, 레퍼런스, 피인용, 비특허, 유사특허 정렬 변경 조회 
	$scope.getEtcPatOrder = function(orderType, relLocale, columnType, orderStatus, exam) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/getEtcPatOrder.hs',
			locale : $scope.view_target.LOCALE,
			lang : $scope.reuse_param.UI_LANG,
			docId : $scope.view_target.PATENTDOCID,
			orderType : orderType,
			relLocale : relLocale,
			columnType : columnType,
			orderStatus : orderStatus,
			exam : exam
		};
		
		// 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {

				if(orderType == 'FAM'){
					$scope.fam_pat_list = result.list;
					angular.element('#fam_all').prop('checked', false);
					
				} else if(orderType == 'REF'){
					$scope.ref_pat_list = result.list;
					angular.element('#ref_all').prop('checked', false);
					
				} else if(orderType == 'USE'){
					$scope.use_pat_list = result.list;
					angular.element('#use_all').prop('checked', false);
					
				} else if(orderType == 'OTHER'){
					$scope.other_ref_list = result.list;
					
				} else if(orderType == 'SIM'){
					$scope.sim_pat_list = result.list;
					angular.element('#sim_all').prop('checked', false);
					
				} 
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 패밀리, 레퍼런스, 피인용, 유사 특허 필터 변경 
	$scope.changeEtcPatFilter = function(relLoclae, patType, exam) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/changeEtcPatFilter.hs',
			locale : $scope.view_target.LOCALE,
			lang : $scope.reuse_param.UI_LANG,
			docId : $scope.view_target.PATENTDOCID,
			relLocale : relLoclae,
			patType : patType,
			exam : exam
		};
		
		// 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				
				if(patType=='FAM'){
					
					// 패밀리 특허 조회
					$scope.fam_pat_count = result.count;
					$scope.fam_pat_list = result.list;
					angular.element('#fam_all').prop('checked', false);
					
					// 정렬조건 초기화
					$scope.fam_order_status = { "COLUMN" : "none", "STATUS" : "none"};
				} else if(patType=='REF'){
					
					// 레퍼런스 특허 조회
					$scope.ref_pat_count = result.count;
					$scope.ref_pat_list = result.list;
					angular.element('#ref_all').prop('checked', false);
					
					// 정렬조건 초기화
					$scope.ref_order_status = { "COLUMN" : "none", "STATUS" : "none"};
				} else if(patType=='USE'){
					
					// 피인용 특허 조회
					$scope.use_pat_count = result.count;
					$scope.use_pat_list = result.list;
					angular.element('#use_all').prop('checked', false);
					
					// 정렬조건 초기화
					$scope.use_order_status = { "COLUMN" : "none", "STATUS" : "none"};
				} else if(patType=='SIM'){
					
					// 유사 특허 조회
					$scope.sim_pat_count = result.count;
					$scope.sim_pat_list = result.list;
					angular.element('#sim_all').prop('checked', false);
					
					// 정렬조건 초기화
					$scope.sim_order_status = { "COLUMN" : "none", "STATUS" : "none"};
				}

			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 패밀리, 레퍼런스, 피인용, 유사 특허 엑셀 다운로드
	$scope.generateEtcPatExcelList = function(patType, excelType, relLocale, exam) {
		
		// 전체 특허 출력, 선택 특허 출력 구분
		if(excelType == 'ALL'){
			// 가상 form 생성하여 body에 임시로 붙인 후 submit 진행
			angular.element(document.body).append('<form id="virtual_form"></form>');
			angular.element("#virtual_form").append("<input type='hidden' name='locale' value='" + $scope.view_target.LOCALE + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='lang' value='" + $scope.reuse_param.UI_LANG + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='docId' value='" + $scope.view_target.PATENTDOCID + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='relLocale' value='" + relLocale + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='patType' value='" + patType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelType' value='" + excelType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='exam' value='" + exam + "'>");
			
			if(patType == 'FAM'){
				angular.element("#virtual_form").append("<input type='hidden' name='columnType' value='" + $scope.fam_order_status['COLUMN'] + "'>");
				angular.element("#virtual_form").append("<input type='hidden' name='orderStatus' value='" + $scope.fam_order_status['STATUS'] + "'>");
				
			} else if(patType == 'REF'){
				angular.element("#virtual_form").append("<input type='hidden' name='columnType' value='" + $scope.ref_order_status['COLUMN'] + "'>");
				angular.element("#virtual_form").append("<input type='hidden' name='orderStatus' value='" + $scope.ref_order_status['STATUS'] + "'>");
				
			} else if(patType == 'USE'){
				angular.element("#virtual_form").append("<input type='hidden' name='columnType' value='" + $scope.use_order_status['COLUMN'] + "'>");
				angular.element("#virtual_form").append("<input type='hidden' name='orderStatus' value='" + $scope.use_order_status['STATUS'] + "'>");
				
			} else if(patType == 'SIM'){
				angular.element("#virtual_form").append("<input type='hidden' name='columnType' value='" + $scope.sim_order_status['COLUMN'] + "'>");
				angular.element("#virtual_form").append("<input type='hidden' name='orderStatus' value='" + $scope.sim_order_status['STATUS'] + "'>");
			}
			
			angular.element("#virtual_form").attr({'method': 'POST', 'action': CONTEXT.HOME + '/patent/generateEtcPatExcelList.hs'}).submit();
			angular.element("#virtual_form").remove();
			
		} else {
			
			var excelList = [];
			
			if(patType == 'FAM'){
				excelList = setCheckboxParam(angular.element('.check-fam:checked'), $scope.fam_pat_list);
				
			} else if(patType == 'REF'){
				excelList = setCheckboxParam(angular.element('.check-ref:checked'), $scope.ref_pat_list);
				
			} else if(patType == 'USE'){
				excelList = setCheckboxParam(angular.element('.check-use:checked'), $scope.use_pat_list);
				
			} else if(patType == 'SIM'){
				excelList = setCheckboxParam(angular.element('.check-sim:checked'), $scope.sim_pat_list);
			}
			
			if(!excelList){
				return false;
			}
					
			var excelListJson = angular.toJson(excelList);
			
			// 가상 form 생성하여 body에 임시로 붙인 후 submit 진행
			angular.element(document.body).append('<form id="virtual_form"></form>');
			angular.element("#virtual_form").append("<input type='hidden' name='patType' value='" + patType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelType' value='" + excelType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelListJson' value='" + excelListJson + "'>");
			angular.element("#virtual_form").attr({'method': 'POST', 'action': CONTEXT.HOME + '/patent/generateEtcPatExcelList.hs'}).submit();
			angular.element("#virtual_form").remove();
		}
	};
	
	// 소송, 심판, 양도 특허 엑셀 다운로드
	$scope.generatePatEventExcelList = function(patType, excelType) {
		
		if(patType == 'SUIT'){
			if($scope.suit_list.length < 1){
				alert('결과가 없습니다.')
				return false
			}
			
		} else if(patType == 'TRIAL'){
			if($scope.trial_list.length < 1){
				alert('결과가 없습니다.')
				return false
			}
		} else if(patType == 'ASN'){
			if($scope.asn_list.length < 1){
				alert('결과가 없습니다.')
				return false
			}
		}
		
		// 전체 특허 출력, 선택 특허 출력 구분
		if(excelType == 'ALL'){
			// 가상 form 생성하여 body에 임시로 붙인 후 submit 진행
			angular.element(document.body).append('<form id="virtual_form"></form>');
			angular.element("#virtual_form").append("<input type='hidden' name='locale' value='" + $scope.view_target.LOCALE + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='lang' value='" + $scope.reuse_param.UI_LANG + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='docId' value='" + $scope.view_target.PATENTDOCID + "'>");			
			angular.element("#virtual_form").append("<input type='hidden' name='patType' value='" + patType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelType' value='" + excelType + "'>");
			
			if(patType == 'SUIT'){
				angular.element("#virtual_form").append("<input type='hidden' name='columnType' value='" + $scope.suit_order_status['COLUMN'] + "'>");
				angular.element("#virtual_form").append("<input type='hidden' name='orderStatus' value='" + $scope.suit_order_status['STATUS'] + "'>");
				
			} else if(patType == 'TRIAL'){
				angular.element("#virtual_form").append("<input type='hidden' name='columnType' value='" + $scope.trial_order_status['COLUMN'] + "'>");
				angular.element("#virtual_form").append("<input type='hidden' name='orderStatus' value='" + $scope.trial_order_status['STATUS'] + "'>");
				
			} else if(patType == 'ASN'){
				angular.element("#virtual_form").append("<input type='hidden' name='columnType' value='" + $scope.asn_order_status['COLUMN'] + "'>");
				angular.element("#virtual_form").append("<input type='hidden' name='orderStatus' value='" + $scope.asn_order_status['STATUS'] + "'>");
				
			}
			
			angular.element("#virtual_form").attr({'method': 'POST', 'action': CONTEXT.HOME + '/patent/generatePatEventExcelList.hs'}).submit();
			angular.element("#virtual_form").remove();
			
		} else {
			
			var excelList = [];
			
			if(patType == 'SUIT'){
				excelList = setCheckboxParam(angular.element('.check-suit:checked'), $scope.suit_list);
				
			} else if(patType == 'TRIAL'){
				excelList = setCheckboxParam(angular.element('.check-trial:checked'), $scope.trial_list);
				
			} else if(patType == 'ASN'){
				excelList = setCheckboxParam(angular.element('.check-asn:checked'), $scope.asn_list);
				
			}
			
			if(!excelList){
				return false;
			}
					
			var excelListJson = angular.toJson(excelList);
			
			// 가상 form 생성하여 body에 임시로 붙인 후 submit 진행
			angular.element(document.body).append('<form id="virtual_form"></form>');
			angular.element("#virtual_form").append("<input type='hidden' name='patType' value='" + patType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelType' value='" + excelType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelListJson' value='" + excelListJson + "'>");
			angular.element("#virtual_form").attr({'method': 'POST', 'action': CONTEXT.HOME + '/patent/generatePatEventExcelList.hs'}).submit();
			angular.element("#virtual_form").remove();
		}
	};
	
	// 체크박스 파라미터를 설정해주는 함수 [체크된 chk-data 엘리먼트, check_all 엘리먼트]
	var setCheckboxParam = function(checked_data, list) {
		var array = [];
		if (checked_data.length === 0) {
			alert('특허를 선택해주세요.')
			return false;
		}
		
		angular.forEach(checked_data, function(value) {
			var element = angular.element(value);
			
			this.push(list[element.val()]);
		}, array);
		
		return array;
	};
	
	// 도면 조회
	$scope.getDrawingList = function() {
		
		$scope.is_drawing_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/getDrawingList.hs',
			locale : $scope.view_target.LOCALE,
			lang : $scope.reuse_param.LANG,
			docId : $scope.view_target.PATENTDOCID
		};
		
		// 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				
				$scope.drawing_list = []; // 대표도면+기타도면 목록
				
				// 대표 도면
				if (result.repDrawing) {
					result.repDrawing['drawing_type'] = 'rep'; // 대표도면 유형
					$scope.drawing_list.push(result.repDrawing); // 첫번째로 들어온 도면 설정
				}
				// 기타도면
				if (result.drawingList) {
					for(var i=0; i < result.drawingList.length; i++) {
						var image = result.drawingList[i];
						image['drawing_type'] = 'etc'; // 기타도면 유형
						image['etc_index'] = (i+1); // 기타도면 순서
						$scope.drawing_list.push(image); // 첫번째로 들어온 도면 설정
					}
				}
				
				$scope.display_drawing = null; // 현재 화면에 크게 출력되고 있는 도면
				if($scope.drawing_list.length > 0) {
					$scope.display_drawing = $scope.drawing_list[0]; 
				}
				
				if($scope.drawing_list.length < 1){		
					$scope.is_drawing_loading = false;
				}
				
			} else {
				alert(result.REPL_MSG);
			}
			
		});
	};
	
	// 키워드 클라우드 변경
	$scope.getChangeKeyword = function() {
		
		// 레이어 먼저 닫기 (로딩시간이 김)
		$scope.is_kw_classification_layer = false;
		
		var kwClassificationList = [];
		
		angular.forEach($scope.kw_classification_list, function(kw){	
			angular.forEach(kw.SUB_CLASSIFICATION_LIST, function(sub_kw){
				
				if(sub_kw.is_checked){
					var obj = {};
					obj.c1 = sub_kw.PARENT_VALUE;
					obj.c2 = sub_kw.VALUE;
					kwClassificationList.push(obj);
				}
			});
		});
		
		// 중복로딩 방지
		if ($scope.is_Keyword_loading) return false;
		
		$scope.is_Keyword_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/getChangeKeyword.hs',
			locale : $scope.view_target.LOCALE,
			lang : $scope.keyword_lang,
			docId : $scope.view_target.PATENTDOCID,
			kwClassificationListJson : angular.toJson(kwClassificationList)
		};
			
		// 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {

				// [1] 키워드 클라우드 조회
				var data = result.keywordCloudList;
				// 워드 클라우드 랜더링
				Highcharts.chart('container', {
					series: [{
						type: 'wordcloud',
						data: data,
						name: 'Occurrences',
						title : 'abc',
						rotation:{
				            from:0,
				            orientations:0,
				            to:180
				            }
					}],
					title: {
				        text: 'Keyword Cloud'
				    }
				});
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_Keyword_loading = false;
		});
	};

	// 초록 원문 동시 보기 클릭 함수
	$scope.clickAbstractMultiView = function(){
		
		if($scope.is_abstract_more){
			$scope.abstract_origin_show = !$scope.abstract_origin_show;
		} else{
			
			$scope.abstract_origin_show = !$scope.abstract_origin_show;
			$scope.abstract_more_btf = !$scope.abstract_more_btf; // more가 있을땐 more버튼으로 원문을 보므로 같은효과를 줌
		}
		
		if($scope.abstract_origin_show){
			$scope.original_lang_abstract_text = '원문 숨기기';
		} else{
			$scope.original_lang_abstract_text = '원문 동시 보기';
		}
	};
	
	// 초록 more버튼 클릭
	$scope.clickAbstractMore = function(){
		
		$scope.abstract_more_btf = !$scope.abstract_more_btf;
	};
	
	// 대표 청구항 원문 동시 보기 클릭 함수
	$scope.clickRepClaimMultiView = function(){
		
		$scope.original_lang_rep_claim_show = !$scope.original_lang_rep_claim_show;
		
		if($scope.original_lang_rep_claim_show) {
			$scope.original_lang_rep_claim_text = '원문 숨기기';
		} else {
			$scope.original_lang_rep_claim_text = '원문 동시 보기';
		}
	}
	
	// 청구항 원문 동시 보기 클릭 함수
	$scope.clickClaimMultiView = function(){
		$scope.original_lang_claim_show = !$scope.original_lang_claim_show;
		
		if($scope.original_lang_claim_show) {
			$scope.original_lang_claim_text = '원문 숨기기';
		} else {
			$scope.original_lang_claim_text = '원문 동시 보기';
		}
	}
	
	// 발명의 상세한 설명 원문 동시 보기 클릭 함수
	$scope.clickDescriptionMultiView = function(){
		
		$scope.original_lang_description_show = !$scope.original_lang_description_show;
		
		if($scope.original_lang_description_show) {
			$scope.original_lang_description_text = '원문 숨기기';
		} else {
			$scope.original_lang_description_text = '원문 동시 보기';
		}
	}
	
	// 소송, 심판, 양도 more 버튼 클릭 이벤트
	$scope.clickPatEventMore = function(list, moreType){
		
		// 열기
		if(list.length <= 5){
			// 정렬 값 셋팅
			var columnType = '';
			var orderStatus = '';
			
			if(moreType=='SUIT'){
				columnType = $scope.suit_order_status['COLUMN'];
				orderStatus = $scope.suit_order_status['STATUS'];
				
			} else if(moreType=='TRIAL'){
				columnType = $scope.trial_order_status['COLUMN'];
				orderStatus = $scope.trial_order_status['STATUS'];
				
			} else if(moreType=='ASN'){
				columnType = $scope.asn_order_status['COLUMN'];
				orderStatus = $scope.asn_order_status['STATUS'];
			}
			
			$scope.getPatEventMore(moreType, columnType, orderStatus);
		}
		// 접기
		else{
			list.splice(5, list.length - 5);
		}
	};
	
	// 소송, 심판, 양도 more 조회 
	$scope.getPatEventMore = function(moreType, columnType, orderStatus) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/getPatEventMore.hs',
			locale : $scope.view_target.LOCALE,
			lang : $scope.reuse_param.UI_LANG,
			docId : $scope.view_target.PATENTDOCID,
			moreType : moreType,			
			columnType : columnType,
			orderStatus : orderStatus
		};
		
		// 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {

				if(moreType == 'SUIT'){
					$scope.suit_list = result.list;
					angular.element('#suit_all').prop('checked', false);
					
				} else if(moreType == 'TRIAL'){
					$scope.trial_list = result.list;
					angular.element('#trial_all').prop('checked', false);
					
				} else if(moreType == 'ASN'){
					$scope.asn_list = result.list;
					angular.element('#asn_all').prop('checked', false);
					
				}
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};	
	
	// 소송, 심판, 양도 정렬 변경 버튼 클릭 이벤트
	$scope.clickPatEventOrder = function(orderType, column){
		var columnType = '';
		var orderStatus = '';		
		
		if(orderType=='SUIT'){
			
			// 새로운 컬럼 클릭 여부 확인
			if($scope.suit_order_status['COLUMN'] != column){
				$scope.suit_order_status['COLUMN'] = column;
				$scope.suit_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.suit_order_status['STATUS'] == 'none'){
				$scope.suit_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.suit_order_status['STATUS'] == 'desc'){
				$scope.suit_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.suit_order_status['COLUMN'] = 'none';
				$scope.suit_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
			
		} else if(orderType=='TRIAL'){
			
			// 새로운 컬럼 클릭 여부 확인
			if($scope.trial_order_status['COLUMN'] != column){
				$scope.trial_order_status['COLUMN'] = column;
				$scope.trial_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.trial_order_status['STATUS'] == 'none'){
				$scope.trial_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.trial_order_status['STATUS'] == 'desc'){
				$scope.trial_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.trial_order_status['COLUMN'] = 'none';
				$scope.trial_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
			
		} else if(orderType=='ASN'){
				
			// 새로운 컬럼 클릭 여부 확인
			if($scope.asn_order_status['COLUMN'] != column){
				$scope.asn_order_status['COLUMN'] = column;
				$scope.asn_order_status['STATUS'] = 'none';
			}

			// desc, asc 변경
			if($scope.asn_order_status['STATUS'] == 'none'){
				$scope.asn_order_status['STATUS'] = 'desc';
				columnType = column;
				orderStatus = 'desc';
				
			} else if($scope.asn_order_status['STATUS'] == 'desc'){
				$scope.asn_order_status['STATUS'] = 'asc';
				columnType = column;
				orderStatus = 'asc';
				
			} 
			// 정렬 초기화
			else {
				$scope.asn_order_status['COLUMN'] = 'none';
				$scope.asn_order_status['STATUS'] = 'none';
				columnType = 'none';
				orderStatus = 'none';
			}
			
		}
		
		// 정렬 변경 조회
		$scope.getPatEventOrder(orderType, columnType, orderStatus)
	};

	// 소송, 심판 , 양도 정렬 변경 조회 
	$scope.getPatEventOrder = function(orderType, columnType, orderStatus) {
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
			serviceUrl : '/patent/getEtcPatOrder.hs',
			locale : $scope.view_target.LOCALE,
			lang : $scope.reuse_param.UI_LANG,
			docId : $scope.view_target.PATENTDOCID,
			orderType : orderType,			
			columnType : columnType,
			orderStatus : orderStatus
		};
		
		// 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {

				if(orderType == 'SUIT'){
					$scope.suit_list = result.list;
					angular.element('#suit_all').prop('checked', false);
					
				} else if(orderType == 'TRIAL'){
					$scope.trial_list = result.list;
					angular.element('#trial_all').prop('checked', false);
					
				} else if(orderType == 'ASN'){
					$scope.asn_list = result.list;
					angular.element('#asn_all').prop('checked', false);
					
				}
				
			} else {
				alert(result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 키워드 분류 하위 ALL check toggle 함수
	$scope.clickKwAll = function(list, btf){
		
		angular.forEach(list, function(kw){
			kw.is_checked = btf;			
			if(kw.HAS_SUB_YN == 'Y'){
				$scope.clickKwAll(kw.SUB_CLASSIFICATION_LIST, btf);
			}
		});
	};
	
	// 1뎁스 키워드 분류 check 함수
	$scope.clickKwCheck1Depth = function(depth1){
		
		// 하위뎁스 체크박스 변경
		$scope.clickKwAll(depth1.SUB_CLASSIFICATION_LIST, depth1.is_checked);
		
		// 전체 체크박스 변경
		var is_all_check = true;
		angular.forEach($scope.kw_classification_list, function(kw){
			if(!kw.is_checked){
				is_all_check = false;
				return false;
			}			
		});
		$scope.kw_all = is_all_check;
	};
	
	// 2뎁스 키워드 분류 check 함수
	$scope.clickKwCheck2Depth = function(depth1, depth2){
		
		// 하위뎁스 체크박스 변경
		$scope.clickKwAll(depth2.SUB_CLASSIFICATION_LIST, depth2.is_checked);
		
		// 상위뎁스 체크박스 변경
		if(depth2.is_checked){
			var is_sub_all_check = true;
			angular.forEach(depth1.SUB_CLASSIFICATION_LIST, function(kw){
				if(!kw.is_checked){
					is_sub_all_check = false;
					return false;
				}			
			});
			depth1.is_checked = is_sub_all_check;
			
		} else {
			depth1.is_checked = false;
		}
		
		// 전체 체크박스 변경
		var is_all_check = true;
		angular.forEach($scope.kw_classification_list, function(kw){
			if(!kw.is_checked){
				is_all_check = false;
				return false;
			}			
		});
		$scope.kw_all = is_all_check;
	};
	
	// 3뎁스 키워드 분류 check 함수
	$scope.clickKwCheck3Depth = function(depth1, depth2, depth3, btf){
		// TODO 2뎁스까지만 존재

	};
	
	// 서지 스크롤 메뉴 클릭(앵커)
	$scope.clickScrollMenu = function(id){
		
		$location.hash(id);
		$anchorScroll();
	};
	
	/* [1] 서지 탭 영역 끝 */	
	
	/* [2] 특허 상세보기 탭 영역 시작 */
	
	// grid style 셋팅
	$scope.grid_top_width = {'flex-basis' : '800px'};
	$scope.grid_bottom_width = {'flex-basis' : '600px'};
	$scope.grid_height = {'flex-basis' : '700px'};

	// grid toggle 변수
	$scope.grid_check_obj = {
		'gongbo' : false,
		'drawing' : false,
		'claim' : false,
		'inv' : false
	};
	
	// grid toggle
	$scope.gridToggle = function(type, btf){
		
		// [1] 전체 토글 닫기 여부 판단 (전체를 닫지 못하게 함)
		var is_all_false = true;
		angular.forEach($scope.grid_check_obj, function(btf_value){
			if(!btf_value){
				is_all_false = false;
			}
		});
		
		if(is_all_false){
			$scope.grid_check_obj[type] = !btf;
			return false;
		}
		
		// [2] grid 변경 
		if($scope.grid_check_obj['gongbo'] && !$scope.grid_check_obj['drawing']){
			$scope.grid_top_width = {'flex-basis' : '0px'};
			
		} else if(!$scope.grid_check_obj['gongbo'] && !$scope.grid_check_obj['drawing']){
			$scope.grid_top_width = {'flex-basis' : '800px'};
			
		} else if(!$scope.grid_check_obj['gongbo'] && $scope.grid_check_obj['drawing']){
			$scope.grid_top_width = {'flex-basis' : '2560px'};
			
		}
		
		if($scope.grid_check_obj['claim'] && !$scope.grid_check_obj['inv']){
			$scope.grid_bottom_width = {'flex-basis' : '0px'};
			
		} else if(!$scope.grid_check_obj['claim'] && !$scope.grid_check_obj['inv']){
			$scope.grid_bottom_width = {'flex-basis' : '600px'};
			
		} else if(!$scope.grid_check_obj['claim'] && $scope.grid_check_obj['inv']){
			$scope.grid_bottom_width = {'flex-basis' : '2560px'};
			
		}
		
		if($scope.grid_check_obj['gongbo'] && $scope.grid_check_obj['drawing'] && (!$scope.grid_check_obj['claim'] || !$scope.grid_check_obj['inv'])){
			$scope.grid_height = {'flex-basis' : '0px'};
			
		} else if((!$scope.grid_check_obj['gongbo'] || !$scope.grid_check_obj['drawing']) && (!$scope.grid_check_obj['claim'] || !$scope.grid_check_obj['inv'])){
			$scope.grid_height = {'flex-basis' : '700px'};
			
		} else if((!$scope.grid_check_obj['gongbo'] || !$scope.grid_check_obj['drawing']) && $scope.grid_check_obj['claim'] && $scope.grid_check_obj['inv']){
			
			$scope.grid_height = {'flex-basis' : '2560px'};
			
		}
		
	};	

	// grid horizon bar 클릭
	$scope.clickHorizonBar = function(){
		
		if($scope.grid_check_obj['gongbo'] && $scope.grid_check_obj['drawing']){
			$scope.grid_check_obj['gongbo'] = false;
			$scope.grid_check_obj['drawing'] = false;
			$scope.grid_top_width = {'flex-basis' : '800px'};
			$scope.grid_height = {'flex-basis' : '700px'};
		} else if($scope.grid_check_obj['claim'] && $scope.grid_check_obj['inv']){
			$scope.grid_check_obj['claim'] = false;
			$scope.grid_check_obj['inv'] = false;
			$scope.grid_bottom_width = {'flex-basis' : '600px'};
			$scope.grid_height = {'flex-basis' : '700px'};
		}
	};
	
	// grid top vertical bar 클릭
	$scope.clickTopVerticalBar = function(){
		
		if($scope.grid_check_obj['gongbo']){
			$scope.grid_check_obj['gongbo'] = false;			
			$scope.grid_top_width = {'flex-basis' : '800px'};
		} else if($scope.grid_check_obj['drawing']){
			$scope.grid_check_obj['drawing'] = false;
			$scope.grid_top_width = {'flex-basis' : '800px'};
		}
	};
	
	// grid bot vertical bar 클릭
	$scope.clickBotVerticalBar = function(){
		
		if($scope.grid_check_obj['claim']){
			$scope.grid_check_obj['claim'] = false;
			$scope.grid_bottom_width = {'flex-basis' : '600px'};
		} else if($scope.grid_check_obj['inv']){
			$scope.grid_check_obj['inv'] = false;
			$scope.grid_bottom_width = {'flex-basis' : '600px'};
		}
	};
	
	// 특허 전문 언어 변경
	$scope.changePatentFullLang = function(lang){
		$scope.patent_full_lang = lang;
	};
	
	// 특허 전문 앵커 변경
	$scope.clickPatentFullAnchor = function(anchorTitle, id){
		
		$scope.patent_full_anchor = anchorTitle;
		$location.hash(id+'_for_patent_full');
		$anchorScroll();
	};
	
	// 발명의 설명 언어 변경
	$scope.changeDescLang = function(lang){
		$scope.description_lang = lang;
	};
	
	// 발명의 설명 앵커 변경
	$scope.clickDescAnchor = function(anchor){
		
		$scope.description_anchor = anchor.LINK_NAME;
		$location.hash(anchor.LINK_KEY);
		$anchorScroll();
	};
	
	// 팝업 버튼 클릭
	$scope.clickGridPopup = function(type){
		
		// 가상 form 생성하여 body에 임시로 붙인 후 submit 진행
		angular.element(document.body).append('<form id="virtual_form"></form>');
		
		// 파라미터 셋팅
		angular.element("#virtual_form").append("<input type='hidden' name='popupType' value='" + type + "'>");
		angular.element("#virtual_form").append("<input type='hidden' name='locale' value='" + $scope.view_target.LOCALE + "'>");
		angular.element("#virtual_form").append("<input type='hidden' name='lang' value='" + $scope.reuse_param.UI_LANG + "'>");
		angular.element("#virtual_form").append("<input type='hidden' name='docId' value='" + $scope.view_target.PATENTDOCID + "'>");
		
		angular.element("#virtual_form").attr({'method': 'POST', 'action': CONTEXT.HOME + '/patent/popup.hs'});
		angular.element("#virtual_form").attr("target", "gridPopup");

		$window.open('about:blank', 'gridPopup');
		
		angular.element("#virtual_form").submit();
		angular.element("#virtual_form").remove();
	}
	
	// 특허 상세보기 탭 내용 조회
	$scope.getDetail = function(docId, locale){
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		// lang값 초기 셋팅
		$scope.claim_lang = $scope.reuse_param.UI_LANG;
		$scope.description_lang = $scope.reuse_param.UI_LANG;
		$scope.patent_full_lang = $scope.reuse_param.UI_LANG;
		
		var param_obj = {
			serviceUrl : '/patent/getDetailInfo.hs',
			locale : locale,
			lang : $scope.reuse_param.UI_LANG,
			docId : docId
		};
		
		// 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			// 공보 조회 메소드를 불러와야 해서 로딩 먼저 끔
			$scope.is_loading = false;
			
			if (result.REPL_CD === '000000') {
				
				// 특허 전문 조회
				// [1] 번호(날짜) 영역 조회
				// [1-1] 출원, 공개, 등록 번호-일자 조회
				$scope.appl_open_regi_info = result.applOpenRegiInfo;
				
				// [1-2] 우선권 조회
				$scope.priority_count = result.priorityCount;
				$scope.priority_list = result.priorityList;
				
				// [1-3] PCT 출원 조회
				$scope.pct_appl_list = result.pctApplList;
				
				// [1-4] PCT 공개 조회
				$scope.pct_open_list = result.pctOpenList;
				
				// [1-5] 원출원 조회
				$scope.ori_appl_info_list = result.oriApplInfoList;
				
				// [2] 권리자 영역 조회
				// [2-1] 현재권리자 조회
				$scope.crh_info_count = result.crhInfoCount;
				$scope.crh_info_list = result.crhInfoList;
				
				// [2-2] 직전권리자 조회
				
				// [2-3] 출원인 조회
				$scope.appl_info_count = result.applInfoCount;
				$scope.appl_info_list = result.applInfoList;
				
				// [2-4] 발명자 조회
				$scope.inv_info_count = result.invInfoCount;
				$scope.inv_info_list = result.invInfoList;

				// [2-5] 대리인 조회
				$scope.agent_info_count = result.agentInfoCount;
				$scope.agent_info_list = result.agentInfoList;

				// [2-6] 심사관 조회
				$scope.exam_info_count = result.examInfoCount;
				$scope.exam_info_list = result.examInfoList;

				// [3] 초록 조회
				$scope.abstract_list = result.abstractList;	
				
				// 특허 전문 앵커링 초기화
				$scope.patent_full_anchor = '서지';
				
				// [4] 도면 조회
				$scope.getDrawingList();
				
				// [5] 청구항 조회
				$scope.claim_list = {};
				for (var lang_index in $scope.lang_list) {
					var lang_str = $scope.lang_list[lang_index];
					$scope.claim_list[lang_str] = [];
				}
				
				angular.forEach(result.claimList, function(claim) {
					$scope.claim_list['has_claim'] = true;
					$scope.claim_list[claim.LANG].push(claim);
				});
				
				// 언어별 청구항 index변수 추가
				angular.forEach($scope.lang_list, function(lang) {
					
					var index = 0;
					angular.forEach($scope.claim_list[lang], function(claim) {
						claim.index = index;
						index++;
					});
				});
				
				// 청구항 num 초기화
				$scope.claim_num = $scope.claim_list[$scope.reuse_param.UI_LANG][0];
				
				// [6] 발명의 설명 조회
				
				// 발명의설명 앵커링 목록
				$scope.desc_anchor_list = result.descAnchorList;
				$scope.desc_replace_list = result.descReplaceList;
				
				// 발명의 설명 앵커링 초기화
				$scope.description_anchor = $scope.desc_anchor_list[0].LINK_NAME;
				
				// 발명의 설명 앵커태그 추가 1. 발명의 설명용 (내용은 같은데 앵커태그가 각각  필요해서 분기함)
				angular.forEach(result.descriptionList, function(descObj){
					
					var linkKey = '';
					angular.forEach($scope.desc_replace_list, function(replaceObj){
						
						// 키워드에 정규표현식에 쓰이는 특수문자가 있는경우 치환
						var keyword = replaceObj.KEYWORD.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
						
						// LINK_KEY 값이 같으면 (이미 replace 했으면) 패스
						if(linkKey != replaceObj.LINK_KEY){
							
							// replace case 1
							var regCase1 = new RegExp('<' + keyword + '(.|\n)*?>(.|\n)*?<\/' + keyword +'>', 'i');							
							if(regCase1.test(descObj.DESCRIPTION)){

								linkKey = replaceObj.LINK_KEY;
								var anchorTag = '<a id="' + linkKey + '"></a>';
								
								descObj.DESCRIPTION = descObj.DESCRIPTION.replace(regCase1, anchorTag + '$&');
							}
							
							// replace case 2 (1번 케이스의 안걸렸을 경우 2번시도)
							else{
								var regCase2 = new RegExp( keyword + '(?:\n*)(?:.*)<\/(.*?)>', 'i');							
								if(regCase2.test(descObj.DESCRIPTION)){

									var targetTagName = descObj.DESCRIPTION.match(regCase2)[1];
												
									// tagName을 알아낸후 정규식 변경
									regCase2 = new RegExp('<' + targetTagName + '(.)*?>((?:.*)(?:\n*)'+ keyword + '(?:\n*)(?:.*))<\/' + targetTagName + '>', 'i');

									linkKey = replaceObj.LINK_KEY;
									var anchorTag = '<a id="' + linkKey + '"></a>';
									
									descObj.DESCRIPTION = descObj.DESCRIPTION.replace(regCase2, anchorTag + '$&');
								}
								
							}								
							
						}
					});
				});
				
				// 발명의 설명 앵커태그 추가 2. 특허 전문용  (내용은 같은데 앵커태그가 각각  필요해서 분기함)
				angular.forEach(result.descriptionListForPatentFull, function(descObj){
					
					var linkKey = '';
					angular.forEach($scope.desc_replace_list, function(replaceObj){
						
						// 키워드에 정규표현식에 쓰이는 특수문자가 있는경우 치환
						var keyword = replaceObj.KEYWORD.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
						
						// LINK_KEY 값이 같으면 (이미 replace 했으면) 패스
						if(linkKey != replaceObj.LINK_KEY){
							
							// replace case 1
							var regCase1 = new RegExp('<' + keyword + '(.|\n)*?>(.|\n)*?<\/' + keyword +'>', 'i');							
							if(regCase1.test(descObj.DESCRIPTION)){

								linkKey = replaceObj.LINK_KEY;
								var anchorTag = '<a id="' + linkKey + '_for_patent_full"></a>';
								
								descObj.DESCRIPTION = descObj.DESCRIPTION.replace(regCase1, anchorTag + '$&');
							}
							
							// replace case 2 (1번 케이스의 안걸렸을 경우 2번시도)
							else{
								var regCase2 = new RegExp( keyword + '(?:\n*)(?:.*)<\/(.*?)>', 'i');							
								if(regCase2.test(descObj.DESCRIPTION)){

									var targetTagName = descObj.DESCRIPTION.match(regCase2)[1];
												
									// tagName을 알아낸후 정규식 변경
									regCase2 = new RegExp('<' + targetTagName + '(.)*?>((?:.*)(?:\n*)'+ keyword + '(?:\n*)(?:.*))<\/' + targetTagName + '>', 'i');

									linkKey = replaceObj.LINK_KEY;
									var anchorTag = '<a id="' + linkKey + '_for_patent_full"></a>';
									
									descObj.DESCRIPTION = descObj.DESCRIPTION.replace(regCase2, anchorTag + '$&');
								}
								
							}								
							
						}
					});
				});
				
				// 각 언어별로 발명의 상세한 설명 목록 생성 1. 발명의 설명용  (내용은 같은데 앵커태그가 각각  필요해서 분기함)
				$scope.description_list = {};
				for (var lang_index in $scope.lang_list) {
					var lang_str = $scope.lang_list[lang_index];
					$scope.description_list[lang_str] = [];
				}
				
				angular.forEach(result.descriptionList, function(description) {
					$scope.description_list['has_description'] = true;
					$scope.description_list[description.LANG].push(description);
				});
				
				// 각 언어별로 발명의 상세한 설명 목록 생성 2. 특허  전문용  (내용은 같은데 앵커태그가 각각  필요해서 분기함)
				$scope.description_list_for_patent_full = {};
				for (var lang_index in $scope.lang_list) {
					var lang_str = $scope.lang_list[lang_index];
					$scope.description_list_for_patent_full[lang_str] = [];
				}
				
				angular.forEach(result.descriptionListForPatentFull, function(description) {
					$scope.description_list_for_patent_full['has_description'] = true;
					$scope.description_list_for_patent_full[description.LANG].push(description);
				});
				
				// [7] grid max/min값 세팅
				var width = angular.element('.dynamic-grid-wrap').width();
				var height = angular.element('.dynamic-grid-wrap').height();
				
				$scope.grid_limit_info = {
					grid_max_width : String(Math.round(width * 0.8)),
					grid_min_width : String(Math.round(width * 0.2)),
					grid_max_height : String(Math.round(height * 0.8)),
					grid_min_height : String(Math.round(height * 0.2))
				};
				
			} else {
				alert(result.REPL_MSG);
			}
			
		});
	};
	
	/* [2] 특허 상세보기 탭 영역 끝 */
	
	
	
	
	/* [3] 공보 탭 영역 시작 */
	
	// 공보 pdf url 조회
	$scope.getGongboUrl = function(docId, locale){
		
		$scope.is_gongbo_loading = true;
		
		// 공보박스 초기화
		$scope.gongbo_box = null;
		
		var param_obj = {
			serviceUrl : '/patent/getGongboUrl.hs',
			locale : locale,
			lang : $scope.reuse_param.UI_LANG,
			docId : docId
		};
		
		// 콘텐츠 조회
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
				
				$scope.gongbo_box = result.gongboBox;
				$scope.gongbo_box.URL = $sce.trustAsResourceUrl($scope.gongbo_box.URL);
				
				//TODO pdf viewer 없는 ie에 대해서 정책 생기면 만들어야함 
				// console.log($scope.isPdfReader());
			} 
			// 정상적으로 공보를 받지 못하거나 없는경우
			else {				
				$scope.gongbo_box = null;
			}
			
		});
	};
	
	/* [3] 공보 탭 영역 끝 */
	
	
	
	/* [4] 이벤트 탭 영역 시작 */
	
	// 이벤트 텝 변경
	$scope.clickEventTap = function(eventType){
		
		$scope.event_reuse_param.num = 1;
		$scope.event_reuse_param.eventType = eventType;
		
		$scope.getEvent($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
	};
	
	// 이벤트 n개씩 보기 변경
	$scope.changeEventLimit = function(limit){
		
		$scope.event_reuse_param.num = 1;
		$scope.event_reuse_param.limit = limit;
		
		$scope.getEvent($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
	};
	
	// 이벤트 페이징
	$scope.getEventPage = function(num) {
		
		$scope.event_reuse_param.num = num;
		$scope.getEvent($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
	};
	
	// 이벤트 정렬 변경
	$scope.clickEventOrder = function(eventType, columnType){
		
		// 이미 정렬된 경우
		if ($scope.event_reuse_param.columnType != null) {
			// 정렬된 column과 현재 정렬할 column이 같은 경우
			if ($scope.event_reuse_param.columnType === columnType) {
				if ($scope.event_reuse_param.orderStatus === 'DESC') {
					$scope.event_reuse_param.orderStatus = 'ASC';
				} else {
					$scope.event_reuse_param.columnType = null;
					$scope.event_reuse_param.orderStatus = null;
				}
			}
			// 정렬된 key와 현재 정렬할 key가 다른 경우
			else {
				$scope.event_reuse_param.columnType = columnType;
				$scope.event_reuse_param.orderStatus = 'DESC';
			}
		}
		// 정렬된 key가 없는 경우
		else {
			$scope.event_reuse_param.columnType = columnType;
			$scope.event_reuse_param.orderStatus = 'DESC';
		}
		
		$scope.event_reuse_param.num = 1;
		$scope.getEvent($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
	};
	
	// 이벤트 엑셀 다운로드
	$scope.generateEventExcelList = function(patType, excelType) {
		
		if($scope.event_list.length < 1){
			alert('결과가 없습니다.')
			return false
		}
		
		// 전체 특허 출력, 선택 특허 출력 구분
		if(excelType == 'ALL'){
			// 가상 form 생성하여 body에 임시로 붙인 후 submit 진행
			angular.element(document.body).append('<form id="virtual_form"></form>');
			angular.element("#virtual_form").append("<input type='hidden' name='locale' value='" + $scope.view_target.LOCALE + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='lang' value='" + $scope.reuse_param.UI_LANG + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='docId' value='" + $scope.view_target.PATENTDOCID + "'>");			
			angular.element("#virtual_form").append("<input type='hidden' name='patType' value='" + patType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelType' value='" + excelType + "'>");
			
			angular.element("#virtual_form").append("<input type='hidden' name='columnType' value='" + $scope.event_reuse_param.columnType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='orderStatus' value='" + $scope.event_reuse_param.orderStatus + "'>");
			
			angular.element("#virtual_form").attr({'method': 'POST', 'action': CONTEXT.HOME + '/patent/generatePatEventExcelList.hs'}).submit();
			angular.element("#virtual_form").remove();
			
		} else {
			
			var excelList = [];
			
			excelList = setCheckboxParam(angular.element('.check-event:checked'), $scope.event_list);
				
			if(!excelList){
				return false;
			}
					
			var excelListJson = angular.toJson(excelList);
			
			// 가상 form 생성하여 body에 임시로 붙인 후 submit 진행
			angular.element(document.body).append('<form id="virtual_form"></form>');
			angular.element("#virtual_form").append("<input type='hidden' name='patType' value='" + patType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelType' value='" + excelType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelListJson' value='" + excelListJson + "'>");
			angular.element("#virtual_form").attr({'method': 'POST', 'action': CONTEXT.HOME + '/patent/generatePatEventExcelList.hs'}).submit();
			angular.element("#virtual_form").remove();
		}
	};
	
	// 이벤트 탭 조회
	$scope.getEvent = function(docId, locale){
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		// 파라미터 셋팅
		var param_obj = {
			serviceUrl : '/patent/getEventInfo.hs',
			locale : locale,
			lang : $scope.reuse_param.UI_LANG, // 서지에서는 ui_lang이 기본 data_lang 역할을 수행
			docId : docId
		};
		
		angular.forEach($scope.event_reuse_param, function(value, key){
			param_obj[key] = value;
		});
		
		// 특허목록 로딩
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if(result.REPL_CD == '000000'){

				$scope.event_count = result.eventCount;
				$scope.event_list = result.eventList;
				$scope.event_paging = result.paging;

			} else {
				alert(result.REPL_MSG);
			}
			
			$scope.is_loading = false;
		});
		
	};
	
	
	/* [4] 이벤트 탭 영역 끝 */
	
	
	
	/* [5] 관련특허 탭 영역 시작 */
	
	// 관련특허 텝 변경
	$scope.clickRelTap = function(relType){
		
		$scope.rel_reuse_param.num = 1;
		$scope.rel_reuse_param.relType = relType;
		
		$scope.getRel($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
	};
	
	// 관련특허 n개씩 보기 변경
	$scope.changeRelLimit = function(limit){
		
		$scope.rel_reuse_param.num = 1;
		$scope.rel_reuse_param.limit = limit;
		
		$scope.getRel($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
	};
	
	// 관련특허 페이징
	$scope.getRelPage = function(num) {
		
		$scope.rel_reuse_param.num = num;
		$scope.getRel($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
	};
	
	// 관련특허 정렬 변경
	$scope.clickRelOrder = function(relType, columnType){
		
		// 이미 정렬된 경우
		if ($scope.rel_reuse_param.columnType != null) {
			// 정렬된 column과 현재 정렬할 column이 같은 경우
			if ($scope.rel_reuse_param.columnType === columnType) {
				if ($scope.rel_reuse_param.orderStatus === 'DESC') {
					$scope.rel_reuse_param.orderStatus = 'ASC';
				} else {
					$scope.rel_reuse_param.columnType = null;
					$scope.rel_reuse_param.orderStatus = null;
				}
			}
			// 정렬된 key와 현재 정렬할 key가 다른 경우
			else {
				$scope.rel_reuse_param.columnType = columnType;
				$scope.rel_reuse_param.orderStatus = 'DESC';
			}
		}
		// 정렬된 key가 없는 경우
		else {
			$scope.rel_reuse_param.columnType = columnType;
			$scope.rel_reuse_param.orderStatus = 'DESC';
		}
		
		$scope.rel_reuse_param.num = 1;
		$scope.getRel($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
	};
	
	// 관련특허 국가 변경
	$scope.changeRelLocale = function(relLocale){
		
		$scope.rel_reuse_param.num = 1;
		$scope.rel_reuse_param.relLocale = relLocale;
		$scope.getRel($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
	};
	
	// 관련특허 심사관 변경
	$scope.changeRelExam = function(exam){
		
		$scope.rel_reuse_param.num = 1;
		$scope.rel_reuse_param.exam = exam;
		$scope.getRel($scope.view_target.PATENTDOCID, $scope.view_target.LOCALE);
	};
	
	// 관련특허 엑셀 다운로드
	$scope.generateRelExcelList = function(patType, excelType, relLocale, examObj) {
		
		if($scope.rel_list.length < 1){
			alert('결과가 없습니다.');
			return false;
		}
		
		// 전체 특허 출력, 선택 특허 출력 구분
		if(excelType == 'ALL'){
			// 가상 form 생성하여 body에 임시로 붙인 후 submit 진행
			angular.element(document.body).append('<form id="virtual_form"></form>');
			angular.element("#virtual_form").append("<input type='hidden' name='locale' value='" + $scope.view_target.LOCALE + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='lang' value='" + $scope.reuse_param.UI_LANG + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='docId' value='" + $scope.view_target.PATENTDOCID + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='relLocale' value='" + relLocale + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='patType' value='" + patType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelType' value='" + excelType + "'>");
			if(examObj != null){
				angular.element("#virtual_form").append("<input type='hidden' name='exam' value='" + examObj.VALUE + "'>");
			}
			
			angular.element("#virtual_form").append("<input type='hidden' name='columnType' value='" + $scope.rel_reuse_param.columnType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='orderStatus' value='" + $scope.rel_reuse_param.orderStatus + "'>");
			
			angular.element("#virtual_form").attr({'method': 'POST', 'action': CONTEXT.HOME + '/patent/generateEtcPatExcelList.hs'}).submit();
			angular.element("#virtual_form").remove();
			
		} else {
			
			var excelList = [];
			
			excelList = setCheckboxParam(angular.element('.check-rel:checked'), $scope.rel_list);
			
			if(!excelList){
				return false;
			}
					
			var excelListJson = angular.toJson(excelList);
			
			// 가상 form 생성하여 body에 임시로 붙인 후 submit 진행
			angular.element(document.body).append('<form id="virtual_form"></form>');
			angular.element("#virtual_form").append("<input type='hidden' name='patType' value='" + patType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelType' value='" + excelType + "'>");
			angular.element("#virtual_form").append("<input type='hidden' name='excelListJson' value='" + excelListJson + "'>");
			angular.element("#virtual_form").attr({'method': 'POST', 'action': CONTEXT.HOME + '/patent/generateEtcPatExcelList.hs'}).submit();
			angular.element("#virtual_form").remove();
		}
	};
	
	// 관련특허 탭 조회
	$scope.getRel = function(docId, locale){
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		// 파라미터 셋팅
		var param_obj = {
			serviceUrl : '/patent/getRelInfo.hs',
			locale : locale,
			lang : $scope.reuse_param.UI_LANG, // 서지에서는 ui_lang이 기본 data_lang 역할을 수행
			docId : docId
		};
		
		angular.forEach($scope.rel_reuse_param, function(value, key){
			param_obj[key] = value;
		});
		
		// 특허목록 로딩
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if(result.REPL_CD == '000000'){

				$scope.rel_count = result.relCount;
				$scope.rel_list = result.relList;
				$scope.rel_paging = result.paging;

			} else {
				alert(result.REPL_MSG);
			}
			
			$scope.is_loading = false;
		});
		
	};
	
	/* [5] 관련특허 탭 영역 끝 */	
	
	// 청구항 num 변경
	$scope.changeClaimNum = function(claim_num){	
		
		if(claim_num){
			$scope.claim_num = claim_num;
			$location.hash(claim_num.CLAIM_ID);
			$anchorScroll();
		}
	};
	
	// 청구항 num move
	$scope.moveClaimNum = function(direction){
		
		var nowIndex = $scope.claim_num.index;
		
		if(direction == 'left'){
			
			if(nowIndex == 0){
				return false;
			}
			
			$scope.changeClaimNum($scope.claim_list[$scope.claim_lang][nowIndex-1]);
		} else{
			
			if(nowIndex == $scope.claim_list[$scope.claim_lang].length -1){
				return false;
			}
			
			$scope.changeClaimNum($scope.claim_list[$scope.claim_lang][nowIndex+1]);
		}
	};
	
	// 청구항 번역 언어 변경 감지 및 번역문 조회
	$scope.changeClaimLang = function(_lang){
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		// 파라미터 셋팅
		var param_obj = {
			serviceUrl : '/patent/getClaimByLangChange.hs',
			locale : $scope.view_target.LOCALE,
			lang : _lang,
			docId : $scope.view_target.PATENTDOCID
		};
		
		// 특허목록 로딩
		AjaxRequest.call(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if(result.REPL_CD == '000000'){
				
				// 데이터 정제
				$scope.locale_result = result.localeResult;
				
				// 해당 lang의 claim list 개별 초기화
				$scope.claim_list[_lang] = [];
				
				for (var lang_index in $scope.lang_list) {
					var lang_str = $scope.lang_list[lang_index];
				}
				
				angular.forEach(result.claimList, function(claim) {
					$scope.claim_list['has_claim'] = true;
					$scope.claim_list[claim.LANG].push(claim);
				});
				
				// 언어별 청구항 index변수 추가
				angular.forEach($scope.lang_list, function(lang) {
					
					var index = 0;
					angular.forEach($scope.claim_list[lang], function(claim) {
						claim.index = index;
						index++;
					});
				});
				
				$scope.claim_lang = _lang;
				$scope.claim_num = $scope.claim_list[_lang][0];

			} else {
				alert(result.REPL_MSG);
			}
			
			$scope.is_loading = false;
		});
	};
	
	
	
};

event_controller.controller('EventController', ['$scope', '$timeout', '$window', '$anchorScroll', 'AjaxRequest', EventController]);

// header_box에서 가장 마지막 키값을 가져오는 필터
event_controller.filter('getLastHeaderValue', function() {
	/**
	 * @param input : 헤더 박스
	 */
	return function(input) {
		
		// 헤더박스가 없는 경우 null 반환
		if (!input) {
			return null;
		}
		
		var header_keyset = Object.keys(input);
		var last_key = header_keyset[header_keyset.length - 1];
		
		return input[last_key];
	};
});

// row별로 데이터를 추출하는 필터
event_controller.filter('getRow', function() {
	/**
	 * @param input : data_list
	 * @param row : 추춣랄 row
	 */
	return function(input, row) {
		if (!input || !row) {
			return false;
		}
		
		var result = [];
		
		for (var idx in input) {
			var obj = input[idx];
			if (Number(obj.ROW) === Number(row)) {
				result.push(obj);
			}
		}
		
		return result;
	}
});

// link 버튼 처리 디렉티브
event_controller.directive('linkBtn', function($window) {
	return function(scope, el, attrs) {
		
		// table view type에서는 item이 다른 view type에서는 row를 통해서 로직 수행
		var item = scope.item ? scope.item : scope.row;
		var $ecScope = scope.$ecScope; // EventController scope
		
		// LINK_VALUE값이 존재하는 경우에만 click 이벤트 바인딩
		if (item.LINK_VALUE) {
			// click event
			el.bind('click', function(evt) {
				var url;
				var link_type = item.LINK_TYPE.toUpperCase();
				
				// M3로 시작하는 경우 분석결과로 이동
				if (link_type === 'REPORT') {
					var query_string = '?';
					query_string += 'LOCALE=' + ($ecScope.aBox.LOCALE ? $ecScope.aBox.LOCALE : 'US');
					query_string += '&UI_LANG=' + ($ecScope.aBox.UI_LANG ? $ecScope.aBox.UI_LANG : 'EN');
					query_string += '&LANG=' + ($ecScope.aBox.LANG ? $ecScope.aBox.LANG : 'EN');
					query_string += '&MENUID_3DEPTH=' + item.LINK_CONNECTED.toUpperCase();
					query_string += '&INPUTITEM_VARSET=' + item.LINK_INPUTITEM_VARSET;
					query_string += '&' + item.LINK_INPUTITEM_VARSET + '=' + item.LINK_VALUE;
					
					url = CONTEXT.HOME + '/report/reportResult.hs' + query_string;
				}
				// dashboard로 이동
				else if (link_type === 'REPORT_DASHBOARD') {
					var query_string = '?';
					query_string += 'LOCALE=' + ($ecScope.aBox.LOCALE ? $ecScope.aBox.LOCALE : 'US');
					query_string += '&UI_LANG=' + ($ecScope.aBox.UI_LANG ? $ecScope.aBox.UI_LANG : 'EN');
					query_string += '&LANG=' + ($ecScope.aBox.LANG ? $ecScope.aBox.LANG : 'EN');
					query_string += '&INPUTITEM_VARSET=' + item.LINK_INPUTITEM_VARSET;
					query_string += '&' + item.LINK_INPUTITEM_VARSET + '=' + item.LINK_VALUE;
					
					url = CONTEXT.HOME + '/report/reportDashboard.hs' + query_string;
				}
				// biblio로 이동
				else if (link_type === 'PATENT_BIBLIO') {
					
				}
				// 그 외에는 target에 맞게 이벤트 상세페이지로 이동
				else {
					url = CONTEXT.HOME + '/event/getEventDetail.hs?emailRequestHistSeq=' + $ecScope.aBox.emailRequestHistSeq + '&UI_LANG=' + $ecScope.aBox.UI_LANG + '&eventID=' + item.LINK_VALUE + '&eventType=' + item.LINK_CONNECTED.toUpperCase();
				}
				
				$window.open(url, '_blank');
			});
		}
		
	};
});

//이미지 로드 체크 디렉티브
event_controller.directive('webLoad', ['$parse', function ($parse) {
	return function (scope, element, attrs) {
		var fn = $parse(attrs.webLoad);
		
		element.on('load', function (event) {
			scope.$apply(function() {
				fn(scope);
			});
		});
	};
}]); 

// 청구항 번호 정제 필터 [String 좌측 0 번호 제거]
event_controller.filter('leftZeroRemove', function() {
  return function(input) {
	  return input.replace(/(^0+)/, '');
  };
});