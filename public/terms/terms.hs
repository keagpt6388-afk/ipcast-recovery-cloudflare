






























































































<!doctype html>
<html lang="ko" ng-controller="TopController" ng-cloak>
<head>




































































































	
	
		
	
	
	


<link rel="canonical" href="/terms/terms.hs">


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
  CANONICAL : '/terms/terms.hs',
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
						<a href="/terms/terms.hs" class="select">이용약관</a> <a href="/terms/privacy.hs">개인정보처리방침</a>
					</div>
					<div class="content-area">전자상거래서비스 이용약관

제1조(목적)
이 약관은 광개토연구소(전자상거래 사업자)이 운영하는 인터넷 사이트 [https://ipcast.kr](이하 “IPCAST”이라 한다)에서 제공하는 인터넷 관련 서비스(이하 “서비스”라 한다)를 이용함 에 있어 쇼핑몰과 이용자의 권리․의무 및 책임사항을 규정함을 목적으로 합니다.

제2조(정의)
1.	“IPCAST”란 광개토연구소이 재화 또는 용역 (이하 “재화 등”이라 함)을 이용자에게 제공하기 위하여 컴퓨터 등 정보통신 설비를 이용하여 재화 등을 거래할 수 있도록 설정한 가상의 영업장을 말 하며, 아울러 “IPCAST”을 운영하는 사업자의 의미로도 사용합니다.
2.	“이용자”란 “IPCAST”에 접속하여 이 약관에 따라 “IPCAST”이 제공하는 서비스를 받는 회원 및 비회원을 말합니다.
3.	‘회원’이라 함은 “IPCAST”에 회원등록을 한 자로서, 계속적으로 “IPCAST“이 제공하는 서비스를 이용할 수 있는 자를 말합니다.
4.	‘비회원’이라 함은 회원에 가입하지 않고 “IPCAST”이 제공하는 서비스를 이용하는 자를 말합니다.

제3조 (약관 등의 명시와 설명 및 개정)
1.	“IPCAST”는 이 약관의 내용과 상호 및 대표자 성명, 영업소 소재지 주소 (소비자의 불만을 처리할 수 있는 곳의 주소를 포함), 전화번호․모사전송번호․ 전자우편주소, 사업자등록번호, 통신판매업 신고번호, 개인정보관리책임자등 을 이용자가 쉽게 알 수 있도록 쇼핑몰[https://ipcast.kr]의 초기 서비스화면(전면)에 게시합니다. 다만, 약관의 내용은 이용자가 연결화면을 통하여 볼 수 있도록 할 수 있습니다.
2.	“IPCAST”는 이용자가 약관에 동의하기에 앞서 약관에 정하여져 있는 내 용 중 청약철회․배송책임․환불조건 등과 같은 중요한 내용을 이용자가 이해 할 수 있도록 별도의 연결화면 또는 팝업화면 등을 제공하여 이용자의 확인을 구하여야 합니다.
3.	“IPCAST”는 「전자상거래 등에서의 소비자보호에 관한 법률」, 「약관의 규제에 관한 법률」, 「전자문서 및 전자거래기본법」, 「전자금융거래법」,「전자서명법」, 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」, 「방문판매 등에 관한 법률」, 「소비자기본법」 등 관련 법을 위배하지 않는 범위에서 이 약관을 개정할 수 있습니다.
4.	“IPCAST”가 약관을 개정할 경우에는 적용일자 및 개정사유를 명시하여 현행약관과 함께 쇼핑몰의 초기화면에 그 적용일자 7일 이전부터 적용일 자 전일까지 공지합니다. 다만, 이용자에게 불리하게 약관내용을 변경하는 경우에는 최소한 30일 이상의 사전 유예기간을 두고 공지합니다. 이 경우 "IPCAST”는 개정 전 내용과 개정 후 내용을 명확하게 비교하여 이용자가 알기 쉽도록 표시합니다.
5.	“IPCAST”가 약관을 개정할 경우에는 그 개정약관은 그 적용일자 이후에 체결되는 계약에만 적용되고 그 이전에 이미 체결된 계약에 대해서는 개정 전의 약관조항이 그대로 적용됩니다. 다만 이미 계약을 체결한 이용자가 개정약관 조항의 적용을 받기를 원하는 뜻을 제3항에 의한 개정약관의 공지기간 내에 “IPCAST”에 송신하여 “IPCAST”의 동의를 받은 경우에는 개정약관 조항이 적용됩니다.
6.	이 약관에서 정하지 아니한 사항과 이 약관의 해석에 관하여는 「전자상거래 등에서의 소비자보호에 관한 법률」, 「약관의 규제 등에 관한 법률」, 공정거래위 원회가 정하는 전자상거래 등에서의 소비자 보호지침 및 관계법령 또는 상관례에 따릅니다.

제4조(서비스의 제공 및 변경)
1.	“IPCAST”는 다음과 같은 업무를 수행합니다.

1) 재화 또는 용역에 대한 정보 제공 및 구매계약의 체결
2) 구매계약이 체결된 재화 또는 용역의 배송
3) 기타 “IPCAST”이 정하는 업무
2.	“IPCAST”는 재화 또는 용역의 품절 또는 기술적 사양의 변경 등의 경우 에는 장차 체결되는 계약에 의해 제공할 재화 또는 용역의 내용을 변경할 수 있습니다. 이 경우에는 변경된 재화 또는 용역의 내용 및 제공일자를 명 시하여 현재의 재화 또는 용역의 내용을 게시한 곳에 즉시 공지합니다.
3.	“IPCAST”이 제공하기로 이용자와 계약을 체결한 서비스의 내용을 재화 등의 품절 또는 기술적 사양의 변경 등의 사유로 변경할 경우에는 그 사유를 이용자에게 통지 가능한 주소로 즉시 통지합니다.
4.	전항의 경우 “IPCAST”은 이로 인하여 이용자가 입은 손해를 배상합니다. 다만, “IPCAST”가 고의 또는 과실이 없음을 입증하는 경우에는 그러 지 아니합니다.
제5조(서비스의 중단)
1.	“IPCAST”는 컴퓨터 등 정보통신설비의 보수점검․교체 및 고장, 통신의 두절 등의 사유가 발생한 경우에는 서비스의 제공을 일시적으로 중단할 수 있습니다.
2.	“IPCAST”는 제1항의 사유로 서비스의 제공이 일시적으로 중단됨으로 인 하여 이용자 또는 제3자가 입은 손해에 대하여 배상합니다. 단, “IPCAST”이 고의 또는 과실이 없음을 입증하는 경우에는 그러하지 아니합니다.
3.	사업종목의 전환, 사업의 포기, 업체 간의 통합 등의 이유로 서비스를 제공 할 수 없게 되는 경우에는 “IPCAST”는 제8조에 정한 방법으로 이용자에 게 통지하고 당초 “IPCAST”에서 제시한 조건에 따라 소비자에게 보상 합니다. 다만, “IPCAST”가 보상기준 등을 고지하지 아니한 경우에는 이용 자들의 마일리지 또는 적립금 등을 “IPCAST”에서 통용되는 통화가치에 상응하는 현물 또는 현금으로 이용자에게 지급합니다.

