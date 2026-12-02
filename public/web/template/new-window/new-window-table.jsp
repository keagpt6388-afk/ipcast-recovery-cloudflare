






























































































<div class="h-table list-table header-fixed" ng-class="{'ie-table':is_ie}">
	<table>
		<thead>
			<tr>
				<th ng-repeat="header in report.HEADER_LIST" ng-class="{'no-wordbreak' : header.USE_WORDBREAK === false, 'has-annotation': header.ANNOTATION_ORDER}" ng-if="header.DATA_DISPLAY_TYPE !== 'NOT_USE_FOR_SHOW'">
					<span ng-bind-html="header.HEADER_NAME ? header.HEADER_NAME : '-'"></span>
					<span class="annotation-label" ng-if="header.ANNOTATION_ORDER">({{header.ANNOTATION_ORDER}})</span>
				</th>
			</tr>
		</thead>
		<tbody>
			
			
			<tr ng-if="(!report.RESULT_LIST || report.RESULT_LIST.length === 0)">
				<td colspan="{{report.HEADER_LIST.length}}" ng-bind="locale_result.REPORT_NO_LIST"></td>
			</tr>
			
			
			<tr ng-repeat="result in report.RESULT_LIST">
				<td ng-repeat="header in report.HEADER_LIST"
					ng-class="{'el-td-{{$index}}' : true, 'left' : isTextAlign(result, header.HEADER_KEY)}"
					ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'NOT_USE_FOR_SHOW'"
					ng-init="result[header.HEADER_KEY].DISPLAY_VALUE = getFormatValue(result[header.HEADER_KEY].DATA_DISPLAY_TYPE, result[header.HEADER_KEY].VALUE, header.HEADER_KEY)">
					
					
					<a ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'CONVERT_ARROW' && result[header.HEADER_KEY].LINK_TYPE !== 'NONE' && result[header.HEADER_KEY].VALUE" ng-bind-html="result[header.HEADER_KEY].DISPLAY_VALUE" convert-href="result[header.HEADER_KEY]"></a>
					
					
					<span ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE !== 'CONVERT_ARROW' && result[header.HEADER_KEY].LINK_TYPE === 'NONE' && result[header.HEADER_KEY].VALUE" ng-bind-html="result[header.HEADER_KEY].DISPLAY_VALUE"></span>
					
					
					
					<img ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE === 'CONVERT_ARROW' && result[header.HEADER_KEY].VALUE && result[header.HEADER_KEY].VALUE >= 0" ng-src="{{CONTEXT.IMG}}/report/trending_up.png" class="trend-img" >
					
					<img ng-if="result[header.HEADER_KEY].DATA_DISPLAY_TYPE === 'CONVERT_ARROW' && result[header.HEADER_KEY].VALUE && result[header.HEADER_KEY].VALUE < 0" ng-src="{{CONTEXT.IMG}}/report/trending_down.png" class="trend-img" >
					
					
					<span ng-if="result[header.HEADER_KEY].VALUE !== 0 && !result[header.HEADER_KEY].VALUE">-</span>
				</td>
			</tr>
			
			
			<tr ng-init="setTableFormat(report)" style="display:none;"></tr>
		</tbody>
	</table>
</div>



<div ng-include="CONTEXT.TEMPLATE + '/new-window/new-window-annotation.jsp'"></div>



<div ng-include="CONTEXT.TEMPLATE + '/new-window/new-window-chart.jsp'"></div>
