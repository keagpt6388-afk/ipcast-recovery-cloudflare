































































































<!DOCTYPE html>
<html lang="ko" ng-cloak>
<head>




































































































	
	
		
	
	
	


<link rel="canonical" href="/event/getEventDetail.hs">


<meta http-equiv="Content-type" content="text/html;charset=utf-8">
<meta http-equiv="Content-Style-Type" content="text/css;">
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=1.0,user-scalable=no">
<meta name="author" content="IPCAST">
<meta name="publisher" content="IPCAST">
<meta name="theme-color" content="#1652f0">
<meta name="robots" content="index,follow">
<meta name="googlebot" content="index,follow,snippet,archive">
<meta name="naver-site-verification" content="">

<meta property="og:type" content="website">
<meta property="og:site_name" content="IPCAST">
<meta property="og:image" content="/web/img/common/m_ogtag_image.png">


<link rel="shortcut icon" href="/web/img/common/favicon.ico">



<link type="text/css" rel="stylesheet" href="/web/css/common/reset.css">
<link type="text/css" rel="stylesheet" href="/web/css/common/notosanskr.css">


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
  CANONICAL : '/event/getEventDetail.hs'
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



<link type="text/css" rel="stylesheet" href="/web/css/event/common.css">
<link type="text/css" rel="stylesheet" href="/web/css/event/event-detail.css">
<link type="text/css" rel="stylesheet" href="/web/css/event/statement.css">

</head>