제6조(회원가입)
1.	이용자는 “IPCAST”가 정한 가입 양식에 따라 회원정보를 기입한 후 이 약관에 동의한다는 의사표시를 함으로서 회원가입을 신청합니다.
2.	“IPCAST”는 제1항과 같이 회원으로 가입할 것을 신청한 이용자 중 다음 각 호에 해당하지 않는 한 회원으로 등록합니다.

1) 가입신청자가 이 약관 제7조제3항에 의하여 이전에 회원자격을 상실한 적 이 있는 경우, 다만 제7조제3항에 의한 회원자격 상실 후 3년이 경과한 자로서 “IPCAST”의 회원재가입 승낙을 얻은 경우에는 예외로 한다.
2) 등록 내용에 허위, 기재누락, 오기가 있는 경우
3) 기타 회원으로 등록하는 것이 “IPCAST”의 기술상 현저히 지장이 있다 고 판단되는 경우
3.	회원가입계약의 성립 시기는 “IPCAST”의 승낙이 회원에게 도달한 시점으로 합니다.
4.	회원은 회원가입 시 등록한 사항에 변경이 있는 경우, 상당한 기간 이내에 “IPCAST”에 대하여 회원정보 수정 등의 방법으로 그 변경사항을 알려야 합니다.

제7조(회원 탈퇴 및 자격 상실 등)
1.	회원은 “IPCAST”에 언제든지 탈퇴를 요청할 수 있으며 “IPCAST”는 즉시 회원탈퇴를 처리합니다.
2.	회원이 다음 각 호의 사유에 해당하는 경우, “IPCAST”는 회원자격을 제 한 및 정지시킬 수 있습니다.

