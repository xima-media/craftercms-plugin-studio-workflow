const e = craftercms.libs.React, { createContext: t, createElement: n, forwardRef: r, memo: i, useCallback: a, useContext: o, useEffect: s, useLayoutEffect: c, useMemo: l, useRef: u, useState: d } = craftercms.libs.React, f = craftercms.libs.React && Object.prototype.hasOwnProperty.call(craftercms.libs.React, "default") ? craftercms.libs.React.default : craftercms.libs.React, p = craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded"), m = craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded"), h = craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded"), g = craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded"), { Accordion: _, AccordionDetails: v, AccordionSummary: y, Alert: b, AppBar: x, Autocomplete: S, Avatar: C, Badge: w, Box: T, Button: E, Card: D, CardActions: O, CardHeader: k, Checkbox: A, Chip: j, CircularProgress: M, Dialog: N, DialogActions: P, DialogContent: F, DialogContentText: ee, DialogTitle: te, Divider: I, FormControl: ne, FormControlLabel: L, FormLabel: re, IconButton: R, InputAdornment: ie, InputLabel: ae, List: z, ListItemButton: oe, ListItemText: se, Menu: ce, MenuItem: le, Paper: ue, Popover: de, Popper: fe, Radio: pe, RadioGroup: me, Select: he, Stack: B, Switch: ge, Tab: _e, Table: ve, TableBody: ye, TableCell: V, TableContainer: be, TableHead: xe, TablePagination: Se, TableRow: Ce, TableSortLabel: we, Tabs: Te, TextField: Ee, Toolbar: De, Tooltip: Oe, Typography: H, cardClasses: ke, useTheme: Ae } = craftercms.libs.MaterialUI, { Provider: je, connect: Me, useDispatch: Ne, useSelector: Pe } = craftercms.libs.ReactRedux, Fe = craftercms.libs.ReactDOM && Object.prototype.hasOwnProperty.call(craftercms.libs.ReactDOM, "default") ? craftercms.libs.ReactDOM.default : craftercms.libs.ReactDOM, { defineMessages: U, useIntl: W } = craftercms.libs.ReactIntl, { ApiResponseErrorState: Ie, CrafterCMSNextBridge: Le } = craftercms.components, Re = craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded"), ze = craftercms.utils.constants.components.get("@mui/icons-material/EditRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/EditRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/EditRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/EditRounded"), Be = craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded"), { fetchContentXML: Ve, fetchItemsByPath: He, fetchSandboxItem: Ue } = craftercms.services.content, We = craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded"), Ge = craftercms.libs.MaterialUI.List && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.List, "default") ? craftercms.libs.MaterialUI.List.default : craftercms.libs.MaterialUI.List, Ke = craftercms.libs.MaterialUI.ListItem && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItem, "default") ? craftercms.libs.MaterialUI.ListItem.default : craftercms.libs.MaterialUI.ListItem, qe = craftercms.libs.MaterialUI.ListItemText && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemText, "default") ? craftercms.libs.MaterialUI.ListItemText.default : craftercms.libs.MaterialUI.ListItemText, Je = craftercms.components.ItemTypeIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemTypeIcon, "default") ? craftercms.components.ItemTypeIcon.default : craftercms.components.ItemTypeIcon, Ye = craftercms.components.ItemStateIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemStateIcon, "default") ? craftercms.components.ItemStateIcon.default : craftercms.components.ItemStateIcon, Xe = craftercms.components.ItemPublishingTargetIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemPublishingTargetIcon, "default") ? craftercms.components.ItemPublishingTargetIcon.default : craftercms.components.ItemPublishingTargetIcon, { Fragment: Ze, jsx: G, jsxs: K } = craftercms.libs.reactJsxRuntime, Qe = craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined").default : craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined"), $e = craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded"), et = craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded"), tt = craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded"), { createAction: nt } = craftercms.libs.ReduxToolkit, { getPreviewURLFromPath: rt, getRootPath: it } = craftercms.utils.path, { fetchAll: at, fetchRolesInSite: ot, me: st } = craftercms.services.users, ct = craftercms.utils.constants.components.get("@mui/icons-material/SendRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SendRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SendRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SendRounded"), lt = craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded"), { get: ut, post: dt } = craftercms.utils.ajax, { of: ft, throwError: pt } = craftercms.libs.rxjs, { catchError: mt, map: ht } = craftercms.libs.rxjs, { getCurrentIntl: gt } = craftercms.utils.i18n, { createFileBuilder: _t } = craftercms.services.plugin, { fetchMyActivity: vt, fetchUnpublished: yt } = craftercms.services.dashboard, bt = craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded"), xt = craftercms.libs.MaterialUI.Collapse && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Collapse, "default") ? craftercms.libs.MaterialUI.Collapse.default : craftercms.libs.MaterialUI.Collapse, St = craftercms.libs.MaterialUI.ListItemButton && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemButton, "default") ? craftercms.libs.MaterialUI.ListItemButton.default : craftercms.libs.MaterialUI.ListItemButton, Ct = craftercms.components.ToolsPanelListItemButton && Object.prototype.hasOwnProperty.call(craftercms.components.ToolsPanelListItemButton, "default") ? craftercms.components.ToolsPanelListItemButton.default : craftercms.components.ToolsPanelListItemButton, wt = craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded"), Tt = craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded"), Et = craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded"), Dt = craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded"), Ot = craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded"), kt = craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded"), At = craftercms.components.Search && Object.prototype.hasOwnProperty.call(craftercms.components.Search, "default") ? craftercms.components.Search.default : craftercms.components.Search, jt = craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded"), Mt = craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded"), Nt = craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded"), Pt = craftercms.utils.constants.components.get("@mui/icons-material/AddRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AddRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AddRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/AddRounded"), Ft = craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded"), It = craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded"), { fetchContentTypes: Lt } = craftercms.services.contentTypes, { fetchAll: Rt } = craftercms.services.groups;
// \0rolldown/runtime.js
var zt = Object.create, Bt = Object.defineProperty, Vt = Object.getOwnPropertyDescriptor, Ht = Object.getOwnPropertyNames, Ut = Object.getPrototypeOf, Wt = Object.prototype.hasOwnProperty, Gt = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Kt = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of Ht(t)) !Wt.call(e, i) && i !== n && (r = Vt(t, i), Bt(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, qt = (e, t, n) => (n = e == null ? {} : zt(Ut(e)), Kt(t || !e || !e.__esModule || !Wt.call(e, "default") ? Bt(n, "default", {
	value: e,
	enumerable: !0
}) : n, e));
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/setPrototypeOf.js
function Jt(e, t) {
	return Jt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
		return e.__proto__ = t, e;
	}, Jt(e, t);
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/inheritsLoose.js
function Yt(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, Jt(e, t);
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/extends.js
function q() {
	return q = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, q.apply(null, arguments);
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/typeof.js
function Xt(e) {
	"@babel/helpers - typeof";
	return Xt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Xt(e);
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function Zt(e, t) {
	if (Xt(e) != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = Zt.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (Xt(r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
function Qt(e) {
	var t = Zt(e, "string");
	return Xt(t) == "symbol" ? t : t + "";
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/defineProperty.js
function $t(e, t, n) {
	return (t = Qt(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/objectSpread2.js
function en(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function tn(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? en(Object(n), !0).forEach(function(t) {
			$t(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : en(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
// node_modules/react-beautiful-dnd/node_modules/redux/es/redux.js
function nn(e) {
	return "Minified Redux error #" + e + "; visit https://redux.js.org/Errors?code=" + e + " for the full message or use the non-minified dev environment for full errors. ";
}
var rn = (function() {
	return typeof Symbol == "function" && Symbol.observable || "@@observable";
})(), an = function() {
	return Math.random().toString(36).substring(7).split("").join(".");
}, on = {
	INIT: "@@redux/INIT" + an(),
	REPLACE: "@@redux/REPLACE" + an(),
	PROBE_UNKNOWN_ACTION: function() {
		return "@@redux/PROBE_UNKNOWN_ACTION" + an();
	}
};
function sn(e) {
	if (typeof e != "object" || !e) return !1;
	for (var t = e; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function cn(e, t, n) {
	var r;
	if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function") throw Error(nn(0));
	if (typeof t == "function" && n === void 0 && (n = t, t = void 0), n !== void 0) {
		if (typeof n != "function") throw Error(nn(1));
		return n(cn)(e, t);
	}
	if (typeof e != "function") throw Error(nn(2));
	var i = e, a = t, o = [], s = o, c = !1;
	function l() {
		s === o && (s = o.slice());
	}
	function u() {
		if (c) throw Error(nn(3));
		return a;
	}
	function d(e) {
		if (typeof e != "function") throw Error(nn(4));
		if (c) throw Error(nn(5));
		var t = !0;
		return l(), s.push(e), function() {
			if (t) {
				if (c) throw Error(nn(6));
				t = !1, l();
				var n = s.indexOf(e);
				s.splice(n, 1), o = null;
			}
		};
	}
	function f(e) {
		if (!sn(e)) throw Error(nn(7));
		if (e.type === void 0) throw Error(nn(8));
		if (c) throw Error(nn(9));
		try {
			c = !0, a = i(a, e);
		} finally {
			c = !1;
		}
		for (var t = o = s, n = 0; n < t.length; n++) (0, t[n])();
		return e;
	}
	function p(e) {
		if (typeof e != "function") throw Error(nn(10));
		i = e, f({ type: on.REPLACE });
	}
	function m() {
		var e, t = d;
		return e = { subscribe: function(e) {
			if (typeof e != "object" || !e) throw Error(nn(11));
			function n() {
				e.next && e.next(u());
			}
			return n(), { unsubscribe: t(n) };
		} }, e[rn] = function() {
			return this;
		}, e;
	}
	return f({ type: on.INIT }), r = {
		dispatch: f,
		subscribe: d,
		getState: u,
		replaceReducer: p
	}, r[rn] = m, r;
}
function ln(e, t) {
	return function() {
		return t(e.apply(this, arguments));
	};
}
function un(e, t) {
	if (typeof e == "function") return ln(e, t);
	if (typeof e != "object" || !e) throw Error(nn(16));
	var n = {};
	for (var r in e) {
		var i = e[r];
		typeof i == "function" && (n[r] = ln(i, t));
	}
	return n;
}
function dn() {
	var e = [...arguments];
	return e.length === 0 ? function(e) {
		return e;
	} : e.length === 1 ? e[0] : e.reduce(function(e, t) {
		return function() {
			return e(t.apply(void 0, arguments));
		};
	});
}
function fn() {
	var e = [...arguments];
	return function(t) {
		return function() {
			var n = t.apply(void 0, arguments), r = function() {
				throw Error(nn(15));
			}, i = {
				getState: n.getState,
				dispatch: function() {
					return r.apply(void 0, arguments);
				}
			}, a = e.map(function(e) {
				return e(i);
			});
			return r = dn.apply(void 0, a)(n.dispatch), tn(tn({}, n), {}, { dispatch: r });
		};
	};
}
// node_modules/use-memo-one/dist/use-memo-one.esm.js
function pn(e, t) {
	if (e.length !== t.length) return !1;
	for (var n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function mn(e, t) {
	var n = d(function() {
		return {
			inputs: t,
			result: e()
		};
	})[0], r = u(!0), i = u(n), a = r.current || t && i.current.inputs && pn(t, i.current.inputs) ? i.current : {
		inputs: t,
		result: e()
	};
	return s(function() {
		r.current = !1, i.current = a;
	}, [a]), a.result;
}
function hn(e, t) {
	return mn(function() {
		return e;
	}, t);
}
var gn = mn, J = hn, _n = "Invariant failed";
function vn(e, t) {
	if (!e) throw Error(_n);
}
// node_modules/css-box-model/dist/css-box-model.esm.js
var yn = function(e) {
	var t = e.top, n = e.right, r = e.bottom, i = e.left;
	return {
		top: t,
		right: n,
		bottom: r,
		left: i,
		width: n - i,
		height: r - t,
		x: i,
		y: t,
		center: {
			x: (n + i) / 2,
			y: (r + t) / 2
		}
	};
}, bn = function(e, t) {
	return {
		top: e.top - t.top,
		left: e.left - t.left,
		bottom: e.bottom + t.bottom,
		right: e.right + t.right
	};
}, xn = function(e, t) {
	return {
		top: e.top + t.top,
		left: e.left + t.left,
		bottom: e.bottom - t.bottom,
		right: e.right - t.right
	};
}, Sn = function(e, t) {
	return {
		top: e.top + t.y,
		left: e.left + t.x,
		bottom: e.bottom + t.y,
		right: e.right + t.x
	};
}, Cn = {
	top: 0,
	right: 0,
	bottom: 0,
	left: 0
}, wn = function(e) {
	var t = e.borderBox, n = e.margin, r = n === void 0 ? Cn : n, i = e.border, a = i === void 0 ? Cn : i, o = e.padding, s = o === void 0 ? Cn : o, c = yn(bn(t, r)), l = yn(xn(t, a)), u = yn(xn(l, s));
	return {
		marginBox: c,
		borderBox: yn(t),
		paddingBox: l,
		contentBox: u,
		margin: r,
		border: a,
		padding: s
	};
}, Tn = function(e) {
	var t = e.slice(0, -2);
	if (e.slice(-2) !== "px") return 0;
	var n = Number(t);
	return isNaN(n) && vn(!1), n;
}, En = function() {
	return {
		x: window.pageXOffset,
		y: window.pageYOffset
	};
}, Dn = function(e, t) {
	var n = e.borderBox, r = e.border, i = e.margin, a = e.padding;
	return wn({
		borderBox: Sn(n, t),
		border: r,
		margin: i,
		padding: a
	});
}, On = function(e, t) {
	return t === void 0 && (t = En()), Dn(e, t);
}, kn = function(e, t) {
	return wn({
		borderBox: e,
		margin: {
			top: Tn(t.marginTop),
			right: Tn(t.marginRight),
			bottom: Tn(t.marginBottom),
			left: Tn(t.marginLeft)
		},
		padding: {
			top: Tn(t.paddingTop),
			right: Tn(t.paddingRight),
			bottom: Tn(t.paddingBottom),
			left: Tn(t.paddingLeft)
		},
		border: {
			top: Tn(t.borderTopWidth),
			right: Tn(t.borderRightWidth),
			bottom: Tn(t.borderBottomWidth),
			left: Tn(t.borderLeftWidth)
		}
	});
}, An = function(e) {
	return kn(e.getBoundingClientRect(), window.getComputedStyle(e));
}, jn = Number.isNaN || function(e) {
	return typeof e == "number" && e !== e;
};
function Mn(e, t) {
	return !!(e === t || jn(e) && jn(t));
}
function Nn(e, t) {
	if (e.length !== t.length) return !1;
	for (var n = 0; n < e.length; n++) if (!Mn(e[n], t[n])) return !1;
	return !0;
}
function Pn(e, t) {
	t === void 0 && (t = Nn);
	var n, r = [], i, a = !1;
	function o() {
		var o = [...arguments];
		return a && n === this && t(o, r) || (i = e.apply(this, o), a = !0, n = this, r = o), i;
	}
	return o;
}
// node_modules/raf-schd/dist/raf-schd.esm.js
var Fn = function(e) {
	var t = [], n = null, r = function() {
		t = [...arguments], n ||= requestAnimationFrame(function() {
			n = null, e.apply(void 0, t);
		});
	};
	return r.cancel = function() {
		n &&= (cancelAnimationFrame(n), null);
	}, r;
}, In = !0, Ln = /[ \t]{2,}/g, Rn = /^[ \t]*/gm, zn = function(e) {
	return e.replace(Ln, " ").replace(Rn, "").trim();
}, Bn = function(e) {
	return zn("\n  %creact-beautiful-dnd\n\n  %c" + zn(e) + "\n\n  %c👷‍ This is a development only message. It will be removed in production builds.\n");
}, Vn = function(e) {
	return [
		Bn(e),
		"color: #00C584; font-size: 1.2em; font-weight: bold;",
		"line-height: 1.5",
		"color: #723874;"
	];
}, Hn = "__react-beautiful-dnd-disable-dev-warnings";
function Un(e, t) {
	var n;
	In || typeof window < "u" && window[Hn] || (n = console)[e].apply(n, Vn(t));
}
Un.bind(null, "warn"), Un.bind(null, "error");
function Wn() {}
function Gn(e, t) {
	return q({}, e, {}, t);
}
function Kn(e, t, n) {
	var r = t.map(function(t) {
		var r = Gn(n, t.options);
		return e.addEventListener(t.eventName, t.fn, r), function() {
			e.removeEventListener(t.eventName, t.fn, r);
		};
	});
	return function() {
		r.forEach(function(e) {
			e();
		});
	};
}
var qn = !0, Jn = "Invariant failed";
function Yn(e) {
	this.message = e;
}
Yn.prototype.toString = function() {
	return this.message;
};
function Y(e, t) {
	if (!e) throw qn ? new Yn(Jn) : new Yn(Jn + ": " + (t || ""));
}
var Xn = function(e) {
	Yt(t, e);
	function t() {
		var t, n = [...arguments];
		return t = e.call.apply(e, [this].concat(n)) || this, t.callbacks = null, t.unbind = Wn, t.onWindowError = function(e) {
			var n = t.getCallbacks();
			n.isDragging() && n.tryAbort(), e.error instanceof Yn && e.preventDefault();
		}, t.getCallbacks = function() {
			if (!t.callbacks) throw Error("Unable to find AppCallbacks in <ErrorBoundary/>");
			return t.callbacks;
		}, t.setCallbacks = function(e) {
			t.callbacks = e;
		}, t;
	}
	var n = t.prototype;
	return n.componentDidMount = function() {
		this.unbind = Kn(window, [{
			eventName: "error",
			fn: this.onWindowError
		}]);
	}, n.componentDidCatch = function(e) {
		if (e instanceof Yn) this.setState({});
		else throw e;
	}, n.componentWillUnmount = function() {
		this.unbind();
	}, n.render = function() {
		return this.props.children(this.setCallbacks);
	}, t;
}(f.Component), Zn = "\n  Press space bar to start a drag.\n  When dragging you can use the arrow keys to move the item around and escape to cancel.\n  Some screen readers may require you to be in focus mode or to use your pass through key\n", Qn = function(e) {
	return e + 1;
}, $n = function(e) {
	return "\n  You have lifted an item in position " + Qn(e.source.index) + "\n";
}, er = function(e, t) {
	var n = e.droppableId === t.droppableId, r = Qn(e.index), i = Qn(t.index);
	return n ? "\n      You have moved the item from position " + r + "\n      to position " + i + "\n    " : "\n    You have moved the item from position " + r + "\n    in list " + e.droppableId + "\n    to list " + t.droppableId + "\n    in position " + i + "\n  ";
}, tr = function(e, t, n) {
	return t.droppableId === n.droppableId ? "\n      The item " + e + "\n      has been combined with " + n.draggableId : "\n      The item " + e + "\n      in list " + t.droppableId + "\n      has been combined with " + n.draggableId + "\n      in list " + n.droppableId + "\n    ";
}, nr = function(e) {
	var t = e.destination;
	if (t) return er(e.source, t);
	var n = e.combine;
	return n ? tr(e.draggableId, e.source, n) : "You are over an area that cannot be dropped on";
}, rr = function(e) {
	return "\n  The item has returned to its starting position\n  of " + Qn(e.index) + "\n";
}, ir = {
	dragHandleUsageInstructions: Zn,
	onDragStart: $n,
	onDragUpdate: nr,
	onDragEnd: function(e) {
		if (e.reason === "CANCEL") return "\n      Movement cancelled.\n      " + rr(e.source) + "\n    ";
		var t = e.destination, n = e.combine;
		return t ? "\n      You have dropped the item.\n      " + er(e.source, t) + "\n    " : n ? "\n      You have dropped the item.\n      " + tr(e.draggableId, e.source, n) + "\n    " : "\n    The item has been dropped while not over a drop area.\n    " + rr(e.source) + "\n  ";
	}
}, ar = {
	x: 0,
	y: 0
}, or = function(e, t) {
	return {
		x: e.x + t.x,
		y: e.y + t.y
	};
}, sr = function(e, t) {
	return {
		x: e.x - t.x,
		y: e.y - t.y
	};
}, cr = function(e, t) {
	return e.x === t.x && e.y === t.y;
}, lr = function(e) {
	return {
		x: e.x === 0 ? 0 : -e.x,
		y: e.y === 0 ? 0 : -e.y
	};
}, ur = function(e, t, n) {
	var r;
	return n === void 0 && (n = 0), r = {}, r[e] = t, r[e === "x" ? "y" : "x"] = n, r;
}, dr = function(e, t) {
	return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}, fr = function(e, t) {
	return Math.min.apply(Math, t.map(function(t) {
		return dr(e, t);
	}));
}, pr = function(e) {
	return function(t) {
		return {
			x: e(t.x),
			y: e(t.y)
		};
	};
}, mr = (function(e, t) {
	var n = yn({
		top: Math.max(t.top, e.top),
		right: Math.min(t.right, e.right),
		bottom: Math.min(t.bottom, e.bottom),
		left: Math.max(t.left, e.left)
	});
	return n.width <= 0 || n.height <= 0 ? null : n;
}), hr = function(e, t) {
	return {
		top: e.top + t.y,
		left: e.left + t.x,
		bottom: e.bottom + t.y,
		right: e.right + t.x
	};
}, gr = function(e) {
	return [
		{
			x: e.left,
			y: e.top
		},
		{
			x: e.right,
			y: e.top
		},
		{
			x: e.left,
			y: e.bottom
		},
		{
			x: e.right,
			y: e.bottom
		}
	];
}, _r = {
	top: 0,
	right: 0,
	bottom: 0,
	left: 0
}, vr = function(e, t) {
	return t ? hr(e, t.scroll.diff.displacement) : e;
}, yr = function(e, t, n) {
	if (n && n.increasedBy) {
		var r;
		return q({}, e, (r = {}, r[t.end] = e[t.end] + n.increasedBy[t.line], r));
	}
	return e;
}, br = function(e, t) {
	return t && t.shouldClipSubject ? mr(t.pageMarginBox, e) : yn(e);
}, xr = (function(e) {
	var t = e.page, n = e.withPlaceholder, r = e.axis, i = e.frame;
	return {
		page: t,
		withPlaceholder: n,
		active: br(yr(vr(t.marginBox, i), r, n), i)
	};
}), Sr = (function(e, t) {
	!e.frame && Y(!1);
	var n = e.frame, r = sr(t, n.scroll.initial), i = lr(r), a = q({}, n, { scroll: {
		initial: n.scroll.initial,
		current: t,
		diff: {
			value: r,
			displacement: i
		},
		max: n.scroll.max
	} }), o = xr({
		page: e.subject.page,
		withPlaceholder: e.subject.withPlaceholder,
		axis: e.axis,
		frame: a
	});
	return q({}, e, {
		frame: a,
		subject: o
	});
});
function Cr(e) {
	return Object.values ? Object.values(e) : Object.keys(e).map(function(t) {
		return e[t];
	});
}
function wr(e, t) {
	if (e.findIndex) return e.findIndex(t);
	for (var n = 0; n < e.length; n++) if (t(e[n])) return n;
	return -1;
}
function Tr(e, t) {
	if (e.find) return e.find(t);
	var n = wr(e, t);
	if (n !== -1) return e[n];
}
function Er(e) {
	return Array.prototype.slice.call(e);
}
var Dr = Pn(function(e) {
	return e.reduce(function(e, t) {
		return e[t.descriptor.id] = t, e;
	}, {});
}), Or = Pn(function(e) {
	return e.reduce(function(e, t) {
		return e[t.descriptor.id] = t, e;
	}, {});
}), kr = Pn(function(e) {
	return Cr(e);
}), Ar = Pn(function(e) {
	return Cr(e);
}), jr = Pn(function(e, t) {
	return Ar(t).filter(function(t) {
		return e === t.descriptor.droppableId;
	}).sort(function(e, t) {
		return e.descriptor.index - t.descriptor.index;
	});
});
function Mr(e) {
	return e.at && e.at.type === "REORDER" ? e.at.destination : null;
}
function Nr(e) {
	return e.at && e.at.type === "COMBINE" ? e.at.combine : null;
}
var Pr = Pn(function(e, t) {
	return t.filter(function(t) {
		return t.descriptor.id !== e.descriptor.id;
	});
}), Fr = (function(e) {
	var t = e.isMovingForward, n = e.draggable, r = e.destination, i = e.insideDestination, a = e.previousImpact;
	if (!r.isCombineEnabled || !Mr(a)) return null;
	function o(e) {
		var t = {
			type: "COMBINE",
			combine: {
				draggableId: e,
				droppableId: r.descriptor.id
			}
		};
		return q({}, a, { at: t });
	}
	var s = a.displaced.all, c = s.length ? s[0] : null;
	if (t) return c ? o(c) : null;
	var l = Pr(n, i);
	if (!c) return l.length ? o(l[l.length - 1].descriptor.id) : null;
	var u = wr(l, function(e) {
		return e.descriptor.id === c;
	});
	u === -1 && Y(!1);
	var d = u - 1;
	return d < 0 ? null : o(l[d].descriptor.id);
}), Ir = (function(e, t) {
	return e.descriptor.droppableId === t.descriptor.id;
}), Lr = {
	point: ar,
	value: 0
}, Rr = {
	invisible: {},
	visible: {},
	all: []
}, zr = {
	displaced: Rr,
	displacedBy: Lr,
	at: null
}, Br = (function(e, t) {
	return function(n) {
		return e <= n && n <= t;
	};
}), Vr = (function(e) {
	var t = Br(e.top, e.bottom), n = Br(e.left, e.right);
	return function(r) {
		if (t(r.top) && t(r.bottom) && n(r.left) && n(r.right)) return !0;
		var i = t(r.top) || t(r.bottom), a = n(r.left) || n(r.right);
		if (i && a) return !0;
		var o = r.top < e.top && r.bottom > e.bottom, s = r.left < e.left && r.right > e.right;
		return o && s ? !0 : o && a || s && i;
	};
}), Hr = (function(e) {
	var t = Br(e.top, e.bottom), n = Br(e.left, e.right);
	return function(e) {
		return t(e.top) && t(e.bottom) && n(e.left) && n(e.right);
	};
}), Ur = {
	direction: "vertical",
	line: "y",
	crossAxisLine: "x",
	start: "top",
	end: "bottom",
	size: "height",
	crossAxisStart: "left",
	crossAxisEnd: "right",
	crossAxisSize: "width"
}, Wr = {
	direction: "horizontal",
	line: "x",
	crossAxisLine: "y",
	start: "left",
	end: "right",
	size: "width",
	crossAxisStart: "top",
	crossAxisEnd: "bottom",
	crossAxisSize: "height"
}, Gr = (function(e) {
	return function(t) {
		var n = Br(t.top, t.bottom), r = Br(t.left, t.right);
		return function(t) {
			return e === Ur ? n(t.top) && n(t.bottom) : r(t.left) && r(t.right);
		};
	};
}), Kr = function(e, t) {
	return hr(e, t.frame ? t.frame.scroll.diff.displacement : ar);
}, qr = function(e, t, n) {
	return t.subject.active ? n(t.subject.active)(e) : !1;
}, Jr = function(e, t, n) {
	return n(t)(e);
}, Yr = function(e) {
	var t = e.target, n = e.destination, r = e.viewport, i = e.withDroppableDisplacement, a = e.isVisibleThroughFrameFn, o = i ? Kr(t, n) : t;
	return qr(o, n, a) && Jr(o, r, a);
}, Xr = function(e) {
	return Yr(q({}, e, { isVisibleThroughFrameFn: Vr }));
}, Zr = function(e) {
	return Yr(q({}, e, { isVisibleThroughFrameFn: Hr }));
}, Qr = function(e) {
	return Yr(q({}, e, { isVisibleThroughFrameFn: Gr(e.destination.axis) }));
}, $r = function(e, t, n) {
	if (typeof n == "boolean") return n;
	if (!t) return !0;
	var r = t.invisible, i = t.visible;
	if (r[e]) return !1;
	var a = i[e];
	return !a || a.shouldAnimate;
};
function ei(e, t) {
	return yn(bn(e.page.marginBox, {
		top: t.point.y,
		right: 0,
		bottom: 0,
		left: t.point.x
	}));
}
function ti(e) {
	var t = e.afterDragging, n = e.destination, r = e.displacedBy, i = e.viewport, a = e.forceShouldAnimate, o = e.last;
	return t.reduce(function(e, t) {
		var s = ei(t, r), c = t.descriptor.id;
		if (e.all.push(c), !Xr({
			target: s,
			destination: n,
			viewport: i,
			withDroppableDisplacement: !0
		})) return e.invisible[t.descriptor.id] = !0, e;
		var l = {
			draggableId: c,
			shouldAnimate: $r(c, o, a)
		};
		return e.visible[c] = l, e;
	}, {
		all: [],
		visible: {},
		invisible: {}
	});
}
function ni(e, t) {
	if (!e.length) return 0;
	var n = e[e.length - 1].descriptor.index;
	return t.inHomeList ? n : n + 1;
}
function ri(e) {
	var t = e.insideDestination, n = e.inHomeList, r = e.displacedBy, i = e.destination, a = ni(t, { inHomeList: n });
	return {
		displaced: Rr,
		displacedBy: r,
		at: {
			type: "REORDER",
			destination: {
				droppableId: i.descriptor.id,
				index: a
			}
		}
	};
}
function ii(e) {
	var t = e.draggable, n = e.insideDestination, r = e.destination, i = e.viewport, a = e.displacedBy, o = e.last, s = e.index, c = e.forceShouldAnimate, l = Ir(t, r);
	if (s == null) return ri({
		insideDestination: n,
		inHomeList: l,
		displacedBy: a,
		destination: r
	});
	var u = Tr(n, function(e) {
		return e.descriptor.index === s;
	});
	if (!u) return ri({
		insideDestination: n,
		inHomeList: l,
		displacedBy: a,
		destination: r
	});
	var d = Pr(t, n), f = n.indexOf(u);
	return {
		displaced: ti({
			afterDragging: d.slice(f),
			destination: r,
			displacedBy: a,
			last: o,
			viewport: i.frame,
			forceShouldAnimate: c
		}),
		displacedBy: a,
		at: {
			type: "REORDER",
			destination: {
				droppableId: r.descriptor.id,
				index: s
			}
		}
	};
}
function ai(e, t) {
	return !!t.effected[e];
}
var oi = (function(e) {
	var t = e.isMovingForward, n = e.destination, r = e.draggables, i = e.combine, a = e.afterCritical;
	if (!n.isCombineEnabled) return null;
	var o = i.draggableId, s = r[o].descriptor.index;
	return ai(o, a) ? t ? s : s - 1 : t ? s + 1 : s;
}), si = (function(e) {
	var t = e.isMovingForward, n = e.isInHomeList, r = e.insideDestination, i = e.location;
	if (!r.length) return null;
	var a = i.index, o = t ? a + 1 : a - 1, s = r[0].descriptor.index, c = r[r.length - 1].descriptor.index, l = n ? c : c + 1;
	return o < s || o > l ? null : o;
}), ci = (function(e) {
	var t = e.isMovingForward, n = e.isInHomeList, r = e.draggable, i = e.draggables, a = e.destination, o = e.insideDestination, s = e.previousImpact, c = e.viewport, l = e.afterCritical, u = s.at;
	if (!u && Y(!1), u.type === "REORDER") {
		var d = si({
			isMovingForward: t,
			isInHomeList: n,
			location: u.destination,
			insideDestination: o
		});
		return d == null ? null : ii({
			draggable: r,
			insideDestination: o,
			destination: a,
			viewport: c,
			last: s.displaced,
			displacedBy: s.displacedBy,
			index: d
		});
	}
	var f = oi({
		isMovingForward: t,
		destination: a,
		displaced: s.displaced,
		draggables: i,
		combine: u.combine,
		afterCritical: l
	});
	return f == null ? null : ii({
		draggable: r,
		insideDestination: o,
		destination: a,
		viewport: c,
		last: s.displaced,
		displacedBy: s.displacedBy,
		index: f
	});
}), li = (function(e) {
	var t = e.displaced, n = e.afterCritical, r = e.combineWith, i = e.displacedBy, a = !!(t.visible[r] || t.invisible[r]);
	return ai(r, n) ? a ? ar : lr(i.point) : a ? i.point : ar;
}), ui = (function(e) {
	var t = e.afterCritical, n = e.impact, r = e.draggables, i = Nr(n);
	!i && Y(!1);
	var a = i.draggableId;
	return or(r[a].page.borderBox.center, li({
		displaced: n.displaced,
		afterCritical: t,
		combineWith: a,
		displacedBy: n.displacedBy
	}));
}), di = function(e, t) {
	return t.margin[e.start] + t.borderBox[e.size] / 2;
}, fi = function(e, t) {
	return t.margin[e.end] + t.borderBox[e.size] / 2;
}, pi = function(e, t, n) {
	return t[e.crossAxisStart] + n.margin[e.crossAxisStart] + n.borderBox[e.crossAxisSize] / 2;
}, mi = function(e) {
	var t = e.axis, n = e.moveRelativeTo, r = e.isMoving;
	return ur(t.line, n.marginBox[t.end] + di(t, r), pi(t, n.marginBox, r));
}, hi = function(e) {
	var t = e.axis, n = e.moveRelativeTo, r = e.isMoving;
	return ur(t.line, n.marginBox[t.start] - fi(t, r), pi(t, n.marginBox, r));
}, gi = function(e) {
	var t = e.axis, n = e.moveInto, r = e.isMoving;
	return ur(t.line, n.contentBox[t.start] + di(t, r), pi(t, n.contentBox, r));
}, _i = (function(e) {
	var t = e.impact, n = e.draggable, r = e.draggables, i = e.droppable, a = e.afterCritical, o = jr(i.descriptor.id, r), s = n.page, c = i.axis;
	if (!o.length) return gi({
		axis: c,
		moveInto: i.page,
		isMoving: s
	});
	var l = t.displaced, u = t.displacedBy, d = l.all[0];
	if (d) {
		var f = r[d];
		return ai(d, a) ? hi({
			axis: c,
			moveRelativeTo: f.page,
			isMoving: s
		}) : hi({
			axis: c,
			moveRelativeTo: Dn(f.page, u.point),
			isMoving: s
		});
	}
	var p = o[o.length - 1];
	return p.descriptor.id === n.descriptor.id ? s.borderBox.center : ai(p.descriptor.id, a) ? mi({
		axis: c,
		moveRelativeTo: Dn(p.page, lr(a.displacedBy.point)),
		isMoving: s
	}) : mi({
		axis: c,
		moveRelativeTo: p.page,
		isMoving: s
	});
}), vi = (function(e, t) {
	var n = e.frame;
	return n ? or(t, n.scroll.diff.displacement) : t;
}), yi = function(e) {
	var t = e.impact, n = e.draggable, r = e.droppable, i = e.draggables, a = e.afterCritical, o = n.page.borderBox.center, s = t.at;
	return !r || !s ? o : s.type === "REORDER" ? _i({
		impact: t,
		draggable: n,
		draggables: i,
		droppable: r,
		afterCritical: a
	}) : ui({
		impact: t,
		draggables: i,
		afterCritical: a
	});
}, bi = (function(e) {
	var t = yi(e), n = e.droppable;
	return n ? vi(n, t) : t;
}), xi = (function(e, t) {
	var n = sr(t, e.scroll.initial), r = lr(n);
	return {
		frame: yn({
			top: t.y,
			bottom: t.y + e.frame.height,
			left: t.x,
			right: t.x + e.frame.width
		}),
		scroll: {
			initial: e.scroll.initial,
			max: e.scroll.max,
			current: t,
			diff: {
				value: n,
				displacement: r
			}
		}
	};
});
function Si(e, t) {
	return e.map(function(e) {
		return t[e];
	});
}
function Ci(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n].visible[e];
		if (r) return r;
	}
	return null;
}
var wi = (function(e) {
	var t = e.impact, n = e.viewport, r = e.destination, i = e.draggables, a = e.maxScrollChange, o = xi(n, or(n.scroll.current, a)), s = r.frame ? Sr(r, or(r.frame.scroll.current, a)) : r, c = t.displaced, l = ti({
		afterDragging: Si(c.all, i),
		destination: r,
		displacedBy: t.displacedBy,
		viewport: o.frame,
		last: c,
		forceShouldAnimate: !1
	}), u = ti({
		afterDragging: Si(c.all, i),
		destination: s,
		displacedBy: t.displacedBy,
		viewport: n.frame,
		last: c,
		forceShouldAnimate: !1
	}), d = {}, f = {}, p = [
		c,
		l,
		u
	];
	return c.all.forEach(function(e) {
		var t = Ci(e, p);
		t ? f[e] = t : d[e] = !0;
	}), q({}, t, { displaced: {
		all: c.all,
		invisible: d,
		visible: f
	} });
}), Ti = (function(e, t) {
	return or(e.scroll.diff.displacement, t);
}), Ei = (function(e) {
	var t = e.pageBorderBoxCenter, n = e.draggable, r = sr(Ti(e.viewport, t), n.page.borderBox.center);
	return or(n.client.borderBox.center, r);
}), Di = (function(e) {
	var t = e.draggable, n = e.destination, r = e.newPageBorderBoxCenter, i = e.viewport, a = e.withDroppableDisplacement, o = e.onlyOnMainAxis, s = o !== void 0 && o, c = sr(r, t.page.borderBox.center), l = {
		target: hr(t.page.borderBox, c),
		destination: n,
		withDroppableDisplacement: a,
		viewport: i
	};
	return s ? Qr(l) : Zr(l);
}), Oi = (function(e) {
	var t = e.isMovingForward, n = e.draggable, r = e.destination, i = e.draggables, a = e.previousImpact, o = e.viewport, s = e.previousPageBorderBoxCenter, c = e.previousClientSelection, l = e.afterCritical;
	if (!r.isEnabled) return null;
	var u = jr(r.descriptor.id, i), d = Ir(n, r), f = Fr({
		isMovingForward: t,
		draggable: n,
		destination: r,
		insideDestination: u,
		previousImpact: a
	}) || ci({
		isMovingForward: t,
		isInHomeList: d,
		draggable: n,
		draggables: i,
		destination: r,
		insideDestination: u,
		previousImpact: a,
		viewport: o,
		afterCritical: l
	});
	if (!f) return null;
	var p = bi({
		impact: f,
		draggable: n,
		droppable: r,
		draggables: i,
		afterCritical: l
	});
	if (Di({
		draggable: n,
		destination: r,
		newPageBorderBoxCenter: p,
		viewport: o.frame,
		withDroppableDisplacement: !1,
		onlyOnMainAxis: !0
	})) return {
		clientSelection: Ei({
			pageBorderBoxCenter: p,
			draggable: n,
			viewport: o
		}),
		impact: f,
		scrollJumpRequest: null
	};
	var m = sr(p, s);
	return {
		clientSelection: c,
		impact: wi({
			impact: f,
			viewport: o,
			destination: r,
			draggables: i,
			maxScrollChange: m
		}),
		scrollJumpRequest: m
	};
}), ki = function(e) {
	var t = e.subject.active;
	return !t && Y(!1), t;
}, Ai = (function(e) {
	var t = e.isMovingForward, n = e.pageBorderBoxCenter, r = e.source, i = e.droppables, a = e.viewport, o = r.subject.active;
	if (!o) return null;
	var s = r.axis, c = Br(o[s.start], o[s.end]), l = kr(i).filter(function(e) {
		return e !== r;
	}).filter(function(e) {
		return e.isEnabled;
	}).filter(function(e) {
		return !!e.subject.active;
	}).filter(function(e) {
		return Vr(a.frame)(ki(e));
	}).filter(function(e) {
		var n = ki(e);
		return t ? o[s.crossAxisEnd] < n[s.crossAxisEnd] : n[s.crossAxisStart] < o[s.crossAxisStart];
	}).filter(function(e) {
		var t = ki(e), n = Br(t[s.start], t[s.end]);
		return c(t[s.start]) || c(t[s.end]) || n(o[s.start]) || n(o[s.end]);
	}).sort(function(e, n) {
		var r = ki(e)[s.crossAxisStart], i = ki(n)[s.crossAxisStart];
		return t ? r - i : i - r;
	}).filter(function(e, t, n) {
		return ki(e)[s.crossAxisStart] === ki(n[0])[s.crossAxisStart];
	});
	if (!l.length) return null;
	if (l.length === 1) return l[0];
	var u = l.filter(function(e) {
		return Br(ki(e)[s.start], ki(e)[s.end])(n[s.line]);
	});
	return u.length === 1 ? u[0] : u.length > 1 ? u.sort(function(e, t) {
		return ki(e)[s.start] - ki(t)[s.start];
	})[0] : l.sort(function(e, t) {
		var r = fr(n, gr(ki(e))), i = fr(n, gr(ki(t)));
		return r === i ? ki(e)[s.start] - ki(t)[s.start] : r - i;
	})[0];
}), ji = function(e, t) {
	var n = e.page.borderBox.center;
	return ai(e.descriptor.id, t) ? sr(n, t.displacedBy.point) : n;
}, Mi = function(e, t) {
	var n = e.page.borderBox;
	return ai(e.descriptor.id, t) ? hr(n, lr(t.displacedBy.point)) : n;
}, Ni = (function(e) {
	var t = e.pageBorderBoxCenter, n = e.viewport, r = e.destination, i = e.insideDestination, a = e.afterCritical;
	return i.filter(function(e) {
		return Zr({
			target: Mi(e, a),
			destination: r,
			viewport: n.frame,
			withDroppableDisplacement: !0
		});
	}).sort(function(e, n) {
		var i = dr(t, vi(r, ji(e, a))), o = dr(t, vi(r, ji(n, a)));
		return i < o ? -1 : o < i ? 1 : e.descriptor.index - n.descriptor.index;
	})[0] || null;
}), Pi = Pn(function(e, t) {
	var n = t[e.line];
	return {
		value: n,
		point: ur(e.line, n)
	};
}), Fi = function(e, t, n) {
	var r = e.axis;
	if (e.descriptor.mode === "virtual") return ur(r.line, t[r.line]);
	var i = e.subject.page.contentBox[r.size], a = jr(e.descriptor.id, n).reduce(function(e, t) {
		return e + t.client.marginBox[r.size];
	}, 0) + t[r.line] - i;
	return a <= 0 ? null : ur(r.line, a);
}, Ii = function(e, t) {
	return q({}, e, { scroll: q({}, e.scroll, { max: t }) });
}, Li = function(e, t, n) {
	var r = e.frame;
	Ir(t, e) && Y(!1), e.subject.withPlaceholder && Y(!1);
	var i = Pi(e.axis, t.displaceBy).point, a = Fi(e, i, n), o = {
		placeholderSize: i,
		increasedBy: a,
		oldFrameMaxScroll: e.frame ? e.frame.scroll.max : null
	};
	if (!r) {
		var s = xr({
			page: e.subject.page,
			withPlaceholder: o,
			axis: e.axis,
			frame: e.frame
		});
		return q({}, e, { subject: s });
	}
	var c = Ii(r, a ? or(r.scroll.max, a) : r.scroll.max), l = xr({
		page: e.subject.page,
		withPlaceholder: o,
		axis: e.axis,
		frame: c
	});
	return q({}, e, {
		subject: l,
		frame: c
	});
}, Ri = function(e) {
	var t = e.subject.withPlaceholder;
	!t && Y(!1);
	var n = e.frame;
	if (!n) {
		var r = xr({
			page: e.subject.page,
			axis: e.axis,
			frame: null,
			withPlaceholder: null
		});
		return q({}, e, { subject: r });
	}
	var i = t.oldFrameMaxScroll;
	!i && Y(!1);
	var a = Ii(n, i), o = xr({
		page: e.subject.page,
		axis: e.axis,
		frame: a,
		withPlaceholder: null
	});
	return q({}, e, {
		subject: o,
		frame: a
	});
}, zi = (function(e) {
	var t = e.previousPageBorderBoxCenter, n = e.moveRelativeTo, r = e.insideDestination, i = e.draggable, a = e.draggables, o = e.destination, s = e.viewport, c = e.afterCritical;
	if (!n) {
		if (r.length) return null;
		var l = {
			displaced: Rr,
			displacedBy: Lr,
			at: {
				type: "REORDER",
				destination: {
					droppableId: o.descriptor.id,
					index: 0
				}
			}
		}, u = bi({
			impact: l,
			draggable: i,
			droppable: o,
			draggables: a,
			afterCritical: c
		});
		return Di({
			draggable: i,
			destination: Ir(i, o) ? o : Li(o, i, a),
			newPageBorderBoxCenter: u,
			viewport: s.frame,
			withDroppableDisplacement: !1,
			onlyOnMainAxis: !0
		}) ? l : null;
	}
	var d = t[o.axis.line] <= n.page.borderBox.center[o.axis.line], f = function() {
		var e = n.descriptor.index;
		return n.descriptor.id === i.descriptor.id || d ? e : e + 1;
	}();
	return ii({
		draggable: i,
		insideDestination: r,
		destination: o,
		viewport: s,
		displacedBy: Pi(o.axis, i.displaceBy),
		last: Rr,
		index: f
	});
}), Bi = (function(e) {
	var t = e.isMovingForward, n = e.previousPageBorderBoxCenter, r = e.draggable, i = e.isOver, a = e.draggables, o = e.droppables, s = e.viewport, c = e.afterCritical, l = Ai({
		isMovingForward: t,
		pageBorderBoxCenter: n,
		source: i,
		droppables: o,
		viewport: s
	});
	if (!l) return null;
	var u = jr(l.descriptor.id, a), d = zi({
		previousPageBorderBoxCenter: n,
		destination: l,
		draggable: r,
		draggables: a,
		moveRelativeTo: Ni({
			pageBorderBoxCenter: n,
			viewport: s,
			destination: l,
			insideDestination: u,
			afterCritical: c
		}),
		insideDestination: u,
		viewport: s,
		afterCritical: c
	});
	return d ? {
		clientSelection: Ei({
			pageBorderBoxCenter: bi({
				impact: d,
				draggable: r,
				droppable: l,
				draggables: a,
				afterCritical: c
			}),
			draggable: r,
			viewport: s
		}),
		impact: d,
		scrollJumpRequest: null
	} : null;
}), Vi = (function(e) {
	var t = e.at;
	return t ? t.type === "REORDER" ? t.destination.droppableId : t.combine.droppableId : null;
}), Hi = function(e, t) {
	var n = Vi(e);
	return n ? t[n] : null;
}, Ui = (function(e) {
	var t = e.state, n = e.type, r = Hi(t.impact, t.dimensions.droppables), i = !!r, a = t.dimensions.droppables[t.critical.droppable.id], o = r || a, s = o.axis.direction, c = s === "vertical" && (n === "MOVE_UP" || n === "MOVE_DOWN") || s === "horizontal" && (n === "MOVE_LEFT" || n === "MOVE_RIGHT");
	if (c && !i) return null;
	var l = n === "MOVE_DOWN" || n === "MOVE_RIGHT", u = t.dimensions.draggables[t.critical.draggable.id], d = t.current.page.borderBoxCenter, f = t.dimensions, p = f.draggables, m = f.droppables;
	return c ? Oi({
		isMovingForward: l,
		previousPageBorderBoxCenter: d,
		draggable: u,
		destination: o,
		draggables: p,
		viewport: t.viewport,
		previousClientSelection: t.current.client.selection,
		previousImpact: t.impact,
		afterCritical: t.afterCritical
	}) : Bi({
		isMovingForward: l,
		previousPageBorderBoxCenter: d,
		draggable: u,
		isOver: o,
		draggables: p,
		droppables: m,
		viewport: t.viewport,
		afterCritical: t.afterCritical
	});
});
function Wi(e) {
	return e.phase === "DRAGGING" || e.phase === "COLLECTING";
}
function Gi(e) {
	var t = Br(e.top, e.bottom), n = Br(e.left, e.right);
	return function(e) {
		return t(e.y) && n(e.x);
	};
}
function Ki(e, t) {
	return e.left < t.right && e.right > t.left && e.top < t.bottom && e.bottom > t.top;
}
function qi(e) {
	var t = e.pageBorderBox, n = e.draggable, r = e.candidates, i = n.page.borderBox.center, a = r.map(function(e) {
		var n = e.axis, r = ur(e.axis.line, t.center[n.line], e.page.borderBox.center[n.crossAxisLine]);
		return {
			id: e.descriptor.id,
			distance: dr(i, r)
		};
	}).sort(function(e, t) {
		return t.distance - e.distance;
	});
	return a[0] ? a[0].id : null;
}
function Ji(e) {
	var t = e.pageBorderBox, n = e.draggable, r = kr(e.droppables).filter(function(e) {
		if (!e.isEnabled) return !1;
		var n = e.subject.active;
		if (!n || !Ki(t, n)) return !1;
		if (Gi(n)(t.center)) return !0;
		var r = e.axis, i = n.center[r.crossAxisLine], a = t[r.crossAxisStart], o = t[r.crossAxisEnd], s = Br(n[r.crossAxisStart], n[r.crossAxisEnd]), c = s(a), l = s(o);
		return !c && !l ? !0 : c ? a < i : o > i;
	});
	return r.length ? r.length === 1 ? r[0].descriptor.id : qi({
		pageBorderBox: t,
		draggable: n,
		candidates: r
	}) : null;
}
var Yi = function(e, t) {
	return yn(hr(e, t));
}, Xi = (function(e, t) {
	var n = e.frame;
	return n ? Yi(t, n.scroll.diff.value) : t;
});
function Zi(e) {
	var t = e.displaced, n = e.id;
	return !!(t.visible[n] || t.invisible[n]);
}
function Qi(e) {
	var t = e.draggable, n = e.closest, r = e.inHomeList;
	return n ? r && n.descriptor.index > t.descriptor.index ? n.descriptor.index - 1 : n.descriptor.index : null;
}
var $i = (function(e) {
	var t = e.pageBorderBoxWithDroppableScroll, n = e.draggable, r = e.destination, i = e.insideDestination, a = e.last, o = e.viewport, s = e.afterCritical, c = r.axis, l = Pi(r.axis, n.displaceBy), u = l.value, d = t[c.start], f = t[c.end];
	return ii({
		draggable: n,
		insideDestination: i,
		destination: r,
		viewport: o,
		last: a,
		displacedBy: l,
		index: Qi({
			draggable: n,
			closest: Tr(Pr(n, i), function(e) {
				var t = e.descriptor.id, n = e.page.borderBox.center[c.line], r = ai(t, s), i = Zi({
					displaced: a,
					id: t
				});
				return r ? i ? f <= n : d < n - u : i ? f <= n + u : d < n;
			}),
			inHomeList: Ir(n, r)
		})
	});
}), ea = 4, ta = (function(e) {
	var t = e.draggable, n = e.pageBorderBoxWithDroppableScroll, r = e.previousImpact, i = e.destination, a = e.insideDestination, o = e.afterCritical;
	if (!i.isCombineEnabled) return null;
	var s = i.axis, c = Pi(i.axis, t.displaceBy), l = c.value, u = n[s.start], d = n[s.end], f = Tr(Pr(t, a), function(e) {
		var t = e.descriptor.id, n = e.page.borderBox, i = n[s.size] / ea, a = ai(t, o), c = Zi({
			displaced: r.displaced,
			id: t
		});
		return a ? c ? d > n[s.start] + i && d < n[s.end] - i : u > n[s.start] - l + i && u < n[s.end] - l - i : c ? d > n[s.start] + l + i && d < n[s.end] + l - i : u > n[s.start] + i && u < n[s.end] - i;
	});
	return f ? {
		displacedBy: c,
		displaced: r.displaced,
		at: {
			type: "COMBINE",
			combine: {
				draggableId: f.descriptor.id,
				droppableId: i.descriptor.id
			}
		}
	} : null;
}), na = (function(e) {
	var t = e.pageOffset, n = e.draggable, r = e.draggables, i = e.droppables, a = e.previousImpact, o = e.viewport, s = e.afterCritical, c = Yi(n.page.borderBox, t), l = Ji({
		pageBorderBox: c,
		draggable: n,
		droppables: i
	});
	if (!l) return zr;
	var u = i[l], d = jr(u.descriptor.id, r), f = Xi(u, c);
	return ta({
		pageBorderBoxWithDroppableScroll: f,
		draggable: n,
		previousImpact: a,
		destination: u,
		insideDestination: d,
		afterCritical: s
	}) || $i({
		pageBorderBoxWithDroppableScroll: f,
		draggable: n,
		destination: u,
		insideDestination: d,
		last: a.displaced,
		viewport: o,
		afterCritical: s
	});
}), ra = (function(e, t) {
	var n;
	return q({}, e, (n = {}, n[t.descriptor.id] = t, n));
}), ia = function(e) {
	var t = e.previousImpact, n = e.impact, r = e.droppables, i = Vi(t), a = Vi(n);
	if (!i || i === a) return r;
	var o = r[i];
	return o.subject.withPlaceholder ? ra(r, Ri(o)) : r;
}, aa = (function(e) {
	var t = e.draggable, n = e.draggables, r = e.droppables, i = e.previousImpact, a = e.impact, o = ia({
		previousImpact: i,
		impact: a,
		droppables: r
	}), s = Vi(a);
	if (!s) return o;
	var c = r[s];
	return Ir(t, c) || c.subject.withPlaceholder ? o : ra(o, Li(c, t, n));
}), oa = (function(e) {
	var t = e.state, n = e.clientSelection, r = e.dimensions, i = e.viewport, a = e.impact, o = e.scrollJumpRequest, s = i || t.viewport, c = r || t.dimensions, l = n || t.current.client.selection, u = sr(l, t.initial.client.selection), d = {
		offset: u,
		selection: l,
		borderBoxCenter: or(t.initial.client.borderBoxCenter, u)
	}, f = {
		selection: or(d.selection, s.scroll.current),
		borderBoxCenter: or(d.borderBoxCenter, s.scroll.current),
		offset: or(d.offset, s.scroll.diff.value)
	}, p = {
		client: d,
		page: f
	};
	if (t.phase === "COLLECTING") return q({ phase: "COLLECTING" }, t, {
		dimensions: c,
		viewport: s,
		current: p
	});
	var m = c.draggables[t.critical.draggable.id], h = a || na({
		pageOffset: f.offset,
		draggable: m,
		draggables: c.draggables,
		droppables: c.droppables,
		previousImpact: t.impact,
		viewport: s,
		afterCritical: t.afterCritical
	}), g = aa({
		draggable: m,
		impact: h,
		previousImpact: t.impact,
		draggables: c.draggables,
		droppables: c.droppables
	});
	return q({}, t, {
		current: p,
		dimensions: {
			draggables: c.draggables,
			droppables: g
		},
		impact: h,
		viewport: s,
		scrollJumpRequest: o || null,
		forceShouldAnimate: !o && null
	});
});
function sa(e, t) {
	return e.map(function(e) {
		return t[e];
	});
}
var ca = (function(e) {
	var t = e.impact, n = e.viewport, r = e.draggables, i = e.destination, a = e.forceShouldAnimate, o = t.displaced, s = ti({
		afterDragging: sa(o.all, r),
		destination: i,
		displacedBy: t.displacedBy,
		viewport: n.frame,
		forceShouldAnimate: a,
		last: o
	});
	return q({}, t, { displaced: s });
}), la = (function(e) {
	var t = e.impact, n = e.draggable, r = e.droppable, i = e.draggables, a = e.viewport;
	return Ei({
		pageBorderBoxCenter: bi({
			impact: t,
			draggable: n,
			draggables: i,
			droppable: r,
			afterCritical: e.afterCritical
		}),
		draggable: n,
		viewport: a
	});
}), ua = (function(e) {
	var t = e.state, n = e.dimensions, r = e.viewport;
	t.movementMode !== "SNAP" && Y(!1);
	var i = t.impact, a = r || t.viewport, o = n || t.dimensions, s = o.draggables, c = o.droppables, l = s[t.critical.draggable.id], u = Vi(i);
	!u && Y(!1);
	var d = c[u], f = ca({
		impact: i,
		viewport: a,
		destination: d,
		draggables: s
	});
	return oa({
		impact: f,
		clientSelection: la({
			impact: f,
			draggable: l,
			droppable: d,
			draggables: s,
			viewport: a,
			afterCritical: t.afterCritical
		}),
		state: t,
		dimensions: o,
		viewport: a
	});
}), da = (function(e) {
	return {
		index: e.index,
		droppableId: e.droppableId
	};
}), fa = (function(e) {
	var t = e.draggable, n = e.home, r = e.draggables, i = e.viewport, a = Pi(n.axis, t.displaceBy), o = jr(n.descriptor.id, r), s = o.indexOf(t);
	s === -1 && Y(!1);
	var c = o.slice(s + 1), l = c.reduce(function(e, t) {
		return e[t.descriptor.id] = !0, e;
	}, {}), u = {
		inVirtualList: n.descriptor.mode === "virtual",
		displacedBy: a,
		effected: l
	};
	return {
		impact: {
			displaced: ti({
				afterDragging: c,
				destination: n,
				displacedBy: a,
				last: null,
				viewport: i.frame,
				forceShouldAnimate: !1
			}),
			displacedBy: a,
			at: {
				type: "REORDER",
				destination: da(t.descriptor)
			}
		},
		afterCritical: u
	};
}), pa = (function(e, t) {
	return {
		draggables: e.draggables,
		droppables: ra(e.droppables, t)
	};
}), ma = (function(e) {
	var t = e.draggable, n = e.offset, r = e.initialWindowScroll, i = Dn(t.client, n), a = On(i, r);
	return q({}, t, {
		placeholder: q({}, t.placeholder, { client: i }),
		client: i,
		page: a
	});
}), ha = (function(e) {
	var t = e.frame;
	return !t && Y(!1), t;
}), ga = (function(e) {
	var t = e.additions, n = e.updatedDroppables, r = e.viewport, i = r.scroll.diff.value;
	return t.map(function(e) {
		return ma({
			draggable: e,
			offset: or(i, ha(n[e.descriptor.droppableId]).scroll.diff.value),
			initialWindowScroll: r.scroll.initial
		});
	});
}), _a = (function(e) {
	var t = e.state, n = e.published, r = n.modified.map(function(e) {
		return Sr(t.dimensions.droppables[e.droppableId], e.scroll);
	}), i = q({}, t.dimensions.droppables, {}, Dr(r)), a = Or(ga({
		additions: n.additions,
		updatedDroppables: i,
		viewport: t.viewport
	})), o = q({}, t.dimensions.draggables, {}, a);
	n.removals.forEach(function(e) {
		delete o[e];
	});
	var s = {
		droppables: i,
		draggables: o
	}, c = Vi(t.impact), l = c ? s.droppables[c] : null, u = fa({
		draggable: s.draggables[t.critical.draggable.id],
		home: s.droppables[t.critical.droppable.id],
		draggables: o,
		viewport: t.viewport
	}), d = u.impact, f = u.afterCritical, p = l && l.isCombineEnabled ? t.impact : d, m = na({
		pageOffset: t.current.page.offset,
		draggable: s.draggables[t.critical.draggable.id],
		draggables: s.draggables,
		droppables: s.droppables,
		previousImpact: p,
		viewport: t.viewport,
		afterCritical: f
	}), h = q({ phase: "DRAGGING" }, t, {
		phase: "DRAGGING",
		impact: m,
		onLiftImpact: d,
		dimensions: s,
		afterCritical: f,
		forceShouldAnimate: !1
	});
	return t.phase === "COLLECTING" ? h : q({ phase: "DROP_PENDING" }, h, {
		phase: "DROP_PENDING",
		reason: t.reason,
		isWaiting: !1
	});
}), va = function(e) {
	return e.movementMode === "SNAP";
}, ya = function(e, t, n) {
	var r = pa(e.dimensions, t);
	return !va(e) || n ? oa({
		state: e,
		dimensions: r
	}) : ua({
		state: e,
		dimensions: r
	});
};
function ba(e) {
	return e.isDragging && e.movementMode === "SNAP" ? q({ phase: "DRAGGING" }, e, { scrollJumpRequest: null }) : e;
}
var xa = {
	phase: "IDLE",
	completed: null,
	shouldFlush: !1
}, Sa = (function(e, t) {
	if (e === void 0 && (e = xa), t.type === "FLUSH") return q({}, xa, { shouldFlush: !0 });
	if (t.type === "INITIAL_PUBLISH") {
		e.phase !== "IDLE" && Y(!1);
		var n = t.payload, r = n.critical, i = n.clientSelection, a = n.viewport, o = n.dimensions, s = n.movementMode, c = o.draggables[r.draggable.id], l = o.droppables[r.droppable.id], u = {
			selection: i,
			borderBoxCenter: c.client.borderBox.center,
			offset: ar
		}, d = {
			client: u,
			page: {
				selection: or(u.selection, a.scroll.initial),
				borderBoxCenter: or(u.selection, a.scroll.initial),
				offset: or(u.selection, a.scroll.diff.value)
			}
		}, f = kr(o.droppables).every(function(e) {
			return !e.isFixedOnPage;
		}), p = fa({
			draggable: c,
			home: l,
			draggables: o.draggables,
			viewport: a
		}), m = p.impact;
		return {
			phase: "DRAGGING",
			isDragging: !0,
			critical: r,
			movementMode: s,
			dimensions: o,
			initial: d,
			current: d,
			isWindowScrollAllowed: f,
			impact: m,
			afterCritical: p.afterCritical,
			onLiftImpact: m,
			viewport: a,
			scrollJumpRequest: null,
			forceShouldAnimate: null
		};
	}
	if (t.type === "COLLECTION_STARTING") return e.phase === "COLLECTING" || e.phase === "DROP_PENDING" ? e : (e.phase !== "DRAGGING" && Y(!1), q({ phase: "COLLECTING" }, e, { phase: "COLLECTING" }));
	if (t.type === "PUBLISH_WHILE_DRAGGING") return e.phase !== "COLLECTING" && e.phase !== "DROP_PENDING" && Y(!1), _a({
		state: e,
		published: t.payload
	});
	if (t.type === "MOVE") {
		if (e.phase === "DROP_PENDING") return e;
		!Wi(e) && Y(!1);
		var h = t.payload.client;
		return cr(h, e.current.client.selection) ? e : oa({
			state: e,
			clientSelection: h,
			impact: va(e) ? e.impact : null
		});
	}
	if (t.type === "UPDATE_DROPPABLE_SCROLL") {
		if (e.phase === "DROP_PENDING" || e.phase === "COLLECTING") return ba(e);
		!Wi(e) && Y(!1);
		var g = t.payload, _ = g.id, v = g.newScroll, y = e.dimensions.droppables[_];
		if (!y) return e;
		var b = Sr(y, v);
		return ya(e, b, !1);
	}
	if (t.type === "UPDATE_DROPPABLE_IS_ENABLED") {
		if (e.phase === "DROP_PENDING") return e;
		!Wi(e) && Y(!1);
		var x = t.payload, S = x.id, C = x.isEnabled, w = e.dimensions.droppables[S];
		!w && Y(!1), w.isEnabled === C && Y(!1);
		var T = q({}, w, { isEnabled: C });
		return ya(e, T, !0);
	}
	if (t.type === "UPDATE_DROPPABLE_IS_COMBINE_ENABLED") {
		if (e.phase === "DROP_PENDING") return e;
		!Wi(e) && Y(!1);
		var E = t.payload, D = E.id, O = E.isCombineEnabled, k = e.dimensions.droppables[D];
		!k && Y(!1), k.isCombineEnabled === O && Y(!1);
		var A = q({}, k, { isCombineEnabled: O });
		return ya(e, A, !0);
	}
	if (t.type === "MOVE_BY_WINDOW_SCROLL") {
		if (e.phase === "DROP_PENDING" || e.phase === "DROP_ANIMATING") return e;
		!Wi(e) && Y(!1), !e.isWindowScrollAllowed && Y(!1);
		var j = t.payload.newScroll;
		if (cr(e.viewport.scroll.current, j)) return ba(e);
		var M = xi(e.viewport, j);
		return va(e) ? ua({
			state: e,
			viewport: M
		}) : oa({
			state: e,
			viewport: M
		});
	}
	if (t.type === "UPDATE_VIEWPORT_MAX_SCROLL") {
		if (!Wi(e)) return e;
		var N = t.payload.maxScroll;
		if (cr(N, e.viewport.scroll.max)) return e;
		var P = q({}, e.viewport, { scroll: q({}, e.viewport.scroll, { max: N }) });
		return q({ phase: "DRAGGING" }, e, { viewport: P });
	}
	if (t.type === "MOVE_UP" || t.type === "MOVE_DOWN" || t.type === "MOVE_LEFT" || t.type === "MOVE_RIGHT") {
		if (e.phase === "COLLECTING" || e.phase === "DROP_PENDING") return e;
		e.phase !== "DRAGGING" && Y(!1);
		var F = Ui({
			state: e,
			type: t.type
		});
		return F ? oa({
			state: e,
			impact: F.impact,
			clientSelection: F.clientSelection,
			scrollJumpRequest: F.scrollJumpRequest
		}) : e;
	}
	if (t.type === "DROP_PENDING") {
		var ee = t.payload.reason;
		return e.phase !== "COLLECTING" && Y(!1), q({ phase: "DROP_PENDING" }, e, {
			phase: "DROP_PENDING",
			isWaiting: !0,
			reason: ee
		});
	}
	if (t.type === "DROP_ANIMATE") {
		var te = t.payload, I = te.completed, ne = te.dropDuration, L = te.newHomeClientOffset;
		return e.phase !== "DRAGGING" && e.phase !== "DROP_PENDING" && Y(!1), {
			phase: "DROP_ANIMATING",
			completed: I,
			dropDuration: ne,
			newHomeClientOffset: L,
			dimensions: e.dimensions
		};
	}
	return t.type === "DROP_COMPLETE" ? {
		phase: "IDLE",
		completed: t.payload.completed,
		shouldFlush: !1
	} : e;
}), Ca = function(e) {
	return {
		type: "BEFORE_INITIAL_CAPTURE",
		payload: e
	};
}, wa = function(e) {
	return {
		type: "LIFT",
		payload: e
	};
}, Ta = function(e) {
	return {
		type: "INITIAL_PUBLISH",
		payload: e
	};
}, Ea = function(e) {
	return {
		type: "PUBLISH_WHILE_DRAGGING",
		payload: e
	};
}, Da = function() {
	return {
		type: "COLLECTION_STARTING",
		payload: null
	};
}, Oa = function(e) {
	return {
		type: "UPDATE_DROPPABLE_SCROLL",
		payload: e
	};
}, ka = function(e) {
	return {
		type: "UPDATE_DROPPABLE_IS_ENABLED",
		payload: e
	};
}, Aa = function(e) {
	return {
		type: "UPDATE_DROPPABLE_IS_COMBINE_ENABLED",
		payload: e
	};
}, ja = function(e) {
	return {
		type: "MOVE",
		payload: e
	};
}, Ma = function(e) {
	return {
		type: "MOVE_BY_WINDOW_SCROLL",
		payload: e
	};
}, Na = function(e) {
	return {
		type: "UPDATE_VIEWPORT_MAX_SCROLL",
		payload: e
	};
}, Pa = function() {
	return {
		type: "MOVE_UP",
		payload: null
	};
}, Fa = function() {
	return {
		type: "MOVE_DOWN",
		payload: null
	};
}, Ia = function() {
	return {
		type: "MOVE_RIGHT",
		payload: null
	};
}, La = function() {
	return {
		type: "MOVE_LEFT",
		payload: null
	};
}, Ra = function() {
	return {
		type: "FLUSH",
		payload: null
	};
}, za = function(e) {
	return {
		type: "DROP_ANIMATE",
		payload: e
	};
}, Ba = function(e) {
	return {
		type: "DROP_COMPLETE",
		payload: e
	};
}, Va = function(e) {
	return {
		type: "DROP",
		payload: e
	};
}, Ha = function(e) {
	return {
		type: "DROP_PENDING",
		payload: e
	};
}, Ua = function() {
	return {
		type: "DROP_ANIMATION_FINISHED",
		payload: null
	};
}, Wa = (function(e) {
	return function(t) {
		var n = t.getState, r = t.dispatch;
		return function(t) {
			return function(i) {
				if (i.type !== "LIFT") t(i);
				else {
					var a = i.payload, o = a.id, s = a.clientSelection, c = a.movementMode, l = n();
					l.phase === "DROP_ANIMATING" && r(Ba({ completed: l.completed })), n().phase !== "IDLE" && Y(!1), r(Ra()), r(Ca({
						draggableId: o,
						movementMode: c
					}));
					var u = {
						draggableId: o,
						scrollOptions: { shouldPublishImmediately: c === "SNAP" }
					}, d = e.startPublishing(u);
					r(Ta({
						critical: d.critical,
						dimensions: d.dimensions,
						clientSelection: s,
						movementMode: c,
						viewport: d.viewport
					}));
				}
			};
		};
	};
}), Ga = (function(e) {
	return function() {
		return function(t) {
			return function(n) {
				n.type === "INITIAL_PUBLISH" && e.dragging(), n.type === "DROP_ANIMATE" && e.dropping(n.payload.completed.result.reason), (n.type === "FLUSH" || n.type === "DROP_COMPLETE") && e.resting(), t(n);
			};
		};
	};
}), Ka = {
	outOfTheWay: "cubic-bezier(0.2, 0, 0, 1)",
	drop: "cubic-bezier(.2,1,.1,1)"
}, qa = {
	opacity: {
		drop: 0,
		combining: .7
	},
	scale: { drop: .75 }
}, Ja = {
	outOfTheWay: .2,
	minDropTime: .33,
	maxDropTime: .55
}, Ya = Ja.outOfTheWay + "s " + Ka.outOfTheWay, Xa = {
	fluid: "opacity " + Ya,
	snap: "transform " + Ya + ", opacity " + Ya,
	drop: function(e) {
		var t = e + "s " + Ka.drop;
		return "transform " + t + ", opacity " + t;
	},
	outOfTheWay: "transform " + Ya,
	placeholder: "height " + Ya + ", width " + Ya + ", margin " + Ya
}, Za = function(e) {
	return cr(e, ar) ? null : "translate(" + e.x + "px, " + e.y + "px)";
}, Qa = {
	moveTo: Za,
	drop: function(e, t) {
		var n = Za(e);
		return n ? t ? n + " scale(" + qa.scale.drop + ")" : n : null;
	}
}, $a = Ja.minDropTime, eo = Ja.maxDropTime, to = eo - $a, no = 1500, ro = .6, io = (function(e) {
	var t = e.current, n = e.destination, r = e.reason, i = dr(t, n);
	if (i <= 0) return $a;
	if (i >= no) return eo;
	var a = $a + i / no * to, o = r === "CANCEL" ? a * ro : a;
	return Number(o.toFixed(2));
}), ao = (function(e) {
	var t = e.impact, n = e.draggable, r = e.dimensions, i = e.viewport, a = e.afterCritical, o = r.draggables, s = r.droppables, c = Vi(t), l = c ? s[c] : null, u = s[n.descriptor.droppableId];
	return sr(la({
		impact: t,
		draggable: n,
		draggables: o,
		afterCritical: a,
		droppable: l || u,
		viewport: i
	}), n.client.borderBox.center);
}), oo = (function(e) {
	var t = e.draggables, n = e.reason, r = e.lastImpact, i = e.home, a = e.viewport, o = e.onLiftImpact;
	return !r.at || n !== "DROP" ? {
		impact: ca({
			draggables: t,
			impact: o,
			destination: i,
			viewport: a,
			forceShouldAnimate: !0
		}),
		didDropInsideDroppable: !1
	} : r.at.type === "REORDER" ? {
		impact: r,
		didDropInsideDroppable: !0
	} : {
		impact: q({}, r, { displaced: Rr }),
		didDropInsideDroppable: !0
	};
}), so = (function(e) {
	var t = e.getState, n = e.dispatch;
	return function(e) {
		return function(r) {
			if (r.type !== "DROP") e(r);
			else {
				var i = t(), a = r.payload.reason;
				if (i.phase === "COLLECTING") n(Ha({ reason: a }));
				else if (i.phase !== "IDLE") {
					i.phase === "DROP_PENDING" && i.isWaiting && Y(!1), i.phase !== "DRAGGING" && i.phase !== "DROP_PENDING" && Y(!1);
					var o = i.critical, s = i.dimensions, c = s.draggables[i.critical.draggable.id], l = oo({
						reason: a,
						lastImpact: i.impact,
						afterCritical: i.afterCritical,
						onLiftImpact: i.onLiftImpact,
						home: i.dimensions.droppables[i.critical.droppable.id],
						viewport: i.viewport,
						draggables: i.dimensions.draggables
					}), u = l.impact, d = l.didDropInsideDroppable, f = d ? Mr(u) : null, p = d ? Nr(u) : null, m = {
						index: o.draggable.index,
						droppableId: o.droppable.id
					}, h = {
						draggableId: c.descriptor.id,
						type: c.descriptor.type,
						source: m,
						reason: a,
						mode: i.movementMode,
						destination: f,
						combine: p
					}, g = ao({
						impact: u,
						draggable: c,
						dimensions: s,
						viewport: i.viewport,
						afterCritical: i.afterCritical
					}), _ = {
						critical: i.critical,
						afterCritical: i.afterCritical,
						result: h,
						impact: u
					};
					cr(i.current.client.offset, g) && !h.combine ? n(Ba({ completed: _ })) : n(za({
						newHomeClientOffset: g,
						dropDuration: io({
							current: i.current.client.offset,
							destination: g,
							reason: a
						}),
						completed: _
					}));
				}
			}
		};
	};
}), co = (function() {
	return {
		x: window.pageXOffset,
		y: window.pageYOffset
	};
});
function lo(e) {
	return {
		eventName: "scroll",
		options: {
			passive: !0,
			capture: !1
		},
		fn: function(t) {
			(t.target === window || t.target === window.document) && e();
		}
	};
}
function uo(e) {
	var t = e.onWindowScroll;
	function n() {
		t(co());
	}
	var r = Fn(n), i = lo(r), a = Wn;
	function o() {
		return a !== Wn;
	}
	function s() {
		o() && Y(!1), a = Kn(window, [i]);
	}
	function c() {
		!o() && Y(!1), r.cancel(), a(), a = Wn;
	}
	return {
		start: s,
		stop: c,
		isActive: o
	};
}
var fo = function(e) {
	return e.type === "DROP_COMPLETE" || e.type === "DROP_ANIMATE" || e.type === "FLUSH";
}, po = (function(e) {
	var t = uo({ onWindowScroll: function(t) {
		e.dispatch(Ma({ newScroll: t }));
	} });
	return function(e) {
		return function(n) {
			!t.isActive() && n.type === "INITIAL_PUBLISH" && t.start(), t.isActive() && fo(n) && t.stop(), e(n);
		};
	};
}), mo = (function(e) {
	var t = !1, n = !1, r = setTimeout(function() {
		n = !0;
	}), i = function(i) {
		t || n || (t = !0, e(i), clearTimeout(r));
	};
	return i.wasCalled = function() {
		return t;
	}, i;
}), ho = (function() {
	var e = [], t = function(t) {
		var n = wr(e, function(e) {
			return e.timerId === t;
		});
		n === -1 && Y(!1), e.splice(n, 1)[0].callback();
	};
	return {
		add: function(n) {
			var r = setTimeout(function() {
				return t(r);
			}), i = {
				timerId: r,
				callback: n
			};
			e.push(i);
		},
		flush: function() {
			if (e.length) {
				var t = [].concat(e);
				e.length = 0, t.forEach(function(e) {
					clearTimeout(e.timerId), e.callback();
				});
			}
		}
	};
}), go = function(e, t) {
	return e == null && t == null ? !0 : e == null || t == null ? !1 : e.droppableId === t.droppableId && e.index === t.index;
}, _o = function(e, t) {
	return e == null && t == null ? !0 : e == null || t == null ? !1 : e.draggableId === t.draggableId && e.droppableId === t.droppableId;
}, vo = function(e, t) {
	if (e === t) return !0;
	var n = e.draggable.id === t.draggable.id && e.draggable.droppableId === t.draggable.droppableId && e.draggable.type === t.draggable.type && e.draggable.index === t.draggable.index, r = e.droppable.id === t.droppable.id && e.droppable.type === t.droppable.type;
	return n && r;
}, yo = function(e, t) {
	t();
}, bo = function(e, t) {
	return {
		draggableId: e.draggable.id,
		type: e.droppable.type,
		source: {
			droppableId: e.droppable.id,
			index: e.draggable.index
		},
		mode: t
	};
}, xo = function(e, t, n, r) {
	if (!e) n(r(t));
	else {
		var i = mo(n);
		e(t, { announce: i }), i.wasCalled() || n(r(t));
	}
}, So = (function(e, t) {
	var n = ho(), r = null, i = function(t, n) {
		r && Y(!1), yo("onBeforeCapture", function() {
			var r = e().onBeforeCapture;
			r && r({
				draggableId: t,
				mode: n
			});
		});
	}, a = function(t, n) {
		r && Y(!1), yo("onBeforeDragStart", function() {
			var r = e().onBeforeDragStart;
			r && r(bo(t, n));
		});
	}, o = function(i, a) {
		r && Y(!1);
		var o = bo(i, a);
		r = {
			mode: a,
			lastCritical: i,
			lastLocation: o.source,
			lastCombine: null
		}, n.add(function() {
			yo("onDragStart", function() {
				return xo(e().onDragStart, o, t, ir.onDragStart);
			});
		});
	}, s = function(i, a) {
		var o = Mr(a), s = Nr(a);
		!r && Y(!1);
		var c = !vo(i, r.lastCritical);
		c && (r.lastCritical = i);
		var l = !go(r.lastLocation, o);
		l && (r.lastLocation = o);
		var u = !_o(r.lastCombine, s);
		if (u && (r.lastCombine = s), c || l || u) {
			var d = q({}, bo(i, r.mode), {
				combine: s,
				destination: o
			});
			n.add(function() {
				yo("onDragUpdate", function() {
					return xo(e().onDragUpdate, d, t, ir.onDragUpdate);
				});
			});
		}
	}, c = function() {
		!r && Y(!1), n.flush();
	}, l = function(n) {
		!r && Y(!1), r = null, yo("onDragEnd", function() {
			return xo(e().onDragEnd, n, t, ir.onDragEnd);
		});
	};
	return {
		beforeCapture: i,
		beforeStart: a,
		start: o,
		update: s,
		flush: c,
		drop: l,
		abort: function() {
			r && l(q({}, bo(r.lastCritical, r.mode), {
				combine: null,
				destination: null,
				reason: "CANCEL"
			}));
		}
	};
}), Co = (function(e, t) {
	var n = So(e, t);
	return function(e) {
		return function(t) {
			return function(r) {
				if (r.type === "BEFORE_INITIAL_CAPTURE") n.beforeCapture(r.payload.draggableId, r.payload.movementMode);
				else if (r.type === "INITIAL_PUBLISH") {
					var i = r.payload.critical;
					n.beforeStart(i, r.payload.movementMode), t(r), n.start(i, r.payload.movementMode);
				} else if (r.type === "DROP_COMPLETE") {
					var a = r.payload.completed.result;
					n.flush(), t(r), n.drop(a);
				} else if (t(r), r.type === "FLUSH") n.abort();
				else {
					var o = e.getState();
					o.phase === "DRAGGING" && n.update(o.critical, o.impact);
				}
			};
		};
	};
}), wo = (function(e) {
	return function(t) {
		return function(n) {
			if (n.type !== "DROP_ANIMATION_FINISHED") t(n);
			else {
				var r = e.getState();
				r.phase !== "DROP_ANIMATING" && Y(!1), e.dispatch(Ba({ completed: r.completed }));
			}
		};
	};
}), To = (function(e) {
	var t = null, n = null;
	function r() {
		n &&= (cancelAnimationFrame(n), null), t &&= (t(), null);
	}
	return function(i) {
		return function(a) {
			if ((a.type === "FLUSH" || a.type === "DROP_COMPLETE" || a.type === "DROP_ANIMATION_FINISHED") && r(), i(a), a.type === "DROP_ANIMATE") {
				var o = {
					eventName: "scroll",
					options: {
						capture: !0,
						passive: !1,
						once: !0
					},
					fn: function() {
						e.getState().phase === "DROP_ANIMATING" && e.dispatch(Ua());
					}
				};
				n = requestAnimationFrame(function() {
					n = null, t = Kn(window, [o]);
				});
			}
		};
	};
}), Eo = (function(e) {
	return function() {
		return function(t) {
			return function(n) {
				(n.type === "DROP_COMPLETE" || n.type === "FLUSH" || n.type === "DROP_ANIMATE") && e.stopPublishing(), t(n);
			};
		};
	};
}), Do = (function(e) {
	var t = !1;
	return function() {
		return function(n) {
			return function(r) {
				if (r.type === "INITIAL_PUBLISH") t = !0, e.tryRecordFocus(r.payload.critical.draggable.id), n(r), e.tryRestoreFocusRecorded();
				else if (n(r), t) {
					if (r.type === "FLUSH") t = !1, e.tryRestoreFocusRecorded();
					else if (r.type === "DROP_COMPLETE") {
						t = !1;
						var i = r.payload.completed.result;
						i.combine && e.tryShiftRecord(i.draggableId, i.combine.draggableId), e.tryRestoreFocusRecorded();
					}
				}
			};
		};
	};
}), Oo = function(e) {
	return e.type === "DROP_COMPLETE" || e.type === "DROP_ANIMATE" || e.type === "FLUSH";
}, ko = (function(e) {
	return function(t) {
		return function(n) {
			return function(r) {
				if (Oo(r)) e.stop(), n(r);
				else if (r.type === "INITIAL_PUBLISH") {
					n(r);
					var i = t.getState();
					i.phase !== "DRAGGING" && Y(!1), e.start(i);
				} else n(r), e.scroll(t.getState());
			};
		};
	};
}), Ao = (function(e) {
	return function(t) {
		return function(n) {
			if (t(n), n.type === "PUBLISH_WHILE_DRAGGING") {
				var r = e.getState();
				r.phase === "DROP_PENDING" && (r.isWaiting || e.dispatch(Va({ reason: r.reason })));
			}
		};
	};
}), jo = dn, Mo = (function(e) {
	var t = e.dimensionMarshal, n = e.focusMarshal, r = e.styleMarshal, i = e.getResponders, a = e.announce, o = e.autoScroller;
	return cn(Sa, jo(fn(Ga(r), Eo(t), Wa(t), so, wo, To, Ao, ko(o), po, Do(n), Co(i, a))));
}), No = function() {
	return {
		additions: {},
		removals: {},
		modified: {}
	};
};
function Po(e) {
	var t = e.registry, n = e.callbacks, r = No(), i = null, a = function() {
		i ||= (n.collectionStarting(), requestAnimationFrame(function() {
			i = null;
			var e = r, a = e.additions, o = e.removals, s = e.modified, c = Object.keys(a).map(function(e) {
				return t.draggable.getById(e).getDimension(ar);
			}).sort(function(e, t) {
				return e.descriptor.index - t.descriptor.index;
			}), l = Object.keys(s).map(function(e) {
				return {
					droppableId: e,
					scroll: t.droppable.getById(e).callbacks.getScrollWhileDragging()
				};
			}), u = {
				additions: c,
				removals: Object.keys(o),
				modified: l
			};
			r = No(), n.publish(u);
		}));
	};
	return {
		add: function(e) {
			var t = e.descriptor.id;
			r.additions[t] = e, r.modified[e.descriptor.droppableId] = !0, r.removals[t] && delete r.removals[t], a();
		},
		remove: function(e) {
			var t = e.descriptor;
			r.removals[t.id] = !0, r.modified[t.droppableId] = !0, r.additions[t.id] && delete r.additions[t.id], a();
		},
		stop: function() {
			i && (cancelAnimationFrame(i), i = null, r = No());
		}
	};
}
var Fo = (function(e) {
	var t = e.scrollHeight, n = e.scrollWidth, r = e.height, i = e.width, a = sr({
		x: n,
		y: t
	}, {
		x: i,
		y: r
	});
	return {
		x: Math.max(0, a.x),
		y: Math.max(0, a.y)
	};
}), Io = (function() {
	var e = document.documentElement;
	return !e && Y(!1), e;
}), Lo = (function() {
	var e = Io();
	return Fo({
		scrollHeight: e.scrollHeight,
		scrollWidth: e.scrollWidth,
		width: e.clientWidth,
		height: e.clientHeight
	});
}), Ro = (function() {
	var e = co(), t = Lo(), n = e.y, r = e.x, i = Io(), a = i.clientWidth, o = i.clientHeight;
	return {
		frame: yn({
			top: n,
			left: r,
			right: r + a,
			bottom: n + o
		}),
		scroll: {
			initial: e,
			current: e,
			max: t,
			diff: {
				value: ar,
				displacement: ar
			}
		}
	};
}), zo = (function(e) {
	var t = e.critical, n = e.scrollOptions, r = e.registry, i = Ro(), a = i.scroll.current, o = t.droppable, s = r.droppable.getAllByType(o.type).map(function(e) {
		return e.callbacks.getDimensionAndWatchScroll(a, n);
	});
	return {
		dimensions: {
			draggables: Or(r.draggable.getAllByType(t.draggable.type).map(function(e) {
				return e.getDimension(a);
			})),
			droppables: Dr(s)
		},
		critical: t,
		viewport: i
	};
});
function Bo(e, t, n) {
	return n.descriptor.id !== t.id && n.descriptor.type === t.type && e.droppable.getById(n.descriptor.droppableId).descriptor.mode === "virtual";
}
var Vo = (function(e, t) {
	var n = null, r = Po({
		callbacks: {
			publish: t.publishWhileDragging,
			collectionStarting: t.collectionStarting
		},
		registry: e
	}), i = function(r, i) {
		!e.droppable.exists(r) && Y(!1), n && t.updateDroppableIsEnabled({
			id: r,
			isEnabled: i
		});
	}, a = function(r, i) {
		n && (!e.droppable.exists(r) && Y(!1), t.updateDroppableIsCombineEnabled({
			id: r,
			isCombineEnabled: i
		}));
	}, o = function(r, i) {
		n && (!e.droppable.exists(r) && Y(!1), t.updateDroppableScroll({
			id: r,
			newScroll: i
		}));
	}, s = function(t, r) {
		n && e.droppable.getById(t).callbacks.scroll(r);
	}, c = function() {
		if (n) {
			r.stop();
			var t = n.critical.droppable;
			e.droppable.getAllByType(t.type).forEach(function(e) {
				return e.callbacks.dragStopped();
			}), n.unsubscribe(), n = null;
		}
	}, l = function(t) {
		!n && Y(!1);
		var i = n.critical.draggable;
		t.type === "ADDITION" && Bo(e, i, t.value) && r.add(t.value), t.type === "REMOVAL" && Bo(e, i, t.value) && r.remove(t.value);
	};
	return {
		updateDroppableIsEnabled: i,
		updateDroppableIsCombineEnabled: a,
		scrollDroppable: s,
		updateDroppableScroll: o,
		startPublishing: function(t) {
			n && Y(!1);
			var r = e.draggable.getById(t.draggableId), i = e.droppable.getById(r.descriptor.droppableId), a = {
				draggable: r.descriptor,
				droppable: i.descriptor
			};
			return n = {
				critical: a,
				unsubscribe: e.subscribe(l)
			}, zo({
				critical: a,
				registry: e,
				scrollOptions: t.scrollOptions
			});
		},
		stopPublishing: c
	};
}), Ho = (function(e, t) {
	return e.phase === "IDLE" ? !0 : e.phase !== "DROP_ANIMATING" || e.completed.result.draggableId === t ? !1 : e.completed.result.reason === "DROP";
}), Uo = (function(e) {
	window.scrollBy(e.x, e.y);
}), Wo = Pn(function(e) {
	return kr(e).filter(function(e) {
		return !(!e.isEnabled || !e.frame);
	});
}), Go = function(e, t) {
	return Tr(Wo(t), function(t) {
		return !t.frame && Y(!1), Gi(t.frame.pageMarginBox)(e);
	});
}, Ko = (function(e) {
	var t = e.center, n = e.destination, r = e.droppables;
	if (n) {
		var i = r[n];
		return i.frame ? i : null;
	}
	return Go(t, r);
}), qo = {
	startFromPercentage: .25,
	maxScrollAtPercentage: .05,
	maxPixelScroll: 28,
	ease: function(e) {
		return e ** 2;
	},
	durationDampening: {
		stopDampeningAt: 1200,
		accelerateAt: 360
	}
}, Jo = (function(e, t) {
	return {
		startScrollingFrom: e[t.size] * qo.startFromPercentage,
		maxScrollValueAt: e[t.size] * qo.maxScrollAtPercentage
	};
}), Yo = (function(e) {
	var t = e.startOfRange, n = e.endOfRange, r = e.current, i = n - t;
	return i === 0 ? 0 : (r - t) / i;
}), Xo = 1, Zo = (function(e, t) {
	if (e > t.startScrollingFrom) return 0;
	if (e <= t.maxScrollValueAt) return qo.maxPixelScroll;
	if (e === t.startScrollingFrom) return Xo;
	var n = 1 - Yo({
		startOfRange: t.maxScrollValueAt,
		endOfRange: t.startScrollingFrom,
		current: e
	}), r = qo.maxPixelScroll * qo.ease(n);
	return Math.ceil(r);
}), Qo = qo.durationDampening.accelerateAt, $o = qo.durationDampening.stopDampeningAt, es = (function(e, t) {
	var n = t, r = $o, i = Date.now() - n;
	if (i >= $o) return e;
	if (i < Qo) return Xo;
	var a = Yo({
		startOfRange: Qo,
		endOfRange: r,
		current: i
	}), o = e * qo.ease(a);
	return Math.ceil(o);
}), ts = (function(e) {
	var t = e.distanceToEdge, n = e.thresholds, r = e.dragStartTime, i = e.shouldUseTimeDampening, a = Zo(t, n);
	return a === 0 ? 0 : i ? Math.max(es(a, r), Xo) : a;
}), ns = (function(e) {
	var t = e.container, n = e.distanceToEdges, r = e.dragStartTime, i = e.axis, a = e.shouldUseTimeDampening, o = Jo(t, i);
	return n[i.end] < n[i.start] ? ts({
		distanceToEdge: n[i.end],
		thresholds: o,
		dragStartTime: r,
		shouldUseTimeDampening: a
	}) : -1 * ts({
		distanceToEdge: n[i.start],
		thresholds: o,
		dragStartTime: r,
		shouldUseTimeDampening: a
	});
}), rs = (function(e) {
	var t = e.container, n = e.subject, r = e.proposedScroll, i = n.height > t.height, a = n.width > t.width;
	return !a && !i ? r : a && i ? null : {
		x: a ? 0 : r.x,
		y: i ? 0 : r.y
	};
}), is = pr(function(e) {
	return e === 0 ? 0 : e;
}), as = (function(e) {
	var t = e.dragStartTime, n = e.container, r = e.subject, i = e.center, a = e.shouldUseTimeDampening, o = {
		top: i.y - n.top,
		right: n.right - i.x,
		bottom: n.bottom - i.y,
		left: i.x - n.left
	}, s = ns({
		container: n,
		distanceToEdges: o,
		dragStartTime: t,
		axis: Ur,
		shouldUseTimeDampening: a
	}), c = is({
		x: ns({
			container: n,
			distanceToEdges: o,
			dragStartTime: t,
			axis: Wr,
			shouldUseTimeDampening: a
		}),
		y: s
	});
	if (cr(c, ar)) return null;
	var l = rs({
		container: n,
		subject: r,
		proposedScroll: c
	});
	return l ? cr(l, ar) ? null : l : null;
}), os = pr(function(e) {
	return e === 0 ? 0 : e > 0 ? 1 : -1;
}), ss = function() {
	var e = function(e, t) {
		return e < 0 ? e : e > t ? e - t : 0;
	};
	return function(t) {
		var n = t.current, r = t.max, i = or(n, t.change), a = {
			x: e(i.x, r.x),
			y: e(i.y, r.y)
		};
		return cr(a, ar) ? null : a;
	};
}(), cs = function(e) {
	var t = e.max, n = e.current, r = e.change, i = {
		x: Math.max(n.x, t.x),
		y: Math.max(n.y, t.y)
	}, a = os(r), o = ss({
		max: i,
		current: n,
		change: a
	});
	return !o || a.x !== 0 && o.x === 0 || a.y !== 0 && o.y === 0;
}, ls = function(e, t) {
	return cs({
		current: e.scroll.current,
		max: e.scroll.max,
		change: t
	});
}, us = function(e, t) {
	if (!ls(e, t)) return null;
	var n = e.scroll.max;
	return ss({
		current: e.scroll.current,
		max: n,
		change: t
	});
}, ds = function(e, t) {
	var n = e.frame;
	return n ? cs({
		current: n.scroll.current,
		max: n.scroll.max,
		change: t
	}) : !1;
}, fs = function(e, t) {
	var n = e.frame;
	return !n || !ds(e, t) ? null : ss({
		current: n.scroll.current,
		max: n.scroll.max,
		change: t
	});
}, ps = (function(e) {
	var t = e.viewport, n = e.subject, r = e.center, i = e.dragStartTime, a = e.shouldUseTimeDampening, o = as({
		dragStartTime: i,
		container: t.frame,
		subject: n,
		center: r,
		shouldUseTimeDampening: a
	});
	return o && ls(t, o) ? o : null;
}), ms = (function(e) {
	var t = e.droppable, n = e.subject, r = e.center, i = e.dragStartTime, a = e.shouldUseTimeDampening, o = t.frame;
	if (!o) return null;
	var s = as({
		dragStartTime: i,
		container: o.pageMarginBox,
		subject: n,
		center: r,
		shouldUseTimeDampening: a
	});
	return s && ds(t, s) ? s : null;
}), hs = (function(e) {
	var t = e.state, n = e.dragStartTime, r = e.shouldUseTimeDampening, i = e.scrollWindow, a = e.scrollDroppable, o = t.current.page.borderBoxCenter, s = t.dimensions.draggables[t.critical.draggable.id].page.marginBox;
	if (t.isWindowScrollAllowed) {
		var c = ps({
			dragStartTime: n,
			viewport: t.viewport,
			subject: s,
			center: o,
			shouldUseTimeDampening: r
		});
		if (c) {
			i(c);
			return;
		}
	}
	var l = Ko({
		center: o,
		destination: Vi(t.impact),
		droppables: t.dimensions.droppables
	});
	if (l) {
		var u = ms({
			dragStartTime: n,
			droppable: l,
			subject: s,
			center: o,
			shouldUseTimeDampening: r
		});
		u && a(l.descriptor.id, u);
	}
}), gs = (function(e) {
	var t = e.scrollWindow, n = e.scrollDroppable, r = Fn(t), i = Fn(n), a = null, o = function(e) {
		!a && Y(!1);
		var t = a, n = t.shouldUseTimeDampening;
		hs({
			state: e,
			scrollWindow: r,
			scrollDroppable: i,
			dragStartTime: t.dragStartTime,
			shouldUseTimeDampening: n
		});
	};
	return {
		start: function(e) {
			a && Y(!1);
			var t = Date.now(), n = !1, r = function() {
				n = !0;
			};
			hs({
				state: e,
				dragStartTime: 0,
				shouldUseTimeDampening: !1,
				scrollWindow: r,
				scrollDroppable: r
			}), a = {
				dragStartTime: t,
				shouldUseTimeDampening: n
			}, n && o(e);
		},
		stop: function() {
			a &&= (r.cancel(), i.cancel(), null);
		},
		scroll: o
	};
}), _s = (function(e) {
	var t = e.move, n = e.scrollDroppable, r = e.scrollWindow, i = function(e, n) {
		t({ client: or(e.current.client.selection, n) });
	}, a = function(e, t) {
		if (!ds(e, t)) return t;
		var r = fs(e, t);
		if (!r) return n(e.descriptor.id, t), null;
		var i = sr(t, r);
		return n(e.descriptor.id, i), sr(t, i);
	}, o = function(e, t, n) {
		if (!e || !ls(t, n)) return n;
		var i = us(t, n);
		if (!i) return r(n), null;
		var a = sr(n, i);
		return r(a), sr(n, a);
	};
	return function(e) {
		var t = e.scrollJumpRequest;
		if (t) {
			var n = Vi(e.impact);
			!n && Y(!1);
			var r = a(e.dimensions.droppables[n], t);
			if (r) {
				var s = e.viewport, c = o(e.isWindowScrollAllowed, s, r);
				c && i(e, c);
			}
		}
	};
}), vs = (function(e) {
	var t = e.scrollDroppable, n = e.scrollWindow, r = e.move, i = gs({
		scrollWindow: n,
		scrollDroppable: t
	}), a = _s({
		move: r,
		scrollWindow: n,
		scrollDroppable: t
	});
	return {
		scroll: function(e) {
			e.phase === "DRAGGING" && (e.movementMode === "FLUID" ? i.scroll(e) : e.scrollJumpRequest && a(e));
		},
		start: i.start,
		stop: i.stop
	};
}), ys = "data-rbd", bs = function() {
	var e = ys + "-drag-handle";
	return {
		base: e,
		draggableId: e + "-draggable-id",
		contextId: e + "-context-id"
	};
}(), xs = function() {
	var e = ys + "-draggable";
	return {
		base: e,
		contextId: e + "-context-id",
		id: e + "-id"
	};
}(), Ss = function() {
	var e = ys + "-droppable";
	return {
		base: e,
		contextId: e + "-context-id",
		id: e + "-id"
	};
}(), Cs = { contextId: ys + "-scroll-container-context-id" }, ws = function(e) {
	return function(t) {
		return "[" + t + "=\"" + e + "\"]";
	};
}, Ts = function(e, t) {
	return e.map(function(e) {
		var n = e.styles[t];
		return n ? e.selector + " { " + n + " }" : "";
	}).join(" ");
}, Es = "pointer-events: none;", Ds = (function(e) {
	var t = ws(e), n = function() {
		var e = "\n      cursor: -webkit-grab;\n      cursor: grab;\n    ";
		return {
			selector: t(bs.contextId),
			styles: {
				always: "\n          -webkit-touch-callout: none;\n          -webkit-tap-highlight-color: rgba(0,0,0,0);\n          touch-action: manipulation;\n        ",
				resting: e,
				dragging: Es,
				dropAnimating: e
			}
		};
	}(), r = [
		function() {
			var e = "\n      transition: " + Xa.outOfTheWay + ";\n    ";
			return {
				selector: t(xs.contextId),
				styles: {
					dragging: e,
					dropAnimating: e,
					userCancel: e
				}
			};
		}(),
		n,
		{
			selector: t(Ss.contextId),
			styles: { always: "overflow-anchor: none;" }
		},
		{
			selector: "body",
			styles: { dragging: "\n        cursor: grabbing;\n        cursor: -webkit-grabbing;\n        user-select: none;\n        -webkit-user-select: none;\n        -moz-user-select: none;\n        -ms-user-select: none;\n        overflow-anchor: none;\n      " }
		}
	];
	return {
		always: Ts(r, "always"),
		resting: Ts(r, "resting"),
		dragging: Ts(r, "dragging"),
		dropAnimating: Ts(r, "dropAnimating"),
		userCancel: Ts(r, "userCancel")
	};
}), Os = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? c : s, ks = function() {
	var e = document.querySelector("head");
	return !e && Y(!1), e;
}, As = function(e) {
	var t = document.createElement("style");
	return e && t.setAttribute("nonce", e), t.type = "text/css", t;
};
function js(e, t) {
	var n = gn(function() {
		return Ds(e);
	}, [e]), r = u(null), i = u(null), a = J(Pn(function(e) {
		var t = i.current;
		!t && Y(!1), t.textContent = e;
	}), []), o = J(function(e) {
		var t = r.current;
		!t && Y(!1), t.textContent = e;
	}, []);
	Os(function() {
		(r.current || i.current) && Y(!1);
		var s = As(t), c = As(t);
		return r.current = s, i.current = c, s.setAttribute(ys + "-always", e), c.setAttribute(ys + "-dynamic", e), ks().appendChild(s), ks().appendChild(c), o(n.always), a(n.resting), function() {
			var e = function(e) {
				var t = e.current;
				!t && Y(!1), ks().removeChild(t), e.current = null;
			};
			e(r), e(i);
		};
	}, [
		t,
		o,
		a,
		n.always,
		n.resting,
		e
	]);
	var s = J(function() {
		return a(n.dragging);
	}, [a, n.dragging]), c = J(function(e) {
		a(e === "DROP" ? n.dropAnimating : n.userCancel);
	}, [
		a,
		n.dropAnimating,
		n.userCancel
	]), l = J(function() {
		i.current && a(n.resting);
	}, [a, n.resting]);
	return gn(function() {
		return {
			dragging: s,
			dropping: c,
			resting: l
		};
	}, [
		s,
		c,
		l
	]);
}
var Ms = (function(e) {
	return e && e.ownerDocument ? e.ownerDocument.defaultView : window;
});
function Ns(e) {
	return e instanceof Ms(e).HTMLElement;
}
function Ps(e, t) {
	var n = "[" + bs.contextId + "=\"" + e + "\"]", r = Er(document.querySelectorAll(n));
	if (!r.length) return null;
	var i = Tr(r, function(e) {
		return e.getAttribute(bs.draggableId) === t;
	});
	return !i || !Ns(i) ? null : i;
}
function Fs(e) {
	var t = u({}), n = u(null), r = u(null), i = u(!1), a = J(function(e, n) {
		var r = {
			id: e,
			focus: n
		};
		return t.current[e] = r, function() {
			var n = t.current;
			n[e] !== r && delete n[e];
		};
	}, []), o = J(function(t) {
		var n = Ps(e, t);
		n && n !== document.activeElement && n.focus();
	}, [e]), s = J(function(e, t) {
		n.current === e && (n.current = t);
	}, []), c = J(function() {
		r.current || i.current && (r.current = requestAnimationFrame(function() {
			r.current = null;
			var e = n.current;
			e && o(e);
		}));
	}, [o]), l = J(function(e) {
		n.current = null;
		var t = document.activeElement;
		t && t.getAttribute(bs.draggableId) === e && (n.current = e);
	}, []);
	return Os(function() {
		return i.current = !0, function() {
			i.current = !1;
			var e = r.current;
			e && cancelAnimationFrame(e);
		};
	}, []), gn(function() {
		return {
			register: a,
			tryRecordFocus: l,
			tryRestoreFocusRecorded: c,
			tryShiftRecord: s
		};
	}, [
		a,
		l,
		c,
		s
	]);
}
function Is() {
	var e = {
		draggables: {},
		droppables: {}
	}, t = [];
	function n(e) {
		return t.push(e), function() {
			var n = t.indexOf(e);
			n !== -1 && t.splice(n, 1);
		};
	}
	function r(e) {
		t.length && t.forEach(function(t) {
			return t(e);
		});
	}
	function i(t) {
		return e.draggables[t] || null;
	}
	function a(e) {
		var t = i(e);
		return !t && Y(!1), t;
	}
	var o = {
		register: function(t) {
			e.draggables[t.descriptor.id] = t, r({
				type: "ADDITION",
				value: t
			});
		},
		update: function(t, n) {
			var r = e.draggables[n.descriptor.id];
			r && r.uniqueId === t.uniqueId && (delete e.draggables[n.descriptor.id], e.draggables[t.descriptor.id] = t);
		},
		unregister: function(t) {
			var n = t.descriptor.id, a = i(n);
			a && t.uniqueId === a.uniqueId && (delete e.draggables[n], r({
				type: "REMOVAL",
				value: t
			}));
		},
		getById: a,
		findById: i,
		exists: function(e) {
			return !!i(e);
		},
		getAllByType: function(t) {
			return Cr(e.draggables).filter(function(e) {
				return e.descriptor.type === t;
			});
		}
	};
	function s(t) {
		return e.droppables[t] || null;
	}
	function c(e) {
		var t = s(e);
		return !t && Y(!1), t;
	}
	var l = {
		register: function(t) {
			e.droppables[t.descriptor.id] = t;
		},
		unregister: function(t) {
			var n = s(t.descriptor.id);
			n && t.uniqueId === n.uniqueId && delete e.droppables[t.descriptor.id];
		},
		getById: c,
		findById: s,
		exists: function(e) {
			return !!s(e);
		},
		getAllByType: function(t) {
			return Cr(e.droppables).filter(function(e) {
				return e.descriptor.type === t;
			});
		}
	};
	function u() {
		e.draggables = {}, e.droppables = {}, t.length = 0;
	}
	return {
		draggable: o,
		droppable: l,
		subscribe: n,
		clean: u
	};
}
function Ls() {
	var e = gn(Is, []);
	return s(function() {
		return function() {
			requestAnimationFrame(e.clean);
		};
	}, [e]), e;
}
var Rs = f.createContext(null), zs = (function() {
	var e = document.body;
	return !e && Y(!1), e;
}), Bs = {
	position: "absolute",
	width: "1px",
	height: "1px",
	margin: "-1px",
	border: "0",
	padding: "0",
	overflow: "hidden",
	clip: "rect(0 0 0 0)",
	"clip-path": "inset(100%)"
}, Vs = function(e) {
	return "rbd-announcement-" + e;
};
function Hs(e) {
	var t = gn(function() {
		return Vs(e);
	}, [e]), n = u(null);
	return s(function() {
		var e = document.createElement("div");
		return n.current = e, e.id = t, e.setAttribute("aria-live", "assertive"), e.setAttribute("aria-atomic", "true"), q(e.style, Bs), zs().appendChild(e), function() {
			setTimeout(function() {
				var t = zs();
				t.contains(e) && t.removeChild(e), e === n.current && (n.current = null);
			});
		};
	}, [t]), J(function(e) {
		var t = n.current;
		t && (t.textContent = e);
	}, []);
}
var Us = 0, Ws = { separator: "::" };
function Gs(e, t) {
	return t === void 0 && (t = Ws), gn(function() {
		return "" + e + t.separator + Us++;
	}, [t.separator, e]);
}
function Ks(e) {
	var t = e.contextId, n = e.uniqueId;
	return "rbd-hidden-text-" + t + "-" + n;
}
function qs(e) {
	var t = e.contextId, n = e.text, r = Gs("hidden-text", { separator: "-" }), i = gn(function() {
		return Ks({
			contextId: t,
			uniqueId: r
		});
	}, [r, t]);
	return s(function() {
		var e = document.createElement("div");
		return e.id = i, e.textContent = n, e.style.display = "none", zs().appendChild(e), function() {
			var t = zs();
			t.contains(e) && t.removeChild(e);
		};
	}, [i, n]), i;
}
var Js = f.createContext(null);
function Ys(e) {
	var t = u(e);
	return s(function() {
		t.current = e;
	}), t;
}
function Xs() {
	var e = null;
	function t() {
		return !!e;
	}
	function n(t) {
		return t === e;
	}
	function r(t) {
		e && Y(!1);
		var n = { abandon: t };
		return e = n, n;
	}
	function i() {
		!e && Y(!1), e = null;
	}
	function a() {
		e && (e.abandon(), i());
	}
	return {
		isClaimed: t,
		isActive: n,
		claim: r,
		release: i,
		tryAbandon: a
	};
}
var Zs = 9, Qs = 13, $s = 27, ec = 32, tc = 33, nc = 34, rc = 35, ic = 36, ac = 37, oc = 38, sc = 39, cc = 40, lc = {}, uc = (lc[Qs] = !0, lc[Zs] = !0, lc), dc = (function(e) {
	uc[e.keyCode] && e.preventDefault();
}), fc = function() {
	var e = "visibilitychange";
	return typeof document > "u" ? e : Tr([
		e,
		"ms" + e,
		"webkit" + e,
		"moz" + e,
		"o" + e
	], function(e) {
		return "on" + e in document;
	}) || e;
}(), pc = 0, mc = 5;
function hc(e, t) {
	return Math.abs(t.x - e.x) >= mc || Math.abs(t.y - e.y) >= mc;
}
var gc = { type: "IDLE" };
function _c(e) {
	var t = e.cancel, n = e.completed, r = e.getPhase, i = e.setPhase;
	return [
		{
			eventName: "mousemove",
			fn: function(e) {
				var t = e.button, n = e.clientX, a = e.clientY;
				if (t === pc) {
					var o = {
						x: n,
						y: a
					}, s = r();
					s.type === "DRAGGING" ? (e.preventDefault(), s.actions.move(o)) : (s.type !== "PENDING" && Y(!1), hc(s.point, o) && (e.preventDefault(), i({
						type: "DRAGGING",
						actions: s.actions.fluidLift(o)
					})));
				}
			}
		},
		{
			eventName: "mouseup",
			fn: function(e) {
				var i = r();
				i.type === "DRAGGING" ? (e.preventDefault(), i.actions.drop({ shouldBlockNextClick: !0 }), n()) : t();
			}
		},
		{
			eventName: "mousedown",
			fn: function(e) {
				r().type === "DRAGGING" && e.preventDefault(), t();
			}
		},
		{
			eventName: "keydown",
			fn: function(e) {
				r().type === "PENDING" ? t() : e.keyCode === $s ? (e.preventDefault(), t()) : dc(e);
			}
		},
		{
			eventName: "resize",
			fn: t
		},
		{
			eventName: "scroll",
			options: {
				passive: !0,
				capture: !1
			},
			fn: function() {
				r().type === "PENDING" && t();
			}
		},
		{
			eventName: "webkitmouseforcedown",
			fn: function(e) {
				var n = r();
				n.type === "IDLE" && Y(!1), n.actions.shouldRespectForcePress() ? t() : e.preventDefault();
			}
		},
		{
			eventName: fc,
			fn: t
		}
	];
}
function vc(e) {
	var t = u(gc), n = u(Wn), r = gn(function() {
		return {
			eventName: "mousedown",
			fn: function(t) {
				if (!t.defaultPrevented && t.button === pc && !(t.ctrlKey || t.metaKey || t.shiftKey || t.altKey)) {
					var r = e.findClosestDraggableId(t);
					if (r) {
						var i = e.tryGetLock(r, o, { sourceEvent: t });
						if (i) {
							t.preventDefault();
							var a = {
								x: t.clientX,
								y: t.clientY
							};
							n.current(), l(i, a);
						}
					}
				}
			}
		};
	}, [e]), i = gn(function() {
		return {
			eventName: "webkitmouseforcewillbegin",
			fn: function(t) {
				if (!t.defaultPrevented) {
					var n = e.findClosestDraggableId(t);
					if (n) {
						var r = e.findOptionsForDraggable(n);
						r && (r.shouldRespectForcePress || e.canGetLock(n) && t.preventDefault());
					}
				}
			}
		};
	}, [e]), a = J(function() {
		n.current = Kn(window, [i, r], {
			passive: !1,
			capture: !0
		});
	}, [i, r]), o = J(function() {
		t.current.type !== "IDLE" && (t.current = gc, n.current(), a());
	}, [a]), s = J(function() {
		var e = t.current;
		o(), e.type === "DRAGGING" && e.actions.cancel({ shouldBlockNextClick: !0 }), e.type === "PENDING" && e.actions.abort();
	}, [o]), c = J(function() {
		var e = {
			capture: !0,
			passive: !1
		}, r = _c({
			cancel: s,
			completed: o,
			getPhase: function() {
				return t.current;
			},
			setPhase: function(e) {
				t.current = e;
			}
		});
		n.current = Kn(window, r, e);
	}, [s, o]), l = J(function(e, n) {
		t.current.type !== "IDLE" && Y(!1), t.current = {
			type: "PENDING",
			point: n,
			actions: e
		}, c();
	}, [c]);
	Os(function() {
		return a(), function() {
			n.current();
		};
	}, [a]);
}
var yc;
function bc() {}
var xc = (yc = {}, yc[nc] = !0, yc[tc] = !0, yc[ic] = !0, yc[rc] = !0, yc);
function Sc(e, t) {
	function n() {
		t(), e.cancel();
	}
	function r() {
		t(), e.drop();
	}
	return [
		{
			eventName: "keydown",
			fn: function(t) {
				t.keyCode === $s ? (t.preventDefault(), n()) : t.keyCode === ec ? (t.preventDefault(), r()) : t.keyCode === cc ? (t.preventDefault(), e.moveDown()) : t.keyCode === oc ? (t.preventDefault(), e.moveUp()) : t.keyCode === sc ? (t.preventDefault(), e.moveRight()) : t.keyCode === ac ? (t.preventDefault(), e.moveLeft()) : xc[t.keyCode] ? t.preventDefault() : dc(t);
			}
		},
		{
			eventName: "mousedown",
			fn: n
		},
		{
			eventName: "mouseup",
			fn: n
		},
		{
			eventName: "click",
			fn: n
		},
		{
			eventName: "touchstart",
			fn: n
		},
		{
			eventName: "resize",
			fn: n
		},
		{
			eventName: "wheel",
			fn: n,
			options: { passive: !0 }
		},
		{
			eventName: fc,
			fn: n
		}
	];
}
function Cc(e) {
	var t = u(bc), n = gn(function() {
		return {
			eventName: "keydown",
			fn: function(n) {
				if (n.defaultPrevented || n.keyCode !== ec) return;
				var i = e.findClosestDraggableId(n);
				if (!i) return;
				var a = e.tryGetLock(i, c, { sourceEvent: n });
				if (!a) return;
				n.preventDefault();
				var o = !0, s = a.snapLift();
				t.current();
				function c() {
					!o && Y(!1), o = !1, t.current(), r();
				}
				t.current = Kn(window, Sc(s, c), {
					capture: !0,
					passive: !1
				});
			}
		};
	}, [e]), r = J(function() {
		t.current = Kn(window, [n], {
			passive: !1,
			capture: !0
		});
	}, [n]);
	Os(function() {
		return r(), function() {
			t.current();
		};
	}, [r]);
}
var wc = { type: "IDLE" }, Tc = 120, Ec = .15;
function Dc(e) {
	var t = e.cancel, n = e.getPhase;
	return [
		{
			eventName: "orientationchange",
			fn: t
		},
		{
			eventName: "resize",
			fn: t
		},
		{
			eventName: "contextmenu",
			fn: function(e) {
				e.preventDefault();
			}
		},
		{
			eventName: "keydown",
			fn: function(e) {
				n().type === "DRAGGING" && e.keyCode === $s && e.preventDefault(), t();
			}
		},
		{
			eventName: fc,
			fn: t
		}
	];
}
function Oc(e) {
	var t = e.cancel, n = e.completed, r = e.getPhase;
	return [
		{
			eventName: "touchmove",
			options: { capture: !1 },
			fn: function(e) {
				var n = r();
				if (n.type !== "DRAGGING") t();
				else {
					n.hasMoved = !0;
					var i = e.touches[0], a = {
						x: i.clientX,
						y: i.clientY
					};
					e.preventDefault(), n.actions.move(a);
				}
			}
		},
		{
			eventName: "touchend",
			fn: function(e) {
				var i = r();
				i.type === "DRAGGING" ? (e.preventDefault(), i.actions.drop({ shouldBlockNextClick: !0 }), n()) : t();
			}
		},
		{
			eventName: "touchcancel",
			fn: function(e) {
				r().type === "DRAGGING" && e.preventDefault(), t();
			}
		},
		{
			eventName: "touchforcechange",
			fn: function(e) {
				var n = r();
				n.type === "IDLE" && Y(!1);
				var i = e.touches[0];
				if (i && i.force >= Ec) {
					var a = n.actions.shouldRespectForcePress();
					if (n.type === "PENDING") a && t();
					else if (a) {
						if (n.hasMoved) {
							e.preventDefault();
							return;
						}
						t();
					} else e.preventDefault();
				}
			}
		},
		{
			eventName: fc,
			fn: t
		}
	];
}
function kc(e) {
	var t = u(wc), n = u(Wn), r = J(function() {
		return t.current;
	}, []), i = J(function(e) {
		t.current = e;
	}, []), a = gn(function() {
		return {
			eventName: "touchstart",
			fn: function(t) {
				if (!t.defaultPrevented) {
					var r = e.findClosestDraggableId(t);
					if (r) {
						var i = e.tryGetLock(r, s, { sourceEvent: t });
						if (i) {
							var a = t.touches[0], o = {
								x: a.clientX,
								y: a.clientY
							};
							n.current(), f(i, o);
						}
					}
				}
			}
		};
	}, [e]), o = J(function() {
		n.current = Kn(window, [a], {
			capture: !0,
			passive: !1
		});
	}, [a]), s = J(function() {
		var e = t.current;
		e.type !== "IDLE" && (e.type === "PENDING" && clearTimeout(e.longPressTimerId), i(wc), n.current(), o());
	}, [o, i]), c = J(function() {
		var e = t.current;
		s(), e.type === "DRAGGING" && e.actions.cancel({ shouldBlockNextClick: !0 }), e.type === "PENDING" && e.actions.abort();
	}, [s]), l = J(function() {
		var e = {
			capture: !0,
			passive: !1
		}, t = {
			cancel: c,
			completed: s,
			getPhase: r
		}, i = Kn(window, Oc(t), e), a = Kn(window, Dc(t), e);
		n.current = function() {
			i(), a();
		};
	}, [
		c,
		r,
		s
	]), d = J(function() {
		var e = r();
		e.type !== "PENDING" && Y(!1), i({
			type: "DRAGGING",
			actions: e.actions.fluidLift(e.point),
			hasMoved: !1
		});
	}, [r, i]), f = J(function(e, t) {
		r().type !== "IDLE" && Y(!1), i({
			type: "PENDING",
			point: t,
			actions: e,
			longPressTimerId: setTimeout(d, Tc)
		}), l();
	}, [
		l,
		r,
		i,
		d
	]);
	Os(function() {
		return o(), function() {
			n.current();
			var e = r();
			e.type === "PENDING" && (clearTimeout(e.longPressTimerId), i(wc));
		};
	}, [
		r,
		o,
		i
	]), Os(function() {
		return Kn(window, [{
			eventName: "touchmove",
			fn: function() {},
			options: {
				capture: !1,
				passive: !1
			}
		}]);
	}, []);
}
var Ac = {
	input: !0,
	button: !0,
	textarea: !0,
	select: !0,
	option: !0,
	optgroup: !0,
	video: !0,
	audio: !0
};
function jc(e, t) {
	if (t == null) return !1;
	if (Ac[t.tagName.toLowerCase()]) return !0;
	var n = t.getAttribute("contenteditable");
	return n === "true" || n === "" || t !== e && jc(e, t.parentElement);
}
function Mc(e, t) {
	var n = t.target;
	return Ns(n) ? jc(e, n) : !1;
}
var Nc = (function(e) {
	return yn(e.getBoundingClientRect()).center;
});
function Pc(e) {
	return e instanceof Ms(e).Element;
}
var Fc = function() {
	var e = "matches";
	return typeof document > "u" ? e : Tr([
		e,
		"msMatchesSelector",
		"webkitMatchesSelector"
	], function(e) {
		return e in Element.prototype;
	}) || e;
}();
function Ic(e, t) {
	return e == null ? null : e[Fc](t) ? e : Ic(e.parentElement, t);
}
function Lc(e, t) {
	return e.closest ? e.closest(t) : Ic(e, t);
}
function Rc(e) {
	return "[" + bs.contextId + "=\"" + e + "\"]";
}
function zc(e, t) {
	var n = t.target;
	if (!Pc(n)) return null;
	var r = Lc(n, Rc(e));
	return !r || !Ns(r) ? null : r;
}
function Bc(e, t) {
	var n = zc(e, t);
	return n ? n.getAttribute(bs.draggableId) : null;
}
function Vc(e, t) {
	var n = "[" + xs.contextId + "=\"" + e + "\"]", r = Tr(Er(document.querySelectorAll(n)), function(e) {
		return e.getAttribute(xs.id) === t;
	});
	return !r || !Ns(r) ? null : r;
}
function Hc(e) {
	e.preventDefault();
}
function Uc(e) {
	var t = e.expected, n = e.phase, r = e.isLockActive;
	return e.shouldWarn, !(!r() || t !== n);
}
function Wc(e) {
	var t = e.lockAPI, n = e.store, r = e.registry, i = e.draggableId;
	if (t.isClaimed()) return !1;
	var a = r.draggable.findById(i);
	return !(!a || !a.options.isEnabled || !Ho(n.getState(), i));
}
function Gc(e) {
	var t = e.lockAPI, n = e.contextId, r = e.store, i = e.registry, a = e.draggableId, o = e.forceSensorStop, s = e.sourceEvent;
	if (!Wc({
		lockAPI: t,
		store: r,
		registry: i,
		draggableId: a
	})) return null;
	var c = i.draggable.getById(a), l = Vc(n, c.descriptor.id);
	if (!l || s && !c.options.canDragInteractiveElements && Mc(l, s)) return null;
	var u = t.claim(o || Wn), d = "PRE_DRAG";
	function f() {
		return c.options.shouldRespectForcePress;
	}
	function p() {
		return t.isActive(u);
	}
	function m(e, t) {
		Uc({
			expected: e,
			phase: d,
			isLockActive: p,
			shouldWarn: !0
		}) && r.dispatch(t());
	}
	var h = m.bind(null, "DRAGGING");
	function g(e) {
		function n() {
			t.release(), d = "COMPLETED";
		}
		d !== "PRE_DRAG" && (n(), d !== "PRE_DRAG" && Y(!1)), r.dispatch(wa(e.liftActionArgs)), d = "DRAGGING";
		function i(t, i) {
			if (i === void 0 && (i = { shouldBlockNextClick: !1 }), e.cleanup(), i.shouldBlockNextClick) {
				var a = Kn(window, [{
					eventName: "click",
					fn: Hc,
					options: {
						once: !0,
						passive: !1,
						capture: !0
					}
				}]);
				setTimeout(a);
			}
			n(), r.dispatch(Va({ reason: t }));
		}
		return q({
			isActive: function() {
				return Uc({
					expected: "DRAGGING",
					phase: d,
					isLockActive: p,
					shouldWarn: !1
				});
			},
			shouldRespectForcePress: f,
			drop: function(e) {
				return i("DROP", e);
			},
			cancel: function(e) {
				return i("CANCEL", e);
			}
		}, e.actions);
	}
	function _(e) {
		var t = Fn(function(e) {
			h(function() {
				return ja({ client: e });
			});
		}), n = g({
			liftActionArgs: {
				id: a,
				clientSelection: e,
				movementMode: "FLUID"
			},
			cleanup: function() {
				return t.cancel();
			},
			actions: { move: t }
		});
		return q({}, n, { move: t });
	}
	function v() {
		return g({
			liftActionArgs: {
				id: a,
				clientSelection: Nc(l),
				movementMode: "SNAP"
			},
			cleanup: Wn,
			actions: {
				moveUp: function() {
					return h(Pa);
				},
				moveRight: function() {
					return h(Ia);
				},
				moveDown: function() {
					return h(Fa);
				},
				moveLeft: function() {
					return h(La);
				}
			}
		});
	}
	function y() {
		Uc({
			expected: "PRE_DRAG",
			phase: d,
			isLockActive: p,
			shouldWarn: !0
		}) && t.release();
	}
	return {
		isActive: function() {
			return Uc({
				expected: "PRE_DRAG",
				phase: d,
				isLockActive: p,
				shouldWarn: !1
			});
		},
		shouldRespectForcePress: f,
		fluidLift: _,
		snapLift: v,
		abort: y
	};
}
var Kc = [
	vc,
	Cc,
	kc
];
function qc(e) {
	var t = e.contextId, n = e.store, r = e.registry, i = e.customSensors, a = e.enableDefaultSensors, o = [].concat(a ? Kc : [], i || []), s = d(function() {
		return Xs();
	})[0], c = J(function(e, t) {
		e.isDragging && !t.isDragging && s.tryAbandon();
	}, [s]);
	Os(function() {
		var e = n.getState();
		return n.subscribe(function() {
			var t = n.getState();
			c(e, t), e = t;
		});
	}, [
		s,
		n,
		c
	]), Os(function() {
		return s.tryAbandon;
	}, [s.tryAbandon]);
	for (var l = J(function(e) {
		return Wc({
			lockAPI: s,
			registry: r,
			store: n,
			draggableId: e
		});
	}, [
		s,
		r,
		n
	]), u = J(function(e, i, a) {
		return Gc({
			lockAPI: s,
			registry: r,
			contextId: t,
			store: n,
			draggableId: e,
			forceSensorStop: i,
			sourceEvent: a && a.sourceEvent ? a.sourceEvent : null
		});
	}, [
		t,
		s,
		r,
		n
	]), f = J(function(e) {
		return Bc(t, e);
	}, [t]), p = J(function(e) {
		var t = r.draggable.findById(e);
		return t ? t.options : null;
	}, [r.draggable]), m = J(function() {
		s.isClaimed() && (s.tryAbandon(), n.getState().phase !== "IDLE" && n.dispatch(Ra()));
	}, [s, n]), h = J(s.isClaimed, [s]), g = gn(function() {
		return {
			canGetLock: l,
			tryGetLock: u,
			findClosestDraggableId: f,
			findOptionsForDraggable: p,
			tryReleaseLock: m,
			isLockClaimed: h
		};
	}, [
		l,
		u,
		f,
		p,
		m,
		h
	]), _ = 0; _ < o.length; _++) o[_](g);
}
var Jc = function(e) {
	return {
		onBeforeCapture: e.onBeforeCapture,
		onBeforeDragStart: e.onBeforeDragStart,
		onDragStart: e.onDragStart,
		onDragEnd: e.onDragEnd,
		onDragUpdate: e.onDragUpdate
	};
};
function Yc(e) {
	return !e.current && Y(!1), e.current;
}
function Xc(e) {
	var t = e.contextId, n = e.setCallbacks, r = e.sensors, i = e.nonce, a = e.dragHandleUsageInstructions, o = u(null), c = Ys(e), l = J(function() {
		return Jc(c.current);
	}, [c]), d = Hs(t), p = qs({
		contextId: t,
		text: a
	}), m = js(t, i), h = J(function(e) {
		Yc(o).dispatch(e);
	}, []), g = gn(function() {
		return un({
			publishWhileDragging: Ea,
			updateDroppableScroll: Oa,
			updateDroppableIsEnabled: ka,
			updateDroppableIsCombineEnabled: Aa,
			collectionStarting: Da
		}, h);
	}, [h]), _ = Ls(), v = gn(function() {
		return Vo(_, g);
	}, [_, g]), y = gn(function() {
		return vs(q({
			scrollWindow: Uo,
			scrollDroppable: v.scrollDroppable
		}, un({ move: ja }, h)));
	}, [v.scrollDroppable, h]), b = Fs(t), x = gn(function() {
		return Mo({
			announce: d,
			autoScroller: y,
			dimensionMarshal: v,
			focusMarshal: b,
			getResponders: l,
			styleMarshal: m
		});
	}, [
		d,
		y,
		v,
		b,
		l,
		m
	]);
	o.current = x;
	var S = J(function() {
		var e = Yc(o);
		e.getState().phase !== "IDLE" && e.dispatch(Ra());
	}, []), C = J(function() {
		var e = Yc(o).getState();
		return e.isDragging || e.phase === "DROP_ANIMATING";
	}, []);
	n(gn(function() {
		return {
			isDragging: C,
			tryAbort: S
		};
	}, [C, S]));
	var w = J(function(e) {
		return Ho(Yc(o).getState(), e);
	}, []), T = J(function() {
		return Wi(Yc(o).getState());
	}, []), E = gn(function() {
		return {
			marshal: v,
			focus: b,
			contextId: t,
			canLift: w,
			isMovementAllowed: T,
			dragHandleUsageInstructionsId: p,
			registry: _
		};
	}, [
		t,
		v,
		p,
		b,
		w,
		T,
		_
	]);
	return qc({
		contextId: t,
		store: x,
		registry: _,
		customSensors: r,
		enableDefaultSensors: e.enableDefaultSensors !== !1
	}), s(function() {
		return S;
	}, [S]), f.createElement(Js.Provider, { value: E }, f.createElement(je, {
		context: Rs,
		store: x
	}, e.children));
}
var Zc = 0;
function Qc() {
	return gn(function() {
		return "" + Zc++;
	}, []);
}
function $c(e) {
	var t = Qc(), n = e.dragHandleUsageInstructions || ir.dragHandleUsageInstructions;
	return f.createElement(Xn, null, function(r) {
		return f.createElement(Xc, {
			nonce: e.nonce,
			contextId: t,
			setCallbacks: r,
			dragHandleUsageInstructions: n,
			enableDefaultSensors: e.enableDefaultSensors,
			sensors: e.sensors,
			onBeforeCapture: e.onBeforeCapture,
			onBeforeDragStart: e.onBeforeDragStart,
			onDragStart: e.onDragStart,
			onDragUpdate: e.onDragUpdate,
			onDragEnd: e.onDragEnd
		}, e.children);
	});
}
var el = function(e) {
	return function(t) {
		return e === t;
	};
}, tl = el("scroll"), nl = el("auto"), rl = function(e, t) {
	return t(e.overflowX) || t(e.overflowY);
}, il = function(e) {
	var t = window.getComputedStyle(e), n = {
		overflowX: t.overflowX,
		overflowY: t.overflowY
	};
	return rl(n, tl) || rl(n, nl);
}, al = function() {
	return !1;
}, ol = function e(t) {
	return t == null ? null : t === document.body ? al() ? t : null : t === document.documentElement ? null : il(t) ? t : e(t.parentElement);
}, sl = (function(e) {
	return {
		x: e.scrollLeft,
		y: e.scrollTop
	};
}), cl = function e(t) {
	return t ? window.getComputedStyle(t).position === "fixed" || e(t.parentElement) : !1;
}, ll = (function(e) {
	return {
		closestScrollable: ol(e),
		isFixedOnPage: cl(e)
	};
}), ul = (function(e) {
	var t = e.descriptor, n = e.isEnabled, r = e.isCombineEnabled, i = e.isFixedOnPage, a = e.direction, o = e.client, s = e.page, c = e.closest, l = function() {
		if (!c) return null;
		var e = c.scrollSize, t = c.client, n = Fo({
			scrollHeight: e.scrollHeight,
			scrollWidth: e.scrollWidth,
			height: t.paddingBox.height,
			width: t.paddingBox.width
		});
		return {
			pageMarginBox: c.page.marginBox,
			frameClient: t,
			scrollSize: e,
			shouldClipSubject: c.shouldClipSubject,
			scroll: {
				initial: c.scroll,
				current: c.scroll,
				max: n,
				diff: {
					value: ar,
					displacement: ar
				}
			}
		};
	}(), u = a === "vertical" ? Ur : Wr;
	return {
		descriptor: t,
		isCombineEnabled: r,
		isFixedOnPage: i,
		axis: u,
		isEnabled: n,
		client: o,
		page: s,
		frame: l,
		subject: xr({
			page: s,
			withPlaceholder: null,
			axis: u,
			frame: l
		})
	};
}), dl = function(e, t) {
	var n = An(e);
	if (!t || e !== t) return n;
	var r = n.paddingBox.top - t.scrollTop, i = n.paddingBox.left - t.scrollLeft, a = r + t.scrollHeight;
	return wn({
		borderBox: bn({
			top: r,
			right: i + t.scrollWidth,
			bottom: a,
			left: i
		}, n.border),
		margin: n.margin,
		border: n.border,
		padding: n.padding
	});
}, fl = (function(e) {
	var t = e.ref, n = e.descriptor, r = e.env, i = e.windowScroll, a = e.direction, o = e.isDropDisabled, s = e.isCombineEnabled, c = e.shouldClipSubject, l = r.closestScrollable, u = dl(t, l), d = On(u, i), f = function() {
		if (!l) return null;
		var e = An(l), t = {
			scrollHeight: l.scrollHeight,
			scrollWidth: l.scrollWidth
		};
		return {
			client: e,
			page: On(e, i),
			scroll: sl(l),
			scrollSize: t,
			shouldClipSubject: c
		};
	}();
	return ul({
		descriptor: n,
		isEnabled: !o,
		isCombineEnabled: s,
		isFixedOnPage: r.isFixedOnPage,
		direction: a,
		client: u,
		page: d,
		closest: f
	});
}), pl = { passive: !1 }, ml = { passive: !0 }, hl = (function(e) {
	return e.shouldPublishImmediately ? pl : ml;
});
function gl(e) {
	var t = o(e);
	return !t && Y(!1), t;
}
var _l = function(e) {
	return e && e.env.closestScrollable || null;
};
function vl(e) {
	var t = u(null), n = gl(Js), r = Gs("droppable"), i = n.registry, a = n.marshal, o = Ys(e), s = gn(function() {
		return {
			id: e.droppableId,
			type: e.type,
			mode: e.mode
		};
	}, [
		e.droppableId,
		e.mode,
		e.type
	]), c = u(s), l = gn(function() {
		return Pn(function(e, n) {
			!t.current && Y(!1);
			var r = {
				x: e,
				y: n
			};
			a.updateDroppableScroll(s.id, r);
		});
	}, [s.id, a]), d = J(function() {
		var e = t.current;
		return !e || !e.env.closestScrollable ? ar : sl(e.env.closestScrollable);
	}, []), f = J(function() {
		var e = d();
		l(e.x, e.y);
	}, [d, l]), p = gn(function() {
		return Fn(f);
	}, [f]), m = J(function() {
		var e = t.current, n = _l(e);
		!(e && n) && Y(!1), e.scrollOptions.shouldPublishImmediately ? f() : p();
	}, [p, f]), h = J(function(e, r) {
		t.current && Y(!1);
		var i = o.current, a = i.getDroppableRef();
		!a && Y(!1);
		var c = ll(a), l = {
			ref: a,
			descriptor: s,
			env: c,
			scrollOptions: r
		};
		t.current = l;
		var u = fl({
			ref: a,
			descriptor: s,
			env: c,
			windowScroll: e,
			direction: i.direction,
			isDropDisabled: i.isDropDisabled,
			isCombineEnabled: i.isCombineEnabled,
			shouldClipSubject: !i.ignoreContainerClipping
		}), d = c.closestScrollable;
		return d && (d.setAttribute(Cs.contextId, n.contextId), d.addEventListener("scroll", m, hl(l.scrollOptions))), u;
	}, [
		n.contextId,
		s,
		m,
		o
	]), g = J(function() {
		var e = t.current, n = _l(e);
		return !(e && n) && Y(!1), sl(n);
	}, []), _ = J(function() {
		var e = t.current;
		!e && Y(!1);
		var n = _l(e);
		t.current = null, n && (p.cancel(), n.removeAttribute(Cs.contextId), n.removeEventListener("scroll", m, hl(e.scrollOptions)));
	}, [m, p]), v = J(function(e) {
		var n = t.current;
		!n && Y(!1);
		var r = _l(n);
		!r && Y(!1), r.scrollTop += e.y, r.scrollLeft += e.x;
	}, []), y = gn(function() {
		return {
			getDimensionAndWatchScroll: h,
			getScrollWhileDragging: g,
			dragStopped: _,
			scroll: v
		};
	}, [
		_,
		h,
		g,
		v
	]), b = gn(function() {
		return {
			uniqueId: r,
			descriptor: s,
			callbacks: y
		};
	}, [
		y,
		s,
		r
	]);
	Os(function() {
		return c.current = b.descriptor, i.droppable.register(b), function() {
			t.current && _(), i.droppable.unregister(b);
		};
	}, [
		y,
		s,
		_,
		b,
		a,
		i.droppable
	]), Os(function() {
		t.current && a.updateDroppableIsEnabled(c.current.id, !e.isDropDisabled);
	}, [e.isDropDisabled, a]), Os(function() {
		t.current && a.updateDroppableIsCombineEnabled(c.current.id, e.isCombineEnabled);
	}, [e.isCombineEnabled, a]);
}
function yl() {}
var bl = {
	width: 0,
	height: 0,
	margin: _r
}, xl = function(e) {
	var t = e.isAnimatingOpenOnMount, n = e.placeholder, r = e.animate;
	return t || r === "close" ? bl : {
		height: n.client.borderBox.height,
		width: n.client.borderBox.width,
		margin: n.client.margin
	};
}, Sl = function(e) {
	var t = e.isAnimatingOpenOnMount, n = e.placeholder, r = e.animate, i = xl({
		isAnimatingOpenOnMount: t,
		placeholder: n,
		animate: r
	});
	return {
		display: n.display,
		boxSizing: "border-box",
		width: i.width,
		height: i.height,
		marginTop: i.margin.top,
		marginRight: i.margin.right,
		marginBottom: i.margin.bottom,
		marginLeft: i.margin.left,
		flexShrink: "0",
		flexGrow: "0",
		pointerEvents: "none",
		transition: r === "none" ? null : Xa.placeholder
	};
};
function Cl(e) {
	var t = u(null), n = J(function() {
		t.current &&= (clearTimeout(t.current), null);
	}, []), r = e.animate, i = e.onTransitionEnd, a = e.onClose, o = e.contextId, c = d(e.animate === "open"), l = c[0], p = c[1];
	s(function() {
		return l ? r === "open" ? t.current ? yl : (t.current = setTimeout(function() {
			t.current = null, p(!1);
		}), n) : (n(), p(!1), yl) : yl;
	}, [
		r,
		l,
		n
	]);
	var m = J(function(e) {
		e.propertyName === "height" && (i(), r === "close" && a());
	}, [
		r,
		a,
		i
	]), h = Sl({
		isAnimatingOpenOnMount: l,
		animate: e.animate,
		placeholder: e.placeholder
	});
	return f.createElement(e.placeholder.tagName, {
		style: h,
		"data-rbd-placeholder-context-id": o,
		onTransitionEnd: m,
		ref: e.innerRef
	});
}
var wl = f.memo(Cl), Tl = f.createContext(null), El = function(e) {
	Yt(t, e);
	function t() {
		var t, n = [...arguments];
		return t = e.call.apply(e, [this].concat(n)) || this, t.state = {
			isVisible: !!t.props.on,
			data: t.props.on,
			animate: t.props.shouldAnimate && t.props.on ? "open" : "none"
		}, t.onClose = function() {
			t.state.animate === "close" && t.setState({ isVisible: !1 });
		}, t;
	}
	t.getDerivedStateFromProps = function(e, t) {
		return e.shouldAnimate ? e.on ? {
			isVisible: !0,
			data: e.on,
			animate: "open"
		} : t.isVisible ? {
			isVisible: !0,
			data: t.data,
			animate: "close"
		} : {
			isVisible: !1,
			animate: "close",
			data: null
		} : {
			isVisible: !!e.on,
			data: e.on,
			animate: "none"
		};
	};
	var n = t.prototype;
	return n.render = function() {
		if (!this.state.isVisible) return null;
		var e = {
			onClose: this.onClose,
			data: this.state.data,
			animate: this.state.animate
		};
		return this.props.children(e);
	}, t;
}(f.PureComponent), Dl = {
	dragging: 5e3,
	dropAnimating: 4500
}, Ol = function(e, t) {
	return t ? Xa.drop(t.duration) : e ? Xa.snap : Xa.fluid;
}, kl = function(e, t) {
	return e ? t ? qa.opacity.drop : qa.opacity.combining : null;
}, Al = function(e) {
	return e.forceShouldAnimate == null ? e.mode === "SNAP" : e.forceShouldAnimate;
};
function jl(e) {
	var t = e.dimension.client, n = e.offset, r = e.combineWith, i = e.dropping, a = !!r, o = Al(e), s = !!i, c = s ? Qa.drop(n, a) : Qa.moveTo(n);
	return {
		position: "fixed",
		top: t.marginBox.top,
		left: t.marginBox.left,
		boxSizing: "border-box",
		width: t.borderBox.width,
		height: t.borderBox.height,
		transition: Ol(o, i),
		transform: c,
		opacity: kl(a, s),
		zIndex: s ? Dl.dropAnimating : Dl.dragging,
		pointerEvents: "none"
	};
}
function Ml(e) {
	return {
		transform: Qa.moveTo(e.offset),
		transition: e.shouldAnimateDisplacement ? null : "none"
	};
}
function Nl(e) {
	return e.type === "DRAGGING" ? jl(e) : Ml(e);
}
function Pl(e, t, n) {
	n === void 0 && (n = ar);
	var r = window.getComputedStyle(t), i = kn(t.getBoundingClientRect(), r), a = On(i, n);
	return {
		descriptor: e,
		placeholder: {
			client: i,
			tagName: t.tagName.toLowerCase(),
			display: r.display
		},
		displaceBy: {
			x: i.marginBox.width,
			y: i.marginBox.height
		},
		client: i,
		page: a
	};
}
function Fl(e) {
	var t = Gs("draggable"), n = e.descriptor, r = e.registry, i = e.getDraggableRef, a = e.canDragInteractiveElements, o = e.shouldRespectForcePress, s = e.isEnabled, c = gn(function() {
		return {
			canDragInteractiveElements: a,
			shouldRespectForcePress: o,
			isEnabled: s
		};
	}, [
		a,
		s,
		o
	]), l = J(function(e) {
		var t = i();
		return !t && Y(!1), Pl(n, t, e);
	}, [n, i]), d = gn(function() {
		return {
			uniqueId: t,
			descriptor: n,
			options: c,
			getDimension: l
		};
	}, [
		n,
		l,
		c,
		t
	]), f = u(d), p = u(!0);
	Os(function() {
		return r.draggable.register(f.current), function() {
			return r.draggable.unregister(f.current);
		};
	}, [r.draggable]), Os(function() {
		if (p.current) p.current = !1;
		else {
			var e = f.current;
			f.current = d, r.draggable.update(d, e);
		}
	}, [d, r.draggable]);
}
function Il(e) {
	e.preventDefault();
}
function Ll(e) {
	var t = u(null), n = J(function(e) {
		t.current = e;
	}, []), r = J(function() {
		return t.current;
	}, []), i = gl(Js), a = i.contextId, o = i.dragHandleUsageInstructionsId, s = i.registry, c = gl(Tl), l = c.type, d = c.droppableId, f = gn(function() {
		return {
			id: e.draggableId,
			index: e.index,
			type: l,
			droppableId: d
		};
	}, [
		e.draggableId,
		e.index,
		l,
		d
	]), p = e.children, m = e.draggableId, h = e.isEnabled, g = e.shouldRespectForcePress, _ = e.canDragInteractiveElements, v = e.isClone, y = e.mapped, b = e.dropAnimationFinished;
	v || Fl(gn(function() {
		return {
			descriptor: f,
			registry: s,
			getDraggableRef: r,
			canDragInteractiveElements: _,
			shouldRespectForcePress: g,
			isEnabled: h
		};
	}, [
		f,
		s,
		r,
		_,
		g,
		h
	]));
	var x = gn(function() {
		return h ? {
			tabIndex: 0,
			role: "button",
			"aria-describedby": o,
			"data-rbd-drag-handle-draggable-id": m,
			"data-rbd-drag-handle-context-id": a,
			draggable: !1,
			onDragStart: Il
		} : null;
	}, [
		a,
		o,
		m,
		h
	]), S = J(function(e) {
		y.type === "DRAGGING" && y.dropping && e.propertyName === "transform" && b();
	}, [b, y]), C = gn(function() {
		return {
			innerRef: n,
			draggableProps: {
				"data-rbd-draggable-context-id": a,
				"data-rbd-draggable-id": m,
				style: Nl(y),
				onTransitionEnd: y.type === "DRAGGING" && y.dropping ? S : null
			},
			dragHandleProps: x
		};
	}, [
		a,
		x,
		m,
		y,
		S,
		n
	]), w = gn(function() {
		return {
			draggableId: f.id,
			type: f.type,
			source: {
				index: f.index,
				droppableId: f.droppableId
			}
		};
	}, [
		f.droppableId,
		f.id,
		f.index,
		f.type
	]);
	return p(C, y.snapshot, w);
}
var Rl = (function(e, t) {
	return e === t;
}), zl = (function(e) {
	var t = e.combine, n = e.destination;
	return n ? n.droppableId : t ? t.droppableId : null;
}), Bl = function(e) {
	return e.combine ? e.combine.draggableId : null;
}, Vl = function(e) {
	return e.at && e.at.type === "COMBINE" ? e.at.combine.draggableId : null;
};
function Hl() {
	var e = Pn(function(e, t) {
		return {
			x: e,
			y: t
		};
	}), t = Pn(function(e, t, n, r, i) {
		return {
			isDragging: !0,
			isClone: t,
			isDropAnimating: !!i,
			dropAnimation: i,
			mode: e,
			draggingOver: n,
			combineWith: r,
			combineTargetFor: null
		};
	}), n = Pn(function(e, n, r, i, a, o, s) {
		return { mapped: {
			type: "DRAGGING",
			dropping: null,
			draggingOver: a,
			combineWith: o,
			mode: n,
			offset: e,
			dimension: r,
			forceShouldAnimate: s,
			snapshot: t(n, i, a, o, null)
		} };
	});
	return function(r, i) {
		if (r.isDragging) {
			if (r.critical.draggable.id !== i.draggableId) return null;
			var a = r.current.client.offset, o = r.dimensions.draggables[i.draggableId], s = Vi(r.impact), c = Vl(r.impact), l = r.forceShouldAnimate;
			return n(e(a.x, a.y), r.movementMode, o, i.isClone, s, c, l);
		}
		if (r.phase === "DROP_ANIMATING") {
			var u = r.completed;
			if (u.result.draggableId !== i.draggableId) return null;
			var d = i.isClone, f = r.dimensions.draggables[i.draggableId], p = u.result, m = p.mode, h = zl(p), g = Bl(p), _ = {
				duration: r.dropDuration,
				curve: Ka.drop,
				moveTo: r.newHomeClientOffset,
				opacity: g ? qa.opacity.drop : null,
				scale: g ? qa.scale.drop : null
			};
			return { mapped: {
				type: "DRAGGING",
				offset: r.newHomeClientOffset,
				dimension: f,
				dropping: _,
				draggingOver: h,
				combineWith: g,
				mode: m,
				forceShouldAnimate: null,
				snapshot: t(m, d, h, g, _)
			} };
		}
		return null;
	};
}
function Ul(e) {
	return {
		isDragging: !1,
		isDropAnimating: !1,
		isClone: !1,
		dropAnimation: null,
		mode: null,
		draggingOver: null,
		combineTargetFor: e,
		combineWith: null
	};
}
var Wl = { mapped: {
	type: "SECONDARY",
	offset: ar,
	combineTargetFor: null,
	shouldAnimateDisplacement: !0,
	snapshot: Ul(null)
} };
function Gl() {
	var e = Pn(function(e, t) {
		return {
			x: e,
			y: t
		};
	}), t = Pn(Ul), n = Pn(function(e, n, r) {
		return n === void 0 && (n = null), { mapped: {
			type: "SECONDARY",
			offset: e,
			combineTargetFor: n,
			shouldAnimateDisplacement: r,
			snapshot: t(n)
		} };
	}), r = function(e) {
		return e ? n(ar, e, !0) : null;
	}, i = function(t, i, a, o) {
		var s = a.displaced.visible[t], c = !!(o.inVirtualList && o.effected[t]), l = Nr(a), u = l && l.draggableId === t ? i : null;
		if (!s) {
			if (!c) return r(u);
			if (a.displaced.invisible[t]) return null;
			var d = lr(o.displacedBy.point);
			return n(e(d.x, d.y), u, !0);
		}
		if (c) return r(u);
		var f = a.displacedBy.point;
		return n(e(f.x, f.y), u, s.shouldAnimate);
	};
	return function(e, t) {
		if (e.isDragging) return e.critical.draggable.id === t.draggableId ? null : i(t.draggableId, e.critical.draggable.id, e.impact, e.afterCritical);
		if (e.phase === "DROP_ANIMATING") {
			var n = e.completed;
			return n.result.draggableId === t.draggableId ? null : i(t.draggableId, n.result.draggableId, n.impact, n.afterCritical);
		}
		return null;
	};
}
var Kl = Me(function() {
	var e = Hl(), t = Gl();
	return function(n, r) {
		return e(n, r) || t(n, r) || Wl;
	};
}, { dropAnimationFinished: Ua }, null, {
	context: Rs,
	pure: !0,
	areStatePropsEqual: Rl
})(Ll);
function ql(e) {
	return gl(Tl).isUsingCloneFor === e.draggableId && !e.isClone ? null : f.createElement(Kl, e);
}
function Jl(e) {
	var t = typeof e.isDragDisabled != "boolean" || !e.isDragDisabled, n = !!e.disableInteractiveElementBlocking, r = !!e.shouldRespectForcePress;
	return f.createElement(ql, q({}, e, {
		isClone: !1,
		isEnabled: t,
		canDragInteractiveElements: n,
		shouldRespectForcePress: r
	}));
}
function Yl(e) {
	var t = o(Js);
	!t && Y(!1);
	var n = t.contextId, r = t.isMovementAllowed, i = u(null), a = u(null), s = e.children, c = e.droppableId, l = e.type, d = e.mode, p = e.direction, m = e.ignoreContainerClipping, h = e.isDropDisabled, g = e.isCombineEnabled, _ = e.snapshot, v = e.useClone, y = e.updateViewportMaxScroll, b = e.getContainerForClone, x = J(function() {
		return i.current;
	}, []), S = J(function(e) {
		i.current = e;
	}, []);
	J(function() {
		return a.current;
	}, []);
	var C = J(function(e) {
		a.current = e;
	}, []), w = J(function() {
		r() && y({ maxScroll: Lo() });
	}, [r, y]);
	vl({
		droppableId: c,
		type: l,
		mode: d,
		direction: p,
		isDropDisabled: h,
		isCombineEnabled: g,
		ignoreContainerClipping: m,
		getDroppableRef: x
	});
	var T = f.createElement(El, {
		on: e.placeholder,
		shouldAnimate: e.shouldAnimatePlaceholder
	}, function(e) {
		var t = e.onClose, r = e.data, i = e.animate;
		return f.createElement(wl, {
			placeholder: r,
			onClose: t,
			innerRef: C,
			animate: i,
			contextId: n,
			onTransitionEnd: w
		});
	}), E = gn(function() {
		return {
			innerRef: S,
			placeholder: T,
			droppableProps: {
				"data-rbd-droppable-id": c,
				"data-rbd-droppable-context-id": n
			}
		};
	}, [
		n,
		c,
		T,
		S
	]), D = v ? v.dragging.draggableId : null, O = gn(function() {
		return {
			droppableId: c,
			type: l,
			isUsingCloneFor: D
		};
	}, [
		c,
		D,
		l
	]);
	function k() {
		if (!v) return null;
		var e = v.dragging, t = v.render, n = f.createElement(ql, {
			draggableId: e.draggableId,
			index: e.source.index,
			isClone: !0,
			isEnabled: !0,
			shouldRespectForcePress: !1,
			canDragInteractiveElements: !0
		}, function(n, r) {
			return t(n, r, e);
		});
		return Fe.createPortal(n, b());
	}
	return f.createElement(Tl.Provider, { value: O }, s(E, _), k());
}
var Xl = function(e, t) {
	return e === t.droppable.type;
}, Zl = function(e, t) {
	return t.draggables[e.draggable.id];
}, Ql = function() {
	var e = {
		placeholder: null,
		shouldAnimatePlaceholder: !0,
		snapshot: {
			isDraggingOver: !1,
			draggingOverWith: null,
			draggingFromThisWith: null,
			isUsingPlaceholder: !1
		},
		useClone: null
	}, t = q({}, e, { shouldAnimatePlaceholder: !1 }), n = Pn(function(e) {
		return {
			draggableId: e.id,
			type: e.type,
			source: {
				index: e.index,
				droppableId: e.droppableId
			}
		};
	}), r = Pn(function(r, i, a, o, s, c) {
		var l = s.descriptor.id;
		if (s.descriptor.droppableId === r) {
			var u = c ? {
				render: c,
				dragging: n(s.descriptor)
			} : null, d = {
				isDraggingOver: a,
				draggingOverWith: a ? l : null,
				draggingFromThisWith: l,
				isUsingPlaceholder: !0
			};
			return {
				placeholder: s.placeholder,
				shouldAnimatePlaceholder: !1,
				snapshot: d,
				useClone: u
			};
		}
		if (!i) return t;
		if (!o) return e;
		var f = {
			isDraggingOver: a,
			draggingOverWith: l,
			draggingFromThisWith: null,
			isUsingPlaceholder: !0
		};
		return {
			placeholder: s.placeholder,
			shouldAnimatePlaceholder: !0,
			snapshot: f,
			useClone: null
		};
	});
	return function(n, i) {
		var a = i.droppableId, o = i.type, s = !i.isDropDisabled, c = i.renderClone;
		if (n.isDragging) {
			var l = n.critical;
			if (!Xl(o, l)) return t;
			var u = Zl(l, n.dimensions), d = Vi(n.impact) === a;
			return r(a, s, d, d, u, c);
		}
		if (n.phase === "DROP_ANIMATING") {
			var f = n.completed;
			if (!Xl(o, f.critical)) return t;
			var p = Zl(f.critical, n.dimensions);
			return r(a, s, zl(f.result) === a, Vi(f.impact) === a, p, c);
		}
		if (n.phase === "IDLE" && n.completed && !n.shouldFlush) {
			var m = n.completed;
			if (!Xl(o, m.critical)) return t;
			var h = Vi(m.impact) === a, g = !!(m.impact.at && m.impact.at.type === "COMBINE"), _ = m.critical.droppable.id === a;
			return h ? g ? e : t : _ ? e : t;
		}
		return t;
	};
}, $l = { updateViewportMaxScroll: Na };
function eu() {
	return !document.body && Y(!1), document.body;
}
var tu = {
	mode: "standard",
	type: "DEFAULT",
	direction: "vertical",
	isDropDisabled: !1,
	isCombineEnabled: !1,
	ignoreContainerClipping: !1,
	renderClone: null,
	getContainerForClone: eu
}, nu = Me(Ql, $l, null, {
	context: Rs,
	pure: !0,
	areStatePropsEqual: Rl
})(Yl);
nu.defaultProps = tu;
// node_modules/@craftercms/studio-ui/hooks/useActiveSiteId.js
function ru() {
	return Pe((e) => e.sites.active);
}
// crafterwf-widget-bundle/utils/sandboxItemStateUtils.ts
function iu(e) {
	switch (!0) {
		case e.deleted: return "deleted";
		case e.systemProcessing: return "systemProcessing";
		case e.locked: return "locked";
		case e.disabled: return "disabled";
		case e.submittedToLive: return "submittedToLive";
		case e.submittedToStaging: return "submittedToStaging";
		case e.submitted: return "submitted";
		case e.scheduled: return "scheduled";
		case e.new: return "new";
		case e.modified: return "modified";
		case e.publishing: return "publishing";
		case e.staged: return "staged";
		case e.live: return "live";
		default: return null;
	}
}
function au(e) {
	return e ? !!(e.deleted || e.disabled || e.systemProcessing || e.locked || e.submittedToLive || e.submittedToStaging || e.submitted || e.scheduled || e.new || e.modified || e.publishing) : !1;
}
// crafterwf-widget-bundle/utils/sandboxItemStateLabel.ts
var ou = U({
	new: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.new",
		defaultMessage: "New"
	},
	modified: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.modified",
		defaultMessage: "Modified"
	},
	deleted: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.deleted",
		defaultMessage: "Deleted"
	},
	locked: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.locked",
		defaultMessage: "Locked"
	},
	systemProcessing: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.systemProcessing",
		defaultMessage: "System Processing"
	},
	submitted: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.submitted",
		defaultMessage: "Submitted"
	},
	scheduled: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.scheduled",
		defaultMessage: "Scheduled"
	},
	publishing: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.publishing",
		defaultMessage: "Publishing"
	},
	submittedToStaging: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.submittedToStaging",
		defaultMessage: "Submitted to staging"
	},
	submittedToLive: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.submittedToLive",
		defaultMessage: "Submitted to live"
	},
	disabled: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.disabled",
		defaultMessage: "Disabled"
	},
	live: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.live",
		defaultMessage: "Live"
	},
	staged: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.staged",
		defaultMessage: "Staged"
	},
	unpublished: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.unpublished",
		defaultMessage: "Unpublished"
	},
	notInWorkflow: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.notInWorkflow",
		defaultMessage: "Not in workflow"
	},
	lockedBy: {
		id: "org.rd.plugin.crafterwf.sandboxItemStateLabel.lockedBy",
		defaultMessage: "Locked by {username}"
	}
}), su = {
	new: ou.new,
	modified: ou.modified,
	deleted: ou.deleted,
	locked: ou.locked,
	systemProcessing: ou.systemProcessing,
	submitted: ou.submitted,
	scheduled: ou.scheduled,
	publishing: ou.publishing,
	submittedToStaging: ou.submittedToStaging,
	submittedToLive: ou.submittedToLive,
	disabled: ou.disabled
};
function cu(e, t) {
	if (!e?.stateMap) return "";
	if (!au(e.stateMap)) return e.stateMap.live ? t(ou.live) : e.stateMap.staged ? t(ou.staged) : t(ou.unpublished);
	let n = iu(e.stateMap);
	return n ? n === "locked" && e.lockOwner?.username ? t(ou.lockedBy, { username: e.lockOwner.username }) : t(su[n] ?? ou.notInWorkflow) : t(ou.notInWorkflow);
}
// crafterwf-widget-bundle/components/AttachedSandboxItemDisplay.tsx
var lu = {
	display: "flex",
	alignItems: "center",
	gap: .75,
	minWidth: 0
}, uu = {
	display: "inline-flex",
	alignItems: "center",
	flexShrink: 0,
	"& .MuiSvgIcon-root": { fontSize: "1.1rem" }
}, du = ({ item: e, label: t, onClick: n }) => {
	let r = au(e.stateMap) || e.systemType === "folder", { formatMessage: i } = W(), a = cu(e, i);
	return /* @__PURE__ */ K(T, {
		sx: {
			minWidth: 0,
			py: .25
		},
		children: [/* @__PURE__ */ K(T, {
			sx: lu,
			children: [/* @__PURE__ */ G(T, {
				sx: uu,
				children: /* @__PURE__ */ G(Je, {
					item: e,
					fontSize: "small"
				})
			}), /* @__PURE__ */ G(H, {
				variant: "body2",
				noWrap: !0,
				onClick: n,
				sx: (e) => ({
					minWidth: 0,
					flex: 1,
					cursor: n ? "pointer" : "default",
					color: n ? e.palette.mode === "dark" ? e.palette.primary.light : e.palette.primary.main : "text.primary",
					"&:hover": n ? { textDecoration: "underline" } : void 0
				}),
				children: t
			})]
		}), a ? /* @__PURE__ */ K(T, {
			sx: {
				...lu,
				pl: .25,
				mt: .25
			},
			children: [/* @__PURE__ */ G(T, {
				sx: uu,
				children: G(r ? Ye : Xe, {
					item: e,
					fontSize: "small",
					displayTooltip: !1
				})
			}), /* @__PURE__ */ G(H, {
				variant: "body2",
				color: "text.secondary",
				noWrap: !0,
				sx: {
					minWidth: 0,
					flex: 1
				},
				children: a
			})]
		}) : null]
	});
};
// node_modules/@craftercms/studio-ui/hooks/useEnv.js
function fu() {
	return Pe((e) => e.env);
}
// crafterwf-widget-bundle/utils/attachmentUtils.ts
var pu = U({ attachment: {
	id: "org.rd.plugin.crafterwf.attachmentUtils.attachment",
	defaultMessage: "Attachment"
} });
function mu(e) {
	if (typeof e == "string") return mu({ path: e });
	let t = [
		e.label,
		e.internalName,
		e.name,
		e["internal-name"]
	];
	for (let e of t) if (typeof e == "string") {
		let t = e.trim();
		if (t && t !== "undefined" && t !== "null") return t;
	}
	let n = e.path ?? e.uri ?? e.url;
	if (typeof n == "string" && n.trim()) {
		let e = n.split("/").filter(Boolean);
		return e[e.length - 1] || n;
	}
	return "Attachment";
}
function hu(e) {
	return !!e?.startsWith("/static-assets/");
}
function gu(e) {
	if (!e || !e.trim()) return !1;
	let t = e.trim();
	return t !== "undefined" && t !== "null";
}
function _u(e) {
	if (!gu(e)) return !1;
	let t = e.trim();
	return t.startsWith("/site/") || t.startsWith("/static-assets/");
}
function vu(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	return e.forEach((e) => {
		if (!gu(e)) return;
		let r = e.trim();
		t.has(r) || (t.add(r), n.push(r));
	}), n;
}
function yu(e) {
	if (!e) return null;
	if (e.startsWith("/static-assets/")) return e;
	let t = e;
	try {
		e.includes("%") && (t = decodeURIComponent(e));
	} catch {
		t = e;
	}
	let n = t.indexOf("contentId=");
	if (n < 0) {
		let t = e.indexOf("contentId%3D");
		if (t < 0) return null;
		let n = e.substring(t + 12), r = n.indexOf("%26");
		r >= 0 && (n = n.substring(0, r));
		try {
			n = decodeURIComponent(n);
		} catch {}
		return n && n !== "undefined" ? n : null;
	}
	let r = t.substring(n + 10), i = r.indexOf("&");
	i >= 0 && (r = r.substring(0, i));
	try {
		r = decodeURIComponent(r);
	} catch {}
	return r && r !== "undefined" ? r : null;
}
function bu(e) {
	let t = yu(e.url || "");
	return t && hu(t) || t && gu(t) ? t : e.url || "#";
}
function xu(e, t) {
	let n = e.name?.trim();
	if (n && n !== "undefined" && n !== "null") return n;
	let r = yu(e.url || "");
	if (r) {
		let e = r.split("/").filter(Boolean);
		return e[e.length - 1] || r;
	}
	return e.url || t(pu.attachment);
}
// node_modules/@craftercms/studio-ui/state/actions/dialogs.js
var Su = /*#__PURE__*/ nt("SHOW_HISTORY_DIALOG"), Cu = /*#__PURE__*/ nt("SHOW_PUBLISH_DIALOG"), wu = /*#__PURE__*/ nt("CLOSE_PUBLISH_DIALOG"), Tu = /*#__PURE__*/ nt("SHOW_DEPENDENCIES_DIALOG"), Eu = /*#__PURE__*/ nt("SHOW_REJECT_DIALOG"), Du = /*#__PURE__*/ nt("CLOSE_REJECT_DIALOG"), Ou = /*#__PURE__*/ nt("SHOW_EDIT_DIALOG"), ku = /*#__PURE__*/ nt("SHOW_PREVIEW_DIALOG"), Au = /*#__PURE__*/ nt("UPDATE_PREVIEW_DIALOG"), ju = /*#__PURE__*/ nt("FETCH_GUEST_MODEL");
(/* @__PURE__ */ nt("CONTENT_TYPE_DROP_TARGETS_RESPONSE")).type;
var Mu = /*#__PURE__*/ nt("EDIT_MODE_CHANGED"), Nu = U({
	loadContentFailed: {
		id: "org.rd.plugin.crafterwf.studioItemPreview.loadContentFailed",
		defaultMessage: "// Error loading content: {message}"
	},
	unknownError: {
		id: "org.rd.plugin.crafterwf.studioItemPreview.unknownError",
		defaultMessage: "Unknown error"
	}
});
function Pu(e) {
	if (e.type) return e.type;
	let t = e.mimeType || "";
	if (t.includes("audio/")) return "Audio";
	if (t.startsWith("image/")) return "Image";
	if (t.startsWith("video/")) return "Video";
	if (t === "application/pdf") return "Pdf";
	switch (e.systemType) {
		case "page": return "Page";
		case "component":
		case "taxonomy": return "Component";
		case "renderingTemplate": return "Template";
		case "script": return "Groovy";
		default: return "File";
	}
}
function Fu(e) {
	if (e.systemType === "renderingTemplate") return "ftl";
	if (e.systemType === "script") return "groovy";
	switch (e.mimeType) {
		case "text/x-freemarker": return "ftl";
		case "text/x-groovy": return "groovy";
		case "application/javascript": return "javascript";
		case "text/css": return "css";
		default: return "txt";
	}
}
function Iu(e, t) {
	let { dispatch: n } = t, r = e.path;
	r && (n(Mu({ editMode: !1 })), n(ju({ path: r })));
}
function Lu(e, t) {
	let { dispatch: n, site: r, authoringBase: i, guestBase: a, formatMessage: o } = t, s = e.path, c = e.label || e.name || s, l = Pu(e);
	switch (e.mimeType?.includes("audio/") && (l = "Audio"), l) {
		case "Image":
			n(ku({
				type: "image",
				title: c,
				url: s
			}));
			break;
		case "Page":
			n(ku({
				type: "page",
				title: c,
				url: `${a}${rt(s)}?crafterCMSGuestDisabled=true`
			}));
			break;
		case "Component":
		case "Taxonomy":
			n(Ou({
				site: r,
				path: s,
				authoringBase: i,
				readonly: !0
			}));
			break;
		case "Video":
			n(ku({
				type: "video",
				title: c,
				url: s
			}));
			break;
		case "Audio":
			n(ku({
				type: "audio",
				title: c,
				url: s,
				mimeType: e.mimeType
			}));
			break;
		case "Pdf":
			n(ku({
				type: "pdf",
				title: c,
				url: s
			}));
			break;
		default: {
			let t = "txt";
			t = l === "Template" ? "ftl" : l === "Groovy" ? "groovy" : l === "JavaScript" ? "javascript" : l === "CSS" ? "css" : Fu(e), n(ku({
				type: "editor",
				title: c,
				url: s,
				path: s,
				mode: t
			})), Ve(r, s).subscribe({
				next: (e) => {
					n(Au({ content: e }));
				},
				error: (e) => {
					console.error("Failed to fetch content for preview:", e), n(Au({ content: o(Nu.loadContentFailed, { message: e?.message || o(Nu.unknownError) }) }));
				}
			});
			break;
		}
	}
}
// crafterwf-widget-bundle/hooks/useStudioItemPreview.ts
function Ru() {
	let e = Ne(), t = ru(), { authoringBase: n, guestBase: r } = fu(), { formatMessage: i } = W();
	return {
		previewItem: a((a) => {
			a?.path && t && Lu(a, {
				dispatch: e,
				site: t,
				authoringBase: n,
				guestBase: r,
				formatMessage: i
			});
		}, [
			n,
			e,
			i,
			r,
			t
		]),
		previewPath: a((a, o) => {
			gu(a) && t && Ue(t, a, { castAsDetailedItem: !0 }).subscribe({
				next(a) {
					Lu(a, {
						dispatch: e,
						site: t,
						authoringBase: n,
						guestBase: r,
						formatMessage: i
					});
				},
				error() {
					Lu({
						path: a,
						label: o || a
					}, {
						dispatch: e,
						site: t,
						authoringBase: n,
						guestBase: r,
						formatMessage: i
					});
				}
			});
		}, [
			n,
			e,
			i,
			r,
			t
		]),
		inspectPath: a((a, o) => {
			gu(a) && t && Ue(t, a, { castAsDetailedItem: !0 }).subscribe({
				next(a) {
					Iu(a, {
						dispatch: e,
						site: t,
						authoringBase: n,
						guestBase: r,
						formatMessage: i
					});
				},
				error() {
					Iu({
						path: a,
						label: o || a
					}, {
						dispatch: e,
						site: t,
						authoringBase: n,
						guestBase: r,
						formatMessage: i
					});
				}
			});
		}, [
			n,
			e,
			i,
			r,
			t
		]),
		inspectItem: a((a) => {
			a?.path && t && Iu(a, {
				dispatch: e,
				site: t,
				authoringBase: n,
				guestBase: r,
				formatMessage: i
			});
		}, [
			n,
			e,
			i,
			r,
			t
		])
	};
}
// node_modules/@craftercms/studio-ui/state/actions/misc.js
var zu = /*#__PURE__*/ nt("BATCH_ACTIONS"), Bu = /*#__PURE__*/ nt("FETCH_ITEM_VERSIONS"), Vu = U({ untitled: {
	id: "org.rd.plugin.crafterwf.studioItemActions.untitled",
	defaultMessage: "Untitled"
} });
function Hu(e, t) {
	t?.path && e(zu([Bu({
		item: t,
		rootPath: it(t.path)
	}), Su({})]));
}
function Uu(e, t) {
	t?.path && e(Tu({
		item: t,
		rootPath: it(t.path)
	}));
}
function Wu(e, t) {
	let n = e.internalName?.trim();
	if (n) return n;
	let r = e.label?.trim();
	if (r) return r;
	if (e.path) {
		let t = e.path.split("/").filter(Boolean);
		return t[t.length - 1] || e.path;
	}
	return t(Vu.untitled);
}
// crafterwf-widget-bundle/components/AttachedContentItemRow.tsx
var Gu = {
	display: "inline-flex",
	alignItems: "center",
	flexShrink: 0,
	"& .MuiSvgIcon-root": { fontSize: "1.1rem" }
}, Ku = U({
	selectItem: {
		id: "org.rd.plugin.crafterwf.attachedContentItemRow.selectItem",
		defaultMessage: "Select {itemName}"
	},
	preview: {
		id: "org.rd.plugin.crafterwf.attachedContentItemRow.preview",
		defaultMessage: "Preview"
	},
	previewItem: {
		id: "org.rd.plugin.crafterwf.attachedContentItemRow.previewItem",
		defaultMessage: "Preview item"
	},
	history: {
		id: "org.rd.plugin.crafterwf.attachedContentItemRow.history",
		defaultMessage: "History"
	},
	viewItemHistory: {
		id: "org.rd.plugin.crafterwf.attachedContentItemRow.viewItemHistory",
		defaultMessage: "View item history"
	},
	dependencies: {
		id: "org.rd.plugin.crafterwf.attachedContentItemRow.dependencies",
		defaultMessage: "Dependencies"
	},
	viewItemDependencies: {
		id: "org.rd.plugin.crafterwf.attachedContentItemRow.viewItemDependencies",
		defaultMessage: "View item dependencies"
	},
	remove: {
		id: "org.rd.plugin.crafterwf.attachedContentItemRow.remove",
		defaultMessage: "Remove"
	},
	removeItem: {
		id: "org.rd.plugin.crafterwf.attachedContentItemRow.removeItem",
		defaultMessage: "Remove item"
	}
}), qu = ({ item: e, onRemove: t, showPath: n = !0, showSelectionCheckbox: r = !1, selectionChecked: i = !0, onSelectionChange: a }) => {
	let o = Ne(), { previewItem: s } = Ru(), { formatMessage: c } = W(), l = Wu(e, c), u = cu(e, c), d = au(e.stateMap) || e.systemType === "folder";
	return /* @__PURE__ */ K(T, {
		sx: {
			display: "flex",
			alignItems: "flex-start",
			gap: 1,
			py: .75,
			px: 1,
			minWidth: 0
		},
		children: [
			r ? /* @__PURE__ */ G(A, {
				size: "small",
				checked: i,
				onChange: (e, t) => a?.(t),
				inputProps: { "aria-label": c(Ku.selectItem, { itemName: l }) },
				sx: {
					p: .25,
					flexShrink: 0
				}
			}) : null,
			/* @__PURE__ */ G(T, {
				sx: Gu,
				children: /* @__PURE__ */ G(Je, {
					item: e,
					fontSize: "small"
				})
			}),
			/* @__PURE__ */ K(B, {
				spacing: .25,
				sx: {
					flex: 1,
					minWidth: 0
				},
				children: [
					/* @__PURE__ */ G(H, {
						variant: "body2",
						fontWeight: 600,
						noWrap: !0,
						title: l,
						children: l
					}),
					u ? /* @__PURE__ */ K(T, {
						sx: {
							display: "flex",
							alignItems: "center",
							gap: .75,
							minWidth: 0
						},
						children: [/* @__PURE__ */ G(T, {
							sx: Gu,
							children: G(d ? Ye : Xe, {
								item: e,
								fontSize: "small",
								displayTooltip: !1
							})
						}), /* @__PURE__ */ G(H, {
							variant: "caption",
							color: "text.secondary",
							noWrap: !0,
							title: u,
							children: u
						})]
					}) : null,
					n && e.path ? /* @__PURE__ */ G(H, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							wordBreak: "break-all",
							overflowWrap: "anywhere"
						},
						title: e.path,
						children: e.path
					}) : null
				]
			}),
			/* @__PURE__ */ K(B, {
				direction: "row",
				spacing: .25,
				sx: {
					flexShrink: 0,
					alignItems: "center"
				},
				children: [
					/* @__PURE__ */ G(Oe, {
						title: c(Ku.preview),
						children: /* @__PURE__ */ G(R, {
							size: "small",
							"aria-label": c(Ku.previewItem),
							onClick: () => s(e),
							children: /* @__PURE__ */ G(tt, { fontSize: "small" })
						})
					}),
					/* @__PURE__ */ G(Oe, {
						title: c(Ku.history),
						children: /* @__PURE__ */ G(R, {
							size: "small",
							"aria-label": c(Ku.viewItemHistory),
							onClick: () => Hu(o, e),
							children: /* @__PURE__ */ G(et, { fontSize: "small" })
						})
					}),
					/* @__PURE__ */ G(Oe, {
						title: c(Ku.dependencies),
						children: /* @__PURE__ */ G(R, {
							size: "small",
							"aria-label": c(Ku.viewItemDependencies),
							onClick: () => Uu(o, e),
							children: /* @__PURE__ */ G(Qe, { fontSize: "small" })
						})
					}),
					t ? /* @__PURE__ */ G(Oe, {
						title: c(Ku.remove),
						children: /* @__PURE__ */ G(R, {
							size: "small",
							"aria-label": c(Ku.removeItem),
							onClick: t,
							children: /* @__PURE__ */ G($e, { fontSize: "small" })
						})
					}) : null
				]
			})
		]
	});
};
// crafterwf-widget-bundle/utils/mentionUtils.ts
function Ju(e, t) {
	let n = e.slice(0, t), r = /(?:^|[\s([{])@([\w.\-]*)$/.exec(n);
	return r ? r[1] : null;
}
function Yu(e, t, n) {
	if (!e) return [];
	let r = e.slice(0, n), i = r.lastIndexOf("@");
	if (!(i >= 0 && /^@[\w.\-]*$/.test(r.slice(i)) && Ju(e, n) != null)) return Zu(e, t);
	let a = e.slice(0, i), o = r.slice(i), s = e.slice(n), c = a ? Zu(a, t) : [];
	return o && c.push({
		type: "pendingMention",
		value: o
	}), s && c.push(...Zu(s, t)), c.length ? c : [{
		type: "text",
		value: e
	}];
}
function Xu(e, t) {
	if (!e?.trim() || !t.length) return [];
	let n = /* @__PURE__ */ new Set();
	return t.forEach((t) => {
		let r = t.username.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		RegExp(`(?<![\\w.@])@${r}(?![\\w.\\-])`, "i").test(e) && n.add(t.id);
	}), Array.from(n);
}
function Zu(e, t) {
	if (!e) return [];
	if (!t.length) return [{
		type: "text",
		value: e
	}];
	let n = new Map(t.map((e) => [e.username.toLowerCase(), e])), r = t.map((e) => e.username.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).sort((e, t) => t.length - e.length), i = RegExp(`(?<![\\w.@])@(${r.join("|")})(?![\\w.\\-])`, "gi"), a = [], o = 0, s;
	for (; (s = i.exec(e)) !== null;) {
		s.index > o && a.push({
			type: "text",
			value: e.slice(o, s.index)
		});
		let t = s[1];
		a.push({
			type: "mention",
			username: t,
			user: n.get(t.toLowerCase())
		}), o = s.index + s[0].length;
	}
	return o < e.length && a.push({
		type: "text",
		value: e.slice(o)
	}), a.length ? a : [{
		type: "text",
		value: e
	}];
}
// crafterwf-widget-bundle/utils/userAvatarUtils.ts
function Qu(e) {
	return e ? typeof e == "string" ? e.split(" ").map((e) => e.charAt(0)).join("").toUpperCase() : `${e.firstName?.charAt(0) || ""}${e.lastName?.charAt(0) || ""}`.toUpperCase() : "";
}
function $u(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
	let n = "#";
	for (let e = 0; e < 3; e++) {
		let r = t >> e * 8 & 255;
		n += `00${r.toString(16)}`.slice(-2);
	}
	return n;
}
function ed(e) {
	let t = e.replace("#", "");
	if (t.length !== 6) return "#ffffff";
	let n = parseInt(t.slice(0, 2), 16), r = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
	return (.299 * n + .587 * r + .114 * i) / 255 > .55 ? "#000000" : "#ffffff";
}
// crafterwf-widget-bundle/components/users/studioUserDisplay.tsx
function td(e) {
	return e.firstName?.trim() && e.lastName?.trim() ? Qu({
		firstName: e.firstName,
		lastName: e.lastName
	}) : Qu(e.username);
}
function nd({ user: e, size: t = 24 }) {
	let n = $u(e.username);
	return /* @__PURE__ */ G(C, {
		sx: {
			width: t,
			height: t,
			fontSize: Math.max(10, Math.round(t * .42)),
			bgcolor: n,
			color: ed(n)
		},
		children: td(e)
	});
}
function rd(e) {
	let t = [e.firstName, e.lastName].filter(Boolean).join(" ").trim();
	return t ? `${t} (${e.username})` : e.username;
}
function id(e) {
	return [e.firstName, e.lastName].filter(Boolean).join(" ").trim() || e.username;
}
function ad({ user: e, label: t, size: n = 24, typographyVariant: r = "body2", fontWeight: i }) {
	let a = t ?? rd(e);
	return /* @__PURE__ */ K(B, {
		direction: "row",
		spacing: .75,
		alignItems: "center",
		sx: { minWidth: 0 },
		children: [/* @__PURE__ */ G(nd, {
			user: e,
			size: n
		}), /* @__PURE__ */ G(H, {
			variant: r,
			fontWeight: i,
			noWrap: !0,
			sx: { minWidth: 0 },
			children: a
		})]
	});
}
function od({ username: e, label: t, size: n = 22 }) {
	return /* @__PURE__ */ G(ad, {
		user: { username: e },
		label: t ?? e,
		size: n,
		typographyVariant: "caption"
	});
}
// crafterwf-widget-bundle/components/comments/MentionHighlight.tsx
var sd = U({ noRolesOnSite: {
	id: "org.rd.plugin.crafterwf.mentionHighlight.noRolesOnSite",
	defaultMessage: "No roles on this site"
} });
function cd({ user: e, roles: t, loading: n }) {
	let { formatMessage: r } = W(), i = id(e);
	return /* @__PURE__ */ K(B, {
		spacing: .75,
		sx: {
			py: .25,
			minWidth: 180,
			maxWidth: 280
		},
		children: [
			/* @__PURE__ */ G(ad, {
				user: e,
				label: i,
				size: 36,
				typographyVariant: "body2",
				fontWeight: 600
			}),
			/* @__PURE__ */ K(H, {
				variant: "caption",
				color: "text.secondary",
				children: ["@", e.username]
			}),
			n ? /* @__PURE__ */ G(M, {
				size: 14,
				sx: { alignSelf: "flex-start" }
			}) : t?.length ? /* @__PURE__ */ G(H, {
				variant: "caption",
				sx: { lineHeight: 1.4 },
				children: t.join(", ")
			}) : /* @__PURE__ */ G(H, {
				variant: "caption",
				color: "text.secondary",
				children: r(sd.noRolesOnSite)
			})
		]
	});
}
function ld({ username: e, user: t, siteId: n }) {
	let [r, i] = d(null), [o, c] = d(!1), l = u(null);
	s(() => () => {
		l.current?.unsubscribe();
	}, []);
	let f = a(() => {
		n && t && r === null && !o && (c(!0), l.current?.unsubscribe(), l.current = ot(t.username, n).subscribe({
			next(e) {
				i(e ?? []), c(!1);
			},
			error() {
				i([]), c(!1);
			}
		}));
	}, [
		o,
		r,
		n,
		t
	]);
	if (!t) return /* @__PURE__ */ K(Ze, { children: ["@", e] });
	let p = id(t);
	return /* @__PURE__ */ G(Oe, {
		arrow: !0,
		placement: "top",
		onOpen: f,
		title: /* @__PURE__ */ G(cd, {
			user: t,
			roles: r,
			loading: o
		}),
		componentsProps: { tooltip: { sx: {
			bgcolor: "background.paper",
			color: "text.primary",
			boxShadow: 3,
			border: 1,
			borderColor: "divider",
			p: 1,
			maxWidth: 300
		} } },
		children: /* @__PURE__ */ G(T, {
			component: "span",
			sx: {
				fontWeight: 700,
				color: "primary.main",
				cursor: "default"
			},
			children: p
		})
	});
}
// crafterwf-widget-bundle/components/comments/CommentBodyWithMentions.tsx
function ud({ body: t, mentionUsers: n, siteId: r }) {
	let i = l(() => Zu(t, n), [t, n]);
	return /* @__PURE__ */ G(H, {
		variant: "body2",
		component: "div",
		sx: {
			whiteSpace: "pre-wrap",
			wordBreak: "break-word"
		},
		children: i.map((t, n) => t.type === "text" ? /* @__PURE__ */ G(e.Fragment, { children: t.value }, n) : t.type === "mention" ? /* @__PURE__ */ G(ld, {
			username: t.username,
			user: t.user,
			siteId: r
		}, `${t.username}-${n}`) : /* @__PURE__ */ G(e.Fragment, { children: t.value }, n))
	});
}
// crafterwf-widget-bundle/components/comments/CommentMentionInput.tsx
var dd = "0.875rem", fd = 1.43, pd = "8.5px 36px 8.5px 14px", md = U({
	placeholder: {
		id: "org.rd.plugin.crafterwf.commentMentionInput.placeholder",
		defaultMessage: "Add a comment… Use @ to mention someone"
	},
	loadingUsers: {
		id: "org.rd.plugin.crafterwf.commentMentionInput.loadingUsers",
		defaultMessage: "Loading users…"
	},
	noUsersAvailable: {
		id: "org.rd.plugin.crafterwf.commentMentionInput.noUsersAvailable",
		defaultMessage: "No users available"
	},
	noMatchingUsers: {
		id: "org.rd.plugin.crafterwf.commentMentionInput.noMatchingUsers",
		defaultMessage: "No matching users"
	},
	sendComment: {
		id: "org.rd.plugin.crafterwf.commentMentionInput.sendComment",
		defaultMessage: "Send comment"
	}
}), hd = (e) => `crafterwf-mention-option-${e}`;
function gd(t, n) {
	return t.type === "mention" ? /* @__PURE__ */ G(T, {
		component: "span",
		sx: { color: "primary.main" },
		children: `@${t.username}`
	}, n) : t.type === "pendingMention" ? /* @__PURE__ */ G(T, {
		component: "span",
		sx: {
			color: "primary.main",
			bgcolor: "action.selected",
			borderRadius: .5
		},
		children: t.value
	}, n) : /* @__PURE__ */ G(e.Fragment, { children: t.value }, n);
}
var _d = ({ value: e, onChange: t, onSubmit: n, mentionUsers: r, mentionUsersLoading: i = !1, placeholder: o, minRows: c = 2, maxRows: f = 6 }) => {
	let { formatMessage: p } = W(), [m, h] = d(!1), [g, _] = d(""), [v, y] = d(0), [b, x] = d(!1), [S, C] = d(0), w = u(null), E = u(null), D = u(null), O = u(null), k = c * fd * 16 + 17, A = f * fd * 16 + 17, j = l(() => {
		let e = g.toLowerCase();
		return r.filter((t) => !e || t.username.toLowerCase().includes(e) || t.label.toLowerCase().includes(e)).slice(0, 8);
	}, [g, r]), M = j[S] ?? j[0];
	s(() => {
		C(0);
	}, [j]), s(() => {
		m && O.current?.scrollIntoView({ block: "nearest" });
	}, [S, m]);
	let N = l(() => Yu(e, r, v), [
		v,
		r,
		e
	]), P = a((e, t) => {
		y(t);
		let n = Ju(e, t);
		n == null ? (h(!1), _("")) : (_(n), h(!0));
	}, []), F = (n) => {
		let r = e, i = v, a = r.slice(0, i), o = r.slice(i), s = a.lastIndexOf("@");
		if (s < 0) return;
		let c = a.slice(s);
		if (!/^@[\w.\-]*$/.test(c)) return;
		let l = a.slice(0, s), u = `@${n} `;
		t(`${l}${u}${o}`), h(!1), _("");
		let d = l.length + u.length;
		window.requestAnimationFrame(() => {
			let e = w.current;
			e && (e.focus(), e.setSelectionRange(d, d), y(d));
		});
	};
	return /* @__PURE__ */ K(T, {
		ref: D,
		sx: {
			position: "relative",
			pt: .5
		},
		children: [
			/* @__PURE__ */ K(T, {
				sx: {
					position: "relative",
					border: 1,
					borderColor: b ? "primary.main" : "divider",
					borderRadius: 1,
					bgcolor: "background.paper",
					transition: (e) => e.transitions.create(["border-color"], { duration: e.transitions.duration.shortest })
				},
				children: [/* @__PURE__ */ G(T, {
					ref: E,
					"aria-hidden": !0,
					sx: {
						position: "absolute",
						inset: 0,
						px: "14px",
						py: "8.5px",
						pr: "36px",
						overflow: "hidden",
						pointerEvents: "none",
						whiteSpace: "pre-wrap",
						wordBreak: "break-word",
						fontSize: dd,
						lineHeight: fd,
						fontFamily: "inherit",
						color: "text.primary",
						minHeight: k,
						maxHeight: A
					},
					children: e ? N.map((e, t) => gd(e, t)) : /* @__PURE__ */ G(T, {
						component: "span",
						sx: { color: "text.disabled" },
						children: o ?? p(md.placeholder)
					})
				}), /* @__PURE__ */ G(T, {
					component: "textarea",
					ref: w,
					value: e,
					rows: c,
					placeholder: "",
					"aria-activedescendant": m && M ? hd(M.id) : void 0,
					onFocus: () => x(!0),
					onBlur: () => x(!1),
					onChange: (e) => {
						let n = e.target.value;
						t(n), P(n, e.target.selectionStart ?? n.length);
					},
					onClick: () => {
						let t = w.current;
						t && P(e, t.selectionStart ?? 0);
					},
					onKeyUp: () => {
						let t = w.current;
						t && P(e, t.selectionStart ?? 0);
					},
					onScroll: () => {
						let e = w.current, t = E.current;
						e && t && (t.scrollTop = e.scrollTop);
					},
					onKeyDown: (t) => {
						if (m && j.length > 0) {
							if (t.key === "ArrowDown" || t.key === "ArrowUp") {
								t.preventDefault();
								let e = t.key === "ArrowDown" ? 1 : -1, n = j.length;
								C((t) => (t + e + n) % n);
								return;
							}
							if (t.key === "Tab" || t.key === "Enter" && !t.shiftKey && Ju(e, v) != null) {
								t.preventDefault(), F(M.username);
								return;
							}
						}
						t.key === "Enter" && !t.shiftKey && (t.preventDefault(), n()), t.key === "Escape" && m && (t.preventDefault(), h(!1));
					},
					sx: {
						display: "block",
						width: "100%",
						minHeight: k,
						maxHeight: A,
						p: pd,
						border: "none",
						outline: "none",
						resize: "none",
						bgcolor: "transparent",
						color: "transparent",
						caretColor: (e) => e.palette.text.primary,
						fontFamily: "inherit",
						fontSize: dd,
						lineHeight: fd,
						position: "relative",
						zIndex: 1
					}
				})]
			}),
			/* @__PURE__ */ G(fe, {
				open: m,
				anchorEl: D.current,
				placement: "top-start",
				sx: { zIndex: (e) => e.zIndex.modal + 2 },
				children: /* @__PURE__ */ G(ue, {
					elevation: 4,
					sx: {
						maxHeight: 220,
						overflow: "auto",
						minWidth: 240,
						mt: .5
					},
					children: i ? /* @__PURE__ */ G(H, {
						variant: "body2",
						color: "text.secondary",
						sx: {
							px: 1.5,
							py: 1
						},
						children: p(md.loadingUsers)
					}) : j.length === 0 ? /* @__PURE__ */ G(H, {
						variant: "body2",
						color: "text.secondary",
						sx: {
							px: 1.5,
							py: 1
						},
						children: r.length === 0 ? p(md.noUsersAvailable) : p(md.noMatchingUsers)
					}) : /* @__PURE__ */ G(z, {
						dense: !0,
						disablePadding: !0,
						role: "listbox",
						children: j.map((e, t) => /* @__PURE__ */ G(oe, {
							id: hd(e.id),
							ref: t === S ? O : void 0,
							role: "option",
							"aria-selected": t === S,
							selected: t === S,
							onMouseEnter: () => C(t),
							onMouseDown: (t) => {
								t.preventDefault(), F(e.username);
							},
							children: /* @__PURE__ */ K(B, {
								direction: "row",
								alignItems: "center",
								spacing: 1,
								sx: {
									width: "100%",
									minWidth: 0
								},
								children: [/* @__PURE__ */ G(T, {
									sx: {
										flex: 1,
										minWidth: 0
									},
									children: /* @__PURE__ */ G(ad, {
										user: e,
										label: e.label,
										size: 22,
										typographyVariant: "body2"
									})
								}), /* @__PURE__ */ K(H, {
									variant: "caption",
									color: "text.secondary",
									noWrap: !0,
									children: ["@", e.username]
								})]
							})
						}, e.id))
					})
				})
			}),
			/* @__PURE__ */ G(R, {
				size: "small",
				color: "primary",
				disabled: !e.trim(),
				onClick: n,
				"aria-label": p(md.sendComment),
				sx: {
					position: "absolute",
					right: 6,
					bottom: 6,
					zIndex: 2
				},
				children: /* @__PURE__ */ G(ct, { fontSize: "small" })
			})
		]
	});
}, X = U({
	cancel: {
		id: "org.rd.plugin.crafterwf.common.cancel",
		defaultMessage: "Cancel"
	},
	save: {
		id: "org.rd.plugin.crafterwf.common.save",
		defaultMessage: "Save"
	},
	close: {
		id: "org.rd.plugin.crafterwf.common.close",
		defaultMessage: "Close"
	},
	delete: {
		id: "org.rd.plugin.crafterwf.common.delete",
		defaultMessage: "Delete"
	},
	refresh: {
		id: "org.rd.plugin.crafterwf.common.refresh",
		defaultMessage: "Refresh"
	},
	search: {
		id: "org.rd.plugin.crafterwf.common.search",
		defaultMessage: "Search"
	},
	title: {
		id: "org.rd.plugin.crafterwf.common.title",
		defaultMessage: "Title"
	},
	description: {
		id: "org.rd.plugin.crafterwf.common.description",
		defaultMessage: "Description"
	},
	user: {
		id: "org.rd.plugin.crafterwf.common.user",
		defaultMessage: "User"
	},
	step: {
		id: "org.rd.plugin.crafterwf.common.step",
		defaultMessage: "Step"
	},
	workflow: {
		id: "org.rd.plugin.crafterwf.common.workflow",
		defaultMessage: "Workflow"
	},
	archived: {
		id: "org.rd.plugin.crafterwf.common.archived",
		defaultMessage: "Archived"
	},
	showArchived: {
		id: "org.rd.plugin.crafterwf.common.showArchived",
		defaultMessage: "Show archived"
	},
	hideArchived: {
		id: "org.rd.plugin.crafterwf.common.hideArchived",
		defaultMessage: "Hide archived"
	},
	untitledStep: {
		id: "org.rd.plugin.crafterwf.common.untitledStep",
		defaultMessage: "Untitled step"
	},
	rowsPerPage: {
		id: "org.rd.plugin.crafterwf.common.rowsPerPage",
		defaultMessage: "Rows per page:"
	},
	displayedRows: {
		id: "org.rd.plugin.crafterwf.common.displayedRows",
		defaultMessage: "{from}-{to} of {count}"
	},
	archive: {
		id: "org.rd.plugin.crafterwf.common.archive",
		defaultMessage: "Archive"
	},
	restore: {
		id: "org.rd.plugin.crafterwf.common.restore",
		defaultMessage: "Restore"
	},
	resolve: {
		id: "org.rd.plugin.crafterwf.common.resolve",
		defaultMessage: "Resolve"
	},
	resolved: {
		id: "org.rd.plugin.crafterwf.common.resolved",
		defaultMessage: "Resolved"
	},
	reopen: {
		id: "org.rd.plugin.crafterwf.common.reopen",
		defaultMessage: "Reopen"
	},
	addDueDate: {
		id: "org.rd.plugin.crafterwf.common.addDueDate",
		defaultMessage: "Add due date"
	},
	unknownError: {
		id: "org.rd.plugin.crafterwf.common.unknownError",
		defaultMessage: "Unknown Error. Check browser console."
	},
	workflowDatabaseStatusReadFailed: {
		id: "org.rd.plugin.crafterwf.common.workflowDatabaseStatusReadFailed",
		defaultMessage: "Failed to read the workflow database status."
	}
}), vd = U({
	noCommentsIncludingArchived: {
		id: "org.rd.plugin.crafterwf.commentsSection.noCommentsIncludingArchived",
		defaultMessage: "No comments (including archived)."
	},
	noCommentsYet: {
		id: "org.rd.plugin.crafterwf.commentsSection.noCommentsYet",
		defaultMessage: "No comments yet."
	},
	userWithId: {
		id: "org.rd.plugin.crafterwf.commentsSection.userWithId",
		defaultMessage: "User #{userId}"
	},
	unknownAuthor: {
		id: "org.rd.plugin.crafterwf.commentsSection.unknownAuthor",
		defaultMessage: "Unknown"
	}
});
function yd(e, t) {
	if (!e) return "";
	let n = new Date(e);
	return Number.isNaN(n.getTime()) ? e : n.toLocaleString(t);
}
var bd = ({ comments: e, onAddComment: t, onResolveComment: n, onArchiveComment: r, showArchived: i = !1, onShowArchivedChange: a, compact: o = !1, mentionUsers: c }) => {
	let l = ru(), { formatMessage: u, locale: f } = W(), [p, m] = d(""), [h, g] = d(c ?? []), [_, v] = d(!1);
	s(() => {
		c ? g(c) : t && (v(!0), at({
			limit: 500,
			offset: 0
		}).subscribe({
			next(e) {
				let t = (e ?? []).filter((e) => e.enabled !== !1).map((e) => ({
					id: e.id,
					username: e.username,
					firstName: e.firstName,
					lastName: e.lastName,
					label: id(e)
				}));
				g(t), v(!1);
			},
			error(e) {
				console.error(e), v(!1);
			}
		}));
	}, [c, t]);
	let y = () => {
		let e = p.trim();
		e && t && (t(e, Xu(e, h)), m(""));
	}, b = e, x = !!a;
	return /* @__PURE__ */ K(B, {
		spacing: o ? .75 : 1,
		children: [
			b.length === 0 ? /* @__PURE__ */ G(H, {
				variant: "body2",
				color: "text.secondary",
				sx: { py: .5 },
				children: u(i && x ? vd.noCommentsIncludingArchived : vd.noCommentsYet)
			}) : /* @__PURE__ */ G(B, {
				spacing: .75,
				children: b.map((e) => /* @__PURE__ */ K(T, {
					sx: {
						p: 1.25,
						borderRadius: 1,
						bgcolor: e.archived ? "action.disabledBackground" : e.resolved ? "action.selected" : "action.hover",
						opacity: e.archived || e.resolved ? .85 : 1,
						minWidth: 0
					},
					children: [
						/* @__PURE__ */ K(B, {
							direction: "row",
							spacing: .75,
							alignItems: "center",
							flexWrap: "wrap",
							sx: { mb: .5 },
							children: [
								/* @__PURE__ */ G(od, {
									username: e.authorUsername || (e.authorId ? `user-${e.authorId}` : "unknown"),
									label: e.authorUsername || (e.authorId ? u(vd.userWithId, { userId: String(e.authorId) }) : u(vd.unknownAuthor)),
									size: 22
								}),
								e.resolved && /* @__PURE__ */ G(j, {
									label: u(X.resolved),
									size: "small",
									color: "success",
									variant: "outlined",
									sx: {
										height: 20,
										fontSize: "0.65rem"
									}
								}),
								e.archived && /* @__PURE__ */ G(j, {
									label: u(X.archived),
									size: "small",
									color: "default",
									variant: "outlined",
									sx: {
										height: 20,
										fontSize: "0.65rem"
									}
								}),
								/* @__PURE__ */ G(H, {
									variant: "caption",
									color: "text.secondary",
									sx: { ml: "auto" },
									children: yd(e.createdOn, f)
								})
							]
						}),
						/* @__PURE__ */ G(ud, {
							body: e.body,
							mentionUsers: h,
							siteId: l
						}),
						(n || r) && !e.archived && /* @__PURE__ */ K(B, {
							direction: "row",
							spacing: 1,
							sx: { mt: .75 },
							children: [n && /* @__PURE__ */ G(E, {
								size: "small",
								sx: {
									px: 0,
									minWidth: 0
								},
								onClick: () => n(e.id, !e.resolved),
								children: e.resolved ? u(X.reopen) : u(X.resolve)
							}), r && /* @__PURE__ */ G(E, {
								size: "small",
								sx: {
									px: 0,
									minWidth: 0
								},
								onClick: () => r(e.id, !0),
								children: u(X.archive)
							})]
						}),
						r && e.archived && /* @__PURE__ */ G(E, {
							size: "small",
							sx: {
								mt: .75,
								px: 0,
								minWidth: 0
							},
							onClick: () => r(e.id, !1),
							children: u(X.restore)
						})
					]
				}, e.id))
			}),
			x && /* @__PURE__ */ G(E, {
				size: "small",
				sx: {
					alignSelf: "flex-start",
					px: 0,
					minWidth: 0
				},
				onClick: () => a?.(!i),
				children: u(i ? X.hideArchived : X.showArchived)
			}),
			t && /* @__PURE__ */ G(_d, {
				value: p,
				onChange: m,
				onSubmit: y,
				mentionUsers: h,
				mentionUsersLoading: _,
				minRows: 2
			})
		]
	});
}, Z = "/studio/api/2/plugin/script/plugins/org/rd/plugin/crafterwf/crafterwf", xd = "INTERNAL_ERROR";
function Sd(e, t, n = {}) {
	return ut(Cd(e, t, n)).pipe(ht((e) => e.response?.result), mt((e) => pt(() => wd(e))));
}
function Cd(e, t, n) {
	let r = new URLSearchParams({ siteId: e });
	return Object.entries(n).forEach(([e, t]) => {
		t != null && r.append(e, String(t));
	}), `${Z}/${t}.json?${r.toString()}`;
}
function wd(e) {
	let t = e, n = typeof t?.status == "number" ? t.status : 0, r = t?.response?.result?.error;
	return !r || typeof r.code != "string" ? {
		status: n,
		code: xd,
		params: {},
		requestId: null
	} : {
		status: n,
		code: r.code,
		params: r.params && typeof r.params == "object" ? r.params : {},
		requestId: typeof r.requestId == "string" ? r.requestId : null
	};
}
// crafterwf-widget-bundle/api/auditApi.ts
function Td(e, t = {}) {
	let n = new URLSearchParams({ siteId: e });
	return t.username && n.set("username", t.username), t.operation && n.set("operation", t.operation), t.targetType && n.set("targetType", t.targetType), t.targetId && n.set("targetId", t.targetId), t.q && n.set("q", t.q), t.from && n.set("from", t.from), t.to && n.set("to", t.to), t.page != null && n.set("page", String(t.page)), t.pageSize != null && n.set("pageSize", String(t.pageSize)), t.sortBy && n.set("sortBy", t.sortBy), t.sortOrder && n.set("sortOrder", t.sortOrder), ut(`${Z}/audit/list.json?${n.toString()}`);
}
function Ed(e, t, n = 1, r = 10, i = "createdOn", a = "desc") {
	return Td(e, {
		targetType: "package",
		targetId: t,
		page: n,
		pageSize: r,
		sortBy: i,
		sortOrder: a
	});
}
// crafterwf-widget-bundle/components/PackageAuditTrailSection.tsx
var Dd = 10, Od = U({
	rowsPerPage: {
		id: "org.rd.plugin.crafterwf.packageAuditTrailSection.rowsPerPage",
		defaultMessage: "Rows:"
	},
	loadFailed: {
		id: "org.rd.plugin.crafterwf.packageAuditTrailSection.loadFailed",
		defaultMessage: "Unable to load audit trail."
	},
	auditTrail: {
		id: "org.rd.plugin.crafterwf.packageAuditTrailSection.auditTrail",
		defaultMessage: "Audit trail"
	},
	packageAuditTrail: {
		id: "org.rd.plugin.crafterwf.packageAuditTrailSection.packageAuditTrail",
		defaultMessage: "Package audit trail"
	},
	date: {
		id: "org.rd.plugin.crafterwf.packageAuditTrailSection.date",
		defaultMessage: "Date"
	},
	operation: {
		id: "org.rd.plugin.crafterwf.packageAuditTrailSection.operation",
		defaultMessage: "Operation"
	},
	note: {
		id: "org.rd.plugin.crafterwf.packageAuditTrailSection.note",
		defaultMessage: "Note"
	},
	noEntries: {
		id: "org.rd.plugin.crafterwf.packageAuditTrailSection.noEntries",
		defaultMessage: "No audit entries for this package."
	},
	unknownUser: {
		id: "org.rd.plugin.crafterwf.packageAuditTrailSection.unknownUser",
		defaultMessage: "unknown"
	}
});
function kd(e, t) {
	if (!e) return "—";
	let n = new Date(e);
	return Number.isNaN(n.getTime()) ? e : t(n, {
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	});
}
function Ad(e) {
	return e.replace(/_/g, " ");
}
var jd = ({ packageId: e, refreshKey: t = 0 }) => {
	let n = ru(), { formatMessage: r, formatDate: i } = W(), [o, c] = d(!1), [l, u] = d(!1), [f, p] = d([]), [m, h] = d(0), [g, b] = d(0), [x, S] = d(Dd), [C, w] = d("createdOn"), [E, D] = d("desc"), [O, k] = d(), A = a(() => {
		n && e && (u(!0), k(void 0), Ed(n, e, g + 1, x, C, E).subscribe({
			next: (e) => {
				let t = e.response?.result;
				p(t?.entries ?? []), h(t?.total ?? 0), u(!1);
			},
			error(e) {
				console.error(e), p([]), h(0), u(!1), k(e.response?.response?.message || r(Od.loadFailed));
			}
		}));
	}, [
		n,
		e,
		g,
		x,
		C,
		E,
		t,
		r
	]);
	s(() => {
		c(!1), b(0), S(Dd), w("createdOn"), D("desc"), p([]), h(0), k(void 0);
	}, [e]), s(() => {
		o && A();
	}, [o, A]);
	let j = (e, t) => {
		c(t), t && b(0);
	}, N = (e) => {
		b(0), C === e ? D((e) => e === "asc" ? "desc" : "asc") : (w(e), D(e === "createdOn" ? "desc" : "asc"));
	}, P = (e) => C === e ? E : "asc", F = (e, t, n = !1) => /* @__PURE__ */ G(we, {
		active: C === e,
		direction: P(e),
		onClick: () => N(e),
		sx: n ? { ml: "auto" } : void 0,
		children: t
	});
	return /* @__PURE__ */ K(_, {
		expanded: o,
		onChange: j,
		disableGutters: !0,
		sx: {
			border: 1,
			borderColor: "divider",
			borderRadius: "8px !important",
			"&:before": { display: "none" },
			overflow: "hidden",
			bgcolor: "background.paper"
		},
		children: [/* @__PURE__ */ G(y, {
			expandIcon: /* @__PURE__ */ G(lt, {}),
			sx: {
				minHeight: 44,
				"& .MuiAccordionSummary-content": { my: .5 }
			},
			children: /* @__PURE__ */ G(H, {
				variant: "subtitle2",
				sx: { fontWeight: 600 },
				children: r(Od.auditTrail)
			})
		}), /* @__PURE__ */ G(v, {
			sx: {
				pt: 0,
				px: 1.5,
				pb: 1.5
			},
			children: O ? /* @__PURE__ */ G(H, {
				variant: "body2",
				color: "error",
				sx: { py: .5 },
				children: O
			}) : /* @__PURE__ */ K(ue, {
				variant: "outlined",
				sx: { overflow: "hidden" },
				children: [
					/* @__PURE__ */ G(be, { children: /* @__PURE__ */ K(ve, {
						size: "small",
						"aria-label": r(Od.packageAuditTrail),
						children: [/* @__PURE__ */ G(xe, { children: /* @__PURE__ */ K(Ce, {
							sx: { bgcolor: "action.hover" },
							children: [
								/* @__PURE__ */ G(V, {
									sx: {
										fontWeight: 600,
										whiteSpace: "nowrap"
									},
									children: F("createdOn", r(Od.date))
								}),
								/* @__PURE__ */ G(V, {
									sx: { fontWeight: 600 },
									children: F("username", r(X.user))
								}),
								/* @__PURE__ */ G(V, {
									sx: { fontWeight: 600 },
									children: F("operation", r(Od.operation))
								}),
								/* @__PURE__ */ G(V, {
									sx: {
										fontWeight: 600,
										width: "50%"
									},
									children: F("note", r(Od.note))
								})
							]
						}) }), /* @__PURE__ */ G(ye, { children: l && f.length === 0 ? /* @__PURE__ */ G(Ce, { children: /* @__PURE__ */ G(V, {
							colSpan: 4,
							align: "center",
							sx: { py: 3 },
							children: /* @__PURE__ */ G(M, { size: 22 })
						}) }) : f.length === 0 ? /* @__PURE__ */ G(Ce, { children: /* @__PURE__ */ G(V, {
							colSpan: 4,
							align: "center",
							sx: { py: 3 },
							children: /* @__PURE__ */ G(H, {
								variant: "body2",
								color: "text.secondary",
								children: r(Od.noEntries)
							})
						}) }) : f.map((e) => /* @__PURE__ */ K(Ce, {
							hover: !0,
							children: [
								/* @__PURE__ */ G(V, {
									sx: {
										whiteSpace: "nowrap",
										verticalAlign: "top"
									},
									children: kd(e.createdOn, i)
								}),
								/* @__PURE__ */ G(V, {
									sx: { verticalAlign: "top" },
									children: e.username ? /* @__PURE__ */ G(od, {
										username: e.username,
										size: 22
									}) : r(Od.unknownUser)
								}),
								/* @__PURE__ */ G(V, {
									sx: {
										textTransform: "capitalize",
										verticalAlign: "top"
									},
									children: Ad(e.operation)
								}),
								/* @__PURE__ */ G(V, {
									sx: {
										verticalAlign: "top",
										whiteSpace: "pre-wrap",
										wordBreak: "break-word"
									},
									children: e.note || "—"
								})
							]
						}, e.id)) })]
					}) }),
					/* @__PURE__ */ G(Se, {
						component: "div",
						count: m,
						page: g,
						onPageChange: (e, t) => b(t),
						rowsPerPage: x,
						onRowsPerPageChange: (e) => {
							S(parseInt(e.target.value, 10)), b(0);
						},
						rowsPerPageOptions: [
							5,
							10,
							25
						],
						labelRowsPerPage: r(Od.rowsPerPage),
						labelDisplayedRows: ({ from: e, to: t, count: n }) => r(X.displayedRows, {
							from: e,
							to: t,
							count: n
						}),
						sx: {
							borderTop: 1,
							borderColor: "divider",
							".MuiTablePagination-toolbar": {
								minHeight: 44,
								px: 1
							}
						}
					}),
					l && f.length > 0 && /* @__PURE__ */ G(T, {
						sx: {
							display: "flex",
							justifyContent: "center",
							py: .75,
							borderTop: 1,
							borderColor: "divider"
						},
						children: /* @__PURE__ */ G(M, { size: 18 })
					})
				]
			})
		})]
	});
};
// crafterwf-widget-bundle/i18n/studioLocale.ts
function Md() {
	return gt().locale;
}
// crafterwf-widget-bundle/utils/dateTimeFormatting.ts
function Nd(e) {
	if (!e) return "";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? e : t.toLocaleString(Md(), {
		month: "short",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit"
	});
}
function Pd(e) {
	if (!e) return "";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
}
function Fd(e) {
	if (!e?.trim()) return null;
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? null : t;
}
// crafterwf-widget-bundle/consts.ts
var Id = "org.rd.plugin.crafterwf.ProjectToolsConfiguration", Ld = 1e4, Rd = !0, zd = {
	alignItems: "flex-start",
	py: .5,
	minWidth: 0
}, Bd = {
	minWidth: 0,
	pr: 1
}, Vd = {
	wordBreak: "break-all",
	overflowWrap: "anywhere"
}, Hd = "", Ud = U({
	editDescription: {
		id: "org.rd.plugin.crafterwf.cardDetails.editDescription",
		defaultMessage: "Edit description"
	},
	packageDescription: {
		id: "org.rd.plugin.crafterwf.cardDetails.packageDescription",
		defaultMessage: "Package description"
	},
	cancelDescriptionEdit: {
		id: "org.rd.plugin.crafterwf.cardDetails.cancelDescriptionEdit",
		defaultMessage: "Cancel description edit"
	},
	saveDescription: {
		id: "org.rd.plugin.crafterwf.cardDetails.saveDescription",
		defaultMessage: "Save description"
	},
	dueDate: {
		id: "org.rd.plugin.crafterwf.cardDetails.dueDate",
		defaultMessage: "Due date"
	},
	dueOn: {
		id: "org.rd.plugin.crafterwf.cardDetails.dueOn",
		defaultMessage: "Due {dueOn}"
	},
	relatedContent: {
		id: "org.rd.plugin.crafterwf.cardDetails.relatedContent",
		defaultMessage: "Related content"
	},
	noLinkedContentItems: {
		id: "org.rd.plugin.crafterwf.cardDetails.noLinkedContentItems",
		defaultMessage: "No linked content items."
	},
	otherContentType: {
		id: "org.rd.plugin.crafterwf.cardDetails.otherContentType",
		defaultMessage: "Other"
	},
	documentsAndAssets: {
		id: "org.rd.plugin.crafterwf.cardDetails.documentsAndAssets",
		defaultMessage: "Documents & assets"
	},
	noFileAttachments: {
		id: "org.rd.plugin.crafterwf.cardDetails.noFileAttachments",
		defaultMessage: "No file attachments."
	},
	removeAttachment: {
		id: "org.rd.plugin.crafterwf.cardDetails.removeAttachment",
		defaultMessage: "remove attachment"
	},
	comments: {
		id: "org.rd.plugin.crafterwf.cardDetails.comments",
		defaultMessage: "Comments"
	}
});
function Wd(e) {
	let t = e.split("/").filter(Boolean);
	if (t.length === 0) return e;
	let n = t[t.length - 1].replace(/[-_]/g, " "), r = n.charAt(0).toUpperCase() + n.slice(1);
	return t.length > 1 ? `${r} (${t[0].charAt(0).toUpperCase() + t[0].slice(1)})` : r;
}
function Gd(e) {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let n = e.contentTypeId || Hd;
		t.has(n) || t.set(n, []), t.get(n).push(e);
	}), Array.from(t.entries()).sort(([e], [t]) => e === Hd || t === Hd ? e === t ? 0 : e === Hd ? 1 : -1 : e.localeCompare(t));
}
var Kd = ({ card: e, cardDetails: t, onRemoveAttachment: n, onRemoveContentItem: r, onAddComment: i, onResolveComment: a, onArchiveComment: o, showArchivedComments: c = !1, onShowArchivedCommentsChange: u, description: f, onSaveDescription: m, savingDescription: h = !1, dueOn: g, onDueOnChange: _, savingDueOn: v = !1, auditRefreshKey: y = 0 }) => {
	let { previewPath: b } = Ru(), { formatMessage: x } = W(), [S, C] = d(!1), [w, T] = d(f), [E, D] = d(!1);
	s(() => {
		T(f), C(!1);
	}, [f, e.id]), s(() => {
		D(!1);
	}, [g, e.id]);
	let O = () => {
		T(f), C(!0);
	}, k = () => {
		T(f), C(!1);
	}, A = () => {
		m && !h && (w.trim() === (f?.trim() || "") ? C(!1) : m(w));
	}, j = (e) => {
		n(e);
	}, M = (e) => {
		r && r(e);
	}, N = t.attachedContentItems ?? [], P = t.attachedDocuments ?? [], F = t.comments ?? [], ee = l(() => Gd(N), [N]);
	return /* @__PURE__ */ K(B, {
		spacing: 1.25,
		sx: {
			py: 0,
			px: 0,
			minWidth: 0,
			maxWidth: "100%"
		},
		children: [
			/* @__PURE__ */ K(B, {
				spacing: .35,
				sx: { minWidth: 0 },
				children: [/* @__PURE__ */ K(B, {
					direction: "row",
					alignItems: "center",
					justifyContent: "space-between",
					spacing: 1,
					children: [/* @__PURE__ */ G(H, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							fontWeight: 600,
							letterSpacing: .06,
							textTransform: "uppercase"
						},
						children: x(X.description)
					}), m && !S && /* @__PURE__ */ G(Oe, {
						title: x(Ud.editDescription),
						children: /* @__PURE__ */ G(R, {
							size: "small",
							onClick: O,
							"aria-label": x(Ud.editDescription),
							children: /* @__PURE__ */ G(ze, { fontSize: "small" })
						})
					})]
				}), S ? /* @__PURE__ */ K(B, {
					spacing: .75,
					children: [/* @__PURE__ */ G(Ee, {
						value: w,
						onChange: (e) => T(e.target.value),
						onKeyDown: (e) => {
							e.key === "Escape" && (e.preventDefault(), k());
						},
						disabled: h,
						multiline: !0,
						minRows: 3,
						maxRows: 8,
						fullWidth: !0,
						size: "small",
						placeholder: x(Ud.packageDescription),
						inputProps: {
							maxLength: Ld,
							"aria-label": x(Ud.packageDescription)
						}
					}), /* @__PURE__ */ K(B, {
						direction: "row",
						spacing: 1,
						justifyContent: "flex-end",
						children: [/* @__PURE__ */ G(Oe, {
							title: x(X.cancel),
							children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
								size: "small",
								onClick: k,
								disabled: h,
								"aria-label": x(Ud.cancelDescriptionEdit),
								children: /* @__PURE__ */ G(Be, { fontSize: "small" })
							}) })
						}), /* @__PURE__ */ G(Oe, {
							title: x(Ud.saveDescription),
							children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
								size: "small",
								onClick: A,
								disabled: h,
								"aria-label": x(Ud.saveDescription),
								color: "primary",
								children: /* @__PURE__ */ G(p, { fontSize: "small" })
							}) })
						})]
					})]
				}) : /* @__PURE__ */ G(H, {
					variant: "body2",
					color: "text.primary",
					sx: {
						whiteSpace: "pre-wrap",
						lineHeight: 1.5,
						...Vd
					},
					children: f.trim() || "—"
				})]
			}),
			_ && /* @__PURE__ */ K(Ze, { children: [/* @__PURE__ */ G(I, {
				flexItem: !0,
				sx: { my: .25 }
			}), /* @__PURE__ */ K(B, {
				spacing: .35,
				sx: { minWidth: 0 },
				children: [/* @__PURE__ */ G(H, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(Ud.dueDate)
				}), E ? /* @__PURE__ */ G(Ee, {
					size: "small",
					type: "datetime-local",
					autoFocus: !0,
					disabled: v,
					value: Pd(g),
					onChange: (e) => {
						_(e.target.value || null), D(!1);
					},
					onBlur: () => D(!1),
					InputLabelProps: { shrink: !0 },
					sx: {
						maxWidth: 280,
						"& .MuiInputBase-input": {
							fontWeight: 600,
							py: .75
						}
					}
				}) : /* @__PURE__ */ G(H, {
					variant: "body2",
					component: "button",
					type: "button",
					disabled: v,
					onClick: () => !v && D(!0),
					sx: {
						fontWeight: 600,
						border: 0,
						bgcolor: "transparent",
						p: 0,
						m: 0,
						cursor: v ? "default" : "pointer",
						color: g ? "text.primary" : "primary.main",
						textAlign: "left",
						textDecoration: v ? "none" : "underline",
						textUnderlineOffset: 2,
						"&:hover": v ? void 0 : { color: "primary.main" }
					},
					children: g ? x(Ud.dueOn, { dueOn: Nd(g) }) : x(X.addDueDate)
				})]
			})] }),
			/* @__PURE__ */ G(I, {
				flexItem: !0,
				sx: { my: .25 }
			}),
			/* @__PURE__ */ K(B, {
				spacing: .75,
				children: [/* @__PURE__ */ G(H, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(Ud.relatedContent)
				}), N.length === 0 ? /* @__PURE__ */ G(H, {
					variant: "body2",
					color: "text.secondary",
					sx: { py: .5 },
					children: x(Ud.noLinkedContentItems)
				}) : /* @__PURE__ */ G(B, {
					spacing: 1,
					children: ee.map(([e, t]) => /* @__PURE__ */ K(B, {
						spacing: .35,
						children: [/* @__PURE__ */ G(H, {
							variant: "caption",
							color: "text.secondary",
							sx: {
								fontWeight: 600,
								pl: .25
							},
							children: e === Hd ? x(Ud.otherContentType) : Wd(e)
						}), /* @__PURE__ */ G(Ge, {
							dense: Rd,
							disablePadding: !0,
							sx: {
								bgcolor: "action.hover",
								borderRadius: 1,
								minWidth: 0,
								overflowX: "hidden"
							},
							children: t.map((t, n) => {
								let r = t.path || "";
								return /* @__PURE__ */ G(Ke, {
									sx: {
										...zd,
										display: "block",
										px: .5
									},
									children: /* @__PURE__ */ G(qu, {
										item: t,
										onRemove: r ? () => M(r) : void 0
									})
								}, r || `${e}-${n}`);
							})
						})]
					}, e))
				})]
			}),
			/* @__PURE__ */ G(I, {
				flexItem: !0,
				sx: { my: .25 }
			}),
			/* @__PURE__ */ K(B, {
				spacing: .5,
				children: [/* @__PURE__ */ G(H, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(Ud.documentsAndAssets)
				}), P.length === 0 ? /* @__PURE__ */ G(H, {
					variant: "body2",
					color: "text.secondary",
					sx: { py: .5 },
					children: x(Ud.noFileAttachments)
				}) : /* @__PURE__ */ G(Ge, {
					dense: Rd,
					disablePadding: !0,
					sx: {
						bgcolor: "action.hover",
						borderRadius: 1,
						minWidth: 0,
						overflowX: "hidden"
					},
					children: P.map((e, t) => {
						let n = e.path || e.url || "", r = xu(e, x);
						return /* @__PURE__ */ G(Ke, {
							secondaryAction: /* @__PURE__ */ G(R, {
								edge: "end",
								"aria-label": x(Ud.removeAttachment),
								size: "small",
								onClick: () => j(e.id),
								children: /* @__PURE__ */ G(We, { fontSize: "small" })
							}),
							sx: zd,
							children: /* @__PURE__ */ G(qe, {
								sx: Bd,
								primary: /* @__PURE__ */ G(Oe, {
									title: n,
									placement: "top-start",
									enterDelay: 400,
									children: /* @__PURE__ */ G("span", { children: e.sandboxItem ? /* @__PURE__ */ G(du, {
										item: e.sandboxItem,
										label: r,
										onClick: () => b(n, r)
									}) : /* @__PURE__ */ G(H, {
										variant: "body2",
										component: "span",
										onClick: () => b(n, r),
										sx: (e) => ({
											...Vd,
											display: "block",
											maxWidth: "100%",
											minWidth: 0,
											cursor: "pointer",
											color: e.palette.mode === "dark" ? e.palette.primary.light : e.palette.primary.main,
											"&:hover": { textDecoration: "underline" }
										}),
										children: r
									}) })
								}),
								primaryTypographyProps: {
									variant: "body2",
									component: "div"
								}
							})
						}, e.id ?? e.url ?? t);
					})
				})]
			}),
			/* @__PURE__ */ G(I, {
				flexItem: !0,
				sx: { my: .25 }
			}),
			/* @__PURE__ */ K(B, {
				spacing: .75,
				children: [/* @__PURE__ */ G(H, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(Ud.comments)
				}), /* @__PURE__ */ G(bd, {
					comments: F,
					onAddComment: i,
					onResolveComment: a,
					onArchiveComment: o,
					showArchived: c,
					onShowArchivedChange: u
				})]
			}),
			/* @__PURE__ */ G(I, {
				flexItem: !0,
				sx: { my: .25 }
			}),
			/* @__PURE__ */ G(jd, {
				packageId: e.id,
				refreshKey: y
			})
		]
	});
};
// crafterwf-widget-bundle/api/pluginHttp.ts
function qd(e) {
	return ut(e);
}
function Jd(e) {
	return ut(e);
}
function Yd(e) {
	return ut(e);
}
// crafterwf-widget-bundle/stepActions.ts
var Xd = "none", Zd = "archive_package", Qd = "__none__", $d = U({
	none: {
		id: "org.rd.plugin.crafterwf.stepActions.none",
		defaultMessage: "None"
	},
	publishStaging: {
		id: "org.rd.plugin.crafterwf.stepActions.publishStaging",
		defaultMessage: "Publish to staging"
	},
	publishLive: {
		id: "org.rd.plugin.crafterwf.stepActions.publishLive",
		defaultMessage: "Publish to live"
	},
	archivePackage: {
		id: "org.rd.plugin.crafterwf.stepActions.archivePackage",
		defaultMessage: "Archive package"
	}
}), ef = [{
	value: "publish_staging",
	label: $d.publishStaging,
	requiresStaging: !0
}, {
	value: "publish_live",
	label: $d.publishLive
}], tf = [{
	value: "archive_package",
	label: $d.archivePackage
}], nf = [
	{
		value: "none",
		label: $d.none
	},
	...ef,
	...tf
], rf = new Set([...ef, ...tf].map((e) => e.value));
function af(e) {
	let t = typeof e == "string" ? e.trim() : "";
	return rf.has(t) ? t : "none";
}
function of(e) {
	return af(e) !== "none";
}
function sf(e) {
	let t = af(e);
	return t !== "none" && t !== "archive_package";
}
function cf(e) {
	return af(e) === Zd;
}
function lf(e, t) {
	let n = af(e);
	if (n === "none") return null;
	let r = nf.find((e) => e.value === n)?.label;
	return r ? t(r) : n;
}
function uf(e, t) {
	let n = lf(e, t);
	return n ? [n] : [];
}
// crafterwf-widget-bundle/stepRules.ts
var df = U({
	contentRuleBlocked: {
		id: "org.rd.plugin.crafterwf.stepRules.contentRuleBlocked",
		defaultMessage: "Content associated with package not allowed in Step"
	},
	roleRuleBlocked: {
		id: "org.rd.plugin.crafterwf.stepRules.roleRuleBlocked",
		defaultMessage: "Your role is not allowed to move packages into this step"
	}
}), ff = df.contentRuleBlocked, pf = df.roleRuleBlocked;
function mf() {
	return {
		mode: "all",
		roles: []
	};
}
function hf() {
	return {
		mode: "all",
		pathPatterns: [],
		contentTypes: []
	};
}
function gf(e) {
	let t = e.trim();
	return t.startsWith("/") ? t : `/${t}`;
}
function _f(e, t) {
	let n = gf(e), r = t.trim();
	if (!r) return !1;
	if (r === "*" || r === "**" || r === "/*") return !0;
	let i = gf(r);
	if (i.endsWith("/**")) {
		let e = i.slice(0, -3);
		return n === e || n.startsWith(`${e}/`);
	}
	if (i.endsWith("/*")) {
		let e = i.slice(0, -2);
		return n === e ? !0 : n.startsWith(`${e}/`) ? !n.slice(e.length + 1).includes("/") : !1;
	}
	if (i.includes("*")) {
		let e = i.replace(/\\/g, "\\\\").replace(/\./g, "\\.").replace(/\*\*/g, "<<DOUBLESTAR>>").replace(/\*/g, "[^/]*").replace(/<<DOUBLESTAR>>/g, ".*");
		return RegExp(`^${e}$`).test(n);
	}
	return n === i || n.startsWith(`${i}/`);
}
function vf(e, t) {
	return t.some((t) => _f(e, t));
}
function yf(e, t) {
	return e === t || e.endsWith(t);
}
function bf(e, t) {
	let n = e?.mode ?? "all", r = e?.roles ?? [];
	if (n === "all" || r.length === 0) return { allowed: !0 };
	let i = new Set(t.map((e) => e.toLowerCase())), a = r.map((e) => e.toLowerCase());
	return n === "include" ? a.some((e) => i.has(e)) ? { allowed: !0 } : {
		allowed: !1,
		message: pf
	} : a.some((e) => i.has(e)) ? {
		allowed: !1,
		message: pf
	} : { allowed: !0 };
}
function xf(e, t, n) {
	if ((e?.mode ?? "all") === "all") return { allowed: !0 };
	let r = e?.pathPatterns ?? [], i = e?.contentTypes ?? [];
	if (!r.length && !i.length || !t.length) return { allowed: !0 };
	for (let e = 0; e < t.length; e += 1) {
		let a = t[e], o = n[e] || "", s = r.length ? vf(a, r) : !1, c = i.length && o ? i.some((e) => yf(o, e)) : !1;
		if (!s && !c) return {
			allowed: !1,
			message: ff
		};
	}
	return { allowed: !0 };
}
function Sf(e, t, n, r, i) {
	let a = bf(e, n);
	return a.allowed ? xf(t, r, i) : a;
}
function Cf(e) {
	let t = e ?? mf();
	return t.mode !== "all" && t.roles.length > 0;
}
function wf(e) {
	let t = e ?? hf();
	return t.mode === "any" && (t.pathPatterns.length > 0 || t.contentTypes.length > 0);
}
// crafterwf-widget-bundle/api/workflowApi.ts
var Tf = U({
	transitionBlocked: {
		id: "org.rd.plugin.crafterwf.workflowApi.transitionBlocked",
		defaultMessage: "Packages cannot be moved directly to that step"
	},
	stepActionFailed: {
		id: "org.rd.plugin.crafterwf.workflowApi.stepActionFailed",
		defaultMessage: "The step action failed. The package was moved back to the previous step."
	}
});
function Ef(e) {
	return e ? {
		mode: e.mode === "include" || e.mode === "exclude" ? e.mode : "all",
		roles: e.roles ?? []
	} : mf();
}
function Df(e) {
	return e ? {
		mode: e.mode === "any" ? "any" : "all",
		pathPatterns: e.pathPatterns ?? [],
		contentTypes: e.contentTypes ?? []
	} : hf();
}
var Of = Tf.transitionBlocked;
function kf(e, t, n) {
	let r = e.transitionStepIds ?? [];
	return r.length ? r.includes(t) ? { allowed: !0 } : {
		allowed: !1,
		message: n(Of)
	} : { allowed: !0 };
}
function Af(e, t, n, r, i) {
	if (!e || e.id === t.id) return { allowed: !0 };
	let a = kf(e, t.id, i);
	if (!a.allowed) return a;
	let o = jf(t, n, r, i);
	return o.blocked ? {
		allowed: !1,
		message: o.message
	} : { allowed: !0 };
}
function jf(e, t, n, r) {
	if (e.moveBlocked) return {
		blocked: !0,
		message: e.moveBlockedMessage
	};
	let i = Sf(Ef(e.roleRule), Df(e.contentRule), n, t.contentPaths ?? [], t.contentTypes ?? []);
	return {
		blocked: !i.allowed,
		message: i.message ? r(i.message) : void 0
	};
}
function Mf(e) {
	let t = e.currentUser?.groups ?? [];
	return {
		board: {
			id: e.workflow.id,
			name: e.workflow.name,
			url: null
		},
		currentUsername: e.currentUser?.username,
		currentUserGroups: t,
		lists: e.workflowSteps.map((e) => {
			let t = Ef(e.roleRule), n = Df(e.contentRule);
			return {
				id: e.id,
				name: e.name,
				color: e.color,
				actionType: af(e.actionType),
				allowAddPackage: e.allowAddPackage === !0,
				roleRule: t,
				contentRule: n,
				transitionStepIds: e.transitionStepIds ?? [],
				cards: e.workflowPackages.map((e) => ({
					id: e.id,
					name: e.title,
					desc: e.description || "",
					dueOn: e.dueOn,
					createdByUsername: e.createdByUsername,
					url: null,
					cover: { color: e.coverColor || "blue" },
					badges: {
						attachments: e.attachmentCount || 0,
						comments: e.commentCount || 0
					},
					contentPaths: e.contentPaths ?? [],
					contentTypes: e.contentTypes ?? []
				}))
			};
		})
	};
}
function Nf(e, t) {
	let n = `${Z}/workflow/board.json?siteId=${encodeURIComponent(e)}`;
	return t && (n += `&workflowId=${encodeURIComponent(t)}`), qd(n);
}
function Pf(e, t, n, r, i) {
	return Jd(`${Z}/workflow-package/create.json?siteId=${encodeURIComponent(e)}&workflowStepId=${encodeURIComponent(t)}&title=${encodeURIComponent(n)}&description=${encodeURIComponent(r)}&coverColor=${encodeURIComponent(i)}`);
}
function Ff(e, t, n, r) {
	return Jd(`${Z}/workflow-package/move.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&workflowStepId=${encodeURIComponent(n)}&index=${r}`);
}
function If(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function Lf(e) {
	return If(e) ? "stepActionFailed" in e || "step_action_failed" in e || "moveBlocked" in e || e.moveBlocked === !0 || e.stepActionStatus === "failed" || e.step_action_status === "failed" || typeof e.userMessage == "string" && e.userMessage.trim().length > 0 || typeof e.user_message == "string" && e.user_message.trim().length > 0 : !1;
}
function Rf(e, t = 0, n = []) {
	if (!If(e) || t > 8) return n;
	Lf(e) && n.push(e);
	for (let r of Object.values(e)) If(r) && Rf(r, t + 1, n);
	return n;
}
function zf(e) {
	let t = e?.response;
	return If(t) ? Rf(t) : [];
}
function Bf(e) {
	let t = zf(e);
	if (t.length > 0) return t[0];
	let n = e?.response;
	if (!If(n)) return;
	let r = n.result ?? (If(n.response) ? n.response.result : void 0) ?? n;
	return If(r) ? r : void 0;
}
function Vf(e) {
	if (!e) return !1;
	if (e.stepActionStatus === "failed" || e.step_action_status === "failed" || (e.userMessage || e.user_message || "").trim().length > 0) return !0;
	let t = e.stepActionFailed ?? e.step_action_failed;
	return t === !0 || t === 1 || t === "true" || e.reverted === !0 && (e.stepActionMessage || e.step_action_message || e.message || "").trim().length > 0;
}
function Hf(e, t) {
	return Vf(e) ? (e?.stepActionMessage || e?.step_action_message || e?.userMessage || e?.user_message || e?.moveBlockedReason || e?.message || "").trim() || t(Tf.stepActionFailed) : null;
}
function Uf(e, t) {
	let n = zf(e);
	for (let e of n) {
		let n = Hf(e, t);
		if (n) return n;
	}
	return Hf(Bf(e), t);
}
function Wf(e, t, n) {
	return Jd(`${Z}/workflow-package/update-title.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&title=${encodeURIComponent(n)}`);
}
function Gf(e, t, n) {
	return Jd(`${Z}/workflow-package/update-description.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&description=${encodeURIComponent(n)}`);
}
function Kf(e, t) {
	return Sd(e, "workflow-package/get", { workflowPackageId: t });
}
function qf(e, t, n) {
	return qd(`${Z}/workflow-package/details.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&server=${encodeURIComponent(n)}`);
}
function Jf(e, t, n, r, i) {
	let a = r?.trim() && r !== "undefined" && r !== "null" ? r.trim() : n.split("/").filter(Boolean).pop() || n;
	return Jd(`${Z}/workflow-package/attach-content.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&contentPath=${encodeURIComponent(n)}&displayName=${encodeURIComponent(a)}&server=${encodeURIComponent(i)}`);
}
function Yf(e, t, n) {
	return Jd(`${Z}/workflow-package/remove-attachment.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&attachmentId=${encodeURIComponent(n)}`);
}
var Xf = {
	WORKFLOW_PACKAGE: "workflow_package",
	CONTENT: "content"
};
function Zf(e, t, n = !0, r = !1) {
	return qd(`${Z}/workflow-package/packages-by-content.json?siteId=${encodeURIComponent(e)}&contentPath=${encodeURIComponent(t)}&includeResolved=${n ? "true" : "false"}&includeArchived=${r ? "true" : "false"}`);
}
function Qf(e, t, n, r = !0, i = !1) {
	return qd(`${Z}/comment/list.json?siteId=${encodeURIComponent(e)}&targetType=${encodeURIComponent(t)}&targetId=${encodeURIComponent(n)}&includeResolved=${r ? "true" : "false"}&includeArchived=${i ? "true" : "false"}`);
}
function $f(e, t, n = !0, r = !1) {
	return Qf(e, Xf.WORKFLOW_PACKAGE, t, n, r);
}
function ep(e, t, n, r, i) {
	let a = `${Z}/comment/create.json?siteId=${encodeURIComponent(e)}&targetType=${encodeURIComponent(t)}&targetId=${encodeURIComponent(n)}&body=${encodeURIComponent(r)}`;
	return i?.length && (a += `&mentionedUserIds=${i.join(",")}`), Jd(a);
}
function tp(e, t, n, r) {
	return ep(e, Xf.WORKFLOW_PACKAGE, t, n, r);
}
function np(e, t, n, r) {
	return ep(e, Xf.CONTENT, t, n, r);
}
function rp(e, t, n) {
	return Jd(`${Z}/comment/resolve.json?siteId=${encodeURIComponent(e)}&commentId=${encodeURIComponent(t)}&resolved=${n ? "true" : "false"}`);
}
function ip(e, t, n) {
	return Jd(`${Z}/comment/archive.json?siteId=${encodeURIComponent(e)}&commentId=${encodeURIComponent(t)}&archived=${n ? "true" : "false"}`);
}
// crafterwf-widget-bundle/api/adminApi.ts
var ap = {
	x: 0,
	y: 0,
	zoom: 1
};
function op(e) {
	if (!e || typeof e != "object") return null;
	let t = e, n = typeof t.x == "number" ? t.x : Number(t.x), r = typeof t.y == "number" ? t.y : Number(t.y), i = typeof t.zoom == "number" ? t.zoom : Number(t.zoom);
	return !Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(i) || i <= 0 ? null : {
		x: n,
		y: r,
		zoom: Math.min(1.75, Math.max(.5, i))
	};
}
function sp(e) {
	return ut(`${Z}/admin/schema/status.json?siteId=${encodeURIComponent(e)}`);
}
function cp(e) {
	return Jd(`${Z}/admin/schema/install.json?siteId=${encodeURIComponent(e)}`);
}
function lp(e) {
	return ut(`${Z}/admin/workflow/list.json?siteId=${encodeURIComponent(e)}`);
}
function up(e, t) {
	return ut(`${Z}/admin/workflow/get.json?siteId=${encodeURIComponent(e)}&workflowId=${encodeURIComponent(t)}`);
}
function dp(e, t) {
	return Jd(`${Z}/admin/workflow/create.json?siteId=${encodeURIComponent(e)}&name=${encodeURIComponent(t)}&withDefaultSteps=true`);
}
function fp(e, t) {
	return Yd(`${Z}/admin/workflow/delete.json?siteId=${encodeURIComponent(e)}&workflowId=${encodeURIComponent(t)}`);
}
function pp(e, t, n) {
	let r = n.createListeners ?? n.workflow.createListeners ?? [], i = n.editListeners ?? n.workflow.editListeners ?? [];
	return dt(`${Z}/admin/workflow/save.json?siteId=${encodeURIComponent(e)}`, {
		siteId: e,
		workflowId: t,
		workflow: {
			...n.workflow,
			createListeners: r,
			editListeners: i
		},
		steps: n.steps,
		createListeners: r,
		editListeners: i
	});
}
function mp(e) {
	return ut(`${Z}/admin/publishing/targets.json?siteId=${encodeURIComponent(e)}`);
}
// crafterwf-widget-bundle/utils/pluginWidgets.ts
var hp = "org.rd.plugin.crafterwf", gp = "crafterwf", _p = "index.js";
function vp(e) {
	if (e?.trim()) return e.trim();
	if (typeof window > "u") return "";
	let t = new URLSearchParams(window.location.search), n = t.get("site") || t.get("crafterSite");
	if (n) return n;
	let r = window.location.hash.match(/[?&]site=([^&]+)/);
	return r?.[1] ? decodeURIComponent(r[1]) : xp();
}
function yp(e) {
	if (e) return _t(e, "apps", gp, _p, hp);
}
function bp(e, t) {
	let n = window.craftercms?.utils?.state?.createWidgetDescriptor;
	if (!n) return { id: e };
	let r = vp(t), i = r ? yp(r) : void 0;
	return n(i ? {
		id: e,
		plugin: i
	} : { id: e });
}
function xp() {
	return (window.craftercms?.getStore?.()?.getState?.())?.sites?.active?.trim() ?? "";
}
// crafterwf-widget-bundle/utils/openWorkflowBoard.ts
var Sp = "org.rd.plugin.crafterwf.board";
function Cp() {
	return window.craftercms.libs.ReduxToolkit.createAction("SHOW_WIDGET_DIALOG");
}
function wp(e, t, n, r) {
	e(Cp()({
		title: t,
		extraProps: {
			workflowId: n.workflowId,
			...n.openPackageId ? { openPackageId: n.openPackageId } : {}
		},
		widget: bp(Sp, r)
	}));
}
function Tp(e, t, n, r = gt().formatMessage(X.workflow)) {
	wp(e, r, {
		workflowId: t,
		openPackageId: n
	});
}
// crafterwf-widget-bundle/utils/activeWorkflows.ts
var Ep = "crafterwf:workflows-updated";
function Dp() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(Ep));
}
function Op(e, t) {
	let n = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let r = e.workflowId || "unknown", i = e.workflowName || t, a = n.get(r);
		a ? a.packages.push(e) : n.set(r, {
			workflowId: r,
			workflowName: i,
			packages: [e]
		});
	}), Array.from(n.values()).sort((e, t) => e.workflowName.localeCompare(t.workflowName));
}
function kp() {
	return typeof window > "u" ? "" : `${window.location.protocol}//${window.location.hostname}${window.location.port ? `:${window.location.port}` : ""}`;
}
function Ap(e, t) {
	let n = t.packages.length === 1 ? t.packages[0].workflowPackageId : void 0;
	wp(e, t.workflowName, {
		workflowId: t.workflowId,
		openPackageId: n
	});
}
function jp(e, t, n, r) {
	return new Promise((i, a) => {
		up(t, r.id).subscribe({
			next(o) {
				let s = o.response?.result?.steps ?? [];
				if (!s.length) {
					a(/* @__PURE__ */ Error("This workflow has no steps."));
					return;
				}
				let c = [...s].sort((e, t) => (e.position ?? 0) - (t.position ?? 0))[0];
				c?.id ? Mp(t, n).then((o) => {
					Pf(t, c.id, o, "", c.color || "blue").subscribe({
						next(s) {
							let c = s.response?.result?.id;
							c ? Jf(t, c, n, o, kp()).subscribe({
								next() {
									wp(e, r.name, {
										workflowId: r.id,
										openPackageId: c
									}), Dp(), i();
								},
								error(t) {
									console.error(t), wp(e, r.name, {
										workflowId: r.id,
										openPackageId: c
									}), Dp(), a(t);
								}
							}) : a(/* @__PURE__ */ Error("Failed to create workflow package."));
						},
						error(e) {
							console.error(e), a(e);
						}
					});
				}) : a(/* @__PURE__ */ Error("Could not resolve the first workflow step."));
			},
			error(e) {
				console.error(e), a(e);
			}
		});
	});
}
async function Mp(e, t) {
	return gu(t) ? new Promise((n) => {
		Ue(e, t, { castAsDetailedItem: !0 }).subscribe({
			next(e) {
				n(mu(e));
			},
			error() {
				n(mu(t));
			}
		});
	}) : mu(t);
}
// crafterwf-widget-bundle/components/ContentAttachFeedPanel.tsx
var Np = U({
	refreshFeed: {
		id: "org.rd.plugin.crafterwf.contentAttachFeedPanel.refreshFeed",
		defaultMessage: "Refresh feed"
	},
	emptyFeed: {
		id: "org.rd.plugin.crafterwf.contentAttachFeedPanel.emptyFeed",
		defaultMessage: "Nothing to show in this feed right now."
	}
}), Pp = ({ title: t, description: n, entries: r, loading: i, error: a, selectedPaths: o, onToggle: c, onRefresh: u }) => {
	let f = ru(), { formatMessage: p } = W(), [m, g] = d({}), _ = l(() => r.map((e) => e.path).join("\0"), [r]);
	return s(() => {
		if (!f || r.length === 0) {
			g({});
			return;
		}
		let e = vu(r.map((e) => e.path));
		e.length === 0 ? g({}) : He(f, e, { castAsDetailedItem: !0 }).subscribe({
			next(e) {
				let t = {};
				e.forEach((e) => {
					e?.path && (t[e.path] = e);
				}), r.forEach((e) => {
					t[e.path] || (t[e.path] = {
						path: e.path,
						label: e.label ?? void 0
					});
				}), g(t);
			},
			error() {
				let e = {};
				r.forEach((t) => {
					e[t.path] = {
						path: t.path,
						label: t.label ?? void 0
					};
				}), g(e);
			}
		});
	}, [_, f]), /* @__PURE__ */ K(T, {
		sx: {
			flex: 1,
			minHeight: 0,
			display: "flex",
			flexDirection: "column",
			overflow: "hidden"
		},
		children: [/* @__PURE__ */ K(B, {
			direction: "row",
			alignItems: "flex-start",
			justifyContent: "space-between",
			sx: {
				px: 2,
				py: 1.25,
				borderBottom: (e) => `1px solid ${e.palette.divider}`
			},
			children: [/* @__PURE__ */ K(T, {
				sx: {
					minWidth: 0,
					pr: 1
				},
				children: [/* @__PURE__ */ G(H, {
					variant: "subtitle2",
					fontWeight: 600,
					children: t
				}), /* @__PURE__ */ G(H, {
					variant: "caption",
					color: "text.secondary",
					children: n
				})]
			}), u ? /* @__PURE__ */ G(Oe, {
				title: p(X.refresh),
				children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
					size: "small",
					"aria-label": p(Np.refreshFeed),
					onClick: u,
					disabled: i,
					children: /* @__PURE__ */ G(h, { fontSize: "small" })
				}) })
			}) : null]
		}), /* @__PURE__ */ G(T, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflowY: "auto"
			},
			children: i ? /* @__PURE__ */ G(T, {
				sx: {
					display: "flex",
					justifyContent: "center",
					py: 4
				},
				children: /* @__PURE__ */ G(M, { size: 28 })
			}) : a ? /* @__PURE__ */ G(H, {
				variant: "body2",
				color: "error",
				sx: {
					px: 2,
					py: 2
				},
				children: a
			}) : r.length === 0 ? /* @__PURE__ */ G(H, {
				variant: "body2",
				color: "text.secondary",
				sx: {
					px: 2,
					py: 2
				},
				children: p(Np.emptyFeed)
			}) : r.map((t, n) => {
				let r = o.includes(t.path);
				return /* @__PURE__ */ K(e.Fragment, { children: [n > 0 ? /* @__PURE__ */ G(I, {}) : null, /* @__PURE__ */ K(T, {
					sx: { px: .5 },
					children: [/* @__PURE__ */ G(qu, {
						item: m[t.path] ?? { path: t.path },
						showSelectionCheckbox: !0,
						selectionChecked: r,
						onSelectionChange: (e) => c(t.path, e),
						showPath: !1
					}), t.subtitle ? /* @__PURE__ */ G(H, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							display: "block",
							pl: 5.5,
							pb: .75
						},
						children: p(t.subtitle.message, t.subtitle.values)
					}) : null]
				})] }, t.path);
			})
		})]
	});
}, Fp = U({
	selectedSource: {
		id: "org.rd.plugin.crafterwf.selectedContentSourcePanel.selectedSource",
		defaultMessage: "Selected source"
	},
	selectHint: {
		id: "org.rd.plugin.crafterwf.selectedContentSourcePanel.selectHint",
		defaultMessage: "Select content from search — use checkboxes to build your attach list"
	},
	selectedCount: {
		id: "org.rd.plugin.crafterwf.selectedContentSourcePanel.selectedCount",
		defaultMessage: "{count, plural, one {# item} other {# items}} selected — uncheck to remove"
	},
	noContentSelected: {
		id: "org.rd.plugin.crafterwf.selectedContentSourcePanel.noContentSelected",
		defaultMessage: "No content selected yet."
	}
}), Ip = ({ selectedPaths: t, onRemove: n }) => {
	let r = ru(), { formatMessage: i } = W(), [a, o] = d({}), [c, u] = d(!1), f = l(() => t.slice().sort().join("\0"), [t]);
	return s(() => {
		if (!r || t.length === 0) {
			o({}), u(!1);
			return;
		}
		let e = vu(t);
		e.length === 0 ? (o({}), u(!1)) : (u(!0), He(r, e, { castAsDetailedItem: !0 }).subscribe({
			next(t) {
				let n = {};
				t.forEach((e) => {
					e?.path && (n[e.path] = e);
				}), e.forEach((e) => {
					n[e] || (n[e] = { path: e });
				}), o(n), u(!1);
			},
			error() {
				let t = {};
				e.forEach((e) => {
					t[e] = { path: e };
				}), o(t), u(!1);
			}
		}));
	}, [
		f,
		r,
		t
	]), /* @__PURE__ */ K(T, {
		sx: {
			width: {
				xs: "100%",
				md: 380
			},
			flexShrink: 0,
			display: "flex",
			flexDirection: "column",
			minHeight: 0,
			borderLeft: (e) => ({ md: `1px solid ${e.palette.divider}` }),
			bgcolor: "background.paper"
		},
		children: [/* @__PURE__ */ K(T, {
			sx: {
				px: 2,
				py: 1.25,
				borderBottom: (e) => `1px solid ${e.palette.divider}`
			},
			children: [/* @__PURE__ */ G(H, {
				variant: "subtitle2",
				fontWeight: 600,
				children: i(Fp.selectedSource)
			}), /* @__PURE__ */ G(H, {
				variant: "caption",
				color: "text.secondary",
				children: t.length === 0 ? i(Fp.selectHint) : i(Fp.selectedCount, { count: t.length })
			})]
		}), /* @__PURE__ */ G(T, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflowY: "auto"
			},
			children: c && t.length > 0 ? /* @__PURE__ */ G(T, {
				sx: {
					display: "flex",
					justifyContent: "center",
					py: 3
				},
				children: /* @__PURE__ */ G(M, { size: 24 })
			}) : t.length === 0 ? /* @__PURE__ */ G(H, {
				variant: "body2",
				color: "text.secondary",
				sx: {
					px: 2,
					py: 2
				},
				children: i(Fp.noContentSelected)
			}) : t.map((t, r) => /* @__PURE__ */ K(e.Fragment, { children: [r > 0 ? /* @__PURE__ */ G(I, {}) : null, /* @__PURE__ */ G(qu, {
				item: a[t] ?? { path: t },
				showSelectionCheckbox: !0,
				selectionChecked: !0,
				onSelectionChange: (e) => {
					e || n(t);
				},
				onRemove: () => n(t)
			})] }, t))
		})]
	});
}, Lp = 50, Rp = [
	"CREATE",
	"UPDATE",
	"MOVE"
], zp = U({
	recentActivity: {
		id: "org.rd.plugin.crafterwf.contentAttachFeeds.recentActivity",
		defaultMessage: "{action, select, CREATE {Created} UPDATE {Updated} MOVE {Moved} other {{actionName}}}"
	},
	recentActivityAt: {
		id: "org.rd.plugin.crafterwf.contentAttachFeeds.recentActivityAt",
		defaultMessage: "{action, select, CREATE {Created} UPDATE {Updated} MOVE {Moved} other {{actionName}}} · {when}"
	},
	modifiedAt: {
		id: "org.rd.plugin.crafterwf.contentAttachFeeds.modifiedAt",
		defaultMessage: "Modified · {when}"
	},
	unpublished: {
		id: "org.rd.plugin.crafterwf.contentAttachFeeds.unpublished",
		defaultMessage: "Unpublished"
	}
});
function Bp(e, t) {
	let n = {
		action: e,
		actionName: e.replace(/_/g, " ").toLowerCase(),
		when: t
	};
	return {
		message: t ? zp.recentActivityAt : zp.recentActivity,
		values: n
	};
}
function Vp(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	return e.forEach((e) => {
		let r = e.item?.path?.trim();
		if (!r || t.has(r)) return;
		t.add(r);
		let i = e.actionTimestamp ? Nd(e.actionTimestamp) : "";
		n.push({
			path: r,
			label: e.item?.label,
			systemType: e.item?.systemType,
			subtitle: Bp(e.actionType, i)
		});
	}), n;
}
function Hp(e) {
	return vt(e, {
		limit: Lp,
		offset: 0,
		actions: [...Rp]
	}).pipe(ht((e) => Vp(e)), mt(() => ft([])));
}
function Up(e) {
	return yt(e, {
		limit: Lp,
		offset: 0,
		sortBy: "dateModified",
		sortOrder: "desc"
	}).pipe(ht((e) => e.filter((e) => gu(e.path)).map((e) => ({
		path: e.path.trim(),
		label: e.label,
		systemType: e.systemType,
		subtitle: e.dateModified ? {
			message: zp.modifiedAt,
			values: { when: Nd(e.dateModified) }
		} : { message: zp.unpublished }
	}))), mt(() => ft([])));
}
function Wp(e, t) {
	if (!t.length) return e;
	let n = new Set(t);
	return e.filter((e) => !n.has(e.path));
}
U({
	dialogTitle: {
		id: "org.rd.plugin.crafterwf.contentSearchAttachDialog.dialogTitle",
		defaultMessage: "Add existing content"
	},
	recentActivity: {
		id: "org.rd.plugin.crafterwf.contentSearchAttachDialog.recentActivity",
		defaultMessage: "My recent activity"
	},
	recentActivityDescription: {
		id: "org.rd.plugin.crafterwf.contentSearchAttachDialog.recentActivityDescription",
		defaultMessage: "Pages and components you created or edited recently — select items to attach"
	},
	recentActivityError: {
		id: "org.rd.plugin.crafterwf.contentSearchAttachDialog.recentActivityError",
		defaultMessage: "Unable to load your recent activity."
	},
	unpublishedWork: {
		id: "org.rd.plugin.crafterwf.contentSearchAttachDialog.unpublishedWork",
		defaultMessage: "Unpublished work"
	},
	unpublishedWorkDescription: {
		id: "org.rd.plugin.crafterwf.contentSearchAttachDialog.unpublishedWorkDescription",
		defaultMessage: "Sandbox items not yet published — batch your finished work into this package"
	},
	unpublishedWorkError: {
		id: "org.rd.plugin.crafterwf.contentSearchAttachDialog.unpublishedWorkError",
		defaultMessage: "Unable to load unpublished work."
	},
	searchSelectionHint: {
		id: "org.rd.plugin.crafterwf.contentSearchAttachDialog.searchSelectionHint",
		defaultMessage: "{count, plural, one {# item} other {# items}} selected — use Attach to add to package"
	},
	attach: {
		id: "org.rd.plugin.crafterwf.contentSearchAttachDialog.attach",
		defaultMessage: "{count, plural, =0 {Attach} other {Attach (#)}}"
	}
}), U({
	packageActions: {
		id: "org.rd.plugin.crafterwf.cardActions.packageActions",
		defaultMessage: "package actions"
	},
	actions: {
		id: "org.rd.plugin.crafterwf.cardActions.actions",
		defaultMessage: "Actions"
	},
	newPage: {
		id: "org.rd.plugin.crafterwf.cardActions.newPage",
		defaultMessage: "New Page"
	},
	newComponent: {
		id: "org.rd.plugin.crafterwf.cardActions.newComponent",
		defaultMessage: "New Component"
	},
	existingContent: {
		id: "org.rd.plugin.crafterwf.cardActions.existingContent",
		defaultMessage: "Existing Content"
	},
	archivePackage: {
		id: "org.rd.plugin.crafterwf.cardActions.archivePackage",
		defaultMessage: "Archive Package"
	}
});
// crafterwf-widget-bundle/colors.ts
var Gp = U({
	blue: {
		id: "org.rd.plugin.crafterwf.colors.blue",
		defaultMessage: "Blue"
	},
	teal: {
		id: "org.rd.plugin.crafterwf.colors.teal",
		defaultMessage: "Teal"
	},
	green: {
		id: "org.rd.plugin.crafterwf.colors.green",
		defaultMessage: "Green"
	},
	lime: {
		id: "org.rd.plugin.crafterwf.colors.lime",
		defaultMessage: "Lime"
	},
	amber: {
		id: "org.rd.plugin.crafterwf.colors.amber",
		defaultMessage: "Amber"
	},
	orange: {
		id: "org.rd.plugin.crafterwf.colors.orange",
		defaultMessage: "Orange"
	},
	red: {
		id: "org.rd.plugin.crafterwf.colors.red",
		defaultMessage: "Red"
	},
	pink: {
		id: "org.rd.plugin.crafterwf.colors.pink",
		defaultMessage: "Pink"
	},
	purple: {
		id: "org.rd.plugin.crafterwf.colors.purple",
		defaultMessage: "Purple"
	},
	indigo: {
		id: "org.rd.plugin.crafterwf.colors.indigo",
		defaultMessage: "Indigo"
	},
	cyan: {
		id: "org.rd.plugin.crafterwf.colors.cyan",
		defaultMessage: "Cyan"
	},
	graphite: {
		id: "org.rd.plugin.crafterwf.colors.graphite",
		defaultMessage: "Graphite"
	}
}), Kp = [
	{
		id: "blue",
		hex: "#2563EB",
		label: Gp.blue
	},
	{
		id: "teal",
		hex: "#0D9488",
		label: Gp.teal
	},
	{
		id: "green",
		hex: "#16A34A",
		label: Gp.green
	},
	{
		id: "lime",
		hex: "#65A30D",
		label: Gp.lime
	},
	{
		id: "amber",
		hex: "#D97706",
		label: Gp.amber
	},
	{
		id: "orange",
		hex: "#EA580C",
		label: Gp.orange
	},
	{
		id: "red",
		hex: "#DC2626",
		label: Gp.red
	},
	{
		id: "pink",
		hex: "#DB2777",
		label: Gp.pink
	},
	{
		id: "purple",
		hex: "#9333EA",
		label: Gp.purple
	},
	{
		id: "indigo",
		hex: "#4F46E5",
		label: Gp.indigo
	},
	{
		id: "cyan",
		hex: "#0891B2",
		label: Gp.cyan
	},
	{
		id: "graphite",
		hex: "#475569",
		label: Gp.graphite
	}
], qp = {
	black: "#475569",
	blue: "#2563EB",
	green: "#16A34A",
	lime: "#65A30D",
	orange: "#EA580C",
	pink: "#DB2777",
	purple: "#9333EA",
	red: "#DC2626",
	sky: "#0891B2",
	yellow: "#D97706"
}, Jp = ((e) => e.reduce((e, t) => (e[t.id] = t, e), {}))(Kp);
function Yp(e) {
	return e.startsWith("#") || /^rgba?\(/i.test(e) || /^hsla?\(/i.test(e);
}
function Xp(e) {
	let t = Kp[0].hex;
	if (!e?.trim()) return t;
	let n = e.trim();
	return Yp(n) ? n : Jp[n]?.hex ?? qp[n.toLowerCase()] ?? t;
}
function Zp(e) {
	if (!e?.trim()) return Kp[0].id;
	let t = e.trim();
	if (Jp[t]) return t;
	if (qp[t.toLowerCase()]) {
		let e = t.toLowerCase(), n = Kp.find((t) => t.id === e);
		return n ? n.id : Kp.find((t) => t.hex === qp[e])?.id ?? Kp[0].id;
	}
	return Yp(t) ? Kp.find((e) => e.hex.toLowerCase() === t.toLowerCase())?.id ?? Kp[0].id : Kp[0].id;
}
// crafterwf-widget-bundle/utils/commentBadgeUtils.ts
var Qp = "crafterwf:comments-updated";
function $p() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(Qp));
}
function em(e, t) {
	return `crafterwf:comments-viewed:${e}:${t}`;
}
function tm(e, t) {
	typeof window < "u" && sessionStorage.setItem(em(e, t), (/* @__PURE__ */ new Date()).toISOString());
}
function nm(e, t) {
	if (typeof window < "u") return sessionStorage.getItem(em(e, t)) ?? void 0;
}
function rm(e, t) {
	if (!e?.trim() || !t?.trim()) return !1;
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	return RegExp(`(?<![\\w.@])@${n}(?![\\w.\\-@])`, "i").test(e);
}
function im(e, t, n) {
	if (e.archived || e.resolved || t != null && e.authorId === t) return !1;
	if (n && e.createdOn) {
		let t = Date.parse(n), r = Date.parse(e.createdOn);
		if (!Number.isNaN(t) && !Number.isNaN(r) && r <= t) return !1;
	}
	return !0;
}
function am(e, t, n, r, i) {
	let a = nm(r, i), o = 0, s = 0;
	return e.forEach((e) => {
		im(e, t, a) && (o += 1, n && rm(e.body, n) && (s += 1));
	}), {
		unreadCount: o,
		mentionCount: s
	};
}
function om(e, t) {
	let n = [...e];
	return t.forEach((e) => {
		n.push(...e.comments ?? []);
	}), n;
}
// crafterwf-widget-bundle/components/BoardCard.tsx
function sm(e) {
	if (e != null && typeof e == "string") return Xp(e) || void 0;
}
function cm(e) {
	return sm(e) ?? (e?.trim() || void 0);
}
var lm = !1, um = {
	attachedContentItems: null,
	attachedDocuments: null,
	attachments: null,
	comments: null
}, dm = U({
	attachments: {
		id: "org.rd.plugin.crafterwf.boardCard.attachments",
		defaultMessage: "attachments"
	},
	packageTitle: {
		id: "org.rd.plugin.crafterwf.boardCard.packageTitle",
		defaultMessage: "Package title"
	},
	saveTitle: {
		id: "org.rd.plugin.crafterwf.boardCard.saveTitle",
		defaultMessage: "Save title"
	},
	cancelTitleEdit: {
		id: "org.rd.plugin.crafterwf.boardCard.cancelTitleEdit",
		defaultMessage: "Cancel title edit"
	},
	renamePackage: {
		id: "org.rd.plugin.crafterwf.boardCard.renamePackage",
		defaultMessage: "Rename package"
	}
}), fm = ({ card: e, detailsOpen: t = !1, onDetailsOpen: n, onDetailsClose: r, onPackageChanged: i, dialogOnly: a = !1 }) => {
	let o = ru(), { formatMessage: c } = W(), [l, f] = d(), [m, h] = d(um), [g, _] = d(!1), [v, y] = d(e.name), [b, x] = d(e.desc), [S, C] = d(e.dueOn), [A, j] = d(!1), [M, ee] = d(!1), [I, ne] = d(!1), [L, re] = d(!1), [ie, ae] = d(0), z = u(!1), oe = u(void 0), se = typeof window < "u" ? `${window.location.protocol}//${window.location.hostname}:${window.location.port}` : "", ce = (t = g) => {
		$f(o, e.id, !0, t).subscribe({
			next: (e) => {
				let t = e.response?.result?.comments ?? [];
				h((e) => ({
					...e,
					comments: t
				}));
			},
			error(e) {
				console.error(e);
			}
		});
	}, le = () => {
		qf(o, e.id, se).subscribe({
			next: (e) => {
				let t = e.response.result, n = [], r = [], i = /* @__PURE__ */ new Set();
				t.attachments?.forEach((e) => {
					let t = yu(e.url || "") || (hu(e.url) ? e.url : null), a = bu(e);
					t && hu(t) ? (r.push({
						id: e.id,
						name: xu(e, c),
						url: a,
						path: t
					}), i.add(t)) : t && gu(t) && e.url?.includes("contentId") ? (n.push(t), i.add(t)) : t && gu(t) && (r.push({
						id: e.id,
						name: xu(e, c),
						url: a,
						path: t
					}), i.add(t));
				}), h((e) => ({
					...e,
					attachments: t.attachments,
					attachedDocuments: r,
					attachedContentItems: (i.size, [])
				}));
				let a = vu(Array.from(i));
				a.length > 0 && He(o, a, { castAsDetailedItem: !0 }).subscribe({ next(e) {
					let t = {};
					e.forEach((e) => {
						e?.path && (t[e.path] = e);
					});
					let i = n.map((e) => t[e]).filter((e) => !!e), a = r.map((e) => ({
						...e,
						sandboxItem: e.path ? t[e.path] : void 0
					}));
					h((e) => ({
						...e,
						attachedContentItems: i,
						attachedDocuments: a
					}));
				} });
			},
			error(e) {
				console.error(e), f(e.response?.response ?? {
					code: "?",
					message: c(X.unknownError)
				});
			}
		}), ce();
	}, ue = () => {
		oe.current && window.clearTimeout(oe.current), oe.current = window.setTimeout(() => {
			i?.();
		}, 400);
	}, de = () => {
		ae((e) => e + 1);
	}, fe = () => {
		le(), ue(), de();
	}, pe = () => {
		n?.(), le();
	}, me = () => {
		j(!1), y(e.name), x(e.desc), C(e.dueOn), r?.();
	}, he = (e, t) => {
		t === "backdropClick" && z.current || me();
	};
	s(() => {
		t && le();
	}, [t, e.id]), s(() => {
		y(e.name), x(e.desc), C(e.dueOn), j(!1);
	}, [
		e.id,
		e.name,
		e.desc,
		e.dueOn
	]);
	let B = (t) => {
		let n = v.trim();
		n ? n === e.name || M ? t?.() : (ee(!0), Wf(o, e.id, n).subscribe({
			next: () => {
				ee(!1), y(n), ue(), Dp(), de(), t?.();
			},
			error(n) {
				console.error(n), ee(!1), y(e.name), t?.();
			}
		})) : (y(e.name), t?.());
	}, ge = () => {
		y(e.name), j(!0);
	}, _e = () => {
		y(e.name), j(!1);
	}, ve = () => {
		B(() => j(!1));
	};
	return s(() => () => {
		oe.current && window.clearTimeout(oe.current);
	}, []), /* @__PURE__ */ K(Ze, { children: [!a && /* @__PURE__ */ K(D, {
		elevation: 0,
		onClick: () => {
			t || pe();
		},
		sx: (t) => ({
			borderRadius: 2,
			border: `1px solid ${t.palette.divider}`,
			borderTop: e.cover?.color ? `4px solid ${cm(e.cover.color)}` : void 0,
			boxShadow: t.shadows[1],
			cursor: "pointer",
			transition: t.transitions.create(["box-shadow", "border-color"], { duration: t.transitions.duration.short }),
			"&:hover": {
				boxShadow: t.shadows[3],
				borderColor: "action.hover"
			}
		}),
		children: [/* @__PURE__ */ G(k, {
			action: void 0,
			title: e.name,
			titleTypographyProps: {
				variant: "body2",
				fontWeight: 600
			},
			sx: {
				py: 1,
				"& .MuiCardHeader-action": {
					alignSelf: "center",
					m: 0
				}
			}
		}), e.badges.attachments > 0 && /* @__PURE__ */ G(O, {
			disableSpacing: !0,
			children: /* @__PURE__ */ G(R, {
				size: "small",
				"aria-label": c(dm.attachments),
				children: /* @__PURE__ */ G(w, {
					badgeContent: e.badges.attachments,
					color: "primary",
					children: /* @__PURE__ */ G(Re, {})
				})
			})
		})]
	}), /* @__PURE__ */ K(N, {
		open: t,
		onClose: he,
		disableRestoreFocus: !0,
		fullWidth: !0,
		maxWidth: "sm",
		scroll: "paper",
		"aria-labelledby": "workflow-package-details-title",
		PaperProps: { sx: (e) => ({
			borderRadius: 2,
			overflow: "hidden",
			width: "100%",
			maxWidth: `min(${e.breakpoints.values.sm}px, calc(100% - ${e.spacing(4)}))`
		}) },
		children: [
			/* @__PURE__ */ K(te, {
				id: "workflow-package-details-title",
				sx: (t) => {
					let n = sm(e.cover?.color);
					return n ? {
						py: 1.5,
						pr: 2,
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 1,
						backgroundColor: n,
						color: t.palette.getContrastText(n),
						borderBottom: `1px solid ${t.palette.divider}`
					} : {
						py: 1.5,
						pr: 2,
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 1,
						borderBottom: `1px solid ${t.palette.divider}`
					};
				},
				children: [/* @__PURE__ */ G(T, {
					sx: {
						flex: 1,
						minWidth: 0,
						display: "flex",
						alignItems: "center",
						gap: .5
					},
					children: A ? /* @__PURE__ */ K(Ze, { children: [
						/* @__PURE__ */ G(Ee, {
							value: v,
							onChange: (e) => y(e.target.value),
							onKeyDown: (e) => {
								e.key === "Enter" && (e.preventDefault(), ve()), e.key === "Escape" && (e.preventDefault(), _e());
							},
							onClick: (e) => e.stopPropagation(),
							disabled: M,
							variant: "standard",
							fullWidth: !0,
							autoFocus: !0,
							placeholder: c(dm.packageTitle),
							inputProps: {
								maxLength: 512,
								"aria-label": c(dm.packageTitle)
							},
							sx: {
								flex: 1,
								minWidth: 0,
								"& .MuiInput-root": { color: "inherit" },
								"& .MuiInput-root:before": { borderColor: "rgba(128,128,128,0.42)" },
								"& .MuiInput-root:hover:not(.Mui-disabled):before": { borderColor: "rgba(128,128,128,0.87)" },
								"& .MuiInput-root:after": { borderColor: "primary.main" },
								"& .MuiInput-input": {
									fontWeight: 600,
									fontSize: "1rem",
									py: .25,
									wordBreak: "break-word"
								}
							}
						}),
						/* @__PURE__ */ G(Oe, {
							title: c(dm.saveTitle),
							children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
								size: "small",
								onClick: ve,
								disabled: M,
								"aria-label": c(dm.saveTitle),
								sx: { color: "inherit" },
								children: /* @__PURE__ */ G(p, { fontSize: "small" })
							}) })
						}),
						/* @__PURE__ */ G(Oe, {
							title: c(X.cancel),
							children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
								size: "small",
								onClick: _e,
								disabled: M,
								"aria-label": c(dm.cancelTitleEdit),
								sx: { color: "inherit" },
								children: /* @__PURE__ */ G(Be, { fontSize: "small" })
							}) })
						})
					] }) : /* @__PURE__ */ K(Ze, { children: [/* @__PURE__ */ G(H, {
						id: "workflow-package-details-title-text",
						variant: "subtitle1",
						component: "span",
						sx: {
							flex: 1,
							minWidth: 0,
							fontWeight: 600,
							wordBreak: "break-word"
						},
						children: v
					}), /* @__PURE__ */ G(Oe, {
						title: c(dm.renamePackage),
						children: /* @__PURE__ */ G(R, {
							size: "small",
							onClick: ge,
							"aria-label": c(dm.renamePackage),
							sx: { color: "inherit" },
							children: /* @__PURE__ */ G(ze, { fontSize: "small" })
						})
					})] })
				}), lm]
			}),
			/* @__PURE__ */ G(F, {
				dividers: !0,
				sx: {
					overflowY: "auto",
					overflowX: "hidden",
					maxHeight: {
						xs: "min(72vh, 560px)",
						sm: "min(65vh, 520px)"
					},
					scrollbarWidth: "thin",
					px: 2,
					py: 1.5,
					minWidth: 0
				},
				children: /* @__PURE__ */ G(Kd, {
					card: e,
					cardDetails: m,
					description: b,
					onSaveDescription: (t) => {
						let n = t.trim();
						n === (b.trim() || "") || I || (ne(!0), Gf(o, e.id, n).subscribe({
							next: () => {
								ne(!1), x(n), ue(), Dp(), de();
							},
							error(t) {
								console.error(t), ne(!1), x(e.desc);
							}
						}));
					},
					savingDescription: I,
					dueOn: void 0,
					onDueOnChange: void 0,
					savingDueOn: void 0,
					auditRefreshKey: ie,
					onRemoveAttachment: (t) => {
						let n = m.attachments?.find((e) => e.id === t);
						n && Yf(o, e.id, n.id).subscribe({
							next: () => fe(),
							error(e) {
								console.error(e);
							}
						});
					},
					onRemoveContentItem: (t) => {
						let n = m.attachments?.find((e) => yu(e.url || "") === t);
						n && Yf(o, e.id, n.id).subscribe({
							next: () => fe(),
							error(e) {
								console.error(e);
							}
						});
					},
					onAddComment: (t, n) => {
						tp(o, e.id, t, n).subscribe({
							next: () => {
								ce(), ue(), $p();
							},
							error(e) {
								console.error(e);
							}
						});
					},
					onResolveComment: (e, t) => {
						rp(o, e, t).subscribe({
							next: () => {
								ce(), ue(), $p();
							},
							error(e) {
								console.error(e);
							}
						});
					},
					onArchiveComment: (e, t) => {
						ip(o, e, t).subscribe({
							next: () => {
								ce(), ue(), $p();
							},
							error(e) {
								console.error(e);
							}
						});
					},
					showArchivedComments: g,
					onShowArchivedCommentsChange: (t) => {
						_(t), $f(o, e.id, !0, t).subscribe({
							next: (e) => {
								let t = e.response?.result?.comments ?? [];
								h((e) => ({
									...e,
									comments: t
								}));
							},
							error(e) {
								console.error(e);
							}
						});
					}
				})
			}),
			/* @__PURE__ */ G(P, {
				sx: {
					px: 2,
					py: 1.5,
					justifyContent: "flex-end"
				},
				children: /* @__PURE__ */ G(E, {
					onClick: me,
					variant: "contained",
					color: "primary",
					size: "medium",
					children: c(X.close)
				})
			})
		]
	})] });
};
// crafterwf-widget-bundle/boardFilters.ts
function pm() {
	return {
		mine: !1,
		myResponsibility: !1
	};
}
function mm(e) {
	return e.mine || e.myResponsibility;
}
function hm(e, t) {
	return !t || !e.createdByUsername ? !1 : e.createdByUsername === t;
}
function gm(e, t) {
	return Cf(e.roleRule) ? bf(e.roleRule, t).allowed : !1;
}
function _m(e, t, n, r, i) {
	return !mm(n) || n.mine && hm(e, r) ? !0 : n.myResponsibility && gm(t, i);
}
function vm(e, t, n, r) {
	return mm(t) ? e.map((e) => ({
		...e,
		cards: e.cards.filter((i) => _m(i, e, t, n, r))
	})) : e;
}
function ym(e) {
	return (e ?? []).reduce((e, t) => e + t.cards.length, 0);
}
// crafterwf-widget-bundle/boardFilterPreference.ts
var bm = "crafterwf:board-filters";
function xm(e, t) {
	return `${bm}:${e ?? "unknown"}:${t ?? "default"}`;
}
function Sm(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.mine == "boolean" && typeof t.myResponsibility == "boolean";
}
function Cm(e, t) {
	if (typeof window > "u") return pm();
	try {
		let n = window.localStorage.getItem(xm(e, t));
		if (!n) return pm();
		let r = JSON.parse(n);
		return Sm(r) ? {
			mine: r.mine,
			myResponsibility: r.myResponsibility
		} : pm();
	} catch {
		return pm();
	}
}
function wm(e, t, n) {
	if (typeof window < "u") try {
		window.localStorage.setItem(xm(e, t), JSON.stringify(n));
	} catch {}
}
// crafterwf-widget-bundle/utils/boardDropIndex.ts
function Tm(e, t) {
	return e < 0 ? 0 : e > t ? t : e;
}
function Em(e, t, n, r) {
	let i = e.filter((e) => e !== r), a = t.filter((e) => e !== r);
	if (!a.length) return i.length;
	let o = Tm(n, a.length), s = o >= a.length, c = s ? a[a.length - 1] : a[o], l = i.indexOf(c);
	return l < 0 ? Tm(n, i.length) : s ? l + 1 : l;
}
// crafterwf-widget-bundle/utils/showStudioErrorSnack.ts
var Dm = "SHOW_SYSTEM_NOTIFICATION";
function Om(e) {
	Am(e, "error", 8e3);
}
function km(e) {
	Am(e, "success", 5e3);
}
function Am(e, t, n) {
	let r = e?.trim();
	if (!r) return;
	let i = window.craftercms, a = {
		type: Dm,
		payload: {
			message: r,
			options: {
				variant: t,
				autoHideDuration: n
			}
		}
	}, o = i?.utils?.subjects?.getHostToHostBus?.();
	if (o) {
		o.next(a);
		return;
	}
	let s = typeof i?.getStore == "function" ? i.getStore() : null;
	s?.dispatch ? s.dispatch(a) : window.alert(r);
}
// crafterwf-widget-bundle/components/Board.tsx
var jm = U({
	packageCount: {
		id: "org.rd.plugin.crafterwf.board.packageCount",
		defaultMessage: "{total, plural, one {# package} other {# packages}}"
	},
	filteredPackageCount: {
		id: "org.rd.plugin.crafterwf.board.filteredPackageCount",
		defaultMessage: "{visible} of {total, plural, one {# package} other {# packages}}"
	},
	defaultPackageTitle: {
		id: "org.rd.plugin.crafterwf.board.defaultPackageTitle",
		defaultMessage: "New Package"
	},
	noStepSelected: {
		id: "org.rd.plugin.crafterwf.board.noStepSelected",
		defaultMessage: "No workflow step selected"
	},
	siteNotAvailable: {
		id: "org.rd.plugin.crafterwf.board.siteNotAvailable",
		defaultMessage: "Site is not available"
	},
	createPackageFailed: {
		id: "org.rd.plugin.crafterwf.board.createPackageFailed",
		defaultMessage: "Failed to create package. Check browser console."
	},
	movePackageFailedDetailed: {
		id: "org.rd.plugin.crafterwf.board.movePackageFailedDetailed",
		defaultMessage: "Failed to move package. Check browser console."
	},
	movePackageFailed: {
		id: "org.rd.plugin.crafterwf.board.movePackageFailed",
		defaultMessage: "Failed to move package."
	},
	myPackages: {
		id: "org.rd.plugin.crafterwf.board.myPackages",
		defaultMessage: "My packages"
	},
	myResponsibility: {
		id: "org.rd.plugin.crafterwf.board.myResponsibility",
		defaultMessage: "My responsibility"
	},
	refreshBoard: {
		id: "org.rd.plugin.crafterwf.board.refreshBoard",
		defaultMessage: "Refresh board"
	},
	roleSatisfiesStepRule: {
		id: "org.rd.plugin.crafterwf.board.roleSatisfiesStepRule",
		defaultMessage: "Your role satisfies this step’s role rule"
	},
	responsibleForStep: {
		id: "org.rd.plugin.crafterwf.board.responsibleForStep",
		defaultMessage: "You are responsible for {stepName}"
	},
	automaticActions: {
		id: "org.rd.plugin.crafterwf.board.automaticActions",
		defaultMessage: "Automatic actions"
	},
	automaticActionsForStep: {
		id: "org.rd.plugin.crafterwf.board.automaticActionsForStep",
		defaultMessage: "Automatic actions for {stepName}"
	},
	addPackageAriaLabel: {
		id: "org.rd.plugin.crafterwf.board.addPackageAriaLabel",
		defaultMessage: "add package"
	},
	addPackage: {
		id: "org.rd.plugin.crafterwf.board.addPackage",
		defaultMessage: "Add package"
	},
	newPackage: {
		id: "org.rd.plugin.crafterwf.board.newPackage",
		defaultMessage: "New package"
	},
	creating: {
		id: "org.rd.plugin.crafterwf.board.creating",
		defaultMessage: "Creating…"
	},
	create: {
		id: "org.rd.plugin.crafterwf.board.create",
		defaultMessage: "Create"
	},
	confirmStepActionTitle: {
		id: "org.rd.plugin.crafterwf.board.confirmStepActionTitle",
		defaultMessage: "Confirm automatic step action"
	},
	confirmStepAction: {
		id: "org.rd.plugin.crafterwf.board.confirmStepAction",
		defaultMessage: "Moving <strong>{packageName}</strong> to <strong>{stepName}</strong> will automatically perform <strong>{actionLabel}</strong> on the package’s attached content."
	},
	confirmArchiveStepAction: {
		id: "org.rd.plugin.crafterwf.board.confirmArchiveStepAction",
		defaultMessage: "Moving <strong>{packageName}</strong> to <strong>{stepName}</strong> will automatically perform <strong>{actionLabel}</strong>. The package will be removed from the board."
	},
	continueQuestion: {
		id: "org.rd.plugin.crafterwf.board.continueQuestion",
		defaultMessage: "Do you want to continue?"
	},
	moving: {
		id: "org.rd.plugin.crafterwf.board.moving",
		defaultMessage: "Moving…"
	},
	confirm: {
		id: "org.rd.plugin.crafterwf.board.confirm",
		defaultMessage: "Confirm"
	}
});
function Mm(e, t, n, r, i) {
	let a = e.find((e) => e.id === n), o = a?.cards.find((e) => e.id === t);
	return !a || !o || !e.some((e) => e.id === r) ? null : e.map((e) => {
		if (e.id === n) return {
			...e,
			cards: e.cards.filter((e) => e.id !== t)
		};
		if (e.id === r) {
			let n = [...e.cards.filter((e) => e.id !== t)];
			return n.splice(i, 0, o), {
				...e,
				cards: n
			};
		}
		return e;
	});
}
var Nm = ({ boardId: t, workflowId: n, openPackageId: r }) => {
	let i = ru(), { formatMessage: o } = W(), c = n || t, [u, f] = d(), [_, v] = d(!0), [y, b] = d(!1), [x, S] = e.useState(!1), [C, w] = e.useState(""), [D, O] = e.useState(""), [k, A] = e.useState("blue"), [ee, I] = e.useState(""), [ne, L] = e.useState(r ?? null), re = e.useRef(r ?? null), [ie, ae] = e.useState(null), z = e.useRef(null), [oe, se] = e.useState(!1), [ce, le] = e.useState(!1), [de, fe] = e.useState(null), [pe, me] = e.useState(null), he = e.useRef(!1), [ge, _e] = d({
		board: null,
		lists: null,
		currentUsername: void 0,
		currentUserGroups: []
	}), [ve, ye] = d(() => Cm(i, c));
	s(() => {
		ye(Cm(i, c));
	}, [i, c]);
	let V = (e) => {
		let t = {
			...ve,
			[e]: !ve[e]
		};
		ye(t), wm(i, c, t);
	}, be = l(() => ge.lists ? vm(ge.lists, ve, ge.currentUsername, ge.currentUserGroups) : null, [
		ge.lists,
		ge.currentUsername,
		ge.currentUserGroups,
		ve
	]), xe = ym(be), Se = ym(ge.lists), Ce = mm(ve) ? o(jm.filteredPackageCount, {
		visible: xe,
		total: Se
	}) : o(jm.packageCount, { total: Se });
	s(() => {
		r && (re.current = r, L(r));
	}, [r]), s(() => {
		if (!re.current || _ || !ge.lists?.length) return;
		let e = re.current;
		ge.lists.some((t) => t.cards.some((t) => t.id === e)) && (L(e), re.current = null);
	}, [_, ge.lists]), s(() => {
		z.current = ie;
	}, [ie]);
	let we = (e) => {
		_e((t) => ({
			...t,
			lists: e
		}));
	}, Te = (e) => {
		if (!e.destination) return;
		let t = e.draggableId, n = e.destination.droppableId, r = e.source.droppableId, i = ge.lists?.find((e) => e.id === r), a = ge.lists?.find((e) => e.id === n), s = i?.cards.find((e) => e.id === t);
		if (r === n && e.source.index === e.destination.index) return;
		let c = Em(a?.cards.map((e) => e.id) ?? [], be?.find((e) => e.id === n)?.cards.map((e) => e.id) ?? [], e.destination.index, t), l = i?.cards.findIndex((e) => e.id === t) ?? -1;
		if (r !== n && i && a && s) {
			let e = kf(i, n, o);
			if (!e.allowed) {
				Fe(e.message || o(Of));
				return;
			}
			let t = jf(a, {
				contentPaths: s.contentPaths,
				contentTypes: s.contentTypes
			}, ge.currentUserGroups, o);
			if (t.blocked) {
				Fe(t.message || o(ff));
				return;
			}
		}
		if (r !== n && a && s && of(a.actionType)) {
			let e = lf(a.actionType, o);
			if (e && ge.lists) {
				let i = Mm(ge.lists, t, r, n, c);
				i && we(i), ae({
					cardId: t,
					sourceListId: r,
					sourceIndex: l,
					targetListId: n,
					targetIndex: c,
					cardName: s.name,
					stepName: a.name,
					actionLabel: e,
					isArchiveAction: cf(a.actionType)
				});
				return;
			}
		}
		Re(t, r, n, c);
	}, Ae = () => {
		let e = ie;
		if (e && ge.lists) {
			let t = Mm(ge.lists, e.cardId, e.targetListId, e.sourceListId, e.sourceIndex);
			t && we(t);
		}
		ae(null);
	}, je = () => {
		if (!ie) return;
		let { cardId: e, sourceListId: t, targetListId: n, targetIndex: r } = ie;
		ae(null), Re(e, t, n, r, { skipOptimistic: !0 });
	}, Me = () => {
		let e = C.trim() || o(jm.defaultPackageTitle);
		ee ? Le(ee, e, D.trim(), k) : f({
			code: "1001",
			message: o(jm.noStepSelected)
		});
	}, Ne = (e) => {
		I(e), w(""), O(""), S(!0);
	}, Pe = () => {
		S(!1);
	}, Fe = a((e) => {
		Om(e);
	}, []), U = (e) => {
		let t = Uf(e, o);
		t && Fe(t);
	}, Le = (e, t, n, r) => {
		i ? (b(!0), Pf(i, e, t, n, r).subscribe({
			next: (e) => {
				b(!1), f(void 0), S(!1), w(""), O(""), U(e), Dp(), ze();
			},
			error(e) {
				console.error(e), b(!1), f(e.response?.response ?? {
					code: "?",
					message: o(jm.createPackageFailed)
				});
			}
		})) : f({
			code: "1001",
			message: o(jm.siteNotAvailable)
		});
	}, Re = (e, t, n, r, a) => {
		if (!a?.skipOptimistic && ge.lists) {
			let i = Mm(ge.lists, e, t, n, r);
			i && we(i);
		}
		se(!0), he.current = !0, Ff(i, e, n, r).subscribe({
			next: (e) => {
				se(!1), he.current = !1, U(e), ze();
			},
			error(e) {
				console.error(e), se(!1), he.current = !1;
				let t = e.response?.response ?? {
					code: "?",
					message: o(jm.movePackageFailedDetailed)
				};
				Fe(t.message || o(jm.movePackageFailed)), f(t), ze();
			}
		});
	}, ze = (e) => {
		i ? Nf(i, c).subscribe({
			next: (t) => {
				let n = Mf(t.response.result), r = n.lists, i = z.current;
				if (i) {
					let e = Mm(r, i.cardId, i.sourceListId, i.targetListId, i.targetIndex);
					e && (r = e);
				}
				f(void 0), _e({
					board: n.board,
					lists: r,
					currentUsername: n.currentUsername,
					currentUserGroups: n.currentUserGroups ?? []
				}), v(!1), e?.onSettled?.();
			},
			error(t) {
				console.error(t), v(!1), f(t.response?.response ?? {
					code: "?",
					message: o(X.unknownError)
				}), e?.onSettled?.();
			}
		}) : e?.onSettled?.();
	}, Be = () => {
		le(!0), ze({ onSettled: () => le(!1) });
	};
	s(() => {
		if (!i) return;
		v(!0), ze();
		let e = setInterval(() => {
			!z.current && !he.current && ze();
		}, 5e3);
		return () => clearInterval(e);
	}, [i, c]);
	let Ve = e.useCallback(() => {
		ze();
	}, [i, c]);
	return /* @__PURE__ */ K(T, {
		sx: (e) => ({
			position: "relative",
			display: "flex",
			flexDirection: "column",
			flex: 1,
			alignSelf: "stretch",
			width: "100%",
			minWidth: 0,
			minHeight: "100%",
			height: "100%",
			boxSizing: "border-box",
			margin: 0,
			paddingTop: e.spacing(2.5),
			paddingLeft: e.spacing(2.5),
			paddingRight: e.spacing(2),
			paddingBottom: e.spacing(2),
			bgcolor: "background.default"
		}),
		children: [
			ge.board && /* @__PURE__ */ K(De, {
				variant: "dense",
				disableGutters: !0,
				sx: (e) => ({
					px: 0,
					pt: 0,
					pb: 1,
					mb: e.spacing(2.5),
					minHeight: "auto",
					borderBottom: "1px solid",
					borderColor: "divider",
					gap: 1,
					flexShrink: 0
				}),
				children: [
					/* @__PURE__ */ G(j, {
						label: o(jm.myPackages),
						icon: ve.mine ? /* @__PURE__ */ G(p, {}) : void 0,
						onClick: () => V("mine"),
						color: ve.mine ? "primary" : "default",
						variant: ve.mine ? "filled" : "outlined"
					}),
					/* @__PURE__ */ G(j, {
						label: o(jm.myResponsibility),
						icon: ve.myResponsibility ? /* @__PURE__ */ G(p, {}) : void 0,
						onClick: () => V("myResponsibility"),
						color: ve.myResponsibility ? "primary" : "default",
						variant: ve.myResponsibility ? "filled" : "outlined"
					}),
					/* @__PURE__ */ G(T, { sx: { flexGrow: 1 } }),
					/* @__PURE__ */ G(H, {
						variant: "body2",
						color: "text.secondary",
						sx: {
							flexShrink: 0,
							display: {
								xs: "none",
								sm: "block"
							}
						},
						children: Ce
					}),
					/* @__PURE__ */ G(Oe, {
						title: o(jm.refreshBoard),
						children: /* @__PURE__ */ G(R, {
							onClick: Be,
							"aria-label": o(jm.refreshBoard),
							disabled: ce,
							sx: { flexShrink: 0 },
							children: ce ? /* @__PURE__ */ G(M, { size: 24 }) : /* @__PURE__ */ G(h, {})
						})
					})
				]
			}),
			/* @__PURE__ */ G($c, {
				onDragStart: (e) => {
					fe(e.draggableId), me(e.source.droppableId);
				},
				onDragEnd: (e) => {
					fe(null), me(null), Te(e);
				},
				children: /* @__PURE__ */ K(T, {
					sx: {
						position: "relative",
						display: "flex",
						flexDirection: "column",
						flex: 1,
						minHeight: 0,
						width: "100%",
						overflow: "hidden"
					},
					children: [
						u && /* @__PURE__ */ G(Ie, { error: u }),
						_ && !ge.lists && !u && /* @__PURE__ */ G(T, {
							sx: {
								display: "flex",
								flex: 1,
								alignItems: "center",
								justifyContent: "center",
								minHeight: 200
							},
							children: /* @__PURE__ */ G(M, { size: 32 })
						}),
						/* @__PURE__ */ G(T, {
							sx: {
								display: "flex",
								flexDirection: "row",
								flexWrap: "nowrap",
								alignItems: "stretch",
								gap: 1.5,
								minWidth: 0,
								flex: 1,
								minHeight: 0,
								overflowX: "auto",
								overflowY: "hidden",
								scrollbarWidth: "thin",
								WebkitOverflowScrolling: "touch",
								"&::-webkit-scrollbar": { height: 6 },
								"&::-webkit-scrollbar-thumb": {
									borderRadius: 6,
									backgroundColor: "action.selected"
								}
							},
							children: be && be.map((e) => {
								let t = de ? ge.lists?.flatMap((e) => e.cards).find((e) => e.id === de) : void 0, n = pe ? ge.lists?.find((e) => e.id === pe) : void 0, r = t ? Af(n, e, {
									contentPaths: t.contentPaths,
									contentTypes: t.contentTypes
								}, ge.currentUserGroups, o) : { allowed: !0 }, i = !r.allowed, a = r.message || o(Of);
								return /* @__PURE__ */ K(ue, {
									elevation: 0,
									sx: (t) => ({
										flex: "1 1 200px",
										minWidth: 176,
										maxWidth: 300,
										maxHeight: "min(70vh, 640px)",
										minHeight: 0,
										display: "flex",
										flexDirection: "column",
										p: 1.25,
										pt: 1,
										pl: 1,
										borderRadius: 2,
										border: `1px solid ${t.palette.divider}`,
										borderLeft: `4px solid ${Xp(e.color)}`,
										bgcolor: i ? t.palette.action.disabledBackground : t.palette.mode === "dark" ? "rgba(18, 18, 18, 0.94)" : "rgba(255, 255, 255, 0.92)",
										opacity: i ? .55 : 1,
										boxShadow: t.shadows[1]
									}),
									children: [
										/* @__PURE__ */ K(B, {
											direction: "row",
											alignItems: "center",
											justifyContent: "space-between",
											spacing: .5,
											sx: {
												mb: .75,
												flexShrink: 0,
												minWidth: 0,
												pr: .25
											},
											children: [
												/* @__PURE__ */ G(H, {
													variant: "subtitle2",
													component: "h2",
													sx: {
														fontWeight: 600,
														letterSpacing: .02,
														minWidth: 0,
														overflow: "hidden",
														textOverflow: "ellipsis",
														whiteSpace: "nowrap"
													},
													children: e.name
												}),
												gm(e, ge.currentUserGroups) && /* @__PURE__ */ G(Oe, {
													arrow: !0,
													placement: "top",
													enterDelay: 200,
													title: o(jm.roleSatisfiesStepRule),
													children: /* @__PURE__ */ G(m, {
														"aria-label": o(jm.responsibleForStep, { stepName: e.name }),
														sx: (e) => ({
															flexShrink: 0,
															fontSize: 17,
															color: e.palette.text.secondary
														})
													})
												}),
												of(e.actionType) && /* @__PURE__ */ G(Oe, {
													arrow: !0,
													placement: "top",
													enterDelay: 200,
													title: /* @__PURE__ */ K(B, {
														component: "span",
														spacing: .25,
														sx: { py: .25 },
														children: [/* @__PURE__ */ G(H, {
															component: "span",
															variant: "caption",
															sx: {
																fontWeight: 600,
																display: "block"
															},
															children: o(jm.automaticActions)
														}), uf(e.actionType, o).map((e) => /* @__PURE__ */ K(H, {
															component: "span",
															variant: "caption",
															sx: { display: "block" },
															children: ["• ", e]
														}, e))]
													}),
													children: /* @__PURE__ */ G(R, {
														size: "small",
														"aria-label": o(jm.automaticActionsForStep, { stepName: e.name }),
														sx: (e) => ({
															flexShrink: 0,
															p: .35,
															color: e.palette.text.secondary,
															"&:hover": {
																color: e.palette.primary.main,
																bgcolor: "action.hover"
															}
														}),
														children: /* @__PURE__ */ G(g, { sx: { fontSize: 17 } })
													})
												})
											]
										}),
										i && /* @__PURE__ */ G(H, {
											variant: "caption",
											color: "text.secondary",
											sx: {
												mb: .75,
												px: .25,
												lineHeight: 1.3
											},
											children: a
										}),
										/* @__PURE__ */ G(nu, {
											droppableId: e.id,
											isDropDisabled: i,
											children: (t) => /* @__PURE__ */ K(T, {
												sx: (e) => ({
													flex: 1,
													minHeight: 0,
													display: "flex",
													flexDirection: "column",
													[`.${ke.root}:not(:last-child)`]: { mb: 1 },
													overflowY: "auto",
													overflowX: "hidden",
													pr: .5,
													scrollbarWidth: "thin",
													"&::-webkit-scrollbar": { width: 6 },
													"&::-webkit-scrollbar-thumb": {
														borderRadius: 8,
														backgroundColor: e.palette.mode === "dark" ? e.palette.grey[700] : e.palette.grey[400]
													}
												}),
												...t.droppableProps,
												ref: t.innerRef,
												children: [e.cards && e.cards.map((e, t) => /* @__PURE__ */ G(Jl, {
													draggableId: e.id,
													index: t,
													children: (t) => /* @__PURE__ */ K("div", {
														ref: t.innerRef,
														...t.draggableProps,
														...t.dragHandleProps,
														children: [/* @__PURE__ */ G(T, {
															sx: { py: .25 },
															children: /* @__PURE__ */ G(fm, {
																card: e,
																detailsOpen: ne === e.id,
																onDetailsOpen: () => L(e.id),
																onDetailsClose: () => L(null),
																onPackageChanged: Ve
															})
														}), t.placeholder]
													})
												}, e.id)), /* @__PURE__ */ G(T, {
													sx: {
														minHeight: 12,
														flexShrink: 0
													},
													"aria-hidden": !0
												})]
											})
										}),
										e.allowAddPackage && /* @__PURE__ */ G(E, {
											size: "small",
											variant: "text",
											"aria-label": o(jm.addPackageAriaLabel),
											onClick: () => Ne(e.id),
											sx: (e) => ({
												flexShrink: 0,
												alignSelf: "stretch",
												mt: "auto",
												py: .75,
												borderTop: `1px solid ${e.palette.divider}`,
												borderRadius: 0,
												justifyContent: "flex-start",
												fontWeight: 600
											}),
											children: o(jm.addPackage)
										})
									]
								}, e.id);
							})
						})
					]
				})
			}),
			/* @__PURE__ */ K(N, {
				open: x,
				onClose: Pe,
				fullWidth: !0,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ G(te, { children: o(jm.newPackage) }),
					/* @__PURE__ */ G(F, { children: /* @__PURE__ */ K(B, {
						spacing: 2,
						sx: { mt: 1 },
						children: [/* @__PURE__ */ G(Ee, {
							value: C,
							onChange: (e) => w(e.target.value),
							label: o(X.title),
							placeholder: o(jm.newPackage),
							variant: "outlined",
							fullWidth: !0,
							autoFocus: !0
						}), /* @__PURE__ */ G(Ee, {
							value: D,
							onChange: (e) => O(e.target.value),
							label: o(X.description),
							variant: "outlined",
							fullWidth: !0,
							multiline: !0,
							minRows: 2
						})]
					}) }),
					/* @__PURE__ */ K(P, { children: [/* @__PURE__ */ G(E, {
						onClick: Pe,
						disabled: y,
						children: o(X.cancel)
					}), /* @__PURE__ */ G(E, {
						onClick: Me,
						disabled: y,
						children: o(y ? jm.creating : jm.create)
					})] })
				]
			}),
			/* @__PURE__ */ K(N, {
				open: !!ie,
				onClose: Ae,
				fullWidth: !0,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ G(te, { children: o(jm.confirmStepActionTitle) }),
					/* @__PURE__ */ K(F, { children: [/* @__PURE__ */ G(H, {
						variant: "body1",
						sx: { mt: .5 },
						children: o(ie?.isArchiveAction ? jm.confirmArchiveStepAction : jm.confirmStepAction, {
							packageName: ie?.cardName,
							stepName: ie?.stepName,
							actionLabel: ie?.actionLabel,
							strong: (e) => /* @__PURE__ */ G("strong", { children: e })
						})
					}), /* @__PURE__ */ G(H, {
						variant: "body2",
						color: "text.secondary",
						sx: { mt: 1.5 },
						children: o(jm.continueQuestion)
					})] }),
					/* @__PURE__ */ K(P, { children: [/* @__PURE__ */ G(E, {
						onClick: Ae,
						disabled: oe,
						children: o(X.cancel)
					}), /* @__PURE__ */ G(E, {
						onClick: je,
						variant: "contained",
						disabled: oe,
						children: o(oe ? jm.moving : jm.confirm)
					})] })
				]
			})
		]
	});
}, Pm = "@mui/icons-material/AccountTreeOutlined";
function Fm(e) {
	let t = e.icon;
	return t?.id?.trim() ? t.id : Pm;
}
function Im(e) {
	let t = Ne(), n = ru(), { formatMessage: r } = W(), i = r(X.workflow), o = Fm(e), [c, l] = d([]), [u, f] = d(!1), [p, m] = d(!1), h = a(() => {
		n ? (f(!0), lp(n).subscribe({
			next(e) {
				l(e.response?.result?.workflows ?? []), f(!1);
			},
			error(e) {
				console.error(e), l([]), f(!1);
			}
		})) : l([]);
	}, [n]);
	s(() => {
		h();
	}, [h]);
	let g = (e) => {
		wp(t, e.name, { workflowId: e.id });
	}, _ = c.length === 1 ? c[0] : null, v = c.length > 1, y = _ ? _.name : i;
	return /* @__PURE__ */ K(Ze, { children: [/* @__PURE__ */ G(Ct, {
		icon: { id: o },
		title: y,
		disabled: u,
		onClick: () => {
			u || (_ ? g(_) : v ? m((e) => !e) : wp(t, i, { workflowId: "" }));
		},
		onSecondaryActionClick: v ? () => {
			v && m((e) => !e);
		} : void 0,
		secondaryActionIcon: v ? /* @__PURE__ */ G(lt, { sx: {
			transform: p ? "rotate(90deg)" : "rotate(0deg)",
			transition: "transform 0.2s"
		} }) : /* @__PURE__ */ G(bt, {})
	}), v && /* @__PURE__ */ G(xt, {
		in: p,
		timeout: "auto",
		unmountOnExit: !0,
		children: /* @__PURE__ */ G(Ge, {
			disablePadding: !0,
			dense: !0,
			children: c.map((e) => /* @__PURE__ */ G(St, {
				sx: {
					pl: 5,
					py: .75
				},
				onClick: () => g(e),
				children: /* @__PURE__ */ G(qe, {
					primary: e.name,
					primaryTypographyProps: {
						variant: "body2",
						noWrap: !0
					}
				})
			}, e.id))
		})
	})] });
}
// crafterwf-widget-bundle/utils/studioReduxStore.ts
function Lm() {
	return window.craftercms;
}
function Rm() {
	if (typeof window > "u") return null;
	let e = Lm();
	return typeof e?.getStore == "function" ? e.getStore() ?? null : null;
}
function zm(e) {
	return vp(e) || ((Rm()?.getState?.())?.sites?.active?.trim() ?? "");
}
// crafterwf-widget-bundle/utils/studioPreview.ts
function Bm() {
	return Pe((e) => e.preview?.guest?.path);
}
function Vm() {
	return (Rm()?.getState?.())?.preview?.icePanelStack ?? [];
}
function Hm(e, t) {
	return e[e.length - 1]?.configuration?.widgets?.[0]?.id === t;
}
function Um(e, t, n) {
	let r = window.craftercms;
	if (!r?.libs?.ReduxToolkit?.createAction || !r?.utils?.state?.createToolsPanelPage) throw Error("CrafterCMS Studio API not available. Ensure the plugin is loaded within Studio.");
	let { createAction: i } = r.libs.ReduxToolkit, { createToolsPanelPage: a } = r.utils.state, o = i("BATCH_ACTIONS"), s = i("EDIT_MODE_CHANGED"), c = i("PUSH_ICE_PANEL_PAGE"), l = i("POP_ICE_PANEL_PAGE"), u = Vm();
	return Hm(u, t) ? s({ editMode: !0 }) : o([
		s({ editMode: !0 }),
		...u.map(() => l()),
		c(a(e, [bp(t, n)], "icePanel"))
	]);
}
// crafterwf-widget-bundle/components/contentComments/ContentCommentsPanel.tsx
var Wm = U({
	loadError: {
		id: "org.rd.plugin.crafterwf.contentCommentsPanel.loadError",
		defaultMessage: "Unable to load comments."
	},
	noContentInPreview: {
		id: "org.rd.plugin.crafterwf.contentCommentsPanel.noContentInPreview",
		defaultMessage: "Open a content item in preview to see comments."
	},
	pageComments: {
		id: "org.rd.plugin.crafterwf.contentCommentsPanel.pageComments",
		defaultMessage: "Page comments"
	},
	workflowCards: {
		id: "org.rd.plugin.crafterwf.contentCommentsPanel.workflowCards",
		defaultMessage: "Workflow cards"
	}
});
function Gm(e) {
	if (e) return Xp(e) || e;
}
var Km = () => {
	let e = ru(), t = Bm(), { formatMessage: n } = W(), [r, i] = d([]), [o, c] = d([]), [l, u] = d(!1), [f, p] = d(null), [m, h] = d(!1), [g, b] = d(!1), x = a(() => {
		!e || !t ? (i([]), c([])) : (u(!0), p(null), Zf(e, t, !0, g).subscribe({
			next(n) {
				let r = n.response?.result;
				i(r?.contentComments ?? []);
				let a = r?.packages ?? [];
				c(a), a.length === 1 && h(a[0].workflowPackageId), u(!1), tm(e, t), $p();
			},
			error(e) {
				console.error(e), p(n(Wm.loadError)), i([]), c([]), u(!1);
			}
		}));
	}, [
		t,
		n,
		e,
		g
	]);
	s(() => {
		x();
	}, [x]);
	let S = () => {
		e && t && Qf(e, Xf.CONTENT, t, !0, g).subscribe({
			next(e) {
				i(e.response?.result?.comments ?? []);
			},
			error(e) {
				console.error(e);
			}
		});
	}, C = (t) => {
		$f(e, t, !0, g).subscribe({
			next(e) {
				let n = e.response?.result?.comments ?? [];
				c((e) => e.map((e) => e.workflowPackageId === t ? {
					...e,
					comments: n
				} : e));
			},
			error(e) {
				console.error(e);
			}
		});
	}, w = (n, r) => {
		t && np(e, t, n, r).subscribe({
			next() {
				S(), $p();
			},
			error(e) {
				console.error(e);
			}
		});
	}, E = (t, n, r) => {
		tp(e, t, n, r).subscribe({
			next() {
				C(t), $p();
			},
			error(e) {
				console.error(e);
			}
		});
	}, D = (t, n) => {
		rp(e, t, n).subscribe({
			next() {
				S(), o.forEach((e) => C(e.workflowPackageId)), $p();
			},
			error(e) {
				console.error(e);
			}
		});
	}, O = (t, n) => {
		ip(e, t, n).subscribe({
			next() {
				S(), o.forEach((e) => C(e.workflowPackageId)), $p();
			},
			error(e) {
				console.error(e);
			}
		});
	}, k = (e) => {
		b(e);
	}, A = o.length > 0;
	return /* @__PURE__ */ G(B, {
		spacing: 1.5,
		sx: {
			p: 2,
			minWidth: 0
		},
		children: t ? l ? /* @__PURE__ */ G(T, {
			sx: {
				display: "flex",
				justifyContent: "center",
				pt: 2,
				pb: 4
			},
			children: /* @__PURE__ */ G(M, { size: 28 })
		}) : f ? /* @__PURE__ */ G(H, {
			variant: "body2",
			color: "error",
			children: f
		}) : /* @__PURE__ */ K(Ze, { children: [/* @__PURE__ */ K(B, {
			spacing: .75,
			children: [/* @__PURE__ */ G(H, {
				variant: "caption",
				color: "text.secondary",
				sx: {
					fontWeight: 600,
					letterSpacing: .06,
					textTransform: "uppercase"
				},
				children: n(Wm.pageComments)
			}), /* @__PURE__ */ G(bd, {
				compact: !0,
				comments: r,
				onAddComment: w,
				onResolveComment: D,
				onArchiveComment: O,
				showArchived: g,
				onShowArchivedChange: k
			})]
		}), A && /* @__PURE__ */ K(Ze, { children: [
			/* @__PURE__ */ G(I, { flexItem: !0 }),
			/* @__PURE__ */ G(H, {
				variant: "caption",
				color: "text.secondary",
				sx: {
					fontWeight: 600,
					letterSpacing: .06,
					textTransform: "uppercase"
				},
				children: n(Wm.workflowCards)
			}),
			o.map((e) => {
				let t = m === e.workflowPackageId, n = e.comments?.length ?? 0, r = Gm(e.coverColor);
				return /* @__PURE__ */ K(_, {
					expanded: t,
					onChange: (t, n) => h(n ? e.workflowPackageId : !1),
					disableGutters: !0,
					sx: {
						border: 1,
						borderColor: "divider",
						borderRadius: "8px !important",
						"&:before": { display: "none" },
						overflow: "hidden"
					},
					children: [/* @__PURE__ */ G(y, {
						expandIcon: /* @__PURE__ */ G(lt, {}),
						sx: {
							minHeight: 48,
							px: 1.25,
							"& .MuiAccordionSummary-content": { my: .75 }
						},
						children: /* @__PURE__ */ K(B, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							sx: {
								minWidth: 0,
								pr: .5
							},
							children: [
								r && /* @__PURE__ */ G(T, { sx: {
									width: 8,
									height: 8,
									borderRadius: "50%",
									bgcolor: r,
									flexShrink: 0
								} }),
								/* @__PURE__ */ K(B, {
									spacing: .15,
									sx: {
										minWidth: 0,
										flex: 1
									},
									children: [/* @__PURE__ */ G(H, {
										variant: "body2",
										fontWeight: 600,
										noWrap: !0,
										children: e.title
									}), e.workflowStepName && /* @__PURE__ */ G(H, {
										variant: "caption",
										color: "text.secondary",
										noWrap: !0,
										children: e.workflowStepName
									})]
								}),
								/* @__PURE__ */ G(j, {
									label: n,
									size: "small",
									variant: "outlined",
									sx: {
										height: 22,
										flexShrink: 0
									}
								})
							]
						})
					}), /* @__PURE__ */ G(v, {
						sx: {
							pt: 0,
							px: 1.25,
							pb: 1.25
						},
						children: /* @__PURE__ */ G(bd, {
							compact: !0,
							comments: e.comments ?? [],
							onAddComment: (t, n) => E(e.workflowPackageId, t, n),
							onResolveComment: D,
							onArchiveComment: O,
							showArchived: g,
							onShowArchivedChange: k
						})
					})]
				}, e.workflowPackageId);
			})
		] })] }) : /* @__PURE__ */ G(H, {
			variant: "body2",
			color: "text.secondary",
			children: n(Wm.noContentInPreview)
		})
	});
};
// crafterwf-widget-bundle/i18n/useWidgetTitle.ts
function qm(e, t) {
	let { formatMessage: n } = W();
	return typeof e == "string" && e.trim() ? e : e && typeof e == "object" && "id" in e ? n(e) : n(t);
}
// crafterwf-widget-bundle/utils/toolbarBadge.tsx
var Jm = { "& .MuiBadge-badge": {
	fontSize: "0.65rem",
	fontWeight: 600,
	minWidth: 16,
	height: 16,
	padding: "0 4px",
	boxShadow: "0 0 0 2px var(--mui-palette-background-paper, #fff)"
} }, Ym = { "& .MuiBadge-badge": {
	minWidth: 8,
	width: 8,
	height: 8,
	padding: 0,
	fontSize: 0,
	lineHeight: 0,
	boxShadow: "0 0 0 2px var(--mui-palette-background-paper, #fff)"
} };
function Xm(e) {
	let t = e;
	return {
		...e,
		...Ym,
		"& .MuiBadge-badge": {
			...t?.["& .MuiBadge-badge"] ?? {},
			...Ym["& .MuiBadge-badge"]
		}
	};
}
function Zm({ count: e = 0, overdueCount: t = 0, color: n = "error", max: r = 99, sx: i, children: a, ...o }) {
	let s = t > 0;
	return !s && !(e > 0) ? /* @__PURE__ */ G(Ze, { children: a }) : s ? /* @__PURE__ */ G(w, {
		badgeContent: t,
		color: n,
		max: r,
		overlap: "circular",
		sx: {
			...Jm,
			...i
		},
		...o,
		children: a
	}) : /* @__PURE__ */ G(w, {
		variant: "dot",
		color: n,
		overlap: "circular",
		sx: Xm(i),
		...o,
		children: a
	});
}
// crafterwf-widget-bundle/components/contentComments/ContentCommentsToolbarButton.tsx
var Qm = "org.rd.plugin.crafterwf.contentCommentsPanel", $m = U({
	title: {
		id: "org.rd.plugin.crafterwf.contentCommentsToolbarButton.title",
		defaultMessage: "Comments"
	},
	noPageInPreview: {
		id: "org.rd.plugin.crafterwf.contentCommentsToolbarButton.noPageInPreview",
		defaultMessage: "Open a page in preview to see comments"
	}
});
function eh(e) {
	let t = Ne(), n = ru(), r = Bm(), { formatMessage: i } = W(), o = qm(e.title, $m.title), [c, l] = d(0), [u, f] = d(0), [p, m] = d(), [h, g] = d();
	s(() => {
		let e = st().subscribe({
			next(e) {
				m(e?.id), g(e?.username);
			},
			error(e) {
				console.error(e);
			}
		});
		return () => e.unsubscribe();
	}, []);
	let _ = a(() => {
		!n || !r ? (l(0), f(0)) : Zf(n, r, !0, !1).subscribe({
			next(e) {
				let t = e.response?.result, i = am(om(t?.contentComments ?? [], t?.packages ?? []), p, h, n, r);
				l(i.unreadCount), f(i.mentionCount);
			},
			error(e) {
				console.error(e);
			}
		});
	}, [
		r,
		p,
		h,
		n
	]);
	s(() => {
		_();
		let e = window.setInterval(_, 3e4), t = () => _();
		return window.addEventListener(Qp, t), () => {
			window.clearInterval(e), window.removeEventListener(Qp, t);
		};
	}, [_]);
	let v = () => {
		n && r && (tm(n, r), l(0), f(0)), t(Um(o, Qm, n ?? void 0)), _();
	};
	return /* @__PURE__ */ G(Oe, {
		title: r ? o : i($m.noPageInPreview),
		children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
			"aria-label": o,
			size: "large",
			disabled: !r,
			...e,
			onClick: v,
			children: /* @__PURE__ */ G(Zm, {
				count: c,
				overdueCount: u,
				color: u > 0 ? "error" : "primary",
				children: /* @__PURE__ */ G(wt, {})
			})
		}) })
	});
}
// crafterwf-widget-bundle/api/notificationApi.ts
var th = "crafterwf:notifications-updated";
function nh() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(th));
}
function rh(e, t = !1, n = !0, r = !1, i = !0) {
	return qd(`${Z}/notification/list.json?siteId=${encodeURIComponent(e)}&unreadOnly=${t ? "true" : "false"}&includeResolved=${n ? "true" : "false"}&includeArchived=${r ? "true" : "false"}&markDisplayedAsRead=${i ? "true" : "false"}`);
}
function ih(e) {
	return qd(`${Z}/notification/unread-count.json?siteId=${encodeURIComponent(e)}`);
}
function ah(e, t, n) {
	return Jd(`${Z}/notification/resolve.json?siteId=${encodeURIComponent(e)}&notificationId=${encodeURIComponent(t)}&resolved=${n ? "true" : "false"}`);
}
function oh(e, t, n) {
	return Jd(`${Z}/notification/archive.json?siteId=${encodeURIComponent(e)}&notificationId=${encodeURIComponent(t)}&archived=${n ? "true" : "false"}`);
}
function sh(e) {
	return qd(`${Z}/notification/preferences/get.json?siteId=${encodeURIComponent(e)}`);
}
function ch(e, t) {
	return Jd(`${Z}/notification/preferences/save.json?siteId=${encodeURIComponent(e)}&deliveryMode=${encodeURIComponent(t.deliveryMode)}&summaryTime=${encodeURIComponent(t.summaryTime ?? "")}&emailEnabled=${t.emailEnabled ? "true" : "false"}`);
}
// crafterwf-widget-bundle/api/pluginErrorMessages.ts
var lh = U({
	MISSING_PARAMETER: {
		id: "org.rd.plugin.crafterwf.apiError.MISSING_PARAMETER",
		defaultMessage: "The request is missing the value {name}."
	},
	INVALID_PARAMETER: {
		id: "org.rd.plugin.crafterwf.apiError.INVALID_PARAMETER",
		defaultMessage: "The value {name} has an invalid format."
	},
	PACKAGE_NOT_FOUND: {
		id: "org.rd.plugin.crafterwf.apiError.PACKAGE_NOT_FOUND",
		defaultMessage: "The package no longer exists."
	},
	INTERNAL_ERROR: {
		id: "org.rd.plugin.crafterwf.apiError.INTERNAL_ERROR",
		defaultMessage: "The request failed unexpectedly."
	},
	unknown: {
		id: "org.rd.plugin.crafterwf.apiError.unknown",
		defaultMessage: "The request failed. Reference: {requestId}"
	}
}), uh = {
	MISSING_PARAMETER: lh.MISSING_PARAMETER,
	INVALID_PARAMETER: lh.INVALID_PARAMETER,
	PACKAGE_NOT_FOUND: lh.PACKAGE_NOT_FOUND
};
function dh(e, t) {
	let n = uh[e.code];
	return n ? t(n, e.params) : e.requestId ? t(lh.unknown, { requestId: e.requestId }) : t(lh[xd]);
}
// crafterwf-widget-bundle/utils/notificationNavigation.ts
var fh = U({
	targetContent: {
		id: "org.rd.plugin.crafterwf.notificationNavigation.targetContent",
		defaultMessage: "Content"
	},
	targetWorkflowPackage: {
		id: "org.rd.plugin.crafterwf.notificationNavigation.targetWorkflowPackage",
		defaultMessage: "Workflow Package"
	},
	open: {
		id: "org.rd.plugin.crafterwf.notificationNavigation.open",
		defaultMessage: "Open"
	}
}), ph = {
	CONTENT: Xf.CONTENT,
	WORKFLOW_PACKAGE: Xf.WORKFLOW_PACKAGE
};
function mh(e, t) {
	switch (e) {
		case ph.CONTENT: return t(fh.targetContent);
		case ph.WORKFLOW_PACKAGE: return t(fh.targetWorkflowPackage);
		default: return e || null;
	}
}
function hh(e, t) {
	return e.targetTitle ? e.targetTitle : e.targetId ? e.targetId : t(fh.open);
}
function gh(e) {
	return !!(e.targetType && e.targetId);
}
function _h(e, t, n, r, i, a) {
	let { targetType: o, targetId: s, targetWorkflowId: c } = n;
	if (o && s && t) switch (o) {
		case ph.CONTENT:
			a ? a(s, n.targetTitle || s) : i(s, n.targetTitle || s);
			break;
		case ph.WORKFLOW_PACKAGE: c ? Tp(e, c, s) : Kf(t, s).subscribe({
			next(t) {
				let n = t?.workflowPackage?.workflowId;
				n && Tp(e, n, s);
			},
			error(e) {
				Om(dh(e, r));
			}
		});
	}
}
// crafterwf-widget-bundle/components/notifications/NotificationsPanel.tsx
var vh = U({
	loadSettingsError: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.loadSettingsError",
		defaultMessage: "Unable to load email settings."
	},
	loadNotificationsError: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.loadNotificationsError",
		defaultMessage: "Unable to load notifications."
	},
	saveSettingsError: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.saveSettingsError",
		defaultMessage: "Unable to save email settings."
	},
	emailDelivery: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.emailDelivery",
		defaultMessage: "Email delivery"
	},
	emailDeliveryDescription: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.emailDeliveryDescription",
		defaultMessage: "Uses the same Crafter Studio SMTP settings as publish/review emails. Custom HTML messages for mentions."
	},
	sendEmail: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.sendEmail",
		defaultMessage: "Send email for workflow notifications"
	},
	delivery: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.delivery",
		defaultMessage: "Delivery"
	},
	deliveryImmediate: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.deliveryImmediate",
		defaultMessage: "Immediate"
	},
	deliveryDailySummary: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.deliveryDailySummary",
		defaultMessage: "Daily summary (coming soon)"
	},
	summaryTime: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.summaryTime",
		defaultMessage: "Summary time"
	},
	summaryTimeHelper: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.summaryTimeHelper",
		defaultMessage: "Daily digest is not sent yet; immediate email is used until digest is implemented."
	},
	saving: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.saving",
		defaultMessage: "Saving…"
	},
	saveEmailSettings: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.saveEmailSettings",
		defaultMessage: "Save email settings"
	},
	noNotifications: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.noNotifications",
		defaultMessage: "No notifications."
	},
	openInInspectMode: {
		id: "org.rd.plugin.crafterwf.notificationsPanel.openInInspectMode",
		defaultMessage: "Open in inspect mode"
	}
});
function yh(e, t) {
	if (!e) return "";
	let n = new Date(e);
	return Number.isNaN(n.getTime()) ? e : n.toLocaleString(t);
}
var bh = () => {
	let e = ru(), t = Ne(), { previewPath: n, inspectPath: r } = Ru(), { formatMessage: i, locale: o } = W(), [c, l] = d([]), [u, f] = d(!1), [p, m] = d(null), [h, g] = d(!1), [_, v] = d(null), [y, b] = d(!1), [x, S] = d(!1), [C, w] = d(null), D = a(() => {
		e ? (b(!0), w(null), sh(e).subscribe({
			next(e) {
				v(e.response?.result ?? null), b(!1);
			},
			error(e) {
				console.error(e), v(null), b(!1), w(i(vh.loadSettingsError));
			}
		})) : v(null);
	}, [i, e]), O = a(() => {
		e ? (f(!0), m(null), rh(e, !1, !0, h, !0).subscribe({
			next(e) {
				l(e.response?.result?.notifications ?? []), f(!1), nh();
			},
			error(e) {
				console.error(e), m(i(vh.loadNotificationsError)), l([]), f(!1);
			}
		})) : l([]);
	}, [
		i,
		h,
		e
	]);
	s(() => {
		O();
	}, [O]), s(() => {
		D();
	}, [D]);
	let k = () => {
		e && _ && (S(!0), w(null), ch(e, {
			deliveryMode: _.deliveryMode,
			summaryTime: _.summaryTime,
			emailEnabled: _.emailEnabled
		}).subscribe({
			next(e) {
				v(e.response?.result ?? _), S(!1);
			},
			error(e) {
				console.error(e), S(!1), w(i(vh.saveSettingsError));
			}
		}));
	}, A = (a) => {
		gh(a) && _h(t, e, a, i, n, r);
	}, N = (t, n) => {
		ah(e, t, n).subscribe({
			next() {
				O();
			},
			error(e) {
				console.error(e);
			}
		});
	}, P = (t, n) => {
		oh(e, t, n).subscribe({
			next() {
				O();
			},
			error(e) {
				console.error(e);
			}
		});
	}, F = u && c.length === 0;
	return /* @__PURE__ */ K(B, {
		spacing: 1.5,
		sx: {
			p: 2,
			minWidth: 0
		},
		children: [
			/* @__PURE__ */ K(T, {
				sx: {
					p: 1.25,
					borderRadius: 1,
					bgcolor: "background.paper",
					border: "1px solid",
					borderColor: "divider"
				},
				children: [
					/* @__PURE__ */ G(H, {
						variant: "body2",
						fontWeight: 600,
						sx: { mb: .75 },
						children: i(vh.emailDelivery)
					}),
					/* @__PURE__ */ G(H, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							display: "block",
							mb: 1
						},
						children: i(vh.emailDeliveryDescription)
					}),
					y && !_ ? /* @__PURE__ */ G(M, { size: 20 }) : _ ? /* @__PURE__ */ K(B, {
						spacing: 1,
						children: [
							/* @__PURE__ */ G(L, {
								control: /* @__PURE__ */ G(ge, {
									size: "small",
									checked: _.emailEnabled,
									onChange: (e, t) => v((e) => e && {
										...e,
										emailEnabled: t
									})
								}),
								label: i(vh.sendEmail)
							}),
							/* @__PURE__ */ K(Ee, {
								select: !0,
								size: "small",
								fullWidth: !0,
								label: i(vh.delivery),
								value: _.deliveryMode,
								disabled: !_.emailEnabled,
								onChange: (e) => v((t) => t && {
									...t,
									deliveryMode: e.target.value
								}),
								children: [/* @__PURE__ */ G(le, {
									value: "immediate",
									children: i(vh.deliveryImmediate)
								}), /* @__PURE__ */ G(le, {
									value: "daily_summary",
									children: i(vh.deliveryDailySummary)
								})]
							}),
							_.deliveryMode === "daily_summary" && /* @__PURE__ */ G(Ee, {
								size: "small",
								fullWidth: !0,
								label: i(vh.summaryTime),
								placeholder: "09:00",
								value: _.summaryTime ?? "",
								disabled: !_.emailEnabled,
								onChange: (e) => v((t) => t && {
									...t,
									summaryTime: e.target.value
								}),
								helperText: i(vh.summaryTimeHelper)
							}),
							/* @__PURE__ */ G(E, {
								size: "small",
								variant: "outlined",
								disabled: x,
								onClick: k,
								sx: { alignSelf: "flex-start" },
								children: i(x ? vh.saving : vh.saveEmailSettings)
							})
						]
					}) : null,
					C && /* @__PURE__ */ G(H, {
						variant: "caption",
						color: "error",
						sx: {
							display: "block",
							mt: .75
						},
						children: C
					})
				]
			}),
			F ? /* @__PURE__ */ G(T, {
				sx: {
					display: "flex",
					justifyContent: "center",
					pt: 2.5,
					pb: 4
				},
				children: /* @__PURE__ */ G(M, { size: 28 })
			}) : p ? /* @__PURE__ */ G(H, {
				variant: "body2",
				color: "error",
				children: p
			}) : c.length === 0 ? /* @__PURE__ */ G(H, {
				variant: "body2",
				color: "text.secondary",
				sx: { py: 1 },
				children: i(vh.noNotifications)
			}) : /* @__PURE__ */ G(B, {
				spacing: .75,
				children: c.map((e) => {
					let t = mh(e.targetType, i), n = hh(e, i), r = gh(e);
					return /* @__PURE__ */ K(T, {
						sx: {
							p: 1.25,
							borderRadius: 1,
							bgcolor: e.archived ? "action.disabledBackground" : "action.hover",
							opacity: e.archived ? .85 : 1,
							minWidth: 0
						},
						children: [
							/* @__PURE__ */ K(B, {
								direction: "row",
								spacing: .75,
								alignItems: "center",
								flexWrap: "wrap",
								sx: { mb: .35 },
								children: [
									/* @__PURE__ */ G(H, {
										variant: "body2",
										fontWeight: 500,
										sx: {
											flex: 1,
											minWidth: 0
										},
										children: e.title
									}),
									e.resolved && /* @__PURE__ */ G(j, {
										label: i(X.resolved),
										size: "small",
										color: "success",
										variant: "outlined",
										sx: {
											height: 20,
											fontSize: "0.65rem"
										}
									}),
									e.archived && /* @__PURE__ */ G(j, {
										label: i(X.archived),
										size: "small",
										variant: "outlined",
										sx: {
											height: 20,
											fontSize: "0.65rem"
										}
									})
								]
							}),
							e.message && /* @__PURE__ */ G(H, {
								variant: "body2",
								color: "text.secondary",
								sx: {
									whiteSpace: "pre-wrap",
									wordBreak: "break-word",
									mb: .5
								},
								children: e.message
							}),
							t && e.targetId && /* @__PURE__ */ K(H, {
								variant: "caption",
								component: "div",
								sx: {
									display: "block",
									mb: .5,
									wordBreak: "break-word"
								},
								children: [/* @__PURE__ */ K(T, {
									component: "span",
									color: "text.secondary",
									children: [
										t,
										":",
										" "
									]
								}), r ? /* @__PURE__ */ G(T, {
									component: "button",
									type: "button",
									title: e.targetType === "content" ? i(vh.openInInspectMode) : void 0,
									onClick: () => A(e),
									sx: {
										display: "inline",
										p: 0,
										border: "none",
										background: "none",
										font: "inherit",
										fontSize: "inherit",
										lineHeight: "inherit",
										color: "primary.main",
										cursor: "pointer",
										fontWeight: 600,
										textDecoration: "underline",
										textUnderlineOffset: 2,
										wordBreak: "break-all",
										"&:hover": { color: "primary.dark" }
									},
									children: n
								}) : /* @__PURE__ */ G(T, {
									component: "span",
									color: "text.secondary",
									children: n
								})]
							}),
							/* @__PURE__ */ G(H, {
								variant: "caption",
								color: "text.secondary",
								children: yh(e.createdOn, o)
							}),
							!e.archived && /* @__PURE__ */ K(B, {
								direction: "row",
								spacing: 1,
								sx: {
									mt: .75,
									flexWrap: "wrap"
								},
								children: [/* @__PURE__ */ G(E, {
									size: "small",
									sx: {
										px: 0,
										minWidth: 0
									},
									onClick: () => N(e.id, !e.resolved),
									children: e.resolved ? i(X.reopen) : i(X.resolve)
								}), /* @__PURE__ */ G(E, {
									size: "small",
									sx: {
										px: 0,
										minWidth: 0
									},
									onClick: () => P(e.id, !0),
									children: i(X.archive)
								})]
							}),
							e.archived && /* @__PURE__ */ G(E, {
								size: "small",
								sx: {
									mt: .75,
									px: 0,
									minWidth: 0
								},
								onClick: () => P(e.id, !1),
								children: i(X.restore)
							})
						]
					}, e.id);
				})
			}),
			!F && !p && /* @__PURE__ */ G(E, {
				size: "small",
				sx: {
					alignSelf: "flex-start",
					px: 0,
					minWidth: 0
				},
				onClick: () => g((e) => !e),
				children: i(h ? X.hideArchived : X.showArchived)
			})
		]
	});
}, xh = "org.rd.plugin.crafterwf.notificationsPanel", Sh = U({ title: {
	id: "org.rd.plugin.crafterwf.notificationsToolbarButton.title",
	defaultMessage: "Notifications"
} });
function Ch(e) {
	let t = Ne(), n = ru(), r = qm(e.title, Sh.title), [i, o] = d(0), c = a(() => {
		n ? ih(n).subscribe({
			next(e) {
				o(e.response?.result?.unreadCount ?? 0);
			},
			error(e) {
				console.error(e);
			}
		}) : o(0);
	}, [n]);
	s(() => {
		c();
		let e = window.setInterval(c, 3e4), t = () => c();
		return window.addEventListener(th, t), () => {
			window.clearInterval(e), window.removeEventListener(th, t);
		};
	}, [c]);
	let l = () => {
		t(Um(r, xh, n ?? void 0)), c();
	};
	return /* @__PURE__ */ G(Oe, {
		title: r,
		children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
			"aria-label": r,
			size: "large",
			...e,
			onClick: l,
			children: /* @__PURE__ */ G(Zm, {
				count: i,
				overdueCount: 0,
				color: "error",
				children: /* @__PURE__ */ G(Tt, {})
			})
		}) })
	});
}
// crafterwf-widget-bundle/components/activeWorkflows/ActiveWorkflowsToolbarButton.tsx
var wh = U({
	title: {
		id: "org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.title",
		defaultMessage: "Page packages"
	},
	startWorkflowFailed: {
		id: "org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.startWorkflowFailed",
		defaultMessage: "Unable to start workflow. Check Project Tools → Workflows and try again."
	},
	noWorkflowsConfigured: {
		id: "org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.noWorkflowsConfigured",
		defaultMessage: "No workflows are configured for this site. Create one in Project Tools → Crafter Workflow."
	},
	noPreviewPage: {
		id: "org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.noPreviewPage",
		defaultMessage: "Open a page in preview to see active workflows"
	},
	tooltipWithPackages: {
		id: "org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.tooltipWithPackages",
		defaultMessage: "{title} — {count, plural, =0 {start a workflow for this page} one {# active package on this page} other {# active packages on this page}}"
	},
	packageCount: {
		id: "org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.packageCount",
		defaultMessage: "{count, plural, one {# package} other {# packages}}"
	},
	startDialogTitle: {
		id: "org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogTitle",
		defaultMessage: "Start a workflow"
	},
	startDialogText: {
		id: "org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogText",
		defaultMessage: "Choose a workflow for this page. A new package will be created on the first step with this content attached."
	}
});
function Th(e) {
	let t = Ne(), n = ru(), r = Bm(), { formatMessage: i } = W(), o = qm(e.title, wh.title), c = i(X.workflow), [u, f] = d([]), [p, m] = d(!1), [h, g] = d(!1), [_, v] = d(null), [y, b] = d(!1), [x, S] = d([]), C = l(() => Op(u, c), [u, c]), w = u.length, T = l(() => u.filter((e) => {
		let t = Fd(e.dueOn);
		return !!(t && t.getTime() < Date.now());
	}).length, [u]), D = a(() => {
		!n || !r ? f([]) : (m(!0), Zf(n, r, !0, !1).subscribe({
			next(e) {
				f(e.response?.result?.packages ?? []), m(!1);
			},
			error(e) {
				console.error(e), f([]), m(!1);
			}
		}));
	}, [r, n]);
	s(() => {
		D();
		let e = window.setInterval(D, 3e4), t = () => D();
		return window.addEventListener(Ep, t), () => {
			window.clearInterval(e), window.removeEventListener(Ep, t);
		};
	}, [D]);
	let O = () => new Promise((e, t) => {
		n ? lp(n).subscribe({
			next(t) {
				let n = t.response?.result?.workflows ?? [];
				S(n), e(n);
			},
			error(e) {
				console.error(e), t(e);
			}
		}) : e([]);
	}), k = async (e) => {
		if (n && r) {
			b(!1), g(!0);
			try {
				await jp(t, n, r, e);
			} catch (e) {
				console.error(e), Om(i(wh.startWorkflowFailed));
			} finally {
				g(!1);
			}
		}
	}, A = async () => {
		if (r) try {
			let e = x.length ? x : await O();
			if (!e.length) {
				Om(i(wh.noWorkflowsConfigured));
				return;
			}
			if (e.length === 1) {
				await k(e[0]);
				return;
			}
			b(!0);
		} catch (e) {
			console.error(e);
		}
	}, j = (e) => {
		v(null), Ap(t, e);
	}, ee = (e) => {
		r && (w === 0 ? A() : C.length === 1 ? Ap(t, C[0]) : v(e.currentTarget));
	}, I = r ? i(wh.tooltipWithPackages, {
		title: o,
		count: w
	}) : i(wh.noPreviewPage);
	return /* @__PURE__ */ K(Ze, { children: [
		/* @__PURE__ */ G(Oe, {
			title: I,
			children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
				"aria-label": o,
				onClick: ee,
				size: "large",
				disabled: !r || p || h,
				...e,
				children: /* @__PURE__ */ G(Zm, {
					count: w,
					overdueCount: T,
					color: T > 0 ? "error" : "secondary",
					sx: T === 0 ? { "& .MuiBadge-badge": { backgroundColor: "#9c27b0" } } : void 0,
					children: h ? /* @__PURE__ */ G(M, {
						size: 22,
						color: "inherit"
					}) : /* @__PURE__ */ G(Qe, {})
				})
			}) })
		}),
		/* @__PURE__ */ G(ce, {
			anchorEl: _,
			open: !!_,
			onClose: () => v(null),
			anchorOrigin: {
				vertical: "bottom",
				horizontal: "right"
			},
			transformOrigin: {
				vertical: "top",
				horizontal: "right"
			},
			children: C.map((e) => /* @__PURE__ */ G(le, {
				onClick: () => j(e),
				children: /* @__PURE__ */ G(se, {
					primary: e.workflowName,
					secondary: i(wh.packageCount, { count: e.packages.length })
				})
			}, e.workflowId))
		}),
		/* @__PURE__ */ K(N, {
			open: y,
			onClose: () => b(!1),
			fullWidth: !0,
			maxWidth: "xs",
			children: [
				/* @__PURE__ */ G(te, { children: i(wh.startDialogTitle) }),
				/* @__PURE__ */ K(F, { children: [/* @__PURE__ */ G(H, {
					variant: "body2",
					color: "text.secondary",
					sx: { mb: 1 },
					children: i(wh.startDialogText)
				}), /* @__PURE__ */ G(z, {
					disablePadding: !0,
					dense: !0,
					children: x.map((e) => /* @__PURE__ */ G(oe, {
						onClick: () => k(e),
						disabled: h,
						children: /* @__PURE__ */ G(se, { primary: e.name })
					}, e.id))
				})] }),
				/* @__PURE__ */ G(P, { children: /* @__PURE__ */ G(E, {
					onClick: () => b(!1),
					disabled: h,
					children: i(X.cancel)
				}) })
			]
		})
	] });
}
// crafterwf-widget-bundle/api/recycleBinApi.ts
var Eh = "crafterwf-recycle-bin-updated";
function Dh(e) {
	return qd(`${Z}/recycle-bin/can-access.json?siteId=${encodeURIComponent(e)}`);
}
function Oh(e, t = {}) {
	let { state: n = "binned", page: r = 1, pageSize: i = 10, sortBy: a = "binnedOn", sortOrder: o = "desc", q: s = "" } = t, c = `${Z}/recycle-bin/list.json?siteId=${encodeURIComponent(e)}&state=${encodeURIComponent(n)}&page=${r}&pageSize=${i}&sortBy=${encodeURIComponent(a)}&sortOrder=${encodeURIComponent(o)}`, l = s.trim();
	return qd(l ? `${c}&q=${encodeURIComponent(l)}` : c);
}
function kh(e, t) {
	let n = t.map((e) => encodeURIComponent(e)).join(",");
	return Jd(`${Z}/recycle-bin/bin.json?siteId=${encodeURIComponent(e)}&paths=${n}`);
}
function Ah(e, t) {
	return qd(`${Z}/recycle-bin/check-restore.json?siteId=${encodeURIComponent(e)}&id=${encodeURIComponent(t)}`);
}
function jh(e, t, n = !1) {
	return Jd(`${Z}/recycle-bin/restore.json?siteId=${encodeURIComponent(e)}&id=${encodeURIComponent(t)}&confirmCollision=${n ? "true" : "false"}`);
}
function Mh(e, t) {
	return Jd(`${Z}/recycle-bin/purge.json?siteId=${encodeURIComponent(e)}&id=${encodeURIComponent(t)}`);
}
function Nh() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(Eh));
}
// crafterwf-widget-bundle/utils/recycleBinDisplay.ts
var Ph = U({
	stateNew: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateNew",
		defaultMessage: "New"
	},
	stateModified: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateModified",
		defaultMessage: "Modified"
	},
	stateDeleted: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateDeleted",
		defaultMessage: "Deleted"
	},
	stateLocked: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateLocked",
		defaultMessage: "Locked"
	},
	stateSystemProcessing: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateSystemProcessing",
		defaultMessage: "System processing"
	},
	stateSubmitted: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateSubmitted",
		defaultMessage: "Submitted"
	},
	stateScheduled: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateScheduled",
		defaultMessage: "Scheduled"
	},
	statePublishing: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.statePublishing",
		defaultMessage: "Publishing"
	},
	stateSubmittedToStaging: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateSubmittedToStaging",
		defaultMessage: "Submitted to staging"
	},
	stateSubmittedToLive: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateSubmittedToLive",
		defaultMessage: "Submitted to live"
	},
	stateDisabled: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateDisabled",
		defaultMessage: "Disabled"
	},
	stateStaged: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateStaged",
		defaultMessage: "Staged"
	},
	stateLive: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateLive",
		defaultMessage: "Live"
	},
	stateUnpublished: {
		id: "org.rd.plugin.crafterwf.recycleBinDisplay.stateUnpublished",
		defaultMessage: "Unpublished"
	}
}), Fh = {
	new: Ph.stateNew,
	modified: Ph.stateModified,
	deleted: Ph.stateDeleted,
	locked: Ph.stateLocked,
	systemProcessing: Ph.stateSystemProcessing,
	submitted: Ph.stateSubmitted,
	scheduled: Ph.stateScheduled,
	publishing: Ph.statePublishing,
	submittedToStaging: Ph.stateSubmittedToStaging,
	submittedToLive: Ph.stateSubmittedToLive,
	disabled: Ph.stateDisabled,
	staged: Ph.stateStaged,
	live: Ph.stateLive,
	unpublished: Ph.stateUnpublished
};
function Ih(e) {
	if (!e) return "—";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? e : t.toLocaleString(Md());
}
function Lh(e, t) {
	return `${e?.trim() || "—"} · ${Ih(t)}`;
}
function Rh(e, t) {
	if (!e?.trim()) return "—";
	let n = Fh[e];
	return n ? t(n) : e;
}
function zh(e) {
	return e.internalName?.trim() || e.originalPath.split("/").filter(Boolean).pop() || e.originalPath;
}
// crafterwf-widget-bundle/utils/studioContentEvents.ts
function Bh(e, t, n, r) {
	let i = window.craftercms?.libs?.ReduxToolkit?.createAction;
	i && e(i("MOVE_CONTENT_EVENT")({
		siteId: t,
		sourcePath: n,
		targetPath: r,
		timestamp: Date.now(),
		eventType: "MOVE_CONTENT_EVENT",
		user: null
	}));
}
function Vh(e, t, n) {
	let r = window.craftercms?.libs?.ReduxToolkit?.createAction;
	r && e(r("DELETE_CONTENT_EVENT")({
		siteId: t,
		targetPath: n,
		timestamp: Date.now(),
		eventType: "DELETE_CONTENT_EVENT",
		user: null
	}));
}
// crafterwf-widget-bundle/components/recycleBin/RecycleBinDialog.tsx
var Hh = [
	5,
	10,
	25,
	50
], Uh = 300, Q = U({
	columnName: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.columnName",
		defaultMessage: "Name"
	},
	columnCreated: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.columnCreated",
		defaultMessage: "Created"
	},
	columnLastModified: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.columnLastModified",
		defaultMessage: "Last modified"
	},
	columnBinned: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.columnBinned",
		defaultMessage: "Binned"
	},
	columnLastState: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.columnLastState",
		defaultMessage: "Last state"
	},
	columnActions: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.columnActions",
		defaultMessage: "Actions"
	},
	loadFailed: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.loadFailed",
		defaultMessage: "Unable to load recycle bin."
	},
	restoreFailed: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.restoreFailed",
		defaultMessage: "Unable to restore item. Check permissions and try again."
	},
	purgeFailed: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.purgeFailed",
		defaultMessage: "Unable to permanently delete item. Check permissions and try again."
	},
	checkRestoreFailed: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.checkRestoreFailed",
		defaultMessage: "Unable to check restore path."
	},
	heading: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.heading",
		defaultMessage: "Recycle bin"
	},
	subheading: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.subheading",
		defaultMessage: "Review metadata, preview binned content, restore, or permanently delete."
	},
	itemCount: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.itemCount",
		defaultMessage: "{count, plural, one {# item} other {# items}}"
	},
	filterPlaceholder: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.filterPlaceholder",
		defaultMessage: "Filter by name, path, user, state, or date…"
	},
	clearFilter: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.clearFilter",
		defaultMessage: "Clear filter"
	},
	sortBy: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.sortBy",
		defaultMessage: "Sort by"
	},
	order: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.order",
		defaultMessage: "Order"
	},
	newestFirst: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.newestFirst",
		defaultMessage: "Newest first"
	},
	oldestFirst: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.oldestFirst",
		defaultMessage: "Oldest first"
	},
	noMatches: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.noMatches",
		defaultMessage: "No items match your filter"
	},
	empty: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.empty",
		defaultMessage: "The recycle bin is empty"
	},
	previewTooltip: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.previewTooltip",
		defaultMessage: "Preview in Studio"
	},
	previewAriaLabel: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.previewAriaLabel",
		defaultMessage: "Preview {name}"
	},
	restoreTooltip: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.restoreTooltip",
		defaultMessage: "Restore to original path"
	},
	restoreAriaLabel: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.restoreAriaLabel",
		defaultMessage: "Restore {name}"
	},
	purgeTooltip: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.purgeTooltip",
		defaultMessage: "Delete permanently"
	},
	purgeAriaLabel: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.purgeAriaLabel",
		defaultMessage: "Delete permanently {name}"
	},
	collisionTitle: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.collisionTitle",
		defaultMessage: "Path already exists"
	},
	collisionText: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.collisionText",
		defaultMessage: "Restoring <strong>{name}</strong> will move content back to:"
	},
	collisionWarning: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.collisionWarning",
		defaultMessage: "That path already exists in the sandbox. Confirm only if you intend to overwrite or merge with the existing item."
	},
	restoreAnyway: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.restoreAnyway",
		defaultMessage: "Restore anyway"
	},
	purgeTitle: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.purgeTitle",
		defaultMessage: "Delete permanently?"
	},
	purgeQuestion: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.purgeQuestion",
		defaultMessage: "Permanently delete <strong>{name}</strong>?"
	},
	purgeWarning: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.purgeWarning",
		defaultMessage: "This cannot be undone. The sandbox content will be removed and the recycle bin record will be marked purged."
	},
	purgeConfirm: {
		id: "org.rd.plugin.crafterwf.recycleBinDialog.purgeConfirm",
		defaultMessage: "Delete permanently"
	}
}), Wh = [
	{
		id: "internalName",
		label: Q.columnName
	},
	{
		id: "originalCreatedOn",
		label: Q.columnCreated
	},
	{
		id: "originalModifiedOn",
		label: Q.columnLastModified
	},
	{
		id: "binnedOn",
		label: Q.columnBinned
	}
];
function Gh({ username: e, date: t }) {
	return /* @__PURE__ */ G(H, {
		variant: "caption",
		component: "div",
		sx: { whiteSpace: "nowrap" },
		children: Lh(e, t)
	});
}
var Kh = () => {
	let e = Ne(), t = ru(), { previewPath: n } = Ru(), { formatMessage: r } = W(), [i, o] = d([]), [c, l] = d(0), [u, f] = d(0), [p, m] = d(10), [h, g] = d("binnedOn"), [_, v] = d("desc"), [y, b] = d(""), [x, S] = d(""), [C, w] = d(!1), [D, O] = d(null), [k, A] = d(null), [L, re] = d(null), [z, oe] = d(null), [se, ce] = d(null), ue = a(() => {
		t ? (w(!0), O(null), Oh(t, {
			page: u + 1,
			pageSize: p,
			sortBy: h,
			sortOrder: _,
			q: x
		}).subscribe({
			next(e) {
				let t = e.response?.result;
				o(t?.items ?? []), l(t?.total ?? 0), w(!1);
			},
			error(e) {
				console.error(e), O(r(Q.loadFailed)), o([]), l(0), w(!1);
			}
		})) : (o([]), l(0));
	}, [
		x,
		r,
		u,
		p,
		t,
		h,
		_
	]);
	s(() => {
		let e = window.setTimeout(() => S(y.trim()), Uh);
		return () => window.clearTimeout(e);
	}, [y]), s(() => {
		ue();
		let e = () => ue();
		return window.addEventListener(Eh, e), () => window.removeEventListener(Eh, e);
	}, [ue]);
	let de = (e) => {
		h === e ? v((e) => e === "asc" ? "desc" : "asc") : (g(e), v("desc")), f(0);
	}, fe = async (n, i) => {
		if (t) {
			A(n.id), re("restore");
			try {
				await new Promise((r, a) => {
					jh(t, n.id, i).subscribe({
						next(i) {
							let a = i.response?.result?.item;
							a?.binPath && a?.originalPath ? Bh(e, t, a.binPath, a.originalPath) : n.binPath && n.originalPath && Bh(e, t, n.binPath, n.originalPath), r();
						},
						error(e) {
							a(e);
						}
					});
				}), Nh();
			} catch (e) {
				console.error(e), Om(r(Q.restoreFailed));
			} finally {
				A(null), re(null), oe(null);
			}
		}
	}, pe = async (n) => {
		if (t) {
			A(n.id), re("purge");
			try {
				await new Promise((r, i) => {
					Mh(t, n.id).subscribe({
						next() {
							Vh(e, t, n.binPath), r();
						},
						error(e) {
							i(e);
						}
					});
				}), Nh();
			} catch (e) {
				console.error(e), Om(r(Q.purgeFailed));
			} finally {
				A(null), re(null), ce(null);
			}
		}
	}, me = (e) => {
		t && Ah(t, e.id).subscribe({
			next(t) {
				let n = t.response?.result;
				n?.collision ? oe({
					item: e,
					originalPath: n.originalPath ?? e.originalPath
				}) : fe(e, !1);
			},
			error(e) {
				console.error(e), Om(r(Q.checkRestoreFailed));
			}
		});
	}, ge = (e) => {
		n(e.binPath, zh(e));
	};
	return /* @__PURE__ */ K(T, {
		sx: (e) => ({
			width: "100%",
			minWidth: 0,
			minHeight: 0,
			flex: 1,
			boxSizing: "border-box",
			px: e.spacing(2.5),
			py: e.spacing(2),
			height: "100%",
			display: "flex",
			flexDirection: "column"
		}),
		children: [
			/* @__PURE__ */ K(B, {
				direction: "row",
				spacing: 1.5,
				alignItems: "center",
				sx: {
					mb: 2,
					flexShrink: 0
				},
				children: [
					/* @__PURE__ */ G(T, {
						sx: (e) => ({
							width: 40,
							height: 40,
							borderRadius: 2,
							display: "grid",
							placeItems: "center",
							bgcolor: e.palette.error.main,
							color: e.palette.error.contrastText
						}),
						children: /* @__PURE__ */ G($e, { fontSize: "small" })
					}),
					/* @__PURE__ */ K(T, {
						sx: {
							minWidth: 0,
							flex: 1
						},
						children: [/* @__PURE__ */ G(H, {
							variant: "subtitle1",
							sx: {
								fontWeight: 600,
								lineHeight: 1.3
							},
							children: r(Q.heading)
						}), /* @__PURE__ */ G(H, {
							variant: "body2",
							color: "text.secondary",
							children: r(Q.subheading)
						})]
					}),
					C ? null : /* @__PURE__ */ G(j, {
						size: "small",
						label: r(Q.itemCount, { count: c })
					})
				]
			}),
			/* @__PURE__ */ K(B, {
				direction: {
					xs: "column",
					sm: "row"
				},
				spacing: 1.5,
				sx: {
					mb: 1.5,
					flexShrink: 0
				},
				alignItems: { sm: "center" },
				children: [
					/* @__PURE__ */ G(Ee, {
						size: "small",
						placeholder: r(Q.filterPlaceholder),
						value: y,
						onChange: (e) => {
							b(e.target.value), f(0);
						},
						sx: {
							flex: 1,
							minWidth: 220
						},
						InputProps: {
							startAdornment: /* @__PURE__ */ G(ie, {
								position: "start",
								children: /* @__PURE__ */ G(kt, {
									fontSize: "small",
									color: "action"
								})
							}),
							endAdornment: y ? /* @__PURE__ */ G(ie, {
								position: "end",
								children: /* @__PURE__ */ G(R, {
									size: "small",
									"aria-label": r(Q.clearFilter),
									onClick: () => b(""),
									edge: "end",
									children: /* @__PURE__ */ G(We, { fontSize: "small" })
								})
							}) : null
						}
					}),
					/* @__PURE__ */ K(ne, {
						size: "small",
						sx: { minWidth: 180 },
						children: [/* @__PURE__ */ G(ae, {
							id: "crafterwf-recycle-bin-sort-label",
							children: r(Q.sortBy)
						}), /* @__PURE__ */ G(he, {
							labelId: "crafterwf-recycle-bin-sort-label",
							label: r(Q.sortBy),
							value: h,
							onChange: (e) => {
								g(e.target.value), f(0);
							},
							children: Wh.map((e) => /* @__PURE__ */ G(le, {
								value: e.id,
								children: r(e.label)
							}, e.id))
						})]
					}),
					/* @__PURE__ */ K(ne, {
						size: "small",
						sx: { minWidth: 140 },
						children: [/* @__PURE__ */ G(ae, {
							id: "crafterwf-recycle-bin-order-label",
							children: r(Q.order)
						}), /* @__PURE__ */ K(he, {
							labelId: "crafterwf-recycle-bin-order-label",
							label: r(Q.order),
							value: _,
							onChange: (e) => {
								v(e.target.value), f(0);
							},
							children: [/* @__PURE__ */ G(le, {
								value: "desc",
								children: r(Q.newestFirst)
							}), /* @__PURE__ */ G(le, {
								value: "asc",
								children: r(Q.oldestFirst)
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ G(I, { sx: {
				mb: 1.5,
				flexShrink: 0
			} }),
			/* @__PURE__ */ K(be, {
				sx: {
					flex: 1,
					minHeight: 0
				},
				children: [
					C ? /* @__PURE__ */ G(T, {
						sx: {
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							py: 6
						},
						children: /* @__PURE__ */ G(M, { size: 32 })
					}) : null,
					D ? /* @__PURE__ */ G(H, {
						color: "error",
						variant: "body2",
						sx: { py: 2 },
						children: D
					}) : null,
					!C && !D && i.length === 0 ? /* @__PURE__ */ K(B, {
						spacing: 1,
						alignItems: "center",
						sx: {
							py: 6,
							px: 2,
							textAlign: "center"
						},
						children: [
							/* @__PURE__ */ G($e, { sx: {
								fontSize: 48,
								color: "text.disabled",
								opacity: .5
							} }),
							/* @__PURE__ */ G(H, {
								variant: "subtitle1",
								color: "text.secondary",
								children: r(x ? Q.noMatches : Q.empty)
							}),
							x ? /* @__PURE__ */ G(E, {
								size: "small",
								onClick: () => b(""),
								children: r(Q.clearFilter)
							}) : null
						]
					}) : null,
					!C && i.length > 0 ? /* @__PURE__ */ K(ve, {
						size: "small",
						stickyHeader: !0,
						children: [/* @__PURE__ */ G(xe, { children: /* @__PURE__ */ K(Ce, { children: [
							Wh.map((e) => /* @__PURE__ */ G(V, {
								sortDirection: h === e.id && _,
								children: /* @__PURE__ */ G(we, {
									active: h === e.id,
									direction: h === e.id ? _ : "asc",
									onClick: () => de(e.id),
									children: r(e.label)
								})
							}, e.id)),
							/* @__PURE__ */ G(V, { children: r(Q.columnLastState) }),
							/* @__PURE__ */ G(V, {
								align: "right",
								children: r(Q.columnActions)
							})
						] }) }), /* @__PURE__ */ G(ye, { children: i.map((e) => {
							let t = k === e.id;
							return /* @__PURE__ */ K(Ce, {
								hover: !0,
								children: [
									/* @__PURE__ */ K(V, {
										sx: { minWidth: 160 },
										children: [/* @__PURE__ */ G(H, {
											variant: "body2",
											sx: { fontWeight: 600 },
											children: zh(e)
										}), /* @__PURE__ */ G(H, {
											variant: "caption",
											component: "div",
											sx: {
												fontFamily: "monospace",
												wordBreak: "break-all",
												color: "text.secondary"
											},
											children: e.originalPath
										})]
									}),
									/* @__PURE__ */ G(V, { children: /* @__PURE__ */ G(Gh, {
										username: e.originalCreatedBy,
										date: e.originalCreatedOn
									}) }),
									/* @__PURE__ */ G(V, { children: /* @__PURE__ */ G(Gh, {
										username: e.originalLastModifier,
										date: e.originalModifiedOn
									}) }),
									/* @__PURE__ */ G(V, { children: /* @__PURE__ */ G(Gh, {
										username: e.binnedByUsername,
										date: e.binnedOn
									}) }),
									/* @__PURE__ */ G(V, { children: /* @__PURE__ */ G(j, {
										size: "small",
										variant: "outlined",
										label: Rh(e.originalSandboxState, r)
									}) }),
									/* @__PURE__ */ K(V, {
										align: "right",
										sx: { whiteSpace: "nowrap" },
										children: [
											/* @__PURE__ */ G(Oe, {
												title: r(Q.previewTooltip),
												children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
													size: "small",
													"aria-label": r(Q.previewAriaLabel, { name: zh(e) }),
													onClick: () => ge(e),
													disabled: t,
													children: /* @__PURE__ */ G(Dt, { fontSize: "small" })
												}) })
											}),
											/* @__PURE__ */ G(Oe, {
												title: r(Q.restoreTooltip),
												children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
													size: "small",
													color: "primary",
													"aria-label": r(Q.restoreAriaLabel, { name: zh(e) }),
													onClick: () => me(e),
													disabled: t,
													children: t && L === "restore" ? /* @__PURE__ */ G(M, {
														size: 18,
														color: "inherit"
													}) : /* @__PURE__ */ G(Ot, { fontSize: "small" })
												}) })
											}),
											/* @__PURE__ */ G(Oe, {
												title: r(Q.purgeTooltip),
												children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
													size: "small",
													color: "error",
													"aria-label": r(Q.purgeAriaLabel, { name: zh(e) }),
													onClick: () => ce(e),
													disabled: t,
													children: t && L === "purge" ? /* @__PURE__ */ G(M, {
														size: 18,
														color: "inherit"
													}) : /* @__PURE__ */ G(Et, { fontSize: "small" })
												}) })
											})
										]
									})
								]
							}, e.id);
						}) })]
					}) : null
				]
			}),
			!C && c > 0 ? /* @__PURE__ */ G(Se, {
				component: "div",
				count: c,
				page: u,
				onPageChange: (e, t) => f(t),
				rowsPerPage: p,
				onRowsPerPageChange: (e) => {
					m(parseInt(e.target.value, 10)), f(0);
				},
				rowsPerPageOptions: Hh,
				labelRowsPerPage: r(X.rowsPerPage),
				labelDisplayedRows: ({ from: e, to: t, count: n }) => r(X.displayedRows, {
					from: e,
					to: t,
					count: n
				}),
				sx: {
					flexShrink: 0,
					borderTop: 1,
					borderColor: "divider"
				}
			}) : null,
			/* @__PURE__ */ K(N, {
				open: !!z,
				onClose: () => oe(null),
				maxWidth: "sm",
				fullWidth: !0,
				children: [
					/* @__PURE__ */ G(te, { children: r(Q.collisionTitle) }),
					/* @__PURE__ */ G(F, { children: /* @__PURE__ */ G(ee, {
						component: "div",
						children: /* @__PURE__ */ K(B, {
							spacing: 1.5,
							children: [
								/* @__PURE__ */ G(H, {
									variant: "body2",
									children: r(Q.collisionText, {
										name: z ? zh(z.item) : "",
										strong: (e) => /* @__PURE__ */ G("strong", { children: e })
									})
								}),
								/* @__PURE__ */ G(H, {
									variant: "body2",
									sx: { fontFamily: "monospace" },
									children: z?.originalPath
								}),
								/* @__PURE__ */ G(H, {
									variant: "body2",
									color: "warning.main",
									children: r(Q.collisionWarning)
								})
							]
						})
					}) }),
					/* @__PURE__ */ K(P, { children: [/* @__PURE__ */ G(E, {
						onClick: () => oe(null),
						children: r(X.cancel)
					}), /* @__PURE__ */ G(E, {
						variant: "contained",
						color: "warning",
						onClick: () => z && void fe(z.item, !0),
						disabled: k === z?.item.id,
						children: r(Q.restoreAnyway)
					})] })
				]
			}),
			/* @__PURE__ */ K(N, {
				open: !!se,
				onClose: () => ce(null),
				maxWidth: "sm",
				fullWidth: !0,
				children: [
					/* @__PURE__ */ G(te, { children: r(Q.purgeTitle) }),
					/* @__PURE__ */ G(F, { children: /* @__PURE__ */ G(ee, {
						component: "div",
						children: /* @__PURE__ */ K(B, {
							spacing: 1.5,
							children: [
								/* @__PURE__ */ G(H, {
									variant: "body2",
									children: r(Q.purgeQuestion, {
										name: se ? zh(se) : "",
										strong: (e) => /* @__PURE__ */ G("strong", { children: e })
									})
								}),
								/* @__PURE__ */ G(H, {
									variant: "body2",
									sx: { fontFamily: "monospace" },
									children: se?.binPath
								}),
								/* @__PURE__ */ G(H, {
									variant: "body2",
									color: "error",
									children: r(Q.purgeWarning)
								})
							]
						})
					}) }),
					/* @__PURE__ */ K(P, { children: [/* @__PURE__ */ G(E, {
						onClick: () => ce(null),
						children: r(X.cancel)
					}), /* @__PURE__ */ G(E, {
						variant: "contained",
						color: "error",
						onClick: () => se && void pe(se),
						disabled: k === se?.id,
						children: r(Q.purgeConfirm)
					})] })
				]
			})
		]
	});
}, qh = "org.rd.plugin.crafterwf.recycleBinDialog";
function Jh() {
	return window.craftercms?.libs?.ReduxToolkit?.createAction("SHOW_WIDGET_DIALOG");
}
function Yh(e, t, n) {
	let r = Jh();
	r && e(r({
		title: t,
		fullHeight: !1,
		maxWidth: !1,
		PaperProps: { sx: {
			width: "70vw",
			maxWidth: "70vw",
			height: "70vh",
			maxHeight: "70vh",
			m: 2,
			borderRadius: 2,
			overflow: "hidden",
			display: "flex",
			flexDirection: "column"
		} },
		widget: bp(qh, n)
	}));
}
// crafterwf-widget-bundle/components/recycleBin/RecycleBinSelectDialog.tsx
var Xh = [], Zh = U({
	recentLoadFailed: {
		id: "org.rd.plugin.crafterwf.recycleBinSelectDialog.recentLoadFailed",
		defaultMessage: "Unable to load your recent activity."
	},
	unpublishedLoadFailed: {
		id: "org.rd.plugin.crafterwf.recycleBinSelectDialog.unpublishedLoadFailed",
		defaultMessage: "Unable to load unpublished work."
	},
	dialogTitle: {
		id: "org.rd.plugin.crafterwf.recycleBinSelectDialog.dialogTitle",
		defaultMessage: "Select items to put in recycle bin"
	},
	recentTab: {
		id: "org.rd.plugin.crafterwf.recycleBinSelectDialog.recentTab",
		defaultMessage: "My recent activity"
	},
	unpublishedTab: {
		id: "org.rd.plugin.crafterwf.recycleBinSelectDialog.unpublishedTab",
		defaultMessage: "Unpublished work"
	},
	recentDescription: {
		id: "org.rd.plugin.crafterwf.recycleBinSelectDialog.recentDescription",
		defaultMessage: "Select sandbox items to move to the recycle bin"
	},
	unpublishedDescription: {
		id: "org.rd.plugin.crafterwf.recycleBinSelectDialog.unpublishedDescription",
		defaultMessage: "Select unpublished items to move to the recycle bin"
	},
	moveToRecycleBin: {
		id: "org.rd.plugin.crafterwf.recycleBinSelectDialog.moveToRecycleBin",
		defaultMessage: "Move to recycle bin ({count})"
	}
}), Qh = ({ open: e, onClose: t, onConfirm: n, excludedPaths: r = Xh }) => {
	let i = ru(), { formatMessage: o } = W(), c = u(r);
	c.current = r;
	let [l, f] = d([]), [p, m] = d("recent"), [h, g] = d([]), [_, v] = d(!1), [y, b] = d(null), [x, S] = d([]), [C, w] = d(!1), [D, O] = d(null), k = a(() => {
		f([]), m("recent"), t();
	}, [t]), A = a((e, t) => {
		f((n) => t ? n.includes(e) ? n : [...n, e] : n.filter((t) => t !== e));
	}, []), j = a((e, t) => {
		A(e, t);
	}, [A]), M = a((e) => {
		f((t) => t.filter((t) => t !== e));
	}, []), ee = a(() => {
		l.length !== 0 && (n(l), f([]));
	}, [n, l]), I = a(() => {
		if (!i) g([]);
		else return v(!0), b(null), Hp(i).subscribe({
			next(e) {
				g(Wp(e, c.current)), v(!1);
			},
			error() {
				b(o(Zh.recentLoadFailed)), g([]), v(!1);
			}
		});
	}, [o, i]), ne = a(() => {
		if (!i) S([]);
		else return w(!0), O(null), Up(i).subscribe({
			next(e) {
				S(Wp(e, c.current)), w(!1);
			},
			error() {
				O(o(Zh.unpublishedLoadFailed)), S([]), w(!1);
			}
		});
	}, [o, i]);
	s(() => {
		if (e) {
			if (p === "recent") {
				let e = I();
				return () => e?.unsubscribe();
			}
			if (p === "unpublished") {
				let e = ne();
				return () => e?.unsubscribe();
			}
		}
	}, [
		p,
		I,
		ne,
		e
	]);
	let L = p === "search";
	return /* @__PURE__ */ K(N, {
		open: e,
		onClose: k,
		fullWidth: !0,
		maxWidth: "lg",
		scroll: "paper",
		children: [
			/* @__PURE__ */ G(te, { children: o(Zh.dialogTitle) }),
			/* @__PURE__ */ G(F, {
				dividers: !0,
				sx: {
					p: 0,
					display: "flex",
					flexDirection: "column",
					minHeight: 420
				},
				children: /* @__PURE__ */ K(T, {
					sx: {
						display: "flex",
						flex: 1,
						minHeight: 0,
						flexDirection: {
							xs: "column",
							md: "row"
						}
					},
					children: [/* @__PURE__ */ K(T, {
						sx: {
							flex: 1,
							minWidth: 0,
							minHeight: 0,
							display: "flex",
							flexDirection: "column",
							borderRight: (e) => ({ md: `1px solid ${e.palette.divider}` })
						},
						children: [/* @__PURE__ */ K(Te, {
							value: p,
							onChange: (e, t) => m(t),
							variant: "scrollable",
							scrollButtons: "auto",
							sx: {
								px: 2,
								borderBottom: (e) => `1px solid ${e.palette.divider}`,
								flexShrink: 0
							},
							children: [
								/* @__PURE__ */ G(_e, {
									value: "recent",
									label: o(Zh.recentTab)
								}),
								/* @__PURE__ */ G(_e, {
									value: "unpublished",
									label: o(Zh.unpublishedTab)
								}),
								/* @__PURE__ */ G(_e, {
									value: "search",
									label: o(X.search)
								})
							]
						}), /* @__PURE__ */ K(T, {
							sx: {
								flex: 1,
								minHeight: 0,
								overflow: "hidden",
								display: "flex",
								flexDirection: "column"
							},
							children: [
								e && p === "search" ? /* @__PURE__ */ G(T, {
									sx: {
										flex: 1,
										minHeight: 0,
										minWidth: 0,
										width: "100%",
										overflow: "hidden",
										"& > section": {
											width: "100%",
											height: "100%",
											minHeight: 0,
											minWidth: 0
										},
										"& > section > section:last-of-type": { display: "none" }
									},
									children: /* @__PURE__ */ G(At, {
										embedded: !0,
										mode: "select",
										onClose: k,
										onSelect: A
									})
								}) : null,
								p === "recent" ? /* @__PURE__ */ G(Pp, {
									title: o(Zh.recentTab),
									description: o(Zh.recentDescription),
									entries: h,
									loading: _,
									error: y,
									selectedPaths: l,
									onToggle: j,
									onRefresh: I
								}) : null,
								p === "unpublished" ? /* @__PURE__ */ G(Pp, {
									title: o(Zh.unpublishedTab),
									description: o(Zh.unpublishedDescription),
									entries: x,
									loading: C,
									error: D,
									selectedPaths: l,
									onToggle: j,
									onRefresh: ne
								}) : null
							]
						})]
					}), L ? null : /* @__PURE__ */ G(Ip, {
						selectedPaths: l,
						onRemove: M
					})]
				})
			}),
			/* @__PURE__ */ K(P, {
				sx: {
					px: 2,
					py: 1.5
				},
				children: [/* @__PURE__ */ G(E, {
					onClick: k,
					children: o(X.cancel)
				}), /* @__PURE__ */ G(E, {
					variant: "contained",
					color: "error",
					onClick: ee,
					disabled: l.length === 0,
					children: o(Zh.moveToRecycleBin, { count: l.length })
				})]
			})
		]
	});
}, $h = U({
	title: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.title",
		defaultMessage: "Recycle bin"
	},
	binFailed: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.binFailed",
		defaultMessage: "Unable to move {count, plural, one {item} other {items}} to recycle bin."
	},
	noPreviewPage: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.noPreviewPage",
		defaultMessage: "Open a page in preview to recycle it."
	},
	binCurrentPage: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.binCurrentPage",
		defaultMessage: "Put current page in recycle bin"
	},
	noPreviewContent: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.noPreviewContent",
		defaultMessage: "Open preview content first"
	},
	selectItems: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.selectItems",
		defaultMessage: "Select items to put in recycle bin"
	},
	openRecycleBin: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.openRecycleBin",
		defaultMessage: "Open recycle bin"
	},
	confirmCurrentTitle: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.confirmCurrentTitle",
		defaultMessage: "Move to recycle bin?"
	},
	confirmCurrentText: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.confirmCurrentText",
		defaultMessage: "Move <strong>{path}</strong> to the recycle bin? You can restore it later from the recycle bin dialog."
	},
	moveToRecycleBin: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.moveToRecycleBin",
		defaultMessage: "Move to recycle bin"
	},
	confirmSelectedTitle: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.confirmSelectedTitle",
		defaultMessage: "Move {count, plural, one {# item} other {# items}} to recycle bin?"
	},
	confirmSelectedText: {
		id: "org.rd.plugin.crafterwf.recycleBinToolbarButton.confirmSelectedText",
		defaultMessage: "Selected items will be moved to the recycle bin and can be restored later."
	}
});
function eg(e) {
	let t = Ne(), n = ru(), r = Bm(), { formatMessage: i } = W(), o = qm(e.title, $h.title), [c, l] = d(!1), [f, p] = d(!0), [m, h] = d(null), [g, _] = d(!1), [v, y] = d(!1), [b, x] = d(!1), [S, C] = d(null), w = u(null), T = a(() => {
		w.current?.unsubscribe(), n ? (p(!0), w.current = Dh(n).subscribe({
			next(e) {
				l(!!e.response?.result?.allowed), p(!1);
			},
			error(e) {
				console.error("[crafterwf] recycle-bin/can-access failed", e), l(!1), p(!1);
			}
		})) : (l(!1), p(!1));
	}, [n]);
	s(() => (T(), () => w.current?.unsubscribe()), [T]);
	let D = (e) => {
		n && e.forEach((e) => {
			e.originalPath && e.binPath && Bh(t, n, e.originalPath, e.binPath);
		});
	}, O = async (e) => {
		if (n && e.length !== 0) {
			x(!0);
			try {
				let t = await new Promise((t, r) => {
					kh(n, e).subscribe({
						next(e) {
							let n = e.response?.result, r = n?.errors;
							r?.length && Om(r.map((e) => e.message).join(" ")), t(n?.items ?? []);
						},
						error(e) {
							r(e);
						}
					});
				});
				D(t), Nh();
			} catch (t) {
				console.error(t), Om(i($h.binFailed, { count: e.length }));
			} finally {
				x(!1), _(!1), y(!1), C(null);
			}
		}
	}, k = () => {
		h(null), r ? _(!0) : Om(i($h.noPreviewPage));
	}, A = () => {
		h(null), y(!0);
	}, j = () => {
		h(null), Yh(t, o, n ?? void 0);
	};
	return f || !c ? null : /* @__PURE__ */ K(Ze, { children: [
		/* @__PURE__ */ G(Oe, {
			title: o,
			children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
				"aria-label": o,
				size: "large",
				disabled: b,
				...e,
				onClick: (e) => h(e.currentTarget),
				children: b ? /* @__PURE__ */ G(M, {
					size: 22,
					color: "inherit"
				}) : /* @__PURE__ */ G($e, {})
			}) })
		}),
		/* @__PURE__ */ K(ce, {
			anchorEl: m,
			open: !!m,
			onClose: () => h(null),
			anchorOrigin: {
				vertical: "bottom",
				horizontal: "right"
			},
			transformOrigin: {
				vertical: "top",
				horizontal: "right"
			},
			children: [
				/* @__PURE__ */ G(le, {
					onClick: k,
					disabled: !r || b,
					children: /* @__PURE__ */ G(se, {
						primary: i($h.binCurrentPage),
						secondary: r || i($h.noPreviewContent)
					})
				}),
				/* @__PURE__ */ G(le, {
					onClick: A,
					disabled: b,
					children: /* @__PURE__ */ G(se, { primary: i($h.selectItems) })
				}),
				/* @__PURE__ */ G(le, {
					onClick: j,
					disabled: b,
					children: /* @__PURE__ */ G(se, { primary: i($h.openRecycleBin) })
				})
			]
		}),
		/* @__PURE__ */ K(N, {
			open: g,
			onClose: () => _(!1),
			maxWidth: "sm",
			fullWidth: !0,
			children: [
				/* @__PURE__ */ G(te, { children: i($h.confirmCurrentTitle) }),
				/* @__PURE__ */ G(F, { children: /* @__PURE__ */ G(ee, { children: i($h.confirmCurrentText, {
					path: r ?? "",
					strong: (e) => /* @__PURE__ */ G("strong", { children: e })
				}) }) }),
				/* @__PURE__ */ K(P, { children: [/* @__PURE__ */ G(E, {
					onClick: () => _(!1),
					disabled: b,
					children: i(X.cancel)
				}), /* @__PURE__ */ G(E, {
					variant: "contained",
					color: "error",
					onClick: () => r && void O([r]),
					disabled: b || !r,
					children: i($h.moveToRecycleBin)
				})] })
			]
		}),
		/* @__PURE__ */ G(Qh, {
			open: v,
			onClose: () => y(!1),
			onConfirm: (e) => C(e)
		}),
		/* @__PURE__ */ K(N, {
			open: !!S?.length,
			onClose: () => C(null),
			maxWidth: "sm",
			fullWidth: !0,
			children: [
				/* @__PURE__ */ G(te, { children: i($h.confirmSelectedTitle, { count: S?.length ?? 0 }) }),
				/* @__PURE__ */ G(F, { children: /* @__PURE__ */ G(ee, { children: i($h.confirmSelectedText) }) }),
				/* @__PURE__ */ K(P, { children: [/* @__PURE__ */ G(E, {
					onClick: () => C(null),
					disabled: b,
					children: i(X.cancel)
				}), /* @__PURE__ */ G(E, {
					variant: "contained",
					color: "error",
					onClick: () => S && void O(S),
					disabled: b,
					children: i($h.moveToRecycleBin)
				})] })
			]
		})
	] });
}
// crafterwf-widget-bundle/api/bypassApi.ts
function tg(e, t, n) {
	let r = t.filter(Boolean).join(",");
	return qd(`${Z}/workflow-bypass/check.json?siteId=${encodeURIComponent(e)}&contentPaths=${encodeURIComponent(r)}&action=${encodeURIComponent(n)}`);
}
// crafterwf-widget-bundle/components/workflowBypass/WorkflowBypassDialog.tsx
var ng = U({
	checkingTitle: {
		id: "org.rd.plugin.crafterwf.workflowBypassDialog.checkingTitle",
		defaultMessage: "Checking workflow…"
	},
	blockedTitle: {
		id: "org.rd.plugin.crafterwf.workflowBypassDialog.blockedTitle",
		defaultMessage: "{action, select, request_publish {Submitting} reject {Rejecting} other {Publishing}} not possible"
	},
	checkingText: {
		id: "org.rd.plugin.crafterwf.workflowBypassDialog.checkingText",
		defaultMessage: "Checking whether this content is in an active workflow package…"
	},
	blockedText: {
		id: "org.rd.plugin.crafterwf.workflowBypassDialog.blockedText",
		defaultMessage: "This content belongs to a workflow and cannot be {action, select, reject {rejected} other {published}} outside of it."
	},
	violationWorkflow: {
		id: "org.rd.plugin.crafterwf.workflowBypassDialog.violationWorkflow",
		defaultMessage: "<strong>Workflow:</strong> {name}"
	},
	violationCurrentStep: {
		id: "org.rd.plugin.crafterwf.workflowBypassDialog.violationCurrentStep",
		defaultMessage: "<strong>Current step:</strong> {name}"
	}
}), rg = ({ open: e, checking: t = !1, action: n, violations: r, onClose: i }) => {
	let { formatMessage: a } = W();
	return /* @__PURE__ */ K(N, {
		open: e,
		onClose: t ? void 0 : i,
		maxWidth: "sm",
		fullWidth: !0,
		sx: { zIndex: (e) => e.zIndex.modal + 20 },
		children: [
			/* @__PURE__ */ K(te, {
				sx: {
					display: "flex",
					alignItems: "center",
					gap: 1
				},
				children: [t ? /* @__PURE__ */ G(M, { size: 22 }) : /* @__PURE__ */ G(jt, { color: "error" }), a(t ? ng.checkingTitle : ng.blockedTitle, { action: n })]
			}),
			/* @__PURE__ */ G(F, {
				dividers: !0,
				children: t ? /* @__PURE__ */ G(H, {
					variant: "body2",
					color: "text.secondary",
					children: a(ng.checkingText)
				}) : /* @__PURE__ */ K(B, {
					spacing: 2,
					children: [/* @__PURE__ */ G(H, {
						variant: "body2",
						color: "text.secondary",
						children: a(ng.blockedText, { action: n })
					}), r.map((e) => /* @__PURE__ */ K(B, {
						spacing: .5,
						sx: (e) => ({
							p: 1.5,
							borderRadius: 1,
							border: `1px solid ${e.palette.divider}`
						}),
						children: [
							/* @__PURE__ */ G(H, {
								variant: "subtitle2",
								children: e.packageTitle
							}),
							/* @__PURE__ */ G(H, {
								variant: "body2",
								children: a(ng.violationWorkflow, {
									name: e.workflowName,
									strong: (e) => /* @__PURE__ */ G("strong", { children: e })
								})
							}),
							/* @__PURE__ */ G(H, {
								variant: "body2",
								children: a(ng.violationCurrentStep, {
									name: e.currentStepName,
									strong: (e) => /* @__PURE__ */ G("strong", { children: e })
								})
							}),
							/* @__PURE__ */ G(H, {
								variant: "caption",
								color: "text.secondary",
								children: e.contentPath
							})
						]
					}, `${e.packageId}-${e.contentPath}`))]
				})
			}),
			/* @__PURE__ */ G(P, { children: t ? /* @__PURE__ */ G(E, {
				onClick: i,
				children: a(X.cancel)
			}) : /* @__PURE__ */ G(E, {
				variant: "contained",
				onClick: i,
				children: a(X.close)
			}) })
		]
	});
};
// crafterwf-widget-bundle/components/workflowBypass/WorkflowBypassGuard.tsx
function ig(e) {
	return typeof e != "string" || !_u(e) ? null : e.trim();
}
function ag(e, t) {
	let n = (e.items ?? []).map((e) => ig(e.path) ?? ig(e.localId)).filter((e) => !!e);
	if (n.length) return vu(n);
	let r = e.paths;
	if (Array.isArray(r)) return vu(r.map((e) => ig(e)).filter((e) => !!e));
	if (typeof r == "string") {
		let e = ig(r);
		return e ? [e] : [];
	}
	let i = ig(e.path) ?? ig(e.contentPath);
	if (i) return [i];
	let a = ig(t?.preview?.guest?.path);
	return a ? [a] : [];
}
function og(e) {
	let t = e?.response;
	if (!t || typeof t != "object") return null;
	let n = t.result ?? t;
	return !n || typeof n != "object" ? null : "blocked" in n || "violations" in n ? n : null;
}
function sg(e) {
	return e.items?.some((e) => !e.availableActionsMap?.publish) ? "request_publish" : "publish";
}
function cg(e, t) {
	return `${e}:${(t.items ?? []).map((e) => e.path || e.localId || e.id || "").join(",")}:${String(t.scheduling ?? "")}`;
}
var lg = () => {
	let e = Ne(), [t, n] = d(!1), [r, i] = d(!1), [o, c] = d([]), [l, f] = d("publish"), p = u(null), m = u(!1), h = u(/* @__PURE__ */ new Set()), g = u(null), _ = u(null), v = u([]), y = a((e) => (v.current.push(e), e), []);
	s(() => () => {
		v.current.forEach((e) => e.unsubscribe()), v.current = [];
	}, []);
	let b = a((t) => {
		t.kind === "publish" ? e(Cu(t.payload)) : e(Eu(t.payload));
	}, [e]), x = a(() => {
		n(!1), i(!1), c([]), p.current = null, h.current.clear();
	}, []), S = a((t, r, a, o) => {
		let s = zm(o.sites?.active);
		if (!s || m.current) return;
		let l = ag(r, o);
		if (!l.length) return;
		let u = `${t}:${l.join("|")}:${a}`;
		h.current.has(u) || (m.current = !0, p.current = {
			kind: t,
			payload: r
		}, e(t === "publish" ? wu() : Du()), i(!0), n(!0), c([]), y(tg(s, l, a).subscribe({
			next(e) {
				m.current = !1, i(!1);
				let t = og(e), r = p.current;
				!t?.blocked || !t.violations?.length ? (n(!1), h.current.add(u), p.current = null, r && b(r)) : (f(a), c(t.violations));
			},
			error(e) {
				m.current = !1, i(!1), n(!1), console.error("[crafterwf] Workflow bypass check failed", e);
				let t = p.current;
				p.current = null, t && b(t);
			}
		})));
	}, [
		e,
		b,
		y
	]);
	return s(() => {
		let e = Rm();
		if (!e) return;
		let t = () => {
			let t = e.getState(), n = t.dialogs?.publish, r = t.dialogs?.reject;
			if (!n?.open) g.current = null, r?.open || h.current.clear();
			else {
				let e = cg("publish", n);
				g.current !== e && (g.current = e, S("publish", n, sg(n), t));
			}
			if (!r?.open) _.current = null, n?.open || h.current.clear();
			else {
				let e = cg("reject", r);
				_.current !== e && (_.current = e, S("reject", r, "reject", t));
			}
		};
		return t(), e.subscribe(t);
	}, [S]), /* @__PURE__ */ G(rg, {
		open: t,
		checking: r,
		action: l,
		violations: o,
		onClose: x
	});
};
// crafterwf-widget-bundle/components/workflowBypass/WorkflowBypassGuardHost.tsx
function ug() {
	return null;
}
// crafterwf-widget-bundle/utils/mountWorkflowStudioHooks.ts
function dg() {
	return e.createElement(e.Fragment, null, e.createElement(lg, null));
}
function fg() {
	if (typeof window > "u" || window.__crafterwfStudioHooksMounted) return;
	let t = () => e.createElement(Le, {
		mountGlobalDialogManager: !1,
		mountSnackbarProvider: !1
	}, e.createElement(dg));
	t.displayName = "CrafterwfStudioHooksRoot";
	let n = () => {
		let e = window.CrafterCMSNext;
		if (!e?.render || !Rm()) return !1;
		window.__crafterwfStudioHooksMounted = !0;
		let n = document.createElement("div");
		return n.setAttribute("data-crafterwf-studio-hooks", "true"), n.style.cssText = "position:fixed;width:0;height:0;overflow:hidden;pointer-events:none", document.body.appendChild(n), e.render(n, t, {}, !0).catch((e) => {
			console.error("[crafterwf] Failed to mount workflow studio hooks", e), window.__crafterwfStudioHooksMounted = !1;
		}), !0;
	};
	if (n()) return;
	let r = window.setInterval(() => {
		n() && window.clearInterval(r);
	}, 250);
	window.setTimeout(() => window.clearInterval(r), 3e4);
}
// crafterwf-widget-bundle/components/projectTools/SchemaInstallDialog.tsx
var pg = U({
	installIncomplete: {
		id: "org.rd.plugin.crafterwf.schemaInstallDialog.installIncomplete",
		defaultMessage: "Schema installation did not complete."
	},
	installRequestFailed: {
		id: "org.rd.plugin.crafterwf.schemaInstallDialog.installRequestFailed",
		defaultMessage: "Schema installation failed. Check Studio logs and database grants."
	},
	title: {
		id: "org.rd.plugin.crafterwf.schemaInstallDialog.title",
		defaultMessage: "Install workflow database"
	},
	installing: {
		id: "org.rd.plugin.crafterwf.schemaInstallDialog.installing",
		defaultMessage: "Creating schema and tables…"
	},
	installComplete: {
		id: "org.rd.plugin.crafterwf.schemaInstallDialog.installComplete",
		defaultMessage: "Installation complete"
	},
	schemaReady: {
		id: "org.rd.plugin.crafterwf.schemaInstallDialog.schemaReady",
		defaultMessage: "Schema <strong>{schemaName}</strong> is ready (version {version})."
	},
	installFailed: {
		id: "org.rd.plugin.crafterwf.schemaInstallDialog.installFailed",
		defaultMessage: "Installation failed"
	}
}), mg = ({ open: e, siteId: t, onClose: n, onInstalled: r }) => {
	let { formatMessage: i } = W(), [a, o] = d("installing"), [c, l] = d(null), [f, p] = d(), m = u(r);
	m.current = r, s(() => {
		if (!e || !t) return;
		o("installing"), l(null), p(void 0);
		let n = cp(t).subscribe({
			next: (e) => {
				let t = e.response.result;
				l(t), t.installed ? (o("success"), m.current(t)) : (o("error"), p({
					code: "?",
					message: [t.error, t.detail].filter(Boolean).join(" — ") || i(pg.installIncomplete)
				}));
			},
			error(e) {
				console.error(e), o("error"), p(e.response?.response ?? {
					code: "?",
					message: i(pg.installRequestFailed)
				});
			}
		});
		return () => n.unsubscribe();
	}, [e, t]);
	let h = a !== "installing";
	return /* @__PURE__ */ K(N, {
		open: e,
		onClose: h ? n : void 0,
		maxWidth: "sm",
		fullWidth: !0,
		children: [
			/* @__PURE__ */ G(te, { children: i(pg.title) }),
			/* @__PURE__ */ K(F, { children: [
				a === "installing" && /* @__PURE__ */ K(B, {
					direction: "row",
					spacing: 2,
					alignItems: "center",
					sx: { py: 2 },
					children: [/* @__PURE__ */ G(M, { size: 28 }), /* @__PURE__ */ G(H, {
						variant: "body2",
						children: i(pg.installing)
					})]
				}),
				a === "success" && c && /* @__PURE__ */ K(B, {
					spacing: 1.5,
					sx: { py: 1 },
					children: [/* @__PURE__ */ K(B, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ G(Mt, { color: "success" }), /* @__PURE__ */ G(H, {
							variant: "body1",
							fontWeight: 600,
							children: i(pg.installComplete)
						})]
					}), /* @__PURE__ */ G(H, {
						variant: "body2",
						color: "text.secondary",
						children: i(pg.schemaReady, {
							schemaName: c.schemaName,
							version: c.version,
							strong: (e) => /* @__PURE__ */ G("strong", { children: e })
						})
					})]
				}),
				a === "error" && /* @__PURE__ */ K(T, {
					sx: { py: 1 },
					children: [
						/* @__PURE__ */ K(B, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							sx: { mb: 1 },
							children: [/* @__PURE__ */ G(Nt, { color: "error" }), /* @__PURE__ */ G(H, {
								variant: "body1",
								fontWeight: 600,
								children: i(pg.installFailed)
							})]
						}),
						c?.remedialAction && /* @__PURE__ */ G(H, {
							variant: "body2",
							color: "text.secondary",
							sx: { mb: 1 },
							children: c.remedialAction
						}),
						f && /* @__PURE__ */ G(Ie, { error: f })
					]
				})
			] }),
			/* @__PURE__ */ G(P, { children: /* @__PURE__ */ G(E, {
				onClick: n,
				disabled: !h,
				variant: "contained",
				children: i(X.close)
			}) })
		]
	});
}, hg = U({
	workflowDatabase: {
		id: "org.rd.plugin.crafterwf.generalTab.workflowDatabase",
		defaultMessage: "Workflow Database:"
	},
	installed: {
		id: "org.rd.plugin.crafterwf.generalTab.installed",
		defaultMessage: "Installed"
	},
	install: {
		id: "org.rd.plugin.crafterwf.generalTab.install",
		defaultMessage: "Install"
	}
}), gg = ({ onSchemaReady: e }) => {
	let t = ru(), { formatMessage: n } = W(), [r, i] = d(!0), [o, c] = d(null), [l, f] = d(), [p, m] = d(!1), h = u(e);
	h.current = e;
	let g = a(() => {
		t && (i(!0), f(void 0), sp(t).subscribe({
			next: (e) => {
				let t = e.response.result;
				c(t), i(!1), t.installed && h.current?.();
			},
			error(e) {
				console.error(e), i(!1), c(null), f(e.response?.response ?? {
					code: "?",
					message: n(X.workflowDatabaseStatusReadFailed)
				});
			}
		}));
	}, [t, n]);
	return s(() => {
		g();
	}, [g]), /* @__PURE__ */ K(T, {
		sx: {
			p: 2,
			maxWidth: 720
		},
		children: [
			/* @__PURE__ */ K(B, {
				direction: "row",
				alignItems: "center",
				spacing: 1,
				flexWrap: "wrap",
				children: [
					/* @__PURE__ */ G(H, {
						variant: "body1",
						component: "span",
						children: n(hg.workflowDatabase)
					}),
					r && /* @__PURE__ */ G(M, { size: 18 }),
					!r && o?.installed && /* @__PURE__ */ K(Ze, { children: [/* @__PURE__ */ G(Mt, {
						color: "success",
						fontSize: "small",
						"aria-hidden": !0
					}), /* @__PURE__ */ G(H, {
						variant: "body1",
						component: "span",
						color: "success.main",
						fontWeight: 500,
						children: n(hg.installed)
					})] }),
					!r && o && !o.installed && /* @__PURE__ */ G(E, {
						variant: "contained",
						size: "small",
						onClick: () => m(!0),
						children: n(hg.install)
					}),
					!r && !o && !l && t && /* @__PURE__ */ G(E, {
						variant: "contained",
						size: "small",
						onClick: () => m(!0),
						children: n(hg.install)
					})
				]
			}),
			l && /* @__PURE__ */ G(T, {
				sx: { mt: 2 },
				children: /* @__PURE__ */ G(Ie, { error: l })
			}),
			t && /* @__PURE__ */ G(mg, {
				open: p,
				siteId: t,
				onClose: () => {
					m(!1), g();
				},
				onInstalled: (e) => {
					c(e), h.current?.();
				}
			})
		]
	});
}, _g = U({
	color: {
		id: "org.rd.plugin.crafterwf.colorSwatchPicker.color",
		defaultMessage: "Color"
	},
	labeledColor: {
		id: "org.rd.plugin.crafterwf.colorSwatchPicker.labeledColor",
		defaultMessage: "{label}: {color}"
	}
});
function vg({ swatch: e, selected: t, resolveColor: n, size: r, onSelect: i }) {
	let { formatMessage: a } = W(), o = a(e.label);
	return /* @__PURE__ */ G(T, {
		component: "button",
		type: "button",
		role: "radio",
		"aria-checked": t,
		"aria-label": o,
		title: o,
		onClick: i,
		sx: (i) => ({
			width: r,
			height: r,
			borderRadius: "50%",
			border: "none",
			padding: 0,
			cursor: "pointer",
			backgroundColor: e.hex,
			boxShadow: t ? `0 0 0 2px ${i.palette.background.paper}, 0 0 0 4px ${n(e.id)}` : `inset 0 0 0 1px ${i.palette.mode === "dark" ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.12)"}`,
			transition: i.transitions.create(["box-shadow", "transform"], { duration: 120 }),
			"&:hover": { transform: "scale(1.08)" },
			"&:focus-visible": {
				outline: `2px solid ${i.palette.primary.main}`,
				outlineOffset: 2
			}
		})
	});
}
var yg = ({ label: e, swatches: t, value: n, onChange: r, resolveColor: i = Xp, size: a = 28, variant: o = "menu" }) => {
	let { formatMessage: s } = W(), [c, l] = d(null), u = t.find((e) => e.id === n) ?? t[0], f = s(u.label), p = !!c, m = /* @__PURE__ */ G(T, {
		role: "radiogroup",
		"aria-label": e || s(_g.color),
		sx: {
			display: "flex",
			flexWrap: "wrap",
			gap: 1,
			maxWidth: 320
		},
		children: t.map((e) => /* @__PURE__ */ G(vg, {
			swatch: e,
			selected: n === e.id,
			resolveColor: i,
			size: a,
			onSelect: () => {
				r(e.id), l(null);
			}
		}, e.id))
	});
	return o === "inline" ? /* @__PURE__ */ K(B, {
		spacing: .75,
		children: [e && /* @__PURE__ */ G(H, {
			variant: "caption",
			color: "text.secondary",
			fontWeight: 600,
			children: e
		}), m]
	}) : /* @__PURE__ */ K(Ze, { children: [/* @__PURE__ */ K(E, {
		size: "small",
		variant: "outlined",
		onClick: (e) => l(e.currentTarget),
		"aria-haspopup": "listbox",
		"aria-expanded": p,
		"aria-label": e ? s(_g.labeledColor, {
			label: e,
			color: f
		}) : f,
		sx: {
			minWidth: 0,
			px: 1,
			py: .5,
			textTransform: "none",
			gap: .75,
			flexShrink: 0
		},
		children: [
			/* @__PURE__ */ G(T, {
				"aria-hidden": !0,
				sx: {
					width: a,
					height: a,
					borderRadius: "50%",
					bgcolor: u.hex,
					boxShadow: (e) => `inset 0 0 0 1px ${e.palette.mode === "dark" ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.12)"}`
				}
			}),
			e && /* @__PURE__ */ G(H, {
				variant: "body2",
				component: "span",
				color: "text.secondary",
				sx: { display: {
					xs: "none",
					sm: "inline"
				} },
				children: e
			}),
			/* @__PURE__ */ G(It, {
				fontSize: "small",
				sx: {
					color: "text.secondary",
					ml: -.25
				}
			})
		]
	}), /* @__PURE__ */ G(de, {
		open: p,
		anchorEl: c,
		onClose: () => l(null),
		anchorOrigin: {
			vertical: "bottom",
			horizontal: "left"
		},
		transformOrigin: {
			vertical: "top",
			horizontal: "left"
		},
		PaperProps: { sx: { p: 1.5 } },
		children: m
	})] });
};
// crafterwf-widget-bundle/eventListeners.ts
function bg(e = "") {
	return {
		contentType: "",
		pathRegex: "",
		packageNamePrefix: "",
		stepId: e
	};
}
function xg() {
	return `listener-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function Sg(e, t = "") {
	return (e ?? []).map((e, t) => ({
		...e,
		clientKey: e.id || `existing-listener-${t}`
	}));
}
// crafterwf-widget-bundle/utils/contentTypeLabel.ts
function Cg(e) {
	let t = e.split("/").filter(Boolean);
	if (t.length === 0) return e;
	let n = t[t.length - 1].replace(/[-_]/g, " "), r = n.charAt(0).toUpperCase() + n.slice(1);
	return t.length > 1 ? `${r} (${t[0].charAt(0).toUpperCase() + t[0].slice(1)})` : r;
}
// crafterwf-widget-bundle/components/projectTools/WorkflowEventListenersSection.tsx
var wg = "*", Tg = U({
	intro: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.intro",
		defaultMessage: "On matching create or edit events, attach content to a package (created when needed) and move it to the selected step. If no Edit listeners are configured, Create listeners also run when content is saved."
	},
	createTab: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.createTab",
		defaultMessage: "Create ({count})"
	},
	editTab: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.editTab",
		defaultMessage: "Edit ({count})"
	},
	addListener: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.addListener",
		defaultMessage: "Add listener"
	},
	noCreateListeners: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.noCreateListeners",
		defaultMessage: "No create listeners configured."
	},
	noEditListeners: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.noEditListeners",
		defaultMessage: "No edit listeners configured."
	},
	anyContentType: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.anyContentType",
		defaultMessage: "Any content type"
	},
	contentType: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.contentType",
		defaultMessage: "Content type"
	},
	pathRegex: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.pathRegex",
		defaultMessage: "Path regex"
	},
	pathRegexHelper: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.pathRegexHelper",
		defaultMessage: "Java regex; leave empty to match any path"
	},
	packageNamePrefix: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.packageNamePrefix",
		defaultMessage: "Package name prefix"
	},
	packageNamePrefixHelper: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.packageNamePrefixHelper",
		defaultMessage: "Used when creating a new package"
	},
	targetStep: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.targetStep",
		defaultMessage: "Target step"
	},
	removeListener: {
		id: "org.rd.plugin.crafterwf.workflowEventListenersSection.removeListener",
		defaultMessage: "Remove listener"
	}
});
function Eg(e, t) {
	return t.find((t) => t.id === e) || t.find((t) => t.label === e) || {
		id: e,
		label: e.startsWith("/") ? Cg(e) : e
	};
}
var Dg = ({ steps: e, createListeners: t, editListeners: r, onCreateListenersChange: i, onEditListenersChange: a }) => {
	let o = ru(), { formatMessage: c } = W(), [f, p] = d("create"), [m, h] = d([]), g = e[0]?.id || "", _ = u(i), v = u(a);
	s(() => {
		_.current = i, v.current = a;
	}), s(() => {
		if (!o) return;
		let e = Lt(o).subscribe({
			next(e) {
				let t = (e ?? []).map((e) => ({
					id: (e.id || e.name || "").trim(),
					label: (e.name || e.id || "").trim()
				})).filter((e) => e.id).sort((e, t) => e.label.localeCompare(t.label));
				h(t);
			},
			error() {
				h([]);
			}
		});
		return () => e.unsubscribe();
	}, [o]), s(() => {
		if (!m.length) return;
		let e = (e, t) => {
			let n = !1, r = e.map((e) => {
				if (!e.contentType || e.contentType.startsWith("/")) return e;
				let t = Eg(e.contentType, m);
				return t.id !== e.contentType && t.id.startsWith("/") ? (n = !0, {
					...e,
					contentType: t.id
				}) : e;
			});
			n && t(r);
		};
		e(t, _.current), e(r, v.current);
	}, [
		m,
		t,
		r
	]);
	let y = l(() => e.filter((e) => e.id).map((e) => ({
		id: e.id,
		name: e.name?.trim() || e.id || c(X.step)
	})), [e, c]), b = f === "create" ? t : r, x = f === "create" ? i : a, C = () => {
		x([...b, {
			...bg(g),
			clientKey: xg()
		}]);
	}, w = (e) => {
		x(b.filter((t, n) => n !== e));
	}, D = (e, t) => {
		x(b.map((n, r) => r === e ? {
			...n,
			...t
		} : n));
	};
	return /* @__PURE__ */ K(B, {
		spacing: 1.5,
		sx: { flexShrink: 0 },
		children: [
			/* @__PURE__ */ G(H, {
				variant: "body2",
				color: "text.secondary",
				children: c(Tg.intro)
			}),
			/* @__PURE__ */ K(Te, {
				value: f,
				onChange: (e, t) => p(t),
				children: [/* @__PURE__ */ G(_e, {
					value: "create",
					label: c(Tg.createTab, { count: t.length })
				}), /* @__PURE__ */ G(_e, {
					value: "edit",
					label: c(Tg.editTab, { count: r.length })
				})]
			}),
			/* @__PURE__ */ G(T, {
				sx: {
					display: "flex",
					justifyContent: "flex-end"
				},
				children: /* @__PURE__ */ G(E, {
					size: "small",
					startIcon: /* @__PURE__ */ G(Pt, {}),
					onClick: C,
					children: c(Tg.addListener)
				})
			}),
			/* @__PURE__ */ K(B, {
				spacing: 1.25,
				children: [b.length === 0 && /* @__PURE__ */ G(H, {
					variant: "body2",
					color: "text.secondary",
					children: c(f === "create" ? Tg.noCreateListeners : Tg.noEditListeners)
				}), b.map((e, t) => /* @__PURE__ */ K(T, {
					sx: (e) => ({
						display: "grid",
						gridTemplateColumns: {
							xs: "1fr",
							md: "1.2fr 1.2fr 1fr 1fr auto"
						},
						gap: 1,
						alignItems: "start",
						p: 1.25,
						borderRadius: 1,
						border: `1px solid ${e.palette.divider}`,
						bgcolor: "background.paper"
					}),
					children: [
						/* @__PURE__ */ G(S, {
							size: "small",
							options: [{
								id: wg,
								label: c(Tg.anyContentType)
							}, ...m],
							value: e.contentType ? Eg(e.contentType, m) : {
								id: wg,
								label: c(Tg.anyContentType)
							},
							onChange: (e, n) => D(t, { contentType: n?.id === wg ? "" : n?.id || "" }),
							getOptionLabel: (e) => e.label || e.id,
							isOptionEqualToValue: (e, t) => e.id === t.id,
							renderOption: (e, t) => /* @__PURE__ */ n("li", {
								...e,
								key: t.id
							}, /* @__PURE__ */ K(B, {
								spacing: 0,
								children: [/* @__PURE__ */ G(H, {
									variant: "body2",
									children: t.label
								}), t.id !== wg && t.id !== t.label && /* @__PURE__ */ G(H, {
									variant: "caption",
									color: "text.secondary",
									children: t.id
								})]
							})),
							renderInput: (e) => /* @__PURE__ */ G(Ee, {
								...e,
								label: c(Tg.contentType)
							})
						}),
						/* @__PURE__ */ G(Ee, {
							size: "small",
							label: c(Tg.pathRegex),
							placeholder: "^/site/website/.*",
							value: e.pathRegex,
							onChange: (e) => D(t, { pathRegex: e.target.value }),
							helperText: c(Tg.pathRegexHelper)
						}),
						/* @__PURE__ */ G(Ee, {
							size: "small",
							label: c(Tg.packageNamePrefix),
							required: !0,
							value: e.packageNamePrefix,
							onChange: (e) => D(t, { packageNamePrefix: e.target.value }),
							helperText: c(Tg.packageNamePrefixHelper)
						}),
						/* @__PURE__ */ K(ne, {
							size: "small",
							required: !0,
							children: [/* @__PURE__ */ G(ae, {
								id: `listener-step-${e.clientKey}`,
								children: c(Tg.targetStep)
							}), /* @__PURE__ */ G(he, {
								labelId: `listener-step-${e.clientKey}`,
								label: c(Tg.targetStep),
								value: e.stepId || "",
								onChange: (e) => D(t, { stepId: e.target.value }),
								children: y.map((e) => /* @__PURE__ */ G(le, {
									value: e.id,
									children: e.name
								}, e.id))
							})]
						}),
						/* @__PURE__ */ G(R, {
							"aria-label": c(Tg.removeListener),
							onClick: () => w(t),
							sx: { mt: {
								xs: 0,
								md: .5
							} },
							children: /* @__PURE__ */ G($e, {})
						})
					]
				}, e.clientKey))]
			})
		]
	});
}, Og = U({
	dialogTitle: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.dialogTitle",
		defaultMessage: "Step rules — {stepName}"
	},
	rolesHeading: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.rolesHeading",
		defaultMessage: "Roles"
	},
	rolesHint: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.rolesHint",
		defaultMessage: "Controls which Studio groups can move a package into this step."
	},
	allRoles: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.allRoles",
		defaultMessage: "All roles"
	},
	includeRoles: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.includeRoles",
		defaultMessage: "Include only these roles"
	},
	excludeRoles: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.excludeRoles",
		defaultMessage: "Exclude these roles"
	},
	allowedRoles: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.allowedRoles",
		defaultMessage: "Allowed roles"
	},
	excludedRoles: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.excludedRoles",
		defaultMessage: "Excluded roles"
	},
	selectGroups: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.selectGroups",
		defaultMessage: "Select Studio groups"
	},
	contentHeading: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.contentHeading",
		defaultMessage: "Content"
	},
	contentHint: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.contentHint",
		defaultMessage: "Every content item attached to the package must match at least one path pattern or content type when restricted."
	},
	allContent: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.allContent",
		defaultMessage: "All content"
	},
	matchingContentOnly: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.matchingContentOnly",
		defaultMessage: "Only matching paths or content types"
	},
	pathPatterns: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.pathPatterns",
		defaultMessage: "Path patterns"
	},
	pathPatternsHelp: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.pathPatternsHelp",
		defaultMessage: "One pattern per line. Use * and ** wildcards."
	},
	contentTypes: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.contentTypes",
		defaultMessage: "Content types"
	},
	contentTypesHelp: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.contentTypesHelp",
		defaultMessage: "One content type per line (e.g. /page/article)."
	},
	apply: {
		id: "org.rd.plugin.crafterwf.workflowStepRulesDialog.apply",
		defaultMessage: "Apply"
	}
}), kg = ({ open: e, stepName: t, roleRule: r, contentRule: i, onClose: a, onSave: o }) => {
	let { formatMessage: c } = W(), [u, f] = d("all"), [p, m] = d([]), [h, g] = d("all"), [_, v] = d(""), [y, b] = d(""), [x, C] = d([]);
	s(() => {
		if (!e) return;
		let t = r ?? mf(), n = i ?? hf();
		f(t.mode), m(t.roles ?? []), g(n.mode), v((n.pathPatterns ?? []).join("\n")), b((n.contentTypes ?? []).join("\n"));
	}, [
		e,
		r,
		i
	]), s(() => {
		e && Rt({
			limit: 500,
			offset: 0
		}).subscribe({
			next(e) {
				let t = e.map((e) => ({
					id: Number(e.id),
					name: (e.name || e.groupName || "").trim()
				})).filter((e) => e.name && e.id != null && !Number.isNaN(e.id));
				C(t);
			},
			error() {
				C([]);
			}
		});
	}, [e]);
	let w = l(() => p.map((e) => x.find((t) => t.name === e)).filter((e) => !!e), [p, x]), D = (e) => e.split(/\r?\n/).map((e) => e.trim()).filter(Boolean);
	return /* @__PURE__ */ K(N, {
		open: e,
		onClose: a,
		maxWidth: "sm",
		fullWidth: !0,
		children: [
			/* @__PURE__ */ G(te, { children: c(Og.dialogTitle, { stepName: t }) }),
			/* @__PURE__ */ G(F, {
				dividers: !0,
				children: /* @__PURE__ */ K(B, {
					spacing: 2.5,
					children: [/* @__PURE__ */ K(T, { children: [
						/* @__PURE__ */ G(H, {
							variant: "subtitle2",
							fontWeight: 600,
							gutterBottom: !0,
							children: c(Og.rolesHeading)
						}),
						/* @__PURE__ */ G(H, {
							variant: "body2",
							color: "text.secondary",
							sx: { mb: 1 },
							children: c(Og.rolesHint)
						}),
						/* @__PURE__ */ G(ne, {
							component: "fieldset",
							variant: "standard",
							children: /* @__PURE__ */ K(me, {
								value: u,
								onChange: (e) => f(e.target.value),
								children: [
									/* @__PURE__ */ G(L, {
										value: "all",
										control: /* @__PURE__ */ G(pe, { size: "small" }),
										label: c(Og.allRoles)
									}),
									/* @__PURE__ */ G(L, {
										value: "include",
										control: /* @__PURE__ */ G(pe, { size: "small" }),
										label: c(Og.includeRoles)
									}),
									/* @__PURE__ */ G(L, {
										value: "exclude",
										control: /* @__PURE__ */ G(pe, { size: "small" }),
										label: c(Og.excludeRoles)
									})
								]
							})
						}),
						u !== "all" && /* @__PURE__ */ G(S, {
							multiple: !0,
							options: x,
							value: w,
							onChange: (e, t) => m(t.map((e) => e.name)),
							getOptionLabel: (e) => e.name,
							isOptionEqualToValue: (e, t) => e.name === t.name,
							renderTags: (e, t) => e.map((e, r) => /* @__PURE__ */ n(j, {
								...t({ index: r }),
								key: e.name,
								label: e.name,
								size: "small"
							})),
							renderInput: (e) => /* @__PURE__ */ G(Ee, {
								...e,
								label: c(u === "include" ? Og.allowedRoles : Og.excludedRoles),
								placeholder: c(Og.selectGroups),
								size: "small",
								sx: { mt: 1 }
							})
						})
					] }), /* @__PURE__ */ K(T, { children: [
						/* @__PURE__ */ G(H, {
							variant: "subtitle2",
							fontWeight: 600,
							gutterBottom: !0,
							children: c(Og.contentHeading)
						}),
						/* @__PURE__ */ G(H, {
							variant: "body2",
							color: "text.secondary",
							sx: { mb: 1 },
							children: c(Og.contentHint)
						}),
						/* @__PURE__ */ G(ne, {
							component: "fieldset",
							variant: "standard",
							children: /* @__PURE__ */ K(me, {
								value: h,
								onChange: (e) => g(e.target.value),
								children: [/* @__PURE__ */ G(L, {
									value: "all",
									control: /* @__PURE__ */ G(pe, { size: "small" }),
									label: c(Og.allContent)
								}), /* @__PURE__ */ G(L, {
									value: "any",
									control: /* @__PURE__ */ G(pe, { size: "small" }),
									label: c(Og.matchingContentOnly)
								})]
							})
						}),
						h === "any" && /* @__PURE__ */ K(B, {
							spacing: 1.5,
							sx: { mt: 1 },
							children: [/* @__PURE__ */ G(Ee, {
								label: c(Og.pathPatterns),
								value: _,
								onChange: (e) => v(e.target.value),
								multiline: !0,
								minRows: 3,
								placeholder: "/site/website/**\n/static-assets/images/**",
								helperText: c(Og.pathPatternsHelp),
								fullWidth: !0,
								size: "small"
							}), /* @__PURE__ */ G(Ee, {
								label: c(Og.contentTypes),
								value: y,
								onChange: (e) => b(e.target.value),
								multiline: !0,
								minRows: 2,
								placeholder: "/page/home\n/component/hero",
								helperText: c(Og.contentTypesHelp),
								fullWidth: !0,
								size: "small"
							})]
						})
					] })]
				})
			}),
			/* @__PURE__ */ K(P, { children: [/* @__PURE__ */ G(E, {
				onClick: a,
				children: c(X.cancel)
			}), /* @__PURE__ */ G(E, {
				variant: "contained",
				onClick: () => {
					o({
						mode: u,
						roles: u === "all" ? [] : p
					}, {
						mode: h,
						pathPatterns: h === "all" ? [] : D(_),
						contentTypes: h === "all" ? [] : D(y)
					}), a();
				},
				children: c(Og.apply)
			})] })
		]
	});
};
// node_modules/classcat/index.js
function Ag(e) {
	if (typeof e == "string" || typeof e == "number") return "" + e;
	let t = "";
	if (Array.isArray(e)) for (let n = 0, r; n < e.length; n++) (r = Ag(e[n])) !== "" && (t += (t && " ") + r);
	else for (let n in e) e[n] && (t += (t && " ") + n);
	return t;
}
// node_modules/d3-dispatch/dist/d3-dispatch.mjs
var jg = { value: () => {} };
function Mg() {
	for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
		if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw Error("illegal type: " + r);
		n[r] = [];
	}
	return new Ng(n);
}
function Ng(e) {
	this._ = e;
}
function Pg(e, t) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var n = "", r = e.indexOf(".");
		if (r >= 0 && (n = e.slice(r + 1), e = e.slice(0, r)), e && !t.hasOwnProperty(e)) throw Error("unknown type: " + e);
		return {
			type: e,
			name: n
		};
	});
}
Ng.prototype = Mg.prototype = {
	constructor: Ng,
	on: function(e, t) {
		var n = this._, r = Pg(e + "", n), i, a = -1, o = r.length;
		if (arguments.length < 2) {
			for (; ++a < o;) if ((i = (e = r[a]).type) && (i = Fg(n[i], e.name))) return i;
		} else {
			if (t != null && typeof t != "function") throw Error("invalid callback: " + t);
			for (; ++a < o;) if (i = (e = r[a]).type) n[i] = Ig(n[i], e.name, t);
			else if (t == null) for (i in n) n[i] = Ig(n[i], e.name, null);
			return this;
		}
	},
	copy: function() {
		var e = {}, t = this._;
		for (var n in t) e[n] = t[n].slice();
		return new Ng(e);
	},
	call: function(e, t) {
		if ((i = arguments.length - 2) > 0) for (var n = Array(i), r = 0, i, a; r < i; ++r) n[r] = arguments[r + 2];
		if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
		for (a = this._[e], r = 0, i = a.length; r < i; ++r) a[r].value.apply(t, n);
	},
	apply: function(e, t, n) {
		if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
		for (var r = this._[e], i = 0, a = r.length; i < a; ++i) r[i].value.apply(t, n);
	}
};
function Fg(e, t) {
	for (var n = 0, r = e.length, i; n < r; ++n) if ((i = e[n]).name === t) return i.value;
}
function Ig(e, t, n) {
	for (var r = 0, i = e.length; r < i; ++r) if (e[r].name === t) {
		e[r] = jg, e = e.slice(0, r).concat(e.slice(r + 1));
		break;
	}
	return n != null && e.push({
		name: t,
		value: n
	}), e;
}
// node_modules/d3-selection/dist/d3-selection.mjs
var Lg = "http://www.w3.org/1999/xhtml", Rg = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: Lg,
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
function zg(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Rg.hasOwnProperty(t) ? {
		space: Rg[t],
		local: e
	} : e;
}
function Bg(e) {
	return function() {
		var t = this.ownerDocument, n = this.namespaceURI;
		return n === Lg && t.documentElement.namespaceURI === Lg ? t.createElement(e) : t.createElementNS(n, e);
	};
}
function Vg(e) {
	return function() {
		return this.ownerDocument.createElementNS(e.space, e.local);
	};
}
function Hg(e) {
	var t = zg(e);
	return (t.local ? Vg : Bg)(t);
}
function Ug() {}
function Wg(e) {
	return e == null ? Ug : function() {
		return this.querySelector(e);
	};
}
function Gg(e) {
	typeof e != "function" && (e = Wg(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
	return new N1(r, this._parents);
}
function Kg(e) {
	return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function qg() {
	return [];
}
function Jg(e) {
	return e == null ? qg : function() {
		return this.querySelectorAll(e);
	};
}
function Yg(e) {
	return function() {
		return Kg(e.apply(this, arguments));
	};
}
function Xg(e) {
	e = typeof e == "function" ? Yg(e) : Jg(e);
	for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
	return new N1(r, i);
}
function Zg(e) {
	return function() {
		return this.matches(e);
	};
}
function Qg(e) {
	return function(t) {
		return t.matches(e);
	};
}
var $g = Array.prototype.find;
function e_(e) {
	return function() {
		return $g.call(this.children, e);
	};
}
function t_() {
	return this.firstElementChild;
}
function n_(e) {
	return this.select(e == null ? t_ : e_(typeof e == "function" ? e : Qg(e)));
}
var r_ = Array.prototype.filter;
function i_() {
	return Array.from(this.children);
}
function a_(e) {
	return function() {
		return r_.call(this.children, e);
	};
}
function o_(e) {
	return this.selectAll(e == null ? i_ : a_(typeof e == "function" ? e : Qg(e)));
}
function s_(e) {
	typeof e != "function" && (e = Zg(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new N1(r, this._parents);
}
function c_(e) {
	return Array(e.length);
}
function l_() {
	return new N1(this._enter || this._groups.map(c_), this._parents);
}
function u_(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
u_.prototype = {
	constructor: u_,
	appendChild: function(e) {
		return this._parent.insertBefore(e, this._next);
	},
	insertBefore: function(e, t) {
		return this._parent.insertBefore(e, t);
	},
	querySelector: function(e) {
		return this._parent.querySelector(e);
	},
	querySelectorAll: function(e) {
		return this._parent.querySelectorAll(e);
	}
};
function d_(e) {
	return function() {
		return e;
	};
}
function f_(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new u_(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function p_(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new u_(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function m_(e) {
	return e.__data__;
}
function h_(e, t) {
	if (!arguments.length) return Array.from(this, m_);
	var n = t ? p_ : f_, r = this._parents, i = this._groups;
	typeof e != "function" && (e = d_(e));
	for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
		var u = r[l], d = i[l], f = d.length, p = g_(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
		n(u, d, h, g, c[l] = Array(f), p, t);
		for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
			for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
			y._next = b || null;
		}
	}
	return o = new N1(o, r), o._enter = s, o._exit = c, o;
}
function g_(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function __() {
	return new N1(this._exit || this._groups.map(c_), this._parents);
}
function v_(e, t, n) {
	var r = this.enter(), i = this, a = this.exit();
	return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
}
function y_(e) {
	for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
	for (; c < i; ++c) s[c] = n[c];
	return new N1(s, this._parents);
}
function b_() {
	for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
	return this;
}
function x_(e) {
	e ||= S_;
	function t(t, n) {
		return t && n ? e(t.__data__, n.__data__) : !t - !n;
	}
	for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
		for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
		c.sort(t);
	}
	return new N1(i, this._parents).order();
}
function S_(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function C_() {
	var e = arguments[0];
	return arguments[0] = this, e.apply(null, arguments), this;
}
function w_() {
	return Array.from(this);
}
function T_() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
		var o = r[i];
		if (o) return o;
	}
	return null;
}
function E_() {
	let e = 0;
	for (let t of this) ++e;
	return e;
}
function D_() {
	return !this.node();
}
function O_(e) {
	for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
	return this;
}
function k_(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function A_(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function j_(e, t) {
	return function() {
		this.setAttribute(e, t);
	};
}
function M_(e, t) {
	return function() {
		this.setAttributeNS(e.space, e.local, t);
	};
}
function N_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
	};
}
function P_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
	};
}
function F_(e, t) {
	var n = zg(e);
	if (arguments.length < 2) {
		var r = this.node();
		return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
	}
	return this.each((t == null ? n.local ? A_ : k_ : typeof t == "function" ? n.local ? P_ : N_ : n.local ? M_ : j_)(n, t));
}
function I_(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function L_(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function R_(e, t, n) {
	return function() {
		this.style.setProperty(e, t, n);
	};
}
function z_(e, t, n) {
	return function() {
		var r = t.apply(this, arguments);
		r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
	};
}
function B_(e, t, n) {
	return arguments.length > 1 ? this.each((t == null ? L_ : typeof t == "function" ? z_ : R_)(e, t, n ?? "")) : V_(this.node(), e);
}
function V_(e, t) {
	return e.style.getPropertyValue(t) || I_(e).getComputedStyle(e, null).getPropertyValue(t);
}
function H_(e) {
	return function() {
		delete this[e];
	};
}
function U_(e, t) {
	return function() {
		this[e] = t;
	};
}
function W_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? delete this[e] : this[e] = n;
	};
}
function G_(e, t) {
	return arguments.length > 1 ? this.each((t == null ? H_ : typeof t == "function" ? W_ : U_)(e, t)) : this.node()[e];
}
function K_(e) {
	return e.trim().split(/^|\s+/);
}
function q_(e) {
	return e.classList || new J_(e);
}
function J_(e) {
	this._node = e, this._names = K_(e.getAttribute("class") || "");
}
J_.prototype = {
	add: function(e) {
		this._names.indexOf(e) < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
	},
	remove: function(e) {
		var t = this._names.indexOf(e);
		t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
	},
	contains: function(e) {
		return this._names.indexOf(e) >= 0;
	}
};
function Y_(e, t) {
	for (var n = q_(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function X_(e, t) {
	for (var n = q_(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function Z_(e) {
	return function() {
		Y_(this, e);
	};
}
function Q_(e) {
	return function() {
		X_(this, e);
	};
}
function $_(e, t) {
	return function() {
		(t.apply(this, arguments) ? Y_ : X_)(this, e);
	};
}
function e1(e, t) {
	var n = K_(e + "");
	if (arguments.length < 2) {
		for (var r = q_(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
		return !0;
	}
	return this.each((typeof t == "function" ? $_ : t ? Z_ : Q_)(n, t));
}
function t1() {
	this.textContent = "";
}
function n1(e) {
	return function() {
		this.textContent = e;
	};
}
function r1(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.textContent = t ?? "";
	};
}
function i1(e) {
	return arguments.length ? this.each(e == null ? t1 : (typeof e == "function" ? r1 : n1)(e)) : this.node().textContent;
}
function a1() {
	this.innerHTML = "";
}
function o1(e) {
	return function() {
		this.innerHTML = e;
	};
}
function s1(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.innerHTML = t ?? "";
	};
}
function c1(e) {
	return arguments.length ? this.each(e == null ? a1 : (typeof e == "function" ? s1 : o1)(e)) : this.node().innerHTML;
}
function l1() {
	this.nextSibling && this.parentNode.appendChild(this);
}
function u1() {
	return this.each(l1);
}
function d1() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function f1() {
	return this.each(d1);
}
function p1(e) {
	var t = typeof e == "function" ? e : Hg(e);
	return this.select(function() {
		return this.appendChild(t.apply(this, arguments));
	});
}
function m1() {
	return null;
}
function h1(e, t) {
	var n = typeof e == "function" ? e : Hg(e), r = t == null ? m1 : typeof t == "function" ? t : Wg(t);
	return this.select(function() {
		return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
	});
}
function g1() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
function _1() {
	return this.each(g1);
}
function v1() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function y1() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function b1(e) {
	return this.select(e ? y1 : v1);
}
function x1(e) {
	return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function S1(e) {
	return function(t) {
		e.call(this, t, this.__data__);
	};
}
function C1(e) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var t = "", n = e.indexOf(".");
		return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
			type: e,
			name: t
		};
	});
}
function w1(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function T1(e, t, n) {
	return function() {
		var r = this.__on, i, a = S1(t);
		if (r) {
			for (var o = 0, s = r.length; o < s; ++o) if ((i = r[o]).type === e.type && i.name === e.name) {
				this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = a, i.options = n), i.value = t;
				return;
			}
		}
		this.addEventListener(e.type, a, n), i = {
			type: e.type,
			name: e.name,
			value: t,
			listener: a,
			options: n
		}, r ? r.push(i) : this.__on = [i];
	};
}
function E1(e, t, n) {
	var r = C1(e + ""), i, a = r.length, o;
	if (arguments.length < 2) {
		var s = this.node().__on;
		if (s) {
			for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
		}
	} else {
		for (s = t ? T1 : w1, i = 0; i < a; ++i) this.each(s(r[i], t, n));
		return this;
	}
}
function D1(e, t, n) {
	var r = I_(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function O1(e, t) {
	return function() {
		return D1(this, e, t);
	};
}
function k1(e, t) {
	return function() {
		return D1(this, e, t.apply(this, arguments));
	};
}
function A1(e, t) {
	return this.each((typeof t == "function" ? k1 : O1)(e, t));
}
function* j1() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
}
var M1 = [null];
function N1(e, t) {
	this._groups = e, this._parents = t;
}
function P1() {
	return new N1([[document.documentElement]], M1);
}
function F1() {
	return this;
}
N1.prototype = P1.prototype = {
	constructor: N1,
	select: Gg,
	selectAll: Xg,
	selectChild: n_,
	selectChildren: o_,
	filter: s_,
	data: h_,
	enter: l_,
	exit: __,
	join: v_,
	merge: y_,
	selection: F1,
	order: b_,
	sort: x_,
	call: C_,
	nodes: w_,
	node: T_,
	size: E_,
	empty: D_,
	each: O_,
	attr: F_,
	style: B_,
	property: G_,
	classed: e1,
	text: i1,
	html: c1,
	raise: u1,
	lower: f1,
	append: p1,
	insert: h1,
	remove: _1,
	clone: b1,
	datum: x1,
	on: E1,
	dispatch: A1,
	[Symbol.iterator]: j1
};
function I1(e) {
	return typeof e == "string" ? new N1([[document.querySelector(e)]], [document.documentElement]) : new N1([[e]], M1);
}
var L1 = 0;
function R1() {
	return new z1();
}
function z1() {
	this._ = "@" + (++L1).toString(36);
}
z1.prototype = R1.prototype = {
	constructor: z1,
	get: function(e) {
		for (var t = this._; !(t in e);) if (!(e = e.parentNode)) return;
		return e[t];
	},
	set: function(e, t) {
		return e[this._] = t;
	},
	remove: function(e) {
		return this._ in e && delete e[this._];
	},
	toString: function() {
		return this._;
	}
};
function B1(e) {
	let t;
	for (; t = e.sourceEvent;) e = t;
	return e;
}
function V1(e, t) {
	if (e = B1(e), t === void 0 && (t = e.currentTarget), t) {
		var n = t.ownerSVGElement || t;
		if (n.createSVGPoint) {
			var r = n.createSVGPoint();
			return r.x = e.clientX, r.y = e.clientY, r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
		}
		if (t.getBoundingClientRect) {
			var i = t.getBoundingClientRect();
			return [e.clientX - i.left - t.clientLeft, e.clientY - i.top - t.clientTop];
		}
	}
	return [e.pageX, e.pageY];
}
// node_modules/d3-drag/dist/d3-drag.mjs
var H1 = { passive: !1 }, U1 = {
	capture: !0,
	passive: !1
};
function W1(e) {
	e.stopImmediatePropagation();
}
function G1(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function K1(e) {
	var t = e.document.documentElement, n = I1(e).on("dragstart.drag", G1, U1);
	"onselectstart" in t ? n.on("selectstart.drag", G1, U1) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function q1(e, t) {
	var n = e.document.documentElement, r = I1(e).on("dragstart.drag", null);
	t && (r.on("click.drag", G1, U1), setTimeout(function() {
		r.on("click.drag", null);
	}, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
var J1 = (e) => () => e;
function Y1(e, { sourceEvent: t, subject: n, target: r, identifier: i, active: a, x: o, y: s, dx: c, dy: l, dispatch: u }) {
	Object.defineProperties(this, {
		type: {
			value: e,
			enumerable: !0,
			configurable: !0
		},
		sourceEvent: {
			value: t,
			enumerable: !0,
			configurable: !0
		},
		subject: {
			value: n,
			enumerable: !0,
			configurable: !0
		},
		target: {
			value: r,
			enumerable: !0,
			configurable: !0
		},
		identifier: {
			value: i,
			enumerable: !0,
			configurable: !0
		},
		active: {
			value: a,
			enumerable: !0,
			configurable: !0
		},
		x: {
			value: o,
			enumerable: !0,
			configurable: !0
		},
		y: {
			value: s,
			enumerable: !0,
			configurable: !0
		},
		dx: {
			value: c,
			enumerable: !0,
			configurable: !0
		},
		dy: {
			value: l,
			enumerable: !0,
			configurable: !0
		},
		_: { value: u }
	});
}
Y1.prototype.on = function() {
	var e = this._.on.apply(this._, arguments);
	return e === this._ ? this : e;
};
function X1(e) {
	return !e.ctrlKey && !e.button;
}
function Z1() {
	return this.parentNode;
}
function Q1(e, t) {
	return t ?? {
		x: e.x,
		y: e.y
	};
}
function $1() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function e0() {
	var e = X1, t = Z1, n = Q1, r = $1, i = {}, a = Mg("start", "drag", "end"), o = 0, s, c, l, u, d = 0;
	function f(e) {
		e.on("mousedown.drag", p).filter(r).on("touchstart.drag", g).on("touchmove.drag", _, H1).on("touchend.drag touchcancel.drag", v).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	function p(n, r) {
		if (!u && e.call(this, n, r)) {
			var i = y(this, t.call(this, n, r), n, r, "mouse");
			i && (I1(n.view).on("mousemove.drag", m, U1).on("mouseup.drag", h, U1), K1(n.view), W1(n), l = !1, s = n.clientX, c = n.clientY, i("start", n));
		}
	}
	function m(e) {
		if (G1(e), !l) {
			var t = e.clientX - s, n = e.clientY - c;
			l = t * t + n * n > d;
		}
		i.mouse("drag", e);
	}
	function h(e) {
		I1(e.view).on("mousemove.drag mouseup.drag", null), q1(e.view, l), G1(e), i.mouse("end", e);
	}
	function g(n, r) {
		if (e.call(this, n, r)) for (var i = n.changedTouches, a = t.call(this, n, r), o = i.length, s = 0, c; s < o; ++s) (c = y(this, a, n, r, i[s].identifier, i[s])) && (W1(n), c("start", n, i[s]));
	}
	function _(e) {
		for (var t = e.changedTouches, n = t.length, r = 0, a; r < n; ++r) (a = i[t[r].identifier]) && (G1(e), a("drag", e, t[r]));
	}
	function v(e) {
		var t = e.changedTouches, n = t.length, r, a;
		for (u && clearTimeout(u), u = setTimeout(function() {
			u = null;
		}, 500), r = 0; r < n; ++r) (a = i[t[r].identifier]) && (W1(e), a("end", e, t[r]));
	}
	function y(e, t, r, s, c, l) {
		var u = a.copy(), d = V1(l || r, t), p, m, h;
		if ((h = n.call(e, new Y1("beforestart", {
			sourceEvent: r,
			target: f,
			identifier: c,
			active: o,
			x: d[0],
			y: d[1],
			dx: 0,
			dy: 0,
			dispatch: u
		}), s)) != null) return p = h.x - d[0] || 0, m = h.y - d[1] || 0, function n(r, a, l) {
			var g = d, _;
			switch (r) {
				case "start":
					i[c] = n, _ = o++;
					break;
				case "end": delete i[c], --o;
				case "drag": d = V1(l || a, t), _ = o;
			}
			u.call(r, e, new Y1(r, {
				sourceEvent: a,
				subject: h,
				target: f,
				identifier: c,
				active: _,
				x: d[0] + p,
				y: d[1] + m,
				dx: d[0] - g[0],
				dy: d[1] - g[1],
				dispatch: u
			}), s);
		};
	}
	return f.filter = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : J1(!!t), f) : e;
	}, f.container = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : J1(e), f) : t;
	}, f.subject = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : J1(e), f) : n;
	}, f.touchable = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : J1(!!e), f) : r;
	}, f.on = function() {
		var e = a.on.apply(a, arguments);
		return e === a ? f : e;
	}, f.clickDistance = function(e) {
		return arguments.length ? (d = (e = +e) * e, f) : Math.sqrt(d);
	}, f;
}
// node_modules/d3-color/dist/d3-color.mjs
function t0(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function n0(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
function r0() {}
var i0 = .7, a0 = 1 / i0, o0 = "\\s*([+-]?\\d+)\\s*", s0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", c0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", l0 = /^#([0-9a-f]{3,8})$/, u0 = RegExp(`^rgb\\(${o0},${o0},${o0}\\)$`), d0 = RegExp(`^rgb\\(${c0},${c0},${c0}\\)$`), f0 = RegExp(`^rgba\\(${o0},${o0},${o0},${s0}\\)$`), p0 = RegExp(`^rgba\\(${c0},${c0},${c0},${s0}\\)$`), m0 = RegExp(`^hsl\\(${s0},${c0},${c0}\\)$`), h0 = RegExp(`^hsla\\(${s0},${c0},${c0},${s0}\\)$`), g0 = {
	aliceblue: 0xf0f8ff,
	antiquewhite: 0xfaebd7,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 0xf0ffff,
	beige: 0xf5f5dc,
	bisque: 0xffe4c4,
	black: 0,
	blanchedalmond: 0xffebcd,
	blue: 255,
	blueviolet: 9055202,
	brown: 0xa52a2a,
	burlywood: 0xdeb887,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 0xd2691e,
	coral: 0xff7f50,
	cornflowerblue: 6591981,
	cornsilk: 0xfff8dc,
	crimson: 0xdc143c,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 0xb8860b,
	darkgray: 0xa9a9a9,
	darkgreen: 25600,
	darkgrey: 0xa9a9a9,
	darkkhaki: 0xbdb76b,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 0xff8c00,
	darkorchid: 0x9932cc,
	darkred: 9109504,
	darksalmon: 0xe9967a,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 0xff1493,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 0xb22222,
	floralwhite: 0xfffaf0,
	forestgreen: 2263842,
	fuchsia: 0xff00ff,
	gainsboro: 0xdcdcdc,
	ghostwhite: 0xf8f8ff,
	gold: 0xffd700,
	goldenrod: 0xdaa520,
	gray: 8421504,
	green: 32768,
	greenyellow: 0xadff2f,
	grey: 8421504,
	honeydew: 0xf0fff0,
	hotpink: 0xff69b4,
	indianred: 0xcd5c5c,
	indigo: 4915330,
	ivory: 0xfffff0,
	khaki: 0xf0e68c,
	lavender: 0xe6e6fa,
	lavenderblush: 0xfff0f5,
	lawngreen: 8190976,
	lemonchiffon: 0xfffacd,
	lightblue: 0xadd8e6,
	lightcoral: 0xf08080,
	lightcyan: 0xe0ffff,
	lightgoldenrodyellow: 0xfafad2,
	lightgray: 0xd3d3d3,
	lightgreen: 9498256,
	lightgrey: 0xd3d3d3,
	lightpink: 0xffb6c1,
	lightsalmon: 0xffa07a,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 0xb0c4de,
	lightyellow: 0xffffe0,
	lime: 65280,
	limegreen: 3329330,
	linen: 0xfaf0e6,
	magenta: 0xff00ff,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 0xba55d3,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 0xc71585,
	midnightblue: 1644912,
	mintcream: 0xf5fffa,
	mistyrose: 0xffe4e1,
	moccasin: 0xffe4b5,
	navajowhite: 0xffdead,
	navy: 128,
	oldlace: 0xfdf5e6,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 0xffa500,
	orangered: 0xff4500,
	orchid: 0xda70d6,
	palegoldenrod: 0xeee8aa,
	palegreen: 0x98fb98,
	paleturquoise: 0xafeeee,
	palevioletred: 0xdb7093,
	papayawhip: 0xffefd5,
	peachpuff: 0xffdab9,
	peru: 0xcd853f,
	pink: 0xffc0cb,
	plum: 0xdda0dd,
	powderblue: 0xb0e0e6,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 0xff0000,
	rosybrown: 0xbc8f8f,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 0xfa8072,
	sandybrown: 0xf4a460,
	seagreen: 3050327,
	seashell: 0xfff5ee,
	sienna: 0xa0522d,
	silver: 0xc0c0c0,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 0xfffafa,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 0xd2b48c,
	teal: 32896,
	thistle: 0xd8bfd8,
	tomato: 0xff6347,
	turquoise: 4251856,
	violet: 0xee82ee,
	wheat: 0xf5deb3,
	white: 0xffffff,
	whitesmoke: 0xf5f5f5,
	yellow: 0xffff00,
	yellowgreen: 0x9acd32
};
t0(r0, x0, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: _0,
	formatHex: _0,
	formatHex8: v0,
	formatHsl: y0,
	formatRgb: b0,
	toString: b0
});
function _0() {
	return this.rgb().formatHex();
}
function v0() {
	return this.rgb().formatHex8();
}
function y0() {
	return P0(this).formatHsl();
}
function b0() {
	return this.rgb().formatRgb();
}
function x0(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = l0.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? S0(t) : n === 3 ? new E0(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? C0(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? C0(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = u0.exec(e)) ? new E0(t[1], t[2], t[3], 1) : (t = d0.exec(e)) ? new E0(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = f0.exec(e)) ? C0(t[1], t[2], t[3], t[4]) : (t = p0.exec(e)) ? C0(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = m0.exec(e)) ? N0(t[1], t[2] / 100, t[3] / 100, 1) : (t = h0.exec(e)) ? N0(t[1], t[2] / 100, t[3] / 100, t[4]) : g0.hasOwnProperty(e) ? S0(g0[e]) : e === "transparent" ? new E0(NaN, NaN, NaN, 0) : null;
}
function S0(e) {
	return new E0(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function C0(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new E0(e, t, n, r);
}
function w0(e) {
	return e instanceof r0 || (e = x0(e)), e ? (e = e.rgb(), new E0(e.r, e.g, e.b, e.opacity)) : new E0();
}
function T0(e, t, n, r) {
	return arguments.length === 1 ? w0(e) : new E0(e, t, n, r ?? 1);
}
function E0(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
t0(E0, T0, n0(r0, {
	brighter(e) {
		return e = e == null ? a0 : a0 ** +e, new E0(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? i0 : i0 ** +e, new E0(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new E0(j0(this.r), j0(this.g), j0(this.b), A0(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: D0,
	formatHex: D0,
	formatHex8: O0,
	formatRgb: k0,
	toString: k0
}));
function D0() {
	return `#${M0(this.r)}${M0(this.g)}${M0(this.b)}`;
}
function O0() {
	return `#${M0(this.r)}${M0(this.g)}${M0(this.b)}${M0((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function k0() {
	let e = A0(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${j0(this.r)}, ${j0(this.g)}, ${j0(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function A0(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function j0(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function M0(e) {
	return e = j0(e), (e < 16 ? "0" : "") + e.toString(16);
}
function N0(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new I0(e, t, n, r);
}
function P0(e) {
	if (e instanceof I0) return new I0(e.h, e.s, e.l, e.opacity);
	if (e instanceof r0 || (e = x0(e)), !e) return new I0();
	if (e instanceof I0) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new I0(o, s, c, e.opacity);
}
function F0(e, t, n, r) {
	return arguments.length === 1 ? P0(e) : new I0(e, t, n, r ?? 1);
}
function I0(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
t0(I0, F0, n0(r0, {
	brighter(e) {
		return e = e == null ? a0 : a0 ** +e, new I0(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? i0 : i0 ** +e, new I0(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new E0(z0(e >= 240 ? e - 240 : e + 120, i, r), z0(e, i, r), z0(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new I0(L0(this.h), R0(this.s), R0(this.l), A0(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = A0(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${L0(this.h)}, ${R0(this.s) * 100}%, ${R0(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function L0(e) {
	return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function R0(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function z0(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
var B0 = Math.PI / 180, V0 = 180 / Math.PI, H0 = 18, U0 = .96422, W0 = 1, G0 = .82521, K0 = 4 / 29, q0 = 6 / 29, J0 = 3 * q0 * q0, Y0 = q0 * q0 * q0;
function X0(e) {
	if (e instanceof Q0) return new Q0(e.l, e.a, e.b, e.opacity);
	if (e instanceof av) return ov(e);
	e instanceof E0 || (e = w0(e));
	var t = nv(e.r), n = nv(e.g), r = nv(e.b), i = $0((.2225045 * t + .7168786 * n + .0606169 * r) / W0), a, o;
	return t === n && n === r ? a = o = i : (a = $0((.4360747 * t + .3850649 * n + .1430804 * r) / U0), o = $0((.0139322 * t + .0971045 * n + .7141733 * r) / G0)), new Q0(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity);
}
function Z0(e, t, n, r) {
	return arguments.length === 1 ? X0(e) : new Q0(e, t, n, r ?? 1);
}
function Q0(e, t, n, r) {
	this.l = +e, this.a = +t, this.b = +n, this.opacity = +r;
}
t0(Q0, Z0, n0(r0, {
	brighter(e) {
		return new Q0(this.l + H0 * (e ?? 1), this.a, this.b, this.opacity);
	},
	darker(e) {
		return new Q0(this.l - H0 * (e ?? 1), this.a, this.b, this.opacity);
	},
	rgb() {
		var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, n = isNaN(this.b) ? e : e - this.b / 200;
		return t = U0 * ev(t), e = W0 * ev(e), n = G0 * ev(n), new E0(tv(3.1338561 * t - 1.6168667 * e - .4906146 * n), tv(-.9787684 * t + 1.9161415 * e + .033454 * n), tv(.0719453 * t - .2289914 * e + 1.4052427 * n), this.opacity);
	}
}));
function $0(e) {
	return e > Y0 ? e ** (1 / 3) : e / J0 + K0;
}
function ev(e) {
	return e > q0 ? e * e * e : J0 * (e - K0);
}
function tv(e) {
	return 255 * (e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055);
}
function nv(e) {
	return (e /= 255) <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function rv(e) {
	if (e instanceof av) return new av(e.h, e.c, e.l, e.opacity);
	if (e instanceof Q0 || (e = X0(e)), e.a === 0 && e.b === 0) return new av(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
	var t = Math.atan2(e.b, e.a) * V0;
	return new av(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function iv(e, t, n, r) {
	return arguments.length === 1 ? rv(e) : new av(e, t, n, r ?? 1);
}
function av(e, t, n, r) {
	this.h = +e, this.c = +t, this.l = +n, this.opacity = +r;
}
function ov(e) {
	if (isNaN(e.h)) return new Q0(e.l, 0, 0, e.opacity);
	var t = e.h * B0;
	return new Q0(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
t0(av, iv, n0(r0, {
	brighter(e) {
		return new av(this.h, this.c, this.l + H0 * (e ?? 1), this.opacity);
	},
	darker(e) {
		return new av(this.h, this.c, this.l - H0 * (e ?? 1), this.opacity);
	},
	rgb() {
		return ov(this).rgb();
	}
}));
var sv = -.14861, cv = 1.78277, lv = -.29227, uv = -.90649, dv = 1.97294, fv = dv * uv, pv = dv * cv, mv = cv * lv - uv * sv;
function hv(e) {
	if (e instanceof _v) return new _v(e.h, e.s, e.l, e.opacity);
	e instanceof E0 || (e = w0(e));
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = (mv * r + fv * t - pv * n) / (mv + fv - pv), a = r - i, o = (dv * (n - i) - lv * a) / uv, s = Math.sqrt(o * o + a * a) / (dv * i * (1 - i)), c = s ? Math.atan2(o, a) * V0 - 120 : NaN;
	return new _v(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function gv(e, t, n, r) {
	return arguments.length === 1 ? hv(e) : new _v(e, t, n, r ?? 1);
}
function _v(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
t0(_v, gv, n0(r0, {
	brighter(e) {
		return e = e == null ? a0 : a0 ** +e, new _v(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? i0 : i0 ** +e, new _v(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = isNaN(this.h) ? 0 : (this.h + 120) * B0, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e), i = Math.sin(e);
		return new E0(255 * (t + n * (sv * r + cv * i)), 255 * (t + n * (lv * r + uv * i)), 255 * (t + dv * r * n), this.opacity);
	}
}));
var vv = (e) => () => e;
function yv(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function bv(e, t, n) {
	return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
		return (e + r * t) ** +n;
	};
}
function xv(e, t) {
	var n = t - e;
	return n ? yv(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : vv(isNaN(e) ? t : e);
}
function Sv(e) {
	return (e = +e) == 1 ? Cv : function(t, n) {
		return n - t ? bv(t, n, e) : vv(isNaN(t) ? n : t);
	};
}
function Cv(e, t) {
	var n = t - e;
	return n ? yv(e, n) : vv(isNaN(e) ? t : e);
}
var wv = (function e(t) {
	var n = Sv(t);
	function r(e, t) {
		var r = n((e = T0(e)).r, (t = T0(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = Cv(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
function Tv(e, t) {
	t ||= [];
	var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), i;
	return function(a) {
		for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
		return r;
	};
}
function Ev(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Dv(e, t) {
	for (var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, i = Array(r), a = Array(n), o = 0; o < r; ++o) i[o] = Iv(e[o], t[o]);
	for (; o < n; ++o) a[o] = t[o];
	return function(e) {
		for (o = 0; o < r; ++o) a[o] = i[o](e);
		return a;
	};
}
function Ov(e, t) {
	var n = /* @__PURE__ */ new Date();
	return e = +e, t = +t, function(r) {
		return n.setTime(e * (1 - r) + t * r), n;
	};
}
function kv(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
function Av(e, t) {
	var n = {}, r = {}, i;
	for (i in typeof e == "object" && e || (e = {}), typeof t == "object" && t || (t = {}), t) i in e ? n[i] = Iv(e[i], t[i]) : r[i] = t[i];
	return function(e) {
		for (i in n) r[i] = n[i](e);
		return r;
	};
}
var jv = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Mv = new RegExp(jv.source, "g");
function Nv(e) {
	return function() {
		return e;
	};
}
function Pv(e) {
	return function(t) {
		return e(t) + "";
	};
}
function Fv(e, t) {
	var n = jv.lastIndex = Mv.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = jv.exec(e)) && (i = Mv.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: kv(r, i)
	})), n = Mv.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? Pv(c[0].x) : Nv(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
function Iv(e, t) {
	var n = typeof t, r;
	return t == null || n === "boolean" ? vv(t) : (n === "number" ? kv : n === "string" ? (r = x0(t)) ? (t = r, wv) : Fv : t instanceof x0 ? wv : t instanceof Date ? Ov : Ev(t) ? Tv : Array.isArray(t) ? Dv : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Av : kv)(e, t);
}
var Lv = 180 / Math.PI, Rv = {
	translateX: 0,
	translateY: 0,
	rotate: 0,
	skewX: 0,
	scaleX: 1,
	scaleY: 1
};
function zv(e, t, n, r, i, a) {
	var o, s, c;
	return (o = Math.sqrt(e * e + t * t)) && (e /= o, t /= o), (c = e * n + t * r) && (n -= e * c, r -= t * c), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, c /= s), e * r < t * n && (e = -e, t = -t, c = -c, o = -o), {
		translateX: i,
		translateY: a,
		rotate: Math.atan2(t, e) * Lv,
		skewX: Math.atan(c) * Lv,
		scaleX: o,
		scaleY: s
	};
}
var Bv;
function Vv(e) {
	let t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
	return t.isIdentity ? Rv : zv(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Hv(e) {
	return e == null || (Bv ||= document.createElementNS("http://www.w3.org/2000/svg", "g"), Bv.setAttribute("transform", e), !(e = Bv.transform.baseVal.consolidate())) ? Rv : (e = e.matrix, zv(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Uv(e, t, n, r) {
	function i(e) {
		return e.length ? e.pop() + " " : "";
	}
	function a(e, r, i, a, o, s) {
		if (e !== i || r !== a) {
			var c = o.push("translate(", null, t, null, n);
			s.push({
				i: c - 4,
				x: kv(e, i)
			}, {
				i: c - 2,
				x: kv(r, a)
			});
		} else (i || a) && o.push("translate(" + i + t + a + n);
	}
	function o(e, t, n, a) {
		e === t ? t && n.push(i(n) + "rotate(" + t + r) : (e - t > 180 ? t += 360 : t - e > 180 && (e += 360), a.push({
			i: n.push(i(n) + "rotate(", null, r) - 2,
			x: kv(e, t)
		}));
	}
	function s(e, t, n, a) {
		e === t ? t && n.push(i(n) + "skewX(" + t + r) : a.push({
			i: n.push(i(n) + "skewX(", null, r) - 2,
			x: kv(e, t)
		});
	}
	function c(e, t, n, r, a, o) {
		if (e !== n || t !== r) {
			var s = a.push(i(a) + "scale(", null, ",", null, ")");
			o.push({
				i: s - 4,
				x: kv(e, n)
			}, {
				i: s - 2,
				x: kv(t, r)
			});
		} else (n !== 1 || r !== 1) && a.push(i(a) + "scale(" + n + "," + r + ")");
	}
	return function(t, n) {
		var r = [], i = [];
		return t = e(t), n = e(n), a(t.translateX, t.translateY, n.translateX, n.translateY, r, i), o(t.rotate, n.rotate, r, i), s(t.skewX, n.skewX, r, i), c(t.scaleX, t.scaleY, n.scaleX, n.scaleY, r, i), t = n = null, function(e) {
			for (var t = -1, n = i.length, a; ++t < n;) r[(a = i[t]).i] = a.x(e);
			return r.join("");
		};
	};
}
var Wv = Uv(Vv, "px, ", "px)", "deg)"), Gv = Uv(Hv, ", ", ")", ")"), Kv = 1e-12;
function qv(e) {
	return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Jv(e) {
	return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Yv(e) {
	return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Xv = (function e(t, n, r) {
	function i(e, i) {
		var a = e[0], o = e[1], s = e[2], c = i[0], l = i[1], u = i[2], d = c - a, f = l - o, p = d * d + f * f, m, h;
		if (p < Kv) h = Math.log(u / s) / t, m = function(e) {
			return [
				a + e * d,
				o + e * f,
				s * Math.exp(t * e * h)
			];
		};
		else {
			var g = Math.sqrt(p), _ = (u * u - s * s + r * p) / (2 * s * n * g), v = (u * u - s * s - r * p) / (2 * u * n * g), y = Math.log(Math.sqrt(_ * _ + 1) - _);
			h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t, m = function(e) {
				var r = e * h, i = qv(y), c = s / (n * g) * (i * Yv(t * r + y) - Jv(y));
				return [
					a + c * d,
					o + c * f,
					s * i / qv(t * r + y)
				];
			};
		}
		return m.duration = Math.abs(h) * 1e3 * t / Math.SQRT2, m;
	}
	return i.rho = function(t) {
		var n = Math.max(.001, +t), r = n * n;
		return e(n, r, r * r);
	}, i;
})(Math.SQRT2, 2, 4);
function Zv(e) {
	return (function t(n) {
		n = +n;
		function r(t, r) {
			var i = e((t = gv(t)).h, (r = gv(r)).h), a = Cv(t.s, r.s), o = Cv(t.l, r.l), s = Cv(t.opacity, r.opacity);
			return function(e) {
				return t.h = i(e), t.s = a(e), t.l = o(e ** +n), t.opacity = s(e), t + "";
			};
		}
		return r.gamma = t, r;
	})(1);
}
Zv(xv), Zv(Cv);
// node_modules/d3-timer/dist/d3-timer.mjs
var Qv = 0, $v = 0, ey = 0, ty = 1e3, ny, ry, iy = 0, ay = 0, oy = 0, sy = typeof performance == "object" && performance.now ? performance : Date, cy = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
	setTimeout(e, 17);
};
function ly() {
	return ay ||= (cy(uy), sy.now() + oy);
}
function uy() {
	ay = 0;
}
function dy() {
	this._call = this._time = this._next = null;
}
dy.prototype = fy.prototype = {
	constructor: dy,
	restart: function(e, t, n) {
		if (typeof e != "function") throw TypeError("callback is not a function");
		n = (n == null ? ly() : +n) + (t == null ? 0 : +t), !this._next && ry !== this && (ry ? ry._next = this : ny = this, ry = this), this._call = e, this._time = n, _y();
	},
	stop: function() {
		this._call && (this._call = null, this._time = 1e400, _y());
	}
};
function fy(e, t, n) {
	var r = new dy();
	return r.restart(e, t, n), r;
}
function py() {
	ly(), ++Qv;
	for (var e = ny, t; e;) (t = ay - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
	--Qv;
}
function my() {
	ay = (iy = sy.now()) + oy, Qv = $v = 0;
	try {
		py();
	} finally {
		Qv = 0, gy(), ay = 0;
	}
}
function hy() {
	var e = sy.now(), t = e - iy;
	t > ty && (oy -= t, iy = e);
}
function gy() {
	for (var e, t = ny, n, r = 1e400; t;) t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : ny = n);
	ry = e, _y(r);
}
function _y(e) {
	Qv || ($v &&= clearTimeout($v), e - ay > 24 ? (e < 1e400 && ($v = setTimeout(my, Math.ceil(e - sy.now() - oy) + 1)), ey &&= clearInterval(ey)) : (ey ||= (iy = sy.now(), setInterval(hy, ty)), Qv = 1, cy(my)));
}
function vy(e, t, n) {
	var r = new dy();
	return t = t == null ? 0 : +t, r.restart((n) => {
		r.stop(), e(n + t);
	}, t, n), r;
}
// node_modules/d3-ease/dist/d3-ease.mjs
function yy(e) {
	return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var by = 3;
(function e(t) {
	t = +t;
	function n(e) {
		return e ** +t;
	}
	return n.exponent = e, n;
})(by), (function e(t) {
	t = +t;
	function n(e) {
		return 1 - (1 - e) ** t;
	}
	return n.exponent = e, n;
})(by), (function e(t) {
	t = +t;
	function n(e) {
		return ((e *= 2) <= 1 ? e ** +t : 2 - (2 - e) ** t) / 2;
	}
	return n.exponent = e, n;
})(by);
function xy(e) {
	return (2 ** (-10 * e) - .0009765625) * 1.0009775171065494;
}
var Sy = 4 / 11;
1 / Sy / Sy;
var Cy = 1.70158;
(function e(t) {
	t = +t;
	function n(e) {
		return (e = +e) * e * (t * (e - 1) + e);
	}
	return n.overshoot = e, n;
})(Cy), (function e(t) {
	t = +t;
	function n(e) {
		return --e * e * ((e + 1) * t + e) + 1;
	}
	return n.overshoot = e, n;
})(Cy), (function e(t) {
	t = +t;
	function n(e) {
		return ((e *= 2) < 1 ? e * e * ((t + 1) * e - t) : (e -= 2) * e * ((t + 1) * e + t) + 2) / 2;
	}
	return n.overshoot = e, n;
})(Cy);
var wy = 2 * Math.PI, Ty = 1, Ey = .3;
(function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= wy);
	function i(e) {
		return t * xy(- --e) * Math.sin((r - e) / n);
	}
	return i.amplitude = function(t) {
		return e(t, n * wy);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Ty, Ey), (function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= wy);
	function i(e) {
		return 1 - t * xy(e = +e) * Math.sin((e + r) / n);
	}
	return i.amplitude = function(t) {
		return e(t, n * wy);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Ty, Ey), (function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= wy);
	function i(e) {
		return ((e = e * 2 - 1) < 0 ? t * xy(-e) * Math.sin((r - e) / n) : 2 - t * xy(e) * Math.sin((r + e) / n)) / 2;
	}
	return i.amplitude = function(t) {
		return e(t, n * wy);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Ty, Ey);
// node_modules/d3-transition/dist/d3-transition.mjs
var Dy = Mg("start", "end", "cancel", "interrupt"), Oy = [], ky = 0, Ay = 1, jy = 2, My = 3, Ny = 4, Py = 5, Fy = 6;
function Iy(e, t, n, r, i, a) {
	var o = e.__transition;
	if (!o) e.__transition = {};
	else if (n in o) return;
	By(e, n, {
		name: t,
		index: r,
		group: i,
		on: Dy,
		tween: Oy,
		time: a.time,
		delay: a.delay,
		duration: a.duration,
		ease: a.ease,
		timer: null,
		state: ky
	});
}
function Ly(e, t) {
	var n = zy(e, t);
	if (n.state > ky) throw Error("too late; already scheduled");
	return n;
}
function Ry(e, t) {
	var n = zy(e, t);
	if (n.state > My) throw Error("too late; already running");
	return n;
}
function zy(e, t) {
	var n = e.__transition;
	if (!n || !(n = n[t])) throw Error("transition not found");
	return n;
}
function By(e, t, n) {
	var r = e.__transition, i;
	r[t] = n, n.timer = fy(a, 0, n.time);
	function a(e) {
		n.state = Ay, n.timer.restart(o, n.delay, n.time), n.delay <= e && o(e - n.delay);
	}
	function o(a) {
		var l, u, d, f;
		if (n.state !== Ay) return c();
		for (l in r) if (f = r[l], f.name === n.name) {
			if (f.state === My) return vy(o);
			f.state === Ny ? (f.state = Fy, f.timer.stop(), f.on.call("interrupt", e, e.__data__, f.index, f.group), delete r[l]) : +l < t && (f.state = Fy, f.timer.stop(), f.on.call("cancel", e, e.__data__, f.index, f.group), delete r[l]);
		}
		if (vy(function() {
			n.state === My && (n.state = Ny, n.timer.restart(s, n.delay, n.time), s(a));
		}), n.state = jy, n.on.call("start", e, e.__data__, n.index, n.group), n.state === jy) {
			for (n.state = My, i = Array(d = n.tween.length), l = 0, u = -1; l < d; ++l) (f = n.tween[l].value.call(e, e.__data__, n.index, n.group)) && (i[++u] = f);
			i.length = u + 1;
		}
	}
	function s(t) {
		for (var r = t < n.duration ? n.ease.call(null, t / n.duration) : (n.timer.restart(c), n.state = Py, 1), a = -1, o = i.length; ++a < o;) i[a].call(e, r);
		n.state === Py && (n.on.call("end", e, e.__data__, n.index, n.group), c());
	}
	function c() {
		for (var i in n.state = Fy, n.timer.stop(), delete r[t], r) return;
		delete e.__transition;
	}
}
function Vy(e, t) {
	var n = e.__transition, r, i, a = !0, o;
	if (n) {
		for (o in t = t == null ? null : t + "", n) (r = n[o]).name === t ? (i = r.state > jy && r.state < Py, r.state = Fy, r.timer.stop(), r.on.call(i ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[o]) : a = !1;
		a && delete e.__transition;
	}
}
function Hy(e, t) {
	var n, r;
	return function() {
		var i = Ry(this, e), a = i.tween;
		if (a !== n) {
			r = n = a;
			for (var o = 0, s = r.length; o < s; ++o) if (r[o].name === t) {
				r = r.slice(), r.splice(o, 1);
				break;
			}
		}
		i.tween = r;
	};
}
function Uy(e, t, n) {
	var r, i;
	if (typeof n != "function") throw Error();
	return function() {
		var a = Ry(this, e), o = a.tween;
		if (o !== r) {
			i = (r = o).slice();
			for (var s = {
				name: t,
				value: n
			}, c = 0, l = i.length; c < l; ++c) if (i[c].name === t) {
				i[c] = s;
				break;
			}
			c === l && i.push(s);
		}
		a.tween = i;
	};
}
function Wy(e, t) {
	var n = this._id;
	if (e += "", arguments.length < 2) {
		for (var r = zy(this.node(), n).tween, i = 0, a = r.length, o; i < a; ++i) if ((o = r[i]).name === e) return o.value;
		return null;
	}
	return this.each((t == null ? Hy : Uy)(n, e, t));
}
function Gy(e, t, n) {
	var r = e._id;
	return e.each(function() {
		var e = Ry(this, r);
		(e.value ||= {})[t] = n.apply(this, arguments);
	}), function(e) {
		return zy(e, r).value[t];
	};
}
function Ky(e, t) {
	var n;
	return (typeof t == "number" ? kv : t instanceof x0 ? wv : (n = x0(t)) ? (t = n, wv) : Fv)(e, t);
}
function qy(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function Jy(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function Yy(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttribute(e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function Xy(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttributeNS(e.space, e.local);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function Zy(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttribute(e) : (o = this.getAttribute(e), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function Qy(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttributeNS(e.space, e.local) : (o = this.getAttributeNS(e.space, e.local), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function $y(e, t) {
	var n = zg(e), r = n === "transform" ? Gv : Ky;
	return this.attrTween(e, typeof t == "function" ? (n.local ? Qy : Zy)(n, r, Gy(this, "attr." + e, t)) : t == null ? (n.local ? Jy : qy)(n) : (n.local ? Xy : Yy)(n, r, t));
}
function e2(e, t) {
	return function(n) {
		this.setAttribute(e, t.call(this, n));
	};
}
function t2(e, t) {
	return function(n) {
		this.setAttributeNS(e.space, e.local, t.call(this, n));
	};
}
function n2(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && t2(e, i)), n;
	}
	return i._value = t, i;
}
function r2(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && e2(e, i)), n;
	}
	return i._value = t, i;
}
function i2(e, t) {
	var n = "attr." + e;
	if (arguments.length < 2) return (n = this.tween(n)) && n._value;
	if (t == null) return this.tween(n, null);
	if (typeof t != "function") throw Error();
	var r = zg(e);
	return this.tween(n, (r.local ? n2 : r2)(r, t));
}
function a2(e, t) {
	return function() {
		Ly(this, e).delay = +t.apply(this, arguments);
	};
}
function o2(e, t) {
	return t = +t, function() {
		Ly(this, e).delay = t;
	};
}
function s2(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? a2 : o2)(t, e)) : zy(this.node(), t).delay;
}
function c2(e, t) {
	return function() {
		Ry(this, e).duration = +t.apply(this, arguments);
	};
}
function l2(e, t) {
	return t = +t, function() {
		Ry(this, e).duration = t;
	};
}
function u2(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? c2 : l2)(t, e)) : zy(this.node(), t).duration;
}
function d2(e, t) {
	if (typeof t != "function") throw Error();
	return function() {
		Ry(this, e).ease = t;
	};
}
function f2(e) {
	var t = this._id;
	return arguments.length ? this.each(d2(t, e)) : zy(this.node(), t).ease;
}
function p2(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		if (typeof n != "function") throw Error();
		Ry(this, e).ease = n;
	};
}
function m2(e) {
	if (typeof e != "function") throw Error();
	return this.each(p2(this._id, e));
}
function h2(e) {
	typeof e != "function" && (e = Zg(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new W2(r, this._parents, this._name, this._id);
}
function g2(e) {
	if (e._id !== this._id) throw Error();
	for (var t = this._groups, n = e._groups, r = t.length, i = n.length, a = Math.min(r, i), o = Array(r), s = 0; s < a; ++s) for (var c = t[s], l = n[s], u = c.length, d = o[s] = Array(u), f, p = 0; p < u; ++p) (f = c[p] || l[p]) && (d[p] = f);
	for (; s < r; ++s) o[s] = t[s];
	return new W2(o, this._parents, this._name, this._id);
}
function _2(e) {
	return (e + "").trim().split(/^|\s+/).every(function(e) {
		var t = e.indexOf(".");
		return t >= 0 && (e = e.slice(0, t)), !e || e === "start";
	});
}
function v2(e, t, n) {
	var r, i, a = _2(t) ? Ly : Ry;
	return function() {
		var o = a(this, e), s = o.on;
		s !== r && (i = (r = s).copy()).on(t, n), o.on = i;
	};
}
function y2(e, t) {
	var n = this._id;
	return arguments.length < 2 ? zy(this.node(), n).on.on(e) : this.each(v2(n, e, t));
}
function b2(e) {
	return function() {
		var t = this.parentNode;
		for (var n in this.__transition) if (+n !== e) return;
		t && t.removeChild(this);
	};
}
function x2() {
	return this.on("end.remove", b2(this._id));
}
function S2(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = Wg(e));
	for (var r = this._groups, i = r.length, a = Array(i), o = 0; o < i; ++o) for (var s = r[o], c = s.length, l = a[o] = Array(c), u, d, f = 0; f < c; ++f) (u = s[f]) && (d = e.call(u, u.__data__, f, s)) && ("__data__" in u && (d.__data__ = u.__data__), l[f] = d, Iy(l[f], t, n, f, l, zy(u, n)));
	return new W2(a, this._parents, t, n);
}
function C2(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = Jg(e));
	for (var r = this._groups, i = r.length, a = [], o = [], s = 0; s < i; ++s) for (var c = r[s], l = c.length, u, d = 0; d < l; ++d) if (u = c[d]) {
		for (var f = e.call(u, u.__data__, d, c), p, m = zy(u, n), h = 0, g = f.length; h < g; ++h) (p = f[h]) && Iy(p, t, n, h, f, m);
		a.push(f), o.push(u);
	}
	return new W2(a, o, t, n);
}
var w2 = P1.prototype.constructor;
function T2() {
	return new w2(this._groups, this._parents);
}
function E2(e, t) {
	var n, r, i;
	return function() {
		var a = V_(this, e), o = (this.style.removeProperty(e), V_(this, e));
		return a === o ? null : a === n && o === r ? i : i = t(n = a, r = o);
	};
}
function D2(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function O2(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = V_(this, e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function k2(e, t, n) {
	var r, i, a;
	return function() {
		var o = V_(this, e), s = n(this), c = s + "";
		return s ?? (c = s = (this.style.removeProperty(e), V_(this, e))), o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s));
	};
}
function A2(e, t) {
	var n, r, i, a = "style." + t, o = "end." + a, s;
	return function() {
		var c = Ry(this, e), l = c.on, u = c.value[a] == null ? s ||= D2(t) : void 0;
		(l !== n || i !== u) && (r = (n = l).copy()).on(o, i = u), c.on = r;
	};
}
function j2(e, t, n) {
	var r = (e += "") == "transform" ? Wv : Ky;
	return t == null ? this.styleTween(e, E2(e, r)).on("end.style." + e, D2(e)) : typeof t == "function" ? this.styleTween(e, k2(e, r, Gy(this, "style." + e, t))).each(A2(this._id, e)) : this.styleTween(e, O2(e, r, t), n).on("end.style." + e, null);
}
function M2(e, t, n) {
	return function(r) {
		this.style.setProperty(e, t.call(this, r), n);
	};
}
function N2(e, t, n) {
	var r, i;
	function a() {
		var a = t.apply(this, arguments);
		return a !== i && (r = (i = a) && M2(e, a, n)), r;
	}
	return a._value = t, a;
}
function P2(e, t, n) {
	var r = "style." + (e += "");
	if (arguments.length < 2) return (r = this.tween(r)) && r._value;
	if (t == null) return this.tween(r, null);
	if (typeof t != "function") throw Error();
	return this.tween(r, N2(e, t, n ?? ""));
}
function F2(e) {
	return function() {
		this.textContent = e;
	};
}
function I2(e) {
	return function() {
		var t = e(this);
		this.textContent = t ?? "";
	};
}
function L2(e) {
	return this.tween("text", typeof e == "function" ? I2(Gy(this, "text", e)) : F2(e == null ? "" : e + ""));
}
function R2(e) {
	return function(t) {
		this.textContent = e.call(this, t);
	};
}
function z2(e) {
	var t, n;
	function r() {
		var r = e.apply(this, arguments);
		return r !== n && (t = (n = r) && R2(r)), t;
	}
	return r._value = e, r;
}
function B2(e) {
	var t = "text";
	if (arguments.length < 1) return (t = this.tween(t)) && t._value;
	if (e == null) return this.tween(t, null);
	if (typeof e != "function") throw Error();
	return this.tween(t, z2(e));
}
function V2() {
	for (var e = this._name, t = this._id, n = G2(), r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) if (c = o[l]) {
		var u = zy(c, t);
		Iy(c, e, n, l, o, {
			time: u.time + u.delay + u.duration,
			delay: 0,
			duration: u.duration,
			ease: u.ease
		});
	}
	return new W2(r, this._parents, e, n);
}
function H2() {
	var e, t, n = this, r = n._id, i = n.size();
	return new Promise(function(a, o) {
		var s = { value: o }, c = { value: function() {
			--i === 0 && a();
		} };
		n.each(function() {
			var n = Ry(this, r), i = n.on;
			i !== e && (t = (e = i).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(c)), n.on = t;
		}), i === 0 && a();
	});
}
var U2 = 0;
function W2(e, t, n, r) {
	this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function G2() {
	return ++U2;
}
var K2 = P1.prototype;
W2.prototype = {
	constructor: W2,
	select: S2,
	selectAll: C2,
	selectChild: K2.selectChild,
	selectChildren: K2.selectChildren,
	filter: h2,
	merge: g2,
	selection: T2,
	transition: V2,
	call: K2.call,
	nodes: K2.nodes,
	node: K2.node,
	size: K2.size,
	empty: K2.empty,
	each: K2.each,
	on: y2,
	attr: $y,
	attrTween: i2,
	style: j2,
	styleTween: P2,
	text: L2,
	textTween: B2,
	remove: x2,
	tween: Wy,
	delay: s2,
	duration: u2,
	ease: f2,
	easeVarying: m2,
	end: H2,
	[Symbol.iterator]: K2[Symbol.iterator]
};
var q2 = {
	time: null,
	delay: 0,
	duration: 250,
	ease: yy
};
function J2(e, t) {
	for (var n; !(n = e.__transition) || !(n = n[t]);) if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
	return n;
}
P1.prototype.interrupt = function(e) {
	return this.each(function() {
		Vy(this, e);
	});
}, P1.prototype.transition = function(e) {
	var t, n;
	e instanceof W2 ? (t = e._id, e = e._name) : (t = G2(), (n = q2).time = ly(), e = e == null ? null : e + "");
	for (var r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && Iy(c, e, t, l, o, n || J2(c, t));
	return new W2(r, this._parents, e, t);
};
// node_modules/d3-zoom/dist/d3-zoom.mjs
var Y2 = (e) => () => e;
function X2(e, { sourceEvent: t, target: n, transform: r, dispatch: i }) {
	Object.defineProperties(this, {
		type: {
			value: e,
			enumerable: !0,
			configurable: !0
		},
		sourceEvent: {
			value: t,
			enumerable: !0,
			configurable: !0
		},
		target: {
			value: n,
			enumerable: !0,
			configurable: !0
		},
		transform: {
			value: r,
			enumerable: !0,
			configurable: !0
		},
		_: { value: i }
	});
}
function Z2(e, t, n) {
	this.k = e, this.x = t, this.y = n;
}
Z2.prototype = {
	constructor: Z2,
	scale: function(e) {
		return e === 1 ? this : new Z2(this.k * e, this.x, this.y);
	},
	translate: function(e, t) {
		return e === 0 & t === 0 ? this : new Z2(this.k, this.x + this.k * e, this.y + this.k * t);
	},
	apply: function(e) {
		return [e[0] * this.k + this.x, e[1] * this.k + this.y];
	},
	applyX: function(e) {
		return e * this.k + this.x;
	},
	applyY: function(e) {
		return e * this.k + this.y;
	},
	invert: function(e) {
		return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
	},
	invertX: function(e) {
		return (e - this.x) / this.k;
	},
	invertY: function(e) {
		return (e - this.y) / this.k;
	},
	rescaleX: function(e) {
		return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
	},
	rescaleY: function(e) {
		return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
	},
	toString: function() {
		return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
	}
};
var Q2 = new Z2(1, 0, 0);
$2.prototype = Z2.prototype;
function $2(e) {
	for (; !e.__zoom;) if (!(e = e.parentNode)) return Q2;
	return e.__zoom;
}
function e4(e) {
	e.stopImmediatePropagation();
}
function t4(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function n4(e) {
	return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function r4() {
	var e = this;
	return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function i4() {
	return this.__zoom || Q2;
}
function a4(e) {
	return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * (e.ctrlKey ? 10 : 1);
}
function o4() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function s4(e, t, n) {
	var r = e.invertX(t[0][0]) - n[0][0], i = e.invertX(t[1][0]) - n[1][0], a = e.invertY(t[0][1]) - n[0][1], o = e.invertY(t[1][1]) - n[1][1];
	return e.translate(i > r ? (r + i) / 2 : Math.min(0, r) || Math.max(0, i), o > a ? (a + o) / 2 : Math.min(0, a) || Math.max(0, o));
}
function c4() {
	var e = n4, t = r4, n = s4, r = a4, i = o4, a = [0, 1e400], o = [[-1e400, -1e400], [1e400, 1e400]], s = 250, c = Xv, l = Mg("start", "zoom", "end"), u, d, f, p = 500, m = 150, h = 0, g = 10;
	function _(e) {
		e.property("__zoom", i4).on("wheel.zoom", w, { passive: !1 }).on("mousedown.zoom", T).on("dblclick.zoom", E).filter(i).on("touchstart.zoom", D).on("touchmove.zoom", O).on("touchend.zoom touchcancel.zoom", k).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	_.transform = function(e, t, n, r) {
		var i = e.selection ? e.selection() : e;
		i.property("__zoom", i4), e === i ? i.interrupt().each(function() {
			S(this, arguments).event(r).start().zoom(null, typeof t == "function" ? t.apply(this, arguments) : t).end();
		}) : x(e, t, n, r);
	}, _.scaleBy = function(e, t, n, r) {
		_.scaleTo(e, function() {
			return this.__zoom.k * (typeof t == "function" ? t.apply(this, arguments) : t);
		}, n, r);
	}, _.scaleTo = function(e, r, i, a) {
		_.transform(e, function() {
			var e = t.apply(this, arguments), a = this.__zoom, s = i == null ? b(e) : typeof i == "function" ? i.apply(this, arguments) : i, c = a.invert(s), l = typeof r == "function" ? r.apply(this, arguments) : r;
			return n(y(v(a, l), s, c), e, o);
		}, i, a);
	}, _.translateBy = function(e, r, i, a) {
		_.transform(e, function() {
			return n(this.__zoom.translate(typeof r == "function" ? r.apply(this, arguments) : r, typeof i == "function" ? i.apply(this, arguments) : i), t.apply(this, arguments), o);
		}, null, a);
	}, _.translateTo = function(e, r, i, a, s) {
		_.transform(e, function() {
			var e = t.apply(this, arguments), s = this.__zoom, c = a == null ? b(e) : typeof a == "function" ? a.apply(this, arguments) : a;
			return n(Q2.translate(c[0], c[1]).scale(s.k).translate(typeof r == "function" ? -r.apply(this, arguments) : -r, typeof i == "function" ? -i.apply(this, arguments) : -i), e, o);
		}, a, s);
	};
	function v(e, t) {
		return t = Math.max(a[0], Math.min(a[1], t)), t === e.k ? e : new Z2(t, e.x, e.y);
	}
	function y(e, t, n) {
		var r = t[0] - n[0] * e.k, i = t[1] - n[1] * e.k;
		return r === e.x && i === e.y ? e : new Z2(e.k, r, i);
	}
	function b(e) {
		return [(+e[0][0] + +e[1][0]) / 2, (+e[0][1] + +e[1][1]) / 2];
	}
	function x(e, n, r, i) {
		e.on("start.zoom", function() {
			S(this, arguments).event(i).start();
		}).on("interrupt.zoom end.zoom", function() {
			S(this, arguments).event(i).end();
		}).tween("zoom", function() {
			var e = this, a = arguments, o = S(e, a).event(i), s = t.apply(e, a), l = r == null ? b(s) : typeof r == "function" ? r.apply(e, a) : r, u = Math.max(s[1][0] - s[0][0], s[1][1] - s[0][1]), d = e.__zoom, f = typeof n == "function" ? n.apply(e, a) : n, p = c(d.invert(l).concat(u / d.k), f.invert(l).concat(u / f.k));
			return function(e) {
				if (e === 1) e = f;
				else {
					var t = p(e), n = u / t[2];
					e = new Z2(n, l[0] - t[0] * n, l[1] - t[1] * n);
				}
				o.zoom(null, e);
			};
		});
	}
	function S(e, t, n) {
		return !n && e.__zooming || new C(e, t);
	}
	function C(e, n) {
		this.that = e, this.args = n, this.active = 0, this.sourceEvent = null, this.extent = t.apply(e, n), this.taps = 0;
	}
	C.prototype = {
		event: function(e) {
			return e && (this.sourceEvent = e), this;
		},
		start: function() {
			return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
		},
		zoom: function(e, t) {
			return this.mouse && e !== "mouse" && (this.mouse[1] = t.invert(this.mouse[0])), this.touch0 && e !== "touch" && (this.touch0[1] = t.invert(this.touch0[0])), this.touch1 && e !== "touch" && (this.touch1[1] = t.invert(this.touch1[0])), this.that.__zoom = t, this.emit("zoom"), this;
		},
		end: function() {
			return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
		},
		emit: function(e) {
			var t = I1(this.that).datum();
			l.call(e, this.that, new X2(e, {
				sourceEvent: this.sourceEvent,
				target: _,
				transform: this.that.__zoom,
				dispatch: l
			}), t);
		}
	};
	function w(t, ...i) {
		if (!e.apply(this, arguments)) return;
		var s = S(this, i).event(t), c = this.__zoom, l = Math.max(a[0], Math.min(a[1], c.k * 2 ** r.apply(this, arguments))), u = V1(t);
		if (s.wheel) (s.mouse[0][0] !== u[0] || s.mouse[0][1] !== u[1]) && (s.mouse[1] = c.invert(s.mouse[0] = u)), clearTimeout(s.wheel);
		else if (c.k === l) return;
		else s.mouse = [u, c.invert(u)], Vy(this), s.start();
		t4(t), s.wheel = setTimeout(d, m), s.zoom("mouse", n(y(v(c, l), s.mouse[0], s.mouse[1]), s.extent, o));
		function d() {
			s.wheel = null, s.end();
		}
	}
	function T(t, ...r) {
		if (f || !e.apply(this, arguments)) return;
		var i = t.currentTarget, a = S(this, r, !0).event(t), s = I1(t.view).on("mousemove.zoom", d, !0).on("mouseup.zoom", p, !0), c = V1(t, i), l = t.clientX, u = t.clientY;
		K1(t.view), e4(t), a.mouse = [c, this.__zoom.invert(c)], Vy(this), a.start();
		function d(e) {
			if (t4(e), !a.moved) {
				var t = e.clientX - l, r = e.clientY - u;
				a.moved = t * t + r * r > h;
			}
			a.event(e).zoom("mouse", n(y(a.that.__zoom, a.mouse[0] = V1(e, i), a.mouse[1]), a.extent, o));
		}
		function p(e) {
			s.on("mousemove.zoom mouseup.zoom", null), q1(e.view, a.moved), t4(e), a.event(e).end();
		}
	}
	function E(r, ...i) {
		if (e.apply(this, arguments)) {
			var a = this.__zoom, c = V1(r.changedTouches ? r.changedTouches[0] : r, this), l = a.invert(c), u = a.k * (r.shiftKey ? .5 : 2), d = n(y(v(a, u), c, l), t.apply(this, i), o);
			t4(r), s > 0 ? I1(this).transition().duration(s).call(x, d, c, r) : I1(this).call(_.transform, d, c, r);
		}
	}
	function D(t, ...n) {
		if (e.apply(this, arguments)) {
			var r = t.touches, i = r.length, a = S(this, n, t.changedTouches.length === i).event(t), o, s, c, l;
			for (e4(t), s = 0; s < i; ++s) c = r[s], l = V1(c, this), l = [
				l,
				this.__zoom.invert(l),
				c.identifier
			], a.touch0 ? !a.touch1 && a.touch0[2] !== l[2] && (a.touch1 = l, a.taps = 0) : (a.touch0 = l, o = !0, a.taps = 1 + !!u);
			u &&= clearTimeout(u), o && (a.taps < 2 && (d = l[0], u = setTimeout(function() {
				u = null;
			}, p)), Vy(this), a.start());
		}
	}
	function O(e, ...t) {
		if (this.__zooming) {
			var r = S(this, t).event(e), i = e.changedTouches, a = i.length, s, c, l, u;
			for (t4(e), s = 0; s < a; ++s) c = i[s], l = V1(c, this), r.touch0 && r.touch0[2] === c.identifier ? r.touch0[0] = l : r.touch1 && r.touch1[2] === c.identifier && (r.touch1[0] = l);
			if (c = r.that.__zoom, r.touch1) {
				var d = r.touch0[0], f = r.touch0[1], p = r.touch1[0], m = r.touch1[1], h = (h = p[0] - d[0]) * h + (h = p[1] - d[1]) * h, g = (g = m[0] - f[0]) * g + (g = m[1] - f[1]) * g;
				c = v(c, Math.sqrt(h / g)), l = [(d[0] + p[0]) / 2, (d[1] + p[1]) / 2], u = [(f[0] + m[0]) / 2, (f[1] + m[1]) / 2];
			} else if (r.touch0) l = r.touch0[0], u = r.touch0[1];
			else return;
			r.zoom("touch", n(y(c, l, u), r.extent, o));
		}
	}
	function k(e, ...t) {
		if (this.__zooming) {
			var n = S(this, t).event(e), r = e.changedTouches, i = r.length, a, o;
			for (e4(e), f && clearTimeout(f), f = setTimeout(function() {
				f = null;
			}, p), a = 0; a < i; ++a) o = r[a], n.touch0 && n.touch0[2] === o.identifier ? delete n.touch0 : n.touch1 && n.touch1[2] === o.identifier && delete n.touch1;
			if (n.touch1 && !n.touch0 && (n.touch0 = n.touch1, delete n.touch1), n.touch0) n.touch0[1] = this.__zoom.invert(n.touch0[0]);
			else if (n.end(), n.taps === 2 && (o = V1(o, this), Math.hypot(d[0] - o[0], d[1] - o[1]) < g)) {
				var s = I1(this).on("dblclick.zoom");
				s && s.apply(this, arguments);
			}
		}
	}
	return _.wheelDelta = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : Y2(+e), _) : r;
	}, _.filter = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : Y2(!!t), _) : e;
	}, _.touchable = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : Y2(!!e), _) : i;
	}, _.extent = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : Y2([[+e[0][0], +e[0][1]], [+e[1][0], +e[1][1]]]), _) : t;
	}, _.scaleExtent = function(e) {
		return arguments.length ? (a[0] = +e[0], a[1] = +e[1], _) : [a[0], a[1]];
	}, _.translateExtent = function(e) {
		return arguments.length ? (o[0][0] = +e[0][0], o[1][0] = +e[1][0], o[0][1] = +e[0][1], o[1][1] = +e[1][1], _) : [[o[0][0], o[0][1]], [o[1][0], o[1][1]]];
	}, _.constrain = function(e) {
		return arguments.length ? (n = e, _) : n;
	}, _.duration = function(e) {
		return arguments.length ? (s = +e, _) : s;
	}, _.interpolate = function(e) {
		return arguments.length ? (c = e, _) : c;
	}, _.on = function() {
		var e = l.on.apply(l, arguments);
		return e === l ? _ : e;
	}, _.clickDistance = function(e) {
		return arguments.length ? (h = (e = +e) * e, _) : Math.sqrt(h);
	}, _.tapDistance = function(e) {
		return arguments.length ? (g = +e, _) : g;
	}, _;
}
// node_modules/@xyflow/system/dist/esm/index.js
var l4 = {
	error001: (e = "react") => `Seems like you have not used ${e === "svelte" ? "SvelteFlowProvider" : "ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,
	error002: () => "It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",
	error003: (e) => `Node type "${e}" not found. Using fallback type "default".`,
	error004: () => "The parent container needs a width and a height to render the graph.",
	error005: () => "Only child nodes can use a parent extent.",
	error006: () => "Can't create edge. An edge needs a source and a target.",
	error007: (e) => `The old edge with id=${e} does not exist.`,
	error009: (e) => `Marker type "${e}" doesn't exist.`,
	error008: (e, { id: t, sourceHandle: n, targetHandle: r }) => `Couldn't create edge for ${e} handle id: "${e === "source" ? n : r}", edge id: ${t}.`,
	error010: () => "Handle: No node id found. Make sure to only use a Handle inside a custom Node.",
	error011: (e) => `Edge type "${e}" not found. Using fallback type "default".`,
	error012: (e) => `Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,
	error013: (e = "react") => `It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,
	error014: () => "useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",
	error015: () => "It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",
	error016: (e) => `Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`
}, u4 = [[-1e400, -1e400], [1e400, 1e400]], d4 = [
	"Enter",
	" ",
	"Escape"
], f4 = {
	"node.a11yDescription.default": "Press enter or space to select a node. Press delete to remove it and escape to cancel.",
	"node.a11yDescription.keyboardDisabled": "Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.",
	"node.a11yDescription.ariaLiveMessage": ({ direction: e, x: t, y: n }) => `Moved selected node ${e}. New position, x: ${t}, y: ${n}`,
	"edge.a11yDescription.default": "Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.",
	"controls.ariaLabel": "Control Panel",
	"controls.zoomIn.ariaLabel": "Zoom In",
	"controls.zoomOut.ariaLabel": "Zoom Out",
	"controls.fitView.ariaLabel": "Fit View",
	"controls.interactive.ariaLabel": "Toggle Interactivity",
	"minimap.ariaLabel": "Mini Map",
	"handle.ariaLabel": "Handle"
}, p4;
(function(e) {
	e.Strict = "strict", e.Loose = "loose";
})(p4 ||= {});
var m4;
(function(e) {
	e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(m4 ||= {});
var h4;
(function(e) {
	e.Partial = "partial", e.Full = "full";
})(h4 ||= {});
var g4 = {
	inProgress: !1,
	isValid: null,
	from: null,
	fromHandle: null,
	fromPosition: null,
	fromNode: null,
	to: null,
	toHandle: null,
	toPosition: null,
	toNode: null,
	pointer: null
}, _4;
(function(e) {
	e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(_4 ||= {});
var v4;
(function(e) {
	e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(v4 ||= {});
var $;
(function(e) {
	e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})($ ||= {});
var y4 = {
	[$.Left]: $.Right,
	[$.Right]: $.Left,
	[$.Top]: $.Bottom,
	[$.Bottom]: $.Top
}, b4 = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, x4 = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), S4 = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), C4 = (e, t = [0, 0]) => {
	let { width: n, height: r } = r3(e), i = e.origin ?? t, a = n * i[0], o = r * i[1];
	return {
		x: e.position.x - a,
		y: e.position.y - o
	};
}, w4 = (e, t = { nodeOrigin: [0, 0] }) => {
	if (e.length === 0) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	let n = !1, r = e.reduce((e, r) => {
		let i = typeof r == "string", a = !t.nodeLookup && !i ? r : void 0;
		return t.nodeLookup && (a = i ? t.nodeLookup.get(r) : S4(r) ? r : t.nodeLookup.get(r.id)), a ? (n = !0, L4(e, V4(a, t.nodeOrigin))) : e;
	}, {
		x: 1e400,
		y: 1e400,
		x2: -1e400,
		y2: -1e400
	});
	return n ? z4(r) : {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
}, T4 = (e, t = {}) => {
	let n = {
		x: 1e400,
		y: 1e400,
		x2: -1e400,
		y2: -1e400
	}, r = !1;
	return e.forEach((e) => {
		(t.filter === void 0 || t.filter(e)) && (n = L4(n, V4(e)), r = !0);
	}), r ? z4(n) : {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
}, E4 = (e, t, [n, r, i] = [
	0,
	0,
	1
], a = !1, o = !1) => {
	let s = (t.x - n) / i, c = (t.y - r) / i, l = t.width / i, u = t.height / i, d = [];
	for (let t of e.values()) {
		let { measured: e, selectable: n = !0, hidden: r = !1 } = t;
		if (o && !n || r) continue;
		let i = e.width ?? t.width ?? t.initialWidth ?? 0, f = e.height ?? t.height ?? t.initialHeight ?? 0, { x: p, y: m } = t.internals.positionAbsolute, h = U4(s, c, l, u, p, m, i, f), g = i * f, _ = a && h > 0;
		(!t.internals.handleBounds || _ || h >= g || t.dragging) && d.push(t);
	}
	return d;
}, D4 = (e, t) => {
	let n = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		n.add(e.id);
	}), t.filter((e) => n.has(e.source) || n.has(e.target));
};
function O4(e, t) {
	let n = /* @__PURE__ */ new Map(), r = t?.nodes ? new Set(t.nodes.map((e) => e.id)) : null;
	return e.forEach((e) => {
		let i;
		if (t?.includeHiddenNodes) {
			let { width: t, height: n } = r3(e);
			i = t > 0 && n > 0;
		} else i = !!(e.measured.width && e.measured.height && !e.hidden);
		i && (!r || r.has(e.id)) && n.set(e.id, e);
	}), n;
}
async function k4({ nodes: e, width: t, height: n, panZoom: r, minZoom: i, maxZoom: a }, o) {
	if (e.size === 0) return !0;
	let s = e3(T4(O4(e, o)), t, n, o?.minZoom ?? i, o?.maxZoom ?? a, o?.padding ?? .1);
	return await r.setViewport(s, {
		duration: o?.duration,
		ease: o?.ease,
		interpolate: o?.interpolate
	}), !0;
}
function A4({ nodeId: e, nextPosition: t, nodeLookup: n, nodeOrigin: r = [0, 0], nodeExtent: i, onError: a }) {
	let o = n.get(e), s = o.parentId ? n.get(o.parentId) : void 0, { x: c, y: l } = s ? s.internals.positionAbsolute : {
		x: 0,
		y: 0
	}, u = o.origin ?? r, d = o.extent || i;
	if (o.extent === "parent" && !o.expandParent) {
		if (!s) a?.("005", l4.error005());
		else {
			let { width: e, height: t } = r3(s);
			e && t && (d = [[c, l], [c + e, l + t]]);
		}
	} else s && n3(o.extent) && (d = [[o.extent[0][0] + c, o.extent[0][1] + l], [o.extent[1][0] + c, o.extent[1][1] + l]]);
	let f = n3(d) ? N4(t, d, o.measured) : t;
	return (o.measured.width === void 0 || o.measured.height === void 0) && a?.("015", l4.error015()), {
		position: {
			x: f.x - c + (o.measured.width ?? 0) * u[0],
			y: f.y - l + (o.measured.height ?? 0) * u[1]
		},
		positionAbsolute: f
	};
}
async function j4({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: n, edges: r, onBeforeDelete: i }) {
	let a = new Set(e.map((e) => e.id)), o = [];
	for (let e of n) {
		if (e.deletable === !1) continue;
		let t = a.has(e.id), n = !t && e.parentId && o.find((t) => t.id === e.parentId);
		(t || n) && o.push(e);
	}
	let s = new Set(t.map((e) => e.id)), c = r.filter((e) => e.deletable !== !1), l = D4(o, c);
	for (let e of c) s.has(e.id) && !l.find((t) => t.id === e.id) && l.push(e);
	if (!i) return {
		edges: l,
		nodes: o
	};
	let u = await i({
		nodes: o,
		edges: l
	});
	return typeof u == "boolean" ? u ? {
		edges: l,
		nodes: o
	} : {
		edges: [],
		nodes: []
	} : u;
}
var M4 = (e, t = 0, n = 1) => Math.min(Math.max(e, t), n), N4 = (e = {
	x: 0,
	y: 0
}, t, n) => ({
	x: M4(e.x, t[0][0], t[1][0] - (n?.width ?? 0)),
	y: M4(e.y, t[0][1], t[1][1] - (n?.height ?? 0))
});
function P4(e, t, n) {
	let { width: r, height: i } = r3(n), { x: a, y: o } = n.internals.positionAbsolute;
	return N4(e, [[a, o], [a + r, o + i]], t);
}
var F4 = (e, t, n) => e < t ? M4(Math.abs(e - t), 1, t) / t : e > n ? -M4(Math.abs(e - n), 1, t) / t : 0, I4 = (e, t, n = 15, r = 40) => [F4(e.x, r, t.width - r) * n, F4(e.y, r, t.height - r) * n], L4 = (e, t) => ({
	x: Math.min(e.x, t.x),
	y: Math.min(e.y, t.y),
	x2: Math.max(e.x2, t.x2),
	y2: Math.max(e.y2, t.y2)
}), R4 = ({ x: e, y: t, width: n, height: r }) => ({
	x: e,
	y: t,
	x2: e + n,
	y2: t + r
}), z4 = ({ x: e, y: t, x2: n, y2: r }) => ({
	x: e,
	y: t,
	width: n - e,
	height: r - t
}), B4 = (e, t = [0, 0]) => {
	let { x: n, y: r } = S4(e) ? e.internals.positionAbsolute : C4(e, t);
	return {
		x: n,
		y: r,
		width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
		height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
	};
}, V4 = (e, t = [0, 0]) => {
	let { x: n, y: r } = S4(e) ? e.internals.positionAbsolute : C4(e, t);
	return {
		x: n,
		y: r,
		x2: n + (e.measured?.width ?? e.width ?? e.initialWidth ?? 0),
		y2: r + (e.measured?.height ?? e.height ?? e.initialHeight ?? 0)
	};
}, H4 = (e, t) => z4(L4(R4(e), R4(t))), U4 = (e, t, n, r, i, a, o, s) => {
	let c = Math.max(0, Math.min(e + n, i + o) - Math.max(e, i)), l = Math.max(0, Math.min(t + r, a + s) - Math.max(t, a));
	return Math.ceil(c * l);
}, W4 = (e, t) => U4(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), G4 = (e) => K4(e.width) && K4(e.height) && K4(e.x) && K4(e.y), K4 = (e) => !isNaN(e) && isFinite(e), q4 = (e, t) => (e, t) => {}, J4 = (e, t = [1, 1]) => ({
	x: t[0] * Math.round(e.x / t[0]),
	y: t[1] * Math.round(e.y / t[1])
}), Y4 = ({ x: e, y: t }, [n, r, i], a = !1, o = [1, 1]) => {
	let s = {
		x: (e - n) / i,
		y: (t - r) / i
	};
	return a ? J4(s, o) : s;
}, X4 = ({ x: e, y: t }, [n, r, i]) => ({
	x: e * i + n,
	y: t * i + r
});
function Z4(e, t) {
	if (typeof e == "number") return Math.floor((t - t / (1 + e)) * .5);
	if (typeof e == "string" && e.endsWith("px")) {
		let t = parseFloat(e);
		if (!Number.isNaN(t)) return Math.floor(t);
	}
	if (typeof e == "string" && e.endsWith("%")) {
		let n = parseFloat(e);
		if (!Number.isNaN(n)) return Math.floor(t * n * .01);
	}
	return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function Q4(e, t, n) {
	if (typeof e == "string" || typeof e == "number") {
		let r = Z4(e, n), i = Z4(e, t);
		return {
			top: r,
			right: i,
			bottom: r,
			left: i,
			x: i * 2,
			y: r * 2
		};
	}
	if (typeof e == "object") {
		let r = Z4(e.top ?? e.y ?? 0, n), i = Z4(e.bottom ?? e.y ?? 0, n), a = Z4(e.left ?? e.x ?? 0, t), o = Z4(e.right ?? e.x ?? 0, t);
		return {
			top: r,
			right: o,
			bottom: i,
			left: a,
			x: a + o,
			y: r + i
		};
	}
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		x: 0,
		y: 0
	};
}
function $4(e, t, n, r, i, a) {
	let { x: o, y: s } = X4(e, [
		t,
		n,
		r
	]), { x: c, y: l } = X4({
		x: e.x + e.width,
		y: e.y + e.height
	}, [
		t,
		n,
		r
	]), u = i - c, d = a - l;
	return {
		left: Math.floor(o),
		top: Math.floor(s),
		right: Math.floor(u),
		bottom: Math.floor(d)
	};
}
var e3 = (e, t, n, r, i, a) => {
	let o = Q4(a, t, n), s = (t - o.x) / e.width, c = (n - o.y) / e.height, l = M4(Math.min(s, c), r, i), u = e.x + e.width / 2, d = e.y + e.height / 2, f = t / 2 - u * l, p = n / 2 - d * l, m = $4(e, f, p, l, t, n), h = {
		left: Math.min(m.left - o.left, 0),
		top: Math.min(m.top - o.top, 0),
		right: Math.min(m.right - o.right, 0),
		bottom: Math.min(m.bottom - o.bottom, 0)
	};
	return {
		x: f - h.left + h.right,
		y: p - h.top + h.bottom,
		zoom: l
	};
}, t3 = () => typeof navigator < "u" && navigator?.userAgent?.indexOf("Mac") >= 0;
function n3(e) {
	return e != null && e !== "parent";
}
function r3(e) {
	return {
		width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
		height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
	};
}
function i3(e) {
	return (e.measured?.width ?? e.width ?? e.initialWidth) !== void 0 && (e.measured?.height ?? e.height ?? e.initialHeight) !== void 0;
}
function a3(e, t = {
	width: 0,
	height: 0
}, n, r, i) {
	let a = { ...e }, o = r.get(n);
	if (o) {
		let e = o.origin || i;
		a.x += o.internals.positionAbsolute.x - (t.width ?? 0) * e[0], a.y += o.internals.positionAbsolute.y - (t.height ?? 0) * e[1];
	}
	return a;
}
function o3(e, t) {
	if (e.size !== t.size) return !1;
	for (let n of e) if (!t.has(n)) return !1;
	return !0;
}
function s3() {
	let e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function c3(e) {
	return {
		...f4,
		...e || {}
	};
}
function l3(e) {
	return e === null ? null : e ? "valid" : "invalid";
}
function u3(e, { snapGrid: t = [0, 0], snapToGrid: n = !1, transform: r, containerBounds: i }) {
	let { x: a, y: o } = g3(e), s = Y4({
		x: a - (i?.left ?? 0),
		y: o - (i?.top ?? 0)
	}, r), { x: c, y: l } = n ? J4(s, t) : s;
	return {
		xSnapped: c,
		ySnapped: l,
		...s
	};
}
var d3 = (e) => ({
	width: e.offsetWidth,
	height: e.offsetHeight
}), f3 = (e) => e?.getRootNode?.() || window?.document, p3 = [
	"INPUT",
	"SELECT",
	"TEXTAREA"
];
function m3(e) {
	let t = e.composedPath?.()?.[0] || e.target;
	return t?.nodeType === 1 ? p3.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey") : !1;
}
var h3 = (e) => "clientX" in e, g3 = (e, t) => {
	let n = h3(e), r = n ? e.clientX : e.touches?.[0].clientX, i = n ? e.clientY : e.touches?.[0].clientY;
	return {
		x: r - (t?.left ?? 0),
		y: i - (t?.top ?? 0)
	};
}, _3 = (e, t, n, r, i) => {
	let a = t.querySelectorAll(`.${e}`);
	return !a || !a.length ? null : Array.from(a).map((t) => {
		let a = t.getBoundingClientRect();
		return {
			id: t.getAttribute("data-handleid"),
			type: e,
			nodeId: i,
			position: t.getAttribute("data-handlepos"),
			x: (a.left - n.left) / r,
			y: (a.top - n.top) / r,
			...d3(t)
		};
	});
};
function v3({ sourceX: e, sourceY: t, targetX: n, targetY: r, sourceControlX: i, sourceControlY: a, targetControlX: o, targetControlY: s }) {
	let c = e * .125 + i * .375 + o * .375 + n * .125, l = t * .125 + a * .375 + s * .375 + r * .125;
	return [
		c,
		l,
		Math.abs(c - e),
		Math.abs(l - t)
	];
}
function y3(e, t) {
	return e >= 0 ? .5 * e : t * 25 * Math.sqrt(-e);
}
function b3({ pos: e, x1: t, y1: n, x2: r, y2: i, c: a }) {
	switch (e) {
		case $.Left: return [t - y3(t - r, a), n];
		case $.Right: return [t + y3(r - t, a), n];
		case $.Top: return [t, n - y3(n - i, a)];
		case $.Bottom: return [t, n + y3(i - n, a)];
	}
}
function x3({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top, curvature: o = .25 }) {
	let [s, c] = b3({
		pos: n,
		x1: e,
		y1: t,
		x2: r,
		y2: i,
		c: o
	}), [l, u] = b3({
		pos: a,
		x1: r,
		y1: i,
		x2: e,
		y2: t,
		c: o
	}), [d, f, p, m] = v3({
		sourceX: e,
		sourceY: t,
		targetX: r,
		targetY: i,
		sourceControlX: s,
		sourceControlY: c,
		targetControlX: l,
		targetControlY: u
	});
	return [
		`M${e},${t} C${s},${c} ${l},${u} ${r},${i}`,
		d,
		f,
		p,
		m
	];
}
function S3({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
	let i = Math.abs(n - e) / 2, a = n < e ? n + i : n - i, o = Math.abs(r - t) / 2;
	return [
		a,
		r < t ? r + o : r - o,
		i,
		o
	];
}
function C3({ sourceNode: e, targetNode: t, selected: n = !1, zIndex: r = 0, elevateOnSelect: i = !1, zIndexMode: a = "basic" }) {
	return a === "manual" ? r : (i && n ? r + 1e3 : r) + Math.max(e.parentId || i && e.selected ? e.internals.z : 0, t.parentId || i && t.selected ? t.internals.z : 0);
}
function w3({ sourceNode: e, targetNode: t, width: n, height: r, transform: i }) {
	let a = L4(V4(e), V4(t));
	return a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1), W4({
		x: -i[0] / i[2],
		y: -i[1] / i[2],
		width: n / i[2],
		height: r / i[2]
	}, z4(a)) > 0;
}
var T3 = ({ source: e, sourceHandle: t, target: n, targetHandle: r }) => `xy-edge__${e}${t || ""}-${n}${r || ""}`, E3 = (e, t) => t.some((t) => t.source === e.source && t.target === e.target && (t.sourceHandle === e.sourceHandle || !t.sourceHandle && !e.sourceHandle) && (t.targetHandle === e.targetHandle || !t.targetHandle && !e.targetHandle)), D3 = (e, t, n = {}) => {
	if (!e.source || !e.target) return n.onError?.("006", l4.error006()), t;
	let r = n.getEdgeId || T3, i;
	return i = b4(e) ? { ...e } : {
		...e,
		id: r(e)
	}, E3(i, t) ? t : (i.sourceHandle === null && delete i.sourceHandle, i.targetHandle === null && delete i.targetHandle, t.concat(i));
};
function O3({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
	let [i, a, o, s] = S3({
		sourceX: e,
		sourceY: t,
		targetX: n,
		targetY: r
	});
	return [
		`M ${e},${t}L ${n},${r}`,
		i,
		a,
		o,
		s
	];
}
var k3 = {
	[$.Left]: {
		x: -1,
		y: 0
	},
	[$.Right]: {
		x: 1,
		y: 0
	},
	[$.Top]: {
		x: 0,
		y: -1
	},
	[$.Bottom]: {
		x: 0,
		y: 1
	}
}, A3 = ({ source: e, sourcePosition: t = $.Bottom, target: n }) => t === $.Left || t === $.Right ? e.x < n.x ? {
	x: 1,
	y: 0
} : {
	x: -1,
	y: 0
} : e.y < n.y ? {
	x: 0,
	y: 1
} : {
	x: 0,
	y: -1
}, j3 = (e, t) => Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2), M3 = (e, t, n) => e.x === t.x && t.x === n.x && (t.y - e.y) * (n.y - t.y) >= 0 || e.y === t.y && t.y === n.y && (t.x - e.x) * (n.x - t.x) >= 0;
function N3({ source: e, sourcePosition: t = $.Bottom, target: n, targetPosition: r = $.Top, center: i, offset: a, stepPosition: o }) {
	let s = k3[t], c = k3[r], l = {
		x: e.x + s.x * a,
		y: e.y + s.y * a
	}, u = {
		x: n.x + c.x * a,
		y: n.y + c.y * a
	}, d = A3({
		source: l,
		sourcePosition: t,
		target: u
	}), f = d.x === 0 ? "y" : "x", p = d[f], m = [], h, g, _ = {
		x: 0,
		y: 0
	}, v = {
		x: 0,
		y: 0
	}, [, , y, b] = S3({
		sourceX: e.x,
		sourceY: e.y,
		targetX: n.x,
		targetY: n.y
	});
	if (s[f] * c[f] === -1) {
		f === "x" ? (h = i.x ?? l.x + (u.x - l.x) * o, g = i.y ?? (l.y + u.y) / 2) : (h = i.x ?? (l.x + u.x) / 2, g = i.y ?? l.y + (u.y - l.y) * o);
		let e = [{
			x: h,
			y: l.y
		}, {
			x: h,
			y: u.y
		}], t = [{
			x: l.x,
			y: g
		}, {
			x: u.x,
			y: g
		}];
		m = s[f] === p ? f === "x" ? e : t : f === "x" ? t : e;
	} else {
		let i = [{
			x: l.x,
			y: u.y
		}], o = [{
			x: u.x,
			y: l.y
		}];
		if (m = f === "x" ? s.x === p ? o : i : s.y === p ? i : o, t === r) {
			let t = Math.abs(e[f] - n[f]);
			if (t <= a) {
				let r = Math.min(a - 1, a - t);
				s[f] === p ? _[f] = (l[f] > e[f] ? -1 : 1) * r : v[f] = (u[f] > n[f] ? -1 : 1) * r;
			}
		}
		if (t !== r) {
			let e = f === "x" ? "y" : "x", t = s[f] === c[e], n = l[e] > u[e], r = l[e] < u[e];
			(s[f] === 1 && (!t && n || t && r) || s[f] !== 1 && (!t && r || t && n)) && (m = f === "x" ? i : o);
		}
		let d = {
			x: l.x + _.x,
			y: l.y + _.y
		}, y = {
			x: u.x + v.x,
			y: u.y + v.y
		};
		Math.max(Math.abs(d.x - m[0].x), Math.abs(y.x - m[0].x)) >= Math.max(Math.abs(d.y - m[0].y), Math.abs(y.y - m[0].y)) ? (h = (d.x + y.x) / 2, g = m[0].y) : (h = m[0].x, g = (d.y + y.y) / 2);
	}
	let x = {
		x: l.x + _.x,
		y: l.y + _.y
	}, S = {
		x: u.x + v.x,
		y: u.y + v.y
	}, C = [];
	for (let t of [
		e,
		x,
		...m,
		S,
		n
	]) {
		let [e, n] = C.slice(-2);
		n && M3(e, n, t) && C.pop(), C.push(t);
	}
	return [
		C,
		h,
		g,
		y,
		b
	];
}
function P3(e, t, n, r) {
	let i = Math.min(j3(e, t) / 2, j3(t, n) / 2, r), { x: a, y: o } = t;
	if (e.x === a && a === n.x || e.y === o && o === n.y) return `L${a} ${o}`;
	if (e.y === o) {
		let t = e.x < n.x ? -1 : 1, r = e.y < n.y ? 1 : -1;
		return `L ${a + i * t},${o}Q ${a},${o} ${a},${o + i * r}`;
	}
	let s = e.x < n.x ? 1 : -1;
	return `L ${a},${o + i * (e.y < n.y ? -1 : 1)}Q ${a},${o} ${a + i * s},${o}`;
}
function F3({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top, borderRadius: o = 5, centerX: s, centerY: c, offset: l = 20, stepPosition: u = .5 }) {
	let [d, f, p, m, h] = N3({
		source: {
			x: e,
			y: t
		},
		sourcePosition: n,
		target: {
			x: r,
			y: i
		},
		targetPosition: a,
		center: {
			x: s,
			y: c
		},
		offset: l,
		stepPosition: u
	}), g = `M${d[0].x} ${d[0].y}`;
	for (let e = 1; e < d.length - 1; e++) g += P3(d[e - 1], d[e], d[e + 1], o);
	return g += `L${d[d.length - 1].x} ${d[d.length - 1].y}`, [
		g,
		f,
		p,
		m,
		h
	];
}
function I3(e) {
	return e && !!(e.internals.handleBounds || e.handles?.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function L3(e) {
	let { sourceNode: t, targetNode: n } = e;
	if (!I3(t) || !I3(n)) return null;
	let r = t.internals.handleBounds || R3(t.handles), i = n.internals.handleBounds || R3(n.handles), a = B3(r?.source ?? [], e.sourceHandle), o = B3(e.connectionMode === p4.Strict ? i?.target ?? [] : (i?.target ?? []).concat(i?.source ?? []), e.targetHandle);
	if (!a || !o) return e.onError?.("008", l4.error008(a ? "target" : "source", {
		id: e.id,
		sourceHandle: e.sourceHandle,
		targetHandle: e.targetHandle
	})), null;
	let s = a?.position || $.Bottom, c = o?.position || $.Top, l = z3(t, a, s), u = z3(n, o, c);
	return {
		sourceX: l.x,
		sourceY: l.y,
		targetX: u.x,
		targetY: u.y,
		sourcePosition: s,
		targetPosition: c
	};
}
function R3(e) {
	if (!e) return null;
	let t = [], n = [];
	for (let r of e) r.width = r.width ?? 1, r.height = r.height ?? 1, r.type === "source" ? t.push(r) : r.type === "target" && n.push(r);
	return {
		source: t,
		target: n
	};
}
function z3(e, t, n = $.Left, r = !1) {
	let i = (t?.x ?? 0) + e.internals.positionAbsolute.x, a = (t?.y ?? 0) + e.internals.positionAbsolute.y, { width: o, height: s } = t ?? r3(e);
	if (r) return {
		x: i + o / 2,
		y: a + s / 2
	};
	switch (t?.position ?? n) {
		case $.Top: return {
			x: i + o / 2,
			y: a
		};
		case $.Right: return {
			x: i + o,
			y: a + s / 2
		};
		case $.Bottom: return {
			x: i + o / 2,
			y: a + s
		};
		case $.Left: return {
			x: i,
			y: a + s / 2
		};
	}
}
function B3(e, t) {
	return e && (t ? e.find((e) => e.id === t) : e[0]) || null;
}
function V3(e, t) {
	return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((t) => `${t}=${e[t]}`).join("&")}` : "";
}
function H3(e, { id: t, defaultColor: n, defaultMarkerStart: r, defaultMarkerEnd: i }) {
	let a = /* @__PURE__ */ new Set();
	return e.reduce((e, o) => ([o.markerStart || r, o.markerEnd || i].forEach((r) => {
		if (r && typeof r == "object") {
			let i = V3(r, t);
			a.has(i) || (e.push({
				id: i,
				color: r.color || n,
				...r
			}), a.add(i));
		}
	}), e), []).sort((e, t) => e.id.localeCompare(t.id));
}
var U3 = 1e3, W3 = 10, G3 = {
	nodeOrigin: [0, 0],
	nodeExtent: u4,
	elevateNodesOnSelect: !0,
	zIndexMode: "basic",
	defaults: {}
}, K3 = {
	...G3,
	checkEquality: !0
};
function q3(e, t) {
	let n = { ...e };
	for (let e in t) t[e] !== void 0 && (n[e] = t[e]);
	return n;
}
function J3(e, t, n) {
	let r = q3(G3, n);
	for (let n of e.values()) if (n.parentId) $3(n, e, t, r);
	else {
		let e = N4(C4(n, r.nodeOrigin), n3(n.extent) ? n.extent : r.nodeExtent, r3(n));
		n.internals.positionAbsolute = e;
	}
}
function Y3(e, t) {
	if (!e.handles) return e.measured ? t?.internals.handleBounds : void 0;
	let n = [], r = [];
	for (let t of e.handles) {
		let i = {
			id: t.id,
			width: t.width ?? 1,
			height: t.height ?? 1,
			nodeId: e.id,
			x: t.x,
			y: t.y,
			position: t.position,
			type: t.type
		};
		t.type === "source" ? n.push(i) : t.type === "target" && r.push(i);
	}
	return {
		source: n,
		target: r
	};
}
function X3(e) {
	return e === "manual";
}
function Z3(e, t, n, r = {}) {
	let i = q3(K3, r), a = { i: 0 }, o = new Map(t), s = i?.elevateNodesOnSelect && !X3(i.zIndexMode) ? U3 : 0, c = e.length > 0, l = !1;
	t.clear(), n.clear();
	for (let u of e) {
		let e = o.get(u.id);
		if (i.checkEquality && u === e?.internals.userNode) t.set(u.id, e);
		else {
			let n = N4(C4(u, i.nodeOrigin), n3(u.extent) ? u.extent : i.nodeExtent, r3(u));
			e = {
				...i.defaults,
				...u,
				measured: {
					width: u.measured?.width,
					height: u.measured?.height
				},
				internals: {
					positionAbsolute: n,
					handleBounds: Y3(u, e),
					z: e6(u, s, i.zIndexMode),
					userNode: u
				}
			}, t.set(u.id, e);
		}
		e.measured !== void 0 && e.measured.width !== void 0 && e.measured.height !== void 0 || e.hidden || (c = !1), u.parentId && $3(e, t, n, r, a), l ||= u.selected ?? !1;
	}
	return {
		nodesInitialized: c,
		hasSelectedNodes: l
	};
}
function Q3(e, t) {
	if (!e.parentId) return;
	let n = t.get(e.parentId);
	n ? n.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function $3(e, t, n, r, i) {
	let { elevateNodesOnSelect: a, nodeOrigin: o, nodeExtent: s, zIndexMode: c } = q3(G3, r), l = e.parentId, u = t.get(l);
	if (!u) {
		console.warn(`Parent node ${l} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
		return;
	}
	Q3(e, n), i && !u.parentId && u.internals.rootParentIndex === void 0 && c === "auto" && (u.internals.rootParentIndex = ++i.i, u.internals.z = u.internals.z + i.i * W3), i && u.internals.rootParentIndex !== void 0 && (i.i = u.internals.rootParentIndex);
	let { x: d, y: f, z: p } = t6(e, u, o, s, a && !X3(c) ? U3 : 0, c), { positionAbsolute: m } = e.internals, h = d !== m.x || f !== m.y;
	(h || p !== e.internals.z) && t.set(e.id, {
		...e,
		internals: {
			...e.internals,
			positionAbsolute: h ? {
				x: d,
				y: f
			} : m,
			z: p
		}
	});
}
function e6(e, t, n) {
	let r = K4(e.zIndex) ? e.zIndex : 0;
	return X3(n) ? r : r + (e.selected ? t : 0);
}
function t6(e, t, n, r, i, a) {
	let { x: o, y: s } = t.internals.positionAbsolute, c = r3(e), l = C4(e, n), u = n3(e.extent) ? N4(l, e.extent, c) : l, d = N4({
		x: o + u.x,
		y: s + u.y
	}, r, c);
	e.extent === "parent" && (d = P4(d, c, t));
	let f = e6(e, i, a), p = t.internals.z ?? 0;
	return {
		x: d.x,
		y: d.y,
		z: p >= f ? p + 1 : f
	};
}
function n6(e, t, n, r = [0, 0]) {
	let i = [], a = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.parentId);
		if (!e) continue;
		let r = H4(a.get(n.parentId)?.expandedRect ?? B4(e), n.rect);
		a.set(n.parentId, {
			expandedRect: r,
			parent: e
		});
	}
	return a.size > 0 && a.forEach(({ expandedRect: t, parent: a }, o) => {
		let s = a.internals.positionAbsolute, c = r3(a), l = a.origin ?? r, u = t.x < s.x ? Math.round(Math.abs(s.x - t.x)) : 0, d = t.y < s.y ? Math.round(Math.abs(s.y - t.y)) : 0, f = Math.max(c.width, Math.round(t.width)), p = Math.max(c.height, Math.round(t.height)), m = (f - c.width) * l[0], h = (p - c.height) * l[1];
		(u > 0 || d > 0 || m || h) && (i.push({
			id: o,
			type: "position",
			position: {
				x: a.position.x - u + m,
				y: a.position.y - d + h
			}
		}), n.get(o)?.forEach((t) => {
			e.some((e) => e.id === t.id) || i.push({
				id: t.id,
				type: "position",
				position: {
					x: t.position.x + u,
					y: t.position.y + d
				}
			});
		})), (c.width < t.width || c.height < t.height || u || d) && i.push({
			id: o,
			type: "dimensions",
			setAttributes: !0,
			dimensions: {
				width: f + (u ? l[0] * u - m : 0),
				height: p + (d ? l[1] * d - h : 0)
			}
		});
	}), i;
}
function r6(e, t, n, r, i, a, o) {
	let s = r?.querySelector(".xyflow__viewport"), c = !1;
	if (!s) return {
		changes: [],
		updatedInternals: c
	};
	let l = [], u = window.getComputedStyle(s), { m22: d } = new window.DOMMatrixReadOnly(u.transform), f = [];
	for (let r of e.values()) {
		let e = t.get(r.id);
		if (!e) continue;
		if (e.hidden) {
			t.set(e.id, {
				...e,
				internals: {
					...e.internals,
					handleBounds: void 0
				}
			}), c = !0;
			continue;
		}
		let s = d3(r.nodeElement), u = e.measured.width !== s.width || e.measured.height !== s.height;
		if (s.width && s.height && (u || !e.internals.handleBounds || r.force)) {
			let p = r.nodeElement.getBoundingClientRect(), m = n3(e.extent) ? e.extent : a, { positionAbsolute: h } = e.internals;
			if (e.parentId && e.extent === "parent") {
				let n = t.get(e.parentId);
				n && (h = P4(h, s, n));
			} else m && (h = N4(h, m, s));
			let g = {
				...e,
				measured: s,
				internals: {
					...e.internals,
					positionAbsolute: h,
					handleBounds: {
						source: _3("source", r.nodeElement, p, d, e.id),
						target: _3("target", r.nodeElement, p, d, e.id)
					}
				}
			};
			t.set(e.id, g), e.parentId && $3(g, t, n, {
				nodeOrigin: i,
				zIndexMode: o
			}), c = !0, u && (l.push({
				id: e.id,
				type: "dimensions",
				dimensions: s
			}), e.expandParent && e.parentId && f.push({
				id: e.id,
				parentId: e.parentId,
				rect: B4(g, i)
			}));
		}
	}
	if (f.length > 0) {
		let e = n6(f, t, n, i);
		l.push(...e);
	}
	return {
		changes: l,
		updatedInternals: c
	};
}
async function i6({ delta: e, panZoom: t, transform: n, translateExtent: r, width: i, height: a }) {
	if (!t || !e.x && !e.y) return !1;
	let o = await t.setViewportConstrained({
		x: n[0] + e.x,
		y: n[1] + e.y,
		zoom: n[2]
	}, [[0, 0], [i, a]], r);
	return !!o && (o.x !== n[0] || o.y !== n[1] || o.k !== n[2]);
}
function a6(e, t, n, r, i, a) {
	let o = i, s = r.get(o) || /* @__PURE__ */ new Map();
	r.set(o, s.set(n, t)), o = `${i}-${e}`;
	let c = r.get(o) || /* @__PURE__ */ new Map();
	if (r.set(o, c.set(n, t)), a) {
		o = `${i}-${e}-${a}`;
		let s = r.get(o) || /* @__PURE__ */ new Map();
		r.set(o, s.set(n, t));
	}
}
function o6(e, t, n) {
	e.clear(), t.clear();
	for (let r of n) {
		let { source: n, target: i, sourceHandle: a = null, targetHandle: o = null } = r, s = {
			edgeId: r.id,
			source: n,
			target: i,
			sourceHandle: a,
			targetHandle: o
		}, c = `${n}-${a}--${i}-${o}`;
		a6("source", s, `${i}-${o}--${n}-${a}`, e, n, a), a6("target", s, c, e, i, o), t.set(r.id, r);
	}
}
function s6(e, t) {
	if (!e.parentId) return !1;
	let n = t.get(e.parentId);
	return n ? n.selected ? !0 : s6(n, t) : !1;
}
function c6(e, t, n) {
	let r = e;
	do {
		if (r?.matches?.(t)) return !0;
		if (r === n) return !1;
		r = r?.parentElement;
	} while (r);
	return !1;
}
function l6(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map();
	for (let [o, s] of e) if ((i ? s.id === r : s.selected || s.id === r) && (i || !s.parentId || !s6(s, e)) && (s.draggable || t && s.draggable === void 0)) {
		let t = e.get(o);
		t && a.set(o, {
			id: o,
			position: t.position || {
				x: 0,
				y: 0
			},
			distance: {
				x: n.x - t.internals.positionAbsolute.x,
				y: n.y - t.internals.positionAbsolute.y
			},
			extent: t.extent,
			parentId: t.parentId,
			origin: t.origin,
			expandParent: t.expandParent,
			internals: { positionAbsolute: t.internals.positionAbsolute || {
				x: 0,
				y: 0
			} },
			measured: {
				width: t.measured.width ?? 0,
				height: t.measured.height ?? 0
			}
		});
	}
	return a;
}
function u6({ nodeId: e, dragItems: t, nodeLookup: n, dragging: r = !0 }) {
	let i = [];
	for (let [e, a] of t) {
		let t = n.get(e)?.internals.userNode;
		t && i.push({
			...t,
			position: a.position,
			dragging: r
		});
	}
	if (!e) return [i[0], i];
	let a = n.get(e)?.internals.userNode;
	return [a ? {
		...a,
		position: t.get(e)?.position || a.position,
		dragging: r
	} : i[0], i];
}
function d6({ dragItems: e, snapGrid: t, x: n, y: r }) {
	let i = e.values().next().value;
	if (!i) return null;
	let a = {
		x: n - i.distance.x,
		y: r - i.distance.y
	}, o = J4(a, t);
	return {
		x: o.x - a.x,
		y: o.y - a.y
	};
}
function f6({ onNodeMouseDown: e, getStoreItems: t, onDragStart: n, onDrag: r, onDragStop: i }) {
	let a = {
		x: null,
		y: null
	}, o = 0, s = /* @__PURE__ */ new Map(), c = !1, l = {
		x: 0,
		y: 0
	}, u = null, d = !1, f = null, p = !1, m = !1, h = null;
	function g({ noDragClassName: g, handleSelector: _, domNode: v, isSelectable: y, nodeId: b, nodeClickDistance: x = 0 }) {
		f = I1(v);
		function S({ x: e, y: n }) {
			let { nodeLookup: i, nodeExtent: o, snapGrid: c, snapToGrid: l, nodeOrigin: u, onNodeDrag: d, onSelectionDrag: f, onError: p, updateNodePositions: g } = t();
			a = {
				x: e,
				y: n
			};
			let _ = !1, v = s.size > 1, y = v && o ? R4(T4(s)) : null, x = v && l ? d6({
				dragItems: s,
				snapGrid: c,
				x: e,
				y: n
			}) : null;
			for (let [t, r] of s) {
				if (!i.has(t)) continue;
				let a = {
					x: e - r.distance.x,
					y: n - r.distance.y
				};
				l && (a = x ? {
					x: Math.round(a.x + x.x),
					y: Math.round(a.y + x.y)
				} : J4(a, c));
				let s = null;
				if (v && o && !r.extent && y) {
					let { positionAbsolute: e } = r.internals, t = e.x - y.x + o[0][0], n = e.x + r.measured.width - y.x2 + o[1][0], i = e.y - y.y + o[0][1], a = e.y + r.measured.height - y.y2 + o[1][1];
					s = [[t, i], [n, a]];
				}
				let { position: d, positionAbsolute: f } = A4({
					nodeId: t,
					nextPosition: a,
					nodeLookup: i,
					nodeExtent: s || o,
					nodeOrigin: u,
					onError: p
				});
				_ = _ || r.position.x !== d.x || r.position.y !== d.y, r.position = d, r.internals.positionAbsolute = f;
			}
			if (m ||= _, _ && (g(s, !0), h && (r || d || !b && f))) {
				let [e, t] = u6({
					nodeId: b,
					dragItems: s,
					nodeLookup: i
				});
				r?.(h, s, e, t), d?.(h, e, t), b || f?.(h, t);
			}
		}
		async function C() {
			if (!u) return;
			let { transform: e, panBy: n, autoPanSpeed: r, autoPanOnNodeDrag: i } = t();
			if (!i) {
				c = !1, cancelAnimationFrame(o);
				return;
			}
			let [s, d] = I4(l, u, r);
			(s !== 0 || d !== 0) && (a.x = (a.x ?? 0) - s / e[2], a.y = (a.y ?? 0) - d / e[2], await n({
				x: s,
				y: d
			}) && S(a)), o = requestAnimationFrame(C);
		}
		function w(r) {
			let { nodeLookup: i, multiSelectionActive: o, nodesDraggable: c, transform: l, snapGrid: f, snapToGrid: p, selectNodesOnDrag: m, onNodeDragStart: h, onSelectionDragStart: g, unselectNodesAndEdges: _ } = t();
			d = !0;
			let v = !!b && !o && !i.get(b)?.selected;
			m && y || o || !b || i.get(b)?.selected || _(), y && m && b && e?.(b);
			let x = u3(r.sourceEvent, {
				transform: l,
				snapGrid: f,
				snapToGrid: p,
				containerBounds: u
			});
			if (a = x, s = l6(i, c, x, b, v), s.size > 0 && (n || h || !b && g)) {
				let [e, t] = u6({
					nodeId: b,
					dragItems: s,
					nodeLookup: i
				});
				n?.(r.sourceEvent, s, e, t), h?.(r.sourceEvent, e, t), b || g?.(r.sourceEvent, t);
			}
		}
		let T = e0().clickDistance(x).on("start", (e) => {
			let { domNode: n, nodeDragThreshold: r, transform: i, snapGrid: o, snapToGrid: s } = t();
			u = n?.getBoundingClientRect() || null, p = !1, m = !1, h = e.sourceEvent, r === 0 && w(e), a = u3(e.sourceEvent, {
				transform: i,
				snapGrid: o,
				snapToGrid: s,
				containerBounds: u
			}), l = g3(e.sourceEvent, u);
		}).on("drag", (e) => {
			let { autoPanOnNodeDrag: n, transform: r, snapGrid: i, snapToGrid: o, nodeDragThreshold: f, nodeLookup: m } = t(), g = u3(e.sourceEvent, {
				transform: r,
				snapGrid: i,
				snapToGrid: o,
				containerBounds: u
			});
			if (h = e.sourceEvent, (e.sourceEvent.type === "touchmove" && e.sourceEvent.touches.length > 1 || b && !m.has(b)) && (p = !0), !p) {
				if (!c && n && d && (c = !0, C()), !d) {
					let t = g3(e.sourceEvent, u), n = t.x - l.x, r = t.y - l.y;
					Math.sqrt(n * n + r * r) > f && w(e);
				}
				(a.x !== g.xSnapped || a.y !== g.ySnapped) && s && d && (l = g3(e.sourceEvent, u), S(g));
			}
		}).on("end", (e) => {
			if (!d || p) p && s.size > 0 && t().updateNodePositions(s, !1);
			else if (c = !1, d = !1, cancelAnimationFrame(o), s.size > 0) {
				let { nodeLookup: n, updateNodePositions: r, onNodeDragStop: a, onSelectionDragStop: o } = t();
				if (m &&= (r(s, !1), !1), i || a || !b && o) {
					let [t, r] = u6({
						nodeId: b,
						dragItems: s,
						nodeLookup: n,
						dragging: !1
					});
					i?.(e.sourceEvent, s, t, r), a?.(e.sourceEvent, t, r), b || o?.(e.sourceEvent, r);
				}
			}
		}).filter((e) => {
			let t = e.target;
			return !e.button && (!g || !c6(t, `.${g}`, v)) && (!_ || c6(t, _, v));
		});
		f.call(T);
	}
	function _() {
		f?.on(".drag", null);
	}
	return {
		update: g,
		destroy: _
	};
}
function p6(e, t, n) {
	let r = [], i = {
		x: e.x - n,
		y: e.y - n,
		width: n * 2,
		height: n * 2
	};
	for (let e of t.values()) W4(i, B4(e)) > 0 && r.push(e);
	return r;
}
var m6 = 250;
function h6(e, t, n, r) {
	let i = [], a = 1e400, o = p6(e, n, t + m6);
	for (let n of o) {
		let o = [...n.internals.handleBounds?.source ?? [], ...n.internals.handleBounds?.target ?? []];
		for (let s of o) {
			if (r.nodeId === s.nodeId && r.type === s.type && r.id === s.id) continue;
			let { x: o, y: c } = z3(n, s, s.position, !0), l = Math.sqrt((o - e.x) ** 2 + (c - e.y) ** 2);
			l > t || (l < a ? (i = [{
				...s,
				x: o,
				y: c
			}], a = l) : l === a && i.push({
				...s,
				x: o,
				y: c
			}));
		}
	}
	if (!i.length) return null;
	if (i.length > 1) {
		let e = r.type === "source" ? "target" : "source";
		return i.find((t) => t.type === e) ?? i[0];
	}
	return i[0];
}
function g6(e, t, n, r, i, a = !1) {
	let o = r.get(e);
	if (!o) return null;
	let s = i === "strict" ? o.internals.handleBounds?.[t] : [...o.internals.handleBounds?.source ?? [], ...o.internals.handleBounds?.target ?? []], c = (n ? s?.find((e) => e.id === n) : s?.[0]) ?? null;
	return c && a ? {
		...c,
		...z3(o, c, c.position, !0)
	} : c;
}
function _6(e, t) {
	return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function v6(e, t) {
	let n = null;
	return t ? n = !0 : e && !t && (n = !1), n;
}
var y6 = () => !0;
function b6(e, { connectionMode: t, connectionRadius: n, handleId: r, nodeId: i, edgeUpdaterType: a, isTarget: o, domNode: s, nodeLookup: c, lib: l, autoPanOnConnect: u, flowId: d, panBy: f, cancelConnection: p, onConnectStart: m, onConnect: h, onConnectEnd: g, isValidConnection: _ = y6, onReconnectEnd: v, updateConnection: y, getTransform: b, getFromHandle: x, autoPanSpeed: S, dragThreshold: C = 1, handleDomNode: w }) {
	let T = f3(e.target), E = 0, D, { x: O, y: k } = g3(e), A = _6(a, w), j = s?.getBoundingClientRect(), M = !1;
	if (!j || !A) return;
	let N = g6(i, A, r, c, t);
	if (!N) return;
	let P = g3(e, j), F = !1, ee = null, te = !1, I = null;
	function ne() {
		if (!u || !j) return;
		let [e, t] = I4(P, j, S);
		f({
			x: e,
			y: t
		}), E = requestAnimationFrame(ne);
	}
	let L = {
		...N,
		nodeId: i,
		type: A,
		position: N.position
	}, re = c.get(i), R = {
		inProgress: !0,
		isValid: null,
		from: z3(re, L, $.Left, !0),
		fromHandle: L,
		fromPosition: L.position,
		fromNode: re,
		to: P,
		toHandle: null,
		toPosition: y4[L.position],
		toNode: null,
		pointer: P
	};
	function ie() {
		M = !0, y(R), m?.(e, {
			nodeId: i,
			handleId: r,
			handleType: A
		});
	}
	C === 0 && ie();
	function ae(e) {
		if (!M) {
			let { x: t, y: n } = g3(e), r = t - O, i = n - k;
			if (!(r * r + i * i > C * C)) return;
			ie();
		}
		if (!x() || !L) {
			z(e);
			return;
		}
		let a = b();
		P = g3(e, j), D = h6(Y4(P, a, !1, [1, 1]), n, c, L), F ||= (ne(), !0);
		let s = x6(e, {
			handle: D,
			connectionMode: t,
			fromNodeId: i,
			fromHandleId: r,
			fromType: o ? "target" : "source",
			isValidConnection: _,
			doc: T,
			lib: l,
			flowId: d,
			nodeLookup: c
		});
		I = s.handleDomNode, ee = s.connection, te = v6(!!D, s.isValid);
		let u = c.get(i), f = u ? z3(u, L, $.Left, !0) : R.from, p = {
			...R,
			from: f,
			isValid: te,
			to: s.toHandle && te ? X4({
				x: s.toHandle.x,
				y: s.toHandle.y
			}, a) : P,
			toHandle: s.toHandle,
			toPosition: te && s.toHandle ? s.toHandle.position : y4[L.position],
			toNode: s.toHandle ? c.get(s.toHandle.nodeId) : null,
			pointer: P
		};
		y(p), R = p;
	}
	function z(e) {
		if (!("touches" in e && e.touches.length > 0)) {
			if (M) {
				(D || I) && ee && te && h?.(ee);
				let { inProgress: t, ...n } = R, r = {
					...n,
					toPosition: R.toHandle ? R.toPosition : null
				};
				g?.(e, r), a && v?.(e, r);
			}
			p(), cancelAnimationFrame(E), F = !1, te = !1, ee = null, I = null, T.removeEventListener("mousemove", ae), T.removeEventListener("mouseup", z), T.removeEventListener("touchmove", ae), T.removeEventListener("touchend", z);
		}
	}
	T.addEventListener("mousemove", ae), T.addEventListener("mouseup", z), T.addEventListener("touchmove", ae), T.addEventListener("touchend", z);
}
function x6(e, { handle: t, connectionMode: n, fromNodeId: r, fromHandleId: i, fromType: a, doc: o, lib: s, flowId: c, isValidConnection: l = y6, nodeLookup: u }) {
	let d = a === "target", f = t ? o.querySelector(`.${s}-flow__handle[data-id="${c}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: p, y: m } = g3(e), h = o.elementFromPoint(p, m), g = h?.classList.contains(`${s}-flow__handle`) ? h : f, _ = {
		handleDomNode: g,
		isValid: !1,
		connection: null,
		toHandle: null
	};
	if (g) {
		let e = _6(void 0, g), t = g.getAttribute("data-nodeid"), a = g.getAttribute("data-handleid"), o = g.classList.contains("connectable"), s = g.classList.contains("connectableend");
		if (!t || !e) return _;
		let c = {
			source: d ? t : r,
			sourceHandle: d ? a : i,
			target: d ? r : t,
			targetHandle: d ? i : a
		};
		_.connection = c, _.isValid = o && s && (n === p4.Strict ? d && e === "source" || !d && e === "target" : t !== r || a !== i) && l(c), _.toHandle = g6(t, e, a, u, n, !0);
	}
	return _;
}
var S6 = {
	onPointerDown: b6,
	isValid: x6
};
function C6({ domNode: e, panZoom: t, getTransform: n, getViewScale: r }) {
	let i = I1(e);
	function a({ translateExtent: e, width: a, height: o, zoomStep: s = 1, pannable: c = !0, zoomable: l = !0, inversePan: u = !1 }) {
		let d = (e) => {
			if (e.sourceEvent.type !== "wheel" || !t) return;
			let r = n(), i = e.sourceEvent.ctrlKey && t3() ? 10 : 1, a = -e.sourceEvent.deltaY * (e.sourceEvent.deltaMode === 1 ? .05 : e.sourceEvent.deltaMode ? 1 : .002) * s, o = r[2] * 2 ** (a * i);
			t.scaleTo(o);
		}, f = [0, 0], p = c4().on("start", (e) => {
			(e.sourceEvent.type === "mousedown" || e.sourceEvent.type === "touchstart") && (f = [e.sourceEvent.clientX ?? e.sourceEvent.touches[0].clientX, e.sourceEvent.clientY ?? e.sourceEvent.touches[0].clientY]);
		}).on("zoom", c ? (i) => {
			let s = n();
			if (i.sourceEvent.type !== "mousemove" && i.sourceEvent.type !== "touchmove" || !t) return;
			let c = [i.sourceEvent.clientX ?? i.sourceEvent.touches[0].clientX, i.sourceEvent.clientY ?? i.sourceEvent.touches[0].clientY], l = [c[0] - f[0], c[1] - f[1]];
			f = c;
			let d = r() * Math.max(s[2], Math.log(s[2])) * (u ? -1 : 1), p = {
				x: s[0] - l[0] * d,
				y: s[1] - l[1] * d
			}, m = [[0, 0], [a, o]];
			t.setViewportConstrained({
				x: p.x,
				y: p.y,
				zoom: s[2]
			}, m, e);
		} : null).on("zoom.wheel", l ? d : null);
		i.call(p, {});
	}
	function o() {
		i.on("zoom", null);
	}
	return {
		update: a,
		destroy: o,
		pointer: V1
	};
}
var w6 = (e) => ({
	x: e.x,
	y: e.y,
	zoom: e.k
}), T6 = ({ x: e, y: t, zoom: n }) => Q2.translate(e, t).scale(n), E6 = (e, t) => e.target.closest(`.${t}`), D6 = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), O6 = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, k6 = (e, t = 0, n = O6, r = () => {}) => {
	let i = typeof t == "number" && t > 0;
	return i || r(), i ? e.transition().duration(t).ease(n).on("end", r) : e;
}, A6 = (e) => {
	let t = e.ctrlKey && t3() ? 10 : 1;
	return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * t;
};
function j6({ zoomPanValues: e, noWheelClassName: t, d3Selection: n, d3Zoom: r, panOnScrollMode: i, panOnScrollSpeed: a, zoomOnPinch: o, onPanZoomStart: s, onPanZoom: c, onPanZoomEnd: l }) {
	return (u) => {
		if (E6(u, t)) return u.ctrlKey && u.preventDefault(), !1;
		u.preventDefault(), u.stopImmediatePropagation();
		let d = n.property("__zoom").k || 1;
		if (u.ctrlKey && o) {
			let e = V1(u), t = d * 2 ** A6(u);
			r.scaleTo(n, t, e, u);
			return;
		}
		let f = u.deltaMode === 1 ? 20 : 1, p = i === m4.Vertical ? 0 : u.deltaX * f, m = i === m4.Horizontal ? 0 : u.deltaY * f;
		!t3() && u.shiftKey && i !== m4.Vertical && (p = u.deltaY * f, m = 0), r.translateBy(n, -(p / d) * a, -(m / d) * a, { internal: !0 });
		let h = w6(n.property("__zoom"));
		clearTimeout(e.panScrollTimeout), e.isPanScrolling ? c?.(u, h) : (e.isPanScrolling = !0, s?.(u, h)), e.panScrollTimeout = setTimeout(() => {
			l?.(u, h), e.isPanScrolling = !1;
		}, 150);
	};
}
function M6({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: n }) {
	return function(r, i) {
		let a = r.type === "wheel", o = !t && a && !r.ctrlKey, s = E6(r, e);
		if (r.ctrlKey && a && s && r.preventDefault(), o || s) return null;
		r.preventDefault(), n.call(this, r, i);
	};
}
function N6({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: n }) {
	return (r) => {
		if (r.sourceEvent?.internal) return;
		let i = w6(r.transform);
		e.mouseButton = r.sourceEvent?.button || 0, e.isZoomingOrPanning = !0, e.prevViewport = i, r.sourceEvent?.type === "mousedown" && t(!0), n && n?.(r.sourceEvent, i);
	};
}
function P6({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: n, onTransformChange: r, onPanZoom: i }) {
	return (a) => {
		e.usedRightMouseButton = !!(n && D6(t, e.mouseButton ?? 0)), a.sourceEvent?.sync || r([
			a.transform.x,
			a.transform.y,
			a.transform.k
		]), i && !a.sourceEvent?.internal && i?.(a.sourceEvent, w6(a.transform));
	};
}
function F6({ zoomPanValues: e, panOnDrag: t, panOnScroll: n, onDraggingChange: r, onPanZoomEnd: i, onPaneContextMenu: a }) {
	return (o) => {
		if (!o.sourceEvent?.internal && (e.isZoomingOrPanning = !1, a && D6(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && o.sourceEvent && a(o.sourceEvent), e.usedRightMouseButton = !1, r(!1), i)) {
			let t = w6(o.transform);
			e.prevViewport = t, clearTimeout(e.timerId), e.timerId = setTimeout(() => {
				i?.(o.sourceEvent, t);
			}, n ? 150 : 0);
		}
	};
}
function I6({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: n, zoomOnPinch: r, panOnDrag: i, panOnScroll: a, zoomOnDoubleClick: o, userSelectionActive: s, noWheelClassName: c, noPanClassName: l, lib: u, connectionInProgress: d }) {
	return (f) => {
		let p = t || n, m = r && f.ctrlKey, h = f.type === "wheel";
		if (f.button === 1 && f.type === "mousedown" && (E6(f, `${u}-flow__node`) || E6(f, `${u}-flow__edge`) || E6(f, `${u}-flow__selection`) || E6(f, `${u}-flow__nodesselection`))) return !0;
		if (!i && !p && !a && !o && !r || s || d && !h || E6(f, c) && h || E6(f, l) && (!h || a && h && !t) || !r && f.ctrlKey && h) return !1;
		if (!r && f.type === "touchstart" && f.touches?.length > 1) return f.preventDefault(), !1;
		if (!p && !a && !m && h || !i && (f.type === "mousedown" || f.type === "touchstart") || Array.isArray(i) && !i.includes(f.button) && f.type === "mousedown") return !1;
		let g = Array.isArray(i) && i.includes(f.button) || !f.button || f.button <= 1;
		return (!f.ctrlKey || h || e) && g;
	};
}
function L6({ domNode: e, minZoom: t, maxZoom: n, translateExtent: r, viewport: i, onPanZoom: a, onPanZoomStart: o, onPanZoomEnd: s, onDraggingChange: c }) {
	let l = {
		isZoomingOrPanning: !1,
		usedRightMouseButton: !1,
		prevViewport: {},
		mouseButton: 0,
		timerId: void 0,
		panScrollTimeout: void 0,
		isPanScrolling: !1
	}, u = e.getBoundingClientRect(), d = [[0, 0], [u.width, u.height]], f = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		let t = e[0];
		t?.contentRect && (d = [[0, 0], [t.contentRect.width, t.contentRect.height]]);
	}) : null;
	f?.observe(e);
	let p = c4().extent(() => d).scaleExtent([t, n]).translateExtent(r), m = I1(e).call(p);
	b({
		x: i.x,
		y: i.y,
		zoom: M4(i.zoom, t, n)
	}, [[0, 0], [u.width, u.height]], r);
	let h = m.on("wheel.zoom"), g = m.on("dblclick.zoom");
	p.wheelDelta(A6);
	async function _(e, t) {
		return m ? new Promise((n) => {
			p?.interpolate(t?.interpolate === "linear" ? Iv : Xv).transform(k6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	function v({ noWheelClassName: e, noPanClassName: t, onPaneContextMenu: n, userSelectionActive: r, panOnScroll: i, panOnDrag: u, panOnScrollMode: d, panOnScrollSpeed: f, preventScrolling: _, zoomOnPinch: v, zoomOnScroll: y, zoomOnDoubleClick: b, panActivationKeyPressed: x = !1, zoomActivationKeyPressed: S, lib: C, onTransformChange: w, connectionInProgress: T, paneClickDistance: E, selectionOnDrag: D }) {
		r && !l.isZoomingOrPanning && p.on("zoom", null);
		let O = i && !S && !r;
		p.clickDistance(D ? 1e400 : !K4(E) || E < 0 ? 0 : E);
		let k = O ? j6({
			zoomPanValues: l,
			noWheelClassName: e,
			d3Selection: m,
			d3Zoom: p,
			panOnScrollMode: d,
			panOnScrollSpeed: f,
			zoomOnPinch: v,
			onPanZoomStart: o,
			onPanZoom: a,
			onPanZoomEnd: s
		}) : M6({
			noWheelClassName: e,
			preventScrolling: _,
			d3ZoomHandler: h
		});
		m.on("wheel.zoom", k, { passive: !1 });
		let A = N6({
			zoomPanValues: l,
			onDraggingChange: c,
			onPanZoomStart: o
		});
		p.on("start", A);
		let j = P6({
			zoomPanValues: l,
			panOnDrag: u,
			onPaneContextMenu: !!n,
			onPanZoom: a,
			onTransformChange: w
		});
		p.on("zoom", j);
		let M = F6({
			zoomPanValues: l,
			panOnDrag: u,
			panOnScroll: i,
			onPaneContextMenu: n,
			onPanZoomEnd: s,
			onDraggingChange: c
		});
		p.on("end", M);
		let N = I6({
			panActivationKeyPressed: x,
			zoomActivationKeyPressed: S,
			panOnDrag: u,
			zoomOnScroll: y,
			panOnScroll: i,
			zoomOnDoubleClick: b,
			zoomOnPinch: v,
			userSelectionActive: r,
			noPanClassName: t,
			noWheelClassName: e,
			lib: C,
			connectionInProgress: T
		});
		p.filter(N), b ? m.on("dblclick.zoom", g) : m.on("dblclick.zoom", null);
	}
	function y() {
		p.on("zoom", null), f?.disconnect();
	}
	async function b(e, t, n) {
		let r = T6(e), i = p?.constrain()(r, t, n);
		return i && await _(i), i;
	}
	async function x(e, t) {
		let n = T6(e);
		return await _(n, t), n;
	}
	function S(e) {
		if (m) {
			let t = T6(e), n = m.property("__zoom");
			(n.k !== e.zoom || n.x !== e.x || n.y !== e.y) && p?.transform(m, t, null, { sync: !0 });
		}
	}
	function C() {
		let e = m ? $2(m.node()) : {
			x: 0,
			y: 0,
			k: 1
		};
		return {
			x: e.x,
			y: e.y,
			zoom: e.k
		};
	}
	async function w(e, t) {
		return m ? new Promise((n) => {
			p?.interpolate(t?.interpolate === "linear" ? Iv : Xv).scaleTo(k6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	async function T(e, t) {
		return m ? new Promise((n) => {
			p?.interpolate(t?.interpolate === "linear" ? Iv : Xv).scaleBy(k6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	function E(e) {
		p?.scaleExtent(e);
	}
	function D(e) {
		p?.translateExtent(e);
	}
	function O(e) {
		let t = !K4(e) || e < 0 ? 0 : e;
		p?.clickDistance(t);
	}
	return {
		update: v,
		destroy: y,
		setViewport: x,
		setViewportConstrained: b,
		getViewport: C,
		scaleTo: w,
		scaleBy: T,
		setScaleExtent: E,
		setTranslateExtent: D,
		syncViewport: S,
		setClickDistance: O
	};
}
var R6;
(function(e) {
	e.Line = "line", e.Handle = "handle";
})(R6 ||= {});
function z6({ width: e, prevWidth: t, height: n, prevHeight: r, affectsX: i, affectsY: a }) {
	let o = e - t, s = n - r, c = [o > 0 ? 1 : o < 0 ? -1 : 0, s > 0 ? 1 : s < 0 ? -1 : 0];
	return o && i && (c[0] *= -1), s && a && (c[1] *= -1), c;
}
function B6(e) {
	return {
		isHorizontal: e.includes("right") || e.includes("left"),
		isVertical: e.includes("bottom") || e.includes("top"),
		affectsX: e.includes("left"),
		affectsY: e.includes("top")
	};
}
function V6(e, t) {
	return Math.max(0, t - e);
}
function H6(e, t) {
	return Math.max(0, e - t);
}
function U6(e, t, n) {
	return Math.max(0, t - e, e - n);
}
function W6(e, t) {
	return e ? !t : t;
}
function G6(e, t, n, r, i, a, o, s) {
	let { affectsX: c, affectsY: l } = t, { isHorizontal: u, isVertical: d } = t, f = u && d, { xSnapped: p, ySnapped: m } = n, { minWidth: h, maxWidth: g, minHeight: _, maxHeight: v } = r, { x: y, y: b, width: x, height: S, aspectRatio: C } = e, w = Math.floor(u ? p - e.pointerX : 0), T = Math.floor(d ? m - e.pointerY : 0), E = x + (c ? -w : w), D = S + (l ? -T : T), O = -a[0] * x, k = -a[1] * S, A = U6(E, h, g), j = U6(D, _, v);
	if (o) {
		let e = 0, t = 0;
		c && w < 0 ? e = V6(y + w + O, o[0][0]) : !c && w > 0 && (e = H6(y + E + O, o[1][0])), l && T < 0 ? t = V6(b + T + k, o[0][1]) : !l && T > 0 && (t = H6(b + D + k, o[1][1])), A = Math.max(A, e), j = Math.max(j, t);
	}
	if (s) {
		let e = 0, t = 0;
		c && w > 0 ? e = H6(y + w, s[0][0]) : !c && w < 0 && (e = V6(y + E, s[1][0])), l && T > 0 ? t = H6(b + T, s[0][1]) : !l && T < 0 && (t = V6(b + D, s[1][1])), A = Math.max(A, e), j = Math.max(j, t);
	}
	if (i) {
		if (u) {
			let e = U6(E / C, _, v) * C;
			if (A = Math.max(A, e), o) {
				let e = 0;
				e = !c && !l || c && !l && f ? H6(b + k + E / C, o[1][1]) * C : V6(b + k + (c ? w : -w) / C, o[0][1]) * C, A = Math.max(A, e);
			}
			if (s) {
				let e = 0;
				e = !c && !l || c && !l && f ? V6(b + E / C, s[1][1]) * C : H6(b + (c ? w : -w) / C, s[0][1]) * C, A = Math.max(A, e);
			}
		}
		if (d) {
			let e = U6(D * C, h, g) / C;
			if (j = Math.max(j, e), o) {
				let e = 0;
				e = !c && !l || l && !c && f ? H6(y + D * C + O, o[1][0]) / C : V6(y + (l ? T : -T) * C + O, o[0][0]) / C, j = Math.max(j, e);
			}
			if (s) {
				let e = 0;
				e = !c && !l || l && !c && f ? V6(y + D * C, s[1][0]) / C : H6(y + (l ? T : -T) * C, s[0][0]) / C, j = Math.max(j, e);
			}
		}
	}
	T += T < 0 ? j : -j, w += w < 0 ? A : -A, i && (f ? E > D * C ? T = (W6(c, l) ? -w : w) / C : w = (W6(c, l) ? -T : T) * C : u ? (T = w / C, l = c) : (w = T * C, c = l));
	let M = c ? y + w : y, N = l ? b + T : b;
	return {
		width: x + (c ? -w : w),
		height: S + (l ? -T : T),
		x: a[0] * w * (c ? -1 : 1) + M,
		y: a[1] * T * (l ? -1 : 1) + N
	};
}
var K6 = {
	width: 0,
	height: 0,
	x: 0,
	y: 0
}, q6 = {
	...K6,
	pointerX: 0,
	pointerY: 0,
	aspectRatio: 1
};
function J6(e, t, n) {
	let r = t.position.x + e.position.x, i = t.position.y + e.position.y, a = e.measured.width ?? 0, o = e.measured.height ?? 0, s = n[0] * a, c = n[1] * o;
	return [[r - s, i - c], [r + a - s, i + o - c]];
}
function Y6({ domNode: e, nodeId: t, getStoreItems: n, onChange: r, onEnd: i }) {
	let a = I1(e), o = {
		controlDirection: B6("bottom-right"),
		boundaries: {
			minWidth: 0,
			minHeight: 0,
			maxWidth: Number.MAX_VALUE,
			maxHeight: Number.MAX_VALUE
		},
		resizeDirection: void 0,
		keepAspectRatio: !1
	};
	function s({ controlPosition: e, boundaries: s, keepAspectRatio: c, resizeDirection: l, onResizeStart: u, onResize: d, onResizeEnd: f, shouldResize: p }) {
		let m = { ...K6 }, h = { ...q6 };
		o = {
			boundaries: s,
			resizeDirection: l,
			keepAspectRatio: c,
			controlDirection: B6(e)
		};
		let g, _ = null, v = [], y, b, x, S = e0().on("start", (e) => {
			let { nodeLookup: r, transform: i, snapGrid: a, snapToGrid: o, nodeOrigin: s, paneDomNode: c } = n();
			if (g = r.get(t), !g) return;
			_ = c?.getBoundingClientRect() ?? null;
			let { xSnapped: l, ySnapped: d } = u3(e.sourceEvent, {
				transform: i,
				snapGrid: a,
				snapToGrid: o,
				containerBounds: _
			});
			m = {
				width: g.measured.width ?? 0,
				height: g.measured.height ?? 0,
				x: g.position.x ?? 0,
				y: g.position.y ?? 0
			}, h = {
				...m,
				pointerX: l,
				pointerY: d,
				aspectRatio: m.width / m.height
			}, y = void 0, b = n3(g.extent) ? g.extent : void 0, g.parentId && (g.extent === "parent" || g.expandParent) && (y = r.get(g.parentId)), y && g.extent === "parent" && (b = [[0, 0], [y.measured.width, y.measured.height]]), v = [], x = void 0;
			for (let [e, n] of r) if (n.parentId === t && (v.push({
				id: e,
				position: { ...n.position },
				extent: n.extent
			}), n.extent === "parent" || n.expandParent)) {
				let e = J6(n, g, n.origin ?? s);
				x = x ? [[Math.min(e[0][0], x[0][0]), Math.min(e[0][1], x[0][1])], [Math.max(e[1][0], x[1][0]), Math.max(e[1][1], x[1][1])]] : e;
			}
			u?.(e, { ...m });
		}).on("drag", (e) => {
			let { transform: t, snapGrid: i, snapToGrid: a, nodeOrigin: s } = n(), c = u3(e.sourceEvent, {
				transform: t,
				snapGrid: i,
				snapToGrid: a,
				containerBounds: _
			}), l = [];
			if (!g) return;
			let { x: u, y: f, width: S, height: C } = m, w = {}, T = g.origin ?? s, { width: E, height: D, x: O, y: k } = G6(h, o.controlDirection, c, o.boundaries, o.keepAspectRatio, T, b, x), A = E !== S, j = D !== C, M = O !== u && A, N = k !== f && j;
			if (!M && !N && !A && !j) return;
			let P = {
				prevValues: { ...m },
				startX: h.x,
				startY: h.y,
				childNodes: v.map((e) => ({
					...e,
					position: { ...e.position }
				}))
			};
			if ((M || N || T[0] === 1 || T[1] === 1) && (w.x = M ? O : m.x, w.y = N ? k : m.y, m.x = w.x, m.y = w.y, v.length > 0)) {
				let e = O - u, t = k - f;
				for (let n of v) n.position = {
					x: n.position.x - e + T[0] * (E - S),
					y: n.position.y - t + T[1] * (D - C)
				}, l.push(n);
			}
			if ((A || j) && (w.width = A && (!o.resizeDirection || o.resizeDirection === "horizontal") ? E : m.width, w.height = j && (!o.resizeDirection || o.resizeDirection === "vertical") ? D : m.height, m.width = w.width, m.height = w.height), y && g.expandParent) {
				let e = T[0] * (w.width ?? 0);
				w.x && w.x < e && (m.x = e, h.x -= w.x - e);
				let t = T[1] * (w.height ?? 0);
				w.y && w.y < t && (m.y = t, h.y -= w.y - t);
			}
			let F = z6({
				width: m.width,
				prevWidth: S,
				height: m.height,
				prevHeight: C,
				affectsX: o.controlDirection.affectsX,
				affectsY: o.controlDirection.affectsY
			}), ee = {
				...m,
				direction: F
			};
			p?.(e, ee) === !1 ? (m = P.prevValues, h.x = P.startX, h.y = P.startY, v.forEach((e, t) => {
				e.position = P.childNodes[t].position;
			})) : (d?.(e, ee), r(w, l));
		}).on("end", (e) => {
			f?.(e, { ...m }), i?.({ ...m });
		});
		a.call(S);
	}
	function c() {
		a.on(".drag", null);
	}
	return {
		update: s,
		destroy: c
	};
}
// builtin:esm-external-require-react
var X6 = /* @__PURE__ */ Gt(((t, n) => {
	n.exports = Object.prototype.hasOwnProperty.call(e, "module.exports") ? e["module.exports"] : { ...e };
})), Z6 = /* @__PURE__ */ Gt(((e) => {
	var t = X6();
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useState, a = t.useEffect, o = t.useLayoutEffect, s = t.useDebugValue;
	function c(e, t) {
		var n = t(), r = i({ inst: {
			value: n,
			getSnapshot: t
		} }), c = r[0].inst, u = r[1];
		return o(function() {
			c.value = n, c.getSnapshot = t, l(c) && u({ inst: c });
		}, [
			e,
			n,
			t
		]), a(function() {
			return l(c) && u({ inst: c }), e(function() {
				l(c) && u({ inst: c });
			});
		}, [e]), s(n), n;
	}
	function l(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !r(e, n);
		} catch {
			return !0;
		}
	}
	function u(e, t) {
		return t();
	}
	var d = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? u : c;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? d : t.useSyncExternalStore;
})), Q6 = /* @__PURE__ */ Gt(((e, t) => {
	t.exports = Z6();
})), $6 = /* @__PURE__ */ Gt(((e) => {
	var t = X6(), n = Q6();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = n.useSyncExternalStore, o = t.useRef, s = t.useEffect, c = t.useMemo, l = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, u) {
		var d = o(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = c(function() {
			function e(e) {
				if (!a) {
					if (a = !0, o = e, e = r(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return s = t;
					}
					return s = e;
				}
				if (t = s, i(o, e)) return t;
				var n = r(e);
				return u !== void 0 && u(t, n) ? (o = e, t) : (o = e, s = n);
			}
			var a = !1, o, s, c = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, c === null ? void 0 : function() {
				return e(c());
			}];
		}, [
			t,
			n,
			r,
			u
		]);
		var p = a(e, d[0], d[1]);
		return s(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), l(p), p;
	};
})), eb = /* @__PURE__ */ qt((/* @__PURE__ */ Gt(((e, t) => {
	t.exports = $6();
})))(), 1), tb = (e) => {
	let t, n = /* @__PURE__ */ new Set(), r = (e, r) => {
		let i = typeof e == "function" ? e(t) : e;
		if (!Object.is(i, t)) {
			let e = t;
			t = r ?? (typeof i != "object" || !i) ? i : Object.assign({}, t, i), n.forEach((n) => n(t, e));
		}
	}, i = () => t, a = {
		setState: r,
		getState: i,
		getInitialState: () => o,
		subscribe: (e) => (n.add(e), () => n.delete(e)),
		destroy: () => {
			console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."), n.clear();
		}
	}, o = t = e(r, i, a);
	return a;
}, nb = (e) => e ? tb(e) : tb, { useDebugValue: rb } = f, { useSyncExternalStoreWithSelector: ib } = eb.default, ab = (e) => e;
function ob(e, t = ab, n) {
	let r = ib(e.subscribe, e.getState, e.getServerState || e.getInitialState, t, n);
	return rb(r), r;
}
var sb = (e, t) => {
	let n = nb(e), r = (e, r = t) => ob(n, e, r);
	return Object.assign(r, n), r;
}, cb = (e, t) => e ? sb(e, t) : sb;
// node_modules/zustand/esm/shallow.mjs
function lb(e, t) {
	if (Object.is(e, t)) return !0;
	if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
	if (e instanceof Map && t instanceof Map) {
		if (e.size !== t.size) return !1;
		for (let [n, r] of e) if (!Object.is(r, t.get(n))) return !1;
		return !0;
	}
	if (e instanceof Set && t instanceof Set) {
		if (e.size !== t.size) return !1;
		for (let n of e) if (!t.has(n)) return !1;
		return !0;
	}
	let n = Object.keys(e);
	if (n.length !== Object.keys(t).length) return !1;
	for (let r of n) if (!Object.prototype.hasOwnProperty.call(t, r) || !Object.is(e[r], t[r])) return !1;
	return !0;
}
// node_modules/@xyflow/react/dist/esm/index.js
var ub = t(null), db = ub.Provider, fb = l4.error001("react");
function pb(e, t) {
	let n = o(ub);
	if (n === null) throw Error(fb);
	return ob(n, e, t);
}
function mb() {
	let e = o(ub);
	if (e === null) throw Error(fb);
	return l(() => ({
		getState: e.getState,
		setState: e.setState,
		subscribe: e.subscribe
	}), [e]);
}
var hb = { display: "none" }, gb = {
	position: "absolute",
	width: 1,
	height: 1,
	margin: -1,
	border: 0,
	padding: 0,
	overflow: "hidden",
	clip: "rect(0px, 0px, 0px, 0px)",
	clipPath: "inset(100%)"
}, _b = "react-flow__node-desc", vb = "react-flow__edge-desc", yb = "react-flow__aria-live", bb = (e) => e.ariaLiveMessage, xb = (e) => e.ariaLabelConfig;
function Sb({ rfId: e }) {
	let t = pb(bb);
	return G("div", {
		id: `${yb}-${e}`,
		"aria-live": "assertive",
		"aria-atomic": "true",
		style: gb,
		children: t
	});
}
function Cb({ rfId: e, disableKeyboardA11y: t }) {
	let n = pb(xb);
	return K(Ze, { children: [
		G("div", {
			id: `${_b}-${e}`,
			style: hb,
			children: t ? n["node.a11yDescription.default"] : n["node.a11yDescription.keyboardDisabled"]
		}),
		G("div", {
			id: `${vb}-${e}`,
			style: hb,
			children: n["edge.a11yDescription.default"]
		}),
		!t && G(Sb, { rfId: e })
	] });
}
var wb = r(({ position: e = "top-left", children: t, className: n, style: r, ...i }, a) => {
	let o = `${e}`.split("-");
	return G("div", {
		className: Ag([
			"react-flow__panel",
			n,
			...o
		]),
		style: r,
		ref: a,
		...i,
		children: t
	});
});
wb.displayName = "Panel";
var Tb = "https://reactflow.dev?utm_source=attribution";
function Eb({ proOptions: e, position: t = "bottom-right" }) {
	return s(() => {}, []), e?.hideAttribution ? null : G(wb, {
		position: t,
		className: "react-flow__attribution",
		"data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${Tb}`,
		children: G("a", {
			href: Tb,
			target: "_blank",
			rel: "noopener noreferrer",
			"aria-label": "React Flow attribution",
			children: "React Flow"
		})
	});
}
var Db = (e) => {
	let t = [], n = [];
	for (let [, n] of e.nodeLookup) n.selected && t.push(n.internals.userNode);
	for (let [, t] of e.edgeLookup) t.selected && n.push(t);
	return {
		selectedNodes: t,
		selectedEdges: n
	};
}, Ob = (e) => e.id;
function kb(e, t) {
	return lb(e.selectedNodes.map(Ob), t.selectedNodes.map(Ob)) && lb(e.selectedEdges.map(Ob), t.selectedEdges.map(Ob));
}
function Ab({ onSelectionChange: e }) {
	let t = mb(), { selectedNodes: n, selectedEdges: r } = pb(Db, kb);
	return s(() => {
		let i = {
			nodes: n,
			edges: r
		};
		e?.(i), t.getState().onSelectionChangeHandlers.forEach((e) => e(i));
	}, [
		n,
		r,
		e
	]), null;
}
var jb = (e) => !!e.onSelectionChangeHandlers;
function Mb({ onSelectionChange: e }) {
	let t = pb(jb);
	return e || t ? G(Ab, { onSelectionChange: e }) : null;
}
var Nb = [0, 0], Pb = {
	x: 0,
	y: 0,
	zoom: 1
}, Fb = [.../* @__PURE__ */ "nodes.edges.defaultNodes.defaultEdges.onConnect.onConnectStart.onConnectEnd.onClickConnectStart.onClickConnectEnd.nodesDraggable.autoPanOnNodeFocus.nodesConnectable.nodesFocusable.edgesFocusable.edgesReconnectable.elevateNodesOnSelect.elevateEdgesOnSelect.minZoom.maxZoom.nodeExtent.onNodesChange.onEdgesChange.elementsSelectable.connectionMode.snapGrid.snapToGrid.translateExtent.connectOnClick.defaultEdgeOptions.fitView.fitViewOptions.onNodesDelete.onEdgesDelete.onDelete.onNodeDrag.onNodeDragStart.onNodeDragStop.onSelectionDrag.onSelectionDragStart.onSelectionDragStop.onMoveStart.onMove.onMoveEnd.noPanClassName.nodeOrigin.autoPanOnConnect.autoPanOnNodeDrag.onError.connectionRadius.isValidConnection.selectNodesOnDrag.nodeDragThreshold.connectionDragThreshold.onBeforeDelete.debug.autoPanSpeed.ariaLabelConfig.zIndexMode".split("."), "rfId"], Ib = (e) => ({
	setNodes: e.setNodes,
	setEdges: e.setEdges,
	setMinZoom: e.setMinZoom,
	setMaxZoom: e.setMaxZoom,
	setTranslateExtent: e.setTranslateExtent,
	setNodeExtent: e.setNodeExtent,
	reset: e.reset,
	setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), Lb = {
	translateExtent: u4,
	nodeOrigin: Nb,
	minZoom: .5,
	maxZoom: 2,
	elementsSelectable: !0,
	noPanClassName: "nopan",
	rfId: "1"
};
function Rb(e) {
	let { setNodes: t, setEdges: n, setMinZoom: r, setMaxZoom: i, setTranslateExtent: a, setNodeExtent: o, reset: c, setDefaultNodesAndEdges: l } = pb(Ib, lb), d = mb();
	s(() => (l(e.defaultNodes, e.defaultEdges), () => {
		f.current = Lb, c();
	}), []);
	let f = u(Lb);
	return s(() => {
		for (let s of Fb) {
			let c = e[s];
			c !== f.current[s] && e[s] !== void 0 && (s === "nodes" ? t(c) : s === "edges" ? n(c) : s === "minZoom" ? r(c) : s === "maxZoom" ? i(c) : s === "translateExtent" ? a(c) : s === "nodeExtent" ? o(c) : s === "ariaLabelConfig" ? d.setState({ ariaLabelConfig: c3(c) }) : s === "fitView" ? d.setState({ fitViewQueued: c }) : s === "fitViewOptions" ? d.setState({ fitViewOptions: c }) : d.setState({ [s]: c }));
		}
		f.current = e;
	}, Fb.map((t) => e[t])), null;
}
function zb() {
	return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function Bb(e) {
	let [t, n] = d(e === "system" ? null : e);
	return s(() => {
		if (e !== "system") {
			n(e);
			return;
		}
		let t = zb(), r = () => n(t?.matches ? "dark" : "light");
		return r(), t?.addEventListener("change", r), () => {
			t?.removeEventListener("change", r);
		};
	}, [e]), t === null ? zb()?.matches ? "dark" : "light" : t;
}
var Vb = typeof document < "u" ? document : null;
function Hb(e = null, t = {
	target: Vb,
	actInsideInputWithModifier: !0
}) {
	let [n, r] = d(!1), i = u(!1), a = u(/* @__PURE__ */ new Set([])), [o, c] = l(() => {
		if (e !== null) {
			let t = (Array.isArray(e) ? e : [e]).filter((e) => typeof e == "string").map((e) => e.replace(/\+/g, "\n").replace("\n\n", "\n+").split("\n"));
			return [t, t.reduce((e, t) => e.concat(...t), [])];
		}
		return [[], []];
	}, [e]);
	return s(() => {
		let n = t?.target ?? Vb, s = t?.actInsideInputWithModifier ?? !0;
		if (e !== null) {
			let e = (e) => {
				if (i.current = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey, (!i.current || i.current && !s) && m3(e)) return !1;
				let n = Wb(e.code, c);
				if (a.current.add(e[n]), Ub(o, a.current, !1)) {
					let n = e.composedPath?.()?.[0] || e.target, a = n?.nodeName === "BUTTON" || n?.nodeName === "A";
					t.preventDefault !== !1 && (i.current || !a) && e.preventDefault(), r(!0);
				}
			}, l = (e) => {
				let t = Wb(e.code, c);
				Ub(o, a.current, !0) ? (r(!1), a.current.clear()) : a.current.delete(e[t]), e.key === "Meta" && a.current.clear(), i.current = !1;
			}, u = () => {
				a.current.clear(), r(!1);
			};
			return n?.addEventListener("keydown", e), n?.addEventListener("keyup", l), window.addEventListener("blur", u), window.addEventListener("contextmenu", u), () => {
				n?.removeEventListener("keydown", e), n?.removeEventListener("keyup", l), window.removeEventListener("blur", u), window.removeEventListener("contextmenu", u);
			};
		}
	}, [e, r]), n;
}
function Ub(e, t, n) {
	return e.filter((e) => n || e.length === t.size).some((e) => e.every((e) => t.has(e)));
}
function Wb(e, t) {
	return t.includes(e) ? "code" : "key";
}
var Gb = () => {
	let e = mb();
	return l(() => ({
		zoomIn: async (t) => {
			let { panZoom: n } = e.getState();
			return n ? n.scaleBy(1.2, t) : !1;
		},
		zoomOut: async (t) => {
			let { panZoom: n } = e.getState();
			return n ? n.scaleBy(1 / 1.2, t) : !1;
		},
		zoomTo: async (t, n) => {
			let { panZoom: r } = e.getState();
			return r ? r.scaleTo(t, n) : !1;
		},
		getZoom: () => e.getState().transform[2],
		setViewport: async (t, n) => {
			let { transform: [r, i, a], panZoom: o } = e.getState();
			return o ? (await o.setViewport({
				x: t.x ?? r,
				y: t.y ?? i,
				zoom: t.zoom ?? a
			}, n), !0) : !1;
		},
		getViewport: () => {
			let [t, n, r] = e.getState().transform;
			return {
				x: t,
				y: n,
				zoom: r
			};
		},
		setCenter: async (t, n, r) => e.getState().setCenter(t, n, r),
		fitBounds: async (t, n) => {
			let { width: r, height: i, minZoom: a, maxZoom: o, panZoom: s } = e.getState(), c = e3(t, r, i, a, o, n?.padding ?? .1);
			return s ? (await s.setViewport(c, {
				duration: n?.duration,
				ease: n?.ease,
				interpolate: n?.interpolate
			}), !0) : !1;
		},
		screenToFlowPosition: (t, n = {}) => {
			let { transform: r, snapGrid: i, snapToGrid: a, domNode: o } = e.getState();
			if (!o) return t;
			let { x: s, y: c } = o.getBoundingClientRect(), l = {
				x: t.x - s,
				y: t.y - c
			}, u = n.snapGrid ?? i;
			return Y4(l, r, n.snapToGrid ?? a, u);
		},
		flowToScreenPosition: (t) => {
			let { transform: n, domNode: r } = e.getState();
			if (!r) return t;
			let { x: i, y: a } = r.getBoundingClientRect(), o = X4(t, n);
			return {
				x: o.x + i,
				y: o.y + a
			};
		}
	}), []);
};
function Kb(e, t) {
	let n = [], r = /* @__PURE__ */ new Map(), i = [];
	for (let t of e) if (t.type === "add") {
		i.push(t);
		continue;
	} else if (t.type === "remove" || t.type === "replace") r.set(t.id, [t]);
	else {
		let e = r.get(t.id);
		e ? e.push(t) : r.set(t.id, [t]);
	}
	for (let e of t) {
		let t = r.get(e.id);
		if (!t) {
			n.push(e);
			continue;
		}
		if (t[0].type === "remove") continue;
		if (t[0].type === "replace") {
			n.push({ ...t[0].item });
			continue;
		}
		let i = { ...e };
		for (let e of t) qb(e, i);
		n.push(i);
	}
	return i.length && i.forEach((e) => {
		e.index === void 0 ? n.push({ ...e.item }) : n.splice(e.index, 0, { ...e.item });
	}), n;
}
function qb(e, t) {
	switch (e.type) {
		case "select":
			t.selected = e.selected;
			break;
		case "position":
			e.position !== void 0 && (t.position = e.position), e.dragging !== void 0 && (t.dragging = e.dragging);
			break;
		case "dimensions": e.dimensions !== void 0 && (t.measured = { ...e.dimensions }, e.setAttributes && ((e.setAttributes === !0 || e.setAttributes === "width") && (t.width = e.dimensions.width), (e.setAttributes === !0 || e.setAttributes === "height") && (t.height = e.dimensions.height))), typeof e.resizing == "boolean" && (t.resizing = e.resizing);
	}
}
function Jb(e, t) {
	return Kb(e, t);
}
function Yb(e, t) {
	return Kb(e, t);
}
function Xb(e, t) {
	return {
		id: e,
		type: "select",
		selected: t
	};
}
function Zb(e, t = /* @__PURE__ */ new Set()) {
	let n = [];
	for (let [r, i] of e) {
		let e = t.has(r);
		(i.selected !== void 0 || e) && i.selected !== e && n.push(Xb(i.id, e));
	}
	return n;
}
function Qb({ items: e = [], lookup: t }) {
	let n = [], r = new Map(e.map((e) => [e.id, e]));
	for (let [r, i] of e.entries()) {
		let e = t.get(i.id), a = e?.internals?.userNode ?? e;
		a !== void 0 && a !== i && n.push({
			id: i.id,
			item: i,
			type: "replace"
		}), a === void 0 && n.push({
			item: i,
			type: "add",
			index: r
		});
	}
	for (let [e] of t) r.get(e) === void 0 && n.push({
		id: e,
		type: "remove"
	});
	return n;
}
function $b(e) {
	return {
		id: e.id,
		type: "remove"
	};
}
var e8 = q4("React Flow", "https://reactflow.dev/");
function t8(e, t, n = {}) {
	return D3(e, t, {
		...n,
		onError: n.onError ?? e8
	});
}
var n8 = (e) => x4(e), r8 = (e) => b4(e);
function i8(e) {
	return r(e);
}
var a8 = typeof window < "u" ? c : s;
function o8(e) {
	let [t, n] = d(BigInt(0)), [r] = d(() => s8(() => n((e) => e + BigInt(1))));
	return a8(() => {
		let t = r.get();
		t.length && (e(t), r.reset());
	}, [t]), r;
}
function s8(e) {
	let t = [];
	return {
		get: () => t,
		reset: () => {
			t = [];
		},
		push: (n) => {
			t.push(n), e();
		}
	};
}
var c8 = t(null);
function l8({ children: e }) {
	let t = mb(), n = o8(a((e) => {
		let { nodes: n = [], setNodes: r, hasDefaultNodes: i, onNodesChange: a, nodeLookup: o, fitViewQueued: s, onNodesChangeMiddlewareMap: c } = t.getState(), l = n;
		for (let t of e) l = typeof t == "function" ? t(l) : t;
		let u = Qb({
			items: l,
			lookup: o
		});
		for (let e of c.values()) u = e(u);
		i && r(l), u.length > 0 ? a?.(u) : s && window.requestAnimationFrame(() => {
			let { fitViewQueued: e, nodes: n, setNodes: r } = t.getState();
			e && r(n);
		});
	}, [])), r = o8(a((e) => {
		let { edges: n = [], setEdges: r, hasDefaultEdges: i, onEdgesChange: a, edgeLookup: o } = t.getState(), s = n;
		for (let t of e) s = typeof t == "function" ? t(s) : t;
		i ? r(s) : a && a(Qb({
			items: s,
			lookup: o
		}));
	}, [])), i = l(() => ({
		nodeQueue: n,
		edgeQueue: r
	}), []);
	return G(c8.Provider, {
		value: i,
		children: e
	});
}
function u8() {
	let e = o(c8);
	if (!e) throw Error("useBatchContext must be used within a BatchProvider");
	return e;
}
var d8 = (e) => !!e.panZoom;
function f8() {
	let e = Gb(), t = mb(), n = u8(), r = pb(d8), i = l(() => {
		let e = (e) => t.getState().nodeLookup.get(e), r = (e) => {
			n.nodeQueue.push(e);
		}, i = (e) => {
			n.edgeQueue.push(e);
		}, a = (e) => {
			let { nodeLookup: n, nodeOrigin: r } = t.getState(), i = n8(e) ? e : n.get(e.id), a = i.parentId ? a3(i.position, i.measured, i.parentId, n, r) : i.position;
			return B4({
				...i,
				position: a,
				width: i.measured?.width ?? i.width,
				height: i.measured?.height ?? i.height
			}, i.parentId ? void 0 : r);
		}, o = (e, t, n = { replace: !1 }) => {
			r((r) => r.map((r) => {
				if (r.id === e) {
					let e = typeof t == "function" ? t(r) : t;
					return n.replace && n8(e) ? e : {
						...r,
						...e
					};
				}
				return r;
			}));
		}, s = (e, t, n = { replace: !1 }) => {
			i((r) => r.map((r) => {
				if (r.id === e) {
					let e = typeof t == "function" ? t(r) : t;
					return n.replace && r8(e) ? e : {
						...r,
						...e
					};
				}
				return r;
			}));
		};
		return {
			getNodes: () => t.getState().nodes.map((e) => ({ ...e })),
			getNode: (t) => e(t)?.internals.userNode,
			getInternalNode: e,
			getEdges: () => {
				let { edges: e = [] } = t.getState();
				return e.map((e) => ({ ...e }));
			},
			getEdge: (e) => t.getState().edgeLookup.get(e),
			setNodes: r,
			setEdges: i,
			addNodes: (e) => {
				let t = Array.isArray(e) ? e : [e];
				n.nodeQueue.push((e) => [...e, ...t]);
			},
			addEdges: (e) => {
				let t = Array.isArray(e) ? e : [e];
				n.edgeQueue.push((e) => [...e, ...t]);
			},
			toObject: () => {
				let { nodes: e = [], edges: n = [], transform: r } = t.getState(), [i, a, o] = r;
				return {
					nodes: e.map((e) => ({ ...e })),
					edges: n.map((e) => ({ ...e })),
					viewport: {
						x: i,
						y: a,
						zoom: o
					}
				};
			},
			deleteElements: async ({ nodes: e = [], edges: n = [] }) => {
				let { nodes: r, edges: i, onNodesDelete: a, onEdgesDelete: o, triggerNodeChanges: s, triggerEdgeChanges: c, onDelete: l, onBeforeDelete: u } = t.getState(), { nodes: d, edges: f } = await j4({
					nodesToRemove: e,
					edgesToRemove: n,
					nodes: r,
					edges: i,
					onBeforeDelete: u
				}), p = f.length > 0, m = d.length > 0;
				if (p) {
					let e = f.map($b);
					o?.(f), c(e);
				}
				if (m) {
					let e = d.map($b);
					a?.(d), s(e);
				}
				return (m || p) && l?.({
					nodes: d,
					edges: f
				}), {
					deletedNodes: d,
					deletedEdges: f
				};
			},
			getIntersectingNodes: (e, n = !0, r) => {
				let i = G4(e), o = i ? e : a(e), s = r !== void 0;
				if (!o) return [];
				let { nodeOrigin: c } = t.getState();
				return (r || t.getState().nodes).filter((r) => {
					let a = t.getState().nodeLookup.get(r.id);
					if (a && !i && (r.id === e.id || !a.internals.positionAbsolute)) return !1;
					let l = B4(s ? r : a, c), u = W4(l, o);
					return n && u > 0 || u >= l.width * l.height || u >= o.width * o.height;
				});
			},
			isNodeIntersecting: (e, t, n = !0) => {
				let r = G4(e) ? e : a(e);
				if (!r) return !1;
				let i = W4(r, t);
				return n && i > 0 || i >= t.width * t.height || i >= r.width * r.height;
			},
			updateNode: o,
			updateNodeData: (e, t, n = { replace: !1 }) => {
				o(e, (e) => {
					let r = typeof t == "function" ? t(e) : t;
					return n.replace ? {
						...e,
						data: r
					} : {
						...e,
						data: {
							...e.data,
							...r
						}
					};
				}, n);
			},
			updateEdge: s,
			updateEdgeData: (e, t, n = { replace: !1 }) => {
				s(e, (e) => {
					let r = typeof t == "function" ? t(e) : t;
					return n.replace ? {
						...e,
						data: r
					} : {
						...e,
						data: {
							...e.data,
							...r
						}
					};
				}, n);
			},
			getNodesBounds: (e) => {
				let { nodeLookup: n, nodeOrigin: r } = t.getState();
				return w4(e, {
					nodeLookup: n,
					nodeOrigin: r
				});
			},
			getHandleConnections: ({ type: e, id: n, nodeId: r }) => Array.from(t.getState().connectionLookup.get(`${r}-${e}${n ? `-${n}` : ""}`)?.values() ?? []),
			getNodeConnections: ({ type: e, handleId: n, nodeId: r }) => Array.from(t.getState().connectionLookup.get(`${r}${e ? n ? `-${e}-${n}` : `-${e}` : ""}`)?.values() ?? []),
			fitView: async (e) => {
				let r = t.getState().fitViewResolver ?? s3();
				return t.setState({
					fitViewQueued: !0,
					fitViewOptions: e,
					fitViewResolver: r
				}), n.nodeQueue.push((e) => [...e]), r.promise;
			}
		};
	}, []);
	return l(() => ({
		...i,
		...e,
		viewportInitialized: r
	}), [r]);
}
var p8 = (e) => e.selected, m8 = typeof window < "u" ? window : void 0;
function h8({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
	let n = mb(), { deleteElements: r } = f8(), i = Hb(e, { actInsideInputWithModifier: !1 }), a = Hb(t, { target: m8 });
	s(() => {
		if (i) {
			let { edges: e, nodes: t } = n.getState();
			r({
				nodes: t.filter(p8),
				edges: e.filter(p8)
			}), n.setState({ nodesSelectionActive: !1 });
		}
	}, [i]), s(() => {
		n.setState({ multiSelectionActive: a });
	}, [a]);
}
function g8(e) {
	let t = mb();
	s(() => {
		let n = () => {
			if (!e.current || !(e.current.checkVisibility?.() ?? !0)) return !1;
			let n = d3(e.current);
			(n.height === 0 || n.width === 0) && t.getState().onError?.("004", l4.error004()), t.setState({
				width: n.width || 500,
				height: n.height || 500
			});
		};
		if (e.current) {
			n(), window.addEventListener("resize", n);
			let t = new ResizeObserver(() => n());
			return t.observe(e.current), () => {
				window.removeEventListener("resize", n), t.disconnect();
			};
		}
	}, []);
}
var _8 = {
	position: "absolute",
	width: "100%",
	height: "100%",
	top: 0,
	left: 0
}, v8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	lib: e.lib,
	connectionInProgress: e.connection.inProgress
});
function y8({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: n = !0, panOnScroll: r = !1, panActivationKeyPressed: i, panOnScrollSpeed: o = .5, panOnScrollMode: c = m4.Free, zoomOnDoubleClick: l = !0, panOnDrag: d = !0, defaultViewport: f, translateExtent: p, minZoom: m, maxZoom: h, zoomActivationKeyCode: g, preventScrolling: _ = !0, children: v, noWheelClassName: y, noPanClassName: b, onViewportChange: x, isControlledViewport: S, paneClickDistance: C, selectionOnDrag: w }) {
	let T = mb(), E = u(null), { userSelectionActive: D, lib: O, connectionInProgress: k } = pb(v8, lb), A = Hb(g), j = u();
	g8(E);
	let M = a((e) => {
		x?.({
			x: e[0],
			y: e[1],
			zoom: e[2]
		}), S || T.setState({ transform: e });
	}, [x, S]);
	return s(() => {
		if (E.current) {
			j.current = L6({
				domNode: E.current,
				minZoom: m,
				maxZoom: h,
				translateExtent: p,
				viewport: f,
				onDraggingChange: (e) => T.setState((t) => t.paneDragging === e ? t : { paneDragging: e }),
				onPanZoomStart: (e, t) => {
					let { onViewportChangeStart: n, onMoveStart: r } = T.getState();
					r?.(e, t), n?.(t);
				},
				onPanZoom: (e, t) => {
					let { onViewportChange: n, onMove: r } = T.getState();
					r?.(e, t), n?.(t);
				},
				onPanZoomEnd: (e, t) => {
					let { onViewportChangeEnd: n, onMoveEnd: r } = T.getState();
					r?.(e, t), n?.(t);
				}
			});
			let { x: e, y: t, zoom: n } = j.current.getViewport();
			return T.setState({
				panZoom: j.current,
				transform: [
					e,
					t,
					n
				],
				domNode: E.current.closest(".react-flow")
			}), () => {
				j.current?.destroy();
			};
		}
	}, []), s(() => {
		j.current?.update({
			onPaneContextMenu: e,
			zoomOnScroll: t,
			zoomOnPinch: n,
			panOnScroll: r,
			panActivationKeyPressed: i,
			panOnScrollSpeed: o,
			panOnScrollMode: c,
			zoomOnDoubleClick: l,
			panOnDrag: d,
			zoomActivationKeyPressed: A,
			preventScrolling: _,
			noPanClassName: b,
			userSelectionActive: D,
			noWheelClassName: y,
			lib: O,
			onTransformChange: M,
			connectionInProgress: k,
			selectionOnDrag: w,
			paneClickDistance: C
		});
	}, [
		e,
		t,
		n,
		r,
		i,
		o,
		c,
		l,
		d,
		A,
		_,
		b,
		D,
		y,
		O,
		M,
		k,
		w,
		C
	]), G("div", {
		className: "react-flow__renderer",
		ref: E,
		style: _8,
		children: v
	});
}
var b8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	userSelectionRect: e.userSelectionRect
});
function x8() {
	let { userSelectionActive: e, userSelectionRect: t } = pb(b8, lb);
	return e && t ? G("div", {
		className: "react-flow__selection react-flow__container",
		style: {
			width: t.width,
			height: t.height,
			transform: `translate(${t.x}px, ${t.y}px)`
		}
	}) : null;
}
var S8 = (e, t) => (n) => {
	n.target === t.current && e?.(n);
}, C8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	elementsSelectable: e.elementsSelectable,
	dragging: e.paneDragging,
	panBy: e.panBy,
	autoPanSpeed: e.autoPanSpeed
});
function w8({ isSelecting: e, selectionKeyPressed: t, selectionMode: n = h4.Full, panOnDrag: r, autoPanOnSelection: i, paneClickDistance: a, selectionOnDrag: o, onSelectionStart: c, onSelectionEnd: l, onPaneClick: d, onPaneContextMenu: f, onPaneScroll: p, onPaneMouseEnter: m, onPaneMouseMove: h, onPaneMouseLeave: g, children: _ }) {
	let v = u(0), y = mb(), { userSelectionActive: b, elementsSelectable: x, dragging: S, panBy: C, autoPanSpeed: w } = pb(C8, lb), T = x && (e || b), E = u(null), D = u(), O = u(/* @__PURE__ */ new Set()), k = u(/* @__PURE__ */ new Set()), A = u(!1), j = u(!1), M = u({
		x: 0,
		y: 0
	}), N = u(!1), P = (e) => {
		if (j.current || A.current || y.getState().connection.inProgress) {
			j.current = !1, A.current = !1;
			return;
		}
		let { connectionClickStartHandle: t, connection: n, onClickConnectEnd: r, resetSelectedElements: i } = y.getState();
		if (t) {
			let t = structuredClone(n);
			delete t.inProgress, t.toPosition = t.toHandle ? t.toHandle.position : null, r?.(e.nativeEvent, t), y.setState({ connectionClickStartHandle: null });
		}
		d?.(e), i(), y.setState({ nodesSelectionActive: !1 });
	}, F = (e) => {
		Array.isArray(r) && r?.includes(2) ? e.preventDefault() : f?.(e);
	}, ee = p ? (e) => p(e) : void 0, te = (e) => {
		j.current &&= (e.stopPropagation(), !1);
	}, I = (n) => {
		if (n.pointerType === "touch" && r !== !1 && !t) return;
		let { domNode: i, transform: a } = y.getState();
		if (D.current = i?.getBoundingClientRect(), !D.current) return;
		let s = n.target === E.current;
		if (!s && n.target.closest(".nokey") || !e || !(o && s || t) || n.button !== 0 || !n.isPrimary) return;
		n.target?.setPointerCapture?.(n.pointerId), j.current = !1;
		let { x: c, y: l } = g3(n.nativeEvent, D.current), u = Y4({
			x: c,
			y: l
		}, a);
		y.setState({ userSelectionRect: {
			width: 0,
			height: 0,
			startX: u.x,
			startY: u.y,
			x: c,
			y: l
		} }), s || (n.stopPropagation(), n.preventDefault());
	};
	function ne(e, t) {
		let { userSelectionRect: r } = y.getState();
		if (!r) return;
		let { transform: i, nodeLookup: a, edgeLookup: o, connectionLookup: s, triggerNodeChanges: c, triggerEdgeChanges: l, defaultEdgeOptions: u } = y.getState(), d = {
			x: r.startX,
			y: r.startY
		}, { x: f, y: p } = X4(d, i), m = {
			startX: d.x,
			startY: d.y,
			x: e < f ? e : f,
			y: t < p ? t : p,
			width: Math.abs(e - f),
			height: Math.abs(t - p)
		}, h = O.current, g = k.current;
		O.current = new Set(E4(a, m, i, n === h4.Partial, !0).map((e) => e.id)), k.current = /* @__PURE__ */ new Set();
		let _ = u?.selectable ?? !0;
		for (let e of O.current) {
			let t = s.get(e);
			if (t) for (let { edgeId: e } of t.values()) {
				let t = o.get(e);
				t && (t.selectable ?? _) && k.current.add(e);
			}
		}
		o3(h, O.current) || c(Zb(a, O.current)), o3(g, k.current) || l(Zb(o, k.current)), y.setState({
			userSelectionRect: m,
			userSelectionActive: !0,
			nodesSelectionActive: !1
		});
	}
	function L() {
		if (!i || !D.current) return;
		let [e, t] = I4(M.current, D.current, w);
		C({
			x: e,
			y: t
		}).then((e) => {
			if (!j.current || !e) {
				v.current = requestAnimationFrame(L);
				return;
			}
			let { x: t, y: n } = M.current;
			ne(t, n), v.current = requestAnimationFrame(L);
		});
	}
	let re = () => {
		cancelAnimationFrame(v.current), v.current = 0, N.current = !1;
	};
	s(() => () => re(), []);
	let R = (e) => {
		let { userSelectionRect: n, transform: r, resetSelectedElements: i } = y.getState();
		if (!D.current || !n) return;
		let { x: o, y: s } = g3(e.nativeEvent, D.current);
		M.current = {
			x: o,
			y: s
		};
		let l = X4({
			x: n.startX,
			y: n.startY
		}, r);
		if (!j.current) {
			let n = t ? 0 : a;
			if (Math.hypot(o - l.x, s - l.y) <= n) return;
			i(), c?.(e);
		}
		j.current = !0, N.current ||= (L(), !0), ne(o, s);
	}, ie = (e) => {
		T ? e.button === 0 && (e.target?.releasePointerCapture?.(e.pointerId), !b && e.target === E.current && y.getState().userSelectionRect && P?.(e), y.setState({
			userSelectionActive: !1,
			userSelectionRect: null
		}), j.current && (l?.(e), y.setState({ nodesSelectionActive: O.current.size > 0 })), re()) : e.target === E.current && y.getState().connection.inProgress && (A.current = !0);
	}, ae = (e) => {
		e.target?.releasePointerCapture?.(e.pointerId), re();
	}, z = r === !0 || Array.isArray(r) && r.includes(0);
	return K("div", {
		className: Ag(["react-flow__pane", {
			draggable: z,
			dragging: S,
			selection: e
		}]),
		onClick: T ? void 0 : S8(P, E),
		onContextMenu: S8(F, E),
		onWheel: S8(ee, E),
		onPointerEnter: T ? void 0 : m,
		onPointerMove: T ? R : h,
		onPointerUp: ie,
		onPointerCancel: T ? ae : void 0,
		onPointerDownCapture: T ? I : void 0,
		onClickCapture: T ? te : void 0,
		onPointerLeave: g,
		ref: E,
		style: _8,
		children: [_, G(x8, {})]
	});
}
function T8({ id: e, store: t, unselect: n = !1, nodeRef: r }) {
	let { addSelectedNodes: i, unselectNodesAndEdges: a, multiSelectionActive: o, nodeLookup: s, onError: c } = t.getState(), l = s.get(e);
	l ? (t.setState({ nodesSelectionActive: !1 }), l.selected ? (n || l.selected && o) && (a({
		nodes: [l],
		edges: []
	}), requestAnimationFrame(() => r?.current?.blur())) : i([e])) : c?.("012", l4.error012(e));
}
function E8({ nodeRef: e, disabled: t = !1, noDragClassName: n, handleSelector: r, nodeId: i, isSelectable: a, nodeClickDistance: o }) {
	let c = mb(), [l, f] = d(!1), p = u();
	return s(() => {
		if (!t) return p.current = f6({
			getStoreItems: () => c.getState(),
			onNodeMouseDown: (t) => {
				T8({
					id: t,
					store: c,
					nodeRef: e
				});
			},
			onDragStart: () => {
				f(!0);
			},
			onDragStop: () => {
				f(!1);
			}
		}), () => {
			p.current?.destroy(), p.current = void 0;
		};
	}, [
		t,
		c,
		e
	]), s(() => {
		!t && e.current && p.current && p.current.update({
			noDragClassName: n,
			handleSelector: r,
			domNode: e.current,
			isSelectable: a,
			nodeId: i,
			nodeClickDistance: o
		});
	}, [
		n,
		r,
		t,
		a,
		e,
		i,
		o
	]), l;
}
var D8 = (e) => (t) => t.selected && (t.draggable || e && t.draggable === void 0);
function O8() {
	let e = mb();
	return a((t) => {
		let { nodeExtent: n, snapToGrid: r, snapGrid: i, nodesDraggable: a, onError: o, updateNodePositions: s, nodeLookup: c, nodeOrigin: l } = e.getState(), u = /* @__PURE__ */ new Map(), d = D8(a), f = r ? i[0] : 5, p = r ? i[1] : 5, m = t.direction.x * f * t.factor, h = t.direction.y * p * t.factor;
		for (let [, e] of c) {
			if (!d(e)) continue;
			let t = {
				x: e.internals.positionAbsolute.x + m,
				y: e.internals.positionAbsolute.y + h
			};
			r && (t = J4(t, i));
			let { position: a, positionAbsolute: s } = A4({
				nodeId: e.id,
				nextPosition: t,
				nodeLookup: c,
				nodeExtent: n,
				nodeOrigin: l,
				onError: o
			});
			e.position = a, e.internals.positionAbsolute = s, u.set(e.id, e);
		}
		s(u);
	}, []);
}
var k8 = t(null), A8 = k8.Provider;
k8.Consumer;
var j8 = () => o(k8), M8 = (e) => ({
	connectOnClick: e.connectOnClick,
	noPanClassName: e.noPanClassName,
	rfId: e.rfId
}), N8 = t(null);
function P8({ children: e }) {
	let t = pb(M8, lb);
	return G(N8.Provider, {
		value: t,
		children: e
	});
}
function F8() {
	let e = o(N8);
	if (!e) throw Error("useHandleConfig must be used within a HandleConfigProvider");
	return e;
}
var I8 = {
	connectingFrom: !1,
	connectingTo: !1,
	clickConnecting: !1,
	isPossibleEndHandle: !0,
	connectionInProcess: !1,
	clickConnectionInProcess: !1,
	valid: !1
}, L8 = (e, t, n) => (r) => {
	let { connectionClickStartHandle: i, connectionMode: a, connection: o } = r, { fromHandle: s, toHandle: c, isValid: l } = o;
	if (!s && !i) return I8;
	let u = c?.nodeId === e && c?.id === t && c?.type === n;
	return {
		connectingFrom: s?.nodeId === e && s?.id === t && s?.type === n,
		connectingTo: u,
		clickConnecting: i?.nodeId === e && i?.id === t && i?.type === n,
		isPossibleEndHandle: a === p4.Strict ? s?.type !== n : e !== s?.nodeId || t !== s?.id,
		connectionInProcess: !!s,
		clickConnectionInProcess: !!i,
		valid: u && l
	};
};
function R8({ type: e = "source", position: t = $.Top, isValidConnection: n, isConnectable: r = !0, isConnectableStart: i = !0, isConnectableEnd: a = !0, id: o, onConnect: s, children: c, className: l, onMouseDown: u, onTouchStart: d, ...f }, p) {
	let m = o || null, h = e === "target", g = mb(), _ = j8(), { connectOnClick: v, noPanClassName: y, rfId: b } = F8(), { connectingFrom: x, connectingTo: S, clickConnecting: C, isPossibleEndHandle: w, connectionInProcess: T, clickConnectionInProcess: E, valid: D } = pb(L8(_, m, e), lb);
	_ || g.getState().onError?.("010", l4.error010());
	let O = (e) => {
		let { defaultEdgeOptions: t, onConnect: n, hasDefaultEdges: r } = g.getState(), i = {
			...t,
			...e
		};
		if (r) {
			let { edges: e, setEdges: t, onError: n } = g.getState();
			t(t8(i, e, { onError: n }));
		}
		n?.(i), s?.(i);
	}, k = (e) => {
		if (!_) return;
		let t = h3(e.nativeEvent);
		if (i && (t && e.button === 0 || !t)) {
			let t = g.getState();
			S6.onPointerDown(e.nativeEvent, {
				handleDomNode: e.currentTarget,
				autoPanOnConnect: t.autoPanOnConnect,
				connectionMode: t.connectionMode,
				connectionRadius: t.connectionRadius,
				domNode: t.domNode,
				nodeLookup: t.nodeLookup,
				lib: t.lib,
				isTarget: h,
				handleId: m,
				nodeId: _,
				flowId: t.rfId,
				panBy: t.panBy,
				cancelConnection: t.cancelConnection,
				onConnectStart: t.onConnectStart,
				onConnectEnd: (...e) => g.getState().onConnectEnd?.(...e),
				updateConnection: t.updateConnection,
				onConnect: O,
				isValidConnection: n || ((...e) => g.getState().isValidConnection?.(...e) ?? !0),
				getTransform: () => g.getState().transform,
				getFromHandle: () => g.getState().connection.fromHandle,
				autoPanSpeed: t.autoPanSpeed,
				dragThreshold: t.connectionDragThreshold
			});
		}
		t ? u?.(e) : d?.(e);
	};
	return G("div", {
		"data-handleid": m,
		"data-nodeid": _,
		"data-handlepos": t,
		"data-id": `${b}-${_}-${m}-${e}`,
		className: Ag([
			"react-flow__handle",
			`react-flow__handle-${t}`,
			"nodrag",
			y,
			l,
			{
				source: !h,
				target: h,
				connectable: r,
				connectablestart: i,
				connectableend: a,
				clickconnecting: C,
				connectingfrom: x,
				connectingto: S,
				valid: D,
				connectionindicator: r && (!T || w) && (T || E ? a : i)
			}
		]),
		onMouseDown: k,
		onTouchStart: k,
		onClick: v ? (t) => {
			let { onClickConnectStart: r, onClickConnectEnd: a, connectionClickStartHandle: o, connectionMode: s, isValidConnection: c, lib: l, rfId: u, nodeLookup: d, connection: f } = g.getState();
			if (!_ || !o && !i) return;
			if (!o) {
				r?.(t.nativeEvent, {
					nodeId: _,
					handleId: m,
					handleType: e
				}), g.setState({ connectionClickStartHandle: {
					nodeId: _,
					type: e,
					id: m
				} });
				return;
			}
			let p = f3(t.target), h = n || c, { connection: v, isValid: y } = S6.isValid(t.nativeEvent, {
				handle: {
					nodeId: _,
					id: m,
					type: e
				},
				connectionMode: s,
				fromNodeId: o.nodeId,
				fromHandleId: o.id || null,
				fromType: o.type,
				isValidConnection: h,
				flowId: u,
				doc: p,
				lib: l,
				nodeLookup: d
			});
			y && v && O(v);
			let b = structuredClone(f);
			delete b.inProgress, b.toPosition = b.toHandle ? b.toHandle.position : null, a?.(t, b), g.setState({ connectionClickStartHandle: null });
		} : void 0,
		ref: p,
		...f,
		children: c
	});
}
var z8 = i(i8(R8));
function B8({ data: e, isConnectable: t, sourcePosition: n = $.Bottom }) {
	return K(Ze, { children: [e?.label, G(z8, {
		type: "source",
		position: n,
		isConnectable: t
	})] });
}
function V8({ data: e, isConnectable: t, targetPosition: n = $.Top, sourcePosition: r = $.Bottom }) {
	return K(Ze, { children: [
		G(z8, {
			type: "target",
			position: n,
			isConnectable: t
		}),
		e?.label,
		G(z8, {
			type: "source",
			position: r,
			isConnectable: t
		})
	] });
}
function H8() {
	return null;
}
function U8({ data: e, isConnectable: t, targetPosition: n = $.Top }) {
	return K(Ze, { children: [G(z8, {
		type: "target",
		position: n,
		isConnectable: t
	}), e?.label] });
}
var W8 = {
	ArrowUp: {
		x: 0,
		y: -1
	},
	ArrowDown: {
		x: 0,
		y: 1
	},
	ArrowLeft: {
		x: -1,
		y: 0
	},
	ArrowRight: {
		x: 1,
		y: 0
	}
}, G8 = {
	input: B8,
	default: V8,
	output: U8,
	group: H8
};
function K8(e) {
	return e.internals.handleBounds === void 0 ? {
		width: e.width ?? e.initialWidth ?? e.style?.width,
		height: e.height ?? e.initialHeight ?? e.style?.height
	} : {
		width: e.width ?? e.style?.width,
		height: e.height ?? e.style?.height
	};
}
var q8 = (e) => {
	let { width: t, height: n, x: r, y: i } = T4(e.nodeLookup, { filter: (e) => !!e.selected });
	return {
		width: K4(t) ? t : null,
		height: K4(n) ? n : null,
		userSelectionActive: e.userSelectionActive,
		transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${i}px)`
	};
};
function J8({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: n }) {
	let r = mb(), { width: i, height: a, transformString: o, userSelectionActive: c } = pb(q8, lb), l = O8(), d = u(null);
	s(() => {
		n || d.current?.focus({ preventScroll: !0 });
	}, [n]);
	let f = !c && i !== null && a !== null;
	if (E8({
		nodeRef: d,
		disabled: !f
	}), !f) return null;
	let p = e ? (t) => {
		e(t, r.getState().nodes.filter((e) => e.selected));
	} : void 0;
	return G("div", {
		className: Ag([
			"react-flow__nodesselection",
			"react-flow__container",
			t
		]),
		style: { transform: o },
		children: G("div", {
			ref: d,
			className: "react-flow__nodesselection-rect",
			onContextMenu: p,
			tabIndex: n ? void 0 : -1,
			onKeyDown: n ? void 0 : (e) => {
				Object.prototype.hasOwnProperty.call(W8, e.key) && (e.preventDefault(), l({
					direction: W8[e.key],
					factor: e.shiftKey ? 4 : 1
				}));
			},
			style: {
				width: i,
				height: a
			}
		})
	});
}
var Y8 = typeof window < "u" ? window : void 0, X8 = (e) => ({
	nodesSelectionActive: e.nodesSelectionActive,
	userSelectionActive: e.userSelectionActive
});
function Z8({ children: e, onPaneClick: t, onPaneMouseEnter: n, onPaneMouseMove: r, onPaneMouseLeave: i, onPaneContextMenu: a, onPaneScroll: o, paneClickDistance: s, deleteKeyCode: c, selectionKeyCode: l, selectionOnDrag: u, selectionMode: d, onSelectionStart: f, onSelectionEnd: p, multiSelectionKeyCode: m, panActivationKeyCode: h, zoomActivationKeyCode: g, elementsSelectable: _, zoomOnScroll: v, zoomOnPinch: y, panOnScroll: b, panOnScrollSpeed: x, panOnScrollMode: S, zoomOnDoubleClick: C, panOnDrag: w, autoPanOnSelection: T, defaultViewport: E, translateExtent: D, minZoom: O, maxZoom: k, preventScrolling: A, onSelectionContextMenu: j, noWheelClassName: M, noPanClassName: N, disableKeyboardA11y: P, onViewportChange: F, isControlledViewport: ee }) {
	let { nodesSelectionActive: te, userSelectionActive: I } = pb(X8, lb), ne = Hb(l, { target: Y8 }), L = Hb(h, { target: Y8 }), re = L || w, R = L || b, ie = u && re !== !0, ae = ne || I || ie;
	return h8({
		deleteKeyCode: c,
		multiSelectionKeyCode: m
	}), G(y8, {
		onPaneContextMenu: a,
		elementsSelectable: _,
		zoomOnScroll: v,
		zoomOnPinch: y,
		panOnScroll: R,
		panActivationKeyPressed: L,
		panOnScrollSpeed: x,
		panOnScrollMode: S,
		zoomOnDoubleClick: C,
		panOnDrag: !ne && re,
		defaultViewport: E,
		translateExtent: D,
		minZoom: O,
		maxZoom: k,
		zoomActivationKeyCode: g,
		preventScrolling: A,
		noWheelClassName: M,
		noPanClassName: N,
		onViewportChange: F,
		isControlledViewport: ee,
		paneClickDistance: s,
		selectionOnDrag: ie,
		children: K(w8, {
			onSelectionStart: f,
			onSelectionEnd: p,
			onPaneClick: t,
			onPaneMouseEnter: n,
			onPaneMouseMove: r,
			onPaneMouseLeave: i,
			onPaneContextMenu: a,
			onPaneScroll: o,
			panOnDrag: re,
			autoPanOnSelection: T,
			isSelecting: !!ae,
			selectionMode: d,
			selectionKeyPressed: ne,
			paneClickDistance: s,
			selectionOnDrag: ie,
			children: [e, te && G(J8, {
				onSelectionContextMenu: j,
				noPanClassName: N,
				disableKeyboardA11y: P
			})]
		})
	});
}
Z8.displayName = "FlowRenderer";
var Q8 = i(Z8), $8 = (e) => (t) => e ? E4(t.nodeLookup, {
	x: 0,
	y: 0,
	width: t.width,
	height: t.height
}, t.transform, !0).map((e) => e.id) : Array.from(t.nodeLookup.keys());
function ex(e) {
	return pb(a($8(e), [e]), lb);
}
var tx = (e) => e.updateNodeInternals;
function nx() {
	let e = pb(tx), [t] = d(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((t) => {
		let n = /* @__PURE__ */ new Map();
		t.forEach((e) => {
			let t = e.target.getAttribute("data-id");
			n.set(t, {
				id: t,
				nodeElement: e.target,
				force: !0
			});
		}), e(n);
	}));
	return s(() => () => {
		t?.disconnect();
	}, [t]), t;
}
function rx({ node: e, nodeType: t, hasDimensions: n, resizeObserver: r }) {
	let i = mb(), a = u(null), o = u(null), c = u(e.sourcePosition), l = u(e.targetPosition), d = u(t), f = n && !!e.internals.handleBounds;
	return s(() => {
		!a.current || e.hidden || f && o.current === a.current || (o.current && r?.unobserve(o.current), r?.observe(a.current), o.current = a.current);
	}, [f, e.hidden]), s(() => () => {
		o.current &&= (r?.unobserve(o.current), null);
	}, []), s(() => {
		if (a.current) {
			let n = d.current !== t, r = c.current !== e.sourcePosition, o = l.current !== e.targetPosition;
			(n || r || o) && (d.current = t, c.current = e.sourcePosition, l.current = e.targetPosition, i.getState().updateNodeInternals(/* @__PURE__ */ new Map([[e.id, {
				id: e.id,
				nodeElement: a.current,
				force: !0
			}]])));
		}
	}, [
		e.id,
		t,
		e.sourcePosition,
		e.targetPosition
	]), a;
}
function ix({ id: e, onClick: t, onMouseEnter: n, onMouseMove: r, onMouseLeave: i, onContextMenu: a, onDoubleClick: o, nodesDraggable: s, elementsSelectable: c, nodesConnectable: l, nodesFocusable: u, resizeObserver: d, noDragClassName: f, noPanClassName: p, disableKeyboardA11y: m, rfId: h, nodeTypes: g, nodeClickDistance: _, onError: v }) {
	let { node: y, internals: b, isParent: x } = pb((t) => {
		let n = t.nodeLookup.get(e), r = t.parentLookup.has(e);
		return {
			node: n,
			internals: n.internals,
			isParent: r
		};
	}, lb), S = y.type || "default", C = g?.[S] || G8[S];
	C === void 0 && (v?.("003", l4.error003(S)), S = "default", C = g?.default || G8.default);
	let w = !!(y.draggable || s && y.draggable === void 0), T = !!(y.selectable || c && y.selectable === void 0), E = !!(y.connectable || l && y.connectable === void 0), D = !!(y.focusable || u && y.focusable === void 0), O = mb(), k = i3(y), A = rx({
		node: y,
		nodeType: S,
		hasDimensions: k,
		resizeObserver: d
	}), j = E8({
		nodeRef: A,
		disabled: y.hidden || !w,
		noDragClassName: f,
		handleSelector: y.dragHandle,
		nodeId: e,
		isSelectable: T,
		nodeClickDistance: _
	}), M = O8();
	if (y.hidden) return null;
	let N = r3(y), P = K8(y), F = T || w || t || n || r || i, ee = n ? (e) => n(e, { ...b.userNode }) : void 0, te = r ? (e) => r(e, { ...b.userNode }) : void 0, I = i ? (e) => i(e, { ...b.userNode }) : void 0, ne = a ? (e) => a(e, { ...b.userNode }) : void 0, L = o ? (e) => o(e, { ...b.userNode }) : void 0, re = (n) => {
		let { selectNodesOnDrag: r, nodeDragThreshold: i } = O.getState();
		T && (!r || !w || i > 0) && T8({
			id: e,
			store: O,
			nodeRef: A
		}), t && t(n, { ...b.userNode });
	}, R = (t) => {
		if (!(m3(t.nativeEvent) || m)) {
			if (d4.includes(t.key) && T) {
				let n = t.key === "Escape";
				T8({
					id: e,
					store: O,
					unselect: n,
					nodeRef: A
				});
			} else if (w && y.selected && Object.prototype.hasOwnProperty.call(W8, t.key)) {
				t.preventDefault();
				let { ariaLabelConfig: e } = O.getState();
				O.setState({ ariaLiveMessage: e["node.a11yDescription.ariaLiveMessage"]({
					direction: t.key.replace("Arrow", "").toLowerCase(),
					x: ~~b.positionAbsolute.x,
					y: ~~b.positionAbsolute.y
				}) }), M({
					direction: W8[t.key],
					factor: t.shiftKey ? 4 : 1
				});
			}
		}
	}, ie = () => {
		if (m || !A.current?.matches(":focus-visible")) return;
		let { transform: t, width: n, height: r, autoPanOnNodeFocus: i, setCenter: a } = O.getState();
		i && (E4(/* @__PURE__ */ new Map([[e, y]]), {
			x: 0,
			y: 0,
			width: n,
			height: r
		}, t, !0).length > 0 || a(y.position.x + N.width / 2, y.position.y + N.height / 2, { zoom: t[2] }));
	};
	return G("div", {
		className: Ag([
			"react-flow__node",
			`react-flow__node-${S}`,
			{ [p]: w },
			y.className,
			{
				selected: y.selected,
				selectable: T,
				parent: x,
				draggable: w,
				dragging: j
			}
		]),
		ref: A,
		style: {
			zIndex: b.z,
			transform: `translate(${b.positionAbsolute.x}px,${b.positionAbsolute.y}px)`,
			pointerEvents: F ? "all" : "none",
			visibility: k ? "visible" : "hidden",
			...y.style,
			...P
		},
		"data-id": e,
		"data-testid": `rf__node-${e}`,
		onMouseEnter: ee,
		onMouseMove: te,
		onMouseLeave: I,
		onContextMenu: ne,
		onClick: re,
		onDoubleClick: L,
		onKeyDown: D ? R : void 0,
		tabIndex: D ? 0 : void 0,
		onFocus: D ? ie : void 0,
		role: y.ariaRole ?? (D ? "group" : void 0),
		"aria-roledescription": "node",
		"aria-describedby": m ? void 0 : `${_b}-${h}`,
		"aria-label": y.ariaLabel,
		...y.domAttributes,
		children: G(A8, {
			value: e,
			children: G(C, {
				id: e,
				data: y.data,
				type: S,
				positionAbsoluteX: b.positionAbsolute.x,
				positionAbsoluteY: b.positionAbsolute.y,
				selected: y.selected ?? !1,
				selectable: T,
				draggable: w,
				deletable: y.deletable ?? !0,
				isConnectable: E,
				sourcePosition: y.sourcePosition,
				targetPosition: y.targetPosition,
				dragging: j,
				dragHandle: y.dragHandle,
				zIndex: b.z,
				parentId: y.parentId,
				...N
			})
		})
	});
}
var ax = i(ix), ox = (e) => ({
	nodesConnectable: e.nodesConnectable,
	nodesFocusable: e.nodesFocusable,
	elementsSelectable: e.elementsSelectable,
	onError: e.onError
});
function sx(e) {
	let { nodesConnectable: t, nodesFocusable: n, elementsSelectable: r, onError: i } = pb(ox, lb), a = ex(e.onlyRenderVisibleElements), o = nx();
	return G("div", {
		className: "react-flow__nodes",
		style: _8,
		children: a.map((a) => G(ax, {
			id: a,
			nodeTypes: e.nodeTypes,
			nodeExtent: e.nodeExtent,
			onClick: e.onNodeClick,
			onMouseEnter: e.onNodeMouseEnter,
			onMouseMove: e.onNodeMouseMove,
			onMouseLeave: e.onNodeMouseLeave,
			onContextMenu: e.onNodeContextMenu,
			onDoubleClick: e.onNodeDoubleClick,
			noDragClassName: e.noDragClassName,
			noPanClassName: e.noPanClassName,
			rfId: e.rfId,
			disableKeyboardA11y: e.disableKeyboardA11y,
			resizeObserver: o,
			nodesDraggable: e.nodesDraggable ?? !0,
			nodesConnectable: t,
			nodesFocusable: n,
			elementsSelectable: r,
			nodeClickDistance: e.nodeClickDistance,
			onError: i
		}, a))
	});
}
sx.displayName = "NodeRenderer";
var cx = i(sx);
function lx(e) {
	return pb(a((t) => {
		if (!e) return t.edges.map((e) => e.id);
		let n = [];
		if (t.width && t.height) for (let e of t.edges) {
			let r = t.nodeLookup.get(e.source), i = t.nodeLookup.get(e.target);
			r && i && w3({
				sourceNode: r,
				targetNode: i,
				width: t.width,
				height: t.height,
				transform: t.transform
			}) && n.push(e.id);
		}
		return n;
	}, [e]), lb);
}
var ux = ({ color: e = "none", strokeWidth: t = 1 }) => {
	let n = {
		strokeWidth: t,
		...e && { stroke: e }
	};
	return G("polyline", {
		className: "arrow",
		style: n,
		strokeLinecap: "round",
		fill: "none",
		strokeLinejoin: "round",
		points: "-5,-4 0,0 -5,4"
	});
}, dx = ({ color: e = "none", strokeWidth: t = 1 }) => {
	let n = {
		strokeWidth: t,
		...e && {
			stroke: e,
			fill: e
		}
	};
	return G("polyline", {
		className: "arrowclosed",
		style: n,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		points: "-5,-4 0,0 -5,4 -5,-4"
	});
}, fx = {
	[v4.Arrow]: ux,
	[v4.ArrowClosed]: dx
};
function px(e) {
	let t = mb();
	return l(() => Object.prototype.hasOwnProperty.call(fx, e) ? fx[e] : (t.getState().onError?.("009", l4.error009(e)), null), [e]);
}
var mx = ({ id: e, type: t, color: n, width: r = 12.5, height: i = 12.5, markerUnits: a = "strokeWidth", strokeWidth: o, orient: s = "auto-start-reverse" }) => {
	let c = px(t);
	return c ? G("marker", {
		className: "react-flow__arrowhead",
		id: e,
		markerWidth: `${r}`,
		markerHeight: `${i}`,
		viewBox: "-10 -10 20 20",
		markerUnits: a,
		orient: s,
		refX: "0",
		refY: "0",
		children: G(c, {
			color: n,
			strokeWidth: o
		})
	}) : null;
}, hx = ({ defaultColor: e, rfId: t }) => {
	let n = pb((e) => e.edges), r = pb((e) => e.defaultEdgeOptions), i = l(() => H3(n, {
		id: t,
		defaultColor: e,
		defaultMarkerStart: r?.markerStart,
		defaultMarkerEnd: r?.markerEnd
	}), [
		n,
		r,
		t,
		e
	]);
	return i.length ? G("svg", {
		className: "react-flow__marker",
		"aria-hidden": "true",
		children: G("defs", { children: i.map((e) => G(mx, {
			id: e.id,
			type: e.type,
			color: e.color,
			width: e.width,
			height: e.height,
			markerUnits: e.markerUnits,
			strokeWidth: e.strokeWidth,
			orient: e.orient
		}, e.id)) })
	}) : null;
};
hx.displayName = "MarkerDefinitions";
var gx = i(hx);
function _x({ x: e, y: t, label: n, labelStyle: r, labelShowBg: i = !0, labelBgStyle: a, labelBgPadding: o = [2, 4], labelBgBorderRadius: c = 2, children: l, className: f, ...p }) {
	let [m, h] = d({
		x: 1,
		y: 0,
		width: 0,
		height: 0
	}), g = Ag(["react-flow__edge-textwrapper", f]), _ = u(null);
	return s(() => {
		if (_.current) {
			let e = _.current.getBBox();
			h({
				x: e.x,
				y: e.y,
				width: e.width,
				height: e.height
			});
		}
	}, [n]), n ? K("g", {
		transform: `translate(${e - m.width / 2} ${t - m.height / 2})`,
		className: g,
		visibility: m.width ? "visible" : "hidden",
		...p,
		children: [
			i && G("rect", {
				width: m.width + 2 * o[0],
				x: -o[0],
				y: -o[1],
				height: m.height + 2 * o[1],
				className: "react-flow__edge-textbg",
				style: a,
				rx: c,
				ry: c
			}),
			G("text", {
				className: "react-flow__edge-text",
				y: m.height / 2,
				dy: "0.3em",
				ref: _,
				style: r,
				children: n
			}),
			l
		]
	}) : null;
}
_x.displayName = "EdgeText";
var vx = i(_x);
function yx({ path: e, labelX: t, labelY: n, label: r, labelStyle: i, labelShowBg: a, labelBgStyle: o, labelBgPadding: s, labelBgBorderRadius: c, interactionWidth: l = 20, ...u }) {
	return K(Ze, { children: [
		G("path", {
			...u,
			d: e,
			fill: "none",
			className: Ag(["react-flow__edge-path", u.className])
		}),
		l ? G("path", {
			d: e,
			fill: "none",
			strokeOpacity: 0,
			strokeWidth: l,
			className: "react-flow__edge-interaction"
		}) : null,
		r && K4(t) && K4(n) ? G(vx, {
			x: t,
			y: n,
			label: r,
			labelStyle: i,
			labelShowBg: a,
			labelBgStyle: o,
			labelBgPadding: s,
			labelBgBorderRadius: c
		}) : null
	] });
}
function bx({ pos: e, x1: t, y1: n, x2: r, y2: i }) {
	return e === $.Left || e === $.Right ? [.5 * (t + r), n] : [t, .5 * (n + i)];
}
function xx({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top }) {
	let [o, s] = bx({
		pos: n,
		x1: e,
		y1: t,
		x2: r,
		y2: i
	}), [c, l] = bx({
		pos: a,
		x1: r,
		y1: i,
		x2: e,
		y2: t
	}), [u, d, f, p] = v3({
		sourceX: e,
		sourceY: t,
		targetX: r,
		targetY: i,
		sourceControlX: o,
		sourceControlY: s,
		targetControlX: c,
		targetControlY: l
	});
	return [
		`M${e},${t} C${o},${s} ${c},${l} ${r},${i}`,
		u,
		d,
		f,
		p
	];
}
function Sx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, sourcePosition: o, targetPosition: s, label: c, labelStyle: l, labelShowBg: u, labelBgStyle: d, labelBgPadding: f, labelBgBorderRadius: p, style: m, markerEnd: h, markerStart: g, interactionWidth: _ }) => {
		let [v, y, b] = xx({
			sourceX: n,
			sourceY: r,
			sourcePosition: o,
			targetX: i,
			targetY: a,
			targetPosition: s
		}), x = e.isInternal ? void 0 : t;
		return G(yx, {
			id: x,
			path: v,
			labelX: y,
			labelY: b,
			label: c,
			labelStyle: l,
			labelShowBg: u,
			labelBgStyle: d,
			labelBgPadding: f,
			labelBgBorderRadius: p,
			style: m,
			markerEnd: h,
			markerStart: g,
			interactionWidth: _
		});
	});
}
var Cx = Sx({ isInternal: !1 }), wx = Sx({ isInternal: !0 });
Cx.displayName = "SimpleBezierEdge", wx.displayName = "SimpleBezierEdgeInternal";
function Tx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, label: o, labelStyle: s, labelShowBg: c, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: d, style: f, sourcePosition: p = $.Bottom, targetPosition: m = $.Top, markerEnd: h, markerStart: g, pathOptions: _, interactionWidth: v }) => {
		let [y, b, x] = F3({
			sourceX: n,
			sourceY: r,
			sourcePosition: p,
			targetX: i,
			targetY: a,
			targetPosition: m,
			borderRadius: _?.borderRadius,
			offset: _?.offset,
			stepPosition: _?.stepPosition
		}), S = e.isInternal ? void 0 : t;
		return G(yx, {
			id: S,
			path: y,
			labelX: b,
			labelY: x,
			label: o,
			labelStyle: s,
			labelShowBg: c,
			labelBgStyle: l,
			labelBgPadding: u,
			labelBgBorderRadius: d,
			style: f,
			markerEnd: h,
			markerStart: g,
			interactionWidth: v
		});
	});
}
var Ex = Tx({ isInternal: !1 }), Dx = Tx({ isInternal: !0 });
Ex.displayName = "SmoothStepEdge", Dx.displayName = "SmoothStepEdgeInternal";
function Ox(e) {
	return i(({ id: t, ...n }) => {
		let r = e.isInternal ? void 0 : t;
		return G(Ex, {
			...n,
			id: r,
			pathOptions: l(() => ({
				borderRadius: 0,
				offset: n.pathOptions?.offset
			}), [n.pathOptions?.offset])
		});
	});
}
var kx = Ox({ isInternal: !1 }), Ax = Ox({ isInternal: !0 });
kx.displayName = "StepEdge", Ax.displayName = "StepEdgeInternal";
function jx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, label: o, labelStyle: s, labelShowBg: c, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: d, style: f, markerEnd: p, markerStart: m, interactionWidth: h }) => {
		let [g, _, v] = O3({
			sourceX: n,
			sourceY: r,
			targetX: i,
			targetY: a
		}), y = e.isInternal ? void 0 : t;
		return G(yx, {
			id: y,
			path: g,
			labelX: _,
			labelY: v,
			label: o,
			labelStyle: s,
			labelShowBg: c,
			labelBgStyle: l,
			labelBgPadding: u,
			labelBgBorderRadius: d,
			style: f,
			markerEnd: p,
			markerStart: m,
			interactionWidth: h
		});
	});
}
var Mx = jx({ isInternal: !1 }), Nx = jx({ isInternal: !0 });
Mx.displayName = "StraightEdge", Nx.displayName = "StraightEdgeInternal";
function Px(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, sourcePosition: o = $.Bottom, targetPosition: s = $.Top, label: c, labelStyle: l, labelShowBg: u, labelBgStyle: d, labelBgPadding: f, labelBgBorderRadius: p, style: m, markerEnd: h, markerStart: g, pathOptions: _, interactionWidth: v }) => {
		let [y, b, x] = x3({
			sourceX: n,
			sourceY: r,
			sourcePosition: o,
			targetX: i,
			targetY: a,
			targetPosition: s,
			curvature: _?.curvature
		}), S = e.isInternal ? void 0 : t;
		return G(yx, {
			id: S,
			path: y,
			labelX: b,
			labelY: x,
			label: c,
			labelStyle: l,
			labelShowBg: u,
			labelBgStyle: d,
			labelBgPadding: f,
			labelBgBorderRadius: p,
			style: m,
			markerEnd: h,
			markerStart: g,
			interactionWidth: v
		});
	});
}
var Fx = Px({ isInternal: !1 }), Ix = Px({ isInternal: !0 });
Fx.displayName = "BezierEdge", Ix.displayName = "BezierEdgeInternal";
var Lx = {
	default: Ix,
	straight: Nx,
	step: Ax,
	smoothstep: Dx,
	simplebezier: wx
}, Rx = {
	sourceX: null,
	sourceY: null,
	targetX: null,
	targetY: null,
	sourcePosition: null,
	targetPosition: null,
	zIndex: void 0
}, zx = (e, t, n) => n === $.Left ? e - t : n === $.Right ? e + t : e, Bx = (e, t, n) => n === $.Top ? e - t : n === $.Bottom ? e + t : e, Vx = "react-flow__edgeupdater";
function Hx({ position: e, centerX: t, centerY: n, radius: r = 10, onMouseDown: i, onMouseEnter: a, onMouseOut: o, type: s }) {
	return G("circle", {
		onMouseDown: i,
		onMouseEnter: a,
		onMouseOut: o,
		className: Ag([Vx, `${Vx}-${s}`]),
		cx: zx(t, r, e),
		cy: Bx(n, r, e),
		r,
		stroke: "transparent",
		fill: "transparent"
	});
}
function Ux({ isReconnectable: e, reconnectRadius: t, edge: n, sourceX: r, sourceY: i, targetX: a, targetY: o, sourcePosition: s, targetPosition: c, onReconnect: l, onReconnectStart: u, onReconnectEnd: d, setReconnecting: f, setUpdateHover: p }) {
	let m = mb(), h = (e, t) => {
		if (e.button !== 0) return;
		let { autoPanOnConnect: r, domNode: i, connectionMode: a, connectionRadius: o, lib: s, onConnectStart: c, cancelConnection: p, nodeLookup: h, rfId: g, panBy: _, updateConnection: v } = m.getState(), y = t.type === "target";
		S6.onPointerDown(e.nativeEvent, {
			autoPanOnConnect: r,
			connectionMode: a,
			connectionRadius: o,
			domNode: i,
			handleId: t.id,
			nodeId: t.nodeId,
			nodeLookup: h,
			isTarget: y,
			edgeUpdaterType: t.type,
			lib: s,
			flowId: g,
			cancelConnection: p,
			panBy: _,
			isValidConnection: (...e) => m.getState().isValidConnection?.(...e) ?? !0,
			onConnect: (e) => l?.(n, e),
			onConnectStart: (r, i) => {
				f(!0), u?.(e, n, t.type), c?.(r, i);
			},
			onConnectEnd: (...e) => m.getState().onConnectEnd?.(...e),
			onReconnectEnd: (e, r) => {
				f(!1), d?.(e, n, t.type, r);
			},
			updateConnection: v,
			getTransform: () => m.getState().transform,
			getFromHandle: () => m.getState().connection.fromHandle,
			dragThreshold: m.getState().connectionDragThreshold,
			handleDomNode: e.currentTarget
		});
	}, g = (e) => h(e, {
		nodeId: n.target,
		id: n.targetHandle ?? null,
		type: "target"
	}), _ = (e) => h(e, {
		nodeId: n.source,
		id: n.sourceHandle ?? null,
		type: "source"
	}), v = () => p(!0), y = () => p(!1);
	return K(Ze, { children: [(e === !0 || e === "source") && G(Hx, {
		position: s,
		centerX: r,
		centerY: i,
		radius: t,
		onMouseDown: g,
		onMouseEnter: v,
		onMouseOut: y,
		type: "source"
	}), (e === !0 || e === "target") && G(Hx, {
		position: c,
		centerX: a,
		centerY: o,
		radius: t,
		onMouseDown: _,
		onMouseEnter: v,
		onMouseOut: y,
		type: "target"
	})] });
}
function Wx({ id: e, edgesFocusable: t, edgesReconnectable: n, elementsSelectable: r, onClick: i, onDoubleClick: o, onContextMenu: s, onMouseEnter: c, onMouseMove: f, onMouseLeave: p, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: _, rfId: v, edgeTypes: y, noPanClassName: b, onError: x, disableKeyboardA11y: S }) {
	let C = pb((t) => t.edgeLookup.get(e)), w = pb((e) => e.defaultEdgeOptions);
	C = w ? {
		...w,
		...C
	} : C;
	let T = C.type || "default", E = y?.[T] || Lx[T];
	E === void 0 && (x?.("011", l4.error011(T)), T = "default", E = y?.default || Lx.default);
	let D = !!(C.focusable || t && C.focusable === void 0), O = h !== void 0 && (C.reconnectable || n && C.reconnectable === void 0), k = !!(C.selectable || r && C.selectable === void 0), A = u(null), [j, M] = d(!1), [N, P] = d(!1), F = mb(), { zIndex: ee = C.zIndex, sourceX: te, sourceY: I, targetX: ne, targetY: L, sourcePosition: re, targetPosition: R } = pb(a((t) => {
		let n = t.nodeLookup.get(C.source), r = t.nodeLookup.get(C.target);
		if (!n || !r) return Rx;
		let i = L3({
			id: e,
			sourceNode: n,
			targetNode: r,
			sourceHandle: C.sourceHandle || null,
			targetHandle: C.targetHandle || null,
			connectionMode: t.connectionMode,
			onError: x
		}), a = C3({
			selected: C.selected,
			zIndex: C.zIndex,
			sourceNode: n,
			targetNode: r,
			elevateOnSelect: t.elevateEdgesOnSelect,
			zIndexMode: t.zIndexMode
		});
		return {
			...i || Rx,
			zIndex: a
		};
	}, [
		C.source,
		C.target,
		C.sourceHandle,
		C.targetHandle,
		C.selected,
		C.zIndex,
		x
	]), lb), ie = l(() => C.markerStart ? `url('#${V3(C.markerStart, v)}')` : void 0, [C.markerStart, v]), ae = l(() => C.markerEnd ? `url('#${V3(C.markerEnd, v)}')` : void 0, [C.markerEnd, v]);
	if (C.hidden || te === null || I === null || ne === null || L === null) return null;
	let z = (t) => {
		let { addSelectedEdges: n, unselectNodesAndEdges: r, multiSelectionActive: a } = F.getState();
		k && (F.setState({ nodesSelectionActive: !1 }), C.selected && a ? (r({
			nodes: [],
			edges: [C]
		}), A.current?.blur()) : n([e])), i && i(t, C);
	}, oe = o ? (e) => {
		o(e, { ...C });
	} : void 0, se = s ? (e) => {
		s(e, { ...C });
	} : void 0, ce = c ? (e) => {
		c(e, { ...C });
	} : void 0, le = f ? (e) => {
		f(e, { ...C });
	} : void 0, ue = p ? (e) => {
		p(e, { ...C });
	} : void 0;
	return G("svg", {
		style: { zIndex: ee },
		children: K("g", {
			className: Ag([
				"react-flow__edge",
				`react-flow__edge-${T}`,
				C.className,
				b,
				{
					selected: C.selected,
					animated: C.animated,
					inactive: !k && !i,
					updating: j,
					selectable: k
				}
			]),
			onClick: z,
			onDoubleClick: oe,
			onContextMenu: se,
			onMouseEnter: ce,
			onMouseMove: le,
			onMouseLeave: ue,
			onKeyDown: D ? (t) => {
				if (!S && d4.includes(t.key) && k) {
					let { unselectNodesAndEdges: n, addSelectedEdges: r } = F.getState();
					t.key === "Escape" ? (A.current?.blur(), n({ edges: [C] })) : r([e]);
				}
			} : void 0,
			tabIndex: D ? 0 : void 0,
			role: C.ariaRole ?? (D ? "group" : "img"),
			"aria-roledescription": "edge",
			"data-id": e,
			"data-testid": `rf__edge-${e}`,
			"aria-label": C.ariaLabel === null ? void 0 : C.ariaLabel || `Edge from ${C.source} to ${C.target}`,
			"aria-describedby": D ? `${vb}-${v}` : void 0,
			ref: A,
			...C.domAttributes,
			children: [!N && G(E, {
				id: e,
				source: C.source,
				target: C.target,
				type: C.type,
				selected: C.selected,
				animated: C.animated,
				selectable: k,
				deletable: C.deletable ?? !0,
				label: C.label,
				labelStyle: C.labelStyle,
				labelShowBg: C.labelShowBg,
				labelBgStyle: C.labelBgStyle,
				labelBgPadding: C.labelBgPadding,
				labelBgBorderRadius: C.labelBgBorderRadius,
				sourceX: te,
				sourceY: I,
				targetX: ne,
				targetY: L,
				sourcePosition: re,
				targetPosition: R,
				data: C.data,
				style: C.style,
				sourceHandleId: C.sourceHandle,
				targetHandleId: C.targetHandle,
				markerStart: ie,
				markerEnd: ae,
				pathOptions: "pathOptions" in C ? C.pathOptions : void 0,
				interactionWidth: C.interactionWidth
			}), O && G(Ux, {
				edge: C,
				isReconnectable: O,
				reconnectRadius: m,
				onReconnect: h,
				onReconnectStart: g,
				onReconnectEnd: _,
				sourceX: te,
				sourceY: I,
				targetX: ne,
				targetY: L,
				sourcePosition: re,
				targetPosition: R,
				setUpdateHover: M,
				setReconnecting: P
			})]
		})
	});
}
var Gx = i(Wx), Kx = (e) => ({
	edgesFocusable: e.edgesFocusable,
	edgesReconnectable: e.edgesReconnectable,
	elementsSelectable: e.elementsSelectable,
	connectionMode: e.connectionMode,
	onError: e.onError
});
function qx({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: n, edgeTypes: r, noPanClassName: i, onReconnect: a, onEdgeContextMenu: o, onEdgeMouseEnter: s, onEdgeMouseMove: c, onEdgeMouseLeave: l, onEdgeClick: u, reconnectRadius: d, onEdgeDoubleClick: f, onReconnectStart: p, onReconnectEnd: m, disableKeyboardA11y: h }) {
	let { edgesFocusable: g, edgesReconnectable: _, elementsSelectable: v, onError: y } = pb(Kx, lb), b = lx(t);
	return K("div", {
		className: "react-flow__edges",
		children: [G(gx, {
			defaultColor: e,
			rfId: n
		}), b.map((e) => G(Gx, {
			id: e,
			edgesFocusable: g,
			edgesReconnectable: _,
			elementsSelectable: v,
			noPanClassName: i,
			onReconnect: a,
			onContextMenu: o,
			onMouseEnter: s,
			onMouseMove: c,
			onMouseLeave: l,
			onClick: u,
			reconnectRadius: d,
			onDoubleClick: f,
			onReconnectStart: p,
			onReconnectEnd: m,
			rfId: n,
			onError: y,
			edgeTypes: r,
			disableKeyboardA11y: h
		}, e))]
	});
}
qx.displayName = "EdgeRenderer";
var Jx = i(qx), Yx = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function Xx({ children: e }) {
	let t = mb(), n = u(null), [r] = d(() => t.getState().transform);
	return a8(() => {
		let e = null, r = () => {
			let r = t.getState().transform;
			e && r[0] === e[0] && r[1] === e[1] && r[2] === e[2] || (e = r, n.current && (n.current.style.transform = Yx(r)));
		};
		return r(), t.subscribe(r);
	}, [t]), G("div", {
		ref: n,
		className: "react-flow__viewport xyflow__viewport react-flow__container",
		style: { transform: Yx(r) },
		children: e
	});
}
function Zx(e) {
	let t = f8(), n = u(!1);
	s(() => {
		!n.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), n.current = !0);
	}, [e, t.viewportInitialized]);
}
var Qx = (e) => e.panZoom?.syncViewport;
function $x(e) {
	let t = pb(Qx), n = mb();
	return s(() => {
		e && (t?.(e), n.setState({ transform: [
			e.x,
			e.y,
			e.zoom
		] }));
	}, [e, t]), null;
}
function e5(e) {
	return e.connection.inProgress ? {
		...e.connection,
		to: Y4(e.connection.to, e.transform)
	} : { ...e.connection };
}
function t5(e) {
	return e ? (t) => e(e5(t)) : e5;
}
function n5(e) {
	return pb(t5(e), lb);
}
var r5 = (e) => ({
	nodesConnectable: e.nodesConnectable,
	isValid: e.connection.isValid,
	inProgress: e.connection.inProgress,
	width: e.width,
	height: e.height
});
function i5({ containerStyle: e, style: t, type: n, component: r }) {
	let { nodesConnectable: i, width: a, height: o, isValid: s, inProgress: c } = pb(r5, lb);
	return a && i && c ? G("svg", {
		style: e,
		width: a,
		height: o,
		className: "react-flow__connectionline react-flow__container",
		children: G("g", {
			className: Ag(["react-flow__connection", l3(s)]),
			children: G(a5, {
				style: t,
				type: n,
				CustomComponent: r,
				isValid: s
			})
		})
	}) : null;
}
var a5 = ({ style: e, type: t = _4.Bezier, CustomComponent: n, isValid: r }) => {
	let { inProgress: i, from: a, fromNode: o, fromHandle: s, fromPosition: c, to: l, toNode: u, toHandle: d, toPosition: f, pointer: p } = n5();
	if (!i) return;
	if (n) return G(n, {
		connectionLineType: t,
		connectionLineStyle: e,
		fromNode: o,
		fromHandle: s,
		fromX: a.x,
		fromY: a.y,
		toX: l.x,
		toY: l.y,
		fromPosition: c,
		toPosition: f,
		connectionStatus: l3(r),
		toNode: u,
		toHandle: d,
		pointer: p
	});
	let m = "", h = {
		sourceX: a.x,
		sourceY: a.y,
		sourcePosition: c,
		targetX: l.x,
		targetY: l.y,
		targetPosition: f
	};
	switch (t) {
		case _4.Bezier:
			[m] = x3(h);
			break;
		case _4.SimpleBezier:
			[m] = xx(h);
			break;
		case _4.Step:
			[m] = F3({
				...h,
				borderRadius: 0
			});
			break;
		case _4.SmoothStep:
			[m] = F3(h);
			break;
		default: [m] = O3(h);
	}
	return G("path", {
		d: m,
		fill: "none",
		className: "react-flow__connection-path",
		style: e
	});
};
a5.displayName = "ConnectionLine";
var o5 = {};
function s5(e = o5) {
	u(e), mb(), s(() => {}, [e]);
}
function c5() {
	mb(), u(!1), s(() => {}, []);
}
function l5({ nodeTypes: e, edgeTypes: t, onInit: n, onNodeClick: r, onEdgeClick: i, onNodeDoubleClick: a, onEdgeDoubleClick: o, onNodeMouseEnter: s, onNodeMouseMove: c, onNodeMouseLeave: l, onNodeContextMenu: u, onSelectionContextMenu: d, onSelectionStart: f, onSelectionEnd: p, connectionLineType: m, connectionLineStyle: h, connectionLineComponent: g, connectionLineContainerStyle: _, selectionKeyCode: v, selectionOnDrag: y, selectionMode: b, multiSelectionKeyCode: x, panActivationKeyCode: S, zoomActivationKeyCode: C, deleteKeyCode: w, onlyRenderVisibleElements: T, elementsSelectable: E, defaultViewport: D, translateExtent: O, minZoom: k, maxZoom: A, preventScrolling: j, defaultMarkerColor: M, zoomOnScroll: N, zoomOnPinch: P, panOnScroll: F, panOnScrollSpeed: ee, panOnScrollMode: te, zoomOnDoubleClick: I, panOnDrag: ne, autoPanOnSelection: L, onPaneClick: re, onPaneMouseEnter: R, onPaneMouseMove: ie, onPaneMouseLeave: ae, onPaneScroll: z, onPaneContextMenu: oe, paneClickDistance: se, nodeClickDistance: ce, onEdgeContextMenu: le, onEdgeMouseEnter: ue, onEdgeMouseMove: de, onEdgeMouseLeave: fe, reconnectRadius: pe, onReconnect: me, onReconnectStart: he, onReconnectEnd: B, noDragClassName: ge, noWheelClassName: _e, noPanClassName: ve, disableKeyboardA11y: ye, nodeExtent: V, rfId: be, viewport: xe, onViewportChange: Se, nodesDraggable: Ce }) {
	return s5(e), s5(t), c5(), Zx(n), $x(xe), G(Q8, {
		onPaneClick: re,
		onPaneMouseEnter: R,
		onPaneMouseMove: ie,
		onPaneMouseLeave: ae,
		onPaneContextMenu: oe,
		onPaneScroll: z,
		paneClickDistance: se,
		deleteKeyCode: w,
		selectionKeyCode: v,
		selectionOnDrag: y,
		selectionMode: b,
		onSelectionStart: f,
		onSelectionEnd: p,
		multiSelectionKeyCode: x,
		panActivationKeyCode: S,
		zoomActivationKeyCode: C,
		elementsSelectable: E,
		zoomOnScroll: N,
		zoomOnPinch: P,
		zoomOnDoubleClick: I,
		panOnScroll: F,
		panOnScrollSpeed: ee,
		panOnScrollMode: te,
		panOnDrag: ne,
		autoPanOnSelection: L,
		defaultViewport: D,
		translateExtent: O,
		minZoom: k,
		maxZoom: A,
		onSelectionContextMenu: d,
		preventScrolling: j,
		noDragClassName: ge,
		noWheelClassName: _e,
		noPanClassName: ve,
		disableKeyboardA11y: ye,
		onViewportChange: Se,
		isControlledViewport: !!xe,
		children: K(Xx, { children: [
			G(Jx, {
				edgeTypes: t,
				onEdgeClick: i,
				onEdgeDoubleClick: o,
				onReconnect: me,
				onReconnectStart: he,
				onReconnectEnd: B,
				onlyRenderVisibleElements: T,
				onEdgeContextMenu: le,
				onEdgeMouseEnter: ue,
				onEdgeMouseMove: de,
				onEdgeMouseLeave: fe,
				reconnectRadius: pe,
				defaultMarkerColor: M,
				noPanClassName: ve,
				disableKeyboardA11y: ye,
				rfId: be
			}),
			G(i5, {
				style: h,
				type: m,
				component: g,
				containerStyle: _
			}),
			G("div", { className: "react-flow__edgelabel-renderer" }),
			G(cx, {
				nodeTypes: e,
				onNodeClick: r,
				onNodeDoubleClick: a,
				onNodeMouseEnter: s,
				onNodeMouseMove: c,
				onNodeMouseLeave: l,
				onNodeContextMenu: u,
				nodeClickDistance: ce,
				onlyRenderVisibleElements: T,
				noPanClassName: ve,
				noDragClassName: ge,
				disableKeyboardA11y: ye,
				nodeExtent: V,
				rfId: be,
				nodesDraggable: Ce
			}),
			G("div", { className: "react-flow__viewport-portal" })
		] })
	});
}
l5.displayName = "GraphView";
var u5 = i(l5), d5 = q4("React Flow", "https://reactflow.dev/"), f5 = ({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, width: i, height: a, fitView: o, fitViewOptions: s, minZoom: c = .5, maxZoom: l = 2, nodeOrigin: u, nodeExtent: d, zIndexMode: f = "basic" } = {}) => {
	let p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = r ?? t ?? [], v = n ?? e ?? [], y = u ?? [0, 0], b = d ?? u4;
	o6(h, g, _);
	let { nodesInitialized: x } = Z3(v, p, m, {
		nodeOrigin: y,
		nodeExtent: b,
		zIndexMode: f
	}), S = [
		0,
		0,
		1
	];
	if (o && i && a) {
		let { x: e, y: t, zoom: n } = e3(T4(p, { filter: (e) => !(!e.width && !e.initialWidth || !e.height && !e.initialHeight) }), i, a, c, l, s?.padding ?? .1);
		S = [
			e,
			t,
			n
		];
	}
	return {
		rfId: "1",
		width: i ?? 0,
		height: a ?? 0,
		transform: S,
		nodes: v,
		nodesInitialized: x,
		nodeLookup: p,
		parentLookup: m,
		edges: _,
		edgeLookup: g,
		connectionLookup: h,
		onNodesChange: null,
		onEdgesChange: null,
		hasDefaultNodes: n !== void 0,
		hasDefaultEdges: r !== void 0,
		panZoom: null,
		minZoom: c,
		maxZoom: l,
		translateExtent: u4,
		nodeExtent: b,
		nodesSelectionActive: !1,
		userSelectionActive: !1,
		userSelectionRect: null,
		connectionMode: p4.Strict,
		domNode: null,
		paneDragging: !1,
		noPanClassName: "nopan",
		nodeOrigin: y,
		nodeDragThreshold: 1,
		connectionDragThreshold: 1,
		snapGrid: [15, 15],
		snapToGrid: !1,
		nodesDraggable: !0,
		nodesConnectable: !0,
		nodesFocusable: !0,
		edgesFocusable: !0,
		edgesReconnectable: !0,
		elementsSelectable: !0,
		elevateNodesOnSelect: !0,
		elevateEdgesOnSelect: !0,
		selectNodesOnDrag: !0,
		multiSelectionActive: !1,
		fitViewQueued: o ?? !1,
		fitViewOptions: s,
		fitViewResolver: null,
		connection: { ...g4 },
		connectionClickStartHandle: null,
		connectOnClick: !0,
		ariaLiveMessage: "",
		autoPanOnConnect: !0,
		autoPanOnNodeDrag: !0,
		autoPanOnNodeFocus: !0,
		autoPanSpeed: 15,
		connectionRadius: 20,
		onError: d5,
		isValidConnection: void 0,
		onSelectionChangeHandlers: [],
		lib: "react",
		debug: !1,
		ariaLabelConfig: f4,
		zIndexMode: f,
		defaultEdgeOptions: void 0,
		onNodesChangeMiddlewareMap: /* @__PURE__ */ new Map(),
		onEdgesChangeMiddlewareMap: /* @__PURE__ */ new Map(),
		onNodesDelete: void 0,
		onEdgesDelete: void 0,
		onDelete: void 0,
		onBeforeDelete: void 0,
		onViewportChangeStart: void 0,
		onViewportChange: void 0,
		onViewportChangeEnd: void 0,
		onNodeDragStart: void 0,
		onNodeDrag: void 0,
		onNodeDragStop: void 0,
		onSelectionDragStart: void 0,
		onSelectionDrag: void 0,
		onSelectionDragStop: void 0,
		onMoveStart: void 0,
		onMove: void 0,
		onMoveEnd: void 0,
		onConnect: void 0,
		onConnectStart: void 0,
		onConnectEnd: void 0,
		onClickConnectStart: void 0,
		onClickConnectEnd: void 0
	};
}, p5 = ({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, width: i, height: a, fitView: o, fitViewOptions: s, minZoom: c, maxZoom: l, nodeOrigin: u, nodeExtent: d, zIndexMode: f }) => cb((p, m) => {
	async function h() {
		let { nodeLookup: e, panZoom: t, fitViewOptions: n, fitViewResolver: r, width: i, height: a, minZoom: o, maxZoom: s } = m();
		t && (await k4({
			nodes: e,
			width: i,
			height: a,
			panZoom: t,
			minZoom: o,
			maxZoom: s
		}, n), r?.resolve(!0), p({ fitViewResolver: null }));
	}
	return {
		...f5({
			nodes: e,
			edges: t,
			width: i,
			height: a,
			fitView: o,
			fitViewOptions: s,
			minZoom: c,
			maxZoom: l,
			nodeOrigin: u,
			nodeExtent: d,
			defaultNodes: n,
			defaultEdges: r,
			zIndexMode: f
		}),
		setNodes: (e) => {
			let { nodeLookup: t, parentLookup: n, nodeOrigin: r, nodeExtent: i, elevateNodesOnSelect: a, fitViewQueued: o, zIndexMode: s, nodesSelectionActive: c } = m(), { nodesInitialized: l, hasSelectedNodes: u } = Z3(e, t, n, {
				nodeOrigin: r,
				nodeExtent: i,
				elevateNodesOnSelect: a,
				checkEquality: !0,
				zIndexMode: s
			}), d = c && u;
			o && l ? (h(), p({
				nodes: e,
				nodesInitialized: l,
				fitViewQueued: !1,
				fitViewOptions: void 0,
				nodesSelectionActive: d
			})) : p({
				nodes: e,
				nodesInitialized: l,
				nodesSelectionActive: d
			});
		},
		setEdges: (e) => {
			let { connectionLookup: t, edgeLookup: n } = m();
			o6(t, n, e), p({ edges: e });
		},
		setDefaultNodesAndEdges: (e, t) => {
			if (e) {
				let { setNodes: t } = m();
				t(e), p({ hasDefaultNodes: !0 });
			}
			if (t) {
				let { setEdges: e } = m();
				e(t), p({ hasDefaultEdges: !0 });
			}
		},
		updateNodeInternals: (e) => {
			let { triggerNodeChanges: t, nodeLookup: n, parentLookup: r, domNode: i, nodeOrigin: a, nodeExtent: o, debug: s, fitViewQueued: c, zIndexMode: l } = m(), { changes: u, updatedInternals: d } = r6(e, n, r, i, a, o, l);
			d && (J3(n, r, {
				nodeOrigin: a,
				nodeExtent: o,
				zIndexMode: l
			}), c ? (h(), p({
				fitViewQueued: !1,
				fitViewOptions: void 0
			})) : p({}), u?.length > 0 && (s && console.log("React Flow: trigger node changes", u), t?.(u)));
		},
		updateNodePositions: (e, t = !1) => {
			let n = [], r = [], { nodeLookup: i, triggerNodeChanges: a, connection: o, updateConnection: s, onNodesChangeMiddlewareMap: c } = m();
			for (let [a, c] of e) {
				let e = i.get(a), l = !!(e?.expandParent && e?.parentId && c?.position), u = {
					id: a,
					type: "position",
					position: l ? {
						x: Math.max(0, c.position.x),
						y: Math.max(0, c.position.y)
					} : c.position,
					dragging: t
				};
				if (e && o.inProgress && o.fromNode.id === e.id) {
					let t = z3(e, o.fromHandle, $.Left, !0);
					s({
						...o,
						from: t
					});
				}
				l && e.parentId && n.push({
					id: a,
					parentId: e.parentId,
					rect: {
						...c.internals.positionAbsolute,
						width: c.measured.width ?? 0,
						height: c.measured.height ?? 0
					}
				}), r.push(u);
			}
			if (n.length > 0) {
				let { parentLookup: e, nodeOrigin: t } = m(), a = n6(n, i, e, t);
				r.push(...a);
			}
			for (let e of c.values()) r = e(r);
			a(r);
		},
		triggerNodeChanges: (e) => {
			let { onNodesChange: t, setNodes: n, nodes: r, hasDefaultNodes: i, debug: a } = m();
			e?.length && (i && n(Jb(e, r)), a && console.log("React Flow: trigger node changes", e), t?.(e));
		},
		triggerEdgeChanges: (e) => {
			let { onEdgesChange: t, setEdges: n, edges: r, hasDefaultEdges: i, debug: a } = m();
			e?.length && (i && n(Yb(e, r)), a && console.log("React Flow: trigger edge changes", e), t?.(e));
		},
		addSelectedNodes: (e) => {
			let { multiSelectionActive: t, edgeLookup: n, nodeLookup: r, triggerNodeChanges: i, triggerEdgeChanges: a } = m();
			t ? i(e.map((e) => Xb(e, !0))) : (i(Zb(r, /* @__PURE__ */ new Set([...e]))), a(Zb(n)));
		},
		addSelectedEdges: (e) => {
			let { multiSelectionActive: t, edgeLookup: n, nodeLookup: r, triggerNodeChanges: i, triggerEdgeChanges: a } = m();
			t ? a(e.map((e) => Xb(e, !0))) : (a(Zb(n, /* @__PURE__ */ new Set([...e]))), i(Zb(r, /* @__PURE__ */ new Set())));
		},
		unselectNodesAndEdges: ({ nodes: e, edges: t } = {}) => {
			let { edges: n, nodes: r, nodeLookup: i, triggerNodeChanges: a, triggerEdgeChanges: o } = m(), s = e || r, c = t || n, l = [];
			for (let e of s) e.selected && l.push(Xb(e.id, !1));
			let u = [];
			for (let e of c) e.selected && u.push(Xb(e.id, !1));
			a(l), o(u);
		},
		setMinZoom: (e) => {
			let { panZoom: t, maxZoom: n } = m();
			t?.setScaleExtent([e, n]), p({ minZoom: e });
		},
		setMaxZoom: (e) => {
			let { panZoom: t, minZoom: n } = m();
			t?.setScaleExtent([n, e]), p({ maxZoom: e });
		},
		setTranslateExtent: (e) => {
			m().panZoom?.setTranslateExtent(e), p({ translateExtent: e });
		},
		resetSelectedElements: () => {
			let { edges: e, nodes: t, triggerNodeChanges: n, triggerEdgeChanges: r, elementsSelectable: i } = m();
			if (!i) return;
			let a = t.reduce((e, t) => t.selected ? [...e, Xb(t.id, !1)] : e, []), o = e.reduce((e, t) => t.selected ? [...e, Xb(t.id, !1)] : e, []);
			n(a), r(o);
		},
		setNodeExtent: (e) => {
			let { nodes: t, nodeLookup: n, parentLookup: r, nodeOrigin: i, elevateNodesOnSelect: a, nodeExtent: o, zIndexMode: s } = m();
			(e[0][0] !== o[0][0] || e[0][1] !== o[0][1] || e[1][0] !== o[1][0] || e[1][1] !== o[1][1]) && (Z3(t, n, r, {
				nodeOrigin: i,
				nodeExtent: e,
				elevateNodesOnSelect: a,
				checkEquality: !1,
				zIndexMode: s
			}), p({ nodeExtent: e }));
		},
		panBy: (e) => {
			let { transform: t, width: n, height: r, panZoom: i, translateExtent: a } = m();
			return i6({
				delta: e,
				panZoom: i,
				transform: t,
				translateExtent: a,
				width: n,
				height: r
			});
		},
		setCenter: async (e, t, n) => {
			let { width: r, height: i, maxZoom: a, panZoom: o } = m();
			if (!o) return !1;
			let s = n?.zoom === void 0 ? a : n.zoom;
			return await o.setViewport({
				x: r / 2 - e * s,
				y: i / 2 - t * s,
				zoom: s
			}, {
				duration: n?.duration,
				ease: n?.ease,
				interpolate: n?.interpolate
			}), !0;
		},
		cancelConnection: () => {
			p({ connection: { ...g4 } });
		},
		updateConnection: (e) => {
			p({ connection: e });
		},
		reset: () => p({ ...f5() })
	};
}, Object.is);
function m5({ initialNodes: e, initialEdges: t, defaultNodes: n, defaultEdges: r, initialWidth: i, initialHeight: a, initialMinZoom: o, initialMaxZoom: s, initialFitViewOptions: c, fitView: l, nodeOrigin: u, nodeExtent: f, zIndexMode: p, children: m }) {
	let [h] = d(() => p5({
		nodes: e,
		edges: t,
		defaultNodes: n,
		defaultEdges: r,
		width: i,
		height: a,
		fitView: l,
		minZoom: o,
		maxZoom: s,
		fitViewOptions: c,
		nodeOrigin: u,
		nodeExtent: f,
		zIndexMode: p
	}));
	return G(db, {
		value: h,
		children: G(l8, { children: G(P8, { children: m }) })
	});
}
function h5({ children: e, nodes: t, edges: n, defaultNodes: r, defaultEdges: i, width: a, height: s, fitView: c, fitViewOptions: l, minZoom: u, maxZoom: d, nodeOrigin: f, nodeExtent: p, zIndexMode: m }) {
	return o(ub) ? G(Ze, { children: e }) : G(m5, {
		initialNodes: t,
		initialEdges: n,
		defaultNodes: r,
		defaultEdges: i,
		initialWidth: a,
		initialHeight: s,
		fitView: c,
		initialFitViewOptions: l,
		initialMinZoom: u,
		initialMaxZoom: d,
		nodeOrigin: f,
		nodeExtent: p,
		zIndexMode: m,
		children: e
	});
}
var g5 = {
	width: "100%",
	height: "100%",
	overflow: "hidden",
	position: "relative",
	zIndex: 0
};
function _5({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, className: i, nodeTypes: o, edgeTypes: s, onNodeClick: c, onEdgeClick: l, onInit: u, onMove: d, onMoveStart: f, onMoveEnd: p, onConnect: m, onConnectStart: h, onConnectEnd: g, onClickConnectStart: _, onClickConnectEnd: v, onNodeMouseEnter: y, onNodeMouseMove: b, onNodeMouseLeave: x, onNodeContextMenu: S, onNodeDoubleClick: C, onNodeDragStart: w, onNodeDrag: T, onNodeDragStop: E, onNodesDelete: D, onEdgesDelete: O, onDelete: k, onSelectionChange: A, onSelectionDragStart: j, onSelectionDrag: M, onSelectionDragStop: N, onSelectionContextMenu: P, onSelectionStart: F, onSelectionEnd: ee, onBeforeDelete: te, connectionMode: I, connectionLineType: ne = _4.Bezier, connectionLineStyle: L, connectionLineComponent: re, connectionLineContainerStyle: R, deleteKeyCode: ie = "Backspace", selectionKeyCode: ae = "Shift", selectionOnDrag: z = !1, selectionMode: oe = h4.Full, panActivationKeyCode: se = "Space", multiSelectionKeyCode: ce = t3() ? "Meta" : "Control", zoomActivationKeyCode: le = t3() ? "Meta" : "Control", snapToGrid: ue, snapGrid: de, onlyRenderVisibleElements: fe = !1, selectNodesOnDrag: pe, nodesDraggable: me, autoPanOnNodeFocus: he, nodesConnectable: B, nodesFocusable: ge, nodeOrigin: _e = Nb, edgesFocusable: ve, edgesReconnectable: ye, elementsSelectable: V = !0, defaultViewport: be = Pb, minZoom: xe = .5, maxZoom: Se = 2, translateExtent: Ce = u4, preventScrolling: we = !0, nodeExtent: Te, defaultMarkerColor: Ee = "#b1b1b7", zoomOnScroll: De = !0, zoomOnPinch: Oe = !0, panOnScroll: H = !1, panOnScrollSpeed: ke = .5, panOnScrollMode: Ae = m4.Free, zoomOnDoubleClick: je = !0, panOnDrag: Me = !0, onPaneClick: Ne, onPaneMouseEnter: Pe, onPaneMouseMove: Fe, onPaneMouseLeave: U, onPaneScroll: W, onPaneContextMenu: Ie, paneClickDistance: Le = 1, nodeClickDistance: Re = 0, children: ze, onReconnect: Be, onReconnectStart: Ve, onReconnectEnd: He, onEdgeContextMenu: Ue, onEdgeDoubleClick: We, onEdgeMouseEnter: Ge, onEdgeMouseMove: Ke, onEdgeMouseLeave: qe, reconnectRadius: Je = 10, onNodesChange: Ye, onEdgesChange: Xe, noDragClassName: Ze = "nodrag", noWheelClassName: Qe = "nowheel", noPanClassName: $e = "nopan", fitView: et, fitViewOptions: tt, connectOnClick: nt, attributionPosition: rt, proOptions: it, defaultEdgeOptions: at, elevateNodesOnSelect: ot = !0, elevateEdgesOnSelect: st = !1, disableKeyboardA11y: ct = !1, autoPanOnConnect: lt, autoPanOnNodeDrag: ut, autoPanOnSelection: dt = !0, autoPanSpeed: ft, connectionRadius: pt, isValidConnection: mt, onError: ht, style: gt, id: _t, nodeDragThreshold: vt, connectionDragThreshold: yt, viewport: bt, onViewportChange: xt, width: St, height: Ct, colorMode: wt = "light", debug: Tt, onScroll: Et, ariaLabelConfig: Dt, zIndexMode: Ot = "basic", ...kt }, At) {
	let jt = _t || "1", Mt = Bb(wt), Nt = a((e) => {
		e.currentTarget.scrollTo({
			top: 0,
			left: 0,
			behavior: "instant"
		}), Et?.(e);
	}, [Et]);
	return G("div", {
		"data-testid": "rf__wrapper",
		...kt,
		onScroll: Nt,
		style: {
			...gt,
			...g5
		},
		ref: At,
		className: Ag([
			"react-flow",
			i,
			Mt
		]),
		id: _t,
		role: "application",
		children: K(h5, {
			nodes: e,
			edges: t,
			width: St,
			height: Ct,
			fitView: et,
			fitViewOptions: tt,
			minZoom: xe,
			maxZoom: Se,
			nodeOrigin: _e,
			nodeExtent: Te,
			zIndexMode: Ot,
			children: [
				G(Rb, {
					nodes: e,
					edges: t,
					defaultNodes: n,
					defaultEdges: r,
					onConnect: m,
					onConnectStart: h,
					onConnectEnd: g,
					onClickConnectStart: _,
					onClickConnectEnd: v,
					nodesDraggable: me,
					autoPanOnNodeFocus: he,
					nodesConnectable: B,
					nodesFocusable: ge,
					edgesFocusable: ve,
					edgesReconnectable: ye,
					elementsSelectable: V,
					elevateNodesOnSelect: ot,
					elevateEdgesOnSelect: st,
					minZoom: xe,
					maxZoom: Se,
					nodeExtent: Te,
					onNodesChange: Ye,
					onEdgesChange: Xe,
					snapToGrid: ue,
					snapGrid: de,
					connectionMode: I,
					translateExtent: Ce,
					connectOnClick: nt,
					defaultEdgeOptions: at,
					fitView: et,
					fitViewOptions: tt,
					onNodesDelete: D,
					onEdgesDelete: O,
					onDelete: k,
					onNodeDragStart: w,
					onNodeDrag: T,
					onNodeDragStop: E,
					onSelectionDrag: M,
					onSelectionDragStart: j,
					onSelectionDragStop: N,
					onMove: d,
					onMoveStart: f,
					onMoveEnd: p,
					noPanClassName: $e,
					nodeOrigin: _e,
					rfId: jt,
					autoPanOnConnect: lt,
					autoPanOnNodeDrag: ut,
					autoPanSpeed: ft,
					onError: ht,
					connectionRadius: pt,
					isValidConnection: mt,
					selectNodesOnDrag: pe,
					nodeDragThreshold: vt,
					connectionDragThreshold: yt,
					onBeforeDelete: te,
					debug: Tt,
					ariaLabelConfig: Dt,
					zIndexMode: Ot
				}),
				G(u5, {
					onInit: u,
					onNodeClick: c,
					onEdgeClick: l,
					onNodeMouseEnter: y,
					onNodeMouseMove: b,
					onNodeMouseLeave: x,
					onNodeContextMenu: S,
					onNodeDoubleClick: C,
					nodeTypes: o,
					edgeTypes: s,
					connectionLineType: ne,
					connectionLineStyle: L,
					connectionLineComponent: re,
					connectionLineContainerStyle: R,
					selectionKeyCode: ae,
					selectionOnDrag: z,
					selectionMode: oe,
					deleteKeyCode: ie,
					multiSelectionKeyCode: ce,
					panActivationKeyCode: se,
					zoomActivationKeyCode: le,
					onlyRenderVisibleElements: fe,
					defaultViewport: be,
					translateExtent: Ce,
					minZoom: xe,
					maxZoom: Se,
					preventScrolling: we,
					zoomOnScroll: De,
					zoomOnPinch: Oe,
					zoomOnDoubleClick: je,
					panOnScroll: H,
					panOnScrollSpeed: ke,
					panOnScrollMode: Ae,
					panOnDrag: Me,
					autoPanOnSelection: dt,
					onPaneClick: Ne,
					onPaneMouseEnter: Pe,
					onPaneMouseMove: Fe,
					onPaneMouseLeave: U,
					onPaneScroll: W,
					onPaneContextMenu: Ie,
					paneClickDistance: Le,
					nodeClickDistance: Re,
					onSelectionContextMenu: P,
					onSelectionStart: F,
					onSelectionEnd: ee,
					onReconnect: Be,
					onReconnectStart: Ve,
					onReconnectEnd: He,
					onEdgeContextMenu: Ue,
					onEdgeDoubleClick: We,
					onEdgeMouseEnter: Ge,
					onEdgeMouseMove: Ke,
					onEdgeMouseLeave: qe,
					reconnectRadius: Je,
					defaultMarkerColor: Ee,
					noDragClassName: Ze,
					noWheelClassName: Qe,
					noPanClassName: $e,
					rfId: jt,
					disableKeyboardA11y: ct,
					nodeExtent: Te,
					viewport: bt,
					onViewportChange: xt,
					nodesDraggable: me
				}),
				G(Mb, { onSelectionChange: A }),
				ze,
				G(Eb, {
					proOptions: it,
					position: rt
				}),
				G(Cb, {
					rfId: jt,
					disableKeyboardA11y: ct
				})
			]
		})
	});
}
var v5 = i8(_5);
l4.error014();
function y5({ dimensions: e, lineWidth: t, variant: n, className: r }) {
	return G("path", {
		strokeWidth: t,
		d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`,
		className: Ag([
			"react-flow__background-pattern",
			n,
			r
		])
	});
}
function b5({ radius: e, className: t }) {
	return G("circle", {
		cx: e,
		cy: e,
		r: e,
		className: Ag([
			"react-flow__background-pattern",
			"dots",
			t
		])
	});
}
var x5;
(function(e) {
	e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(x5 ||= {});
var S5 = {
	[x5.Dots]: 1,
	[x5.Lines]: 1,
	[x5.Cross]: 6
}, C5 = (e) => ({
	transform: e.transform,
	patternId: `pattern-${e.rfId}`
});
function w5({ id: e, variant: t = x5.Dots, gap: n = 20, size: r, lineWidth: i = 1, offset: a = 0, color: o, bgColor: s, style: c, className: l, patternClassName: d }) {
	let f = u(null), { transform: p, patternId: m } = pb(C5, lb), h = r || S5[t], g = t === x5.Dots, _ = t === x5.Cross, v = Array.isArray(n) ? n : [n, n], y = [v[0] * p[2] || 1, v[1] * p[2] || 1], b = h * p[2], x = Array.isArray(a) ? a : [a, a], S = _ ? [b, b] : y, C = [x[0] * p[2] + S[0] / 2, x[1] * p[2] + S[1] / 2], w = `${m}${e || ""}`;
	return K("svg", {
		className: Ag(["react-flow__background", l]),
		style: {
			...c,
			..._8,
			"--xy-background-color-props": s,
			"--xy-background-pattern-color-props": o
		},
		ref: f,
		"data-testid": "rf__background",
		children: [G("pattern", {
			id: w,
			x: p[0] % y[0],
			y: p[1] % y[1],
			width: y[0],
			height: y[1],
			patternUnits: "userSpaceOnUse",
			patternTransform: `translate(-${C[0]},-${C[1]})`,
			children: g ? G(b5, {
				radius: b / 2,
				className: d
			}) : G(y5, {
				dimensions: S,
				lineWidth: i,
				variant: t,
				className: d
			})
		}), G("rect", {
			x: "0",
			y: "0",
			width: "100%",
			height: "100%",
			fill: `url(#${w})`
		})]
	});
}
w5.displayName = "Background";
var T5 = i(w5);
function E5() {
	return G("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		children: G("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" })
	});
}
function D5() {
	return G("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 5",
		children: G("path", { d: "M0 0h32v4.2H0z" })
	});
}
function O5() {
	return G("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 30",
		children: G("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" })
	});
}
function k5() {
	return G("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 25 32",
		children: G("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" })
	});
}
function A5() {
	return G("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 25 32",
		children: G("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" })
	});
}
function j5({ children: e, className: t, ...n }) {
	return G("button", {
		type: "button",
		className: Ag(["react-flow__controls-button", t]),
		...n,
		children: e
	});
}
var M5 = (e) => ({
	isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
	minZoomReached: e.transform[2] <= e.minZoom,
	maxZoomReached: e.transform[2] >= e.maxZoom,
	ariaLabelConfig: e.ariaLabelConfig
});
function N5({ style: e, showZoom: t = !0, showFitView: n = !0, showInteractive: r = !0, fitViewOptions: i, onZoomIn: a, onZoomOut: o, onFitView: s, onInteractiveChange: c, className: l, children: u, position: d = "bottom-left", orientation: f = "vertical", "aria-label": p }) {
	let m = mb(), { isInteractive: h, minZoomReached: g, maxZoomReached: _, ariaLabelConfig: v } = pb(M5, lb), { zoomIn: y, zoomOut: b, fitView: x } = f8();
	return K(wb, {
		className: Ag([
			"react-flow__controls",
			f === "horizontal" ? "horizontal" : "vertical",
			l
		]),
		position: d,
		style: e,
		"data-testid": "rf__controls",
		"aria-label": p ?? v["controls.ariaLabel"],
		children: [
			t && K(Ze, { children: [G(j5, {
				onClick: () => {
					y(), a?.();
				},
				className: "react-flow__controls-zoomin",
				title: v["controls.zoomIn.ariaLabel"],
				"aria-label": v["controls.zoomIn.ariaLabel"],
				disabled: _,
				children: G(E5, {})
			}), G(j5, {
				onClick: () => {
					b(), o?.();
				},
				className: "react-flow__controls-zoomout",
				title: v["controls.zoomOut.ariaLabel"],
				"aria-label": v["controls.zoomOut.ariaLabel"],
				disabled: g,
				children: G(D5, {})
			})] }),
			n && G(j5, {
				className: "react-flow__controls-fitview",
				onClick: () => {
					x(i), s?.();
				},
				title: v["controls.fitView.ariaLabel"],
				"aria-label": v["controls.fitView.ariaLabel"],
				children: G(O5, {})
			}),
			r && G(j5, {
				className: "react-flow__controls-interactive",
				onClick: () => {
					m.setState({
						nodesDraggable: !h,
						nodesConnectable: !h,
						elementsSelectable: !h
					}), c?.(!h);
				},
				title: v["controls.interactive.ariaLabel"],
				"aria-label": v["controls.interactive.ariaLabel"],
				children: G(h ? A5 : k5, {})
			}),
			u
		]
	});
}
N5.displayName = "Controls", i(N5);
function P5({ id: e, x: t, y: n, width: r, height: i, style: a, color: o, strokeColor: s, strokeWidth: c, className: l, borderRadius: u, shapeRendering: d, selected: f, onClick: p }) {
	let { background: m, backgroundColor: h } = a || {}, g = o || m || h;
	return G("rect", {
		className: Ag([
			"react-flow__minimap-node",
			{ selected: f },
			l
		]),
		x: t,
		y: n,
		rx: u,
		ry: u,
		width: r,
		height: i,
		style: {
			fill: g,
			stroke: s,
			strokeWidth: c
		},
		shapeRendering: d,
		onClick: p ? (t) => p(t, e) : void 0
	});
}
var F5 = i(P5), I5 = (e) => e.nodes.map((e) => e.id), L5 = (e) => e instanceof Function ? e : () => e;
function R5({ nodeStrokeColor: e, nodeColor: t, nodeClassName: n = "", nodeBorderRadius: r = 5, nodeStrokeWidth: i, nodeComponent: a = F5, onClick: o }) {
	let s = pb(I5, lb), c = L5(t), l = L5(e), u = L5(n), d = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
	return G(Ze, { children: s.map((e) => G(B5, {
		id: e,
		nodeColorFunc: c,
		nodeStrokeColorFunc: l,
		nodeClassNameFunc: u,
		nodeBorderRadius: r,
		nodeStrokeWidth: i,
		NodeComponent: a,
		onClick: o,
		shapeRendering: d
	}, e)) });
}
function z5({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: n, nodeClassNameFunc: r, nodeBorderRadius: i, nodeStrokeWidth: a, shapeRendering: o, NodeComponent: s, onClick: c }) {
	let { node: l, x: u, y: d, width: f, height: p } = pb((t) => {
		let n = t.nodeLookup.get(e);
		if (!n) return {
			node: void 0,
			x: 0,
			y: 0,
			width: 0,
			height: 0
		};
		let r = n.internals.userNode, { x: i, y: a } = n.internals.positionAbsolute, { width: o, height: s } = r3(r);
		return {
			node: r,
			x: i,
			y: a,
			width: o,
			height: s
		};
	}, lb);
	return !l || l.hidden || !i3(l) ? null : G(s, {
		x: u,
		y: d,
		width: f,
		height: p,
		style: l.style,
		selected: !!l.selected,
		className: r(l),
		color: t(l),
		borderRadius: i,
		strokeColor: n(l),
		strokeWidth: a,
		shapeRendering: o,
		onClick: c,
		id: l.id
	});
}
var B5 = i(z5), V5 = i(R5), H5 = 200, U5 = 150, W5 = (e) => !e.hidden, G5 = (e) => {
	let t = {
		x: -e.transform[0] / e.transform[2],
		y: -e.transform[1] / e.transform[2],
		width: e.width / e.transform[2],
		height: e.height / e.transform[2]
	}, n = !1;
	for (let t of e.nodeLookup.values()) if (!t.hidden) {
		n = !0;
		break;
	}
	return {
		viewBB: t,
		boundingRect: n ? H4(T4(e.nodeLookup, { filter: W5 }), t) : t,
		rfId: e.rfId,
		panZoom: e.panZoom,
		translateExtent: e.translateExtent,
		flowWidth: e.width,
		flowHeight: e.height,
		ariaLabelConfig: e.ariaLabelConfig
	};
}, K5 = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, q5 = (e, t) => K5(e.viewBB, t.viewBB) && K5(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, J5 = "react-flow__minimap-desc";
function Y5({ style: e, className: t, nodeStrokeColor: n, nodeColor: r, nodeClassName: i = "", nodeBorderRadius: o = 5, nodeStrokeWidth: c, nodeComponent: l, bgColor: d, maskColor: f, maskStrokeColor: p, maskStrokeWidth: m, position: h = "bottom-right", onClick: g, onNodeClick: _, pannable: v = !1, zoomable: y = !1, ariaLabel: b, inversePan: x, zoomStep: S = 1, offsetScale: C = 5 }) {
	let w = mb(), T = u(null), { boundingRect: E, panZoom: D, viewBB: O, rfId: k, translateExtent: A, flowWidth: j, flowHeight: M, ariaLabelConfig: N } = pb(G5, q5), P = e?.width ?? H5, F = e?.height ?? U5, ee = E.width / P, te = E.height / F, I = Math.max(ee, te), ne = I * P, L = I * F, re = C * I, R = E.x - (ne - E.width) / 2 - re, ie = E.y - (L - E.height) / 2 - re, ae = ne + re * 2, z = L + re * 2, oe = `${J5}-${k}`, se = u(0), ce = u();
	se.current = I, s(() => {
		let e = w.getState().panZoom;
		if (T.current && e) return ce.current = C6({
			domNode: T.current,
			panZoom: e,
			getTransform: () => w.getState().transform,
			getViewScale: () => se.current
		}), () => {
			ce.current?.destroy();
		};
	}, [D]), s(() => {
		ce.current?.update({
			translateExtent: A,
			width: j,
			height: M,
			inversePan: x,
			pannable: v,
			zoomStep: S,
			zoomable: y
		});
	}, [
		v,
		y,
		x,
		S,
		A,
		j,
		M
	]);
	let le = g ? (e) => {
		let [t, n] = ce.current?.pointer(e) || [0, 0];
		g(e, {
			x: t,
			y: n
		});
	} : void 0, ue = a((e, t) => {
		let n = w.getState().nodeLookup.get(t).internals.userNode;
		_?.(e, n);
	}, [_]), de = _ ? ue : void 0, fe = b ?? N["minimap.ariaLabel"];
	return G(wb, {
		position: h,
		style: {
			...e,
			"--xy-minimap-background-color-props": typeof d == "string" ? d : void 0,
			"--xy-minimap-mask-background-color-props": typeof f == "string" ? f : void 0,
			"--xy-minimap-mask-stroke-color-props": typeof p == "string" ? p : void 0,
			"--xy-minimap-mask-stroke-width-props": typeof m == "number" ? m * I : void 0,
			"--xy-minimap-node-background-color-props": typeof r == "string" ? r : void 0,
			"--xy-minimap-node-stroke-color-props": typeof n == "string" ? n : void 0,
			"--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
		},
		className: Ag(["react-flow__minimap", t]),
		"data-testid": "rf__minimap",
		children: K("svg", {
			width: P,
			height: F,
			viewBox: `${R} ${ie} ${ae} ${z}`,
			className: "react-flow__minimap-svg",
			role: "img",
			"aria-labelledby": oe,
			ref: T,
			onClick: le,
			children: [
				fe && G("title", {
					id: oe,
					children: fe
				}),
				G(V5, {
					onClick: de,
					nodeColor: r,
					nodeStrokeColor: n,
					nodeBorderRadius: o,
					nodeClassName: i,
					nodeStrokeWidth: c,
					nodeComponent: l
				}),
				G("path", {
					className: "react-flow__minimap-mask",
					d: `M${R - re},${ie - re}h${ae + re * 2}v${z + re * 2}h${-ae - re * 2}z
        M${O.x},${O.y}h${O.width}v${O.height}h${-O.width}z`,
					fillRule: "evenodd",
					pointerEvents: "none"
				})
			]
		})
	});
}
Y5.displayName = "MiniMap", i(Y5);
var X5 = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, Z5 = {
	[R6.Line]: "right",
	[R6.Handle]: "bottom-right"
};
function Q5({ nodeId: e, position: t, variant: n = R6.Handle, className: r, style: i = void 0, children: o, color: c, minWidth: l = 10, minHeight: d = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: p = Number.MAX_VALUE, keepAspectRatio: m = !1, resizeDirection: h, autoScale: g = !0, shouldResize: _, onResizeStart: v, onResize: y, onResizeEnd: b }) {
	let x = j8(), S = typeof e == "string" ? e : x, C = mb(), w = u(null), T = n === R6.Handle, E = pb(a(X5(T && g), [T, g]), lb), D = u(null), O = t ?? Z5[n];
	s(() => {
		if (w.current && S) return D.current ||= Y6({
			domNode: w.current,
			nodeId: S,
			getStoreItems: () => {
				let { nodeLookup: e, transform: t, snapGrid: n, snapToGrid: r, nodeOrigin: i, domNode: a } = C.getState();
				return {
					nodeLookup: e,
					transform: t,
					snapGrid: n,
					snapToGrid: r,
					nodeOrigin: i,
					paneDomNode: a
				};
			},
			onChange: (e, t) => {
				let { triggerNodeChanges: n, nodeLookup: r, parentLookup: i, nodeOrigin: a } = C.getState(), o = [], s = {
					x: e.x,
					y: e.y
				}, c = r.get(S);
				if (c && c.expandParent && c.parentId) {
					let t = c.origin ?? a, n = e.width ?? c.measured.width ?? 0, l = e.height ?? c.measured.height ?? 0, u = n6([{
						id: c.id,
						parentId: c.parentId,
						rect: {
							width: n,
							height: l,
							...a3({
								x: e.x ?? c.position.x,
								y: e.y ?? c.position.y
							}, {
								width: n,
								height: l
							}, c.parentId, r, t)
						}
					}], r, i, a);
					o.push(...u), s.x = e.x ? Math.max(t[0] * n, e.x) : void 0, s.y = e.y ? Math.max(t[1] * l, e.y) : void 0;
				}
				if (s.x !== void 0 && s.y !== void 0) {
					let e = {
						id: S,
						type: "position",
						position: { ...s }
					};
					o.push(e);
				}
				if (e.width !== void 0 && e.height !== void 0) {
					let t = {
						id: S,
						type: "dimensions",
						resizing: !0,
						setAttributes: h ? h === "horizontal" ? "width" : "height" : !0,
						dimensions: {
							width: e.width,
							height: e.height
						}
					};
					o.push(t);
				}
				for (let e of t) {
					let t = {
						...e,
						type: "position"
					};
					o.push(t);
				}
				n(o);
			},
			onEnd: ({ width: e, height: t }) => {
				let n = {
					id: S,
					type: "dimensions",
					resizing: !1,
					dimensions: {
						width: e,
						height: t
					}
				};
				C.getState().triggerNodeChanges([n]);
			}
		}), D.current.update({
			controlPosition: O,
			boundaries: {
				minWidth: l,
				minHeight: d,
				maxWidth: f,
				maxHeight: p
			},
			keepAspectRatio: m,
			resizeDirection: h,
			onResizeStart: v,
			onResize: y,
			onResizeEnd: b,
			shouldResize: _
		}), () => {
			D.current?.destroy();
		};
	}, [
		O,
		l,
		d,
		f,
		p,
		m,
		v,
		y,
		b,
		_
	]);
	let k = O.split("-");
	return G("div", {
		className: Ag([
			"react-flow__resize-control",
			"nodrag",
			...k,
			n,
			r
		]),
		ref: w,
		style: {
			...i,
			scale: E,
			...c && { [T ? "backgroundColor" : "borderColor"]: c }
		},
		children: o
	});
}
i(Q5);
// crafterwf-widget-bundle/components/projectTools/workflowFlowHandle.js
function $5(e) {
	return f.createElement(z8, {
		isConnectable: !0,
		isConnectableStart: e.type === "source",
		isConnectableEnd: e.type === "target",
		...e
	});
}
var e7 = U({
	allowAddPackage: {
		id: "org.rd.plugin.crafterwf.workflowStepFlowNode.allowAddPackage",
		defaultMessage: "+ Package"
	},
	roleRules: {
		id: "org.rd.plugin.crafterwf.workflowStepFlowNode.roleRules",
		defaultMessage: "Role rules"
	},
	contentRules: {
		id: "org.rd.plugin.crafterwf.workflowStepFlowNode.contentRules",
		defaultMessage: "Content rules"
	}
}), t7 = i(({ data: e, selected: t }) => {
	let n = Ae(), { formatMessage: r } = W(), i = e, a = Xp(i.color), o = t || i.selected, s = of(i.actionType) ? lf(i.actionType, r) : null, c = {
		width: 20,
		height: 20,
		border: `3px solid ${n.palette.background.paper}`,
		background: n.palette.primary.main,
		boxShadow: n.shadows[2]
	};
	return /* @__PURE__ */ K(Ze, { children: [
		/* @__PURE__ */ G($5, {
			type: "target",
			position: $.Left,
			id: "target",
			style: c
		}),
		/* @__PURE__ */ K("div", {
			className: "crafterwf-workflow-step-node",
			style: {
				width: 340,
				minHeight: 140,
				boxSizing: "border-box",
				borderRadius: 12,
				border: `3px solid ${o ? n.palette.primary.main : n.palette.divider}`,
				borderTop: `8px solid ${a}`,
				background: n.palette.background.paper,
				color: n.palette.text.primary,
				opacity: 1,
				boxShadow: n.shadows[3],
				padding: "16px 18px",
				cursor: "grab",
				position: "relative",
				zIndex: 1
			},
			children: [/* @__PURE__ */ G(H, {
				variant: "h6",
				fontWeight: 700,
				sx: {
					fontSize: "1.15rem",
					lineHeight: 1.3,
					pr: 1
				},
				children: i.label
			}), /* @__PURE__ */ K("div", {
				style: {
					display: "flex",
					flexWrap: "wrap",
					gap: 8,
					marginTop: 12
				},
				children: [
					i.allowAddPackage ? /* @__PURE__ */ G(j, {
						label: r(e7.allowAddPackage),
						size: "medium",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					s ? /* @__PURE__ */ G(j, {
						label: s,
						size: "medium",
						color: "primary",
						variant: "outlined",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					i.hasRoleRules ? /* @__PURE__ */ G(j, {
						label: r(e7.roleRules),
						size: "medium",
						variant: "outlined",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					i.hasContentRules ? /* @__PURE__ */ G(j, {
						label: r(e7.contentRules),
						size: "medium",
						variant: "outlined",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null
				]
			})]
		}),
		/* @__PURE__ */ G($5, {
			type: "source",
			position: $.Right,
			id: "source",
			style: c
		})
	] });
}), n7 = "crafterwf-react-flow-styles", r7 = "crafterwf-react-flow-critical";
function i7(e, t, n, r) {
	return `
.crafterwf-workflow-flow-canvas .react-flow {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  background: ${e};
}
.crafterwf-workflow-flow-canvas .react-flow__container {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}
.crafterwf-workflow-flow-canvas .react-flow__background {
  pointer-events: none !important;
  z-index: 0 !important;
}
.crafterwf-workflow-flow-canvas .react-flow__pane {
  z-index: 1 !important;
  touch-action: none;
  pointer-events: all !important;
  cursor: grab;
}
.crafterwf-workflow-flow-canvas .react-flow__pane.draggable {
  cursor: grab;
}
.crafterwf-workflow-flow-canvas .react-flow__pane.dragging {
  cursor: grabbing;
}
.crafterwf-workflow-flow-canvas .react-flow__viewport {
  z-index: 2 !important;
  pointer-events: none !important;
  touch-action: none;
}
.crafterwf-workflow-flow-canvas .react-flow__renderer {
  position: relative;
  z-index: 4 !important;
  touch-action: none;
}
.crafterwf-workflow-flow-canvas .react-flow__nodes {
  pointer-events: none !important;
}
.crafterwf-workflow-flow-canvas .react-flow__node {
  pointer-events: all !important;
  cursor: grab;
  z-index: 2 !important;
}
.crafterwf-workflow-flow-canvas .react-flow__node.dragging {
  cursor: grabbing;
  z-index: 3 !important;
}
.crafterwf-workflow-flow-canvas .react-flow__node .crafterwf-workflow-step-node {
  background: ${t} !important;
  opacity: 1 !important;
}
.crafterwf-workflow-flow-canvas .react-flow__panel {
  margin: 16px;
  z-index: 10 !important;
  pointer-events: all !important;
}
.crafterwf-workflow-flow-canvas .react-flow__handle {
  width: 18px !important;
  height: 18px !important;
  min-width: 18px !important;
  min-height: 18px !important;
  border-radius: 50%;
  border: 2px solid ${n} !important;
  background: ${r} !important;
  z-index: 10;
  pointer-events: all !important;
  cursor: crosshair;
}
.crafterwf-workflow-flow-canvas .react-flow__handle.connectable,
.crafterwf-workflow-flow-canvas .react-flow__handle.connectionindicator,
.crafterwf-workflow-flow-canvas .react-flow__handle.connectingfrom {
  pointer-events: all !important;
  cursor: crosshair;
}
.crafterwf-workflow-flow-canvas .react-flow__edges {
  pointer-events: none !important;
  z-index: 5 !important;
}
.crafterwf-workflow-flow-canvas .react-flow__edges svg {
  pointer-events: none !important;
  overflow: visible !important;
}
.crafterwf-workflow-flow-canvas .react-flow__edges svg g.react-flow__edge {
  pointer-events: all !important;
}
.crafterwf-workflow-flow-canvas .react-flow__edge.selectable {
  cursor: pointer;
}
.crafterwf-workflow-flow-canvas .react-flow__edge-interaction {
  pointer-events: stroke !important;
  cursor: pointer;
}
.crafterwf-workflow-flow-canvas .react-flow__edge-textwrapper {
  pointer-events: all !important;
  cursor: pointer;
}
.crafterwf-workflow-flow-canvas .react-flow__edge.selected .react-flow__edge-path {
  stroke-width: 3.5px !important;
}
.crafterwf-workflow-flow-canvas .crafterwf-workflow-edge-handle {
  pointer-events: all !important;
}
.crafterwf-workflow-flow-canvas .react-flow__edge-path {
  stroke-width: 2.5px;
}
`;
}
function a7(e) {
	let t = "/studio/static-assets/plugins/org/rd/plugin/crafterwf/apps/crafterwf/react-flow.css";
	return e ? `${t}?siteId=${encodeURIComponent(e)}` : t;
}
function o7(e) {
	let t = Ae();
	s(() => {
		let n = t.palette.background.default, r = t.palette.background.paper, i = t.palette.background.paper, a = t.palette.primary.main, o = document.getElementById(r7);
		o || (o = document.createElement("style"), o.id = r7, document.head.appendChild(o)), o.textContent = i7(n, r, i, a);
		let s = n7, c = a7(e), l = document.getElementById(s);
		if (l) {
			l.href !== c && !l.href.endsWith(c.replace(/^\//, "")) && (l.href = c);
			return;
		}
		let u = document.createElement("link");
		u.id = s, u.rel = "stylesheet", u.href = c, document.head.appendChild(u);
	}, [
		e,
		t.palette.mode,
		t.palette.background.default,
		t.palette.background.paper,
		t.palette.primary.main
	]);
}
// crafterwf-widget-bundle/components/projectTools/workflowFlowEdges.ts
var s7 = "transition::", c7 = {
	type: v4.ArrowClosed,
	width: 14,
	height: 14
};
function l7(e, t) {
	return `${s7}${u7(e, t)}`;
}
function u7(e, t) {
	return `${e}::${t}`;
}
function d7(e) {
	return e.startsWith("transition::") ? f7(e.slice(12)) : null;
}
function f7(e) {
	let t = e.indexOf("::");
	if (t <= 0) return null;
	let n = e.slice(0, t), r = e.slice(t + 2);
	return !n || !r ? null : {
		sourceKey: n,
		targetKey: r
	};
}
function p7(e, t, n, r) {
	return {
		x: (e + n) / 2,
		y: (t + r) / 2
	};
}
function m7(e, t, n, r) {
	let i = n - e, a = r - t, o = Math.hypot(i, a) || 1;
	return {
		x: -a / o,
		y: i / o
	};
}
function h7(e, t, n, r, i) {
	let { x: a, y: o } = m7(e, t, n, r), s = (Math.hypot(n - e, r - t) || 1) * (i ? .22 : .12), c = i ? -1 : 1;
	return {
		offsetX: a * s * c,
		offsetY: o * s * c
	};
}
function g7(e, t, n, r, i) {
	let { x: a, y: o } = m7(e, t, n, r), s = (Math.hypot(n - e, r - t) || 1) * (i - .25) * .55;
	return {
		offsetX: a * s,
		offsetY: o * s
	};
}
function _7(e, t, n, r, i, a) {
	let { x: o, y: s } = p7(e, t, n, r);
	return {
		offsetX: i - o,
		offsetY: a - s
	};
}
function v7(e, t, n) {
	return e?.[u7(t, n)];
}
function y7(e, t, n, r, i, a) {
	return e && typeof e.offsetX == "number" && typeof e.offsetY == "number" ? {
		offsetX: e.offsetX,
		offsetY: e.offsetY
	} : e && typeof e.curvature == "number" && Number.isFinite(e.curvature) ? g7(t, n, r, i, Math.max(.05, Math.min(.9, e.curvature))) : h7(t, n, r, i, a);
}
function b7(e, t, n, r, i) {
	let { x: a, y: o } = p7(e, t, n, r), s = a + i.offsetX, c = o + i.offsetY, l = 2 * s - a, u = 2 * c - o, d = `M ${e},${t} Q ${l},${u} ${n},${r}`, f = .5;
	return {
		path: d,
		handleX: s,
		handleY: c,
		labelX: .25 * e + f * l + f * f * n,
		labelY: .25 * t + f * u + f * f * r
	};
}
function x7(e, t) {
	if (!e) return {};
	let n = new Map(t.filter((e) => e.id).map((e) => [e.id, e.clientKey])), r = {};
	return Object.entries(e).forEach(([e, i]) => {
		let a = f7(e);
		if (!a || !i || typeof i != "object") return;
		let o = n.get(a.sourceKey) ?? a.sourceKey, s = n.get(a.targetKey) ?? a.targetKey;
		t.some((e) => e.clientKey === o) && t.some((e) => e.clientKey === s) && (r[u7(o, s)] = i);
	}), r;
}
function S7(e, t) {
	let n = new Map(t.filter((e) => e.id).map((e) => [e.clientKey, e.id])), r = {};
	return Object.entries(e).forEach(([e, t]) => {
		let i = f7(e);
		if (!i) return;
		let a = n.get(i.sourceKey) ?? i.sourceKey, o = n.get(i.targetKey) ?? i.targetKey;
		r[u7(a, o)] = t;
	}), r;
}
function C7(e, t) {
	let n = {};
	return Object.entries(e).forEach(([e, r]) => {
		let i = f7(e);
		i && i.sourceKey !== t && i.targetKey !== t && (n[e] = r);
	}), n;
}
// crafterwf-widget-bundle/components/projectTools/WorkflowMoveEdge.tsx
var w7 = e.createContext(null);
function T7(e, t, n, r, i) {
	return e && typeof e.offsetX == "number" && typeof e.offsetY == "number" ? {
		offsetX: e.offsetX,
		offsetY: e.offsetY
	} : y7(e, t, n, r, i, !!e?.backward);
}
var E7 = i(({ id: e, sourceX: t, sourceY: n, targetX: r, targetY: i, markerEnd: c, style: l, selected: d, label: f, labelStyle: p, labelBgStyle: m, labelBgPadding: h, labelBgBorderRadius: g, data: _ }) => {
	let v = Ae(), { screenToFlowPosition: y } = f8(), b = o(w7), x = _, S = u(T7(x, t, n, r, i)), C = u(null), w = T7(x, t, n, r, i);
	S.current = w, s(() => () => {
		C.current?.(), C.current = null;
	}, []);
	let { path: T, handleX: E, handleY: D, labelX: O, labelY: k } = b7(t, n, r, i, w), A = a((a) => {
		a.stopPropagation(), a.preventDefault(), C.current?.();
		let o = !1, s = (a, o) => {
			let s = _7(t, n, r, i, a, o);
			S.current = s, b?.onControlOffsetDrag(e, s);
		}, c = (e) => {
			e.preventDefault();
			let t = y({
				x: e.clientX,
				y: e.clientY
			});
			s(t.x, t.y);
		}, l = () => {
			o || (o = !0, window.removeEventListener("pointermove", c), window.removeEventListener("pointerup", u), C.current === l && (C.current = null));
		}, u = () => {
			b?.onControlOffsetDragEnd(e, S.current), l();
		};
		window.addEventListener("pointermove", c), window.addEventListener("pointerup", u), C.current = l;
	}, [
		b,
		e,
		y,
		t,
		n,
		r,
		i
	]);
	return /* @__PURE__ */ K(Ze, { children: [/* @__PURE__ */ G(yx, {
		id: e,
		path: T,
		markerEnd: c,
		style: l,
		label: f,
		labelStyle: p,
		labelBgStyle: m,
		labelBgPadding: h,
		labelBgBorderRadius: g,
		labelX: O,
		labelY: k,
		interactionWidth: 40
	}), d ? /* @__PURE__ */ G("circle", {
		className: "crafterwf-workflow-edge-handle nodrag nopan",
		cx: E,
		cy: D,
		r: 10,
		fill: v.palette.primary.main,
		stroke: v.palette.background.paper,
		strokeWidth: 2,
		style: {
			pointerEvents: "all",
			cursor: "grab"
		},
		onPointerDown: A
	}) : null] });
}), D7 = { workflowStep: t7 }, O7 = { workflowMove: E7 }, k7 = 24, A7 = {
	x: 32,
	y: 48
}, j7 = U({
	moveEdgeLabel: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.moveEdgeLabel",
		defaultMessage: "Move"
	},
	moveBackEdgeLabel: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.moveBackEdgeLabel",
		defaultMessage: "Move (back)"
	},
	zoomIn: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.zoomIn",
		defaultMessage: "Zoom in"
	},
	zoomOut: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.zoomOut",
		defaultMessage: "Zoom out"
	},
	resetZoom: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.resetZoom",
		defaultMessage: "Reset zoom"
	},
	alignRowTooltip: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.alignRowTooltip",
		defaultMessage: "Align steps in a horizontal row"
	},
	alignRowAriaLabel: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.alignRowAriaLabel",
		defaultMessage: "Align steps in a row"
	},
	alignRow: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.alignRow",
		defaultMessage: "Align row"
	},
	backwardArrowsTooltip: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.backwardArrowsTooltip",
		defaultMessage: "Show return / backward Move arrows (display only; does not change saved transitions)"
	},
	showBackwardArrows: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.showBackwardArrows",
		defaultMessage: "Show backward arrows"
	},
	backwardArrows: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.backwardArrows",
		defaultMessage: "Backward arrows"
	},
	canvasHint: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.canvasHint",
		defaultMessage: "Drag empty canvas to pan (or hold Space while dragging). Scroll wheel pans when zoom is off. Drag steps to move. Connect via the blue dots. Click a Move line, then drag the blue handle to reposition the curve midpoint (forward and backward lines). Press Delete to remove a selected Move line."
	},
	addStep: {
		id: "org.rd.plugin.crafterwf.workflowStepsFlowView.addStep",
		defaultMessage: "Add step"
	}
});
function M7(e) {
	let t = {};
	return e.forEach((e, n) => {
		t[e.clientKey] = N7(n);
	}), t;
}
function N7(e) {
	return {
		x: A7.x + e * (340 + k7),
		y: A7.y
	};
}
function P7(e, t) {
	let n = e.map((e) => t[e.clientKey]).filter((e) => !!e);
	if (n.length === 0) return N7(e.length);
	let r = n.reduce((e, t) => t.x > e.x ? t : e);
	return {
		x: r.x + 340 + k7,
		y: r.y
	};
}
function F7(e, t) {
	if (!sf(e.actionType)) return null;
	let n = e.actionSuccessStepClientKey || e.actionSuccessStepId;
	return !n || n === "__none__" ? null : t.find((e) => e.clientKey === n || e.id === n) ?? null;
}
function I7(e, t, n) {
	return {
		label: e.name?.trim() || n(X.untitledStep),
		color: e.color || "",
		allowAddPackage: !!e.allowAddPackage,
		selected: t === e.clientKey,
		actionType: e.actionType,
		hasRoleRules: Cf(e.roleRule),
		hasContentRules: wf(e.contentRule)
	};
}
function L7(e, t, n, r) {
	return e.map((e, i) => {
		let a = t[e.clientKey] ?? N7(i);
		return {
			id: e.clientKey,
			type: "workflowStep",
			position: a,
			width: 340,
			height: 140,
			data: I7(e, n, r),
			draggable: !0,
			selectable: !0,
			connectable: !0
		};
	});
}
function R7(e, t) {
	return e.findIndex((e) => e.clientKey === t);
}
function z7(e, t, n) {
	let r = R7(e, t), i = R7(e, n);
	return r < 0 || i < 0 ? !1 : i < r;
}
function B7(e, t, n, r, i, a, o, s) {
	let c = [], l = new Map(e.map((e) => [e.clientKey, e]));
	return e.forEach((u) => {
		(u.transitionStepClientKeys ?? []).forEach((r) => {
			if (!l.has(r) || r === u.clientKey) return;
			let d = z7(e, u.clientKey, r);
			if (d && !a) return;
			let f = d ? i : n, p = v7(t, u.clientKey, r);
			c.push({
				id: l7(u.clientKey, r),
				source: u.clientKey,
				target: r,
				sourceHandle: "source",
				targetHandle: "target",
				type: "workflowMove",
				selectable: !0,
				deletable: !0,
				focusable: !0,
				interactionWidth: 40,
				label: s(d ? j7.moveBackEdgeLabel : j7.moveEdgeLabel),
				labelStyle: {
					fill: f,
					fontWeight: 700,
					fontSize: 13
				},
				labelBgStyle: {
					fill: o,
					fillOpacity: .95
				},
				labelBgPadding: [8, 4],
				labelBgBorderRadius: 4,
				data: {
					...p,
					backward: d
				},
				style: {
					stroke: f,
					strokeWidth: d ? 2.5 : 3,
					strokeDasharray: d ? "10 6" : void 0
				},
				markerEnd: {
					...c7,
					color: f
				},
				zIndex: d ? 8 : 10
			});
		});
		let d = F7(u, e), f = lf(u.actionType, s);
		d && f && !cf(u.actionType) && c.push({
			id: `action-${u.clientKey}-${d.clientKey}`,
			source: u.clientKey,
			target: d.clientKey,
			sourceHandle: "source",
			targetHandle: "target",
			type: "default",
			animated: !0,
			selectable: !1,
			deletable: !1,
			label: f,
			labelStyle: {
				fill: r,
				fontWeight: 700,
				fontSize: 12
			},
			labelBgStyle: {
				fill: o,
				fillOpacity: .92
			},
			labelBgPadding: [6, 4],
			labelBgBorderRadius: 4,
			style: {
				stroke: r,
				strokeWidth: 2.5,
				strokeDasharray: "8 5"
			},
			markerEnd: {
				...c7,
				color: r
			},
			zIndex: 1
		});
	}), c;
}
function V7(e) {
	let t = {};
	return e.forEach((e) => {
		t[e.id] = {
			x: e.position.x,
			y: e.position.y
		};
	}), t;
}
function H7({ onResetRowLayout: e, onFlowViewportChange: t }) {
	let { zoomIn: n, zoomOut: r, setViewport: i, getViewport: a } = f8(), { formatMessage: o } = W(), s = (e) => {
		e.stopPropagation();
	};
	return /* @__PURE__ */ G(wb, {
		position: "top-left",
		children: /* @__PURE__ */ K(B, {
			direction: "row",
			spacing: .5,
			onMouseDown: s,
			onPointerDown: s,
			sx: {
				bgcolor: "background.paper",
				border: 1,
				borderColor: "divider",
				borderRadius: 1,
				boxShadow: 1,
				p: .5,
				pointerEvents: "all"
			},
			children: [
				/* @__PURE__ */ G(Oe, {
					title: o(j7.zoomIn),
					children: /* @__PURE__ */ G(E, {
						size: "small",
						variant: "outlined",
						"aria-label": o(j7.zoomIn),
						onClick: () => {
							n({ duration: 150 }), window.requestAnimationFrame(() => t?.(a()));
						},
						children: "+"
					})
				}),
				/* @__PURE__ */ G(Oe, {
					title: o(j7.zoomOut),
					children: /* @__PURE__ */ G(E, {
						size: "small",
						variant: "outlined",
						"aria-label": o(j7.zoomOut),
						onClick: () => {
							r({ duration: 150 }), window.requestAnimationFrame(() => t?.(a()));
						},
						children: "−"
					})
				}),
				/* @__PURE__ */ G(Oe, {
					title: o(j7.resetZoom),
					children: /* @__PURE__ */ G(E, {
						size: "small",
						variant: "outlined",
						"aria-label": o(j7.resetZoom),
						onClick: () => {
							i(ap, { duration: 150 }), window.requestAnimationFrame(() => t?.(a()));
						},
						children: "100%"
					})
				}),
				/* @__PURE__ */ G(Oe, {
					title: o(j7.alignRowTooltip),
					children: /* @__PURE__ */ G(E, {
						size: "small",
						variant: "contained",
						"aria-label": o(j7.alignRowAriaLabel),
						onClick: e,
						children: o(j7.alignRow)
					})
				})
			]
		})
	});
}
function U7({ showBackwardArrows: e, onShowBackwardArrowsChange: t }) {
	let { formatMessage: n } = W(), r = (e) => {
		e.stopPropagation();
	};
	return /* @__PURE__ */ G(wb, {
		position: "top-right",
		children: /* @__PURE__ */ G(B, {
			direction: "row",
			alignItems: "center",
			onMouseDown: r,
			onPointerDown: r,
			sx: {
				bgcolor: "background.paper",
				border: 1,
				borderColor: "divider",
				borderRadius: 1,
				boxShadow: 1,
				px: 1,
				py: .25,
				pointerEvents: "all"
			},
			children: /* @__PURE__ */ G(Oe, {
				title: n(j7.backwardArrowsTooltip),
				children: /* @__PURE__ */ G(L, {
					control: /* @__PURE__ */ G(ge, {
						size: "small",
						checked: e,
						onChange: (e, n) => t(n),
						inputProps: { "aria-label": n(j7.showBackwardArrows) }
					}),
					label: /* @__PURE__ */ G(H, {
						variant: "body2",
						sx: { whiteSpace: "nowrap" },
						children: n(j7.backwardArrows)
					}),
					sx: {
						m: 0,
						mr: .5
					}
				})
			})
		})
	});
}
function W7({ initialFlowViewport: e }) {
	let { setViewport: t } = f8(), n = JSON.stringify(e ?? null), r = u(null);
	return s(() => {
		r.current !== n && (r.current = n, t(e ?? ap, { duration: 0 }));
	}, [
		n,
		e,
		t
	]), null;
}
function G7({ steps: t, flowLayout: n, flowEdgeLayout: r, initialFlowViewport: i, selectedClientKey: o, onSelectStep: c, onFlowLayoutChange: d, onFlowEdgeLayoutChange: f, onFlowViewportChange: p, onTransitionChange: m, onAddStep: h }) {
	o7(ru());
	let g = Ae(), { formatMessage: _ } = W(), v = g.palette.text.secondary, y = g.palette.primary.main, b = g.palette.warning.dark, x = g.palette.background.paper, S = g.palette.mode === "dark" ? g.palette.grey[700] : g.palette.grey[300], C = u(!1), [w, D] = e.useState(!1), O = l(() => t.map((e) => e.clientKey).join("|"), [t]), k = l(() => JSON.stringify(n), [n]), A = l(() => t.map((e) => `${e.clientKey}:${e.name}:${e.color}:${e.actionType ?? ""}:${e.allowAddPackage}:${Cf(e.roleRule)}:${wf(e.contentRule)}`).join("|"), [t]), [j, M] = e.useState(() => L7(t, n, o, _)), N = l(() => B7(t, r, v, y, b, w, x, _), [
		t,
		r,
		v,
		y,
		b,
		w,
		x,
		_
	]), P = l(() => t.map((e) => `${e.clientKey}:${(e.transitionStepClientKeys ?? []).join(",")}:${e.actionType ?? ""}:${e.actionSuccessStepClientKey ?? e.actionSuccessStepId ?? ""}`).join("|") + `|backward=${w}`, [t, w]), F = l(() => JSON.stringify(r), [r]), [ee, te] = e.useState(N);
	s(() => {
		te((e) => {
			let t = new Map(e.filter((e) => e.selected).map((e) => [e.id, !0]));
			return N.map((e) => ({
				...e,
				selected: t.get(e.id) ?? !1
			}));
		});
	}, [
		P,
		F,
		N
	]), s(() => {
		C.current || M(L7(t, n, o, _));
	}, [
		O,
		k,
		t,
		n,
		_
	]), s(() => {
		C.current || M((e) => e.map((e) => ({
			...e,
			selected: e.id === o,
			data: I7(t.find((t) => t.clientKey === e.id) ?? {
				clientKey: e.id,
				name: String(e.data?.label ?? "")
			}, o, _)
		})));
	}, [
		o,
		A,
		t,
		_
	]);
	let I = a((e) => {
		M((t) => Jb(e, t));
	}, []), ne = a(() => {
		C.current = !0;
	}, []), L = a(() => {
		C.current = !1, M((e) => (d(V7(e)), e));
	}, [d]), re = a(() => {
		d(M7(t));
	}, [d, t]), R = a((e, t) => {
		p?.(t);
	}, [p]), ie = a((e) => {
		let n = e.source, r = e.target;
		if (!n || !r || n === r) return;
		let i = t.find((e) => e.clientKey === n);
		if (!i) return;
		let a = i.transitionStepClientKeys ?? [];
		a.includes(r) || m(n, [...a, r]);
	}, [m, t]), ae = a((e) => {
		te((t) => Yb(e, t)), e.forEach((e) => {
			if (e.type !== "remove") return;
			let n = d7(e.id);
			if (!n) return;
			let r = t.find((e) => e.clientKey === n.sourceKey);
			if (!r) return;
			let i = (r.transitionStepClientKeys ?? []).filter((e) => e !== n.targetKey);
			m(n.sourceKey, i);
		});
	}, [m, t]), z = a((e, t) => {
		te((n) => n.map((n) => n.id === e ? {
			...n,
			data: {
				...n.data,
				offsetX: t.offsetX,
				offsetY: t.offsetY
			}
		} : n));
	}, []), oe = a((e, t) => {
		let n = d7(e);
		n && f({
			...r,
			[u7(n.sourceKey, n.targetKey)]: {
				offsetX: t.offsetX,
				offsetY: t.offsetY
			}
		});
	}, [r, f]), se = l(() => ({
		onControlOffsetDrag: z,
		onControlOffsetDragEnd: oe
	}), [z, oe]);
	return /* @__PURE__ */ G(w7.Provider, {
		value: se,
		children: /* @__PURE__ */ K(T, {
			sx: {
				border: 1,
				borderColor: "divider",
				borderRadius: 1.5,
				bgcolor: "background.default",
				overflow: "hidden"
			},
			children: [/* @__PURE__ */ G(T, {
				className: "crafterwf-workflow-flow-canvas",
				onPointerDown: (e) => {
					e.stopPropagation();
				},
				sx: {
					height: {
						xs: 360,
						sm: 420
					},
					maxHeight: "min(50vh, 480px)",
					width: "100%",
					position: "relative",
					touchAction: "none",
					userSelect: "none",
					"& .react-flow": {
						width: "100%",
						height: "100%",
						bgcolor: "background.default"
					}
				},
				children: /* @__PURE__ */ K(v5, {
					nodes: j,
					edges: ee,
					nodeTypes: D7,
					edgeTypes: O7,
					onNodesChange: I,
					onEdgesChange: ae,
					onNodeClick: (e, t) => c(t.id),
					onNodeDragStart: ne,
					onNodeDragStop: L,
					onConnect: ie,
					onMoveEnd: R,
					nodesConnectable: !0,
					nodesDraggable: !0,
					elementsSelectable: !0,
					edgesFocusable: !0,
					selectNodesOnDrag: !1,
					panOnDrag: !0,
					panOnScroll: !0,
					panOnScrollMode: m4.Free,
					panOnScrollSpeed: .75,
					panActivationKeyCode: "Space",
					zoomOnScroll: !1,
					zoomOnPinch: !0,
					connectionMode: p4.Loose,
					connectionLineType: _4.Bezier,
					connectionRadius: 48,
					deleteKeyCode: ["Backspace", "Delete"],
					defaultViewport: i ?? ap,
					minZoom: .5,
					maxZoom: 1.75,
					proOptions: { hideAttribution: !0 },
					children: [
						/* @__PURE__ */ G(T5, {
							gap: 24,
							size: 1.5,
							color: S,
							bgColor: g.palette.background.default
						}),
						/* @__PURE__ */ G(W7, { initialFlowViewport: i }),
						/* @__PURE__ */ G(H7, {
							onResetRowLayout: re,
							onFlowViewportChange: p
						}),
						/* @__PURE__ */ G(U7, {
							showBackwardArrows: w,
							onShowBackwardArrowsChange: D
						})
					]
				})
			}), /* @__PURE__ */ K(T, {
				sx: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 1,
					px: 2,
					py: 1,
					borderTop: 1,
					borderColor: "divider",
					flexWrap: "wrap"
				},
				children: [/* @__PURE__ */ G(H, {
					variant: "body2",
					color: "text.secondary",
					children: _(j7.canvasHint)
				}), /* @__PURE__ */ G(E, {
					size: "small",
					startIcon: /* @__PURE__ */ G(Pt, {}),
					onClick: h,
					children: _(j7.addStep)
				})]
			})]
		})
	});
}
var K7 = (e) => /* @__PURE__ */ G(m5, { children: /* @__PURE__ */ G(G7, { ...e }) }), q7 = !1, J7 = U({
	newStepName: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.newStepName",
		defaultMessage: "New Step"
	},
	minimumOneStep: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.minimumOneStep",
		defaultMessage: "A workflow must have at least one step."
	},
	workflowNameRequired: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.workflowNameRequired",
		defaultMessage: "Workflow name is required."
	},
	stepNameRequired: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.stepNameRequired",
		defaultMessage: "Every step needs a name."
	},
	stepNameTooLong: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.stepNameTooLong",
		defaultMessage: "Step names must be {maxLength} characters or fewer."
	},
	noActiveSite: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.noActiveSite",
		defaultMessage: "No active site selected."
	},
	invalidEventListener: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.invalidEventListener",
		defaultMessage: "Every event listener needs a package name prefix and target step."
	},
	saveFailed: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.saveFailed",
		defaultMessage: "Unable to save workflow."
	},
	closeEditor: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.closeEditor",
		defaultMessage: "Close workflow editor"
	},
	dialogTitle: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.dialogTitle",
		defaultMessage: "Edit workflow — {name}"
	},
	untitledWorkflow: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.untitledWorkflow",
		defaultMessage: "Untitled"
	},
	saving: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.saving",
		defaultMessage: "Saving…"
	},
	saveWorkflow: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.saveWorkflow",
		defaultMessage: "Save workflow"
	},
	workflowName: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.workflowName",
		defaultMessage: "Workflow name"
	},
	workflowFlow: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.workflowFlow",
		defaultMessage: "Workflow flow"
	},
	workflowFlowHint: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.workflowFlowHint",
		defaultMessage: "Drag steps to move them. Use the toolbar to zoom. Connect steps with the blue dots on each card."
	},
	stepSettingsTitle: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.stepSettingsTitle",
		defaultMessage: "Step settings — {stepName}"
	},
	rules: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.rules",
		defaultMessage: "Rules"
	},
	removeStep: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.removeStep",
		defaultMessage: "Remove step"
	},
	stepName: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.stepName",
		defaultMessage: "Step name"
	},
	color: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.color",
		defaultMessage: "Color"
	},
	allowAddPackage: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.allowAddPackage",
		defaultMessage: "Allow add package"
	},
	noAction: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.noAction",
		defaultMessage: "No Action"
	},
	publishActionLegend: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.publishActionLegend",
		defaultMessage: "Publish action (arrow to next step on success)"
	},
	otherActionsLegend: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.otherActionsLegend",
		defaultMessage: "Other automated actions"
	},
	archiveActionHint: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.archiveActionHint",
		defaultMessage: "Archiving removes the package from the board. It is no longer in the workflow — no success step is used."
	},
	successStep: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.successStep",
		defaultMessage: "Step on success"
	},
	noSuccessStep: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.noSuccessStep",
		defaultMessage: "None — stay on current step"
	},
	selectStepHint: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.selectStepHint",
		defaultMessage: "Click a step in the flow canvas above to edit its settings."
	},
	eventListeners: {
		id: "org.rd.plugin.crafterwf.workflowEditorDialog.eventListeners",
		defaultMessage: "Content event listeners"
	}
});
function Y7(e, t) {
	if (!e) return {};
	let n = new Map(t.filter((e) => e.id).map((e) => [e.id, e.clientKey])), r = {};
	return Object.entries(e).forEach(([e, i]) => {
		let a = n.get(e) ?? e;
		t.some((e) => e.clientKey === a) && (r[a] = i);
	}), r;
}
function X7(e, t) {
	let n = new Map(t.filter((e) => e.id).map((e) => [e.clientKey, e.id])), r = {};
	return Object.entries(e).forEach(([e, t]) => {
		let i = n.get(e) ?? e;
		r[i] = t;
	}), r;
}
function Z7(e) {
	let t = (e || []).map((e, t) => ({
		...e,
		clientKey: e.id || `existing-${t}`,
		color: Zp(e.color),
		allowAddPackage: e.allowAddPackage === !0,
		actionType: af(e.actionType)
	}));
	return t.forEach((e) => {
		if (e.actionSuccessStepId) {
			let n = t.find((t) => t.id === e.actionSuccessStepId);
			n && (e.actionSuccessStepClientKey = n.clientKey);
		}
		let n = e.transitionStepIds ?? [];
		n.length && (e.transitionStepClientKeys = n.map((e) => t.find((t) => t.id === e)?.clientKey).filter((e) => !!e));
	}), t;
}
var Q7 = ({ open: e, detail: t, onClose: n, onSaved: r }) => {
	let i = ru(), { formatMessage: a } = W(), [o, c] = d(""), [f, p] = d([]), [m, h] = d({}), [g, S] = d({}), [C, w] = d(ap), [D, O] = d(null), [k, A] = d(null), [j, M] = d(!1), [P, ee] = d(!1), [te, I] = d(), [ie, z] = d(null), [oe, se] = d(null), [ce, ue] = d([]), [de, fe] = d([]), ge = u(null), _e = l(() => k ? f.findIndex((e) => e.clientKey === k) : -1, [k, f]);
	s(() => {
		if (e && t) {
			c(t.workflow.name || "");
			let e = Z7(t.steps || []);
			p(e);
			let n = Y7(t.workflow.flowLayout, e);
			h({
				...M7(e),
				...n
			}), S(x7(t.workflow.flowEdgeLayout, e));
			let r = op(t.workflow.flowViewport) ?? ap;
			w(r), O(r), A(e[0]?.clientKey ?? null);
			let i = e[0]?.id || "";
			ue(Sg(t.createListeners ?? t.workflow.createListeners, i)), fe(Sg(t.editListeners ?? t.workflow.editListeners, i)), I(void 0), z(null);
		}
	}, [e, t]), s(() => {
		e && i && mp(i).subscribe({
			next(e) {
				M(!!e.response?.result?.stagingEnabled);
			},
			error() {
				M(!1);
			}
		});
	}, [e, i]);
	let ve = (e) => {
		A(e), window.requestAnimationFrame(() => {
			ge.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		});
	}, ye = (e) => {
		h(e);
	}, V = (e) => {
		w(e);
	}, be = (e) => {
		S(e);
	}, xe = (e, t) => {
		p((n) => n.map((n) => n.clientKey === e ? {
			...n,
			transitionStepClientKeys: t
		} : n)), S((n) => {
			let r = new Set(t.map((t) => u7(e, t))), i = {};
			return Object.entries(n).forEach(([t, n]) => {
				let a = f7(t);
				a && (a.sourceKey !== e || r.has(t)) && (i[t] = n);
			}), i;
		});
	}, Se = () => {
		let e = `new-${Date.now()}-${Math.random()}`;
		h((t) => ({
			...t,
			[e]: P7(f, t)
		})), p([...f, {
			clientKey: e,
			name: a(J7.newStepName),
			color: Kp[0].id,
			allowAddPackage: !1,
			actionType: Xd
		}]), ve(e);
	}, Ce = (e) => {
		if (f.length <= 1) {
			z(a(J7.minimumOneStep));
			return;
		}
		z(null);
		let t = f[e].clientKey, n = f.filter((t, n) => n !== e).map((e) => ({
			...e,
			...e.actionSuccessStepClientKey === t ? {
				actionSuccessStepClientKey: void 0,
				actionSuccessStepId: void 0
			} : {},
			transitionStepClientKeys: (e.transitionStepClientKeys ?? []).filter((e) => e !== t)
		}));
		h((e) => {
			let n = { ...e };
			return delete n[t], n;
		}), S((e) => C7(e, t)), p(n), k === t && A(n[Math.min(e, n.length - 1)]?.clientKey ?? null);
	}, we = (e, t) => {
		p(f.map((n, r) => r === e ? {
			...n,
			...t
		} : n));
	}, Te = (e, t) => {
		let n = { actionType: t };
		if (t === "none") n.actionSuccessStepClientKey = void 0, n.actionSuccessStepId = void 0;
		else if (t === "archive_package") n.actionSuccessStepClientKey = void 0, n.actionSuccessStepId = void 0;
		else {
			let t = f[e];
			if (!t.actionSuccessStepClientKey && !t.actionSuccessStepId) {
				let t = f[e + 1];
				t && (n.actionSuccessStepClientKey = t.clientKey);
			}
		}
		we(e, n);
	}, Oe = () => {
		o.trim() ? f.some((e) => !e.name?.trim()) ? z(a(J7.stepNameRequired)) : f.some((e) => (e.name?.trim().length ?? 0) > 80) ? z(a(J7.stepNameTooLong, { maxLength: 80 })) : i ? [...ce, ...de].find((e) => !e.packageNamePrefix?.trim() || !e.stepId) ? z(a(J7.invalidEventListener)) : (z(null), ee(!0), I(void 0), pp(i, t.workflow.id, {
			workflow: {
				...t.workflow,
				name: o.trim(),
				flowLayout: X7(m, f),
				flowEdgeLayout: S7(g, f),
				flowViewport: C
			},
			createListeners: ce.map((e) => ({
				id: e.id,
				contentType: e.contentType?.trim() || "",
				pathRegex: e.pathRegex?.trim() || "",
				packageNamePrefix: e.packageNamePrefix.trim(),
				stepId: e.stepId
			})),
			editListeners: de.map((e) => ({
				id: e.id,
				contentType: e.contentType?.trim() || "",
				pathRegex: e.pathRegex?.trim() || "",
				packageNamePrefix: e.packageNamePrefix.trim(),
				stepId: e.stepId
			})),
			steps: f.map((e, t) => ({
				id: e.id,
				clientKey: e.clientKey,
				name: e.name.trim(),
				color: Zp(e.color),
				allowAddPackage: !!e.allowAddPackage,
				actionType: !e.actionType || e.actionType === "none" ? Xd : e.actionType,
				actionSuccessStepId: e.actionSuccessStepId,
				actionSuccessStepClientKey: e.actionSuccessStepClientKey,
				transitionStepClientKeys: e.transitionStepClientKeys ?? [],
				roleRule: e.roleRule,
				contentRule: e.contentRule,
				position: (t + 1) * 1e3
			}))
		}).subscribe({
			next: () => {
				ee(!1), r();
			},
			error(e) {
				console.error(e), ee(!1), I(e.response?.response ?? {
					code: "?",
					message: a(J7.saveFailed)
				});
			}
		})) : z(a(J7.noActiveSite)) : z(a(J7.workflowNameRequired));
	}, ke = _e >= 0 ? f[_e] : null;
	return /* @__PURE__ */ K(N, {
		fullScreen: !0,
		open: e,
		onClose: n,
		scroll: "paper",
		PaperProps: { sx: {
			display: "flex",
			flexDirection: "column"
		} },
		children: [
			/* @__PURE__ */ G(x, {
				sx: {
					position: "sticky",
					top: 0,
					zIndex: (e) => e.zIndex.appBar + 1
				},
				color: "default",
				elevation: 1,
				children: /* @__PURE__ */ K(De, { children: [
					/* @__PURE__ */ G(R, {
						edge: "start",
						"aria-label": a(J7.closeEditor),
						onClick: n,
						disabled: P,
						children: /* @__PURE__ */ G(Be, {})
					}),
					/* @__PURE__ */ G(H, {
						sx: {
							flex: 1,
							ml: 1
						},
						variant: "h6",
						component: "div",
						noWrap: !0,
						children: a(J7.dialogTitle, { name: o.trim() || a(J7.untitledWorkflow) })
					}),
					/* @__PURE__ */ G(E, {
						onClick: n,
						disabled: P,
						sx: { mr: 1 },
						children: a(X.cancel)
					}),
					/* @__PURE__ */ G(E, {
						variant: "contained",
						onClick: Oe,
						disabled: P,
						children: a(P ? J7.saving : J7.saveWorkflow)
					})
				] })
			}),
			/* @__PURE__ */ K(F, {
				sx: {
					flex: 1,
					p: 0,
					overflow: "auto"
				},
				children: [
					/* @__PURE__ */ G(T, {
						sx: {
							px: 3,
							py: 1.5,
							borderBottom: 1,
							borderColor: "divider"
						},
						children: /* @__PURE__ */ G(Ee, {
							label: a(J7.workflowName),
							value: o,
							onChange: (e) => c(e.target.value),
							required: !0,
							size: "small",
							inputProps: { maxLength: 255 },
							sx: { width: {
								xs: "100%",
								md: 280
							} }
						})
					}),
					/* @__PURE__ */ K(T, {
						sx: {
							px: 3,
							py: 2,
							borderBottom: 1,
							borderColor: "divider",
							bgcolor: "background.paper"
						},
						children: [
							/* @__PURE__ */ G(H, {
								variant: "subtitle1",
								fontWeight: 600,
								gutterBottom: !0,
								children: a(J7.workflowFlow)
							}),
							/* @__PURE__ */ G(H, {
								variant: "body2",
								color: "text.secondary",
								sx: { mb: 1 },
								children: a(J7.workflowFlowHint)
							}),
							/* @__PURE__ */ G(K7, {
								steps: f,
								flowLayout: m,
								flowEdgeLayout: g,
								initialFlowViewport: D,
								selectedClientKey: k,
								onSelectStep: ve,
								onFlowLayoutChange: ye,
								onFlowEdgeLayoutChange: be,
								onFlowViewportChange: V,
								onTransitionChange: xe,
								onAddStep: Se
							})
						]
					}),
					/* @__PURE__ */ G(T, {
						sx: {
							px: 3,
							py: 2,
							pb: 4
						},
						children: /* @__PURE__ */ K(B, {
							spacing: 2,
							children: [
								ie && /* @__PURE__ */ G(b, {
									severity: "warning",
									onClose: () => z(null),
									children: ie
								}),
								te && /* @__PURE__ */ G(Ie, { error: te }),
								ke && _e >= 0 ? /* @__PURE__ */ G(T, {
									ref: ge,
									sx: {
										border: 2,
										borderColor: "primary.main",
										borderRadius: 1.5,
										bgcolor: "background.paper",
										p: 2
									},
									children: /* @__PURE__ */ K(B, {
										spacing: 2,
										children: [
											/* @__PURE__ */ K(B, {
												direction: "row",
												alignItems: "center",
												justifyContent: "space-between",
												flexWrap: "wrap",
												gap: 1,
												children: [/* @__PURE__ */ G(H, {
													variant: "subtitle1",
													fontWeight: 600,
													children: a(J7.stepSettingsTitle, { stepName: ke.name?.trim() || a(X.untitledStep) })
												}), /* @__PURE__ */ K(B, {
													direction: "row",
													spacing: 1,
													children: [/* @__PURE__ */ G(E, {
														size: "small",
														variant: "outlined",
														startIcon: /* @__PURE__ */ G(Ft, {}),
														onClick: () => se(_e),
														children: a(J7.rules)
													}), /* @__PURE__ */ G(E, {
														size: "small",
														color: "error",
														variant: "outlined",
														startIcon: /* @__PURE__ */ G($e, {}),
														onClick: () => Ce(_e),
														children: a(J7.removeStep)
													})]
												})]
											}),
											/* @__PURE__ */ K(B, {
												direction: {
													xs: "column",
													sm: "row"
												},
												spacing: 2,
												alignItems: { sm: "flex-start" },
												flexWrap: "wrap",
												children: [
													/* @__PURE__ */ G(Ee, {
														label: a(J7.stepName),
														value: ke.name,
														onChange: (e) => we(_e, { name: e.target.value }),
														size: "small",
														inputProps: { maxLength: 80 },
														sx: { width: {
															xs: "100%",
															sm: 260
														} }
													}),
													/* @__PURE__ */ G(yg, {
														label: a(J7.color),
														swatches: Kp,
														value: Zp(ke.color),
														onChange: (e) => we(_e, { color: e }),
														size: 22
													}),
													q7
												]
											}),
											/* @__PURE__ */ K(me, {
												value: ke.actionType || "none",
												onChange: (e) => Te(_e, e.target.value),
												children: [
													/* @__PURE__ */ G(L, {
														value: Xd,
														control: /* @__PURE__ */ G(pe, { size: "small" }),
														label: a(J7.noAction)
													}),
													/* @__PURE__ */ K(ne, {
														component: "fieldset",
														variant: "standard",
														sx: { mt: .5 },
														children: [/* @__PURE__ */ G(re, {
															component: "legend",
															sx: {
																typography: "caption",
																color: "text.secondary"
															},
															children: a(J7.publishActionLegend)
														}), /* @__PURE__ */ G(T, {
															sx: {
																display: "flex",
																flexWrap: "wrap",
																gap: .5,
																pl: .5,
																pt: .25
															},
															children: ef.map((e) => /* @__PURE__ */ G(L, {
																value: e.value,
																control: /* @__PURE__ */ G(pe, { size: "small" }),
																label: a(e.label),
																disabled: e.requiresStaging && !j,
																sx: { mr: 1.5 }
															}, e.value))
														})]
													}),
													/* @__PURE__ */ K(ne, {
														component: "fieldset",
														variant: "standard",
														sx: { mt: 1 },
														children: [/* @__PURE__ */ G(re, {
															component: "legend",
															sx: {
																typography: "caption",
																color: "text.secondary"
															},
															children: a(J7.otherActionsLegend)
														}), /* @__PURE__ */ G(T, {
															sx: {
																display: "flex",
																flexWrap: "wrap",
																gap: .5,
																pl: .5,
																pt: .25
															},
															children: tf.map((e) => /* @__PURE__ */ G(L, {
																value: e.value,
																control: /* @__PURE__ */ G(pe, { size: "small" }),
																label: a(e.label),
																sx: { mr: 1.5 }
															}, e.value))
														})]
													})
												]
											}),
											cf(ke.actionType) ? /* @__PURE__ */ G(H, {
												variant: "body2",
												color: "text.secondary",
												sx: { maxWidth: 420 },
												children: a(J7.archiveActionHint)
											}) : /* @__PURE__ */ K(ne, {
												size: "small",
												sx: { maxWidth: 360 },
												disabled: !ke.actionType || ke.actionType === "none",
												children: [/* @__PURE__ */ G(ae, {
													id: `success-step-label-${ke.clientKey}`,
													children: a(J7.successStep)
												}), /* @__PURE__ */ K(he, {
													labelId: `success-step-label-${ke.clientKey}`,
													label: a(J7.successStep),
													value: ke.actionSuccessStepClientKey || ke.actionSuccessStepId || "__none__",
													onChange: (e) => {
														let t = e.target.value;
														t === "__none__" ? we(_e, {
															actionSuccessStepClientKey: void 0,
															actionSuccessStepId: void 0
														}) : we(_e, {
															actionSuccessStepClientKey: t,
															actionSuccessStepId: void 0
														});
													},
													children: [/* @__PURE__ */ G(le, {
														value: Qd,
														children: a(J7.noSuccessStep)
													}), f.filter((e) => e.clientKey !== ke.clientKey).map((e) => /* @__PURE__ */ G(le, {
														value: e.clientKey,
														children: e.name?.trim() || a(X.untitledStep)
													}, e.clientKey))]
												})]
											})
										]
									})
								}) : /* @__PURE__ */ G(H, {
									variant: "body2",
									color: "text.secondary",
									children: a(J7.selectStepHint)
								}),
								/* @__PURE__ */ K(_, {
									disableGutters: !0,
									elevation: 0,
									sx: {
										border: 1,
										borderColor: "divider",
										borderRadius: 1
									},
									children: [/* @__PURE__ */ G(y, {
										expandIcon: /* @__PURE__ */ G(lt, {}),
										children: /* @__PURE__ */ G(H, {
											variant: "subtitle1",
											fontWeight: 600,
											children: a(J7.eventListeners)
										})
									}), /* @__PURE__ */ G(v, { children: /* @__PURE__ */ G(Dg, {
										steps: f,
										createListeners: ce,
										editListeners: de,
										onCreateListenersChange: ue,
										onEditListenersChange: fe
									}) })]
								})
							]
						})
					})
				]
			}),
			oe != null && f[oe] && /* @__PURE__ */ G(kg, {
				open: !0,
				stepName: f[oe].name?.trim() || a(X.step),
				roleRule: f[oe].roleRule ?? mf(),
				contentRule: f[oe].contentRule ?? hf(),
				onClose: () => se(null),
				onSave: (e, t) => {
					we(oe, {
						roleRule: e,
						contentRule: t
					}), se(null);
				}
			})
		]
	});
}, $7 = U({
	loadFailedList: {
		id: "org.rd.plugin.crafterwf.workflowsTab.loadFailedList",
		defaultMessage: "Unable to load workflows."
	},
	newWorkflowName: {
		id: "org.rd.plugin.crafterwf.workflowsTab.newWorkflowName",
		defaultMessage: "New Workflow"
	},
	createFailed: {
		id: "org.rd.plugin.crafterwf.workflowsTab.createFailed",
		defaultMessage: "Unable to create workflow."
	},
	loadFailed: {
		id: "org.rd.plugin.crafterwf.workflowsTab.loadFailed",
		defaultMessage: "Unable to load workflow."
	},
	deleteBlocked: {
		id: "org.rd.plugin.crafterwf.workflowsTab.deleteBlocked",
		defaultMessage: "This workflow has active packages. Archive or move packages before deleting the workflow."
	},
	confirmDelete: {
		id: "org.rd.plugin.crafterwf.workflowsTab.confirmDelete",
		defaultMessage: "Delete workflow \"{name}\"?"
	},
	deleteFailed: {
		id: "org.rd.plugin.crafterwf.workflowsTab.deleteFailed",
		defaultMessage: "Unable to delete workflow."
	},
	schemaMissing: {
		id: "org.rd.plugin.crafterwf.workflowsTab.schemaMissing",
		defaultMessage: "Install the database schema on the Admin tab before managing workflows."
	},
	heading: {
		id: "org.rd.plugin.crafterwf.workflowsTab.heading",
		defaultMessage: "Workflows"
	},
	refreshWorkflows: {
		id: "org.rd.plugin.crafterwf.workflowsTab.refreshWorkflows",
		defaultMessage: "Refresh workflows"
	},
	addWorkflow: {
		id: "org.rd.plugin.crafterwf.workflowsTab.addWorkflow",
		defaultMessage: "Add workflow"
	},
	loading: {
		id: "org.rd.plugin.crafterwf.workflowsTab.loading",
		defaultMessage: "Loading workflows…"
	},
	name: {
		id: "org.rd.plugin.crafterwf.workflowsTab.name",
		defaultMessage: "Name"
	},
	steps: {
		id: "org.rd.plugin.crafterwf.workflowsTab.steps",
		defaultMessage: "Steps"
	},
	packages: {
		id: "org.rd.plugin.crafterwf.workflowsTab.packages",
		defaultMessage: "Packages"
	},
	actions: {
		id: "org.rd.plugin.crafterwf.workflowsTab.actions",
		defaultMessage: "Actions"
	},
	empty: {
		id: "org.rd.plugin.crafterwf.workflowsTab.empty",
		defaultMessage: "No workflows yet. Click Add workflow to create one."
	},
	editWorkflow: {
		id: "org.rd.plugin.crafterwf.workflowsTab.editWorkflow",
		defaultMessage: "Edit workflow"
	},
	edit: {
		id: "org.rd.plugin.crafterwf.workflowsTab.edit",
		defaultMessage: "Edit"
	},
	deleteWorkflow: {
		id: "org.rd.plugin.crafterwf.workflowsTab.deleteWorkflow",
		defaultMessage: "Delete workflow"
	},
	saved: {
		id: "org.rd.plugin.crafterwf.workflowsTab.saved",
		defaultMessage: "Workflow saved."
	}
}), e9 = ({ schemaReady: e }) => {
	let t = ru(), { formatMessage: n } = W(), [r, i] = d(!1), [o, c] = d([]), [l, u] = d(), [f, p] = d(!1), [m, g] = d(!1), [_, v] = d(null), y = a(() => {
		e && t && (i(!0), u(void 0), lp(t).subscribe({
			next: (e) => {
				c(e.response.result.workflows || []), i(!1);
			},
			error(e) {
				console.error(e), u(e.response?.response ?? {
					code: "?",
					message: n($7.loadFailedList)
				}), i(!1);
			}
		}));
	}, [
		e,
		t,
		n
	]);
	s(() => {
		y();
	}, [y]);
	let b = (e) => {
		v(e), p(!0);
	}, x = () => {
		g(!0), dp(t, n($7.newWorkflowName)).subscribe({
			next: (e) => {
				g(!1), b(e.response.result), y();
			},
			error(e) {
				console.error(e), g(!1), u(e.response?.response ?? {
					code: "?",
					message: n($7.createFailed)
				});
			}
		});
	}, S = (e) => {
		g(!0), up(t, e).subscribe({
			next: (e) => {
				g(!1), b(e.response.result);
			},
			error(e) {
				console.error(e), g(!1), u(e.response?.response ?? {
					code: "?",
					message: n($7.loadFailed)
				});
			}
		});
	}, C = (e) => {
		e.packageCount > 0 ? Om(n($7.deleteBlocked)) : window.confirm(n($7.confirmDelete, { name: e.name })) && fp(t, e.id).subscribe({
			next: () => y(),
			error(e) {
				console.error(e), u(e.response?.response ?? {
					code: "?",
					message: n($7.deleteFailed)
				});
			}
		});
	};
	return e ? /* @__PURE__ */ K(T, {
		sx: {
			p: 2,
			display: "flex",
			flexDirection: "column",
			minHeight: 0,
			flex: 1
		},
		children: [
			/* @__PURE__ */ K(B, {
				direction: "row",
				justifyContent: "space-between",
				alignItems: "center",
				sx: { mb: 2 },
				children: [/* @__PURE__ */ G(H, {
					variant: "h6",
					children: n($7.heading)
				}), /* @__PURE__ */ K(B, {
					direction: "row",
					spacing: 1,
					children: [/* @__PURE__ */ G(Oe, {
						title: n(X.refresh),
						children: /* @__PURE__ */ G(R, {
							onClick: y,
							"aria-label": n($7.refreshWorkflows),
							children: /* @__PURE__ */ G(h, {})
						})
					}), /* @__PURE__ */ G(E, {
						variant: "contained",
						startIcon: /* @__PURE__ */ G(Pt, {}),
						onClick: x,
						disabled: m,
						children: n($7.addWorkflow)
					})]
				})]
			}),
			l && /* @__PURE__ */ G(Ie, { error: l }),
			r ? /* @__PURE__ */ K(B, {
				direction: "row",
				spacing: 1,
				alignItems: "center",
				children: [/* @__PURE__ */ G(M, { size: 20 }), /* @__PURE__ */ G(H, {
					variant: "body2",
					children: n($7.loading)
				})]
			}) : /* @__PURE__ */ G(be, {
				component: ue,
				variant: "outlined",
				sx: {
					flex: 1,
					minHeight: 0
				},
				children: /* @__PURE__ */ K(ve, {
					size: "small",
					stickyHeader: !0,
					children: [/* @__PURE__ */ G(xe, { children: /* @__PURE__ */ K(Ce, { children: [
						/* @__PURE__ */ G(V, { children: n($7.name) }),
						/* @__PURE__ */ G(V, {
							align: "right",
							children: n($7.steps)
						}),
						/* @__PURE__ */ G(V, {
							align: "right",
							children: n($7.packages)
						}),
						/* @__PURE__ */ G(V, {
							align: "right",
							children: n($7.actions)
						})
					] }) }), /* @__PURE__ */ G(ye, { children: o.length === 0 ? /* @__PURE__ */ G(Ce, { children: /* @__PURE__ */ G(V, {
						colSpan: 4,
						children: /* @__PURE__ */ G(H, {
							variant: "body2",
							color: "text.secondary",
							children: n($7.empty)
						})
					}) }) : o.map((e) => /* @__PURE__ */ K(Ce, {
						hover: !0,
						children: [
							/* @__PURE__ */ G(V, { children: /* @__PURE__ */ G(H, {
								variant: "body2",
								fontWeight: 600,
								children: e.name
							}) }),
							/* @__PURE__ */ G(V, {
								align: "right",
								children: e.stepCount
							}),
							/* @__PURE__ */ G(V, {
								align: "right",
								children: e.packageCount
							}),
							/* @__PURE__ */ K(V, {
								align: "right",
								children: [/* @__PURE__ */ G(Oe, {
									title: n($7.editWorkflow),
									children: /* @__PURE__ */ G(R, {
										size: "small",
										onClick: () => S(e.id),
										"aria-label": n($7.edit),
										children: /* @__PURE__ */ G(ze, { fontSize: "small" })
									})
								}), /* @__PURE__ */ G(Oe, {
									title: n($7.deleteWorkflow),
									children: /* @__PURE__ */ G(R, {
										size: "small",
										onClick: () => C(e),
										"aria-label": n(X.delete),
										disabled: e.packageCount > 0,
										children: /* @__PURE__ */ G($e, { fontSize: "small" })
									})
								})]
							})
						]
					}, e.id)) })]
				})
			}),
			_ && /* @__PURE__ */ G(Q7, {
				open: f,
				detail: _,
				onClose: () => {
					p(!1), v(null);
				},
				onSaved: () => {
					p(!1), v(null), y(), km(n($7.saved));
				}
			})
		]
	}) : /* @__PURE__ */ G(T, {
		sx: { p: 2 },
		children: /* @__PURE__ */ G(H, {
			variant: "body2",
			color: "text.secondary",
			children: n($7.schemaMissing)
		})
	});
}, t9 = U({
	allTargetTypes: {
		id: "org.rd.plugin.crafterwf.auditLogTab.allTargetTypes",
		defaultMessage: "All target types"
	},
	targetTypePackage: {
		id: "org.rd.plugin.crafterwf.auditLogTab.targetTypePackage",
		defaultMessage: "Package"
	},
	allOperations: {
		id: "org.rd.plugin.crafterwf.auditLogTab.allOperations",
		defaultMessage: "All operations"
	},
	operationPackageCreated: {
		id: "org.rd.plugin.crafterwf.auditLogTab.operationPackageCreated",
		defaultMessage: "Package created"
	},
	operationPackageStepChanged: {
		id: "org.rd.plugin.crafterwf.auditLogTab.operationPackageStepChanged",
		defaultMessage: "Package step changed"
	},
	operationPackageStepAction: {
		id: "org.rd.plugin.crafterwf.auditLogTab.operationPackageStepAction",
		defaultMessage: "Automatic step action"
	},
	operationPackageModified: {
		id: "org.rd.plugin.crafterwf.auditLogTab.operationPackageModified",
		defaultMessage: "Package modified"
	},
	loadFailed: {
		id: "org.rd.plugin.crafterwf.auditLogTab.loadFailed",
		defaultMessage: "Unable to load audit log."
	},
	heading: {
		id: "org.rd.plugin.crafterwf.auditLogTab.heading",
		defaultMessage: "Audit Log"
	},
	schemaMissing: {
		id: "org.rd.plugin.crafterwf.auditLogTab.schemaMissing",
		defaultMessage: "Install the workflow schema on the Admin tab first."
	},
	operation: {
		id: "org.rd.plugin.crafterwf.auditLogTab.operation",
		defaultMessage: "Operation"
	},
	targetType: {
		id: "org.rd.plugin.crafterwf.auditLogTab.targetType",
		defaultMessage: "Target type"
	},
	targetId: {
		id: "org.rd.plugin.crafterwf.auditLogTab.targetId",
		defaultMessage: "Target ID"
	},
	searchNote: {
		id: "org.rd.plugin.crafterwf.auditLogTab.searchNote",
		defaultMessage: "Search note"
	},
	apply: {
		id: "org.rd.plugin.crafterwf.auditLogTab.apply",
		defaultMessage: "Apply"
	},
	date: {
		id: "org.rd.plugin.crafterwf.auditLogTab.date",
		defaultMessage: "Date"
	},
	note: {
		id: "org.rd.plugin.crafterwf.auditLogTab.note",
		defaultMessage: "Note"
	},
	empty: {
		id: "org.rd.plugin.crafterwf.auditLogTab.empty",
		defaultMessage: "No audit entries found."
	}
}), n9 = [
	{
		value: "",
		label: t9.allTargetTypes
	},
	{
		value: "package",
		label: t9.targetTypePackage
	},
	{
		value: "workflow",
		label: X.workflow
	}
], r9 = [
	{
		value: "",
		label: t9.allOperations
	},
	{
		value: "package_created",
		label: t9.operationPackageCreated
	},
	{
		value: "package_step_changed",
		label: t9.operationPackageStepChanged
	},
	{
		value: "package_step_action",
		label: t9.operationPackageStepAction
	},
	{
		value: "package_modified",
		label: t9.operationPackageModified
	}
];
function i9(e, t) {
	if (!t) return "—";
	let n = new Date(t);
	return Number.isNaN(n.getTime()) ? t : e(n, {
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	});
}
function a9(e, t, n) {
	let r = e.find((e) => e.value && e.value === t);
	return r ? n(r.label) : t.replace(/_/g, " ");
}
var o9 = ({ schemaReady: e }) => {
	let t = ru(), { formatMessage: n, formatDate: r } = W(), [i, o] = d(!1), [c, l] = d([]), [u, f] = d(0), [p, m] = d(0), [g, _] = d(25), [v, y] = d(), [b, x] = d({
		username: "",
		operation: "",
		targetType: "",
		targetId: "",
		q: ""
	}), S = a(() => {
		e && t && (o(!0), y(void 0), Td(t, {
			...b,
			username: b.username || void 0,
			operation: b.operation || void 0,
			targetType: b.targetType || void 0,
			targetId: b.targetId || void 0,
			q: b.q || void 0,
			page: p + 1,
			pageSize: g
		}).subscribe({
			next: (e) => {
				let t = e.response.result;
				l(t.entries || []), f(t.total || 0), o(!1);
			},
			error(e) {
				console.error(e), y(e.response?.response ?? {
					code: "?",
					message: n(t9.loadFailed)
				}), o(!1);
			}
		}));
	}, [
		e,
		t,
		b,
		p,
		g,
		n
	]);
	s(() => {
		S();
	}, [S]);
	let C = (e, t) => {
		m(0), x((n) => ({
			...n,
			[e]: t
		}));
	};
	return /* @__PURE__ */ K(T, {
		sx: { p: 2 },
		children: [/* @__PURE__ */ K(B, {
			direction: "row",
			alignItems: "center",
			justifyContent: "space-between",
			sx: { mb: 2 },
			children: [/* @__PURE__ */ G(H, {
				variant: "subtitle1",
				children: n(t9.heading)
			}), /* @__PURE__ */ G(Oe, {
				title: n(X.refresh),
				children: /* @__PURE__ */ G("span", { children: /* @__PURE__ */ G(R, {
					onClick: S,
					disabled: i || !e,
					size: "small",
					children: /* @__PURE__ */ G(h, {})
				}) })
			})]
		}), e ? /* @__PURE__ */ K(Ze, { children: [
			/* @__PURE__ */ K(B, {
				direction: {
					xs: "column",
					md: "row"
				},
				spacing: 2,
				sx: { mb: 2 },
				children: [
					/* @__PURE__ */ G(Ee, {
						label: n(X.user),
						size: "small",
						value: b.username || "",
						onChange: (e) => C("username", e.target.value),
						sx: { minWidth: 160 }
					}),
					/* @__PURE__ */ K(ne, {
						size: "small",
						sx: { minWidth: 180 },
						children: [/* @__PURE__ */ G(ae, { children: n(t9.operation) }), /* @__PURE__ */ G(he, {
							label: n(t9.operation),
							value: b.operation || "",
							onChange: (e) => C("operation", e.target.value),
							children: r9.map((e) => /* @__PURE__ */ G(le, {
								value: e.value,
								children: n(e.label)
							}, e.value || "all"))
						})]
					}),
					/* @__PURE__ */ K(ne, {
						size: "small",
						sx: { minWidth: 160 },
						children: [/* @__PURE__ */ G(ae, { children: n(t9.targetType) }), /* @__PURE__ */ G(he, {
							label: n(t9.targetType),
							value: b.targetType || "",
							onChange: (e) => C("targetType", e.target.value),
							children: n9.map((e) => /* @__PURE__ */ G(le, {
								value: e.value,
								children: n(e.label)
							}, e.value || "all"))
						})]
					}),
					/* @__PURE__ */ G(Ee, {
						label: n(t9.targetId),
						size: "small",
						value: b.targetId || "",
						onChange: (e) => C("targetId", e.target.value),
						sx: { minWidth: 220 }
					}),
					/* @__PURE__ */ G(Ee, {
						label: n(t9.searchNote),
						size: "small",
						value: b.q || "",
						onChange: (e) => C("q", e.target.value),
						sx: {
							flex: 1,
							minWidth: 200
						}
					}),
					/* @__PURE__ */ G(E, {
						variant: "outlined",
						onClick: S,
						disabled: i,
						children: n(t9.apply)
					})
				]
			}),
			v && /* @__PURE__ */ G(H, {
				color: "error",
				sx: { mb: 2 },
				children: v.message
			}),
			/* @__PURE__ */ K(ue, {
				variant: "outlined",
				children: [/* @__PURE__ */ G(be, { children: /* @__PURE__ */ K(ve, {
					size: "small",
					children: [/* @__PURE__ */ G(xe, { children: /* @__PURE__ */ K(Ce, { children: [
						/* @__PURE__ */ G(V, { children: n(t9.date) }),
						/* @__PURE__ */ G(V, { children: n(X.user) }),
						/* @__PURE__ */ G(V, { children: n(t9.operation) }),
						/* @__PURE__ */ G(V, { children: n(t9.targetType) }),
						/* @__PURE__ */ G(V, { children: n(t9.targetId) }),
						/* @__PURE__ */ G(V, { children: n(t9.note) })
					] }) }), /* @__PURE__ */ G(ye, { children: i ? /* @__PURE__ */ G(Ce, { children: /* @__PURE__ */ G(V, {
						colSpan: 6,
						align: "center",
						sx: { py: 4 },
						children: /* @__PURE__ */ G(M, { size: 24 })
					}) }) : c.length === 0 ? /* @__PURE__ */ G(Ce, { children: /* @__PURE__ */ G(V, {
						colSpan: 6,
						align: "center",
						sx: { py: 4 },
						children: /* @__PURE__ */ G(H, {
							color: "text.secondary",
							children: n(t9.empty)
						})
					}) }) : c.map((e) => /* @__PURE__ */ K(Ce, {
						hover: !0,
						children: [
							/* @__PURE__ */ G(V, {
								sx: { whiteSpace: "nowrap" },
								children: i9(r, e.createdOn)
							}),
							/* @__PURE__ */ G(V, { children: e.username }),
							/* @__PURE__ */ G(V, { children: a9(r9, e.operation, n) }),
							/* @__PURE__ */ G(V, { children: a9(n9, e.targetType, n) }),
							/* @__PURE__ */ G(V, {
								sx: {
									fontFamily: "monospace",
									fontSize: "0.75rem",
									maxWidth: 220,
									overflow: "hidden",
									textOverflow: "ellipsis"
								},
								children: e.targetId
							}),
							/* @__PURE__ */ G(V, { children: e.note || "—" })
						]
					}, e.id)) })]
				}) }), /* @__PURE__ */ G(Se, {
					component: "div",
					count: u,
					page: p,
					onPageChange: (e, t) => m(t),
					rowsPerPage: g,
					onRowsPerPageChange: (e) => {
						_(parseInt(e.target.value, 10)), m(0);
					},
					rowsPerPageOptions: [
						10,
						25,
						50,
						100
					],
					labelRowsPerPage: n(X.rowsPerPage),
					labelDisplayedRows: ({ from: e, to: t, count: r }) => n(X.displayedRows, {
						from: e,
						to: t,
						count: r
					})
				})]
			})
		] }) : /* @__PURE__ */ G(H, {
			color: "text.secondary",
			children: n(t9.schemaMissing)
		})]
	});
}, s9 = U({ projectToolsTitle: {
	id: "org.rd.plugin.crafterwf.projectTools.title",
	defaultMessage: "Crafter Workflow"
} }), c9 = U({
	workflowsTab: {
		id: "org.rd.plugin.crafterwf.projectToolsConfiguration.workflowsTab",
		defaultMessage: "Workflows"
	},
	auditLogTab: {
		id: "org.rd.plugin.crafterwf.projectToolsConfiguration.auditLogTab",
		defaultMessage: "Audit Log"
	},
	adminTab: {
		id: "org.rd.plugin.crafterwf.projectToolsConfiguration.adminTab",
		defaultMessage: "Admin"
	}
});
function l9(e) {
	return typeof e.onMinimize == "function" || e.mountMode === "page";
}
function u9() {
	let e = ru(), { formatMessage: t } = W(), [n, r] = d("workflows"), [i, o] = d(!1), [c, l] = d();
	s(() => {
		if (!e) return;
		l(void 0);
		let n = sp(e).subscribe({
			next: (e) => {
				let t = !!e.response.result?.installed;
				o(t), t || r("admin");
			},
			error(e) {
				console.error(e), l(e.response?.response ?? {
					code: "?",
					message: t(X.workflowDatabaseStatusReadFailed)
				});
			}
		});
		return () => n.unsubscribe();
	}, [e]);
	let u = (e, t) => {
		r(t);
	}, f = a(() => {
		o(!0);
	}, []);
	return /* @__PURE__ */ K(T, {
		sx: {
			display: "flex",
			flexDirection: "column",
			minHeight: 0,
			flex: 1,
			height: "100%"
		},
		children: [/* @__PURE__ */ K(T, {
			sx: {
				flexShrink: 0,
				px: 2,
				pt: 1.5,
				borderBottom: 1,
				borderColor: "divider"
			},
			children: [/* @__PURE__ */ G(H, {
				variant: "h6",
				sx: { mb: 1 },
				children: t(s9.projectToolsTitle)
			}), /* @__PURE__ */ K(Te, {
				value: n,
				onChange: u,
				variant: "scrollable",
				scrollButtons: "auto",
				children: [
					/* @__PURE__ */ G(_e, {
						label: t(c9.workflowsTab),
						value: "workflows",
						disabled: !i
					}),
					/* @__PURE__ */ G(_e, {
						label: t(c9.auditLogTab),
						value: "audit",
						disabled: !i
					}),
					/* @__PURE__ */ G(_e, {
						label: t(c9.adminTab),
						value: "admin"
					})
				]
			})]
		}), /* @__PURE__ */ K(T, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflow: "auto"
			},
			children: [
				c && /* @__PURE__ */ G(T, {
					sx: {
						px: 2,
						pt: 2
					},
					children: /* @__PURE__ */ G(Ie, { error: c })
				}),
				n === "admin" && /* @__PURE__ */ G(gg, { onSchemaReady: f }),
				n === "workflows" && /* @__PURE__ */ G(e9, { schemaReady: i }),
				n === "audit" && /* @__PURE__ */ G(o9, { schemaReady: i })
			]
		})]
	});
}
function d9(e) {
	return l9(e) ? /* @__PURE__ */ G(u9, {}) : /* @__PURE__ */ G(T, {
		sx: { p: 2 },
		children: /* @__PURE__ */ G(u9, {})
	});
}
// crafterwf-widget-bundle/i18n/translations/de.json
var f9 = {
	"org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.noPreviewPage": "Öffnen Sie eine Seite in der Vorschau, um aktive Workflows zu sehen",
	"org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.noWorkflowsConfigured": "Für dieses Projekt sind noch keine Workflows konfiguriert. Sie können einen Workflow unter Projektwerkzeuge → Crafter Workflow erstellen.",
	"org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.packageCount": "{count, plural, one {# Paket} other {# Pakete}}",
	"org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogText": "Wählen Sie einen Workflow für diese Seite. Im ersten Schritt wird ein neues Paket mit diesem Inhalt angelegt.",
	"org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogTitle": "Workflow starten",
	"org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.startWorkflowFailed": "Workflow konnte nicht gestartet werden. Prüfen Sie Projektwerkzeuge → Workflows und versuchen Sie es erneut.",
	"org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.title": "Seitenpakete",
	"org.rd.plugin.crafterwf.activeWorkflowsToolbarButton.tooltipWithPackages": "{title}: {count, plural, =0 {Workflow für diese Seite starten} one {# aktives Paket auf dieser Seite} other {# aktive Pakete auf dieser Seite}}",
	"org.rd.plugin.crafterwf.apiError.INTERNAL_ERROR": "Bei der Anfrage ist ein unerwarteter Fehler aufgetreten.",
	"org.rd.plugin.crafterwf.apiError.INVALID_PARAMETER": "Der Wert {name} hat ein ungültiges Format.",
	"org.rd.plugin.crafterwf.apiError.MISSING_PARAMETER": "In der Anfrage fehlt der Wert {name}.",
	"org.rd.plugin.crafterwf.apiError.PACKAGE_NOT_FOUND": "Das Paket existiert nicht mehr.",
	"org.rd.plugin.crafterwf.apiError.unknown": "Die Anfrage ist fehlgeschlagen. Referenz: {requestId}",
	"org.rd.plugin.crafterwf.attachedContentItemRow.dependencies": "Abhängigkeiten",
	"org.rd.plugin.crafterwf.attachedContentItemRow.history": "Verlauf",
	"org.rd.plugin.crafterwf.attachedContentItemRow.preview": "Vorschau",
	"org.rd.plugin.crafterwf.attachedContentItemRow.previewItem": "Vorschau des Elements",
	"org.rd.plugin.crafterwf.attachedContentItemRow.remove": "Entfernen",
	"org.rd.plugin.crafterwf.attachedContentItemRow.removeItem": "Element entfernen",
	"org.rd.plugin.crafterwf.attachedContentItemRow.selectItem": "{itemName} auswählen",
	"org.rd.plugin.crafterwf.attachedContentItemRow.viewItemDependencies": "Abhängigkeiten des Elements anzeigen",
	"org.rd.plugin.crafterwf.attachedContentItemRow.viewItemHistory": "Verlauf des Elements anzeigen",
	"org.rd.plugin.crafterwf.attachmentUtils.attachment": "Anhang",
	"org.rd.plugin.crafterwf.auditLogTab.allOperations": "Alle Vorgänge",
	"org.rd.plugin.crafterwf.auditLogTab.allTargetTypes": "Alle Zieltypen",
	"org.rd.plugin.crafterwf.auditLogTab.apply": "Anwenden",
	"org.rd.plugin.crafterwf.auditLogTab.date": "Datum",
	"org.rd.plugin.crafterwf.auditLogTab.empty": "Keine Audit-Einträge gefunden.",
	"org.rd.plugin.crafterwf.auditLogTab.heading": "Audit-Log",
	"org.rd.plugin.crafterwf.auditLogTab.loadFailed": "Das Audit-Log konnte nicht geladen werden.",
	"org.rd.plugin.crafterwf.auditLogTab.note": "Notiz",
	"org.rd.plugin.crafterwf.auditLogTab.operation": "Vorgang",
	"org.rd.plugin.crafterwf.auditLogTab.operationPackageCreated": "Paket erstellt",
	"org.rd.plugin.crafterwf.auditLogTab.operationPackageModified": "Paket geändert",
	"org.rd.plugin.crafterwf.auditLogTab.operationPackageStepAction": "Automatische Schrittaktion",
	"org.rd.plugin.crafterwf.auditLogTab.operationPackageStepChanged": "Schritt des Pakets geändert",
	"org.rd.plugin.crafterwf.auditLogTab.schemaMissing": "Installieren Sie zuerst das Workflow-Schema im Tab „Admin“.",
	"org.rd.plugin.crafterwf.auditLogTab.searchNote": "Notiz durchsuchen",
	"org.rd.plugin.crafterwf.auditLogTab.targetId": "Ziel-ID",
	"org.rd.plugin.crafterwf.auditLogTab.targetType": "Zieltyp",
	"org.rd.plugin.crafterwf.auditLogTab.targetTypePackage": "Paket",
	"org.rd.plugin.crafterwf.board.addPackage": "Paket hinzufügen",
	"org.rd.plugin.crafterwf.board.addPackageAriaLabel": "Paket hinzufügen",
	"org.rd.plugin.crafterwf.board.automaticActions": "Automatische Aktionen",
	"org.rd.plugin.crafterwf.board.automaticActionsForStep": "Automatische Aktionen für {stepName}",
	"org.rd.plugin.crafterwf.board.confirm": "Bestätigen",
	"org.rd.plugin.crafterwf.board.confirmArchiveStepAction": "Wenn Sie <strong>{packageName}</strong> nach <strong>{stepName}</strong> verschieben, wird automatisch <strong>{actionLabel}</strong> ausgeführt. Das Paket wird vom Board entfernt.",
	"org.rd.plugin.crafterwf.board.confirmStepAction": "Wenn Sie <strong>{packageName}</strong> nach <strong>{stepName}</strong> verschieben, wird automatisch <strong>{actionLabel}</strong> auf die angehängten Inhalte des Pakets angewendet.",
	"org.rd.plugin.crafterwf.board.confirmStepActionTitle": "Automatische Schrittaktion bestätigen",
	"org.rd.plugin.crafterwf.board.continueQuestion": "Möchten Sie fortfahren?",
	"org.rd.plugin.crafterwf.board.create": "Erstellen",
	"org.rd.plugin.crafterwf.board.createPackageFailed": "Fehler beim Erstellen des Pakets. Details in der Browser-Konsole.",
	"org.rd.plugin.crafterwf.board.creating": "Wird erstellt…",
	"org.rd.plugin.crafterwf.board.defaultPackageTitle": "Neues Paket",
	"org.rd.plugin.crafterwf.board.filteredPackageCount": "{visible} von {total, plural, one {# Paket} other {# Paketen}}",
	"org.rd.plugin.crafterwf.board.movePackageFailed": "Fehler beim Verschieben des Pakets.",
	"org.rd.plugin.crafterwf.board.movePackageFailedDetailed": "Fehler beim Verschieben des Pakets. Details in der Browser-Konsole.",
	"org.rd.plugin.crafterwf.board.moving": "Wird verschoben…",
	"org.rd.plugin.crafterwf.board.myPackages": "Meine Pakete",
	"org.rd.plugin.crafterwf.board.myResponsibility": "Meine Zuständigkeit",
	"org.rd.plugin.crafterwf.board.newPackage": "Neues Paket",
	"org.rd.plugin.crafterwf.board.noStepSelected": "Kein Workflow-Schritt ausgewählt",
	"org.rd.plugin.crafterwf.board.packageCount": "{total, plural, one {# Paket} other {# Pakete}}",
	"org.rd.plugin.crafterwf.board.refreshBoard": "Board aktualisieren",
	"org.rd.plugin.crafterwf.board.responsibleForStep": "Sie sind zuständig für {stepName}",
	"org.rd.plugin.crafterwf.board.roleSatisfiesStepRule": "Ihre Rolle erfüllt die Rollenregel dieses Schritts",
	"org.rd.plugin.crafterwf.board.siteNotAvailable": "Projekt ist nicht verfügbar",
	"org.rd.plugin.crafterwf.boardCard.attachments": "Anhänge",
	"org.rd.plugin.crafterwf.boardCard.cancelTitleEdit": "Titelbearbeitung abbrechen",
	"org.rd.plugin.crafterwf.boardCard.packageTitle": "Paketname",
	"org.rd.plugin.crafterwf.boardCard.renamePackage": "Paket umbenennen",
	"org.rd.plugin.crafterwf.boardCard.saveTitle": "Titel speichern",
	"org.rd.plugin.crafterwf.cardActions.actions": "Aktionen",
	"org.rd.plugin.crafterwf.cardActions.archivePackage": "Paket archivieren",
	"org.rd.plugin.crafterwf.cardActions.existingContent": "Vorhandener Inhalt",
	"org.rd.plugin.crafterwf.cardActions.newComponent": "Neue Komponente",
	"org.rd.plugin.crafterwf.cardActions.newPage": "Neue Seite",
	"org.rd.plugin.crafterwf.cardActions.packageActions": "Paketaktionen",
	"org.rd.plugin.crafterwf.cardDetails.cancelDescriptionEdit": "Beschreibungsbearbeitung abbrechen",
	"org.rd.plugin.crafterwf.cardDetails.comments": "Kommentare",
	"org.rd.plugin.crafterwf.cardDetails.documentsAndAssets": "Dokumente & Dateien",
	"org.rd.plugin.crafterwf.cardDetails.dueDate": "Fälligkeitsdatum",
	"org.rd.plugin.crafterwf.cardDetails.dueOn": "Fällig am {dueOn}",
	"org.rd.plugin.crafterwf.cardDetails.editDescription": "Beschreibung bearbeiten",
	"org.rd.plugin.crafterwf.cardDetails.noFileAttachments": "Keine Dateianhänge.",
	"org.rd.plugin.crafterwf.cardDetails.noLinkedContentItems": "Keine verknüpften Inhaltselemente.",
	"org.rd.plugin.crafterwf.cardDetails.otherContentType": "Sonstige",
	"org.rd.plugin.crafterwf.cardDetails.packageDescription": "Paketbeschreibung",
	"org.rd.plugin.crafterwf.cardDetails.relatedContent": "Zugehörige Inhalte",
	"org.rd.plugin.crafterwf.cardDetails.removeAttachment": "Anhang entfernen",
	"org.rd.plugin.crafterwf.cardDetails.saveDescription": "Beschreibung speichern",
	"org.rd.plugin.crafterwf.colorSwatchPicker.color": "Farbe",
	"org.rd.plugin.crafterwf.colorSwatchPicker.labeledColor": "{label}: {color}",
	"org.rd.plugin.crafterwf.colors.amber": "Bernstein",
	"org.rd.plugin.crafterwf.colors.blue": "Blau",
	"org.rd.plugin.crafterwf.colors.cyan": "Cyan",
	"org.rd.plugin.crafterwf.colors.graphite": "Graphit",
	"org.rd.plugin.crafterwf.colors.green": "Grün",
	"org.rd.plugin.crafterwf.colors.indigo": "Indigo",
	"org.rd.plugin.crafterwf.colors.lime": "Limette",
	"org.rd.plugin.crafterwf.colors.orange": "Orange",
	"org.rd.plugin.crafterwf.colors.pink": "Pink",
	"org.rd.plugin.crafterwf.colors.purple": "Lila",
	"org.rd.plugin.crafterwf.colors.red": "Rot",
	"org.rd.plugin.crafterwf.colors.teal": "Petrol",
	"org.rd.plugin.crafterwf.commentMentionInput.loadingUsers": "Benutzer werden geladen…",
	"org.rd.plugin.crafterwf.commentMentionInput.noMatchingUsers": "Keine passenden Benutzer",
	"org.rd.plugin.crafterwf.commentMentionInput.noUsersAvailable": "Keine Benutzer verfügbar",
	"org.rd.plugin.crafterwf.commentMentionInput.placeholder": "Kommentar hinzufügen… Mit @ erwähnen Sie jemanden",
	"org.rd.plugin.crafterwf.commentMentionInput.sendComment": "Kommentar senden",
	"org.rd.plugin.crafterwf.commentsSection.noCommentsIncludingArchived": "Keine Kommentare (einschließlich archivierter).",
	"org.rd.plugin.crafterwf.commentsSection.noCommentsYet": "Noch keine Kommentare.",
	"org.rd.plugin.crafterwf.commentsSection.unknownAuthor": "Unbekannt",
	"org.rd.plugin.crafterwf.commentsSection.userWithId": "Benutzer #{userId}",
	"org.rd.plugin.crafterwf.common.addDueDate": "Fälligkeitsdatum hinzufügen",
	"org.rd.plugin.crafterwf.common.archive": "Archivieren",
	"org.rd.plugin.crafterwf.common.archived": "Archiviert",
	"org.rd.plugin.crafterwf.common.cancel": "Abbrechen",
	"org.rd.plugin.crafterwf.common.close": "Schließen",
	"org.rd.plugin.crafterwf.common.delete": "Löschen",
	"org.rd.plugin.crafterwf.common.description": "Beschreibung",
	"org.rd.plugin.crafterwf.common.displayedRows": "{from}-{to} von {count}",
	"org.rd.plugin.crafterwf.common.hideArchived": "Archivierte ausblenden",
	"org.rd.plugin.crafterwf.common.refresh": "Aktualisieren",
	"org.rd.plugin.crafterwf.common.reopen": "Wieder öffnen",
	"org.rd.plugin.crafterwf.common.resolve": "Erledigen",
	"org.rd.plugin.crafterwf.common.resolved": "Erledigt",
	"org.rd.plugin.crafterwf.common.restore": "Wiederherstellen",
	"org.rd.plugin.crafterwf.common.rowsPerPage": "Zeilen pro Seite:",
	"org.rd.plugin.crafterwf.common.save": "Speichern",
	"org.rd.plugin.crafterwf.common.search": "Suche",
	"org.rd.plugin.crafterwf.common.showArchived": "Archivierte anzeigen",
	"org.rd.plugin.crafterwf.common.step": "Schritt",
	"org.rd.plugin.crafterwf.common.title": "Titel",
	"org.rd.plugin.crafterwf.common.unknownError": "Unbekannter Fehler. Details in der Browser-Konsole.",
	"org.rd.plugin.crafterwf.common.untitledStep": "Unbenannter Schritt",
	"org.rd.plugin.crafterwf.common.user": "Benutzer",
	"org.rd.plugin.crafterwf.common.workflow": "Workflow",
	"org.rd.plugin.crafterwf.common.workflowDatabaseStatusReadFailed": "Der Status der Workflow-Datenbank konnte nicht gelesen werden.",
	"org.rd.plugin.crafterwf.contentAttachFeedPanel.emptyFeed": "In diesem Feed gibt es derzeit nichts anzuzeigen.",
	"org.rd.plugin.crafterwf.contentAttachFeedPanel.refreshFeed": "Feed aktualisieren",
	"org.rd.plugin.crafterwf.contentAttachFeeds.modifiedAt": "Geändert · {when}",
	"org.rd.plugin.crafterwf.contentAttachFeeds.recentActivity": "{action, select, CREATE {Erstellt} UPDATE {Aktualisiert} MOVE {Verschoben} other {{actionName}}}",
	"org.rd.plugin.crafterwf.contentAttachFeeds.recentActivityAt": "{action, select, CREATE {Erstellt} UPDATE {Aktualisiert} MOVE {Verschoben} other {{actionName}}} · {when}",
	"org.rd.plugin.crafterwf.contentAttachFeeds.unpublished": "Unveröffentlicht",
	"org.rd.plugin.crafterwf.contentCommentsPanel.loadError": "Kommentare konnten nicht geladen werden.",
	"org.rd.plugin.crafterwf.contentCommentsPanel.noContentInPreview": "Öffnen Sie einen Inhalt in der Vorschau, um Kommentare zu sehen.",
	"org.rd.plugin.crafterwf.contentCommentsPanel.pageComments": "Seitenkommentare",
	"org.rd.plugin.crafterwf.contentCommentsPanel.workflowCards": "Workflow-Karten",
	"org.rd.plugin.crafterwf.contentCommentsToolbarButton.noPageInPreview": "Öffnen Sie eine Seite in der Vorschau, um Kommentare zu sehen",
	"org.rd.plugin.crafterwf.contentCommentsToolbarButton.title": "Kommentare",
	"org.rd.plugin.crafterwf.contentSearchAttachDialog.attach": "{count, plural, =0 {Anhängen} one {Anhängen (#)} other {Anhängen (#)}}",
	"org.rd.plugin.crafterwf.contentSearchAttachDialog.dialogTitle": "Vorhandenen Inhalt hinzufügen",
	"org.rd.plugin.crafterwf.contentSearchAttachDialog.recentActivity": "Meine letzten Aktivitäten",
	"org.rd.plugin.crafterwf.contentSearchAttachDialog.recentActivityDescription": "Hier finden Sie Ihre zuletzt erstellten oder bearbeiteten Seiten und Komponenten. Wählen Sie die Elemente aus, die Sie dem Paket hinzufügen möchten.",
	"org.rd.plugin.crafterwf.contentSearchAttachDialog.recentActivityError": "Ihre letzten Aktivitäten konnten nicht geladen werden.",
	"org.rd.plugin.crafterwf.contentSearchAttachDialog.searchSelectionHint": "{count, plural, one {# Element} other {# Elemente}} ausgewählt, mit „Anhängen“ zum Paket hinzufügen",
	"org.rd.plugin.crafterwf.contentSearchAttachDialog.unpublishedWork": "Unveröffentlichte Arbeit",
	"org.rd.plugin.crafterwf.contentSearchAttachDialog.unpublishedWorkDescription": "Hier finden Sie noch nicht veröffentlichte Inhalte. Fassen Sie Ihre abgeschlossenen Arbeiten in einem Paket zusammen.",
	"org.rd.plugin.crafterwf.contentSearchAttachDialog.unpublishedWorkError": "Unveröffentlichte Arbeit konnte nicht geladen werden.",
	"org.rd.plugin.crafterwf.generalTab.install": "Installieren",
	"org.rd.plugin.crafterwf.generalTab.installed": "Installiert",
	"org.rd.plugin.crafterwf.generalTab.workflowDatabase": "Workflow-Datenbank:",
	"org.rd.plugin.crafterwf.mentionHighlight.noRolesOnSite": "Keine Rollen in diesem Projekt",
	"org.rd.plugin.crafterwf.notificationNavigation.open": "Öffnen",
	"org.rd.plugin.crafterwf.notificationNavigation.targetContent": "Inhalt",
	"org.rd.plugin.crafterwf.notificationNavigation.targetWorkflowPackage": "Workflow-Paket",
	"org.rd.plugin.crafterwf.notificationsPanel.delivery": "Zustellung",
	"org.rd.plugin.crafterwf.notificationsPanel.deliveryDailySummary": "Tägliche Zusammenfassung (demnächst)",
	"org.rd.plugin.crafterwf.notificationsPanel.deliveryImmediate": "Sofort",
	"org.rd.plugin.crafterwf.notificationsPanel.emailDelivery": "E-Mail-Zustellung",
	"org.rd.plugin.crafterwf.notificationsPanel.emailDeliveryDescription": "Für den E-Mail-Versand werden dieselben SMTP-Einstellungen wie für Veröffentlichungs- und Prüfbenachrichtigungen von Crafter Studio verwendet. Erwähnungen erhalten eigene HTML-E-Mail-Vorlagen.",
	"org.rd.plugin.crafterwf.notificationsPanel.loadNotificationsError": "Benachrichtigungen konnten nicht geladen werden.",
	"org.rd.plugin.crafterwf.notificationsPanel.loadSettingsError": "E-Mail-Einstellungen konnten nicht geladen werden.",
	"org.rd.plugin.crafterwf.notificationsPanel.noNotifications": "Keine Benachrichtigungen.",
	"org.rd.plugin.crafterwf.notificationsPanel.openInInspectMode": "Im Inspektionsmodus öffnen",
	"org.rd.plugin.crafterwf.notificationsPanel.saveEmailSettings": "E-Mail-Einstellungen speichern",
	"org.rd.plugin.crafterwf.notificationsPanel.saveSettingsError": "E-Mail-Einstellungen konnten nicht gespeichert werden.",
	"org.rd.plugin.crafterwf.notificationsPanel.saving": "Wird gespeichert…",
	"org.rd.plugin.crafterwf.notificationsPanel.sendEmail": "E-Mail für Workflow-Benachrichtigungen senden",
	"org.rd.plugin.crafterwf.notificationsPanel.summaryTime": "Uhrzeit der Zusammenfassung",
	"org.rd.plugin.crafterwf.notificationsPanel.summaryTimeHelper": "Die tägliche E-Mail-Zusammenfassung ist noch nicht verfügbar. Bis sie implementiert ist, werden Benachrichtigungen sofort per E-Mail versendet.",
	"org.rd.plugin.crafterwf.notificationsToolbarButton.title": "Benachrichtigungen",
	"org.rd.plugin.crafterwf.packageAuditTrailSection.auditTrail": "Audit-Log",
	"org.rd.plugin.crafterwf.packageAuditTrailSection.date": "Datum",
	"org.rd.plugin.crafterwf.packageAuditTrailSection.loadFailed": "Audit-Log konnte nicht geladen werden.",
	"org.rd.plugin.crafterwf.packageAuditTrailSection.noEntries": "Keine Audit-Einträge für dieses Paket.",
	"org.rd.plugin.crafterwf.packageAuditTrailSection.note": "Notiz",
	"org.rd.plugin.crafterwf.packageAuditTrailSection.operation": "Vorgang",
	"org.rd.plugin.crafterwf.packageAuditTrailSection.packageAuditTrail": "Audit-Log des Pakets",
	"org.rd.plugin.crafterwf.packageAuditTrailSection.rowsPerPage": "Zeilen:",
	"org.rd.plugin.crafterwf.packageAuditTrailSection.unknownUser": "unbekannt",
	"org.rd.plugin.crafterwf.projectTools.title": "Crafter Workflow",
	"org.rd.plugin.crafterwf.projectToolsConfiguration.adminTab": "Admin",
	"org.rd.plugin.crafterwf.projectToolsConfiguration.auditLogTab": "Audit-Log",
	"org.rd.plugin.crafterwf.projectToolsConfiguration.workflowsTab": "Workflows",
	"org.rd.plugin.crafterwf.recycleBinDialog.checkRestoreFailed": "Wiederherstellungspfad konnte nicht geprüft werden.",
	"org.rd.plugin.crafterwf.recycleBinDialog.clearFilter": "Filter zurücksetzen",
	"org.rd.plugin.crafterwf.recycleBinDialog.collisionText": "Beim Wiederherstellen wird <strong>{name}</strong> zurück an folgenden Ort verschoben:",
	"org.rd.plugin.crafterwf.recycleBinDialog.collisionTitle": "Pfad existiert bereits",
	"org.rd.plugin.crafterwf.recycleBinDialog.collisionWarning": "Dieser Pfad existiert bereits. Bestätigen Sie nur, wenn Sie das vorhandene Element überschreiben oder damit zusammenführen möchten.",
	"org.rd.plugin.crafterwf.recycleBinDialog.columnActions": "Aktionen",
	"org.rd.plugin.crafterwf.recycleBinDialog.columnBinned": "In den Papierkorb verschoben",
	"org.rd.plugin.crafterwf.recycleBinDialog.columnCreated": "Erstellt",
	"org.rd.plugin.crafterwf.recycleBinDialog.columnLastModified": "Zuletzt geändert",
	"org.rd.plugin.crafterwf.recycleBinDialog.columnLastState": "Letzter Status",
	"org.rd.plugin.crafterwf.recycleBinDialog.columnName": "Name",
	"org.rd.plugin.crafterwf.recycleBinDialog.empty": "Der Papierkorb ist leer",
	"org.rd.plugin.crafterwf.recycleBinDialog.filterPlaceholder": "Nach Name, Pfad, Benutzer, Status oder Datum filtern…",
	"org.rd.plugin.crafterwf.recycleBinDialog.heading": "Papierkorb",
	"org.rd.plugin.crafterwf.recycleBinDialog.itemCount": "{count, plural, one {# Element} other {# Elemente}}",
	"org.rd.plugin.crafterwf.recycleBinDialog.loadFailed": "Papierkorb konnte nicht geladen werden.",
	"org.rd.plugin.crafterwf.recycleBinDialog.newestFirst": "Neueste zuerst",
	"org.rd.plugin.crafterwf.recycleBinDialog.noMatches": "Keine Elemente entsprechen Ihrem Filter",
	"org.rd.plugin.crafterwf.recycleBinDialog.oldestFirst": "Älteste zuerst",
	"org.rd.plugin.crafterwf.recycleBinDialog.order": "Reihenfolge",
	"org.rd.plugin.crafterwf.recycleBinDialog.previewAriaLabel": "Vorschau von {name}",
	"org.rd.plugin.crafterwf.recycleBinDialog.previewTooltip": "Vorschau in Studio",
	"org.rd.plugin.crafterwf.recycleBinDialog.purgeAriaLabel": "{name} endgültig löschen",
	"org.rd.plugin.crafterwf.recycleBinDialog.purgeConfirm": "Endgültig löschen",
	"org.rd.plugin.crafterwf.recycleBinDialog.purgeFailed": "Element konnte nicht endgültig gelöscht werden. Prüfen Sie die Berechtigungen und versuchen Sie es erneut.",
	"org.rd.plugin.crafterwf.recycleBinDialog.purgeQuestion": "<strong>{name}</strong> endgültig löschen?",
	"org.rd.plugin.crafterwf.recycleBinDialog.purgeTitle": "Endgültig löschen?",
	"org.rd.plugin.crafterwf.recycleBinDialog.purgeTooltip": "Endgültig löschen",
	"org.rd.plugin.crafterwf.recycleBinDialog.purgeWarning": "Dies kann nicht rückgängig gemacht werden. Der Inhalt wird entfernt und der Eintrag im Papierkorb als endgültig gelöscht gekennzeichnet.",
	"org.rd.plugin.crafterwf.recycleBinDialog.restoreAnyway": "Trotzdem wiederherstellen",
	"org.rd.plugin.crafterwf.recycleBinDialog.restoreAriaLabel": "{name} wiederherstellen",
	"org.rd.plugin.crafterwf.recycleBinDialog.restoreFailed": "Element konnte nicht wiederhergestellt werden. Prüfen Sie die Berechtigungen und versuchen Sie es erneut.",
	"org.rd.plugin.crafterwf.recycleBinDialog.restoreTooltip": "Am ursprünglichen Pfad wiederherstellen",
	"org.rd.plugin.crafterwf.recycleBinDialog.sortBy": "Sortieren nach",
	"org.rd.plugin.crafterwf.recycleBinDialog.subheading": "Hier können Sie Metadaten prüfen, Inhalte in der Vorschau ansehen, wiederherstellen oder endgültig löschen.",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateDeleted": "Gelöscht",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateDisabled": "Deaktiviert",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateLive": "Live",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateLocked": "Gesperrt",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateModified": "Geändert",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateNew": "Neu",
	"org.rd.plugin.crafterwf.recycleBinDisplay.statePublishing": "Wird veröffentlicht",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateScheduled": "Geplant",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateStaged": "Im Staging",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateSubmitted": "Eingereicht",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateSubmittedToLive": "Zur Live-Veröffentlichung eingereicht",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateSubmittedToStaging": "Zur Staging-Veröffentlichung eingereicht",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateSystemProcessing": "Systemverarbeitung",
	"org.rd.plugin.crafterwf.recycleBinDisplay.stateUnpublished": "Unveröffentlicht",
	"org.rd.plugin.crafterwf.recycleBinSelectDialog.dialogTitle": "Elemente in den Papierkorb verschieben",
	"org.rd.plugin.crafterwf.recycleBinSelectDialog.moveToRecycleBin": "In den Papierkorb verschieben ({count})",
	"org.rd.plugin.crafterwf.recycleBinSelectDialog.recentDescription": "Elemente auswählen, die in den Papierkorb verschoben werden sollen",
	"org.rd.plugin.crafterwf.recycleBinSelectDialog.recentLoadFailed": "Ihre letzten Aktivitäten konnten nicht geladen werden.",
	"org.rd.plugin.crafterwf.recycleBinSelectDialog.recentTab": "Meine letzten Aktivitäten",
	"org.rd.plugin.crafterwf.recycleBinSelectDialog.unpublishedDescription": "Unveröffentlichte Inhalte auswählen, die in den Papierkorb verschoben werden sollen",
	"org.rd.plugin.crafterwf.recycleBinSelectDialog.unpublishedLoadFailed": "Unveröffentlichte Inhalte konnten nicht geladen werden.",
	"org.rd.plugin.crafterwf.recycleBinSelectDialog.unpublishedTab": "Unveröffentlichte Inhalte",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.binCurrentPage": "Aktuelle Seite in den Papierkorb verschieben",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.binFailed": "{count, plural, one {Element konnte} other {Elemente konnten}} nicht in den Papierkorb verschoben werden.",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.confirmCurrentText": "<strong>{path}</strong> in den Papierkorb verschieben? Sie können es später aus dem Papierkorb wiederherstellen.",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.confirmCurrentTitle": "In den Papierkorb verschieben?",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.confirmSelectedText": "Die ausgewählten Elemente werden in den Papierkorb verschoben und können später wiederhergestellt werden.",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.confirmSelectedTitle": "{count, plural, one {# Element} other {# Elemente}} in den Papierkorb verschieben?",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.moveToRecycleBin": "In den Papierkorb verschieben",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.noPreviewContent": "Öffnen Sie zuerst einen Inhalt in der Vorschau",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.noPreviewPage": "Öffnen Sie eine Seite in der Vorschau, um sie in den Papierkorb zu verschieben.",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.openRecycleBin": "Papierkorb öffnen",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.selectItems": "Mehrere Elemente in den Papierkorb verschieben",
	"org.rd.plugin.crafterwf.recycleBinToolbarButton.title": "Papierkorb",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.deleted": "Gelöscht",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.disabled": "Deaktiviert",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.live": "Live",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.locked": "Gesperrt",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.lockedBy": "Gesperrt von {username}",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.modified": "Geändert",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.new": "Neu",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.notInWorkflow": "Nicht im Workflow",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.publishing": "Wird veröffentlicht",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.scheduled": "Geplant",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.staged": "Im Staging",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.submitted": "Eingereicht",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.submittedToLive": "Zur Live-Veröffentlichung eingereicht",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.submittedToStaging": "Zur Staging-Veröffentlichung eingereicht",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.systemProcessing": "Systemverarbeitung",
	"org.rd.plugin.crafterwf.sandboxItemStateLabel.unpublished": "Unveröffentlicht",
	"org.rd.plugin.crafterwf.schemaInstallDialog.installComplete": "Installation abgeschlossen",
	"org.rd.plugin.crafterwf.schemaInstallDialog.installFailed": "Installation fehlgeschlagen",
	"org.rd.plugin.crafterwf.schemaInstallDialog.installIncomplete": "Die Schema-Installation wurde nicht abgeschlossen.",
	"org.rd.plugin.crafterwf.schemaInstallDialog.installRequestFailed": "Die Schema-Installation ist fehlgeschlagen. Prüfen Sie die Studio-Logs und die Datenbankberechtigungen.",
	"org.rd.plugin.crafterwf.schemaInstallDialog.installing": "Schema und Tabellen werden erstellt…",
	"org.rd.plugin.crafterwf.schemaInstallDialog.schemaReady": "Schema <strong>{schemaName}</strong> ist bereit (Version {version}).",
	"org.rd.plugin.crafterwf.schemaInstallDialog.title": "Workflow-Datenbank installieren",
	"org.rd.plugin.crafterwf.selectedContentSourcePanel.noContentSelected": "Noch kein Inhalt ausgewählt.",
	"org.rd.plugin.crafterwf.selectedContentSourcePanel.selectHint": "Wählen Sie Inhalte aus den Suchergebnissen aus. Mit den Kontrollkästchen können Sie mehrere Elemente zum Paket hinzufügen.",
	"org.rd.plugin.crafterwf.selectedContentSourcePanel.selectedCount": "{count, plural, one {# Element} other {# Elemente}} ausgewählt, zum Entfernen abwählen",
	"org.rd.plugin.crafterwf.selectedContentSourcePanel.selectedSource": "Ausgewählte Quelle",
	"org.rd.plugin.crafterwf.stepActions.archivePackage": "Paket archivieren",
	"org.rd.plugin.crafterwf.stepActions.none": "Keine",
	"org.rd.plugin.crafterwf.stepActions.publishLive": "Auf Live veröffentlichen",
	"org.rd.plugin.crafterwf.stepActions.publishStaging": "Auf Staging veröffentlichen",
	"org.rd.plugin.crafterwf.stepRules.contentRuleBlocked": "Die Inhalte des Pakets sind in diesem Schritt nicht zulässig",
	"org.rd.plugin.crafterwf.stepRules.roleRuleBlocked": "Ihre Rolle darf keine Pakete in diesen Schritt verschieben",
	"org.rd.plugin.crafterwf.studioItemActions.untitled": "Ohne Titel",
	"org.rd.plugin.crafterwf.studioItemPreview.loadContentFailed": "// Fehler beim Laden des Inhalts: {message}",
	"org.rd.plugin.crafterwf.studioItemPreview.unknownError": "Unbekannter Fehler",
	"org.rd.plugin.crafterwf.workflowApi.stepActionFailed": "Die Schritt-Aktion ist fehlgeschlagen. Das Paket wurde in den vorherigen Schritt zurückverschoben.",
	"org.rd.plugin.crafterwf.workflowApi.transitionBlocked": "Pakete können nicht direkt in diesen Schritt verschoben werden",
	"org.rd.plugin.crafterwf.workflowBypassDialog.blockedText": "Dieser Inhalt gehört zu einem Workflow und kann nicht außerhalb des Workflows {action, select, reject {abgelehnt} other {veröffentlicht}} werden.",
	"org.rd.plugin.crafterwf.workflowBypassDialog.blockedTitle": "{action, select, request_publish {Einreichen} reject {Ablehnen} other {Veröffentlichen}} nicht möglich",
	"org.rd.plugin.crafterwf.workflowBypassDialog.checkingText": "Es wird geprüft, ob sich dieser Inhalt in einem aktiven Workflow-Paket befindet…",
	"org.rd.plugin.crafterwf.workflowBypassDialog.checkingTitle": "Workflow wird geprüft…",
	"org.rd.plugin.crafterwf.workflowBypassDialog.violationCurrentStep": "<strong>Aktueller Schritt:</strong> {name}",
	"org.rd.plugin.crafterwf.workflowBypassDialog.violationWorkflow": "<strong>Workflow:</strong> {name}",
	"org.rd.plugin.crafterwf.workflowEditorDialog.allowAddPackage": "Pakete hinzufügen erlauben",
	"org.rd.plugin.crafterwf.workflowEditorDialog.archiveActionHint": "Beim Archivieren wird das Paket vom Board entfernt. Da sich das Paket anschließend nicht mehr im Workflow befindet, wird auch kein nachfolgender Erfolgsschritt ausgeführt.",
	"org.rd.plugin.crafterwf.workflowEditorDialog.closeEditor": "Workflow-Editor schließen",
	"org.rd.plugin.crafterwf.workflowEditorDialog.color": "Farbe",
	"org.rd.plugin.crafterwf.workflowEditorDialog.dialogTitle": "Workflow bearbeiten: {name}",
	"org.rd.plugin.crafterwf.workflowEditorDialog.eventListeners": "Automatische Paketzuordnung (Content Event Listener)",
	"org.rd.plugin.crafterwf.workflowEditorDialog.invalidEventListener": "Jede Zuordnungsregel braucht ein Präfix für den Paketnamen und einen Zielschritt.",
	"org.rd.plugin.crafterwf.workflowEditorDialog.minimumOneStep": "Ein Workflow braucht mindestens einen Schritt.",
	"org.rd.plugin.crafterwf.workflowEditorDialog.newStepName": "Neuer Schritt",
	"org.rd.plugin.crafterwf.workflowEditorDialog.noAction": "Keine Aktion",
	"org.rd.plugin.crafterwf.workflowEditorDialog.noActiveSite": "Kein aktives Projekt ausgewählt.",
	"org.rd.plugin.crafterwf.workflowEditorDialog.noSuccessStep": "Keiner (im aktuellen Schritt bleiben)",
	"org.rd.plugin.crafterwf.workflowEditorDialog.otherActionsLegend": "Weitere automatische Aktionen",
	"org.rd.plugin.crafterwf.workflowEditorDialog.publishActionLegend": "Veröffentlichungsaktion (Pfeil zum nächsten Schritt bei Erfolg)",
	"org.rd.plugin.crafterwf.workflowEditorDialog.removeStep": "Schritt entfernen",
	"org.rd.plugin.crafterwf.workflowEditorDialog.rules": "Regeln",
	"org.rd.plugin.crafterwf.workflowEditorDialog.saveFailed": "Der Workflow konnte nicht gespeichert werden.",
	"org.rd.plugin.crafterwf.workflowEditorDialog.saveWorkflow": "Workflow speichern",
	"org.rd.plugin.crafterwf.workflowEditorDialog.saving": "Wird gespeichert…",
	"org.rd.plugin.crafterwf.workflowEditorDialog.selectStepHint": "Klicken Sie oben im Ablauf auf einen Schritt, um seine Einstellungen zu bearbeiten.",
	"org.rd.plugin.crafterwf.workflowEditorDialog.stepName": "Schrittname",
	"org.rd.plugin.crafterwf.workflowEditorDialog.stepNameRequired": "Jeder Schritt braucht einen Namen.",
	"org.rd.plugin.crafterwf.workflowEditorDialog.stepNameTooLong": "Schrittnamen dürfen höchstens {maxLength} Zeichen lang sein.",
	"org.rd.plugin.crafterwf.workflowEditorDialog.stepSettingsTitle": "Schritt-Einstellungen: {stepName}",
	"org.rd.plugin.crafterwf.workflowEditorDialog.successStep": "Schritt bei Erfolg",
	"org.rd.plugin.crafterwf.workflowEditorDialog.untitledWorkflow": "Unbenannt",
	"org.rd.plugin.crafterwf.workflowEditorDialog.workflowFlow": "Workflow-Ablauf",
	"org.rd.plugin.crafterwf.workflowEditorDialog.workflowFlowHint": "Ziehen Sie die Schritte, um ihre Position zu ändern. Mit der Werkzeugleiste können Sie die Ansicht vergrößern oder verkleinern. Verbinden Sie die Schritte über die blauen Verbindungspunkte an den Karten.",
	"org.rd.plugin.crafterwf.workflowEditorDialog.workflowName": "Workflow-Name",
	"org.rd.plugin.crafterwf.workflowEditorDialog.workflowNameRequired": "Der Workflow-Name ist erforderlich.",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.addListener": "Regel hinzufügen",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.anyContentType": "Beliebiger Inhaltstyp",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.contentType": "Inhaltstyp",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.createTab": "Erstellen ({count})",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.editTab": "Bearbeiten ({count})",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.intro": "Wird ein Inhalt erstellt oder bearbeitet und erfüllt er eine der folgenden Regeln, wird er automatisch einem Paket zugeordnet. Das Paket wird anschließend in den festgelegten Schritt verschoben. Sind für das Bearbeiten keine Regeln festgelegt, gelten die Regeln für das Erstellen auch beim Bearbeiten.",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.noCreateListeners": "Keine Regeln für neu erstellte Inhalte.",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.noEditListeners": "Keine Regeln für bearbeitete Inhalte.",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.packageNamePrefix": "Präfix für den Paketnamen",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.packageNamePrefixHelper": "Wird beim Erstellen eines neuen Pakets verwendet",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.pathRegex": "Pfad-Regex",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.pathRegexHelper": "Java-Regex, leer lassen für beliebige Pfade",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.removeListener": "Regel entfernen",
	"org.rd.plugin.crafterwf.workflowEventListenersSection.targetStep": "Zielschritt",
	"org.rd.plugin.crafterwf.workflowStepFlowNode.allowAddPackage": "+ Paket",
	"org.rd.plugin.crafterwf.workflowStepFlowNode.contentRules": "Inhaltsregeln",
	"org.rd.plugin.crafterwf.workflowStepFlowNode.roleRules": "Rollenregeln",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.allContent": "Alle Inhalte",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.allRoles": "Alle Rollen",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.allowedRoles": "Zugelassene Rollen",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.apply": "Übernehmen",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.contentHeading": "Inhalt",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.contentHint": "Wenn Inhaltsbeschränkungen festgelegt sind, muss jedes dem Paket zugeordnete Element mindestens einem der angegebenen Pfadmuster oder Inhaltstypen entsprechen.",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.contentTypes": "Inhaltstypen",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.contentTypesHelp": "Ein Inhaltstyp pro Zeile (z. B. /page/article).",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.dialogTitle": "Schrittregeln: {stepName}",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.excludeRoles": "Diese Rollen ausschließen",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.excludedRoles": "Ausgeschlossene Rollen",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.includeRoles": "Nur diese Rollen zulassen",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.matchingContentOnly": "Nur passende Pfade oder Inhaltstypen",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.pathPatterns": "Pfadmuster",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.pathPatternsHelp": "Ein Muster pro Zeile. Platzhalter * und ** sind möglich.",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.rolesHeading": "Rollen",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.rolesHint": "Legt fest, welche Studio-Gruppen ein Paket in diesen Schritt verschieben dürfen.",
	"org.rd.plugin.crafterwf.workflowStepRulesDialog.selectGroups": "Studio-Gruppen auswählen",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.addStep": "Schritt hinzufügen",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.alignRow": "In Reihe ausrichten",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.alignRowAriaLabel": "Schritte in einer Reihe ausrichten",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.alignRowTooltip": "Schritte in einer horizontalen Reihe ausrichten",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.backwardArrows": "Rückwärts-Pfeile",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.backwardArrowsTooltip": "Rückwärts-Pfeile für Verschieben anzeigen (nur Darstellung, gespeicherte Übergänge bleiben unverändert)",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.canvasHint": "Ziehen Sie die freie Fläche, um die Ansicht zu verschieben (alternativ können Sie beim Ziehen die Leertaste gedrückt halten). Wenn der Zoom deaktiviert ist, können Sie die Ansicht mit dem Mausrad verschieben. Ziehen Sie die einzelnen Schritte, um ihre Position zu ändern. Verbinden Sie die Schritte über die blauen Verbindungspunkte. Um den Verlauf einer Verbindung anzupassen, klicken Sie auf die Verbindungslinie und ziehen Sie daran, um den Mittelpunkt der Kurve zu verschieben. Das funktioniert sowohl für Vorwärts- als auch für Rückwärtsverbindungen. Mit der Entf-Taste können Sie eine ausgewählte Verbindungslinie entfernen.",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.moveBackEdgeLabel": "Verschieben (zurück)",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.moveEdgeLabel": "Verschieben",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.resetZoom": "Zoom zurücksetzen",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.showBackwardArrows": "Rückwärts-Pfeile anzeigen",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.zoomIn": "Vergrößern",
	"org.rd.plugin.crafterwf.workflowStepsFlowView.zoomOut": "Verkleinern",
	"org.rd.plugin.crafterwf.workflowsTab.actions": "Aktionen",
	"org.rd.plugin.crafterwf.workflowsTab.addWorkflow": "Workflow hinzufügen",
	"org.rd.plugin.crafterwf.workflowsTab.confirmDelete": "Workflow „{name}“ löschen?",
	"org.rd.plugin.crafterwf.workflowsTab.createFailed": "Der Workflow konnte nicht erstellt werden.",
	"org.rd.plugin.crafterwf.workflowsTab.deleteBlocked": "Dieser Workflow hat aktive Pakete. Archivieren oder verschieben Sie die Pakete, bevor Sie den Workflow löschen.",
	"org.rd.plugin.crafterwf.workflowsTab.deleteFailed": "Der Workflow konnte nicht gelöscht werden.",
	"org.rd.plugin.crafterwf.workflowsTab.deleteWorkflow": "Workflow löschen",
	"org.rd.plugin.crafterwf.workflowsTab.edit": "Bearbeiten",
	"org.rd.plugin.crafterwf.workflowsTab.editWorkflow": "Workflow bearbeiten",
	"org.rd.plugin.crafterwf.workflowsTab.empty": "Noch keine Workflows. Klicken Sie auf „Workflow hinzufügen“, um einen anzulegen.",
	"org.rd.plugin.crafterwf.workflowsTab.heading": "Workflows",
	"org.rd.plugin.crafterwf.workflowsTab.loadFailed": "Der Workflow konnte nicht geladen werden.",
	"org.rd.plugin.crafterwf.workflowsTab.loadFailedList": "Die Workflows konnten nicht geladen werden.",
	"org.rd.plugin.crafterwf.workflowsTab.loading": "Workflows werden geladen…",
	"org.rd.plugin.crafterwf.workflowsTab.name": "Name",
	"org.rd.plugin.crafterwf.workflowsTab.newWorkflowName": "Neuer Workflow",
	"org.rd.plugin.crafterwf.workflowsTab.packages": "Pakete",
	"org.rd.plugin.crafterwf.workflowsTab.refreshWorkflows": "Workflows aktualisieren",
	"org.rd.plugin.crafterwf.workflowsTab.saved": "Workflow gespeichert.",
	"org.rd.plugin.crafterwf.workflowsTab.schemaMissing": "Installieren Sie das Datenbankschema im Tab „Admin“, bevor Sie Workflows verwalten.",
	"org.rd.plugin.crafterwf.workflowsTab.steps": "Schritte"
}, p9 = {
	locales: {
		en: { [s9.projectToolsTitle.id]: s9.projectToolsTitle.defaultMessage },
		de: f9
	},
	scripts: void 0,
	stylesheets: ["react-flow.css"],
	id: "org.rd.plugin.crafterwf",
	widgets: {
		"org.rd.plugin.crafterwf.openBoardButton": Im,
		"org.rd.plugin.crafterwf.board": Nm,
		"org.rd.plugin.crafterwf.contentCommentsToolbarButton": eh,
		"org.rd.plugin.crafterwf.contentCommentsPanel": Km,
		"org.rd.plugin.crafterwf.notificationsToolbarButton": Ch,
		"org.rd.plugin.crafterwf.notificationsPanel": bh,
		"org.rd.plugin.crafterwf.activeWorkflowsToolbarButton": Th,
		"org.rd.plugin.crafterwf.recycleBinToolbarButton": eg,
		"org.rd.plugin.crafterwf.recycleBinDialog": Kh,
		"org.rd.plugin.crafterwf.recycleBinPanel": Kh,
		"org.rd.plugin.crafterwf.workflowBypassGuard": ug,
		[Id]: d9
	}
};
fg();
export { Th as ActiveWorkflowsToolbarButton, Nm as Board, Km as ContentCommentsPanel, eh as ContentCommentsToolbarButton, bh as NotificationsPanel, Ch as NotificationsToolbarButton, Im as OpenBoardDialogPanelButton, d9 as ProjectToolsConfiguration, Kh as RecycleBinDialog, eg as RecycleBinToolbarButton, lg as WorkflowBypassGuard, p9 as default, Id as projectToolsConfigurationWidgetId };
