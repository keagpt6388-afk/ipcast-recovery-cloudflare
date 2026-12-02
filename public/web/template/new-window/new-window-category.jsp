






























































































<div class="breadcrumb" ng-if="report.result_category_type === 'list'">
	<ul>
		<li>
			<a href="javascript:;" ng-click="clickUpperCategoryName(undefined, report_index)">All</a>
		</li>
		<li class="arrow" ng-repeat-start="upper_cate in report.UPPER_CATEGORY_LIST track by $index">&gt;</li>
		<li ng-repeat-end>
			<a href="javascript:;" ng-bind="upper_cate.CATE" ng-click="clickUpperCategoryName(upper_cate, report_index)"></a>
		</li>
	</ul>
</div>


<div class="h-table list-table header-fixed" ng-class="{'ie-table':is_ie}">
	<table ng-show="!report.result_category_type || report.result_category_type === 'list'">
		<thead>
			<tr>
				<th ng-repeat="header in report.HEADER_LIST" ng-class="{'has-order' : (header.IS_ORDER && report.RESULT_LIST.length > 1), 'no-wordbreak' : header.USE_WORDBREAK === false, 'has-annotation': header.ANNOTATION_ORDER}" ng-if="header.DATA_DISPLAY_TYPE !== 'NOT_USE_FOR_SHOW'">
					<span ng-bind-html="header.HEADER_NAME ? header.HEADER_NAME : '-'"></span>
					<span class="annotation-label" ng-if="header.ANNOTATION_ORDER">({{header.ANNOTATION_ORDER}})</span>
					
					<button type="button" class="table-align-btn" ng-if="(header.IS_ORDER && report.RESULT_LIST.length > 1)" ng-class="{'up' : paging_obj[report_index].order_key === header.HEADER_KEY && paging_obj[report_index].order_type === 'ASC', 'down' : paging_obj[report_index].order_key === header.HEADER_KEY && paging_obj[report_index].order_type === 'DESC'}" ng-click="getSortingResultInReport(header.HEADER_KEY, report_index)"></button>
				</th>
			</tr>
		</thead>
		<tbody>
			
			
			<tr ng-if="(!report.RESULT_LIST || report.RESULT_LIST.length === 0)">
				<td colspan="{{report.HEADER_LIST.length}}" ng-bind="locale_result.REPORT_NO_LIST"></td>
			</tr>
			
			
			
			<tr ng-repeat="result in report.RESULT_LIST" ng-if="result[report.HEADER_LIST[0].HEADER_KEY].FOR_BLOCK_DISPLAY_YN === 'N'">
				<td ng-repeat="header in report.HEADER_LIST" 
					ng-class="{'left' : isTextAlign(result, header.HEADER_KEY)}"
					ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'NOT_USE_FOR_SHOW'"
					ng-init="result[header.HEADER_KEY].DISPLAY_VALUE = getFormatValue(result[header.HEADER_KEY].DATA_DISPLAY_TYPE, result[header.HEADER_KEY].VALUE, header.HEADER_KEY)">
					
					
					<a ng-if="(header.HEADER_KEY === 'TECHCATE' || header.HEADER_KEY === 'PROCATE' || header.HEADER_KEY === 'MATCATE') && result[header.HEADER_KEY].VALUE" href="javascript:;" ng-click="getSubCate(result[header.HEADER_KEY + 'ID'].VALUE, report_index, result[header.HEADER_KEY].HAS_SUB_YN)" ng-bind-html="result[header.HEADER_KEY].DISPLAY_VALUE"></a>
					<a ng-if="(header.HEADER_KEY === 'TECHCATE' || header.HEADER_KEY === 'PROCATE' || header.HEADER_KEY === 'MATCATE') && result[header.HEADER_KEY].LINK" href="javascript:;" ng-click="clickCateLinkButton(result)" class="view-btn">
						<img ng-src="{{CONTEXT.IMG}}/tech/report_ico.svg">
					</a>
					
					
					<a ng-if="(header.HEADER_KEY !== 'TECHCATE' && header.HEADER_KEY !== 'PROCATE' && header.HEADER_KEY !== 'MATCATE') && result[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'CONVERT_ARROW' && result[header.HEADER_KEY].LINK_TYPE !== 'NONE' && result[header.HEADER_KEY].VALUE" ng-bind-html="result[header.HEADER_KEY].DISPLAY_VALUE" convert-href="result[header.HEADER_KEY]"></a>
					
					
					<span ng-if="(header.HEADER_KEY !== 'TECHCATE' && header.HEADER_KEY !== 'PROCATE' && header.HEADER_KEY !== 'MATCATE') && result[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'CONVERT_ARROW' && result[header.HEADER_KEY].LINK_TYPE === 'NONE' && result[header.HEADER_KEY].VALUE" ng-bind-html="result[header.HEADER_KEY].DISPLAY_VALUE"></span>
					
					
					
					<img ng-if="(header.HEADER_KEY !== 'TECHCATE' && header.HEADER_KEY !== 'PROCATE' && header.HEADER_KEY !== 'MATCATE') && result[header.HEADER_KEY].DATA_DISPLAY_TYPE === 'CONVERT_ARROW' && result[header.HEADER_KEY].VALUE && result[header.HEADER_KEY].VALUE >= 0" ng-src="{{CONTEXT.IMG}}/report/trending_up.png" class="trend-img">
					
					<img ng-if="(header.HEADER_KEY !== 'TECHCATE' && header.HEADER_KEY !== 'PROCATE' && header.HEADER_KEY !== 'MATCATE') && result[header.HEADER_KEY].DATA_DISPLAY_TYPE === 'CONVERT_ARROW' && result[header.HEADER_KEY].VALUE && result[header.HEADER_KEY].VALUE < 0" ng-src="{{CONTEXT.IMG}}/report/trending_down.png" class="trend-img" >
					
					
					<span ng-if="result[header.HEADER_KEY].VALUE !== 0 && !result[header.HEADER_KEY].VALUE">-</span>
				</td>
			</tr>
			
		</tbody>
	</table>
	
	
	<ul class="category-list" ng-if="report.result_category_type === 'block'">
		<li>
			<div class="big-category">
				<img ng-src="{{CONTEXT.IMG}}/tech/report_ico.svg">
				<h6 ng-if="report.UPPER_CATEGORY_LIST[0].CATE">{{report.UPPER_CATEGORY_LIST[0].CATE}}</h6>
				<h6 ng-if="!report.UPPER_CATEGORY_LIST[0].CATE">ALL</h6>
			</div>
			<div ng-repeat="sub_result in report.RESULT_LIST" ng-init="setCateId(sub_result)">
				<div class="no-open-depth" ng-if="!sub_result.IS_OPEN">
					<div class="dot-wrap" ng-click="clickDotWrap(sub_result, report.UPPER_CATEGORY_LIST.length+1)">
						<span class="dot" ng-class="{'on' : (report.UPPER_CATEGORY_LIST.length+1) === 1}"></span>
						<span class="dot" ng-class="{'on' : (report.UPPER_CATEGORY_LIST.length+1) === 2}"></span>
						<span class="dot" ng-class="{'on' : (report.UPPER_CATEGORY_LIST.length+1) === 3}"></span>
						<span class="dot" ng-class="{'on' : (report.UPPER_CATEGORY_LIST.length+1) >= 4}"></span>
					</div>
					
					<div class="category" ng-if="report.UPPER_CATEGORY_LIST">
						<a href="#" ng-click="clickCateLinkButton(sub_result)">{{report.UPPER_CATEGORY_LIST[report.UPPER_CATEGORY_LIST.length-1].CATE}}</a>
						<span class="label">{{report.UPPER_CATEGORY_LIST[report.UPPER_CATEGORY_LIST.length-1].PAT_NUM_TOT ? (report.UPPER_CATEGORY_LIST[report.UPPER_CATEGORY_LIST.length-1].PAT_NUM_TOT | number) : 0}} / {{report.UPPER_CATEGORY_LIST[report.UPPER_CATEGORY_LIST.length-1].GRADE ? report.UPPER_CATEGORY_LIST[report.UPPER_CATEGORY_LIST.length-1].GRADE : '-'}}</span>
					</div>
					<div class="arrow" ng-if="report.UPPER_CATEGORY_LIST"><img ng-src="{{CONTEXT.IMG}}/svg/right_b_ico.svg"></div>
					<div class="category">
						<a href ng-click="clickCateLinkButton(sub_result)">{{sub_result.CATE.DISPLAY_VALUE}}</a>
						<span class="label">{{sub_result.PAT_CNT_TOT.VALUE ? (sub_result.PAT_CNT_TOT.VALUE | number) : 0}} / {{sub_result.GRADE.VALUE ? sub_result.GRADE.VALUE : '-'}} / {{sub_result.LOWER_CATE_CNT.VALUE ? (sub_result.LOWER_CATE_CNT.VALUE | number) : '-'}}</span>
					</div>
				</div>
				<div class="open-depth" ng-if="sub_result.IS_OPEN">
					<div class="category" ng-repeat="open_depth in sub_result.open_depth_list" ng-init="generateOpenDepthUrl(sub_result)">
						<div class="dot-wrap" ng-click="sub_result.IS_OPEN = false;">
							<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 1}"></span>
							<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 2}"></span>
							<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL === 3}"></span>
							<span class="dot" ng-class="{'on' : open_depth.ORD_LEVEL >= 4}"></span>
						</div>
						<a href="{{CONTEXT.HOME}}/report/reportResult.hs?{{open_depth.URI_PARAM}}" target="_blank" >{{open_depth.CATE}}</a>
						<span class="label">{{open_depth.PAT_NUM_TOT ? (open_depth.PAT_NUM_TOT | number) : 0}} / {{open_depth.GRADE ? open_depth.GRADE : '-'}} / {{open_depth.LOWER_CATE_CNT ? open_depth.LOWER_CATE_CNT : '-'}}</span>
					</div>
				</div>
			</div>
		</li>
	</ul>
	
	
</div>



<div ng-include="CONTEXT.TEMPLATE + '/new-window/new-window-annotation.jsp'"></div>



<div ng-include="CONTEXT.TEMPLATE + '/new-window/new-window-chart.jsp'"></div>
