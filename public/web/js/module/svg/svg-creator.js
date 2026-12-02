// SVG 생성 모듈 테스트

/**
* <pre>
* SVG 영역 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 19
* @param
* @return SVG 영역 객체
*/
mkSvgArea = function(id, sacle) {
	
	let el_id = '#' + id;
	this.svg_area = SVG().addTo(el_id).size('100%', '100%');
	
	return this.svg_area;
};

/**
* <pre>
* 컬랩스 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 30
* @param 
* @return SVG 영역 객체
*/
mkCollapse = function(svgArea, rectObj, dataObj, height) {
	
	let rect_box = rectObj.bbox();
	
	// 타겟(태그)의 width와 동일한 width, 높이는 퍼블리싱에 따라 값을 파라미터로 받음
	this.collapse = svgArea.foreignObject();
	
	// min-width 보정
	let refine_width = rect_box.width;
	
	if(refine_width < 300){
		refine_width = 300;
	}
	
	this.collapse.attr({
		'x' : rect_box.x,
		'y' : rect_box.y2,
		'width' : refine_width,
		'height' : height + 18 // 수정요청사항에 의한 접기버튼 구현용 18픽셀 여유공간
	});
	
	// append 시킬 DOM 생성
	let dom =  '<div class="collapse-area">';
		dom += 		'<div class="collapse hide" style="height:' + height + 'px">';
//		dom += 			'<h3 class="title">관련 링크</h3>'; // 요구사항에 따른 제거
		dom += 			'<ul>';
		dom += 				'<li ng-if="!input_detail.TEXT_LIST[' + dataObj.idx + '].LINK_LIST || 1 > input_detail.TEXT_LIST[' + dataObj.idx + '].LINK_LIST.length">';
		dom += 					'<div class="txt">';
		dom += 						'<div class="elps">링크정보가 존재하지 않습니다.</div>';
		dom += 					'</div>';
		dom += 				'</li>';
		dom += 				'<li ng-repeat="list in input_detail.TEXT_LIST[' + dataObj.idx + '].LINK_LIST" ng-if="input_detail.TEXT_LIST[' + dataObj.idx + '].LINK_LIST && input_detail.TEXT_LIST[' + dataObj.idx + '].LINK_LIST.length > 0">';
		dom += 					'<div class="tit-h"><a href="" ng-click="openLink(list)"><span class="material-icons url-link">launch</span>{{list.LINK_NAME}}</a></div>';
		dom += 					'<div class="txt" ng-if="list.LINK_DESC">';
		dom += 						'<div class="elps"><span class="locale-label red-bg white-color" ng-if="list.LINK_TARGET_LOCALE">{{list.LINK_TARGET_LOCALE}}</span><a href="" ng-click="openLink(list)">{{list.LINK_DESC}}</a></div>';
		dom += 					'</div>';
		dom += 				'</li>';
		dom += 			'</ul>';
		dom += 		'</div>';
		dom += 		'<div class="collapse-button" collapse-button><a>접기</a><span class="material-icons arrow">arrow_drop_down</span></div>'; // collapseButton 디렉티브로 이벤트 제어
		dom += '</div>';
		
	let collapse_element = SVG(dom);
	
	this.collapse.add(collapse_element);
	
	return this.collapse;
};

/**
* <pre>
* 컬랩스 생성 반복문용
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 30
* @param 
* @return SVG 영역 객체
*/
mkCollapseForRepeat = function(svgArea, rectObj, textObj, height) {
	
	let rect_box = rectObj.bbox();
	
	// 타겟(태그)의 width와 동일한 width, 높이는 퍼블리싱에 따라 값을 파라미터로 받음
	this.collapse = svgArea.foreignObject();
	
	// min-width 보정
	let refine_width = rect_box.width;
	
	if(refine_width < 300){
		refine_width = 300;
	}
	
	this.collapse.attr({
		'x' : rect_box.x,
		'y' : rect_box.y2,
		'width' : refine_width,
		'height' : height + 23.5 // 수정요청사항에 의한 접기버튼 구현용 18픽셀 여유공간
	});
	
	// append 시킬 DOM 생성 (테스트용, 임시)
	let dom =  '<div class="collapse-area">';
		dom +=  	'<div class="collapse hide" style="height:' + height + 'px">';
//		dom += 			'<h3 class="title">관련 링크</h3>'; // 요구사항에 따른 제거
		dom += 			'<ul>';
		
		if(!textObj.LINK_LIST || 1 > textObj.LINK_LIST.length){
			
			dom += 				'<li>';
			dom += 					'<div class="txt">';
			dom += 						'<div class="elps">링크정보가 존재하지 않습니다.</div>';
			dom += 					'</div>';
			dom += 				'</li>';

		} else {
			
			textObj.LINK_LIST.forEach(function(linkObj){
				
				dom += 			'<li>';
				dom += 				'<div class="tit-h"><a href="#none" ng-click="openLink(null, $event)" data-link="' + linkObj.LINK_URL + '" data-target-locale="' + linkObj.LINK_TARGET_LOCALE + '"><span class="material-icons url-link">launch</span>' + linkObj.LINK_NAME + '</a></div>';
				
				if(linkObj.LINK_DESC && !isEmpty(linkObj.LINK_DESC)){
					dom += 				'<div class="txt">';
					dom += 					'<div class="elps">'
					
					// 타겟국가가 null일 경우 라벨 미표현용
					if(linkObj.LINK_TARGET_LOCALE){
						dom +=						'<span class="locale-label red-bg white-color">' + linkObj.LINK_TARGET_LOCALE + '</span>'
					}	

					dom +=  				 linkObj.LINK_DESC + '</div>';
					dom += 				'</div>';
				}
				dom += 			'</li>';
				
			});

		}
		
		dom += 			'</ul>';
		dom += 		'</div>';
		dom += 		'<div class="collapse-button" collapse-button><a>접기</a><span class="material-icons arrow">arrow_drop_down</span></div>'; // collapseButton 디렉티브로 이벤트 제어
		dom +=	'</div>';
	
	let collapse_element = SVG(dom);
	
	this.collapse.add(collapse_element);
	
	return this.collapse;
};

