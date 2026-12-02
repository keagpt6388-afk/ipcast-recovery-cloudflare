































































































<!DOCTYPE html>
<html lang="ko" ng-controller="TopController" ng-cloak>
<head>




































































































	
	
		
	
	
	


<link rel="canonical" href="/contact/contact.hs">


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
  CANONICAL : '/contact/contact.hs',
  LUANHCER_URL: ''
};

// js에서 사용할 SESSION 설정
var SESSION = {
	LOGIN_PUBLIC_SEQ : ''
};
</script>







































































































<meta name="title" content="IPCAST">
<meta name="subject" content="IPCAST">
<meta name="author" content="IPCAST">
<meta name="publisher" content="IPCAST">
<meta name="description" content="IPCAST">
<meta name="keywords" content="IPCAST">
<meta name="reply-to" content="IPCAST">
<meta property="og:title" content="IPCAST">
<meta property="og:description" content="IPCAST">
<meta property="og:site_name" content="IPCAST">
<meta property="og:type" content="website">
<meta property="og:image" content="/web/img/common/m_ogtag_image.png">

<title>IPCAST</title>



<link type="text/css" rel="stylesheet" href="/web/css/sub/contact.css">


<script type="text/javascript" src="/web/js/module/angularjs/ng-file-upload.min.js"></script>
<script type="text/javascript" src="/web/js/module/angularjs/ng-file-upload-shim.min.js"></script>

</head>

