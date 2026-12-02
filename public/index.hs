































































































<!DOCTYPE html>
<html lang="ko" ng-controller="TopController" ng-cloak>
<head>




































































































	
	
		
	
	
	


<link rel="canonical" href="/index.hs">


<meta http-equiv="Content-type" content="text/html;charset=utf-8">
<meta http-equiv="Content-Style-Type" content="text/css;">
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<!-- <meta name="viewport" content="width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=1.0,user-scalable=no"> -->
<meta name="viewport" id="viewport" content="width=1280px">
<meta name="theme-color" content="#1652f0">
<meta name="robots" content="index,follow">
<meta name="googlebot" content="index,follow,snippet,archive">
<meta name="naver-site-verification" content="">


<link rel="shortcut icon" href="/web/img/common/favicon.ico">


<link type="text/css" rel="stylesheet" href="/web/css/ipcast-common/notosanskr.css">
<link type="text/css" rel="stylesheet" href="/web/css/ipcast-common/reset.css">
<link type="text/css" rel="stylesheet" href="/web/css/ipcast-common/common.css">
<link type="text/css" rel="stylesheet" href="/web/css/ipcast-common/header.css">
<link type="text/css" rel="stylesheet" href="/web/css/ipcast-common/error.css">
<link type="text/css" rel="stylesheet" href="/web/css/common/alert.css">


<link rel="stylesheet" href="/web/thirdparty/fontawesome-free-5.6.1-web/css/all.css">
<script type="text/javascript" src="/web/thirdparty/particles/particles.min.js"></script>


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
  CANONICAL : '/index.hs',
  LAUNCHER_URL: ''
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



<link type="text/css" rel="stylesheet" href="/web/css/main/ipcast-main.css">

</head>

<body ng-controller="setCommon">

	
	<input type="hidden" id="aBox_setting_el" jstl-to-object="{&#34;dataLang&#34;:&#34;EN&#34;,&#34;remoteMethod&#34;:&#34;GET&#34;,&#34;canonical&#34;:&#34;/index.hs&#34;,&#34;mainType&#34;:&#34;TECH&#34;,&#34;remoteContextPath&#34;:&#34;&#34;,&#34;uiLang&#34;:&#34;KO&#34;,&#34;pageType&#34;:[&#34;COMMON&#34;,&#34;HEADER&#34;,&#34;FOOTER&#34;,&#34;MAIN&#34;],&#34;remoteURI&#34;:&#34;/index.hs&#34;,&#34;remoteDomain&#34;:&#34;&#34;,&#34;currentDt&#34;:&#34;19700101000000&#34;,&#34;uiLocale&#34;:&#34;US&#34;}" object-name="aBox" />
	<input type="hidden" id="result_setting_el" jstl-to-object="{&#34;REPL_CD&#34;:&#34;000000&#34;,&#34;noticeList&#34;:[],&#34;REPL_MSG&#34;:&#34;정상&#34;,&#34;dataList&#34;:[]}" object-name="result" />
	
	
	<div class="wrapper">
		<div class="ipoffice-container">
			
			































































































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
			
		</div>
	</div>
	
	<div class="container" ng-controller="MainController" ng-init="initMainPage()">
		
		
		





























































































