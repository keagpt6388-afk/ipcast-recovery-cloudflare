






























































































<div class="modal" ng-init="getPortfolioList()">
	<div class="modal-title-area">{{locale_result.REPORT_SELECT_PORTFOLIO}}<button type="button" class="close-btn" ng-click="closePortfolioModal()"><img ng-src="{{CONTEXT.IMG}}/common/close.png"></button></div>
	<div class="modal-content-area">
		<div class="portfolio-select-wrap">
			<div class="select-wrap-head">
				<div class="title-box">
					<input type="text" ng-model="portfolio_modal.url_title" maxlength="50">
				</div>
				<div class="search-box">
					<input type="text" placeholder="{{locale_result.REPORT_SEARCH_PORTFOLIO}}" ng-model="portfolio_modal.portfolio_search_keyword" ng-keyup="detectPortfolioKeywordEnterKey($event)">
					<button type="button" class="search-btn" ng-click="getPortfolioList()">
						<img ng-src="{{CONTEXT.IMG}}/svg/search_b_ico.svg">
					</button>
				</div>
				<button class="refresh-btn" ng-click="getPortfolioList()"><img ng-src="{{CONTEXT.IMG}}/report/refresh.svg">{{locale_result.REPORT_REFRESH}}</button>
			</div>
			<div class="list-table">
				<table>
					<thead>
						<tr>
							<th style="width: 5%;" ng-bind="locale_result.REPORT_LIST_NUMBER"></th>
							<th style="width: 39%;" ng-bind="locale_result.REPORT_PORTFOLIO_NAME"></th>
							<th style="width: 9%;" ng-bind="locale_result.REPORT_NORMAL"></th>
							<th style="width: 9%;" ng-bind="locale_result.REPORT_PATENT"></th>
							<th style="width: 9%;" ng-bind="locale_result.REPORT_URL"></th>
							<th style="width: 9%;" ng-bind="locale_result.REPORT_FILE"></th>
							<th style="width: 10%;"></th>
						</tr>
					</thead>
					<tbody>
						<tr class="empty-portfolio" ng-if="!$root.portfolio_list || $root.portfolio_list.length === 0"><td colspan="7" ng-bind="locale_result.REPORT_EMPTY_PORTFOLIO"></td></tr>
						<tr ng-repeat="portfolio in $root.portfolio_list" ng-class="{'selected' : portfolio_modal.selected_portfolio === portfolio}">
							<td ng-bind="portfolio.NO"></td>
							<td ng-bind="portfolio.PORTFOLIO_NAME"></td>
							<td ng-bind="portfolio.NORMAL_FOLDER_COUNT | number"></td>
							<td ng-bind="portfolio.PATENT_FOLDER_COUNT | number"></td>
							<td ng-bind="portfolio.URL_FOLDER_COUNT | number"></td>
							<td ng-bind="portfolio.FILE_FOLDER_COUNT | number"></td>
							<td>
								<button type="button" ng-click="selectPortfolio(portfolio, $event)" ng-class="{'select-btn' : portfolio_modal.selected_portfolio === portfolio}">{{locale_result.REPORT_SELECT}}</button>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			
			<div class="paging-wrap">
				<div class="paging" paging-html="$root.portfolio_paging_html"></div>
			</div>
		</div>
	</div>
	<div class="modal-btn-area clearfix">
		<a href="{{CONTEXT.HOME}}/portfolio/home.hs" target="_blank" class="porfolio-edit-btn" ng-bind="locale_result.REPORT_EDIT_PORTFOLIO"></a>
		<button class="confirm-btn" ng-click="clickNextButtonInPortfolioModal($event)" ng-bind="locale_result.REPORT_NEXT"></button>
	</div>
</div>
