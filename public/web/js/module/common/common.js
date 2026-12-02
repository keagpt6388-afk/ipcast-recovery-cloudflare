/**
 * <pre>
 *   Page move function
 * </pre>
 * @author Jong Pil Kim
 * @since 2013. 08. 20
 * @param movePage : Move Page Number
 */
 getPage = function(movePage) {
	var form = $('form');
	form.find('#num').val(movePage);
	form.attr({'method':'POST','action':form.find('#action').val()});	
	form.submit();
 };
 
 /**
  * <pre>
  *   Type 별 Data 검증
  * </pre>
  * @author Jong Pil Kim
  * @since 2013. 08. 27
  * @param type : 검증 유형, data : 검증 값
  */
 typeCheck = function(type, data){
 	
 	var result = false;
 	switch (type) {
 		case 'emailCheck'	:	
 			var emailReg = /(\w+\.)*\w+\@(\w+\.)+\w+/;
 			if(!emailReg.test(data)){
 				result =  false;
 			}else{
 				result =  true;
 			}
 		break;
 		
 		case 'koreanStrCheck' :
 			var hangulReg = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/;
 			if(hangulReg.test(data)){
 				result = true;	
 			}else {
 				result = false;	
 			}
 		break;
 		
 		case 'numEngCheck' :
 			var hangulReg = /[a-zA-Z0-9]/;
 			if(!hangulReg.test(data)){
 				result = false;	
 			}else {
 				result = true;	
 			}
 		break;
 	
 		case 'regNumCheck' :
 			weight = new Array(2,3,4,5,6,7,8,9,2,3,4,5);
 			totalsum = 0;	
 			parity = 0;
 			genderNumber = parseInt(data.charAt(6));
 			if(data.length != 13){
 				return false;
 			}
 			for(var i=0; i<data.length-1; i++){
 				totalsum = totalsum + (parseInt(data.charAt(i)) * weight[i]);	
 			}
 			if(totalsum > 0){
 				modTotal = (totalsum % 11);
 				
 				if(modTotal == 0) {
 					parity = 1;
 				} else if (modTotal == 1) {
 					parity = 0;
 				} else {
 					parity = 11 - modTotal;	
 				}
 				
 				if(parity == data.charAt(12)){
 					return true;
 				}else{
 					return false;
 				}
 			}else{
 				return false;
 			}
 		break;
 		
 		case 'businessNoCheck' :
 			var sum = 0;
 	        var buninessNo =new Array(10);
 	        var checkValue =new Array(1,3,7,1,3,7,1,3,5);
 	        for(var i=0; i<10; i++) { buninessNo[i] = data.substring(i, i+1); }
 	        for(var i=0; i<9; i++) { sum += buninessNo[i]*checkValue[i]; }
 	        sum = sum + parseInt((buninessNo[8]*5)/10);
 	        sidliy = sum % 10;
 	        sidchk = 0;
 	        if(sidliy != 0) { sidchk = 10 - sidliy; }
 	        else { sidchk = 0; }
 	        if(sidchk != buninessNo[9]) { return false; }
 	        return true;
 		break;
 		
 		case 'corpNoCheck' :
 			data = replaceAll(data,'-','');

 			if (data.length != 13){
 			   return false;
 			}

 			var corpNo  = data.split("");
 			var checkValue   = new Array(1,2,1,2,1,2,1,2,1,2,1,2);
 			var iSumBusinessNo  = 0;
 			var iCheckDigit = 0;

 			for (i = 0; i < 12; i++){
 			  iSumBusinessNo +=  eval(corpNo[i]) * eval(checkValue[i]);
 			}

 			iCheckDigit = 10 - (iSumBusinessNo % 10);

 			iCheckDigit = iCheckDigit % 10;

 			if (iCheckDigit != corpNo[12]){
 			  return false;
 			}
 			return true;
 		break;
 		
 		case 'numCheck' :
 			var numReg = /^[0-9]+$/;
 			if(!numReg.test(data)){
 				return false;
 			}
 			return true;
 		break;
 		
 		case 'ipCheck' :
 			var ipReg = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
 			if(!ipReg.test(data)){
 				return false;
 			}
 			return true;
		break;
		
 		case 'cellPhoneCheck' :
 			var regExp_cell = /^(01[016789]{1})([0-9]{3,4})([0-9]{4})$/;
 		    if(!regExp_cell.test(data)){
 		    	return false;
 		    }
 		    return true;
 		break;
 		
 		case 'idCheck' :
 			var reg_id = /^[a-z0-9]{6,20}$/;
 			if(!reg_id.test(data)){
 				return false;
 			}
 			return true;
		break;
		
 		case 'pwdCheck' :
 			var reg_password = /^.*(?=.{10,20})(?=.*[0-9])(?=.*[a-zA-Z]).*$/;
 			if(!reg_password.test(data)){
 				return false;
 			}
 			return true;
		break;
		
 		case 'nameCheck' :
 			var reg_name = /^[가-힣]{2,4}$/;
 			if(!reg_name.test(data)){
 				return false;
 			}
 			return true;
		break;
 	}
 	return result;
 };
 
 /**
  * <pre>
  *   숫자 입력 체크 함수 Function
  * </pre>
  * @param obj : Check 할 Object
  *	     maxsize : 입력되는 숫자의 max범위
  */
 checkNumber = function(obj, maxsize) {
 	result = false;
 	if(/[^0-9]/g.test(obj.val())) {
 		alert("숫자만 입력가능합니다.");
 		obj.val('');
 		obj.focus();
 		result = true;
 	}
 	if(maxsize>0){
 		if(obj.val() > maxsize)	{
 				alert(maxsize + " 이내의 숫자만 입력가능합니다.");
 				obj.val('');
 		 		obj.focus();
 				result = true;
 		}
 	}
 	return result;
 };
 
 /**
  * <pre>
  *   문자열 BYTE CHECK 함수
  * </pre>
  * @param str : 검증값
  */
 getByteLength = function(str){
 	
 	var len = 0;
 	
 	if(str == null || str == ''){
 		return 0;
 	}
 	
 	for(var i=0; i<str.length; i++){
 		var ch = escape(str.charAt(i));
 		if(ch.length == 1){
 			len ++;
 		}else if(ch.indexOf("%u") != -1){
 			len += 2;
 		}else if(ch.indexOf("%") != -1){
 			len += ch.length / 3;
 		}		
 	}
 	
 	return len;
 	
 };
 
 /**
  * <pre>
  *   문자열 BYTE CHECK 후 검증 로직 함수
  * </pre>
  * @param str : 검증값, maxbyte : 최대 byte 수
  */
 getMaxByteValidate = function(obj, maxbyte){
 	
 	var len = 0;
 	
 	if(obj.val() == null || obj.val() == ''){
 		return 0;
 	}
 	
 	for(var i=0; i<obj.val().length; i++){
 		var ch = escape(obj.val().charAt(i));
 		if(ch.length == 1){
 			len ++;
 		}else if(ch.indexOf("%u") != -1){
 			len += 2;
 		}else if(ch.indexOf("%") != -1){
 			len += ch.length / 3;
 		}		
 	}
 	
 	if(!(len<=maxbyte)){
 		alert(obj.attr('title') + ' 입력 값이 너무 깁니다. [ ' + obj.attr('maxLength')+" ]");
 		obj.focus();
 		return false;
 	} else {
 		return true;
 	}
 	
 };
 
 /**
  * <pre>
  *   문자열 BYTE 길이 CUT 함수
  * </pre>
  * @param str : 검증값, maxbyte : 최대 byte 수
  */
 cutByteLength = function(str, maxbyte){
	 
	 if (str == null || str.length == 0) {
		 return 0;
	 }
	 var size = 0;
	 var rIndex = str.length;

	 for ( var i = 0; i < str.length; i++) {
		 size += getByteLength(str.charAt(i));
		 if( size == maxbyte ) {
			 rIndex = i + 1;
			 break;
		 } else if( size > maxbyte ) {
			 rIndex = i;
			 break;
		 }
	 }

	 return str.substring(0, rIndex);
	 
 };
 
 /**
  * 문자열 치환 함수
  * 자바의 replaceAll 치환 함수를 만듬.
  * 
  * @param input : 치환대상 문자열
  * @param search : target 문자열
  * @param replace : replace 문자열
  * @return 치환결과 문자열
  */
 replaceAll = function(input,search,replace){
 	while(input.indexOf(search) != -1){
 		input = input.replace(search,replace);
 	}
 	return input;
 };
 
 
 /**
 * PopUp Windows 함수 정의
 * @param url : 팝업 창 주소
 *        winName : 팝업 창 이름
 *        width : 팝업창 가로크기
 *        height : 팝업창 세로크기
 */
 winOpenPopup = function(url,winName,width,height,scrolling) {
 	
 	winLeft = screen.width/2 - width/2;
 	winTop = screen.height/2 - height/2;

 	attribute = "width=";
 	attribute += width;
 	attribute += ",height=";
 	attribute += height;
 	attribute += ",scrollbars=" + scrolling;
 	attribute += ",menubar=no";
 	attribute += ",resizable=0";
 	attribute += ",status=no";
 	attribute += ",toolbar=no";
 	attribute += ",directories=no";
 	attribute += ",left=";
 	attribute += winLeft;
 	attribute += ",top=";
 	attribute += winTop;
 	
 	window.open(url,winName,attribute);
 };
 /**
 *	파일 확장자 걸러내기 함수
 *
 * @param fileName : 입력된 파일이름
 * @return extension : 파일 확장자명
 */
