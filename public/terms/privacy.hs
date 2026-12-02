






























































































<!doctype html>
<html lang="ko" ng-controller="TopController" ng-cloak>
<head>




































































































	
	
		
	
	
	


<link rel="canonical" href="/terms/privacy.hs">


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
  CANONICAL : '/terms/privacy.hs',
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


<link type="text/css" rel="stylesheet" href="/web/css/terms/terms.css">
</head>
<body ng-controller="setCommon">
	<div class="ipoffice-container" ng-controller="TermsController">
		
		































































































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
							<a href="#none"></a>
							<div class="sub-menu-wrap">
								<div class="sub-menu">
									<div class="depth-01-list">
										<div>
											<h2 class="menu-title"></h2>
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
							<a href="#none"></a>
							<div class="sub-menu-wrap">
								<div class="sub-menu">
									<div class="depth-01-list">
										<div>
											<h2 class="menu-title"></h2>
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
						<a href="/contact/contact.hs"></a>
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
			
				
					<a href="/login/loginForm.hs" class="login-btn"></a>
					<a href="/join/joinForm.hs" class="register-btn"></a>
				
				
			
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
									<a href="/login/loginForm.hs"></a>
								</li>
								<li>
									<a href="/join/joinForm.hs"></a>
								</li>
							
							
						
						<li ng-class="{'select' : is_show_m_prod_menu}" ng-click="is_show_m_prod_menu = !is_show_m_prod_menu">
							<a href="#none"><img src="/web/img/common/plus.svg" class="plus-ico"><img src="/web/img/common/minus.svg" class="minus-ico"></a>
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
							<a href="#none"><img src="/web/img/common/plus.svg" class="plus-ico"><img src="/web/img/common/minus.svg" class="minus-ico"></a>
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
							<a href="/fee/fee.hs"></a>
						</li>
						<li>
							<a href="#none"></a>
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
				<span class="title"></span>
				<button type="button" class="pop-close-btn" ng-click="langLayerToggleCheck()">
					<img src="/web/img/common/close.png">
				</button>
			</div>
			<div class="content-area">
				<div class="locale-select-wrap">
					<span class="title"></span>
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
					<span class="unit"></span>
					<div class="locale">
						<div class="flag">
							<img ng-src="/web/img/common/flag/{{selected_locale_img_name}}.png">
						</div>
						<span class="language">{{selected_locale_text}}</span>
					</div>
					<span class="unit"></span>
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
			<div class="terms-area-wrap">
				<div class="terms-area">
					<div class="type-select">
						<a href="/terms/terms.hs">이용약관</a> <a href="/terms/privacy.hs" class="select">개인정보처리방침</a>
					</div>
					<div class="content-area">1. 개인정보처리방침이란?
광개토연구소(이하"회사")는 이용자의 ‘동의를 기반으로 개인정보를 수집·이용 및 제공’하고 있으며, ‘이용자의 권리 (개인정보 자기결정권)를 적극적으로 보장’합니다.

회사는 정보통신서비스제공자가 준수하여야 하는 대한민국의 관계 법령 및 개인정보보호 규정, 가이드라인을 준수하고 있습니다.

“개인정보 처리방침”이란 이용자의 소중한 개인정보를 보호함으로써 이용자가 안심하고 서비스를 이용할 수 있도록 회사가 준수해야 할 지침을 의미합니다.

본 개인정보 처리방침은 IPCAST 서비스(이하 'IPCAST' 또는 '서비스'라 함)에 적용됩니다.

2. 개인정보 수집
서비스 제공을 위한 필요 최소한의 개인정보를 수집하고 있습니다.
회원 가입 시 또는 서비스 이용 과정에서 홈페이지를 통해 아래와 같은 서비스 제공을 위해 필요한 최소한의 개인정보를 수집하고 있습니다.

[회원가입]
필수
아이디(이메일형식), 비밀번호, 이름, 휴대폰번호, 회원의 소속 정보
[고객센터]
필수
전화번호, 이메일

필수정보란? : 해당 서비스의 본질적 기능을 수행하기 위한 정보
선택정보란? : 보다 특화된 서비스를 제공하기 위해 추가 수집하는 정보 (선택 정보를 입력하지 않은 경우에도 서비스 이용 제한은 없습니다.)
개인정보를 수집하는 방법은 다음과 같습니다.
개인정보를 수집하는 경우에는 반드시 사전에 이용자에게 해당 사실을 알리고 동의를 구하고 있으며, 아래와 같은 방법을 통해 개인정보를 수집합니다.

- 회원가입 및 서비스 이용 과정에서 이용자가 개인정보 수집에 대해 동의를 하고 직접 정보를 입력하는 경우
- 제휴 서비스 또는 단체 등으로부터 개인정보를 제공받은 경우
- 고객센터를 통한 상담 과정에서 웹페이지, 메일, 팩스, 전화 등
- 온·오프라인에서 진행되는 이벤트/행사 등 참여
서비스 이용 과정에서 이용자로부터 수집하는 개인정보는 아래와 같습니다.
PC웹, 모바일 웹 이용 과정에서 단말기정보(OS, 화면사이즈, 디바이스 아이디), IP주소, 쿠키, 방문일시, 부정이용기록, 서비스 이용 기록 등의 정보가 자동으로 생성되어 수집될 수 있습니다.

3. 개인정보 이용
회원관리, 서비스 제공·개선, 신규 서비스 개발 등을 위해 이용합니다.
회원 가입 시 또는 서비스 이용 과정에서 홈페이지를 통해 아래와 같이 서비스 제공을 위해 필요한 최소한의 개인정보를 수집하고 있습니다.

