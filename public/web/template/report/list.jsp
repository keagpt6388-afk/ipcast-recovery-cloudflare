






























































































<div class="h-table list-table header-fixed" ng-class="{'ie-table':is_ie}">
	<table>
		<thead ng-init="setDefaultOrder(report_index)">
			<tr>
				<th ng-if="template_list[report_index].VARIABLE_CHOICE_ATTABLE && (!is_masking || report_result.IS_FREE_URL === 'Y')" class="check-col" style="width: 35px">
					<input type="checkbox" class="checkbox" id="keyword_all" ng-model="report.IS_CHECK_ALL" ng-change="changeReportResultCheckAll(report_index)" ng-disabled="excel_obj[report_index].excel_type.VALUE === 'A'">
					<label class="checkbox-label" for="keyword_all"></label>
				</th>
				<th ng-if="report.PAGE_UI_TOSHOW_YN === 'Y'" class="numb-col" style="width: 45px;" ng-bind="locale_result.REPORT_LIST_NUMBER"></th>
				<th ng-repeat="header in report.HEADER_LIST" ng-class="{'has-order' : (header.IS_ORDER && report.PAGE_UI_TOSHOW_YN === 'Y' && report.RESULT_LIST.length > 1), 'no-wordbreak' : header.USE_WORDBREAK === false, 'has-annotation': header.ANNOTATION_ORDER}" ng-if="header.DATA_DISPLAY_TYPE !== 'NOT_USE_FOR_SHOW'">
					<span ng-bind-html="header.HEADER_NAME ? header.HEADER_NAME : '-'"></span>
					<span class="annotation-label" ng-if="header.ANNOTATION_ORDER">({{header.ANNOTATION_ORDER}})</span>
					
					<button type="button" class="table-align-btn"
						ng-if="(header.IS_ORDER && report.PAGE_UI_TOSHOW_YN === 'Y' && report.RESULT_LIST.length > 1)"
						ng-class="{'up' : paging_obj[report_index].order_key === header.HEADER_KEY && paging_obj[report_index].order_type === 'ASC', 'down' : paging_obj[report_index].order_key === header.HEADER_KEY && paging_obj[report_index].order_type === 'DESC'}"
						ng-click="getSortingResultInReport(header.HEADER_KEY, report_index)"></button>
				</th>
			</tr>
		</thead>
		<tbody>
			
			<tr class="top-result" ng-if="report.TOP_RESULT && report.TOP_RESULT_SIZE > 0" >
				<td ng-if="template_list[report_index].VARIABLE_CHOICE_ATTABLE && (!is_masking || report_result.IS_FREE_URL === 'Y')"></td>
				<td ng-if="report.PAGE_UI_TOSHOW_YN === 'Y'"></td>
				<td ng-repeat="header in report.HEADER_LIST" 
					ng-if="report.TOP_RESULT[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'NOT_USE_FOR_SHOW'" 
					ng-class="{'left' : isTextAlign(report.TOP_RESULT, header.HEADER_KEY), 'no-wordbreak' : header.USE_WORDBREAK === false}" 
					ng-init="report.TOP_RESULT[header.HEADER_KEY].DISPLAY_VALUE = getFormatValue(report.TOP_RESULT[header.HEADER_KEY].DATA_DISPLAY_TYPE, report.TOP_RESULT[header.HEADER_KEY].VALUE, header.HEADER_KEY)" >
					
					
					<a ng-if="report.TOP_RESULT[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'CONVERT_ARROW' && report.TOP_RESULT[header.HEADER_KEY].LINK_TYPE !== 'NONE' && report.TOP_RESULT[header.HEADER_KEY].VALUE" ng-bind-html="report.TOP_RESULT[header.HEADER_KEY].DISPLAY_VALUE" convert-href="report.TOP_RESULT[header.HEADER_KEY]" target="_blank"></a>
					
					
					<span ng-if="report.TOP_RESULT[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'CONVERT_ARROW' && report.TOP_RESULT[header.HEADER_KEY].LINK_TYPE === 'NONE' && report.TOP_RESULT[header.HEADER_KEY].VALUE" ng-bind-html="report.TOP_RESULT[header.HEADER_KEY].DISPLAY_VALUE"></span>
					
					
					
					<img ng-if="report.TOP_RESULT[header.HEADER_KEY].DATA_DISPLAY_TYPE === 'CONVERT_ARROW' && report.TOP_RESULT[header.HEADER_KEY].VALUE >= 0" ng-src="{{CONTEXT.IMG}}/report/trending_up.png" class="trend-img">
					
					<img ng-if="report.TOP_RESULT[header.HEADER_KEY].DATA_DISPLAY_TYPE === 'CONVERT_ARROW' && report.TOP_RESULT[header.HEADER_KEY].VALUE < 0" ng-src="{{CONTEXT.IMG}}/report/trending_down.png" class="trend-img" >
					
					
					<span ng-if="!report.TOP_RESULT[header.HEADER_KEY].VALUE">-</span>
				</td>
			</tr>
			
			
			<tr ng-if="(!report.RESULT_LIST || report.RESULT_LIST.length === 0)">
				<td colspan="{{report.PAGE_UI_TOSHOW_YN === 'Y' ? report.HEADER_LIST.length + 2 : report.HEADER_LIST.length}}" ng-bind="locale_result.REPORT_NO_LIST"></td>
			</tr>
			
			
			<tr ng-repeat="result in report.RESULT_LIST">
				<td ng-if="template_list[report_index].VARIABLE_CHOICE_ATTABLE && (!is_masking || report_result.IS_FREE_URL === 'Y')">
					<input type="checkbox" class="checkbox" id="keyword_{{$index}}" ng-model="result.IS_CHECKED" ng-change="changeReportResultCheckIndi(report_index)" ng-disabled="excel_obj[report_index].excel_type.VALUE === 'A'">
					<label class="checkbox-label" for="keyword_{{$index}}"></label>
				</td>
				<td ng-if="report.PAGE_UI_TOSHOW_YN === 'Y'">{{ ((paging_obj[report_index].num - 1) * paging_obj[report_index].limit) + ($index + 1) }}</td>
				<td ng-repeat="header in report.HEADER_LIST" 
					ng-class="{'left' : isTextAlign(result, header.HEADER_KEY)}"
					ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'NOT_USE_FOR_SHOW'"
					ng-init="result[header.HEADER_KEY].DISPLAY_VALUE = getFormatValue(result[header.HEADER_KEY].DATA_DISPLAY_TYPE, result[header.HEADER_KEY].VALUE, header.HEADER_KEY)" >
									
					
					<a ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'CONVERT_ARROW' && result[header.HEADER_KEY].LINK_TYPE !== 'NONE' && result[header.HEADER_KEY].VALUE" ng-bind-html="result[header.HEADER_KEY].DISPLAY_VALUE" convert-href="result[header.HEADER_KEY]"></a>
					
					
					<span ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'CONVERT_ARROW' && result[header.HEADER_KEY].LINK_TYPE === 'NONE' && result[header.HEADER_KEY].VALUE" ng-bind-html="result[header.HEADER_KEY].DISPLAY_VALUE"></span>
					
					
					
					<img ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE === 'CONVERT_ARROW' && result[header.HEADER_KEY].VALUE && result[header.HEADER_KEY].VALUE >= 0" ng-src="{{CONTEXT.IMG}}/report/trending_up.png" class="trend-img">
					
					<img ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE === 'CONVERT_ARROW' && result[header.HEADER_KEY].VALUE && result[header.HEADER_KEY].VALUE < 0" ng-src="{{CONTEXT.IMG}}/report/trending_down.png" class="trend-img">
					
					
					<span ng-if="result[header.HEADER_KEY].VALUE !== 0 && !result[header.HEADER_KEY].VALUE">-</span>
				</td>
			</tr>
			
		</tbody>
	</table>

	
	<div class="paging-wrap" ng-if="report.PAGE_UI_TOSHOW_YN === 'Y'">
		<div class="number-limit">
			<span class="filter-title" ng-bind="locale_result.REPORT_ROW_SIZE"></span>
			<ul>
				<li ng-class="{'select' : paging_obj[report_index].limit == 10}">
					<a href="javascript:;" ng-click="clickRowSize(report_index, 10, $event)">10</a>
				</li>
				<li ng-class="{'select' : paging_obj[report_index].limit == 20}">
					<a href="javascript:;" ng-click="clickRowSize(report_index, 20, $event)">20</a>
				</li>
				<li ng-class="{'select' : paging_obj[report_index].limit == 25}">
					<a href="javascript:;" ng-click="clickRowSize(report_index, 25, $event)">25</a>
				</li>
				<li ng-class="{'select' : paging_obj[report_index].limit == 50}">
					<a href="javascript:;" ng-click="clickRowSize(report_index, 50, $event)">50</a>
				</li>
				<li ng-class="{'select' : paging_obj[report_index].limit == 100}">
					<a href="javascript:;" ng-click="clickRowSize(report_index, 100, $event)">100</a>
				</li>
				<li ng-class="{'select' : paging_obj[report_index].limit == 250}">
					<a href="javascript:;" ng-click="clickRowSize(report_index, 250, $event)">250</a>
				</li>
				<li ng-class="{'select' : paging_obj[report_index].limit == 500}">
					<a href="javascript:;" ng-click="clickRowSize(report_index, 500, $event)">500</a>
				</li>
			</ul>
		</div>
		<div class="paging" paging-html="report.PAGING_HTML"></div>
	</div>
</div>



<div ng-include="CONTEXT.TEMPLATE + '/report/annotation.jsp'"></div>



<div ng-include="CONTEXT.TEMPLATE + '/report/chart.jsp'"></div>
