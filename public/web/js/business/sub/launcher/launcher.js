
// [복구] 노드가 이미 최상단(뒤에 defs만 남음)인지 판단. svg.js front()는 루트에서 defs를 항상 맨 뒤로 옮긴다.
function isLauncherFront(node) {
    let next = node.nextSibling;
    while (next && next.nodeName.toLowerCase() === 'defs') { next = next.nextSibling; }
    return !next;
}

function initLauncher($scope, $timeout, $compile, $window) {
    // [복구] 데이터 없음 방어: REPL_CD가 000000이 아니거나(예: 100402/100302/100403) FILE_PATH·TEXT_LIST가 없으면
    // 런처(SVG·배경 이미지 요청)를 초기화하지 않고 안내만 표시한다. (CONTEXT.LAUNCHER_URL + '/web/file/undefined' 요청 방지)
    var launcher_data = $scope.result;
    if (!launcher_data || launcher_data.REPL_CD !== '000000' || !launcher_data.FILE_PATH || !Array.isArray(launcher_data.TEXT_LIST)) {
        if (typeof $scope.alert_on === 'function') {
            $scope.alert_on('red', (launcher_data && launcher_data.REPL_MSG) ? launcher_data.REPL_MSG : '표시할 데이터가 없습니다.');
        }
        return false;
    }
    
    // init launcher
    $scope.publish_detail = $scope.result;
    $scope.svg_area = new mkSvgArea('svg_area'); // 영역 생성
    
    // 뷰박스 설정
    $scope.svg_area.viewbox(0, 0, 1200, 700);
    
    // 이미지 지정
    let image_path = CONTEXT.LAUNCHER_URL + '/web/file/' +$scope.publish_detail.FILE_PATH;
    $scope.image = new mkImg($scope.svg_area, image_path); // SVG 영역에 이미지 지정
    $scope.image.attr('width', '100%');
    $scope.image.attr('height', '100%');
    
    // timeout 필수. 위의 SVG 영역들의 재원이 반영되지 않은 상태에서 랜더링 시 TEXT의 크기 설정이 달라질 수 있음.
    $timeout(function(){
    
        // 태그정보 랜더링
        $scope.publish_detail.TEXT_LIST.forEach(function(textObj, idx){
        
            if(textObj.IS_TAG_YN != 'Y'){
                return; // continue
            }
            
            textObj.TAG_LIST.forEach(function(tagObj){
                
                // 서클 생성
                let circle = new mkCircle($scope.svg_area, 7, tagObj.CIRCLE_CX, tagObj.CIRCLE_CY);
                circle.css('fill', textObj.CIRCLE_COLOR);
                
                // text의  좌표 객체 설정
                let text_option_obj = {
                    'x' : tagObj.TEXT_X,
                    'y' : tagObj.TEXT_Y
                };
                
                // text 생성
                let text = new mkTextForRepeat($scope.svg_area, textObj, text_option_obj);
                text.css('fill', textObj.TEXT_COLOR);
                text.css('cursor', 'move');
                
                // rect의  옵션 객체 설정
                let rect_option_obj = {
                    'x' : text.bbox().x,
                    'y' : text.bbox().cy,
                    'width' : text.bbox().width,
                    'height' : text.bbox().height,
                    'radius' : 4,
                    // [복구] 비로그인도 펼침 아이콘 1개가 들어갈 여백 확보(로그인: 대표링크+펼침 2개=35)
                    'iconMargin' : ($scope.aBox.loginPublicSeq ? 35 : 24),
                    'padding' : 4,
                    'color' : textObj.RECT_COLOR
                };
                
                // rect 생성
                let rect = new mkRect($scope.svg_area, rect_option_obj);
                rect.fontSize = textObj.FONT_SIZE; // 라인 연결을 위해 반드시 필요
                
                // height 고정
                let dynamic_height = 150;
                
                // 컬랩스 생성
                let collapse = new mkCollapseForRepeat($scope.svg_area, rect, textObj, dynamic_height);
                collapse.css('text-align', 'left');
                collapse.css('background', '#fff');
                
                // 로그인 여부에 따라서 로직 분기
                let group_target_array;
                if ($scope.aBox.loginPublicSeq) {
                    
                    // 아이콘 옵션 객체 설정
                    let icon_option_obj = {
                        'x' : rect.bbox().x2,
                        'y' : rect.bbox().cy,
                        'fontSize' : textObj.FONT_SIZE,
                        'delIconPadding' : 5,
                        'colIconPadding' : 10,
                        'linkIconPadding' : 15,
                        'textIndex' : idx
                    };
                    
                    // 컬랩스 아이콘 생성
                    let collapse_icon = new mkCollapseTextIcon($scope.svg_area, icon_option_obj, '\ue5c5');
                    collapse_icon.css('fill', textObj.TEXT_COLOR);
                    collapse_icon.addClass('col-icon');
                  
                    icon_option_obj.linkFlag = collapse_icon.bbox().x;
                  
                    // 대표링크 아이콘 생성
                    let link_icon = new mkLinkTextIcon($scope.svg_area, icon_option_obj, '\ue895');
                    link_icon.css('fill', textObj.TEXT_COLOR);
                    
                    group_target_array = [rect, text, link_icon, collapse_icon, collapse]; // 그룹화 대상 지정
                    
                } else {
                    // [복구] 비로그인: 대표링크 아이콘은 생략하되, 공개 링크 접근을 위해 펼침 아이콘은 생성한다.
                    // (변경 전: 아이콘 전부 생략 → collapse 가 숨겨진 채 width/height 0 이라 링크 접근 불가)
                    let anon_icon_option_obj = {
                        'x' : rect.bbox().x2,
                        'y' : rect.bbox().cy,
                        'fontSize' : textObj.FONT_SIZE,
                        'colIconPadding' : 12
                    };
                    let anon_collapse_icon = new mkCollapseTextIcon($scope.svg_area, anon_icon_option_obj, '\ue5c5');
                    anon_collapse_icon.css('fill', textObj.TEXT_COLOR);
                    anon_collapse_icon.addClass('col-icon');
                    group_target_array = [rect, text, anon_collapse_icon, collapse]; // 그룹화 대상 지정
                }
                
                // 그룹화
                let text_group = new mkGroup($scope.svg_area, group_target_array);
                
                // Angular 컴파일
                let compile_text_group = $compile(angular.element(text_group.node));
                compile_text_group($scope);
                
                // 라인 생성
                let line = new mkLineC360($scope.svg_area, circle, rect);
                line.css({'stroke' : textObj.LINE_COLOR, 'stroke-width' : 3, 'stroke-miterlimit' : 10, 'opacity' : 0.7})
                
                // 라인의 랜더링 순서 변경 -> 원의 중점에 line를 설정했으므로 라인이 원의 위에 있으면 이상하기 때문
                line.insertBefore(circle);
                
                // 마우스 오버 시 텍스트그룹의 DOM 위치를 최상단으로 이동
                text_group.mouseenter(function(){
                    text_group.css('cursor', 'move');
                    // [복구] 이미 최상단이면 재삽입하지 않는다. 매번 DOM을 재삽입하면 mouseover가 반복 발생해
                    // mousedown/mouseup 대상이 어긋나 click(펼침 아이콘)이 전달되지 않는다.
                    if (!isLauncherFront(text_group.node)) {
                        text_group.front();
                    }
                });
                
                // 텍스트그룹 드래그
                text_group.draggable().on('dragmove', e => {
                    
                    // 드래그 제약사항 설정
                    let hendler = e.detail.handler;
                    let group_box = e.detail.box;
                    let view_box = $scope.svg_area.viewbox();
                    
                    // x좌측
                    if(group_box.x <= view_box.x){
                        e.preventDefault();
                        hendler.move(view_box.x, group_box.y)
                    }
                    
                    // x우측
                    if(group_box.x2 >= view_box.x2){
                        e.preventDefault();
                        hendler.move((view_box.x2 - group_box.width), group_box.y)
                    }   
                        
                    // y상단
                    if(group_box.y <= view_box.y){
                        
                        e.preventDefault();

                        // 좌상단 모서리
                        if(group_box.x <= view_box.x){
                            hendler.move(view_box.x, view_box.y)
                        
                        // 우상단 모서리
                        } else if (group_box.x2 >= view_box.x2){
                            hendler.move((view_box.x2 - group_box.width), view_box.y)
                            
                        // 상단
                        } else {
                            hendler.move(group_box.x, view_box.y)
                        }
                        
                    }
                    
                    // y하단
                    if(group_box.y2 >= view_box.y2){
                        e.preventDefault();
                        
                        // 좌하단 모서리
                        if(group_box.x <= view_box.x){
                            hendler.move(view_box.x, (view_box.y2 - group_box.height))
                        
                        // 우하단 모서리
                        } else if (group_box.x2 >= view_box.x2){
                            hendler.move((view_box.x2 - group_box.width), (view_box.y2 - group_box.height))
                            
                        // 하단
                        } else {
                            hendler.move(group_box.x, (view_box.y2 - group_box.height))
                        }
                    }
                    
                    let move_array = dragNodeC360(circle, line, rect);
                    
                    line.attr({
                        x1 : move_array[0][0],
                        y1 : move_array[0][1],
                        x2 : move_array[1][0],
                        y2 : move_array[1][1],
                    });
                    
                });
                    
                // 텍스트그룹 드래그 END
                text_group.on('dragend', e => {
                    text_group.draggable(false);
                });
                
                // 써클 마우스 오버 리스너
                circle.mouseover(function(){
                    // 서클의 DOM 위치를 최상단으로 이동
                    // [복구] 위와 같은 이유로 이미 해당 위치면 재삽입하지 않는다.
                    if (collapse.node.parentNode && collapse.node.parentNode.firstChild !== collapse.node) {
                        collapse.back();
                    }
                    if (!isLauncherFront(circle.node)) {
                        circle.front();
                    }
                    circle.css({'cursor' : 'move'})
                    
                });
                
                // 써클 드래그 리스너
                circle.draggable().on('dragmove', e => {
                    
                    // 드래그 제약사항 설정
                    let hendler = e.detail.handler;
                    let circle_box = e.detail.box;
                    let view_box = $scope.svg_area.viewbox();
                    
                    // x좌측
                    if(circle_box.x <= view_box.x){
                        e.preventDefault();
                        hendler.move(view_box.x, circle_box.y);
                    }
                    
                    // x우측
                    if(circle_box.x2 >= view_box.x2){
                        e.preventDefault();
                        hendler.move((view_box.x2 - circle_box.width), circle_box.y)
                    }   
                        
                    // y상단
                    if(circle_box.y <= view_box.y){
                        
                        e.preventDefault();

                        // 좌상단 모서리
                        if(circle_box.x <= view_box.x){
                            hendler.move(view_box.x, view_box.y)
                        
                        // 우상단 모서리
                        } else if (circle_box.x2 >= view_box.x2){
                            hendler.move((view_box.x2 - circle_box.width), view_box.y)
                            
                        // 상단
                        } else {
                            hendler.move(circle_box.x, view_box.y)
                        }
                        
                    }
                    
                    // y하단
                    if(circle_box.y2 >= view_box.y2){
                        e.preventDefault();
                        
                        // 좌하단 모서리
                        if(circle_box.x <= view_box.x){
                            hendler.move(view_box.x, (view_box.y2 - circle_box.height))
                        
                        // 우하단 모서리
                        } else if (circle_box.x2 >= view_box.x2){
                            hendler.move((view_box.x2 - circle_box.width), (view_box.y2 - circle_box.height))
                            
                        // 하단
                        } else {
                            hendler.move(circle_box.x, (view_box.y2 - circle_box.height))
                        }
                    }
                    
                    let move_array = dragNodeC360(circle, line, rect);
                    
                    line.attr({
                        x1 : move_array[0][0],
                        y1 : move_array[0][1],
                        x2 : move_array[1][0],
                        y2 : move_array[1][1],
                    });
                    
                });
                
                // 서클 드래그 END
                circle.on('dragend', e => {
                    circle.draggable(false);
                });
                
                
            }); // tag
            
        }); // text
    
    }, 200); // timeout
    
    // 대표링크 연결 아이콘 클릭 FUNCTION
    $scope.openRepLink = function(textIndex){
        let link_obj = $scope.publish_detail.TEXT_LIST[textIndex].LINK_LIST.find( e => e.IS_REP_LINK == 'Y');
        $scope.openLink(link_obj);
    };
    
    // 링크 오픈 FUNCTION
    $scope.openLink = function(linkObj, event){
        
        let url;
        let target_locale;
        
        if(!linkObj){
            let el = angular.element(event.currentTarget);
            url = el.data('link');
            target_locale = el.data('target-locale');
            
        } else {
            url = linkObj.LINK_URL;
            target_locale = linkObj.LINK_TARGET_LOCALE;
        }
        
        if(!url || !target_locale){
            return false;
        }
        
        // TARGET_LOCALE값이 있다면 링크 오픈 시 해당 LOCALE로 오픈
        let locale_index = url.toUpperCase().indexOf('LOCALE=');

        if(target_locale && locale_index != -1){
            
            let url_obj = getUrlParamObject(url);
            let set_target_locale = target_locale.toUpperCase();
            let default_lang = 'EN';
            
            // 로케일에 따른 디폴트 랭 설정
            switch (target_locale) {
            case 'KR':
                default_lang = 'KO';
                break;
            case 'CN':
                default_lang = 'CN';
                break;
            case 'JP':
                default_lang = 'JP';
                break;
            case 'EP':
                default_lang = 'EN';
                break;
            }
            
            // 언어 정보 변경
            url_obj.LOCALE = set_target_locale;
            //url_obj.UI_LANG = default_lang;
            //url_obj.LANG = default_lang;
            
            // url 재생성
            url = getUrlString(url_obj);
        }
        
        $window.open(url)
    };
}

