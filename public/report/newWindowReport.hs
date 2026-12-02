

































































































	
		
		
		
		
			<script>
				alert('알 수 없는 에러가 발생했습니다. 관리자에게 문의해주세요\n[errCode : 050103 - 메뉴 ID(MENUID_3DEPTH) 파라미터가 없습니다]');
			</script>
		
	


<!DOCTYPE html>
<html lang="ko" ng-controller="ReportTopController" ng-cloak>
<head>

































































































<link rel="canonical" href="/report/newWindowReport.hs">


<meta http-equiv="Content-type" content="text/html;charset=utf-8">
<meta http-equiv="Content-Style-Type" content="text/css;">
<meta charset="utf-8">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="viewport" content="width=device-width">
<meta name="author" content="IPCAST">
<meta name="publisher" content="IPCAST">
<meta name="theme-color" content="#1652f0">
<meta name="robots" content="index,follow">
<meta name="googlebot" content="index,follow,snippet,archive">
<meta name="naver-site-verification" content="">

<meta property="og:type" content="website">
<meta property="og:site_name" content="IPCAST">
<meta property="og:image" content="/web/img/common/m_ogtag_image.png">






<meta name="title" content="IPCAST - ">
<meta name="subject" content="">
<meta name="keywords" content="">
<meta name="description" content="">
<meta property="og:title" content="">
<meta property="og:description" content="[] PatentPia는 글로벌 특허(IP) 데이터에 인공지능(AI)과 빅데이터 기술이 결합된 차세대 특허 시스템입니다. 미래 유망 기술 및 신기술/급성장 기술을 효과적으로 검색하고 분석할 수 있습니다. 기술 분야별로 핵심 기업, 핵심 연구자 및 좋은 대리인을 검색하고, 분석하며, 추천 받을 수 있습니다.">

<title>IPCAST - </title>


<link rel="shortcut icon" href="/web/img/common/favicon.ico">



<link type="text/css" rel="stylesheet" href="/web/css/common/reset.css">
<link type="text/css" rel="stylesheet" href="/web/css/common/notosanskr.css">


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


<script src="/web/js/business/report/common/report-common-controller.js"></script>
<script src="/web/js/business/report/common/report-common-service.js"></script>
<script src="/web/js/http/ajax-request.js"></script>
<script src="/web/js/http/file-request.js"></script>


<script src="/web/js/business/report/top/report-top-controller.js"></script>
<script src="/web/js/business/report/top/report-top-service.js"></script>

<script type="text/javascript">
// js에서 사용할 CONTEXT 설정
var CONTEXT = {
  HOME : '',
  IMG : '/web/img',
  JS : '/web/js',
  CSS : '/web/css',
  FILE : '/web/file',
  LOGO : '',
  FONT : '',
  THIRDPARTY : '/web/thirdparty',
  JSP : '/WEB-INF/jsp/web',
  TEMPLATE : '/web/template',
  BIBLIO : '/sub/prepare/prepare.hs?biblio=',
  PATENT_LIST : '/sub/prepare/prepare.hs',
  CANONICAL : '/report/newWindowReport.hs'
};

// js에서 사용할 SESSION 설정
var SESSION = {
	LOGIN_PUBLIC_SEQ : '',
	LOGIN_NAME : '',
	LOGIN_SNS_NAME : ''
};
</script>


<link type="text/css" rel="stylesheet" href="/web/css/report/new-window-report.css">

<script type="text/javascript" src="/web/js/module/angularjs/angular-filter.js"></script>
































































































<script type="text/javascript" src="/web/thirdparty/highchart-10.1.0/highcharts.js"></script>
<script type="text/javascript" src="/web/thirdparty/highchart-10.1.0/highcharts-more.js"></script>
<script type="text/javascript" src="/web/thirdparty/highchart-10.1.0/sunburst.js"></script>
<script type="text/javascript" src="/web/thirdparty/highchart-10.1.0/heatmap.js"></script>
<script type="text/javascript" src="/web/thirdparty/highchart-10.1.0/treemap.js"></script>
<script type="text/javascript" src="/web/thirdparty/highchart-10.1.0/wordcloud.js"></script>
<script type="text/javascript" src="/web/thirdparty/highchart-10.1.0/series-label.js"></script>
<script type="text/javascript" src="/web/thirdparty/highchart-10.1.0/exporting.js"></script>
<script type="text/javascript" src="/web/thirdparty/highchart-10.1.0/export-data.js"></script>





</head>

