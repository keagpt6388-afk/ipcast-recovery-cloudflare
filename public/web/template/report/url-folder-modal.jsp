






























































































<div class="modal">
	<div class="modal-title-area">{{locale_result.REPORT_SELECT_FOLDER}}<button type="button" class="close-btn" ng-click="closePortfolioModal()"><img ng-src="{{CONTEXT.IMG}}/common/close.png"></button></div>
	<div class="modal-content-area">
		<div class="portfolio-select-wrap">
			<div class="select-wrap-head">
				<div class="title-box">
					<input type="text" ng-model="portfolio_modal.url_title" maxlength="50">
				</div>
				<button class="refresh-btn" ng-click="getUrlFolderList()"><img ng-src="{{CONTEXT.IMG}}/report/refresh.svg">{{locale_result.REPORT_REFRESH}}</button>
			</div>
			<div class="folder-list">
				<div class="folder-structure empty-list" ng-if="!$root.url_folder_list || $root.url_folder_list.length === 0" ng-bind="locale_result.REPORT_NO_LIST"></div>
				<div class="folder-structure" ng-repeat="folder in $root.url_folder_list" ng-class="{'selected' : portfolio_modal.selected_url_folder === folder}">
					<div class="top-folder">
						<div class="subject-ico folder">
							<img ng-src="{{CONTEXT.IMG}}/portfolio/folder.png">
						</div>
						{{folder.TOP_FOLDER.FOLDER_NAME}}
					</div>
					<div class="sub-folder-list" ng-show="!folder.IS_OPEN">
						<div class="sub-folder" ng-if="folder.PARENT_FOLDER">
							<div class="dot-wrap" ng-click="toggleUrlFolderTree(folder, $event)">
								<span class="dot" ng-if="folder.PARENT_FOLDER.FOLDER_DEPTH >= 1" ng-class="{'on' : folder.PARENT_FOLDER.FOLDER_DEPTH === 1}"></span>
								<span class="dot" ng-if="folder.PARENT_FOLDER.FOLDER_DEPTH >= 2" ng-class="{'on' : folder.PARENT_FOLDER.FOLDER_DEPTH === 2}"></span>
								<span class="dot" ng-if="folder.PARENT_FOLDER.FOLDER_DEPTH >= 3" ng-class="{'on' : folder.PARENT_FOLDER.FOLDER_DEPTH === 3}"></span>
								<span class="dot" ng-if="folder.PARENT_FOLDER.FOLDER_DEPTH >= 4" ng-class="{'on' : folder.PARENT_FOLDER.FOLDER_DEPTH >= 4}"></span>
							</div>{{folder.PARENT_FOLDER.FOLDER_NAME}}
						</div>
						<div class="sub-folder">
							<div class="dot-wrap" ng-click="toggleUrlFolderTree(folder, $event)">
								<span class="dot" ng-if="folder.LOWEST_FOLDER.FOLDER_DEPTH >= 1" ng-class="{'on' : folder.LOWEST_FOLDER.FOLDER_DEPTH === 1}"></span>
								<span class="dot" ng-if="folder.LOWEST_FOLDER.FOLDER_DEPTH >= 2" ng-class="{'on' : folder.LOWEST_FOLDER.FOLDER_DEPTH === 2}"></span>
								<span class="dot" ng-if="folder.LOWEST_FOLDER.FOLDER_DEPTH >= 3" ng-class="{'on' : folder.LOWEST_FOLDER.FOLDER_DEPTH === 3}"></span>
								<span class="dot" ng-if="folder.LOWEST_FOLDER.FOLDER_DEPTH >= 4" ng-class="{'on' : folder.LOWEST_FOLDER.FOLDER_DEPTH >= 4}"></span>
							</div>{{folder.LOWEST_FOLDER.FOLDER_NAME}}
						</div>
					</div>
					<div class="sub-folder-list open-depth" ng-show="folder.IS_OPEN">
						<div class="sub-folder" ng-repeat="sub_folder in folder.URL_FOLDER_TREE | orderBy : $index : true">
							<div class="dot-wrap" ng-click="toggleUrlFolderTree(folder, $event)">
								<span class="dot" ng-if="sub_folder.FOLDER_DEPTH >= 1" ng-class="{'on' : sub_folder.FOLDER_DEPTH === 1}"></span>
								<span class="dot" ng-if="sub_folder.FOLDER_DEPTH >= 2" ng-class="{'on' : sub_folder.FOLDER_DEPTH === 2}"></span>
								<span class="dot" ng-if="sub_folder.FOLDER_DEPTH >= 3" ng-class="{'on' : sub_folder.FOLDER_DEPTH === 3}"></span>
								<span class="dot" ng-if="sub_folder.FOLDER_DEPTH >= 4" ng-class="{'on' : sub_folder.FOLDER_DEPTH >= 4}"></span>
							</div>{{sub_folder.FOLDER_NAME}}
						</div>
					</div>
					<button class="select-btn" ng-click="selectUrlFolder(folder, $event)" ng-bind="locale_result.REPORT_SELECT"></button>
				</div>
			</div>
			<div class="paging-wrap">
				<div class="paging" paging-html="$root.url_folder_paging_html"></div>
			</div>
		</div>
	</div>
	<div class="modal-btn-area clearfix">
		<a href="{{CONTEXT.HOME}}/portfolio/home.hs" target="_blank" class="porfolio-edit-btn" ng-bind="locale_result.REPORT_EDIT_PORTFOLIO"></a>
		<button class="confirm-btn" ng-click="addUrlItem($event)" ng-bind="locale_result.REPORT_ADD_URL"></button>
		<button class="confirm-btn" ng-click="clickPrevButtonInPortfolioModal($event)" ng-bind="locale_result.REPORT_PREV"></button>
	</div>
</div>