- 회원 식별/가입의사 확인, 본인/연령 확인, 부정이용 방지
- 인구통계학적 특성에 따른 분석 및 서비스 제공
- 신규 서비스 개발, 다양한 서비스 제공, 문의사항 또는 불만처리, 공지사항 전달
- 유료서비스 이용 시 컨텐츠 등의 전송이나 배송·요금 정산
- 서비스의 원활한 운영에 지장을 주는 행위(계정 도용 및 부정 이용 행위 등 포함)에 대한 방지 및 제재
- 이벤트/행사 참여 확인, 마케팅 및 광고 등에 활용
- 서비스 이용 기록, 접속 빈도 및 서비스 이용에 대한 통계, 프라이버시 보호 측면의 서비스 환경 구축, 맞춤형 서비스 제공, 서비스 개선에 활용
4. 개인정보 제공
IPCAST은 이용자의 별도 동의가 있는 경우나 법령에 규정된 경우를 제외하고는 이용자의 개인정보를 제3자에게 제공하지 않습니다.
제3자와의 서비스 연결을 위해 아래와 같이 개인정보를 제공하고 있습니다.
IPCAST은 이용자의 사전 동의 없이 개인정보를 외부에 제공하지 않습니다.
단, 이용자가 외부 제휴사 등의 서비스를 이용하기 위하여 필요한 범위 내에서 이용자의 동의를 얻은 후에 개인정보를 제3자에게 제공하고 있습니다.

서비스 제공을 위해 아래와 같은 업무를 위탁하고 있습니다.
서비스 제공에 있어 반드시 필요한 업무 중 일부를 외부 업체로 하여금 수행하도록 개인정보를 위탁하고 있습니다. 그리고 위탁 받은 업체가 관계 법령을 위반하지 않도록 관리·감독하고 있습니다.
[결제 대행업체]
- 개인정보를 제공받는 자 : (주)케이지이니시스, ㈜케이지올앳, 유파운드(주)
- 제공받는 자의 개인정보 이용목적 : 결제처리(휴대폰, 무통장 입금, 계좌이체, 신용카드, 지류상품권 및 기타 결제수단, 환불계좌 인증) 및 결제도용 방지
- 제공하는 개인정보 항목 : 성명, 전화번호, 이메일주소, 카드정보
- 제공받는 자의 보유/이용기간 : 회원탈퇴시 혹은 위탁계약 종료시까지

5. 개인정보 파기
개인정보는 수집 및 이용목적이 달성되면 지체없이 파기하며, 절차 및 방법은 다음과 같습니다.
전자적 파일 형태인 경우 복구 및 재생되지 않도록 안전하게 삭제하고, 그 밖에 기록물, 인쇄물, 서면 등의 경우 분쇄하거나 소각하여 파기합니다.

다만, 내부방침에 보관 후 파기하는 정보는 아래와 같습니다.
1) 아래 정보는 탈퇴일부터 최대 1년간 보관 후 파기합니다.
-. 안내메일 발송 및 CS문의 대응을 위해 아이디,핸드폰,이메일 주소를 보관
-. 서비스 부정이용 기록

또한, IPCAST은 ‘개인정보 유효기간제’에 따라 1년간 서비스를 이용하지 않은 회원의 개인정보를 별도로 분리 보관 또는 삭제하고 있으며, 분리 보관된 개인정보는 4년간 보관 후 지체없이 파기합니다.
6. 기타
개인정보보호와 관련해서 궁금하신 사항은?
서비스를 이용하면서 발생하는 모든 개인정보보호 관련 문의, 불만, 조언이나 기타 사항은 개인정보 보호책임자 및 담당부서로 연락해 주시기 바랍니다. IPCAST은 여러분의 목소리에 귀 기울이고 신속하고 충분한 답변을 드릴 수 있도록 최선을 다하겠습니다.

개인정보보호 책임자(CPO, DPO) 및 담당부서
책임자: 강민수
담당부서: 서비스 운영파트
문의: 고객센터[02-861-4624]
또한 개인정보가 침해되어 이에 대한 신고나 상담이 필요하신 경우에는 아래 기관에 문의하셔서 도움을 받으실 수 있습니다.

개인정보침해 신고센터
(국번없이)118 / https://privacy.kisa.or.kr
개인정보 분쟁조정위원회
1833-6972 / https://www.kopico.go.kr
개인정보 처리방침이 변경되는 경우
법률이나 서비스의 변경사항을 반영하기 위한 목적 등으로 개인정보 처리방침을 수정할 수 있습니다. 개인정보 처리방침이 변경되는 경우 IPCAST은 변경 사항을 게시하며, 변경된 개인정보 처리방침은 게시한 날로부터 7일 후부터 효력이 발생합니다.
다만, 수집하는 개인정보의 항목, 이용목적의 변경 등과 같이 이용자 권리의 중대한 변경이 발생할 때에는 최소 30일 전에 미리 알려드리겠습니다.

공고일자: 2019년 03월 11일
공고일자: 2019년 03월 11일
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
						<a href="/contact/contact.hs"></a>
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

<script src="/web/js/business/terms/terms-controller.js"></script>
<script src="/web/js/business/terms/terms-service.js"></script>

<script type="text/javascript">
	
	$(document).ready(function() {
		
		// angularJS 수동 bootstrap
		angular.bootstrap($('html').eq(0), ['ngMO']);
	});

</script>
</html>