/**
* <pre>
* 이미지 객체 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 19
* @param
* @return SVG 영역 객체
*/
mkImg = function(svgArea, imagePath) {
	
	this.image = svgArea.image(imagePath);
	
	// 원본 이미지 사이즈 측정하여 키값 설정
//	let image_obj = this.image;
//	let real_image = new Image();
//	real_image.src = imagePath;
//	
//	real_image.onload = function(){
//		image_obj.originWidth = this.width;
//		image_obj.originHeight = this.height;
//	}
	
	return this.image;
	
};

/**
* <pre>
* 서클 객체 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 19
* @param
* @return 서클 객체
*/
mkCircle = function(svgArea, diameter, positionX, positionY) {
	
	let radius = (diameter / 2);
	
	this.circle = svgArea.circle(diameter); // 원 생성
	
	// 디폴트 위치 설정
	let svg_area_info = svgArea.bbox();
	let count = $('circle').length;
	
	if(positionX == 0){
		positionX = diameter;
	}
	
	if(positionY == 0){
		positionY = diameter * count + (count * 10);
	}
	
	this.circle.cx(positionX); // 원이 위치할 X 좌표
	this.circle.cy(positionY); // 원이 위치할 Y 좌표
	this.circle.radius = radius; // 반지름 kv 설정
	
	return this.circle;
	
};

/**
* <pre>
* Drag & Drop 용 서클 객체 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 19
* @param
* @return 서클 객체
*/
mkDropCircle = function(svgArea, diameter, positionX, positionY) {
	
	let radius = (diameter / 2);
	this.circle = svgArea.circle(diameter); // 원 생성
	
	this.circle.cx(positionX); // 원이 위치할 X 좌표
	this.circle.cy(positionY); // 원이 위치할 Y 좌표
	
	this.circle.radius = radius; // 반지름 kv 설정
	
	return this.circle;
	
};

/**
* <pre>
* 텍스트 객체 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param 
* @return 텍스트 객체
*/
mkText = function(svgArea, rect, inputText, className) {
	
	// Rect 객체의 제원 정보 변수화
	let rect_spec = rect.bbox();
	
	// 텍스트가 rect 안에서 위치할 좌표 보정
	let refine_x = rect_spec.x + (rect_spec.width / 2);
	let refine_y = rect_spec.y + (rect_spec.height / 2) + 2; // +2픽셀 보정
	
	// 폰트 사이즈 정의
	let font_size = (rect_spec.height / 1.5);
	
	this.obj = svgArea.plain(inputText);
	this.obj.fontSize = font_size; // 폰트 kv 설정
	this.obj.text = inputText; // 텍스트 kv 설정
	this.obj.className = className; // css 클래스명 kv 설정
	
	this.obj.attr( { 'x' : refine_x, 'y': refine_y, 'text-anchor' : 'middle', 'dominant-baseline' : 'middle'} ); // 텍스트의 폰트는 특정좌표 (n, m)을 기준으로 사이즈가 커질 수록 우측 위쪽으로 높이가 상승한다. 고로 텍스트의 시작점은 Rect의 bottom y축에서 시작해야 하는데 이를 보정하고자 dominant-baseline 어트리뷰트를 설정 하면 텍스트의 위치는 Rect 위치를 그대로 사용하면서도 폰트 사이즈를 조절하는데 연산이 필요 없다.
	this.obj.addClass(className);
	this.obj.css('font-size', font_size); // 폰트 사이즈 지정
	
	return this.obj;
	
};