1) 가입 신청 시에 허위 내용을 등록한 경우
2)  “IPCAST”을 이용하여 구입한 재화 등의 대금, 기타 “IPCAST”이용 에 관련하여 회원이 부담하는 채무를 기일에 지급하지 않는 경우
3) 다른 사람의 “IPCAST” 이용을 방해하거나 그 정보를 도용하는 등 전자 상거래 질서를 위협하는 경우
4)  “IPCAST”을 이용하여 법령 또는 이 약관이 금지하거나 공서 양속에 반 하는 행위를 하는 경우
3.	“IPCAST”가 회원 자격을 제한․정지 시킨 후, 동일한 행위가 2회 이상 반 복되거나 30일 이내에 그 사유가 시정되지 아니하는 경우 “IPCAST”는 회원자격을 상실시킬 수 있습니다.
4.	“IPCAST”가 회원자격을 상실시키는 경우에는 회원등록을 말소합니다. 이 경우 회원에게 이를 통지하고, 회원등록 말소 전에 최소한 30일 이상의 기 간을 정하여 소명할 기회를 부여합니다.

제8조(회원에 대한 통지)
1.	“IPCAST”가 회원에 대한 통지를 하는 경우, 회원이 “IPCAST”와 미리 약정하여 지정한 전자우편 주소로 할 수 있습니다.
2.	“IPCAST”는 불특정다수 회원에 대한 통지의 경우 1주일이상 “IPCAST” 게시판에 게시 함으로서 개별 통지에 갈음할 수 있습니다. 다만, 회원 본인의 거래와 관련하여 중대한 영향을 미치는 사항에 대하여는 개별통지를 합니다.

제9조(구매신청 및 개인정보 제공 동의 등)
1.	“IPCAST”이용자는 “IPCAST”상에서 다음 또는 이와 유사한 방법에 의하여 구매를 신청하며, “IPCAST”는 이용자가 구매신청을 함에 있어서 다음의 각 내용을 알기 쉽게 제공하여야 합니다.

1) 재화 등의 검색 및 선택
2) 받는 사람의 성명, 주소, 전화번호, 전자우편주소(또는 이동전화번호) 등의 입력
3) 약관내용, 청약철회권이 제한되는 서비스, 배송료․설치비 등의 비용부담 과 관련한 내용에 대한 확인
4) 이 약관에 동의하고 위 3.호의 사항을 확인하거나 거부하는 표시 (예, 마우스 클릭)
5) 재화등의 구매신청 및 이에 관한 확인 또는 “IPCAST”의 확인에 대한 동의
6) 결제방법의 선택
2.	“IPCAST”가 제3자에게 구매자 개인정보를 제공할 필요가 있는 경우 1) 개인정보를 제공받는 자, 2)개인정보를 제공받는 자의 개인정보 이용목적, 3) 제공하는 개인정보의 항목, 4) 개인정보를 제공받는 자의 개인정보 보유 및 이용기간을 구매자에게 알리고 동의를 받아야 합니다. (동의를 받은 사항이 변경되는 경우에도 같습니다.)
3.	“IPCAST”가 제3자에게 구매자의 개인정보를 취급할 수 있도록 업무를 위탁하는 경우에는 1) 개인정보 취급위탁을 받는 자, 2) 개인정보 취급위탁을 하는 업무의 내용을 구매자에게 알리고 동의를 받아야 합니다. (동의를 받은 사항이 변경되는 경우에도 같습니다.) 다만, 서비스제공에 관한 계약이행을 위해 필요하고 구매자의 편의증진과 관련된 경우에는 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」에서 정하고 있는 방법으로 개인정보 취급방침을 통해 알림으로써 고지절차와 동의절차를 거치지 않아도 됩니다.