<body ng-controller="setCommon">
	
	<input type="hidden" id="report_result_setting_el" jstl-to-object="" object-name="report_result" />
	<input type="hidden" id="template_list_setting_el" jstl-to-object="" object-name="template_list" />
	<input type="hidden" id="abox_setting_el" jstl-to-object="" object-name="aBox" />
	<input type="hidden" id="locale_result_setting_el" jstl-to-object="{&#34;HEADER_LOGOUT&#34;:&#34;로그아웃&#34;,&#34;REPORT_LAYER_LEVEL_HEADER_1&#34;:&#34;높은 등급의 회원만 볼 수 있는&#34;,&#34;REPORT_LAYER_LOGIN_BTN_TXT&#34;:&#34;로그인&#34;,&#34;META_INQUIRY_KW&#34;:&#34;PatentPia | 인공지능(AI)과 빅데이터 기술이 결합된 차세대 특허(IP)-기술 검색-분석-리포트-콘텐츠 & 데이터 서비스 시스템&#34;,&#34;REPORT_LAYER_LEVEL_HEADER_2&#34;:&#34;메뉴/콘텐츠입니다.&#34;,&#34;META_MAIN_KW&#34;:&#34;PatentPia | 인공지능(AI)과 빅데이터 기술이 결합된 차세대 특허(IP)-기술 검색-분석-리포트-콘텐츠 & 데이터 서비스 시스템&#34;,&#34;COMMON_SEARCH_TOTAL_PATENT&#34;:&#34;총 공개 특허수&#34;,&#34;REPORT_KW_CLASSIFICATION_TITLE&#34;:&#34;키워드 분류 선택&#34;,&#34;REPORT_LAYER_LEVEL_TRIAL_INQUIRY_TITLE&#34;:&#34;trial ID 신청&#34;,&#34;COMMON_SEARCH_INPUT_KEYWORD&#34;:&#34;키워드를 입력해주세요.&#34;,&#34;COMMON_NO_LIST&#34;:&#34;결과가 없습니다.&#34;,&#34;REPORT_KR_LOCALE_TXT&#34;:&#34;한국&#34;,&#34;REPORT_LAYER_EXPIRED_TRIAL_INQUIRY_TITLE&#34;:&#34;trial ID 기간 연장 신청&#34;,&#34;REPORT_EMPTY_PORTFOLIO&#34;:&#34;포트폴리오 목록이 없습니다.&#34;,&#34;REPORT_NO_MENU_TITLE&#34;:&#34;분석결과&#34;,&#34;REPORT_SEARCH_PORTFOLIO&#34;:&#34;포트폴리오 이름 검색&#34;,&#34;META_MAIN_DESC&#34;:&#34;PatentPia는 글로벌 특허(IP) 데이터에 인공지능(AI)과 빅데이터 기술이 결합된 차세대 특허 시스템입니다. 미래 유망 기술 및 신기술/급성장 기술을 효과적으로 검색하고 분석할 수 있습니다. 기술 분야별로 핵심 기업, 핵심 연구자 및 좋은 대리인을 검색하고, 분석하며, 추천 받을 수 있습니다.&#34;,&#34;REPORT_NO_LIST&#34;:&#34;목록이 없습니다&#34;,&#34;REPORT_PORTFOLIO&#34;:&#34;포트폴리오&#34;,&#34;META_COMP_DESC&#34;:&#34;PatentPia Company에서는 개별 기업-대학-기관별로 맞춤화된 99가지의 특화된 분석-평가 콘텐츠가 제공됩니다. 기업의 기술 분야별로 IP 포트폴리오와 핵심 연구자에 대한 검색과, 경쟁 기업과의 비교 분석이 제공됩니다. 마켓 리더의 신기술, 급성장 기술, 투자 확대 기술을 클릭만으로 검색-분석할 수 있습니다.&#34;,&#34;COMMON_SEARCH_CORP&#34;:&#34;기업&#34;,&#34;REPORT_BOOKMARK&#34;:&#34;즐겨찾기&#34;,&#34;COMMON_SEARCH_FROM&#34;:&#34;부터&#34;,&#34;REPORT_CHART_SIZE_COLLAPSE&#34;:&#34;숨기기&#34;,&#34;REPORT_LAYER_EXPIRED_BTN_INQUIRY_TITLE&#34;:&#34;유효기간 갱신 신청&#34;,&#34;HEADER_SELECT_LANG&#34;:&#34;UI 언어 선택&#34;,&#34;COMMON_SEARCH_DECREASE_YEAR&#34;:&#34;연 단위 특허 증감율&#34;,&#34;REPORT_SELECT_PORTFOLIO&#34;:&#34;포트폴리오 선택&#34;,&#34;REPORT_LAYER_LEVEL_BTN_INQUIRY_TITLE&#34;:&#34;유료 회원 등급 변경 신청&#34;,&#34;HEADER_SELECTED_LANG&#34;:&#34;선택 UI 언어&#34;,&#34;REPORT_URL_COPY&#34;:&#34;URL 복사&#34;,&#34;REPORT_UI_LANG_TITLE&#34;:&#34;화면 언어&#34;,&#34;REPORT_LAYER_DESCRIPTION&#34;:&#34;다운로드할 분석 리포트를 선택하세요.&#34;,&#34;HEADER_UI_LANG&#34;:&#34;설정&#34;,&#34;REPORT_LAYER_EXPIRED_EXTEND_TRIAL&#34;:&#34;trial ID 사용 기간을 연장하고자 하시는 분은 <a href=\&#34;#none\&#34; ng-click=\&#34;moveContactPage(&#39;EXPIRED&#39;, &#39;TRIAL&#39;)\&#34;>trial ID 기간 연장 신청<\/a>을 클릭해 주세요.&#34;,&#34;HEADER_SELECT_LOCALE&#34;:&#34;국가 선택&#34;,&#34;REPL_CD&#34;:&#34;000000&#34;,&#34;HEADER_JOIN&#34;:&#34;회원가입&#34;,&#34;COMMON_SEARCH_RESEARCH&#34;:&#34;연구자&#34;,&#34;REPORT_PREV&#34;:&#34;이전&#34;,&#34;REPORT_LAYER_LOGIN_DO_NOT_HAVE_ID&#34;:&#34;아이디가 없으신가요?&#34;,&#34;REPORT_NEW_WINDOW&#34;:&#34;새창으로 보기&#34;,&#34;HEADER_SELECTED_LOCALE&#34;:&#34;선택 국가&#34;,&#34;REPORT_SELECT_FOLDER&#34;:&#34;폴더 선택&#34;,&#34;REPORT_EP_LOCALE_TXT&#34;:&#34;EPO&#34;,&#34;META_TECH_KW&#34;:&#34;PatentPia Technology | 100만+의 기술 분야를 대상으로 한 미래 유망 기술에 대한 검색-분석-평가-모니터링-추천 서비스 시스템&#34;,&#34;HEADER_CONTACT_PARTNERSHIP&#34;:&#34;이용문의&#34;,&#34;COMMON_SEARCH_KEYWORD&#34;:&#34;키워드 (카테고리)&#34;,&#34;REPORT_DOWNLOADING&#34;:&#34;다운로드 중 입니다.&#34;,&#34;REPORT_TREE_LOCALE_LINK_CANCEL_BTN&#34;:&#34;취소&#34;,&#34;COMMON_YEAR&#34;:&#34;년&#34;,&#34;REPORT_LAYER_SOCIAL_LOGIN_TXT&#34;:&#34;간편 로그인&#34;,&#34;HEADER_LOGIN&#34;:&#34;로그인&#34;,&#34;META_FEE_KW&#34;:&#34;PatentPia | 가격정책&#34;,&#34;COMMON_LEARN_MORE&#34;:&#34;바로가기&#34;,&#34;REPORT_WORD_DOWNLOAD&#34;:&#34;리포트 다운로드&#34;,&#34;HEADER_PROD&#34;:&#34;제품&#34;,&#34;REPORT_RE_LOCALE_COMMENT&#34;:&#34;기업이나 발명자의 명칭이 표시되지 않은 경우에는, 분석 정보 언어를 변경해 보세요.&#34;,&#34;REPORT_LAYER_LOGIN_HEADER_1&#34;:&#34;로그인을 해주세요.&#34;,&#34;REPORT_LAYER_LOGIN_HEADER_2&#34;:&#34;이 콘텐츠/메뉴는 로그인이 필요합니다.&#34;,&#34;REPORT_LAYER_INPUT_PASSWORD_PLACEHOLDER&#34;:&#34;비밀번호를 입력해주세요.&#34;,&#34;REPORT_APPLY_FILTER&#34;:&#34;필터 적용&#34;,&#34;REPORT_LAYER_LEVEL_ADMIN_INQUIRY&#34;:&#34;관리자에게 문의&#34;,&#34;REPORT_PATENT_COUNT&#34;:&#34;특허수&#34;,&#34;HEADER_FEE&#34;:&#34;요금&#34;,&#34;REPORT_ORDER_RESET&#34;:&#34;초기화&#34;,&#34;REPORT_LAUNCHER_TAB_DATA&#34;:&#34;데이터&#34;,&#34;REPORT_LAYER_EXPIRED_TEXT_INQUIRY_TITLE&#34;:&#34;유료 회원 등급별 메뉴/콘텐츠 접근 권한 문의&#34;,&#34;COMMON_SAVE_BTN&#34;:&#34;확인&#34;,&#34;REPORT_LAYER_INPUT_EMAIL_PLACEHOLDER&#34;:&#34;이메일을 입력해주세요.&#34;,&#34;REPORT_RELLOCALE_TITLE&#34;:&#34;관련 국가 선택&#34;,&#34;REPORT_LAYER_LOGIN_WITH_EMAIL&#34;:&#34;이메일로 로그인&#34;,&#34;REPORT_LAYER_LEVEL_WANT_MORE_INFO&#34;:&#34;유료 회원 등급별 메뉴/콘텐츠 접근 권한을 알고 싶으시면 <a href=\&#34;#none\&#34; ng-click=\&#34;moveContactPage(&#39;LEVEL&#39;, &#39;TEXT&#39;)\&#34;>이용문의<\/a>를 통해 상담 가능합니다.&#34;,&#34;REPORT_LIST_NUMBER&#34;:&#34;번호&#34;,&#34;REPORT_LAYER_TITLE&#34;:&#34;리포트 세부 설정&#34;,&#34;META_LOGIN_DESC&#34;:&#34;PatentPia에서는 구글,페이스북,링크드인등 다양한 소셜계정을 통해 로그인 가능합니다.&#34;,&#34;REPORT_CN_LOCALE_TXT&#34;:&#34;중국&#34;,&#34;REPORT_CLOSE_ALL&#34;:&#34;모두 닫기&#34;,&#34;COMMON_SEARCH_INPUT_RESEARCH&#34;:&#34;연구자를 입력해주세요.&#34;,&#34;REPORT_CATE_ALL&#34;:&#34;전체&#34;,&#34;HEADER_TUTORIAL&#34;:&#34;설명서&#34;,&#34;REPORT_LAYER_LOGIN_HEADER_3&#34;:&#34;로그인을 하시면 화면에서 *** 표시가 없어집니다.&#34;,&#34;REPORT_NEXT&#34;:&#34;다음&#34;,&#34;REPORT_NORMAL&#34;:&#34;일반&#34;,&#34;REPORT_ALL_PATENTS&#34;:&#34;전체&#34;,&#34;REPORT_LAYER_LEVEL_APPLY_FREE_TRIAL&#34;:&#34;일정 기간 사용해 볼 수 있는 trial ID가 필요한 분은 <a href=\&#34;#none\&#34; ng-click=\&#34;moveContactPage(&#39;LEVEL&#39;, &#39;TRIAL&#39;)\&#34;>trial ID 신청<\/a>을 클릭해 주세요.&#34;,&#34;META_MANUAL_KW&#34;:&#34;PatentPia | 인공지능(AI)과 빅데이터 기술이 결합된 차세대 특허(IP)-기술 검색-분석-리포트-콘텐츠 & 데이터 서비스 시스템&#34;,&#34;REPORT_CHART_SIZE_DEFAULT&#34;:&#34;기본&#34;,&#34;REPORT_ROW_SIZE&#34;:&#34;출력 개수 제한&#34;,&#34;REPORT_PORTFOLIO_NAME&#34;:&#34;포트폴리오 이름&#34;,&#34;META_LOGIN_KW&#34;:&#34;PatentPia | 로그인&#34;,&#34;REPORT_LAYER_EXPIRED_HEADER_1&#34;:&#34;회원님의 계정은&#34;,&#34;REPORT_EVENT_FIELD&#34;:&#34;이벤트/필드&#34;,&#34;REPORT_EDIT_PORTFOLIO&#34;:&#34;포트폴리오 편집하러 가기&#34;,&#34;REPORT_STATIC_LAUNCHER_TITLE&#34;:&#34;의 주요 콘텐츠 바로가기&#34;,&#34;REPORT_LAYER_EXPIRED_HEADER_2&#34;:&#34;유효 기간이 만료하였습니다&#34;,&#34;REPORT_OPEN_ALL&#34;:&#34;모두 열기&#34;,&#34;REPORT_CATEGORY&#34;:&#34;카테고리&#34;,&#34;COMMON_SEARCH_INPUT_AGENT&#34;:&#34;대리인을 입력해주세요.&#34;,&#34;REPORT_LAUNCHER_TAB_TECHNOLOGY&#34;:&#34;기술&#34;,&#34;REPL_MSG&#34;:&#34;정상&#34;,&#34;REPORT_TREE_LOCALE_LINK_APPLY_BTN&#34;:&#34;적용&#34;,&#34;REPORT_GRADE&#34;:&#34;등급&#34;,&#34;REPORT_SELECTED_PATENTS&#34;:&#34;선택&#34;,&#34;REPORT_LAYER_COUNT_TEXT&#34;:&#34;체크된 리포트 수&#34;,&#34;META_TECH_DESC&#34;:&#34;PatentPia Technology에서는 개별 기술 분야(기술 카테고리, 기술 키워드)별로 특화된 분석-평가-추천 콘텐츠가 제공됩니다. 기술 분야별로 IP 포트폴리오, 핵심 기업, 핵심 연구자 및 융합 가능성 높은 기술에 대한 추천 정보 서비스가 제공됩니다. 기술 카테고리별로 신규 발생-급성장-투자 확대 기술 키워드를 클릭만으로 검색-분석할 수 있습니다.&#34;,&#34;REPORT_LAYER_DEFAULT_TRIAL_INQUIRY_TITLE&#34;:&#34;이용문의&#34;,&#34;COMMON_SEARCH_AGENT&#34;:&#34;대리인&#34;,&#34;COMMON_MORE_INFO&#34;:&#34;자세히 보기&#34;,&#34;REPORT_PATENT&#34;:&#34;특허&#34;,&#34;REPORT_CHART_SIZE_EXPAND&#34;:&#34;확대&#34;,&#34;REPORT_SELECT&#34;:&#34;선택&#34;,&#34;REPORT_LAYER_SOCIAL_LOGIN_NOTICE&#34;:&#34;* naver, google, facebook, linkedin ID로도 로그인 가능합니다.&#34;,&#34;HEADER_MY_ACCOUNT&#34;:&#34;마이페이지&#34;,&#34;COMMON_SEARCH_EMERGE_GRADE&#34;:&#34;유망성 등급&#34;,&#34;REPORT_DATA_LANG_TITLE&#34;:&#34;분석 정보 언어&#34;,&#34;META_RSR_DESC&#34;:&#34;PatentPia Researcher에서는 연구자별로 맞춤화된 99가지의 특화된 분석-추천 콘텐츠가 제공됩니다. 기술 분야와 기업별로 핵심 연구자를 다양한 조건(수십 종의 평가 지표나 인종 등)으로 검색 및 분석할 수 있습니다.&#34;,&#34;REPORT_CATE_TECH&#34;:&#34;기술 찾기&#34;,&#34;REPORT_MENUTREE_NONE_ALERT&#34;:&#34;리포트를 제공할 수 없는 메뉴입니다.&#34;,&#34;REPORT_LAYER_NONE_ALERT&#34;:&#34;리포트를 선택해 주세요.&#34;,&#34;HEADER_CONTACT_SALES&#34;:&#34;영업팀 문의&#34;,&#34;META_MANUAL_DESC&#34;:&#34;PatentPia는 글로벌 특허(IP) 데이터에 인공지능(AI)과 빅데이터 기술이 결합된 차세대 특허 시스템입니다. 미래 유망 기술 및 신기술/급성장 기술을 효과적으로 검색하고 분석할 수 있습니다. 기술 분야별로 핵심 기업, 핵심 연구자 및 좋은 대리인을 검색하고, 분석하며, 추천 받을 수 있습니다.&#34;,&#34;REPORT_RE_LOCALE_TITLE&#34;:&#34;국가 선택&#34;,&#34;REPORT_JP_LOCALE_TXT&#34;:&#34;일본&#34;,&#34;COMMON_SEARCH_INPUT_CORP&#34;:&#34;기업을 입력해주세요.&#34;,&#34;COMMON_DAY&#34;:&#34;일&#34;,&#34;META_AG_DESC&#34;:&#34;PatentPia Law Firm에서는 전세계 대리인을 고객과 업무 기술 분야별로 검색-분석-평가할 수 있습니다. 대리인의 업무 분야별로 맞춤화된 국내 및 해외 잠재 고객 추천 및 해외 대리인 추천 정보가 제공됩니다.&#34;,&#34;COMMON_SEARCH_TO&#34;:&#34;까지&#34;,&#34;COMMON_SEARCH_BTN&#34;:&#34;검색하기&#34;,&#34;REPORT_LAYER_SIGN_UP_BTN_TXT&#34;:&#34;회원 가입 하기&#34;,&#34;COMMON_MODIFY_BTN&#34;:&#34;변경하기&#34;,&#34;REPORT_LAYER_SIGN_UP_NOTICE&#34;:&#34;* e-mail 및 비밀 번호만 입력하면 회원으로 가입할 수 있습니다.&#34;,&#34;REPORT_REFRESH&#34;:&#34;새로고침&#34;,&#34;REPORT_LAYER_OVER_ALERT&#34;:&#34;최대 10개까지 선택 가능합니다.&#34;,&#34;REPORT_LAUNCHER_TAB_SUBSTANCE&#34;:&#34;물질&#34;,&#34;REPORT_STATIC_COMMENT_LINK_TXT&#34;:&#34;데이터 보기&#34;,&#34;COMMON_MONTH&#34;:&#34;월&#34;,&#34;REPORT_STATIC_LAUNCHER_CLOSE_BTN&#34;:&#34;닫기&#34;,&#34;HEADER_MY_PORTFOLIO&#34;:&#34;마이 포트폴리오&#34;,&#34;REPORT_LAYER_EXPIRED_ACCOUNT_PERIOD&#34;:&#34;계정의 유효 기간&#34;,&#34;REPORT_KW_GROUP_TITLE&#34;:&#34;키워드 그룹 선택&#34;,&#34;REPORT_URL&#34;:&#34;URL&#34;,&#34;META_AG_KW&#34;:&#34;PatentPia Law Firm | 전세계 대리인(특허 법인/사무소)-고객-업무 기술 분야에 대한 검색-분석-평가-추천 시스템&#34;,&#34;REPORT_US_LOCALE_TXT&#34;:&#34;미국&#34;,&#34;META_FEE_DESC&#34;:&#34;PatentPia에서는 고객의 맞춤 니즈에 따라 차별화된 가격정책을 제공하고 있습니다.&#34;,&#34;REPORT_STATIC_LAUNCHER_MORE_BTN&#34;:&#34;더보기&#34;,&#34;COMMON_CANCEL_BTN&#34;:&#34;취소&#34;,&#34;REPORT_EXCEL_DOWNLOAD&#34;:&#34;엑셀 다운로드&#34;,&#34;REPORT_ADD_URL&#34;:&#34;선택한 폴더에 담기&#34;,&#34;REPORT_LAUNCHER_TAB_PRODUCT&#34;:&#34;제품&#34;,&#34;REPORT_LAYER_CLOSE_BTN_TXT&#34;:&#34;닫기&#34;,&#34;REPORT_LAYER_LEVEL_TEXT_INQUIRY_TITLE&#34;:&#34;유료 회원 등급별 메뉴/콘텐츠 접근 권한 문의&#34;,&#34;REPORT_SUBCATE_COUNT&#34;:&#34;하위 카테고리수&#34;,&#34;REPORT_LAYER_EXPIRED_WANT_MORE_INFO&#34;:&#34;유료 회원 등급별 메뉴/콘텐츠 접근 권한을 알고 싶으시면 <a href=\&#34;#none\&#34; ng-click=\&#34;moveContactPage(&#39;EXPIRED&#39;, &#39;TEXT&#39;)\&#34;>이용문의<\/a>를 통해 상담 가능합니다.&#34;,&#34;REPORT_SHARE&#34;:&#34;공유&#34;,&#34;HEADER_SUPPORT&#34;:&#34;고객지원&#34;,&#34;META_COMP_KW&#34;:&#34;PatentPia Company | 전세계 300만 기업/대학/기관별로 맞춤화된 특허(IP)-기술 검색-분석-평가-모니터링-추천 시스템&#34;,&#34;REPORT_TOTAL_COUNT&#34;:&#34;검색 결과&#34;,&#34;COMMON_SEARCH_MORE_THAN&#34;:&#34;이상&#34;,&#34;META_INQUIRY_DESC&#34;:&#34;PatentPia는 글로벌 특허(IP) 데이터에 인공지능(AI)과 빅데이터 기술이 결합된 차세대 특허 시스템입니다. 미래 유망 기술 및 신기술/급성장 기술을 효과적으로 검색하고 분석할 수 있습니다. 기술 분야별로 핵심 기업, 핵심 연구자 및 좋은 대리인을 검색하고, 분석하며, 추천 받을 수 있습니다.&#34;,&#34;COMMON_SEARCH_INCREASE_YEAR&#34;:&#34;연 단위 특허 증가율&#34;,&#34;META_OG_DESC&#34;:&#34;PatentPia는 글로벌 특허(IP) 데이터에 인공지능(AI)과 빅데이터 기술이 결합된 차세대 특허 시스템입니다. 미래 유망 기술 및 신기술/급성장 기술을 효과적으로 검색하고 분석할 수 있습니다. 기술 분야별로 핵심 기업, 핵심 연구자 및 좋은 대리인을 검색하고, 분석하며, 추천 받을 수 있습니다.&#34;,&#34;REPORT_FILE&#34;:&#34;파일&#34;,&#34;HEADER_SOLUTION&#34;:&#34;솔루션&#34;,&#34;COMMON_QUICK_SEARCH_PLACEHOLDER&#34;:&#34;Search&#34;,&#34;META_RSR_KW&#34;:&#34;PatentPia Researcher | 전세계 연구자(발명자, 4000만+)별로 맞춤화된 특허(IP)-기술 검색-분석-평가-추천 시스템&#34;}" object-name="locale_result" />
	
	<div class="report-container technology" ng-controller="NewWindowController">
		
		































































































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
		
	
		
		<div id="header_container" ng-init="setVariables()">
			
			<div class="search-layer-wrap" ng-class="{'on' : is_loading}">
				<div class="form-loader">
					<ul class="form-loading">
						<li></li>
						<li></li>
						<li></li>
					</ul>
				</div>
			</div>
			<div class="header">
				<div class="logo-area">
					<h1 ng-if="report_result.TOP_INFO.CORP_LOGO">
						<a ng-href="/report/reportResult.hs?INPUTITEM_VARSET=CRH&LOCALE={{locale}}&UI_LANG={{ui_lang}}&LANG={{report_result.REUSE_PARAM.LANG}}&MENUID_3DEPTH=&CRH=" >
						</a>
					</h1>
					<h2>
						<span>{{report_result.TOP_INFO.MAIN_TITLE}}</span>
						<div class="set">
							<span class="locale" ng-click="langLayerToggleCheck()" ng-init="setDefaultLocale('US','KO')">{{selected_locale | uppercase}}</span>
						</div>
						<span class="grade grade-{{report_result.TOP_INFO.GRADE_ORDER}}" ng-if="report_result.TOP_INFO.GRADE">{{report_result.TOP_INFO.GRADE}}</span>
					</h2>
				</div>
				<div class="powered">
					powered by<a href="/"><img src="/web/img/common/favi.ico">ipcast</a>
				</div>
				<div class="grade">{{report_result.TOP_INFO.GRADE}}</div>
			</div>
		</div>
		
		
		<div id="info_container">
			<div class="report-content-area">
				<div class="report-content">
					<div class="browsing-area" ng-show="report_result.CATEGORYDRILLDOWN_UI_EXIST_YN === 'Y'">
						<div class="header">
							<div class="type-select">
								<a href="javascript:void(0);" class="select">전체</a>
							</div>
							<div class="content-type-select">
								<a href="javascript:void(0);" ng-class="{'select' : sub_category_type === 'block'}" ng-click="sub_category_type = 'block'"><img src="/web/img/svg/block_type_ico.svg"></a>
								<a href="javascript:void(0);" ng-class="{'select' : sub_category_type === 'list'}" ng-click="sub_category_type = 'list'"><img src="/web/img/svg/list_type_ico.svg"></a>
							</div>
							<div class="array-btn-wrap">
								<a href="javascript:void(0);" sub-cate-order-condition="patNum">특허수</a>
								<a href="javascript:void(0);" sub-cate-order-condition="patGrade">등급</a>
								<a href="javascript:void(0);" sub-cate-order-condition="patSubCateNum">하위 카테고리수</a>
								<a href="javascript:void(0);" class="reset" sub-cate-order-condition="reset">초기화</a>
							</div>
						</div>
						<input type="checkbox" id="body_on_off_toggle" style="display: none;" checked>
						<label for="body_on_off_toggle" class="on-off-btn">
							<img class="down-img" src="/web/img/svg/down_b_ico.svg">
							<img class="up-img" src="/web/img/svg/up_b_ico.svg">
						</label>
						<div class="body">
							
							<div class="breadcrumb">
								<ul>
									<li>
										<a href="javascript:void(0);">All</a>
									</li>
									<li class="arrow">&gt;</li>
									<li>
										<a href="javascript:void(0);">{{report_result.REUSE_PARAM.LOCALE}}</a>
									</li>
									<li class="arrow" ng-repeat-start="parent_cate in report_result.PARENT_CATE_LIST">&gt;</li>
									<li ng-repeat-end>
										<a href="/report/reportResult.hs?{{parent_cate.TEXT_LINK_PARAM}}">{{parent_cate.CATE}}({{parent_cate.SUB_CNT | number}})</a>
									</li>
								</ul>
							</div>
							
							
							
							
							<ul class="category-list" ng-show="sub_category_type === 'block'">
								<li ng-if="!report_result.SUB_CATE_LIST || report_result.SUB_CATE_LIST.length === 0">목록이 없습니다</li>
								<li ng-repeat="subcate in report_result.SUB_CATE_LIST" ng-class="{'disable' : !subcate.PAT_NUM_TOT || subcate.PAT_NUM_TOT <= 0}">
									<span class="dot"></span>
									<a href="/report/reportResult.hs?{{subcate.TEXT_LINK_PARAM}}">{{subcate.CATE}}</a>
									<div class="label-wrap">
										<a ng-if="report_result.CATE_INFO.MENUID_3DEPTH && report_result.CATE_INFO.INPUTITEM_VARSET" href="/report/reportResult.hs?{{subcate.BUTTON_LINK_PARAM}}" target="_blank" class="view-btn" >
											<img src="/web/img/tech/report_ico.svg">
										</a>
										<span class="label">
											<span class="patent-num-tot">{{subcate.PAT_NUM_TOT | number}} / {{subcate.GRADE ? subcate.GRADE : '-'}} /</span>
											<span><span ng-show="subcate.SUB_CATE_CNT && subcate.SUB_CATE_CNT > 0">+</span>{{subcate.SUB_CATE_CNT | number}}</span>
										</span>
									</div>
								</li>
							</ul>
							
							
							<table class="h-table list-table" ng-show="sub_category_type === 'list'">
								<thead>
									<tr>
										<th>번호</th>
										<th>카테고리</th>
										<th>특허수</th>
										<th>등급</th>
										<th>하위 카테고리수</th>
									</tr>
								</thead>
								<tbody>
									<tr ng-if="!report_result.SUB_CATE_LIST || report_result.SUB_CATE_LIST.length === 0">
										<td colspan="5">목록이 없습니다</td>
									</tr>
									<tr ng-repeat="subcate in report_result.SUB_CATE_LIST">
										<td>{{$index + 1}}</td>
										<td class="category" ng-class="{'disable' : !subcate.PAT_NUM_TOT || subcate.PAT_NUM_TOT <= 0}">
											<a href="/report/reportResult.hs?{{subcate.TEXT_LINK_PARAM}}">{{subcate.CATE}}</a>
											<a ng-if="report_result.CATE_INFO.MENUID_3DEPTH && report_result.CATE_INFO.INPUTITEM_VARSET" href="/report/reportResult.hs?{{subcate.BUTTON_LINK_PARAM}}" target="_blank" class="view-btn">
												<img src="/web/img/tech/report_ico.svg">
											</a>
										</td>
										<td>{{subcate.PAT_NUM_TOT ? (subcate.PAT_NUM_TOT | number) : 0}}</td>
										<td>{{subcate.GRADE ? subcate.GRADE : '-'}}</td>
										<td>{{subcate.SUB_CATE_CNT ? '+ ' + subcate.SUB_CATE_CNT : 0}}</td>
									</tr>
								</tbody>
							</table>
							
						</div>
					</div>
					<div class="report" ng-init="setReportAnnotation()">
						
						<div class="report-header">
							<h3 class="content-title" ng-if="report_result.REPORT_LIST[0].HEAD_TITLE">
								<img src="/web/img/report/doc.png"><span class="title-area">{{report_result.REPORT_LIST[0].HEAD_TITLE}}</span>
							</h3>
							<span class="description" ng-if="report_result.REPORT_LIST[0].HEADTITLE_COMMENT_ONWEB">
								<img src="/web/img/common/more.png">
								<span ng-bind-html="report_result.REPORT_LIST[0].HEADTITLE_COMMENT_ONWEB"></span>
							</span>
						</div>
						<div class="content-box"
							ng-repeat="report in report_result.REPORT_LIST"
							ng-init="report_index = $index">
							<h4 class="detail-content-title" ng-if="report.SUB_TITLE">
								<img src="/web/img/report/chart.png">{{report.SUB_TITLE}}
							</h4>
							
							<div ng-include="'/web/template/new-window/new-window-tool-area.jsp'"></div>
							
							
							
							<div ng-if="report.DISPLAY_TYPE === 'CATEGORY'" ng-include="'/web/template/new-window/new-window-category.jsp'"></div>
							<div ng-if="report.DISPLAY_TYPE === 'TABLE'" ng-include="'/web/template/new-window/new-window-table.jsp'"></div>
							<div ng-if="report.DISPLAY_TYPE === 'LIST'" ng-include="'/web/template/new-window/new-window-list.jsp'"></div>
							
							
						</div>
						
						
					</div>
				</div>
			</div>
		</div>
	</div>
</body>


<script src="/web/js/business/report/new-window/new-window-report-controller.js"></script>
<script src="/web/js/business/report/new-window/new-window-report-service.js"></script>
	

<script type="text/javascript">
$(document).ready(function() {
	// angularJS 수동 bootstrap
	angular.bootstrap($('html').eq(0), ['ngMO']);
});
</script>
</html>