/**
* <pre>
* 리스트 Drag & Drop 텍스트 객체 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param
* @return 텍스트 객체
*/
mkDropText = function(svgArea, rect, listName, dataObj) {
	
	// Rect 객체의 제원 정보 변수화
	let rect_spec = rect.bbox();
	
	// 텍스트가 rect 안에서 위치할 좌표 보정
	
	let refine_x = rect_spec.x + 10;
	let refine_y = rect_spec.y + 18;
	
	// 폰트 사이즈 정의
	let font_size = dataObj.FONT_SIZE;
	
	// 텍스트 설정
	this.obj = svgArea.plain();
	
	this.obj.fontSize = font_size; // 폰트 kv 설정
	this.obj.text = dataObj.TEXT; // 텍스트 kv 설정
	
	// Element Id 설정
	let id_index = $('.tag-text').length;
	
	// 텍스트의 폰트는 특정좌표 (n, m)을 기준으로 사이즈가 커질 수록 우측 위쪽으로 높이가 상승한다. 고로 텍스트의 시작점은 Rect의 bottom y축에서 시작해야 하는데 이를 보정하고자 dominant-baseline 어트리뷰트를 설정 하면 텍스트의 위치는 Rect 위치를 그대로 사용하면서도 폰트 사이즈를 조절하는데 연산이 필요 없다.
	// 앵커, 베이스라인 사용안함
	this.obj.attr(
		{ 
			'class' : 'tag-text',
			'x' : refine_x,
			'y': refine_y,
			//'text-anchor' : 'middle',
			//'text-anchor' : 'end',
			//'dominant-baseline' : 'middle',
			'ng-bind' : listName + '[' + dataObj.idx + '].TEXT',
			//'dynamic-tag-width' : '' // input과 바인딩 되어 다이나믹하게 조절해야할 때 사용할 디렉티브 attr
		}
	); 
	
	this.obj.css({'font-size' : font_size, 'font-weight' : 600, 'fill' : dataObj.TEXT_COLOR}); // 폰트 사이즈 지정
	
	return this.obj;
	
};

/**
* <pre>
* 텍스트 객체 생성 반복문용
* </pre>
* @author Kyung Min Park
* @since 2021. 04. 13
* @param 
* @return 텍스트 객체
*/
mkTextForRepeat = function(svgArea, dataObj, optionObj) {
	
	// 텍스트 설정
	this.obj = svgArea.plain(dataObj.TEXT);
	
	this.obj.x(optionObj.x);
	this.obj.y(optionObj.y);
	
	this.obj.attr(
		{ 
			'class' : 'tag-text',
			'text-anchor' : 'start',
			'dominant-baseline' : 'auto'
		}
	); 
	
	this.obj.css( {'font-size' : dataObj.FONT_SIZE, 'font-weight' : 600 } ); // 폰트 사이즈 지정
	
	return this.obj;
	
};

///**
//* <pre>
//* 텍스트 객체 생성 반복문용
//* </pre>
//* @author Kyung Min Park
//* @since 2021. 04. 13
//* @param 
//* @return 텍스트 객체
//*/
//mkTextForRepeat = function(svgArea, _rect, _textObj) {
//	
//	// Rect 객체의 제원 정보 변수화
//	let rect_spec = _rect.bbox();
//	
//	// 텍스트가 rect 안에서 위치할 좌표 보정
//	
//	let refine_x = rect_spec.x + 10;
//	let refine_y = rect_spec.y + 19;
//	
//	// 폰트 사이즈 정의
//	let font_size = _textObj.FONT_SIZE;
//	
//	// 텍스트 설정
//	this.obj = svgArea.plain(_textObj.TEXT);
//	
//	this.obj.fontSize = font_size; // 폰트 kv 설정
//	this.obj.text = _textObj.TEXT; // 텍스트 kv 설정
//	
//	// Element Id 설정
//	let id_index = $('.tag-text').length;
//	
//	// 텍스트의 폰트는 특정좌표 (n, m)을 기준으로 사이즈가 커질 수록 우측 위쪽으로 높이가 상승한다. 고로 텍스트의 시작점은 Rect의 bottom y축에서 시작해야 하는데 이를 보정하고자 dominant-baseline 어트리뷰트를 설정 하면 텍스트의 위치는 Rect 위치를 그대로 사용하면서도 폰트 사이즈를 조절하는데 연산이 필요 없다.
//	// 앵커, 베이스라인 사용안함
//	this.obj.attr(
//		{ 
//			'class' : 'tag-text',
//			'x' : refine_x,
//			'y': refine_y
//		}
//	); 
//	
//	this.obj.css({'font-size' : font_size, 'font-weight' : 600, 'fill' : _textObj.TEXT_COLOR}); // 폰트 사이즈 지정
//	
//	return this.obj;
//	
//};



/**
* <pre>
* 삭제 아이콘용 텍스트 객체 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param 
* @return
*/
mkDeleteTextIcon = function(svgArea, optionObj, iconCode) {
	
	// 위치할 좌표 보정
	let refine_x = optionObj.x + optionObj.delIconPadding;
	let refine_y = optionObj.y;
	
	this.obj = svgArea.plain(iconCode);
	this.obj.css( {'font-family': 'Material Icons', 'font-size' : (optionObj.fontSize + 6), 'cursor' : 'pointer'} ); // 폰트 사이즈 지정
	
	this.obj.x(refine_x);
	this.obj.cy(refine_y);
	
	
	return this.obj;
	
};