<div class="header-container">
	<div class="header-wrap">
		<div class="login"> 
			<div class="login-area"> 
				<div class="login-input" ng-if="!aBox.loginPublicSeq">
					<input type="text" class="text-input" placeholder="ID" ng-model="$root.login_id" ng-keyup="detectLoginEnter($event)">
					<input type="password" class="text-input" placeholder="PASSWORD" ng-model="$root.login_pw" ng-keyup="detectLoginEnter($event)">
					<div class="btn-wrap inline">
						<button type="button" class="deep-blue-btn" ng-click="login()">로그인</button>
						<button type="button" class="white-border-btn" ng-click="goToJoinForm()">회원가입</button>
					</div>
				</div>
				<div class="login-input" ng-if="aBox.loginPublicSeq">
					<span class="user-name"><img ng-src="{{CONTEXT.IMG}}/common/user.svg"> {{aBox.loginName}} 님</span>
					<div class="btn-wrap inline">
						<button type="button" class="white-border-btn" ng-click="goToMypage()">마이페이지</button>
						<button type="button" class="deep-blue-btn" ng-click="logout()">로그아웃</button>
					</div>
				</div>
			</div> 
		</div>
		<div class="header clearfix">
			<div class="logo-area">
				<a href ng-click="goMain()"><img ng-src="{{CONTEXT.IMG}}/common/logo.svg" alt="ipcast"></a>
			</div>
			<div class="gnb-area">
				<ul class="gnb clearfix">
					<li><a href="/sub/intro/intro.hs">소개</a></li>
					<li><a href ng-click="goSubPage('C01')">표준 기술</a></li>
					<li><a href ng-click="goSubPage('C03')">ICT 기술</a></li>
					<li><a href="/sub/prepare/prepare.hs?fromSite=IPCAST&SUI_MIDID=SUI_EVENT_SUIT" target="_blank">소송 검색</a></li>
					<li><a href="/sub/prepare/prepare.hs?fromSite=IPCAST&SUI_MIDID=SUI_PAT_ADV" target="_blank">분쟁예측</a></li>
					<li><a href="/sub/notice/noticeList.hs">공지사항</a></li>
					<li><a href="/sub/data/dataList.hs">자료실</a></li>
				</ul>
			</div>
		</div>
		
	</div>
	<div class="banner-wrap" ng-switch on="aBox.categoryType">
		<div id="banner-bg-effect" class="banner-effect"></div>
		<div class="banner-text clearfix" ng-switch-when="C01|C02" ng-switch-when-separator="|">
			<div class="text-area">
				<h3>표준 및 표준화 기구별 특허 검색·분석</h3>
				<h1>표준 기술</h1>
			</div>
		</div>
		<div class="banner-text clearfix" ng-switch-when="C03|C04|C05|C06|C07|C08" ng-switch-when-separator="|">
			<div class="text-area">
				<h3>ICT 기술 분야별 특허 검색·분석</h3>
				<h1>ICT 기술</h1>
			</div>
		</div>
		<div class="banner-text clearfix" ng-if="aBox.remoteURI && (aBox.remoteURI === '/' || aBox.remoteURI.indexOf('index.hs') !== -1)">
			<div class="text-area">
				<h3>표준·ICT 특허 리스크 검색·분석</h3>
				<h1>IPCAST</h1>
				<p>
					5G · 표준 기술 분야 · ICT 기술 분야별 특허 및 리스크에 대한 검색·분석 <br>
					핵심 특허권자를 포함한 다양한 분석 및 시각화 제공
				</p>
			</div>
			<div class="img-area" >
				<img ng-src="{{CONTEXT.IMG}}/main/bn_item.png">
			</div>
		</div>
		<div class="banner-text clearfix" ng-if="aBox.remoteURI && (aBox.remoteURI.indexOf('sub/notice/') !== -1)">
			<div class="text-area">
				<h3>표준·ICT통신 특허 리스크 검색·분석 IPCAST</h3>
				<h1>공지사항</h1>
			</div>
		</div>
		<div class="banner-text clearfix" ng-if="aBox.remoteURI && (aBox.remoteURI.indexOf('sub/data/') !== -1)">
			<div class="text-area">
				<h3>표준·ICT통신 특허 리스크 검색·분석 IPCAST</h3>
				<h1>자료실</h1>
			</div>
		</div>
		<div class="banner-text clearfix" ng-if="aBox.remoteURI && (aBox.remoteURI.indexOf('sub/intro/') !== -1)">
			<div class="text-area">
				<h3>표준·ICT 특허 리스크 검색·분석</h3>
				<h1>IPCAST 소개</h1>
			</div>
		</div>
		<div class="banner-text clearfix" ng-if="aBox.remoteURI && (aBox.remoteURI.indexOf('sub/prepare/') !== -1)">
			<div class="text-area">
				<h3>서비스 준비중</h3>
			</div>
		</div>
		<div class="banner-text clearfix" ng-if="aBox.remoteURI && (aBox.remoteURI.indexOf('join/') !== -1)">
			<div class="text-area">
				<h3>회원가입</h3>
			</div>
		</div>
		<div class="banner-text clearfix" ng-if="aBox.remoteURI && (aBox.remoteURI.indexOf('sub/mypage/') !== -1)">
			<div class="text-area">
				<h3>마이페이지</h3>
			</div>
		</div>
	</div>
