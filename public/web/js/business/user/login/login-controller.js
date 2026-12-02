/*
  @description
    : login settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
 */
angular.module('ngMO', [ 'ngRoute', 'ngMO.common', 'ngMO.user.login' ]);

/* ========================================================================================= */

/*
 * @description : login module : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를
 * 지향.
 */
angular.module("ngMO.user.login", [ 'ngMO.user.login.controller', 'ngMO.user.login.service' ]);
angular.module("ngMO.user.login.controller", []);
angular.module("ngMO.user.login.service", []);

/* ========================================================================================= */

/*
 * @description : login controller : 모듈의 독립성을 위해 Plain Oriented JavaScript
 * Object를 지향.
 */
var login_controller = angular.module('ngMO.user.login.controller');

/* login controller */
var LoginController = function($scope, $window, focus, LoginService) {

	// 변수 초기화
	$scope.is_loading = false;
	$scope.report_result_referer = '';
	$scope.CONTEXT = CONTEXT; // [복구] 공통 헤더 로고({{CONTEXT.IMG}}) 경로용. 누락 시 로고 img src 가 비어 깨져 보임
	focus('login_id');
	
	// referer 값 설정
	$scope.setReportResultReferer = function(report_result_referer) {
		$scope.report_result_referer = report_result_referer;
	};
	
	
	// 로그인 버튼 클릭
	$scope.clickLoginButton = function() {
		// validation
		var form_error_obj = $scope.loginForm.$error;

		// 빈칸 validation
		if (form_error_obj.required != undefined
				&& form_error_obj.required.length > 0) {
			var focus_required_obj = form_error_obj.required[0];
			var focus_el = angular.element(document.getElementsByName(focus_required_obj.$name));
			
			$scope.alert_on('red', focus_el.attr('title') + " 입력 값은 필수입니다.");
			focus_el.focus();

			return false;
		}

		// 중복로딩 방지
		if ($scope.is_loading)
			return false;

		$scope.is_loading = true;

		// 로그인
		LoginService.login({
			loginId : $scope.login_id.trim(),
			loginPassword : $scope.login_password.trim(),
			reportResultReferer : $scope.report_result_referer
		}).then(function(response) {
			var result = response.result;
			var aBox = response.aBox;

			if (result.REPL_CD === '000000') {
				// referrer가 있으면 이전페이지 없으면 메인페이지로 이동
				if (aBox.reportResultReferer) {
					$window.location.href = aBox.reportResultReferer;
				} else {
					$window.location.href = CONTEXT.HOME + '/';
				}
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
		LoginService.googleSignInCallback({
			googleIdToken : id_token,
			reportResultReferer : $scope.report_result_referer
		}).then(function(response) {
			var result = response.result;
			var aBox = response.aBox;

			if (result.REPL_CD === '000000') {
				// referrer가 있으면 이전페이지 없으면 메인페이지로 이동
				if (aBox.reportResultReferer) {
					$window.location.href = aBox.reportResultReferer;
				} else {
					$window.location.href = CONTEXT.HOME + '/';
				}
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
				
		LoginService.faceBookSignInCallback({
			'accessToken' : accessToken,
			'reportResultReferer' : $scope.report_result_referer
		}).then(function(response){			
			var aBox = response.aBox;
			var result = response.result;
			
			if(result.REPL_CD == "000000") {				
				// referrer가 있으면 이전페이지 없으면 메인페이지로 이동
				if (aBox.reportResultReferer) {
					$window.location.href = aBox.reportResultReferer;
				} else {
					$window.location.href = CONTEXT.HOME + '/';
				}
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
				
		LoginService.linkedinInit({			
				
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
				
		LoginService.linkedinSignInCallbackByOauth({
			'snsKey' : id,
			'snsEmail' : email,
			'snsName' : name,
			'reportResultReferer' : $scope.report_result_referer
		}).then(function(response){
			
			var aBox = response.aBox;
			var result = response.result;
			
			if(result.REPL_CD == "000000") {				
				// referrer가 있으면 이전페이지 없으면 메인페이지로 이동
				if (aBox.reportResultReferer) {
					$window.location.href = aBox.reportResultReferer;
				} else {
					$window.location.href = CONTEXT.HOME + '/';
				}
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
	
};

	// google sign-in init 함수
	var google_signin_init = function(client_id) {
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
	
		/*
			connected - 사용자가 Facebook에 로그인하고 앱에 로그인했습니다.
			not_authorized - 사용자가 Facebook에는 로그인했지만 앱에 로그인하지 않았습니다.
			unknown - 사용자가 Facebook에 로그인하지 않았으므로 앱에 로그인했는지 알 수 없습니다. 또는 이전에 FB.logout()이 호출되었으므로 Facebook에 연결할 수 없습니다.
		*/
		document.getElementById('facebook').onclick = function() {
					
			FB.login(function(response) {
				if(response.status ==='connected'){						
					angular.element('#facebook').scope().faceBookSignInCallback(FB.getAuthResponse().accessToken);				
				}else if(response.status === 'not_authorized'){
					
				}else{
					
				}
			},{scope: 'email'})
		}
	};
	
login_controller.controller('LoginController', [ '$scope', '$window', 'focus', 'LoginService', LoginController ]);

/*
 * popup directive
 * url : 이동할 url
 * dimensions : 팝업 속성값
 * callback : 콜백 함수 
 */
login_controller.directive("popup", function($window){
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