/**
* <pre>
* 컬랩스 아이콘용 텍스트 객체 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param 
* @return
*/
mkCollapseTextIcon = function(svgArea, optionObj, iconCode) {
	
	// 위치할 좌표 보정
	let refine_x = optionObj.x - optionObj.colIconPadding;
	let refine_y = optionObj.y + 1;
	
	this.obj = svgArea.plain(iconCode);
	this.obj.attr('icon-click', ''); 
	this.obj.css({'font-family': 'Material Icons', 'font-size' : optionObj.fontSize, 'font-weight' : 600, 'cursor' : 'pointer'});
	
	this.obj.cx(refine_x);
	this.obj.cy(refine_y);
	
	return this.obj;
	
};

/**
* <pre>
* 링크 아이콘용 텍스트 객체 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param 
* @return
*/
mkLinkTextIcon = function(svgArea, optionObj, iconCode) {
	
	// 위치할 좌표 보정
	let refine_x = optionObj.linkFlag - optionObj.linkIconPadding;
	let refine_y = optionObj.y + 1;
	
	this.obj = svgArea.plain(iconCode);
	this.obj.attr('ng-click', 'openRepLink(' + optionObj.textIndex + ')');
	this.obj.css({'font-family': 'Material Icons', 'font-size' : optionObj.fontSize, 'cursor' : 'pointer'});
	
	this.obj.x(refine_x);
	this.obj.cy(refine_y);
	
	return this.obj;
	
};

///**
//* <pre>
//* Rect 생성
//* </pre>
//* @author Kyung Min Park
//* @since 2021. 03. 22
//* @param
//* @return Rect 객체
//*/
//mkRect = function(svgArea, _x, _y, _width, _height) {
//	
//	this.rect = svgArea.rect(_width, _height);
//	this.rect.radius(5);
//	
//	this.rect.attr({
//		'x': _x,
//		'y': _y
//	});
//	
//	return this.rect
//	
//};

/**
* <pre>
* Rect 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param
* @return Rect 객체
*/
mkRect = function(svgArea, optionObj, isGradient) {
	
	let color = optionObj.color;
	
	// 그라데이션 테스트
	if(isGradient){
		
		color = svgArea.gradient('radial', function(add){
			add.stop(0, '#fff');
			add.stop(1, optionObj.color);
		});
	}
	
	// 아이콘이 위치할 width 여유마진 보정
	this.rect = svgArea.rect((optionObj.width + optionObj.iconMargin +  + optionObj.padding), (optionObj.height + (optionObj.padding / 2)));
	
	// 모서리 처리
	this.rect.radius(optionObj.radius);
	
	// 좌표 연산
	let rect_x = optionObj.x - optionObj.padding;
	let rect_y = optionObj.y;
	
	this.rect.x(rect_x);
	this.rect.y(0);
	this.rect.cy(rect_y);
	
	this.rect.attr('fill', color);
	
	return this.rect
	
};

///**
//* <pre>
//* Drag & Drop용 Rect 생성
//* </pre>
//* @author Kyung Min Park
//* @since 2021. 03. 22
//* @param
//* @return Rect 객체
//*/
//mkDropRect = function(svgArea, rectOptionObj, isGradient) {
//	
//	let color = rectOptionObj.color;
//	
//	// 그라데이션 테스트
//	if(isGradient){
//		color = svgArea.gradient('radial', function(add){
//			add.stop(0, '#e3e3e3');
//			add.stop(1, rectOptionObj.color);
//		});
//	}
//	
//	// width 여유마진 보정 + 40
//	this.rect = svgArea.rect(rectOptionObj.width + 40, rectOptionObj.height);
//	
//	// 모서리 처리
//	this.rect.radius(3);
//	
//	this.rect.attr({
//		'x': rectOptionObj.x,
//		'y': rectOptionObj.y,
//		'fill' : color
//	});
//	
//	return this.rect
//	
//};


