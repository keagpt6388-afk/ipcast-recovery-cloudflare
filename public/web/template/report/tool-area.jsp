





























































































<div class="tool-area">
	
	
	<div class="content-type-select" ng-show="report.DISPLAY_TYPE === 'CATEGORY'">
		<a href="javascript:void(0);" ng-class="{'select' : report.result_category_type === 'block'}" ng-click="report.result_category_type = 'block'"><img ng-src="{{CONTEXT.IMG}}/svg/block_type_ico.svg"></a>
		<a href="javascript:void(0);" ng-class="{'select' : report.result_category_type === 'list'}" ng-click="report.result_category_type = 'list'"><img ng-src="{{CONTEXT.IMG}}/svg/list_type_ico.svg"></a>
	</div>
	
	<div class="filter-wrap total-count">
		<div class="filter-result">
			{{locale_result.REPORT_TOTAL_COUNT}}<span class="label">{{report.TOTAL_COUNT | number}}</span>
		</div>
	</div>
	
	<div class="locale-wrap" ng-show="report.RE_LOCALE_YN === 'Y' || report.RELLOCALE_YN === 'Y'"> 
		
		<div class="filter" ng-if="report.RE_LOCALE_YN === 'Y'">
			<span class="filter-title" ng-bind="locale_result.REPORT_RE_LOCALE_TITLE"></span>
			<div class="selectbox" ng-init="setDefaultReLocale(report_index)" >
				<label for="re_locale_{{report_index}}">{{re_locale_obj[report_index] ? re_locale_obj[report_index] : '-'}}</label>
				<select id="re_locale_{{report_index}}" ng-model="re_locale_obj[report_index]" ng-options="re_locale.VALUE as re_locale.OPTION_NAME for re_locale in report.RE_LOCALE_OPTION_LIST" ng-change="changeRelocale(report_index)">
					
				</select>
				<span id="re_locale_comment" class="view-layer" ng-bind="locale_result.REPORT_RE_LOCALE_COMMENT"></span>
			</div>
		</div>
		
		
		<div class="filter" ng-if="report.RELLOCALE_YN === 'Y'">
			<span class="filter-title" ng-bind="locale_result.REPORT_RELLOCALE_TITLE"></span>
			<div class="selectbox" ng-init="setDefaultRelLocale(report_index)">
				<label for="rellocale_{{report_index}}">{{rellocale_obj[report_index] ? rellocale_obj[report_index] : '-'}}</label>
				<select id="rellocale_{{report_index}}" ng-model="rellocale_obj[report_index]" ng-options="rellocale.VALUE as rellocale.OPTION_NAME for rellocale in report.RELLOCALE_OPTION_LIST" ng-change="reloadingSingleReport(report_index)">
					
				</select>
			</div>
		</div>
	</div>
	
	
	<div class="kw-wrap" ng-show="report.USING_KW_GROUP_YN === 'Y' || report.KW_CLASSIFICATION_YN === 'Y'">
		
		<div class="filter" ng-if="report.USING_KW_GROUP_YN === 'Y'">
			<span class="filter-title" ng-bind="locale_result.REPORT_KW_GROUP_TITLE"></span>
			<div class="selectbox" ng-init="setDefaultKwGroup(report_index)">
				<label for="kw_group_{{report_index}}">{{kw_group_obj[report_index].OPTION_NAME ? kw_group_obj[report_index].OPTION_NAME : '-'}}</label>
				<select id="kw_group_{{report_index}}" ng-model="kw_group_obj[report_index]" ng-options="kw_group.OPTION_NAME for kw_group in report.KW_GROUP_YN_OPTION_LIST" ng-change="reloadingSingleReport(report_index)">
					
				</select>
			</div>
		</div>
		
		
		<div class="filter" ng-if="report.KW_CLASSIFICATION_YN === 'Y'">
			<span class="filter-title" ng-bind="locale_result.REPORT_KW_CLASSIFICATION_TITLE"></span>
			
			<div class="selectbox" ng-init="setDefaultKwClassification(report_index)">
				<label for="kw_classification_1depth_{{report_index}}">{{kw_classification_1depth_obj[report_index].OPTION_NAME ? kw_classification_1depth_obj[report_index].OPTION_NAME : '-'}}</label>
				<select id="kw_classification_1depth_{{report_index}}" ng-model="kw_classification_1depth_obj[report_index]" ng-options="kw_classification as kw_classification.OPTION_NAME for kw_classification in report.KW_CLASSIFICATION_LIST" ng-change="changeKwClassification(1, report_index)">
					<option value="">-</option>
				</select>
			</div>
			
			<div class="selectbox" ng-if="kw_classification_1depth_obj[report_index].HAS_SUB_YN === 'Y'">
				<label for="kw_classification_2depth_{{report_index}}">{{kw_classification_2depth_obj[report_index].OPTION_NAME ? kw_classification_2depth_obj[report_index].OPTION_NAME : '-'}}</label>
				<select id="kw_classification_2depth_{{report_index}}" ng-model="kw_classification_2depth_obj[report_index]" ng-options="kw_classification as kw_classification.OPTION_NAME for kw_classification in report.KW_CLASSIFICATION_2DEPTH_LIST" ng-change="changeKwClassification(2, report_index)">
					<option value="">-</option>
				</select>
			</div>
			
			<div class="selectbox" ng-if="kw_classification_2depth_obj[report_index].HAS_SUB_YN === 'Y'">
				<label for="kw_classification_3depth_{{report_index}}">{{kw_classification_3depth_obj[report_index].OPTION_NAME ? kw_classification_3depth_obj[report_index].OPTION_NAME : '-'}}</label>
				<select id="kw_classification_3depth_{{report_index}}" ng-model="kw_classification_3depth_obj[report_index]" ng-options="kw_classification as kw_classification.OPTION_NAME for kw_classification in report.KW_CLASSIFICATION_3DEPTH_LIST" ng-change="reloadingSingleReport(report_index)">
					<option value="">-</option>
				</select>
			</div>
		</div>
	</div>
	
	
	<div class="filter-wrap" ng-if="report.FILTER_UI_TOSHOW_YN === 'Y'">
		<div class="filter-result">
			<div class="filter">
				<span class="filter-title" ng-bind="locale_result.REPORT_EVENT_FIELD"></span>
				
				<div class="selectbox" ng-init="setDefaultFilter(report_index, 1)">
					<label for="filter_1_{{report_index}}">{{filter_obj[report_index].filter_1 ? filter_obj[report_index].filter_1.NAME : '-'}}</label>
					<select id="filter_1_{{report_index}}" ng-model="filter_obj[report_index].filter_1" ng-options="filter as filter.NAME for filter in $parent.template_list[report_index].FILTER_GROUP_SET.SUB | orderBy : 'ORDER'" ng-change="changeFilter(filter_obj[report_index].filter_1, 1, report_index)">
						<option value="">-</option>
					</select>
				</div>
				
				<div class="selectbox" ng-show="filter_obj[report_index].filter_1.SUB && filter_obj[report_index].filter_1.SUB.length > 0"
					ng-init="setDefaultFilter(report_index, 2)">
					<label for="filter_2_{{report_index}}">{{filter_obj[report_index].filter_2 ? filter_obj[report_index].filter_2.NAME : '-'}}</label>
					<select id="filter_2_{{report_index}}" ng-model="filter_obj[report_index].filter_2" ng-options="filter as filter.NAME for filter in filter_obj[report_index].filter_1.SUB | orderBy : 'ORDER'" ng-change="changeFilter(filter_obj[report_index].filter_2, 2, report_index)">
						<option value="">-</option>
					</select>
				</div>
				
				<div class="selectbox" ng-show="filter_obj[report_index].filter_2.SUB && filter_obj[report_index].filter_2.SUB.length > 0"
					ng-init="setDefaultFilter(report_index, 3)">
					<label for="filter_3_{{report_index}}">{{filter_obj[report_index].filter_3 ? filter_obj[report_index].filter_3.NAME : '-'}}</label>
					<select id="filter_3_{{report_index}}" ng-model="filter_obj[report_index].filter_3" ng-options="filter as filter.NAME for filter in filter_obj[report_index].filter_2.SUB | orderBy : 'ORDER'" ng-change="changeFilter(filter_obj[report_index].filter_3, 3, report_index)">
						<option value="">-</option>
					</select>
				</div>
			</div>
			
			
			<div class="filter-unit" ng-switch="$parent.template_list[report_index].FILTER_OPTION_SET[filter_obj[report_index].end_filter.FILTER_UI_TYPE].FILTER_TYPE" ng-if="filter_obj[report_index].end_filter"
				ng-init="setDefaultSelectedFilter(report_index)">
				
				<div class="selectbox" ng-switch-when="SELECT">
					<label for="selected_filter_{{report_index}}">{{filter_obj[report_index].selected_filter ? filter_obj[report_index].selected_filter.OPTION_NAME : '-'}}</label>
					<select id="selected_filter_{{report_index}}" ng-model="filter_obj[report_index].selected_filter" ng-options="filter as filter.OPTION_NAME for filter in $parent.template_list[report_index].FILTER_OPTION_SET[filter_obj[report_index].end_filter.FILTER_UI_TYPE].OPTION_LIST" ng-change="changeFinalFilter(filter_obj[report_index].selected_filter, 'selected_filter', report_index)">
						<option value="">-</option>
					</select>
				</div>
				
				
				
				<div class="filter-unit" ng-switch-when="RANGE">
					<div class="selectbox">
						<label for="selected_filter_{{report_index}}">{{filter_obj[report_index].selected_filter ? filter_obj[report_index].selected_filter.OPTION_NAME : '-'}}</label>
						<select id="selected_filter_{{report_index}}" ng-model="filter_obj[report_index].selected_filter" ng-options="filter as filter.OPTION_NAME for filter in $parent.template_list[report_index].FILTER_OPTION_SET[filter_obj[report_index].end_filter.FILTER_UI_TYPE].OPTION_LIST" ng-change="changeFinalFilter(filter_obj[report_index].selected_filter, 'selected_filter', report_index)">
							<option value="">-</option>
						</select>
					</div>
					<div class="search-box range-filter">
						<input type="text" ng-model="filter_obj[report_index].selected_filter_from" placeholder="from.." ng-change="changeFinalFilter(filter_obj[report_index].selected_filter_from, 'selected_filter_from', report_index)">
					</div>
					<span class="between">~</span>
					<div class="search-box range-filter">
						<input type="text" ng-model="filter_obj[report_index].selected_filter_to" placeholder="to.." ng-change="changeFinalFilter(filter_obj[report_index].selected_filter_to, 'selected_filter_to', report_index)">
					</div>
				</div>
				
				
				
				<div class="search-box" ng-switch-default>
					<input type="text" ng-model="filter_obj[report_index].selected_filter" placeholder="Search.." ng-change="changeFinalFilter(filter_obj[report_index].selected_filter, 'selected_filter', report_index)" ng-keyup="keyupFinalFilter($event, report_index)">
					<button type="button" class="search-btn">
						<img ng-src="{{CONTEXT.IMG}}/svg/search_b_ico.svg">
					</button>
				</div>
				
				
				<button type="button" class="apply-filter-btn" ng-click="applyFilter(report_index)">
					<span ng-bind="locale_result.REPORT_APPLY_FILTER"></span>
				</button>
			</div>
		</div>
	</div>
	
	
	<button type="button" class="filter-reset-btn" ng-if="report.FILTER_UI_TOSHOW_YN === 'Y'" ng-click="resetFilter(report_index)"><img ng-src="{{CONTEXT.IMG}}/svg/reset_ico.svg">{{locale_result.REPORT_RESET_FILTER}}</button>
	
	<div class="report-btn-wrap">
		
		
		
		
		<div class="exel-download" ng-show="template_list[report_index].EXCELDOWNLOAD_YN === 'Y' && (!is_masking || report_result.IS_FREE_URL === 'Y')">
			<div class="filter" ng-if="report.DISPLAY_TYPE === 'LIST' && template_list[report_index].VARIABLE_CHOICE_ATTABLE">
				<div class="selectbox">
					<label for="select_excel_type">{{excel_obj[report_index].excel_type.NAME}}</label>
					<select id="select_excel_type" ng-model="excel_obj[report_index].excel_type" ng-options="type as type.NAME for type in excel_list" ng-change="changeSelectedCheckBox(report_index)"></select>
				</div>
			</div>
			<button type="button" class="down-btn" ng-click="downloadExcel(report_index)">
				<img ng-src="{{CONTEXT.IMG}}/report/Excel_icon.png">
				<span ng-bind="locale_result.REPORT_EXCEL_DOWNLOAD"></span>
			</button>
		</div>
		
		
		
		<button type="button" class="new-window-btn" ng-click="newWindowReport(report_index)" ng-if="template_list[report_index].VARIABLE_CHOICE_ATTABLE"><img ng-src="{{CONTEXT.IMG}}/report/new_window_view.svg" >{{locale_result.REPORT_NEW_WINDOW}}</button>
	</div>
</div>
