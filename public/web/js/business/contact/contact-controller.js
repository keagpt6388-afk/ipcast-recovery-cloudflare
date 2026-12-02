/*
  @description
    : contact settings
    : 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module('ngMO' , ['ngRoute','ngMO.common','ngMO.contact']);

/* ========================================================================================= */

/*
@description
	: contact module
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
angular.module("ngMO.contact", ['ngMO.contact.controller', 'ngMO.contact.service']);

angular.module("ngMO.contact.controller", []);
angular.module("ngMO.contact.service", [ 'ngFileUpload' ]);

/* ========================================================================================= */

/*
@description
	: contact controller
	: 모듈의 독립성을 위해 Plain Oriented JavaScript Object를 지향.
*/
var contact_controller = angular.module('ngMO.contact.controller');

/* contact controller */
var ContactController = function($scope, $window, $interval, $timeout, $filter, ContactService) {
	
	// 변수 초기화
	$scope.is_loading = false;
	
	//파일 첨부하기 txt
	var ui_file_alert = $scope.locale_result.CONTACT_PROPOSAL_ATTACH_LABEL;
	
	// 페이지 로딩 메소드
	$scope.setContactPage = function(){
		
		// 중복 로딩 방지
	    if($scope.is_loading) { 
	    	return false;
	    }
	    
		$scope.is_loading = true;
		
		//URL 리스트 초기화
		$scope.inquiry_url_list = [ 
			{'TXT' : undefined}
			];

		$scope.inquiry_type_list = [];
		$scope.org_type_list =[];
		
		var param_obj = {
			serviceUrl : '/contact/getInquiryFormInfo.hs' // 서비스 URL
		};	
		
		ContactService.getInquiryFormInfo(param_obj)
		.then(function(response){
			var result = response.result;
			var aBox = response.aBox;
			
			// 로딩 변수 초기화
			$scope.is_loading = false;
			
			if (result.REPL_CD === '000000') {
				
				// commonCode의 문의 유형을 가져옴
				for (var code_index in result.inquiryTypeList) {
					var type_obj = {
						PARAM : result.inquiryTypeList[code_index].PARAM,
						VALUE : result.inquiryTypeList[code_index].KEY,
						NAME : $scope.locale_result[result.inquiryTypeList[code_index].VALUE],
						IS_SHOW : result.inquiryTypeList[code_index].IS_SHOW
					};
					$scope.inquiry_type_list.push(type_obj);	
				}
				$scope.inquiry_type = $scope.inquiry_type_list[0].value;
				
				// commonCode의 기업 유형을 가져옴
				for (var code_index in result.orgTypeList) {
					var type_obj = {
						VALUE : result.orgTypeList[code_index].KEY,
						NAME : $scope.locale_result[result.orgTypeList[code_index].VALUE],
					};
					$scope.org_type_list.push(type_obj);	
				}
				$scope.org_type = $scope.org_type_list[0].value;
				
				//URL에 inquiryType PARAMETER가 있을시 
				if($scope.aBox.inquiryType){
					var inquiryType_obj = $filter('filter') ($scope.inquiry_type_list, { PARAM : $scope.aBox.inquiryType }) [0];
					
					if(inquiryType_obj){
						$scope.inquiry_type = inquiryType_obj.VALUE;
						$scope.changeInquiryType($scope.inquiry_type);
				
					} else {
						$scope.inquiry_type = $scope.inquiry_type_list[0].value;
					}
				} else {
					$scope.inquiry_type = $scope.inquiry_type_list[0].value;
				}
				
				//URL에 inquiryTitle PARAMETER가 있을시 
				if($scope.aBox.inquiryTitle){
					$scope.service_inquiry_title = $scope.aBox.inquiryTitle;
					$scope.normal_inquiry_title = $scope.aBox.inquiryTitle;
					$scope.subscribe_inquiry_title = $scope.aBox.inquiryTitle;
				}
				
				//URL에 URL PARAMETER가 있을시 
				if($scope.aBox.inquiryUrl){
					$scope.inquiry_url_list[0] = {'TXT' : $scope.aBox.inquiryUrl };
				}
				
			} else {
				alert(utfDecode(response.REPL_MSG));
			}
			
		});
		
		$scope.is_loading = false;
	}	
	
	
	//문의 유형 변경 이벤트 처리
	$scope.changeInquiryType = function(_selectValue){
		//기존 유형
		var origin_selected_obj = $filter('filter') ($scope.inquiry_type_list, { IS_SHOW : true }) [0];
		
		// 선택한 유형
		$scope.select_obj = $filter('filter') ($scope.inquiry_type_list, { VALUE : _selectValue }) [0];
		
		// 같은 경우  로직 중단
		if ($scope.select_obj.VALUE === origin_selected_obj.VALUE) {
			return false;
		}
		
		// 기존 유형 HIDE
		origin_selected_obj.IS_SHOW = false;
		
		// 선택한 유형 SHOW
		$scope.select_obj.IS_SHOW = true;
	};
	
	
	// 첨부파일 변경 시 파일명 변경 함수
	$scope.changeAttachFileInfo = function(file) {
		if (file == null) {
			$scope.inquiry_file = null; // 파일 설정
			$scope.locale_result.CONTACT_PROPOSAL_ATTACH_LABEL = ui_file_alert; // 파일명 설정
		} else {
			$scope.inquiry_file = file; // 파일 설정
			$scope.locale_result.CONTACT_PROPOSAL_ATTACH_LABEL = file.name; // 파일명 설정
		}
	};
	
	// 메인 URL 삭제 버튼 클릭시 TEXT 클리어
	$scope.textClear = function(){
		$scope.inquiry_url_list[0].TXT = undefined;
	}
	
	// URL 추가 버튼 클릭
	$scope.plusUrl = function() {
		$scope.inquiry_url_list.push( {'TXT' : undefined} );
	};
	
	// URL 삭제 버튼 클릭
	$scope.minusUrl = function(index) {
		// 인덱스에서 삭제
		$scope.inquiry_url_list.splice(index, 1);
	};
	
	//문의 검증
	$scope.verification = function(){
		//문의 유형 검증
		if(!$scope.inquiry_type){
			$scope.alert_on('red', '문의 유형을 선택해주세요.');
			return false;
		}
		
		//문의 유형 = 서비스 일경우  검증
		if($scope.inquiry_type === 'SERVICE'){
			if(!$scope.service_inquiry_title){
				$scope.alert_on('red', '제목은(는) 필수 입력값입니다.');
				return false;
			}
			if(!$scope.service_inquiry_content){
				$scope.alert_on('red', '내용은(는) 필수 입력값입니다.');
				return false;
			}
			
			
			if($scope.inquiry_file){
				
				var fileName = $scope.inquiry_file.name;
				var fileSize = $scope.inquiry_file.size;
				var extent = fileName.substring(fileName.lastIndexOf('.')+1).toUpperCase();
				var agree_extent_list =['PDF', 'DOC', 'DOCX', 'PPT', 'PPTX', 'GUL', 'GIF', 'JPG', 'PNG', 'ZIP', 'TXT'];
				
				//파일 확장자 검증
				if(!agree_extent_list.includes(extent)){
					$scope.alert_on('red', '파일 확장자를 확인 해주세요.');
					return false;
				}
				
				// 파일 용량 검증
				if(fileSize > 20971520){
					$scope.alert_on('red', '파일 크기를 확인 해주세요.');
					return false;
				}
			}
		}
		// 문의 유형 = 구독 일경우  검증 
		else if($scope.inquiry_type === 'SUBSCRIBE'){
			
			if(!$scope.subscribe_inquiry_title){
				$scope.alert_on('red', '제목은(는) 필수 입력값입니다.');
				return false;
			}
			
			if($scope.inquiry_url_list.length > 0){
				for(var i = 0; i<$scope.inquiry_url_list.length; i++){
					if (!$scope.inquiry_url_list[i] || !$scope.inquiry_url_list[i].TXT) {
						$scope.alert_on('red', '대표URL'+(i+1)+'값을 입력해주세요.');
						return false;
					}
				}
			}
			
			if(!$scope.subscribe_inquiry_content){
				$scope.alert_on('red', '내용은(는) 필수 입력값입니다.');
				return false;
			}
		}
		//문의 유형 = 이용 일경우  검증 
		else {
			if(!$scope.normal_inquiry_title){
				$scope.alert_on('red', '제목은(는) 필수 입력값입니다.');
				return false;
			}
			if(!$scope.normal_inquiry_content){
				$scope.alert_on('red', '내용은(는) 필수 입력값입니다.');
				return false;
			}
		}
		
		
		// 전화 번호, 이메일 입력 값 검증
		var pattern_error_list = $scope.inquiryForm.$error.pattern;
		if (pattern_error_list != undefined && pattern_error_list.length > 0) {
			var error_el = angular.element(pattern_error_list[0].$$element[0]);
			$scope.alert_on('red', error_el.attr('title') + ' 입력 값을 다시 확인해주세요.');
			error_el.focus();
			
			return false;
		}
		
		//업체 정보 검증
		if(!$scope.org_type){
			$scope.alert_on('red', '업체 유형을 선택해주세요.');
			return false;
		}
		if(!$scope.org_name){
			$scope.alert_on('red', '업체명은(는) 필수 입력값입니다.');
			return false;
		}
		if(!$scope.mng_name){
			$scope.alert_on('red', '담당자명은(는) 필수 입력값입니다.');
			return false;
		}
		if(!$scope.mng_phone_no){
			$scope.alert_on('red', '전화번호은(는) 필수 입력값입니다.');
			return false;
		}
		if(!$scope.mng_email){
			$scope.alert_on('red', '메일주소은(는) 필수 입력값입니다.');
			return false;
		}
		
		//개인정보 수집 및 이용에 대한 안내 동의 검증
		if(!$scope.agreement01){
			$scope.alert_on('red', '01 개인정보 수집 및 이용에 동의는 필수 입니다.');
			return false;
		}
		
		if(!$scope.agreement02){
			$scope.alert_on('red', '02 개인정보 수집 및 이용에 동의는 필수 입니다.');
			return false;
		}
	 	
		$scope.confirm_alert_on('addInquiryCallBack', '문의를 등록하시겠습니까?');
		
		
	};
	
	// 문의 유형에 따라서 메서드 실행
	$scope.addInquiryCallBack = function() {
		
		if($scope.inquiry_type ==='SERVICE'){
			$scope.addServiceInquiry();
			
		} else if ($scope.inquiry_type ==='SUBSCRIBE'){
			$scope.addSubscribeInquiry();
			
		} else if ($scope.inquiry_type ==='NORMAL'){
			$scope.addNormalInquiry();
		}
	} ;
	
	//서비스 제휴 문의 등록
	$scope.addServiceInquiry = function(){
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
					
			serviceUrl : '/contact/setServiceInquiry.hs', // 서비스 URL
			inquiryType : $scope.inquiry_type,
			inquiryTitle: $scope.service_inquiry_title,
			inquiryContent: $scope.service_inquiry_content,
			inquiryFile: $scope.inquiry_file,
			orgType: $scope.org_type,
			orgName: $scope.org_name,
			mngName: $scope.mng_name,
			mngPhoneNo: $scope.mng_phone_no,
			mngEmail : $scope.mng_email
			
			
		};	
			
		ContactService.setServiceInquiry(param_obj)
		.then(function(response){
			if (response.REPL_CD === '000000') {
				$scope.alert_on('green', '문의가 등록되었습니다.');
				
				// 홈으로 페이지 이동
				setTimeout(function() { 
					$window.location.href = CONTEXT.HOME+'/index.hs' ;
				 }, 500);
				
				
			} else {
				alert(utfDecode(response.REPL_MSG));
			}

			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	}
	
	//이용 문의 등록
	$scope.addNormalInquiry = function(){
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
					
			serviceUrl : '/contact/setInquiry.hs', // 서비스 URL
			inquiryType : $scope.inquiry_type,
			inquiryTitle: $scope.normal_inquiry_title,
			inquiryContent: $scope.normal_inquiry_content,
			orgType: $scope.org_type,
			orgName: $scope.org_name,
			mngName: $scope.mng_name,
			mngPhoneNo: $scope.mng_phone_no,
			mngEmail : $scope.mng_email
			
			
		};	
			
		ContactService.setInquiry(param_obj)
		.then(function(response){
			if (response.REPL_CD === '000000') {
				$scope.alert_on('green', '문의가 등록되었습니다.');
				
				// 홈으로 페이지 이동
				setTimeout(function() { 
					$window.location.href = CONTEXT.HOME+'/index.hs' ;
				 }, 500);
				
			} else {
				alert(utfDecode(response.REPL_MSG));
			}

			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	}
	
	//유료 구독 문의 등록
	$scope.addSubscribeInquiry = function(){
		
		// 중복로딩 방지
		if ($scope.is_loading) return false;
		
		$scope.is_loading = true;
		
		var param_obj = {
					
			serviceUrl : '/contact/setInquiry.hs', // 서비스 URL
			inquiryType : $scope.inquiry_type,
			inquiryTitle: $scope.subscribe_inquiry_title,
			inquiryUrlListJson : angular.toJson($scope.inquiry_url_list),
			inquiryContent: $scope.subscribe_inquiry_content,
			orgType: $scope.org_type,
			orgName: $scope.org_name,
			mngName: $scope.mng_name,
			mngPhoneNo: $scope.mng_phone_no,
			mngEmail : $scope.mng_email
		
		};
		
		ContactService.setInquiry(param_obj)
		.then(function(response){
			if (response.REPL_CD === '000000') {
				$scope.alert_on('green', '문의가 등록되었습니다.');
				
				// 홈으로 페이지 이동
				setTimeout(function() { 
					$window.location.href = CONTEXT.HOME+'/index.hs' ;
				 }, 500);
				
			} else {
				alert(utfDecode(response.REPL_MSG));
			}

			// 로딩 변수 초기화
			$scope.is_loading = false;
		});
	}
};


contact_controller.controller('ContactController', ['$scope', '$window','$interval','$timeout', '$filter', 'ContactService', ContactController]);

//file input change event directive
contact_controller.directive('onFileChange', function() {
	return {
		restrict: 'A',
		link: function(scope, element, attrs, ngModel) {
			var on_change_handler = scope.$eval(attrs.onFileChange);
			
			element.on('change', function() {
				scope.$apply(function() {
					var file = element[0].files[0];
					on_change_handler(file);
				});
			});
		}
	};
});