제10조 (계약의 성립)
1.	“IPCAST”는 제9조와 같은 구매신청에 대하여 다음 각 호에 해당하면 승낙하지 않을 수 있습니다. 다만, 미성년자와 계약을 체결하는 경우에는 법정대리인의 동의를 얻지 못하면 미성년자 본인 또는 법정대리인이 계약을 취소할 수 있다는 내용을 고지하여야 합니다.

1) 신청 내용에 허위, 기재누락, 오기가 있는 경우
2) 미성년자가 담배, 주류 등 청소년보호법에서 금지하는 재화 및 용역을 구매하는 경우
3) 기타 구매신청에 승낙하는 것이 “IPCAST” 기술상 현저히 지장이 있다 고 판단하는 경우
2.	“IPCAST”의 승낙이 제12조제1항의 수신확인통지형태로 이용자에게 도달 한 시점에 계약이 성립한 것으로 봅니다.
3.	“IPCAST”의 승낙의 의사표시에는 이용자의 구매 신청에 대한 확인 및 판매가능 여부, 구매신청의 정정 취소 등에 관한 정보 등을 포함하여야 합니다.

제11조(지급방법)
•	“IPCAST”에서 구매한 재화 또는 용역에 대한 대금지급방법 은 다음 각 호의 방법 중 가용한 방법으로 할 수 있습니다. 단, “IPCAST”는 이용자의 지급방법에 대하여 재화 등의 대금에 어떠한 명목의 수수료도 추가 하여 징수할 수 없습니다.

1) 폰뱅킹, 인터넷뱅킹 등의 각종 계좌이체
2) 선불카드, 직불카드, 신용카드 등의 각종 카드 결제
3) 온라인무통장입금
4) 전자화폐에 의한 결제
5) 수령 시 대금지급
6) 마일리지 등 “IPCAST”이 지급한 포인트에 의한 결제
7) “IPCAST”과 계약을 맺었거나 “IPCAST”가 인정한 상품권에 의한 결제
8) 기타 전자적 지급 방법에 의한 대금 지급 등

제12조(수신확인통지․구매신청 변경 및 취소)
1.	“IPCAST”는 이용자의 구매신청이 있는 경우 이용자에게 수신확인통지를 합니다.
2.	수신확인통지를 받은 이용자는 의사표시의 불일치 등이 있는 경우에는 수신 확인통지를 받은 후 즉시 구매신청 변경 및 취소를 요청할 수 있고 “IPCAST”는 배송 전에 이용자의 요청이 있는 경우에는 지체 없이 그 요청에 따라 처리하여야 합니다. 다만 이미 대금을 지불한 경우에는 제15조의 청약 철회 등에 관한 규정에 따릅니다.

제13조(재화 등의 공급)
1.	“IPCAST”는 이용자와 재화 등의 공급시기에 관하여 별도의 약정이 없는 이상, 이용자가 청약을 한 날부터 7일 이내에 재화 등을 배송할 수 있도록 주문제작, 포장 등 기타의 필요한 조치를 취합니다. 다만, “IPCAST”이 이미 재화 등의 대금의 전부 또는 일부를 받은 경우에는 대금의 전부 또는 일부를 받은 날부터 3영업일 이내에 조치를 취합니다. 이때 “IPCAST” 는 이용자가 재화 등의 공급 절차 및 진행 사항을 확인할 수 있도록 적절한 조치를 합니다.
2.	“IPCAST”는 이용자가 구매한 재화에 대해 배송수단, 수단별 배송비용 부 담자, 수단별 배송기간 등을 명시합니다. 만약 “IPCAST”가 약정 배송 기간을 초과한 경우에는 그로 인한 이용자의 손해를 배상하여야 합니다. 다만 “IPCAST”가 고의․과실이 없음을 입증한 경우에는 그러하지 아니합니다.

