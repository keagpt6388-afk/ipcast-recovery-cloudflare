































































































<!DOCTYPE html>
<html lang="ko" ng-controller="TopController" ng-cloak>
<head>




































































































	
	
	
	
		
	


<link rel="canonical" href="/search/searchResult.hs?q=5G">


<meta http-equiv="Content-type" content="text/html;charset=utf-8">
<meta http-equiv="Content-Style-Type" content="text/css;">
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=1.0,user-scalable=no">
<meta name="theme-color" content="#1652f0">
<meta name="robots" content="index,follow">
<meta name="googlebot" content="index,follow,snippet,archive">
<meta name="naver-site-verification" content="">


<link rel="shortcut icon" href="/web/img/common/favicon.ico">


<link type="text/css" rel="stylesheet" href="/web/css/common/reset.css">
<link type="text/css" rel="stylesheet" href="/web/css/common/notosanskr.css">
<link type="text/css" rel="stylesheet" href="/web/css/common/common.css">
<link type="text/css" rel="stylesheet" href="/web/css/common/alert.css">


<link rel="stylesheet" href="/web/thirdparty/fontawesome-free-5.6.1-web/css/all.css">


<script src="/web/js/module/jquery/jquery-3.3.1.js"></script> 
<script src="/web/js/module/angularjs/angular-1.7.5.js"></script>
<script src="/web/js/module/angularjs/angular-resource-1.7.5.js"></script>
<script src="/web/js/module/angularjs/angular-route-1.7.5.js"></script>
<script src="/web/js/module/angularjs/angular-sanitize-1.7.5.js"></script>
<script src="/web/js/module/angularjs/angular-cookies-1.7.5.js"></script>
<script src="/web/js/module/angularjs/ng-file-upload.min.js"></script>
<script src="/web/js/module/angularjs/ng-file-upload-shim.min.js"></script>

<script src="/web/js/module/common/common.js"></script>


<script src="/web/js/business/common/common/common-controller.js"></script>
<script src="/web/js/business/common/common/common-service.js"></script>
<script src="/web/js/http/ajax-request.js"></script>
<script src="/web/js/http/file-request.js"></script>


<script src="/web/js/business/common/top/top-controller.js"></script>
<script src="/web/js/business/common/top/top-service.js"></script>

<script type="text/javascript">
// js에서 사용할 CONTEXT 설정
var CONTEXT = {
  HOME : '',
  IMG : '/web/img',
  JS : '/web/js',
  CSS : '/web/css',
  FILE : '/web/file',
  FONT : '',
  THIRDPARTY : '/web/thirdparty',
  JSP : '/WEB-INF/jsp/web',
  TEMPLATE : '/web/template',
  CANONICAL : '/search/searchResult.hs?q=5G',
  LUANHCER_URL: ''
};

// js에서 사용할 SESSION 설정
var SESSION = {
	LOGIN_PUBLIC_SEQ : ''
};
</script>


<meta name="title" content="'5G' 기술분석 - IPCAST 통합검색">
<meta name="subject" content="'5G' 기술분석 - IPCAST 통합검색">
<meta name="author" content="IPCAST">
<meta name="publisher" content="IPCAST">
<meta name="description" lang="ko" content="'5G' 기술분석 - IPCAST 통합검색">
<meta property="og:title" content="">
<meta property="og:description" content="'5G' 기술분석 - IPCAST 통합검색">
<meta property="og:image" content="/web/img/common/m_ogtag_image.png">

<title>'5G' 기술분석 - IPCAST 통합검색</title>


<link type="text/css" rel="stylesheet" href="/web/css/sub/search-result.css">


<script type="text/javascript" src="/web/js/module/angularjs/angular-filter.js"></script>
</head>

<body ng-controller="setCommon">
	
	<input type="hidden" id="local_result_setting_el" jstl-to-object="{&#34;HEADER_LOGOUT&#34;:&#34;로그아웃&#34;,&#34;HEADER_SELECTED_LOCALE&#34;:&#34;선택 국가&#34;,&#34;HEADER_CONTACT_PARTNERSHIP&#34;:&#34;이용문의&#34;,&#34;COMMON_SEARCH_BTN&#34;:&#34;검색하기&#34;,&#34;COMMON_SEARCH_KEYWORD&#34;:&#34;키워드 (카테고리)&#34;,&#34;COMMON_SEARCH_TO&#34;:&#34;까지&#34;,&#34;COMMON_MODIFY_BTN&#34;:&#34;변경하기&#34;,&#34;COMMON_SEARCH_TOTAL_PATENT&#34;:&#34;총 공개 특허수&#34;,&#34;COMMON_SEARCH_INPUT_KEYWORD&#34;:&#34;키워드를 입력해주세요.&#34;,&#34;COMMON_YEAR&#34;:&#34;년&#34;,&#34;COMMON_NO_LIST&#34;:&#34;결과가 없습니다.&#34;,&#34;COMMON_MONTH&#34;:&#34;월&#34;,&#34;HEADER_MY_PORTFOLIO&#34;:&#34;마이 포트폴리오&#34;,&#34;COMMON_SEARCH_INPUT_AGENT&#34;:&#34;대리인을 입력해주세요.&#34;,&#34;HEADER_LOGIN&#34;:&#34;로그인&#34;,&#34;COMMON_LEARN_MORE&#34;:&#34;바로가기&#34;,&#34;REPL_MSG&#34;:&#34;정상&#34;,&#34;HEADER_PROD&#34;:&#34;제품&#34;,&#34;COMMON_CANCEL_BTN&#34;:&#34;취소&#34;,&#34;COMMON_SEARCH_CORP&#34;:&#34;기업&#34;,&#34;COMMON_SEARCH_FROM&#34;:&#34;부터&#34;,&#34;HEADER_SELECT_LANG&#34;:&#34;UI 언어 선택&#34;,&#34;HEADER_FEE&#34;:&#34;요금&#34;,&#34;COMMON_SEARCH_AGENT&#34;:&#34;대리인&#34;,&#34;COMMON_MORE_INFO&#34;:&#34;자세히 보기&#34;,&#34;COMMON_SEARCH_DECREASE_YEAR&#34;:&#34;연 단위 특허 증감율&#34;,&#34;HEADER_SUPPORT&#34;:&#34;고객지원&#34;,&#34;HEADER_SELECTED_LANG&#34;:&#34;선택 UI 언어&#34;,&#34;COMMON_SAVE_BTN&#34;:&#34;확인&#34;,&#34;COMMON_SEARCH_EMERGE_GRADE&#34;:&#34;유망성 등급&#34;,&#34;COMMON_SEARCH_MORE_THAN&#34;:&#34;이상&#34;,&#34;HEADER_MY_ACCOUNT&#34;:&#34;마이페이지&#34;,&#34;COMMON_SEARCH_INCREASE_YEAR&#34;:&#34;연 단위 특허 증가율&#34;,&#34;HEADER_UI_LANG&#34;:&#34;설정&#34;,&#34;HEADER_CONTACT_SALES&#34;:&#34;영업팀 문의&#34;,&#34;HEADER_SELECT_LOCALE&#34;:&#34;국가 선택&#34;,&#34;REPL_CD&#34;:&#34;000000&#34;,&#34;COMMON_SEARCH_INPUT_RESEARCH&#34;:&#34;연구자를 입력해주세요.&#34;,&#34;HEADER_JOIN&#34;:&#34;회원가입&#34;,&#34;COMMON_SEARCH_RESEARCH&#34;:&#34;연구자&#34;,&#34;HEADER_TUTORIAL&#34;:&#34;설명서&#34;,&#34;COMMON_SEARCH_INPUT_CORP&#34;:&#34;기업을 입력해주세요.&#34;,&#34;COMMON_DAY&#34;:&#34;일&#34;,&#34;COMMON_QUICK_SEARCH_PLACEHOLDER&#34;:&#34;Search&#34;,&#34;HEADER_SOLUTION&#34;:&#34;솔루션&#34;}" object-name="locale_result" />
	
	
	<div class="ipoffice-container" ng-controller="SearchController" ng-init="getSearchResult('5G', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '')">
		
		































































































