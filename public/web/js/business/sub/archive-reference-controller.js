/*
  @description
    : 표준 기술(C01~C02) / ICT 기술(C03~C08) 화면의 "보존된 보고서 자료(아카이브 참고)" 컨트롤러
    : 설계서 documents/99.reports/202611292250_표준ICT화면복원설계_v0.1.md §6.2 / §6.3 기준.
    : 입력 모델 recoveryView (서버가 recoveryViewJson 으로 내려줌). 값·수치·도형을 만들어 내지 않고,
    : 모델에 있는 원문 필드를 텍스트로만 바인딩한다. alert/prompt 를 사용하지 않는다.
*/
angular.module('ngMO.archiveReference', []);

(function () {
	'use strict';

	// 서버(recoveryView.displayMode) 값
	var MODE_REFERENCE = 'ARCHIVE_REFERENCE';
	var MODE_ERROR = 'ERROR';
	var MODE_UNAVAILABLE = 'UNAVAILABLE';

	// 보존된 보고서 5종 allowlist (설계서 §6.3). 이 목록에 없는 보고서는 어떤 경우에도 링크를 만들지 않는다.
	// local : 로컬 복원 재생 스텁 경로(/report/reportResult.hs + 원문 쿼리). 컨텍스트 경로는 CONTEXT.HOME 으로 붙인다.
	// replay: Wayback 원본 스냅샷(외부, 보조 링크).
	var Q = '?&LOCALE=US&UI_LANG=KO&LANG=EN&INPUTITEM_VARSET=';
	var WB = 'http://web.archive.org/web/';
	var SRC = 'https://www.ipcast.kr/report/reportResult.hs';
	var ALLOW = {
		R1: { params: { INPUTITEM_VARSET: 'CRH-TECHCATE', MENUID_3DEPTH: 'M3_CRH-TECHCATE_13_5_3', TECHCATE: '302078', CRH: 'KGT000000000250228' },
			query: Q + 'CRH-TECHCATE&MENUID_3DEPTH=M3_CRH-TECHCATE_13_5_3&CRH=KGT000000000250228&TECHCATE=302078', ts: '20250724115836' },
		R2: { params: { INPUTITEM_VARSET: 'CRH-TECHCATE', MENUID_3DEPTH: 'M3_CRH-TECHCATE_3_7_3', TECHCATE: '300679', CRH: 'KGT000000000250228' },
			query: Q + 'CRH-TECHCATE&MENUID_3DEPTH=M3_CRH-TECHCATE_3_7_3&CRH=KGT000000000250228&TECHCATE=300679', ts: '20250725053224' },
		R3: { params: { INPUTITEM_VARSET: 'TECHCATE', MENUID_3DEPTH: 'M3_TECHCATE_15_63_X', TECHCATE: '302723' },
			query: Q + 'TECHCATE&MENUID_3DEPTH=M3_TECHCATE_15_63_X&TECHCATE=302723', ts: '20250724161752' },
		R4: { params: { INPUTITEM_VARSET: 'TECHCATE', MENUID_3DEPTH: 'M3_TECHCATE_7_18_3', TECHCATE: '302732' },
			query: Q + 'TECHCATE&MENUID_3DEPTH=M3_TECHCATE_7_18_3&TECHCATE=302732', ts: '20250725020637' },
		R5: { params: { INPUTITEM_VARSET: 'TECHCATE', MENUID_3DEPTH: 'M3_TECHCATE_5_14_5', TECHCATE: '302732' },
			query: '?INPUTITEM_VARSET=TECHCATE&MENUID_3DEPTH=M3_TECHCATE_5_14_5&LOCALE=US&UI_LANG=KO&LANG=EN&TECHCATE=302732', ts: '20250724225035' }
	};

	function toNumber(v) {
		var n = parseInt(v, 10);
		return isNaN(n) ? Number.MAX_SAFE_INTEGER : n;
	}

	// 14자리 UTC 스냅샷 시각 → 표시용 문자열(값 변경 없이 형식만)
	function formatUtc(ts) {
		var s = String(ts || '');
		if (!/^\d{14}$/.test(s)) { return s; }
		return s.substr(0, 4) + '-' + s.substr(4, 2) + '-' + s.substr(6, 2) + ' ' + s.substr(8, 2) + ':' + s.substr(10, 2) + ':' + s.substr(12, 2) + ' UTC';
	}

	// 출처(소개 원문) 링크는 Wayback 주소만 링크로 허용한다.
	function safeSourceUrl(url) {
		return (typeof url === 'string' && /^https?:\/\/web\.archive\.org\/web\/\d{14}(id_)?\//.test(url)) ? url : '';
	}

	// snapshot → 보고서 링크. allowlist 와 모델 값이 어긋나면 링크를 만들지 않는다(null).
	function reportLinks(snap, homePath) {
		var allow = snap && ALLOW[snap.sourceId];
		if (!allow) { return null; }
		var rp = snap.requestParams || {};
		for (var key in allow.params) {
			if (Object.prototype.hasOwnProperty.call(allow.params, key) && rp[key] !== undefined && String(rp[key]) !== allow.params[key]) {
				return null;
			}
		}
		var local = (homePath || '') + '/report/reportResult.hs' + allow.query;
		var replay = WB + allow.ts + '/' + SRC + allow.query;
		// 서버 모델의 localUrl/replayUrl 이 allowlist 와 정확히 같을 때만 그 값을 쓴다(다르면 allowlist 값). 임의 URL 은 쓰지 않는다.
		return {
			local: (snap.localUrl === local) ? snap.localUrl : local,
			replay: (snap.replayUrl === replay) ? snap.replayUrl : replay
		};
	}

	// 메뉴 배열(MENU_1DEPTH/2DEPTH/3DEPTH 객체 또는 평면 배열) → 노드 목록
	function flattenMenus(menus) {
		var list = [];
		if (angular.isArray(menus)) {
			list = menus.slice();
		} else if (menus && typeof menus === 'object') {
			['MENU_1DEPTH', 'MENU_2DEPTH', 'MENU_3DEPTH'].forEach(function (k) {
				if (angular.isArray(menus[k])) { list = list.concat(menus[k]); }
			});
		}
		return list;
	}

	// snapshot.menus → {rootRows 계산용 노드 맵, roots, orphans}
	function buildTree(sourceId, menus) {
		var raw = flattenMenus(menus);
		var nodes = [];
		var byId = {};
		var usedKeys = {};
		raw.forEach(function (m, idx) {
			var id = m.MENUID !== undefined ? String(m.MENUID) : '';
			var key = sourceId + '|' + id;
			if (usedKeys[key]) { key = key + '#' + idx; }
			usedKeys[key] = true;
			var node = {
				key: key, id: id, title: m.MENU_TITLE !== undefined ? String(m.MENU_TITLE) : '',
				parentId: m.P_MENUID ? String(m.P_MENUID) : '', depth: toNumber(m.DEPTH),
				order: toNumber(m.ORDER), idx: idx, children: [], expanded: false, level: 0,
				dashboard: m.IS_DASHBOARD === 'Y'
			};
			nodes.push(node);
			if (id && !byId[id]) { byId[id] = node; }
		});
		var roots = [];
		var orphans = [];
		nodes.forEach(function (n) {
			if (!n.parentId) {
				roots.push(n);
			} else if (byId[n.parentId] && byId[n.parentId] !== n) {
				byId[n.parentId].children.push(n);
			} else {
				orphans.push(n); // 상위 메뉴가 원문에 없음 → 임의로 부모를 만들지 않는다
			}
		});
		function cmp(a, b) { return (a.order - b.order) || (a.idx - b.idx); }
		(function sortRec(arr, level) {
			arr.sort(cmp);
			arr.forEach(function (n) { n.level = level; sortRec(n.children, level + 1); });
		})(roots, 0);
		orphans.sort(cmp);
		orphans.forEach(function (n) { n.level = 0; });
		return { nodes: nodes, roots: roots, orphans: orphans, count: nodes.length };
	}

	var ArchiveReferenceController = function ($scope, $window, $document) {

		// 참고 모드 페이지에서만 사이트 공통 고정폭(html min-width 1260px 등)을 해제하는 표식 클래스
		var rootEl = $document[0].documentElement;
		rootEl.classList.add('ar-recovery-page');
		$scope.$on('$destroy', function () { rootEl.classList.remove('ar-recovery-page'); });

		var view = $scope.recoveryView || {};
		$scope.ar = {
			mode: view.displayMode,
			introduction: angular.isArray(view.introduction) ? view.introduction : [],
			snapshots: [],
			selectedId: null,
			query: '',
			tree: null,
			rows: [],
			selectedNodeKey: null,
			selectedCateKey: null,
			orphanRows: [],
			cateRows: [],
			noResult: false
		};
		var ar = $scope.ar;

		ar.isReference = function () { return ar.mode === MODE_REFERENCE; };
		ar.isError = function () { return ar.mode === MODE_ERROR; };
		ar.isUnavailable = function () { return ar.mode === MODE_UNAVAILABLE; };

		// 서버 notice 가 있으면 그대로(텍스트 바인딩), 없으면 모드별 기본 안내
		ar.noticeText = function () {
			if (view.notice) { return view.notice; }
			if (ar.isError()) { return '자료를 표시하는 중 문제가 발생했습니다.'; }
			if (ar.isUnavailable()) { return '참고 자료를 불러올 수 없어 준비 중입니다.'; }
			return '';
		};

		// ERROR 모드: 출처(보존 보고서) 링크만 제공. 링크는 allowlist 검증을 통과한 것만 만든다.
		ar.errorMessage = view.errorMessage || '';
		ar.unavailableReason = view.unavailableReason || '';
		ar.sourceLinks = (angular.isArray(view.sourceLinks) ? view.sourceLinks : []).map(function (it) {
			var links = reportLinks(it, (typeof CONTEXT !== 'undefined' && CONTEXT.HOME) ? CONTEXT.HOME : '');
			return links ? { sourceId: it.sourceId, title: it.title || '', snapshotUtc: it.snapshotUtc, links: links } : null;
		}).filter(function (x) { return !!x; });

		ar.sourceUrl = safeSourceUrl;
		ar.formatUtc = formatUtc;

		// ---- snapshot 준비 ----
		(angular.isArray(view.snapshots) ? view.snapshots : []).forEach(function (s) {
			if (!s || !s.sourceId) { return; }
			var cats = angular.isArray(s.categoryPath) ? s.categoryPath.map(function (c, i) {
				return { key: s.sourceId + '|cat|' + (c.CATEID !== undefined ? c.CATEID : i), id: c.CATEID, title: c.CATE, lang: c.LANG, level: c.ORD_LEVEL, idx: i };
			}) : [];
			cats.sort(function (a, b) { return (toNumber(a.level) - toNumber(b.level)) || (a.idx - b.idx); });
			ar.snapshots.push({
				sourceId: s.sourceId,
				raw: s,
				title: s.title || '',
				snapshotUtc: s.snapshotUtc,
				params: s.requestParams || {},
				links: reportLinks(s, (typeof CONTEXT !== 'undefined' && CONTEXT.HOME) ? CONTEXT.HOME : ''),
				cats: cats,
				tree: buildTree(s.sourceId, s.menus)
			});
		});

		ar.current = function () {
			for (var i = 0; i < ar.snapshots.length; i++) {
				if (ar.snapshots[i].sourceId === ar.selectedId) { return ar.snapshots[i]; }
			}
			return null;
		};

		ar.paramLabel = function (snap) {
			var p = snap.params || {};
			return [p.LOCALE, p.UI_LANG, p.LANG].filter(function (v) { return !!v; }).join('/');
		};

		// ---- 검색 / 펼침 계산 ----
		function matches(node, q) { return node.title.toLowerCase().indexOf(q) !== -1; }

		ar.recompute = function () {
			var snap = ar.current();
			ar.rows = [];
			if (!snap) { return; }
			var q = (ar.query || '').trim().toLowerCase();
			function walk(node) {
				// 반환: 서브트리에 검색어 일치가 있는지
				var childMatch = false;
				node.children.forEach(function (c) { if (walk(c)) { childMatch = true; } });
				node.selfMatch = !q || matches(node, q);
				node.show = !q || node.selfMatch || childMatch;
				node.openByQuery = !!q && childMatch;
				return node.selfMatch && !!q || childMatch;
			}
			snap.tree.roots.forEach(walk);
			snap.tree.orphans.forEach(walk);
			function collect(arr, out) {
				arr.forEach(function (n) {
					if (!n.show) { return; }
					out.push(n);
					if (n.children.length && (n.expanded || n.openByQuery)) { collect(n.children, out); }
				});
			}
			collect(snap.tree.roots, ar.rows);
			ar.orphanRows = snap.tree.orphans.filter(function (n) { return n.show; });
			ar.cateRows = snap.cats.filter(function (c) { return !q || String(c.title).toLowerCase().indexOf(q) !== -1; });
			ar.noResult = !!q && ar.rows.length === 0 && ar.orphanRows.length === 0 && ar.cateRows.length === 0;
		};

		ar.selectSnapshot = function (sourceId) {
			ar.selectedId = sourceId;
			ar.selectedNodeKey = null;
			ar.selectedCateKey = null;
			ar.recompute();
		};

		ar.isOpen = function (node) { return node.children.length > 0 && (node.expanded || node.openByQuery); };

		// 메뉴 클릭: 선택 + (자식이 있으면) 펼침 토글. 외부/로컬 이동은 하지 않는다.
		ar.clickNode = function (node) {
			ar.selectedNodeKey = node.key;
			if (node.children.length) { node.expanded = !node.expanded; }
			ar.recompute();
		};

		ar.selectedNode = function () {
			var snap = ar.current();
			if (!snap || !ar.selectedNodeKey) { return null; }
			for (var i = 0; i < snap.tree.nodes.length; i++) {
				if (snap.tree.nodes[i].key === ar.selectedNodeKey) { return snap.tree.nodes[i]; }
			}
			return null;
		};

		// 보존된 보고서 보기: 해당 snapshot 의 ACTIVE_MENUID_3DEPTH(=요청 MENUID_3DEPTH) 와 일치하는 3단계 노드에만 활성
		ar.activeLinks = function (node) {
			var snap = ar.current();
			if (!snap || !node || !snap.links) { return null; }
			var active = ALLOW[snap.sourceId] && ALLOW[snap.sourceId].params.MENUID_3DEPTH;
			return (node.depth === 3 && node.id === active) ? snap.links : null;
		};

		ar.selectCate = function (cate) { ar.selectedCateKey = cate.key; };
		ar.selectedCate = function () {
			var snap = ar.current();
			if (!snap || !ar.selectedCateKey) { return null; }
			for (var i = 0; i < snap.cats.length; i++) {
				if (snap.cats[i].key === ar.selectedCateKey) { return snap.cats[i]; }
			}
			return null;
		};

		ar.hasCountMark = function (snap) {
			return snap.cats.some(function (c) { return /\[n=/.test(String(c.title)); });
		};

		// 초기 선택: 모델의 selectedSourceId, 없으면 첫 snapshot
		if (ar.isReference() && ar.snapshots.length) {
			var firstId = view.selectedSourceId;
			var exists = ar.snapshots.some(function (s) { return s.sourceId === firstId; });
			ar.selectSnapshot(exists ? firstId : ar.snapshots[0].sourceId);
		}
	};

	angular.module('ngMO.archiveReference').controller('ArchiveReferenceController', ['$scope', '$window', '$document', ArchiveReferenceController]);

})();