splitExtension = function(fileName){
 	
 	fileName = fileName.split('.');
 	
 	extension = fileName[fileName.length-1];
 	
 	return extension;
 };
 
 /**
  * UTF-8 문자열을 Encode 함.
  * 
  * @param msg Encode 할 대상 문자열
  * @return Encode 후 문자열
  */
 utfEncode = function(msg){
 	enCodeMsg = "";
 	
 	if(msg != null && msg != ""){
 		enCodeMsg = encodeURIComponent(msg);

 	}else{
 		enCodeMsg = "";
 	}
 	
 	return enCodeMsg;
 };
 
 /**
  * UTF-8 문자열을 Decode 함.
  * 
  * @param msg Decode 할 대상 문자열
  * @return Decode 후 문자열
  */
 utfDecode = function(msg){
 	deCodeMsg = "";
 	
 	if(msg != null && msg != ""){
 		deCodeMsg = decodeURIComponent(msg);
 		deCodeMsg = replaceAll(deCodeMsg,"+"," ");

 	}else{
 		deCodeMsg = "";
 	}
 	
 	return deCodeMsg;
 };
 
 /**
  * UTF-8 URL 문자열을 Decode 함.
  * 
  * @param msg Decode 할 대상 문자열
  * @return Decode 후 문자열
  */
 utfURLDecode = function(msg){
	 
 	deCodeMsg = "";
 	
 	if(msg != null && msg != "") {
 		
 		deCodeMsg = decodeURIComponent(msg);
 		
 		deCodeMsg = replaceAll(deCodeMsg, "+", " ");
 		deCodeMsg = replaceAll(deCodeMsg, "%20", " ");
 		deCodeMsg = replaceAll(deCodeMsg, "%21", "\!");
 		deCodeMsg = replaceAll(deCodeMsg, "%22", "\"");
 		deCodeMsg = replaceAll(deCodeMsg, "%23", "\#");
 		deCodeMsg = replaceAll(deCodeMsg, "%24", "\$");
 		deCodeMsg = replaceAll(deCodeMsg, "%25", "\%");
 		deCodeMsg = replaceAll(deCodeMsg, "%26", "\&");
 		deCodeMsg = replaceAll(deCodeMsg, "%27", "\'");
 		deCodeMsg = replaceAll(deCodeMsg, "%28", "\(");
 		deCodeMsg = replaceAll(deCodeMsg, "%29", "\)");
 		deCodeMsg = replaceAll(deCodeMsg, "%2A", "\*");
 		deCodeMsg = replaceAll(deCodeMsg, "%2B", "\+");
 		deCodeMsg = replaceAll(deCodeMsg, "%2C", "\,");
 		deCodeMsg = replaceAll(deCodeMsg, "%2F", "\/");
 		deCodeMsg = replaceAll(deCodeMsg, "%3A", "\:");
 		deCodeMsg = replaceAll(deCodeMsg, "%3B", "\;");
 		deCodeMsg = replaceAll(deCodeMsg, "%3C", "\<");
 		deCodeMsg = replaceAll(deCodeMsg, "%3D", "\=");
 		deCodeMsg = replaceAll(deCodeMsg, "%3E", "\>");
 		deCodeMsg = replaceAll(deCodeMsg, "%3F", "\?");
 		deCodeMsg = replaceAll(deCodeMsg, "%40", "\@");
 		deCodeMsg = replaceAll(deCodeMsg, "%5B", "\[");
 		deCodeMsg = replaceAll(deCodeMsg, "%5C", "\\");
 		deCodeMsg = replaceAll(deCodeMsg, "%5D", "\]");
 		deCodeMsg = replaceAll(deCodeMsg, "%5E", "\^");
 		deCodeMsg = replaceAll(deCodeMsg, "%60", "\`");
 		deCodeMsg = replaceAll(deCodeMsg, "%7B", "\{");
 		deCodeMsg = replaceAll(deCodeMsg, "%7C", "\|");
 		deCodeMsg = replaceAll(deCodeMsg, "%7D", "\}");
 		deCodeMsg = replaceAll(deCodeMsg, "%7E", "\~");
 		
 	} else {
 		deCodeMsg = "";
 	}
 	
 	return deCodeMsg;
 };
 
 /**
  * <pre>
  *   숫자 ,를 추가하는 함수
  * </pre>
  * @param obj : Check 할 Object
  *	     maxsize : 입력되는 숫자의 max범위
  */