/**
* <pre>
* 라인 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param
* @return 텍스트 객체
*/
mkLine = function(svgArea, circle, text) {
	
	// 변수 초기화
	let circle_x_value; // 라인에 연결될 원의 x 시작점
	let circle_y_value; // 라인에 연결될 원의 y 시작점
	let text_x_value; // 라인에 연결될 텍스트의 x 시작점
	let text_y_value; // 라인에 연결될 텍스트의 y 시작점
	let text_width = text.bbox().width; // 텍스트 객체의 넓이
	let text_height = text.bbox().height; // 텍스트 객체의 높이
	
	// 원의 8방향 좌표 변수화
	let radius = circle.radius; // 원객체의 반지름
	let mpi = (Math.PI / 180); // 앵글 to 라디안 계산 변수
	
	let diagonal_45_x = circle.cx() + (Math.cos(45 * mpi) * radius);
	let diagonal_45_y = circle.cy() - (Math.sin(45 * mpi) * radius);
	let diagonal_135_x = circle.cx() - (Math.cos(135 * mpi) * radius);
	let diagonal_135_y = circle.cy() + (Math.sin(135 * mpi) * radius);
	let diagonal_225_x = circle.cx() + (Math.cos(225 * mpi) * radius);
	let diagonal_225_y = circle.cy() - (Math.sin(225 * mpi) * radius);
	let diagonal_315_x = circle.cx() - (Math.cos(315 * mpi) * radius);
	let diagonal_315_y = circle.cy() + (Math.sin(315 * mpi) * radius);
	
	let text_y_position = 'MIDDLE'; // 디폴트 : 텍스트의 중앙에 라인이 붙는다.
	
	// 텍스트 객체의 높이 범위 (top ~ bottom) 
	let text_top = text.cy() - (text.bbox().h / 2) - text.fontSize; // 보정값 폰트사이즈 만큼
	let text_bottom = text.cy() + (text.bbox().h / 2) + text.fontSize; // 보정값 폰트사이즈 만큼
	
	////////////////
	// 서클 시작점 설정
	///////////////
	
	// 분기1. 서클의 중심이 텍스트의 높이 범위 안에 속하는가?
	// 범위안에 속한다.
	if(circle.cy() <= text_bottom && circle.cy() >= text_top){
		
		// 분기2. 서클의 위치가 텍스트의  중심 기준으로 좌 / 우 인가?
		// 서클이 텍스트의 좌측에 있다. 
		if(circle.cx() < text.cx()){
			circle_x_value = circle.cx() + (circle.width() / 2); // 서클의 오른쪽으로 라인이 붙어야 한다.
			
		// 서클이 텍스트의 오른쪽에 있다.	
		} else {
			circle_x_value = circle.cx() - (circle.width() / 2); // 서클의 왼쪽으로 라인이 붙어야 한다.
		}
		
		circle_y_value = circle.cy();
		
		text_y_position = 'MIDDLE'; // 텍스트 시작점 설정을 위한 flag
		
	// 텍스트보다 상단에 있다.
	} else if (circle.cy() < text_top){
		
		// 분기2. 서클의 위치가 텍스트의  중심 기준으로 좌 / 우 인가?
		// 서클이 텍스트의 좌측에 있다. 
		if(circle.cx() < text.cx()){
			
			// 분기3. 좌상단의 서클이 텍스트의 중심 범위 이내에 들어오는가?
			// 중심범위 = 텍스트 객체의 중심 +- 텍스트 객체 넓이의 4분의1
			// 중심범위에 속한다.
			if( circle.cx() >= (text.cx() - (text_width / 3)) && circle.cx() <= (text.cx() + (text_width / 3)) ){
				circle_x_value = circle.cx();
				circle_y_value = circle.cy() + (circle.width() / 2);
			
			// 중심범위 근처에 있지 않다.
			} else {
				circle_x_value = diagonal_135_x;
				circle_y_value = diagonal_135_y;
			}
		
		// 서클이 텍스트의 오른쪽에 있다.	
		} else {
			
			// 분기3. 우상단의 서클이 텍스트의 중심 범위 이내에 들어오는가?
			// 중심범위에 속한다.
			if( circle.cx() >= (text.cx() - (text_width / 3)) && circle.cx() <= (text.cx() + (text_width / 3)) ){
				circle_x_value = circle.cx();
				circle_y_value = circle.cy() + (circle.width() / 2);
			
			// 중심범위 근처에 있지 않다.
			} else {
				circle_x_value = diagonal_225_x;
				circle_y_value = diagonal_225_y;
			}
			
		}
		
		text_y_position = 'UP'; // 텍스트 시작점 설정을 위한 flag
	
	// 텍스트보다 하단에 있다.
	} else if (circle.cy() > text_bottom){
		
		// 분기2. 서클의 위치가 텍스트의  중심 기준으로 좌 / 우 인가?
		// 서클이 텍스트의 좌측에 있다. 
		if(circle.cx() < text.cx()){
			
			// 분기3. 우상단의 서클이 텍스트의 중심 범위 이내에 들어오는가?
			// 중심범위에 속한다.
			if( circle.cx() >= (text.cx() - (text_width / 3)) && circle.cx() <= (text.cx() + (text_width / 3)) ){
				circle_x_value = circle.cx();
				circle_y_value = circle.cy() - (circle.width() / 2);
			
			// 중심범위 근처에 있지 않다.
			} else {
				circle_x_value = diagonal_45_x;
				circle_y_value = diagonal_45_y;
			}
		
		// 서클이 텍스트의 오른쪽에 있다.	
		} else {
			
			// 분기3. 우상단의 서클이 텍스트의 중심 범위 이내에 들어오는가?
			// 중심범위에 속한다.
			if( circle.cx() >= (text.cx() - (text.width() / 3)) && circle.cx() <= (text.cx() + (text.width() / 3)) ){
				circle_x_value = circle.cx();
				circle_y_value = circle.cy() - (circle.width() / 2);
			
			
			// 중심범위 근처에 있지 않다.
			} else {
				circle_x_value = diagonal_315_x;
				circle_y_value = diagonal_315_y;
			}
			
		}
		
		text_y_position = 'DOWN'; // 텍스트 시작점 설정을 위한 flag
		
	}
	
	////////////////
	// 텍스트 시작점 설정
	///////////////
	
	// 분기1. 서클의 중심이 텍스트의 넓이 범위 안에 속하는가?
	if (circle.cx() > text.x() + text_width) {
		text_x_value = text.x() + text_width;
		text_y_position = 'MIDDLE';
	
	} else if (circle.cx() >= text.x() && circle.cx() <= text.x() + text_width) {
		text_x_value = text.x() + (text_width/2);
	
	} else {
		text_x_value = text.x();
		text_y_position = 'MIDDLE';
	}
	
	// 분기2. Y축의 플래그에 따른 Y축 설정 
	if (text_y_position == 'UP') {
		text_y_value = text.y();
	
	} else if (text_y_position == 'MIDDLE') {
		text_y_value = text.y() + (text_height / 2);
	
	} else {
		text_y_value = text.y() + text_height;
	}
	
	// 최종 라인 위치 설정
	this.x1 = circle_x_value;
	this.y1 = circle_y_value;
	this.x2 = text_x_value;
	this.y2 = text_y_value;
	
	this.obj = svgArea.line(this.x1, this.y1, this.x2, this.y2);
	
	return this.obj;
};


