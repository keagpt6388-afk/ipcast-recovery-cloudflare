































































































<!DOCTYPE html>
<html>
<head>



































































































	
	
		
	
	
	


<link rel="canonical" href="/error/error500.hs">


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
  CANONICAL : '/error/error500.hs',
  LUANHCER_URL: ''
};

// js에서 사용할 SESSION 설정
var SESSION = {
	LOGIN_PUBLIC_SEQ : ''
};
</script>


<meta name="title" content="IPCAST">
<meta name="subject" content="IPCAST">
<meta name="keywords" content="특허, 특허분석">
<meta name="description" content="특허, 특허분석">
<meta property="og:title" content="IPCAST">
<meta property="og:description" content="특허, 특허분석">

<title>IPCAST - Error</title>

<link type="text/css" rel="stylesheet" href="/web/css/common/error.css">
</head>
<body>
	<div class="ipoffice-container">
		<div id="info_container">
			<div class="error-area-wrap">
				<div class="error-area">
					<img src="/web/img/common/error.svg" class="error-img">
					<h2>요청하신 페이지를 찾을 수 없습니다.</h2>
					<p>이용에 불편을 드려 죄송합니다.<br>찾으시는 페이지는 주소를 잘못 입력하였거나 삭제된 페이지 입니다.<br>주소를 다시 한 번 확인해 주시기 바랍니다.</p>
					<div class="btn-wrap">
						<a href="javascript:;" class="prev-page-btn" onclick="goBack()">이전 페이지</a>
						<a href="/" class="home-btn">홈으로</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</body>


<script type="text/javascript">
	function goBack() {
		// 뒤로 갈 히스토리가 있고 우리 시스템에서 링크를 통해 유입된 경우
		if (document.referrer && document.referrer.indexOf(location.host) !== -1) {
			history.back(); // 뒤로 이동
		}
		// 히스토리가 없거나 링크가 아닌 URL을 통해 직접적으로 유입된 경우
		else {
			location.href = CONTEXT.HOME + '/'; // 메인페이지로 이동
		}
	};
</script>
</html>