제14조(환급)   
“IPCAST”는 이용자가 구매 신청한 재화 등이 품절 등의 사유로 인도 또는 제공을 할 수 없을 때에는 지체 없이 그 사유를 이용자에게 통지하고 사전에 재화 등의 대금을 받은 경우에는 대금을 받은 날부터 3영업일 이내 에 환급하거나 환급에 필요한 조치를 취합니다.

제15조(청약철회 등)
1.	“IPCAST”와 재화 등의 구매에 관한 계약을 체결한 이용자는 「전자상거래 등에서의 소비자보호에 관한 법률」 제13조 제2항에 따른 계약내용에 관한 서면을 받은 날(그 서면을 받은 때보다 재화 등의 공급이 늦게 이루어진 경우에는 재화 등을 공급받거나 재화 등의 공급이 시작된 날을 말합니다)부터 7일 이내에는 청약의 철회를 할 수 있습니다. 다만, 청약철회에 관하여 「전자상거래 등에서의 소 비자보호에 관한 법률」에 달리 정함이 있는 경우에는 동 법 규정에 따릅니다.
2.	이용자는 재화 등을 배송 받은 경우 다음 각 호의 1에 해당하는 경우에는 반품 및 교환을 할 수 없습니다.

1) 이용자에게 책임 있는 사유로 재화 등이 멸실 또는 훼손된 경우(다만, 재화 등의 내용을 확인하기 위하여 포장 등을 훼손한 경우에는 청약철회를 할 수 있습니다)
2) 이용자의 사용 또는 일부 소비에 의하여 재화 등의 가치가 현저히 감소한 경우
3) 시간의 경과에 의하여 재판매가 곤란할 정도로 재화 등의 가치가 현저히 감 소한 경우
4) 같은 성능을 지닌 재화 등으로 복제가 가능한 경우 그 원본인 재화 등의 포장을 훼손한 경우
3.	제2항제2호 내지 제4호의 경우에 “IPCAST”가 사전에 청약철회 등이 제한되는 사실을 소비자가 쉽게 알 수 있는 곳에 명기하거나 시용상품을 제공 하는 등의 조치를 하지 않았다면 이용자의 청약철회 등이 제한되지 않습니다.
4.	이용자는 제1항 및 제2항의 규정에 불구하고 재화 등의 내용이 표시·광고 내용과 다르거나 계약내용과 다르게 이행된 때에는 당해 재화 등을 공급 받은 날부터 3월 이내, 그 사실을 안 날 또는 알 수 있었던 날부터 30일 이내 에 청약철회 등을 할 수 있습니다.

제16조(청약철회 등의 효과)
1.	“IPCAST”는 이용자로부터 재화 등을 반환 받은 경우 3영업일 이내에 이미 지급받은 재화 등의 대금을 환급합니다. 이 경우 “IPCAST”가 이용자에게 재화 등의 환급을 지연한 때에는 그 지연기간에 대하여 「전자상거래 등에서의 소비자보호에 관한 법률 시행령」제21조의2에서 정하는 지연이자율을 곱하여 산정한 지연이자를 지급합니다.
2.	“IPCAST”는 위 대금을 환급함에 있어서 이용자가 신용카드 또는 전자화폐 등의 결제수단으로 재화 등의 대금을 지급한 때에는 지체 없이 당해 결제수단을 제공한 사업자로 하여금 재화 등의 대금의 청구를 정지 또는 취소 하도록 요청합니다.
3.	청약철회 등의 경우 공급받은 재화 등의 반환에 필요한 비용은 이용자가 부담 합니다. “IPCAST”는 이용자에게 청약철회 등을 이유로 위약금 또는 손해배상을 청구하지 않습니다. 다만 재화 등의 내용이 표시·광고 내용과 다르거나 계약내용과 다르게 이행되어 청약철회 등을 하는 경우 재화 등의 반환에 필요한 비용은 “IPCAST”이 부담합니다.
4.	이용자가 재화 등을 제공받을 때 발송비를 부담한 경우에 “IPCAST”는 청약철회 시 그 비용을 누가 부담하는지를 이용자가 알기 쉽도록 명확하게 표시합니다.