addComma  = function(number) {
	var reg = /(^[+-]?\d+)(\d{3})/;
    var str = String(number);
    while (reg.test(str)) {
	   str = str.replace(reg, '$1' + ',' + '$2');
    }
 	return str;
 };
 
 /**
  *  공백 검증 용 함수
  * 
  * @param val : 공백값 인지 체크하고자 하는 Element 값
  */
 isEmpty = function(val){
	 var temp = $.trim(val);
	 if(temp == '' || temp == undefined){
		 return true;
	 }else{
		 return false;
	 }
 };

 /**
  *  키이벤트가 enter key인지 체크함.
  * 
  * @param e : event Object
  */
 function isEnter(e) {
	 var bTF = false;
	 e = e || window.event || {};
	 var charCode = e.charCode || e.keyCode || e.which;
	 if (charCode == 13) {
		 bTF = true;
	 }
	 return bTF;
 }
 
 /**
  *	 전화번호 포맷팅 함수
  *	 
  * @param num : 숫자로만 이루어진 번호
  *			type : 0이면 가운데 자리를 *로 치환 ( 000-****-0000 ) 
  */
 function autoHypenPhone(str){
	  str = str.replace(/[^0-9]/g, '');
	  var tmp = '';
	  
	  if (str.substr(0, 2) == '02') {
		  if( str.length < 4){
		    return str;
		  }else if(str.length < 7){
			tmp += str.substr(0, 2) + '-' + str.substr(2);
		    return tmp;
		  }else if(str.length < 10){
			tmp += str.substr(0, 2) + '-' + str.substr(2, 3) + '-' + str.substr(5);
		    return tmp;
		  }else{        
		    tmp += str.substr(0, 2) + '-' + str.substr(2, 4) + '-' + str.substr(6);
		    return tmp;
		  }
	  } else {
		  if( str.length < 4){
		    return str;
		  }else if(str.length < 7){
		    tmp += str.substr(0, 3) + '-' + str.substr(3);
		    return tmp;
		  }else if(str.length < 11){
		    tmp += str.substr(0, 3) + '-' + str.substr(3, 3) + '-' + str.substr(6);
		    return tmp;
		  }else{        
		    tmp += str.substr(0, 3) + '-' + str.substr(3, 4) + '-' + str.substr(7);
		    return tmp;
		  }
	  }
	  
	  return str;
 }
 
 /**
  *	파일 확장자 검증 함수
  *
  * @param srcFile : 업로드된 파일의 jquery 객체
  * 		type : 파일 유형 
  * @return result : 검증 여부
  */
 checkExtension = function(srcFile, type){
	// 반환값 세팅
  	var result = false;
  	
  	// 업로드된 파일의 확장자
  	var srcExt = srcFile.get(0).files[0].type;
  	
  	// 허용할 MIME 타입 세팅
  	var imageArray = [ "image/jpeg", "image/png", "image/bmp", "image/gif" ];
  	var docArray = [ "application/haansofthwp", "application/x-hwp", "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "text/plain", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/pdf", "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation" ];
  	var videoArray = [ "video/mp4", "video/x-msvideo", "video/x-matroska", "video/x-ms-wmv", "video/quicktime", "video/mpeg" ];
  	var audioArray = [ "audio/mpeg3", "audio/ogg", "audio/x-ms-wma", "audio/x-wav" ];
  	
  	switch (type) {
	case "image":
		imageArray.forEach(function(element) {
			if (element == srcExt) {
				result = true;
				return;
			}
		});
		break;
		
	case "doc":
		docArray.forEach(function(element) {
			if (element == srcExt) {
				result = true;
				return;
			}
		});
		break;
		
	case "video":
		videoArray.forEach(function(element) {
			if (element == srcExt) {
				result = true;
				return;
			}
		});
		break;
		
	case "audio":
		audioArray.forEach(function(element) {
			if (element == srcExt) {
				result = true;
				return;
			}
		});
		break;
		
	case "all":
		// 허용할 전체 MIME 타입 세팅
		var allTypeArray = imageArray.concat(docArray, videoArray, audioArray);
		allTypeArray.forEach(function(element) {
			if (element == srcExt) {
				result = true;
				return;
			}
		});
		break;
	default:
		break;
	}
  	
  	// 허용되지 않는 MIME 타입의 경우 input[type=file] 초기화
  	if (!result) {
  		var agent = navigator.userAgent.toLowerCase();
		if ((navigator.appName == 'Netscape' && agent.search('trident') != -1) || (agent.indexOf("msie") != -1)){
		    // ie 일때 input[type=file] init
			srcFile.replaceWith(srcFile.clone(true));
		} else {
		    // other browser 일때 input[type=file] init.
			srcFile.val("");
		}
  	}
  	
  	return result;
  };

  //숫자 타입에서 쓸 수 있도록 format() 함수 추가
  Number.prototype.format = function(){
      if(this==0) return 0;
   
      var reg = /(^[+-]?\d+)(\d{3})/;
      var n = (this + '');
   
      while (reg.test(n)) n = n.replace(reg, '$1' + ',' + '$2');
   
      return n;
  };
   
  // 문자열 타입에서 쓸 수 있도록 format() 함수 추가
  String.prototype.format = function(){
      var num = parseFloat(this);
      if( isNaN(num) ) return "0";
   
      return num.format();
  };
  
  // IE에 없는 함수 추가
  Number.isInteger = Number.isInteger || function(value) {
	    return typeof value === "number" &&
	           isFinite(value) &&
	           Math.floor(value) === value;
	};

 // Url String To Param Object 
 getUrlParamObject = function(url) {     
     var params = {};  
     
     // domain
     params.DOMAIN = url.substring(0, url.indexOf('?'));
     
     // params
     url.replace(/[?&]+([^=&]+)=([^&]*)/gi, 
        function(str, key, value) { 
            params[key] = value; 
         }
     );     
     
     return params; 
 }
 
 // ParamObject To String
 getUrlString = function(paramObj) {     

     let url = paramObj.DOMAIN + '?';
     
     Object.keys(paramObj).forEach(function(key, idx){
        
         if(key !== 'DOMAIN'){
             url += key + '=' + paramObj[key];
             
             if((idx+1) !==  Object.keys(paramObj).length){
                 url += '&';
             }
             
         }
         
     });
     
     return url; 
 }
 
 // iframe 페이지 scrollHeight 계산해서 height 늘려주는 함수
 function calcHeight(){
     //find the height of the internal page
     var the_height = document.getElementById('the_iframe').contentWindow.document.body.scrollHeight + 30; // margin-top 15 + margin-bottom 15
     
     //change the height of the iframe
     document.getElementById('the_iframe').height = the_height;
     
     //document.getElementById('the_iframe').scrolling = "no";
     document.getElementById('the_iframe').style.overflow = "hidden";
 }