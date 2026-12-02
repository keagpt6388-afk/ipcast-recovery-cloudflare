/*
  @description
    : report settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.report.common','ngMO.report.dashboard', 'ngSanitize', 'hsTree', 'ui.tree', 'angular.filter']);

/* ========================================================================================= */

/*
@description
	: report dashboard module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.report.dashboard", ['ngMO.report.dashboard.controller', 'ngMO.report.dashboard.service']);

angular.module("ngMO.report.dashboard.controller", []);
angular.module("ngMO.report.dashboard.service", []);

/* ========================================================================================= */

/*
@description
	: report dashboard controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var report_dashboard_controller = angular.module('ngMO.report.dashboard.controller');

/* report dashboard controller */
var ReportDashboardController = function($scope, $window, $location, $timeout, $httpParamSerializerJQLike, ReportDashboardService) {
	
	// controller 내부 사용 변수 초기화
	var is_first_loading = true; // 첫 로딩 여부 초기화
	var is_first_open_index = 0; // 첫 로딩시 tree open index 초기화
	
	$scope.reuse_param_list = null;
	$scope.dashboard_param = null;
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.CONTEXT = CONTEXT; // 템플릿에서 CONTEXT 경로에 접근하기 위해서 변수 초기화
	$scope.on_locale_link_setting_layer = false;
	$scope.locale_link_setting_obj = {
		connectionType : 'P', // 연결유형 [Public / Customized]
		tempConnectionType : 'P', // 임시연결유형 [Public / Customized]
		connectionTypeText : 'Public',
		locale : $scope.aBox.LOCALE, // Locale
		tempLocale : $scope.aBox.LOCALE // 임시Locale
	}; // locale link setting 정보 초기화
	
	// 첫 로딩 시 변수 세팅
	$scope.setVariables = function() {
		// 대시보드 고객명 초기화
		if (SESSION.LOGIN_NAME) {
			$scope.user_name = SESSION.LOGIN_NAME;
		} else if (SESSION.LOGIN_SNS_NAME) {
			$scope.user_name = SESSION.LOGIN_SNS_NAME;
		} else {
			$scope.user_name = '고객';
		}
		
		/* reuse parameter setting */
		if (!$scope.report_result.REUSE_PARAM || $scope.report_result.REUSE_PARAM.length === 0) { return false; }
		$scope.reuse_param_list = $scope.report_result.REUSE_PARAM;
		var key_list = Object.keys($scope.report_result.REUSE_PARAM);
		
		angular.forEach(key_list, function(key) {
			// 동적 언어 파라미터 설정을 위해 Scope 변수에 언어 파라미터 할당
			if (key === 'UI_LANG' || key === 'LOCALE' || key === 'LANG') {
				$scope[key.toLowerCase()] = $scope.reuse_param_list[key];
			}
		});
		
		/* dashboard parameter */
		if ($scope.report_result.DASHBOARD_PARAM) { 
			$scope.dashboard_param = $scope.report_result.DASHBOARD_PARAM;
		}
		
		/* hover시 메뉴 목록 출력을 위한 변수 */
		$scope.hover_menuid_1depth = $scope.report_result.ACTIVE_MENUID_1DEPTH;
		$scope.hover_menuid_2depth = $scope.report_result.ACTIVE_MENUID_1DEPTH;
		$scope.hover_menuid_3depth = $scope.report_result.ACTIVE_MENUID_3DEPTH;
		
		// 키워드 1Depth 목록이 존재하는 경우 초기화
		var _treeList = $scope.report_result.TREE_DASHBOARD.KWTREE_LIST;
		if (_treeList && _treeList.length > 0) {
			angular.forEach(_treeList, function(node) {
				node.folded = true;
				node.KWTREE1_ID = node.KWTREE_ID;
			});
		}
		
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
	
	// 1Depth KWTREE LIST 랜더링 후 콜백함수
	$scope.$on('lastKwTreeListElement', function() {
		$timeout(function() {
			// 첫번째 노드 open
			angular.element('.tree-on-off-toggle').eq(is_first_open_index).click();
			is_first_open_index++;
		});
	});
	
	// 비로그인 상태로 홈이 아닌 메뉴 클릭 함수
	$scope.nonLoginMenu = function() {
		$scope.alert_on('red', '로그인 후 이용해주세요.');
		var url_encoded_str = encodeURIComponent($location.absUrl());
		setTimeout(function() {
			$window.location.href = '/login/loginForm.hs?reportResultReferer=' + url_encoded_str;
		}, 2000);
	};
	
	// Toggle Locale link setting layer
	$scope.toggleLocaleLinkSettingLayer = function() {
		$scope.on_locale_link_setting_layer = !$scope.on_locale_link_setting_layer;
		
		// 닫는 경우 관련 변수 초기화
		if (!$scope.on_locale_link_setting_layer) {
			$scope.locale_link_setting_obj.tempConnectionType = $scope.locale_link_setting_obj.connectionType;
			$scope.locale_link_setting_obj.tempLocale = $scope.locale_link_setting_obj.locale;
		}
		
		// 레이어 열렸을 경우 context menu 레이어 관련 정보 초기화
		if ($scope.on_locale_link_setting_layer) {
			$scope.context_menu_on_list[$scope.context_menu_on_index] = false;
			$scope.context_menu_on_index = -1;
			$scope.context_menu_on_kwid = null;
			$scope.on_context_menu = false;
		}
	};
	
	// locale link setting 적용 버튼 클릭
	$scope.applyLocaleLinkSetting = function() {
		$scope.locale_link_setting_obj.connectionType = $scope.locale_link_setting_obj.tempConnectionType;
		$scope.locale_link_setting_obj.connectionTypeText = $scope.locale_link_setting_obj.tempConnectionType === 'P' ? 'Public' : 'Of the company';
		$scope.locale_link_setting_obj.locale = $scope.locale_link_setting_obj.tempLocale;
		$scope.toggleLocaleLinkSettingLayer(); // 레이어 닫기
	};
	
	// dashboard param generate function
	$scope.serialized_dashboard_param = '';
	$scope.generateDashboardParam = function() {
		var generate_param = {};
		for (var gen_key in $scope.dashboard_param) {
			// 서비스 아이디는 계속 바뀔 수 있으므로 제외
			if (gen_key !== 'SERVICEID') {
				generate_param[gen_key] = $scope.dashboard_param[gen_key]; 
			}
		}
		$scope.serialized_dashboard_param = $httpParamSerializerJQLike(generate_param);
	};
	
	// Toggle Tree On Off
	$scope.toggleTreeOnOff = function(node) {
		
		node.folded = !node.folded; // 펼치기
		
		// DEPTH별로 1개만 open되어있도록함
		var target_list = null;
		switch (node.DEPTH) {
		case "1":
			target_list = $scope.report_result.TREE_DASHBOARD.KWTREE_LIST;
			break;
		default:
			target_list = node.parent_node.SUB_LIST;
			break;
		}
		
		// 해당 Depth에 열려있는 노드가 있는 경우 KWTREE_ID가 다르면 접기
		angular.forEach(target_list, function(list_node) {
			if (!list_node.folded && list_node.KWTREE_ID != node.KWTREE_ID) {
				list_node.folded = true;
			}
		});
		
		// 조회된 하위 목록이 없는 경우 조회
		if (!node.SUB_LIST || node.SUB_LIST.length === 0) {
			
			// 중복로딩 방지
			if ($scope.is_loading) return false;
			
			$scope.is_loading = true;
			
			// parameter setting
			var param_obj = {
				serviceUrl : '/report/getKeywordSubList.hs',
				KWTREE1_ID : node.KWTREE1_ID,
				KWTREE2_ID : node.KWTREE2_ID,
				KWTREE3_ID : node.KWTREE3_ID
			};
			// locale, ui_lang, data_lang, inputitem_varset, inputitem_varset에 따른 필수 파라미터 세팅.
			for(var dashboard_param_key in $scope.dashboard_param) {
				param_obj[dashboard_param_key] = $scope.dashboard_param[dashboard_param_key];
			}
			
			// 분석결과 필터 및 페이징 적용한 결과 로딩
			ReportDashboardService.serviceCall(param_obj)
			.then(function(response) {
				var result = response.result;
				var aBox = response.aBox;
				var _nodeDepth = node.DEPTH;
				
				if (result.REPL_CD === '000000') {
					
					// 데이터 바인딩
					var _dashboard_info = result.reportResult.TREE_DASHBOARD
					node.SUB_LIST = _dashboard_info.KWTREE_LIST;
					
					// 하위 목록 초기화
					angular.forEach(node.SUB_LIST, function(sub) {
						sub.folded = true; // folded 초기화 (접기여부)
						sub.parent_node = node; // 부모노드 초기화
						sub['KWTREE' + sub.DEPTH + '_ID'] = sub.KWTREE_ID; // 현재 뎁스에 해당되는 ID값 초기화
						
						// 뎁스별 KWTREE_ID 설정
						for (var i = 1; i <= _nodeDepth; i++) {
							sub['KWTREE' + i + '_ID'] = _dashboard_info['KWTREE' + i + '_ID'];
						}
					});
					
					// 페이지를 처음 로딩한 경우 하위 leaf node까지 열리도록 함
					if (is_first_loading) {
						$timeout(function() {
							var target_nodeEL = angular.element('.tree-on-off-toggle').eq(is_first_open_index); // 대상 노드 EL 객체
							var target_node = target_nodeEL.scope().$parent.node; // 대상 노드 정보
							
							// leaf node인 경우에만 첫 로딩 로직 마무리
							if (target_node.HAS_SUB === 'N') {
								is_first_loading = false;
							}
							
							// leaf node가 아닌 경우 open 및 index 1 증가
							else {
								target_nodeEL.click();
								is_first_open_index++;
							}
						});
					}
					
				} else {
					$scope.alert_on('red', result.REPL_MSG);
				}
				
				// 로딩 변수 초기화
				$scope.is_loading = false;
			});
			
		}
		
	};
	
	// keyword item click
	$scope.clickKeywordItem = function(node) {
		var lls_obj = $scope.locale_link_setting_obj;
		
		// 하위 목록이 없는 경우에만 로직 수행
		if (node.HAS_SUB !== 'N') return false;
		
		// common query string setting
		var _queryString = 'MENUID_3DEPTH=M3_KW_2_3_X';
		_queryString += '&UI_LANG=' + $scope.aBox.UI_LANG;
		_queryString += '&LANG=' + $scope.aBox.LANG;
		
		// custom query string setting
		_queryString += '&INPUTITEM_VARSET=' + (lls_obj.connectionType === 'P' ? 'KW' : 'CRH-KW');
		_queryString += '&KW=' + node.KWTREE_ID;
		if (lls_obj.connectionType === 'P') {
			_queryString += '&LOCALE=' + lls_obj.locale;
		} else {
			_queryString += '&CRH=' + $scope.aBox.CRH;
			_queryString += '&LOCALE=' + $scope.aBox.LOCALE;
		}
		
		// 해당 키워드 관련 분석결과페이지를 새탭으로 출력
		$window.open(CONTEXT.HOME + '/report/reportResult.hs?' + _queryString, '_blank');
	};
	
	// context menu용 변수
	$scope.context_menu_on_list = [];
	$scope.context_menu_on_index = -1;
	$scope.context_menu_on_kwid = null;
	$scope.on_context_menu = false;
	$scope.context_param = {
		inputitem_varset : null,
		menuid_3depth : null,
		locale : null,
		ui_lang : null,
		lang : null,
		kwid : null,
		required : {} // crh, inv, ag, ap, techcate...
	};
	
	// 대시보드용 Context 메뉴 출력 함수
	$scope.toggleContextMenu = function(node, event, btn_element, index) {
		
		// 컨텍스트 메뉴 비활성화
		$scope.on_context_menu = false;
		
		// 기존에 선택한 메뉴가 있을때
		if ($scope.context_menu_on_index > -1) {

			// 기존에 선택한 메뉴가 있을 경우만 초기화
			$scope.context_menu_on_list[$scope.context_menu_on_index] = false;
			
			// 기존에 선택한 메뉴가 현재 선택한 메뉴와 다를때 선택한 버튼 활성화
			if ($scope.context_menu_on_index !== index) {
				$scope.context_menu_on_index = index;
				$scope.context_menu_on_kwid = node.KWTREE_ID;
				$scope.context_menu_on_list[index] = true;
				$scope.on_context_menu = true;				
			}
			// 기존에 선택한 메뉴가 현재 선택한 메뉴와 동일할때 비활성화
			else {
				$scope.context_menu_on_index = -1;
				$scope.context_menu_on_kwid = null;
				$scope.context_menu_on_list[index] = false;
				$scope.on_context_menu = false;
			}
		}
		// 기존에 선택한 메뉴 없을때 선택한 버튼 활성화
		else {
			$scope.context_menu_on_index = index;
			$scope.context_menu_on_kwid = node.KWTREE_ID;
			$scope.context_menu_on_list[index] = true;
			$scope.on_context_menu = true;
		}
		
		var btn_el = angular.element(event.target);
		var context_menu_el = angular.element('.context-menu');
		var btn_offset_x = btn_el.offset().left;
		var btn_offset_y = btn_el.offset().top;
		context_menu_el.css({'left':(btn_offset_x+20), 'top':(btn_offset_y-50)});
		
		$scope.setContextMenuUrl();
		
	};
	
	// Context 메뉴 정보 설정 함수
	$scope.context_menu_url_list = [];
	$scope.initContextMenuInfo = function(context_menu_url) {
		
		// 메뉴 초기화
		context_menu_url.IS_MENU_DISABLED = true;
		context_menu_url.MENU_URL = '';
				
	};
	
	// UI에서 변경이 이루어졌을때 동적으로 파라미터를 바꾸는 함수
	$scope.setContextMenuUrl = function() {
		
		// 현재 선택한 메뉴가 사용 가능한지 확인[링크타입, 로그인여부]
		var session_id = $scope.aBox.loginPublicSeq;
		var selected_connect_type = $scope.locale_link_setting_obj.tempConnectionType;
		var selected_locale = $scope.locale_link_setting_obj.tempLocale;
		var inputitem_varset = null;
		var menuid_3depth = null;
		
		// context menu url 목록 한개씩 설정
		for (var menu_index=0; menu_index < $scope.context_menu_url_list.length; menu_index++) {
			
			var context_menu_url = $scope.context_menu_url_list[menu_index];
			
			context_menu_url.IS_MENU_DISABLED = true;
			context_menu_url.MENU_URL = '';
			
			// Public & 비로그인[NL]
			if (!session_id && selected_connect_type === 'P') {
				inputitem_varset = context_menu_url.NL_INPUTITEM_VARSET;
				menuid_3depth = context_menu_url.MENU_ID_NL;
			}
			// Public & 로그인[L]
			else if (session_id && selected_connect_type === 'P') {
				inputitem_varset = context_menu_url.L_INPUTITEM_VARSET;
				menuid_3depth = context_menu_url.MENU_ID_L;
			}
			// Of the Company & 비로그인[NLC]
			else if (!session_id && selected_connect_type === 'O') {
				inputitem_varset = context_menu_url.NLC_INPUTITEM_VARSET;
				menuid_3depth = context_menu_url.MENU_ID_NLC;
			}
			// Of the Company & 로그인[LC]
			else if (session_id && selected_connect_type === 'O') {
				inputitem_varset = context_menu_url.LC_INPUTITEM_VARSET;
				menuid_3depth = context_menu_url.MENU_ID_LC;
			}
			
			// 이동 관련 정보가 없을 경우 검증
			if (!inputitem_varset || !menuid_3depth) {
				continue;
			}
			
			// 선택국가에 따라서 MENU_URL 사용가능한지 확인 
			if (context_menu_url[selected_locale] !== 'Y') {
				continue;
			} 
			
			// 사용 가능한 MENU 일경우 기본 정보 설정
			$scope.context_param = {
				inputitem_varset : inputitem_varset,
				menuid_3depth : menuid_3depth,
				locale : $scope.locale_link_setting_obj.tempLocale,
				ui_lang : $scope.aBox.UI_LANG,
				lang : $scope.aBox.LANG,
				required : {} // kw, crh, inv, ag, ap, techcate...
			};
			
			var inputitem_varset_arr = inputitem_varset.split('-');
			for(var index = 0; index < inputitem_varset_arr.length; index++) {
				if (inputitem_varset_arr[index] === 'KW') {
					$scope.context_param.required['KW'] = $scope.context_menu_on_kwid;
				} else {
					
					if (inputitem_varset_arr[index] === 'AP') {
						$scope.context_param.required['AP'] = $scope.aBox['CRH'] ? $scope.aBox['CRH'] : '';
					} else {
						$scope.context_param.required[inputitem_varset_arr[index]] = $scope.aBox[inputitem_varset_arr[index]] ? $scope.aBox[inputitem_varset_arr[index]] : '';
					}
				}
			}
			
			var url = CONTEXT.HOME + '/report/reportResult.hs?'
				url += 'INPUTITEM_VARSET=' + $scope.context_param.inputitem_varset;
				url += '&MENUID_3DEPTH=' + $scope.context_param.menuid_3depth;
				url += '&LOCALE=' + $scope.context_param.locale;
				url += '&UI_LANG=' + $scope.context_param.ui_lang;
				url += '&LANG=' + $scope.context_param.lang;
			
			// KW를 제외한 필수 파라미터 세팅(KW는 선택할때마다 바뀌므로 JS에서 설정하면 처음 설정한 값으로 고정됨)
			for(var required_param in $scope.context_param.required) {
				url += '&' + required_param + '=' + $scope.context_param.required[required_param]; 
			}
			
			// 최종 URL 설정
			context_menu_url.IS_MENU_DISABLED = false;
			context_menu_url.MENU_URL = url;
		}
	};
	
	// static dashboard 설정
	$scope.static_board_group = {};
	$scope.group_icon = ['timeline', 'tech', 'concept'];
	$scope.setStaticDashBoardList = function(static_dashboard) {
		var rolling_comment_list = static_dashboard.ROLLING_COMMENT_LIST; 
		
		angular.forEach(rolling_comment_list, function(rolling_comment, idx) {
			var group_id = rolling_comment.GROUP_ID;
			if (!$scope.static_board_group[group_id]) {
				$scope.static_board_group[group_id] = {};
				$scope.static_board_group[group_id]['GROUP_ORDER'] = rolling_comment.GROUP_ORDER;
				$scope.static_board_group[group_id]['GROUP_NAME'] = rolling_comment.GROUP_NAME;
				$scope.static_board_group[group_id]['STATIC_INGROUP_LIST'] = [];
			}
			
			// 강조 문구 대체
			angular.forEach(rolling_comment.HIGHLIGHT, function(highlight_txt) {
				if (rolling_comment.COMMENT.indexOf(highlight_txt) != -1) {
					rolling_comment.HTML_COMMENT = rolling_comment.COMMENT.replace(new RegExp(highlight_txt, 'gi'), '<span class="imp">' + highlight_txt + '</span>');
				}
				else {
					rolling_comment.HTML_COMMENT = rolling_comment.COMMENT;
				}
				
				// 버튼 추가
				var link_url = '';
				if (rolling_comment.LINK_TYPE === 'REPORT_DASHBOARD') {
					link_url = CONTEXT.HOME + '/report/reportDashboard.hs?' + rolling_comment.URL;
				}
				else if (rolling_comment.LINK_TYPE === 'REPORT') {
					link_url = CONTEXT.HOME + '/report/reportResult.hs?' + rolling_comment.URL;
				}
				rolling_comment.COMMENT_LINK = link_url; 
			});
			
			$scope.static_board_group[group_id]['STATIC_INGROUP_LIST'].push(rolling_comment);
		});
		
	};
	
	// 리포트 다운로드 버튼 클릭 이벤트 (layer 출력)
	$scope.clickWordDownloadLayer = function() {
		
		// 비로그인시 로그인 레이어 출력
		if (!$scope.aBox.loginPublicSeq) {
			// 로그인 레이어 출력
			$scope.show_layer_type = 'LOGIN';

			// 구글 로그인 init 함수 호출
			google_signin_init($scope.aBox.googleClientId);
			
			// 페이스북 로그인 init 함수 호출
			facebook_signin_init($scope.aBox.facebookAppId);
			
			focus('login_id');
		}
		// 로그인시 리포트 트리 레이어 출력
		else{
			
			// 중복로딩 방지
			if ($scope.is_loading) return false;
			
			$scope.is_loading = true;
			
			var reuse_param = $scope.report_result.REUSE_PARAM;
			var params = {} 
			// REUSE_PARAM : LOCALE, INPUTITEM_VARSET, UI_LANG, LANG, MENUID_3DEPTH, REQUIRED PARAMETER(CRH=, TECHCATE=, KW=...)
			angular.forEach(reuse_param, function(value, key) {								
				if(key != 'MENUID_3DEPTH'){
					params[key] = value;
				}
			});
			
			var param_obj = {
				serviceUrl : '/report/getWordReportMenuTree.hs',
				params : angular.toJson(params)
			};

			// n개리포트 메뉴트리 조회
			ReportDashboardService.serviceCall(param_obj)
			.then(function(response) {
				var result = response.result;
				var aBox = response.aBox;
				
				if (result.REPL_CD === '000000') {
					
					// 데이터 바인딩
					var reportControlMenu = result.REPORT_CONTROL_MENU;
					
					// 결과 유무 판단
					if(reportControlMenu[0]){
						$scope.menutree_2depth_list = reportControlMenu[0].SUB_LIST;
						
						// 아코디언 ui 변수 추가
						var index = 0;
						angular.forEach($scope.menutree_2depth_list, function(menutree_2depth) {
							if(index == 0){
								menutree_2depth.IS_OPEN = true;
							} else{
								menutree_2depth.IS_OPEN = false;
							}
							index++;
						});
						
						// 체크박스용 변수 추가
						addIsChecked($scope.menutree_2depth_list);

						// 체크된 리포트 수 변수 초기화
						$scope.report_checked_count = 0;
						
						// 레이어 출력
						$scope.is_select_word_layer = true;
						$scope.menu_tree_all = false; // 모두체크 체크박스 초기화
						
					} else{
						$scope.alert_on('red', $scope.locale_result.REPORT_MENUTREE_NONE_ALERT);
					}
					
				} else {
					$scope.alert_on('red', result.REPL_MSG);
				}
				
				// 로딩 변수 초기화
				$scope.is_loading = false;
			});
		}
	};
	
	// n개리포트 체크박수 변수 추가 재귀호출 함수	
	var addIsChecked = function(menuTreeList){
		angular.forEach(menuTreeList, function(menuTreeObj) {
			menuTreeObj.IS_CHECKED = false;
			
			if(menuTreeObj.HAS_SUB == 'Y'){			
				addIsChecked(menuTreeObj.SUB_LIST);
			}
		});
	};
	
	// n개리포트 체크박수 카운트 재귀호출 함수
	var getCheckedCount = function(menuTreeList, count){
		
		angular.forEach(menuTreeList, function(menuTreeObj) {
			
			if(menuTreeObj.HAS_SUB == 'Y'){			
				count = getCheckedCount(menuTreeObj.SUB_LIST, count);
			} else{
				if(menuTreeObj.IS_CHECKED){
					count++;
				}
			}
		});
		
		return count;
	};
	
	// n개리포트 하위리스트 checked/unchecked 재귀호출 함수
	var checkedSubList = function(menuTreeObj, btf){
		
		if(menuTreeObj.HAS_SUB == 'Y'){
			angular.forEach(menuTreeObj.SUB_LIST, function(subMenuTree) {
				
				subMenuTree.IS_CHECKED = btf;
				checkedSubList(subMenuTree, btf);
			});
		}
	};
	
	// n개리포트 아코디언 UI 전체 toggle 함수
	$scope.allAccordionToggle = function(btf){
		angular.forEach($scope.menutree_2depth_list, function(menuTreeObj) {
			menuTreeObj.IS_OPEN = btf;
		});
	};
	
	// 리포트 트리 레이어 닫기
	$scope.closeSelectWordLayer = function() {
		
		$scope.is_select_word_layer = false;
	};
	
	// 리포트 메뉴트리 레이어 2뎁스 클릭 이벤트
	$scope.clickMenuTree = function(menu2depth){
		
		menu2depth.IS_OPEN = !menu2depth.IS_OPEN;
	};
	
	// 리포트 메뉴트리 모두 체크 클릭 이벤트
	$scope.clickMenuTreeAllCheck = function(){
		
		$scope.menu_tree_all = !$scope.menu_tree_all;
		
		// 일괄 변경
		angular.forEach($scope.menutree_2depth_list, function(menutree_2depth) {
			menutree_2depth.IS_CHECKED = $scope.menu_tree_all;
			checkedSubList(menutree_2depth, $scope.menu_tree_all);
		});
	};
	
	// 리포트 메뉴트리 체크박스 클릭 이벤트
	$scope.clickMenuTreeCheckBox = function(menuTreeObj, parentObj, pparentObj){
		
		menuTreeObj.IS_CHECKED = !menuTreeObj.IS_CHECKED;
		
		if(menuTreeObj.IS_CHECKED){
			
			// subList 체크
			checkedSubList(menuTreeObj, menuTreeObj.IS_CHECKED);
		
			// 최상위(2뎁스)가 아닌경우
			if(parentObj){
				
				// 해당뎁스 리스트가 모두 체크 되어있으면 상위 체크
				var btf = true;
				angular.forEach(parentObj.SUB_LIST, function(sub) {
					
					if(!sub.IS_CHECKED){
						btf = false;
					}
				});
				if(btf){
					parentObj.IS_CHECKED = true;
				}
				
				// 해당뎁스 리스트가 모두 체크 되어있으면 상위 체크
				if(pparentObj){
					var btf2 = true;
					angular.forEach(pparentObj.SUB_LIST, function(sub) {
						
						if(!sub.IS_CHECKED){
							btf2 = false;
						}
					});
					if(btf2){
						pparentObj.IS_CHECKED = true;
					}
				}
			}
			
		} else{

			// subList 체크 풀기
			checkedSubList(menuTreeObj, menuTreeObj.IS_CHECKED);
			
			// 최상위(2뎁스)가 아닌경우
			if(parentObj){
				
				// 상위 체크 풀기
				parentObj.IS_CHECKED = false;
				
				if(pparentObj){
					pparentObj.IS_CHECKED = false;
				}
			}
		}
		
		// n개리포트 체크박수 카운트
		$scope.report_checked_count = getCheckedCount($scope.menutree_2depth_list, 0);
	};
	
	// 선택된 리포트 JUST_SERIAL 추출  	
	var getJustSerialNum = function(menuTreeList, serializedString){		
		
		angular.forEach(menuTreeList, function(menuTreeObj) {
			
			if(menuTreeObj.HAS_SUB == 'Y'){			
				serializedString = getJustSerialNum(menuTreeObj.SUB_LIST, serializedString);
			} else{
				if(menuTreeObj.IS_CHECKED){
					serializedString += serializedString.length > 0 ? ',' + menuTreeObj.JUST_SERIAL : menuTreeObj.JUST_SERIAL;
				}
			}
		});
		
		return serializedString;
	};
	
	// 리포트 다운로드 이벤트
	$scope.clickWordDownload = function(){
		
		if($scope.report_checked_count > 10){
			$scope.alert_on('red', $scope.locale_result.REPORT_LAYER_OVER_ALERT);
			return false;
		}
		
		var justSerialNum = getJustSerialNum($scope.menutree_2depth_list, '');
		
		if(justSerialNum == ''){
			$scope.alert_on('red', $scope.locale_result.REPORT_LAYER_NONE_ALERT);
			return false;
		}
		
		// 중복로딩 방지
		if ($scope.is_word_loading)
			return false;

		$scope.is_word_loading = true;
		
		var reuse_param = $scope.report_result.REUSE_PARAM;
		var params = {} 
		// REUSE_PARAM : LOCALE, INPUTITEM_VARSET, UI_LANG, LANG, MENUID_3DEPTH, REQUIRED PARAMETER(CRH=, TECHCATE=, KW=...)
		angular.forEach(reuse_param, function(value, key) {								
			if(key != 'MENUID_3DEPTH'){
				params[key] = value;
			}
		});

		var param_obj = {
			prefixMainTitle : $scope.report_result.TOP_INFO.MAIN_TITLE,
			reuseParam : $.param(params),
			controlInfoListParams : encodeURIComponent(angular.toJson(params)),
			justSerialNum : justSerialNum,
			uiLang : $scope.ui_lang,  // 워드   locale_result에 사용
			loginPublicSeq : $scope.aBox.loginPublicSeq,  // 회원등급 판단을 위함
			loginProdLevel : $scope.aBox.loginProdLevel,  // 회원등급 판단을 위함	
			currentDt : $scope.aBox.currentDt,  // 회원등급 판단을 위함
			loginEndDt : $scope.aBox.loginEndDt,  // 회원등급 판단을 위함
		};

		// outputstream download를 위해서 jquery 방식 사용
		var tmpForm = $('<form id="tmp_form"></form>').attr({
			'action' : CONTEXT.HOME + '/report/downloadManyWord.hs',
			'method' : 'POST'
		});
		
		tmpForm.append('<input type="text" name="prefixMainTitle" value="' + param_obj.prefixMainTitle + '">');
		tmpForm.append('<input type="text" name="justSerialNum" value="' + param_obj.justSerialNum + '">');
		tmpForm.append('<input type="text" name="reuseParam" value="' + param_obj.reuseParam + '">');
		tmpForm.append('<input type="text" name="controlInfoListParams" value="' + param_obj.controlInfoListParams + '">');
		tmpForm.append('<input type="text" name="uiLang" value="' + param_obj.uiLang + '">');
		
		tmpForm.append('<input type="text" name="loginPublicSeq" value="' + param_obj.loginPublicSeq + '">');
		tmpForm.append('<input type="text" name="loginProdLevel" value="' + param_obj.loginProdLevel + '">');
		tmpForm.append('<input type="text" name="currentDt" value="' + param_obj.currentDt + '">');
		tmpForm.append('<input type="text" name="loginEndDt" value="' + param_obj.loginEndDt + '">');
		
		$('body').append(tmpForm);
		
		// outputstream download와 loading 레이어 끝나는 시점을 잡기위한 모듈
		$.fileDownload($("#tmp_form").prop('action'),{
			httpMethod: "POST",
			data:$("#tmp_form").serialize(),
			successCallback: function (url) {
				
				$scope.$apply(function(){
					$scope.is_select_word_layer = false; // 메뉴트리 팝업
					$scope.is_word_loading = false;
				});
				$('#tmp_form').remove();
			},
			failCallback: function(responesHtml, url, errorMsg) {
				
				$scope.$apply(function(){
					$scope.is_word_loading = false;
					$scope.alert_on('red', errorMsg);
				});
				$('#tmp_form').remove();
			}
		});
	};
	
	// 로그인 레이어 출력 변수
	$scope.show_layer_type = null;
	
	// 레이어 열기 함수
	$scope.openLayer = function() {
		$scope.show_layer_type = 'LOGIN';
	};
	
	// 로그인 레이어 종료 함수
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
		ReportDashboardService.login({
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
		ReportDashboardService.googleSignInCallback({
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
				
		ReportDashboardService.faceBookSignInCallback({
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
				
		ReportDashboardService.linkedinInit({			
				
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
				
		ReportDashboardService.linkedinSignInCallbackByOauth({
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

report_dashboard_controller.controller('ReportDashboardController', ['$scope', '$window', '$location', '$timeout', '$httpParamSerializerJQLike','ReportDashboardService', ReportDashboardController]);

// 2DEPTH / 3DEPTH MENU OVERFLOW 이벤트
report_dashboard_controller.directive('onoverflow', function() {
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
report_dashboard_controller.directive('menuNaviBtn', function() {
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
					}, 500);
					el.prop('disabled', true);
					
				}
				// 오른쪽 끝이 아닌 경우
				else {
					ul.animate({
						scrollLeft: ul_width
					}, 500);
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
					}, 500);
					el.prop('disabled', true);
				}
				// 왼쪽 끝이 아닌 경우
				else {
					ul.animate({
						scrollLeft: scroll_left - ul_width
					}, 500);
				}
				
				el.siblings('button.right').prop('disabled', false); // 오른쪽 버튼 활성화
				break;

			default:
				return;
			}
			
		});
	};
});

// 마지막 tree node가 랜더링 된 후에 콜백함수 호출하는 디렉티브
report_dashboard_controller.directive('emitLastKwTreeListElement', function() {
	return function(scope) {
		if (scope.$last) {
			scope.$emit('lastKwTreeListElement');
		}
	};
});

report_dashboard_controller.directive('loginEnter', function () {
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
});

/*
 * popup directive
 * url : 이동할 url
 * dimensions : 팝업 속성값
 * callback : 콜백 함수 
 */
report_dashboard_controller.directive("popup", function($window){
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