<div class="alert-pop-wrap">
	<i class="fas fa-check-circle"></i>
	<div class="messege">
		<p>{{alert_message}}</p>
	</div>
	<a class="close-btn" alert-close>
		<i class="fas fa-times"></i>
	</a>
</div>

<div class="confirm-pop-wrap" style="display:none;">
	<div class="confirm-pop-area">
		<div class="confirm-pop">
			<div class="content">
				<a class="close-btn" confirm-close>
					<i class="fa fa-times"></i>
				</a>
				<p>{{confirm_message}}</p>
			</div>
			<div class="btn-wrap">
				<a class="normal-btn cancel-btn" confirm-close>취소</a>
				<a class="normal-btn confirm-btn" ng-click="this[confirm_callback]()" confirm-close>확인</a>
			</div>
		</div>
	</div>
</div>
		
	
		
		




































































































<div class="search-layer-wrap" ng-class="{'on' : is_loading}">
	<div class="form-loader">
		<ul class="form-loading">
			<li></li>
			<li></li>
			<li></li>
		</ul>
	</div>
</div>


<div id="header_container" ng-controller="TopController">
	<div class="header">
		<div class="logo-area">
			<h1>
				<a href="/"></a>
				<div class="lang" ng-click="langLayerToggleCheck()">{{selected_locale_text}}</div>
			</h1>
		</div>
		<div class="gnb-area" ng-init="getHeader()">
			<div class="gnb-l">
				<nav>
					<ul>
						<li>
							<a href="#none">제품</a>
							<div class="sub-menu-wrap">
								<div class="sub-menu">
									<div class="depth-01-list">
										<div>
											<h2 class="menu-title">제품</h2>
											<ul ng-repeat="product_menu in product_menu_list">
												<li ng-repeat-start="product in product_menu.SUB_PRODUCT_LIST">
													<a href="#none" ng-mouseover="showSubProductList(product)">{{product.PRO_TITLE}}</a>
												</li>
												<li class="divide" ng-repeat-end ng-if="!$parent.$last && $last"></li>
											</ul>
										</div>
									</div>
									<div class="depth-02-list">
										<div>
											<h2 class="menu-title" ng-bind="current_sub_product_menu.PRO_TITLE"></h2>
											<ul>
												<li ng-repeat="cur_sub_prod in current_sub_product_menu.SUB_PRODUCT_LIST">
													<a href="/product/productDetail.hs?serviceSeq={{cur_sub_prod.SERVICE_SEQ}}&menuItem=INTRO">
														<h3 ng-bind="cur_sub_prod.PRO_TITLE"></h3>
														<p ng-bind="cur_sub_prod.PRO_DESC"></p>
													</a>
												</li>
											</ul>
										</div>
									</div>
								</div>
							</div>
						</li>
						<li>
							<a href="#none">솔루션</a>
							<div class="sub-menu-wrap">
								<div class="sub-menu">
									<div class="depth-01-list">
										<div>
											<h2 class="menu-title">솔루션</h2>
											<ul ng-repeat="solution_menu in solution_menu_list">
												<li ng-repeat-start="solution in solution_menu.SUB_SOLUTION_LIST">
													<a href="#none" ng-mouseover="showSubSolutionList(solution)">{{solution.SOL_TITLE}}</a>
												</li>
												<li class="divide" ng-repeat-end ng-if="!$parent.$last && $last"></li>
											</ul>
										</div>
									</div>
									<div class="depth-02-list">
										<div>
											<h2 class="menu-title" ng-bind="current_sub_solution_menu.SOL_TITLE"></h2>
											<ul>
												<li ng-repeat="cur_sub_sol in current_sub_solution_menu.SUB_SOLUTION_LIST">
													<a href="/solution/solutionDetail.hs?serviceSeq={{cur_sub_sol.SERVICE_SEQ}}&menuItem=INTRO">
														<h3 ng-bind="cur_sub_sol.SOL_TITLE"></h3>
														<p ng-bind="cur_sub_sol.SOL_DESC"></p>
													</a>
												</li>
											</ul>
										</div>
									</div>
								</div>
							</div>
						</li>
						
						
					</ul>
				</nav>
			</div>
			
			<div class="gnb-r ">
				<ul>
					<li>
						<a href="/contact/contact.hs">이용문의</a>
					</li>
					
					
					<li class="lang">
						<a href="#none" ng-click="langLayerToggleCheck()">
							<span class="label">{{selected_locale_text}}</span>
							<span class="txt">{{selected_ui_lang_text}}</span>
							<img src="/web/img/svg/down_ico.svg">
						</a>
					</li>
				</ul>
				<div class="search-box">
					<input type="text" placeholder="Search" readonly="readonly" focusout-search-el="is_show_search_form = false;" search-box>
					<button type="button" class="search-btn">
						<img src="/web/img/svg/search_ico.svg">
					</button>
				</div>
			</div>
		</div>
		<div class="user-tool-area">
			
				
					<a href="/login/loginForm.hs" class="login-btn">로그인</a>
					<a href="/join/joinForm.hs" class="register-btn">회원가입</a>
				
				
			
		</div>
		<div class="m-gnb">
			<button type="button" class="search-btn" ng-click="is_show_search_form = true;" focusout-search-el="is_show_search_form = false;">
				<img src="/web/img/svg/search_w_ico.svg">
			</button>
			<input type="checkbox" id="m_gnb_toggle" style="display: none;">
			<label for="m_gnb_toggle" class="menu-btn">
				<img src="/web/img/svg/menu_ico.svg">
			</label>
			<div class="m-menu-list-wrap">
				<div class="m-menu-list">
					<ul>
						
							
								<li>
									<a href="/login/loginForm.hs">로그인</a>
								</li>
								<li>
									<a href="/join/joinForm.hs">회원가입</a>
								</li>
							
							
						
						<li ng-class="{'select' : is_show_m_prod_menu}" ng-click="is_show_m_prod_menu = !is_show_m_prod_menu">
							<a href="#none">제품<img src="/web/img/common/plus.svg" class="plus-ico"><img src="/web/img/common/minus.svg" class="minus-ico"></a>
							<ul ng-repeat="product_menu in product_menu_list">
								<li ng-class="{'select' : product.IS_M_SELECT == 'Y'}" ng-repeat-start="product in product_menu.SUB_PRODUCT_LIST">
									<a href="#none" ng-click="clickMobileProdMenu($event, $parent.$index, $index)">{{product.PRO_TITLE}}</a>
									<ul>
										<li ng-repeat="sub_prod in product.SUB_PRODUCT_LIST">
											<a href="/product/productDetail.hs??serviceSeq={{sub_prod.SERVICE_SEQ}}&menuItem=INTRO" ng-bind="sub_prod.PRO_TITLE"></a>
										</li>
									</ul>
								</li>
								<li class="divide" ng-repeat-end ng-if="!$parent.$last && $last"></li>
							</ul>
						</li>
						<li ng-class="{'select' : is_show_m_solution_menu}" ng-click="is_show_m_solution_menu = !is_show_m_solution_menu">
							<a href="#none">솔루션<img src="/web/img/common/plus.svg" class="plus-ico"><img src="/web/img/common/minus.svg" class="minus-ico"></a>
							<ul ng-repeat="solution_menu in solution_menu_list">
								<li ng-class="{'select' : solution.IS_M_SELECT == 'Y'}" ng-repeat-start="solution in solution_menu.SUB_SOLUTION_LIST">
									<a href="#none" ng-click="clickMobileSolutionMenu($event, $parent.$index, $index)">{{solution.SOL_TITLE}}</a>
									<ul>
										<li ng-repeat="sub_solution in solution.SUB_SOLUTION_LIST">
											<a href="/solution/solutionDetail.hs?serviceSeq={{sub_solution.SERVICE_SEQ}}&menuItem=INTRO" ng-bind="sub_solution.SOL_TITLE"></a>
										</li>
									</ul>
								</li>
								<li class="divide" ng-repeat-end ng-if="!$parent.$last && $last"></li>
							</ul>
						</li>
						<li>
							<a href="/fee/fee.hs">요금</a>
						</li>
						<li>
							<a href="#none">설명서</a>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
	
	
	<div class="search-layer-wrap" ng-class="{'on' : is_show_search_form}" keyup-detector>
		<div class="search-layer" focusout-search-el="is_show_search_form = false;">
			<input type="checkbox" id="advanced_search_toggle" style="display: none;">
			<div class="search-box-area">
				<input type="text" class="el-quick-search-input" ng-model="$root.header_search_keyword" placeholder="Search" ng-keyup="detectQuickSearchEnterKeyup($event)" maxlength="250">
				<div class="ico" ng-click="clickSearchButton()">
					<img src="/web/img/svg/search_w_ico.svg">
				</div>
			</div>
			<label for="advanced_search_toggle" class="advanced-search-btn"><div class="switch"><div></div></div>Advanced Search</label>
			<div class="advanved-search-area">
				<div class="option-category">
					<div class="properties-wrap">
						
						<div class="search-input-wrap" ng-if="is_show_kw_input">
							<div class="properties">
								<span class="title">키워드 (카테고리)</span>
							</div>
							<div class="properties" ng-repeat="s_obj in search_keyword_list">
								<input type="text" ng-model="s_obj.VALUE" ng-change="makeDynamicSearchForm()" ng-keyup="detectAdvancedSearchEnterKeyup($event)" placeholder="키워드를 입력해주세요." maxlength="250">
								<div class="search-btn-wrap">
									<button type="button" class="search-add-btn" ng-if="search_keyword_list.length > 1" ng-click="removeItemToSearchList($index, search_keyword_list)">
										<img src="/web/img/common/search_del_ico.svg">
									</button>
									<button type="button" class="search-add-btn" ng-if="$last && search_keyword_list.length < 5" ng-click="addItemToSearchList(search_keyword_list)">
										<img src="/web/img/common/search_add_ico.svg">
									</button>
								</div>
							</div>
						</div>
						
						
						<div class="search-input-wrap" ng-if="is_show_corp_input">
							<div class="properties">
								<span class="title">기업</span>
							</div>
							<div class="properties" ng-repeat="s_obj in search_corp_list">
								<input type="text" ng-model="s_obj.VALUE" ng-change="makeDynamicSearchForm()" ng-keyup="detectAdvancedSearchEnterKeyup($event)" placeholder="기업을 입력해주세요." maxlength="250">
								<div class="search-btn-wrap">
									<button type="button" class="search-add-btn" ng-if="search_corp_list.length > 1" ng-click="removeItemToSearchList($index, search_corp_list)">
										<img src="/web/img/common/search_del_ico.svg">
									</button>
									<button type="button" class="search-add-btn" ng-if="$last && search_corp_list.length < 5" ng-click="addItemToSearchList(search_corp_list)">
										<img src="/web/img/common/search_add_ico.svg">
									</button>
								</div>
							</div>
						</div>
						
						
						<div class="search-input-wrap" ng-if="is_show_rsr_input">
							<div class="properties">
								<span class="title">연구자</span>
							</div>
							<div class="properties" ng-repeat="s_obj in search_rsr_list">
								<input type="text" ng-model="s_obj.VALUE" ng-change="makeDynamicSearchForm()" ng-keyup="detectAdvancedSearchEnterKeyup($event)" placeholder="연구자를 입력해주세요." maxlength="250">
								<div class="search-btn-wrap">
									<button type="button" class="search-add-btn" ng-if="search_rsr_list.length > 1" ng-click="removeItemToSearchList($index, search_rsr_list)">
										<img src="/web/img/common/search_del_ico.svg">
									</button>
									<button type="button" class="search-add-btn" ng-if="$last && search_rsr_list.length < 5" ng-click="addItemToSearchList(search_rsr_list)">
										<img src="/web/img/common/search_add_ico.svg">
									</button>
								</div>
							</div>
						</div>
						
						
						<div class="search-input-wrap" ng-if="is_show_agent_input">
							<div class="properties">
								<span class="title">대리인</span>
							</div>
							<div class="properties" ng-repeat="s_obj in search_agent_list">
								<input type="text" ng-model="s_obj.VALUE" ng-change="makeDynamicSearchForm()" ng-keyup="detectAdvancedSearchEnterKeyup($event)" placeholder="대리인을 입력해주세요." maxlength="250">
								<div class="search-btn-wrap">
									<button type="button" class="search-add-btn" ng-if="search_agent_list.length > 1" ng-click="removeItemToSearchList($index, search_agent_list)">
										<img src="/web/img/common/search_del_ico.svg">
									</button>
									<button type="button" class="search-add-btn" ng-if="$last && search_agent_list.length < 5" ng-click="addItemToSearchList(search_agent_list)">
										<img src="/web/img/common/search_add_ico.svg">
									</button>
								</div>
							</div>
						</div>
						
						
						<div class="properties" ng-if="!is_diabled_search_btn && is_show_prospect_grade">
							<span class="title">유망성 등급</span>
							<div class="selectbox">
								<label for="select_type" ng-bind="$root.prospect_grade.LABEL"></label>
								<select id="select_type" ng-model="$root.prospect_grade" ng-options="opt.LABEL for opt in prospect_grade_list"></select>
							</div>
						</div>
						
						
						<!-- <div class="properties">
							<span class="title">카테고리 한정</span>
							<div class="category-select">
								<div class="navi">
									<a href="#none" class="top-btn">Top</a>
									<a href="#none">인공지능(8)</a>&gt;
									<a href="#none">자연 언어 처리(3)</a>
								</div>
								<div class="list">
									<ul>
										<li>
											<input type="checkbox" class="checkbox" id="category_01" checked="checked">
											<label for="category_01" class="checkbox-label"></label>
											<a href="#none">Artificial intelligence (136201/A+/+8)</a>
										</li>
										<li>
											<input type="checkbox" class="checkbox" id="category_02">
											<label for="category_02" class="checkbox-label"></label>
											<a href="#none">Architecture of neural network model	(928/S/+9)</a>
										</li>
										<li>
											<input type="checkbox" class="checkbox" id="category_03">
											<label for="category_03" class="checkbox-label"></label>
											<a href="#none">Network management using artificial intelligence	(94/C0)</a>
										</li>
										<li>
											<input type="checkbox" class="checkbox" id="category_04">
											<label for="category_04" class="checkbox-label"></label>
											<a href="#none">Speech or speaker recognition	(16650/B-/+2)</a>
										</li>
										<li>
											<input type="checkbox" class="checkbox" id="category_05">
											<label for="category_05" class="checkbox-label"></label>
											<a href="#none">Network management using artificial intelligence	(94/C0)</a>
										</li>
										<li>
											<input type="checkbox" class="checkbox" id="category_06">
											<label for="category_06" class="checkbox-label"></label>
											<a href="#none">Speech or speaker recognition	(16650/B-/+2)</a>
										</li>
										<li>
											<input type="checkbox" class="checkbox" id="category_07">
											<label for="category_07" class="checkbox-label"></label>
											<a href="#none">Network management using artificial intelligence	(94/C0)</a>
										</li>
										<li>
											<input type="checkbox" class="checkbox" id="category_08">
											<label for="category_08" class="checkbox-label"></label>
											<a href="#none">Speech or speaker recognition	(16650/B-/+2)</a>
										</li>
										<li>
											<input type="checkbox" class="checkbox" id="category_09">
											<label for="category_09" class="checkbox-label"></label>
											<a href="#none">Network management using artificial intelligence	(94/C0)</a>
										</li>
										<li>
											<input type="checkbox" class="checkbox" id="category_10">
											<label for="category_10" class="checkbox-label"></label>
											<a href="#none">Speech or speaker recognition	(16650/B-/+2)</a>
										</li>
									</ul>
								</div>
								<div class="selected-category">
									<span class="title">선택한 카테고리</span>
									<div class="list">
									<ul>
										<li>
											<input type="checkbox" class="checkbox" id="category_01" checked="checked">
											<label for="category_01" class="checkbox-label"></label>
											<a href="#none">Artificial intelligence (136201/A+/+8)</a>
										</li>
									</ul>
								</div>
								</div>
							</div>
						</div> -->
					</div>
				</div>
				<div class="option-category">
					<div class="properties-wrap">
						
						<div class="properties" ng-if="!is_diabled_search_btn && is_show_tot_pub_pat">
							<span class="title">총 공개 특허수</span>
							<div class="value-range">
								<div class="over">
									<input type="text" ng-model="$root.tot_pub_pat_over" ng-keyup="detectAdvancedSearchEnterKeyup($event)" maxlength="50" integer>
									<span class="unit">이상</span>
								</div>
								<span class="slash">/</span>
								<div class="between">
									<input type="text" ng-model="$root.tot_pub_pat_from" ng-keyup="detectAdvancedSearchEnterKeyup($event)" maxlength="50" integer>
									<span class="unit">부터</span>
									<input type="text" ng-model="$root.tot_pub_pat_to" ng-keyup="detectAdvancedSearchEnterKeyup($event)" maxlength="50" integer>
									<span class="unit">까지</span>
								</div>
							</div>
						</div>
						
						
						<div class="properties" ng-if="!is_diabled_search_btn && is_show_ann_pat_gr">
							<span class="title">연 단위 특허 증가율</span>
							<div class="value-range">
								<div class="over">
									<input type="text" ng-model="$root.ann_pat_gr_over" ng-keyup="detectAdvancedSearchEnterKeyup($event)" maxlength="3" integer>
									<span class="unit">% 이상</span>
								</div>
								<span class="slash">/</span>
								<div class="between">
									<input type="text" ng-model="$root.ann_pat_gr_from" ng-keyup="detectAdvancedSearchEnterKeyup($event)" maxlength="3" integer>
									<span class="unit">% 부터</span>
									<input type="text" ng-model="$root.ann_pat_gr_to" ng-keyup="detectAdvancedSearchEnterKeyup($event)" maxlength="3" integer>
									<span class="unit">% 까지</span>
								</div>
							</div>
						</div>
						
						
						<div class="properties" ng-if="!is_diabled_search_btn && is_show_ann_pat_incr">
							<span class="title">연 단위 특허 증감율</span>
							<div class="value-range">
								<div class="over">
									<input type="text" ng-model="ann_pat_incr_over" ng-keyup="detectAdvancedSearchEnterKeyup($event)" maxlength="3" integer>
									<span class="unit">% 이상</span>
								</div>
								<span class="slash">/</span>
								<div class="between">
									<input type="text" ng-model="ann_pat_incr_from" ng-keyup="detectAdvancedSearchEnterKeyup($event)" maxlength="3" integer>
									<span class="unit">% 부터</span>
									<input type="text" ng-model="ann_pat_incr_to" ng-keyup="detectAdvancedSearchEnterKeyup($event)" maxlength="3" integer>
									<span class="unit">% 까지</span>
								</div>
							</div>
						</div>
					</div>
				</div>
				<button type="button" class="search-btn" ng-class="{'disabled' : is_diabled_search_btn}" ng-click="clickAdvancedSearchButton()">검색하기</button>
			</div>
		</div>
	</div>
	
	<!-- 언어 설정 -->
	<div class="lang-layer-wrap" ng-class="{'on' : is_show_lang_form}">
		<div class="lang-layer" ng-init="getLocaleLang()">
			<div class="header-area">
				<span class="title">설정</span>
				<button type="button" class="pop-close-btn" ng-click="langLayerToggleCheck()">
					<img src="/web/img/common/close.png">
				</button>
			</div>
			<div class="content-area">
				<div class="locale-select-wrap">
					<span class="title">국가 선택</span>
					<ul>
						<li ng-repeat="locale in locale_list">
							<input type="radio" id="{{locale.KEY}}" class="checkbox" name="locale" ng-checked="selected_locale === locale.VALUE" ng-click="checkLocaleLang('LOCALE', locale.VALUE)">
							<label for="{{locale.KEY}}" class="checkbox-label">
								<div class="flag">
									<img ng-src="/web/img/common/flag/{{locale.IMG_NAME}}.png">
								</div>
								<span class="language">{{locale.TEXT}}</span>
							</label>
						</li>
					</ul>
				</div>
				
				
			</div>
			<div class="btn-area">
				<div class="select-option">
					<span class="unit">선택 국가</span>
					<div class="locale">
						<div class="flag">
							<img ng-src="/web/img/common/flag/{{selected_locale_img_name}}.png">
						</div>
						<span class="language">{{selected_locale_text}}</span>
					</div>
					<span class="unit">선택 UI 언어</span>
					<div class="lang">
						<span class="language">{{selected_ui_lang_text}}</span>
					</div>
				</div>
				<div class="btn-wrap">
					<button type="button" class="cancel-btn" ng-click="langLayerToggleCheck()">취소</button>
					<button type="button" class="confirm-btn" ng-click="setLocaleLang()">확인</button>
				</div>
			</div>
		</div>
	</div>