/**
* <pre>
* 그룹객체 생성
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param
* @return 그룹 객체
*/
mkGroup = function(svgArea, targetArray) {
	this.group = svgArea.group();
	
	for(i = 0; i < targetArray.length; i++){
		this.group.add(targetArray[i]);
	}
	
	this.group.attr('ng-init', 'is_open = false');
	//this.group.attr('ng-if', 'true');
	
	return this.group;
	
};

/**
* <pre>
* 노드 드래그 계산 함수
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param
* @return 라인 객체
*/
dragNode = function(circle, line, text) {
	
	// 변수 초기화
	let line_array = line.array();
	let circle_x_value; // 라인에 연결될 원의 x 시작점
	let circle_y_value; // 라인에 연결될 원의 y 시작점
	let text_x_value; // 라인에 연결될 텍스트의 x 시작점
	let text_y_value; // 라인에 연결될 텍스트의 y 시작점
	var text_width = text.bbox().width; // 텍스트 객체의 넓이
	var text_height = text.bbox().height; // 텍스트 객체의 높이

	// 원의 8방향 좌표 변수화
	let radius = circle.radius; // 원객체의 반지름
	let mpi = (Math.PI / 180); // 앵글 to 라디안 계산 변수
	
	let diagonal_45_x = circle.cx() + (Math.cos(45 * mpi) * radius);
	let diagonal_45_y = circle.cy() - (Math.sin(45 * mpi) * radius);
	let diagonal_135_x = circle.cx() - (Math.cos(135 * mpi) * radius);
	let diagonal_135_y = circle.cy() + (Math.sin(135 * mpi) * radius);
	let diagonal_225_x = circle.cx() + (Math.cos(225 * mpi) * radius);
	let diagonal_225_y = circle.cy() - (Math.sin(225 * mpi) * radius);
	let diagonal_315_x = circle.cx() - (Math.cos(315 * mpi) * radius);
	let diagonal_315_y = circle.cy() + (Math.sin(315 * mpi) * radius);
	
	let text_y_position = 'MIDDLE'; // 디폴트 : 텍스트의 중앙에 라인이 붙는다.
	
	// 텍스트 객체의 높이 범위 (top ~ bottom) 
	let text_top = text.cy() - (text.bbox().h / 2) - text.fontSize; // 보정값 폰트사이즈 만큼
	let text_bottom = text.cy() + (text.bbox().h / 2) + text.fontSize; // 보정값 폰트사이즈 만큼
	
	////////////////
	// 서클 시작점 설정
	///////////////
	
	// 분기1. 서클의 중심이 텍스트의 높이 범위 안에 속하는가?
	// 범위안에 속한다.
	if(circle.cy() <= text_bottom && circle.cy() >= text_top){
		
		// 분기2. 서클의 위치가 텍스트의  중심 기준으로 좌 / 우 인가?
		// 서클이 텍스트의 좌측에 있다. 
		if(circle.cx() < text.cx()){
			circle_x_value = circle.cx() + (circle.width() / 2); // 서클의 오른쪽으로 라인이 붙어야 한다.
			
		// 서클이 텍스트의 오른쪽에 있다.	
		} else {
			circle_x_value = circle.cx() - (circle.width() / 2); // 서클의 왼쪽으로 라인이 붙어야 한다.
		}
		
		circle_y_value = circle.cy();
		
		text_y_position = 'MIDDLE'; // 텍스트 시작점 설정을 위한 flag
		
	// 텍스트보다 상단에 있다.
	} else if (circle.cy() < text_top){
		
		// 분기2. 서클의 위치가 텍스트의  중심 기준으로 좌 / 우 인가?
		// 서클이 텍스트의 좌측에 있다. 
		if(circle.cx() < text.cx()){
			
			// 분기3. 좌상단의 서클이 텍스트의 중심 범위 이내에 들어오는가?
			// 중심범위 = 텍스트 객체의 중심 +- 텍스트 객체 넓이의 4분의1
			// 중심범위에 속한다.
			if( circle.cx() >= (text.cx() - (text_width / 3)) && circle.cx() <= (text.cx() + (text_width / 3)) ){
				circle_x_value = circle.cx();
				circle_y_value = circle.cy() + (circle.width() / 2);
			
			// 중심범위 근처에 있지 않다.
			} else {
				circle_x_value = diagonal_135_x;
				circle_y_value = diagonal_135_y;
			}
		
		// 서클이 텍스트의 오른쪽에 있다.	
		} else {
			
			// 분기3. 우상단의 서클이 텍스트의 중심 범위 이내에 들어오는가?
			// 중심범위에 속한다.
			if( circle.cx() >= (text.cx() - (text_width / 3)) && circle.cx() <= (text.cx() + (text_width / 3)) ){
				circle_x_value = circle.cx();
				circle_y_value = circle.cy() + (circle.width() / 2);
			
			// 중심범위 근처에 있지 않다.
			} else {
				circle_x_value = diagonal_225_x;
				circle_y_value = diagonal_225_y;
			}
			
		}
		
		text_y_position = 'UP'; // 텍스트 시작점 설정을 위한 flag
	
	// 텍스트보다 하단에 있다.
	} else if (circle.cy() > text_bottom){
		
		// 분기2. 서클의 위치가 텍스트의  중심 기준으로 좌 / 우 인가?
		// 서클이 텍스트의 좌측에 있다. 
		if(circle.cx() < text.cx()){
			
			// 분기3. 우상단의 서클이 텍스트의 중심 범위 이내에 들어오는가?
			// 중심범위에 속한다.
			if( circle.cx() >= (text.cx() - (text_width / 4)) && circle.cx() <= (text.cx() + (text_width / 4)) ){
				circle_x_value = circle.cx();
				circle_y_value = circle.cy() - (circle.width() / 2);
			
			// 중심범위 근처에 있지 않다.
			} else {
				circle_x_value = diagonal_45_x;
				circle_y_value = diagonal_45_y;
			}
		
		// 서클이 텍스트의 오른쪽에 있다.	
		} else {
			
			// 분기3. 우상단의 서클이 텍스트의 중심 범위 이내에 들어오는가?
			// 중심범위에 속한다.
			if( circle.cx() >= (text.cx() - (text.width() / 4)) && circle.cx() <= (text.cx() + (text.width() / 4)) ){
				circle_x_value = circle.cx();
				circle_y_value = circle.cy() - (circle.width() / 2);
			
			// 중심범위 근처에 있지 않다.
			} else {
				circle_x_value = diagonal_315_x;
				circle_y_value = diagonal_315_y;
			}
			
		}
		
		text_y_position = 'DOWN'; // 텍스트 시작점 설정을 위한 flag
		
	}
	
	////////////////
	// 텍스트 시작점 설정
	///////////////
	
	// 분기1. 서클의 중심이 텍스트의 넓이 범위 안에 속하는가?
	if (circle.cx() > text.x() + text_width) {
		text_x_value = text.x() + text_width;
		text_y_position = 'MIDDLE';
	
	} else if (circle.cx() >= text.x() && circle.cx() <= text.x() + text_width) {
		text_x_value = text.x() + (text_width/2);
	
	} else {
		text_x_value = text.x();
		text_y_position = 'MIDDLE';
	}
	
	// 분기2. Y축의 플래그에 따른 Y축 설정 
	if (text_y_position == 'UP') {
		text_y_value = text.y();
	}
	else if (text_y_position == 'MIDDLE') {
		text_y_value = text.y() + (text_height / 2);
	}
	else {
		text_y_value = text.y() + text_height;
	}

	line_array[0] = [circle_x_value, circle_y_value];
	line_array[1] = [text_x_value, text_y_value];

	return line_array;
	
};