</div>
		
		
		<div class="body-container">
			<div class="login-area"></div>
			<div class="section01">
				<div class="quick-banner-wrap">
		          <a href="http://www.iplicense.kr/" target="_blank"><img ng-src="{{CONTEXT.IMG}}/main/quick_banner.png" alt=""></a>
		        </div>
				<ul class="clearfix">
					<li class="box1" ng-click="goSubPage('C03')">
						<h3>통신</h3>
						<img ng-src="{{CONTEXT.IMG}}/main/arrow.png">
					</li>
					<li class="box2" ng-click="goSubPage('C04')">
						<h3>자율주행자동차</h3>
						<img ng-src="{{CONTEXT.IMG}}/main/arrow.png">
					</li>
					<li class="box3" ng-click="goSubPage('C05')">
						<h3>AI</h3>
						<img ng-src="{{CONTEXT.IMG}}/main/arrow.png">
					</li>
					<li class="box4" ng-click="goSubPage('C06')">
						<h3>VR/AR/MR</h3>
						<img ng-src="{{CONTEXT.IMG}}/main/arrow.png">
					</li>
					<li class="box5" ng-click="goSubPage('C07')">
						<h3>웨어러블</h3>
						<img ng-src="{{CONTEXT.IMG}}/main/arrow.png">
					</li>
					<li class="box6" ng-click="goSubPage('C08')">
						<h3>드론</h3>
						<img ng-src="{{CONTEXT.IMG}}/main/arrow.png">
					</li>
				</ul>
			</div>
			<div class="section03 clearfix">
				<div class="group">
					<div class="title">
						<h3>공지사항</h3>
						<img ng-src="{{CONTEXT.IMG}}/main/plus_icon.png">
					</div>
					<div class="list">
						<ul class="clearfix">
							<li class="empty" ng-if="!notice_list || notice_list.length === 0">
								<h3>데이터가 없습니다.</h3>
							</li>
							<li ng-repeat="notice in notice_list" ng-click="goNoticeDetail(notice)">
								<span class="new" ng-if="notice.IS_NEW">NEW</span>
								<h3 class="tit">{{::notice.NOTICE_TITLE}}</h3>
								<p class="date">{{::notice.REG_DTIME}}</p>
							</li>
						</ul>
					</div>
				</div>
				<div class="group">
					<div class="title">
						<h3>자료실</h3>
						<img ng-src="{{CONTEXT.IMG}}/main/plus_icon.png">
					</div>
					<div class="list">
						<ul class="clearfix">
							<li class="empty" ng-if="!data_list || data_list.length === 0">
								<h3>데이터가 없습니다.</h3>
							</li>
							<li ng-repeat="data in data_list" ng-click="goDataDetail(data)">
								<span class="new" ng-if="data.IS_NEW">NEW</span>
								<h3 class="tit">{{::data.DATA_TITLE}}</h3>
								<p class="date">{{::data.REG_DTIME}}</p>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
		
		
		





























































































<div class="footer-container">
	<p>Copyright© 2021 ipcast All Rights Reserved.</p>
</div>
		
	</div>
</body>


<script src="/web/js/business/main/main-controller.js"></script>
<script src="/web/js/business/main/main-service.js"></script>


<script type="text/javascript">
$(document).ready(function() {
	// angularJS 수동 bootstrap
	angular.bootstrap($('html').eq(0), ['ngMO']);
});
</script>

</html>