제17조(개인정보보호)
1  "IPCAST"은 이용자의 정보수집 시 구매계약 이행에 필요한 최소한의 정보를 수집합니다. 다음 사항을 필수사항으로 하며 그 외 사항은 선택사항으로 합니다. 
①	성명 
②	전화번호 (또는 이동전화번호) 
③	비밀번호(회원의 경우) 
2 "IPCAST"이 이용자의 개인식별이 가능한 개인정보를 수집하는 때에는 반드시 당해 이용자의 동의를 받습니다. 
3. 제공된 개인정보는 당해 이용자의 동의 없이 목적 외의 이용이나 제3자에게 제공할 수 없으며, 이에 대한 모든 책임은 쇼핑몰이 집니다. 다만, 다음의 경우에는 예외로 합니다. 
①	배송업무상 배송업체에게 배송에 필요한 최소한의 이용자의 정보(성명, 주소, 전화번호)를 알려주는 경우 
②	통계작성, 학술연구 또는 시장조사를 위하여 필요한 경우로서 특정 개인을 식별할 수 없는 형태로 제공하는 경우 
③	재화 등의 거래에 따른 대금정산을 위하여 필요한 경우 
④	도용방지를 위하여 본인확인에 필요한 경우 
⑤	법률의 규정 또는 법률에 의하여 필요한 불가피한 사유가 있는 경우 
4. " IPCAST"이 제2항과 제3항에 의해 이용자의 동의를 받아야 하는 경우에는 개인정보관리 책임자의 신원(소속, 성명 및 전화번호, 기타 연락처), 정보의 수집목적 및 이용목적, 제3자에 대한 정보제공 관련사항(제공받은자, 제공목적 및 제공할 정보의 내용) 등 정보통신망이용촉진등에 관한 법률 제22조제2항이 규정한 사항을 미리 명시하거나 고지해야 하며 이용자는 언제든지 이 동의를 철회할 수 있습니다. 
5. 이용자는 언제든지 " IPCAST "이 가지고 있는 자신의 개인정보에 대해 열람 및 오류정정을 요구할 수 있으며 " IPCAST "은 이에 대해 지체 없이 필요한 조치를 취할 의무를 집니다. 이용자가 오류의 정정을 요구한 경우에는 " IPCAST "은 그 오류를 정정할 때까지 당해 개인정보를 이용하지 않습니다. 
6. " IPCAST "은 개인정보 보호를 위하여 관리자를 한정하여 그 수를 최소화하며 신용카드, 은행계좌 등을 포함한 이용자의 개인정보의 분실, 도난, 유출, 변조 등으로 인한 이용자의 손해에 대하여 모든 책임을 집니다. 
7.쇼핑몰 또는 그로부터 개인정보를 제공받은 제3자는 개인정보의 수집목적 또는 제공받은 목적을 달성한 때에는 당해 개인정보를 지체 없이 파기합니다.

제18조(“IPCAST“의 의무)
1.	“IPCAST”는 법령과 이 약관이 금지하거나 공서양속에 반하는 행위를 하 지 않으며 이 약관이 정하는 바에 따라 지속적이고, 안정적으로 재화․용역을 제공하는데 최선을 다하여야 합니다.
2.	“IPCAST”는 이용자가 안전하게 인터넷 서비스를 이용할 수 있도록 이용 자의 개인정보(신용정보 포함)보호를 위한 보안 시스템을 갖추어야 합니다.
3.	“IPCAST”가 상품이나 용역에 대하여 「표시․광고의 공정화에 관한 법률」 제3조 소정의 부당한 표시․광고행위를 함으로써 이용자가 손해를 입은 때에는 이를 배상할 책임을 집니다.
4.	“IPCAST”는 이용자가 원하지 않는 영리목적의 광고성 전자우편을 발송 하지 않습니다.