/**
* <pre>
* 라인 생성 써클 360도 대응
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param
* @return 텍스트 객체
*/
mkLineC360 = function(svgArea, circle, text) {
	
	// 변수 초기화
	let circle_x_value; // 라인에 연결될 원의 x 시작점
	let circle_y_value; // 라인에 연결될 원의 y 시작점
	let text_x_value; // 라인에 연결될 텍스트의 x 시작점
	let text_y_value; // 라인에 연결될 텍스트의 y 시작점
	let text_width = text.bbox().width; // 텍스트 객체의 넓이
	let text_height = text.bbox().height; // 텍스트 객체의 높이
	
	// 원의 8방향 좌표 변수화
	let radius = circle.radius; // 원객체의 반지름
	let mpi = (Math.PI / 180); // 앵글 to 라디안 계산 변수
	
	let diagonal_45_x = circle.cx() + (Math.cos(45 * mpi) * radius);
	let diagonal_45_y = circle.cy() - (Math.sin(45 * mpi) * radius);
	let diagonal_135_x = circle.cx() - (Math.cos(135 * mpi) * radius);
	let diagonal_135_y = circle.cy() + (Math.sin(135 * mpi) * radius);
	let diagonal_225_x = circle.cx() + (Math.cos(225 * mpi) * radius);
	let diagonal_225_y = circle.cy() - (Math.sin(225 * mpi) * radius);
	let diagonal_315_x = circle.cx() - (Math.cos(315 * mpi) * radius);
	let diagonal_315_y = circle.cy() + (Math.sin(315 * mpi) * radius);
	
	let text_y_position = 'MIDDLE'; // 디폴트 : 텍스트의 중앙에 라인이 붙는다.
	
	// 텍스트 객체의 높이 범위 (top ~ bottom) 
	let text_top = text.cy() - (text.bbox().h / 2) - text.fontSize; // 보정값 폰트사이즈 만큼
	let text_bottom = text.cy() + (text.bbox().h / 2) + text.fontSize; // 보정값 폰트사이즈 만큼
	
	////////////////
	// 서클 시작점 설정
	///////////////
	
	// 분기1. 서클의 중심이 텍스트의 높이 범위 안에 속하는가?
	// 범위안에 속한다.
	if(circle.cy() <= text_bottom && circle.cy() >= text_top){
		
		text_y_position = 'MIDDLE'; // 텍스트 시작점 설정을 위한 flag
		
	// 텍스트보다 상단에 있다.
	} else if (circle.cy() < text_top){
		
		text_y_position = 'UP'; // 텍스트 시작점 설정을 위한 flag
	
	// 텍스트보다 하단에 있다.
	} else if (circle.cy() > text_bottom){
		
		text_y_position = 'DOWN'; // 텍스트 시작점 설정을 위한 flag
		
	}
	
	////////////////
	// 텍스트 시작점 설정
	///////////////
	
	// 분기1. 서클의 중심이 텍스트의 넓이 범위 안에 속하는가?
	if (circle.cx() > text.x() + text_width) {
		text_x_value = text.x() + text_width;
		text_y_position = 'MIDDLE';
	
	} else if (circle.cx() >= text.x() && circle.cx() <= text.x() + text_width) {
		text_x_value = text.x() + (text_width/2);
	
	} else {
		text_x_value = text.x();
		text_y_position = 'MIDDLE';
	}
	
	// 분기2. Y축의 플래그에 따른 Y축 설정 
	if (text_y_position == 'UP') {
		text_y_value = text.y();
	
	} else if (text_y_position == 'MIDDLE') {
		text_y_value = text.y() + (text_height / 2);
	
	} else {
		text_y_value = text.y() + text_height;
	}
	
	// 최종 라인 위치 설정
	this.x1 = circle.cx();
	this.y1 = circle.cy();
	this.x2 = text_x_value;
	this.y2 = text_y_value;
	
	this.obj = svgArea.line(this.x1, this.y1, this.x2, this.y2);
	
	return this.obj;
};