</div>
		
		
		<div id="info_container">
			<div class="search-result-area-wrap">
				<div class="search-result-area">
					<div class="result-type-select">
						<ul class="items">
							<li ng-class="{'select' : active_tab === 'summary'}">
								<a href="javascript:void(0);" ng-click="clickTabBtn('summary')">Summary of Result</a>
							</li>
							
							<li ng-repeat="tab in search_result_tab_list" ng-class="{'select' : active_tab === tab.INPUTITEM_VARSET, 'no-data' : !search_result_box[tab.INPUTITEM_VARSET + '_BOX'] || search_result_box[tab.INPUTITEM_VARSET + '_BOX'].totalCount === 0}">
								<a href="javascript:void(0);" ng-click="clickTabBtn(tab.INPUTITEM_VARSET, !search_result_box[tab.INPUTITEM_VARSET + '_BOX'] || search_result_box[tab.INPUTITEM_VARSET + '_BOX'].totalCount === 0)">{{locale_result['SEARCH_' + tab.TAB_KEY]}}</a>
							</li>
						</ul>
					</div>
					
					
					<div class="info-box-wrap">
						
						
						<div class="container rep-info" ng-show="!is_loading && go_home_search_result_box.GO_HOME_BOX && go_home_search_result_box.GO_HOME_BOX.searchResultList.length > 0 && active_tab === 'summary'">
							<h4 class="info-title">{{locale_result.SEARCH_RESULT_GO_HOME_TITLE}}</h4>
							<div class="info-box" ng-repeat="result in go_home_search_result_box.GO_HOME_BOX.searchResultList" ng-class="{'img-box' : result.DATA_TYPE === 'CRH'}">
								
								<div class="link-wrapper" ng-if="result.LINK_TYPE === 'REPORT_DASHBOARD'">
									
									<a class="go_home_link" href="/report/reportDashboard.hs?{{result.URI_PARAM}}" target="_blank" ng-if="result.DATA_TYPE === 'CRH'">
										<div class="img-area" ng-if="result.CORP_LOGO_BOX && result.CORP_LOGO_BOX.LOGO_YN === 'Y'" >
											<div class="img">
												<div class="thumbnail">
												</div>
											</div>
										</div>
										<div class="txt-area">
											<h5  class="rep-keyword"><span class="label">{{locale_result['SEARCH_RESULT_GO_HOME_TYPE_' + result.DATA_TYPE]}}</span>{{result.DATA}}</h5>
										</div>
									</a>
									
									<a class="go_home_link" href="/report/reportDashboard.hs?{{result.URI_PARAM}}" target="_blank" ng-if="result.DATA_TYPE !== 'CRH'">
										<div class="txt-area">
											<h5  class="rep-keyword"><span class="label">{{locale_result['SEARCH_RESULT_GO_HOME_TYPE_' + result.DATA_TYPE]}}</span>{{result.DATA}}</h5>
										</div>
									</a>
								</div>
								
								
								<div class="link-wrapper" ng-if="result.LINK_TYPE === 'REPORT'">
									<a class="go_home_link" href="/report/reportResult.hs?{{result.URI_PARAM}}" target="_blank" >
										<div class="txt-area">
											<h5  class="rep-keyword"><span class="label">{{locale_result['SEARCH_RESULT_GO_HOME_TYPE_' + result.DATA_TYPE]}}</span>{{result.DATA}}</h5>
										</div>
									</a>
								</div>
							</div>
						</div>
					
						
						<div class="container no-data" ng-if="is_loading">Loading...</div>
					
						
						<div class="container no-data" ng-if="!is_loading && (!search_result_box || search_result_box_size === 0)"></div>
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box.KW_BOX && search_result_box.KW_BOX.totalCount !== 0 && (active_tab === 'KW' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box.KW_BOX.totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:;" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'KW_TAB'" varset="KW" ng-class="setDefaultOrderClasses(search_result_box.KW_BOX, sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box.KW_BOX)" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="KW" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box.KW_BOX.searchResultList">
								<div class="txt-area">
									<a href="/report/reportDashboard.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.KW[(aBox.dataLang | lowercase)] ? result.KW[(aBox.dataLang | lowercase)] : result.KW['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'KW_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('KW')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box.TECHCATE_BOX && search_result_box.TECHCATE_BOX.totalCount !== 0 && (active_tab === 'TECHCATE' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box.TECHCATE_BOX.totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'TECH_CATE_TAB'" varset="TECHCATE" ng-class="setDefaultOrderClasses(search_result_box.TECHCATE_BOX, sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box.TECHCATE_BOX)" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="TECHCATE" reset-sort-btn></a>
							</div>
							<div class="search-result">
								<div class="result-wrap">
									<ul class="category-list">
										<li ng-repeat="result in search_result_box.TECHCATE_BOX.cateList | groupBy : 'TOP_C_ID' | toArray: true">
											<div class="big-category">
												<a href="/report/reportDashboard.hs?{{result[0].TOP_URI_PARAM}}" target="_blank" target="_blank">
													<img src="/web/img/tech/report_ico.svg">
													<h6>{{result[0].TOP_CATE}}</h6>
												</a>
											</div>
											<div ng-repeat="sub_result in search_result_box.TECHCATE_BOX.cateList | subTechCateFilter : result[0].TOP_C_ID">
												<div class="no-open-depth" ng-if="!sub_result.IS_OPEN">
													<div class="dot-wrap" ng-click="clickDotWrap(sub_result, 'TECHCATE')">
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL === 1}"></span>
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL === 2}"></span>
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL === 3}"></span>
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL >= 4}"></span>
													</div>
													<div class="category" ng-if="sub_result.CATEPID">
														<a href="/report/reportDashboard.hs?{{sub_result.P_URI_PARAM}}" target="_blank">{{sub_result.P_CATE}}</a>
														<span class="label">{{sub_result.P_PAT_NUM_TOT ? (sub_result.P_PAT_NUM_TOT | number) : 0}} / {{sub_result.P_GRADE ? sub_result.P_GRADE : '-'}}</span>
													</div>
													<div class="arrow" ng-if="sub_result.CATEPID">
														<img src="/web/img/svg/right_b_ico.svg">
													</div>
													<div class="category">
														<a href="/report/reportDashboard.hs?{{sub_result.URI_PARAM}}" target="_blank">{{sub_result.CATE}}</a>
														<span class="label">{{sub_result.PAT_NUM_TOT ? (sub_result.PAT_NUM_TOT | number) : 0}} / {{sub_result.GRADE ? sub_result.GRADE : '-'}}</span>
													</div>
												</div>
												<div class="open-depth" ng-if="sub_result.IS_OPEN">
													<div class="category" ng-repeat="open_depth in sub_result.open_depth_list">
														<div class="dot-wrap" ng-click="sub_result.IS_OPEN = false;">
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 1}"></span>
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 2}"></span>
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 3}"></span>
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL >= 4}"></span>
														</div>
														<a href="/report/reportResult.hs?{{open_depth.URI_PARAM}}" target="_blank">{{open_depth.CATE}}</a>
														<span class="label">{{open_depth.PAT_NUM_TOT ? (open_depth.PAT_NUM_TOT | number) : 0}} / {{open_depth.GRADE ? open_depth.GRADE : '-'}}</span>
													</div>
												</div>
											</div>
										</li>
									</ul>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('TECHCATE')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box.PROCATE_BOX && search_result_box.PROCATE_BOX.totalCount !== 0 && (active_tab === 'PROCATE' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box.PROCATE_BOX.totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'PRO_CATE_TAB'" varset="PROCATE" ng-class="setDefaultOrderClasses(search_result_box.PROCATE_BOX, sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box.PROCATE_BOX)" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="PROCATE" reset-sort-btn></a>
							</div>
							<div class="search-result">
								<div class="result-wrap">
									<ul class="category-list">
										<li ng-repeat="result in search_result_box.PROCATE_BOX.cateList | groupBy : 'TOP_C_ID' | toArray: true">
											<div class="big-category">
												<a href="/report/reportDashboard.hs?{{result[0].TOP_URI_PARAM}}" target="_blank" target="_blank">
													<img src="/web/img/tech/report_ico.svg">
													<h6>{{result[0].TOP_CATE}}</h6>
												</a>
											</div>
											<div ng-repeat="sub_result in search_result_box.PROCATE_BOX.cateList | subTechCateFilter : result[0].TOP_C_ID">
												<div class="no-open-depth" ng-if="!sub_result.IS_OPEN">
													<div class="dot-wrap" ng-click="clickDotWrap(sub_result, 'PROCATE')">
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL === 1}"></span>
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL === 2}"></span>
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL === 3}"></span>
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL >= 4}"></span>
													</div>
													<div class="category" ng-if="sub_result.CATEPID">
														<a href="/report/reportDashboard.hs?{{sub_result.P_URI_PARAM}}" target="_blank">{{sub_result.P_CATE}}</a>
														<span class="label">{{sub_result.P_PAT_NUM_TOT ? (sub_result.P_PAT_NUM_TOT | number) : 0}} / {{sub_result.P_GRADE ? sub_result.P_GRADE : '-'}}</span>
													</div>
													<div class="arrow" ng-if="sub_result.CATEPID">
														<img src="/web/img/svg/right_b_ico.svg">
													</div>
													<div class="category">
														<a href="/report/reportDashboard.hs?{{sub_result.URI_PARAM}}" target="_blank">{{sub_result.CATE}}</a>
														<span class="label">{{sub_result.PAT_NUM_TOT ? (sub_result.PAT_NUM_TOT | number) : 0}} / {{sub_result.GRADE ? sub_result.GRADE : '-'}}</span>
													</div>
												</div>
												<div class="open-depth" ng-if="sub_result.IS_OPEN">
													<div class="category" ng-repeat="open_depth in sub_result.open_depth_list">
														<div class="dot-wrap" ng-click="sub_result.IS_OPEN = false;">
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 1}"></span>
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 2}"></span>
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 3}"></span>
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL >= 4}"></span>
														</div>
														<a href="/report/reportResult.hs?{{open_depth.URI_PARAM}}" target="_blank">{{open_depth.CATE}}</a>
														<span class="label">{{open_depth.PAT_NUM_TOT ? (open_depth.PAT_NUM_TOT | number) : 0}} / {{open_depth.GRADE ? open_depth.GRADE : '-'}}</span>
													</div>
												</div>
											</div>
										</li>
									</ul>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('PROCATE')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box.MATCATE_BOX && search_result_box.MATCATE_BOX.totalCount !== 0 && (active_tab === 'MATCATE' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box.MATCATE_BOX.totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'MAT_CATE_TAB'" varset="MATCATE" ng-class="setDefaultOrderClasses(search_result_box.MATCATE_BOX, sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box.MATCATE_BOX)" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="MATCATE" reset-sort-btn></a>
							</div>
							<div class="search-result">
								<div class="result-wrap">
									<ul class="category-list">
										<li ng-repeat="result in search_result_box.MATCATE_BOX.cateList | groupBy : 'TOP_C_ID' | toArray: true">
											<div class="big-category">
												<a href="/report/reportDashboard.hs?{{result[0].TOP_URI_PARAM}}" target="_blank" target="_blank">
													<img src="/web/img/tech/report_ico.svg">
													<h6>{{result[0].TOP_CATE}}</h6>
												</a>
											</div>
											<div ng-repeat="sub_result in search_result_box.MATCATE_BOX.cateList | subTechCateFilter : result[0].TOP_C_ID">
												<div class="no-open-depth" ng-if="!sub_result.IS_OPEN">
													<div class="dot-wrap" ng-click="clickDotWrap(sub_result, 'MATCATE')">
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL === 1}"></span>
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL === 2}"></span>
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL === 3}"></span>
														<span class="dot" ng-class="{'on' : sub_result.ORD_LEVEL >= 4}"></span>
													</div>
													<div class="category" ng-if="sub_result.CATEPID">
														<a href="/report/reportDashboard.hs?{{sub_result.P_URI_PARAM}}" target="_blank">{{sub_result.P_CATE}}</a>
														<span class="label">{{sub_result.P_PAT_NUM_TOT ? (sub_result.P_PAT_NUM_TOT | number) : 0}} / {{sub_result.P_GRADE ? sub_result.P_GRADE : '-'}}</span>
													</div>
													<div class="arrow" ng-if="sub_result.CATEPID">
														<img src="/web/img/svg/right_b_ico.svg">
													</div>
													<div class="category">
														<a href="/report/reportDashboard.hs?{{sub_result.URI_PARAM}}" target="_blank">{{sub_result.CATE}}</a>
														<span class="label">{{sub_result.PAT_NUM_TOT ? (sub_result.PAT_NUM_TOT | number) : 0}} / {{sub_result.GRADE ? sub_result.GRADE : '-'}}</span>
													</div>
												</div>
												<div class="open-depth" ng-if="sub_result.IS_OPEN">
													<div class="category" ng-repeat="open_depth in sub_result.open_depth_list">
														<div class="dot-wrap" ng-click="sub_result.IS_OPEN = false;">
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 1}"></span>
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 2}"></span>
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 3}"></span>
															<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL >= 4}"></span>
														</div>
														<a href="/report/reportResult.hs?{{open_depth.URI_PARAM}}" target="_blank">{{open_depth.CATE}}</a>
														<span class="label">{{open_depth.PAT_NUM_TOT ? (open_depth.PAT_NUM_TOT | number) : 0}} / {{open_depth.GRADE ? open_depth.GRADE : '-'}}</span>
													</div>
												</div>
											</div>
										</li>
									</ul>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('MATCATE')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box.CRH_BOX && search_result_box.CRH_BOX.totalCount !== 0 && (active_tab === 'CRH' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box.CRH_BOX.totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'CORP_TAB'" varset="CRH" ng-class="setDefaultOrderClasses(search_result_box.CRH_BOX, sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box.CRH_BOX)" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="CRH" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box.CRH_BOX.searchResultList" ng-class="{'img-box' : result.CORP_LOGO_BOX}">
								<div class="img-area" ng-if="result.CORP_LOGO_BOX">
									<div class="img">
										<div class="thumbnail">
										</div>
									</div>
								</div>
								<div class="txt-area">
									<a href="/report/reportDashboard.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.CRH[(aBox.dataLang | lowercase)] ? result.CRH[(aBox.dataLang | lowercase)] : result.CRH['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'CORP_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('CRH')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box['CRH-KW_BOX'] && search_result_box['CRH-KW_BOX'].totalCount !== 0 && (active_tab === 'CRH-KW' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box['CRH-KW_BOX'].totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'CORP_KW_TAB'" varset="CRH-KW" ng-class="setDefaultOrderClasses(search_result_box['CRH-KW_BOX'], sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box['CRH-KW_BOX'])" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="CRH-KW" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box['CRH-KW_BOX'].searchResultList" ng-class="{'img-box' : result.CORP_LOGO_BOX}">
								<div class="img-area" ng-if="result.CORP_LOGO_BOX">
									<div class="img">
										<div class="thumbnail">
										</div>
									</div>
								</div>
								<div class="txt-area">
									<a href="/report/reportResult.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.CRH[(aBox.dataLang | lowercase)] ? result.CRH[(aBox.dataLang | lowercase)] : result.CRH['en']}} : {{result.KW[(aBox.dataLang | lowercase)] ? result.KW[(aBox.dataLang | lowercase)] : result.KW['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'CORP_KW_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('CRH-KW')"> &gt;</a>
							</div>
						</div>
						
					
						
						
						<div class="container category" ng-show="!is_loading && search_result_box['CRH-TECHCATE_BOX'] && search_result_box['CRH-TECHCATE_BOX'].totalCount !== 0 && (active_tab === 'CRH-TECHCATE' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box['CRH-TECHCATE_BOX'].totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'CORP_TECH_TAB'" varset="CRH-TECHCATE" ng-class="setDefaultOrderClasses(search_result_box['CRH-TECHCATE_BOX'], sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box['CRH-TECHCATE_BOX'])" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="CRH-TECHCATE" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box['CRH-TECHCATE_BOX'].searchResultList" ng-class="{'img-box' : result.CORP_LOGO_BOX}">
								<div class="img-area" ng-if="result.CORP_LOGO_BOX">
									<div class="img">
										<div class="thumbnail">
										</div>
									</div>
								</div>
								<div class="txt-area">
									<a href="/report/reportResult.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.CRH[(aBox.dataLang | lowercase)] ? result.CRH[(aBox.dataLang | lowercase)] : result.CRH['en']}} : {{result.TECHCATE[(aBox.dataLang | lowercase)] ? result.TECHCATE[(aBox.dataLang | lowercase)] : result.TECHCATE['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'CORP_TECH_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('CRH-TECHCATE')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box.INV_BOX && search_result_box.INV_BOX.totalCount !== 0 && (active_tab === 'INV' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box.INV_BOX.totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'RSR_TAB'" varset="INV" ng-class="setDefaultOrderClasses(search_result_box.INV_BOX, sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box.INV_BOX)" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="INV" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box.INV_BOX.searchResultList">
								<div class="txt-area">
									<a href="/report/reportDashboard.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.INV_NAME[(aBox.dataLang | lowercase)] ? result.INV_NAME[(aBox.dataLang | lowercase)] : result.INV_NAME['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'RSR_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('INV')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box['INV-KW_BOX'] && search_result_box['INV-KW_BOX'].totalCount !== 0 && (active_tab === 'INV-KW' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box['INV-KW_BOX'].totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'RSR_KW_TAB'" varset="INV-KW" ng-class="setDefaultOrderClasses(search_result_box['INV-KW_BOX'], sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box['INV-KW_BOX'])" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="INV-KW" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box['INV-KW_BOX'].searchResultList">
								<div class="txt-area">
									<a href="/report/reportResult.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.INV_NAME[(aBox.dataLang | lowercase)] ? result.INV_NAME[(aBox.dataLang | lowercase)] : result.INV_NAME['en']}} : {{result.KW[(aBox.dataLang | lowercase)] ? result.KW[(aBox.dataLang | lowercase)] : result.KW['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'RSR_KW_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('INV-KW')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box['INV-TECHCATE_BOX'] && search_result_box['INV-TECHCATE_BOX'].totalCount !== 0 && (active_tab === 'INV-TECHCATE' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box['INV-TECHCATE_BOX'].totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'RSR_TECH_TAB'" varset="INV-TECHCATE" ng-class="setDefaultOrderClasses(search_result_box['INV-TECHCATE_BOX'], sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box['INV-TECHCATE_BOX'])" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="INV-TECHCATE" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box['INV-TECHCATE_BOX'].searchResultList">
								<div class="txt-area">
									<a href="/report/reportResult.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.INV_NAME[(aBox.dataLang | lowercase)] ? result.INV_NAME[(aBox.dataLang | lowercase)] : result.INV_NAME['en']}} : {{result.TECHCATE[(aBox.dataLang | lowercase)] ? result.TECHCATE[(aBox.dataLang | lowercase)] : result.TECHCATE['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'RSR_TECH_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('INV-TECHCATE')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container category" ng-show="!is_loading && search_result_box['AP-INV_BOX'] && search_result_box['AP-INV_BOX'].totalCount !== 0 && (active_tab === 'AP-INV' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box['AP-INV_BOX'].totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'CORP_RSR_TAB'" varset="AP-INV" ng-class="setDefaultOrderClasses(search_result_box['AP-INV_BOX'], sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box['AP-INV_BOX'])" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="AP-INV" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box['AP-INV_BOX'].searchResultList" ng-class="{'img-box' : result.CORP_LOGO_BOX}">
								<div class="img-area" ng-if="result.CORP_LOGO_BOX">
									<div class="img">
										<div class="thumbnail">
										</div>
									</div>
								</div>
								<div class="txt-area">
									<a href="/report/reportResult.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.CRH[(aBox.dataLang | lowercase)] ? result.CRH[(aBox.dataLang | lowercase)] : result.CRH['en']}} : {{result.INV_NAME[(aBox.dataLang | lowercase)] ? result.INV_NAME[(aBox.dataLang | lowercase)] : result.INV_NAME['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'CORP_RSR_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('AP-INV')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box.AG_BOX && search_result_box.AG_BOX.totalCount !== 0 && (active_tab === 'AG' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box.AG_BOX.totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'AGENT_TAB'" varset="AG" ng-class="setDefaultOrderClasses(search_result_box.AG_BOX, sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box.AG_BOX)" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="AG" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box.AG_BOX.searchResultList">
								<div class="txt-area">
									<a href="/report/reportResult.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.AGENT_NAME[(aBox.dataLang | lowercase)] ? result.AGENT_NAME[(aBox.dataLang | lowercase)] : result.AGENT_NAME['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'AGENT_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('AG')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box['AG-KW_BOX'] && search_result_box['AG-KW_BOX'].totalCount !== 0 && (active_tab === 'AG-KW' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box['AG-KW_BOX'].totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'AGENT_KW_TAB'" varset="AG-KW" ng-class="setDefaultOrderClasses(search_result_box['AG-KW_BOX'], sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box['AG-KW_BOX'])" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="AG-KW" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box['AG-KW_BOX'].searchResultList">
								<div class="txt-area">
									<a href="/report/reportResult.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.AGENT_NAME[(aBox.dataLang | lowercase)] ? result.AGENT_NAME[(aBox.dataLang | lowercase)] : result.AGENT_NAME['en']}} : {{result.KW[(aBox.dataLang | lowercase)] ? result.KW[(aBox.dataLang | lowercase)] : result.KW['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'AGENT_KW_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('AG-KW')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="container keyword" ng-show="!is_loading && search_result_box['AG-TECHCATE_BOX'] && search_result_box['AG-TECHCATE_BOX'].totalCount !== 0 && (active_tab === 'AG-TECHCATE' || active_tab === 'summary')">
							<h4 class="info-title"><span class="label">{{search_result_box['AG-TECHCATE_BOX'].totalCount | number}}</span></h4>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" class="el-sort-list-item" ng-repeat="sort in search_result_setting | selectSortList : 'AGENT_TECH_TAB'" varset="AG-TECHCATE" ng-class="setDefaultOrderClasses(search_result_box['AG-TECHCATE_BOX'], sort.TO_SHOW_VAR)" ng-click="clickSortItem($event, search_result_box['AG-TECHCATE_BOX'])" order-condition="{{sort.TO_SHOW_VAR}}" >{{locale_result['SEARCH_RESULT_' + (sort.TO_SHOW_VAR | uppercase)]}}</a>
								<a href="javascript:void(0);" class="reset" varset="AG-TECHCATE" reset-sort-btn></a>
							</div>
							<div class="info-box" ng-repeat="result in search_result_box['AG-TECHCATE_BOX'].searchResultList">
								<div class="txt-area">
									<a href="/report/reportResult.hs?{{result.URI_PARAM}}" target="_blank" class="title">{{result.AGENT_NAME[(aBox.dataLang | lowercase)] ? result.AGENT_NAME[(aBox.dataLang | lowercase)] : result.AGENT_NAME['en']}} : {{result.TECHCATE[(aBox.dataLang | lowercase)] ? result.TECHCATE[(aBox.dataLang | lowercase)] : result.TECHCATE['en']}}</a>
									<div class="etc-info-list">
										<div class="etc-info" ng-repeat="var in search_result_setting | selectVarList : 'AGENT_TECH_TAB'">
											<span class="unit">{{locale_result['SEARCH_RESULT_' + (var.TO_SHOW_VAR | uppercase)]}}</span>
											{{(isObjectResult(var.TO_SHOW_VAR) ? (result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] ? result[var.TO_SHOW_VAR][(aBox.dataLang | lowercase)] : result[var.TO_SHOW_VAR]['en']) : result[var.TO_SHOW_VAR]) | customNumberFilter}}
										</div>
									</div>
								</div>
							</div>
							<div class="btn-wrap" ng-show="active_tab === 'summary'">
								<a href="javascript:void(0);" class="more-btn" ng-click="clickTabBtn('AG-TECHCATE')"> &gt;</a>
							</div>
						</div>
						
						
						
						<div class="paging-wrap" ng-if="active_tab !== 'summary'">
							<div class="number-limit">
								
								<ul>
									<li ng-class="{'select' : row_size === 10}">
										<a href="javascript:void(0);" ng-click="clickRowSize(10)">10</a>
									</li>
									<li ng-class="{'select' : row_size === 20}">
										<a href="javascript:void(0);" ng-click="clickRowSize(20)">20</a>
									</li>
									<li ng-class="{'select' : row_size === 50}">
										<a href="javascript:void(0);" ng-click="clickRowSize(50)">50</a>
									</li>
									<li ng-class="{'select' : row_size === 100}">
										<a href="javascript:void(0);" ng-click="clickRowSize(100)">100</a>
									</li>
									<li ng-class="{'select' : row_size === 250}">
										<a href="javascript:void(0);" ng-click="clickRowSize(250)">250</a>
									</li>
								</ul>
							</div>
							<div class="paging" paging-html="paging"></div>
						</div>
					</div>
					
				</div>
			</div>
		</div>
		
		
		































































































