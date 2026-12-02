





























































































<div class="node-handle" ng-class="{'on' : !node.folded, 'off' : node.folded}" ng-click="clickKeywordItem(node)">
	<div class="subject-ico" ng-if="node.HAS_SUB === 'N'">
		<img ng-src="{{CONTEXT.IMG}}/portfolio/url_r.svg">
	</div>
	<button class="tree-on-off-toggle" type="button" ng-show="node.HAS_SUB === 'Y'" ng-click="toggleTreeOnOff(node)">
		<img ng-src="{{CONTEXT.IMG}}/portfolio/tree_off_img.png" class="off-img">
		<img ng-src="{{CONTEXT.IMG}}/portfolio/tree_on_img.png" class="on-img">
	</button>
	<span class="name">{{node.KWTREE_NAME}}</span>
</div>
<button type="button" class="node-menu-btn" ng-if="node.HAS_SUB === 'N'" ng-click="toggleContextMenu(node, $event, this, $index)" ng-class="{'on': context_menu_on_index === $index}" ng-init="context_menu_on_list[$index] = false">
	<img ng-src="{{CONTEXT.IMG}}/report/node_menu_ico.svg">
</button>
<ol class="nodes" ng-if="node.HAS_SUB === 'Y'">
	<li class="node"
		ng-repeat="node in node.SUB_LIST | orderBy : 'KWTREE_RANK'"
		ng-include="CONTEXT.THIRDPARTY + '/hstree/template/report/tree-area/default-tree-node.jsp'">
	</li>
</ol>