/**
* <pre>
* 노드 드래그 계산 함수 써클 360도 대응
* </pre>
* @author Kyung Min Park
* @since 2021. 03. 22
* @param
* @return 라인 객체
*/
dragNodeC360 = function(circle, line, text) {
	
	// 변수 초기화
	let line_array = line.array();
	let circle_x_value; // 라인에 연결될 원의 x 시작점
	let circle_y_value; // 라인에 연결될 원의 y 시작점
	let text_x_value; // 라인에 연결될 텍스트의 x 시작점
	let text_y_value; // 라인에 연결될 텍스트의 y 시작점
	var text_width = text.bbox().width; // 텍스트 객체의 넓이
	var text_height = text.bbox().height; // 텍스트 객체의 높이
	let text_y_position = 'MIDDLE'; // 디폴트 : 텍스트의 중앙에 라인이 붙는다.
	
	// 텍스트 객체의 높이 범위 (top ~ bottom) 
	let text_top = text.cy() - (text.bbox().h / 2) - text.fontSize; // 보정값 폰트사이즈 만큼
	let text_bottom = text.cy() + (text.bbox().h / 2) + text.fontSize; // 보정값 폰트사이즈 만큼
	
    ////////////////
    // 서클 시작점 설정
    ///////////////
    
    // 분기1. 서클의 중심이 텍스트의 높이 범위 안에 속하는가?
    // 범위안에 속한다.
    if(circle.cy() <= text_bottom && circle.cy() >= text_top){
        
        text_y_position = 'MIDDLE'; // 텍스트 시작점 설정을 위한 flag
        
    // 텍스트보다 상단에 있다.
    } else if (circle.cy() < text_top){
        
        text_y_position = 'UP'; // 텍스트 시작점 설정을 위한 flag
    
    // 텍스트보다 하단에 있다.
    } else if (circle.cy() > text_bottom){
        
        text_y_position = 'DOWN'; // 텍스트 시작점 설정을 위한 flag
        
    }
    
    ////////////////
    // 텍스트 시작점 설정
    ///////////////
    
    // 분기1. 서클의 중심이 텍스트의 넓이 범위 안에 속하는가?
    if (circle.cx() > text.x() + text_width) {
        text_x_value = text.x() + text_width;
        text_y_position = 'MIDDLE';
    
    } else if (circle.cx() >= text.x() && circle.cx() <= text.x() + text_width) {
        text_x_value = text.x() + (text_width/2);
    
    } else {
        text_x_value = text.x();
        text_y_position = 'MIDDLE';
    }
    
    // 분기2. Y축의 플래그에 따른 Y축 설정 
    if (text_y_position == 'UP') {
        text_y_value = text.y();
    
    } else if (text_y_position == 'MIDDLE') {
        text_y_value = text.y() + (text_height / 2);
    
    } else {
        text_y_value = text.y() + text_height;
    }

	line_array[0] = [circle.cx(), circle.cy()];
	line_array[1] = [text_x_value, text_y_value];

	return line_array;
	
};