// 컬랩스 펼치기 디렉티브 함수
function launcherIconClick(scope, element, attrs) {
    
    // 최초 생성시 초기화
    let svg_el = element.closest('svg');
    // [복구] 위치 계산은 SVG 좌표계(viewBox 1200x700) 기준이어야 한다. 화면 픽셀 크기를 쓰면 좁은 화면에서 팝업이 잘린다.
    let vb = (svg_el.attr('viewBox') || '0 0 1200 700').split(/[\s,]+/).map(Number);
    let svg_width = vb[2] || 1200;
    let svg_height = vb[3] || 700;
    let rect_el = element.siblings('rect');
    let foreign_el = element.siblings('foreignObject');
    let collapse_el = element.siblings('foreignObject').find('.collapse');
    
    let origin_width = Number(foreign_el.attr('width'));
    let origin_height = Number(foreign_el.attr('height'));
    
    if(!collapse_el.is(':visible')){
        foreign_el.attr({'width' : 0, 'height' : 0});
    }
    
    element.on('click', function(){
        if(collapse_el.is(':visible')){
            element.html('\ue5c5'); // 화살표 변경
            foreign_el.attr({'width' : 0, 'height' : 0});
            collapse_el.hide('fast');
            
        } else {
            element.html('\ue5c7'); // 화살표 변경
            
            // x, y 좌표를 현재 컨테이너에 넘치는지 여부에 따라서 결정
            let rect_x = Number(rect_el.attr('x'));
            let rect_y = Number(rect_el.attr('y'));
            let rect_width = Number(rect_el.attr('width'));
            let rect_height = Number(rect_el.attr('height'));
            
            // 가로 위치에 따라 레이어 위치 조정
            // 오른쪽으로 넘어간 경우 왼쪽으로 펼침
            if (svg_width < origin_width + rect_x) {
                foreign_el.attr('x', rect_x + rect_width - origin_width);
            }
            // 그 외의 경우 rect와 위치 맞춤
            else {
                foreign_el.attr('x', rect_x);
            }
            
            // 세로 위치에 따라 레이어 위치 조정
            // 아래로 넘어간 경우 위로 펼침
            if (svg_height < origin_height + rect_y + rect_height) {
                foreign_el.attr('y', rect_y - origin_height);
            }
            // 그 외의 경우 rect 바로 아래 펼침
            else {
                foreign_el.attr('y', rect_y + rect_height);
            }
            
            // [복구] viewBox 밖으로 잘리지 않도록 보정
            let fx = Number(foreign_el.attr('x'));
            let fy = Number(foreign_el.attr('y'));
            foreign_el.attr('x', Math.max(0, Math.min(fx, svg_width - origin_width)));
            foreign_el.attr('y', Math.max(0, Math.min(fy, svg_height - origin_height)));
            
            foreign_el.attr({'width' : origin_width, 'height' : origin_height});
            collapse_el.show('fast');
        }
        
    });
    
};