<div id="footer-wrap">
	<div class="footer">
		<div class="foot-top">
			<div class="menu">
				
				<ul>
					
					<li>
						<a href="/contact/contact.hs">이용문의</a>
					</li>
					<li class="lang">
						<a href="#none" ng-click="langLayerToggleCheck()">
							<span class="label">{{selected_locale_text}}</span>
							<span class="txt">{{selected_ui_lang_text}}</span>
							<img src="/web/img/svg/down_b_ico.svg">
						</a>
					</li>
				</ul>
			</div>
			<div class="sns-link">
				<ul>
					<li>
						<a href="#none" class="twitter"></a>
					</li>
					<li>
						<a href="#none" class="facebook"></a>
					</li>
					<li>
						<a href="#none" class="instagram"></a>
					</li>
					<li>
						<a href="#none" class="youtube"></a>
					</li>
				</ul>
			</div>
		</div>
		<div class="site-map">
			<div class="menu-category">
				<h2 class="depth-01-menu">
					<a href="#none"></a>
				</h2>
				<div ng-repeat="product_menu in product_menu_list">
					<div class="s-category" ng-repeat="product in product_menu.SUB_PRODUCT_LIST">
						<h3>
							<a href="#none" ng-bind="product.PRO_TITLE"></a>
						</h3>
						<ul>
							<li ng-repeat="sub_prod in product.SUB_PRODUCT_LIST">
								<a href="/product/productDetail.hs?serviceSeq={{sub_prod.SERVICE_SEQ}}&menuItem=INTRO" ng-bind="sub_prod.PRO_TITLE"></a>
							</li>
						</ul>
					</div>
				</div>
			</div>
			<div class="menu-category solution">
				<h2 class="depth-01-menu">
					<a href="#none"></a>
				</h2>
				<div ng-repeat="solution_menu in solution_menu_list">
					<div class="s-category" ng-repeat="solution in solution_menu.SUB_SOLUTION_LIST">
						<h3>
							<a href="#none" ng-bind="solution.SOL_TITLE"></a>
						</h3>
						<ul>
							<li ng-repeat="sub_solution in solution.SUB_SOLUTION_LIST">
								<a href="/solution/solutionDetail.hs?serviceSeq={{sub_solution.SERVICE_SEQ}}&menuItem=INTRO" ng-bind="sub_solution.SOL_TITLE"></a>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
		<div class="copyright">&copy; Copyright 2020 IPCAST.  All Rights Reserved.</div>
	</div>
</div>

<script type="text/javascript">
$(document).ready(function() {
	
});
</script>
		
	</div>
</body>


<script src="/web/js/business/search/search-controller.js"></script>
<script src="/web/js/business/search/search-service.js"></script>


<script type="text/javascript">
$(document).ready(function() {
	// angularJS 수동 bootstrap
	angular.bootstrap($('html').eq(0), ['ngMO']);
});
</script>

</html>