<body ng-controller="setCommon"> 
	
	<input type="hidden" id="locale_result_setting_el" jstl-to-object="{&#34;HEADER_LOGOUT&#34;:&#34;로그아웃&#34;,&#34;HEADER_SELECTED_LOCALE&#34;:&#34;선택 국가&#34;,&#34;HEADER_CONTACT_PARTNERSHIP&#34;:&#34;이용문의&#34;,&#34;COMMON_SEARCH_BTN&#34;:&#34;검색하기&#34;,&#34;COMMON_SEARCH_KEYWORD&#34;:&#34;키워드 (카테고리)&#34;,&#34;COMMON_SEARCH_TO&#34;:&#34;까지&#34;,&#34;COMMON_MODIFY_BTN&#34;:&#34;변경하기&#34;,&#34;COMMON_SEARCH_TOTAL_PATENT&#34;:&#34;총 공개 특허수&#34;,&#34;COMMON_SEARCH_INPUT_KEYWORD&#34;:&#34;키워드를 입력해주세요.&#34;,&#34;COMMON_YEAR&#34;:&#34;년&#34;,&#34;COMMON_NO_LIST&#34;:&#34;결과가 없습니다.&#34;,&#34;COMMON_MONTH&#34;:&#34;월&#34;,&#34;HEADER_MY_PORTFOLIO&#34;:&#34;마이 포트폴리오&#34;,&#34;COMMON_SEARCH_INPUT_AGENT&#34;:&#34;대리인을 입력해주세요.&#34;,&#34;HEADER_LOGIN&#34;:&#34;로그인&#34;,&#34;COMMON_LEARN_MORE&#34;:&#34;바로가기&#34;,&#34;REPL_MSG&#34;:&#34;정상&#34;,&#34;HEADER_PROD&#34;:&#34;제품&#34;,&#34;COMMON_CANCEL_BTN&#34;:&#34;취소&#34;,&#34;COMMON_SEARCH_CORP&#34;:&#34;기업&#34;,&#34;COMMON_SEARCH_FROM&#34;:&#34;부터&#34;,&#34;HEADER_SELECT_LANG&#34;:&#34;UI 언어 선택&#34;,&#34;HEADER_FEE&#34;:&#34;요금&#34;,&#34;COMMON_SEARCH_AGENT&#34;:&#34;대리인&#34;,&#34;COMMON_MORE_INFO&#34;:&#34;자세히 보기&#34;,&#34;COMMON_SEARCH_DECREASE_YEAR&#34;:&#34;연 단위 특허 증감율&#34;,&#34;HEADER_SUPPORT&#34;:&#34;고객지원&#34;,&#34;HEADER_SELECTED_LANG&#34;:&#34;선택 UI 언어&#34;,&#34;COMMON_SAVE_BTN&#34;:&#34;확인&#34;,&#34;COMMON_SEARCH_EMERGE_GRADE&#34;:&#34;유망성 등급&#34;,&#34;COMMON_SEARCH_MORE_THAN&#34;:&#34;이상&#34;,&#34;HEADER_MY_ACCOUNT&#34;:&#34;마이페이지&#34;,&#34;COMMON_SEARCH_INCREASE_YEAR&#34;:&#34;연 단위 특허 증가율&#34;,&#34;HEADER_UI_LANG&#34;:&#34;설정&#34;,&#34;HEADER_CONTACT_SALES&#34;:&#34;영업팀 문의&#34;,&#34;HEADER_SELECT_LOCALE&#34;:&#34;국가 선택&#34;,&#34;REPL_CD&#34;:&#34;000000&#34;,&#34;COMMON_SEARCH_INPUT_RESEARCH&#34;:&#34;연구자를 입력해주세요.&#34;,&#34;HEADER_JOIN&#34;:&#34;회원가입&#34;,&#34;COMMON_SEARCH_RESEARCH&#34;:&#34;연구자&#34;,&#34;HEADER_TUTORIAL&#34;:&#34;설명서&#34;,&#34;COMMON_SEARCH_INPUT_CORP&#34;:&#34;기업을 입력해주세요.&#34;,&#34;COMMON_DAY&#34;:&#34;일&#34;,&#34;COMMON_QUICK_SEARCH_PLACEHOLDER&#34;:&#34;Search&#34;,&#34;HEADER_SOLUTION&#34;:&#34;솔루션&#34;}" object-name="locale_result" />
	<input type="hidden" id="aBox_setting_el" jstl-to-object="{&#34;dataLang&#34;:&#34;EN&#34;,&#34;remoteMethod&#34;:&#34;GET&#34;,&#34;canonical&#34;:&#34;/contact/contact.hs&#34;,&#34;remoteContextPath&#34;:&#34;&#34;,&#34;uiLang&#34;:&#34;KO&#34;,&#34;pageType&#34;:[&#34;COMMON&#34;,&#34;HEADER&#34;,&#34;FOOTER&#34;,&#34;CONTACT&#34;],&#34;remoteURI&#34;:&#34;/contact/contact.hs&#34;,&#34;remoteDomain&#34;:&#34;&#34;,&#34;currentDt&#34;:&#34;19700101000000&#34;,&#34;uiLocale&#34;:&#34;US&#34;}" object-name="aBox" />

	<div class="ipoffice-container" ng-controller="ContactController">
		
		































































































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
		
		
		<div id="info_container" ng-init="setContactPage()">
			<div class="contact-banner-wrap">
				<div class="contact-banner">
					<h3>{{locale_result.CONTACT_INQUIRY_TXT}}</h3>
					<p>{{locale_result.CONTACT_SUBJECT_1}}</p>
					<p>{{locale_result.CONTACT_SUBJECT_2}}</p>
					<p>{{locale_result.CONTACT_SUBJECT_3}}</p>
				</div>
				<div class="img-area">
					<img src="/web/img/contact/contact_bg.svg">
				</div>
			</div>
			<div class="input-layer-wrap">
				<form id="inquiry_form" name="inquiryForm">
					<div class="input-layer">
						<div class="subject">
							<span class="title">{{locale_result.CONTACT_INQUIRY_TYPE_TXT}}</span>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_INQUIRY_TYPE_TXT}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<div class="select-box">
										<select title="{{locale_result.CONTACT_INQUIRY_TYPE_TXT}}" ng-model="inquiry_type" ng-options ="type.VALUE as type.NAME for type in inquiry_type_list" ng-change="changeInquiryType(inquiry_type)"></select>
									</div>
								</div>
							</div>
						</div>
						
						<div class="subject select01" ng-show=" select_obj.VALUE=== undefiend || select_obj.VALUE==='SERVICE'">
							<span class="title">1. {{locale_result.CONTACT_INQUIRY_CONTENT}}</span>
							<div class="textbox top">
								<p>{{locale_result.CONTACT_SERVICE_INQUIRY_CONTENT_TEXTBOX_1}}</p>
								<p>{{locale_result.CONTACT_SERVICE_INQUIRY_CONTENT_TEXTBOX_2}}</p>
								<p>{{locale_result.CONTACT_SERVICE_INQUIRY_CONTENT_TEXTBOX_3}}</p>
								<p>{{locale_result.CONTACT_SERVICE_INQUIRY_CONTENT_TEXTBOX_4}}</p>
							</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_INQUIRY_TITLE}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<input type="text" ng-model="service_inquiry_title" placeholder="{{locale_result.CONTACT_INQUIRY_TITLE_PLACEHOLDER}}" maxlength="100">
								</div>
							</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_CONTENT}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<textarea ng-model="service_inquiry_content" placeholder="{{locale_result.CONTACT_SERVICE_INQUIRY_CONTENT_PLACEHOLDER}} " maxlength="3000"></textarea>
								</div>
							</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_PROPOSAL_ATTACH}}<span class="imp">({{locale_result.CONTACT_SELECT}})</span></div>
								<div class="cont">
									<div class="file-input">
										<input type="file" ng-model="inquiry_file" on-file-change="changeAttachFileInfo">
										<label class="label" ng-model="inquiry_file_label">{{locale_result.CONTACT_PROPOSAL_ATTACH_LABEL}}</label>
									</div>
									<span class="notice-messege">{{locale_result.CONTACT_PROPOSAL_ATTACH_ALERT}}</span>
								</div>
							</div>
						</div>
						
						<div class="subject select02" ng-show="select_obj.VALUE==='SUBSCRIBE'">
							<span class="title">1. {{locale_result.CONTACT_INQUIRY_CONTENT}}</span>
							<div class="textbox top">
								{{locale_result.CONTACT_SUBSCRIBE_INQUIRY_CONTENT_TEXTBOX_1}}<br>
								{{locale_result.CONTACT_SUBSCRIBE_INQUIRY_CONTENT_TEXTBOX_2}}<br>
								<b>{{locale_result.CONTACT_SUBSCRIBE_INQUIRY_CONTENT_TEXTBOX_3}}</b>
							</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_INQUIRY_TITLE}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<input type="text" ng-model="subscribe_inquiry_title" placeholder="{{locale_result.CONTACT_INQUIRY_TITLE_PLACEHOLDER}}" maxlength="100">
								</div>
							</div>
							<div class="row clearfix" ng-repeat="url in inquiry_url_list track by $index">
								<div class="head">{{locale_result.CONTACT_INQUIRY_URL}}{{$index+1}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont plus-input-area">
									<div class="input-row">
										<input type="text" ng-model="url.TXT" placeholder="{{locale_result.CONTACT_INQUIRY_URL_PLACEHOLDER}}" maxlength="255">
										<button type="button" class="minus-btn" ng-if="$first && $last" ng-click="textClear()">
											<img src="/web/img/common/minus.svg">
										</button>
										<button type="button" class="minus-btn" ng-if="$first && !$last" ng-click="minusUrl($index)">
											<img src="/web/img/common/minus.svg">
										</button>
										<button type="button" class="minus-btn" ng-if=" $index >= 1 " ng-click="minusUrl($index)">
											<img src="/web/img/common/minus.svg">
										</button>
										<button type="button" class="plus-btn"  ng-if="$last && $index < 4 " ng-click="plusUrl()">
											<img src="/web/img/common/plus.svg">
										</button>
									</div>
								</div>
							</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_CONTENT}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<textarea ng-model="subscribe_inquiry_content" placeholder="{{locale_result.CONTACT_SUBSCRIBE_INQUIRY_CONTENT_PLACEHOLDER}}" maxlength="3000"></textarea>
								</div>
							</div>
						</div>
						
						<div class="subject select03" ng-show="select_obj.VALUE==='NORMAL'">
							<span class="title">1. {{locale_result.CONTACT_INQUIRY_CONTENT}}</span>
							<div class="textbox top">{{locale_result.CONTACT_NORMAL_INQUIRY_CONTENT_TEXTBOX}}</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_INQUIRY_TITLE}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<input type="text" ng-model="normal_inquiry_title" placeholder="{{locale_result.CONTACT_INQUIRY_TITLE_PLACEHOLDER}} " maxlength="100">
								</div>
							</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_CONTENT}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<textarea ng-model="normal_inquiry_content" placeholder="{{locale_result.CONTACT_NORMAL_INQUIRY_CONTENT_PLACEHOLDER}}" maxlength="3000"></textarea>
								</div>
							</div>
						</div>
						
						<div class="subject">
							<span class="title">2. {{locale_result.CONTACT_ORG_INFORMATION}}</span>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_ORG_TYPE_TXT}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<div class="select-box">
										<select ng-model="org_type" title="업체 유형" ng-options = "type.VALUE as type.NAME for type in org_type_list"></select>
									</div>
									<span class="notice-messege">{{locale_result.CONTACT_ORG_INFORMATION_ALERT}}</span>
								</div>
							</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_ORG_NAME}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<input type="text" title="회사(기관명)" ng-model="org_name" placeholder="{{locale_result.CONTACT_ORG_NAME_PLACEHOLDER}}" maxlength="200">
								</div>
							</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_MNG_NAME}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont"> 
									<input type="text" title="담당자명" ng-model="mng_name" placeholder="{{locale_result.CONTACT_MNG_NAME_PLACEHOLDER}}" maxlength="50">
								</div>
							</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_MNG_PHONE_NO}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<input type="text" title="전화번호" ng-model="mng_phone_no" ng-pattern="/^[0-9]*$/" placeholder="{{locale_result.CONTACT_MNG_PHONE_NO_PLACEHOLDER}}" maxlength="30">
								</div>
							</div>
							<div class="row clearfix">
								<div class="head">{{locale_result.CONTACT_MNG_EMAIL}}<span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></div>
								<div class="cont">
									<input type="text" title="메일주소" ng-model="mng_email" ng-pattern="/(\w+\.)*\w+\@(\w+\.)+\w+/" placeholder="{{locale_result.CONTACT_MNG_EMAIL_PLACEHOLDER}}" maxlength="50">
								</div>
							</div>
						</div>
						<div class="subject">
							<span class="title">3. {{locale_result.CONTACT_INFORMATION_USE_NOTICE}}</span>
							<div class="agreement">
								<div class="textbox">
									<b>{{locale_result.CONTACT_INFORMATION_USE_NOTICE_TEXT_1_1}}</b><br>
									{{locale_result.CONTACT_INFORMATION_USE_NOTICE_TEXT_1_2}}<br>
									{{locale_result.CONTACT_INFORMATION_USE_NOTICE_TEXT_1_3}}<br>
									<p class="underline">
										{{locale_result.CONTACT_INFORMATION_USE_NOTICE_TEXT_1_4}}
									</p>
									{{locale_result.CONTACT_INFORMATION_USE_NOTICE_TEXT_1_5}}
								</div>
								<div class="check">
									<input type="checkbox" id="agreement_01" ng-model="agreement01">
									<label for="agreement_01">{{locale_result.CONTACT_INFORMATION_USE_AREEMENT}} <span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></label>
								</div>
							</div>
							<div class="agreement">
								<div class="textbox">
									<b>{{locale_result.CONTACT_INFORMATION_USE_NOTICE_TEXT_2_1}}</b><br>
									<b>{{locale_result.CONTACT_INFORMATION_USE_NOTICE_TEXT_2_2}}</b><br><br>
									{{locale_result.CONTACT_INFORMATION_USE_NOTICE_TEXT_2_3}}<br>
									{{locale_result.CONTACT_INFORMATION_USE_NOTICE_TEXT_2_4}}
								</div>
								<div class="check">
									<input type="checkbox" id="agreement_02" ng-model="agreement02">
									<label for="agreement_02">{{locale_result.CONTACT_INFORMATION_USE_AREEMENT}} <span class="imp">({{locale_result.CONTACT_ESSENTIAL}})</span></label>
								</div>
							</div>
						</div>
						
						<button type="submit" class="submit-btn" ng-click="verification()">{{locale_result.CONTACT_DO_INQUIRY}}</button>
					</div>
				</form>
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


<script src="/web/js/business/contact/contact-controller.js"></script>
<script src="/web/js/business/contact/contact-service.js"></script>


<script type="text/javascript">
$(document).ready(function() {
	// angularJS 수동 bootstrap
	angular.bootstrap($('html').eq(0), ['ngMO']);
});
</script>

</html>