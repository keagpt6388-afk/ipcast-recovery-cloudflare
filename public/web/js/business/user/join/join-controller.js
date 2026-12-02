/*
  @description
    : join settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.user.join', 'checklist-model']);

/* ========================================================================================= */

/*
@description
	: join module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.user.join", ['ngMO.user.join.controller', 'ngMO.user.join.service']);

angular.module("ngMO.user.join.controller", []);
angular.module("ngMO.user.join.service", []);

/* ========================================================================================= */

/*
@description
	: join controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var join_controller = angular.module('ngMO.user.join.controller');

/* join controller */
var JoinController = function($scope, $window, focus, JoinService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	$scope.CONTEXT = CONTEXT;
	$scope.join_obj = {
	        "step_1" : {},
	        "step_2" : {},
	        "current_step" : 1
	};
	
	const ID_REGEXP = /^([a-z]|[A-Z]|[0-9]){6,40}$/gi;
	const NAME_REGEXP = /^[가-힣]{2,10}$/i;
	const PHONE_NUM_REGEXP = /^[0-9]{3}-{0,1}[0-9]{3,4}-{0,1}[0-9]{4}/;
	const EMAIL_REGEXP = /^(([^<>()\[\]\.,;:\s@\"]+(\.[^<>()\[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
	
	// 1단계 페이지 관련 변수 초기화
	$scope.initJoinStep1 = function() {
	    angular.extend($scope.join_obj.step_1, {
	        "is_agree_service" : false,
            "is_agree_polish" : false,
            "is_agree_all" : false,
	    });
	};
	
	// 2단계 페이지 관련 변수 초기화
	$scope.initJoinStep2 = function() {
	    angular.extend($scope.join_obj.step_2, {
	        "is_open_it_category_layer" : false,
	        "id" : '',
	        "is_try_check_id" : false,
	        "is_available_id" : false,
            "pw" : '',
            "check_pw" : '',
            "name" : '',
            "front_num_list": ['010','011','016','017','019','070'],
            "front_num" : '',
            "mid_num" : '',
            "back_num" : '',
            "front_email" : '',
            "back_email" : '',
            "back_email_list" : [
                 {
                     NAME : "naver.com",
                     VALUE : "naver.com"
                 },
                 {
                     NAME : "kakao.com",
                     VALUE : "kakao.com"
                 },
                 {
                     NAME : "hanmail.net",
                     VALUE : "hanmail.net"
                 },
                 {
                     NAME : "gmail.com",
                     VALUE : "gmail.com"
                 },
                 {
                     NAME : "nate.com",
                     VALUE : "nate.com"
                 },
                 {
                     NAME : "직접입력",
                     VALUE : ""
                 },
             ],
            "company_name" : '',
            "company_addr" : '',
            "company_addr_desc" : '',
            "selected_it_category_list" : [],
            "it_category_list" : [],
            "main_product" : '',
            "auth_number" : "",
            "is_send_auth_number" : false,
            "is_auth_number" : false,
            "is_invalid_auth_number" : false
	    });
	    
	    $scope.join_obj.step_2.front_num = $scope.join_obj.step_2.front_num_list[0];
	    $scope.join_obj.step_2.back_email_select = $scope.join_obj.step_2.back_email_list[0];
	    $scope.join_obj.step_2.back_email = $scope.join_obj.step_2.back_email_select.VALUE;
    };
    
	// 모두 동의 체크박스
	$scope.join_obj.step_1.changeAllCheck = function() {
	    var step = $scope.join_obj.step_1;
	    step.is_agree_service = step.is_agree_all;
	    step.is_agree_polish = step.is_agree_all;
	};
    
	// 개별 동의 체크박스
	$scope.join_obj.step_1.changeEachCheck = function() {
	    var step = $scope.join_obj.step_1;
	    step.is_agree_all = (step.is_agree_service && step.is_agree_polish);
	};
	
	// 아이디 입력값 변경 이벤트
	$scope.join_obj.step_2.changeId = function() {
	    $scope.join_obj.step_2.is_available_id = false;
	    $scope.join_obj.step_2.is_try_check_id = false;
	};
	
	// 아이디 중복체크 버튼 클릭
	$scope.join_obj.step_2.checkDuplicationId = function() {
	    var step_2 = $scope.join_obj.step_2;
	    if (!step_2.id && !step_2.id.trim()) {
	        $scope.alert_on('red', '아이디를 입력해주세요.');
	        $scope.join_obj.step_2.is_available_id = false;
	        return;
	    }
	    
	    // 아이디 형식 검증
	    
	    if (!step_2.id.trim().match(ID_REGEXP)) {
	        $scope.alert_on('red', '6자~40자 이내 영문/알파벳');
	        $scope.join_obj.step_2.is_available_id = false;
	        return;
	    }
	    
	    // 중복로딩 방지
        if ($scope.is_loading) return false;
        $scope.is_loading = true;
        
        // 회원가입
        JoinService.serviceCall({
            serviceUrl : "/join/checkDuplicationId.hs",
            userId : step_2.id.trim()
        }).then(function(response) {
            var result = response.result;
            
            // 로딩 변수 초기화
            $scope.is_loading = false;
            $scope.join_obj.step_2.is_try_check_id = true;
            
            if (result.REPL_CD === '000000') {
                $scope.join_obj.step_2.is_available_id = true;
                
            } else if (result.REPL_CD === '020202') {
                $scope.join_obj.step_2.is_available_id = false;
                
            } else {
                $scope.join_obj.step_2.is_available_id = false;
                $scope.alert_on('red', result.REPL_MSG);
            }
        });
	};
	
	// 이메일 selectbox 변경 이벤트
	$scope.join_obj.step_2.changeEmail = function() {
	    $scope.join_obj.step_2.back_email = $scope.join_obj.step_2.back_email_select.VALUE;
	};
	
	// IT 분류 레이어 open toggle
	$scope.join_obj.step_2.toggleFindItCategory = function(isOpen) {
	    $scope.join_obj.step_2.is_open_it_category_layer = isOpen || !$scope.join_obj.step_2.is_open_it_category_layer;
	    
	    // open 시 selected cate list 에 기존 선택한 cate list 덮어쓰기
	    if (isOpen) {
	        $scope.join_obj.step_2.selected_it_category_list = angular.copy($scope.join_obj.step_2.it_category_list);
	    }
	};
	
	// IT 분류 레이어 설정 버튼 클릭
	$scope.join_obj.step_2.setItCategoryList = function() {
	    $scope.join_obj.step_2.it_category_list = angular.copy($scope.join_obj.step_2.selected_it_category_list);
	    $scope.join_obj.step_2.toggleFindItCategory(false);
	};
	
	// IT 분류 삭제
    $scope.join_obj.step_2.removeItCategory = function(index) {
        $scope.join_obj.step_2.it_category_list.splice(index, 1);
    }
	
	// 회원가입 버튼 클릭
	$scope.clickJoinButton = function() {
	    
	    // 검증
        if (!$scope.nextStepValidation()) {
            return;
        }
		
		if (!confirm('회원가입을 진행하시겠습니까?')) {
			return false;
		}
		
		var step = $scope.join_obj.step_2;
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		$scope.is_loading = true;
		
		// 파라미터 셋팅
		var param_obj = {
	        serviceUrl : "/join/join.hs",
            userId : step.id.trim(),
            userPassword : step.pw.trim(),
            userName : step.name.trim(),
            phoneNum : step.phone_num.trim(),
            userEmail : step.email.trim(),
            companyName : step.company_name.trim(),
            companyAddr : step.company_addr.trim(),
            companyAddrDesc : step.company_addr_desc.trim(),
            itCategoryList : JSON.stringify(step.it_category_list),
            mainProduct : step.main_product.trim(),
		};
		
		// 회원가입
		JoinService.serviceCall(param_obj)
		.then(function(response) {
			var result = response.result;
			var aBox = response.aBox;
			
			if (result.REPL_CD === '000000') {
			    $scope.join_obj.current_step++; // 다음페이지 이동
				
			} else {
				$scope.alert_on('red', result.REPL_MSG);
			}
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	};
	
	// 인증번호 전송
	$scope.join_obj.step_2.sendAuthNum = function() {
	    
	    // 핸드폰번호 검증
	    var phone_num = $scope.join_obj.step_2.front_num + $scope.join_obj.step_2.mid_num + $scope.join_obj.step_2.back_num;
        if (!phone_num.match(PHONE_NUM_REGEXP)) {
            focus('mid_num')
            $scope.alert_on('red', "올바르지 않은 핸드폰번호입니다.");
            return;
        }
        
        // 중복로딩 방지
        if ($scope.is_loading) return false;
        $scope.is_loading = true;
        
        // 인증번호 전송
        JoinService.serviceCall({
            serviceUrl : "/join/sendAuthNum.hs",
            phoneNum : phone_num,
        })
        .then(function(response) {
            var result = response.result;
            var aBox = response.aBox;
            
            if (result.REPL_CD === '000000') {
                $scope.join_obj.step_2.auth_number = result.authNumber;
                $scope.join_obj.step_2.is_send_auth_number = true;
                $scope.join_obj.step_2.is_auth_number = false;
                
                // TODO 3분 timeout 걸기
                
            } else {
                $scope.alert_on('red', result.REPL_MSG);
            }
            
            // 로딩 변수 초기화
            $scope.is_loading = false;
        });
	};
	
	// 핸드폰번호 변경 시 인증여부 설정
	$scope.join_obj.step_2.changePhoneNum = function() {
	    
	    // 이미 전송했던 적이 있는 경우
	    if ($scope.join_obj.step_2.is_send_auth_number) {
	        $scope.join_obj.step_2.is_send_auth_number = false;
	        $scope.join_obj.step_2.is_auth_number = false;
	    }
	};
	
	// 인증번호 확인 버튼 클릭
	$scope.join_obj.step_2.confirmAuthNumber = function() {
	    // 입력한 인증번호와 생성된 인증번호 비교
	    $scope.join_obj.step_2.is_invalid_auth_number = $scope.join_obj.step_2.auth_number !== $scope.join_obj.step_2.check_auth_number;
	    
	    if (!$scope.join_obj.step_2.is_invalid_auth_number) {
	        $scope.join_obj.step_2.is_auth_number = true;
	    }
	};
	
	// 인증번호 재전송 버튼 클릭
	$scope.join_obj.step_2.resendAuthNumber = function() {
	    $scope.join_obj.step_2.sendAuthNum();
	};
	
	// 다음으로 이동 버튼 클릭
    $scope.nextStep = function() {
        // 검증
        if (!$scope.nextStepValidation()) {
            return;
        }
    
        $scope.join_obj.current_step === 3 ? '' : $scope.join_obj.current_step++;
    };
    
    // 다음으로 이동 버튼 검증
    $scope.nextStepValidation = function() {
        var current_step = $scope.join_obj.current_step;
        var is_valid = true;
        switch (current_step) {
            case 1: // 이용약관
                var step_1 = $scope.join_obj.step_1;
                if (!step_1.is_agree_all) {
                    $scope.alert_on('red', '약관을 모두 동의해주세요.');
                    is_valid = false;
                }
                break;
            case 2: // 회원정보입력 (사실상 회원가입 검증)
                // form validation
                var form_error_obj = $scope.joinForm.$error;
                
                // 빈칸 validation
                if (form_error_obj.required != undefined && form_error_obj.required.length > 0) {
                    var focus_required_obj = form_error_obj.required[0];
                    var focus_el = angular.element(document.getElementsByName(focus_required_obj.$name));
                    
                    $scope.alert_on('red', focus_el.attr('title') + " 입력 값은 필수입니다.");
                    focus_el.focus();
                    
                    is_valid = false;
                    break;
                }
                
                // pattern validation
                if (form_error_obj.pattern != undefined && form_error_obj.pattern.length > 0) {
                    var focus_pattern_obj = form_error_obj.pattern[0];
                    var focus_el = angular.element(document.getElementsByName(focus_pattern_obj.$name));
                    $scope.alert_on('red', focus_el.attr('title') + " 입력 값의 형식을 다시 확인해주세요.");
                    focus_el.focus();
                    is_valid = false;
                    break;
                }
                
                // 아이디 중복체크 확인
                if (!$scope.join_obj.step_2.is_available_id) {
                    focus('id')
                    $scope.alert_on('red', "아이디 중복체크를 해주세요.");
                    is_valid = false;
                    break;
                }
                
                // 비밀번호 & 비밀번호 확인 값 일치하는 지 확인
                if ($scope.join_obj.step_2.pw.trim() != $scope.join_obj.step_2.check_pw.trim()) {
                    focus('pw')
                    $scope.alert_on('red', "비밀번호와 비밀번호 확인 값은 일치해야 합니다.");
                    is_valid = false;
                    break;
                }
                
                // 이름 형식 검증
                if (!$scope.join_obj.step_2.name || !$scope.join_obj.step_2.name.trim() || !$scope.join_obj.step_2.name.trim().match(NAME_REGEXP)) {
                    focus('name')
                    $scope.alert_on('red', "올바르지 않은 이름입니다. (2~10자 한글만 가능)");
                    is_valid = false;
                    break;
                }
                
                // 핸드폰번호 검증
                $scope.join_obj.step_2.phone_num = $scope.join_obj.step_2.front_num + '-' + $scope.join_obj.step_2.mid_num + '-' + $scope.join_obj.step_2.back_num;
                if (!$scope.join_obj.step_2.phone_num.match(PHONE_NUM_REGEXP)) {
                    focus('mid_num')
                    $scope.alert_on('red', "올바르지 않은 핸드폰번호입니다.");
                    is_valid = false;
                    break;
                }
                
                // 핸드폰번호 검증 여부
                if (!$scope.join_obj.step_2.is_auth_number) {
                    focus('mid_num')
                    $scope.alert_on('red', "핸드폰번호 인증을 완료해주세요.");
                    is_valid = false;
                    break;
                }
                
                // 이메일 형식 검증
                $scope.join_obj.step_2.email = $scope.join_obj.step_2.front_email + '@' + $scope.join_obj.step_2.back_email;
                if (!$scope.join_obj.step_2.email || !$scope.join_obj.step_2.email.trim() || !$scope.join_obj.step_2.email.match(EMAIL_REGEXP)) {
                    focus('front_email')
                    $scope.alert_on('red', "올바르지 않은 이메일입니다.");
                    is_valid = false;
                    break;
                }
                
                // IT 분류 선택 여부 검증
                if ($scope.join_obj.step_2.it_category_list.length === 0) {
                    $scope.alert_on('red', "IT 분류를 1개이상 선택해주세요.");
                    is_valid = false;
                    break;
                }
                
                break;
        
            default:
                break;
        }
        
        return is_valid;
    };
    
	
};

join_controller.controller('JoinController', ['$scope', '$window', 'focus', 'JoinService', JoinController]);

// IT 분류 카테고리 handler
join_controller.directive('itCategory', function() {
   return function(scope, el, attrs) {
       
       // 초기화
       var name = attrs['itCategory'];
       scope.join_obj.step_2['is_open_' + name] = true;
       
       el.on('click', function(evt) {
           evt.preventDefault();
           evt.stopPropagation();
           
           scope.join_obj.step_2['is_open_' + name] = !scope.join_obj.step_2['is_open_' + name];
           scope.$apply();
       });
   } 
});

// 다음 우편번호 찾기 버튼 클릭 이벤트
join_controller.directive('daumSearchAddrBtn', ['$compile', function($compile) {
    return function(scope, element, attrs) {
        element.on('click', function() {
            new daum.Postcode({
                oncomplete: function(data) {
                    // 팝업에서 검색결과 항목을 클릭했을때 실행할 코드를 작성하는 부분.
            
                    // 도로명 주소의 노출 규칙에 따라 주소를 조합한다.
                    // 내려오는 변수가 값이 없는 경우엔 공백('')값을 가지므로, 이를 참고하여 분기 한다.
                    var fullRoadAddr = data.roadAddress; // 도로명 주소 변수
                    var extraRoadAddr = ''; // 도로명 조합형 주소 변수
            
                    // 법정동명이 있을 경우 추가한다. (법정리는 제외)
                    // 법정동의 경우 마지막 문자가 "동/로/가"로 끝난다.
                    if(data.bname !== '' && /[동|로|가]$/g.test(data.bname)){
                        extraRoadAddr += data.bname;
                    }
                    // 건물명이 있고, 공동주택일 경우 추가한다.
                    if(data.buildingName !== '' && data.apartment === 'Y'){
                       extraRoadAddr += (extraRoadAddr !== '' ? ', ' + data.buildingName : data.buildingName);
                    }
                    // 도로명, 지번 조합형 주소가 있을 경우, 괄호까지 추가한 최종 문자열을 만든다.
                    if(extraRoadAddr !== ''){
                        extraRoadAddr = ' (' + extraRoadAddr + ')';
                    }
                    // 도로명, 지번 주소의 유무에 따라 해당 조합형 주소를 추가한다.
                    if(fullRoadAddr !== ''){
                        fullRoadAddr += extraRoadAddr;
                    }
                    
                    var variables = attrs.daumSearchAddrBtn.split(','); // 저장할 변수 목록 [우편번호, 주소]
                    
                    scope.$apply(function() {
                        scope.join_obj.step_2.company_addr = '(' + data.zonecode + ') ' + fullRoadAddr;
                        scope.join_obj.step_2.company_addr_desc = '';
                    });
                }
            }).open();
        });
    };
    
}]);