제19조(회원의 ID 및 비밀번호에 대한 의무)
1.	제17조의 경우를 제외한 ID와 비밀번호에 관한 관리책임은 회원에게 있습니다.
2.	회원은 자신의 ID 및 비밀번호를 제3자에게 이용하게 해서는 안됩니다.
3.	회원이 자신의 ID 및 비밀번호를 도난 당하거나 제3자가 사용하고 있음을 인지한 경우에는 바로 “IPCAST”에 통보하고 “IPCAST”의 안내가 있는 경우에는 그에 따라야 합니다. 

제20조(이용자의 의무) 이용자는 다음 행위를 하여서는 안 됩니다.
1.	신청 또는 변경 시 허위 내용의 등록
2.	타인의 정보 도용
3.	“IPCAST”에 게시된 정보의 변경
4.	“IPCAST”가 정한 정보 이외의 정보(컴퓨터 프로그램 등) 등의 송신 또 는 게시
5.	“IPCAST” 기타 제3자의 저작권 등 지적재산권에 대한 침해
6.	“IPCAST” 기타 제3자의 명예를 손상시키거나 업무를 방해하는 행위
7.	외설 또는 폭력적인 메시지, 화상, 음성, 기타 공서양속에 반하는 정보를 쇼핑몰에 공개 또는 게시하는 행위

제21조(연결”IPCAST”과 피연결”IPCAST” 간의 관계)
1.	상위 “IPCAST”와 하위 “IPCAST”가 하이퍼링크(예: 하이퍼링크의 대 상에는 문자, 그림 및 동화상 등이 포함됨)방식 등으로 연결된 경우, 전자를 연결 “IPCAST”(웹 사이트)라고 하고 후자를 피연결 “IPCAST”(웹사이트)라고 합니다.
2.	연결”IPCAST”는 피연결”IPCAST”가 독자적으로 제공하는 재화 등에 의하여 이용자와 행하는 거래에 대해서 보증 책임을 지지 않는다는 뜻을 연 결”IPCAST”의 초기화면 또는 연결되는 시점의 팝업화면으로 명시한 경 우에는 그 거래에 대한 보증 책임을 지지 않습니다.

제22조(저작권의 귀속 및 이용제한)
1.	“IPCAST”가 작성한 저작물에 대한 저작권 기타 지적재산권은 “IPCAST”에 귀속합니다.
2.	이용자는 “IPCAST”을 이용함으로써 얻은 정보 중 “IPCAST”에게 지적재산권이 귀속된 정보를 “IPCAST”의 사전 승낙 없이 복제, 송신, 출 판, 배포, 방송 기타 방법에 의하여 영리목적으로 이용하거나 제3자에게 이 용하게 하여서는 안됩니다.
3.	“IPCAST”는 약정에 따라 이용자에게 귀속된 저작권을 사용하는 경우 당 해 이용자에게 통보하여야 합니다.

제23조(분쟁해결)
1.	“IPCAST”는 이용자가 제기하는 정당한 의견이나 불만을 반영하고 그 피 해를 보상처리하기 위하여 피해보상처리기구를 설치․운영합니다.
2.	“IPCAST”는 이용자로부터 제출되는 불만사항 및 의견은 우선적으로 그 사항을 처리합니다. 다만, 신속한 처리가 곤란한 경우에는 이용자에게 그 사 유와 처리일정을 즉시 통보해 드립니다.
3.	“IPCAST”와 이용자 간에 발생한 전자상거래 분쟁과 관련하여 이용자의 피해구제신청이 있는 경우에는 공정거래위원회 또는 시·도지사가 의뢰하는 분쟁조정기관의 조정에 따를 수 있습니다.

제24조(재판권 및 준거법)
1.	“IPCAST”와 이용자 간에 발생한 전자상거래 분쟁에 관한 소송은 제소 당시의 이용자의 주소에 의하고, 주소가 없는 경우에는 거소를 관할하는 지방법원의 전속관할로 합니다. 다만, 제소 당시 이용자의 주소 또는 거소가 분명하지 않거나 외국 거주자의 경우에는 민사소송법상의 관할법원에 제기 합니다.
2.	“IPCAST”와 이용자 간에 제기된 전자상거래 소송에는 한국 법을 적용합니다.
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