// 컬랩스 접기 디렉티브 함수
function launcherCollapseButton(scope, element, attrs) {
    
    // 최초 생성시 초기화
    let foreign_el = element.closest('foreignObject');
    let collapse_el = foreign_el.find('.collapse');
    let collapse_icon_el = foreign_el.siblings('.col-icon');
    
    let origin_width = foreign_el.attr('width');
    let origin_height = foreign_el.attr('height');
    
    if(!collapse_el.is(':visible')){
        foreign_el.attr({'width' : 0, 'height' : 0});
    }
    
    element.on('click', function(){
        
        if(collapse_el.is(':visible')){
            collapse_icon_el.html('\ue5c5'); // 화살표 변경
            foreign_el.attr({'width' : 0, 'height' : 0});
            collapse_el.hide('fast');
            
        } else {
            collapse_icon_el.html('\ue5c7'); // 화살표 변경
            foreign_el.attr({'width' : origin_width, 'height' : origin_height});
            collapse_el.show('fast');
        }
        
    });
    
};

// 링크 정보 레이어 펼치기 아이콘 클릭 감지 디렉티브 함수
function launcherDetectClick(scope, element, attrs) {
    
    scope.current_left = 0;
    scope.current_top = 0;
    
    element.on('click', function(event){
        
        // 선택된 텍스트의 링크 정보 변수화
        scope.$apply(function(){
            scope.$publishScope.selected_link_list = scope.$publishScope.publish_detail.TEXT_LIST[attrs.textIndex].LINK_LIST;
        })
        
        let table_element = element.closest('.tbody');
        let table_origin_height = table_element.height();
        let td_element = element.closest('.td.title');
        
        let td_height = td_element.height();
        
        let layer_element = angular.element('#link_layer');
        
        // 레이어 위치 선정
        let padding = 10;
        let layer_width = layer_element.width();
        
        let left = element.offset().left + (element.width() + padding);
        let top = element.offset().top;
        
        // 열려있을 경우
        if(layer_element.is(':visible')){
            
            // 위치가 똑같은 경우 닫기
            if(scope.current_left == left && scope.current_top == top){
                layer_element.hide();
            
            // 위치가 변경된 경우 변경된 위치로 이동
            } else {
                
                scope.current_left = left;
                scope.current_top =  top;
                
                layer_element.offset({'left' : left, 'top' : top});
            }
        
        // 닫혀있는 경우
        } else {
            
            scope.current_left = left;
            scope.current_top =  top;
            
            layer_element.show('fast');
            layer_element.offset({'left' : left, 'top' : top});
        }
    
    });
    
};