<body ng-controller="EventController">

	
	<input type="hidden" id="aBox_setting_el" jstl-to-object="{&#34;dataLang&#34;:&#34;EN&#34;,&#34;remoteMethod&#34;:&#34;GET&#34;,&#34;canonical&#34;:&#34;/event/getEventDetail.hs&#34;,&#34;remoteContextPath&#34;:&#34;&#34;,&#34;uiLang&#34;:&#34;KO&#34;,&#34;pageType&#34;:[&#34;COMMON&#34;],&#34;remoteURI&#34;:&#34;/event/getEventDetail.hs&#34;,&#34;remoteDomain&#34;:&#34;&#34;,&#34;currentDt&#34;:&#34;19700101000000&#34;,&#34;uiLocale&#34;:&#34;US&#34;}" object-name="aBox" />
	<input type="hidden" id="result_setting_el" jstl-to-object="{&#34;REPL_MSG&#34;:&#34;필수 파라미터가 누락되었습니다.&#34;,&#34;REPL_CD&#34;:&#34;080202&#34;}" object-name="result" />
	<input type="hidden" id="locale_result_setting_el" jstl-to-object="{&#34;COMMON_SEARCH_BTN&#34;:&#34;검색하기&#34;,&#34;COMMON_SEARCH_KEYWORD&#34;:&#34;키워드 (카테고리)&#34;,&#34;COMMON_SEARCH_TO&#34;:&#34;까지&#34;,&#34;COMMON_MODIFY_BTN&#34;:&#34;변경하기&#34;,&#34;COMMON_SEARCH_TOTAL_PATENT&#34;:&#34;총 공개 특허수&#34;,&#34;COMMON_SEARCH_INPUT_KEYWORD&#34;:&#34;키워드를 입력해주세요.&#34;,&#34;COMMON_YEAR&#34;:&#34;년&#34;,&#34;COMMON_NO_LIST&#34;:&#34;결과가 없습니다.&#34;,&#34;COMMON_MONTH&#34;:&#34;월&#34;,&#34;COMMON_SEARCH_INPUT_AGENT&#34;:&#34;대리인을 입력해주세요.&#34;,&#34;COMMON_LEARN_MORE&#34;:&#34;바로가기&#34;,&#34;REPL_MSG&#34;:&#34;정상&#34;,&#34;COMMON_CANCEL_BTN&#34;:&#34;취소&#34;,&#34;COMMON_SEARCH_CORP&#34;:&#34;기업&#34;,&#34;COMMON_SEARCH_FROM&#34;:&#34;부터&#34;,&#34;COMMON_SEARCH_AGENT&#34;:&#34;대리인&#34;,&#34;COMMON_MORE_INFO&#34;:&#34;자세히 보기&#34;,&#34;COMMON_SEARCH_DECREASE_YEAR&#34;:&#34;연 단위 특허 증감율&#34;,&#34;COMMON_SAVE_BTN&#34;:&#34;확인&#34;,&#34;COMMON_SEARCH_EMERGE_GRADE&#34;:&#34;유망성 등급&#34;,&#34;COMMON_SEARCH_MORE_THAN&#34;:&#34;이상&#34;,&#34;COMMON_SEARCH_INCREASE_YEAR&#34;:&#34;연 단위 특허 증가율&#34;,&#34;REPL_CD&#34;:&#34;000000&#34;,&#34;COMMON_SEARCH_INPUT_RESEARCH&#34;:&#34;연구자를 입력해주세요.&#34;,&#34;COMMON_SEARCH_RESEARCH&#34;:&#34;연구자&#34;,&#34;COMMON_SEARCH_INPUT_CORP&#34;:&#34;기업을 입력해주세요.&#34;,&#34;COMMON_DAY&#34;:&#34;일&#34;,&#34;COMMON_QUICK_SEARCH_PLACEHOLDER&#34;:&#34;Search&#34;}" object-name="locale_result" />
	
	
	<div class="ipoffice-container">
		<div class="search-layer-wrap" ng-class="{'on' : is_loading}">
			<div class="form-loader">
				<ul class="form-loading">
					<li></li>
					<li></li>
					<li></li>
				</ul>
			</div>
		</div>
	</div>
	
	
	
		
	
	
	<div id="top" class="report-container" ng-init="setView()">
		<div id="header_container">
			<div class="header" id="scroll_here">
				<div class="number-area" ng-repeat="header in header_box">
					<h1 class="patent-number"><span class="event-type-label" ng-if="$first">{{event_type_name}}</span>{{header}}</h1>
				</div>
                <div class="attach-file-area" ng-if="result.suitFilePath">
                	<a ng-href="{{result.suitFilePath.FILE_PATH}}" class="down-btn" target="_blank" ng-if="result.suitFilePath.FILE_PATH">
						<img src="/web/img/event/file_down.svg">
					</a>
                </div>
                <!-- <div class="patent-info clearfix">
                    <div class="info-section clearfix">
                        <div class="round">
                            <span class="txt">등급</span>
                        </div>
                        <div class="numb">{{view_target.PAT_EVAL_GRADE | emptyToDash}}</div>
                    </div>
                    <div class="info-section clearfix">
                        <div class="round">
                            <span class="txt">소송</span>
                        </div>
                        <div class="numb">{{view_target.SUIT_TOT}}</div>
                    </div>
                    <div class="info-section clearfix">
                        <div class="round">
                            <span class="txt">거래</span>
                        </div>
                        <div class="numb">{{view_target.ASNPAT_TOT}}</div>
                    </div>
                    <div class="info-section clearfix">
                        <div class="round">
                            <span class="txt">심판</span>
                        </div>
                        <div class="numb">{{view_target.TRIAL_TOT}}</div>
                    </div>
                    <div class="info-section clearfix">
                        <div class="round">
                            <span class="txt">피인용</span>
                        </div>
                        <div class="numb">{{view_target.FC_TOT}}</div>
                    </div>
                </div> -->
			</div>
			<div class="gnb-area clearfix">
				<ul class="clearfix">
					<li ng-repeat="tap in tap_list" ng-class="{'select' : tap_type == tap.VALUE, 'disabled' : tap.VALUE == 'GONGBO' && !gongbo_box}">
						<a href="#none" ng-click="clickViewTap(tap.VALUE)">{{tap.KEY}}</a>
					</li>
				</ul>
                <!-- <div class="tab-view-toggle-wrap">
                    <div class="view-toggle">
                        <input type="checkbox" class="view-toggle-input" id="view_option_01" ng-model="is_tap_close">
                        <label for="view_option_01">탭 보기 설정</label>
                    </div>
                    <div class="view-toggle" ng-show="tap_type == 'DETAIL'">
                        <input type="checkbox" class="view-toggle-input" id="view_option_02" ng-model="grid_check_obj.gongbo" ng-change="gridToggle('gongbo', grid_check_obj.gongbo)">
                        <label for="view_option_02">특허 전문</label>
                    </div>
                    <div class="view-toggle" ng-show="tap_type == 'DETAIL'">
                        <input type="checkbox" class="view-toggle-input" id="view_option_03" ng-model="grid_check_obj.drawing" ng-change="gridToggle('drawing', grid_check_obj.drawing)">
                        <label for="view_option_03">도면</label>
                    </div>
                    <div class="view-toggle" ng-show="tap_type == 'DETAIL'">
                        <input type="checkbox" class="view-toggle-input" id="view_option_04" ng-model="grid_check_obj.claim" ng-change="gridToggle('claim', grid_check_obj.claim)">
                        <label for="view_option_04">청구항</label>
                    </div>
                    <div class="view-toggle" ng-show="tap_type == 'DETAIL'">
                        <input type="checkbox" class="view-toggle-input" id="view_option_05" ng-model="grid_check_obj.inv" ng-change="gridToggle('inv', grid_check_obj.inv)">
                        <label for="view_option_05">발명의 설명</label>
                    </div>
                </div> -->
			</div>
		</div>
		
				
		<div id="info_container" ng-style="container_style">
			
			<div ng-if="tap_type === 'BIBLIO'" ng-include="'/web/template/event/biblio.jsp'"></div>
		</div>
		
		
	</div>
	
</body>


<script src="/web/js/business/event/event-controller.js"></script>


<script type="text/javascript">
$(document).ready(function() {
	// angularJS 수동 bootstrap
	angular.bootstrap($('html').eq(0), ['ngMO']);
});
</script>

</html>