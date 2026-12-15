const e = craftercms.libs.React, { createContext: t, createElement: n, forwardRef: r, memo: i, useCallback: a, useContext: o, useEffect: s, useLayoutEffect: c, useMemo: l, useRef: u, useState: d } = craftercms.libs.React, f = craftercms.libs.React && Object.prototype.hasOwnProperty.call(craftercms.libs.React, "default") ? craftercms.libs.React.default : craftercms.libs.React, p = craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded"), m = craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded"), h = craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded"), g = craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded"), { Accordion: _, AccordionDetails: v, AccordionSummary: y, Alert: b, AppBar: x, Autocomplete: S, Avatar: C, Badge: w, Box: T, Button: E, Card: D, CardActions: O, CardHeader: k, Checkbox: A, Chip: j, CircularProgress: M, Dialog: N, DialogActions: P, DialogContent: F, DialogContentText: ee, DialogTitle: te, Divider: I, FormControl: ne, FormControlLabel: L, FormLabel: re, IconButton: R, InputAdornment: ie, InputLabel: ae, List: z, ListItemButton: oe, ListItemText: se, Menu: ce, MenuItem: le, Paper: ue, Popover: de, Popper: fe, Radio: pe, RadioGroup: me, Select: he, Stack: B, Switch: V, Tab: ge, Table: _e, TableBody: ve, TableCell: H, TableContainer: ye, TableHead: be, TablePagination: xe, TableRow: Se, TableSortLabel: Ce, Tabs: we, TextField: Te, Toolbar: Ee, Tooltip: De, Typography: U, cardClasses: Oe, useTheme: ke } = craftercms.libs.MaterialUI, { Provider: Ae, connect: je, useDispatch: Me, useSelector: Ne } = craftercms.libs.ReactRedux, Pe = craftercms.libs.ReactDOM && Object.prototype.hasOwnProperty.call(craftercms.libs.ReactDOM, "default") ? craftercms.libs.ReactDOM.default : craftercms.libs.ReactDOM, { defineMessages: W, useIntl: G } = craftercms.libs.ReactIntl, { ApiResponseErrorState: Fe, CrafterCMSNextBridge: Ie } = craftercms.components, Le = craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded"), Re = craftercms.utils.constants.components.get("@mui/icons-material/EditRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/EditRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/EditRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/EditRounded"), ze = craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded"), { fetchContentXML: Be, fetchItemsByPath: Ve, fetchSandboxItem: He } = craftercms.services.content, Ue = craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded"), We = craftercms.libs.MaterialUI.List && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.List, "default") ? craftercms.libs.MaterialUI.List.default : craftercms.libs.MaterialUI.List, Ge = craftercms.libs.MaterialUI.ListItem && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItem, "default") ? craftercms.libs.MaterialUI.ListItem.default : craftercms.libs.MaterialUI.ListItem, Ke = craftercms.libs.MaterialUI.ListItemText && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemText, "default") ? craftercms.libs.MaterialUI.ListItemText.default : craftercms.libs.MaterialUI.ListItemText, qe = craftercms.components.ItemTypeIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemTypeIcon, "default") ? craftercms.components.ItemTypeIcon.default : craftercms.components.ItemTypeIcon, Je = craftercms.components.ItemStateIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemStateIcon, "default") ? craftercms.components.ItemStateIcon.default : craftercms.components.ItemStateIcon, Ye = craftercms.components.ItemPublishingTargetIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemPublishingTargetIcon, "default") ? craftercms.components.ItemPublishingTargetIcon.default : craftercms.components.ItemPublishingTargetIcon, { Fragment: Xe, jsx: K, jsxs: q } = craftercms.libs.reactJsxRuntime, Ze = craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined").default : craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined"), Qe = craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded"), $e = craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded"), et = craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded"), { createAction: tt } = craftercms.libs.ReduxToolkit, { getPreviewURLFromPath: nt, getRootPath: rt } = craftercms.utils.path, { fetchAll: it, fetchRolesInSite: at, me: ot } = craftercms.services.users, st = craftercms.utils.constants.components.get("@mui/icons-material/SendRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SendRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SendRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SendRounded"), ct = craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded"), { get: lt, post: ut, postJSON: dt } = craftercms.utils.ajax, { of: ft, throwError: pt } = craftercms.libs.rxjs, { catchError: mt, map: ht } = craftercms.libs.rxjs, { getCurrentIntl: gt } = craftercms.utils.i18n, { createFileBuilder: _t } = craftercms.services.plugin, { fetchMyActivity: vt, fetchUnpublished: yt } = craftercms.services.dashboard, bt = craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded"), xt = craftercms.libs.MaterialUI.Collapse && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Collapse, "default") ? craftercms.libs.MaterialUI.Collapse.default : craftercms.libs.MaterialUI.Collapse, St = craftercms.libs.MaterialUI.ListItemButton && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemButton, "default") ? craftercms.libs.MaterialUI.ListItemButton.default : craftercms.libs.MaterialUI.ListItemButton, Ct = craftercms.components.ToolsPanelListItemButton && Object.prototype.hasOwnProperty.call(craftercms.components.ToolsPanelListItemButton, "default") ? craftercms.components.ToolsPanelListItemButton.default : craftercms.components.ToolsPanelListItemButton, wt = craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded"), Tt = craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded"), Et = craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded"), Dt = craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded"), Ot = craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded"), kt = craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded"), At = craftercms.components.Search && Object.prototype.hasOwnProperty.call(craftercms.components.Search, "default") ? craftercms.components.Search.default : craftercms.components.Search, jt = craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded"), Mt = craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded"), Nt = craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded"), Pt = craftercms.utils.constants.components.get("@mui/icons-material/AddRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AddRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AddRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/AddRounded"), Ft = craftercms.components.ConfirmDialog && Object.prototype.hasOwnProperty.call(craftercms.components.ConfirmDialog, "default") ? craftercms.components.ConfirmDialog.default : craftercms.components.ConfirmDialog, It = craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded"), Lt = craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded"), { fetchContentTypes: Rt } = craftercms.services.contentTypes, { fetchAll: zt } = craftercms.services.groups;
// \0rolldown/runtime.js
var Bt = Object.create, Vt = Object.defineProperty, Ht = Object.getOwnPropertyDescriptor, Ut = Object.getOwnPropertyNames, Wt = Object.getPrototypeOf, Gt = Object.prototype.hasOwnProperty, Kt = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), qt = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of Ut(t)) !Gt.call(e, i) && i !== n && (r = Ht(t, i), Vt(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, Jt = (e, t, n) => (n = e == null ? {} : Bt(Wt(e)), qt(t || !e || !e.__esModule || !Gt.call(e, "default") ? Vt(n, "default", {
	value: e,
	enumerable: !0
}) : n, e));
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/setPrototypeOf.js
function Yt(e, t) {
	return Yt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
		return e.__proto__ = t, e;
	}, Yt(e, t);
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/inheritsLoose.js
function Xt(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, Yt(e, t);
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/extends.js
function J() {
	return J = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, J.apply(null, arguments);
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/typeof.js
function Zt(e) {
	"@babel/helpers - typeof";
	return Zt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Zt(e);
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function Qt(e, t) {
	if (Zt(e) != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = Qt.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (Zt(r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
function $t(e) {
	var t = Qt(e, "string");
	return Zt(t) == "symbol" ? t : t + "";
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/defineProperty.js
function en(e, t, n) {
	return (t = $t(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/react-beautiful-dnd/node_modules/@babel/runtime/helpers/esm/objectSpread2.js
function tn(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function nn(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? tn(Object(n), !0).forEach(function(t) {
			en(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : tn(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
// node_modules/react-beautiful-dnd/node_modules/redux/es/redux.js
function rn(e) {
	return "Minified Redux error #" + e + "; visit https://redux.js.org/Errors?code=" + e + " for the full message or use the non-minified dev environment for full errors. ";
}
var an = (function() {
	return typeof Symbol == "function" && Symbol.observable || "@@observable";
})(), on = function() {
	return Math.random().toString(36).substring(7).split("").join(".");
}, sn = {
	INIT: "@@redux/INIT" + on(),
	REPLACE: "@@redux/REPLACE" + on(),
	PROBE_UNKNOWN_ACTION: function() {
		return "@@redux/PROBE_UNKNOWN_ACTION" + on();
	}
};
function cn(e) {
	if (typeof e != "object" || !e) return !1;
	for (var t = e; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function ln(e, t, n) {
	var r;
	if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function") throw Error(rn(0));
	if (typeof t == "function" && n === void 0 && (n = t, t = void 0), n !== void 0) {
		if (typeof n != "function") throw Error(rn(1));
		return n(ln)(e, t);
	}
	if (typeof e != "function") throw Error(rn(2));
	var i = e, a = t, o = [], s = o, c = !1;
	function l() {
		s === o && (s = o.slice());
	}
	function u() {
		if (c) throw Error(rn(3));
		return a;
	}
	function d(e) {
		if (typeof e != "function") throw Error(rn(4));
		if (c) throw Error(rn(5));
		var t = !0;
		return l(), s.push(e), function() {
			if (t) {
				if (c) throw Error(rn(6));
				t = !1, l();
				var n = s.indexOf(e);
				s.splice(n, 1), o = null;
			}
		};
	}
	function f(e) {
		if (!cn(e)) throw Error(rn(7));
		if (e.type === void 0) throw Error(rn(8));
		if (c) throw Error(rn(9));
		try {
			c = !0, a = i(a, e);
		} finally {
			c = !1;
		}
		for (var t = o = s, n = 0; n < t.length; n++) (0, t[n])();
		return e;
	}
	function p(e) {
		if (typeof e != "function") throw Error(rn(10));
		i = e, f({ type: sn.REPLACE });
	}
	function m() {
		var e, t = d;
		return e = { subscribe: function(e) {
			if (typeof e != "object" || !e) throw Error(rn(11));
			function n() {
				e.next && e.next(u());
			}
			return n(), { unsubscribe: t(n) };
		} }, e[an] = function() {
			return this;
		}, e;
	}
	return f({ type: sn.INIT }), r = {
		dispatch: f,
		subscribe: d,
		getState: u,
		replaceReducer: p
	}, r[an] = m, r;
}
function un(e, t) {
	return function() {
		return t(e.apply(this, arguments));
	};
}
function dn(e, t) {
	if (typeof e == "function") return un(e, t);
	if (typeof e != "object" || !e) throw Error(rn(16));
	var n = {};
	for (var r in e) {
		var i = e[r];
		typeof i == "function" && (n[r] = un(i, t));
	}
	return n;
}
function fn() {
	var e = [...arguments];
	return e.length === 0 ? function(e) {
		return e;
	} : e.length === 1 ? e[0] : e.reduce(function(e, t) {
		return function() {
			return e(t.apply(void 0, arguments));
		};
	});
}
function pn() {
	var e = [...arguments];
	return function(t) {
		return function() {
			var n = t.apply(void 0, arguments), r = function() {
				throw Error(rn(15));
			}, i = {
				getState: n.getState,
				dispatch: function() {
					return r.apply(void 0, arguments);
				}
			}, a = e.map(function(e) {
				return e(i);
			});
			return r = fn.apply(void 0, a)(n.dispatch), nn(nn({}, n), {}, { dispatch: r });
		};
	};
}
// node_modules/use-memo-one/dist/use-memo-one.esm.js
function mn(e, t) {
	if (e.length !== t.length) return !1;
	for (var n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function hn(e, t) {
	var n = d(function() {
		return {
			inputs: t,
			result: e()
		};
	})[0], r = u(!0), i = u(n), a = r.current || t && i.current.inputs && mn(t, i.current.inputs) ? i.current : {
		inputs: t,
		result: e()
	};
	return s(function() {
		r.current = !1, i.current = a;
	}, [a]), a.result;
}
function gn(e, t) {
	return hn(function() {
		return e;
	}, t);
}
var _n = hn, Y = gn, vn = "Invariant failed";
function yn(e, t) {
	if (!e) throw Error(vn);
}
// node_modules/css-box-model/dist/css-box-model.esm.js
var bn = function(e) {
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
}, xn = function(e, t) {
	return {
		top: e.top - t.top,
		left: e.left - t.left,
		bottom: e.bottom + t.bottom,
		right: e.right + t.right
	};
}, Sn = function(e, t) {
	return {
		top: e.top + t.top,
		left: e.left + t.left,
		bottom: e.bottom - t.bottom,
		right: e.right - t.right
	};
}, Cn = function(e, t) {
	return {
		top: e.top + t.y,
		left: e.left + t.x,
		bottom: e.bottom + t.y,
		right: e.right + t.x
	};
}, wn = {
	top: 0,
	right: 0,
	bottom: 0,
	left: 0
}, Tn = function(e) {
	var t = e.borderBox, n = e.margin, r = n === void 0 ? wn : n, i = e.border, a = i === void 0 ? wn : i, o = e.padding, s = o === void 0 ? wn : o, c = bn(xn(t, r)), l = bn(Sn(t, a)), u = bn(Sn(l, s));
	return {
		marginBox: c,
		borderBox: bn(t),
		paddingBox: l,
		contentBox: u,
		margin: r,
		border: a,
		padding: s
	};
}, En = function(e) {
	var t = e.slice(0, -2);
	if (e.slice(-2) !== "px") return 0;
	var n = Number(t);
	return isNaN(n) && yn(!1), n;
}, Dn = function() {
	return {
		x: window.pageXOffset,
		y: window.pageYOffset
	};
}, On = function(e, t) {
	var n = e.borderBox, r = e.border, i = e.margin, a = e.padding;
	return Tn({
		borderBox: Cn(n, t),
		border: r,
		margin: i,
		padding: a
	});
}, kn = function(e, t) {
	return t === void 0 && (t = Dn()), On(e, t);
}, An = function(e, t) {
	return Tn({
		borderBox: e,
		margin: {
			top: En(t.marginTop),
			right: En(t.marginRight),
			bottom: En(t.marginBottom),
			left: En(t.marginLeft)
		},
		padding: {
			top: En(t.paddingTop),
			right: En(t.paddingRight),
			bottom: En(t.paddingBottom),
			left: En(t.paddingLeft)
		},
		border: {
			top: En(t.borderTopWidth),
			right: En(t.borderRightWidth),
			bottom: En(t.borderBottomWidth),
			left: En(t.borderLeftWidth)
		}
	});
}, jn = function(e) {
	return An(e.getBoundingClientRect(), window.getComputedStyle(e));
}, Mn = Number.isNaN || function(e) {
	return typeof e == "number" && e !== e;
};
function Nn(e, t) {
	return !!(e === t || Mn(e) && Mn(t));
}
function Pn(e, t) {
	if (e.length !== t.length) return !1;
	for (var n = 0; n < e.length; n++) if (!Nn(e[n], t[n])) return !1;
	return !0;
}
function Fn(e, t) {
	t === void 0 && (t = Pn);
	var n, r = [], i, a = !1;
	function o() {
		var o = [...arguments];
		return a && n === this && t(o, r) || (i = e.apply(this, o), a = !0, n = this, r = o), i;
	}
	return o;
}
// node_modules/raf-schd/dist/raf-schd.esm.js
var In = function(e) {
	var t = [], n = null, r = function() {
		t = [...arguments], n ||= requestAnimationFrame(function() {
			n = null, e.apply(void 0, t);
		});
	};
	return r.cancel = function() {
		n &&= (cancelAnimationFrame(n), null);
	}, r;
}, Ln = !0, Rn = /[ \t]{2,}/g, zn = /^[ \t]*/gm, Bn = function(e) {
	return e.replace(Rn, " ").replace(zn, "").trim();
}, Vn = function(e) {
	return Bn("\n  %creact-beautiful-dnd\n\n  %c" + Bn(e) + "\n\n  %c👷‍ This is a development only message. It will be removed in production builds.\n");
}, Hn = function(e) {
	return [
		Vn(e),
		"color: #00C584; font-size: 1.2em; font-weight: bold;",
		"line-height: 1.5",
		"color: #723874;"
	];
}, Un = "__react-beautiful-dnd-disable-dev-warnings";
function Wn(e, t) {
	var n;
	Ln || typeof window < "u" && window[Un] || (n = console)[e].apply(n, Hn(t));
}
Wn.bind(null, "warn"), Wn.bind(null, "error");
function Gn() {}
function Kn(e, t) {
	return J({}, e, {}, t);
}
function qn(e, t, n) {
	var r = t.map(function(t) {
		var r = Kn(n, t.options);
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
var Jn = !0, Yn = "Invariant failed";
function Xn(e) {
	this.message = e;
}
Xn.prototype.toString = function() {
	return this.message;
};
function X(e, t) {
	if (!e) throw Jn ? new Xn(Yn) : new Xn(Yn + ": " + (t || ""));
}
var Zn = function(e) {
	Xt(t, e);
	function t() {
		var t, n = [...arguments];
		return t = e.call.apply(e, [this].concat(n)) || this, t.callbacks = null, t.unbind = Gn, t.onWindowError = function(e) {
			var n = t.getCallbacks();
			n.isDragging() && n.tryAbort(), e.error instanceof Xn && e.preventDefault();
		}, t.getCallbacks = function() {
			if (!t.callbacks) throw Error("Unable to find AppCallbacks in <ErrorBoundary/>");
			return t.callbacks;
		}, t.setCallbacks = function(e) {
			t.callbacks = e;
		}, t;
	}
	var n = t.prototype;
	return n.componentDidMount = function() {
		this.unbind = qn(window, [{
			eventName: "error",
			fn: this.onWindowError
		}]);
	}, n.componentDidCatch = function(e) {
		if (e instanceof Xn) this.setState({});
		else throw e;
	}, n.componentWillUnmount = function() {
		this.unbind();
	}, n.render = function() {
		return this.props.children(this.setCallbacks);
	}, t;
}(f.Component), Qn = "\n  Press space bar to start a drag.\n  When dragging you can use the arrow keys to move the item around and escape to cancel.\n  Some screen readers may require you to be in focus mode or to use your pass through key\n", $n = function(e) {
	return e + 1;
}, er = function(e) {
	return "\n  You have lifted an item in position " + $n(e.source.index) + "\n";
}, tr = function(e, t) {
	var n = e.droppableId === t.droppableId, r = $n(e.index), i = $n(t.index);
	return n ? "\n      You have moved the item from position " + r + "\n      to position " + i + "\n    " : "\n    You have moved the item from position " + r + "\n    in list " + e.droppableId + "\n    to list " + t.droppableId + "\n    in position " + i + "\n  ";
}, nr = function(e, t, n) {
	return t.droppableId === n.droppableId ? "\n      The item " + e + "\n      has been combined with " + n.draggableId : "\n      The item " + e + "\n      in list " + t.droppableId + "\n      has been combined with " + n.draggableId + "\n      in list " + n.droppableId + "\n    ";
}, rr = function(e) {
	var t = e.destination;
	if (t) return tr(e.source, t);
	var n = e.combine;
	return n ? nr(e.draggableId, e.source, n) : "You are over an area that cannot be dropped on";
}, ir = function(e) {
	return "\n  The item has returned to its starting position\n  of " + $n(e.index) + "\n";
}, ar = {
	dragHandleUsageInstructions: Qn,
	onDragStart: er,
	onDragUpdate: rr,
	onDragEnd: function(e) {
		if (e.reason === "CANCEL") return "\n      Movement cancelled.\n      " + ir(e.source) + "\n    ";
		var t = e.destination, n = e.combine;
		return t ? "\n      You have dropped the item.\n      " + tr(e.source, t) + "\n    " : n ? "\n      You have dropped the item.\n      " + nr(e.draggableId, e.source, n) + "\n    " : "\n    The item has been dropped while not over a drop area.\n    " + ir(e.source) + "\n  ";
	}
}, or = {
	x: 0,
	y: 0
}, sr = function(e, t) {
	return {
		x: e.x + t.x,
		y: e.y + t.y
	};
}, cr = function(e, t) {
	return {
		x: e.x - t.x,
		y: e.y - t.y
	};
}, lr = function(e, t) {
	return e.x === t.x && e.y === t.y;
}, ur = function(e) {
	return {
		x: e.x === 0 ? 0 : -e.x,
		y: e.y === 0 ? 0 : -e.y
	};
}, dr = function(e, t, n) {
	var r;
	return n === void 0 && (n = 0), r = {}, r[e] = t, r[e === "x" ? "y" : "x"] = n, r;
}, fr = function(e, t) {
	return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}, pr = function(e, t) {
	return Math.min.apply(Math, t.map(function(t) {
		return fr(e, t);
	}));
}, mr = function(e) {
	return function(t) {
		return {
			x: e(t.x),
			y: e(t.y)
		};
	};
}, hr = (function(e, t) {
	var n = bn({
		top: Math.max(t.top, e.top),
		right: Math.min(t.right, e.right),
		bottom: Math.min(t.bottom, e.bottom),
		left: Math.max(t.left, e.left)
	});
	return n.width <= 0 || n.height <= 0 ? null : n;
}), gr = function(e, t) {
	return {
		top: e.top + t.y,
		left: e.left + t.x,
		bottom: e.bottom + t.y,
		right: e.right + t.x
	};
}, _r = function(e) {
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
}, vr = {
	top: 0,
	right: 0,
	bottom: 0,
	left: 0
}, yr = function(e, t) {
	return t ? gr(e, t.scroll.diff.displacement) : e;
}, br = function(e, t, n) {
	if (n && n.increasedBy) {
		var r;
		return J({}, e, (r = {}, r[t.end] = e[t.end] + n.increasedBy[t.line], r));
	}
	return e;
}, xr = function(e, t) {
	return t && t.shouldClipSubject ? hr(t.pageMarginBox, e) : bn(e);
}, Sr = (function(e) {
	var t = e.page, n = e.withPlaceholder, r = e.axis, i = e.frame;
	return {
		page: t,
		withPlaceholder: n,
		active: xr(br(yr(t.marginBox, i), r, n), i)
	};
}), Cr = (function(e, t) {
	!e.frame && X(!1);
	var n = e.frame, r = cr(t, n.scroll.initial), i = ur(r), a = J({}, n, { scroll: {
		initial: n.scroll.initial,
		current: t,
		diff: {
			value: r,
			displacement: i
		},
		max: n.scroll.max
	} }), o = Sr({
		page: e.subject.page,
		withPlaceholder: e.subject.withPlaceholder,
		axis: e.axis,
		frame: a
	});
	return J({}, e, {
		frame: a,
		subject: o
	});
});
function wr(e) {
	return Object.values ? Object.values(e) : Object.keys(e).map(function(t) {
		return e[t];
	});
}
function Tr(e, t) {
	if (e.findIndex) return e.findIndex(t);
	for (var n = 0; n < e.length; n++) if (t(e[n])) return n;
	return -1;
}
function Er(e, t) {
	if (e.find) return e.find(t);
	var n = Tr(e, t);
	if (n !== -1) return e[n];
}
function Dr(e) {
	return Array.prototype.slice.call(e);
}
var Or = Fn(function(e) {
	return e.reduce(function(e, t) {
		return e[t.descriptor.id] = t, e;
	}, {});
}), kr = Fn(function(e) {
	return e.reduce(function(e, t) {
		return e[t.descriptor.id] = t, e;
	}, {});
}), Ar = Fn(function(e) {
	return wr(e);
}), jr = Fn(function(e) {
	return wr(e);
}), Mr = Fn(function(e, t) {
	return jr(t).filter(function(t) {
		return e === t.descriptor.droppableId;
	}).sort(function(e, t) {
		return e.descriptor.index - t.descriptor.index;
	});
});
function Nr(e) {
	return e.at && e.at.type === "REORDER" ? e.at.destination : null;
}
function Pr(e) {
	return e.at && e.at.type === "COMBINE" ? e.at.combine : null;
}
var Fr = Fn(function(e, t) {
	return t.filter(function(t) {
		return t.descriptor.id !== e.descriptor.id;
	});
}), Ir = (function(e) {
	var t = e.isMovingForward, n = e.draggable, r = e.destination, i = e.insideDestination, a = e.previousImpact;
	if (!r.isCombineEnabled || !Nr(a)) return null;
	function o(e) {
		var t = {
			type: "COMBINE",
			combine: {
				draggableId: e,
				droppableId: r.descriptor.id
			}
		};
		return J({}, a, { at: t });
	}
	var s = a.displaced.all, c = s.length ? s[0] : null;
	if (t) return c ? o(c) : null;
	var l = Fr(n, i);
	if (!c) return l.length ? o(l[l.length - 1].descriptor.id) : null;
	var u = Tr(l, function(e) {
		return e.descriptor.id === c;
	});
	u === -1 && X(!1);
	var d = u - 1;
	return d < 0 ? null : o(l[d].descriptor.id);
}), Lr = (function(e, t) {
	return e.descriptor.droppableId === t.descriptor.id;
}), Rr = {
	point: or,
	value: 0
}, zr = {
	invisible: {},
	visible: {},
	all: []
}, Br = {
	displaced: zr,
	displacedBy: Rr,
	at: null
}, Vr = (function(e, t) {
	return function(n) {
		return e <= n && n <= t;
	};
}), Hr = (function(e) {
	var t = Vr(e.top, e.bottom), n = Vr(e.left, e.right);
	return function(r) {
		if (t(r.top) && t(r.bottom) && n(r.left) && n(r.right)) return !0;
		var i = t(r.top) || t(r.bottom), a = n(r.left) || n(r.right);
		if (i && a) return !0;
		var o = r.top < e.top && r.bottom > e.bottom, s = r.left < e.left && r.right > e.right;
		return o && s ? !0 : o && a || s && i;
	};
}), Ur = (function(e) {
	var t = Vr(e.top, e.bottom), n = Vr(e.left, e.right);
	return function(e) {
		return t(e.top) && t(e.bottom) && n(e.left) && n(e.right);
	};
}), Wr = {
	direction: "vertical",
	line: "y",
	crossAxisLine: "x",
	start: "top",
	end: "bottom",
	size: "height",
	crossAxisStart: "left",
	crossAxisEnd: "right",
	crossAxisSize: "width"
}, Gr = {
	direction: "horizontal",
	line: "x",
	crossAxisLine: "y",
	start: "left",
	end: "right",
	size: "width",
	crossAxisStart: "top",
	crossAxisEnd: "bottom",
	crossAxisSize: "height"
}, Kr = (function(e) {
	return function(t) {
		var n = Vr(t.top, t.bottom), r = Vr(t.left, t.right);
		return function(t) {
			return e === Wr ? n(t.top) && n(t.bottom) : r(t.left) && r(t.right);
		};
	};
}), qr = function(e, t) {
	return gr(e, t.frame ? t.frame.scroll.diff.displacement : or);
}, Jr = function(e, t, n) {
	return t.subject.active ? n(t.subject.active)(e) : !1;
}, Yr = function(e, t, n) {
	return n(t)(e);
}, Xr = function(e) {
	var t = e.target, n = e.destination, r = e.viewport, i = e.withDroppableDisplacement, a = e.isVisibleThroughFrameFn, o = i ? qr(t, n) : t;
	return Jr(o, n, a) && Yr(o, r, a);
}, Zr = function(e) {
	return Xr(J({}, e, { isVisibleThroughFrameFn: Hr }));
}, Qr = function(e) {
	return Xr(J({}, e, { isVisibleThroughFrameFn: Ur }));
}, $r = function(e) {
	return Xr(J({}, e, { isVisibleThroughFrameFn: Kr(e.destination.axis) }));
}, ei = function(e, t, n) {
	if (typeof n == "boolean") return n;
	if (!t) return !0;
	var r = t.invisible, i = t.visible;
	if (r[e]) return !1;
	var a = i[e];
	return !a || a.shouldAnimate;
};
function ti(e, t) {
	return bn(xn(e.page.marginBox, {
		top: t.point.y,
		right: 0,
		bottom: 0,
		left: t.point.x
	}));
}
function ni(e) {
	var t = e.afterDragging, n = e.destination, r = e.displacedBy, i = e.viewport, a = e.forceShouldAnimate, o = e.last;
	return t.reduce(function(e, t) {
		var s = ti(t, r), c = t.descriptor.id;
		if (e.all.push(c), !Zr({
			target: s,
			destination: n,
			viewport: i,
			withDroppableDisplacement: !0
		})) return e.invisible[t.descriptor.id] = !0, e;
		var l = {
			draggableId: c,
			shouldAnimate: ei(c, o, a)
		};
		return e.visible[c] = l, e;
	}, {
		all: [],
		visible: {},
		invisible: {}
	});
}
function ri(e, t) {
	if (!e.length) return 0;
	var n = e[e.length - 1].descriptor.index;
	return t.inHomeList ? n : n + 1;
}
function ii(e) {
	var t = e.insideDestination, n = e.inHomeList, r = e.displacedBy, i = e.destination, a = ri(t, { inHomeList: n });
	return {
		displaced: zr,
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
function ai(e) {
	var t = e.draggable, n = e.insideDestination, r = e.destination, i = e.viewport, a = e.displacedBy, o = e.last, s = e.index, c = e.forceShouldAnimate, l = Lr(t, r);
	if (s == null) return ii({
		insideDestination: n,
		inHomeList: l,
		displacedBy: a,
		destination: r
	});
	var u = Er(n, function(e) {
		return e.descriptor.index === s;
	});
	if (!u) return ii({
		insideDestination: n,
		inHomeList: l,
		displacedBy: a,
		destination: r
	});
	var d = Fr(t, n), f = n.indexOf(u);
	return {
		displaced: ni({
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
function oi(e, t) {
	return !!t.effected[e];
}
var si = (function(e) {
	var t = e.isMovingForward, n = e.destination, r = e.draggables, i = e.combine, a = e.afterCritical;
	if (!n.isCombineEnabled) return null;
	var o = i.draggableId, s = r[o].descriptor.index;
	return oi(o, a) ? t ? s : s - 1 : t ? s + 1 : s;
}), ci = (function(e) {
	var t = e.isMovingForward, n = e.isInHomeList, r = e.insideDestination, i = e.location;
	if (!r.length) return null;
	var a = i.index, o = t ? a + 1 : a - 1, s = r[0].descriptor.index, c = r[r.length - 1].descriptor.index, l = n ? c : c + 1;
	return o < s || o > l ? null : o;
}), li = (function(e) {
	var t = e.isMovingForward, n = e.isInHomeList, r = e.draggable, i = e.draggables, a = e.destination, o = e.insideDestination, s = e.previousImpact, c = e.viewport, l = e.afterCritical, u = s.at;
	if (!u && X(!1), u.type === "REORDER") {
		var d = ci({
			isMovingForward: t,
			isInHomeList: n,
			location: u.destination,
			insideDestination: o
		});
		return d == null ? null : ai({
			draggable: r,
			insideDestination: o,
			destination: a,
			viewport: c,
			last: s.displaced,
			displacedBy: s.displacedBy,
			index: d
		});
	}
	var f = si({
		isMovingForward: t,
		destination: a,
		displaced: s.displaced,
		draggables: i,
		combine: u.combine,
		afterCritical: l
	});
	return f == null ? null : ai({
		draggable: r,
		insideDestination: o,
		destination: a,
		viewport: c,
		last: s.displaced,
		displacedBy: s.displacedBy,
		index: f
	});
}), ui = (function(e) {
	var t = e.displaced, n = e.afterCritical, r = e.combineWith, i = e.displacedBy, a = !!(t.visible[r] || t.invisible[r]);
	return oi(r, n) ? a ? or : ur(i.point) : a ? i.point : or;
}), di = (function(e) {
	var t = e.afterCritical, n = e.impact, r = e.draggables, i = Pr(n);
	!i && X(!1);
	var a = i.draggableId;
	return sr(r[a].page.borderBox.center, ui({
		displaced: n.displaced,
		afterCritical: t,
		combineWith: a,
		displacedBy: n.displacedBy
	}));
}), fi = function(e, t) {
	return t.margin[e.start] + t.borderBox[e.size] / 2;
}, pi = function(e, t) {
	return t.margin[e.end] + t.borderBox[e.size] / 2;
}, mi = function(e, t, n) {
	return t[e.crossAxisStart] + n.margin[e.crossAxisStart] + n.borderBox[e.crossAxisSize] / 2;
}, hi = function(e) {
	var t = e.axis, n = e.moveRelativeTo, r = e.isMoving;
	return dr(t.line, n.marginBox[t.end] + fi(t, r), mi(t, n.marginBox, r));
}, gi = function(e) {
	var t = e.axis, n = e.moveRelativeTo, r = e.isMoving;
	return dr(t.line, n.marginBox[t.start] - pi(t, r), mi(t, n.marginBox, r));
}, _i = function(e) {
	var t = e.axis, n = e.moveInto, r = e.isMoving;
	return dr(t.line, n.contentBox[t.start] + fi(t, r), mi(t, n.contentBox, r));
}, vi = (function(e) {
	var t = e.impact, n = e.draggable, r = e.draggables, i = e.droppable, a = e.afterCritical, o = Mr(i.descriptor.id, r), s = n.page, c = i.axis;
	if (!o.length) return _i({
		axis: c,
		moveInto: i.page,
		isMoving: s
	});
	var l = t.displaced, u = t.displacedBy, d = l.all[0];
	if (d) {
		var f = r[d];
		return oi(d, a) ? gi({
			axis: c,
			moveRelativeTo: f.page,
			isMoving: s
		}) : gi({
			axis: c,
			moveRelativeTo: On(f.page, u.point),
			isMoving: s
		});
	}
	var p = o[o.length - 1];
	return p.descriptor.id === n.descriptor.id ? s.borderBox.center : oi(p.descriptor.id, a) ? hi({
		axis: c,
		moveRelativeTo: On(p.page, ur(a.displacedBy.point)),
		isMoving: s
	}) : hi({
		axis: c,
		moveRelativeTo: p.page,
		isMoving: s
	});
}), yi = (function(e, t) {
	var n = e.frame;
	return n ? sr(t, n.scroll.diff.displacement) : t;
}), bi = function(e) {
	var t = e.impact, n = e.draggable, r = e.droppable, i = e.draggables, a = e.afterCritical, o = n.page.borderBox.center, s = t.at;
	return !r || !s ? o : s.type === "REORDER" ? vi({
		impact: t,
		draggable: n,
		draggables: i,
		droppable: r,
		afterCritical: a
	}) : di({
		impact: t,
		draggables: i,
		afterCritical: a
	});
}, xi = (function(e) {
	var t = bi(e), n = e.droppable;
	return n ? yi(n, t) : t;
}), Si = (function(e, t) {
	var n = cr(t, e.scroll.initial), r = ur(n);
	return {
		frame: bn({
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
function Ci(e, t) {
	return e.map(function(e) {
		return t[e];
	});
}
function wi(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n].visible[e];
		if (r) return r;
	}
	return null;
}
var Ti = (function(e) {
	var t = e.impact, n = e.viewport, r = e.destination, i = e.draggables, a = e.maxScrollChange, o = Si(n, sr(n.scroll.current, a)), s = r.frame ? Cr(r, sr(r.frame.scroll.current, a)) : r, c = t.displaced, l = ni({
		afterDragging: Ci(c.all, i),
		destination: r,
		displacedBy: t.displacedBy,
		viewport: o.frame,
		last: c,
		forceShouldAnimate: !1
	}), u = ni({
		afterDragging: Ci(c.all, i),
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
		var t = wi(e, p);
		t ? f[e] = t : d[e] = !0;
	}), J({}, t, { displaced: {
		all: c.all,
		invisible: d,
		visible: f
	} });
}), Ei = (function(e, t) {
	return sr(e.scroll.diff.displacement, t);
}), Di = (function(e) {
	var t = e.pageBorderBoxCenter, n = e.draggable, r = cr(Ei(e.viewport, t), n.page.borderBox.center);
	return sr(n.client.borderBox.center, r);
}), Oi = (function(e) {
	var t = e.draggable, n = e.destination, r = e.newPageBorderBoxCenter, i = e.viewport, a = e.withDroppableDisplacement, o = e.onlyOnMainAxis, s = o !== void 0 && o, c = cr(r, t.page.borderBox.center), l = {
		target: gr(t.page.borderBox, c),
		destination: n,
		withDroppableDisplacement: a,
		viewport: i
	};
	return s ? $r(l) : Qr(l);
}), ki = (function(e) {
	var t = e.isMovingForward, n = e.draggable, r = e.destination, i = e.draggables, a = e.previousImpact, o = e.viewport, s = e.previousPageBorderBoxCenter, c = e.previousClientSelection, l = e.afterCritical;
	if (!r.isEnabled) return null;
	var u = Mr(r.descriptor.id, i), d = Lr(n, r), f = Ir({
		isMovingForward: t,
		draggable: n,
		destination: r,
		insideDestination: u,
		previousImpact: a
	}) || li({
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
	var p = xi({
		impact: f,
		draggable: n,
		droppable: r,
		draggables: i,
		afterCritical: l
	});
	if (Oi({
		draggable: n,
		destination: r,
		newPageBorderBoxCenter: p,
		viewport: o.frame,
		withDroppableDisplacement: !1,
		onlyOnMainAxis: !0
	})) return {
		clientSelection: Di({
			pageBorderBoxCenter: p,
			draggable: n,
			viewport: o
		}),
		impact: f,
		scrollJumpRequest: null
	};
	var m = cr(p, s);
	return {
		clientSelection: c,
		impact: Ti({
			impact: f,
			viewport: o,
			destination: r,
			draggables: i,
			maxScrollChange: m
		}),
		scrollJumpRequest: m
	};
}), Ai = function(e) {
	var t = e.subject.active;
	return !t && X(!1), t;
}, ji = (function(e) {
	var t = e.isMovingForward, n = e.pageBorderBoxCenter, r = e.source, i = e.droppables, a = e.viewport, o = r.subject.active;
	if (!o) return null;
	var s = r.axis, c = Vr(o[s.start], o[s.end]), l = Ar(i).filter(function(e) {
		return e !== r;
	}).filter(function(e) {
		return e.isEnabled;
	}).filter(function(e) {
		return !!e.subject.active;
	}).filter(function(e) {
		return Hr(a.frame)(Ai(e));
	}).filter(function(e) {
		var n = Ai(e);
		return t ? o[s.crossAxisEnd] < n[s.crossAxisEnd] : n[s.crossAxisStart] < o[s.crossAxisStart];
	}).filter(function(e) {
		var t = Ai(e), n = Vr(t[s.start], t[s.end]);
		return c(t[s.start]) || c(t[s.end]) || n(o[s.start]) || n(o[s.end]);
	}).sort(function(e, n) {
		var r = Ai(e)[s.crossAxisStart], i = Ai(n)[s.crossAxisStart];
		return t ? r - i : i - r;
	}).filter(function(e, t, n) {
		return Ai(e)[s.crossAxisStart] === Ai(n[0])[s.crossAxisStart];
	});
	if (!l.length) return null;
	if (l.length === 1) return l[0];
	var u = l.filter(function(e) {
		return Vr(Ai(e)[s.start], Ai(e)[s.end])(n[s.line]);
	});
	return u.length === 1 ? u[0] : u.length > 1 ? u.sort(function(e, t) {
		return Ai(e)[s.start] - Ai(t)[s.start];
	})[0] : l.sort(function(e, t) {
		var r = pr(n, _r(Ai(e))), i = pr(n, _r(Ai(t)));
		return r === i ? Ai(e)[s.start] - Ai(t)[s.start] : r - i;
	})[0];
}), Mi = function(e, t) {
	var n = e.page.borderBox.center;
	return oi(e.descriptor.id, t) ? cr(n, t.displacedBy.point) : n;
}, Ni = function(e, t) {
	var n = e.page.borderBox;
	return oi(e.descriptor.id, t) ? gr(n, ur(t.displacedBy.point)) : n;
}, Pi = (function(e) {
	var t = e.pageBorderBoxCenter, n = e.viewport, r = e.destination, i = e.insideDestination, a = e.afterCritical;
	return i.filter(function(e) {
		return Qr({
			target: Ni(e, a),
			destination: r,
			viewport: n.frame,
			withDroppableDisplacement: !0
		});
	}).sort(function(e, n) {
		var i = fr(t, yi(r, Mi(e, a))), o = fr(t, yi(r, Mi(n, a)));
		return i < o ? -1 : o < i ? 1 : e.descriptor.index - n.descriptor.index;
	})[0] || null;
}), Fi = Fn(function(e, t) {
	var n = t[e.line];
	return {
		value: n,
		point: dr(e.line, n)
	};
}), Ii = function(e, t, n) {
	var r = e.axis;
	if (e.descriptor.mode === "virtual") return dr(r.line, t[r.line]);
	var i = e.subject.page.contentBox[r.size], a = Mr(e.descriptor.id, n).reduce(function(e, t) {
		return e + t.client.marginBox[r.size];
	}, 0) + t[r.line] - i;
	return a <= 0 ? null : dr(r.line, a);
}, Li = function(e, t) {
	return J({}, e, { scroll: J({}, e.scroll, { max: t }) });
}, Ri = function(e, t, n) {
	var r = e.frame;
	Lr(t, e) && X(!1), e.subject.withPlaceholder && X(!1);
	var i = Fi(e.axis, t.displaceBy).point, a = Ii(e, i, n), o = {
		placeholderSize: i,
		increasedBy: a,
		oldFrameMaxScroll: e.frame ? e.frame.scroll.max : null
	};
	if (!r) {
		var s = Sr({
			page: e.subject.page,
			withPlaceholder: o,
			axis: e.axis,
			frame: e.frame
		});
		return J({}, e, { subject: s });
	}
	var c = Li(r, a ? sr(r.scroll.max, a) : r.scroll.max), l = Sr({
		page: e.subject.page,
		withPlaceholder: o,
		axis: e.axis,
		frame: c
	});
	return J({}, e, {
		subject: l,
		frame: c
	});
}, zi = function(e) {
	var t = e.subject.withPlaceholder;
	!t && X(!1);
	var n = e.frame;
	if (!n) {
		var r = Sr({
			page: e.subject.page,
			axis: e.axis,
			frame: null,
			withPlaceholder: null
		});
		return J({}, e, { subject: r });
	}
	var i = t.oldFrameMaxScroll;
	!i && X(!1);
	var a = Li(n, i), o = Sr({
		page: e.subject.page,
		axis: e.axis,
		frame: a,
		withPlaceholder: null
	});
	return J({}, e, {
		subject: o,
		frame: a
	});
}, Bi = (function(e) {
	var t = e.previousPageBorderBoxCenter, n = e.moveRelativeTo, r = e.insideDestination, i = e.draggable, a = e.draggables, o = e.destination, s = e.viewport, c = e.afterCritical;
	if (!n) {
		if (r.length) return null;
		var l = {
			displaced: zr,
			displacedBy: Rr,
			at: {
				type: "REORDER",
				destination: {
					droppableId: o.descriptor.id,
					index: 0
				}
			}
		}, u = xi({
			impact: l,
			draggable: i,
			droppable: o,
			draggables: a,
			afterCritical: c
		});
		return Oi({
			draggable: i,
			destination: Lr(i, o) ? o : Ri(o, i, a),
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
	return ai({
		draggable: i,
		insideDestination: r,
		destination: o,
		viewport: s,
		displacedBy: Fi(o.axis, i.displaceBy),
		last: zr,
		index: f
	});
}), Vi = (function(e) {
	var t = e.isMovingForward, n = e.previousPageBorderBoxCenter, r = e.draggable, i = e.isOver, a = e.draggables, o = e.droppables, s = e.viewport, c = e.afterCritical, l = ji({
		isMovingForward: t,
		pageBorderBoxCenter: n,
		source: i,
		droppables: o,
		viewport: s
	});
	if (!l) return null;
	var u = Mr(l.descriptor.id, a), d = Bi({
		previousPageBorderBoxCenter: n,
		destination: l,
		draggable: r,
		draggables: a,
		moveRelativeTo: Pi({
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
		clientSelection: Di({
			pageBorderBoxCenter: xi({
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
}), Hi = (function(e) {
	var t = e.at;
	return t ? t.type === "REORDER" ? t.destination.droppableId : t.combine.droppableId : null;
}), Ui = function(e, t) {
	var n = Hi(e);
	return n ? t[n] : null;
}, Wi = (function(e) {
	var t = e.state, n = e.type, r = Ui(t.impact, t.dimensions.droppables), i = !!r, a = t.dimensions.droppables[t.critical.droppable.id], o = r || a, s = o.axis.direction, c = s === "vertical" && (n === "MOVE_UP" || n === "MOVE_DOWN") || s === "horizontal" && (n === "MOVE_LEFT" || n === "MOVE_RIGHT");
	if (c && !i) return null;
	var l = n === "MOVE_DOWN" || n === "MOVE_RIGHT", u = t.dimensions.draggables[t.critical.draggable.id], d = t.current.page.borderBoxCenter, f = t.dimensions, p = f.draggables, m = f.droppables;
	return c ? ki({
		isMovingForward: l,
		previousPageBorderBoxCenter: d,
		draggable: u,
		destination: o,
		draggables: p,
		viewport: t.viewport,
		previousClientSelection: t.current.client.selection,
		previousImpact: t.impact,
		afterCritical: t.afterCritical
	}) : Vi({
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
function Gi(e) {
	return e.phase === "DRAGGING" || e.phase === "COLLECTING";
}
function Ki(e) {
	var t = Vr(e.top, e.bottom), n = Vr(e.left, e.right);
	return function(e) {
		return t(e.y) && n(e.x);
	};
}
function qi(e, t) {
	return e.left < t.right && e.right > t.left && e.top < t.bottom && e.bottom > t.top;
}
function Ji(e) {
	var t = e.pageBorderBox, n = e.draggable, r = e.candidates, i = n.page.borderBox.center, a = r.map(function(e) {
		var n = e.axis, r = dr(e.axis.line, t.center[n.line], e.page.borderBox.center[n.crossAxisLine]);
		return {
			id: e.descriptor.id,
			distance: fr(i, r)
		};
	}).sort(function(e, t) {
		return t.distance - e.distance;
	});
	return a[0] ? a[0].id : null;
}
function Yi(e) {
	var t = e.pageBorderBox, n = e.draggable, r = Ar(e.droppables).filter(function(e) {
		if (!e.isEnabled) return !1;
		var n = e.subject.active;
		if (!n || !qi(t, n)) return !1;
		if (Ki(n)(t.center)) return !0;
		var r = e.axis, i = n.center[r.crossAxisLine], a = t[r.crossAxisStart], o = t[r.crossAxisEnd], s = Vr(n[r.crossAxisStart], n[r.crossAxisEnd]), c = s(a), l = s(o);
		return !c && !l ? !0 : c ? a < i : o > i;
	});
	return r.length ? r.length === 1 ? r[0].descriptor.id : Ji({
		pageBorderBox: t,
		draggable: n,
		candidates: r
	}) : null;
}
var Xi = function(e, t) {
	return bn(gr(e, t));
}, Zi = (function(e, t) {
	var n = e.frame;
	return n ? Xi(t, n.scroll.diff.value) : t;
});
function Qi(e) {
	var t = e.displaced, n = e.id;
	return !!(t.visible[n] || t.invisible[n]);
}
function $i(e) {
	var t = e.draggable, n = e.closest, r = e.inHomeList;
	return n ? r && n.descriptor.index > t.descriptor.index ? n.descriptor.index - 1 : n.descriptor.index : null;
}
var ea = (function(e) {
	var t = e.pageBorderBoxWithDroppableScroll, n = e.draggable, r = e.destination, i = e.insideDestination, a = e.last, o = e.viewport, s = e.afterCritical, c = r.axis, l = Fi(r.axis, n.displaceBy), u = l.value, d = t[c.start], f = t[c.end];
	return ai({
		draggable: n,
		insideDestination: i,
		destination: r,
		viewport: o,
		last: a,
		displacedBy: l,
		index: $i({
			draggable: n,
			closest: Er(Fr(n, i), function(e) {
				var t = e.descriptor.id, n = e.page.borderBox.center[c.line], r = oi(t, s), i = Qi({
					displaced: a,
					id: t
				});
				return r ? i ? f <= n : d < n - u : i ? f <= n + u : d < n;
			}),
			inHomeList: Lr(n, r)
		})
	});
}), ta = 4, na = (function(e) {
	var t = e.draggable, n = e.pageBorderBoxWithDroppableScroll, r = e.previousImpact, i = e.destination, a = e.insideDestination, o = e.afterCritical;
	if (!i.isCombineEnabled) return null;
	var s = i.axis, c = Fi(i.axis, t.displaceBy), l = c.value, u = n[s.start], d = n[s.end], f = Er(Fr(t, a), function(e) {
		var t = e.descriptor.id, n = e.page.borderBox, i = n[s.size] / ta, a = oi(t, o), c = Qi({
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
}), ra = (function(e) {
	var t = e.pageOffset, n = e.draggable, r = e.draggables, i = e.droppables, a = e.previousImpact, o = e.viewport, s = e.afterCritical, c = Xi(n.page.borderBox, t), l = Yi({
		pageBorderBox: c,
		draggable: n,
		droppables: i
	});
	if (!l) return Br;
	var u = i[l], d = Mr(u.descriptor.id, r), f = Zi(u, c);
	return na({
		pageBorderBoxWithDroppableScroll: f,
		draggable: n,
		previousImpact: a,
		destination: u,
		insideDestination: d,
		afterCritical: s
	}) || ea({
		pageBorderBoxWithDroppableScroll: f,
		draggable: n,
		destination: u,
		insideDestination: d,
		last: a.displaced,
		viewport: o,
		afterCritical: s
	});
}), ia = (function(e, t) {
	var n;
	return J({}, e, (n = {}, n[t.descriptor.id] = t, n));
}), aa = function(e) {
	var t = e.previousImpact, n = e.impact, r = e.droppables, i = Hi(t), a = Hi(n);
	if (!i || i === a) return r;
	var o = r[i];
	return o.subject.withPlaceholder ? ia(r, zi(o)) : r;
}, oa = (function(e) {
	var t = e.draggable, n = e.draggables, r = e.droppables, i = e.previousImpact, a = e.impact, o = aa({
		previousImpact: i,
		impact: a,
		droppables: r
	}), s = Hi(a);
	if (!s) return o;
	var c = r[s];
	return Lr(t, c) || c.subject.withPlaceholder ? o : ia(o, Ri(c, t, n));
}), sa = (function(e) {
	var t = e.state, n = e.clientSelection, r = e.dimensions, i = e.viewport, a = e.impact, o = e.scrollJumpRequest, s = i || t.viewport, c = r || t.dimensions, l = n || t.current.client.selection, u = cr(l, t.initial.client.selection), d = {
		offset: u,
		selection: l,
		borderBoxCenter: sr(t.initial.client.borderBoxCenter, u)
	}, f = {
		selection: sr(d.selection, s.scroll.current),
		borderBoxCenter: sr(d.borderBoxCenter, s.scroll.current),
		offset: sr(d.offset, s.scroll.diff.value)
	}, p = {
		client: d,
		page: f
	};
	if (t.phase === "COLLECTING") return J({ phase: "COLLECTING" }, t, {
		dimensions: c,
		viewport: s,
		current: p
	});
	var m = c.draggables[t.critical.draggable.id], h = a || ra({
		pageOffset: f.offset,
		draggable: m,
		draggables: c.draggables,
		droppables: c.droppables,
		previousImpact: t.impact,
		viewport: s,
		afterCritical: t.afterCritical
	}), g = oa({
		draggable: m,
		impact: h,
		previousImpact: t.impact,
		draggables: c.draggables,
		droppables: c.droppables
	});
	return J({}, t, {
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
function ca(e, t) {
	return e.map(function(e) {
		return t[e];
	});
}
var la = (function(e) {
	var t = e.impact, n = e.viewport, r = e.draggables, i = e.destination, a = e.forceShouldAnimate, o = t.displaced, s = ni({
		afterDragging: ca(o.all, r),
		destination: i,
		displacedBy: t.displacedBy,
		viewport: n.frame,
		forceShouldAnimate: a,
		last: o
	});
	return J({}, t, { displaced: s });
}), ua = (function(e) {
	var t = e.impact, n = e.draggable, r = e.droppable, i = e.draggables, a = e.viewport;
	return Di({
		pageBorderBoxCenter: xi({
			impact: t,
			draggable: n,
			draggables: i,
			droppable: r,
			afterCritical: e.afterCritical
		}),
		draggable: n,
		viewport: a
	});
}), da = (function(e) {
	var t = e.state, n = e.dimensions, r = e.viewport;
	t.movementMode !== "SNAP" && X(!1);
	var i = t.impact, a = r || t.viewport, o = n || t.dimensions, s = o.draggables, c = o.droppables, l = s[t.critical.draggable.id], u = Hi(i);
	!u && X(!1);
	var d = c[u], f = la({
		impact: i,
		viewport: a,
		destination: d,
		draggables: s
	});
	return sa({
		impact: f,
		clientSelection: ua({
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
}), fa = (function(e) {
	return {
		index: e.index,
		droppableId: e.droppableId
	};
}), pa = (function(e) {
	var t = e.draggable, n = e.home, r = e.draggables, i = e.viewport, a = Fi(n.axis, t.displaceBy), o = Mr(n.descriptor.id, r), s = o.indexOf(t);
	s === -1 && X(!1);
	var c = o.slice(s + 1), l = c.reduce(function(e, t) {
		return e[t.descriptor.id] = !0, e;
	}, {}), u = {
		inVirtualList: n.descriptor.mode === "virtual",
		displacedBy: a,
		effected: l
	};
	return {
		impact: {
			displaced: ni({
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
				destination: fa(t.descriptor)
			}
		},
		afterCritical: u
	};
}), ma = (function(e, t) {
	return {
		draggables: e.draggables,
		droppables: ia(e.droppables, t)
	};
}), ha = (function(e) {
	var t = e.draggable, n = e.offset, r = e.initialWindowScroll, i = On(t.client, n), a = kn(i, r);
	return J({}, t, {
		placeholder: J({}, t.placeholder, { client: i }),
		client: i,
		page: a
	});
}), ga = (function(e) {
	var t = e.frame;
	return !t && X(!1), t;
}), _a = (function(e) {
	var t = e.additions, n = e.updatedDroppables, r = e.viewport, i = r.scroll.diff.value;
	return t.map(function(e) {
		return ha({
			draggable: e,
			offset: sr(i, ga(n[e.descriptor.droppableId]).scroll.diff.value),
			initialWindowScroll: r.scroll.initial
		});
	});
}), va = (function(e) {
	var t = e.state, n = e.published, r = n.modified.map(function(e) {
		return Cr(t.dimensions.droppables[e.droppableId], e.scroll);
	}), i = J({}, t.dimensions.droppables, {}, Or(r)), a = kr(_a({
		additions: n.additions,
		updatedDroppables: i,
		viewport: t.viewport
	})), o = J({}, t.dimensions.draggables, {}, a);
	n.removals.forEach(function(e) {
		delete o[e];
	});
	var s = {
		droppables: i,
		draggables: o
	}, c = Hi(t.impact), l = c ? s.droppables[c] : null, u = pa({
		draggable: s.draggables[t.critical.draggable.id],
		home: s.droppables[t.critical.droppable.id],
		draggables: o,
		viewport: t.viewport
	}), d = u.impact, f = u.afterCritical, p = l && l.isCombineEnabled ? t.impact : d, m = ra({
		pageOffset: t.current.page.offset,
		draggable: s.draggables[t.critical.draggable.id],
		draggables: s.draggables,
		droppables: s.droppables,
		previousImpact: p,
		viewport: t.viewport,
		afterCritical: f
	}), h = J({ phase: "DRAGGING" }, t, {
		phase: "DRAGGING",
		impact: m,
		onLiftImpact: d,
		dimensions: s,
		afterCritical: f,
		forceShouldAnimate: !1
	});
	return t.phase === "COLLECTING" ? h : J({ phase: "DROP_PENDING" }, h, {
		phase: "DROP_PENDING",
		reason: t.reason,
		isWaiting: !1
	});
}), ya = function(e) {
	return e.movementMode === "SNAP";
}, ba = function(e, t, n) {
	var r = ma(e.dimensions, t);
	return !ya(e) || n ? sa({
		state: e,
		dimensions: r
	}) : da({
		state: e,
		dimensions: r
	});
};
function xa(e) {
	return e.isDragging && e.movementMode === "SNAP" ? J({ phase: "DRAGGING" }, e, { scrollJumpRequest: null }) : e;
}
var Sa = {
	phase: "IDLE",
	completed: null,
	shouldFlush: !1
}, Ca = (function(e, t) {
	if (e === void 0 && (e = Sa), t.type === "FLUSH") return J({}, Sa, { shouldFlush: !0 });
	if (t.type === "INITIAL_PUBLISH") {
		e.phase !== "IDLE" && X(!1);
		var n = t.payload, r = n.critical, i = n.clientSelection, a = n.viewport, o = n.dimensions, s = n.movementMode, c = o.draggables[r.draggable.id], l = o.droppables[r.droppable.id], u = {
			selection: i,
			borderBoxCenter: c.client.borderBox.center,
			offset: or
		}, d = {
			client: u,
			page: {
				selection: sr(u.selection, a.scroll.initial),
				borderBoxCenter: sr(u.selection, a.scroll.initial),
				offset: sr(u.selection, a.scroll.diff.value)
			}
		}, f = Ar(o.droppables).every(function(e) {
			return !e.isFixedOnPage;
		}), p = pa({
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
	if (t.type === "COLLECTION_STARTING") return e.phase === "COLLECTING" || e.phase === "DROP_PENDING" ? e : (e.phase !== "DRAGGING" && X(!1), J({ phase: "COLLECTING" }, e, { phase: "COLLECTING" }));
	if (t.type === "PUBLISH_WHILE_DRAGGING") return e.phase !== "COLLECTING" && e.phase !== "DROP_PENDING" && X(!1), va({
		state: e,
		published: t.payload
	});
	if (t.type === "MOVE") {
		if (e.phase === "DROP_PENDING") return e;
		!Gi(e) && X(!1);
		var h = t.payload.client;
		return lr(h, e.current.client.selection) ? e : sa({
			state: e,
			clientSelection: h,
			impact: ya(e) ? e.impact : null
		});
	}
	if (t.type === "UPDATE_DROPPABLE_SCROLL") {
		if (e.phase === "DROP_PENDING" || e.phase === "COLLECTING") return xa(e);
		!Gi(e) && X(!1);
		var g = t.payload, _ = g.id, v = g.newScroll, y = e.dimensions.droppables[_];
		if (!y) return e;
		var b = Cr(y, v);
		return ba(e, b, !1);
	}
	if (t.type === "UPDATE_DROPPABLE_IS_ENABLED") {
		if (e.phase === "DROP_PENDING") return e;
		!Gi(e) && X(!1);
		var x = t.payload, S = x.id, C = x.isEnabled, w = e.dimensions.droppables[S];
		!w && X(!1), w.isEnabled === C && X(!1);
		var T = J({}, w, { isEnabled: C });
		return ba(e, T, !0);
	}
	if (t.type === "UPDATE_DROPPABLE_IS_COMBINE_ENABLED") {
		if (e.phase === "DROP_PENDING") return e;
		!Gi(e) && X(!1);
		var E = t.payload, D = E.id, O = E.isCombineEnabled, k = e.dimensions.droppables[D];
		!k && X(!1), k.isCombineEnabled === O && X(!1);
		var A = J({}, k, { isCombineEnabled: O });
		return ba(e, A, !0);
	}
	if (t.type === "MOVE_BY_WINDOW_SCROLL") {
		if (e.phase === "DROP_PENDING" || e.phase === "DROP_ANIMATING") return e;
		!Gi(e) && X(!1), !e.isWindowScrollAllowed && X(!1);
		var j = t.payload.newScroll;
		if (lr(e.viewport.scroll.current, j)) return xa(e);
		var M = Si(e.viewport, j);
		return ya(e) ? da({
			state: e,
			viewport: M
		}) : sa({
			state: e,
			viewport: M
		});
	}
	if (t.type === "UPDATE_VIEWPORT_MAX_SCROLL") {
		if (!Gi(e)) return e;
		var N = t.payload.maxScroll;
		if (lr(N, e.viewport.scroll.max)) return e;
		var P = J({}, e.viewport, { scroll: J({}, e.viewport.scroll, { max: N }) });
		return J({ phase: "DRAGGING" }, e, { viewport: P });
	}
	if (t.type === "MOVE_UP" || t.type === "MOVE_DOWN" || t.type === "MOVE_LEFT" || t.type === "MOVE_RIGHT") {
		if (e.phase === "COLLECTING" || e.phase === "DROP_PENDING") return e;
		e.phase !== "DRAGGING" && X(!1);
		var F = Wi({
			state: e,
			type: t.type
		});
		return F ? sa({
			state: e,
			impact: F.impact,
			clientSelection: F.clientSelection,
			scrollJumpRequest: F.scrollJumpRequest
		}) : e;
	}
	if (t.type === "DROP_PENDING") {
		var ee = t.payload.reason;
		return e.phase !== "COLLECTING" && X(!1), J({ phase: "DROP_PENDING" }, e, {
			phase: "DROP_PENDING",
			isWaiting: !0,
			reason: ee
		});
	}
	if (t.type === "DROP_ANIMATE") {
		var te = t.payload, I = te.completed, ne = te.dropDuration, L = te.newHomeClientOffset;
		return e.phase !== "DRAGGING" && e.phase !== "DROP_PENDING" && X(!1), {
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
}), wa = function(e) {
	return {
		type: "BEFORE_INITIAL_CAPTURE",
		payload: e
	};
}, Ta = function(e) {
	return {
		type: "LIFT",
		payload: e
	};
}, Ea = function(e) {
	return {
		type: "INITIAL_PUBLISH",
		payload: e
	};
}, Da = function(e) {
	return {
		type: "PUBLISH_WHILE_DRAGGING",
		payload: e
	};
}, Oa = function() {
	return {
		type: "COLLECTION_STARTING",
		payload: null
	};
}, ka = function(e) {
	return {
		type: "UPDATE_DROPPABLE_SCROLL",
		payload: e
	};
}, Aa = function(e) {
	return {
		type: "UPDATE_DROPPABLE_IS_ENABLED",
		payload: e
	};
}, ja = function(e) {
	return {
		type: "UPDATE_DROPPABLE_IS_COMBINE_ENABLED",
		payload: e
	};
}, Ma = function(e) {
	return {
		type: "MOVE",
		payload: e
	};
}, Na = function(e) {
	return {
		type: "MOVE_BY_WINDOW_SCROLL",
		payload: e
	};
}, Pa = function(e) {
	return {
		type: "UPDATE_VIEWPORT_MAX_SCROLL",
		payload: e
	};
}, Fa = function() {
	return {
		type: "MOVE_UP",
		payload: null
	};
}, Ia = function() {
	return {
		type: "MOVE_DOWN",
		payload: null
	};
}, La = function() {
	return {
		type: "MOVE_RIGHT",
		payload: null
	};
}, Ra = function() {
	return {
		type: "MOVE_LEFT",
		payload: null
	};
}, za = function() {
	return {
		type: "FLUSH",
		payload: null
	};
}, Ba = function(e) {
	return {
		type: "DROP_ANIMATE",
		payload: e
	};
}, Va = function(e) {
	return {
		type: "DROP_COMPLETE",
		payload: e
	};
}, Ha = function(e) {
	return {
		type: "DROP",
		payload: e
	};
}, Ua = function(e) {
	return {
		type: "DROP_PENDING",
		payload: e
	};
}, Wa = function() {
	return {
		type: "DROP_ANIMATION_FINISHED",
		payload: null
	};
}, Ga = (function(e) {
	return function(t) {
		var n = t.getState, r = t.dispatch;
		return function(t) {
			return function(i) {
				if (i.type !== "LIFT") t(i);
				else {
					var a = i.payload, o = a.id, s = a.clientSelection, c = a.movementMode, l = n();
					l.phase === "DROP_ANIMATING" && r(Va({ completed: l.completed })), n().phase !== "IDLE" && X(!1), r(za()), r(wa({
						draggableId: o,
						movementMode: c
					}));
					var u = {
						draggableId: o,
						scrollOptions: { shouldPublishImmediately: c === "SNAP" }
					}, d = e.startPublishing(u);
					r(Ea({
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
}), Ka = (function(e) {
	return function() {
		return function(t) {
			return function(n) {
				n.type === "INITIAL_PUBLISH" && e.dragging(), n.type === "DROP_ANIMATE" && e.dropping(n.payload.completed.result.reason), (n.type === "FLUSH" || n.type === "DROP_COMPLETE") && e.resting(), t(n);
			};
		};
	};
}), qa = {
	outOfTheWay: "cubic-bezier(0.2, 0, 0, 1)",
	drop: "cubic-bezier(.2,1,.1,1)"
}, Ja = {
	opacity: {
		drop: 0,
		combining: .7
	},
	scale: { drop: .75 }
}, Ya = {
	outOfTheWay: .2,
	minDropTime: .33,
	maxDropTime: .55
}, Xa = Ya.outOfTheWay + "s " + qa.outOfTheWay, Za = {
	fluid: "opacity " + Xa,
	snap: "transform " + Xa + ", opacity " + Xa,
	drop: function(e) {
		var t = e + "s " + qa.drop;
		return "transform " + t + ", opacity " + t;
	},
	outOfTheWay: "transform " + Xa,
	placeholder: "height " + Xa + ", width " + Xa + ", margin " + Xa
}, Qa = function(e) {
	return lr(e, or) ? null : "translate(" + e.x + "px, " + e.y + "px)";
}, $a = {
	moveTo: Qa,
	drop: function(e, t) {
		var n = Qa(e);
		return n ? t ? n + " scale(" + Ja.scale.drop + ")" : n : null;
	}
}, eo = Ya.minDropTime, to = Ya.maxDropTime, no = to - eo, ro = 1500, io = .6, ao = (function(e) {
	var t = e.current, n = e.destination, r = e.reason, i = fr(t, n);
	if (i <= 0) return eo;
	if (i >= ro) return to;
	var a = eo + i / ro * no, o = r === "CANCEL" ? a * io : a;
	return Number(o.toFixed(2));
}), oo = (function(e) {
	var t = e.impact, n = e.draggable, r = e.dimensions, i = e.viewport, a = e.afterCritical, o = r.draggables, s = r.droppables, c = Hi(t), l = c ? s[c] : null, u = s[n.descriptor.droppableId];
	return cr(ua({
		impact: t,
		draggable: n,
		draggables: o,
		afterCritical: a,
		droppable: l || u,
		viewport: i
	}), n.client.borderBox.center);
}), so = (function(e) {
	var t = e.draggables, n = e.reason, r = e.lastImpact, i = e.home, a = e.viewport, o = e.onLiftImpact;
	return !r.at || n !== "DROP" ? {
		impact: la({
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
		impact: J({}, r, { displaced: zr }),
		didDropInsideDroppable: !0
	};
}), co = (function(e) {
	var t = e.getState, n = e.dispatch;
	return function(e) {
		return function(r) {
			if (r.type !== "DROP") e(r);
			else {
				var i = t(), a = r.payload.reason;
				if (i.phase === "COLLECTING") n(Ua({ reason: a }));
				else if (i.phase !== "IDLE") {
					i.phase === "DROP_PENDING" && i.isWaiting && X(!1), i.phase !== "DRAGGING" && i.phase !== "DROP_PENDING" && X(!1);
					var o = i.critical, s = i.dimensions, c = s.draggables[i.critical.draggable.id], l = so({
						reason: a,
						lastImpact: i.impact,
						afterCritical: i.afterCritical,
						onLiftImpact: i.onLiftImpact,
						home: i.dimensions.droppables[i.critical.droppable.id],
						viewport: i.viewport,
						draggables: i.dimensions.draggables
					}), u = l.impact, d = l.didDropInsideDroppable, f = d ? Nr(u) : null, p = d ? Pr(u) : null, m = {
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
					}, g = oo({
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
					lr(i.current.client.offset, g) && !h.combine ? n(Va({ completed: _ })) : n(Ba({
						newHomeClientOffset: g,
						dropDuration: ao({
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
}), lo = (function() {
	return {
		x: window.pageXOffset,
		y: window.pageYOffset
	};
});
function uo(e) {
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
function fo(e) {
	var t = e.onWindowScroll;
	function n() {
		t(lo());
	}
	var r = In(n), i = uo(r), a = Gn;
	function o() {
		return a !== Gn;
	}
	function s() {
		o() && X(!1), a = qn(window, [i]);
	}
	function c() {
		!o() && X(!1), r.cancel(), a(), a = Gn;
	}
	return {
		start: s,
		stop: c,
		isActive: o
	};
}
var po = function(e) {
	return e.type === "DROP_COMPLETE" || e.type === "DROP_ANIMATE" || e.type === "FLUSH";
}, mo = (function(e) {
	var t = fo({ onWindowScroll: function(t) {
		e.dispatch(Na({ newScroll: t }));
	} });
	return function(e) {
		return function(n) {
			!t.isActive() && n.type === "INITIAL_PUBLISH" && t.start(), t.isActive() && po(n) && t.stop(), e(n);
		};
	};
}), ho = (function(e) {
	var t = !1, n = !1, r = setTimeout(function() {
		n = !0;
	}), i = function(i) {
		t || n || (t = !0, e(i), clearTimeout(r));
	};
	return i.wasCalled = function() {
		return t;
	}, i;
}), go = (function() {
	var e = [], t = function(t) {
		var n = Tr(e, function(e) {
			return e.timerId === t;
		});
		n === -1 && X(!1), e.splice(n, 1)[0].callback();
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
}), _o = function(e, t) {
	return e == null && t == null ? !0 : e == null || t == null ? !1 : e.droppableId === t.droppableId && e.index === t.index;
}, vo = function(e, t) {
	return e == null && t == null ? !0 : e == null || t == null ? !1 : e.draggableId === t.draggableId && e.droppableId === t.droppableId;
}, yo = function(e, t) {
	if (e === t) return !0;
	var n = e.draggable.id === t.draggable.id && e.draggable.droppableId === t.draggable.droppableId && e.draggable.type === t.draggable.type && e.draggable.index === t.draggable.index, r = e.droppable.id === t.droppable.id && e.droppable.type === t.droppable.type;
	return n && r;
}, bo = function(e, t) {
	t();
}, xo = function(e, t) {
	return {
		draggableId: e.draggable.id,
		type: e.droppable.type,
		source: {
			droppableId: e.droppable.id,
			index: e.draggable.index
		},
		mode: t
	};
}, So = function(e, t, n, r) {
	if (!e) n(r(t));
	else {
		var i = ho(n);
		e(t, { announce: i }), i.wasCalled() || n(r(t));
	}
}, Co = (function(e, t) {
	var n = go(), r = null, i = function(t, n) {
		r && X(!1), bo("onBeforeCapture", function() {
			var r = e().onBeforeCapture;
			r && r({
				draggableId: t,
				mode: n
			});
		});
	}, a = function(t, n) {
		r && X(!1), bo("onBeforeDragStart", function() {
			var r = e().onBeforeDragStart;
			r && r(xo(t, n));
		});
	}, o = function(i, a) {
		r && X(!1);
		var o = xo(i, a);
		r = {
			mode: a,
			lastCritical: i,
			lastLocation: o.source,
			lastCombine: null
		}, n.add(function() {
			bo("onDragStart", function() {
				return So(e().onDragStart, o, t, ar.onDragStart);
			});
		});
	}, s = function(i, a) {
		var o = Nr(a), s = Pr(a);
		!r && X(!1);
		var c = !yo(i, r.lastCritical);
		c && (r.lastCritical = i);
		var l = !_o(r.lastLocation, o);
		l && (r.lastLocation = o);
		var u = !vo(r.lastCombine, s);
		if (u && (r.lastCombine = s), c || l || u) {
			var d = J({}, xo(i, r.mode), {
				combine: s,
				destination: o
			});
			n.add(function() {
				bo("onDragUpdate", function() {
					return So(e().onDragUpdate, d, t, ar.onDragUpdate);
				});
			});
		}
	}, c = function() {
		!r && X(!1), n.flush();
	}, l = function(n) {
		!r && X(!1), r = null, bo("onDragEnd", function() {
			return So(e().onDragEnd, n, t, ar.onDragEnd);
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
			r && l(J({}, xo(r.lastCritical, r.mode), {
				combine: null,
				destination: null,
				reason: "CANCEL"
			}));
		}
	};
}), wo = (function(e, t) {
	var n = Co(e, t);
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
}), To = (function(e) {
	return function(t) {
		return function(n) {
			if (n.type !== "DROP_ANIMATION_FINISHED") t(n);
			else {
				var r = e.getState();
				r.phase !== "DROP_ANIMATING" && X(!1), e.dispatch(Va({ completed: r.completed }));
			}
		};
	};
}), Eo = (function(e) {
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
						e.getState().phase === "DROP_ANIMATING" && e.dispatch(Wa());
					}
				};
				n = requestAnimationFrame(function() {
					n = null, t = qn(window, [o]);
				});
			}
		};
	};
}), Do = (function(e) {
	return function() {
		return function(t) {
			return function(n) {
				(n.type === "DROP_COMPLETE" || n.type === "FLUSH" || n.type === "DROP_ANIMATE") && e.stopPublishing(), t(n);
			};
		};
	};
}), Oo = (function(e) {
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
}), ko = function(e) {
	return e.type === "DROP_COMPLETE" || e.type === "DROP_ANIMATE" || e.type === "FLUSH";
}, Ao = (function(e) {
	return function(t) {
		return function(n) {
			return function(r) {
				if (ko(r)) e.stop(), n(r);
				else if (r.type === "INITIAL_PUBLISH") {
					n(r);
					var i = t.getState();
					i.phase !== "DRAGGING" && X(!1), e.start(i);
				} else n(r), e.scroll(t.getState());
			};
		};
	};
}), jo = (function(e) {
	return function(t) {
		return function(n) {
			if (t(n), n.type === "PUBLISH_WHILE_DRAGGING") {
				var r = e.getState();
				r.phase === "DROP_PENDING" && (r.isWaiting || e.dispatch(Ha({ reason: r.reason })));
			}
		};
	};
}), Mo = fn, No = (function(e) {
	var t = e.dimensionMarshal, n = e.focusMarshal, r = e.styleMarshal, i = e.getResponders, a = e.announce, o = e.autoScroller;
	return ln(Ca, Mo(pn(Ka(r), Do(t), Ga(t), co, To, Eo, jo, Ao(o), mo, Oo(n), wo(i, a))));
}), Po = function() {
	return {
		additions: {},
		removals: {},
		modified: {}
	};
};
function Fo(e) {
	var t = e.registry, n = e.callbacks, r = Po(), i = null, a = function() {
		i ||= (n.collectionStarting(), requestAnimationFrame(function() {
			i = null;
			var e = r, a = e.additions, o = e.removals, s = e.modified, c = Object.keys(a).map(function(e) {
				return t.draggable.getById(e).getDimension(or);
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
			r = Po(), n.publish(u);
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
			i && (cancelAnimationFrame(i), i = null, r = Po());
		}
	};
}
var Io = (function(e) {
	var t = e.scrollHeight, n = e.scrollWidth, r = e.height, i = e.width, a = cr({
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
}), Lo = (function() {
	var e = document.documentElement;
	return !e && X(!1), e;
}), Ro = (function() {
	var e = Lo();
	return Io({
		scrollHeight: e.scrollHeight,
		scrollWidth: e.scrollWidth,
		width: e.clientWidth,
		height: e.clientHeight
	});
}), zo = (function() {
	var e = lo(), t = Ro(), n = e.y, r = e.x, i = Lo(), a = i.clientWidth, o = i.clientHeight;
	return {
		frame: bn({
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
				value: or,
				displacement: or
			}
		}
	};
}), Bo = (function(e) {
	var t = e.critical, n = e.scrollOptions, r = e.registry, i = zo(), a = i.scroll.current, o = t.droppable, s = r.droppable.getAllByType(o.type).map(function(e) {
		return e.callbacks.getDimensionAndWatchScroll(a, n);
	});
	return {
		dimensions: {
			draggables: kr(r.draggable.getAllByType(t.draggable.type).map(function(e) {
				return e.getDimension(a);
			})),
			droppables: Or(s)
		},
		critical: t,
		viewport: i
	};
});
function Vo(e, t, n) {
	return n.descriptor.id !== t.id && n.descriptor.type === t.type && e.droppable.getById(n.descriptor.droppableId).descriptor.mode === "virtual";
}
var Ho = (function(e, t) {
	var n = null, r = Fo({
		callbacks: {
			publish: t.publishWhileDragging,
			collectionStarting: t.collectionStarting
		},
		registry: e
	}), i = function(r, i) {
		!e.droppable.exists(r) && X(!1), n && t.updateDroppableIsEnabled({
			id: r,
			isEnabled: i
		});
	}, a = function(r, i) {
		n && (!e.droppable.exists(r) && X(!1), t.updateDroppableIsCombineEnabled({
			id: r,
			isCombineEnabled: i
		}));
	}, o = function(r, i) {
		n && (!e.droppable.exists(r) && X(!1), t.updateDroppableScroll({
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
		!n && X(!1);
		var i = n.critical.draggable;
		t.type === "ADDITION" && Vo(e, i, t.value) && r.add(t.value), t.type === "REMOVAL" && Vo(e, i, t.value) && r.remove(t.value);
	};
	return {
		updateDroppableIsEnabled: i,
		updateDroppableIsCombineEnabled: a,
		scrollDroppable: s,
		updateDroppableScroll: o,
		startPublishing: function(t) {
			n && X(!1);
			var r = e.draggable.getById(t.draggableId), i = e.droppable.getById(r.descriptor.droppableId), a = {
				draggable: r.descriptor,
				droppable: i.descriptor
			};
			return n = {
				critical: a,
				unsubscribe: e.subscribe(l)
			}, Bo({
				critical: a,
				registry: e,
				scrollOptions: t.scrollOptions
			});
		},
		stopPublishing: c
	};
}), Uo = (function(e, t) {
	return e.phase === "IDLE" ? !0 : e.phase !== "DROP_ANIMATING" || e.completed.result.draggableId === t ? !1 : e.completed.result.reason === "DROP";
}), Wo = (function(e) {
	window.scrollBy(e.x, e.y);
}), Go = Fn(function(e) {
	return Ar(e).filter(function(e) {
		return !(!e.isEnabled || !e.frame);
	});
}), Ko = function(e, t) {
	return Er(Go(t), function(t) {
		return !t.frame && X(!1), Ki(t.frame.pageMarginBox)(e);
	});
}, qo = (function(e) {
	var t = e.center, n = e.destination, r = e.droppables;
	if (n) {
		var i = r[n];
		return i.frame ? i : null;
	}
	return Ko(t, r);
}), Jo = {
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
}, Yo = (function(e, t) {
	return {
		startScrollingFrom: e[t.size] * Jo.startFromPercentage,
		maxScrollValueAt: e[t.size] * Jo.maxScrollAtPercentage
	};
}), Xo = (function(e) {
	var t = e.startOfRange, n = e.endOfRange, r = e.current, i = n - t;
	return i === 0 ? 0 : (r - t) / i;
}), Zo = 1, Qo = (function(e, t) {
	if (e > t.startScrollingFrom) return 0;
	if (e <= t.maxScrollValueAt) return Jo.maxPixelScroll;
	if (e === t.startScrollingFrom) return Zo;
	var n = 1 - Xo({
		startOfRange: t.maxScrollValueAt,
		endOfRange: t.startScrollingFrom,
		current: e
	}), r = Jo.maxPixelScroll * Jo.ease(n);
	return Math.ceil(r);
}), $o = Jo.durationDampening.accelerateAt, es = Jo.durationDampening.stopDampeningAt, ts = (function(e, t) {
	var n = t, r = es, i = Date.now() - n;
	if (i >= es) return e;
	if (i < $o) return Zo;
	var a = Xo({
		startOfRange: $o,
		endOfRange: r,
		current: i
	}), o = e * Jo.ease(a);
	return Math.ceil(o);
}), ns = (function(e) {
	var t = e.distanceToEdge, n = e.thresholds, r = e.dragStartTime, i = e.shouldUseTimeDampening, a = Qo(t, n);
	return a === 0 ? 0 : i ? Math.max(ts(a, r), Zo) : a;
}), rs = (function(e) {
	var t = e.container, n = e.distanceToEdges, r = e.dragStartTime, i = e.axis, a = e.shouldUseTimeDampening, o = Yo(t, i);
	return n[i.end] < n[i.start] ? ns({
		distanceToEdge: n[i.end],
		thresholds: o,
		dragStartTime: r,
		shouldUseTimeDampening: a
	}) : -1 * ns({
		distanceToEdge: n[i.start],
		thresholds: o,
		dragStartTime: r,
		shouldUseTimeDampening: a
	});
}), is = (function(e) {
	var t = e.container, n = e.subject, r = e.proposedScroll, i = n.height > t.height, a = n.width > t.width;
	return !a && !i ? r : a && i ? null : {
		x: a ? 0 : r.x,
		y: i ? 0 : r.y
	};
}), as = mr(function(e) {
	return e === 0 ? 0 : e;
}), os = (function(e) {
	var t = e.dragStartTime, n = e.container, r = e.subject, i = e.center, a = e.shouldUseTimeDampening, o = {
		top: i.y - n.top,
		right: n.right - i.x,
		bottom: n.bottom - i.y,
		left: i.x - n.left
	}, s = rs({
		container: n,
		distanceToEdges: o,
		dragStartTime: t,
		axis: Wr,
		shouldUseTimeDampening: a
	}), c = as({
		x: rs({
			container: n,
			distanceToEdges: o,
			dragStartTime: t,
			axis: Gr,
			shouldUseTimeDampening: a
		}),
		y: s
	});
	if (lr(c, or)) return null;
	var l = is({
		container: n,
		subject: r,
		proposedScroll: c
	});
	return l ? lr(l, or) ? null : l : null;
}), ss = mr(function(e) {
	return e === 0 ? 0 : e > 0 ? 1 : -1;
}), cs = function() {
	var e = function(e, t) {
		return e < 0 ? e : e > t ? e - t : 0;
	};
	return function(t) {
		var n = t.current, r = t.max, i = sr(n, t.change), a = {
			x: e(i.x, r.x),
			y: e(i.y, r.y)
		};
		return lr(a, or) ? null : a;
	};
}(), ls = function(e) {
	var t = e.max, n = e.current, r = e.change, i = {
		x: Math.max(n.x, t.x),
		y: Math.max(n.y, t.y)
	}, a = ss(r), o = cs({
		max: i,
		current: n,
		change: a
	});
	return !o || a.x !== 0 && o.x === 0 || a.y !== 0 && o.y === 0;
}, us = function(e, t) {
	return ls({
		current: e.scroll.current,
		max: e.scroll.max,
		change: t
	});
}, ds = function(e, t) {
	if (!us(e, t)) return null;
	var n = e.scroll.max;
	return cs({
		current: e.scroll.current,
		max: n,
		change: t
	});
}, fs = function(e, t) {
	var n = e.frame;
	return n ? ls({
		current: n.scroll.current,
		max: n.scroll.max,
		change: t
	}) : !1;
}, ps = function(e, t) {
	var n = e.frame;
	return !n || !fs(e, t) ? null : cs({
		current: n.scroll.current,
		max: n.scroll.max,
		change: t
	});
}, ms = (function(e) {
	var t = e.viewport, n = e.subject, r = e.center, i = e.dragStartTime, a = e.shouldUseTimeDampening, o = os({
		dragStartTime: i,
		container: t.frame,
		subject: n,
		center: r,
		shouldUseTimeDampening: a
	});
	return o && us(t, o) ? o : null;
}), hs = (function(e) {
	var t = e.droppable, n = e.subject, r = e.center, i = e.dragStartTime, a = e.shouldUseTimeDampening, o = t.frame;
	if (!o) return null;
	var s = os({
		dragStartTime: i,
		container: o.pageMarginBox,
		subject: n,
		center: r,
		shouldUseTimeDampening: a
	});
	return s && fs(t, s) ? s : null;
}), gs = (function(e) {
	var t = e.state, n = e.dragStartTime, r = e.shouldUseTimeDampening, i = e.scrollWindow, a = e.scrollDroppable, o = t.current.page.borderBoxCenter, s = t.dimensions.draggables[t.critical.draggable.id].page.marginBox;
	if (t.isWindowScrollAllowed) {
		var c = ms({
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
	var l = qo({
		center: o,
		destination: Hi(t.impact),
		droppables: t.dimensions.droppables
	});
	if (l) {
		var u = hs({
			dragStartTime: n,
			droppable: l,
			subject: s,
			center: o,
			shouldUseTimeDampening: r
		});
		u && a(l.descriptor.id, u);
	}
}), _s = (function(e) {
	var t = e.scrollWindow, n = e.scrollDroppable, r = In(t), i = In(n), a = null, o = function(e) {
		!a && X(!1);
		var t = a, n = t.shouldUseTimeDampening;
		gs({
			state: e,
			scrollWindow: r,
			scrollDroppable: i,
			dragStartTime: t.dragStartTime,
			shouldUseTimeDampening: n
		});
	};
	return {
		start: function(e) {
			a && X(!1);
			var t = Date.now(), n = !1, r = function() {
				n = !0;
			};
			gs({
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
}), vs = (function(e) {
	var t = e.move, n = e.scrollDroppable, r = e.scrollWindow, i = function(e, n) {
		t({ client: sr(e.current.client.selection, n) });
	}, a = function(e, t) {
		if (!fs(e, t)) return t;
		var r = ps(e, t);
		if (!r) return n(e.descriptor.id, t), null;
		var i = cr(t, r);
		return n(e.descriptor.id, i), cr(t, i);
	}, o = function(e, t, n) {
		if (!e || !us(t, n)) return n;
		var i = ds(t, n);
		if (!i) return r(n), null;
		var a = cr(n, i);
		return r(a), cr(n, a);
	};
	return function(e) {
		var t = e.scrollJumpRequest;
		if (t) {
			var n = Hi(e.impact);
			!n && X(!1);
			var r = a(e.dimensions.droppables[n], t);
			if (r) {
				var s = e.viewport, c = o(e.isWindowScrollAllowed, s, r);
				c && i(e, c);
			}
		}
	};
}), ys = (function(e) {
	var t = e.scrollDroppable, n = e.scrollWindow, r = e.move, i = _s({
		scrollWindow: n,
		scrollDroppable: t
	}), a = vs({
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
}), bs = "data-rbd", xs = function() {
	var e = bs + "-drag-handle";
	return {
		base: e,
		draggableId: e + "-draggable-id",
		contextId: e + "-context-id"
	};
}(), Ss = function() {
	var e = bs + "-draggable";
	return {
		base: e,
		contextId: e + "-context-id",
		id: e + "-id"
	};
}(), Cs = function() {
	var e = bs + "-droppable";
	return {
		base: e,
		contextId: e + "-context-id",
		id: e + "-id"
	};
}(), ws = { contextId: bs + "-scroll-container-context-id" }, Ts = function(e) {
	return function(t) {
		return "[" + t + "=\"" + e + "\"]";
	};
}, Es = function(e, t) {
	return e.map(function(e) {
		var n = e.styles[t];
		return n ? e.selector + " { " + n + " }" : "";
	}).join(" ");
}, Ds = "pointer-events: none;", Os = (function(e) {
	var t = Ts(e), n = function() {
		var e = "\n      cursor: -webkit-grab;\n      cursor: grab;\n    ";
		return {
			selector: t(xs.contextId),
			styles: {
				always: "\n          -webkit-touch-callout: none;\n          -webkit-tap-highlight-color: rgba(0,0,0,0);\n          touch-action: manipulation;\n        ",
				resting: e,
				dragging: Ds,
				dropAnimating: e
			}
		};
	}(), r = [
		function() {
			var e = "\n      transition: " + Za.outOfTheWay + ";\n    ";
			return {
				selector: t(Ss.contextId),
				styles: {
					dragging: e,
					dropAnimating: e,
					userCancel: e
				}
			};
		}(),
		n,
		{
			selector: t(Cs.contextId),
			styles: { always: "overflow-anchor: none;" }
		},
		{
			selector: "body",
			styles: { dragging: "\n        cursor: grabbing;\n        cursor: -webkit-grabbing;\n        user-select: none;\n        -webkit-user-select: none;\n        -moz-user-select: none;\n        -ms-user-select: none;\n        overflow-anchor: none;\n      " }
		}
	];
	return {
		always: Es(r, "always"),
		resting: Es(r, "resting"),
		dragging: Es(r, "dragging"),
		dropAnimating: Es(r, "dropAnimating"),
		userCancel: Es(r, "userCancel")
	};
}), ks = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? c : s, As = function() {
	var e = document.querySelector("head");
	return !e && X(!1), e;
}, js = function(e) {
	var t = document.createElement("style");
	return e && t.setAttribute("nonce", e), t.type = "text/css", t;
};
function Ms(e, t) {
	var n = _n(function() {
		return Os(e);
	}, [e]), r = u(null), i = u(null), a = Y(Fn(function(e) {
		var t = i.current;
		!t && X(!1), t.textContent = e;
	}), []), o = Y(function(e) {
		var t = r.current;
		!t && X(!1), t.textContent = e;
	}, []);
	ks(function() {
		(r.current || i.current) && X(!1);
		var s = js(t), c = js(t);
		return r.current = s, i.current = c, s.setAttribute(bs + "-always", e), c.setAttribute(bs + "-dynamic", e), As().appendChild(s), As().appendChild(c), o(n.always), a(n.resting), function() {
			var e = function(e) {
				var t = e.current;
				!t && X(!1), As().removeChild(t), e.current = null;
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
	var s = Y(function() {
		return a(n.dragging);
	}, [a, n.dragging]), c = Y(function(e) {
		a(e === "DROP" ? n.dropAnimating : n.userCancel);
	}, [
		a,
		n.dropAnimating,
		n.userCancel
	]), l = Y(function() {
		i.current && a(n.resting);
	}, [a, n.resting]);
	return _n(function() {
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
var Ns = (function(e) {
	return e && e.ownerDocument ? e.ownerDocument.defaultView : window;
});
function Ps(e) {
	return e instanceof Ns(e).HTMLElement;
}
function Fs(e, t) {
	var n = "[" + xs.contextId + "=\"" + e + "\"]", r = Dr(document.querySelectorAll(n));
	if (!r.length) return null;
	var i = Er(r, function(e) {
		return e.getAttribute(xs.draggableId) === t;
	});
	return !i || !Ps(i) ? null : i;
}
function Is(e) {
	var t = u({}), n = u(null), r = u(null), i = u(!1), a = Y(function(e, n) {
		var r = {
			id: e,
			focus: n
		};
		return t.current[e] = r, function() {
			var n = t.current;
			n[e] !== r && delete n[e];
		};
	}, []), o = Y(function(t) {
		var n = Fs(e, t);
		n && n !== document.activeElement && n.focus();
	}, [e]), s = Y(function(e, t) {
		n.current === e && (n.current = t);
	}, []), c = Y(function() {
		r.current || i.current && (r.current = requestAnimationFrame(function() {
			r.current = null;
			var e = n.current;
			e && o(e);
		}));
	}, [o]), l = Y(function(e) {
		n.current = null;
		var t = document.activeElement;
		t && t.getAttribute(xs.draggableId) === e && (n.current = e);
	}, []);
	return ks(function() {
		return i.current = !0, function() {
			i.current = !1;
			var e = r.current;
			e && cancelAnimationFrame(e);
		};
	}, []), _n(function() {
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
function Ls() {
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
		return !t && X(!1), t;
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
			return wr(e.draggables).filter(function(e) {
				return e.descriptor.type === t;
			});
		}
	};
	function s(t) {
		return e.droppables[t] || null;
	}
	function c(e) {
		var t = s(e);
		return !t && X(!1), t;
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
			return wr(e.droppables).filter(function(e) {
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
function Rs() {
	var e = _n(Ls, []);
	return s(function() {
		return function() {
			requestAnimationFrame(e.clean);
		};
	}, [e]), e;
}
var zs = f.createContext(null), Bs = (function() {
	var e = document.body;
	return !e && X(!1), e;
}), Vs = {
	position: "absolute",
	width: "1px",
	height: "1px",
	margin: "-1px",
	border: "0",
	padding: "0",
	overflow: "hidden",
	clip: "rect(0 0 0 0)",
	"clip-path": "inset(100%)"
}, Hs = function(e) {
	return "rbd-announcement-" + e;
};
function Us(e) {
	var t = _n(function() {
		return Hs(e);
	}, [e]), n = u(null);
	return s(function() {
		var e = document.createElement("div");
		return n.current = e, e.id = t, e.setAttribute("aria-live", "assertive"), e.setAttribute("aria-atomic", "true"), J(e.style, Vs), Bs().appendChild(e), function() {
			setTimeout(function() {
				var t = Bs();
				t.contains(e) && t.removeChild(e), e === n.current && (n.current = null);
			});
		};
	}, [t]), Y(function(e) {
		var t = n.current;
		t && (t.textContent = e);
	}, []);
}
var Ws = 0, Gs = { separator: "::" };
function Ks(e, t) {
	return t === void 0 && (t = Gs), _n(function() {
		return "" + e + t.separator + Ws++;
	}, [t.separator, e]);
}
function qs(e) {
	var t = e.contextId, n = e.uniqueId;
	return "rbd-hidden-text-" + t + "-" + n;
}
function Js(e) {
	var t = e.contextId, n = e.text, r = Ks("hidden-text", { separator: "-" }), i = _n(function() {
		return qs({
			contextId: t,
			uniqueId: r
		});
	}, [r, t]);
	return s(function() {
		var e = document.createElement("div");
		return e.id = i, e.textContent = n, e.style.display = "none", Bs().appendChild(e), function() {
			var t = Bs();
			t.contains(e) && t.removeChild(e);
		};
	}, [i, n]), i;
}
var Ys = f.createContext(null);
function Xs(e) {
	var t = u(e);
	return s(function() {
		t.current = e;
	}), t;
}
function Zs() {
	var e = null;
	function t() {
		return !!e;
	}
	function n(t) {
		return t === e;
	}
	function r(t) {
		e && X(!1);
		var n = { abandon: t };
		return e = n, n;
	}
	function i() {
		!e && X(!1), e = null;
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
var Qs = 9, $s = 13, ec = 27, tc = 32, nc = 33, rc = 34, ic = 35, ac = 36, oc = 37, sc = 38, cc = 39, lc = 40, uc = {}, dc = (uc[$s] = !0, uc[Qs] = !0, uc), fc = (function(e) {
	dc[e.keyCode] && e.preventDefault();
}), pc = function() {
	var e = "visibilitychange";
	return typeof document > "u" ? e : Er([
		e,
		"ms" + e,
		"webkit" + e,
		"moz" + e,
		"o" + e
	], function(e) {
		return "on" + e in document;
	}) || e;
}(), mc = 0, hc = 5;
function gc(e, t) {
	return Math.abs(t.x - e.x) >= hc || Math.abs(t.y - e.y) >= hc;
}
var _c = { type: "IDLE" };
function vc(e) {
	var t = e.cancel, n = e.completed, r = e.getPhase, i = e.setPhase;
	return [
		{
			eventName: "mousemove",
			fn: function(e) {
				var t = e.button, n = e.clientX, a = e.clientY;
				if (t === mc) {
					var o = {
						x: n,
						y: a
					}, s = r();
					s.type === "DRAGGING" ? (e.preventDefault(), s.actions.move(o)) : (s.type !== "PENDING" && X(!1), gc(s.point, o) && (e.preventDefault(), i({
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
				r().type === "PENDING" ? t() : e.keyCode === ec ? (e.preventDefault(), t()) : fc(e);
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
				n.type === "IDLE" && X(!1), n.actions.shouldRespectForcePress() ? t() : e.preventDefault();
			}
		},
		{
			eventName: pc,
			fn: t
		}
	];
}
function yc(e) {
	var t = u(_c), n = u(Gn), r = _n(function() {
		return {
			eventName: "mousedown",
			fn: function(t) {
				if (!t.defaultPrevented && t.button === mc && !(t.ctrlKey || t.metaKey || t.shiftKey || t.altKey)) {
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
	}, [e]), i = _n(function() {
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
	}, [e]), a = Y(function() {
		n.current = qn(window, [i, r], {
			passive: !1,
			capture: !0
		});
	}, [i, r]), o = Y(function() {
		t.current.type !== "IDLE" && (t.current = _c, n.current(), a());
	}, [a]), s = Y(function() {
		var e = t.current;
		o(), e.type === "DRAGGING" && e.actions.cancel({ shouldBlockNextClick: !0 }), e.type === "PENDING" && e.actions.abort();
	}, [o]), c = Y(function() {
		var e = {
			capture: !0,
			passive: !1
		}, r = vc({
			cancel: s,
			completed: o,
			getPhase: function() {
				return t.current;
			},
			setPhase: function(e) {
				t.current = e;
			}
		});
		n.current = qn(window, r, e);
	}, [s, o]), l = Y(function(e, n) {
		t.current.type !== "IDLE" && X(!1), t.current = {
			type: "PENDING",
			point: n,
			actions: e
		}, c();
	}, [c]);
	ks(function() {
		return a(), function() {
			n.current();
		};
	}, [a]);
}
var bc;
function xc() {}
var Sc = (bc = {}, bc[rc] = !0, bc[nc] = !0, bc[ac] = !0, bc[ic] = !0, bc);
function Cc(e, t) {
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
				t.keyCode === ec ? (t.preventDefault(), n()) : t.keyCode === tc ? (t.preventDefault(), r()) : t.keyCode === lc ? (t.preventDefault(), e.moveDown()) : t.keyCode === sc ? (t.preventDefault(), e.moveUp()) : t.keyCode === cc ? (t.preventDefault(), e.moveRight()) : t.keyCode === oc ? (t.preventDefault(), e.moveLeft()) : Sc[t.keyCode] ? t.preventDefault() : fc(t);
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
			eventName: pc,
			fn: n
		}
	];
}
function wc(e) {
	var t = u(xc), n = _n(function() {
		return {
			eventName: "keydown",
			fn: function(n) {
				if (n.defaultPrevented || n.keyCode !== tc) return;
				var i = e.findClosestDraggableId(n);
				if (!i) return;
				var a = e.tryGetLock(i, c, { sourceEvent: n });
				if (!a) return;
				n.preventDefault();
				var o = !0, s = a.snapLift();
				t.current();
				function c() {
					!o && X(!1), o = !1, t.current(), r();
				}
				t.current = qn(window, Cc(s, c), {
					capture: !0,
					passive: !1
				});
			}
		};
	}, [e]), r = Y(function() {
		t.current = qn(window, [n], {
			passive: !1,
			capture: !0
		});
	}, [n]);
	ks(function() {
		return r(), function() {
			t.current();
		};
	}, [r]);
}
var Tc = { type: "IDLE" }, Ec = 120, Dc = .15;
function Oc(e) {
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
				n().type === "DRAGGING" && e.keyCode === ec && e.preventDefault(), t();
			}
		},
		{
			eventName: pc,
			fn: t
		}
	];
}
function kc(e) {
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
				n.type === "IDLE" && X(!1);
				var i = e.touches[0];
				if (i && i.force >= Dc) {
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
			eventName: pc,
			fn: t
		}
	];
}
function Ac(e) {
	var t = u(Tc), n = u(Gn), r = Y(function() {
		return t.current;
	}, []), i = Y(function(e) {
		t.current = e;
	}, []), a = _n(function() {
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
	}, [e]), o = Y(function() {
		n.current = qn(window, [a], {
			capture: !0,
			passive: !1
		});
	}, [a]), s = Y(function() {
		var e = t.current;
		e.type !== "IDLE" && (e.type === "PENDING" && clearTimeout(e.longPressTimerId), i(Tc), n.current(), o());
	}, [o, i]), c = Y(function() {
		var e = t.current;
		s(), e.type === "DRAGGING" && e.actions.cancel({ shouldBlockNextClick: !0 }), e.type === "PENDING" && e.actions.abort();
	}, [s]), l = Y(function() {
		var e = {
			capture: !0,
			passive: !1
		}, t = {
			cancel: c,
			completed: s,
			getPhase: r
		}, i = qn(window, kc(t), e), a = qn(window, Oc(t), e);
		n.current = function() {
			i(), a();
		};
	}, [
		c,
		r,
		s
	]), d = Y(function() {
		var e = r();
		e.type !== "PENDING" && X(!1), i({
			type: "DRAGGING",
			actions: e.actions.fluidLift(e.point),
			hasMoved: !1
		});
	}, [r, i]), f = Y(function(e, t) {
		r().type !== "IDLE" && X(!1), i({
			type: "PENDING",
			point: t,
			actions: e,
			longPressTimerId: setTimeout(d, Ec)
		}), l();
	}, [
		l,
		r,
		i,
		d
	]);
	ks(function() {
		return o(), function() {
			n.current();
			var e = r();
			e.type === "PENDING" && (clearTimeout(e.longPressTimerId), i(Tc));
		};
	}, [
		r,
		o,
		i
	]), ks(function() {
		return qn(window, [{
			eventName: "touchmove",
			fn: function() {},
			options: {
				capture: !1,
				passive: !1
			}
		}]);
	}, []);
}
var jc = {
	input: !0,
	button: !0,
	textarea: !0,
	select: !0,
	option: !0,
	optgroup: !0,
	video: !0,
	audio: !0
};
function Mc(e, t) {
	if (t == null) return !1;
	if (jc[t.tagName.toLowerCase()]) return !0;
	var n = t.getAttribute("contenteditable");
	return n === "true" || n === "" || t !== e && Mc(e, t.parentElement);
}
function Nc(e, t) {
	var n = t.target;
	return Ps(n) ? Mc(e, n) : !1;
}
var Pc = (function(e) {
	return bn(e.getBoundingClientRect()).center;
});
function Fc(e) {
	return e instanceof Ns(e).Element;
}
var Ic = function() {
	var e = "matches";
	return typeof document > "u" ? e : Er([
		e,
		"msMatchesSelector",
		"webkitMatchesSelector"
	], function(e) {
		return e in Element.prototype;
	}) || e;
}();
function Lc(e, t) {
	return e == null ? null : e[Ic](t) ? e : Lc(e.parentElement, t);
}
function Rc(e, t) {
	return e.closest ? e.closest(t) : Lc(e, t);
}
function zc(e) {
	return "[" + xs.contextId + "=\"" + e + "\"]";
}
function Bc(e, t) {
	var n = t.target;
	if (!Fc(n)) return null;
	var r = Rc(n, zc(e));
	return !r || !Ps(r) ? null : r;
}
function Vc(e, t) {
	var n = Bc(e, t);
	return n ? n.getAttribute(xs.draggableId) : null;
}
function Hc(e, t) {
	var n = "[" + Ss.contextId + "=\"" + e + "\"]", r = Er(Dr(document.querySelectorAll(n)), function(e) {
		return e.getAttribute(Ss.id) === t;
	});
	return !r || !Ps(r) ? null : r;
}
function Uc(e) {
	e.preventDefault();
}
function Wc(e) {
	var t = e.expected, n = e.phase, r = e.isLockActive;
	return e.shouldWarn, !(!r() || t !== n);
}
function Gc(e) {
	var t = e.lockAPI, n = e.store, r = e.registry, i = e.draggableId;
	if (t.isClaimed()) return !1;
	var a = r.draggable.findById(i);
	return !(!a || !a.options.isEnabled || !Uo(n.getState(), i));
}
function Kc(e) {
	var t = e.lockAPI, n = e.contextId, r = e.store, i = e.registry, a = e.draggableId, o = e.forceSensorStop, s = e.sourceEvent;
	if (!Gc({
		lockAPI: t,
		store: r,
		registry: i,
		draggableId: a
	})) return null;
	var c = i.draggable.getById(a), l = Hc(n, c.descriptor.id);
	if (!l || s && !c.options.canDragInteractiveElements && Nc(l, s)) return null;
	var u = t.claim(o || Gn), d = "PRE_DRAG";
	function f() {
		return c.options.shouldRespectForcePress;
	}
	function p() {
		return t.isActive(u);
	}
	function m(e, t) {
		Wc({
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
		d !== "PRE_DRAG" && (n(), d !== "PRE_DRAG" && X(!1)), r.dispatch(Ta(e.liftActionArgs)), d = "DRAGGING";
		function i(t, i) {
			if (i === void 0 && (i = { shouldBlockNextClick: !1 }), e.cleanup(), i.shouldBlockNextClick) {
				var a = qn(window, [{
					eventName: "click",
					fn: Uc,
					options: {
						once: !0,
						passive: !1,
						capture: !0
					}
				}]);
				setTimeout(a);
			}
			n(), r.dispatch(Ha({ reason: t }));
		}
		return J({
			isActive: function() {
				return Wc({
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
		var t = In(function(e) {
			h(function() {
				return Ma({ client: e });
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
		return J({}, n, { move: t });
	}
	function v() {
		return g({
			liftActionArgs: {
				id: a,
				clientSelection: Pc(l),
				movementMode: "SNAP"
			},
			cleanup: Gn,
			actions: {
				moveUp: function() {
					return h(Fa);
				},
				moveRight: function() {
					return h(La);
				},
				moveDown: function() {
					return h(Ia);
				},
				moveLeft: function() {
					return h(Ra);
				}
			}
		});
	}
	function y() {
		Wc({
			expected: "PRE_DRAG",
			phase: d,
			isLockActive: p,
			shouldWarn: !0
		}) && t.release();
	}
	return {
		isActive: function() {
			return Wc({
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
var qc = [
	yc,
	wc,
	Ac
];
function Jc(e) {
	var t = e.contextId, n = e.store, r = e.registry, i = e.customSensors, a = e.enableDefaultSensors, o = [].concat(a ? qc : [], i || []), s = d(function() {
		return Zs();
	})[0], c = Y(function(e, t) {
		e.isDragging && !t.isDragging && s.tryAbandon();
	}, [s]);
	ks(function() {
		var e = n.getState();
		return n.subscribe(function() {
			var t = n.getState();
			c(e, t), e = t;
		});
	}, [
		s,
		n,
		c
	]), ks(function() {
		return s.tryAbandon;
	}, [s.tryAbandon]);
	for (var l = Y(function(e) {
		return Gc({
			lockAPI: s,
			registry: r,
			store: n,
			draggableId: e
		});
	}, [
		s,
		r,
		n
	]), u = Y(function(e, i, a) {
		return Kc({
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
	]), f = Y(function(e) {
		return Vc(t, e);
	}, [t]), p = Y(function(e) {
		var t = r.draggable.findById(e);
		return t ? t.options : null;
	}, [r.draggable]), m = Y(function() {
		s.isClaimed() && (s.tryAbandon(), n.getState().phase !== "IDLE" && n.dispatch(za()));
	}, [s, n]), h = Y(s.isClaimed, [s]), g = _n(function() {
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
var Yc = function(e) {
	return {
		onBeforeCapture: e.onBeforeCapture,
		onBeforeDragStart: e.onBeforeDragStart,
		onDragStart: e.onDragStart,
		onDragEnd: e.onDragEnd,
		onDragUpdate: e.onDragUpdate
	};
};
function Xc(e) {
	return !e.current && X(!1), e.current;
}
function Zc(e) {
	var t = e.contextId, n = e.setCallbacks, r = e.sensors, i = e.nonce, a = e.dragHandleUsageInstructions, o = u(null), c = Xs(e), l = Y(function() {
		return Yc(c.current);
	}, [c]), d = Us(t), p = Js({
		contextId: t,
		text: a
	}), m = Ms(t, i), h = Y(function(e) {
		Xc(o).dispatch(e);
	}, []), g = _n(function() {
		return dn({
			publishWhileDragging: Da,
			updateDroppableScroll: ka,
			updateDroppableIsEnabled: Aa,
			updateDroppableIsCombineEnabled: ja,
			collectionStarting: Oa
		}, h);
	}, [h]), _ = Rs(), v = _n(function() {
		return Ho(_, g);
	}, [_, g]), y = _n(function() {
		return ys(J({
			scrollWindow: Wo,
			scrollDroppable: v.scrollDroppable
		}, dn({ move: Ma }, h)));
	}, [v.scrollDroppable, h]), b = Is(t), x = _n(function() {
		return No({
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
	var S = Y(function() {
		var e = Xc(o);
		e.getState().phase !== "IDLE" && e.dispatch(za());
	}, []), C = Y(function() {
		var e = Xc(o).getState();
		return e.isDragging || e.phase === "DROP_ANIMATING";
	}, []);
	n(_n(function() {
		return {
			isDragging: C,
			tryAbort: S
		};
	}, [C, S]));
	var w = Y(function(e) {
		return Uo(Xc(o).getState(), e);
	}, []), T = Y(function() {
		return Gi(Xc(o).getState());
	}, []), E = _n(function() {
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
	return Jc({
		contextId: t,
		store: x,
		registry: _,
		customSensors: r,
		enableDefaultSensors: e.enableDefaultSensors !== !1
	}), s(function() {
		return S;
	}, [S]), f.createElement(Ys.Provider, { value: E }, f.createElement(Ae, {
		context: zs,
		store: x
	}, e.children));
}
var Qc = 0;
function $c() {
	return _n(function() {
		return "" + Qc++;
	}, []);
}
function el(e) {
	var t = $c(), n = e.dragHandleUsageInstructions || ar.dragHandleUsageInstructions;
	return f.createElement(Zn, null, function(r) {
		return f.createElement(Zc, {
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
var tl = function(e) {
	return function(t) {
		return e === t;
	};
}, nl = tl("scroll"), rl = tl("auto"), il = function(e, t) {
	return t(e.overflowX) || t(e.overflowY);
}, al = function(e) {
	var t = window.getComputedStyle(e), n = {
		overflowX: t.overflowX,
		overflowY: t.overflowY
	};
	return il(n, nl) || il(n, rl);
}, ol = function() {
	return !1;
}, sl = function e(t) {
	return t == null ? null : t === document.body ? ol() ? t : null : t === document.documentElement ? null : al(t) ? t : e(t.parentElement);
}, cl = (function(e) {
	return {
		x: e.scrollLeft,
		y: e.scrollTop
	};
}), ll = function e(t) {
	return t ? window.getComputedStyle(t).position === "fixed" || e(t.parentElement) : !1;
}, ul = (function(e) {
	return {
		closestScrollable: sl(e),
		isFixedOnPage: ll(e)
	};
}), dl = (function(e) {
	var t = e.descriptor, n = e.isEnabled, r = e.isCombineEnabled, i = e.isFixedOnPage, a = e.direction, o = e.client, s = e.page, c = e.closest, l = function() {
		if (!c) return null;
		var e = c.scrollSize, t = c.client, n = Io({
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
					value: or,
					displacement: or
				}
			}
		};
	}(), u = a === "vertical" ? Wr : Gr;
	return {
		descriptor: t,
		isCombineEnabled: r,
		isFixedOnPage: i,
		axis: u,
		isEnabled: n,
		client: o,
		page: s,
		frame: l,
		subject: Sr({
			page: s,
			withPlaceholder: null,
			axis: u,
			frame: l
		})
	};
}), fl = function(e, t) {
	var n = jn(e);
	if (!t || e !== t) return n;
	var r = n.paddingBox.top - t.scrollTop, i = n.paddingBox.left - t.scrollLeft, a = r + t.scrollHeight;
	return Tn({
		borderBox: xn({
			top: r,
			right: i + t.scrollWidth,
			bottom: a,
			left: i
		}, n.border),
		margin: n.margin,
		border: n.border,
		padding: n.padding
	});
}, pl = (function(e) {
	var t = e.ref, n = e.descriptor, r = e.env, i = e.windowScroll, a = e.direction, o = e.isDropDisabled, s = e.isCombineEnabled, c = e.shouldClipSubject, l = r.closestScrollable, u = fl(t, l), d = kn(u, i), f = function() {
		if (!l) return null;
		var e = jn(l), t = {
			scrollHeight: l.scrollHeight,
			scrollWidth: l.scrollWidth
		};
		return {
			client: e,
			page: kn(e, i),
			scroll: cl(l),
			scrollSize: t,
			shouldClipSubject: c
		};
	}();
	return dl({
		descriptor: n,
		isEnabled: !o,
		isCombineEnabled: s,
		isFixedOnPage: r.isFixedOnPage,
		direction: a,
		client: u,
		page: d,
		closest: f
	});
}), ml = { passive: !1 }, hl = { passive: !0 }, gl = (function(e) {
	return e.shouldPublishImmediately ? ml : hl;
});
function _l(e) {
	var t = o(e);
	return !t && X(!1), t;
}
var vl = function(e) {
	return e && e.env.closestScrollable || null;
};
function yl(e) {
	var t = u(null), n = _l(Ys), r = Ks("droppable"), i = n.registry, a = n.marshal, o = Xs(e), s = _n(function() {
		return {
			id: e.droppableId,
			type: e.type,
			mode: e.mode
		};
	}, [
		e.droppableId,
		e.mode,
		e.type
	]), c = u(s), l = _n(function() {
		return Fn(function(e, n) {
			!t.current && X(!1);
			var r = {
				x: e,
				y: n
			};
			a.updateDroppableScroll(s.id, r);
		});
	}, [s.id, a]), d = Y(function() {
		var e = t.current;
		return !e || !e.env.closestScrollable ? or : cl(e.env.closestScrollable);
	}, []), f = Y(function() {
		var e = d();
		l(e.x, e.y);
	}, [d, l]), p = _n(function() {
		return In(f);
	}, [f]), m = Y(function() {
		var e = t.current, n = vl(e);
		!(e && n) && X(!1), e.scrollOptions.shouldPublishImmediately ? f() : p();
	}, [p, f]), h = Y(function(e, r) {
		t.current && X(!1);
		var i = o.current, a = i.getDroppableRef();
		!a && X(!1);
		var c = ul(a), l = {
			ref: a,
			descriptor: s,
			env: c,
			scrollOptions: r
		};
		t.current = l;
		var u = pl({
			ref: a,
			descriptor: s,
			env: c,
			windowScroll: e,
			direction: i.direction,
			isDropDisabled: i.isDropDisabled,
			isCombineEnabled: i.isCombineEnabled,
			shouldClipSubject: !i.ignoreContainerClipping
		}), d = c.closestScrollable;
		return d && (d.setAttribute(ws.contextId, n.contextId), d.addEventListener("scroll", m, gl(l.scrollOptions))), u;
	}, [
		n.contextId,
		s,
		m,
		o
	]), g = Y(function() {
		var e = t.current, n = vl(e);
		return !(e && n) && X(!1), cl(n);
	}, []), _ = Y(function() {
		var e = t.current;
		!e && X(!1);
		var n = vl(e);
		t.current = null, n && (p.cancel(), n.removeAttribute(ws.contextId), n.removeEventListener("scroll", m, gl(e.scrollOptions)));
	}, [m, p]), v = Y(function(e) {
		var n = t.current;
		!n && X(!1);
		var r = vl(n);
		!r && X(!1), r.scrollTop += e.y, r.scrollLeft += e.x;
	}, []), y = _n(function() {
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
	]), b = _n(function() {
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
	ks(function() {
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
	]), ks(function() {
		t.current && a.updateDroppableIsEnabled(c.current.id, !e.isDropDisabled);
	}, [e.isDropDisabled, a]), ks(function() {
		t.current && a.updateDroppableIsCombineEnabled(c.current.id, e.isCombineEnabled);
	}, [e.isCombineEnabled, a]);
}
function bl() {}
var xl = {
	width: 0,
	height: 0,
	margin: vr
}, Sl = function(e) {
	var t = e.isAnimatingOpenOnMount, n = e.placeholder, r = e.animate;
	return t || r === "close" ? xl : {
		height: n.client.borderBox.height,
		width: n.client.borderBox.width,
		margin: n.client.margin
	};
}, Cl = function(e) {
	var t = e.isAnimatingOpenOnMount, n = e.placeholder, r = e.animate, i = Sl({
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
		transition: r === "none" ? null : Za.placeholder
	};
};
function wl(e) {
	var t = u(null), n = Y(function() {
		t.current &&= (clearTimeout(t.current), null);
	}, []), r = e.animate, i = e.onTransitionEnd, a = e.onClose, o = e.contextId, c = d(e.animate === "open"), l = c[0], p = c[1];
	s(function() {
		return l ? r === "open" ? t.current ? bl : (t.current = setTimeout(function() {
			t.current = null, p(!1);
		}), n) : (n(), p(!1), bl) : bl;
	}, [
		r,
		l,
		n
	]);
	var m = Y(function(e) {
		e.propertyName === "height" && (i(), r === "close" && a());
	}, [
		r,
		a,
		i
	]), h = Cl({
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
var Tl = f.memo(wl), El = f.createContext(null), Dl = function(e) {
	Xt(t, e);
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
}(f.PureComponent), Ol = {
	dragging: 5e3,
	dropAnimating: 4500
}, kl = function(e, t) {
	return t ? Za.drop(t.duration) : e ? Za.snap : Za.fluid;
}, Al = function(e, t) {
	return e ? t ? Ja.opacity.drop : Ja.opacity.combining : null;
}, jl = function(e) {
	return e.forceShouldAnimate == null ? e.mode === "SNAP" : e.forceShouldAnimate;
};
function Ml(e) {
	var t = e.dimension.client, n = e.offset, r = e.combineWith, i = e.dropping, a = !!r, o = jl(e), s = !!i, c = s ? $a.drop(n, a) : $a.moveTo(n);
	return {
		position: "fixed",
		top: t.marginBox.top,
		left: t.marginBox.left,
		boxSizing: "border-box",
		width: t.borderBox.width,
		height: t.borderBox.height,
		transition: kl(o, i),
		transform: c,
		opacity: Al(a, s),
		zIndex: s ? Ol.dropAnimating : Ol.dragging,
		pointerEvents: "none"
	};
}
function Nl(e) {
	return {
		transform: $a.moveTo(e.offset),
		transition: e.shouldAnimateDisplacement ? null : "none"
	};
}
function Pl(e) {
	return e.type === "DRAGGING" ? Ml(e) : Nl(e);
}
function Fl(e, t, n) {
	n === void 0 && (n = or);
	var r = window.getComputedStyle(t), i = An(t.getBoundingClientRect(), r), a = kn(i, n);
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
function Il(e) {
	var t = Ks("draggable"), n = e.descriptor, r = e.registry, i = e.getDraggableRef, a = e.canDragInteractiveElements, o = e.shouldRespectForcePress, s = e.isEnabled, c = _n(function() {
		return {
			canDragInteractiveElements: a,
			shouldRespectForcePress: o,
			isEnabled: s
		};
	}, [
		a,
		s,
		o
	]), l = Y(function(e) {
		var t = i();
		return !t && X(!1), Fl(n, t, e);
	}, [n, i]), d = _n(function() {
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
	ks(function() {
		return r.draggable.register(f.current), function() {
			return r.draggable.unregister(f.current);
		};
	}, [r.draggable]), ks(function() {
		if (p.current) p.current = !1;
		else {
			var e = f.current;
			f.current = d, r.draggable.update(d, e);
		}
	}, [d, r.draggable]);
}
function Ll(e) {
	e.preventDefault();
}
function Rl(e) {
	var t = u(null), n = Y(function(e) {
		t.current = e;
	}, []), r = Y(function() {
		return t.current;
	}, []), i = _l(Ys), a = i.contextId, o = i.dragHandleUsageInstructionsId, s = i.registry, c = _l(El), l = c.type, d = c.droppableId, f = _n(function() {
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
	v || Il(_n(function() {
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
	var x = _n(function() {
		return h ? {
			tabIndex: 0,
			role: "button",
			"aria-describedby": o,
			"data-rbd-drag-handle-draggable-id": m,
			"data-rbd-drag-handle-context-id": a,
			draggable: !1,
			onDragStart: Ll
		} : null;
	}, [
		a,
		o,
		m,
		h
	]), S = Y(function(e) {
		y.type === "DRAGGING" && y.dropping && e.propertyName === "transform" && b();
	}, [b, y]), C = _n(function() {
		return {
			innerRef: n,
			draggableProps: {
				"data-rbd-draggable-context-id": a,
				"data-rbd-draggable-id": m,
				style: Pl(y),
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
	]), w = _n(function() {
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
var zl = (function(e, t) {
	return e === t;
}), Bl = (function(e) {
	var t = e.combine, n = e.destination;
	return n ? n.droppableId : t ? t.droppableId : null;
}), Vl = function(e) {
	return e.combine ? e.combine.draggableId : null;
}, Hl = function(e) {
	return e.at && e.at.type === "COMBINE" ? e.at.combine.draggableId : null;
};
function Ul() {
	var e = Fn(function(e, t) {
		return {
			x: e,
			y: t
		};
	}), t = Fn(function(e, t, n, r, i) {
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
	}), n = Fn(function(e, n, r, i, a, o, s) {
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
			var a = r.current.client.offset, o = r.dimensions.draggables[i.draggableId], s = Hi(r.impact), c = Hl(r.impact), l = r.forceShouldAnimate;
			return n(e(a.x, a.y), r.movementMode, o, i.isClone, s, c, l);
		}
		if (r.phase === "DROP_ANIMATING") {
			var u = r.completed;
			if (u.result.draggableId !== i.draggableId) return null;
			var d = i.isClone, f = r.dimensions.draggables[i.draggableId], p = u.result, m = p.mode, h = Bl(p), g = Vl(p), _ = {
				duration: r.dropDuration,
				curve: qa.drop,
				moveTo: r.newHomeClientOffset,
				opacity: g ? Ja.opacity.drop : null,
				scale: g ? Ja.scale.drop : null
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
function Wl(e) {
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
var Gl = { mapped: {
	type: "SECONDARY",
	offset: or,
	combineTargetFor: null,
	shouldAnimateDisplacement: !0,
	snapshot: Wl(null)
} };
function Kl() {
	var e = Fn(function(e, t) {
		return {
			x: e,
			y: t
		};
	}), t = Fn(Wl), n = Fn(function(e, n, r) {
		return n === void 0 && (n = null), { mapped: {
			type: "SECONDARY",
			offset: e,
			combineTargetFor: n,
			shouldAnimateDisplacement: r,
			snapshot: t(n)
		} };
	}), r = function(e) {
		return e ? n(or, e, !0) : null;
	}, i = function(t, i, a, o) {
		var s = a.displaced.visible[t], c = !!(o.inVirtualList && o.effected[t]), l = Pr(a), u = l && l.draggableId === t ? i : null;
		if (!s) {
			if (!c) return r(u);
			if (a.displaced.invisible[t]) return null;
			var d = ur(o.displacedBy.point);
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
var ql = je(function() {
	var e = Ul(), t = Kl();
	return function(n, r) {
		return e(n, r) || t(n, r) || Gl;
	};
}, { dropAnimationFinished: Wa }, null, {
	context: zs,
	pure: !0,
	areStatePropsEqual: zl
})(Rl);
function Jl(e) {
	return _l(El).isUsingCloneFor === e.draggableId && !e.isClone ? null : f.createElement(ql, e);
}
function Yl(e) {
	var t = typeof e.isDragDisabled != "boolean" || !e.isDragDisabled, n = !!e.disableInteractiveElementBlocking, r = !!e.shouldRespectForcePress;
	return f.createElement(Jl, J({}, e, {
		isClone: !1,
		isEnabled: t,
		canDragInteractiveElements: n,
		shouldRespectForcePress: r
	}));
}
function Xl(e) {
	var t = o(Ys);
	!t && X(!1);
	var n = t.contextId, r = t.isMovementAllowed, i = u(null), a = u(null), s = e.children, c = e.droppableId, l = e.type, d = e.mode, p = e.direction, m = e.ignoreContainerClipping, h = e.isDropDisabled, g = e.isCombineEnabled, _ = e.snapshot, v = e.useClone, y = e.updateViewportMaxScroll, b = e.getContainerForClone, x = Y(function() {
		return i.current;
	}, []), S = Y(function(e) {
		i.current = e;
	}, []);
	Y(function() {
		return a.current;
	}, []);
	var C = Y(function(e) {
		a.current = e;
	}, []), w = Y(function() {
		r() && y({ maxScroll: Ro() });
	}, [r, y]);
	yl({
		droppableId: c,
		type: l,
		mode: d,
		direction: p,
		isDropDisabled: h,
		isCombineEnabled: g,
		ignoreContainerClipping: m,
		getDroppableRef: x
	});
	var T = f.createElement(Dl, {
		on: e.placeholder,
		shouldAnimate: e.shouldAnimatePlaceholder
	}, function(e) {
		var t = e.onClose, r = e.data, i = e.animate;
		return f.createElement(Tl, {
			placeholder: r,
			onClose: t,
			innerRef: C,
			animate: i,
			contextId: n,
			onTransitionEnd: w
		});
	}), E = _n(function() {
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
	]), D = v ? v.dragging.draggableId : null, O = _n(function() {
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
		var e = v.dragging, t = v.render, n = f.createElement(Jl, {
			draggableId: e.draggableId,
			index: e.source.index,
			isClone: !0,
			isEnabled: !0,
			shouldRespectForcePress: !1,
			canDragInteractiveElements: !0
		}, function(n, r) {
			return t(n, r, e);
		});
		return Pe.createPortal(n, b());
	}
	return f.createElement(El.Provider, { value: O }, s(E, _), k());
}
var Zl = function(e, t) {
	return e === t.droppable.type;
}, Ql = function(e, t) {
	return t.draggables[e.draggable.id];
}, $l = function() {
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
	}, t = J({}, e, { shouldAnimatePlaceholder: !1 }), n = Fn(function(e) {
		return {
			draggableId: e.id,
			type: e.type,
			source: {
				index: e.index,
				droppableId: e.droppableId
			}
		};
	}), r = Fn(function(r, i, a, o, s, c) {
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
			if (!Zl(o, l)) return t;
			var u = Ql(l, n.dimensions), d = Hi(n.impact) === a;
			return r(a, s, d, d, u, c);
		}
		if (n.phase === "DROP_ANIMATING") {
			var f = n.completed;
			if (!Zl(o, f.critical)) return t;
			var p = Ql(f.critical, n.dimensions);
			return r(a, s, Bl(f.result) === a, Hi(f.impact) === a, p, c);
		}
		if (n.phase === "IDLE" && n.completed && !n.shouldFlush) {
			var m = n.completed;
			if (!Zl(o, m.critical)) return t;
			var h = Hi(m.impact) === a, g = !!(m.impact.at && m.impact.at.type === "COMBINE"), _ = m.critical.droppable.id === a;
			return h ? g ? e : t : _ ? e : t;
		}
		return t;
	};
}, eu = { updateViewportMaxScroll: Pa };
function tu() {
	return !document.body && X(!1), document.body;
}
var nu = {
	mode: "standard",
	type: "DEFAULT",
	direction: "vertical",
	isDropDisabled: !1,
	isCombineEnabled: !1,
	ignoreContainerClipping: !1,
	renderClone: null,
	getContainerForClone: tu
}, ru = je($l, eu, null, {
	context: zs,
	pure: !0,
	areStatePropsEqual: zl
})(Xl);
ru.defaultProps = nu;
// node_modules/@craftercms/studio-ui/hooks/useActiveSiteId.js
function iu() {
	return Ne((e) => e.sites.active);
}
// crafterwf-widget-bundle/utils/sandboxItemStateUtils.ts
function au(e) {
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
function ou(e) {
	return e ? !!(e.deleted || e.disabled || e.systemProcessing || e.locked || e.submittedToLive || e.submittedToStaging || e.submitted || e.scheduled || e.new || e.modified || e.publishing) : !1;
}
// crafterwf-widget-bundle/utils/sandboxItemStateLabel.ts
var su = W({
	new: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.new",
		defaultMessage: "New"
	},
	modified: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.modified",
		defaultMessage: "Modified"
	},
	deleted: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.deleted",
		defaultMessage: "Deleted"
	},
	locked: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.locked",
		defaultMessage: "Locked"
	},
	systemProcessing: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.systemProcessing",
		defaultMessage: "System Processing"
	},
	submitted: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.submitted",
		defaultMessage: "Submitted"
	},
	scheduled: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.scheduled",
		defaultMessage: "Scheduled"
	},
	publishing: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.publishing",
		defaultMessage: "Publishing"
	},
	submittedToStaging: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.submittedToStaging",
		defaultMessage: "Submitted to staging"
	},
	submittedToLive: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.submittedToLive",
		defaultMessage: "Submitted to live"
	},
	disabled: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.disabled",
		defaultMessage: "Disabled"
	},
	live: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.live",
		defaultMessage: "Live"
	},
	staged: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.staged",
		defaultMessage: "Staged"
	},
	unpublished: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.unpublished",
		defaultMessage: "Unpublished"
	},
	notInWorkflow: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.notInWorkflow",
		defaultMessage: "Not in workflow"
	},
	lockedBy: {
		id: "de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.lockedBy",
		defaultMessage: "Locked by {username}"
	}
}), cu = {
	new: su.new,
	modified: su.modified,
	deleted: su.deleted,
	locked: su.locked,
	systemProcessing: su.systemProcessing,
	submitted: su.submitted,
	scheduled: su.scheduled,
	publishing: su.publishing,
	submittedToStaging: su.submittedToStaging,
	submittedToLive: su.submittedToLive,
	disabled: su.disabled
};
function lu(e, t) {
	if (!e?.stateMap) return "";
	if (!ou(e.stateMap)) return e.stateMap.live ? t(su.live) : e.stateMap.staged ? t(su.staged) : t(su.unpublished);
	let n = au(e.stateMap);
	return n ? n === "locked" && e.lockOwner?.username ? t(su.lockedBy, { username: e.lockOwner.username }) : t(cu[n] ?? su.notInWorkflow) : t(su.notInWorkflow);
}
// crafterwf-widget-bundle/components/AttachedSandboxItemDisplay.tsx
var uu = {
	display: "flex",
	alignItems: "center",
	gap: .75,
	minWidth: 0
}, du = {
	display: "inline-flex",
	alignItems: "center",
	flexShrink: 0,
	"& .MuiSvgIcon-root": { fontSize: "1.1rem" }
}, fu = ({ item: e, label: t, onClick: n }) => {
	let r = ou(e.stateMap) || e.systemType === "folder", { formatMessage: i } = G(), a = lu(e, i);
	return /* @__PURE__ */ q(T, {
		sx: {
			minWidth: 0,
			py: .25
		},
		children: [/* @__PURE__ */ q(T, {
			sx: uu,
			children: [/* @__PURE__ */ K(T, {
				sx: du,
				children: /* @__PURE__ */ K(qe, {
					item: e,
					fontSize: "small"
				})
			}), /* @__PURE__ */ K(U, {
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
		}), a ? /* @__PURE__ */ q(T, {
			sx: {
				...uu,
				pl: .25,
				mt: .25
			},
			children: [/* @__PURE__ */ K(T, {
				sx: du,
				children: K(r ? Je : Ye, {
					item: e,
					fontSize: "small",
					displayTooltip: !1
				})
			}), /* @__PURE__ */ K(U, {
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
function pu() {
	return Ne((e) => e.env);
}
// crafterwf-widget-bundle/utils/attachmentUtils.ts
var mu = W({ attachment: {
	id: "de.xima.craftercms.plugin.crafterwf.attachmentUtils.attachment",
	defaultMessage: "Attachment"
} });
function hu(e) {
	if (typeof e == "string") return hu({ path: e });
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
function gu(e) {
	return !!e?.startsWith("/static-assets/");
}
function _u(e) {
	if (!e || !e.trim()) return !1;
	let t = e.trim();
	return t !== "undefined" && t !== "null";
}
function vu(e) {
	if (!_u(e)) return !1;
	let t = e.trim();
	return t.startsWith("/site/") || t.startsWith("/static-assets/");
}
function yu(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	return e.forEach((e) => {
		if (!_u(e)) return;
		let r = e.trim();
		t.has(r) || (t.add(r), n.push(r));
	}), n;
}
function bu(e) {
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
function xu(e) {
	let t = bu(e.url || "");
	return t && gu(t) || t && _u(t) ? t : e.url || "#";
}
function Su(e, t) {
	let n = e.name?.trim();
	if (n && n !== "undefined" && n !== "null") return n;
	let r = bu(e.url || "");
	if (r) {
		let e = r.split("/").filter(Boolean);
		return e[e.length - 1] || r;
	}
	return e.url || t(mu.attachment);
}
// node_modules/@craftercms/studio-ui/state/actions/dialogs.js
var Cu = /*#__PURE__*/ tt("SHOW_HISTORY_DIALOG"), wu = /*#__PURE__*/ tt("SHOW_PUBLISH_DIALOG"), Tu = /*#__PURE__*/ tt("CLOSE_PUBLISH_DIALOG"), Eu = /*#__PURE__*/ tt("SHOW_DEPENDENCIES_DIALOG"), Du = /*#__PURE__*/ tt("SHOW_REJECT_DIALOG"), Ou = /*#__PURE__*/ tt("CLOSE_REJECT_DIALOG"), ku = /*#__PURE__*/ tt("SHOW_EDIT_DIALOG"), Au = /*#__PURE__*/ tt("SHOW_PREVIEW_DIALOG"), ju = /*#__PURE__*/ tt("UPDATE_PREVIEW_DIALOG"), Mu = /*#__PURE__*/ tt("FETCH_GUEST_MODEL");
(/* @__PURE__ */ tt("CONTENT_TYPE_DROP_TARGETS_RESPONSE")).type;
var Nu = /*#__PURE__*/ tt("EDIT_MODE_CHANGED"), Pu = W({
	loadContentFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.studioItemPreview.loadContentFailed",
		defaultMessage: "// Error loading content: {message}"
	},
	unknownError: {
		id: "de.xima.craftercms.plugin.crafterwf.studioItemPreview.unknownError",
		defaultMessage: "Unknown error"
	}
});
function Fu(e) {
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
function Iu(e) {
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
function Lu(e, t) {
	let { dispatch: n } = t, r = e.path;
	r && (n(Nu({ editMode: !1 })), n(Mu({ path: r })));
}
function Ru(e, t) {
	let { dispatch: n, site: r, authoringBase: i, guestBase: a, formatMessage: o } = t, s = e.path, c = e.label || e.name || s, l = Fu(e);
	switch (e.mimeType?.includes("audio/") && (l = "Audio"), l) {
		case "Image":
			n(Au({
				type: "image",
				title: c,
				url: s
			}));
			break;
		case "Page":
			n(Au({
				type: "page",
				title: c,
				url: `${a}${nt(s)}?crafterCMSGuestDisabled=true`
			}));
			break;
		case "Component":
		case "Taxonomy":
			n(ku({
				site: r,
				path: s,
				authoringBase: i,
				readonly: !0
			}));
			break;
		case "Video":
			n(Au({
				type: "video",
				title: c,
				url: s
			}));
			break;
		case "Audio":
			n(Au({
				type: "audio",
				title: c,
				url: s,
				mimeType: e.mimeType
			}));
			break;
		case "Pdf":
			n(Au({
				type: "pdf",
				title: c,
				url: s
			}));
			break;
		default: {
			let t = "txt";
			t = l === "Template" ? "ftl" : l === "Groovy" ? "groovy" : l === "JavaScript" ? "javascript" : l === "CSS" ? "css" : Iu(e), n(Au({
				type: "editor",
				title: c,
				url: s,
				path: s,
				mode: t
			})), Be(r, s).subscribe({
				next: (e) => {
					n(ju({ content: e }));
				},
				error: (e) => {
					console.error("Failed to fetch content for preview:", e), n(ju({ content: o(Pu.loadContentFailed, { message: e?.message || o(Pu.unknownError) }) }));
				}
			});
			break;
		}
	}
}
// crafterwf-widget-bundle/hooks/useStudioItemPreview.ts
function zu() {
	let e = Me(), t = iu(), { authoringBase: n, guestBase: r } = pu(), { formatMessage: i } = G();
	return {
		previewItem: a((a) => {
			a?.path && t && Ru(a, {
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
			_u(a) && t && He(t, a, { castAsDetailedItem: !0 }).subscribe({
				next(a) {
					Ru(a, {
						dispatch: e,
						site: t,
						authoringBase: n,
						guestBase: r,
						formatMessage: i
					});
				},
				error() {
					Ru({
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
			_u(a) && t && He(t, a, { castAsDetailedItem: !0 }).subscribe({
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
		inspectItem: a((a) => {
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
		])
	};
}
// node_modules/@craftercms/studio-ui/state/actions/misc.js
var Bu = /*#__PURE__*/ tt("BATCH_ACTIONS"), Vu = /*#__PURE__*/ tt("FETCH_ITEM_VERSIONS"), Hu = W({ untitled: {
	id: "de.xima.craftercms.plugin.crafterwf.studioItemActions.untitled",
	defaultMessage: "Untitled"
} });
function Uu(e, t) {
	t?.path && e(Bu([Vu({
		item: t,
		rootPath: rt(t.path)
	}), Cu({})]));
}
function Wu(e, t) {
	t?.path && e(Eu({
		item: t,
		rootPath: rt(t.path)
	}));
}
function Gu(e, t) {
	let n = e.internalName?.trim();
	if (n) return n;
	let r = e.label?.trim();
	if (r) return r;
	if (e.path) {
		let t = e.path.split("/").filter(Boolean);
		return t[t.length - 1] || e.path;
	}
	return t(Hu.untitled);
}
// crafterwf-widget-bundle/components/AttachedContentItemRow.tsx
var Ku = {
	display: "inline-flex",
	alignItems: "center",
	flexShrink: 0,
	"& .MuiSvgIcon-root": { fontSize: "1.1rem" }
}, qu = W({
	selectItem: {
		id: "de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.selectItem",
		defaultMessage: "Select {itemName}"
	},
	preview: {
		id: "de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.preview",
		defaultMessage: "Preview"
	},
	previewItem: {
		id: "de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.previewItem",
		defaultMessage: "Preview item"
	},
	history: {
		id: "de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.history",
		defaultMessage: "History"
	},
	viewItemHistory: {
		id: "de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.viewItemHistory",
		defaultMessage: "View item history"
	},
	dependencies: {
		id: "de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.dependencies",
		defaultMessage: "Dependencies"
	},
	viewItemDependencies: {
		id: "de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.viewItemDependencies",
		defaultMessage: "View item dependencies"
	},
	remove: {
		id: "de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.remove",
		defaultMessage: "Remove"
	},
	removeItem: {
		id: "de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.removeItem",
		defaultMessage: "Remove item"
	}
}), Ju = ({ item: e, onRemove: t, showPath: n = !0, showSelectionCheckbox: r = !1, selectionChecked: i = !0, onSelectionChange: a }) => {
	let o = Me(), { previewItem: s } = zu(), { formatMessage: c } = G(), l = Gu(e, c), u = lu(e, c), d = ou(e.stateMap) || e.systemType === "folder";
	return /* @__PURE__ */ q(T, {
		sx: {
			display: "flex",
			alignItems: "flex-start",
			gap: 1,
			py: .75,
			px: 1,
			minWidth: 0
		},
		children: [
			r ? /* @__PURE__ */ K(A, {
				size: "small",
				checked: i,
				onChange: (e, t) => a?.(t),
				inputProps: { "aria-label": c(qu.selectItem, { itemName: l }) },
				sx: {
					p: .25,
					flexShrink: 0
				}
			}) : null,
			/* @__PURE__ */ K(T, {
				sx: Ku,
				children: /* @__PURE__ */ K(qe, {
					item: e,
					fontSize: "small"
				})
			}),
			/* @__PURE__ */ q(B, {
				spacing: .25,
				sx: {
					flex: 1,
					minWidth: 0
				},
				children: [
					/* @__PURE__ */ K(U, {
						variant: "body2",
						fontWeight: 600,
						noWrap: !0,
						title: l,
						children: l
					}),
					u ? /* @__PURE__ */ q(T, {
						sx: {
							display: "flex",
							alignItems: "center",
							gap: .75,
							minWidth: 0
						},
						children: [/* @__PURE__ */ K(T, {
							sx: Ku,
							children: K(d ? Je : Ye, {
								item: e,
								fontSize: "small",
								displayTooltip: !1
							})
						}), /* @__PURE__ */ K(U, {
							variant: "caption",
							color: "text.secondary",
							noWrap: !0,
							title: u,
							children: u
						})]
					}) : null,
					n && e.path ? /* @__PURE__ */ K(U, {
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
			/* @__PURE__ */ q(B, {
				direction: "row",
				spacing: .25,
				sx: {
					flexShrink: 0,
					alignItems: "center"
				},
				children: [
					/* @__PURE__ */ K(De, {
						title: c(qu.preview),
						children: /* @__PURE__ */ K(R, {
							size: "small",
							"aria-label": c(qu.previewItem),
							onClick: () => s(e),
							children: /* @__PURE__ */ K(et, { fontSize: "small" })
						})
					}),
					/* @__PURE__ */ K(De, {
						title: c(qu.history),
						children: /* @__PURE__ */ K(R, {
							size: "small",
							"aria-label": c(qu.viewItemHistory),
							onClick: () => Uu(o, e),
							children: /* @__PURE__ */ K($e, { fontSize: "small" })
						})
					}),
					/* @__PURE__ */ K(De, {
						title: c(qu.dependencies),
						children: /* @__PURE__ */ K(R, {
							size: "small",
							"aria-label": c(qu.viewItemDependencies),
							onClick: () => Wu(o, e),
							children: /* @__PURE__ */ K(Ze, { fontSize: "small" })
						})
					}),
					t ? /* @__PURE__ */ K(De, {
						title: c(qu.remove),
						children: /* @__PURE__ */ K(R, {
							size: "small",
							"aria-label": c(qu.removeItem),
							onClick: t,
							children: /* @__PURE__ */ K(Qe, { fontSize: "small" })
						})
					}) : null
				]
			})
		]
	});
};
// crafterwf-widget-bundle/utils/mentionUtils.ts
function Yu(e, t) {
	let n = e.slice(0, t), r = /(?:^|[\s([{])@([\w.\-]*)$/.exec(n);
	return r ? r[1] : null;
}
function Xu(e, t, n) {
	if (!e) return [];
	let r = e.slice(0, n), i = r.lastIndexOf("@");
	if (!(i >= 0 && /^@[\w.\-]*$/.test(r.slice(i)) && Yu(e, n) != null)) return Qu(e, t);
	let a = e.slice(0, i), o = r.slice(i), s = e.slice(n), c = a ? Qu(a, t) : [];
	return o && c.push({
		type: "pendingMention",
		value: o
	}), s && c.push(...Qu(s, t)), c.length ? c : [{
		type: "text",
		value: e
	}];
}
function Zu(e, t) {
	if (!e?.trim() || !t.length) return [];
	let n = /* @__PURE__ */ new Set();
	return t.forEach((t) => {
		let r = t.username.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		RegExp(`(?<![\\w.@])@${r}(?![\\w.\\-])`, "i").test(e) && n.add(t.id);
	}), Array.from(n);
}
function Qu(e, t) {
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
function $u(e) {
	return e ? typeof e == "string" ? e.split(" ").map((e) => e.charAt(0)).join("").toUpperCase() : `${e.firstName?.charAt(0) || ""}${e.lastName?.charAt(0) || ""}`.toUpperCase() : "";
}
function ed(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
	let n = "#";
	for (let e = 0; e < 3; e++) {
		let r = t >> e * 8 & 255;
		n += `00${r.toString(16)}`.slice(-2);
	}
	return n;
}
function td(e) {
	let t = e.replace("#", "");
	if (t.length !== 6) return "#ffffff";
	let n = parseInt(t.slice(0, 2), 16), r = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
	return (.299 * n + .587 * r + .114 * i) / 255 > .55 ? "#000000" : "#ffffff";
}
// crafterwf-widget-bundle/components/users/studioUserDisplay.tsx
function nd(e) {
	return e.firstName?.trim() && e.lastName?.trim() ? $u({
		firstName: e.firstName,
		lastName: e.lastName
	}) : $u(e.username);
}
function rd({ user: e, size: t = 24 }) {
	let n = ed(e.username);
	return /* @__PURE__ */ K(C, {
		sx: {
			width: t,
			height: t,
			fontSize: Math.max(10, Math.round(t * .42)),
			bgcolor: n,
			color: td(n)
		},
		children: nd(e)
	});
}
function id(e) {
	let t = [e.firstName, e.lastName].filter(Boolean).join(" ").trim();
	return t ? `${t} (${e.username})` : e.username;
}
function ad(e) {
	return [e.firstName, e.lastName].filter(Boolean).join(" ").trim() || e.username;
}
function od({ user: e, label: t, size: n = 24, typographyVariant: r = "body2", fontWeight: i }) {
	let a = t ?? id(e);
	return /* @__PURE__ */ q(B, {
		direction: "row",
		spacing: .75,
		alignItems: "center",
		sx: { minWidth: 0 },
		children: [/* @__PURE__ */ K(rd, {
			user: e,
			size: n
		}), /* @__PURE__ */ K(U, {
			variant: r,
			fontWeight: i,
			noWrap: !0,
			sx: { minWidth: 0 },
			children: a
		})]
	});
}
function sd({ username: e, label: t, size: n = 22 }) {
	return /* @__PURE__ */ K(od, {
		user: { username: e },
		label: t ?? e,
		size: n,
		typographyVariant: "caption"
	});
}
// crafterwf-widget-bundle/components/comments/MentionHighlight.tsx
var cd = W({ noRolesOnSite: {
	id: "de.xima.craftercms.plugin.crafterwf.mentionHighlight.noRolesOnSite",
	defaultMessage: "No roles on this site"
} });
function ld({ user: e, roles: t, loading: n }) {
	let { formatMessage: r } = G(), i = ad(e);
	return /* @__PURE__ */ q(B, {
		spacing: .75,
		sx: {
			py: .25,
			minWidth: 180,
			maxWidth: 280
		},
		children: [
			/* @__PURE__ */ K(od, {
				user: e,
				label: i,
				size: 36,
				typographyVariant: "body2",
				fontWeight: 600
			}),
			/* @__PURE__ */ q(U, {
				variant: "caption",
				color: "text.secondary",
				children: ["@", e.username]
			}),
			n ? /* @__PURE__ */ K(M, {
				size: 14,
				sx: { alignSelf: "flex-start" }
			}) : t?.length ? /* @__PURE__ */ K(U, {
				variant: "caption",
				sx: { lineHeight: 1.4 },
				children: t.join(", ")
			}) : /* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				children: r(cd.noRolesOnSite)
			})
		]
	});
}
function ud({ username: e, user: t, siteId: n }) {
	let [r, i] = d(null), [o, c] = d(!1), l = u(null);
	s(() => () => {
		l.current?.unsubscribe();
	}, []);
	let f = a(() => {
		n && t && r === null && !o && (c(!0), l.current?.unsubscribe(), l.current = at(t.username, n).subscribe({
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
	if (!t) return /* @__PURE__ */ q(Xe, { children: ["@", e] });
	let p = ad(t);
	return /* @__PURE__ */ K(De, {
		arrow: !0,
		placement: "top",
		onOpen: f,
		title: /* @__PURE__ */ K(ld, {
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
		children: /* @__PURE__ */ K(T, {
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
function dd({ body: t, mentionUsers: n, siteId: r }) {
	let i = l(() => Qu(t, n), [t, n]);
	return /* @__PURE__ */ K(U, {
		variant: "body2",
		component: "div",
		sx: {
			whiteSpace: "pre-wrap",
			wordBreak: "break-word"
		},
		children: i.map((t, n) => t.type === "text" ? /* @__PURE__ */ K(e.Fragment, { children: t.value }, n) : t.type === "mention" ? /* @__PURE__ */ K(ud, {
			username: t.username,
			user: t.user,
			siteId: r
		}, `${t.username}-${n}`) : /* @__PURE__ */ K(e.Fragment, { children: t.value }, n))
	});
}
// crafterwf-widget-bundle/components/comments/CommentMentionInput.tsx
var fd = "0.875rem", pd = 1.43, md = "8.5px 36px 8.5px 14px", hd = W({
	placeholder: {
		id: "de.xima.craftercms.plugin.crafterwf.commentMentionInput.placeholder",
		defaultMessage: "Add a comment… Use @ to mention someone"
	},
	loadingUsers: {
		id: "de.xima.craftercms.plugin.crafterwf.commentMentionInput.loadingUsers",
		defaultMessage: "Loading users…"
	},
	noUsersAvailable: {
		id: "de.xima.craftercms.plugin.crafterwf.commentMentionInput.noUsersAvailable",
		defaultMessage: "No users available"
	},
	noMatchingUsers: {
		id: "de.xima.craftercms.plugin.crafterwf.commentMentionInput.noMatchingUsers",
		defaultMessage: "No matching users"
	},
	sendComment: {
		id: "de.xima.craftercms.plugin.crafterwf.commentMentionInput.sendComment",
		defaultMessage: "Send comment"
	}
}), gd = (e) => `crafterwf-mention-option-${e}`;
function _d(t, n) {
	return t.type === "mention" ? /* @__PURE__ */ K(T, {
		component: "span",
		sx: { color: "primary.main" },
		children: `@${t.username}`
	}, n) : t.type === "pendingMention" ? /* @__PURE__ */ K(T, {
		component: "span",
		sx: {
			color: "primary.main",
			bgcolor: "action.selected",
			borderRadius: .5
		},
		children: t.value
	}, n) : /* @__PURE__ */ K(e.Fragment, { children: t.value }, n);
}
var vd = ({ value: e, onChange: t, onSubmit: n, mentionUsers: r, mentionUsersLoading: i = !1, placeholder: o, minRows: c = 2, maxRows: f = 6 }) => {
	let { formatMessage: p } = G(), [m, h] = d(!1), [g, _] = d(""), [v, y] = d(0), [b, x] = d(!1), [S, C] = d(0), w = u(null), E = u(null), D = u(null), O = u(null), k = c * pd * 16 + 17, A = f * pd * 16 + 17, j = l(() => {
		let e = g.toLowerCase();
		return r.filter((t) => !e || t.username.toLowerCase().includes(e) || t.label.toLowerCase().includes(e)).slice(0, 8);
	}, [g, r]), M = j[S] ?? j[0];
	s(() => {
		C(0);
	}, [j]), s(() => {
		m && O.current?.scrollIntoView({ block: "nearest" });
	}, [S, m]);
	let N = l(() => Xu(e, r, v), [
		v,
		r,
		e
	]), P = a((e, t) => {
		y(t);
		let n = Yu(e, t);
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
	return /* @__PURE__ */ q(T, {
		ref: D,
		sx: {
			position: "relative",
			pt: .5
		},
		children: [
			/* @__PURE__ */ q(T, {
				sx: {
					position: "relative",
					border: 1,
					borderColor: b ? "primary.main" : "divider",
					borderRadius: 1,
					bgcolor: "background.paper",
					transition: (e) => e.transitions.create(["border-color"], { duration: e.transitions.duration.shortest })
				},
				children: [/* @__PURE__ */ K(T, {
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
						fontSize: fd,
						lineHeight: pd,
						fontFamily: "inherit",
						color: "text.primary",
						minHeight: k,
						maxHeight: A
					},
					children: e ? N.map((e, t) => _d(e, t)) : /* @__PURE__ */ K(T, {
						component: "span",
						sx: { color: "text.disabled" },
						children: o ?? p(hd.placeholder)
					})
				}), /* @__PURE__ */ K(T, {
					component: "textarea",
					ref: w,
					value: e,
					rows: c,
					placeholder: "",
					"aria-activedescendant": m && M ? gd(M.id) : void 0,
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
							if (t.key === "Tab" || t.key === "Enter" && !t.shiftKey && Yu(e, v) != null) {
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
						p: md,
						border: "none",
						outline: "none",
						resize: "none",
						bgcolor: "transparent",
						color: "transparent",
						caretColor: (e) => e.palette.text.primary,
						fontFamily: "inherit",
						fontSize: fd,
						lineHeight: pd,
						position: "relative",
						zIndex: 1
					}
				})]
			}),
			/* @__PURE__ */ K(fe, {
				open: m,
				anchorEl: D.current,
				placement: "top-start",
				sx: { zIndex: (e) => e.zIndex.modal + 2 },
				children: /* @__PURE__ */ K(ue, {
					elevation: 4,
					sx: {
						maxHeight: 220,
						overflow: "auto",
						minWidth: 240,
						mt: .5
					},
					children: i ? /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						sx: {
							px: 1.5,
							py: 1
						},
						children: p(hd.loadingUsers)
					}) : j.length === 0 ? /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						sx: {
							px: 1.5,
							py: 1
						},
						children: r.length === 0 ? p(hd.noUsersAvailable) : p(hd.noMatchingUsers)
					}) : /* @__PURE__ */ K(z, {
						dense: !0,
						disablePadding: !0,
						role: "listbox",
						children: j.map((e, t) => /* @__PURE__ */ K(oe, {
							id: gd(e.id),
							ref: t === S ? O : void 0,
							role: "option",
							"aria-selected": t === S,
							selected: t === S,
							onMouseEnter: () => C(t),
							onMouseDown: (t) => {
								t.preventDefault(), F(e.username);
							},
							children: /* @__PURE__ */ q(B, {
								direction: "row",
								alignItems: "center",
								spacing: 1,
								sx: {
									width: "100%",
									minWidth: 0
								},
								children: [/* @__PURE__ */ K(T, {
									sx: {
										flex: 1,
										minWidth: 0
									},
									children: /* @__PURE__ */ K(od, {
										user: e,
										label: e.label,
										size: 22,
										typographyVariant: "body2"
									})
								}), /* @__PURE__ */ q(U, {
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
			/* @__PURE__ */ K(R, {
				size: "small",
				color: "primary",
				disabled: !e.trim(),
				onClick: n,
				"aria-label": p(hd.sendComment),
				sx: {
					position: "absolute",
					right: 6,
					bottom: 6,
					zIndex: 2
				},
				children: /* @__PURE__ */ K(st, { fontSize: "small" })
			})
		]
	});
}, Z = W({
	cancel: {
		id: "de.xima.craftercms.plugin.crafterwf.common.cancel",
		defaultMessage: "Cancel"
	},
	save: {
		id: "de.xima.craftercms.plugin.crafterwf.common.save",
		defaultMessage: "Save"
	},
	close: {
		id: "de.xima.craftercms.plugin.crafterwf.common.close",
		defaultMessage: "Close"
	},
	delete: {
		id: "de.xima.craftercms.plugin.crafterwf.common.delete",
		defaultMessage: "Delete"
	},
	refresh: {
		id: "de.xima.craftercms.plugin.crafterwf.common.refresh",
		defaultMessage: "Refresh"
	},
	search: {
		id: "de.xima.craftercms.plugin.crafterwf.common.search",
		defaultMessage: "Search"
	},
	title: {
		id: "de.xima.craftercms.plugin.crafterwf.common.title",
		defaultMessage: "Title"
	},
	description: {
		id: "de.xima.craftercms.plugin.crafterwf.common.description",
		defaultMessage: "Description"
	},
	user: {
		id: "de.xima.craftercms.plugin.crafterwf.common.user",
		defaultMessage: "User"
	},
	step: {
		id: "de.xima.craftercms.plugin.crafterwf.common.step",
		defaultMessage: "Step"
	},
	workflow: {
		id: "de.xima.craftercms.plugin.crafterwf.common.workflow",
		defaultMessage: "Workflow"
	},
	archived: {
		id: "de.xima.craftercms.plugin.crafterwf.common.archived",
		defaultMessage: "Archived"
	},
	showArchived: {
		id: "de.xima.craftercms.plugin.crafterwf.common.showArchived",
		defaultMessage: "Show archived"
	},
	hideArchived: {
		id: "de.xima.craftercms.plugin.crafterwf.common.hideArchived",
		defaultMessage: "Hide archived"
	},
	untitledStep: {
		id: "de.xima.craftercms.plugin.crafterwf.common.untitledStep",
		defaultMessage: "Untitled step"
	},
	rowsPerPage: {
		id: "de.xima.craftercms.plugin.crafterwf.common.rowsPerPage",
		defaultMessage: "Rows per page:"
	},
	displayedRows: {
		id: "de.xima.craftercms.plugin.crafterwf.common.displayedRows",
		defaultMessage: "{from}-{to} of {count}"
	},
	archive: {
		id: "de.xima.craftercms.plugin.crafterwf.common.archive",
		defaultMessage: "Archive"
	},
	restore: {
		id: "de.xima.craftercms.plugin.crafterwf.common.restore",
		defaultMessage: "Restore"
	},
	resolve: {
		id: "de.xima.craftercms.plugin.crafterwf.common.resolve",
		defaultMessage: "Resolve"
	},
	resolved: {
		id: "de.xima.craftercms.plugin.crafterwf.common.resolved",
		defaultMessage: "Resolved"
	},
	reopen: {
		id: "de.xima.craftercms.plugin.crafterwf.common.reopen",
		defaultMessage: "Reopen"
	},
	addDueDate: {
		id: "de.xima.craftercms.plugin.crafterwf.common.addDueDate",
		defaultMessage: "Add due date"
	},
	unknownError: {
		id: "de.xima.craftercms.plugin.crafterwf.common.unknownError",
		defaultMessage: "Unknown Error. Check browser console."
	},
	workflowDatabaseStatusReadFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.common.workflowDatabaseStatusReadFailed",
		defaultMessage: "Failed to read the workflow database status."
	}
}), yd = W({
	noCommentsIncludingArchived: {
		id: "de.xima.craftercms.plugin.crafterwf.commentsSection.noCommentsIncludingArchived",
		defaultMessage: "No comments (including archived)."
	},
	noCommentsYet: {
		id: "de.xima.craftercms.plugin.crafterwf.commentsSection.noCommentsYet",
		defaultMessage: "No comments yet."
	},
	userWithId: {
		id: "de.xima.craftercms.plugin.crafterwf.commentsSection.userWithId",
		defaultMessage: "User #{userId}"
	},
	unknownAuthor: {
		id: "de.xima.craftercms.plugin.crafterwf.commentsSection.unknownAuthor",
		defaultMessage: "Unknown"
	}
});
function bd(e, t) {
	if (!e) return "";
	let n = new Date(e);
	return Number.isNaN(n.getTime()) ? e : n.toLocaleString(t);
}
var xd = ({ comments: e, onAddComment: t, onResolveComment: n, onArchiveComment: r, showArchived: i = !1, onShowArchivedChange: a, compact: o = !1, mentionUsers: c }) => {
	let l = iu(), { formatMessage: u, locale: f } = G(), [p, m] = d(""), [h, g] = d(c ?? []), [_, v] = d(!1);
	s(() => {
		c ? g(c) : t && (v(!0), it({
			limit: 500,
			offset: 0
		}).subscribe({
			next(e) {
				let t = (e ?? []).filter((e) => e.enabled !== !1).map((e) => ({
					id: e.id,
					username: e.username,
					firstName: e.firstName,
					lastName: e.lastName,
					label: ad(e)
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
		e && t && (t(e, Zu(e, h)), m(""));
	}, b = e, x = !!a;
	return /* @__PURE__ */ q(B, {
		spacing: o ? .75 : 1,
		children: [
			b.length === 0 ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: { py: .5 },
				children: u(i && x ? yd.noCommentsIncludingArchived : yd.noCommentsYet)
			}) : /* @__PURE__ */ K(B, {
				spacing: .75,
				children: b.map((e) => /* @__PURE__ */ q(T, {
					sx: {
						p: 1.25,
						borderRadius: 1,
						bgcolor: e.archived ? "action.disabledBackground" : e.resolved ? "action.selected" : "action.hover",
						opacity: e.archived || e.resolved ? .85 : 1,
						minWidth: 0
					},
					children: [
						/* @__PURE__ */ q(B, {
							direction: "row",
							spacing: .75,
							alignItems: "center",
							flexWrap: "wrap",
							sx: { mb: .5 },
							children: [
								/* @__PURE__ */ K(sd, {
									username: e.authorUsername || (e.authorId ? `user-${e.authorId}` : "unknown"),
									label: e.authorUsername || (e.authorId ? u(yd.userWithId, { userId: String(e.authorId) }) : u(yd.unknownAuthor)),
									size: 22
								}),
								e.resolved && /* @__PURE__ */ K(j, {
									label: u(Z.resolved),
									size: "small",
									color: "success",
									variant: "outlined",
									sx: {
										height: 20,
										fontSize: "0.65rem"
									}
								}),
								e.archived && /* @__PURE__ */ K(j, {
									label: u(Z.archived),
									size: "small",
									color: "default",
									variant: "outlined",
									sx: {
										height: 20,
										fontSize: "0.65rem"
									}
								}),
								/* @__PURE__ */ K(U, {
									variant: "caption",
									color: "text.secondary",
									sx: { ml: "auto" },
									children: bd(e.createdOn, f)
								})
							]
						}),
						/* @__PURE__ */ K(dd, {
							body: e.body,
							mentionUsers: h,
							siteId: l
						}),
						(n || r) && !e.archived && /* @__PURE__ */ q(B, {
							direction: "row",
							spacing: 1,
							sx: { mt: .75 },
							children: [n && /* @__PURE__ */ K(E, {
								size: "small",
								sx: {
									px: 0,
									minWidth: 0
								},
								onClick: () => n(e.id, !e.resolved),
								children: e.resolved ? u(Z.reopen) : u(Z.resolve)
							}), r && /* @__PURE__ */ K(E, {
								size: "small",
								sx: {
									px: 0,
									minWidth: 0
								},
								onClick: () => r(e.id, !0),
								children: u(Z.archive)
							})]
						}),
						r && e.archived && /* @__PURE__ */ K(E, {
							size: "small",
							sx: {
								mt: .75,
								px: 0,
								minWidth: 0
							},
							onClick: () => r(e.id, !1),
							children: u(Z.restore)
						})
					]
				}, e.id))
			}),
			x && /* @__PURE__ */ K(E, {
				size: "small",
				sx: {
					alignSelf: "flex-start",
					px: 0,
					minWidth: 0
				},
				onClick: () => a?.(!i),
				children: u(i ? Z.hideArchived : Z.showArchived)
			}),
			t && /* @__PURE__ */ K(vd, {
				value: p,
				onChange: m,
				onSubmit: y,
				mentionUsers: h,
				mentionUsersLoading: _,
				minRows: 2
			})
		]
	});
}, Sd = "/studio/api/2/plugin/script/plugins/de/xima/craftercms/plugin/crafterwf", Cd = "INTERNAL_ERROR";
function wd(e) {
	let t = e;
	return typeof t?.code == "string" && typeof t?.status == "number";
}
function Td(e, t, n = {}) {
	return lt(Dd(e, t, n)).pipe(ht((e) => e.response?.result), mt((e) => pt(() => Od(e))));
}
function Ed(e, t, n) {
	return dt(Dd(e, t, {}), n).pipe(ht((e) => e.response?.result), mt((e) => pt(() => Od(e))));
}
function Dd(e, t, n) {
	let r = new URLSearchParams({ siteId: e });
	return Object.entries(n).forEach(([e, t]) => {
		t != null && r.append(e, String(t));
	}), `${Sd}/${t}.json?${r.toString()}`;
}
function Od(e) {
	let t = e, n = typeof t?.status == "number" ? t.status : 0, r = t?.response?.result?.error;
	return !r || typeof r.code != "string" ? {
		status: n,
		code: Cd,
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
function kd(e, t = {}) {
	let n = new URLSearchParams({ siteId: e });
	return t.username && n.set("username", t.username), t.operation && n.set("operation", t.operation), t.targetType && n.set("targetType", t.targetType), t.targetId && n.set("targetId", t.targetId), t.q && n.set("q", t.q), t.from && n.set("from", t.from), t.to && n.set("to", t.to), t.page != null && n.set("page", String(t.page)), t.pageSize != null && n.set("pageSize", String(t.pageSize)), t.sortBy && n.set("sortBy", t.sortBy), t.sortOrder && n.set("sortOrder", t.sortOrder), lt(`${Sd}/audit/list.json?${n.toString()}`);
}
function Ad(e, t, n = 1, r = 10, i = "createdOn", a = "desc") {
	return kd(e, {
		targetType: "package",
		targetId: t,
		page: n,
		pageSize: r,
		sortBy: i,
		sortOrder: a
	});
}
// crafterwf-widget-bundle/components/PackageAuditTrailSection.tsx
var jd = 10, Md = W({
	rowsPerPage: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.rowsPerPage",
		defaultMessage: "Rows:"
	},
	loadFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.loadFailed",
		defaultMessage: "Unable to load audit trail."
	},
	auditTrail: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.auditTrail",
		defaultMessage: "Audit trail"
	},
	packageAuditTrail: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.packageAuditTrail",
		defaultMessage: "Package audit trail"
	},
	date: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.date",
		defaultMessage: "Date"
	},
	operation: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.operation",
		defaultMessage: "Operation"
	},
	note: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.note",
		defaultMessage: "Note"
	},
	noEntries: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.noEntries",
		defaultMessage: "No audit entries for this package."
	},
	unknownUser: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.unknownUser",
		defaultMessage: "unknown"
	}
});
function Nd(e, t) {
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
function Pd(e) {
	return e.replace(/_/g, " ");
}
var Fd = ({ packageId: e, refreshKey: t = 0 }) => {
	let n = iu(), { formatMessage: r, formatDate: i } = G(), [o, c] = d(!1), [l, u] = d(!1), [f, p] = d([]), [m, h] = d(0), [g, b] = d(0), [x, S] = d(jd), [C, w] = d("createdOn"), [E, D] = d("desc"), [O, k] = d(), A = a(() => {
		n && e && (u(!0), k(void 0), Ad(n, e, g + 1, x, C, E).subscribe({
			next: (e) => {
				let t = e.response?.result;
				p(t?.entries ?? []), h(t?.total ?? 0), u(!1);
			},
			error(e) {
				console.error(e), p([]), h(0), u(!1), k(e.response?.response?.message || r(Md.loadFailed));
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
		c(!1), b(0), S(jd), w("createdOn"), D("desc"), p([]), h(0), k(void 0);
	}, [e]), s(() => {
		o && A();
	}, [o, A]);
	let j = (e, t) => {
		c(t), t && b(0);
	}, N = (e) => {
		b(0), C === e ? D((e) => e === "asc" ? "desc" : "asc") : (w(e), D(e === "createdOn" ? "desc" : "asc"));
	}, P = (e) => C === e ? E : "asc", F = (e, t, n = !1) => /* @__PURE__ */ K(Ce, {
		active: C === e,
		direction: P(e),
		onClick: () => N(e),
		sx: n ? { ml: "auto" } : void 0,
		children: t
	});
	return /* @__PURE__ */ q(_, {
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
		children: [/* @__PURE__ */ K(y, {
			expandIcon: /* @__PURE__ */ K(ct, {}),
			sx: {
				minHeight: 44,
				"& .MuiAccordionSummary-content": { my: .5 }
			},
			children: /* @__PURE__ */ K(U, {
				variant: "subtitle2",
				sx: { fontWeight: 600 },
				children: r(Md.auditTrail)
			})
		}), /* @__PURE__ */ K(v, {
			sx: {
				pt: 0,
				px: 1.5,
				pb: 1.5
			},
			children: O ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "error",
				sx: { py: .5 },
				children: O
			}) : /* @__PURE__ */ q(ue, {
				variant: "outlined",
				sx: { overflow: "hidden" },
				children: [
					/* @__PURE__ */ K(ye, { children: /* @__PURE__ */ q(_e, {
						size: "small",
						"aria-label": r(Md.packageAuditTrail),
						children: [/* @__PURE__ */ K(be, { children: /* @__PURE__ */ q(Se, {
							sx: { bgcolor: "action.hover" },
							children: [
								/* @__PURE__ */ K(H, {
									sx: {
										fontWeight: 600,
										whiteSpace: "nowrap"
									},
									children: F("createdOn", r(Md.date))
								}),
								/* @__PURE__ */ K(H, {
									sx: { fontWeight: 600 },
									children: F("username", r(Z.user))
								}),
								/* @__PURE__ */ K(H, {
									sx: { fontWeight: 600 },
									children: F("operation", r(Md.operation))
								}),
								/* @__PURE__ */ K(H, {
									sx: {
										fontWeight: 600,
										width: "50%"
									},
									children: F("note", r(Md.note))
								})
							]
						}) }), /* @__PURE__ */ K(ve, { children: l && f.length === 0 ? /* @__PURE__ */ K(Se, { children: /* @__PURE__ */ K(H, {
							colSpan: 4,
							align: "center",
							sx: { py: 3 },
							children: /* @__PURE__ */ K(M, { size: 22 })
						}) }) : f.length === 0 ? /* @__PURE__ */ K(Se, { children: /* @__PURE__ */ K(H, {
							colSpan: 4,
							align: "center",
							sx: { py: 3 },
							children: /* @__PURE__ */ K(U, {
								variant: "body2",
								color: "text.secondary",
								children: r(Md.noEntries)
							})
						}) }) : f.map((e) => /* @__PURE__ */ q(Se, {
							hover: !0,
							children: [
								/* @__PURE__ */ K(H, {
									sx: {
										whiteSpace: "nowrap",
										verticalAlign: "top"
									},
									children: Nd(e.createdOn, i)
								}),
								/* @__PURE__ */ K(H, {
									sx: { verticalAlign: "top" },
									children: e.username ? /* @__PURE__ */ K(sd, {
										username: e.username,
										size: 22
									}) : r(Md.unknownUser)
								}),
								/* @__PURE__ */ K(H, {
									sx: {
										textTransform: "capitalize",
										verticalAlign: "top"
									},
									children: Pd(e.operation)
								}),
								/* @__PURE__ */ K(H, {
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
					/* @__PURE__ */ K(xe, {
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
						labelRowsPerPage: r(Md.rowsPerPage),
						labelDisplayedRows: ({ from: e, to: t, count: n }) => r(Z.displayedRows, {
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
					l && f.length > 0 && /* @__PURE__ */ K(T, {
						sx: {
							display: "flex",
							justifyContent: "center",
							py: .75,
							borderTop: 1,
							borderColor: "divider"
						},
						children: /* @__PURE__ */ K(M, { size: 18 })
					})
				]
			})
		})]
	});
};
// crafterwf-widget-bundle/i18n/studioLocale.ts
function Id() {
	return gt().locale;
}
// crafterwf-widget-bundle/utils/dateTimeFormatting.ts
function Ld(e) {
	if (!e) return "";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? e : t.toLocaleString(Id(), {
		month: "short",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit"
	});
}
function Rd(e) {
	if (!e) return "";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
}
function zd(e) {
	if (!e?.trim()) return null;
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? null : t;
}
// crafterwf-widget-bundle/consts.ts
var Bd = "de.xima.craftercms.plugin.crafterwf.ProjectToolsConfiguration", Vd = 1e4, Hd = !0, Ud = {
	alignItems: "flex-start",
	py: .5,
	minWidth: 0
}, Wd = {
	minWidth: 0,
	pr: 1
}, Gd = {
	wordBreak: "break-all",
	overflowWrap: "anywhere"
}, Kd = "", qd = W({
	editDescription: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.editDescription",
		defaultMessage: "Edit description"
	},
	packageDescription: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.packageDescription",
		defaultMessage: "Package description"
	},
	cancelDescriptionEdit: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.cancelDescriptionEdit",
		defaultMessage: "Cancel description edit"
	},
	saveDescription: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.saveDescription",
		defaultMessage: "Save description"
	},
	dueDate: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.dueDate",
		defaultMessage: "Due date"
	},
	dueOn: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.dueOn",
		defaultMessage: "Due {dueOn}"
	},
	relatedContent: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.relatedContent",
		defaultMessage: "Related content"
	},
	noLinkedContentItems: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.noLinkedContentItems",
		defaultMessage: "No linked content items."
	},
	otherContentType: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.otherContentType",
		defaultMessage: "Other"
	},
	documentsAndAssets: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.documentsAndAssets",
		defaultMessage: "Documents & assets"
	},
	noFileAttachments: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.noFileAttachments",
		defaultMessage: "No file attachments."
	},
	removeAttachment: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.removeAttachment",
		defaultMessage: "remove attachment"
	},
	comments: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.comments",
		defaultMessage: "Comments"
	}
});
function Jd(e) {
	let t = e.split("/").filter(Boolean);
	if (t.length === 0) return e;
	let n = t[t.length - 1].replace(/[-_]/g, " "), r = n.charAt(0).toUpperCase() + n.slice(1);
	return t.length > 1 ? `${r} (${t[0].charAt(0).toUpperCase() + t[0].slice(1)})` : r;
}
function Yd(e) {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let n = e.contentTypeId || Kd;
		t.has(n) || t.set(n, []), t.get(n).push(e);
	}), Array.from(t.entries()).sort(([e], [t]) => e === Kd || t === Kd ? e === t ? 0 : e === Kd ? 1 : -1 : e.localeCompare(t));
}
var Xd = ({ card: e, cardDetails: t, onRemoveAttachment: n, onRemoveContentItem: r, onAddComment: i, onResolveComment: a, onArchiveComment: o, showArchivedComments: c = !1, onShowArchivedCommentsChange: u, description: f, onSaveDescription: m, savingDescription: h = !1, dueOn: g, onDueOnChange: _, savingDueOn: v = !1, auditRefreshKey: y = 0 }) => {
	let { previewPath: b } = zu(), { formatMessage: x } = G(), [S, C] = d(!1), [w, T] = d(f), [E, D] = d(!1);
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
	}, N = t.attachedContentItems ?? [], P = t.attachedDocuments ?? [], F = t.comments ?? [], ee = l(() => Yd(N), [N]);
	return /* @__PURE__ */ q(B, {
		spacing: 1.25,
		sx: {
			py: 0,
			px: 0,
			minWidth: 0,
			maxWidth: "100%"
		},
		children: [
			/* @__PURE__ */ q(B, {
				spacing: .35,
				sx: { minWidth: 0 },
				children: [/* @__PURE__ */ q(B, {
					direction: "row",
					alignItems: "center",
					justifyContent: "space-between",
					spacing: 1,
					children: [/* @__PURE__ */ K(U, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							fontWeight: 600,
							letterSpacing: .06,
							textTransform: "uppercase"
						},
						children: x(Z.description)
					}), m && !S && /* @__PURE__ */ K(De, {
						title: x(qd.editDescription),
						children: /* @__PURE__ */ K(R, {
							size: "small",
							onClick: O,
							"aria-label": x(qd.editDescription),
							children: /* @__PURE__ */ K(Re, { fontSize: "small" })
						})
					})]
				}), S ? /* @__PURE__ */ q(B, {
					spacing: .75,
					children: [/* @__PURE__ */ K(Te, {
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
						placeholder: x(qd.packageDescription),
						inputProps: {
							maxLength: Vd,
							"aria-label": x(qd.packageDescription)
						}
					}), /* @__PURE__ */ q(B, {
						direction: "row",
						spacing: 1,
						justifyContent: "flex-end",
						children: [/* @__PURE__ */ K(De, {
							title: x(Z.cancel),
							children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
								size: "small",
								onClick: k,
								disabled: h,
								"aria-label": x(qd.cancelDescriptionEdit),
								children: /* @__PURE__ */ K(ze, { fontSize: "small" })
							}) })
						}), /* @__PURE__ */ K(De, {
							title: x(qd.saveDescription),
							children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
								size: "small",
								onClick: A,
								disabled: h,
								"aria-label": x(qd.saveDescription),
								color: "primary",
								children: /* @__PURE__ */ K(p, { fontSize: "small" })
							}) })
						})]
					})]
				}) : /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.primary",
					sx: {
						whiteSpace: "pre-wrap",
						lineHeight: 1.5,
						...Gd
					},
					children: f.trim() || "—"
				})]
			}),
			_ && /* @__PURE__ */ q(Xe, { children: [/* @__PURE__ */ K(I, {
				flexItem: !0,
				sx: { my: .25 }
			}), /* @__PURE__ */ q(B, {
				spacing: .35,
				sx: { minWidth: 0 },
				children: [/* @__PURE__ */ K(U, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(qd.dueDate)
				}), E ? /* @__PURE__ */ K(Te, {
					size: "small",
					type: "datetime-local",
					autoFocus: !0,
					disabled: v,
					value: Rd(g),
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
				}) : /* @__PURE__ */ K(U, {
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
					children: g ? x(qd.dueOn, { dueOn: Ld(g) }) : x(Z.addDueDate)
				})]
			})] }),
			/* @__PURE__ */ K(I, {
				flexItem: !0,
				sx: { my: .25 }
			}),
			/* @__PURE__ */ q(B, {
				spacing: .75,
				children: [/* @__PURE__ */ K(U, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(qd.relatedContent)
				}), N.length === 0 ? /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					sx: { py: .5 },
					children: x(qd.noLinkedContentItems)
				}) : /* @__PURE__ */ K(B, {
					spacing: 1,
					children: ee.map(([e, t]) => /* @__PURE__ */ q(B, {
						spacing: .35,
						children: [/* @__PURE__ */ K(U, {
							variant: "caption",
							color: "text.secondary",
							sx: {
								fontWeight: 600,
								pl: .25
							},
							children: e === Kd ? x(qd.otherContentType) : Jd(e)
						}), /* @__PURE__ */ K(We, {
							dense: Hd,
							disablePadding: !0,
							sx: {
								bgcolor: "action.hover",
								borderRadius: 1,
								minWidth: 0,
								overflowX: "hidden"
							},
							children: t.map((t, n) => {
								let r = t.path || "";
								return /* @__PURE__ */ K(Ge, {
									sx: {
										...Ud,
										display: "block",
										px: .5
									},
									children: /* @__PURE__ */ K(Ju, {
										item: t,
										onRemove: r ? () => M(r) : void 0
									})
								}, r || `${e}-${n}`);
							})
						})]
					}, e))
				})]
			}),
			/* @__PURE__ */ K(I, {
				flexItem: !0,
				sx: { my: .25 }
			}),
			/* @__PURE__ */ q(B, {
				spacing: .5,
				children: [/* @__PURE__ */ K(U, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(qd.documentsAndAssets)
				}), P.length === 0 ? /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					sx: { py: .5 },
					children: x(qd.noFileAttachments)
				}) : /* @__PURE__ */ K(We, {
					dense: Hd,
					disablePadding: !0,
					sx: {
						bgcolor: "action.hover",
						borderRadius: 1,
						minWidth: 0,
						overflowX: "hidden"
					},
					children: P.map((e, t) => {
						let n = e.path || e.url || "", r = Su(e, x);
						return /* @__PURE__ */ K(Ge, {
							secondaryAction: /* @__PURE__ */ K(R, {
								edge: "end",
								"aria-label": x(qd.removeAttachment),
								size: "small",
								onClick: () => j(e.id),
								children: /* @__PURE__ */ K(Ue, { fontSize: "small" })
							}),
							sx: Ud,
							children: /* @__PURE__ */ K(Ke, {
								sx: Wd,
								primary: /* @__PURE__ */ K(De, {
									title: n,
									placement: "top-start",
									enterDelay: 400,
									children: /* @__PURE__ */ K("span", { children: e.sandboxItem ? /* @__PURE__ */ K(fu, {
										item: e.sandboxItem,
										label: r,
										onClick: () => b(n, r)
									}) : /* @__PURE__ */ K(U, {
										variant: "body2",
										component: "span",
										onClick: () => b(n, r),
										sx: (e) => ({
											...Gd,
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
			/* @__PURE__ */ K(I, {
				flexItem: !0,
				sx: { my: .25 }
			}),
			/* @__PURE__ */ q(B, {
				spacing: .75,
				children: [/* @__PURE__ */ K(U, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(qd.comments)
				}), /* @__PURE__ */ K(xd, {
					comments: F,
					onAddComment: i,
					onResolveComment: a,
					onArchiveComment: o,
					showArchived: c,
					onShowArchivedChange: u
				})]
			}),
			/* @__PURE__ */ K(I, {
				flexItem: !0,
				sx: { my: .25 }
			}),
			/* @__PURE__ */ K(Fd, {
				packageId: e.id,
				refreshKey: y
			})
		]
	});
};
// crafterwf-widget-bundle/api/pluginHttp.ts
function Zd(e) {
	return lt(e);
}
function Qd(e) {
	return lt(e);
}
// crafterwf-widget-bundle/stepActions.ts
var $d = "none", ef = "remove_package", tf = "__none__", nf = W({
	none: {
		id: "de.xima.craftercms.plugin.crafterwf.stepActions.none",
		defaultMessage: "None"
	},
	publishStaging: {
		id: "de.xima.craftercms.plugin.crafterwf.stepActions.publishStaging",
		defaultMessage: "Publish to staging"
	},
	publishLive: {
		id: "de.xima.craftercms.plugin.crafterwf.stepActions.publishLive",
		defaultMessage: "Publish to live"
	},
	removePackage: {
		id: "de.xima.craftercms.plugin.crafterwf.stepActions.removePackage",
		defaultMessage: "Remove package"
	}
}), rf = [{
	value: "publish_staging",
	label: nf.publishStaging,
	requiresStaging: !0
}, {
	value: "publish_live",
	label: nf.publishLive
}], af = [{
	value: "remove_package",
	label: nf.removePackage
}], of = [
	{
		value: "none",
		label: nf.none
	},
	...rf,
	...af
], sf = new Set([...rf, ...af].map((e) => e.value));
function cf(e) {
	let t = typeof e == "string" ? e.trim() : "";
	return sf.has(t) ? t : "none";
}
function lf(e) {
	return cf(e) !== "none";
}
function uf(e) {
	let t = cf(e);
	return t !== "none" && t !== "remove_package";
}
function df(e) {
	return cf(e) === ef;
}
function ff(e, t) {
	let n = cf(e);
	if (n === "none") return null;
	let r = of.find((e) => e.value === n)?.label;
	return r ? t(r) : n;
}
function pf(e, t) {
	let n = ff(e, t);
	return n ? [n] : [];
}
// crafterwf-widget-bundle/stepRules.ts
var mf = W({
	contentRuleBlocked: {
		id: "de.xima.craftercms.plugin.crafterwf.stepRules.contentRuleBlocked",
		defaultMessage: "Content associated with package not allowed in Step"
	},
	roleRuleBlocked: {
		id: "de.xima.craftercms.plugin.crafterwf.stepRules.roleRuleBlocked",
		defaultMessage: "Your role is not allowed to move packages into this step"
	}
}), hf = mf.contentRuleBlocked, gf = mf.roleRuleBlocked;
function _f() {
	return {
		mode: "all",
		roles: []
	};
}
function vf() {
	return {
		mode: "all",
		pathPatterns: [],
		contentTypes: []
	};
}
function yf(e) {
	let t = e.trim();
	return t.startsWith("/") ? t : `/${t}`;
}
function bf(e, t) {
	let n = yf(e), r = t.trim();
	if (!r) return !1;
	if (r === "*" || r === "**" || r === "/*") return !0;
	let i = yf(r);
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
function xf(e, t) {
	return t.some((t) => bf(e, t));
}
function Sf(e, t) {
	return e === t || e.endsWith(t);
}
function Cf(e, t) {
	let n = e?.mode ?? "all", r = e?.roles ?? [];
	if (n === "all" || r.length === 0) return { allowed: !0 };
	let i = new Set(t.map((e) => e.toLowerCase())), a = r.map((e) => e.toLowerCase());
	return n === "include" ? a.some((e) => i.has(e)) ? { allowed: !0 } : {
		allowed: !1,
		message: gf
	} : a.some((e) => i.has(e)) ? {
		allowed: !1,
		message: gf
	} : { allowed: !0 };
}
function wf(e, t, n) {
	if ((e?.mode ?? "all") === "all") return { allowed: !0 };
	let r = e?.pathPatterns ?? [], i = e?.contentTypes ?? [];
	if (!r.length && !i.length || !t.length) return { allowed: !0 };
	for (let e = 0; e < t.length; e += 1) {
		let a = t[e], o = n[e] || "", s = r.length ? xf(a, r) : !1, c = i.length && o ? i.some((e) => Sf(o, e)) : !1;
		if (!s && !c) return {
			allowed: !1,
			message: hf
		};
	}
	return { allowed: !0 };
}
function Tf(e, t, n, r, i) {
	let a = Cf(e, n);
	return a.allowed ? wf(t, r, i) : a;
}
function Ef(e) {
	let t = e ?? _f();
	return t.mode !== "all" && t.roles.length > 0;
}
function Df(e) {
	let t = e ?? vf();
	return t.mode === "any" && (t.pathPatterns.length > 0 || t.contentTypes.length > 0);
}
// crafterwf-widget-bundle/api/workflowApi.ts
var Of = W({
	transitionBlocked: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowApi.transitionBlocked",
		defaultMessage: "Packages cannot be moved directly to that step"
	},
	stepActionFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowApi.stepActionFailed",
		defaultMessage: "The step action failed. The package was moved back to the previous step."
	}
});
function kf(e) {
	return e ? {
		mode: e.mode === "include" || e.mode === "exclude" ? e.mode : "all",
		roles: e.roles ?? []
	} : _f();
}
function Af(e) {
	return e ? {
		mode: e.mode === "any" ? "any" : "all",
		pathPatterns: e.pathPatterns ?? [],
		contentTypes: e.contentTypes ?? []
	} : vf();
}
var jf = Of.transitionBlocked;
function Mf(e, t, n) {
	let r = e.transitionStepIds ?? [];
	return r.length ? r.includes(t) ? { allowed: !0 } : {
		allowed: !1,
		message: n(jf)
	} : { allowed: !0 };
}
function Nf(e, t, n, r, i) {
	if (!e || e.id === t.id) return { allowed: !0 };
	let a = Mf(e, t.id, i);
	if (!a.allowed) return a;
	let o = Pf(t, n, r, i);
	return o.blocked ? {
		allowed: !1,
		message: o.message
	} : { allowed: !0 };
}
function Pf(e, t, n, r) {
	if (e.moveBlocked) return {
		blocked: !0,
		message: e.moveBlockedMessage
	};
	let i = Tf(kf(e.roleRule), Af(e.contentRule), n, t.contentPaths ?? [], t.contentTypes ?? []);
	return {
		blocked: !i.allowed,
		message: i.message ? r(i.message) : void 0
	};
}
function Ff(e) {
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
			let t = kf(e.roleRule), n = Af(e.contentRule);
			return {
				id: e.id,
				name: e.name,
				color: e.color,
				actionType: cf(e.actionType),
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
function If(e, t) {
	let n = `${Sd}/workflow/board.json?siteId=${encodeURIComponent(e)}`;
	return t && (n += `&workflowId=${encodeURIComponent(t)}`), Zd(n);
}
function Lf(e, t, n, r, i) {
	return Ed(e, "workflow-package/create", {
		workflowStepId: t,
		title: n,
		description: r,
		coverColor: i
	});
}
function Rf(e, t, n, r) {
	return Ed(e, "workflow-package/move", {
		workflowPackageId: t,
		workflowStepId: n,
		index: r
	});
}
function zf(e) {
	if (!e) return !1;
	if (e.stepActionStatus === "failed" || e.step_action_status === "failed" || (e.userMessage || e.user_message || "").trim().length > 0) return !0;
	let t = e.stepActionFailed ?? e.step_action_failed;
	return t === !0 || t === 1 || t === "true" || e.reverted === !0 && (e.stepActionMessage || e.step_action_message || e.message || "").trim().length > 0;
}
function Bf(e, t) {
	return zf(e) ? (e?.stepActionMessage || e?.step_action_message || e?.userMessage || e?.user_message || e?.moveBlockedReason || e?.message || "").trim() || t(Of.stepActionFailed) : null;
}
function Vf(e, t, n) {
	return Qd(`${Sd}/workflow-package/update-title.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&title=${encodeURIComponent(n)}`);
}
function Hf(e, t, n) {
	return Qd(`${Sd}/workflow-package/update-description.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&description=${encodeURIComponent(n)}`);
}
function Uf(e, t) {
	return Td(e, "workflow-package/get", { workflowPackageId: t });
}
function Wf(e, t, n) {
	return Zd(`${Sd}/workflow-package/details.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&server=${encodeURIComponent(n)}`);
}
function Gf(e, t, n, r, i) {
	let a = r?.trim() && r !== "undefined" && r !== "null" ? r.trim() : n.split("/").filter(Boolean).pop() || n;
	return Qd(`${Sd}/workflow-package/attach-content.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&contentPath=${encodeURIComponent(n)}&displayName=${encodeURIComponent(a)}&server=${encodeURIComponent(i)}`);
}
function Kf(e, t, n) {
	return Qd(`${Sd}/workflow-package/remove-attachment.json?siteId=${encodeURIComponent(e)}&workflowPackageId=${encodeURIComponent(t)}&attachmentId=${encodeURIComponent(n)}`);
}
var qf = {
	WORKFLOW_PACKAGE: "workflow_package",
	CONTENT: "content"
};
function Jf(e, t, n = !0, r = !1) {
	return Zd(`${Sd}/workflow-package/packages-by-content.json?siteId=${encodeURIComponent(e)}&contentPath=${encodeURIComponent(t)}&includeResolved=${n ? "true" : "false"}&includeArchived=${r ? "true" : "false"}`);
}
function Yf(e, t, n, r = !0, i = !1) {
	return Zd(`${Sd}/comment/list.json?siteId=${encodeURIComponent(e)}&targetType=${encodeURIComponent(t)}&targetId=${encodeURIComponent(n)}&includeResolved=${r ? "true" : "false"}&includeArchived=${i ? "true" : "false"}`);
}
function Xf(e, t, n = !0, r = !1) {
	return Yf(e, qf.WORKFLOW_PACKAGE, t, n, r);
}
function Zf(e, t, n, r, i) {
	let a = `${Sd}/comment/create.json?siteId=${encodeURIComponent(e)}&targetType=${encodeURIComponent(t)}&targetId=${encodeURIComponent(n)}&body=${encodeURIComponent(r)}`;
	return i?.length && (a += `&mentionedUserIds=${i.join(",")}`), Qd(a);
}
function Qf(e, t, n, r) {
	return Zf(e, qf.WORKFLOW_PACKAGE, t, n, r);
}
function $f(e, t, n, r) {
	return Zf(e, qf.CONTENT, t, n, r);
}
function ep(e, t, n) {
	return Qd(`${Sd}/comment/resolve.json?siteId=${encodeURIComponent(e)}&commentId=${encodeURIComponent(t)}&resolved=${n ? "true" : "false"}`);
}
function tp(e, t, n) {
	return Qd(`${Sd}/comment/archive.json?siteId=${encodeURIComponent(e)}&commentId=${encodeURIComponent(t)}&archived=${n ? "true" : "false"}`);
}
// crafterwf-widget-bundle/api/pluginErrorMessages.ts
var np = W({
	MISSING_PARAMETER: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.MISSING_PARAMETER",
		defaultMessage: "The request is missing the value {name}."
	},
	INVALID_PARAMETER: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.INVALID_PARAMETER",
		defaultMessage: "The value {name} has an invalid format."
	},
	PACKAGE_NOT_FOUND: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.PACKAGE_NOT_FOUND",
		defaultMessage: "The package no longer exists."
	},
	WORKFLOW_NOT_FOUND: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.WORKFLOW_NOT_FOUND",
		defaultMessage: "The workflow no longer exists."
	},
	WORKFLOW_HAS_PACKAGES: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.WORKFLOW_HAS_PACKAGES",
		defaultMessage: "The workflow still holds {packageCount, plural, one {# package} other {# packages}}. Remove or move them first."
	},
	STEP_NOT_FOUND: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.STEP_NOT_FOUND",
		defaultMessage: "The workflow step no longer exists. Reload the board."
	},
	ADD_PACKAGE_NOT_ALLOWED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.ADD_PACKAGE_NOT_ALLOWED",
		defaultMessage: "Packages cannot be added in this step."
	},
	INTERNAL_ERROR: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.INTERNAL_ERROR",
		defaultMessage: "The request failed unexpectedly."
	},
	unknown: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.unknown",
		defaultMessage: "The request failed. Reference: {requestId}"
	}
}), rp = {
	MISSING_PARAMETER: np.MISSING_PARAMETER,
	INVALID_PARAMETER: np.INVALID_PARAMETER,
	PACKAGE_NOT_FOUND: np.PACKAGE_NOT_FOUND,
	WORKFLOW_NOT_FOUND: np.WORKFLOW_NOT_FOUND,
	WORKFLOW_HAS_PACKAGES: np.WORKFLOW_HAS_PACKAGES,
	STEP_NOT_FOUND: np.STEP_NOT_FOUND,
	ADD_PACKAGE_NOT_ALLOWED: np.ADD_PACKAGE_NOT_ALLOWED
};
function ip(e, t) {
	let n = rp[e.code];
	return n ? t(n, e.params) : e.requestId ? t(np.unknown, { requestId: e.requestId }) : t(np[Cd]);
}
// crafterwf-widget-bundle/utils/showStudioErrorSnack.ts
var ap = "SHOW_SYSTEM_NOTIFICATION";
function op(e) {
	cp(e, "error", 8e3);
}
function sp(e) {
	cp(e, "success", 5e3);
}
function cp(e, t, n) {
	let r = e?.trim();
	if (!r) return;
	let i = window.craftercms, a = {
		type: ap,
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
// crafterwf-widget-bundle/api/adminApi.ts
var lp = {
	x: 0,
	y: 0,
	zoom: 1
};
function up(e) {
	if (!e || typeof e != "object") return null;
	let t = e, n = typeof t.x == "number" ? t.x : Number(t.x), r = typeof t.y == "number" ? t.y : Number(t.y), i = typeof t.zoom == "number" ? t.zoom : Number(t.zoom);
	return !Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(i) || i <= 0 ? null : {
		x: n,
		y: r,
		zoom: Math.min(1.75, Math.max(.5, i))
	};
}
function dp(e) {
	return lt(`${Sd}/admin/schema/status.json?siteId=${encodeURIComponent(e)}`);
}
function fp(e) {
	return Qd(`${Sd}/admin/schema/install.json?siteId=${encodeURIComponent(e)}`);
}
function pp(e) {
	return lt(`${Sd}/admin/workflow/list.json?siteId=${encodeURIComponent(e)}`);
}
function mp(e, t) {
	return lt(`${Sd}/admin/workflow/get.json?siteId=${encodeURIComponent(e)}&workflowId=${encodeURIComponent(t)}`);
}
function hp(e, t) {
	return Qd(`${Sd}/admin/workflow/create.json?siteId=${encodeURIComponent(e)}&name=${encodeURIComponent(t)}&withDefaultSteps=true`);
}
function gp(e, t) {
	return Ed(e, "admin/workflow/delete", { workflowId: t });
}
function _p(e, t, n) {
	let r = n.createListeners ?? n.workflow.createListeners ?? [], i = n.editListeners ?? n.workflow.editListeners ?? [];
	return ut(`${Sd}/admin/workflow/save.json?siteId=${encodeURIComponent(e)}`, {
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
function vp(e) {
	return lt(`${Sd}/admin/publishing/targets.json?siteId=${encodeURIComponent(e)}`);
}
// crafterwf-widget-bundle/utils/pluginWidgets.ts
var yp = "de.xima.craftercms.plugin.crafterwf", bp = "crafterwf", xp = "index.js";
function Sp(e) {
	if (e?.trim()) return e.trim();
	if (typeof window > "u") return "";
	let t = new URLSearchParams(window.location.search), n = t.get("site") || t.get("crafterSite");
	if (n) return n;
	let r = window.location.hash.match(/[?&]site=([^&]+)/);
	return r?.[1] ? decodeURIComponent(r[1]) : Tp();
}
function Cp(e) {
	if (e) return _t(e, "apps", bp, xp, yp);
}
function wp(e, t) {
	let n = window.craftercms?.utils?.state?.createWidgetDescriptor;
	if (!n) return { id: e };
	let r = Sp(t), i = r ? Cp(r) : void 0;
	return n(i ? {
		id: e,
		plugin: i
	} : { id: e });
}
function Tp() {
	return (window.craftercms?.getStore?.()?.getState?.())?.sites?.active?.trim() ?? "";
}
// crafterwf-widget-bundle/utils/openWorkflowBoard.ts
var Ep = "de.xima.craftercms.plugin.crafterwf.board";
function Dp() {
	return window.craftercms.libs.ReduxToolkit.createAction("SHOW_WIDGET_DIALOG");
}
function Op(e, t, n, r) {
	e(Dp()({
		title: t,
		extraProps: {
			workflowId: n.workflowId,
			...n.openPackageId ? { openPackageId: n.openPackageId } : {}
		},
		widget: wp(Ep, r)
	}));
}
function kp(e, t, n, r = gt().formatMessage(Z.workflow)) {
	Op(e, r, {
		workflowId: t,
		openPackageId: n
	});
}
// crafterwf-widget-bundle/utils/activeWorkflows.ts
var Ap = "crafterwf:workflows-updated";
function jp() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(Ap));
}
function Mp(e, t) {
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
function Np() {
	return typeof window > "u" ? "" : `${window.location.protocol}//${window.location.hostname}${window.location.port ? `:${window.location.port}` : ""}`;
}
function Pp(e, t) {
	let n = t.packages.length === 1 ? t.packages[0].workflowPackageId : void 0;
	Op(e, t.workflowName, {
		workflowId: t.workflowId,
		openPackageId: n
	});
}
function Fp(e, t, n, r) {
	return new Promise((i, a) => {
		mp(t, r.id).subscribe({
			next(o) {
				let s = o.response?.result?.steps ?? [];
				if (!s.length) {
					a(/* @__PURE__ */ Error("This workflow has no steps."));
					return;
				}
				let c = [...s].sort((e, t) => (e.position ?? 0) - (t.position ?? 0))[0];
				c?.id ? Ip(t, n).then((o) => {
					Lf(t, c.id, o, "", c.color || "blue").subscribe({
						next(s) {
							let c = s.id;
							c ? s.removed ? (Op(e, r.name, { workflowId: r.id }), jp(), i()) : Gf(t, c, n, o, Np()).subscribe({
								next() {
									Op(e, r.name, {
										workflowId: r.id,
										openPackageId: c
									}), jp(), i();
								},
								error(t) {
									console.error(t), Op(e, r.name, {
										workflowId: r.id,
										openPackageId: c
									}), jp(), a(t);
								}
							}) : a(/* @__PURE__ */ Error("Failed to create workflow package."));
						},
						error(e) {
							a(e);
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
async function Ip(e, t) {
	return _u(t) ? new Promise((n) => {
		He(e, t, { castAsDetailedItem: !0 }).subscribe({
			next(e) {
				n(hu(e));
			},
			error() {
				n(hu(t));
			}
		});
	}) : hu(t);
}
// crafterwf-widget-bundle/components/ContentAttachFeedPanel.tsx
var Lp = W({
	refreshFeed: {
		id: "de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.refreshFeed",
		defaultMessage: "Refresh feed"
	},
	emptyFeed: {
		id: "de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.emptyFeed",
		defaultMessage: "Nothing to show in this feed right now."
	}
}), Rp = ({ title: t, description: n, entries: r, loading: i, error: a, selectedPaths: o, onToggle: c, onRefresh: u }) => {
	let f = iu(), { formatMessage: p } = G(), [m, g] = d({}), _ = l(() => r.map((e) => e.path).join("\0"), [r]);
	return s(() => {
		if (!f || r.length === 0) {
			g({});
			return;
		}
		let e = yu(r.map((e) => e.path));
		e.length === 0 ? g({}) : Ve(f, e, { castAsDetailedItem: !0 }).subscribe({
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
	}, [_, f]), /* @__PURE__ */ q(T, {
		sx: {
			flex: 1,
			minHeight: 0,
			display: "flex",
			flexDirection: "column",
			overflow: "hidden"
		},
		children: [/* @__PURE__ */ q(B, {
			direction: "row",
			alignItems: "flex-start",
			justifyContent: "space-between",
			sx: {
				px: 2,
				py: 1.25,
				borderBottom: (e) => `1px solid ${e.palette.divider}`
			},
			children: [/* @__PURE__ */ q(T, {
				sx: {
					minWidth: 0,
					pr: 1
				},
				children: [/* @__PURE__ */ K(U, {
					variant: "subtitle2",
					fontWeight: 600,
					children: t
				}), /* @__PURE__ */ K(U, {
					variant: "caption",
					color: "text.secondary",
					children: n
				})]
			}), u ? /* @__PURE__ */ K(De, {
				title: p(Z.refresh),
				children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
					size: "small",
					"aria-label": p(Lp.refreshFeed),
					onClick: u,
					disabled: i,
					children: /* @__PURE__ */ K(h, { fontSize: "small" })
				}) })
			}) : null]
		}), /* @__PURE__ */ K(T, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflowY: "auto"
			},
			children: i ? /* @__PURE__ */ K(T, {
				sx: {
					display: "flex",
					justifyContent: "center",
					py: 4
				},
				children: /* @__PURE__ */ K(M, { size: 28 })
			}) : a ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "error",
				sx: {
					px: 2,
					py: 2
				},
				children: a
			}) : r.length === 0 ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: {
					px: 2,
					py: 2
				},
				children: p(Lp.emptyFeed)
			}) : r.map((t, n) => {
				let r = o.includes(t.path);
				return /* @__PURE__ */ q(e.Fragment, { children: [n > 0 ? /* @__PURE__ */ K(I, {}) : null, /* @__PURE__ */ q(T, {
					sx: { px: .5 },
					children: [/* @__PURE__ */ K(Ju, {
						item: m[t.path] ?? { path: t.path },
						showSelectionCheckbox: !0,
						selectionChecked: r,
						onSelectionChange: (e) => c(t.path, e),
						showPath: !1
					}), t.subtitle ? /* @__PURE__ */ K(U, {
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
}, zp = W({
	selectedSource: {
		id: "de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.selectedSource",
		defaultMessage: "Selected source"
	},
	selectHint: {
		id: "de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.selectHint",
		defaultMessage: "Select content from search — use checkboxes to build your attach list"
	},
	selectedCount: {
		id: "de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.selectedCount",
		defaultMessage: "{count, plural, one {# item} other {# items}} selected — uncheck to remove"
	},
	noContentSelected: {
		id: "de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.noContentSelected",
		defaultMessage: "No content selected yet."
	}
}), Bp = ({ selectedPaths: t, onRemove: n }) => {
	let r = iu(), { formatMessage: i } = G(), [a, o] = d({}), [c, u] = d(!1), f = l(() => t.slice().sort().join("\0"), [t]);
	return s(() => {
		if (!r || t.length === 0) {
			o({}), u(!1);
			return;
		}
		let e = yu(t);
		e.length === 0 ? (o({}), u(!1)) : (u(!0), Ve(r, e, { castAsDetailedItem: !0 }).subscribe({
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
	]), /* @__PURE__ */ q(T, {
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
		children: [/* @__PURE__ */ q(T, {
			sx: {
				px: 2,
				py: 1.25,
				borderBottom: (e) => `1px solid ${e.palette.divider}`
			},
			children: [/* @__PURE__ */ K(U, {
				variant: "subtitle2",
				fontWeight: 600,
				children: i(zp.selectedSource)
			}), /* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				children: t.length === 0 ? i(zp.selectHint) : i(zp.selectedCount, { count: t.length })
			})]
		}), /* @__PURE__ */ K(T, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflowY: "auto"
			},
			children: c && t.length > 0 ? /* @__PURE__ */ K(T, {
				sx: {
					display: "flex",
					justifyContent: "center",
					py: 3
				},
				children: /* @__PURE__ */ K(M, { size: 24 })
			}) : t.length === 0 ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: {
					px: 2,
					py: 2
				},
				children: i(zp.noContentSelected)
			}) : t.map((t, r) => /* @__PURE__ */ q(e.Fragment, { children: [r > 0 ? /* @__PURE__ */ K(I, {}) : null, /* @__PURE__ */ K(Ju, {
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
}, Vp = 50, Hp = [
	"CREATE",
	"UPDATE",
	"MOVE"
], Up = W({
	recentActivity: {
		id: "de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.recentActivity",
		defaultMessage: "{action, select, CREATE {Created} UPDATE {Updated} MOVE {Moved} other {{actionName}}}"
	},
	recentActivityAt: {
		id: "de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.recentActivityAt",
		defaultMessage: "{action, select, CREATE {Created} UPDATE {Updated} MOVE {Moved} other {{actionName}}} · {when}"
	},
	modifiedAt: {
		id: "de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.modifiedAt",
		defaultMessage: "Modified · {when}"
	},
	unpublished: {
		id: "de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.unpublished",
		defaultMessage: "Unpublished"
	}
});
function Wp(e, t) {
	let n = {
		action: e,
		actionName: e.replace(/_/g, " ").toLowerCase(),
		when: t
	};
	return {
		message: t ? Up.recentActivityAt : Up.recentActivity,
		values: n
	};
}
function Gp(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	return e.forEach((e) => {
		let r = e.item?.path?.trim();
		if (!r || t.has(r)) return;
		t.add(r);
		let i = e.actionTimestamp ? Ld(e.actionTimestamp) : "";
		n.push({
			path: r,
			label: e.item?.label,
			systemType: e.item?.systemType,
			subtitle: Wp(e.actionType, i)
		});
	}), n;
}
function Kp(e) {
	return vt(e, {
		limit: Vp,
		offset: 0,
		actions: [...Hp]
	}).pipe(ht((e) => Gp(e)), mt(() => ft([])));
}
function qp(e) {
	return yt(e, {
		limit: Vp,
		offset: 0,
		sortBy: "dateModified",
		sortOrder: "desc"
	}).pipe(ht((e) => e.filter((e) => _u(e.path)).map((e) => ({
		path: e.path.trim(),
		label: e.label,
		systemType: e.systemType,
		subtitle: e.dateModified ? {
			message: Up.modifiedAt,
			values: { when: Ld(e.dateModified) }
		} : { message: Up.unpublished }
	}))), mt(() => ft([])));
}
function Jp(e, t) {
	if (!t.length) return e;
	let n = new Set(t);
	return e.filter((e) => !n.has(e.path));
}
W({
	dialogTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.dialogTitle",
		defaultMessage: "Add existing content"
	},
	recentActivity: {
		id: "de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.recentActivity",
		defaultMessage: "My recent activity"
	},
	recentActivityDescription: {
		id: "de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.recentActivityDescription",
		defaultMessage: "Pages and components you created or edited recently — select items to attach"
	},
	recentActivityError: {
		id: "de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.recentActivityError",
		defaultMessage: "Unable to load your recent activity."
	},
	unpublishedWork: {
		id: "de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.unpublishedWork",
		defaultMessage: "Unpublished work"
	},
	unpublishedWorkDescription: {
		id: "de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.unpublishedWorkDescription",
		defaultMessage: "Sandbox items not yet published — batch your finished work into this package"
	},
	unpublishedWorkError: {
		id: "de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.unpublishedWorkError",
		defaultMessage: "Unable to load unpublished work."
	},
	searchSelectionHint: {
		id: "de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.searchSelectionHint",
		defaultMessage: "{count, plural, one {# item} other {# items}} selected — use Attach to add to package"
	},
	attach: {
		id: "de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.attach",
		defaultMessage: "{count, plural, =0 {Attach} other {Attach (#)}}"
	}
}), W({
	packageActions: {
		id: "de.xima.craftercms.plugin.crafterwf.cardActions.packageActions",
		defaultMessage: "package actions"
	},
	actions: {
		id: "de.xima.craftercms.plugin.crafterwf.cardActions.actions",
		defaultMessage: "Actions"
	},
	newPage: {
		id: "de.xima.craftercms.plugin.crafterwf.cardActions.newPage",
		defaultMessage: "New Page"
	},
	newComponent: {
		id: "de.xima.craftercms.plugin.crafterwf.cardActions.newComponent",
		defaultMessage: "New Component"
	},
	existingContent: {
		id: "de.xima.craftercms.plugin.crafterwf.cardActions.existingContent",
		defaultMessage: "Existing Content"
	},
	removePackage: {
		id: "de.xima.craftercms.plugin.crafterwf.cardActions.removePackage",
		defaultMessage: "Remove package"
	},
	confirmRemovePackage: {
		id: "de.xima.craftercms.plugin.crafterwf.cardActions.confirmRemovePackage",
		defaultMessage: "Remove package \"{name}\"?"
	},
	confirmRemovePackageBody: {
		id: "de.xima.craftercms.plugin.crafterwf.cardActions.confirmRemovePackageBody",
		defaultMessage: "The package is deleted for good together with its comments and cannot be restored."
	}
});
// crafterwf-widget-bundle/colors.ts
var Yp = W({
	blue: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.blue",
		defaultMessage: "Blue"
	},
	teal: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.teal",
		defaultMessage: "Teal"
	},
	green: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.green",
		defaultMessage: "Green"
	},
	lime: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.lime",
		defaultMessage: "Lime"
	},
	amber: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.amber",
		defaultMessage: "Amber"
	},
	orange: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.orange",
		defaultMessage: "Orange"
	},
	red: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.red",
		defaultMessage: "Red"
	},
	pink: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.pink",
		defaultMessage: "Pink"
	},
	purple: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.purple",
		defaultMessage: "Purple"
	},
	indigo: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.indigo",
		defaultMessage: "Indigo"
	},
	cyan: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.cyan",
		defaultMessage: "Cyan"
	},
	graphite: {
		id: "de.xima.craftercms.plugin.crafterwf.colors.graphite",
		defaultMessage: "Graphite"
	}
}), Xp = [
	{
		id: "blue",
		hex: "#2563EB",
		label: Yp.blue
	},
	{
		id: "teal",
		hex: "#0D9488",
		label: Yp.teal
	},
	{
		id: "green",
		hex: "#16A34A",
		label: Yp.green
	},
	{
		id: "lime",
		hex: "#65A30D",
		label: Yp.lime
	},
	{
		id: "amber",
		hex: "#D97706",
		label: Yp.amber
	},
	{
		id: "orange",
		hex: "#EA580C",
		label: Yp.orange
	},
	{
		id: "red",
		hex: "#DC2626",
		label: Yp.red
	},
	{
		id: "pink",
		hex: "#DB2777",
		label: Yp.pink
	},
	{
		id: "purple",
		hex: "#9333EA",
		label: Yp.purple
	},
	{
		id: "indigo",
		hex: "#4F46E5",
		label: Yp.indigo
	},
	{
		id: "cyan",
		hex: "#0891B2",
		label: Yp.cyan
	},
	{
		id: "graphite",
		hex: "#475569",
		label: Yp.graphite
	}
], Zp = {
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
}, Qp = ((e) => e.reduce((e, t) => (e[t.id] = t, e), {}))(Xp);
function $p(e) {
	return e.startsWith("#") || /^rgba?\(/i.test(e) || /^hsla?\(/i.test(e);
}
function em(e) {
	let t = Xp[0].hex;
	if (!e?.trim()) return t;
	let n = e.trim();
	return $p(n) ? n : Qp[n]?.hex ?? Zp[n.toLowerCase()] ?? t;
}
function tm(e) {
	if (!e?.trim()) return Xp[0].id;
	let t = e.trim();
	if (Qp[t]) return t;
	if (Zp[t.toLowerCase()]) {
		let e = t.toLowerCase(), n = Xp.find((t) => t.id === e);
		return n ? n.id : Xp.find((t) => t.hex === Zp[e])?.id ?? Xp[0].id;
	}
	return $p(t) ? Xp.find((e) => e.hex.toLowerCase() === t.toLowerCase())?.id ?? Xp[0].id : Xp[0].id;
}
// crafterwf-widget-bundle/utils/commentBadgeUtils.ts
var nm = "crafterwf:comments-updated";
function rm() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(nm));
}
function im(e, t) {
	return `crafterwf:comments-viewed:${e}:${t}`;
}
function am(e, t) {
	typeof window < "u" && sessionStorage.setItem(im(e, t), (/* @__PURE__ */ new Date()).toISOString());
}
function om(e, t) {
	if (typeof window < "u") return sessionStorage.getItem(im(e, t)) ?? void 0;
}
function sm(e, t) {
	if (!e?.trim() || !t?.trim()) return !1;
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	return RegExp(`(?<![\\w.@])@${n}(?![\\w.\\-@])`, "i").test(e);
}
function cm(e, t, n) {
	if (e.archived || e.resolved || t != null && e.authorId === t) return !1;
	if (n && e.createdOn) {
		let t = Date.parse(n), r = Date.parse(e.createdOn);
		if (!Number.isNaN(t) && !Number.isNaN(r) && r <= t) return !1;
	}
	return !0;
}
function lm(e, t, n, r, i) {
	let a = om(r, i), o = 0, s = 0;
	return e.forEach((e) => {
		cm(e, t, a) && (o += 1, n && sm(e.body, n) && (s += 1));
	}), {
		unreadCount: o,
		mentionCount: s
	};
}
function um(e, t) {
	let n = [...e];
	return t.forEach((e) => {
		n.push(...e.comments ?? []);
	}), n;
}
// crafterwf-widget-bundle/components/BoardCard.tsx
function dm(e) {
	if (e != null && typeof e == "string") return em(e) || void 0;
}
function fm(e) {
	return dm(e) ?? (e?.trim() || void 0);
}
var pm = !1, mm = {
	attachedContentItems: null,
	attachedDocuments: null,
	attachments: null,
	comments: null
}, hm = W({
	attachments: {
		id: "de.xima.craftercms.plugin.crafterwf.boardCard.attachments",
		defaultMessage: "attachments"
	},
	packageTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.boardCard.packageTitle",
		defaultMessage: "Package title"
	},
	saveTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.boardCard.saveTitle",
		defaultMessage: "Save title"
	},
	cancelTitleEdit: {
		id: "de.xima.craftercms.plugin.crafterwf.boardCard.cancelTitleEdit",
		defaultMessage: "Cancel title edit"
	},
	renamePackage: {
		id: "de.xima.craftercms.plugin.crafterwf.boardCard.renamePackage",
		defaultMessage: "Rename package"
	}
}), gm = ({ card: e, detailsOpen: t = !1, onDetailsOpen: n, onDetailsClose: r, onPackageChanged: i, dialogOnly: a = !1 }) => {
	let o = iu(), { formatMessage: c } = G(), [l, f] = d(), [m, h] = d(mm), [g, _] = d(!1), [v, y] = d(e.name), [b, x] = d(e.desc), [S, C] = d(e.dueOn), [A, j] = d(!1), [M, ee] = d(!1), [I, ne] = d(!1), [L, re] = d(!1), [ie, ae] = d(0), z = u(!1), oe = u(void 0), se = typeof window < "u" ? `${window.location.protocol}//${window.location.hostname}:${window.location.port}` : "", ce = (t = g) => {
		Xf(o, e.id, !0, t).subscribe({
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
		Wf(o, e.id, se).subscribe({
			next: (e) => {
				let t = e.response.result, n = [], r = [], i = /* @__PURE__ */ new Set();
				t.attachments?.forEach((e) => {
					let t = bu(e.url || "") || (gu(e.url) ? e.url : null), a = xu(e);
					t && gu(t) ? (r.push({
						id: e.id,
						name: Su(e, c),
						url: a,
						path: t
					}), i.add(t)) : t && _u(t) && e.url?.includes("contentId") ? (n.push(t), i.add(t)) : t && _u(t) && (r.push({
						id: e.id,
						name: Su(e, c),
						url: a,
						path: t
					}), i.add(t));
				}), h((e) => ({
					...e,
					attachments: t.attachments,
					attachedDocuments: r,
					attachedContentItems: (i.size, [])
				}));
				let a = yu(Array.from(i));
				a.length > 0 && Ve(o, a, { castAsDetailedItem: !0 }).subscribe({ next(e) {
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
					message: c(Z.unknownError)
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
		n ? n === e.name || M ? t?.() : (ee(!0), Vf(o, e.id, n).subscribe({
			next: () => {
				ee(!1), y(n), ue(), jp(), de(), t?.();
			},
			error(n) {
				console.error(n), ee(!1), y(e.name), t?.();
			}
		})) : (y(e.name), t?.());
	}, V = () => {
		y(e.name), j(!0);
	}, ge = () => {
		y(e.name), j(!1);
	}, _e = () => {
		B(() => j(!1));
	};
	return s(() => () => {
		oe.current && window.clearTimeout(oe.current);
	}, []), /* @__PURE__ */ q(Xe, { children: [!a && /* @__PURE__ */ q(D, {
		elevation: 0,
		onClick: () => {
			t || pe();
		},
		sx: (t) => ({
			borderRadius: 2,
			border: `1px solid ${t.palette.divider}`,
			borderTop: e.cover?.color ? `4px solid ${fm(e.cover.color)}` : void 0,
			boxShadow: t.shadows[1],
			cursor: "pointer",
			transition: t.transitions.create(["box-shadow", "border-color"], { duration: t.transitions.duration.short }),
			"&:hover": {
				boxShadow: t.shadows[3],
				borderColor: "action.hover"
			}
		}),
		children: [/* @__PURE__ */ K(k, {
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
		}), e.badges.attachments > 0 && /* @__PURE__ */ K(O, {
			disableSpacing: !0,
			children: /* @__PURE__ */ K(R, {
				size: "small",
				"aria-label": c(hm.attachments),
				children: /* @__PURE__ */ K(w, {
					badgeContent: e.badges.attachments,
					color: "primary",
					children: /* @__PURE__ */ K(Le, {})
				})
			})
		})]
	}), /* @__PURE__ */ q(N, {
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
			/* @__PURE__ */ q(te, {
				id: "workflow-package-details-title",
				sx: (t) => {
					let n = dm(e.cover?.color);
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
				children: [/* @__PURE__ */ K(T, {
					sx: {
						flex: 1,
						minWidth: 0,
						display: "flex",
						alignItems: "center",
						gap: .5
					},
					children: A ? /* @__PURE__ */ q(Xe, { children: [
						/* @__PURE__ */ K(Te, {
							value: v,
							onChange: (e) => y(e.target.value),
							onKeyDown: (e) => {
								e.key === "Enter" && (e.preventDefault(), _e()), e.key === "Escape" && (e.preventDefault(), ge());
							},
							onClick: (e) => e.stopPropagation(),
							disabled: M,
							variant: "standard",
							fullWidth: !0,
							autoFocus: !0,
							placeholder: c(hm.packageTitle),
							inputProps: {
								maxLength: 512,
								"aria-label": c(hm.packageTitle)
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
						/* @__PURE__ */ K(De, {
							title: c(hm.saveTitle),
							children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
								size: "small",
								onClick: _e,
								disabled: M,
								"aria-label": c(hm.saveTitle),
								sx: { color: "inherit" },
								children: /* @__PURE__ */ K(p, { fontSize: "small" })
							}) })
						}),
						/* @__PURE__ */ K(De, {
							title: c(Z.cancel),
							children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
								size: "small",
								onClick: ge,
								disabled: M,
								"aria-label": c(hm.cancelTitleEdit),
								sx: { color: "inherit" },
								children: /* @__PURE__ */ K(ze, { fontSize: "small" })
							}) })
						})
					] }) : /* @__PURE__ */ q(Xe, { children: [/* @__PURE__ */ K(U, {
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
					}), /* @__PURE__ */ K(De, {
						title: c(hm.renamePackage),
						children: /* @__PURE__ */ K(R, {
							size: "small",
							onClick: V,
							"aria-label": c(hm.renamePackage),
							sx: { color: "inherit" },
							children: /* @__PURE__ */ K(Re, { fontSize: "small" })
						})
					})] })
				}), pm]
			}),
			/* @__PURE__ */ K(F, {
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
				children: /* @__PURE__ */ K(Xd, {
					card: e,
					cardDetails: m,
					description: b,
					onSaveDescription: (t) => {
						let n = t.trim();
						n === (b.trim() || "") || I || (ne(!0), Hf(o, e.id, n).subscribe({
							next: () => {
								ne(!1), x(n), ue(), jp(), de();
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
						n && Kf(o, e.id, n.id).subscribe({
							next: () => fe(),
							error(e) {
								console.error(e);
							}
						});
					},
					onRemoveContentItem: (t) => {
						let n = m.attachments?.find((e) => bu(e.url || "") === t);
						n && Kf(o, e.id, n.id).subscribe({
							next: () => fe(),
							error(e) {
								console.error(e);
							}
						});
					},
					onAddComment: (t, n) => {
						Qf(o, e.id, t, n).subscribe({
							next: () => {
								ce(), ue(), rm();
							},
							error(e) {
								console.error(e);
							}
						});
					},
					onResolveComment: (e, t) => {
						ep(o, e, t).subscribe({
							next: () => {
								ce(), ue(), rm();
							},
							error(e) {
								console.error(e);
							}
						});
					},
					onArchiveComment: (e, t) => {
						tp(o, e, t).subscribe({
							next: () => {
								ce(), ue(), rm();
							},
							error(e) {
								console.error(e);
							}
						});
					},
					showArchivedComments: g,
					onShowArchivedCommentsChange: (t) => {
						_(t), Xf(o, e.id, !0, t).subscribe({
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
			/* @__PURE__ */ K(P, {
				sx: {
					px: 2,
					py: 1.5,
					justifyContent: "flex-end"
				},
				children: /* @__PURE__ */ K(E, {
					onClick: me,
					variant: "contained",
					color: "primary",
					size: "medium",
					children: c(Z.close)
				})
			})
		]
	})] });
};
// crafterwf-widget-bundle/boardFilters.ts
function _m() {
	return {
		mine: !1,
		myResponsibility: !1
	};
}
function vm(e) {
	return e.mine || e.myResponsibility;
}
function ym(e, t) {
	return !t || !e.createdByUsername ? !1 : e.createdByUsername === t;
}
function bm(e, t) {
	return Ef(e.roleRule) ? Cf(e.roleRule, t).allowed : !1;
}
function xm(e, t, n, r, i) {
	return !vm(n) || n.mine && ym(e, r) ? !0 : n.myResponsibility && bm(t, i);
}
function Sm(e, t, n, r) {
	return vm(t) ? e.map((e) => ({
		...e,
		cards: e.cards.filter((i) => xm(i, e, t, n, r))
	})) : e;
}
function Cm(e) {
	return (e ?? []).reduce((e, t) => e + t.cards.length, 0);
}
// crafterwf-widget-bundle/boardFilterPreference.ts
var wm = "crafterwf:board-filters";
function Tm(e, t) {
	return `${wm}:${e ?? "unknown"}:${t ?? "default"}`;
}
function Em(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.mine == "boolean" && typeof t.myResponsibility == "boolean";
}
function Dm(e, t) {
	if (typeof window > "u") return _m();
	try {
		let n = window.localStorage.getItem(Tm(e, t));
		if (!n) return _m();
		let r = JSON.parse(n);
		return Em(r) ? {
			mine: r.mine,
			myResponsibility: r.myResponsibility
		} : _m();
	} catch {
		return _m();
	}
}
function Om(e, t, n) {
	if (typeof window < "u") try {
		window.localStorage.setItem(Tm(e, t), JSON.stringify(n));
	} catch {}
}
// crafterwf-widget-bundle/utils/boardDropIndex.ts
function km(e, t) {
	return e < 0 ? 0 : e > t ? t : e;
}
function Am(e, t, n, r) {
	let i = e.filter((e) => e !== r), a = t.filter((e) => e !== r);
	if (!a.length) return i.length;
	let o = km(n, a.length), s = o >= a.length, c = s ? a[a.length - 1] : a[o], l = i.indexOf(c);
	return l < 0 ? km(n, i.length) : s ? l + 1 : l;
}
// crafterwf-widget-bundle/components/Board.tsx
var jm = W({
	packageCount: {
		id: "de.xima.craftercms.plugin.crafterwf.board.packageCount",
		defaultMessage: "{total, plural, one {# package} other {# packages}}"
	},
	filteredPackageCount: {
		id: "de.xima.craftercms.plugin.crafterwf.board.filteredPackageCount",
		defaultMessage: "{visible} of {total, plural, one {# package} other {# packages}}"
	},
	defaultPackageTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.board.defaultPackageTitle",
		defaultMessage: "New Package"
	},
	noStepSelected: {
		id: "de.xima.craftercms.plugin.crafterwf.board.noStepSelected",
		defaultMessage: "No workflow step selected"
	},
	siteNotAvailable: {
		id: "de.xima.craftercms.plugin.crafterwf.board.siteNotAvailable",
		defaultMessage: "Site is not available"
	},
	myPackages: {
		id: "de.xima.craftercms.plugin.crafterwf.board.myPackages",
		defaultMessage: "My packages"
	},
	myResponsibility: {
		id: "de.xima.craftercms.plugin.crafterwf.board.myResponsibility",
		defaultMessage: "My responsibility"
	},
	refreshBoard: {
		id: "de.xima.craftercms.plugin.crafterwf.board.refreshBoard",
		defaultMessage: "Refresh board"
	},
	roleSatisfiesStepRule: {
		id: "de.xima.craftercms.plugin.crafterwf.board.roleSatisfiesStepRule",
		defaultMessage: "Your role satisfies this step’s role rule"
	},
	responsibleForStep: {
		id: "de.xima.craftercms.plugin.crafterwf.board.responsibleForStep",
		defaultMessage: "You are responsible for {stepName}"
	},
	automaticActions: {
		id: "de.xima.craftercms.plugin.crafterwf.board.automaticActions",
		defaultMessage: "Automatic actions"
	},
	automaticActionsForStep: {
		id: "de.xima.craftercms.plugin.crafterwf.board.automaticActionsForStep",
		defaultMessage: "Automatic actions for {stepName}"
	},
	addPackageAriaLabel: {
		id: "de.xima.craftercms.plugin.crafterwf.board.addPackageAriaLabel",
		defaultMessage: "add package"
	},
	addPackage: {
		id: "de.xima.craftercms.plugin.crafterwf.board.addPackage",
		defaultMessage: "Add package"
	},
	newPackage: {
		id: "de.xima.craftercms.plugin.crafterwf.board.newPackage",
		defaultMessage: "New package"
	},
	creating: {
		id: "de.xima.craftercms.plugin.crafterwf.board.creating",
		defaultMessage: "Creating…"
	},
	create: {
		id: "de.xima.craftercms.plugin.crafterwf.board.create",
		defaultMessage: "Create"
	},
	confirmStepActionTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.board.confirmStepActionTitle",
		defaultMessage: "Confirm automatic step action"
	},
	confirmStepAction: {
		id: "de.xima.craftercms.plugin.crafterwf.board.confirmStepAction",
		defaultMessage: "Moving <strong>{packageName}</strong> to <strong>{stepName}</strong> will automatically perform <strong>{actionLabel}</strong> on the package’s attached content."
	},
	confirmRemoveStepAction: {
		id: "de.xima.craftercms.plugin.crafterwf.board.confirmRemoveStepAction",
		defaultMessage: "Moving <strong>{packageName}</strong> to <strong>{stepName}</strong> will automatically perform <strong>{actionLabel}</strong>. The package will be deleted from the workflow for good."
	},
	continueQuestion: {
		id: "de.xima.craftercms.plugin.crafterwf.board.continueQuestion",
		defaultMessage: "Do you want to continue?"
	},
	moving: {
		id: "de.xima.craftercms.plugin.crafterwf.board.moving",
		defaultMessage: "Moving…"
	},
	confirm: {
		id: "de.xima.craftercms.plugin.crafterwf.board.confirm",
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
	let i = iu(), { formatMessage: o } = G(), c = n || t, [u, f] = d(), [_, v] = d(!0), [y, b] = d(!1), [x, S] = e.useState(!1), [C, w] = e.useState(""), [D, O] = e.useState(""), [k, A] = e.useState("blue"), [ee, I] = e.useState(""), [ne, L] = e.useState(r ?? null), re = e.useRef(r ?? null), [ie, ae] = e.useState(null), z = e.useRef(null), [oe, se] = e.useState(!1), [ce, le] = e.useState(!1), [de, fe] = e.useState(null), [pe, me] = e.useState(null), he = e.useRef(!1), [V, ge] = d({
		board: null,
		lists: null,
		currentUsername: void 0,
		currentUserGroups: []
	}), [_e, ve] = d(() => Dm(i, c));
	s(() => {
		ve(Dm(i, c));
	}, [i, c]);
	let H = (e) => {
		let t = {
			..._e,
			[e]: !_e[e]
		};
		ve(t), Om(i, c, t);
	}, ye = l(() => V.lists ? Sm(V.lists, _e, V.currentUsername, V.currentUserGroups) : null, [
		V.lists,
		V.currentUsername,
		V.currentUserGroups,
		_e
	]), be = Cm(ye), xe = Cm(V.lists), Se = vm(_e) ? o(jm.filteredPackageCount, {
		visible: be,
		total: xe
	}) : o(jm.packageCount, { total: xe });
	s(() => {
		r && (re.current = r, L(r));
	}, [r]), s(() => {
		if (!re.current || _ || !V.lists?.length) return;
		let e = re.current;
		V.lists.some((t) => t.cards.some((t) => t.id === e)) && (L(e), re.current = null);
	}, [_, V.lists]), s(() => {
		z.current = ie;
	}, [ie]);
	let Ce = (e) => {
		ge((t) => ({
			...t,
			lists: e
		}));
	}, we = (e) => {
		if (!e.destination) return;
		let t = e.draggableId, n = e.destination.droppableId, r = e.source.droppableId, i = V.lists?.find((e) => e.id === r), a = V.lists?.find((e) => e.id === n), s = i?.cards.find((e) => e.id === t);
		if (r === n && e.source.index === e.destination.index) return;
		let c = Am(a?.cards.map((e) => e.id) ?? [], ye?.find((e) => e.id === n)?.cards.map((e) => e.id) ?? [], e.destination.index, t), l = i?.cards.findIndex((e) => e.id === t) ?? -1;
		if (r !== n && i && a && s) {
			let e = Mf(i, n, o);
			if (!e.allowed) {
				Pe(e.message || o(jf));
				return;
			}
			let t = Pf(a, {
				contentPaths: s.contentPaths,
				contentTypes: s.contentTypes
			}, V.currentUserGroups, o);
			if (t.blocked) {
				Pe(t.message || o(hf));
				return;
			}
		}
		if (r !== n && a && s && lf(a.actionType)) {
			let e = ff(a.actionType, o);
			if (e && V.lists) {
				let i = Mm(V.lists, t, r, n, c);
				i && Ce(i), ae({
					cardId: t,
					sourceListId: r,
					sourceIndex: l,
					targetListId: n,
					targetIndex: c,
					cardName: s.name,
					stepName: a.name,
					actionLabel: e,
					isRemoveAction: df(a.actionType)
				});
				return;
			}
		}
		Le(t, r, n, c);
	}, ke = () => {
		let e = ie;
		if (e && V.lists) {
			let t = Mm(V.lists, e.cardId, e.targetListId, e.sourceListId, e.sourceIndex);
			t && Ce(t);
		}
		ae(null);
	}, Ae = () => {
		if (!ie) return;
		let { cardId: e, sourceListId: t, targetListId: n, targetIndex: r } = ie;
		ae(null), Le(e, t, n, r, { skipOptimistic: !0 });
	}, je = () => {
		let e = C.trim() || o(jm.defaultPackageTitle);
		ee ? Ie(ee, e, D.trim(), k) : f({
			code: "1001",
			message: o(jm.noStepSelected)
		});
	}, Me = (e) => {
		I(e), w(""), O(""), S(!0);
	}, Ne = () => {
		S(!1);
	}, Pe = a((e) => {
		op(e);
	}, []), W = (e) => {
		let t = Bf(e, o);
		t && Pe(t);
	}, Ie = (e, t, n, r) => {
		i ? (b(!0), Lf(i, e, t, n, r).subscribe({
			next: (e) => {
				b(!1), f(void 0), S(!1), w(""), O(""), W(e), jp(), Re();
			},
			error(e) {
				b(!1), f({
					code: e.code,
					message: ip(e, o)
				});
			}
		})) : f({
			code: "1001",
			message: o(jm.siteNotAvailable)
		});
	}, Le = (e, t, n, r, a) => {
		if (!a?.skipOptimistic && V.lists) {
			let i = Mm(V.lists, e, t, n, r);
			i && Ce(i);
		}
		se(!0), he.current = !0, Rf(i, e, n, r).subscribe({
			next: (e) => {
				se(!1), he.current = !1, W(e), Re();
			},
			error(e) {
				se(!1), he.current = !1;
				let t = ip(e, o);
				Pe(t), f({
					code: e.code,
					message: t
				}), Re();
			}
		});
	}, Re = (e) => {
		i ? If(i, c).subscribe({
			next: (t) => {
				let n = Ff(t.response.result), r = n.lists, i = z.current;
				if (i) {
					let e = Mm(r, i.cardId, i.sourceListId, i.targetListId, i.targetIndex);
					e && (r = e);
				}
				f(void 0), ge({
					board: n.board,
					lists: r,
					currentUsername: n.currentUsername,
					currentUserGroups: n.currentUserGroups ?? []
				}), v(!1), e?.onSettled?.();
			},
			error(t) {
				console.error(t), v(!1), f(t.response?.response ?? {
					code: "?",
					message: o(Z.unknownError)
				}), e?.onSettled?.();
			}
		}) : e?.onSettled?.();
	}, ze = () => {
		le(!0), Re({ onSettled: () => le(!1) });
	};
	s(() => {
		if (!i) return;
		v(!0), Re();
		let e = setInterval(() => {
			!z.current && !he.current && Re();
		}, 5e3);
		return () => clearInterval(e);
	}, [i, c]);
	let Be = e.useCallback(() => {
		Re();
	}, [i, c]);
	return /* @__PURE__ */ q(T, {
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
			V.board && /* @__PURE__ */ q(Ee, {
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
					/* @__PURE__ */ K(j, {
						label: o(jm.myPackages),
						icon: _e.mine ? /* @__PURE__ */ K(p, {}) : void 0,
						onClick: () => H("mine"),
						color: _e.mine ? "primary" : "default",
						variant: _e.mine ? "filled" : "outlined"
					}),
					/* @__PURE__ */ K(j, {
						label: o(jm.myResponsibility),
						icon: _e.myResponsibility ? /* @__PURE__ */ K(p, {}) : void 0,
						onClick: () => H("myResponsibility"),
						color: _e.myResponsibility ? "primary" : "default",
						variant: _e.myResponsibility ? "filled" : "outlined"
					}),
					/* @__PURE__ */ K(T, { sx: { flexGrow: 1 } }),
					/* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						sx: {
							flexShrink: 0,
							display: {
								xs: "none",
								sm: "block"
							}
						},
						children: Se
					}),
					/* @__PURE__ */ K(De, {
						title: o(jm.refreshBoard),
						children: /* @__PURE__ */ K(R, {
							onClick: ze,
							"aria-label": o(jm.refreshBoard),
							disabled: ce,
							sx: { flexShrink: 0 },
							children: ce ? /* @__PURE__ */ K(M, { size: 24 }) : /* @__PURE__ */ K(h, {})
						})
					})
				]
			}),
			/* @__PURE__ */ K(el, {
				onDragStart: (e) => {
					fe(e.draggableId), me(e.source.droppableId);
				},
				onDragEnd: (e) => {
					fe(null), me(null), we(e);
				},
				children: /* @__PURE__ */ q(T, {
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
						u && /* @__PURE__ */ K(Fe, { error: u }),
						_ && !V.lists && !u && /* @__PURE__ */ K(T, {
							sx: {
								display: "flex",
								flex: 1,
								alignItems: "center",
								justifyContent: "center",
								minHeight: 200
							},
							children: /* @__PURE__ */ K(M, { size: 32 })
						}),
						/* @__PURE__ */ K(T, {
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
							children: ye && ye.map((e) => {
								let t = de ? V.lists?.flatMap((e) => e.cards).find((e) => e.id === de) : void 0, n = pe ? V.lists?.find((e) => e.id === pe) : void 0, r = t ? Nf(n, e, {
									contentPaths: t.contentPaths,
									contentTypes: t.contentTypes
								}, V.currentUserGroups, o) : { allowed: !0 }, i = !r.allowed, a = r.message || o(jf);
								return /* @__PURE__ */ q(ue, {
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
										borderLeft: `4px solid ${em(e.color)}`,
										bgcolor: i ? t.palette.action.disabledBackground : t.palette.mode === "dark" ? "rgba(18, 18, 18, 0.94)" : "rgba(255, 255, 255, 0.92)",
										opacity: i ? .55 : 1,
										boxShadow: t.shadows[1]
									}),
									children: [
										/* @__PURE__ */ q(B, {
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
												/* @__PURE__ */ K(U, {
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
												bm(e, V.currentUserGroups) && /* @__PURE__ */ K(De, {
													arrow: !0,
													placement: "top",
													enterDelay: 200,
													title: o(jm.roleSatisfiesStepRule),
													children: /* @__PURE__ */ K(m, {
														"aria-label": o(jm.responsibleForStep, { stepName: e.name }),
														sx: (e) => ({
															flexShrink: 0,
															fontSize: 17,
															color: e.palette.text.secondary
														})
													})
												}),
												lf(e.actionType) && /* @__PURE__ */ K(De, {
													arrow: !0,
													placement: "top",
													enterDelay: 200,
													title: /* @__PURE__ */ q(B, {
														component: "span",
														spacing: .25,
														sx: { py: .25 },
														children: [/* @__PURE__ */ K(U, {
															component: "span",
															variant: "caption",
															sx: {
																fontWeight: 600,
																display: "block"
															},
															children: o(jm.automaticActions)
														}), pf(e.actionType, o).map((e) => /* @__PURE__ */ q(U, {
															component: "span",
															variant: "caption",
															sx: { display: "block" },
															children: ["• ", e]
														}, e))]
													}),
													children: /* @__PURE__ */ K(R, {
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
														children: /* @__PURE__ */ K(g, { sx: { fontSize: 17 } })
													})
												})
											]
										}),
										i && /* @__PURE__ */ K(U, {
											variant: "caption",
											color: "text.secondary",
											sx: {
												mb: .75,
												px: .25,
												lineHeight: 1.3
											},
											children: a
										}),
										/* @__PURE__ */ K(ru, {
											droppableId: e.id,
											isDropDisabled: i,
											children: (t) => /* @__PURE__ */ q(T, {
												sx: (e) => ({
													flex: 1,
													minHeight: 0,
													display: "flex",
													flexDirection: "column",
													[`.${Oe.root}:not(:last-child)`]: { mb: 1 },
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
												children: [e.cards && e.cards.map((e, t) => /* @__PURE__ */ K(Yl, {
													draggableId: e.id,
													index: t,
													children: (t) => /* @__PURE__ */ q("div", {
														ref: t.innerRef,
														...t.draggableProps,
														...t.dragHandleProps,
														children: [/* @__PURE__ */ K(T, {
															sx: { py: .25 },
															children: /* @__PURE__ */ K(gm, {
																card: e,
																detailsOpen: ne === e.id,
																onDetailsOpen: () => L(e.id),
																onDetailsClose: () => L(null),
																onPackageChanged: Be
															})
														}), t.placeholder]
													})
												}, e.id)), /* @__PURE__ */ K(T, {
													sx: {
														minHeight: 12,
														flexShrink: 0
													},
													"aria-hidden": !0
												})]
											})
										}),
										e.allowAddPackage && /* @__PURE__ */ K(E, {
											size: "small",
											variant: "text",
											"aria-label": o(jm.addPackageAriaLabel),
											onClick: () => Me(e.id),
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
			/* @__PURE__ */ q(N, {
				open: x,
				onClose: Ne,
				fullWidth: !0,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ K(te, { children: o(jm.newPackage) }),
					/* @__PURE__ */ K(F, { children: /* @__PURE__ */ q(B, {
						spacing: 2,
						sx: { mt: 1 },
						children: [/* @__PURE__ */ K(Te, {
							value: C,
							onChange: (e) => w(e.target.value),
							label: o(Z.title),
							placeholder: o(jm.newPackage),
							variant: "outlined",
							fullWidth: !0,
							autoFocus: !0
						}), /* @__PURE__ */ K(Te, {
							value: D,
							onChange: (e) => O(e.target.value),
							label: o(Z.description),
							variant: "outlined",
							fullWidth: !0,
							multiline: !0,
							minRows: 2
						})]
					}) }),
					/* @__PURE__ */ q(P, { children: [/* @__PURE__ */ K(E, {
						onClick: Ne,
						disabled: y,
						children: o(Z.cancel)
					}), /* @__PURE__ */ K(E, {
						onClick: je,
						disabled: y,
						children: o(y ? jm.creating : jm.create)
					})] })
				]
			}),
			/* @__PURE__ */ q(N, {
				open: !!ie,
				onClose: ke,
				fullWidth: !0,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ K(te, { children: o(jm.confirmStepActionTitle) }),
					/* @__PURE__ */ q(F, { children: [/* @__PURE__ */ K(U, {
						variant: "body1",
						sx: { mt: .5 },
						children: o(ie?.isRemoveAction ? jm.confirmRemoveStepAction : jm.confirmStepAction, {
							packageName: ie?.cardName,
							stepName: ie?.stepName,
							actionLabel: ie?.actionLabel,
							strong: (e) => /* @__PURE__ */ K("strong", { children: e })
						})
					}), /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						sx: { mt: 1.5 },
						children: o(jm.continueQuestion)
					})] }),
					/* @__PURE__ */ q(P, { children: [/* @__PURE__ */ K(E, {
						onClick: ke,
						disabled: oe,
						children: o(Z.cancel)
					}), /* @__PURE__ */ K(E, {
						onClick: Ae,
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
	let t = Me(), n = iu(), { formatMessage: r } = G(), i = r(Z.workflow), o = Fm(e), [c, l] = d([]), [u, f] = d(!1), [p, m] = d(!1), h = a(() => {
		n ? (f(!0), pp(n).subscribe({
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
		Op(t, e.name, { workflowId: e.id });
	}, _ = c.length === 1 ? c[0] : null, v = c.length > 1, y = _ ? _.name : i;
	return /* @__PURE__ */ q(Xe, { children: [/* @__PURE__ */ K(Ct, {
		icon: { id: o },
		title: y,
		disabled: u,
		onClick: () => {
			u || (_ ? g(_) : v ? m((e) => !e) : Op(t, i, { workflowId: "" }));
		},
		onSecondaryActionClick: v ? () => {
			v && m((e) => !e);
		} : void 0,
		secondaryActionIcon: v ? /* @__PURE__ */ K(ct, { sx: {
			transform: p ? "rotate(90deg)" : "rotate(0deg)",
			transition: "transform 0.2s"
		} }) : /* @__PURE__ */ K(bt, {})
	}), v && /* @__PURE__ */ K(xt, {
		in: p,
		timeout: "auto",
		unmountOnExit: !0,
		children: /* @__PURE__ */ K(We, {
			disablePadding: !0,
			dense: !0,
			children: c.map((e) => /* @__PURE__ */ K(St, {
				sx: {
					pl: 5,
					py: .75
				},
				onClick: () => g(e),
				children: /* @__PURE__ */ K(Ke, {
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
	return Sp(e) || ((Rm()?.getState?.())?.sites?.active?.trim() ?? "");
}
// crafterwf-widget-bundle/utils/studioPreview.ts
function Bm() {
	return Ne((e) => e.preview?.guest?.path);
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
		c(a(e, [wp(t, n)], "icePanel"))
	]);
}
// crafterwf-widget-bundle/components/contentComments/ContentCommentsPanel.tsx
var Wm = W({
	loadError: {
		id: "de.xima.craftercms.plugin.crafterwf.contentCommentsPanel.loadError",
		defaultMessage: "Unable to load comments."
	},
	noContentInPreview: {
		id: "de.xima.craftercms.plugin.crafterwf.contentCommentsPanel.noContentInPreview",
		defaultMessage: "Open a content item in preview to see comments."
	},
	pageComments: {
		id: "de.xima.craftercms.plugin.crafterwf.contentCommentsPanel.pageComments",
		defaultMessage: "Page comments"
	},
	workflowCards: {
		id: "de.xima.craftercms.plugin.crafterwf.contentCommentsPanel.workflowCards",
		defaultMessage: "Workflow cards"
	}
});
function Gm(e) {
	if (e) return em(e) || e;
}
var Km = () => {
	let e = iu(), t = Bm(), { formatMessage: n } = G(), [r, i] = d([]), [o, c] = d([]), [l, u] = d(!1), [f, p] = d(null), [m, h] = d(!1), [g, b] = d(!1), x = a(() => {
		!e || !t ? (i([]), c([])) : (u(!0), p(null), Jf(e, t, !0, g).subscribe({
			next(n) {
				let r = n.response?.result;
				i(r?.contentComments ?? []);
				let a = r?.packages ?? [];
				c(a), a.length === 1 && h(a[0].workflowPackageId), u(!1), am(e, t), rm();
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
		e && t && Yf(e, qf.CONTENT, t, !0, g).subscribe({
			next(e) {
				i(e.response?.result?.comments ?? []);
			},
			error(e) {
				console.error(e);
			}
		});
	}, C = (t) => {
		Xf(e, t, !0, g).subscribe({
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
		t && $f(e, t, n, r).subscribe({
			next() {
				S(), rm();
			},
			error(e) {
				console.error(e);
			}
		});
	}, E = (t, n, r) => {
		Qf(e, t, n, r).subscribe({
			next() {
				C(t), rm();
			},
			error(e) {
				console.error(e);
			}
		});
	}, D = (t, n) => {
		ep(e, t, n).subscribe({
			next() {
				S(), o.forEach((e) => C(e.workflowPackageId)), rm();
			},
			error(e) {
				console.error(e);
			}
		});
	}, O = (t, n) => {
		tp(e, t, n).subscribe({
			next() {
				S(), o.forEach((e) => C(e.workflowPackageId)), rm();
			},
			error(e) {
				console.error(e);
			}
		});
	}, k = (e) => {
		b(e);
	}, A = o.length > 0;
	return /* @__PURE__ */ K(B, {
		spacing: 1.5,
		sx: {
			p: 2,
			minWidth: 0
		},
		children: t ? l ? /* @__PURE__ */ K(T, {
			sx: {
				display: "flex",
				justifyContent: "center",
				pt: 2,
				pb: 4
			},
			children: /* @__PURE__ */ K(M, { size: 28 })
		}) : f ? /* @__PURE__ */ K(U, {
			variant: "body2",
			color: "error",
			children: f
		}) : /* @__PURE__ */ q(Xe, { children: [/* @__PURE__ */ q(B, {
			spacing: .75,
			children: [/* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				sx: {
					fontWeight: 600,
					letterSpacing: .06,
					textTransform: "uppercase"
				},
				children: n(Wm.pageComments)
			}), /* @__PURE__ */ K(xd, {
				compact: !0,
				comments: r,
				onAddComment: w,
				onResolveComment: D,
				onArchiveComment: O,
				showArchived: g,
				onShowArchivedChange: k
			})]
		}), A && /* @__PURE__ */ q(Xe, { children: [
			/* @__PURE__ */ K(I, { flexItem: !0 }),
			/* @__PURE__ */ K(U, {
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
				return /* @__PURE__ */ q(_, {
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
					children: [/* @__PURE__ */ K(y, {
						expandIcon: /* @__PURE__ */ K(ct, {}),
						sx: {
							minHeight: 48,
							px: 1.25,
							"& .MuiAccordionSummary-content": { my: .75 }
						},
						children: /* @__PURE__ */ q(B, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							sx: {
								minWidth: 0,
								pr: .5
							},
							children: [
								r && /* @__PURE__ */ K(T, { sx: {
									width: 8,
									height: 8,
									borderRadius: "50%",
									bgcolor: r,
									flexShrink: 0
								} }),
								/* @__PURE__ */ q(B, {
									spacing: .15,
									sx: {
										minWidth: 0,
										flex: 1
									},
									children: [/* @__PURE__ */ K(U, {
										variant: "body2",
										fontWeight: 600,
										noWrap: !0,
										children: e.title
									}), e.workflowStepName && /* @__PURE__ */ K(U, {
										variant: "caption",
										color: "text.secondary",
										noWrap: !0,
										children: e.workflowStepName
									})]
								}),
								/* @__PURE__ */ K(j, {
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
					}), /* @__PURE__ */ K(v, {
						sx: {
							pt: 0,
							px: 1.25,
							pb: 1.25
						},
						children: /* @__PURE__ */ K(xd, {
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
		] })] }) : /* @__PURE__ */ K(U, {
			variant: "body2",
			color: "text.secondary",
			children: n(Wm.noContentInPreview)
		})
	});
};
// crafterwf-widget-bundle/i18n/useWidgetTitle.ts
function qm(e, t) {
	let { formatMessage: n } = G();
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
	return !s && !(e > 0) ? /* @__PURE__ */ K(Xe, { children: a }) : s ? /* @__PURE__ */ K(w, {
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
	}) : /* @__PURE__ */ K(w, {
		variant: "dot",
		color: n,
		overlap: "circular",
		sx: Xm(i),
		...o,
		children: a
	});
}
// crafterwf-widget-bundle/components/contentComments/ContentCommentsToolbarButton.tsx
var Qm = "de.xima.craftercms.plugin.crafterwf.contentCommentsPanel", $m = W({
	title: {
		id: "de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton.title",
		defaultMessage: "Comments"
	},
	noPageInPreview: {
		id: "de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton.noPageInPreview",
		defaultMessage: "Open a page in preview to see comments"
	}
});
function eh(e) {
	let t = Me(), n = iu(), r = Bm(), { formatMessage: i } = G(), o = qm(e.title, $m.title), [c, l] = d(0), [u, f] = d(0), [p, m] = d(), [h, g] = d();
	s(() => {
		let e = ot().subscribe({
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
		!n || !r ? (l(0), f(0)) : Jf(n, r, !0, !1).subscribe({
			next(e) {
				let t = e.response?.result, i = lm(um(t?.contentComments ?? [], t?.packages ?? []), p, h, n, r);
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
		return window.addEventListener(nm, t), () => {
			window.clearInterval(e), window.removeEventListener(nm, t);
		};
	}, [_]);
	let v = () => {
		n && r && (am(n, r), l(0), f(0)), t(Um(o, Qm, n ?? void 0)), _();
	};
	return /* @__PURE__ */ K(De, {
		title: r ? o : i($m.noPageInPreview),
		children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
			"aria-label": o,
			size: "large",
			disabled: !r,
			...e,
			onClick: v,
			children: /* @__PURE__ */ K(Zm, {
				count: c,
				overdueCount: u,
				color: u > 0 ? "error" : "primary",
				children: /* @__PURE__ */ K(wt, {})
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
	return Zd(`${Sd}/notification/list.json?siteId=${encodeURIComponent(e)}&unreadOnly=${t ? "true" : "false"}&includeResolved=${n ? "true" : "false"}&includeArchived=${r ? "true" : "false"}&markDisplayedAsRead=${i ? "true" : "false"}`);
}
function ih(e) {
	return Zd(`${Sd}/notification/unread-count.json?siteId=${encodeURIComponent(e)}`);
}
function ah(e, t, n) {
	return Qd(`${Sd}/notification/resolve.json?siteId=${encodeURIComponent(e)}&notificationId=${encodeURIComponent(t)}&resolved=${n ? "true" : "false"}`);
}
function oh(e, t, n) {
	return Qd(`${Sd}/notification/archive.json?siteId=${encodeURIComponent(e)}&notificationId=${encodeURIComponent(t)}&archived=${n ? "true" : "false"}`);
}
function sh(e) {
	return Zd(`${Sd}/notification/preferences/get.json?siteId=${encodeURIComponent(e)}`);
}
function ch(e, t) {
	return Qd(`${Sd}/notification/preferences/save.json?siteId=${encodeURIComponent(e)}&deliveryMode=${encodeURIComponent(t.deliveryMode)}&summaryTime=${encodeURIComponent(t.summaryTime ?? "")}&emailEnabled=${t.emailEnabled ? "true" : "false"}`);
}
// crafterwf-widget-bundle/utils/notificationNavigation.ts
var lh = W({
	targetContent: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationNavigation.targetContent",
		defaultMessage: "Content"
	},
	targetWorkflowPackage: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationNavigation.targetWorkflowPackage",
		defaultMessage: "Workflow Package"
	},
	open: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationNavigation.open",
		defaultMessage: "Open"
	}
}), uh = {
	CONTENT: qf.CONTENT,
	WORKFLOW_PACKAGE: qf.WORKFLOW_PACKAGE
};
function dh(e, t) {
	switch (e) {
		case uh.CONTENT: return t(lh.targetContent);
		case uh.WORKFLOW_PACKAGE: return t(lh.targetWorkflowPackage);
		default: return e || null;
	}
}
function fh(e, t) {
	return e.targetTitle ? e.targetTitle : e.targetId ? e.targetId : t(lh.open);
}
function ph(e) {
	return !!(e.targetType && e.targetId);
}
function mh(e, t, n, r, i, a) {
	let { targetType: o, targetId: s, targetWorkflowId: c } = n;
	if (o && s && t) switch (o) {
		case uh.CONTENT:
			a ? a(s, n.targetTitle || s) : i(s, n.targetTitle || s);
			break;
		case uh.WORKFLOW_PACKAGE: c ? kp(e, c, s) : Uf(t, s).subscribe({
			next(t) {
				let n = t?.workflowPackage?.workflowId;
				n && kp(e, n, s);
			},
			error(e) {
				op(ip(e, r));
			}
		});
	}
}
// crafterwf-widget-bundle/components/notifications/NotificationsPanel.tsx
var hh = W({
	loadSettingsError: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.loadSettingsError",
		defaultMessage: "Unable to load email settings."
	},
	loadNotificationsError: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.loadNotificationsError",
		defaultMessage: "Unable to load notifications."
	},
	saveSettingsError: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.saveSettingsError",
		defaultMessage: "Unable to save email settings."
	},
	emailDelivery: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.emailDelivery",
		defaultMessage: "Email delivery"
	},
	emailDeliveryDescription: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.emailDeliveryDescription",
		defaultMessage: "Uses the same Crafter Studio SMTP settings as publish/review emails. Custom HTML messages for mentions."
	},
	sendEmail: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.sendEmail",
		defaultMessage: "Send email for workflow notifications"
	},
	delivery: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.delivery",
		defaultMessage: "Delivery"
	},
	deliveryImmediate: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.deliveryImmediate",
		defaultMessage: "Immediate"
	},
	deliveryDailySummary: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.deliveryDailySummary",
		defaultMessage: "Daily summary (coming soon)"
	},
	summaryTime: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.summaryTime",
		defaultMessage: "Summary time"
	},
	summaryTimeHelper: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.summaryTimeHelper",
		defaultMessage: "Daily digest is not sent yet; immediate email is used until digest is implemented."
	},
	saving: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.saving",
		defaultMessage: "Saving…"
	},
	saveEmailSettings: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.saveEmailSettings",
		defaultMessage: "Save email settings"
	},
	noNotifications: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.noNotifications",
		defaultMessage: "No notifications."
	},
	openInInspectMode: {
		id: "de.xima.craftercms.plugin.crafterwf.notificationsPanel.openInInspectMode",
		defaultMessage: "Open in inspect mode"
	}
});
function gh(e, t) {
	if (!e) return "";
	let n = new Date(e);
	return Number.isNaN(n.getTime()) ? e : n.toLocaleString(t);
}
var _h = () => {
	let e = iu(), t = Me(), { previewPath: n, inspectPath: r } = zu(), { formatMessage: i, locale: o } = G(), [c, l] = d([]), [u, f] = d(!1), [p, m] = d(null), [h, g] = d(!1), [_, v] = d(null), [y, b] = d(!1), [x, S] = d(!1), [C, w] = d(null), D = a(() => {
		e ? (b(!0), w(null), sh(e).subscribe({
			next(e) {
				v(e.response?.result ?? null), b(!1);
			},
			error(e) {
				console.error(e), v(null), b(!1), w(i(hh.loadSettingsError));
			}
		})) : v(null);
	}, [i, e]), O = a(() => {
		e ? (f(!0), m(null), rh(e, !1, !0, h, !0).subscribe({
			next(e) {
				l(e.response?.result?.notifications ?? []), f(!1), nh();
			},
			error(e) {
				console.error(e), m(i(hh.loadNotificationsError)), l([]), f(!1);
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
				console.error(e), S(!1), w(i(hh.saveSettingsError));
			}
		}));
	}, A = (a) => {
		ph(a) && mh(t, e, a, i, n, r);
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
	return /* @__PURE__ */ q(B, {
		spacing: 1.5,
		sx: {
			p: 2,
			minWidth: 0
		},
		children: [
			/* @__PURE__ */ q(T, {
				sx: {
					p: 1.25,
					borderRadius: 1,
					bgcolor: "background.paper",
					border: "1px solid",
					borderColor: "divider"
				},
				children: [
					/* @__PURE__ */ K(U, {
						variant: "body2",
						fontWeight: 600,
						sx: { mb: .75 },
						children: i(hh.emailDelivery)
					}),
					/* @__PURE__ */ K(U, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							display: "block",
							mb: 1
						},
						children: i(hh.emailDeliveryDescription)
					}),
					y && !_ ? /* @__PURE__ */ K(M, { size: 20 }) : _ ? /* @__PURE__ */ q(B, {
						spacing: 1,
						children: [
							/* @__PURE__ */ K(L, {
								control: /* @__PURE__ */ K(V, {
									size: "small",
									checked: _.emailEnabled,
									onChange: (e, t) => v((e) => e && {
										...e,
										emailEnabled: t
									})
								}),
								label: i(hh.sendEmail)
							}),
							/* @__PURE__ */ q(Te, {
								select: !0,
								size: "small",
								fullWidth: !0,
								label: i(hh.delivery),
								value: _.deliveryMode,
								disabled: !_.emailEnabled,
								onChange: (e) => v((t) => t && {
									...t,
									deliveryMode: e.target.value
								}),
								children: [/* @__PURE__ */ K(le, {
									value: "immediate",
									children: i(hh.deliveryImmediate)
								}), /* @__PURE__ */ K(le, {
									value: "daily_summary",
									children: i(hh.deliveryDailySummary)
								})]
							}),
							_.deliveryMode === "daily_summary" && /* @__PURE__ */ K(Te, {
								size: "small",
								fullWidth: !0,
								label: i(hh.summaryTime),
								placeholder: "09:00",
								value: _.summaryTime ?? "",
								disabled: !_.emailEnabled,
								onChange: (e) => v((t) => t && {
									...t,
									summaryTime: e.target.value
								}),
								helperText: i(hh.summaryTimeHelper)
							}),
							/* @__PURE__ */ K(E, {
								size: "small",
								variant: "outlined",
								disabled: x,
								onClick: k,
								sx: { alignSelf: "flex-start" },
								children: i(x ? hh.saving : hh.saveEmailSettings)
							})
						]
					}) : null,
					C && /* @__PURE__ */ K(U, {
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
			F ? /* @__PURE__ */ K(T, {
				sx: {
					display: "flex",
					justifyContent: "center",
					pt: 2.5,
					pb: 4
				},
				children: /* @__PURE__ */ K(M, { size: 28 })
			}) : p ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "error",
				children: p
			}) : c.length === 0 ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: { py: 1 },
				children: i(hh.noNotifications)
			}) : /* @__PURE__ */ K(B, {
				spacing: .75,
				children: c.map((e) => {
					let t = dh(e.targetType, i), n = fh(e, i), r = ph(e);
					return /* @__PURE__ */ q(T, {
						sx: {
							p: 1.25,
							borderRadius: 1,
							bgcolor: e.archived ? "action.disabledBackground" : "action.hover",
							opacity: e.archived ? .85 : 1,
							minWidth: 0
						},
						children: [
							/* @__PURE__ */ q(B, {
								direction: "row",
								spacing: .75,
								alignItems: "center",
								flexWrap: "wrap",
								sx: { mb: .35 },
								children: [
									/* @__PURE__ */ K(U, {
										variant: "body2",
										fontWeight: 500,
										sx: {
											flex: 1,
											minWidth: 0
										},
										children: e.title
									}),
									e.resolved && /* @__PURE__ */ K(j, {
										label: i(Z.resolved),
										size: "small",
										color: "success",
										variant: "outlined",
										sx: {
											height: 20,
											fontSize: "0.65rem"
										}
									}),
									e.archived && /* @__PURE__ */ K(j, {
										label: i(Z.archived),
										size: "small",
										variant: "outlined",
										sx: {
											height: 20,
											fontSize: "0.65rem"
										}
									})
								]
							}),
							e.message && /* @__PURE__ */ K(U, {
								variant: "body2",
								color: "text.secondary",
								sx: {
									whiteSpace: "pre-wrap",
									wordBreak: "break-word",
									mb: .5
								},
								children: e.message
							}),
							t && e.targetId && /* @__PURE__ */ q(U, {
								variant: "caption",
								component: "div",
								sx: {
									display: "block",
									mb: .5,
									wordBreak: "break-word"
								},
								children: [/* @__PURE__ */ q(T, {
									component: "span",
									color: "text.secondary",
									children: [
										t,
										":",
										" "
									]
								}), r ? /* @__PURE__ */ K(T, {
									component: "button",
									type: "button",
									title: e.targetType === "content" ? i(hh.openInInspectMode) : void 0,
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
								}) : /* @__PURE__ */ K(T, {
									component: "span",
									color: "text.secondary",
									children: n
								})]
							}),
							/* @__PURE__ */ K(U, {
								variant: "caption",
								color: "text.secondary",
								children: gh(e.createdOn, o)
							}),
							!e.archived && /* @__PURE__ */ q(B, {
								direction: "row",
								spacing: 1,
								sx: {
									mt: .75,
									flexWrap: "wrap"
								},
								children: [/* @__PURE__ */ K(E, {
									size: "small",
									sx: {
										px: 0,
										minWidth: 0
									},
									onClick: () => N(e.id, !e.resolved),
									children: e.resolved ? i(Z.reopen) : i(Z.resolve)
								}), /* @__PURE__ */ K(E, {
									size: "small",
									sx: {
										px: 0,
										minWidth: 0
									},
									onClick: () => P(e.id, !0),
									children: i(Z.archive)
								})]
							}),
							e.archived && /* @__PURE__ */ K(E, {
								size: "small",
								sx: {
									mt: .75,
									px: 0,
									minWidth: 0
								},
								onClick: () => P(e.id, !1),
								children: i(Z.restore)
							})
						]
					}, e.id);
				})
			}),
			!F && !p && /* @__PURE__ */ K(E, {
				size: "small",
				sx: {
					alignSelf: "flex-start",
					px: 0,
					minWidth: 0
				},
				onClick: () => g((e) => !e),
				children: i(h ? Z.hideArchived : Z.showArchived)
			})
		]
	});
}, vh = "de.xima.craftercms.plugin.crafterwf.notificationsPanel", yh = W({ title: {
	id: "de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton.title",
	defaultMessage: "Notifications"
} });
function bh(e) {
	let t = Me(), n = iu(), r = qm(e.title, yh.title), [i, o] = d(0), c = a(() => {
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
		t(Um(r, vh, n ?? void 0)), c();
	};
	return /* @__PURE__ */ K(De, {
		title: r,
		children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
			"aria-label": r,
			size: "large",
			...e,
			onClick: l,
			children: /* @__PURE__ */ K(Zm, {
				count: i,
				overdueCount: 0,
				color: "error",
				children: /* @__PURE__ */ K(Tt, {})
			})
		}) })
	});
}
// crafterwf-widget-bundle/components/activeWorkflows/ActiveWorkflowsToolbarButton.tsx
var xh = W({
	title: {
		id: "de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.title",
		defaultMessage: "Page packages"
	},
	startWorkflowFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startWorkflowFailed",
		defaultMessage: "Unable to start workflow. Check Project Tools → Workflows and try again."
	},
	noWorkflowsConfigured: {
		id: "de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.noWorkflowsConfigured",
		defaultMessage: "No workflows are configured for this site. Create one in Project Tools → Crafter Workflow."
	},
	noPreviewPage: {
		id: "de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.noPreviewPage",
		defaultMessage: "Open a page in preview to see active workflows"
	},
	tooltipWithPackages: {
		id: "de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.tooltipWithPackages",
		defaultMessage: "{title} — {count, plural, =0 {start a workflow for this page} one {# active package on this page} other {# active packages on this page}}"
	},
	packageCount: {
		id: "de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.packageCount",
		defaultMessage: "{count, plural, one {# package} other {# packages}}"
	},
	startDialogTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogTitle",
		defaultMessage: "Start a workflow"
	},
	startDialogText: {
		id: "de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogText",
		defaultMessage: "Choose a workflow for this page. A new package will be created on the first step with this content attached."
	}
});
function Sh(e) {
	let t = Me(), n = iu(), r = Bm(), { formatMessage: i } = G(), o = qm(e.title, xh.title), c = i(Z.workflow), [u, f] = d([]), [p, m] = d(!1), [h, g] = d(!1), [_, v] = d(null), [y, b] = d(!1), [x, S] = d([]), C = l(() => Mp(u, c), [u, c]), w = u.length, T = l(() => u.filter((e) => {
		let t = zd(e.dueOn);
		return !!(t && t.getTime() < Date.now());
	}).length, [u]), D = a(() => {
		!n || !r ? f([]) : (m(!0), Jf(n, r, !0, !1).subscribe({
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
		return window.addEventListener(Ap, t), () => {
			window.clearInterval(e), window.removeEventListener(Ap, t);
		};
	}, [D]);
	let O = () => new Promise((e, t) => {
		n ? pp(n).subscribe({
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
				await Fp(t, n, r, e);
			} catch (e) {
				console.error(e), op(wd(e) ? ip(e, i) : i(xh.startWorkflowFailed));
			} finally {
				g(!1);
			}
		}
	}, A = async () => {
		if (r) try {
			let e = x.length ? x : await O();
			if (!e.length) {
				op(i(xh.noWorkflowsConfigured));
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
		v(null), Pp(t, e);
	}, ee = (e) => {
		r && (w === 0 ? A() : C.length === 1 ? Pp(t, C[0]) : v(e.currentTarget));
	}, I = r ? i(xh.tooltipWithPackages, {
		title: o,
		count: w
	}) : i(xh.noPreviewPage);
	return /* @__PURE__ */ q(Xe, { children: [
		/* @__PURE__ */ K(De, {
			title: I,
			children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
				"aria-label": o,
				onClick: ee,
				size: "large",
				disabled: !r || p || h,
				...e,
				children: /* @__PURE__ */ K(Zm, {
					count: w,
					overdueCount: T,
					color: T > 0 ? "error" : "secondary",
					sx: T === 0 ? { "& .MuiBadge-badge": { backgroundColor: "#9c27b0" } } : void 0,
					children: h ? /* @__PURE__ */ K(M, {
						size: 22,
						color: "inherit"
					}) : /* @__PURE__ */ K(Ze, {})
				})
			}) })
		}),
		/* @__PURE__ */ K(ce, {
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
			children: C.map((e) => /* @__PURE__ */ K(le, {
				onClick: () => j(e),
				children: /* @__PURE__ */ K(se, {
					primary: e.workflowName,
					secondary: i(xh.packageCount, { count: e.packages.length })
				})
			}, e.workflowId))
		}),
		/* @__PURE__ */ q(N, {
			open: y,
			onClose: () => b(!1),
			fullWidth: !0,
			maxWidth: "xs",
			children: [
				/* @__PURE__ */ K(te, { children: i(xh.startDialogTitle) }),
				/* @__PURE__ */ q(F, { children: [/* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					sx: { mb: 1 },
					children: i(xh.startDialogText)
				}), /* @__PURE__ */ K(z, {
					disablePadding: !0,
					dense: !0,
					children: x.map((e) => /* @__PURE__ */ K(oe, {
						onClick: () => k(e),
						disabled: h,
						children: /* @__PURE__ */ K(se, { primary: e.name })
					}, e.id))
				})] }),
				/* @__PURE__ */ K(P, { children: /* @__PURE__ */ K(E, {
					onClick: () => b(!1),
					disabled: h,
					children: i(Z.cancel)
				}) })
			]
		})
	] });
}
// crafterwf-widget-bundle/api/recycleBinApi.ts
var Ch = "crafterwf-recycle-bin-updated";
function wh(e) {
	return Zd(`${Sd}/recycle-bin/can-access.json?siteId=${encodeURIComponent(e)}`);
}
function Th(e, t = {}) {
	let { state: n = "binned", page: r = 1, pageSize: i = 10, sortBy: a = "binnedOn", sortOrder: o = "desc", q: s = "" } = t, c = `${Sd}/recycle-bin/list.json?siteId=${encodeURIComponent(e)}&state=${encodeURIComponent(n)}&page=${r}&pageSize=${i}&sortBy=${encodeURIComponent(a)}&sortOrder=${encodeURIComponent(o)}`, l = s.trim();
	return Zd(l ? `${c}&q=${encodeURIComponent(l)}` : c);
}
function Eh(e, t) {
	let n = t.map((e) => encodeURIComponent(e)).join(",");
	return Qd(`${Sd}/recycle-bin/bin.json?siteId=${encodeURIComponent(e)}&paths=${n}`);
}
function Dh(e, t) {
	return Zd(`${Sd}/recycle-bin/check-restore.json?siteId=${encodeURIComponent(e)}&id=${encodeURIComponent(t)}`);
}
function Oh(e, t, n = !1) {
	return Qd(`${Sd}/recycle-bin/restore.json?siteId=${encodeURIComponent(e)}&id=${encodeURIComponent(t)}&confirmCollision=${n ? "true" : "false"}`);
}
function kh(e, t) {
	return Qd(`${Sd}/recycle-bin/purge.json?siteId=${encodeURIComponent(e)}&id=${encodeURIComponent(t)}`);
}
function Ah() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(Ch));
}
// crafterwf-widget-bundle/utils/recycleBinDisplay.ts
var jh = W({
	stateNew: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateNew",
		defaultMessage: "New"
	},
	stateModified: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateModified",
		defaultMessage: "Modified"
	},
	stateDeleted: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateDeleted",
		defaultMessage: "Deleted"
	},
	stateLocked: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateLocked",
		defaultMessage: "Locked"
	},
	stateSystemProcessing: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSystemProcessing",
		defaultMessage: "System processing"
	},
	stateSubmitted: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSubmitted",
		defaultMessage: "Submitted"
	},
	stateScheduled: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateScheduled",
		defaultMessage: "Scheduled"
	},
	statePublishing: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.statePublishing",
		defaultMessage: "Publishing"
	},
	stateSubmittedToStaging: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSubmittedToStaging",
		defaultMessage: "Submitted to staging"
	},
	stateSubmittedToLive: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSubmittedToLive",
		defaultMessage: "Submitted to live"
	},
	stateDisabled: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateDisabled",
		defaultMessage: "Disabled"
	},
	stateStaged: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateStaged",
		defaultMessage: "Staged"
	},
	stateLive: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateLive",
		defaultMessage: "Live"
	},
	stateUnpublished: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateUnpublished",
		defaultMessage: "Unpublished"
	}
}), Mh = {
	new: jh.stateNew,
	modified: jh.stateModified,
	deleted: jh.stateDeleted,
	locked: jh.stateLocked,
	systemProcessing: jh.stateSystemProcessing,
	submitted: jh.stateSubmitted,
	scheduled: jh.stateScheduled,
	publishing: jh.statePublishing,
	submittedToStaging: jh.stateSubmittedToStaging,
	submittedToLive: jh.stateSubmittedToLive,
	disabled: jh.stateDisabled,
	staged: jh.stateStaged,
	live: jh.stateLive,
	unpublished: jh.stateUnpublished
};
function Nh(e) {
	if (!e) return "—";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? e : t.toLocaleString(Id());
}
function Ph(e, t) {
	return `${e?.trim() || "—"} · ${Nh(t)}`;
}
function Fh(e, t) {
	if (!e?.trim()) return "—";
	let n = Mh[e];
	return n ? t(n) : e;
}
function Ih(e) {
	return e.internalName?.trim() || e.originalPath.split("/").filter(Boolean).pop() || e.originalPath;
}
// crafterwf-widget-bundle/utils/studioContentEvents.ts
function Lh(e, t, n, r) {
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
function Rh(e, t, n) {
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
var zh = [
	5,
	10,
	25,
	50
], Bh = 300, Q = W({
	columnName: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnName",
		defaultMessage: "Name"
	},
	columnCreated: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnCreated",
		defaultMessage: "Created"
	},
	columnLastModified: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnLastModified",
		defaultMessage: "Last modified"
	},
	columnBinned: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnBinned",
		defaultMessage: "Binned"
	},
	columnLastState: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnLastState",
		defaultMessage: "Last state"
	},
	columnActions: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnActions",
		defaultMessage: "Actions"
	},
	loadFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.loadFailed",
		defaultMessage: "Unable to load recycle bin."
	},
	restoreFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreFailed",
		defaultMessage: "Unable to restore item. Check permissions and try again."
	},
	purgeFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeFailed",
		defaultMessage: "Unable to permanently delete item. Check permissions and try again."
	},
	checkRestoreFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.checkRestoreFailed",
		defaultMessage: "Unable to check restore path."
	},
	heading: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.heading",
		defaultMessage: "Recycle bin"
	},
	subheading: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.subheading",
		defaultMessage: "Review metadata, preview binned content, restore, or permanently delete."
	},
	itemCount: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.itemCount",
		defaultMessage: "{count, plural, one {# item} other {# items}}"
	},
	filterPlaceholder: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.filterPlaceholder",
		defaultMessage: "Filter by name, path, user, state, or date…"
	},
	clearFilter: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.clearFilter",
		defaultMessage: "Clear filter"
	},
	sortBy: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.sortBy",
		defaultMessage: "Sort by"
	},
	order: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.order",
		defaultMessage: "Order"
	},
	newestFirst: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.newestFirst",
		defaultMessage: "Newest first"
	},
	oldestFirst: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.oldestFirst",
		defaultMessage: "Oldest first"
	},
	noMatches: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.noMatches",
		defaultMessage: "No items match your filter"
	},
	empty: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.empty",
		defaultMessage: "The recycle bin is empty"
	},
	previewTooltip: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.previewTooltip",
		defaultMessage: "Preview in Studio"
	},
	previewAriaLabel: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.previewAriaLabel",
		defaultMessage: "Preview {name}"
	},
	restoreTooltip: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreTooltip",
		defaultMessage: "Restore to original path"
	},
	restoreAriaLabel: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreAriaLabel",
		defaultMessage: "Restore {name}"
	},
	purgeTooltip: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeTooltip",
		defaultMessage: "Delete permanently"
	},
	purgeAriaLabel: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeAriaLabel",
		defaultMessage: "Delete permanently {name}"
	},
	collisionTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.collisionTitle",
		defaultMessage: "Path already exists"
	},
	collisionText: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.collisionText",
		defaultMessage: "Restoring <strong>{name}</strong> will move content back to:"
	},
	collisionWarning: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.collisionWarning",
		defaultMessage: "That path already exists in the sandbox. Confirm only if you intend to overwrite or merge with the existing item."
	},
	restoreAnyway: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreAnyway",
		defaultMessage: "Restore anyway"
	},
	purgeTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeTitle",
		defaultMessage: "Delete permanently?"
	},
	purgeQuestion: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeQuestion",
		defaultMessage: "Permanently delete <strong>{name}</strong>?"
	},
	purgeWarning: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeWarning",
		defaultMessage: "This cannot be undone. The sandbox content will be removed and the recycle bin record will be marked purged."
	},
	purgeConfirm: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeConfirm",
		defaultMessage: "Delete permanently"
	}
}), Vh = [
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
function Hh({ username: e, date: t }) {
	return /* @__PURE__ */ K(U, {
		variant: "caption",
		component: "div",
		sx: { whiteSpace: "nowrap" },
		children: Ph(e, t)
	});
}
var Uh = () => {
	let e = Me(), t = iu(), { previewPath: n } = zu(), { formatMessage: r } = G(), [i, o] = d([]), [c, l] = d(0), [u, f] = d(0), [p, m] = d(10), [h, g] = d("binnedOn"), [_, v] = d("desc"), [y, b] = d(""), [x, S] = d(""), [C, w] = d(!1), [D, O] = d(null), [k, A] = d(null), [L, re] = d(null), [z, oe] = d(null), [se, ce] = d(null), ue = a(() => {
		t ? (w(!0), O(null), Th(t, {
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
		let e = window.setTimeout(() => S(y.trim()), Bh);
		return () => window.clearTimeout(e);
	}, [y]), s(() => {
		ue();
		let e = () => ue();
		return window.addEventListener(Ch, e), () => window.removeEventListener(Ch, e);
	}, [ue]);
	let de = (e) => {
		h === e ? v((e) => e === "asc" ? "desc" : "asc") : (g(e), v("desc")), f(0);
	}, fe = async (n, i) => {
		if (t) {
			A(n.id), re("restore");
			try {
				await new Promise((r, a) => {
					Oh(t, n.id, i).subscribe({
						next(i) {
							let a = i.response?.result?.item;
							a?.binPath && a?.originalPath ? Lh(e, t, a.binPath, a.originalPath) : n.binPath && n.originalPath && Lh(e, t, n.binPath, n.originalPath), r();
						},
						error(e) {
							a(e);
						}
					});
				}), Ah();
			} catch (e) {
				console.error(e), op(r(Q.restoreFailed));
			} finally {
				A(null), re(null), oe(null);
			}
		}
	}, pe = async (n) => {
		if (t) {
			A(n.id), re("purge");
			try {
				await new Promise((r, i) => {
					kh(t, n.id).subscribe({
						next() {
							Rh(e, t, n.binPath), r();
						},
						error(e) {
							i(e);
						}
					});
				}), Ah();
			} catch (e) {
				console.error(e), op(r(Q.purgeFailed));
			} finally {
				A(null), re(null), ce(null);
			}
		}
	}, me = (e) => {
		t && Dh(t, e.id).subscribe({
			next(t) {
				let n = t.response?.result;
				n?.collision ? oe({
					item: e,
					originalPath: n.originalPath ?? e.originalPath
				}) : fe(e, !1);
			},
			error(e) {
				console.error(e), op(r(Q.checkRestoreFailed));
			}
		});
	}, V = (e) => {
		n(e.binPath, Ih(e));
	};
	return /* @__PURE__ */ q(T, {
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
			/* @__PURE__ */ q(B, {
				direction: "row",
				spacing: 1.5,
				alignItems: "center",
				sx: {
					mb: 2,
					flexShrink: 0
				},
				children: [
					/* @__PURE__ */ K(T, {
						sx: (e) => ({
							width: 40,
							height: 40,
							borderRadius: 2,
							display: "grid",
							placeItems: "center",
							bgcolor: e.palette.error.main,
							color: e.palette.error.contrastText
						}),
						children: /* @__PURE__ */ K(Qe, { fontSize: "small" })
					}),
					/* @__PURE__ */ q(T, {
						sx: {
							minWidth: 0,
							flex: 1
						},
						children: [/* @__PURE__ */ K(U, {
							variant: "subtitle1",
							sx: {
								fontWeight: 600,
								lineHeight: 1.3
							},
							children: r(Q.heading)
						}), /* @__PURE__ */ K(U, {
							variant: "body2",
							color: "text.secondary",
							children: r(Q.subheading)
						})]
					}),
					C ? null : /* @__PURE__ */ K(j, {
						size: "small",
						label: r(Q.itemCount, { count: c })
					})
				]
			}),
			/* @__PURE__ */ q(B, {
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
					/* @__PURE__ */ K(Te, {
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
							startAdornment: /* @__PURE__ */ K(ie, {
								position: "start",
								children: /* @__PURE__ */ K(kt, {
									fontSize: "small",
									color: "action"
								})
							}),
							endAdornment: y ? /* @__PURE__ */ K(ie, {
								position: "end",
								children: /* @__PURE__ */ K(R, {
									size: "small",
									"aria-label": r(Q.clearFilter),
									onClick: () => b(""),
									edge: "end",
									children: /* @__PURE__ */ K(Ue, { fontSize: "small" })
								})
							}) : null
						}
					}),
					/* @__PURE__ */ q(ne, {
						size: "small",
						sx: { minWidth: 180 },
						children: [/* @__PURE__ */ K(ae, {
							id: "crafterwf-recycle-bin-sort-label",
							children: r(Q.sortBy)
						}), /* @__PURE__ */ K(he, {
							labelId: "crafterwf-recycle-bin-sort-label",
							label: r(Q.sortBy),
							value: h,
							onChange: (e) => {
								g(e.target.value), f(0);
							},
							children: Vh.map((e) => /* @__PURE__ */ K(le, {
								value: e.id,
								children: r(e.label)
							}, e.id))
						})]
					}),
					/* @__PURE__ */ q(ne, {
						size: "small",
						sx: { minWidth: 140 },
						children: [/* @__PURE__ */ K(ae, {
							id: "crafterwf-recycle-bin-order-label",
							children: r(Q.order)
						}), /* @__PURE__ */ q(he, {
							labelId: "crafterwf-recycle-bin-order-label",
							label: r(Q.order),
							value: _,
							onChange: (e) => {
								v(e.target.value), f(0);
							},
							children: [/* @__PURE__ */ K(le, {
								value: "desc",
								children: r(Q.newestFirst)
							}), /* @__PURE__ */ K(le, {
								value: "asc",
								children: r(Q.oldestFirst)
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ K(I, { sx: {
				mb: 1.5,
				flexShrink: 0
			} }),
			/* @__PURE__ */ q(ye, {
				sx: {
					flex: 1,
					minHeight: 0
				},
				children: [
					C ? /* @__PURE__ */ K(T, {
						sx: {
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							py: 6
						},
						children: /* @__PURE__ */ K(M, { size: 32 })
					}) : null,
					D ? /* @__PURE__ */ K(U, {
						color: "error",
						variant: "body2",
						sx: { py: 2 },
						children: D
					}) : null,
					!C && !D && i.length === 0 ? /* @__PURE__ */ q(B, {
						spacing: 1,
						alignItems: "center",
						sx: {
							py: 6,
							px: 2,
							textAlign: "center"
						},
						children: [
							/* @__PURE__ */ K(Qe, { sx: {
								fontSize: 48,
								color: "text.disabled",
								opacity: .5
							} }),
							/* @__PURE__ */ K(U, {
								variant: "subtitle1",
								color: "text.secondary",
								children: r(x ? Q.noMatches : Q.empty)
							}),
							x ? /* @__PURE__ */ K(E, {
								size: "small",
								onClick: () => b(""),
								children: r(Q.clearFilter)
							}) : null
						]
					}) : null,
					!C && i.length > 0 ? /* @__PURE__ */ q(_e, {
						size: "small",
						stickyHeader: !0,
						children: [/* @__PURE__ */ K(be, { children: /* @__PURE__ */ q(Se, { children: [
							Vh.map((e) => /* @__PURE__ */ K(H, {
								sortDirection: h === e.id && _,
								children: /* @__PURE__ */ K(Ce, {
									active: h === e.id,
									direction: h === e.id ? _ : "asc",
									onClick: () => de(e.id),
									children: r(e.label)
								})
							}, e.id)),
							/* @__PURE__ */ K(H, { children: r(Q.columnLastState) }),
							/* @__PURE__ */ K(H, {
								align: "right",
								children: r(Q.columnActions)
							})
						] }) }), /* @__PURE__ */ K(ve, { children: i.map((e) => {
							let t = k === e.id;
							return /* @__PURE__ */ q(Se, {
								hover: !0,
								children: [
									/* @__PURE__ */ q(H, {
										sx: { minWidth: 160 },
										children: [/* @__PURE__ */ K(U, {
											variant: "body2",
											sx: { fontWeight: 600 },
											children: Ih(e)
										}), /* @__PURE__ */ K(U, {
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
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(Hh, {
										username: e.originalCreatedBy,
										date: e.originalCreatedOn
									}) }),
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(Hh, {
										username: e.originalLastModifier,
										date: e.originalModifiedOn
									}) }),
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(Hh, {
										username: e.binnedByUsername,
										date: e.binnedOn
									}) }),
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(j, {
										size: "small",
										variant: "outlined",
										label: Fh(e.originalSandboxState, r)
									}) }),
									/* @__PURE__ */ q(H, {
										align: "right",
										sx: { whiteSpace: "nowrap" },
										children: [
											/* @__PURE__ */ K(De, {
												title: r(Q.previewTooltip),
												children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
													size: "small",
													"aria-label": r(Q.previewAriaLabel, { name: Ih(e) }),
													onClick: () => V(e),
													disabled: t,
													children: /* @__PURE__ */ K(Dt, { fontSize: "small" })
												}) })
											}),
											/* @__PURE__ */ K(De, {
												title: r(Q.restoreTooltip),
												children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
													size: "small",
													color: "primary",
													"aria-label": r(Q.restoreAriaLabel, { name: Ih(e) }),
													onClick: () => me(e),
													disabled: t,
													children: t && L === "restore" ? /* @__PURE__ */ K(M, {
														size: 18,
														color: "inherit"
													}) : /* @__PURE__ */ K(Ot, { fontSize: "small" })
												}) })
											}),
											/* @__PURE__ */ K(De, {
												title: r(Q.purgeTooltip),
												children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
													size: "small",
													color: "error",
													"aria-label": r(Q.purgeAriaLabel, { name: Ih(e) }),
													onClick: () => ce(e),
													disabled: t,
													children: t && L === "purge" ? /* @__PURE__ */ K(M, {
														size: 18,
														color: "inherit"
													}) : /* @__PURE__ */ K(Et, { fontSize: "small" })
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
			!C && c > 0 ? /* @__PURE__ */ K(xe, {
				component: "div",
				count: c,
				page: u,
				onPageChange: (e, t) => f(t),
				rowsPerPage: p,
				onRowsPerPageChange: (e) => {
					m(parseInt(e.target.value, 10)), f(0);
				},
				rowsPerPageOptions: zh,
				labelRowsPerPage: r(Z.rowsPerPage),
				labelDisplayedRows: ({ from: e, to: t, count: n }) => r(Z.displayedRows, {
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
			/* @__PURE__ */ q(N, {
				open: !!z,
				onClose: () => oe(null),
				maxWidth: "sm",
				fullWidth: !0,
				children: [
					/* @__PURE__ */ K(te, { children: r(Q.collisionTitle) }),
					/* @__PURE__ */ K(F, { children: /* @__PURE__ */ K(ee, {
						component: "div",
						children: /* @__PURE__ */ q(B, {
							spacing: 1.5,
							children: [
								/* @__PURE__ */ K(U, {
									variant: "body2",
									children: r(Q.collisionText, {
										name: z ? Ih(z.item) : "",
										strong: (e) => /* @__PURE__ */ K("strong", { children: e })
									})
								}),
								/* @__PURE__ */ K(U, {
									variant: "body2",
									sx: { fontFamily: "monospace" },
									children: z?.originalPath
								}),
								/* @__PURE__ */ K(U, {
									variant: "body2",
									color: "warning.main",
									children: r(Q.collisionWarning)
								})
							]
						})
					}) }),
					/* @__PURE__ */ q(P, { children: [/* @__PURE__ */ K(E, {
						onClick: () => oe(null),
						children: r(Z.cancel)
					}), /* @__PURE__ */ K(E, {
						variant: "contained",
						color: "warning",
						onClick: () => z && void fe(z.item, !0),
						disabled: k === z?.item.id,
						children: r(Q.restoreAnyway)
					})] })
				]
			}),
			/* @__PURE__ */ q(N, {
				open: !!se,
				onClose: () => ce(null),
				maxWidth: "sm",
				fullWidth: !0,
				children: [
					/* @__PURE__ */ K(te, { children: r(Q.purgeTitle) }),
					/* @__PURE__ */ K(F, { children: /* @__PURE__ */ K(ee, {
						component: "div",
						children: /* @__PURE__ */ q(B, {
							spacing: 1.5,
							children: [
								/* @__PURE__ */ K(U, {
									variant: "body2",
									children: r(Q.purgeQuestion, {
										name: se ? Ih(se) : "",
										strong: (e) => /* @__PURE__ */ K("strong", { children: e })
									})
								}),
								/* @__PURE__ */ K(U, {
									variant: "body2",
									sx: { fontFamily: "monospace" },
									children: se?.binPath
								}),
								/* @__PURE__ */ K(U, {
									variant: "body2",
									color: "error",
									children: r(Q.purgeWarning)
								})
							]
						})
					}) }),
					/* @__PURE__ */ q(P, { children: [/* @__PURE__ */ K(E, {
						onClick: () => ce(null),
						children: r(Z.cancel)
					}), /* @__PURE__ */ K(E, {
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
}, Wh = "de.xima.craftercms.plugin.crafterwf.recycleBinDialog";
function Gh() {
	return window.craftercms?.libs?.ReduxToolkit?.createAction("SHOW_WIDGET_DIALOG");
}
function Kh(e, t, n) {
	let r = Gh();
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
		widget: wp(Wh, n)
	}));
}
// crafterwf-widget-bundle/components/recycleBin/RecycleBinSelectDialog.tsx
var qh = [], Jh = W({
	recentLoadFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.recentLoadFailed",
		defaultMessage: "Unable to load your recent activity."
	},
	unpublishedLoadFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.unpublishedLoadFailed",
		defaultMessage: "Unable to load unpublished work."
	},
	dialogTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.dialogTitle",
		defaultMessage: "Select items to put in recycle bin"
	},
	recentTab: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.recentTab",
		defaultMessage: "My recent activity"
	},
	unpublishedTab: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.unpublishedTab",
		defaultMessage: "Unpublished work"
	},
	recentDescription: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.recentDescription",
		defaultMessage: "Select sandbox items to move to the recycle bin"
	},
	unpublishedDescription: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.unpublishedDescription",
		defaultMessage: "Select unpublished items to move to the recycle bin"
	},
	moveToRecycleBin: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.moveToRecycleBin",
		defaultMessage: "Move to recycle bin ({count})"
	}
}), Yh = ({ open: e, onClose: t, onConfirm: n, excludedPaths: r = qh }) => {
	let i = iu(), { formatMessage: o } = G(), c = u(r);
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
		else return v(!0), b(null), Kp(i).subscribe({
			next(e) {
				g(Jp(e, c.current)), v(!1);
			},
			error() {
				b(o(Jh.recentLoadFailed)), g([]), v(!1);
			}
		});
	}, [o, i]), ne = a(() => {
		if (!i) S([]);
		else return w(!0), O(null), qp(i).subscribe({
			next(e) {
				S(Jp(e, c.current)), w(!1);
			},
			error() {
				O(o(Jh.unpublishedLoadFailed)), S([]), w(!1);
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
	return /* @__PURE__ */ q(N, {
		open: e,
		onClose: k,
		fullWidth: !0,
		maxWidth: "lg",
		scroll: "paper",
		children: [
			/* @__PURE__ */ K(te, { children: o(Jh.dialogTitle) }),
			/* @__PURE__ */ K(F, {
				dividers: !0,
				sx: {
					p: 0,
					display: "flex",
					flexDirection: "column",
					minHeight: 420
				},
				children: /* @__PURE__ */ q(T, {
					sx: {
						display: "flex",
						flex: 1,
						minHeight: 0,
						flexDirection: {
							xs: "column",
							md: "row"
						}
					},
					children: [/* @__PURE__ */ q(T, {
						sx: {
							flex: 1,
							minWidth: 0,
							minHeight: 0,
							display: "flex",
							flexDirection: "column",
							borderRight: (e) => ({ md: `1px solid ${e.palette.divider}` })
						},
						children: [/* @__PURE__ */ q(we, {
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
								/* @__PURE__ */ K(ge, {
									value: "recent",
									label: o(Jh.recentTab)
								}),
								/* @__PURE__ */ K(ge, {
									value: "unpublished",
									label: o(Jh.unpublishedTab)
								}),
								/* @__PURE__ */ K(ge, {
									value: "search",
									label: o(Z.search)
								})
							]
						}), /* @__PURE__ */ q(T, {
							sx: {
								flex: 1,
								minHeight: 0,
								overflow: "hidden",
								display: "flex",
								flexDirection: "column"
							},
							children: [
								e && p === "search" ? /* @__PURE__ */ K(T, {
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
									children: /* @__PURE__ */ K(At, {
										embedded: !0,
										mode: "select",
										onClose: k,
										onSelect: A
									})
								}) : null,
								p === "recent" ? /* @__PURE__ */ K(Rp, {
									title: o(Jh.recentTab),
									description: o(Jh.recentDescription),
									entries: h,
									loading: _,
									error: y,
									selectedPaths: l,
									onToggle: j,
									onRefresh: I
								}) : null,
								p === "unpublished" ? /* @__PURE__ */ K(Rp, {
									title: o(Jh.unpublishedTab),
									description: o(Jh.unpublishedDescription),
									entries: x,
									loading: C,
									error: D,
									selectedPaths: l,
									onToggle: j,
									onRefresh: ne
								}) : null
							]
						})]
					}), L ? null : /* @__PURE__ */ K(Bp, {
						selectedPaths: l,
						onRemove: M
					})]
				})
			}),
			/* @__PURE__ */ q(P, {
				sx: {
					px: 2,
					py: 1.5
				},
				children: [/* @__PURE__ */ K(E, {
					onClick: k,
					children: o(Z.cancel)
				}), /* @__PURE__ */ K(E, {
					variant: "contained",
					color: "error",
					onClick: ee,
					disabled: l.length === 0,
					children: o(Jh.moveToRecycleBin, { count: l.length })
				})]
			})
		]
	});
}, Xh = W({
	title: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.title",
		defaultMessage: "Recycle bin"
	},
	binFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.binFailed",
		defaultMessage: "Unable to move {count, plural, one {item} other {items}} to recycle bin."
	},
	noPreviewPage: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.noPreviewPage",
		defaultMessage: "Open a page in preview to recycle it."
	},
	binCurrentPage: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.binCurrentPage",
		defaultMessage: "Put current page in recycle bin"
	},
	noPreviewContent: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.noPreviewContent",
		defaultMessage: "Open preview content first"
	},
	selectItems: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.selectItems",
		defaultMessage: "Select items to put in recycle bin"
	},
	openRecycleBin: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.openRecycleBin",
		defaultMessage: "Open recycle bin"
	},
	confirmCurrentTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmCurrentTitle",
		defaultMessage: "Move to recycle bin?"
	},
	confirmCurrentText: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmCurrentText",
		defaultMessage: "Move <strong>{path}</strong> to the recycle bin? You can restore it later from the recycle bin dialog."
	},
	moveToRecycleBin: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.moveToRecycleBin",
		defaultMessage: "Move to recycle bin"
	},
	confirmSelectedTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmSelectedTitle",
		defaultMessage: "Move {count, plural, one {# item} other {# items}} to recycle bin?"
	},
	confirmSelectedText: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmSelectedText",
		defaultMessage: "Selected items will be moved to the recycle bin and can be restored later."
	}
});
function Zh(e) {
	let t = Me(), n = iu(), r = Bm(), { formatMessage: i } = G(), o = qm(e.title, Xh.title), [c, l] = d(!1), [f, p] = d(!0), [m, h] = d(null), [g, _] = d(!1), [v, y] = d(!1), [b, x] = d(!1), [S, C] = d(null), w = u(null), T = a(() => {
		w.current?.unsubscribe(), n ? (p(!0), w.current = wh(n).subscribe({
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
			e.originalPath && e.binPath && Lh(t, n, e.originalPath, e.binPath);
		});
	}, O = async (e) => {
		if (n && e.length !== 0) {
			x(!0);
			try {
				let t = await new Promise((t, r) => {
					Eh(n, e).subscribe({
						next(e) {
							let n = e.response?.result, r = n?.errors;
							r?.length && op(r.map((e) => e.message).join(" ")), t(n?.items ?? []);
						},
						error(e) {
							r(e);
						}
					});
				});
				D(t), Ah();
			} catch (t) {
				console.error(t), op(i(Xh.binFailed, { count: e.length }));
			} finally {
				x(!1), _(!1), y(!1), C(null);
			}
		}
	}, k = () => {
		h(null), r ? _(!0) : op(i(Xh.noPreviewPage));
	}, A = () => {
		h(null), y(!0);
	}, j = () => {
		h(null), Kh(t, o, n ?? void 0);
	};
	return f || !c ? null : /* @__PURE__ */ q(Xe, { children: [
		/* @__PURE__ */ K(De, {
			title: o,
			children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
				"aria-label": o,
				size: "large",
				disabled: b,
				...e,
				onClick: (e) => h(e.currentTarget),
				children: b ? /* @__PURE__ */ K(M, {
					size: 22,
					color: "inherit"
				}) : /* @__PURE__ */ K(Qe, {})
			}) })
		}),
		/* @__PURE__ */ q(ce, {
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
				/* @__PURE__ */ K(le, {
					onClick: k,
					disabled: !r || b,
					children: /* @__PURE__ */ K(se, {
						primary: i(Xh.binCurrentPage),
						secondary: r || i(Xh.noPreviewContent)
					})
				}),
				/* @__PURE__ */ K(le, {
					onClick: A,
					disabled: b,
					children: /* @__PURE__ */ K(se, { primary: i(Xh.selectItems) })
				}),
				/* @__PURE__ */ K(le, {
					onClick: j,
					disabled: b,
					children: /* @__PURE__ */ K(se, { primary: i(Xh.openRecycleBin) })
				})
			]
		}),
		/* @__PURE__ */ q(N, {
			open: g,
			onClose: () => _(!1),
			maxWidth: "sm",
			fullWidth: !0,
			children: [
				/* @__PURE__ */ K(te, { children: i(Xh.confirmCurrentTitle) }),
				/* @__PURE__ */ K(F, { children: /* @__PURE__ */ K(ee, { children: i(Xh.confirmCurrentText, {
					path: r ?? "",
					strong: (e) => /* @__PURE__ */ K("strong", { children: e })
				}) }) }),
				/* @__PURE__ */ q(P, { children: [/* @__PURE__ */ K(E, {
					onClick: () => _(!1),
					disabled: b,
					children: i(Z.cancel)
				}), /* @__PURE__ */ K(E, {
					variant: "contained",
					color: "error",
					onClick: () => r && void O([r]),
					disabled: b || !r,
					children: i(Xh.moveToRecycleBin)
				})] })
			]
		}),
		/* @__PURE__ */ K(Yh, {
			open: v,
			onClose: () => y(!1),
			onConfirm: (e) => C(e)
		}),
		/* @__PURE__ */ q(N, {
			open: !!S?.length,
			onClose: () => C(null),
			maxWidth: "sm",
			fullWidth: !0,
			children: [
				/* @__PURE__ */ K(te, { children: i(Xh.confirmSelectedTitle, { count: S?.length ?? 0 }) }),
				/* @__PURE__ */ K(F, { children: /* @__PURE__ */ K(ee, { children: i(Xh.confirmSelectedText) }) }),
				/* @__PURE__ */ q(P, { children: [/* @__PURE__ */ K(E, {
					onClick: () => C(null),
					disabled: b,
					children: i(Z.cancel)
				}), /* @__PURE__ */ K(E, {
					variant: "contained",
					color: "error",
					onClick: () => S && void O(S),
					disabled: b,
					children: i(Xh.moveToRecycleBin)
				})] })
			]
		})
	] });
}
// crafterwf-widget-bundle/api/bypassApi.ts
function Qh(e, t, n) {
	let r = t.filter(Boolean).join(",");
	return Zd(`${Sd}/workflow-bypass/check.json?siteId=${encodeURIComponent(e)}&contentPaths=${encodeURIComponent(r)}&action=${encodeURIComponent(n)}`);
}
// crafterwf-widget-bundle/components/workflowBypass/WorkflowBypassDialog.tsx
var $h = W({
	checkingTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.checkingTitle",
		defaultMessage: "Checking workflow…"
	},
	blockedTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.blockedTitle",
		defaultMessage: "{action, select, request_publish {Submitting} reject {Rejecting} other {Publishing}} not possible"
	},
	checkingText: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.checkingText",
		defaultMessage: "Checking whether this content is in an active workflow package…"
	},
	blockedText: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.blockedText",
		defaultMessage: "This content belongs to a workflow and cannot be {action, select, reject {rejected} other {published}} outside of it."
	},
	violationWorkflow: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.violationWorkflow",
		defaultMessage: "<strong>Workflow:</strong> {name}"
	},
	violationCurrentStep: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.violationCurrentStep",
		defaultMessage: "<strong>Current step:</strong> {name}"
	}
}), eg = ({ open: e, checking: t = !1, action: n, violations: r, onClose: i }) => {
	let { formatMessage: a } = G();
	return /* @__PURE__ */ q(N, {
		open: e,
		onClose: t ? void 0 : i,
		maxWidth: "sm",
		fullWidth: !0,
		sx: { zIndex: (e) => e.zIndex.modal + 20 },
		children: [
			/* @__PURE__ */ q(te, {
				sx: {
					display: "flex",
					alignItems: "center",
					gap: 1
				},
				children: [t ? /* @__PURE__ */ K(M, { size: 22 }) : /* @__PURE__ */ K(jt, { color: "error" }), a(t ? $h.checkingTitle : $h.blockedTitle, { action: n })]
			}),
			/* @__PURE__ */ K(F, {
				dividers: !0,
				children: t ? /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					children: a($h.checkingText)
				}) : /* @__PURE__ */ q(B, {
					spacing: 2,
					children: [/* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						children: a($h.blockedText, { action: n })
					}), r.map((e) => /* @__PURE__ */ q(B, {
						spacing: .5,
						sx: (e) => ({
							p: 1.5,
							borderRadius: 1,
							border: `1px solid ${e.palette.divider}`
						}),
						children: [
							/* @__PURE__ */ K(U, {
								variant: "subtitle2",
								children: e.packageTitle
							}),
							/* @__PURE__ */ K(U, {
								variant: "body2",
								children: a($h.violationWorkflow, {
									name: e.workflowName,
									strong: (e) => /* @__PURE__ */ K("strong", { children: e })
								})
							}),
							/* @__PURE__ */ K(U, {
								variant: "body2",
								children: a($h.violationCurrentStep, {
									name: e.currentStepName,
									strong: (e) => /* @__PURE__ */ K("strong", { children: e })
								})
							}),
							/* @__PURE__ */ K(U, {
								variant: "caption",
								color: "text.secondary",
								children: e.contentPath
							})
						]
					}, `${e.packageId}-${e.contentPath}`))]
				})
			}),
			/* @__PURE__ */ K(P, { children: t ? /* @__PURE__ */ K(E, {
				onClick: i,
				children: a(Z.cancel)
			}) : /* @__PURE__ */ K(E, {
				variant: "contained",
				onClick: i,
				children: a(Z.close)
			}) })
		]
	});
};
// crafterwf-widget-bundle/components/workflowBypass/WorkflowBypassGuard.tsx
function tg(e) {
	return typeof e != "string" || !vu(e) ? null : e.trim();
}
function ng(e, t) {
	let n = (e.items ?? []).map((e) => tg(e.path) ?? tg(e.localId)).filter((e) => !!e);
	if (n.length) return yu(n);
	let r = e.paths;
	if (Array.isArray(r)) return yu(r.map((e) => tg(e)).filter((e) => !!e));
	if (typeof r == "string") {
		let e = tg(r);
		return e ? [e] : [];
	}
	let i = tg(e.path) ?? tg(e.contentPath);
	if (i) return [i];
	let a = tg(t?.preview?.guest?.path);
	return a ? [a] : [];
}
function rg(e) {
	let t = e?.response;
	if (!t || typeof t != "object") return null;
	let n = t.result ?? t;
	return !n || typeof n != "object" ? null : "blocked" in n || "violations" in n ? n : null;
}
function ig(e) {
	return e.items?.some((e) => !e.availableActionsMap?.publish) ? "request_publish" : "publish";
}
function ag(e, t) {
	return `${e}:${(t.items ?? []).map((e) => e.path || e.localId || e.id || "").join(",")}:${String(t.scheduling ?? "")}`;
}
var og = () => {
	let e = Me(), [t, n] = d(!1), [r, i] = d(!1), [o, c] = d([]), [l, f] = d("publish"), p = u(null), m = u(!1), h = u(/* @__PURE__ */ new Set()), g = u(null), _ = u(null), v = u([]), y = a((e) => (v.current.push(e), e), []);
	s(() => () => {
		v.current.forEach((e) => e.unsubscribe()), v.current = [];
	}, []);
	let b = a((t) => {
		t.kind === "publish" ? e(wu(t.payload)) : e(Du(t.payload));
	}, [e]), x = a(() => {
		n(!1), i(!1), c([]), p.current = null, h.current.clear();
	}, []), S = a((t, r, a, o) => {
		let s = zm(o.sites?.active);
		if (!s || m.current) return;
		let l = ng(r, o);
		if (!l.length) return;
		let u = `${t}:${l.join("|")}:${a}`;
		h.current.has(u) || (m.current = !0, p.current = {
			kind: t,
			payload: r
		}, e(t === "publish" ? Tu() : Ou()), i(!0), n(!0), c([]), y(Qh(s, l, a).subscribe({
			next(e) {
				m.current = !1, i(!1);
				let t = rg(e), r = p.current;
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
				let e = ag("publish", n);
				g.current !== e && (g.current = e, S("publish", n, ig(n), t));
			}
			if (!r?.open) _.current = null, n?.open || h.current.clear();
			else {
				let e = ag("reject", r);
				_.current !== e && (_.current = e, S("reject", r, "reject", t));
			}
		};
		return t(), e.subscribe(t);
	}, [S]), /* @__PURE__ */ K(eg, {
		open: t,
		checking: r,
		action: l,
		violations: o,
		onClose: x
	});
};
// crafterwf-widget-bundle/components/workflowBypass/WorkflowBypassGuardHost.tsx
function sg() {
	return null;
}
// crafterwf-widget-bundle/utils/mountWorkflowStudioHooks.ts
function cg() {
	return e.createElement(e.Fragment, null, e.createElement(og, null));
}
function lg() {
	if (typeof window > "u" || window.__crafterwfStudioHooksMounted) return;
	let t = () => e.createElement(Ie, {
		mountGlobalDialogManager: !1,
		mountSnackbarProvider: !1
	}, e.createElement(cg));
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
var ug = W({
	installIncomplete: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installIncomplete",
		defaultMessage: "Schema installation did not complete."
	},
	installRequestFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installRequestFailed",
		defaultMessage: "Schema installation failed. Check Studio logs and database grants."
	},
	title: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.title",
		defaultMessage: "Install workflow database"
	},
	installing: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installing",
		defaultMessage: "Creating schema and tables…"
	},
	installComplete: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installComplete",
		defaultMessage: "Installation complete"
	},
	schemaReady: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.schemaReady",
		defaultMessage: "Schema <strong>{schemaName}</strong> is ready (version {version})."
	},
	installFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installFailed",
		defaultMessage: "Installation failed"
	}
}), dg = ({ open: e, siteId: t, onClose: n, onInstalled: r }) => {
	let { formatMessage: i } = G(), [a, o] = d("installing"), [c, l] = d(null), [f, p] = d(), m = u(r);
	m.current = r, s(() => {
		if (!e || !t) return;
		o("installing"), l(null), p(void 0);
		let n = fp(t).subscribe({
			next: (e) => {
				let t = e.response.result;
				l(t), t.installed ? (o("success"), m.current(t)) : (o("error"), p({
					code: "?",
					message: [t.error, t.detail].filter(Boolean).join(" — ") || i(ug.installIncomplete)
				}));
			},
			error(e) {
				console.error(e), o("error"), p(e.response?.response ?? {
					code: "?",
					message: i(ug.installRequestFailed)
				});
			}
		});
		return () => n.unsubscribe();
	}, [e, t]);
	let h = a !== "installing";
	return /* @__PURE__ */ q(N, {
		open: e,
		onClose: h ? n : void 0,
		maxWidth: "sm",
		fullWidth: !0,
		children: [
			/* @__PURE__ */ K(te, { children: i(ug.title) }),
			/* @__PURE__ */ q(F, { children: [
				a === "installing" && /* @__PURE__ */ q(B, {
					direction: "row",
					spacing: 2,
					alignItems: "center",
					sx: { py: 2 },
					children: [/* @__PURE__ */ K(M, { size: 28 }), /* @__PURE__ */ K(U, {
						variant: "body2",
						children: i(ug.installing)
					})]
				}),
				a === "success" && c && /* @__PURE__ */ q(B, {
					spacing: 1.5,
					sx: { py: 1 },
					children: [/* @__PURE__ */ q(B, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ K(Mt, { color: "success" }), /* @__PURE__ */ K(U, {
							variant: "body1",
							fontWeight: 600,
							children: i(ug.installComplete)
						})]
					}), /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						children: i(ug.schemaReady, {
							schemaName: c.schemaName,
							version: c.version,
							strong: (e) => /* @__PURE__ */ K("strong", { children: e })
						})
					})]
				}),
				a === "error" && /* @__PURE__ */ q(T, {
					sx: { py: 1 },
					children: [
						/* @__PURE__ */ q(B, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							sx: { mb: 1 },
							children: [/* @__PURE__ */ K(Nt, { color: "error" }), /* @__PURE__ */ K(U, {
								variant: "body1",
								fontWeight: 600,
								children: i(ug.installFailed)
							})]
						}),
						c?.remedialAction && /* @__PURE__ */ K(U, {
							variant: "body2",
							color: "text.secondary",
							sx: { mb: 1 },
							children: c.remedialAction
						}),
						f && /* @__PURE__ */ K(Fe, { error: f })
					]
				})
			] }),
			/* @__PURE__ */ K(P, { children: /* @__PURE__ */ K(E, {
				onClick: n,
				disabled: !h,
				variant: "contained",
				children: i(Z.close)
			}) })
		]
	});
}, fg = W({
	workflowDatabase: {
		id: "de.xima.craftercms.plugin.crafterwf.generalTab.workflowDatabase",
		defaultMessage: "Workflow Database:"
	},
	installed: {
		id: "de.xima.craftercms.plugin.crafterwf.generalTab.installed",
		defaultMessage: "Installed"
	},
	install: {
		id: "de.xima.craftercms.plugin.crafterwf.generalTab.install",
		defaultMessage: "Install"
	}
}), pg = ({ onSchemaReady: e }) => {
	let t = iu(), { formatMessage: n } = G(), [r, i] = d(!0), [o, c] = d(null), [l, f] = d(), [p, m] = d(!1), h = u(e);
	h.current = e;
	let g = a(() => {
		t && (i(!0), f(void 0), dp(t).subscribe({
			next: (e) => {
				let t = e.response.result;
				c(t), i(!1), t.installed && h.current?.();
			},
			error(e) {
				console.error(e), i(!1), c(null), f(e.response?.response ?? {
					code: "?",
					message: n(Z.workflowDatabaseStatusReadFailed)
				});
			}
		}));
	}, [t, n]);
	return s(() => {
		g();
	}, [g]), /* @__PURE__ */ q(T, {
		sx: {
			p: 2,
			maxWidth: 720
		},
		children: [
			/* @__PURE__ */ q(B, {
				direction: "row",
				alignItems: "center",
				spacing: 1,
				flexWrap: "wrap",
				children: [
					/* @__PURE__ */ K(U, {
						variant: "body1",
						component: "span",
						children: n(fg.workflowDatabase)
					}),
					r && /* @__PURE__ */ K(M, { size: 18 }),
					!r && o?.installed && /* @__PURE__ */ q(Xe, { children: [/* @__PURE__ */ K(Mt, {
						color: "success",
						fontSize: "small",
						"aria-hidden": !0
					}), /* @__PURE__ */ K(U, {
						variant: "body1",
						component: "span",
						color: "success.main",
						fontWeight: 500,
						children: n(fg.installed)
					})] }),
					!r && o && !o.installed && /* @__PURE__ */ K(E, {
						variant: "contained",
						size: "small",
						onClick: () => m(!0),
						children: n(fg.install)
					}),
					!r && !o && !l && t && /* @__PURE__ */ K(E, {
						variant: "contained",
						size: "small",
						onClick: () => m(!0),
						children: n(fg.install)
					})
				]
			}),
			l && /* @__PURE__ */ K(T, {
				sx: { mt: 2 },
				children: /* @__PURE__ */ K(Fe, { error: l })
			}),
			t && /* @__PURE__ */ K(dg, {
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
}, mg = W({
	color: {
		id: "de.xima.craftercms.plugin.crafterwf.colorSwatchPicker.color",
		defaultMessage: "Color"
	},
	labeledColor: {
		id: "de.xima.craftercms.plugin.crafterwf.colorSwatchPicker.labeledColor",
		defaultMessage: "{label}: {color}"
	}
});
function hg({ swatch: e, selected: t, resolveColor: n, size: r, onSelect: i }) {
	let { formatMessage: a } = G(), o = a(e.label);
	return /* @__PURE__ */ K(T, {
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
var gg = ({ label: e, swatches: t, value: n, onChange: r, resolveColor: i = em, size: a = 28, variant: o = "menu" }) => {
	let { formatMessage: s } = G(), [c, l] = d(null), u = t.find((e) => e.id === n) ?? t[0], f = s(u.label), p = !!c, m = /* @__PURE__ */ K(T, {
		role: "radiogroup",
		"aria-label": e || s(mg.color),
		sx: {
			display: "flex",
			flexWrap: "wrap",
			gap: 1,
			maxWidth: 320
		},
		children: t.map((e) => /* @__PURE__ */ K(hg, {
			swatch: e,
			selected: n === e.id,
			resolveColor: i,
			size: a,
			onSelect: () => {
				r(e.id), l(null);
			}
		}, e.id))
	});
	return o === "inline" ? /* @__PURE__ */ q(B, {
		spacing: .75,
		children: [e && /* @__PURE__ */ K(U, {
			variant: "caption",
			color: "text.secondary",
			fontWeight: 600,
			children: e
		}), m]
	}) : /* @__PURE__ */ q(Xe, { children: [/* @__PURE__ */ q(E, {
		size: "small",
		variant: "outlined",
		onClick: (e) => l(e.currentTarget),
		"aria-haspopup": "listbox",
		"aria-expanded": p,
		"aria-label": e ? s(mg.labeledColor, {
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
			/* @__PURE__ */ K(T, {
				"aria-hidden": !0,
				sx: {
					width: a,
					height: a,
					borderRadius: "50%",
					bgcolor: u.hex,
					boxShadow: (e) => `inset 0 0 0 1px ${e.palette.mode === "dark" ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.12)"}`
				}
			}),
			e && /* @__PURE__ */ K(U, {
				variant: "body2",
				component: "span",
				color: "text.secondary",
				sx: { display: {
					xs: "none",
					sm: "inline"
				} },
				children: e
			}),
			/* @__PURE__ */ K(Lt, {
				fontSize: "small",
				sx: {
					color: "text.secondary",
					ml: -.25
				}
			})
		]
	}), /* @__PURE__ */ K(de, {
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
function _g(e = "") {
	return {
		contentType: "",
		pathRegex: "",
		packageNamePrefix: "",
		stepId: e
	};
}
function vg() {
	return `listener-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function yg(e, t = "") {
	return (e ?? []).map((e, t) => ({
		...e,
		clientKey: e.id || `existing-listener-${t}`
	}));
}
// crafterwf-widget-bundle/utils/contentTypeLabel.ts
function bg(e) {
	let t = e.split("/").filter(Boolean);
	if (t.length === 0) return e;
	let n = t[t.length - 1].replace(/[-_]/g, " "), r = n.charAt(0).toUpperCase() + n.slice(1);
	return t.length > 1 ? `${r} (${t[0].charAt(0).toUpperCase() + t[0].slice(1)})` : r;
}
// crafterwf-widget-bundle/components/projectTools/WorkflowEventListenersSection.tsx
var xg = "*", Sg = W({
	intro: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.intro",
		defaultMessage: "On matching create or edit events, attach content to a package (created when needed) and move it to the selected step. If no Edit listeners are configured, Create listeners also run when content is saved."
	},
	createTab: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.createTab",
		defaultMessage: "Create ({count})"
	},
	editTab: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.editTab",
		defaultMessage: "Edit ({count})"
	},
	addListener: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.addListener",
		defaultMessage: "Add listener"
	},
	noCreateListeners: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.noCreateListeners",
		defaultMessage: "No create listeners configured."
	},
	noEditListeners: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.noEditListeners",
		defaultMessage: "No edit listeners configured."
	},
	anyContentType: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.anyContentType",
		defaultMessage: "Any content type"
	},
	contentType: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.contentType",
		defaultMessage: "Content type"
	},
	pathRegex: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.pathRegex",
		defaultMessage: "Path regex"
	},
	pathRegexHelper: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.pathRegexHelper",
		defaultMessage: "Java regex; leave empty to match any path"
	},
	packageNamePrefix: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.packageNamePrefix",
		defaultMessage: "Package name prefix"
	},
	packageNamePrefixHelper: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.packageNamePrefixHelper",
		defaultMessage: "Used when creating a new package"
	},
	targetStep: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.targetStep",
		defaultMessage: "Target step"
	},
	removeListener: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.removeListener",
		defaultMessage: "Remove listener"
	}
});
function Cg(e, t) {
	return t.find((t) => t.id === e) || t.find((t) => t.label === e) || {
		id: e,
		label: e.startsWith("/") ? bg(e) : e
	};
}
var wg = ({ steps: e, createListeners: t, editListeners: r, onCreateListenersChange: i, onEditListenersChange: a }) => {
	let o = iu(), { formatMessage: c } = G(), [f, p] = d("create"), [m, h] = d([]), g = e[0]?.id || "", _ = u(i), v = u(a);
	s(() => {
		_.current = i, v.current = a;
	}), s(() => {
		if (!o) return;
		let e = Rt(o).subscribe({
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
				let t = Cg(e.contentType, m);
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
		name: e.name?.trim() || e.id || c(Z.step)
	})), [e, c]), b = f === "create" ? t : r, x = f === "create" ? i : a, C = () => {
		x([...b, {
			..._g(g),
			clientKey: vg()
		}]);
	}, w = (e) => {
		x(b.filter((t, n) => n !== e));
	}, D = (e, t) => {
		x(b.map((n, r) => r === e ? {
			...n,
			...t
		} : n));
	};
	return /* @__PURE__ */ q(B, {
		spacing: 1.5,
		sx: { flexShrink: 0 },
		children: [
			/* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				children: c(Sg.intro)
			}),
			/* @__PURE__ */ q(we, {
				value: f,
				onChange: (e, t) => p(t),
				children: [/* @__PURE__ */ K(ge, {
					value: "create",
					label: c(Sg.createTab, { count: t.length })
				}), /* @__PURE__ */ K(ge, {
					value: "edit",
					label: c(Sg.editTab, { count: r.length })
				})]
			}),
			/* @__PURE__ */ K(T, {
				sx: {
					display: "flex",
					justifyContent: "flex-end"
				},
				children: /* @__PURE__ */ K(E, {
					size: "small",
					startIcon: /* @__PURE__ */ K(Pt, {}),
					onClick: C,
					children: c(Sg.addListener)
				})
			}),
			/* @__PURE__ */ q(B, {
				spacing: 1.25,
				children: [b.length === 0 && /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					children: c(f === "create" ? Sg.noCreateListeners : Sg.noEditListeners)
				}), b.map((e, t) => /* @__PURE__ */ q(T, {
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
						/* @__PURE__ */ K(S, {
							size: "small",
							options: [{
								id: xg,
								label: c(Sg.anyContentType)
							}, ...m],
							value: e.contentType ? Cg(e.contentType, m) : {
								id: xg,
								label: c(Sg.anyContentType)
							},
							onChange: (e, n) => D(t, { contentType: n?.id === xg ? "" : n?.id || "" }),
							getOptionLabel: (e) => e.label || e.id,
							isOptionEqualToValue: (e, t) => e.id === t.id,
							renderOption: (e, t) => /* @__PURE__ */ n("li", {
								...e,
								key: t.id
							}, /* @__PURE__ */ q(B, {
								spacing: 0,
								children: [/* @__PURE__ */ K(U, {
									variant: "body2",
									children: t.label
								}), t.id !== xg && t.id !== t.label && /* @__PURE__ */ K(U, {
									variant: "caption",
									color: "text.secondary",
									children: t.id
								})]
							})),
							renderInput: (e) => /* @__PURE__ */ K(Te, {
								...e,
								label: c(Sg.contentType)
							})
						}),
						/* @__PURE__ */ K(Te, {
							size: "small",
							label: c(Sg.pathRegex),
							placeholder: "^/site/website/.*",
							value: e.pathRegex,
							onChange: (e) => D(t, { pathRegex: e.target.value }),
							helperText: c(Sg.pathRegexHelper)
						}),
						/* @__PURE__ */ K(Te, {
							size: "small",
							label: c(Sg.packageNamePrefix),
							required: !0,
							value: e.packageNamePrefix,
							onChange: (e) => D(t, { packageNamePrefix: e.target.value }),
							helperText: c(Sg.packageNamePrefixHelper)
						}),
						/* @__PURE__ */ q(ne, {
							size: "small",
							required: !0,
							children: [/* @__PURE__ */ K(ae, {
								id: `listener-step-${e.clientKey}`,
								children: c(Sg.targetStep)
							}), /* @__PURE__ */ K(he, {
								labelId: `listener-step-${e.clientKey}`,
								label: c(Sg.targetStep),
								value: e.stepId || "",
								onChange: (e) => D(t, { stepId: e.target.value }),
								children: y.map((e) => /* @__PURE__ */ K(le, {
									value: e.id,
									children: e.name
								}, e.id))
							})]
						}),
						/* @__PURE__ */ K(R, {
							"aria-label": c(Sg.removeListener),
							onClick: () => w(t),
							sx: { mt: {
								xs: 0,
								md: .5
							} },
							children: /* @__PURE__ */ K(Qe, {})
						})
					]
				}, e.clientKey))]
			})
		]
	});
}, Tg = W({
	dialogTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.dialogTitle",
		defaultMessage: "Step rules — {stepName}"
	},
	rolesHeading: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.rolesHeading",
		defaultMessage: "Roles"
	},
	rolesHint: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.rolesHint",
		defaultMessage: "Controls which Studio groups can move a package into this step."
	},
	allRoles: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.allRoles",
		defaultMessage: "All roles"
	},
	includeRoles: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.includeRoles",
		defaultMessage: "Include only these roles"
	},
	excludeRoles: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.excludeRoles",
		defaultMessage: "Exclude these roles"
	},
	allowedRoles: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.allowedRoles",
		defaultMessage: "Allowed roles"
	},
	excludedRoles: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.excludedRoles",
		defaultMessage: "Excluded roles"
	},
	selectGroups: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.selectGroups",
		defaultMessage: "Select Studio groups"
	},
	contentHeading: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentHeading",
		defaultMessage: "Content"
	},
	contentHint: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentHint",
		defaultMessage: "Every content item attached to the package must match at least one path pattern or content type when restricted."
	},
	allContent: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.allContent",
		defaultMessage: "All content"
	},
	matchingContentOnly: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.matchingContentOnly",
		defaultMessage: "Only matching paths or content types"
	},
	pathPatterns: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.pathPatterns",
		defaultMessage: "Path patterns"
	},
	pathPatternsHelp: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.pathPatternsHelp",
		defaultMessage: "One pattern per line. Use * and ** wildcards."
	},
	contentTypes: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentTypes",
		defaultMessage: "Content types"
	},
	contentTypesHelp: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentTypesHelp",
		defaultMessage: "One content type per line (e.g. /page/article)."
	},
	apply: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.apply",
		defaultMessage: "Apply"
	}
}), Eg = ({ open: e, stepName: t, roleRule: r, contentRule: i, onClose: a, onSave: o }) => {
	let { formatMessage: c } = G(), [u, f] = d("all"), [p, m] = d([]), [h, g] = d("all"), [_, v] = d(""), [y, b] = d(""), [x, C] = d([]);
	s(() => {
		if (!e) return;
		let t = r ?? _f(), n = i ?? vf();
		f(t.mode), m(t.roles ?? []), g(n.mode), v((n.pathPatterns ?? []).join("\n")), b((n.contentTypes ?? []).join("\n"));
	}, [
		e,
		r,
		i
	]), s(() => {
		e && zt({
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
	return /* @__PURE__ */ q(N, {
		open: e,
		onClose: a,
		maxWidth: "sm",
		fullWidth: !0,
		children: [
			/* @__PURE__ */ K(te, { children: c(Tg.dialogTitle, { stepName: t }) }),
			/* @__PURE__ */ K(F, {
				dividers: !0,
				children: /* @__PURE__ */ q(B, {
					spacing: 2.5,
					children: [/* @__PURE__ */ q(T, { children: [
						/* @__PURE__ */ K(U, {
							variant: "subtitle2",
							fontWeight: 600,
							gutterBottom: !0,
							children: c(Tg.rolesHeading)
						}),
						/* @__PURE__ */ K(U, {
							variant: "body2",
							color: "text.secondary",
							sx: { mb: 1 },
							children: c(Tg.rolesHint)
						}),
						/* @__PURE__ */ K(ne, {
							component: "fieldset",
							variant: "standard",
							children: /* @__PURE__ */ q(me, {
								value: u,
								onChange: (e) => f(e.target.value),
								children: [
									/* @__PURE__ */ K(L, {
										value: "all",
										control: /* @__PURE__ */ K(pe, { size: "small" }),
										label: c(Tg.allRoles)
									}),
									/* @__PURE__ */ K(L, {
										value: "include",
										control: /* @__PURE__ */ K(pe, { size: "small" }),
										label: c(Tg.includeRoles)
									}),
									/* @__PURE__ */ K(L, {
										value: "exclude",
										control: /* @__PURE__ */ K(pe, { size: "small" }),
										label: c(Tg.excludeRoles)
									})
								]
							})
						}),
						u !== "all" && /* @__PURE__ */ K(S, {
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
							renderInput: (e) => /* @__PURE__ */ K(Te, {
								...e,
								label: c(u === "include" ? Tg.allowedRoles : Tg.excludedRoles),
								placeholder: c(Tg.selectGroups),
								size: "small",
								sx: { mt: 1 }
							})
						})
					] }), /* @__PURE__ */ q(T, { children: [
						/* @__PURE__ */ K(U, {
							variant: "subtitle2",
							fontWeight: 600,
							gutterBottom: !0,
							children: c(Tg.contentHeading)
						}),
						/* @__PURE__ */ K(U, {
							variant: "body2",
							color: "text.secondary",
							sx: { mb: 1 },
							children: c(Tg.contentHint)
						}),
						/* @__PURE__ */ K(ne, {
							component: "fieldset",
							variant: "standard",
							children: /* @__PURE__ */ q(me, {
								value: h,
								onChange: (e) => g(e.target.value),
								children: [/* @__PURE__ */ K(L, {
									value: "all",
									control: /* @__PURE__ */ K(pe, { size: "small" }),
									label: c(Tg.allContent)
								}), /* @__PURE__ */ K(L, {
									value: "any",
									control: /* @__PURE__ */ K(pe, { size: "small" }),
									label: c(Tg.matchingContentOnly)
								})]
							})
						}),
						h === "any" && /* @__PURE__ */ q(B, {
							spacing: 1.5,
							sx: { mt: 1 },
							children: [/* @__PURE__ */ K(Te, {
								label: c(Tg.pathPatterns),
								value: _,
								onChange: (e) => v(e.target.value),
								multiline: !0,
								minRows: 3,
								placeholder: "/site/website/**\n/static-assets/images/**",
								helperText: c(Tg.pathPatternsHelp),
								fullWidth: !0,
								size: "small"
							}), /* @__PURE__ */ K(Te, {
								label: c(Tg.contentTypes),
								value: y,
								onChange: (e) => b(e.target.value),
								multiline: !0,
								minRows: 2,
								placeholder: "/page/home\n/component/hero",
								helperText: c(Tg.contentTypesHelp),
								fullWidth: !0,
								size: "small"
							})]
						})
					] })]
				})
			}),
			/* @__PURE__ */ q(P, { children: [/* @__PURE__ */ K(E, {
				onClick: a,
				children: c(Z.cancel)
			}), /* @__PURE__ */ K(E, {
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
				children: c(Tg.apply)
			})] })
		]
	});
};
// node_modules/classcat/index.js
function Dg(e) {
	if (typeof e == "string" || typeof e == "number") return "" + e;
	let t = "";
	if (Array.isArray(e)) for (let n = 0, r; n < e.length; n++) (r = Dg(e[n])) !== "" && (t += (t && " ") + r);
	else for (let n in e) e[n] && (t += (t && " ") + n);
	return t;
}
// node_modules/d3-dispatch/dist/d3-dispatch.mjs
var Og = { value: () => {} };
function kg() {
	for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
		if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw Error("illegal type: " + r);
		n[r] = [];
	}
	return new Ag(n);
}
function Ag(e) {
	this._ = e;
}
function jg(e, t) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var n = "", r = e.indexOf(".");
		if (r >= 0 && (n = e.slice(r + 1), e = e.slice(0, r)), e && !t.hasOwnProperty(e)) throw Error("unknown type: " + e);
		return {
			type: e,
			name: n
		};
	});
}
Ag.prototype = kg.prototype = {
	constructor: Ag,
	on: function(e, t) {
		var n = this._, r = jg(e + "", n), i, a = -1, o = r.length;
		if (arguments.length < 2) {
			for (; ++a < o;) if ((i = (e = r[a]).type) && (i = Mg(n[i], e.name))) return i;
		} else {
			if (t != null && typeof t != "function") throw Error("invalid callback: " + t);
			for (; ++a < o;) if (i = (e = r[a]).type) n[i] = Ng(n[i], e.name, t);
			else if (t == null) for (i in n) n[i] = Ng(n[i], e.name, null);
			return this;
		}
	},
	copy: function() {
		var e = {}, t = this._;
		for (var n in t) e[n] = t[n].slice();
		return new Ag(e);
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
function Mg(e, t) {
	for (var n = 0, r = e.length, i; n < r; ++n) if ((i = e[n]).name === t) return i.value;
}
function Ng(e, t, n) {
	for (var r = 0, i = e.length; r < i; ++r) if (e[r].name === t) {
		e[r] = Og, e = e.slice(0, r).concat(e.slice(r + 1));
		break;
	}
	return n != null && e.push({
		name: t,
		value: n
	}), e;
}
// node_modules/d3-selection/dist/d3-selection.mjs
var Pg = "http://www.w3.org/1999/xhtml", Fg = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: Pg,
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
function Ig(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Fg.hasOwnProperty(t) ? {
		space: Fg[t],
		local: e
	} : e;
}
function Lg(e) {
	return function() {
		var t = this.ownerDocument, n = this.namespaceURI;
		return n === Pg && t.documentElement.namespaceURI === Pg ? t.createElement(e) : t.createElementNS(n, e);
	};
}
function Rg(e) {
	return function() {
		return this.ownerDocument.createElementNS(e.space, e.local);
	};
}
function zg(e) {
	var t = Ig(e);
	return (t.local ? Rg : Lg)(t);
}
function Bg() {}
function Vg(e) {
	return e == null ? Bg : function() {
		return this.querySelector(e);
	};
}
function Hg(e) {
	typeof e != "function" && (e = Vg(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
	return new A1(r, this._parents);
}
function Ug(e) {
	return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Wg() {
	return [];
}
function Gg(e) {
	return e == null ? Wg : function() {
		return this.querySelectorAll(e);
	};
}
function Kg(e) {
	return function() {
		return Ug(e.apply(this, arguments));
	};
}
function qg(e) {
	e = typeof e == "function" ? Kg(e) : Gg(e);
	for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
	return new A1(r, i);
}
function Jg(e) {
	return function() {
		return this.matches(e);
	};
}
function Yg(e) {
	return function(t) {
		return t.matches(e);
	};
}
var Xg = Array.prototype.find;
function Zg(e) {
	return function() {
		return Xg.call(this.children, e);
	};
}
function Qg() {
	return this.firstElementChild;
}
function $g(e) {
	return this.select(e == null ? Qg : Zg(typeof e == "function" ? e : Yg(e)));
}
var e_ = Array.prototype.filter;
function t_() {
	return Array.from(this.children);
}
function n_(e) {
	return function() {
		return e_.call(this.children, e);
	};
}
function r_(e) {
	return this.selectAll(e == null ? t_ : n_(typeof e == "function" ? e : Yg(e)));
}
function i_(e) {
	typeof e != "function" && (e = Jg(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new A1(r, this._parents);
}
function a_(e) {
	return Array(e.length);
}
function o_() {
	return new A1(this._enter || this._groups.map(a_), this._parents);
}
function s_(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
s_.prototype = {
	constructor: s_,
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
function c_(e) {
	return function() {
		return e;
	};
}
function l_(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new s_(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function u_(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new s_(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function d_(e) {
	return e.__data__;
}
function f_(e, t) {
	if (!arguments.length) return Array.from(this, d_);
	var n = t ? u_ : l_, r = this._parents, i = this._groups;
	typeof e != "function" && (e = c_(e));
	for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
		var u = r[l], d = i[l], f = d.length, p = p_(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
		n(u, d, h, g, c[l] = Array(f), p, t);
		for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
			for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
			y._next = b || null;
		}
	}
	return o = new A1(o, r), o._enter = s, o._exit = c, o;
}
function p_(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function m_() {
	return new A1(this._exit || this._groups.map(a_), this._parents);
}
function h_(e, t, n) {
	var r = this.enter(), i = this, a = this.exit();
	return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
}
function g_(e) {
	for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
	for (; c < i; ++c) s[c] = n[c];
	return new A1(s, this._parents);
}
function __() {
	for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
	return this;
}
function v_(e) {
	e ||= y_;
	function t(t, n) {
		return t && n ? e(t.__data__, n.__data__) : !t - !n;
	}
	for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
		for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
		c.sort(t);
	}
	return new A1(i, this._parents).order();
}
function y_(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function b_() {
	var e = arguments[0];
	return arguments[0] = this, e.apply(null, arguments), this;
}
function x_() {
	return Array.from(this);
}
function S_() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
		var o = r[i];
		if (o) return o;
	}
	return null;
}
function C_() {
	let e = 0;
	for (let t of this) ++e;
	return e;
}
function w_() {
	return !this.node();
}
function T_(e) {
	for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
	return this;
}
function E_(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function D_(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function O_(e, t) {
	return function() {
		this.setAttribute(e, t);
	};
}
function k_(e, t) {
	return function() {
		this.setAttributeNS(e.space, e.local, t);
	};
}
function A_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
	};
}
function j_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
	};
}
function M_(e, t) {
	var n = Ig(e);
	if (arguments.length < 2) {
		var r = this.node();
		return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
	}
	return this.each((t == null ? n.local ? D_ : E_ : typeof t == "function" ? n.local ? j_ : A_ : n.local ? k_ : O_)(n, t));
}
function N_(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function P_(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function F_(e, t, n) {
	return function() {
		this.style.setProperty(e, t, n);
	};
}
function I_(e, t, n) {
	return function() {
		var r = t.apply(this, arguments);
		r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
	};
}
function L_(e, t, n) {
	return arguments.length > 1 ? this.each((t == null ? P_ : typeof t == "function" ? I_ : F_)(e, t, n ?? "")) : R_(this.node(), e);
}
function R_(e, t) {
	return e.style.getPropertyValue(t) || N_(e).getComputedStyle(e, null).getPropertyValue(t);
}
function z_(e) {
	return function() {
		delete this[e];
	};
}
function B_(e, t) {
	return function() {
		this[e] = t;
	};
}
function V_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? delete this[e] : this[e] = n;
	};
}
function H_(e, t) {
	return arguments.length > 1 ? this.each((t == null ? z_ : typeof t == "function" ? V_ : B_)(e, t)) : this.node()[e];
}
function U_(e) {
	return e.trim().split(/^|\s+/);
}
function W_(e) {
	return e.classList || new G_(e);
}
function G_(e) {
	this._node = e, this._names = U_(e.getAttribute("class") || "");
}
G_.prototype = {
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
function K_(e, t) {
	for (var n = W_(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function q_(e, t) {
	for (var n = W_(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function J_(e) {
	return function() {
		K_(this, e);
	};
}
function Y_(e) {
	return function() {
		q_(this, e);
	};
}
function X_(e, t) {
	return function() {
		(t.apply(this, arguments) ? K_ : q_)(this, e);
	};
}
function Z_(e, t) {
	var n = U_(e + "");
	if (arguments.length < 2) {
		for (var r = W_(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
		return !0;
	}
	return this.each((typeof t == "function" ? X_ : t ? J_ : Y_)(n, t));
}
function Q_() {
	this.textContent = "";
}
function $_(e) {
	return function() {
		this.textContent = e;
	};
}
function e1(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.textContent = t ?? "";
	};
}
function t1(e) {
	return arguments.length ? this.each(e == null ? Q_ : (typeof e == "function" ? e1 : $_)(e)) : this.node().textContent;
}
function n1() {
	this.innerHTML = "";
}
function r1(e) {
	return function() {
		this.innerHTML = e;
	};
}
function i1(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.innerHTML = t ?? "";
	};
}
function a1(e) {
	return arguments.length ? this.each(e == null ? n1 : (typeof e == "function" ? i1 : r1)(e)) : this.node().innerHTML;
}
function o1() {
	this.nextSibling && this.parentNode.appendChild(this);
}
function s1() {
	return this.each(o1);
}
function c1() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function l1() {
	return this.each(c1);
}
function u1(e) {
	var t = typeof e == "function" ? e : zg(e);
	return this.select(function() {
		return this.appendChild(t.apply(this, arguments));
	});
}
function d1() {
	return null;
}
function f1(e, t) {
	var n = typeof e == "function" ? e : zg(e), r = t == null ? d1 : typeof t == "function" ? t : Vg(t);
	return this.select(function() {
		return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
	});
}
function p1() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
function m1() {
	return this.each(p1);
}
function h1() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function g1() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function _1(e) {
	return this.select(e ? g1 : h1);
}
function v1(e) {
	return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function y1(e) {
	return function(t) {
		e.call(this, t, this.__data__);
	};
}
function b1(e) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var t = "", n = e.indexOf(".");
		return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
			type: e,
			name: t
		};
	});
}
function x1(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function S1(e, t, n) {
	return function() {
		var r = this.__on, i, a = y1(t);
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
function C1(e, t, n) {
	var r = b1(e + ""), i, a = r.length, o;
	if (arguments.length < 2) {
		var s = this.node().__on;
		if (s) {
			for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
		}
	} else {
		for (s = t ? S1 : x1, i = 0; i < a; ++i) this.each(s(r[i], t, n));
		return this;
	}
}
function w1(e, t, n) {
	var r = N_(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function T1(e, t) {
	return function() {
		return w1(this, e, t);
	};
}
function E1(e, t) {
	return function() {
		return w1(this, e, t.apply(this, arguments));
	};
}
function D1(e, t) {
	return this.each((typeof t == "function" ? E1 : T1)(e, t));
}
function* O1() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
}
var k1 = [null];
function A1(e, t) {
	this._groups = e, this._parents = t;
}
function j1() {
	return new A1([[document.documentElement]], k1);
}
function M1() {
	return this;
}
A1.prototype = j1.prototype = {
	constructor: A1,
	select: Hg,
	selectAll: qg,
	selectChild: $g,
	selectChildren: r_,
	filter: i_,
	data: f_,
	enter: o_,
	exit: m_,
	join: h_,
	merge: g_,
	selection: M1,
	order: __,
	sort: v_,
	call: b_,
	nodes: x_,
	node: S_,
	size: C_,
	empty: w_,
	each: T_,
	attr: M_,
	style: L_,
	property: H_,
	classed: Z_,
	text: t1,
	html: a1,
	raise: s1,
	lower: l1,
	append: u1,
	insert: f1,
	remove: m1,
	clone: _1,
	datum: v1,
	on: C1,
	dispatch: D1,
	[Symbol.iterator]: O1
};
function N1(e) {
	return typeof e == "string" ? new A1([[document.querySelector(e)]], [document.documentElement]) : new A1([[e]], k1);
}
var P1 = 0;
function F1() {
	return new I1();
}
function I1() {
	this._ = "@" + (++P1).toString(36);
}
I1.prototype = F1.prototype = {
	constructor: I1,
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
function L1(e) {
	let t;
	for (; t = e.sourceEvent;) e = t;
	return e;
}
function R1(e, t) {
	if (e = L1(e), t === void 0 && (t = e.currentTarget), t) {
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
var z1 = { passive: !1 }, B1 = {
	capture: !0,
	passive: !1
};
function V1(e) {
	e.stopImmediatePropagation();
}
function H1(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function U1(e) {
	var t = e.document.documentElement, n = N1(e).on("dragstart.drag", H1, B1);
	"onselectstart" in t ? n.on("selectstart.drag", H1, B1) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function W1(e, t) {
	var n = e.document.documentElement, r = N1(e).on("dragstart.drag", null);
	t && (r.on("click.drag", H1, B1), setTimeout(function() {
		r.on("click.drag", null);
	}, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
var G1 = (e) => () => e;
function K1(e, { sourceEvent: t, subject: n, target: r, identifier: i, active: a, x: o, y: s, dx: c, dy: l, dispatch: u }) {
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
K1.prototype.on = function() {
	var e = this._.on.apply(this._, arguments);
	return e === this._ ? this : e;
};
function q1(e) {
	return !e.ctrlKey && !e.button;
}
function J1() {
	return this.parentNode;
}
function Y1(e, t) {
	return t ?? {
		x: e.x,
		y: e.y
	};
}
function X1() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Z1() {
	var e = q1, t = J1, n = Y1, r = X1, i = {}, a = kg("start", "drag", "end"), o = 0, s, c, l, u, d = 0;
	function f(e) {
		e.on("mousedown.drag", p).filter(r).on("touchstart.drag", g).on("touchmove.drag", _, z1).on("touchend.drag touchcancel.drag", v).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	function p(n, r) {
		if (!u && e.call(this, n, r)) {
			var i = y(this, t.call(this, n, r), n, r, "mouse");
			i && (N1(n.view).on("mousemove.drag", m, B1).on("mouseup.drag", h, B1), U1(n.view), V1(n), l = !1, s = n.clientX, c = n.clientY, i("start", n));
		}
	}
	function m(e) {
		if (H1(e), !l) {
			var t = e.clientX - s, n = e.clientY - c;
			l = t * t + n * n > d;
		}
		i.mouse("drag", e);
	}
	function h(e) {
		N1(e.view).on("mousemove.drag mouseup.drag", null), W1(e.view, l), H1(e), i.mouse("end", e);
	}
	function g(n, r) {
		if (e.call(this, n, r)) for (var i = n.changedTouches, a = t.call(this, n, r), o = i.length, s = 0, c; s < o; ++s) (c = y(this, a, n, r, i[s].identifier, i[s])) && (V1(n), c("start", n, i[s]));
	}
	function _(e) {
		for (var t = e.changedTouches, n = t.length, r = 0, a; r < n; ++r) (a = i[t[r].identifier]) && (H1(e), a("drag", e, t[r]));
	}
	function v(e) {
		var t = e.changedTouches, n = t.length, r, a;
		for (u && clearTimeout(u), u = setTimeout(function() {
			u = null;
		}, 500), r = 0; r < n; ++r) (a = i[t[r].identifier]) && (V1(e), a("end", e, t[r]));
	}
	function y(e, t, r, s, c, l) {
		var u = a.copy(), d = R1(l || r, t), p, m, h;
		if ((h = n.call(e, new K1("beforestart", {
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
				case "drag": d = R1(l || a, t), _ = o;
			}
			u.call(r, e, new K1(r, {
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
		return arguments.length ? (e = typeof t == "function" ? t : G1(!!t), f) : e;
	}, f.container = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : G1(e), f) : t;
	}, f.subject = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : G1(e), f) : n;
	}, f.touchable = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : G1(!!e), f) : r;
	}, f.on = function() {
		var e = a.on.apply(a, arguments);
		return e === a ? f : e;
	}, f.clickDistance = function(e) {
		return arguments.length ? (d = (e = +e) * e, f) : Math.sqrt(d);
	}, f;
}
// node_modules/d3-color/dist/d3-color.mjs
function Q1(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function $1(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
function e0() {}
var t0 = .7, n0 = 1 / t0, r0 = "\\s*([+-]?\\d+)\\s*", i0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", a0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", o0 = /^#([0-9a-f]{3,8})$/, s0 = RegExp(`^rgb\\(${r0},${r0},${r0}\\)$`), c0 = RegExp(`^rgb\\(${a0},${a0},${a0}\\)$`), l0 = RegExp(`^rgba\\(${r0},${r0},${r0},${i0}\\)$`), u0 = RegExp(`^rgba\\(${a0},${a0},${a0},${i0}\\)$`), d0 = RegExp(`^hsl\\(${i0},${a0},${a0}\\)$`), f0 = RegExp(`^hsla\\(${i0},${a0},${a0},${i0}\\)$`), p0 = {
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
Q1(e0, v0, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: m0,
	formatHex: m0,
	formatHex8: h0,
	formatHsl: g0,
	formatRgb: _0,
	toString: _0
});
function m0() {
	return this.rgb().formatHex();
}
function h0() {
	return this.rgb().formatHex8();
}
function g0() {
	return j0(this).formatHsl();
}
function _0() {
	return this.rgb().formatRgb();
}
function v0(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = o0.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? y0(t) : n === 3 ? new C0(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? b0(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? b0(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = s0.exec(e)) ? new C0(t[1], t[2], t[3], 1) : (t = c0.exec(e)) ? new C0(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = l0.exec(e)) ? b0(t[1], t[2], t[3], t[4]) : (t = u0.exec(e)) ? b0(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = d0.exec(e)) ? A0(t[1], t[2] / 100, t[3] / 100, 1) : (t = f0.exec(e)) ? A0(t[1], t[2] / 100, t[3] / 100, t[4]) : p0.hasOwnProperty(e) ? y0(p0[e]) : e === "transparent" ? new C0(NaN, NaN, NaN, 0) : null;
}
function y0(e) {
	return new C0(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function b0(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new C0(e, t, n, r);
}
function x0(e) {
	return e instanceof e0 || (e = v0(e)), e ? (e = e.rgb(), new C0(e.r, e.g, e.b, e.opacity)) : new C0();
}
function S0(e, t, n, r) {
	return arguments.length === 1 ? x0(e) : new C0(e, t, n, r ?? 1);
}
function C0(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
Q1(C0, S0, $1(e0, {
	brighter(e) {
		return e = e == null ? n0 : n0 ** +e, new C0(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? t0 : t0 ** +e, new C0(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new C0(O0(this.r), O0(this.g), O0(this.b), D0(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: w0,
	formatHex: w0,
	formatHex8: T0,
	formatRgb: E0,
	toString: E0
}));
function w0() {
	return `#${k0(this.r)}${k0(this.g)}${k0(this.b)}`;
}
function T0() {
	return `#${k0(this.r)}${k0(this.g)}${k0(this.b)}${k0((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function E0() {
	let e = D0(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${O0(this.r)}, ${O0(this.g)}, ${O0(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function D0(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function O0(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function k0(e) {
	return e = O0(e), (e < 16 ? "0" : "") + e.toString(16);
}
function A0(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new N0(e, t, n, r);
}
function j0(e) {
	if (e instanceof N0) return new N0(e.h, e.s, e.l, e.opacity);
	if (e instanceof e0 || (e = v0(e)), !e) return new N0();
	if (e instanceof N0) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new N0(o, s, c, e.opacity);
}
function M0(e, t, n, r) {
	return arguments.length === 1 ? j0(e) : new N0(e, t, n, r ?? 1);
}
function N0(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Q1(N0, M0, $1(e0, {
	brighter(e) {
		return e = e == null ? n0 : n0 ** +e, new N0(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? t0 : t0 ** +e, new N0(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new C0(I0(e >= 240 ? e - 240 : e + 120, i, r), I0(e, i, r), I0(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new N0(P0(this.h), F0(this.s), F0(this.l), D0(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = D0(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${P0(this.h)}, ${F0(this.s) * 100}%, ${F0(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function P0(e) {
	return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function F0(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function I0(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
var L0 = Math.PI / 180, R0 = 180 / Math.PI, z0 = 18, B0 = .96422, V0 = 1, H0 = .82521, U0 = 4 / 29, W0 = 6 / 29, G0 = 3 * W0 * W0, K0 = W0 * W0 * W0;
function q0(e) {
	if (e instanceof Y0) return new Y0(e.l, e.a, e.b, e.opacity);
	if (e instanceof nv) return rv(e);
	e instanceof C0 || (e = x0(e));
	var t = $0(e.r), n = $0(e.g), r = $0(e.b), i = X0((.2225045 * t + .7168786 * n + .0606169 * r) / V0), a, o;
	return t === n && n === r ? a = o = i : (a = X0((.4360747 * t + .3850649 * n + .1430804 * r) / B0), o = X0((.0139322 * t + .0971045 * n + .7141733 * r) / H0)), new Y0(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity);
}
function J0(e, t, n, r) {
	return arguments.length === 1 ? q0(e) : new Y0(e, t, n, r ?? 1);
}
function Y0(e, t, n, r) {
	this.l = +e, this.a = +t, this.b = +n, this.opacity = +r;
}
Q1(Y0, J0, $1(e0, {
	brighter(e) {
		return new Y0(this.l + z0 * (e ?? 1), this.a, this.b, this.opacity);
	},
	darker(e) {
		return new Y0(this.l - z0 * (e ?? 1), this.a, this.b, this.opacity);
	},
	rgb() {
		var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, n = isNaN(this.b) ? e : e - this.b / 200;
		return t = B0 * Z0(t), e = V0 * Z0(e), n = H0 * Z0(n), new C0(Q0(3.1338561 * t - 1.6168667 * e - .4906146 * n), Q0(-.9787684 * t + 1.9161415 * e + .033454 * n), Q0(.0719453 * t - .2289914 * e + 1.4052427 * n), this.opacity);
	}
}));
function X0(e) {
	return e > K0 ? e ** (1 / 3) : e / G0 + U0;
}
function Z0(e) {
	return e > W0 ? e * e * e : G0 * (e - U0);
}
function Q0(e) {
	return 255 * (e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055);
}
function $0(e) {
	return (e /= 255) <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function ev(e) {
	if (e instanceof nv) return new nv(e.h, e.c, e.l, e.opacity);
	if (e instanceof Y0 || (e = q0(e)), e.a === 0 && e.b === 0) return new nv(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
	var t = Math.atan2(e.b, e.a) * R0;
	return new nv(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function tv(e, t, n, r) {
	return arguments.length === 1 ? ev(e) : new nv(e, t, n, r ?? 1);
}
function nv(e, t, n, r) {
	this.h = +e, this.c = +t, this.l = +n, this.opacity = +r;
}
function rv(e) {
	if (isNaN(e.h)) return new Y0(e.l, 0, 0, e.opacity);
	var t = e.h * L0;
	return new Y0(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
Q1(nv, tv, $1(e0, {
	brighter(e) {
		return new nv(this.h, this.c, this.l + z0 * (e ?? 1), this.opacity);
	},
	darker(e) {
		return new nv(this.h, this.c, this.l - z0 * (e ?? 1), this.opacity);
	},
	rgb() {
		return rv(this).rgb();
	}
}));
var iv = -.14861, av = 1.78277, ov = -.29227, sv = -.90649, cv = 1.97294, lv = cv * sv, uv = cv * av, dv = av * ov - sv * iv;
function fv(e) {
	if (e instanceof mv) return new mv(e.h, e.s, e.l, e.opacity);
	e instanceof C0 || (e = x0(e));
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = (dv * r + lv * t - uv * n) / (dv + lv - uv), a = r - i, o = (cv * (n - i) - ov * a) / sv, s = Math.sqrt(o * o + a * a) / (cv * i * (1 - i)), c = s ? Math.atan2(o, a) * R0 - 120 : NaN;
	return new mv(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function pv(e, t, n, r) {
	return arguments.length === 1 ? fv(e) : new mv(e, t, n, r ?? 1);
}
function mv(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Q1(mv, pv, $1(e0, {
	brighter(e) {
		return e = e == null ? n0 : n0 ** +e, new mv(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? t0 : t0 ** +e, new mv(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = isNaN(this.h) ? 0 : (this.h + 120) * L0, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e), i = Math.sin(e);
		return new C0(255 * (t + n * (iv * r + av * i)), 255 * (t + n * (ov * r + sv * i)), 255 * (t + cv * r * n), this.opacity);
	}
}));
var hv = (e) => () => e;
function gv(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function _v(e, t, n) {
	return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
		return (e + r * t) ** +n;
	};
}
function vv(e, t) {
	var n = t - e;
	return n ? gv(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : hv(isNaN(e) ? t : e);
}
function yv(e) {
	return (e = +e) == 1 ? bv : function(t, n) {
		return n - t ? _v(t, n, e) : hv(isNaN(t) ? n : t);
	};
}
function bv(e, t) {
	var n = t - e;
	return n ? gv(e, n) : hv(isNaN(e) ? t : e);
}
var xv = (function e(t) {
	var n = yv(t);
	function r(e, t) {
		var r = n((e = S0(e)).r, (t = S0(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = bv(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
function Sv(e, t) {
	t ||= [];
	var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), i;
	return function(a) {
		for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
		return r;
	};
}
function Cv(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function wv(e, t) {
	for (var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, i = Array(r), a = Array(n), o = 0; o < r; ++o) i[o] = Nv(e[o], t[o]);
	for (; o < n; ++o) a[o] = t[o];
	return function(e) {
		for (o = 0; o < r; ++o) a[o] = i[o](e);
		return a;
	};
}
function Tv(e, t) {
	var n = /* @__PURE__ */ new Date();
	return e = +e, t = +t, function(r) {
		return n.setTime(e * (1 - r) + t * r), n;
	};
}
function Ev(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
function Dv(e, t) {
	var n = {}, r = {}, i;
	for (i in typeof e == "object" && e || (e = {}), typeof t == "object" && t || (t = {}), t) i in e ? n[i] = Nv(e[i], t[i]) : r[i] = t[i];
	return function(e) {
		for (i in n) r[i] = n[i](e);
		return r;
	};
}
var Ov = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, kv = new RegExp(Ov.source, "g");
function Av(e) {
	return function() {
		return e;
	};
}
function jv(e) {
	return function(t) {
		return e(t) + "";
	};
}
function Mv(e, t) {
	var n = Ov.lastIndex = kv.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = Ov.exec(e)) && (i = kv.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: Ev(r, i)
	})), n = kv.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? jv(c[0].x) : Av(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
function Nv(e, t) {
	var n = typeof t, r;
	return t == null || n === "boolean" ? hv(t) : (n === "number" ? Ev : n === "string" ? (r = v0(t)) ? (t = r, xv) : Mv : t instanceof v0 ? xv : t instanceof Date ? Tv : Cv(t) ? Sv : Array.isArray(t) ? wv : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Dv : Ev)(e, t);
}
var Pv = 180 / Math.PI, Fv = {
	translateX: 0,
	translateY: 0,
	rotate: 0,
	skewX: 0,
	scaleX: 1,
	scaleY: 1
};
function Iv(e, t, n, r, i, a) {
	var o, s, c;
	return (o = Math.sqrt(e * e + t * t)) && (e /= o, t /= o), (c = e * n + t * r) && (n -= e * c, r -= t * c), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, c /= s), e * r < t * n && (e = -e, t = -t, c = -c, o = -o), {
		translateX: i,
		translateY: a,
		rotate: Math.atan2(t, e) * Pv,
		skewX: Math.atan(c) * Pv,
		scaleX: o,
		scaleY: s
	};
}
var Lv;
function Rv(e) {
	let t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
	return t.isIdentity ? Fv : Iv(t.a, t.b, t.c, t.d, t.e, t.f);
}
function zv(e) {
	return e == null || (Lv ||= document.createElementNS("http://www.w3.org/2000/svg", "g"), Lv.setAttribute("transform", e), !(e = Lv.transform.baseVal.consolidate())) ? Fv : (e = e.matrix, Iv(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Bv(e, t, n, r) {
	function i(e) {
		return e.length ? e.pop() + " " : "";
	}
	function a(e, r, i, a, o, s) {
		if (e !== i || r !== a) {
			var c = o.push("translate(", null, t, null, n);
			s.push({
				i: c - 4,
				x: Ev(e, i)
			}, {
				i: c - 2,
				x: Ev(r, a)
			});
		} else (i || a) && o.push("translate(" + i + t + a + n);
	}
	function o(e, t, n, a) {
		e === t ? t && n.push(i(n) + "rotate(" + t + r) : (e - t > 180 ? t += 360 : t - e > 180 && (e += 360), a.push({
			i: n.push(i(n) + "rotate(", null, r) - 2,
			x: Ev(e, t)
		}));
	}
	function s(e, t, n, a) {
		e === t ? t && n.push(i(n) + "skewX(" + t + r) : a.push({
			i: n.push(i(n) + "skewX(", null, r) - 2,
			x: Ev(e, t)
		});
	}
	function c(e, t, n, r, a, o) {
		if (e !== n || t !== r) {
			var s = a.push(i(a) + "scale(", null, ",", null, ")");
			o.push({
				i: s - 4,
				x: Ev(e, n)
			}, {
				i: s - 2,
				x: Ev(t, r)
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
var Vv = Bv(Rv, "px, ", "px)", "deg)"), Hv = Bv(zv, ", ", ")", ")"), Uv = 1e-12;
function Wv(e) {
	return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Gv(e) {
	return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Kv(e) {
	return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var qv = (function e(t, n, r) {
	function i(e, i) {
		var a = e[0], o = e[1], s = e[2], c = i[0], l = i[1], u = i[2], d = c - a, f = l - o, p = d * d + f * f, m, h;
		if (p < Uv) h = Math.log(u / s) / t, m = function(e) {
			return [
				a + e * d,
				o + e * f,
				s * Math.exp(t * e * h)
			];
		};
		else {
			var g = Math.sqrt(p), _ = (u * u - s * s + r * p) / (2 * s * n * g), v = (u * u - s * s - r * p) / (2 * u * n * g), y = Math.log(Math.sqrt(_ * _ + 1) - _);
			h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t, m = function(e) {
				var r = e * h, i = Wv(y), c = s / (n * g) * (i * Kv(t * r + y) - Gv(y));
				return [
					a + c * d,
					o + c * f,
					s * i / Wv(t * r + y)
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
function Jv(e) {
	return (function t(n) {
		n = +n;
		function r(t, r) {
			var i = e((t = pv(t)).h, (r = pv(r)).h), a = bv(t.s, r.s), o = bv(t.l, r.l), s = bv(t.opacity, r.opacity);
			return function(e) {
				return t.h = i(e), t.s = a(e), t.l = o(e ** +n), t.opacity = s(e), t + "";
			};
		}
		return r.gamma = t, r;
	})(1);
}
Jv(vv), Jv(bv);
// node_modules/d3-timer/dist/d3-timer.mjs
var Yv = 0, Xv = 0, Zv = 0, Qv = 1e3, $v, ey, ty = 0, ny = 0, ry = 0, iy = typeof performance == "object" && performance.now ? performance : Date, ay = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
	setTimeout(e, 17);
};
function oy() {
	return ny ||= (ay(sy), iy.now() + ry);
}
function sy() {
	ny = 0;
}
function cy() {
	this._call = this._time = this._next = null;
}
cy.prototype = ly.prototype = {
	constructor: cy,
	restart: function(e, t, n) {
		if (typeof e != "function") throw TypeError("callback is not a function");
		n = (n == null ? oy() : +n) + (t == null ? 0 : +t), !this._next && ey !== this && (ey ? ey._next = this : $v = this, ey = this), this._call = e, this._time = n, my();
	},
	stop: function() {
		this._call && (this._call = null, this._time = 1e400, my());
	}
};
function ly(e, t, n) {
	var r = new cy();
	return r.restart(e, t, n), r;
}
function uy() {
	oy(), ++Yv;
	for (var e = $v, t; e;) (t = ny - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
	--Yv;
}
function dy() {
	ny = (ty = iy.now()) + ry, Yv = Xv = 0;
	try {
		uy();
	} finally {
		Yv = 0, py(), ny = 0;
	}
}
function fy() {
	var e = iy.now(), t = e - ty;
	t > Qv && (ry -= t, ty = e);
}
function py() {
	for (var e, t = $v, n, r = 1e400; t;) t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : $v = n);
	ey = e, my(r);
}
function my(e) {
	Yv || (Xv &&= clearTimeout(Xv), e - ny > 24 ? (e < 1e400 && (Xv = setTimeout(dy, Math.ceil(e - iy.now() - ry) + 1)), Zv &&= clearInterval(Zv)) : (Zv ||= (ty = iy.now(), setInterval(fy, Qv)), Yv = 1, ay(dy)));
}
function hy(e, t, n) {
	var r = new cy();
	return t = t == null ? 0 : +t, r.restart((n) => {
		r.stop(), e(n + t);
	}, t, n), r;
}
// node_modules/d3-ease/dist/d3-ease.mjs
function gy(e) {
	return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var _y = 3;
(function e(t) {
	t = +t;
	function n(e) {
		return e ** +t;
	}
	return n.exponent = e, n;
})(_y), (function e(t) {
	t = +t;
	function n(e) {
		return 1 - (1 - e) ** t;
	}
	return n.exponent = e, n;
})(_y), (function e(t) {
	t = +t;
	function n(e) {
		return ((e *= 2) <= 1 ? e ** +t : 2 - (2 - e) ** t) / 2;
	}
	return n.exponent = e, n;
})(_y);
function vy(e) {
	return (2 ** (-10 * e) - .0009765625) * 1.0009775171065494;
}
var yy = 4 / 11;
1 / yy / yy;
var by = 1.70158;
(function e(t) {
	t = +t;
	function n(e) {
		return (e = +e) * e * (t * (e - 1) + e);
	}
	return n.overshoot = e, n;
})(by), (function e(t) {
	t = +t;
	function n(e) {
		return --e * e * ((e + 1) * t + e) + 1;
	}
	return n.overshoot = e, n;
})(by), (function e(t) {
	t = +t;
	function n(e) {
		return ((e *= 2) < 1 ? e * e * ((t + 1) * e - t) : (e -= 2) * e * ((t + 1) * e + t) + 2) / 2;
	}
	return n.overshoot = e, n;
})(by);
var xy = 2 * Math.PI, Sy = 1, Cy = .3;
(function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= xy);
	function i(e) {
		return t * vy(- --e) * Math.sin((r - e) / n);
	}
	return i.amplitude = function(t) {
		return e(t, n * xy);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Sy, Cy), (function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= xy);
	function i(e) {
		return 1 - t * vy(e = +e) * Math.sin((e + r) / n);
	}
	return i.amplitude = function(t) {
		return e(t, n * xy);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Sy, Cy), (function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= xy);
	function i(e) {
		return ((e = e * 2 - 1) < 0 ? t * vy(-e) * Math.sin((r - e) / n) : 2 - t * vy(e) * Math.sin((r + e) / n)) / 2;
	}
	return i.amplitude = function(t) {
		return e(t, n * xy);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Sy, Cy);
// node_modules/d3-transition/dist/d3-transition.mjs
var wy = kg("start", "end", "cancel", "interrupt"), Ty = [], Ey = 0, Dy = 1, Oy = 2, ky = 3, Ay = 4, jy = 5, My = 6;
function Ny(e, t, n, r, i, a) {
	var o = e.__transition;
	if (!o) e.__transition = {};
	else if (n in o) return;
	Ly(e, n, {
		name: t,
		index: r,
		group: i,
		on: wy,
		tween: Ty,
		time: a.time,
		delay: a.delay,
		duration: a.duration,
		ease: a.ease,
		timer: null,
		state: Ey
	});
}
function Py(e, t) {
	var n = Iy(e, t);
	if (n.state > Ey) throw Error("too late; already scheduled");
	return n;
}
function Fy(e, t) {
	var n = Iy(e, t);
	if (n.state > ky) throw Error("too late; already running");
	return n;
}
function Iy(e, t) {
	var n = e.__transition;
	if (!n || !(n = n[t])) throw Error("transition not found");
	return n;
}
function Ly(e, t, n) {
	var r = e.__transition, i;
	r[t] = n, n.timer = ly(a, 0, n.time);
	function a(e) {
		n.state = Dy, n.timer.restart(o, n.delay, n.time), n.delay <= e && o(e - n.delay);
	}
	function o(a) {
		var l, u, d, f;
		if (n.state !== Dy) return c();
		for (l in r) if (f = r[l], f.name === n.name) {
			if (f.state === ky) return hy(o);
			f.state === Ay ? (f.state = My, f.timer.stop(), f.on.call("interrupt", e, e.__data__, f.index, f.group), delete r[l]) : +l < t && (f.state = My, f.timer.stop(), f.on.call("cancel", e, e.__data__, f.index, f.group), delete r[l]);
		}
		if (hy(function() {
			n.state === ky && (n.state = Ay, n.timer.restart(s, n.delay, n.time), s(a));
		}), n.state = Oy, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Oy) {
			for (n.state = ky, i = Array(d = n.tween.length), l = 0, u = -1; l < d; ++l) (f = n.tween[l].value.call(e, e.__data__, n.index, n.group)) && (i[++u] = f);
			i.length = u + 1;
		}
	}
	function s(t) {
		for (var r = t < n.duration ? n.ease.call(null, t / n.duration) : (n.timer.restart(c), n.state = jy, 1), a = -1, o = i.length; ++a < o;) i[a].call(e, r);
		n.state === jy && (n.on.call("end", e, e.__data__, n.index, n.group), c());
	}
	function c() {
		for (var i in n.state = My, n.timer.stop(), delete r[t], r) return;
		delete e.__transition;
	}
}
function Ry(e, t) {
	var n = e.__transition, r, i, a = !0, o;
	if (n) {
		for (o in t = t == null ? null : t + "", n) (r = n[o]).name === t ? (i = r.state > Oy && r.state < jy, r.state = My, r.timer.stop(), r.on.call(i ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[o]) : a = !1;
		a && delete e.__transition;
	}
}
function zy(e, t) {
	var n, r;
	return function() {
		var i = Fy(this, e), a = i.tween;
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
function By(e, t, n) {
	var r, i;
	if (typeof n != "function") throw Error();
	return function() {
		var a = Fy(this, e), o = a.tween;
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
function Vy(e, t) {
	var n = this._id;
	if (e += "", arguments.length < 2) {
		for (var r = Iy(this.node(), n).tween, i = 0, a = r.length, o; i < a; ++i) if ((o = r[i]).name === e) return o.value;
		return null;
	}
	return this.each((t == null ? zy : By)(n, e, t));
}
function Hy(e, t, n) {
	var r = e._id;
	return e.each(function() {
		var e = Fy(this, r);
		(e.value ||= {})[t] = n.apply(this, arguments);
	}), function(e) {
		return Iy(e, r).value[t];
	};
}
function Uy(e, t) {
	var n;
	return (typeof t == "number" ? Ev : t instanceof v0 ? xv : (n = v0(t)) ? (t = n, xv) : Mv)(e, t);
}
function Wy(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function Gy(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function Ky(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttribute(e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function qy(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttributeNS(e.space, e.local);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function Jy(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttribute(e) : (o = this.getAttribute(e), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function Yy(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttributeNS(e.space, e.local) : (o = this.getAttributeNS(e.space, e.local), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function Xy(e, t) {
	var n = Ig(e), r = n === "transform" ? Hv : Uy;
	return this.attrTween(e, typeof t == "function" ? (n.local ? Yy : Jy)(n, r, Hy(this, "attr." + e, t)) : t == null ? (n.local ? Gy : Wy)(n) : (n.local ? qy : Ky)(n, r, t));
}
function Zy(e, t) {
	return function(n) {
		this.setAttribute(e, t.call(this, n));
	};
}
function Qy(e, t) {
	return function(n) {
		this.setAttributeNS(e.space, e.local, t.call(this, n));
	};
}
function $y(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && Qy(e, i)), n;
	}
	return i._value = t, i;
}
function e2(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && Zy(e, i)), n;
	}
	return i._value = t, i;
}
function t2(e, t) {
	var n = "attr." + e;
	if (arguments.length < 2) return (n = this.tween(n)) && n._value;
	if (t == null) return this.tween(n, null);
	if (typeof t != "function") throw Error();
	var r = Ig(e);
	return this.tween(n, (r.local ? $y : e2)(r, t));
}
function n2(e, t) {
	return function() {
		Py(this, e).delay = +t.apply(this, arguments);
	};
}
function r2(e, t) {
	return t = +t, function() {
		Py(this, e).delay = t;
	};
}
function i2(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? n2 : r2)(t, e)) : Iy(this.node(), t).delay;
}
function a2(e, t) {
	return function() {
		Fy(this, e).duration = +t.apply(this, arguments);
	};
}
function o2(e, t) {
	return t = +t, function() {
		Fy(this, e).duration = t;
	};
}
function s2(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? a2 : o2)(t, e)) : Iy(this.node(), t).duration;
}
function c2(e, t) {
	if (typeof t != "function") throw Error();
	return function() {
		Fy(this, e).ease = t;
	};
}
function l2(e) {
	var t = this._id;
	return arguments.length ? this.each(c2(t, e)) : Iy(this.node(), t).ease;
}
function u2(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		if (typeof n != "function") throw Error();
		Fy(this, e).ease = n;
	};
}
function d2(e) {
	if (typeof e != "function") throw Error();
	return this.each(u2(this._id, e));
}
function f2(e) {
	typeof e != "function" && (e = Jg(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new V2(r, this._parents, this._name, this._id);
}
function p2(e) {
	if (e._id !== this._id) throw Error();
	for (var t = this._groups, n = e._groups, r = t.length, i = n.length, a = Math.min(r, i), o = Array(r), s = 0; s < a; ++s) for (var c = t[s], l = n[s], u = c.length, d = o[s] = Array(u), f, p = 0; p < u; ++p) (f = c[p] || l[p]) && (d[p] = f);
	for (; s < r; ++s) o[s] = t[s];
	return new V2(o, this._parents, this._name, this._id);
}
function m2(e) {
	return (e + "").trim().split(/^|\s+/).every(function(e) {
		var t = e.indexOf(".");
		return t >= 0 && (e = e.slice(0, t)), !e || e === "start";
	});
}
function h2(e, t, n) {
	var r, i, a = m2(t) ? Py : Fy;
	return function() {
		var o = a(this, e), s = o.on;
		s !== r && (i = (r = s).copy()).on(t, n), o.on = i;
	};
}
function g2(e, t) {
	var n = this._id;
	return arguments.length < 2 ? Iy(this.node(), n).on.on(e) : this.each(h2(n, e, t));
}
function _2(e) {
	return function() {
		var t = this.parentNode;
		for (var n in this.__transition) if (+n !== e) return;
		t && t.removeChild(this);
	};
}
function v2() {
	return this.on("end.remove", _2(this._id));
}
function y2(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = Vg(e));
	for (var r = this._groups, i = r.length, a = Array(i), o = 0; o < i; ++o) for (var s = r[o], c = s.length, l = a[o] = Array(c), u, d, f = 0; f < c; ++f) (u = s[f]) && (d = e.call(u, u.__data__, f, s)) && ("__data__" in u && (d.__data__ = u.__data__), l[f] = d, Ny(l[f], t, n, f, l, Iy(u, n)));
	return new V2(a, this._parents, t, n);
}
function b2(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = Gg(e));
	for (var r = this._groups, i = r.length, a = [], o = [], s = 0; s < i; ++s) for (var c = r[s], l = c.length, u, d = 0; d < l; ++d) if (u = c[d]) {
		for (var f = e.call(u, u.__data__, d, c), p, m = Iy(u, n), h = 0, g = f.length; h < g; ++h) (p = f[h]) && Ny(p, t, n, h, f, m);
		a.push(f), o.push(u);
	}
	return new V2(a, o, t, n);
}
var x2 = j1.prototype.constructor;
function S2() {
	return new x2(this._groups, this._parents);
}
function C2(e, t) {
	var n, r, i;
	return function() {
		var a = R_(this, e), o = (this.style.removeProperty(e), R_(this, e));
		return a === o ? null : a === n && o === r ? i : i = t(n = a, r = o);
	};
}
function w2(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function T2(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = R_(this, e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function E2(e, t, n) {
	var r, i, a;
	return function() {
		var o = R_(this, e), s = n(this), c = s + "";
		return s ?? (c = s = (this.style.removeProperty(e), R_(this, e))), o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s));
	};
}
function D2(e, t) {
	var n, r, i, a = "style." + t, o = "end." + a, s;
	return function() {
		var c = Fy(this, e), l = c.on, u = c.value[a] == null ? s ||= w2(t) : void 0;
		(l !== n || i !== u) && (r = (n = l).copy()).on(o, i = u), c.on = r;
	};
}
function O2(e, t, n) {
	var r = (e += "") == "transform" ? Vv : Uy;
	return t == null ? this.styleTween(e, C2(e, r)).on("end.style." + e, w2(e)) : typeof t == "function" ? this.styleTween(e, E2(e, r, Hy(this, "style." + e, t))).each(D2(this._id, e)) : this.styleTween(e, T2(e, r, t), n).on("end.style." + e, null);
}
function k2(e, t, n) {
	return function(r) {
		this.style.setProperty(e, t.call(this, r), n);
	};
}
function A2(e, t, n) {
	var r, i;
	function a() {
		var a = t.apply(this, arguments);
		return a !== i && (r = (i = a) && k2(e, a, n)), r;
	}
	return a._value = t, a;
}
function j2(e, t, n) {
	var r = "style." + (e += "");
	if (arguments.length < 2) return (r = this.tween(r)) && r._value;
	if (t == null) return this.tween(r, null);
	if (typeof t != "function") throw Error();
	return this.tween(r, A2(e, t, n ?? ""));
}
function M2(e) {
	return function() {
		this.textContent = e;
	};
}
function N2(e) {
	return function() {
		var t = e(this);
		this.textContent = t ?? "";
	};
}
function P2(e) {
	return this.tween("text", typeof e == "function" ? N2(Hy(this, "text", e)) : M2(e == null ? "" : e + ""));
}
function F2(e) {
	return function(t) {
		this.textContent = e.call(this, t);
	};
}
function I2(e) {
	var t, n;
	function r() {
		var r = e.apply(this, arguments);
		return r !== n && (t = (n = r) && F2(r)), t;
	}
	return r._value = e, r;
}
function L2(e) {
	var t = "text";
	if (arguments.length < 1) return (t = this.tween(t)) && t._value;
	if (e == null) return this.tween(t, null);
	if (typeof e != "function") throw Error();
	return this.tween(t, I2(e));
}
function R2() {
	for (var e = this._name, t = this._id, n = H2(), r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) if (c = o[l]) {
		var u = Iy(c, t);
		Ny(c, e, n, l, o, {
			time: u.time + u.delay + u.duration,
			delay: 0,
			duration: u.duration,
			ease: u.ease
		});
	}
	return new V2(r, this._parents, e, n);
}
function z2() {
	var e, t, n = this, r = n._id, i = n.size();
	return new Promise(function(a, o) {
		var s = { value: o }, c = { value: function() {
			--i === 0 && a();
		} };
		n.each(function() {
			var n = Fy(this, r), i = n.on;
			i !== e && (t = (e = i).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(c)), n.on = t;
		}), i === 0 && a();
	});
}
var B2 = 0;
function V2(e, t, n, r) {
	this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function H2() {
	return ++B2;
}
var U2 = j1.prototype;
V2.prototype = {
	constructor: V2,
	select: y2,
	selectAll: b2,
	selectChild: U2.selectChild,
	selectChildren: U2.selectChildren,
	filter: f2,
	merge: p2,
	selection: S2,
	transition: R2,
	call: U2.call,
	nodes: U2.nodes,
	node: U2.node,
	size: U2.size,
	empty: U2.empty,
	each: U2.each,
	on: g2,
	attr: Xy,
	attrTween: t2,
	style: O2,
	styleTween: j2,
	text: P2,
	textTween: L2,
	remove: v2,
	tween: Vy,
	delay: i2,
	duration: s2,
	ease: l2,
	easeVarying: d2,
	end: z2,
	[Symbol.iterator]: U2[Symbol.iterator]
};
var W2 = {
	time: null,
	delay: 0,
	duration: 250,
	ease: gy
};
function G2(e, t) {
	for (var n; !(n = e.__transition) || !(n = n[t]);) if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
	return n;
}
j1.prototype.interrupt = function(e) {
	return this.each(function() {
		Ry(this, e);
	});
}, j1.prototype.transition = function(e) {
	var t, n;
	e instanceof V2 ? (t = e._id, e = e._name) : (t = H2(), (n = W2).time = oy(), e = e == null ? null : e + "");
	for (var r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && Ny(c, e, t, l, o, n || G2(c, t));
	return new V2(r, this._parents, e, t);
};
// node_modules/d3-zoom/dist/d3-zoom.mjs
var K2 = (e) => () => e;
function q2(e, { sourceEvent: t, target: n, transform: r, dispatch: i }) {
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
function J2(e, t, n) {
	this.k = e, this.x = t, this.y = n;
}
J2.prototype = {
	constructor: J2,
	scale: function(e) {
		return e === 1 ? this : new J2(this.k * e, this.x, this.y);
	},
	translate: function(e, t) {
		return e === 0 & t === 0 ? this : new J2(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Y2 = new J2(1, 0, 0);
X2.prototype = J2.prototype;
function X2(e) {
	for (; !e.__zoom;) if (!(e = e.parentNode)) return Y2;
	return e.__zoom;
}
function Z2(e) {
	e.stopImmediatePropagation();
}
function Q2(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function $2(e) {
	return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function e4() {
	var e = this;
	return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function t4() {
	return this.__zoom || Y2;
}
function n4(e) {
	return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * (e.ctrlKey ? 10 : 1);
}
function r4() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function i4(e, t, n) {
	var r = e.invertX(t[0][0]) - n[0][0], i = e.invertX(t[1][0]) - n[1][0], a = e.invertY(t[0][1]) - n[0][1], o = e.invertY(t[1][1]) - n[1][1];
	return e.translate(i > r ? (r + i) / 2 : Math.min(0, r) || Math.max(0, i), o > a ? (a + o) / 2 : Math.min(0, a) || Math.max(0, o));
}
function a4() {
	var e = $2, t = e4, n = i4, r = n4, i = r4, a = [0, 1e400], o = [[-1e400, -1e400], [1e400, 1e400]], s = 250, c = qv, l = kg("start", "zoom", "end"), u, d, f, p = 500, m = 150, h = 0, g = 10;
	function _(e) {
		e.property("__zoom", t4).on("wheel.zoom", w, { passive: !1 }).on("mousedown.zoom", T).on("dblclick.zoom", E).filter(i).on("touchstart.zoom", D).on("touchmove.zoom", O).on("touchend.zoom touchcancel.zoom", k).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	_.transform = function(e, t, n, r) {
		var i = e.selection ? e.selection() : e;
		i.property("__zoom", t4), e === i ? i.interrupt().each(function() {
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
			return n(Y2.translate(c[0], c[1]).scale(s.k).translate(typeof r == "function" ? -r.apply(this, arguments) : -r, typeof i == "function" ? -i.apply(this, arguments) : -i), e, o);
		}, a, s);
	};
	function v(e, t) {
		return t = Math.max(a[0], Math.min(a[1], t)), t === e.k ? e : new J2(t, e.x, e.y);
	}
	function y(e, t, n) {
		var r = t[0] - n[0] * e.k, i = t[1] - n[1] * e.k;
		return r === e.x && i === e.y ? e : new J2(e.k, r, i);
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
					e = new J2(n, l[0] - t[0] * n, l[1] - t[1] * n);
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
			var t = N1(this.that).datum();
			l.call(e, this.that, new q2(e, {
				sourceEvent: this.sourceEvent,
				target: _,
				transform: this.that.__zoom,
				dispatch: l
			}), t);
		}
	};
	function w(t, ...i) {
		if (!e.apply(this, arguments)) return;
		var s = S(this, i).event(t), c = this.__zoom, l = Math.max(a[0], Math.min(a[1], c.k * 2 ** r.apply(this, arguments))), u = R1(t);
		if (s.wheel) (s.mouse[0][0] !== u[0] || s.mouse[0][1] !== u[1]) && (s.mouse[1] = c.invert(s.mouse[0] = u)), clearTimeout(s.wheel);
		else if (c.k === l) return;
		else s.mouse = [u, c.invert(u)], Ry(this), s.start();
		Q2(t), s.wheel = setTimeout(d, m), s.zoom("mouse", n(y(v(c, l), s.mouse[0], s.mouse[1]), s.extent, o));
		function d() {
			s.wheel = null, s.end();
		}
	}
	function T(t, ...r) {
		if (f || !e.apply(this, arguments)) return;
		var i = t.currentTarget, a = S(this, r, !0).event(t), s = N1(t.view).on("mousemove.zoom", d, !0).on("mouseup.zoom", p, !0), c = R1(t, i), l = t.clientX, u = t.clientY;
		U1(t.view), Z2(t), a.mouse = [c, this.__zoom.invert(c)], Ry(this), a.start();
		function d(e) {
			if (Q2(e), !a.moved) {
				var t = e.clientX - l, r = e.clientY - u;
				a.moved = t * t + r * r > h;
			}
			a.event(e).zoom("mouse", n(y(a.that.__zoom, a.mouse[0] = R1(e, i), a.mouse[1]), a.extent, o));
		}
		function p(e) {
			s.on("mousemove.zoom mouseup.zoom", null), W1(e.view, a.moved), Q2(e), a.event(e).end();
		}
	}
	function E(r, ...i) {
		if (e.apply(this, arguments)) {
			var a = this.__zoom, c = R1(r.changedTouches ? r.changedTouches[0] : r, this), l = a.invert(c), u = a.k * (r.shiftKey ? .5 : 2), d = n(y(v(a, u), c, l), t.apply(this, i), o);
			Q2(r), s > 0 ? N1(this).transition().duration(s).call(x, d, c, r) : N1(this).call(_.transform, d, c, r);
		}
	}
	function D(t, ...n) {
		if (e.apply(this, arguments)) {
			var r = t.touches, i = r.length, a = S(this, n, t.changedTouches.length === i).event(t), o, s, c, l;
			for (Z2(t), s = 0; s < i; ++s) c = r[s], l = R1(c, this), l = [
				l,
				this.__zoom.invert(l),
				c.identifier
			], a.touch0 ? !a.touch1 && a.touch0[2] !== l[2] && (a.touch1 = l, a.taps = 0) : (a.touch0 = l, o = !0, a.taps = 1 + !!u);
			u &&= clearTimeout(u), o && (a.taps < 2 && (d = l[0], u = setTimeout(function() {
				u = null;
			}, p)), Ry(this), a.start());
		}
	}
	function O(e, ...t) {
		if (this.__zooming) {
			var r = S(this, t).event(e), i = e.changedTouches, a = i.length, s, c, l, u;
			for (Q2(e), s = 0; s < a; ++s) c = i[s], l = R1(c, this), r.touch0 && r.touch0[2] === c.identifier ? r.touch0[0] = l : r.touch1 && r.touch1[2] === c.identifier && (r.touch1[0] = l);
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
			for (Z2(e), f && clearTimeout(f), f = setTimeout(function() {
				f = null;
			}, p), a = 0; a < i; ++a) o = r[a], n.touch0 && n.touch0[2] === o.identifier ? delete n.touch0 : n.touch1 && n.touch1[2] === o.identifier && delete n.touch1;
			if (n.touch1 && !n.touch0 && (n.touch0 = n.touch1, delete n.touch1), n.touch0) n.touch0[1] = this.__zoom.invert(n.touch0[0]);
			else if (n.end(), n.taps === 2 && (o = R1(o, this), Math.hypot(d[0] - o[0], d[1] - o[1]) < g)) {
				var s = N1(this).on("dblclick.zoom");
				s && s.apply(this, arguments);
			}
		}
	}
	return _.wheelDelta = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : K2(+e), _) : r;
	}, _.filter = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : K2(!!t), _) : e;
	}, _.touchable = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : K2(!!e), _) : i;
	}, _.extent = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : K2([[+e[0][0], +e[0][1]], [+e[1][0], +e[1][1]]]), _) : t;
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
var o4 = {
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
}, s4 = [[-1e400, -1e400], [1e400, 1e400]], c4 = [
	"Enter",
	" ",
	"Escape"
], l4 = {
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
}, u4;
(function(e) {
	e.Strict = "strict", e.Loose = "loose";
})(u4 ||= {});
var d4;
(function(e) {
	e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(d4 ||= {});
var f4;
(function(e) {
	e.Partial = "partial", e.Full = "full";
})(f4 ||= {});
var p4 = {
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
}, m4;
(function(e) {
	e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(m4 ||= {});
var h4;
(function(e) {
	e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(h4 ||= {});
var $;
(function(e) {
	e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})($ ||= {});
var g4 = {
	[$.Left]: $.Right,
	[$.Right]: $.Left,
	[$.Top]: $.Bottom,
	[$.Bottom]: $.Top
}, _4 = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, v4 = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), y4 = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), b4 = (e, t = [0, 0]) => {
	let { width: n, height: r } = e3(e), i = e.origin ?? t, a = n * i[0], o = r * i[1];
	return {
		x: e.position.x - a,
		y: e.position.y - o
	};
}, x4 = (e, t = { nodeOrigin: [0, 0] }) => {
	if (e.length === 0) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	let n = !1, r = e.reduce((e, r) => {
		let i = typeof r == "string", a = !t.nodeLookup && !i ? r : void 0;
		return t.nodeLookup && (a = i ? t.nodeLookup.get(r) : y4(r) ? r : t.nodeLookup.get(r.id)), a ? (n = !0, P4(e, R4(a, t.nodeOrigin))) : e;
	}, {
		x: 1e400,
		y: 1e400,
		x2: -1e400,
		y2: -1e400
	});
	return n ? I4(r) : {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
}, S4 = (e, t = {}) => {
	let n = {
		x: 1e400,
		y: 1e400,
		x2: -1e400,
		y2: -1e400
	}, r = !1;
	return e.forEach((e) => {
		(t.filter === void 0 || t.filter(e)) && (n = P4(n, R4(e)), r = !0);
	}), r ? I4(n) : {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
}, C4 = (e, t, [n, r, i] = [
	0,
	0,
	1
], a = !1, o = !1) => {
	let s = (t.x - n) / i, c = (t.y - r) / i, l = t.width / i, u = t.height / i, d = [];
	for (let t of e.values()) {
		let { measured: e, selectable: n = !0, hidden: r = !1 } = t;
		if (o && !n || r) continue;
		let i = e.width ?? t.width ?? t.initialWidth ?? 0, f = e.height ?? t.height ?? t.initialHeight ?? 0, { x: p, y: m } = t.internals.positionAbsolute, h = B4(s, c, l, u, p, m, i, f), g = i * f, _ = a && h > 0;
		(!t.internals.handleBounds || _ || h >= g || t.dragging) && d.push(t);
	}
	return d;
}, w4 = (e, t) => {
	let n = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		n.add(e.id);
	}), t.filter((e) => n.has(e.source) || n.has(e.target));
};
function T4(e, t) {
	let n = /* @__PURE__ */ new Map(), r = t?.nodes ? new Set(t.nodes.map((e) => e.id)) : null;
	return e.forEach((e) => {
		let i;
		if (t?.includeHiddenNodes) {
			let { width: t, height: n } = e3(e);
			i = t > 0 && n > 0;
		} else i = !!(e.measured.width && e.measured.height && !e.hidden);
		i && (!r || r.has(e.id)) && n.set(e.id, e);
	}), n;
}
async function E4({ nodes: e, width: t, height: n, panZoom: r, minZoom: i, maxZoom: a }, o) {
	if (e.size === 0) return !0;
	let s = Z4(S4(T4(e, o)), t, n, o?.minZoom ?? i, o?.maxZoom ?? a, o?.padding ?? .1);
	return await r.setViewport(s, {
		duration: o?.duration,
		ease: o?.ease,
		interpolate: o?.interpolate
	}), !0;
}
function D4({ nodeId: e, nextPosition: t, nodeLookup: n, nodeOrigin: r = [0, 0], nodeExtent: i, onError: a }) {
	let o = n.get(e), s = o.parentId ? n.get(o.parentId) : void 0, { x: c, y: l } = s ? s.internals.positionAbsolute : {
		x: 0,
		y: 0
	}, u = o.origin ?? r, d = o.extent || i;
	if (o.extent === "parent" && !o.expandParent) {
		if (!s) a?.("005", o4.error005());
		else {
			let { width: e, height: t } = e3(s);
			e && t && (d = [[c, l], [c + e, l + t]]);
		}
	} else s && $4(o.extent) && (d = [[o.extent[0][0] + c, o.extent[0][1] + l], [o.extent[1][0] + c, o.extent[1][1] + l]]);
	let f = $4(d) ? A4(t, d, o.measured) : t;
	return (o.measured.width === void 0 || o.measured.height === void 0) && a?.("015", o4.error015()), {
		position: {
			x: f.x - c + (o.measured.width ?? 0) * u[0],
			y: f.y - l + (o.measured.height ?? 0) * u[1]
		},
		positionAbsolute: f
	};
}
async function O4({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: n, edges: r, onBeforeDelete: i }) {
	let a = new Set(e.map((e) => e.id)), o = [];
	for (let e of n) {
		if (e.deletable === !1) continue;
		let t = a.has(e.id), n = !t && e.parentId && o.find((t) => t.id === e.parentId);
		(t || n) && o.push(e);
	}
	let s = new Set(t.map((e) => e.id)), c = r.filter((e) => e.deletable !== !1), l = w4(o, c);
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
var k4 = (e, t = 0, n = 1) => Math.min(Math.max(e, t), n), A4 = (e = {
	x: 0,
	y: 0
}, t, n) => ({
	x: k4(e.x, t[0][0], t[1][0] - (n?.width ?? 0)),
	y: k4(e.y, t[0][1], t[1][1] - (n?.height ?? 0))
});
function j4(e, t, n) {
	let { width: r, height: i } = e3(n), { x: a, y: o } = n.internals.positionAbsolute;
	return A4(e, [[a, o], [a + r, o + i]], t);
}
var M4 = (e, t, n) => e < t ? k4(Math.abs(e - t), 1, t) / t : e > n ? -k4(Math.abs(e - n), 1, t) / t : 0, N4 = (e, t, n = 15, r = 40) => [M4(e.x, r, t.width - r) * n, M4(e.y, r, t.height - r) * n], P4 = (e, t) => ({
	x: Math.min(e.x, t.x),
	y: Math.min(e.y, t.y),
	x2: Math.max(e.x2, t.x2),
	y2: Math.max(e.y2, t.y2)
}), F4 = ({ x: e, y: t, width: n, height: r }) => ({
	x: e,
	y: t,
	x2: e + n,
	y2: t + r
}), I4 = ({ x: e, y: t, x2: n, y2: r }) => ({
	x: e,
	y: t,
	width: n - e,
	height: r - t
}), L4 = (e, t = [0, 0]) => {
	let { x: n, y: r } = y4(e) ? e.internals.positionAbsolute : b4(e, t);
	return {
		x: n,
		y: r,
		width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
		height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
	};
}, R4 = (e, t = [0, 0]) => {
	let { x: n, y: r } = y4(e) ? e.internals.positionAbsolute : b4(e, t);
	return {
		x: n,
		y: r,
		x2: n + (e.measured?.width ?? e.width ?? e.initialWidth ?? 0),
		y2: r + (e.measured?.height ?? e.height ?? e.initialHeight ?? 0)
	};
}, z4 = (e, t) => I4(P4(F4(e), F4(t))), B4 = (e, t, n, r, i, a, o, s) => {
	let c = Math.max(0, Math.min(e + n, i + o) - Math.max(e, i)), l = Math.max(0, Math.min(t + r, a + s) - Math.max(t, a));
	return Math.ceil(c * l);
}, V4 = (e, t) => B4(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), H4 = (e) => U4(e.width) && U4(e.height) && U4(e.x) && U4(e.y), U4 = (e) => !isNaN(e) && isFinite(e), W4 = (e, t) => (e, t) => {}, G4 = (e, t = [1, 1]) => ({
	x: t[0] * Math.round(e.x / t[0]),
	y: t[1] * Math.round(e.y / t[1])
}), K4 = ({ x: e, y: t }, [n, r, i], a = !1, o = [1, 1]) => {
	let s = {
		x: (e - n) / i,
		y: (t - r) / i
	};
	return a ? G4(s, o) : s;
}, q4 = ({ x: e, y: t }, [n, r, i]) => ({
	x: e * i + n,
	y: t * i + r
});
function J4(e, t) {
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
function Y4(e, t, n) {
	if (typeof e == "string" || typeof e == "number") {
		let r = J4(e, n), i = J4(e, t);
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
		let r = J4(e.top ?? e.y ?? 0, n), i = J4(e.bottom ?? e.y ?? 0, n), a = J4(e.left ?? e.x ?? 0, t), o = J4(e.right ?? e.x ?? 0, t);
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
function X4(e, t, n, r, i, a) {
	let { x: o, y: s } = q4(e, [
		t,
		n,
		r
	]), { x: c, y: l } = q4({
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
var Z4 = (e, t, n, r, i, a) => {
	let o = Y4(a, t, n), s = (t - o.x) / e.width, c = (n - o.y) / e.height, l = k4(Math.min(s, c), r, i), u = e.x + e.width / 2, d = e.y + e.height / 2, f = t / 2 - u * l, p = n / 2 - d * l, m = X4(e, f, p, l, t, n), h = {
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
}, Q4 = () => typeof navigator < "u" && navigator?.userAgent?.indexOf("Mac") >= 0;
function $4(e) {
	return e != null && e !== "parent";
}
function e3(e) {
	return {
		width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
		height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
	};
}
function t3(e) {
	return (e.measured?.width ?? e.width ?? e.initialWidth) !== void 0 && (e.measured?.height ?? e.height ?? e.initialHeight) !== void 0;
}
function n3(e, t = {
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
function r3(e, t) {
	if (e.size !== t.size) return !1;
	for (let n of e) if (!t.has(n)) return !1;
	return !0;
}
function i3() {
	let e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function a3(e) {
	return {
		...l4,
		...e || {}
	};
}
function o3(e) {
	return e === null ? null : e ? "valid" : "invalid";
}
function s3(e, { snapGrid: t = [0, 0], snapToGrid: n = !1, transform: r, containerBounds: i }) {
	let { x: a, y: o } = p3(e), s = K4({
		x: a - (i?.left ?? 0),
		y: o - (i?.top ?? 0)
	}, r), { x: c, y: l } = n ? G4(s, t) : s;
	return {
		xSnapped: c,
		ySnapped: l,
		...s
	};
}
var c3 = (e) => ({
	width: e.offsetWidth,
	height: e.offsetHeight
}), l3 = (e) => e?.getRootNode?.() || window?.document, u3 = [
	"INPUT",
	"SELECT",
	"TEXTAREA"
];
function d3(e) {
	let t = e.composedPath?.()?.[0] || e.target;
	return t?.nodeType === 1 ? u3.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey") : !1;
}
var f3 = (e) => "clientX" in e, p3 = (e, t) => {
	let n = f3(e), r = n ? e.clientX : e.touches?.[0].clientX, i = n ? e.clientY : e.touches?.[0].clientY;
	return {
		x: r - (t?.left ?? 0),
		y: i - (t?.top ?? 0)
	};
}, m3 = (e, t, n, r, i) => {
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
			...c3(t)
		};
	});
};
function h3({ sourceX: e, sourceY: t, targetX: n, targetY: r, sourceControlX: i, sourceControlY: a, targetControlX: o, targetControlY: s }) {
	let c = e * .125 + i * .375 + o * .375 + n * .125, l = t * .125 + a * .375 + s * .375 + r * .125;
	return [
		c,
		l,
		Math.abs(c - e),
		Math.abs(l - t)
	];
}
function g3(e, t) {
	return e >= 0 ? .5 * e : t * 25 * Math.sqrt(-e);
}
function _3({ pos: e, x1: t, y1: n, x2: r, y2: i, c: a }) {
	switch (e) {
		case $.Left: return [t - g3(t - r, a), n];
		case $.Right: return [t + g3(r - t, a), n];
		case $.Top: return [t, n - g3(n - i, a)];
		case $.Bottom: return [t, n + g3(i - n, a)];
	}
}
function v3({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top, curvature: o = .25 }) {
	let [s, c] = _3({
		pos: n,
		x1: e,
		y1: t,
		x2: r,
		y2: i,
		c: o
	}), [l, u] = _3({
		pos: a,
		x1: r,
		y1: i,
		x2: e,
		y2: t,
		c: o
	}), [d, f, p, m] = h3({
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
function y3({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
	let i = Math.abs(n - e) / 2, a = n < e ? n + i : n - i, o = Math.abs(r - t) / 2;
	return [
		a,
		r < t ? r + o : r - o,
		i,
		o
	];
}
function b3({ sourceNode: e, targetNode: t, selected: n = !1, zIndex: r = 0, elevateOnSelect: i = !1, zIndexMode: a = "basic" }) {
	return a === "manual" ? r : (i && n ? r + 1e3 : r) + Math.max(e.parentId || i && e.selected ? e.internals.z : 0, t.parentId || i && t.selected ? t.internals.z : 0);
}
function x3({ sourceNode: e, targetNode: t, width: n, height: r, transform: i }) {
	let a = P4(R4(e), R4(t));
	return a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1), V4({
		x: -i[0] / i[2],
		y: -i[1] / i[2],
		width: n / i[2],
		height: r / i[2]
	}, I4(a)) > 0;
}
var S3 = ({ source: e, sourceHandle: t, target: n, targetHandle: r }) => `xy-edge__${e}${t || ""}-${n}${r || ""}`, C3 = (e, t) => t.some((t) => t.source === e.source && t.target === e.target && (t.sourceHandle === e.sourceHandle || !t.sourceHandle && !e.sourceHandle) && (t.targetHandle === e.targetHandle || !t.targetHandle && !e.targetHandle)), w3 = (e, t, n = {}) => {
	if (!e.source || !e.target) return n.onError?.("006", o4.error006()), t;
	let r = n.getEdgeId || S3, i;
	return i = _4(e) ? { ...e } : {
		...e,
		id: r(e)
	}, C3(i, t) ? t : (i.sourceHandle === null && delete i.sourceHandle, i.targetHandle === null && delete i.targetHandle, t.concat(i));
};
function T3({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
	let [i, a, o, s] = y3({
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
var E3 = {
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
}, D3 = ({ source: e, sourcePosition: t = $.Bottom, target: n }) => t === $.Left || t === $.Right ? e.x < n.x ? {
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
}, O3 = (e, t) => Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2), k3 = (e, t, n) => e.x === t.x && t.x === n.x && (t.y - e.y) * (n.y - t.y) >= 0 || e.y === t.y && t.y === n.y && (t.x - e.x) * (n.x - t.x) >= 0;
function A3({ source: e, sourcePosition: t = $.Bottom, target: n, targetPosition: r = $.Top, center: i, offset: a, stepPosition: o }) {
	let s = E3[t], c = E3[r], l = {
		x: e.x + s.x * a,
		y: e.y + s.y * a
	}, u = {
		x: n.x + c.x * a,
		y: n.y + c.y * a
	}, d = D3({
		source: l,
		sourcePosition: t,
		target: u
	}), f = d.x === 0 ? "y" : "x", p = d[f], m = [], h, g, _ = {
		x: 0,
		y: 0
	}, v = {
		x: 0,
		y: 0
	}, [, , y, b] = y3({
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
		n && k3(e, n, t) && C.pop(), C.push(t);
	}
	return [
		C,
		h,
		g,
		y,
		b
	];
}
function j3(e, t, n, r) {
	let i = Math.min(O3(e, t) / 2, O3(t, n) / 2, r), { x: a, y: o } = t;
	if (e.x === a && a === n.x || e.y === o && o === n.y) return `L${a} ${o}`;
	if (e.y === o) {
		let t = e.x < n.x ? -1 : 1, r = e.y < n.y ? 1 : -1;
		return `L ${a + i * t},${o}Q ${a},${o} ${a},${o + i * r}`;
	}
	let s = e.x < n.x ? 1 : -1;
	return `L ${a},${o + i * (e.y < n.y ? -1 : 1)}Q ${a},${o} ${a + i * s},${o}`;
}
function M3({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top, borderRadius: o = 5, centerX: s, centerY: c, offset: l = 20, stepPosition: u = .5 }) {
	let [d, f, p, m, h] = A3({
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
	for (let e = 1; e < d.length - 1; e++) g += j3(d[e - 1], d[e], d[e + 1], o);
	return g += `L${d[d.length - 1].x} ${d[d.length - 1].y}`, [
		g,
		f,
		p,
		m,
		h
	];
}
function N3(e) {
	return e && !!(e.internals.handleBounds || e.handles?.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function P3(e) {
	let { sourceNode: t, targetNode: n } = e;
	if (!N3(t) || !N3(n)) return null;
	let r = t.internals.handleBounds || F3(t.handles), i = n.internals.handleBounds || F3(n.handles), a = L3(r?.source ?? [], e.sourceHandle), o = L3(e.connectionMode === u4.Strict ? i?.target ?? [] : (i?.target ?? []).concat(i?.source ?? []), e.targetHandle);
	if (!a || !o) return e.onError?.("008", o4.error008(a ? "target" : "source", {
		id: e.id,
		sourceHandle: e.sourceHandle,
		targetHandle: e.targetHandle
	})), null;
	let s = a?.position || $.Bottom, c = o?.position || $.Top, l = I3(t, a, s), u = I3(n, o, c);
	return {
		sourceX: l.x,
		sourceY: l.y,
		targetX: u.x,
		targetY: u.y,
		sourcePosition: s,
		targetPosition: c
	};
}
function F3(e) {
	if (!e) return null;
	let t = [], n = [];
	for (let r of e) r.width = r.width ?? 1, r.height = r.height ?? 1, r.type === "source" ? t.push(r) : r.type === "target" && n.push(r);
	return {
		source: t,
		target: n
	};
}
function I3(e, t, n = $.Left, r = !1) {
	let i = (t?.x ?? 0) + e.internals.positionAbsolute.x, a = (t?.y ?? 0) + e.internals.positionAbsolute.y, { width: o, height: s } = t ?? e3(e);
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
function L3(e, t) {
	return e && (t ? e.find((e) => e.id === t) : e[0]) || null;
}
function R3(e, t) {
	return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((t) => `${t}=${e[t]}`).join("&")}` : "";
}
function z3(e, { id: t, defaultColor: n, defaultMarkerStart: r, defaultMarkerEnd: i }) {
	let a = /* @__PURE__ */ new Set();
	return e.reduce((e, o) => ([o.markerStart || r, o.markerEnd || i].forEach((r) => {
		if (r && typeof r == "object") {
			let i = R3(r, t);
			a.has(i) || (e.push({
				id: i,
				color: r.color || n,
				...r
			}), a.add(i));
		}
	}), e), []).sort((e, t) => e.id.localeCompare(t.id));
}
var B3 = 1e3, V3 = 10, H3 = {
	nodeOrigin: [0, 0],
	nodeExtent: s4,
	elevateNodesOnSelect: !0,
	zIndexMode: "basic",
	defaults: {}
}, U3 = {
	...H3,
	checkEquality: !0
};
function W3(e, t) {
	let n = { ...e };
	for (let e in t) t[e] !== void 0 && (n[e] = t[e]);
	return n;
}
function G3(e, t, n) {
	let r = W3(H3, n);
	for (let n of e.values()) if (n.parentId) X3(n, e, t, r);
	else {
		let e = A4(b4(n, r.nodeOrigin), $4(n.extent) ? n.extent : r.nodeExtent, e3(n));
		n.internals.positionAbsolute = e;
	}
}
function K3(e, t) {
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
function q3(e) {
	return e === "manual";
}
function J3(e, t, n, r = {}) {
	let i = W3(U3, r), a = { i: 0 }, o = new Map(t), s = i?.elevateNodesOnSelect && !q3(i.zIndexMode) ? B3 : 0, c = e.length > 0, l = !1;
	t.clear(), n.clear();
	for (let u of e) {
		let e = o.get(u.id);
		if (i.checkEquality && u === e?.internals.userNode) t.set(u.id, e);
		else {
			let n = A4(b4(u, i.nodeOrigin), $4(u.extent) ? u.extent : i.nodeExtent, e3(u));
			e = {
				...i.defaults,
				...u,
				measured: {
					width: u.measured?.width,
					height: u.measured?.height
				},
				internals: {
					positionAbsolute: n,
					handleBounds: K3(u, e),
					z: Z3(u, s, i.zIndexMode),
					userNode: u
				}
			}, t.set(u.id, e);
		}
		e.measured !== void 0 && e.measured.width !== void 0 && e.measured.height !== void 0 || e.hidden || (c = !1), u.parentId && X3(e, t, n, r, a), l ||= u.selected ?? !1;
	}
	return {
		nodesInitialized: c,
		hasSelectedNodes: l
	};
}
function Y3(e, t) {
	if (!e.parentId) return;
	let n = t.get(e.parentId);
	n ? n.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function X3(e, t, n, r, i) {
	let { elevateNodesOnSelect: a, nodeOrigin: o, nodeExtent: s, zIndexMode: c } = W3(H3, r), l = e.parentId, u = t.get(l);
	if (!u) {
		console.warn(`Parent node ${l} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
		return;
	}
	Y3(e, n), i && !u.parentId && u.internals.rootParentIndex === void 0 && c === "auto" && (u.internals.rootParentIndex = ++i.i, u.internals.z = u.internals.z + i.i * V3), i && u.internals.rootParentIndex !== void 0 && (i.i = u.internals.rootParentIndex);
	let { x: d, y: f, z: p } = Q3(e, u, o, s, a && !q3(c) ? B3 : 0, c), { positionAbsolute: m } = e.internals, h = d !== m.x || f !== m.y;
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
function Z3(e, t, n) {
	let r = U4(e.zIndex) ? e.zIndex : 0;
	return q3(n) ? r : r + (e.selected ? t : 0);
}
function Q3(e, t, n, r, i, a) {
	let { x: o, y: s } = t.internals.positionAbsolute, c = e3(e), l = b4(e, n), u = $4(e.extent) ? A4(l, e.extent, c) : l, d = A4({
		x: o + u.x,
		y: s + u.y
	}, r, c);
	e.extent === "parent" && (d = j4(d, c, t));
	let f = Z3(e, i, a), p = t.internals.z ?? 0;
	return {
		x: d.x,
		y: d.y,
		z: p >= f ? p + 1 : f
	};
}
function $3(e, t, n, r = [0, 0]) {
	let i = [], a = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.parentId);
		if (!e) continue;
		let r = z4(a.get(n.parentId)?.expandedRect ?? L4(e), n.rect);
		a.set(n.parentId, {
			expandedRect: r,
			parent: e
		});
	}
	return a.size > 0 && a.forEach(({ expandedRect: t, parent: a }, o) => {
		let s = a.internals.positionAbsolute, c = e3(a), l = a.origin ?? r, u = t.x < s.x ? Math.round(Math.abs(s.x - t.x)) : 0, d = t.y < s.y ? Math.round(Math.abs(s.y - t.y)) : 0, f = Math.max(c.width, Math.round(t.width)), p = Math.max(c.height, Math.round(t.height)), m = (f - c.width) * l[0], h = (p - c.height) * l[1];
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
function e6(e, t, n, r, i, a, o) {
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
		let s = c3(r.nodeElement), u = e.measured.width !== s.width || e.measured.height !== s.height;
		if (s.width && s.height && (u || !e.internals.handleBounds || r.force)) {
			let p = r.nodeElement.getBoundingClientRect(), m = $4(e.extent) ? e.extent : a, { positionAbsolute: h } = e.internals;
			if (e.parentId && e.extent === "parent") {
				let n = t.get(e.parentId);
				n && (h = j4(h, s, n));
			} else m && (h = A4(h, m, s));
			let g = {
				...e,
				measured: s,
				internals: {
					...e.internals,
					positionAbsolute: h,
					handleBounds: {
						source: m3("source", r.nodeElement, p, d, e.id),
						target: m3("target", r.nodeElement, p, d, e.id)
					}
				}
			};
			t.set(e.id, g), e.parentId && X3(g, t, n, {
				nodeOrigin: i,
				zIndexMode: o
			}), c = !0, u && (l.push({
				id: e.id,
				type: "dimensions",
				dimensions: s
			}), e.expandParent && e.parentId && f.push({
				id: e.id,
				parentId: e.parentId,
				rect: L4(g, i)
			}));
		}
	}
	if (f.length > 0) {
		let e = $3(f, t, n, i);
		l.push(...e);
	}
	return {
		changes: l,
		updatedInternals: c
	};
}
async function t6({ delta: e, panZoom: t, transform: n, translateExtent: r, width: i, height: a }) {
	if (!t || !e.x && !e.y) return !1;
	let o = await t.setViewportConstrained({
		x: n[0] + e.x,
		y: n[1] + e.y,
		zoom: n[2]
	}, [[0, 0], [i, a]], r);
	return !!o && (o.x !== n[0] || o.y !== n[1] || o.k !== n[2]);
}
function n6(e, t, n, r, i, a) {
	let o = i, s = r.get(o) || /* @__PURE__ */ new Map();
	r.set(o, s.set(n, t)), o = `${i}-${e}`;
	let c = r.get(o) || /* @__PURE__ */ new Map();
	if (r.set(o, c.set(n, t)), a) {
		o = `${i}-${e}-${a}`;
		let s = r.get(o) || /* @__PURE__ */ new Map();
		r.set(o, s.set(n, t));
	}
}
function r6(e, t, n) {
	e.clear(), t.clear();
	for (let r of n) {
		let { source: n, target: i, sourceHandle: a = null, targetHandle: o = null } = r, s = {
			edgeId: r.id,
			source: n,
			target: i,
			sourceHandle: a,
			targetHandle: o
		}, c = `${n}-${a}--${i}-${o}`;
		n6("source", s, `${i}-${o}--${n}-${a}`, e, n, a), n6("target", s, c, e, i, o), t.set(r.id, r);
	}
}
function i6(e, t) {
	if (!e.parentId) return !1;
	let n = t.get(e.parentId);
	return n ? n.selected ? !0 : i6(n, t) : !1;
}
function a6(e, t, n) {
	let r = e;
	do {
		if (r?.matches?.(t)) return !0;
		if (r === n) return !1;
		r = r?.parentElement;
	} while (r);
	return !1;
}
function o6(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map();
	for (let [o, s] of e) if ((i ? s.id === r : s.selected || s.id === r) && (i || !s.parentId || !i6(s, e)) && (s.draggable || t && s.draggable === void 0)) {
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
function s6({ nodeId: e, dragItems: t, nodeLookup: n, dragging: r = !0 }) {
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
function c6({ dragItems: e, snapGrid: t, x: n, y: r }) {
	let i = e.values().next().value;
	if (!i) return null;
	let a = {
		x: n - i.distance.x,
		y: r - i.distance.y
	}, o = G4(a, t);
	return {
		x: o.x - a.x,
		y: o.y - a.y
	};
}
function l6({ onNodeMouseDown: e, getStoreItems: t, onDragStart: n, onDrag: r, onDragStop: i }) {
	let a = {
		x: null,
		y: null
	}, o = 0, s = /* @__PURE__ */ new Map(), c = !1, l = {
		x: 0,
		y: 0
	}, u = null, d = !1, f = null, p = !1, m = !1, h = null;
	function g({ noDragClassName: g, handleSelector: _, domNode: v, isSelectable: y, nodeId: b, nodeClickDistance: x = 0 }) {
		f = N1(v);
		function S({ x: e, y: n }) {
			let { nodeLookup: i, nodeExtent: o, snapGrid: c, snapToGrid: l, nodeOrigin: u, onNodeDrag: d, onSelectionDrag: f, onError: p, updateNodePositions: g } = t();
			a = {
				x: e,
				y: n
			};
			let _ = !1, v = s.size > 1, y = v && o ? F4(S4(s)) : null, x = v && l ? c6({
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
				} : G4(a, c));
				let s = null;
				if (v && o && !r.extent && y) {
					let { positionAbsolute: e } = r.internals, t = e.x - y.x + o[0][0], n = e.x + r.measured.width - y.x2 + o[1][0], i = e.y - y.y + o[0][1], a = e.y + r.measured.height - y.y2 + o[1][1];
					s = [[t, i], [n, a]];
				}
				let { position: d, positionAbsolute: f } = D4({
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
				let [e, t] = s6({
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
			let [s, d] = N4(l, u, r);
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
			let x = s3(r.sourceEvent, {
				transform: l,
				snapGrid: f,
				snapToGrid: p,
				containerBounds: u
			});
			if (a = x, s = o6(i, c, x, b, v), s.size > 0 && (n || h || !b && g)) {
				let [e, t] = s6({
					nodeId: b,
					dragItems: s,
					nodeLookup: i
				});
				n?.(r.sourceEvent, s, e, t), h?.(r.sourceEvent, e, t), b || g?.(r.sourceEvent, t);
			}
		}
		let T = Z1().clickDistance(x).on("start", (e) => {
			let { domNode: n, nodeDragThreshold: r, transform: i, snapGrid: o, snapToGrid: s } = t();
			u = n?.getBoundingClientRect() || null, p = !1, m = !1, h = e.sourceEvent, r === 0 && w(e), a = s3(e.sourceEvent, {
				transform: i,
				snapGrid: o,
				snapToGrid: s,
				containerBounds: u
			}), l = p3(e.sourceEvent, u);
		}).on("drag", (e) => {
			let { autoPanOnNodeDrag: n, transform: r, snapGrid: i, snapToGrid: o, nodeDragThreshold: f, nodeLookup: m } = t(), g = s3(e.sourceEvent, {
				transform: r,
				snapGrid: i,
				snapToGrid: o,
				containerBounds: u
			});
			if (h = e.sourceEvent, (e.sourceEvent.type === "touchmove" && e.sourceEvent.touches.length > 1 || b && !m.has(b)) && (p = !0), !p) {
				if (!c && n && d && (c = !0, C()), !d) {
					let t = p3(e.sourceEvent, u), n = t.x - l.x, r = t.y - l.y;
					Math.sqrt(n * n + r * r) > f && w(e);
				}
				(a.x !== g.xSnapped || a.y !== g.ySnapped) && s && d && (l = p3(e.sourceEvent, u), S(g));
			}
		}).on("end", (e) => {
			if (!d || p) p && s.size > 0 && t().updateNodePositions(s, !1);
			else if (c = !1, d = !1, cancelAnimationFrame(o), s.size > 0) {
				let { nodeLookup: n, updateNodePositions: r, onNodeDragStop: a, onSelectionDragStop: o } = t();
				if (m &&= (r(s, !1), !1), i || a || !b && o) {
					let [t, r] = s6({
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
			return !e.button && (!g || !a6(t, `.${g}`, v)) && (!_ || a6(t, _, v));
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
function u6(e, t, n) {
	let r = [], i = {
		x: e.x - n,
		y: e.y - n,
		width: n * 2,
		height: n * 2
	};
	for (let e of t.values()) V4(i, L4(e)) > 0 && r.push(e);
	return r;
}
var d6 = 250;
function f6(e, t, n, r) {
	let i = [], a = 1e400, o = u6(e, n, t + d6);
	for (let n of o) {
		let o = [...n.internals.handleBounds?.source ?? [], ...n.internals.handleBounds?.target ?? []];
		for (let s of o) {
			if (r.nodeId === s.nodeId && r.type === s.type && r.id === s.id) continue;
			let { x: o, y: c } = I3(n, s, s.position, !0), l = Math.sqrt((o - e.x) ** 2 + (c - e.y) ** 2);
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
function p6(e, t, n, r, i, a = !1) {
	let o = r.get(e);
	if (!o) return null;
	let s = i === "strict" ? o.internals.handleBounds?.[t] : [...o.internals.handleBounds?.source ?? [], ...o.internals.handleBounds?.target ?? []], c = (n ? s?.find((e) => e.id === n) : s?.[0]) ?? null;
	return c && a ? {
		...c,
		...I3(o, c, c.position, !0)
	} : c;
}
function m6(e, t) {
	return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function h6(e, t) {
	let n = null;
	return t ? n = !0 : e && !t && (n = !1), n;
}
var g6 = () => !0;
function _6(e, { connectionMode: t, connectionRadius: n, handleId: r, nodeId: i, edgeUpdaterType: a, isTarget: o, domNode: s, nodeLookup: c, lib: l, autoPanOnConnect: u, flowId: d, panBy: f, cancelConnection: p, onConnectStart: m, onConnect: h, onConnectEnd: g, isValidConnection: _ = g6, onReconnectEnd: v, updateConnection: y, getTransform: b, getFromHandle: x, autoPanSpeed: S, dragThreshold: C = 1, handleDomNode: w }) {
	let T = l3(e.target), E = 0, D, { x: O, y: k } = p3(e), A = m6(a, w), j = s?.getBoundingClientRect(), M = !1;
	if (!j || !A) return;
	let N = p6(i, A, r, c, t);
	if (!N) return;
	let P = p3(e, j), F = !1, ee = null, te = !1, I = null;
	function ne() {
		if (!u || !j) return;
		let [e, t] = N4(P, j, S);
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
		from: I3(re, L, $.Left, !0),
		fromHandle: L,
		fromPosition: L.position,
		fromNode: re,
		to: P,
		toHandle: null,
		toPosition: g4[L.position],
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
			let { x: t, y: n } = p3(e), r = t - O, i = n - k;
			if (!(r * r + i * i > C * C)) return;
			ie();
		}
		if (!x() || !L) {
			z(e);
			return;
		}
		let a = b();
		P = p3(e, j), D = f6(K4(P, a, !1, [1, 1]), n, c, L), F ||= (ne(), !0);
		let s = v6(e, {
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
		I = s.handleDomNode, ee = s.connection, te = h6(!!D, s.isValid);
		let u = c.get(i), f = u ? I3(u, L, $.Left, !0) : R.from, p = {
			...R,
			from: f,
			isValid: te,
			to: s.toHandle && te ? q4({
				x: s.toHandle.x,
				y: s.toHandle.y
			}, a) : P,
			toHandle: s.toHandle,
			toPosition: te && s.toHandle ? s.toHandle.position : g4[L.position],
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
function v6(e, { handle: t, connectionMode: n, fromNodeId: r, fromHandleId: i, fromType: a, doc: o, lib: s, flowId: c, isValidConnection: l = g6, nodeLookup: u }) {
	let d = a === "target", f = t ? o.querySelector(`.${s}-flow__handle[data-id="${c}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: p, y: m } = p3(e), h = o.elementFromPoint(p, m), g = h?.classList.contains(`${s}-flow__handle`) ? h : f, _ = {
		handleDomNode: g,
		isValid: !1,
		connection: null,
		toHandle: null
	};
	if (g) {
		let e = m6(void 0, g), t = g.getAttribute("data-nodeid"), a = g.getAttribute("data-handleid"), o = g.classList.contains("connectable"), s = g.classList.contains("connectableend");
		if (!t || !e) return _;
		let c = {
			source: d ? t : r,
			sourceHandle: d ? a : i,
			target: d ? r : t,
			targetHandle: d ? i : a
		};
		_.connection = c, _.isValid = o && s && (n === u4.Strict ? d && e === "source" || !d && e === "target" : t !== r || a !== i) && l(c), _.toHandle = p6(t, e, a, u, n, !0);
	}
	return _;
}
var y6 = {
	onPointerDown: _6,
	isValid: v6
};
function b6({ domNode: e, panZoom: t, getTransform: n, getViewScale: r }) {
	let i = N1(e);
	function a({ translateExtent: e, width: a, height: o, zoomStep: s = 1, pannable: c = !0, zoomable: l = !0, inversePan: u = !1 }) {
		let d = (e) => {
			if (e.sourceEvent.type !== "wheel" || !t) return;
			let r = n(), i = e.sourceEvent.ctrlKey && Q4() ? 10 : 1, a = -e.sourceEvent.deltaY * (e.sourceEvent.deltaMode === 1 ? .05 : e.sourceEvent.deltaMode ? 1 : .002) * s, o = r[2] * 2 ** (a * i);
			t.scaleTo(o);
		}, f = [0, 0], p = a4().on("start", (e) => {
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
		pointer: R1
	};
}
var x6 = (e) => ({
	x: e.x,
	y: e.y,
	zoom: e.k
}), S6 = ({ x: e, y: t, zoom: n }) => Y2.translate(e, t).scale(n), C6 = (e, t) => e.target.closest(`.${t}`), w6 = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), T6 = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, E6 = (e, t = 0, n = T6, r = () => {}) => {
	let i = typeof t == "number" && t > 0;
	return i || r(), i ? e.transition().duration(t).ease(n).on("end", r) : e;
}, D6 = (e) => {
	let t = e.ctrlKey && Q4() ? 10 : 1;
	return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * t;
};
function O6({ zoomPanValues: e, noWheelClassName: t, d3Selection: n, d3Zoom: r, panOnScrollMode: i, panOnScrollSpeed: a, zoomOnPinch: o, onPanZoomStart: s, onPanZoom: c, onPanZoomEnd: l }) {
	return (u) => {
		if (C6(u, t)) return u.ctrlKey && u.preventDefault(), !1;
		u.preventDefault(), u.stopImmediatePropagation();
		let d = n.property("__zoom").k || 1;
		if (u.ctrlKey && o) {
			let e = R1(u), t = d * 2 ** D6(u);
			r.scaleTo(n, t, e, u);
			return;
		}
		let f = u.deltaMode === 1 ? 20 : 1, p = i === d4.Vertical ? 0 : u.deltaX * f, m = i === d4.Horizontal ? 0 : u.deltaY * f;
		!Q4() && u.shiftKey && i !== d4.Vertical && (p = u.deltaY * f, m = 0), r.translateBy(n, -(p / d) * a, -(m / d) * a, { internal: !0 });
		let h = x6(n.property("__zoom"));
		clearTimeout(e.panScrollTimeout), e.isPanScrolling ? c?.(u, h) : (e.isPanScrolling = !0, s?.(u, h)), e.panScrollTimeout = setTimeout(() => {
			l?.(u, h), e.isPanScrolling = !1;
		}, 150);
	};
}
function k6({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: n }) {
	return function(r, i) {
		let a = r.type === "wheel", o = !t && a && !r.ctrlKey, s = C6(r, e);
		if (r.ctrlKey && a && s && r.preventDefault(), o || s) return null;
		r.preventDefault(), n.call(this, r, i);
	};
}
function A6({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: n }) {
	return (r) => {
		if (r.sourceEvent?.internal) return;
		let i = x6(r.transform);
		e.mouseButton = r.sourceEvent?.button || 0, e.isZoomingOrPanning = !0, e.prevViewport = i, r.sourceEvent?.type === "mousedown" && t(!0), n && n?.(r.sourceEvent, i);
	};
}
function j6({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: n, onTransformChange: r, onPanZoom: i }) {
	return (a) => {
		e.usedRightMouseButton = !!(n && w6(t, e.mouseButton ?? 0)), a.sourceEvent?.sync || r([
			a.transform.x,
			a.transform.y,
			a.transform.k
		]), i && !a.sourceEvent?.internal && i?.(a.sourceEvent, x6(a.transform));
	};
}
function M6({ zoomPanValues: e, panOnDrag: t, panOnScroll: n, onDraggingChange: r, onPanZoomEnd: i, onPaneContextMenu: a }) {
	return (o) => {
		if (!o.sourceEvent?.internal && (e.isZoomingOrPanning = !1, a && w6(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && o.sourceEvent && a(o.sourceEvent), e.usedRightMouseButton = !1, r(!1), i)) {
			let t = x6(o.transform);
			e.prevViewport = t, clearTimeout(e.timerId), e.timerId = setTimeout(() => {
				i?.(o.sourceEvent, t);
			}, n ? 150 : 0);
		}
	};
}
function N6({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: n, zoomOnPinch: r, panOnDrag: i, panOnScroll: a, zoomOnDoubleClick: o, userSelectionActive: s, noWheelClassName: c, noPanClassName: l, lib: u, connectionInProgress: d }) {
	return (f) => {
		let p = t || n, m = r && f.ctrlKey, h = f.type === "wheel";
		if (f.button === 1 && f.type === "mousedown" && (C6(f, `${u}-flow__node`) || C6(f, `${u}-flow__edge`) || C6(f, `${u}-flow__selection`) || C6(f, `${u}-flow__nodesselection`))) return !0;
		if (!i && !p && !a && !o && !r || s || d && !h || C6(f, c) && h || C6(f, l) && (!h || a && h && !t) || !r && f.ctrlKey && h) return !1;
		if (!r && f.type === "touchstart" && f.touches?.length > 1) return f.preventDefault(), !1;
		if (!p && !a && !m && h || !i && (f.type === "mousedown" || f.type === "touchstart") || Array.isArray(i) && !i.includes(f.button) && f.type === "mousedown") return !1;
		let g = Array.isArray(i) && i.includes(f.button) || !f.button || f.button <= 1;
		return (!f.ctrlKey || h || e) && g;
	};
}
function P6({ domNode: e, minZoom: t, maxZoom: n, translateExtent: r, viewport: i, onPanZoom: a, onPanZoomStart: o, onPanZoomEnd: s, onDraggingChange: c }) {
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
	let p = a4().extent(() => d).scaleExtent([t, n]).translateExtent(r), m = N1(e).call(p);
	b({
		x: i.x,
		y: i.y,
		zoom: k4(i.zoom, t, n)
	}, [[0, 0], [u.width, u.height]], r);
	let h = m.on("wheel.zoom"), g = m.on("dblclick.zoom");
	p.wheelDelta(D6);
	async function _(e, t) {
		return m ? new Promise((n) => {
			p?.interpolate(t?.interpolate === "linear" ? Nv : qv).transform(E6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	function v({ noWheelClassName: e, noPanClassName: t, onPaneContextMenu: n, userSelectionActive: r, panOnScroll: i, panOnDrag: u, panOnScrollMode: d, panOnScrollSpeed: f, preventScrolling: _, zoomOnPinch: v, zoomOnScroll: y, zoomOnDoubleClick: b, panActivationKeyPressed: x = !1, zoomActivationKeyPressed: S, lib: C, onTransformChange: w, connectionInProgress: T, paneClickDistance: E, selectionOnDrag: D }) {
		r && !l.isZoomingOrPanning && p.on("zoom", null);
		let O = i && !S && !r;
		p.clickDistance(D ? 1e400 : !U4(E) || E < 0 ? 0 : E);
		let k = O ? O6({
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
		}) : k6({
			noWheelClassName: e,
			preventScrolling: _,
			d3ZoomHandler: h
		});
		m.on("wheel.zoom", k, { passive: !1 });
		let A = A6({
			zoomPanValues: l,
			onDraggingChange: c,
			onPanZoomStart: o
		});
		p.on("start", A);
		let j = j6({
			zoomPanValues: l,
			panOnDrag: u,
			onPaneContextMenu: !!n,
			onPanZoom: a,
			onTransformChange: w
		});
		p.on("zoom", j);
		let M = M6({
			zoomPanValues: l,
			panOnDrag: u,
			panOnScroll: i,
			onPaneContextMenu: n,
			onPanZoomEnd: s,
			onDraggingChange: c
		});
		p.on("end", M);
		let N = N6({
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
		let r = S6(e), i = p?.constrain()(r, t, n);
		return i && await _(i), i;
	}
	async function x(e, t) {
		let n = S6(e);
		return await _(n, t), n;
	}
	function S(e) {
		if (m) {
			let t = S6(e), n = m.property("__zoom");
			(n.k !== e.zoom || n.x !== e.x || n.y !== e.y) && p?.transform(m, t, null, { sync: !0 });
		}
	}
	function C() {
		let e = m ? X2(m.node()) : {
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
			p?.interpolate(t?.interpolate === "linear" ? Nv : qv).scaleTo(E6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	async function T(e, t) {
		return m ? new Promise((n) => {
			p?.interpolate(t?.interpolate === "linear" ? Nv : qv).scaleBy(E6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	function E(e) {
		p?.scaleExtent(e);
	}
	function D(e) {
		p?.translateExtent(e);
	}
	function O(e) {
		let t = !U4(e) || e < 0 ? 0 : e;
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
var F6;
(function(e) {
	e.Line = "line", e.Handle = "handle";
})(F6 ||= {});
function I6({ width: e, prevWidth: t, height: n, prevHeight: r, affectsX: i, affectsY: a }) {
	let o = e - t, s = n - r, c = [o > 0 ? 1 : o < 0 ? -1 : 0, s > 0 ? 1 : s < 0 ? -1 : 0];
	return o && i && (c[0] *= -1), s && a && (c[1] *= -1), c;
}
function L6(e) {
	return {
		isHorizontal: e.includes("right") || e.includes("left"),
		isVertical: e.includes("bottom") || e.includes("top"),
		affectsX: e.includes("left"),
		affectsY: e.includes("top")
	};
}
function R6(e, t) {
	return Math.max(0, t - e);
}
function z6(e, t) {
	return Math.max(0, e - t);
}
function B6(e, t, n) {
	return Math.max(0, t - e, e - n);
}
function V6(e, t) {
	return e ? !t : t;
}
function H6(e, t, n, r, i, a, o, s) {
	let { affectsX: c, affectsY: l } = t, { isHorizontal: u, isVertical: d } = t, f = u && d, { xSnapped: p, ySnapped: m } = n, { minWidth: h, maxWidth: g, minHeight: _, maxHeight: v } = r, { x: y, y: b, width: x, height: S, aspectRatio: C } = e, w = Math.floor(u ? p - e.pointerX : 0), T = Math.floor(d ? m - e.pointerY : 0), E = x + (c ? -w : w), D = S + (l ? -T : T), O = -a[0] * x, k = -a[1] * S, A = B6(E, h, g), j = B6(D, _, v);
	if (o) {
		let e = 0, t = 0;
		c && w < 0 ? e = R6(y + w + O, o[0][0]) : !c && w > 0 && (e = z6(y + E + O, o[1][0])), l && T < 0 ? t = R6(b + T + k, o[0][1]) : !l && T > 0 && (t = z6(b + D + k, o[1][1])), A = Math.max(A, e), j = Math.max(j, t);
	}
	if (s) {
		let e = 0, t = 0;
		c && w > 0 ? e = z6(y + w, s[0][0]) : !c && w < 0 && (e = R6(y + E, s[1][0])), l && T > 0 ? t = z6(b + T, s[0][1]) : !l && T < 0 && (t = R6(b + D, s[1][1])), A = Math.max(A, e), j = Math.max(j, t);
	}
	if (i) {
		if (u) {
			let e = B6(E / C, _, v) * C;
			if (A = Math.max(A, e), o) {
				let e = 0;
				e = !c && !l || c && !l && f ? z6(b + k + E / C, o[1][1]) * C : R6(b + k + (c ? w : -w) / C, o[0][1]) * C, A = Math.max(A, e);
			}
			if (s) {
				let e = 0;
				e = !c && !l || c && !l && f ? R6(b + E / C, s[1][1]) * C : z6(b + (c ? w : -w) / C, s[0][1]) * C, A = Math.max(A, e);
			}
		}
		if (d) {
			let e = B6(D * C, h, g) / C;
			if (j = Math.max(j, e), o) {
				let e = 0;
				e = !c && !l || l && !c && f ? z6(y + D * C + O, o[1][0]) / C : R6(y + (l ? T : -T) * C + O, o[0][0]) / C, j = Math.max(j, e);
			}
			if (s) {
				let e = 0;
				e = !c && !l || l && !c && f ? R6(y + D * C, s[1][0]) / C : z6(y + (l ? T : -T) * C, s[0][0]) / C, j = Math.max(j, e);
			}
		}
	}
	T += T < 0 ? j : -j, w += w < 0 ? A : -A, i && (f ? E > D * C ? T = (V6(c, l) ? -w : w) / C : w = (V6(c, l) ? -T : T) * C : u ? (T = w / C, l = c) : (w = T * C, c = l));
	let M = c ? y + w : y, N = l ? b + T : b;
	return {
		width: x + (c ? -w : w),
		height: S + (l ? -T : T),
		x: a[0] * w * (c ? -1 : 1) + M,
		y: a[1] * T * (l ? -1 : 1) + N
	};
}
var U6 = {
	width: 0,
	height: 0,
	x: 0,
	y: 0
}, W6 = {
	...U6,
	pointerX: 0,
	pointerY: 0,
	aspectRatio: 1
};
function G6(e, t, n) {
	let r = t.position.x + e.position.x, i = t.position.y + e.position.y, a = e.measured.width ?? 0, o = e.measured.height ?? 0, s = n[0] * a, c = n[1] * o;
	return [[r - s, i - c], [r + a - s, i + o - c]];
}
function K6({ domNode: e, nodeId: t, getStoreItems: n, onChange: r, onEnd: i }) {
	let a = N1(e), o = {
		controlDirection: L6("bottom-right"),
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
		let m = { ...U6 }, h = { ...W6 };
		o = {
			boundaries: s,
			resizeDirection: l,
			keepAspectRatio: c,
			controlDirection: L6(e)
		};
		let g, _ = null, v = [], y, b, x, S = Z1().on("start", (e) => {
			let { nodeLookup: r, transform: i, snapGrid: a, snapToGrid: o, nodeOrigin: s, paneDomNode: c } = n();
			if (g = r.get(t), !g) return;
			_ = c?.getBoundingClientRect() ?? null;
			let { xSnapped: l, ySnapped: d } = s3(e.sourceEvent, {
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
			}, y = void 0, b = $4(g.extent) ? g.extent : void 0, g.parentId && (g.extent === "parent" || g.expandParent) && (y = r.get(g.parentId)), y && g.extent === "parent" && (b = [[0, 0], [y.measured.width, y.measured.height]]), v = [], x = void 0;
			for (let [e, n] of r) if (n.parentId === t && (v.push({
				id: e,
				position: { ...n.position },
				extent: n.extent
			}), n.extent === "parent" || n.expandParent)) {
				let e = G6(n, g, n.origin ?? s);
				x = x ? [[Math.min(e[0][0], x[0][0]), Math.min(e[0][1], x[0][1])], [Math.max(e[1][0], x[1][0]), Math.max(e[1][1], x[1][1])]] : e;
			}
			u?.(e, { ...m });
		}).on("drag", (e) => {
			let { transform: t, snapGrid: i, snapToGrid: a, nodeOrigin: s } = n(), c = s3(e.sourceEvent, {
				transform: t,
				snapGrid: i,
				snapToGrid: a,
				containerBounds: _
			}), l = [];
			if (!g) return;
			let { x: u, y: f, width: S, height: C } = m, w = {}, T = g.origin ?? s, { width: E, height: D, x: O, y: k } = H6(h, o.controlDirection, c, o.boundaries, o.keepAspectRatio, T, b, x), A = E !== S, j = D !== C, M = O !== u && A, N = k !== f && j;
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
			let F = I6({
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
var q6 = /* @__PURE__ */ Kt(((t, n) => {
	n.exports = Object.prototype.hasOwnProperty.call(e, "module.exports") ? e["module.exports"] : { ...e };
})), J6 = /* @__PURE__ */ Kt(((e) => {
	var t = q6();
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
})), Y6 = /* @__PURE__ */ Kt(((e, t) => {
	t.exports = J6();
})), X6 = /* @__PURE__ */ Kt(((e) => {
	var t = q6(), n = Y6();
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
})), Z6 = /* @__PURE__ */ Jt((/* @__PURE__ */ Kt(((e, t) => {
	t.exports = X6();
})))(), 1), Q6 = (e) => {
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
}, $6 = (e) => e ? Q6(e) : Q6, { useDebugValue: eb } = f, { useSyncExternalStoreWithSelector: tb } = Z6.default, nb = (e) => e;
function rb(e, t = nb, n) {
	let r = tb(e.subscribe, e.getState, e.getServerState || e.getInitialState, t, n);
	return eb(r), r;
}
var ib = (e, t) => {
	let n = $6(e), r = (e, r = t) => rb(n, e, r);
	return Object.assign(r, n), r;
}, ab = (e, t) => e ? ib(e, t) : ib;
// node_modules/zustand/esm/shallow.mjs
function ob(e, t) {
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
var sb = t(null), cb = sb.Provider, lb = o4.error001("react");
function ub(e, t) {
	let n = o(sb);
	if (n === null) throw Error(lb);
	return rb(n, e, t);
}
function db() {
	let e = o(sb);
	if (e === null) throw Error(lb);
	return l(() => ({
		getState: e.getState,
		setState: e.setState,
		subscribe: e.subscribe
	}), [e]);
}
var fb = { display: "none" }, pb = {
	position: "absolute",
	width: 1,
	height: 1,
	margin: -1,
	border: 0,
	padding: 0,
	overflow: "hidden",
	clip: "rect(0px, 0px, 0px, 0px)",
	clipPath: "inset(100%)"
}, mb = "react-flow__node-desc", hb = "react-flow__edge-desc", gb = "react-flow__aria-live", _b = (e) => e.ariaLiveMessage, vb = (e) => e.ariaLabelConfig;
function yb({ rfId: e }) {
	let t = ub(_b);
	return K("div", {
		id: `${gb}-${e}`,
		"aria-live": "assertive",
		"aria-atomic": "true",
		style: pb,
		children: t
	});
}
function bb({ rfId: e, disableKeyboardA11y: t }) {
	let n = ub(vb);
	return q(Xe, { children: [
		K("div", {
			id: `${mb}-${e}`,
			style: fb,
			children: t ? n["node.a11yDescription.default"] : n["node.a11yDescription.keyboardDisabled"]
		}),
		K("div", {
			id: `${hb}-${e}`,
			style: fb,
			children: n["edge.a11yDescription.default"]
		}),
		!t && K(yb, { rfId: e })
	] });
}
var xb = r(({ position: e = "top-left", children: t, className: n, style: r, ...i }, a) => {
	let o = `${e}`.split("-");
	return K("div", {
		className: Dg([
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
xb.displayName = "Panel";
var Sb = "https://reactflow.dev?utm_source=attribution";
function Cb({ proOptions: e, position: t = "bottom-right" }) {
	return s(() => {}, []), e?.hideAttribution ? null : K(xb, {
		position: t,
		className: "react-flow__attribution",
		"data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${Sb}`,
		children: K("a", {
			href: Sb,
			target: "_blank",
			rel: "noopener noreferrer",
			"aria-label": "React Flow attribution",
			children: "React Flow"
		})
	});
}
var wb = (e) => {
	let t = [], n = [];
	for (let [, n] of e.nodeLookup) n.selected && t.push(n.internals.userNode);
	for (let [, t] of e.edgeLookup) t.selected && n.push(t);
	return {
		selectedNodes: t,
		selectedEdges: n
	};
}, Tb = (e) => e.id;
function Eb(e, t) {
	return ob(e.selectedNodes.map(Tb), t.selectedNodes.map(Tb)) && ob(e.selectedEdges.map(Tb), t.selectedEdges.map(Tb));
}
function Db({ onSelectionChange: e }) {
	let t = db(), { selectedNodes: n, selectedEdges: r } = ub(wb, Eb);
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
var Ob = (e) => !!e.onSelectionChangeHandlers;
function kb({ onSelectionChange: e }) {
	let t = ub(Ob);
	return e || t ? K(Db, { onSelectionChange: e }) : null;
}
var Ab = [0, 0], jb = {
	x: 0,
	y: 0,
	zoom: 1
}, Mb = [.../* @__PURE__ */ "nodes.edges.defaultNodes.defaultEdges.onConnect.onConnectStart.onConnectEnd.onClickConnectStart.onClickConnectEnd.nodesDraggable.autoPanOnNodeFocus.nodesConnectable.nodesFocusable.edgesFocusable.edgesReconnectable.elevateNodesOnSelect.elevateEdgesOnSelect.minZoom.maxZoom.nodeExtent.onNodesChange.onEdgesChange.elementsSelectable.connectionMode.snapGrid.snapToGrid.translateExtent.connectOnClick.defaultEdgeOptions.fitView.fitViewOptions.onNodesDelete.onEdgesDelete.onDelete.onNodeDrag.onNodeDragStart.onNodeDragStop.onSelectionDrag.onSelectionDragStart.onSelectionDragStop.onMoveStart.onMove.onMoveEnd.noPanClassName.nodeOrigin.autoPanOnConnect.autoPanOnNodeDrag.onError.connectionRadius.isValidConnection.selectNodesOnDrag.nodeDragThreshold.connectionDragThreshold.onBeforeDelete.debug.autoPanSpeed.ariaLabelConfig.zIndexMode".split("."), "rfId"], Nb = (e) => ({
	setNodes: e.setNodes,
	setEdges: e.setEdges,
	setMinZoom: e.setMinZoom,
	setMaxZoom: e.setMaxZoom,
	setTranslateExtent: e.setTranslateExtent,
	setNodeExtent: e.setNodeExtent,
	reset: e.reset,
	setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), Pb = {
	translateExtent: s4,
	nodeOrigin: Ab,
	minZoom: .5,
	maxZoom: 2,
	elementsSelectable: !0,
	noPanClassName: "nopan",
	rfId: "1"
};
function Fb(e) {
	let { setNodes: t, setEdges: n, setMinZoom: r, setMaxZoom: i, setTranslateExtent: a, setNodeExtent: o, reset: c, setDefaultNodesAndEdges: l } = ub(Nb, ob), d = db();
	s(() => (l(e.defaultNodes, e.defaultEdges), () => {
		f.current = Pb, c();
	}), []);
	let f = u(Pb);
	return s(() => {
		for (let s of Mb) {
			let c = e[s];
			c !== f.current[s] && e[s] !== void 0 && (s === "nodes" ? t(c) : s === "edges" ? n(c) : s === "minZoom" ? r(c) : s === "maxZoom" ? i(c) : s === "translateExtent" ? a(c) : s === "nodeExtent" ? o(c) : s === "ariaLabelConfig" ? d.setState({ ariaLabelConfig: a3(c) }) : s === "fitView" ? d.setState({ fitViewQueued: c }) : s === "fitViewOptions" ? d.setState({ fitViewOptions: c }) : d.setState({ [s]: c }));
		}
		f.current = e;
	}, Mb.map((t) => e[t])), null;
}
function Ib() {
	return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function Lb(e) {
	let [t, n] = d(e === "system" ? null : e);
	return s(() => {
		if (e !== "system") {
			n(e);
			return;
		}
		let t = Ib(), r = () => n(t?.matches ? "dark" : "light");
		return r(), t?.addEventListener("change", r), () => {
			t?.removeEventListener("change", r);
		};
	}, [e]), t === null ? Ib()?.matches ? "dark" : "light" : t;
}
var Rb = typeof document < "u" ? document : null;
function zb(e = null, t = {
	target: Rb,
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
		let n = t?.target ?? Rb, s = t?.actInsideInputWithModifier ?? !0;
		if (e !== null) {
			let e = (e) => {
				if (i.current = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey, (!i.current || i.current && !s) && d3(e)) return !1;
				let n = Vb(e.code, c);
				if (a.current.add(e[n]), Bb(o, a.current, !1)) {
					let n = e.composedPath?.()?.[0] || e.target, a = n?.nodeName === "BUTTON" || n?.nodeName === "A";
					t.preventDefault !== !1 && (i.current || !a) && e.preventDefault(), r(!0);
				}
			}, l = (e) => {
				let t = Vb(e.code, c);
				Bb(o, a.current, !0) ? (r(!1), a.current.clear()) : a.current.delete(e[t]), e.key === "Meta" && a.current.clear(), i.current = !1;
			}, u = () => {
				a.current.clear(), r(!1);
			};
			return n?.addEventListener("keydown", e), n?.addEventListener("keyup", l), window.addEventListener("blur", u), window.addEventListener("contextmenu", u), () => {
				n?.removeEventListener("keydown", e), n?.removeEventListener("keyup", l), window.removeEventListener("blur", u), window.removeEventListener("contextmenu", u);
			};
		}
	}, [e, r]), n;
}
function Bb(e, t, n) {
	return e.filter((e) => n || e.length === t.size).some((e) => e.every((e) => t.has(e)));
}
function Vb(e, t) {
	return t.includes(e) ? "code" : "key";
}
var Hb = () => {
	let e = db();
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
			let { width: r, height: i, minZoom: a, maxZoom: o, panZoom: s } = e.getState(), c = Z4(t, r, i, a, o, n?.padding ?? .1);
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
			return K4(l, r, n.snapToGrid ?? a, u);
		},
		flowToScreenPosition: (t) => {
			let { transform: n, domNode: r } = e.getState();
			if (!r) return t;
			let { x: i, y: a } = r.getBoundingClientRect(), o = q4(t, n);
			return {
				x: o.x + i,
				y: o.y + a
			};
		}
	}), []);
};
function Ub(e, t) {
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
		for (let e of t) Wb(e, i);
		n.push(i);
	}
	return i.length && i.forEach((e) => {
		e.index === void 0 ? n.push({ ...e.item }) : n.splice(e.index, 0, { ...e.item });
	}), n;
}
function Wb(e, t) {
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
function Gb(e, t) {
	return Ub(e, t);
}
function Kb(e, t) {
	return Ub(e, t);
}
function qb(e, t) {
	return {
		id: e,
		type: "select",
		selected: t
	};
}
function Jb(e, t = /* @__PURE__ */ new Set()) {
	let n = [];
	for (let [r, i] of e) {
		let e = t.has(r);
		(i.selected !== void 0 || e) && i.selected !== e && n.push(qb(i.id, e));
	}
	return n;
}
function Yb({ items: e = [], lookup: t }) {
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
function Xb(e) {
	return {
		id: e.id,
		type: "remove"
	};
}
var Zb = W4("React Flow", "https://reactflow.dev/");
function Qb(e, t, n = {}) {
	return w3(e, t, {
		...n,
		onError: n.onError ?? Zb
	});
}
var $b = (e) => v4(e), e8 = (e) => _4(e);
function t8(e) {
	return r(e);
}
var n8 = typeof window < "u" ? c : s;
function r8(e) {
	let [t, n] = d(BigInt(0)), [r] = d(() => i8(() => n((e) => e + BigInt(1))));
	return n8(() => {
		let t = r.get();
		t.length && (e(t), r.reset());
	}, [t]), r;
}
function i8(e) {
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
var a8 = t(null);
function o8({ children: e }) {
	let t = db(), n = r8(a((e) => {
		let { nodes: n = [], setNodes: r, hasDefaultNodes: i, onNodesChange: a, nodeLookup: o, fitViewQueued: s, onNodesChangeMiddlewareMap: c } = t.getState(), l = n;
		for (let t of e) l = typeof t == "function" ? t(l) : t;
		let u = Yb({
			items: l,
			lookup: o
		});
		for (let e of c.values()) u = e(u);
		i && r(l), u.length > 0 ? a?.(u) : s && window.requestAnimationFrame(() => {
			let { fitViewQueued: e, nodes: n, setNodes: r } = t.getState();
			e && r(n);
		});
	}, [])), r = r8(a((e) => {
		let { edges: n = [], setEdges: r, hasDefaultEdges: i, onEdgesChange: a, edgeLookup: o } = t.getState(), s = n;
		for (let t of e) s = typeof t == "function" ? t(s) : t;
		i ? r(s) : a && a(Yb({
			items: s,
			lookup: o
		}));
	}, [])), i = l(() => ({
		nodeQueue: n,
		edgeQueue: r
	}), []);
	return K(a8.Provider, {
		value: i,
		children: e
	});
}
function s8() {
	let e = o(a8);
	if (!e) throw Error("useBatchContext must be used within a BatchProvider");
	return e;
}
var c8 = (e) => !!e.panZoom;
function l8() {
	let e = Hb(), t = db(), n = s8(), r = ub(c8), i = l(() => {
		let e = (e) => t.getState().nodeLookup.get(e), r = (e) => {
			n.nodeQueue.push(e);
		}, i = (e) => {
			n.edgeQueue.push(e);
		}, a = (e) => {
			let { nodeLookup: n, nodeOrigin: r } = t.getState(), i = $b(e) ? e : n.get(e.id), a = i.parentId ? n3(i.position, i.measured, i.parentId, n, r) : i.position;
			return L4({
				...i,
				position: a,
				width: i.measured?.width ?? i.width,
				height: i.measured?.height ?? i.height
			}, i.parentId ? void 0 : r);
		}, o = (e, t, n = { replace: !1 }) => {
			r((r) => r.map((r) => {
				if (r.id === e) {
					let e = typeof t == "function" ? t(r) : t;
					return n.replace && $b(e) ? e : {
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
					return n.replace && e8(e) ? e : {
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
				let { nodes: r, edges: i, onNodesDelete: a, onEdgesDelete: o, triggerNodeChanges: s, triggerEdgeChanges: c, onDelete: l, onBeforeDelete: u } = t.getState(), { nodes: d, edges: f } = await O4({
					nodesToRemove: e,
					edgesToRemove: n,
					nodes: r,
					edges: i,
					onBeforeDelete: u
				}), p = f.length > 0, m = d.length > 0;
				if (p) {
					let e = f.map(Xb);
					o?.(f), c(e);
				}
				if (m) {
					let e = d.map(Xb);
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
				let i = H4(e), o = i ? e : a(e), s = r !== void 0;
				if (!o) return [];
				let { nodeOrigin: c } = t.getState();
				return (r || t.getState().nodes).filter((r) => {
					let a = t.getState().nodeLookup.get(r.id);
					if (a && !i && (r.id === e.id || !a.internals.positionAbsolute)) return !1;
					let l = L4(s ? r : a, c), u = V4(l, o);
					return n && u > 0 || u >= l.width * l.height || u >= o.width * o.height;
				});
			},
			isNodeIntersecting: (e, t, n = !0) => {
				let r = H4(e) ? e : a(e);
				if (!r) return !1;
				let i = V4(r, t);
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
				return x4(e, {
					nodeLookup: n,
					nodeOrigin: r
				});
			},
			getHandleConnections: ({ type: e, id: n, nodeId: r }) => Array.from(t.getState().connectionLookup.get(`${r}-${e}${n ? `-${n}` : ""}`)?.values() ?? []),
			getNodeConnections: ({ type: e, handleId: n, nodeId: r }) => Array.from(t.getState().connectionLookup.get(`${r}${e ? n ? `-${e}-${n}` : `-${e}` : ""}`)?.values() ?? []),
			fitView: async (e) => {
				let r = t.getState().fitViewResolver ?? i3();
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
var u8 = (e) => e.selected, d8 = typeof window < "u" ? window : void 0;
function f8({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
	let n = db(), { deleteElements: r } = l8(), i = zb(e, { actInsideInputWithModifier: !1 }), a = zb(t, { target: d8 });
	s(() => {
		if (i) {
			let { edges: e, nodes: t } = n.getState();
			r({
				nodes: t.filter(u8),
				edges: e.filter(u8)
			}), n.setState({ nodesSelectionActive: !1 });
		}
	}, [i]), s(() => {
		n.setState({ multiSelectionActive: a });
	}, [a]);
}
function p8(e) {
	let t = db();
	s(() => {
		let n = () => {
			if (!e.current || !(e.current.checkVisibility?.() ?? !0)) return !1;
			let n = c3(e.current);
			(n.height === 0 || n.width === 0) && t.getState().onError?.("004", o4.error004()), t.setState({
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
var m8 = {
	position: "absolute",
	width: "100%",
	height: "100%",
	top: 0,
	left: 0
}, h8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	lib: e.lib,
	connectionInProgress: e.connection.inProgress
});
function g8({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: n = !0, panOnScroll: r = !1, panActivationKeyPressed: i, panOnScrollSpeed: o = .5, panOnScrollMode: c = d4.Free, zoomOnDoubleClick: l = !0, panOnDrag: d = !0, defaultViewport: f, translateExtent: p, minZoom: m, maxZoom: h, zoomActivationKeyCode: g, preventScrolling: _ = !0, children: v, noWheelClassName: y, noPanClassName: b, onViewportChange: x, isControlledViewport: S, paneClickDistance: C, selectionOnDrag: w }) {
	let T = db(), E = u(null), { userSelectionActive: D, lib: O, connectionInProgress: k } = ub(h8, ob), A = zb(g), j = u();
	p8(E);
	let M = a((e) => {
		x?.({
			x: e[0],
			y: e[1],
			zoom: e[2]
		}), S || T.setState({ transform: e });
	}, [x, S]);
	return s(() => {
		if (E.current) {
			j.current = P6({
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
	]), K("div", {
		className: "react-flow__renderer",
		ref: E,
		style: m8,
		children: v
	});
}
var _8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	userSelectionRect: e.userSelectionRect
});
function v8() {
	let { userSelectionActive: e, userSelectionRect: t } = ub(_8, ob);
	return e && t ? K("div", {
		className: "react-flow__selection react-flow__container",
		style: {
			width: t.width,
			height: t.height,
			transform: `translate(${t.x}px, ${t.y}px)`
		}
	}) : null;
}
var y8 = (e, t) => (n) => {
	n.target === t.current && e?.(n);
}, b8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	elementsSelectable: e.elementsSelectable,
	dragging: e.paneDragging,
	panBy: e.panBy,
	autoPanSpeed: e.autoPanSpeed
});
function x8({ isSelecting: e, selectionKeyPressed: t, selectionMode: n = f4.Full, panOnDrag: r, autoPanOnSelection: i, paneClickDistance: a, selectionOnDrag: o, onSelectionStart: c, onSelectionEnd: l, onPaneClick: d, onPaneContextMenu: f, onPaneScroll: p, onPaneMouseEnter: m, onPaneMouseMove: h, onPaneMouseLeave: g, children: _ }) {
	let v = u(0), y = db(), { userSelectionActive: b, elementsSelectable: x, dragging: S, panBy: C, autoPanSpeed: w } = ub(b8, ob), T = x && (e || b), E = u(null), D = u(), O = u(/* @__PURE__ */ new Set()), k = u(/* @__PURE__ */ new Set()), A = u(!1), j = u(!1), M = u({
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
		let { x: c, y: l } = p3(n.nativeEvent, D.current), u = K4({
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
		}, { x: f, y: p } = q4(d, i), m = {
			startX: d.x,
			startY: d.y,
			x: e < f ? e : f,
			y: t < p ? t : p,
			width: Math.abs(e - f),
			height: Math.abs(t - p)
		}, h = O.current, g = k.current;
		O.current = new Set(C4(a, m, i, n === f4.Partial, !0).map((e) => e.id)), k.current = /* @__PURE__ */ new Set();
		let _ = u?.selectable ?? !0;
		for (let e of O.current) {
			let t = s.get(e);
			if (t) for (let { edgeId: e } of t.values()) {
				let t = o.get(e);
				t && (t.selectable ?? _) && k.current.add(e);
			}
		}
		r3(h, O.current) || c(Jb(a, O.current)), r3(g, k.current) || l(Jb(o, k.current)), y.setState({
			userSelectionRect: m,
			userSelectionActive: !0,
			nodesSelectionActive: !1
		});
	}
	function L() {
		if (!i || !D.current) return;
		let [e, t] = N4(M.current, D.current, w);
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
		let { x: o, y: s } = p3(e.nativeEvent, D.current);
		M.current = {
			x: o,
			y: s
		};
		let l = q4({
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
	return q("div", {
		className: Dg(["react-flow__pane", {
			draggable: z,
			dragging: S,
			selection: e
		}]),
		onClick: T ? void 0 : y8(P, E),
		onContextMenu: y8(F, E),
		onWheel: y8(ee, E),
		onPointerEnter: T ? void 0 : m,
		onPointerMove: T ? R : h,
		onPointerUp: ie,
		onPointerCancel: T ? ae : void 0,
		onPointerDownCapture: T ? I : void 0,
		onClickCapture: T ? te : void 0,
		onPointerLeave: g,
		ref: E,
		style: m8,
		children: [_, K(v8, {})]
	});
}
function S8({ id: e, store: t, unselect: n = !1, nodeRef: r }) {
	let { addSelectedNodes: i, unselectNodesAndEdges: a, multiSelectionActive: o, nodeLookup: s, onError: c } = t.getState(), l = s.get(e);
	l ? (t.setState({ nodesSelectionActive: !1 }), l.selected ? (n || l.selected && o) && (a({
		nodes: [l],
		edges: []
	}), requestAnimationFrame(() => r?.current?.blur())) : i([e])) : c?.("012", o4.error012(e));
}
function C8({ nodeRef: e, disabled: t = !1, noDragClassName: n, handleSelector: r, nodeId: i, isSelectable: a, nodeClickDistance: o }) {
	let c = db(), [l, f] = d(!1), p = u();
	return s(() => {
		if (!t) return p.current = l6({
			getStoreItems: () => c.getState(),
			onNodeMouseDown: (t) => {
				S8({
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
var w8 = (e) => (t) => t.selected && (t.draggable || e && t.draggable === void 0);
function T8() {
	let e = db();
	return a((t) => {
		let { nodeExtent: n, snapToGrid: r, snapGrid: i, nodesDraggable: a, onError: o, updateNodePositions: s, nodeLookup: c, nodeOrigin: l } = e.getState(), u = /* @__PURE__ */ new Map(), d = w8(a), f = r ? i[0] : 5, p = r ? i[1] : 5, m = t.direction.x * f * t.factor, h = t.direction.y * p * t.factor;
		for (let [, e] of c) {
			if (!d(e)) continue;
			let t = {
				x: e.internals.positionAbsolute.x + m,
				y: e.internals.positionAbsolute.y + h
			};
			r && (t = G4(t, i));
			let { position: a, positionAbsolute: s } = D4({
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
var E8 = t(null), D8 = E8.Provider;
E8.Consumer;
var O8 = () => o(E8), k8 = (e) => ({
	connectOnClick: e.connectOnClick,
	noPanClassName: e.noPanClassName,
	rfId: e.rfId
}), A8 = t(null);
function j8({ children: e }) {
	let t = ub(k8, ob);
	return K(A8.Provider, {
		value: t,
		children: e
	});
}
function M8() {
	let e = o(A8);
	if (!e) throw Error("useHandleConfig must be used within a HandleConfigProvider");
	return e;
}
var N8 = {
	connectingFrom: !1,
	connectingTo: !1,
	clickConnecting: !1,
	isPossibleEndHandle: !0,
	connectionInProcess: !1,
	clickConnectionInProcess: !1,
	valid: !1
}, P8 = (e, t, n) => (r) => {
	let { connectionClickStartHandle: i, connectionMode: a, connection: o } = r, { fromHandle: s, toHandle: c, isValid: l } = o;
	if (!s && !i) return N8;
	let u = c?.nodeId === e && c?.id === t && c?.type === n;
	return {
		connectingFrom: s?.nodeId === e && s?.id === t && s?.type === n,
		connectingTo: u,
		clickConnecting: i?.nodeId === e && i?.id === t && i?.type === n,
		isPossibleEndHandle: a === u4.Strict ? s?.type !== n : e !== s?.nodeId || t !== s?.id,
		connectionInProcess: !!s,
		clickConnectionInProcess: !!i,
		valid: u && l
	};
};
function F8({ type: e = "source", position: t = $.Top, isValidConnection: n, isConnectable: r = !0, isConnectableStart: i = !0, isConnectableEnd: a = !0, id: o, onConnect: s, children: c, className: l, onMouseDown: u, onTouchStart: d, ...f }, p) {
	let m = o || null, h = e === "target", g = db(), _ = O8(), { connectOnClick: v, noPanClassName: y, rfId: b } = M8(), { connectingFrom: x, connectingTo: S, clickConnecting: C, isPossibleEndHandle: w, connectionInProcess: T, clickConnectionInProcess: E, valid: D } = ub(P8(_, m, e), ob);
	_ || g.getState().onError?.("010", o4.error010());
	let O = (e) => {
		let { defaultEdgeOptions: t, onConnect: n, hasDefaultEdges: r } = g.getState(), i = {
			...t,
			...e
		};
		if (r) {
			let { edges: e, setEdges: t, onError: n } = g.getState();
			t(Qb(i, e, { onError: n }));
		}
		n?.(i), s?.(i);
	}, k = (e) => {
		if (!_) return;
		let t = f3(e.nativeEvent);
		if (i && (t && e.button === 0 || !t)) {
			let t = g.getState();
			y6.onPointerDown(e.nativeEvent, {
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
	return K("div", {
		"data-handleid": m,
		"data-nodeid": _,
		"data-handlepos": t,
		"data-id": `${b}-${_}-${m}-${e}`,
		className: Dg([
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
			let p = l3(t.target), h = n || c, { connection: v, isValid: y } = y6.isValid(t.nativeEvent, {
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
var I8 = i(t8(F8));
function L8({ data: e, isConnectable: t, sourcePosition: n = $.Bottom }) {
	return q(Xe, { children: [e?.label, K(I8, {
		type: "source",
		position: n,
		isConnectable: t
	})] });
}
function R8({ data: e, isConnectable: t, targetPosition: n = $.Top, sourcePosition: r = $.Bottom }) {
	return q(Xe, { children: [
		K(I8, {
			type: "target",
			position: n,
			isConnectable: t
		}),
		e?.label,
		K(I8, {
			type: "source",
			position: r,
			isConnectable: t
		})
	] });
}
function z8() {
	return null;
}
function B8({ data: e, isConnectable: t, targetPosition: n = $.Top }) {
	return q(Xe, { children: [K(I8, {
		type: "target",
		position: n,
		isConnectable: t
	}), e?.label] });
}
var V8 = {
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
}, H8 = {
	input: L8,
	default: R8,
	output: B8,
	group: z8
};
function U8(e) {
	return e.internals.handleBounds === void 0 ? {
		width: e.width ?? e.initialWidth ?? e.style?.width,
		height: e.height ?? e.initialHeight ?? e.style?.height
	} : {
		width: e.width ?? e.style?.width,
		height: e.height ?? e.style?.height
	};
}
var W8 = (e) => {
	let { width: t, height: n, x: r, y: i } = S4(e.nodeLookup, { filter: (e) => !!e.selected });
	return {
		width: U4(t) ? t : null,
		height: U4(n) ? n : null,
		userSelectionActive: e.userSelectionActive,
		transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${i}px)`
	};
};
function G8({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: n }) {
	let r = db(), { width: i, height: a, transformString: o, userSelectionActive: c } = ub(W8, ob), l = T8(), d = u(null);
	s(() => {
		n || d.current?.focus({ preventScroll: !0 });
	}, [n]);
	let f = !c && i !== null && a !== null;
	if (C8({
		nodeRef: d,
		disabled: !f
	}), !f) return null;
	let p = e ? (t) => {
		e(t, r.getState().nodes.filter((e) => e.selected));
	} : void 0;
	return K("div", {
		className: Dg([
			"react-flow__nodesselection",
			"react-flow__container",
			t
		]),
		style: { transform: o },
		children: K("div", {
			ref: d,
			className: "react-flow__nodesselection-rect",
			onContextMenu: p,
			tabIndex: n ? void 0 : -1,
			onKeyDown: n ? void 0 : (e) => {
				Object.prototype.hasOwnProperty.call(V8, e.key) && (e.preventDefault(), l({
					direction: V8[e.key],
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
var K8 = typeof window < "u" ? window : void 0, q8 = (e) => ({
	nodesSelectionActive: e.nodesSelectionActive,
	userSelectionActive: e.userSelectionActive
});
function J8({ children: e, onPaneClick: t, onPaneMouseEnter: n, onPaneMouseMove: r, onPaneMouseLeave: i, onPaneContextMenu: a, onPaneScroll: o, paneClickDistance: s, deleteKeyCode: c, selectionKeyCode: l, selectionOnDrag: u, selectionMode: d, onSelectionStart: f, onSelectionEnd: p, multiSelectionKeyCode: m, panActivationKeyCode: h, zoomActivationKeyCode: g, elementsSelectable: _, zoomOnScroll: v, zoomOnPinch: y, panOnScroll: b, panOnScrollSpeed: x, panOnScrollMode: S, zoomOnDoubleClick: C, panOnDrag: w, autoPanOnSelection: T, defaultViewport: E, translateExtent: D, minZoom: O, maxZoom: k, preventScrolling: A, onSelectionContextMenu: j, noWheelClassName: M, noPanClassName: N, disableKeyboardA11y: P, onViewportChange: F, isControlledViewport: ee }) {
	let { nodesSelectionActive: te, userSelectionActive: I } = ub(q8, ob), ne = zb(l, { target: K8 }), L = zb(h, { target: K8 }), re = L || w, R = L || b, ie = u && re !== !0, ae = ne || I || ie;
	return f8({
		deleteKeyCode: c,
		multiSelectionKeyCode: m
	}), K(g8, {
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
		children: q(x8, {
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
			children: [e, te && K(G8, {
				onSelectionContextMenu: j,
				noPanClassName: N,
				disableKeyboardA11y: P
			})]
		})
	});
}
J8.displayName = "FlowRenderer";
var Y8 = i(J8), X8 = (e) => (t) => e ? C4(t.nodeLookup, {
	x: 0,
	y: 0,
	width: t.width,
	height: t.height
}, t.transform, !0).map((e) => e.id) : Array.from(t.nodeLookup.keys());
function Z8(e) {
	return ub(a(X8(e), [e]), ob);
}
var Q8 = (e) => e.updateNodeInternals;
function $8() {
	let e = ub(Q8), [t] = d(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((t) => {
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
function ex({ node: e, nodeType: t, hasDimensions: n, resizeObserver: r }) {
	let i = db(), a = u(null), o = u(null), c = u(e.sourcePosition), l = u(e.targetPosition), d = u(t), f = n && !!e.internals.handleBounds;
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
function tx({ id: e, onClick: t, onMouseEnter: n, onMouseMove: r, onMouseLeave: i, onContextMenu: a, onDoubleClick: o, nodesDraggable: s, elementsSelectable: c, nodesConnectable: l, nodesFocusable: u, resizeObserver: d, noDragClassName: f, noPanClassName: p, disableKeyboardA11y: m, rfId: h, nodeTypes: g, nodeClickDistance: _, onError: v }) {
	let { node: y, internals: b, isParent: x } = ub((t) => {
		let n = t.nodeLookup.get(e), r = t.parentLookup.has(e);
		return {
			node: n,
			internals: n.internals,
			isParent: r
		};
	}, ob), S = y.type || "default", C = g?.[S] || H8[S];
	C === void 0 && (v?.("003", o4.error003(S)), S = "default", C = g?.default || H8.default);
	let w = !!(y.draggable || s && y.draggable === void 0), T = !!(y.selectable || c && y.selectable === void 0), E = !!(y.connectable || l && y.connectable === void 0), D = !!(y.focusable || u && y.focusable === void 0), O = db(), k = t3(y), A = ex({
		node: y,
		nodeType: S,
		hasDimensions: k,
		resizeObserver: d
	}), j = C8({
		nodeRef: A,
		disabled: y.hidden || !w,
		noDragClassName: f,
		handleSelector: y.dragHandle,
		nodeId: e,
		isSelectable: T,
		nodeClickDistance: _
	}), M = T8();
	if (y.hidden) return null;
	let N = e3(y), P = U8(y), F = T || w || t || n || r || i, ee = n ? (e) => n(e, { ...b.userNode }) : void 0, te = r ? (e) => r(e, { ...b.userNode }) : void 0, I = i ? (e) => i(e, { ...b.userNode }) : void 0, ne = a ? (e) => a(e, { ...b.userNode }) : void 0, L = o ? (e) => o(e, { ...b.userNode }) : void 0, re = (n) => {
		let { selectNodesOnDrag: r, nodeDragThreshold: i } = O.getState();
		T && (!r || !w || i > 0) && S8({
			id: e,
			store: O,
			nodeRef: A
		}), t && t(n, { ...b.userNode });
	}, R = (t) => {
		if (!(d3(t.nativeEvent) || m)) {
			if (c4.includes(t.key) && T) {
				let n = t.key === "Escape";
				S8({
					id: e,
					store: O,
					unselect: n,
					nodeRef: A
				});
			} else if (w && y.selected && Object.prototype.hasOwnProperty.call(V8, t.key)) {
				t.preventDefault();
				let { ariaLabelConfig: e } = O.getState();
				O.setState({ ariaLiveMessage: e["node.a11yDescription.ariaLiveMessage"]({
					direction: t.key.replace("Arrow", "").toLowerCase(),
					x: ~~b.positionAbsolute.x,
					y: ~~b.positionAbsolute.y
				}) }), M({
					direction: V8[t.key],
					factor: t.shiftKey ? 4 : 1
				});
			}
		}
	}, ie = () => {
		if (m || !A.current?.matches(":focus-visible")) return;
		let { transform: t, width: n, height: r, autoPanOnNodeFocus: i, setCenter: a } = O.getState();
		i && (C4(/* @__PURE__ */ new Map([[e, y]]), {
			x: 0,
			y: 0,
			width: n,
			height: r
		}, t, !0).length > 0 || a(y.position.x + N.width / 2, y.position.y + N.height / 2, { zoom: t[2] }));
	};
	return K("div", {
		className: Dg([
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
		"aria-describedby": m ? void 0 : `${mb}-${h}`,
		"aria-label": y.ariaLabel,
		...y.domAttributes,
		children: K(D8, {
			value: e,
			children: K(C, {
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
var nx = i(tx), rx = (e) => ({
	nodesConnectable: e.nodesConnectable,
	nodesFocusable: e.nodesFocusable,
	elementsSelectable: e.elementsSelectable,
	onError: e.onError
});
function ix(e) {
	let { nodesConnectable: t, nodesFocusable: n, elementsSelectable: r, onError: i } = ub(rx, ob), a = Z8(e.onlyRenderVisibleElements), o = $8();
	return K("div", {
		className: "react-flow__nodes",
		style: m8,
		children: a.map((a) => K(nx, {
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
ix.displayName = "NodeRenderer";
var ax = i(ix);
function ox(e) {
	return ub(a((t) => {
		if (!e) return t.edges.map((e) => e.id);
		let n = [];
		if (t.width && t.height) for (let e of t.edges) {
			let r = t.nodeLookup.get(e.source), i = t.nodeLookup.get(e.target);
			r && i && x3({
				sourceNode: r,
				targetNode: i,
				width: t.width,
				height: t.height,
				transform: t.transform
			}) && n.push(e.id);
		}
		return n;
	}, [e]), ob);
}
var sx = ({ color: e = "none", strokeWidth: t = 1 }) => {
	let n = {
		strokeWidth: t,
		...e && { stroke: e }
	};
	return K("polyline", {
		className: "arrow",
		style: n,
		strokeLinecap: "round",
		fill: "none",
		strokeLinejoin: "round",
		points: "-5,-4 0,0 -5,4"
	});
}, cx = ({ color: e = "none", strokeWidth: t = 1 }) => {
	let n = {
		strokeWidth: t,
		...e && {
			stroke: e,
			fill: e
		}
	};
	return K("polyline", {
		className: "arrowclosed",
		style: n,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		points: "-5,-4 0,0 -5,4 -5,-4"
	});
}, lx = {
	[h4.Arrow]: sx,
	[h4.ArrowClosed]: cx
};
function ux(e) {
	let t = db();
	return l(() => Object.prototype.hasOwnProperty.call(lx, e) ? lx[e] : (t.getState().onError?.("009", o4.error009(e)), null), [e]);
}
var dx = ({ id: e, type: t, color: n, width: r = 12.5, height: i = 12.5, markerUnits: a = "strokeWidth", strokeWidth: o, orient: s = "auto-start-reverse" }) => {
	let c = ux(t);
	return c ? K("marker", {
		className: "react-flow__arrowhead",
		id: e,
		markerWidth: `${r}`,
		markerHeight: `${i}`,
		viewBox: "-10 -10 20 20",
		markerUnits: a,
		orient: s,
		refX: "0",
		refY: "0",
		children: K(c, {
			color: n,
			strokeWidth: o
		})
	}) : null;
}, fx = ({ defaultColor: e, rfId: t }) => {
	let n = ub((e) => e.edges), r = ub((e) => e.defaultEdgeOptions), i = l(() => z3(n, {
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
	return i.length ? K("svg", {
		className: "react-flow__marker",
		"aria-hidden": "true",
		children: K("defs", { children: i.map((e) => K(dx, {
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
fx.displayName = "MarkerDefinitions";
var px = i(fx);
function mx({ x: e, y: t, label: n, labelStyle: r, labelShowBg: i = !0, labelBgStyle: a, labelBgPadding: o = [2, 4], labelBgBorderRadius: c = 2, children: l, className: f, ...p }) {
	let [m, h] = d({
		x: 1,
		y: 0,
		width: 0,
		height: 0
	}), g = Dg(["react-flow__edge-textwrapper", f]), _ = u(null);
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
	}, [n]), n ? q("g", {
		transform: `translate(${e - m.width / 2} ${t - m.height / 2})`,
		className: g,
		visibility: m.width ? "visible" : "hidden",
		...p,
		children: [
			i && K("rect", {
				width: m.width + 2 * o[0],
				x: -o[0],
				y: -o[1],
				height: m.height + 2 * o[1],
				className: "react-flow__edge-textbg",
				style: a,
				rx: c,
				ry: c
			}),
			K("text", {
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
mx.displayName = "EdgeText";
var hx = i(mx);
function gx({ path: e, labelX: t, labelY: n, label: r, labelStyle: i, labelShowBg: a, labelBgStyle: o, labelBgPadding: s, labelBgBorderRadius: c, interactionWidth: l = 20, ...u }) {
	return q(Xe, { children: [
		K("path", {
			...u,
			d: e,
			fill: "none",
			className: Dg(["react-flow__edge-path", u.className])
		}),
		l ? K("path", {
			d: e,
			fill: "none",
			strokeOpacity: 0,
			strokeWidth: l,
			className: "react-flow__edge-interaction"
		}) : null,
		r && U4(t) && U4(n) ? K(hx, {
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
function _x({ pos: e, x1: t, y1: n, x2: r, y2: i }) {
	return e === $.Left || e === $.Right ? [.5 * (t + r), n] : [t, .5 * (n + i)];
}
function vx({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top }) {
	let [o, s] = _x({
		pos: n,
		x1: e,
		y1: t,
		x2: r,
		y2: i
	}), [c, l] = _x({
		pos: a,
		x1: r,
		y1: i,
		x2: e,
		y2: t
	}), [u, d, f, p] = h3({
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
function yx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, sourcePosition: o, targetPosition: s, label: c, labelStyle: l, labelShowBg: u, labelBgStyle: d, labelBgPadding: f, labelBgBorderRadius: p, style: m, markerEnd: h, markerStart: g, interactionWidth: _ }) => {
		let [v, y, b] = vx({
			sourceX: n,
			sourceY: r,
			sourcePosition: o,
			targetX: i,
			targetY: a,
			targetPosition: s
		}), x = e.isInternal ? void 0 : t;
		return K(gx, {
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
var bx = yx({ isInternal: !1 }), xx = yx({ isInternal: !0 });
bx.displayName = "SimpleBezierEdge", xx.displayName = "SimpleBezierEdgeInternal";
function Sx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, label: o, labelStyle: s, labelShowBg: c, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: d, style: f, sourcePosition: p = $.Bottom, targetPosition: m = $.Top, markerEnd: h, markerStart: g, pathOptions: _, interactionWidth: v }) => {
		let [y, b, x] = M3({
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
		return K(gx, {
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
var Cx = Sx({ isInternal: !1 }), wx = Sx({ isInternal: !0 });
Cx.displayName = "SmoothStepEdge", wx.displayName = "SmoothStepEdgeInternal";
function Tx(e) {
	return i(({ id: t, ...n }) => {
		let r = e.isInternal ? void 0 : t;
		return K(Cx, {
			...n,
			id: r,
			pathOptions: l(() => ({
				borderRadius: 0,
				offset: n.pathOptions?.offset
			}), [n.pathOptions?.offset])
		});
	});
}
var Ex = Tx({ isInternal: !1 }), Dx = Tx({ isInternal: !0 });
Ex.displayName = "StepEdge", Dx.displayName = "StepEdgeInternal";
function Ox(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, label: o, labelStyle: s, labelShowBg: c, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: d, style: f, markerEnd: p, markerStart: m, interactionWidth: h }) => {
		let [g, _, v] = T3({
			sourceX: n,
			sourceY: r,
			targetX: i,
			targetY: a
		}), y = e.isInternal ? void 0 : t;
		return K(gx, {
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
var kx = Ox({ isInternal: !1 }), Ax = Ox({ isInternal: !0 });
kx.displayName = "StraightEdge", Ax.displayName = "StraightEdgeInternal";
function jx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, sourcePosition: o = $.Bottom, targetPosition: s = $.Top, label: c, labelStyle: l, labelShowBg: u, labelBgStyle: d, labelBgPadding: f, labelBgBorderRadius: p, style: m, markerEnd: h, markerStart: g, pathOptions: _, interactionWidth: v }) => {
		let [y, b, x] = v3({
			sourceX: n,
			sourceY: r,
			sourcePosition: o,
			targetX: i,
			targetY: a,
			targetPosition: s,
			curvature: _?.curvature
		}), S = e.isInternal ? void 0 : t;
		return K(gx, {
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
var Mx = jx({ isInternal: !1 }), Nx = jx({ isInternal: !0 });
Mx.displayName = "BezierEdge", Nx.displayName = "BezierEdgeInternal";
var Px = {
	default: Nx,
	straight: Ax,
	step: Dx,
	smoothstep: wx,
	simplebezier: xx
}, Fx = {
	sourceX: null,
	sourceY: null,
	targetX: null,
	targetY: null,
	sourcePosition: null,
	targetPosition: null,
	zIndex: void 0
}, Ix = (e, t, n) => n === $.Left ? e - t : n === $.Right ? e + t : e, Lx = (e, t, n) => n === $.Top ? e - t : n === $.Bottom ? e + t : e, Rx = "react-flow__edgeupdater";
function zx({ position: e, centerX: t, centerY: n, radius: r = 10, onMouseDown: i, onMouseEnter: a, onMouseOut: o, type: s }) {
	return K("circle", {
		onMouseDown: i,
		onMouseEnter: a,
		onMouseOut: o,
		className: Dg([Rx, `${Rx}-${s}`]),
		cx: Ix(t, r, e),
		cy: Lx(n, r, e),
		r,
		stroke: "transparent",
		fill: "transparent"
	});
}
function Bx({ isReconnectable: e, reconnectRadius: t, edge: n, sourceX: r, sourceY: i, targetX: a, targetY: o, sourcePosition: s, targetPosition: c, onReconnect: l, onReconnectStart: u, onReconnectEnd: d, setReconnecting: f, setUpdateHover: p }) {
	let m = db(), h = (e, t) => {
		if (e.button !== 0) return;
		let { autoPanOnConnect: r, domNode: i, connectionMode: a, connectionRadius: o, lib: s, onConnectStart: c, cancelConnection: p, nodeLookup: h, rfId: g, panBy: _, updateConnection: v } = m.getState(), y = t.type === "target";
		y6.onPointerDown(e.nativeEvent, {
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
	return q(Xe, { children: [(e === !0 || e === "source") && K(zx, {
		position: s,
		centerX: r,
		centerY: i,
		radius: t,
		onMouseDown: g,
		onMouseEnter: v,
		onMouseOut: y,
		type: "source"
	}), (e === !0 || e === "target") && K(zx, {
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
function Vx({ id: e, edgesFocusable: t, edgesReconnectable: n, elementsSelectable: r, onClick: i, onDoubleClick: o, onContextMenu: s, onMouseEnter: c, onMouseMove: f, onMouseLeave: p, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: _, rfId: v, edgeTypes: y, noPanClassName: b, onError: x, disableKeyboardA11y: S }) {
	let C = ub((t) => t.edgeLookup.get(e)), w = ub((e) => e.defaultEdgeOptions);
	C = w ? {
		...w,
		...C
	} : C;
	let T = C.type || "default", E = y?.[T] || Px[T];
	E === void 0 && (x?.("011", o4.error011(T)), T = "default", E = y?.default || Px.default);
	let D = !!(C.focusable || t && C.focusable === void 0), O = h !== void 0 && (C.reconnectable || n && C.reconnectable === void 0), k = !!(C.selectable || r && C.selectable === void 0), A = u(null), [j, M] = d(!1), [N, P] = d(!1), F = db(), { zIndex: ee = C.zIndex, sourceX: te, sourceY: I, targetX: ne, targetY: L, sourcePosition: re, targetPosition: R } = ub(a((t) => {
		let n = t.nodeLookup.get(C.source), r = t.nodeLookup.get(C.target);
		if (!n || !r) return Fx;
		let i = P3({
			id: e,
			sourceNode: n,
			targetNode: r,
			sourceHandle: C.sourceHandle || null,
			targetHandle: C.targetHandle || null,
			connectionMode: t.connectionMode,
			onError: x
		}), a = b3({
			selected: C.selected,
			zIndex: C.zIndex,
			sourceNode: n,
			targetNode: r,
			elevateOnSelect: t.elevateEdgesOnSelect,
			zIndexMode: t.zIndexMode
		});
		return {
			...i || Fx,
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
	]), ob), ie = l(() => C.markerStart ? `url('#${R3(C.markerStart, v)}')` : void 0, [C.markerStart, v]), ae = l(() => C.markerEnd ? `url('#${R3(C.markerEnd, v)}')` : void 0, [C.markerEnd, v]);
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
	return K("svg", {
		style: { zIndex: ee },
		children: q("g", {
			className: Dg([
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
				if (!S && c4.includes(t.key) && k) {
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
			"aria-describedby": D ? `${hb}-${v}` : void 0,
			ref: A,
			...C.domAttributes,
			children: [!N && K(E, {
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
			}), O && K(Bx, {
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
var Hx = i(Vx), Ux = (e) => ({
	edgesFocusable: e.edgesFocusable,
	edgesReconnectable: e.edgesReconnectable,
	elementsSelectable: e.elementsSelectable,
	connectionMode: e.connectionMode,
	onError: e.onError
});
function Wx({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: n, edgeTypes: r, noPanClassName: i, onReconnect: a, onEdgeContextMenu: o, onEdgeMouseEnter: s, onEdgeMouseMove: c, onEdgeMouseLeave: l, onEdgeClick: u, reconnectRadius: d, onEdgeDoubleClick: f, onReconnectStart: p, onReconnectEnd: m, disableKeyboardA11y: h }) {
	let { edgesFocusable: g, edgesReconnectable: _, elementsSelectable: v, onError: y } = ub(Ux, ob), b = ox(t);
	return q("div", {
		className: "react-flow__edges",
		children: [K(px, {
			defaultColor: e,
			rfId: n
		}), b.map((e) => K(Hx, {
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
Wx.displayName = "EdgeRenderer";
var Gx = i(Wx), Kx = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function qx({ children: e }) {
	let t = db(), n = u(null), [r] = d(() => t.getState().transform);
	return n8(() => {
		let e = null, r = () => {
			let r = t.getState().transform;
			e && r[0] === e[0] && r[1] === e[1] && r[2] === e[2] || (e = r, n.current && (n.current.style.transform = Kx(r)));
		};
		return r(), t.subscribe(r);
	}, [t]), K("div", {
		ref: n,
		className: "react-flow__viewport xyflow__viewport react-flow__container",
		style: { transform: Kx(r) },
		children: e
	});
}
function Jx(e) {
	let t = l8(), n = u(!1);
	s(() => {
		!n.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), n.current = !0);
	}, [e, t.viewportInitialized]);
}
var Yx = (e) => e.panZoom?.syncViewport;
function Xx(e) {
	let t = ub(Yx), n = db();
	return s(() => {
		e && (t?.(e), n.setState({ transform: [
			e.x,
			e.y,
			e.zoom
		] }));
	}, [e, t]), null;
}
function Zx(e) {
	return e.connection.inProgress ? {
		...e.connection,
		to: K4(e.connection.to, e.transform)
	} : { ...e.connection };
}
function Qx(e) {
	return e ? (t) => e(Zx(t)) : Zx;
}
function $x(e) {
	return ub(Qx(e), ob);
}
var e5 = (e) => ({
	nodesConnectable: e.nodesConnectable,
	isValid: e.connection.isValid,
	inProgress: e.connection.inProgress,
	width: e.width,
	height: e.height
});
function t5({ containerStyle: e, style: t, type: n, component: r }) {
	let { nodesConnectable: i, width: a, height: o, isValid: s, inProgress: c } = ub(e5, ob);
	return a && i && c ? K("svg", {
		style: e,
		width: a,
		height: o,
		className: "react-flow__connectionline react-flow__container",
		children: K("g", {
			className: Dg(["react-flow__connection", o3(s)]),
			children: K(n5, {
				style: t,
				type: n,
				CustomComponent: r,
				isValid: s
			})
		})
	}) : null;
}
var n5 = ({ style: e, type: t = m4.Bezier, CustomComponent: n, isValid: r }) => {
	let { inProgress: i, from: a, fromNode: o, fromHandle: s, fromPosition: c, to: l, toNode: u, toHandle: d, toPosition: f, pointer: p } = $x();
	if (!i) return;
	if (n) return K(n, {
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
		connectionStatus: o3(r),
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
		case m4.Bezier:
			[m] = v3(h);
			break;
		case m4.SimpleBezier:
			[m] = vx(h);
			break;
		case m4.Step:
			[m] = M3({
				...h,
				borderRadius: 0
			});
			break;
		case m4.SmoothStep:
			[m] = M3(h);
			break;
		default: [m] = T3(h);
	}
	return K("path", {
		d: m,
		fill: "none",
		className: "react-flow__connection-path",
		style: e
	});
};
n5.displayName = "ConnectionLine";
var r5 = {};
function i5(e = r5) {
	u(e), db(), s(() => {}, [e]);
}
function a5() {
	db(), u(!1), s(() => {}, []);
}
function o5({ nodeTypes: e, edgeTypes: t, onInit: n, onNodeClick: r, onEdgeClick: i, onNodeDoubleClick: a, onEdgeDoubleClick: o, onNodeMouseEnter: s, onNodeMouseMove: c, onNodeMouseLeave: l, onNodeContextMenu: u, onSelectionContextMenu: d, onSelectionStart: f, onSelectionEnd: p, connectionLineType: m, connectionLineStyle: h, connectionLineComponent: g, connectionLineContainerStyle: _, selectionKeyCode: v, selectionOnDrag: y, selectionMode: b, multiSelectionKeyCode: x, panActivationKeyCode: S, zoomActivationKeyCode: C, deleteKeyCode: w, onlyRenderVisibleElements: T, elementsSelectable: E, defaultViewport: D, translateExtent: O, minZoom: k, maxZoom: A, preventScrolling: j, defaultMarkerColor: M, zoomOnScroll: N, zoomOnPinch: P, panOnScroll: F, panOnScrollSpeed: ee, panOnScrollMode: te, zoomOnDoubleClick: I, panOnDrag: ne, autoPanOnSelection: L, onPaneClick: re, onPaneMouseEnter: R, onPaneMouseMove: ie, onPaneMouseLeave: ae, onPaneScroll: z, onPaneContextMenu: oe, paneClickDistance: se, nodeClickDistance: ce, onEdgeContextMenu: le, onEdgeMouseEnter: ue, onEdgeMouseMove: de, onEdgeMouseLeave: fe, reconnectRadius: pe, onReconnect: me, onReconnectStart: he, onReconnectEnd: B, noDragClassName: V, noWheelClassName: ge, noPanClassName: _e, disableKeyboardA11y: ve, nodeExtent: H, rfId: ye, viewport: be, onViewportChange: xe, nodesDraggable: Se }) {
	return i5(e), i5(t), a5(), Jx(n), Xx(be), K(Y8, {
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
		noDragClassName: V,
		noWheelClassName: ge,
		noPanClassName: _e,
		disableKeyboardA11y: ve,
		onViewportChange: xe,
		isControlledViewport: !!be,
		children: q(qx, { children: [
			K(Gx, {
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
				noPanClassName: _e,
				disableKeyboardA11y: ve,
				rfId: ye
			}),
			K(t5, {
				style: h,
				type: m,
				component: g,
				containerStyle: _
			}),
			K("div", { className: "react-flow__edgelabel-renderer" }),
			K(ax, {
				nodeTypes: e,
				onNodeClick: r,
				onNodeDoubleClick: a,
				onNodeMouseEnter: s,
				onNodeMouseMove: c,
				onNodeMouseLeave: l,
				onNodeContextMenu: u,
				nodeClickDistance: ce,
				onlyRenderVisibleElements: T,
				noPanClassName: _e,
				noDragClassName: V,
				disableKeyboardA11y: ve,
				nodeExtent: H,
				rfId: ye,
				nodesDraggable: Se
			}),
			K("div", { className: "react-flow__viewport-portal" })
		] })
	});
}
o5.displayName = "GraphView";
var s5 = i(o5), c5 = W4("React Flow", "https://reactflow.dev/"), l5 = ({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, width: i, height: a, fitView: o, fitViewOptions: s, minZoom: c = .5, maxZoom: l = 2, nodeOrigin: u, nodeExtent: d, zIndexMode: f = "basic" } = {}) => {
	let p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = r ?? t ?? [], v = n ?? e ?? [], y = u ?? [0, 0], b = d ?? s4;
	r6(h, g, _);
	let { nodesInitialized: x } = J3(v, p, m, {
		nodeOrigin: y,
		nodeExtent: b,
		zIndexMode: f
	}), S = [
		0,
		0,
		1
	];
	if (o && i && a) {
		let { x: e, y: t, zoom: n } = Z4(S4(p, { filter: (e) => !(!e.width && !e.initialWidth || !e.height && !e.initialHeight) }), i, a, c, l, s?.padding ?? .1);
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
		translateExtent: s4,
		nodeExtent: b,
		nodesSelectionActive: !1,
		userSelectionActive: !1,
		userSelectionRect: null,
		connectionMode: u4.Strict,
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
		connection: { ...p4 },
		connectionClickStartHandle: null,
		connectOnClick: !0,
		ariaLiveMessage: "",
		autoPanOnConnect: !0,
		autoPanOnNodeDrag: !0,
		autoPanOnNodeFocus: !0,
		autoPanSpeed: 15,
		connectionRadius: 20,
		onError: c5,
		isValidConnection: void 0,
		onSelectionChangeHandlers: [],
		lib: "react",
		debug: !1,
		ariaLabelConfig: l4,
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
}, u5 = ({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, width: i, height: a, fitView: o, fitViewOptions: s, minZoom: c, maxZoom: l, nodeOrigin: u, nodeExtent: d, zIndexMode: f }) => ab((p, m) => {
	async function h() {
		let { nodeLookup: e, panZoom: t, fitViewOptions: n, fitViewResolver: r, width: i, height: a, minZoom: o, maxZoom: s } = m();
		t && (await E4({
			nodes: e,
			width: i,
			height: a,
			panZoom: t,
			minZoom: o,
			maxZoom: s
		}, n), r?.resolve(!0), p({ fitViewResolver: null }));
	}
	return {
		...l5({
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
			let { nodeLookup: t, parentLookup: n, nodeOrigin: r, nodeExtent: i, elevateNodesOnSelect: a, fitViewQueued: o, zIndexMode: s, nodesSelectionActive: c } = m(), { nodesInitialized: l, hasSelectedNodes: u } = J3(e, t, n, {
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
			r6(t, n, e), p({ edges: e });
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
			let { triggerNodeChanges: t, nodeLookup: n, parentLookup: r, domNode: i, nodeOrigin: a, nodeExtent: o, debug: s, fitViewQueued: c, zIndexMode: l } = m(), { changes: u, updatedInternals: d } = e6(e, n, r, i, a, o, l);
			d && (G3(n, r, {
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
					let t = I3(e, o.fromHandle, $.Left, !0);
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
				let { parentLookup: e, nodeOrigin: t } = m(), a = $3(n, i, e, t);
				r.push(...a);
			}
			for (let e of c.values()) r = e(r);
			a(r);
		},
		triggerNodeChanges: (e) => {
			let { onNodesChange: t, setNodes: n, nodes: r, hasDefaultNodes: i, debug: a } = m();
			e?.length && (i && n(Gb(e, r)), a && console.log("React Flow: trigger node changes", e), t?.(e));
		},
		triggerEdgeChanges: (e) => {
			let { onEdgesChange: t, setEdges: n, edges: r, hasDefaultEdges: i, debug: a } = m();
			e?.length && (i && n(Kb(e, r)), a && console.log("React Flow: trigger edge changes", e), t?.(e));
		},
		addSelectedNodes: (e) => {
			let { multiSelectionActive: t, edgeLookup: n, nodeLookup: r, triggerNodeChanges: i, triggerEdgeChanges: a } = m();
			t ? i(e.map((e) => qb(e, !0))) : (i(Jb(r, /* @__PURE__ */ new Set([...e]))), a(Jb(n)));
		},
		addSelectedEdges: (e) => {
			let { multiSelectionActive: t, edgeLookup: n, nodeLookup: r, triggerNodeChanges: i, triggerEdgeChanges: a } = m();
			t ? a(e.map((e) => qb(e, !0))) : (a(Jb(n, /* @__PURE__ */ new Set([...e]))), i(Jb(r, /* @__PURE__ */ new Set())));
		},
		unselectNodesAndEdges: ({ nodes: e, edges: t } = {}) => {
			let { edges: n, nodes: r, nodeLookup: i, triggerNodeChanges: a, triggerEdgeChanges: o } = m(), s = e || r, c = t || n, l = [];
			for (let e of s) e.selected && l.push(qb(e.id, !1));
			let u = [];
			for (let e of c) e.selected && u.push(qb(e.id, !1));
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
			let a = t.reduce((e, t) => t.selected ? [...e, qb(t.id, !1)] : e, []), o = e.reduce((e, t) => t.selected ? [...e, qb(t.id, !1)] : e, []);
			n(a), r(o);
		},
		setNodeExtent: (e) => {
			let { nodes: t, nodeLookup: n, parentLookup: r, nodeOrigin: i, elevateNodesOnSelect: a, nodeExtent: o, zIndexMode: s } = m();
			(e[0][0] !== o[0][0] || e[0][1] !== o[0][1] || e[1][0] !== o[1][0] || e[1][1] !== o[1][1]) && (J3(t, n, r, {
				nodeOrigin: i,
				nodeExtent: e,
				elevateNodesOnSelect: a,
				checkEquality: !1,
				zIndexMode: s
			}), p({ nodeExtent: e }));
		},
		panBy: (e) => {
			let { transform: t, width: n, height: r, panZoom: i, translateExtent: a } = m();
			return t6({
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
			p({ connection: { ...p4 } });
		},
		updateConnection: (e) => {
			p({ connection: e });
		},
		reset: () => p({ ...l5() })
	};
}, Object.is);
function d5({ initialNodes: e, initialEdges: t, defaultNodes: n, defaultEdges: r, initialWidth: i, initialHeight: a, initialMinZoom: o, initialMaxZoom: s, initialFitViewOptions: c, fitView: l, nodeOrigin: u, nodeExtent: f, zIndexMode: p, children: m }) {
	let [h] = d(() => u5({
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
	return K(cb, {
		value: h,
		children: K(o8, { children: K(j8, { children: m }) })
	});
}
function f5({ children: e, nodes: t, edges: n, defaultNodes: r, defaultEdges: i, width: a, height: s, fitView: c, fitViewOptions: l, minZoom: u, maxZoom: d, nodeOrigin: f, nodeExtent: p, zIndexMode: m }) {
	return o(sb) ? K(Xe, { children: e }) : K(d5, {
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
var p5 = {
	width: "100%",
	height: "100%",
	overflow: "hidden",
	position: "relative",
	zIndex: 0
};
function m5({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, className: i, nodeTypes: o, edgeTypes: s, onNodeClick: c, onEdgeClick: l, onInit: u, onMove: d, onMoveStart: f, onMoveEnd: p, onConnect: m, onConnectStart: h, onConnectEnd: g, onClickConnectStart: _, onClickConnectEnd: v, onNodeMouseEnter: y, onNodeMouseMove: b, onNodeMouseLeave: x, onNodeContextMenu: S, onNodeDoubleClick: C, onNodeDragStart: w, onNodeDrag: T, onNodeDragStop: E, onNodesDelete: D, onEdgesDelete: O, onDelete: k, onSelectionChange: A, onSelectionDragStart: j, onSelectionDrag: M, onSelectionDragStop: N, onSelectionContextMenu: P, onSelectionStart: F, onSelectionEnd: ee, onBeforeDelete: te, connectionMode: I, connectionLineType: ne = m4.Bezier, connectionLineStyle: L, connectionLineComponent: re, connectionLineContainerStyle: R, deleteKeyCode: ie = "Backspace", selectionKeyCode: ae = "Shift", selectionOnDrag: z = !1, selectionMode: oe = f4.Full, panActivationKeyCode: se = "Space", multiSelectionKeyCode: ce = Q4() ? "Meta" : "Control", zoomActivationKeyCode: le = Q4() ? "Meta" : "Control", snapToGrid: ue, snapGrid: de, onlyRenderVisibleElements: fe = !1, selectNodesOnDrag: pe, nodesDraggable: me, autoPanOnNodeFocus: he, nodesConnectable: B, nodesFocusable: V, nodeOrigin: ge = Ab, edgesFocusable: _e, edgesReconnectable: ve, elementsSelectable: H = !0, defaultViewport: ye = jb, minZoom: be = .5, maxZoom: xe = 2, translateExtent: Se = s4, preventScrolling: Ce = !0, nodeExtent: we, defaultMarkerColor: Te = "#b1b1b7", zoomOnScroll: Ee = !0, zoomOnPinch: De = !0, panOnScroll: U = !1, panOnScrollSpeed: Oe = .5, panOnScrollMode: ke = d4.Free, zoomOnDoubleClick: Ae = !0, panOnDrag: je = !0, onPaneClick: Me, onPaneMouseEnter: Ne, onPaneMouseMove: Pe, onPaneMouseLeave: W, onPaneScroll: G, onPaneContextMenu: Fe, paneClickDistance: Ie = 1, nodeClickDistance: Le = 0, children: Re, onReconnect: ze, onReconnectStart: Be, onReconnectEnd: Ve, onEdgeContextMenu: He, onEdgeDoubleClick: Ue, onEdgeMouseEnter: We, onEdgeMouseMove: Ge, onEdgeMouseLeave: Ke, reconnectRadius: qe = 10, onNodesChange: Je, onEdgesChange: Ye, noDragClassName: Xe = "nodrag", noWheelClassName: Ze = "nowheel", noPanClassName: Qe = "nopan", fitView: $e, fitViewOptions: et, connectOnClick: tt, attributionPosition: nt, proOptions: rt, defaultEdgeOptions: it, elevateNodesOnSelect: at = !0, elevateEdgesOnSelect: ot = !1, disableKeyboardA11y: st = !1, autoPanOnConnect: ct, autoPanOnNodeDrag: lt, autoPanOnSelection: ut = !0, autoPanSpeed: dt, connectionRadius: ft, isValidConnection: pt, onError: mt, style: ht, id: gt, nodeDragThreshold: _t, connectionDragThreshold: vt, viewport: yt, onViewportChange: bt, width: xt, height: St, colorMode: Ct = "light", debug: wt, onScroll: Tt, ariaLabelConfig: Et, zIndexMode: Dt = "basic", ...Ot }, kt) {
	let At = gt || "1", jt = Lb(Ct), Mt = a((e) => {
		e.currentTarget.scrollTo({
			top: 0,
			left: 0,
			behavior: "instant"
		}), Tt?.(e);
	}, [Tt]);
	return K("div", {
		"data-testid": "rf__wrapper",
		...Ot,
		onScroll: Mt,
		style: {
			...ht,
			...p5
		},
		ref: kt,
		className: Dg([
			"react-flow",
			i,
			jt
		]),
		id: gt,
		role: "application",
		children: q(f5, {
			nodes: e,
			edges: t,
			width: xt,
			height: St,
			fitView: $e,
			fitViewOptions: et,
			minZoom: be,
			maxZoom: xe,
			nodeOrigin: ge,
			nodeExtent: we,
			zIndexMode: Dt,
			children: [
				K(Fb, {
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
					nodesFocusable: V,
					edgesFocusable: _e,
					edgesReconnectable: ve,
					elementsSelectable: H,
					elevateNodesOnSelect: at,
					elevateEdgesOnSelect: ot,
					minZoom: be,
					maxZoom: xe,
					nodeExtent: we,
					onNodesChange: Je,
					onEdgesChange: Ye,
					snapToGrid: ue,
					snapGrid: de,
					connectionMode: I,
					translateExtent: Se,
					connectOnClick: tt,
					defaultEdgeOptions: it,
					fitView: $e,
					fitViewOptions: et,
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
					noPanClassName: Qe,
					nodeOrigin: ge,
					rfId: At,
					autoPanOnConnect: ct,
					autoPanOnNodeDrag: lt,
					autoPanSpeed: dt,
					onError: mt,
					connectionRadius: ft,
					isValidConnection: pt,
					selectNodesOnDrag: pe,
					nodeDragThreshold: _t,
					connectionDragThreshold: vt,
					onBeforeDelete: te,
					debug: wt,
					ariaLabelConfig: Et,
					zIndexMode: Dt
				}),
				K(s5, {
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
					defaultViewport: ye,
					translateExtent: Se,
					minZoom: be,
					maxZoom: xe,
					preventScrolling: Ce,
					zoomOnScroll: Ee,
					zoomOnPinch: De,
					zoomOnDoubleClick: Ae,
					panOnScroll: U,
					panOnScrollSpeed: Oe,
					panOnScrollMode: ke,
					panOnDrag: je,
					autoPanOnSelection: ut,
					onPaneClick: Me,
					onPaneMouseEnter: Ne,
					onPaneMouseMove: Pe,
					onPaneMouseLeave: W,
					onPaneScroll: G,
					onPaneContextMenu: Fe,
					paneClickDistance: Ie,
					nodeClickDistance: Le,
					onSelectionContextMenu: P,
					onSelectionStart: F,
					onSelectionEnd: ee,
					onReconnect: ze,
					onReconnectStart: Be,
					onReconnectEnd: Ve,
					onEdgeContextMenu: He,
					onEdgeDoubleClick: Ue,
					onEdgeMouseEnter: We,
					onEdgeMouseMove: Ge,
					onEdgeMouseLeave: Ke,
					reconnectRadius: qe,
					defaultMarkerColor: Te,
					noDragClassName: Xe,
					noWheelClassName: Ze,
					noPanClassName: Qe,
					rfId: At,
					disableKeyboardA11y: st,
					nodeExtent: we,
					viewport: yt,
					onViewportChange: bt,
					nodesDraggable: me
				}),
				K(kb, { onSelectionChange: A }),
				Re,
				K(Cb, {
					proOptions: rt,
					position: nt
				}),
				K(bb, {
					rfId: At,
					disableKeyboardA11y: st
				})
			]
		})
	});
}
var h5 = t8(m5);
o4.error014();
function g5({ dimensions: e, lineWidth: t, variant: n, className: r }) {
	return K("path", {
		strokeWidth: t,
		d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`,
		className: Dg([
			"react-flow__background-pattern",
			n,
			r
		])
	});
}
function _5({ radius: e, className: t }) {
	return K("circle", {
		cx: e,
		cy: e,
		r: e,
		className: Dg([
			"react-flow__background-pattern",
			"dots",
			t
		])
	});
}
var v5;
(function(e) {
	e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(v5 ||= {});
var y5 = {
	[v5.Dots]: 1,
	[v5.Lines]: 1,
	[v5.Cross]: 6
}, b5 = (e) => ({
	transform: e.transform,
	patternId: `pattern-${e.rfId}`
});
function x5({ id: e, variant: t = v5.Dots, gap: n = 20, size: r, lineWidth: i = 1, offset: a = 0, color: o, bgColor: s, style: c, className: l, patternClassName: d }) {
	let f = u(null), { transform: p, patternId: m } = ub(b5, ob), h = r || y5[t], g = t === v5.Dots, _ = t === v5.Cross, v = Array.isArray(n) ? n : [n, n], y = [v[0] * p[2] || 1, v[1] * p[2] || 1], b = h * p[2], x = Array.isArray(a) ? a : [a, a], S = _ ? [b, b] : y, C = [x[0] * p[2] + S[0] / 2, x[1] * p[2] + S[1] / 2], w = `${m}${e || ""}`;
	return q("svg", {
		className: Dg(["react-flow__background", l]),
		style: {
			...c,
			...m8,
			"--xy-background-color-props": s,
			"--xy-background-pattern-color-props": o
		},
		ref: f,
		"data-testid": "rf__background",
		children: [K("pattern", {
			id: w,
			x: p[0] % y[0],
			y: p[1] % y[1],
			width: y[0],
			height: y[1],
			patternUnits: "userSpaceOnUse",
			patternTransform: `translate(-${C[0]},-${C[1]})`,
			children: g ? K(_5, {
				radius: b / 2,
				className: d
			}) : K(g5, {
				dimensions: S,
				lineWidth: i,
				variant: t,
				className: d
			})
		}), K("rect", {
			x: "0",
			y: "0",
			width: "100%",
			height: "100%",
			fill: `url(#${w})`
		})]
	});
}
x5.displayName = "Background";
var S5 = i(x5);
function C5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		children: K("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" })
	});
}
function w5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 5",
		children: K("path", { d: "M0 0h32v4.2H0z" })
	});
}
function T5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 30",
		children: K("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" })
	});
}
function E5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 25 32",
		children: K("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" })
	});
}
function D5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 25 32",
		children: K("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" })
	});
}
function O5({ children: e, className: t, ...n }) {
	return K("button", {
		type: "button",
		className: Dg(["react-flow__controls-button", t]),
		...n,
		children: e
	});
}
var k5 = (e) => ({
	isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
	minZoomReached: e.transform[2] <= e.minZoom,
	maxZoomReached: e.transform[2] >= e.maxZoom,
	ariaLabelConfig: e.ariaLabelConfig
});
function A5({ style: e, showZoom: t = !0, showFitView: n = !0, showInteractive: r = !0, fitViewOptions: i, onZoomIn: a, onZoomOut: o, onFitView: s, onInteractiveChange: c, className: l, children: u, position: d = "bottom-left", orientation: f = "vertical", "aria-label": p }) {
	let m = db(), { isInteractive: h, minZoomReached: g, maxZoomReached: _, ariaLabelConfig: v } = ub(k5, ob), { zoomIn: y, zoomOut: b, fitView: x } = l8();
	return q(xb, {
		className: Dg([
			"react-flow__controls",
			f === "horizontal" ? "horizontal" : "vertical",
			l
		]),
		position: d,
		style: e,
		"data-testid": "rf__controls",
		"aria-label": p ?? v["controls.ariaLabel"],
		children: [
			t && q(Xe, { children: [K(O5, {
				onClick: () => {
					y(), a?.();
				},
				className: "react-flow__controls-zoomin",
				title: v["controls.zoomIn.ariaLabel"],
				"aria-label": v["controls.zoomIn.ariaLabel"],
				disabled: _,
				children: K(C5, {})
			}), K(O5, {
				onClick: () => {
					b(), o?.();
				},
				className: "react-flow__controls-zoomout",
				title: v["controls.zoomOut.ariaLabel"],
				"aria-label": v["controls.zoomOut.ariaLabel"],
				disabled: g,
				children: K(w5, {})
			})] }),
			n && K(O5, {
				className: "react-flow__controls-fitview",
				onClick: () => {
					x(i), s?.();
				},
				title: v["controls.fitView.ariaLabel"],
				"aria-label": v["controls.fitView.ariaLabel"],
				children: K(T5, {})
			}),
			r && K(O5, {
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
				children: K(h ? D5 : E5, {})
			}),
			u
		]
	});
}
A5.displayName = "Controls", i(A5);
function j5({ id: e, x: t, y: n, width: r, height: i, style: a, color: o, strokeColor: s, strokeWidth: c, className: l, borderRadius: u, shapeRendering: d, selected: f, onClick: p }) {
	let { background: m, backgroundColor: h } = a || {}, g = o || m || h;
	return K("rect", {
		className: Dg([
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
var M5 = i(j5), N5 = (e) => e.nodes.map((e) => e.id), P5 = (e) => e instanceof Function ? e : () => e;
function F5({ nodeStrokeColor: e, nodeColor: t, nodeClassName: n = "", nodeBorderRadius: r = 5, nodeStrokeWidth: i, nodeComponent: a = M5, onClick: o }) {
	let s = ub(N5, ob), c = P5(t), l = P5(e), u = P5(n), d = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
	return K(Xe, { children: s.map((e) => K(L5, {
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
function I5({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: n, nodeClassNameFunc: r, nodeBorderRadius: i, nodeStrokeWidth: a, shapeRendering: o, NodeComponent: s, onClick: c }) {
	let { node: l, x: u, y: d, width: f, height: p } = ub((t) => {
		let n = t.nodeLookup.get(e);
		if (!n) return {
			node: void 0,
			x: 0,
			y: 0,
			width: 0,
			height: 0
		};
		let r = n.internals.userNode, { x: i, y: a } = n.internals.positionAbsolute, { width: o, height: s } = e3(r);
		return {
			node: r,
			x: i,
			y: a,
			width: o,
			height: s
		};
	}, ob);
	return !l || l.hidden || !t3(l) ? null : K(s, {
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
var L5 = i(I5), R5 = i(F5), z5 = 200, B5 = 150, V5 = (e) => !e.hidden, H5 = (e) => {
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
		boundingRect: n ? z4(S4(e.nodeLookup, { filter: V5 }), t) : t,
		rfId: e.rfId,
		panZoom: e.panZoom,
		translateExtent: e.translateExtent,
		flowWidth: e.width,
		flowHeight: e.height,
		ariaLabelConfig: e.ariaLabelConfig
	};
}, U5 = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, W5 = (e, t) => U5(e.viewBB, t.viewBB) && U5(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, G5 = "react-flow__minimap-desc";
function K5({ style: e, className: t, nodeStrokeColor: n, nodeColor: r, nodeClassName: i = "", nodeBorderRadius: o = 5, nodeStrokeWidth: c, nodeComponent: l, bgColor: d, maskColor: f, maskStrokeColor: p, maskStrokeWidth: m, position: h = "bottom-right", onClick: g, onNodeClick: _, pannable: v = !1, zoomable: y = !1, ariaLabel: b, inversePan: x, zoomStep: S = 1, offsetScale: C = 5 }) {
	let w = db(), T = u(null), { boundingRect: E, panZoom: D, viewBB: O, rfId: k, translateExtent: A, flowWidth: j, flowHeight: M, ariaLabelConfig: N } = ub(H5, W5), P = e?.width ?? z5, F = e?.height ?? B5, ee = E.width / P, te = E.height / F, I = Math.max(ee, te), ne = I * P, L = I * F, re = C * I, R = E.x - (ne - E.width) / 2 - re, ie = E.y - (L - E.height) / 2 - re, ae = ne + re * 2, z = L + re * 2, oe = `${G5}-${k}`, se = u(0), ce = u();
	se.current = I, s(() => {
		let e = w.getState().panZoom;
		if (T.current && e) return ce.current = b6({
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
	return K(xb, {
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
		className: Dg(["react-flow__minimap", t]),
		"data-testid": "rf__minimap",
		children: q("svg", {
			width: P,
			height: F,
			viewBox: `${R} ${ie} ${ae} ${z}`,
			className: "react-flow__minimap-svg",
			role: "img",
			"aria-labelledby": oe,
			ref: T,
			onClick: le,
			children: [
				fe && K("title", {
					id: oe,
					children: fe
				}),
				K(R5, {
					onClick: de,
					nodeColor: r,
					nodeStrokeColor: n,
					nodeBorderRadius: o,
					nodeClassName: i,
					nodeStrokeWidth: c,
					nodeComponent: l
				}),
				K("path", {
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
K5.displayName = "MiniMap", i(K5);
var q5 = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, J5 = {
	[F6.Line]: "right",
	[F6.Handle]: "bottom-right"
};
function Y5({ nodeId: e, position: t, variant: n = F6.Handle, className: r, style: i = void 0, children: o, color: c, minWidth: l = 10, minHeight: d = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: p = Number.MAX_VALUE, keepAspectRatio: m = !1, resizeDirection: h, autoScale: g = !0, shouldResize: _, onResizeStart: v, onResize: y, onResizeEnd: b }) {
	let x = O8(), S = typeof e == "string" ? e : x, C = db(), w = u(null), T = n === F6.Handle, E = ub(a(q5(T && g), [T, g]), ob), D = u(null), O = t ?? J5[n];
	s(() => {
		if (w.current && S) return D.current ||= K6({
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
					let t = c.origin ?? a, n = e.width ?? c.measured.width ?? 0, l = e.height ?? c.measured.height ?? 0, u = $3([{
						id: c.id,
						parentId: c.parentId,
						rect: {
							width: n,
							height: l,
							...n3({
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
	return K("div", {
		className: Dg([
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
i(Y5);
// crafterwf-widget-bundle/components/projectTools/workflowFlowHandle.js
function X5(e) {
	return f.createElement(I8, {
		isConnectable: !0,
		isConnectableStart: e.type === "source",
		isConnectableEnd: e.type === "target",
		...e
	});
}
var Z5 = W({
	allowAddPackage: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.allowAddPackage",
		defaultMessage: "+ Package"
	},
	roleRules: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.roleRules",
		defaultMessage: "Role rules"
	},
	contentRules: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.contentRules",
		defaultMessage: "Content rules"
	}
}), Q5 = i(({ data: e, selected: t }) => {
	let n = ke(), { formatMessage: r } = G(), i = e, a = em(i.color), o = t || i.selected ? n.palette.primary.main : n.palette.divider, s = lf(i.actionType) ? ff(i.actionType, r) : null, c = {
		width: 20,
		height: 20,
		border: `3px solid ${n.palette.background.paper}`,
		background: n.palette.primary.main,
		boxShadow: n.shadows[2]
	};
	return /* @__PURE__ */ q(Xe, { children: [
		/* @__PURE__ */ K(X5, {
			type: "target",
			position: $.Left,
			id: "target",
			style: c
		}),
		/* @__PURE__ */ q("div", {
			className: "crafterwf-workflow-step-node",
			style: {
				width: 340,
				minHeight: 140,
				boxSizing: "border-box",
				borderRadius: 12,
				borderStyle: "solid",
				borderWidth: 3,
				borderTopWidth: 8,
				borderTopColor: a,
				borderRightColor: o,
				borderBottomColor: o,
				borderLeftColor: o,
				background: n.palette.background.paper,
				color: n.palette.text.primary,
				opacity: 1,
				boxShadow: n.shadows[3],
				padding: "16px 18px",
				cursor: "grab",
				position: "relative",
				zIndex: 1
			},
			children: [/* @__PURE__ */ K(U, {
				variant: "h6",
				fontWeight: 700,
				sx: {
					fontSize: "1.15rem",
					lineHeight: 1.3,
					pr: 1
				},
				children: i.label
			}), /* @__PURE__ */ q("div", {
				style: {
					display: "flex",
					flexWrap: "wrap",
					gap: 8,
					marginTop: 12
				},
				children: [
					i.allowAddPackage ? /* @__PURE__ */ K(j, {
						label: r(Z5.allowAddPackage),
						size: "medium",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					s ? /* @__PURE__ */ K(j, {
						label: s,
						size: "medium",
						color: "primary",
						variant: "outlined",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					i.hasRoleRules ? /* @__PURE__ */ K(j, {
						label: r(Z5.roleRules),
						size: "medium",
						variant: "outlined",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					i.hasContentRules ? /* @__PURE__ */ K(j, {
						label: r(Z5.contentRules),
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
		/* @__PURE__ */ K(X5, {
			type: "source",
			position: $.Right,
			id: "source",
			style: c
		})
	] });
}), $5 = "crafterwf-react-flow-styles", e7 = "crafterwf-react-flow-critical";
function t7(e, t, n, r) {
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
function n7(e) {
	let t = "/studio/static-assets/plugins/de/xima/craftercms/plugin/crafterwf/apps/crafterwf/react-flow.css";
	return e ? `${t}?siteId=${encodeURIComponent(e)}` : t;
}
function r7(e) {
	let t = ke();
	s(() => {
		let n = t.palette.background.default, r = t.palette.background.paper, i = t.palette.background.paper, a = t.palette.primary.main, o = document.getElementById(e7);
		o || (o = document.createElement("style"), o.id = e7, document.head.appendChild(o)), o.textContent = t7(n, r, i, a);
		let s = $5, c = n7(e), l = document.getElementById(s);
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
var i7 = "transition::", a7 = {
	type: h4.ArrowClosed,
	width: 14,
	height: 14
};
function o7(e, t) {
	return `${i7}${s7(e, t)}`;
}
function s7(e, t) {
	return `${e}::${t}`;
}
function c7(e) {
	return e.startsWith("transition::") ? l7(e.slice(12)) : null;
}
function l7(e) {
	let t = e.indexOf("::");
	if (t <= 0) return null;
	let n = e.slice(0, t), r = e.slice(t + 2);
	return !n || !r ? null : {
		sourceKey: n,
		targetKey: r
	};
}
function u7(e, t, n, r) {
	return {
		x: (e + n) / 2,
		y: (t + r) / 2
	};
}
function d7(e, t, n, r) {
	let i = n - e, a = r - t, o = Math.hypot(i, a) || 1;
	return {
		x: -a / o,
		y: i / o
	};
}
function f7(e, t, n, r, i) {
	let { x: a, y: o } = d7(e, t, n, r), s = (Math.hypot(n - e, r - t) || 1) * (i ? .22 : .12), c = i ? -1 : 1;
	return {
		offsetX: a * s * c,
		offsetY: o * s * c
	};
}
function p7(e, t, n, r, i) {
	let { x: a, y: o } = d7(e, t, n, r), s = (Math.hypot(n - e, r - t) || 1) * (i - .25) * .55;
	return {
		offsetX: a * s,
		offsetY: o * s
	};
}
function m7(e, t, n, r, i, a) {
	let { x: o, y: s } = u7(e, t, n, r);
	return {
		offsetX: i - o,
		offsetY: a - s
	};
}
function h7(e, t, n) {
	return e?.[s7(t, n)];
}
function g7(e, t, n, r, i, a) {
	return e && typeof e.offsetX == "number" && typeof e.offsetY == "number" ? {
		offsetX: e.offsetX,
		offsetY: e.offsetY
	} : e && typeof e.curvature == "number" && Number.isFinite(e.curvature) ? p7(t, n, r, i, Math.max(.05, Math.min(.9, e.curvature))) : f7(t, n, r, i, a);
}
function _7(e, t, n, r, i) {
	let { x: a, y: o } = u7(e, t, n, r), s = a + i.offsetX, c = o + i.offsetY, l = 2 * s - a, u = 2 * c - o, d = `M ${e},${t} Q ${l},${u} ${n},${r}`, f = .5;
	return {
		path: d,
		handleX: s,
		handleY: c,
		labelX: .25 * e + f * l + f * f * n,
		labelY: .25 * t + f * u + f * f * r
	};
}
function v7(e, t) {
	if (!e) return {};
	let n = new Map(t.filter((e) => e.id).map((e) => [e.id, e.clientKey])), r = {};
	return Object.entries(e).forEach(([e, i]) => {
		let a = l7(e);
		if (!a || !i || typeof i != "object") return;
		let o = n.get(a.sourceKey) ?? a.sourceKey, s = n.get(a.targetKey) ?? a.targetKey;
		t.some((e) => e.clientKey === o) && t.some((e) => e.clientKey === s) && (r[s7(o, s)] = i);
	}), r;
}
function y7(e, t) {
	let n = new Map(t.filter((e) => e.id).map((e) => [e.clientKey, e.id])), r = {};
	return Object.entries(e).forEach(([e, t]) => {
		let i = l7(e);
		if (!i) return;
		let a = n.get(i.sourceKey) ?? i.sourceKey, o = n.get(i.targetKey) ?? i.targetKey;
		r[s7(a, o)] = t;
	}), r;
}
function b7(e, t) {
	let n = {};
	return Object.entries(e).forEach(([e, r]) => {
		let i = l7(e);
		i && i.sourceKey !== t && i.targetKey !== t && (n[e] = r);
	}), n;
}
// crafterwf-widget-bundle/components/projectTools/WorkflowMoveEdge.tsx
var x7 = e.createContext(null);
function S7(e, t, n, r, i) {
	return e && typeof e.offsetX == "number" && typeof e.offsetY == "number" ? {
		offsetX: e.offsetX,
		offsetY: e.offsetY
	} : g7(e, t, n, r, i, !!e?.backward);
}
var C7 = i(({ id: e, sourceX: t, sourceY: n, targetX: r, targetY: i, markerEnd: c, style: l, selected: d, label: f, labelStyle: p, labelBgStyle: m, labelBgPadding: h, labelBgBorderRadius: g, data: _ }) => {
	let v = ke(), { screenToFlowPosition: y } = l8(), b = o(x7), x = _, S = u(S7(x, t, n, r, i)), C = u(null), w = S7(x, t, n, r, i);
	S.current = w, s(() => () => {
		C.current?.(), C.current = null;
	}, []);
	let { path: T, handleX: E, handleY: D, labelX: O, labelY: k } = _7(t, n, r, i, w), A = a((a) => {
		a.stopPropagation(), a.preventDefault(), C.current?.();
		let o = !1, s = (a, o) => {
			let s = m7(t, n, r, i, a, o);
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
	return /* @__PURE__ */ q(Xe, { children: [/* @__PURE__ */ K(gx, {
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
	}), d ? /* @__PURE__ */ K("circle", {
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
}), w7 = { workflowStep: Q5 }, T7 = { workflowMove: C7 }, E7 = 24, D7 = {
	x: 32,
	y: 48
}, O7 = W({
	moveEdgeLabel: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.moveEdgeLabel",
		defaultMessage: "Move"
	},
	moveBackEdgeLabel: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.moveBackEdgeLabel",
		defaultMessage: "Move (back)"
	},
	zoomIn: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.zoomIn",
		defaultMessage: "Zoom in"
	},
	zoomOut: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.zoomOut",
		defaultMessage: "Zoom out"
	},
	resetZoom: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.resetZoom",
		defaultMessage: "Reset zoom"
	},
	alignRowTooltip: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.alignRowTooltip",
		defaultMessage: "Align steps in a horizontal row"
	},
	alignRowAriaLabel: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.alignRowAriaLabel",
		defaultMessage: "Align steps in a row"
	},
	alignRow: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.alignRow",
		defaultMessage: "Align row"
	},
	backwardArrowsTooltip: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.backwardArrowsTooltip",
		defaultMessage: "Show return / backward Move arrows (display only; does not change saved transitions)"
	},
	showBackwardArrows: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.showBackwardArrows",
		defaultMessage: "Show backward arrows"
	},
	backwardArrows: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.backwardArrows",
		defaultMessage: "Backward arrows"
	},
	canvasHint: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.canvasHint",
		defaultMessage: "Drag empty canvas to pan (or hold Space while dragging). Scroll wheel pans when zoom is off. Drag steps to move. Connect via the blue dots. Click a Move line, then drag the blue handle to reposition the curve midpoint (forward and backward lines). Press Delete to remove a selected Move line."
	},
	addStep: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.addStep",
		defaultMessage: "Add step"
	}
});
function k7(e) {
	let t = {};
	return e.forEach((e, n) => {
		t[e.clientKey] = A7(n);
	}), t;
}
function A7(e) {
	return {
		x: D7.x + e * (340 + E7),
		y: D7.y
	};
}
function j7(e, t) {
	let n = e.map((e) => t[e.clientKey]).filter((e) => !!e);
	if (n.length === 0) return A7(e.length);
	let r = n.reduce((e, t) => t.x > e.x ? t : e);
	return {
		x: r.x + 340 + E7,
		y: r.y
	};
}
function M7(e, t) {
	if (!uf(e.actionType)) return null;
	let n = e.actionSuccessStepClientKey || e.actionSuccessStepId;
	return !n || n === "__none__" ? null : t.find((e) => e.clientKey === n || e.id === n) ?? null;
}
function N7(e, t, n) {
	return {
		label: e.name?.trim() || n(Z.untitledStep),
		color: e.color || "",
		allowAddPackage: !!e.allowAddPackage,
		selected: t === e.clientKey,
		actionType: e.actionType,
		hasRoleRules: Ef(e.roleRule),
		hasContentRules: Df(e.contentRule)
	};
}
function P7(e, t, n, r) {
	return e.map((e, i) => {
		let a = t[e.clientKey] ?? A7(i);
		return {
			id: e.clientKey,
			type: "workflowStep",
			position: a,
			width: 340,
			height: 140,
			data: N7(e, n, r),
			draggable: !0,
			selectable: !0,
			connectable: !0
		};
	});
}
function F7(e, t) {
	return e.findIndex((e) => e.clientKey === t);
}
function I7(e, t, n) {
	let r = F7(e, t), i = F7(e, n);
	return r < 0 || i < 0 ? !1 : i < r;
}
function L7(e, t, n, r, i, a, o, s) {
	let c = [], l = new Map(e.map((e) => [e.clientKey, e]));
	return e.forEach((u) => {
		(u.transitionStepClientKeys ?? []).forEach((r) => {
			if (!l.has(r) || r === u.clientKey) return;
			let d = I7(e, u.clientKey, r);
			if (d && !a) return;
			let f = d ? i : n, p = h7(t, u.clientKey, r);
			c.push({
				id: o7(u.clientKey, r),
				source: u.clientKey,
				target: r,
				sourceHandle: "source",
				targetHandle: "target",
				type: "workflowMove",
				selectable: !0,
				deletable: !0,
				focusable: !0,
				interactionWidth: 40,
				label: s(d ? O7.moveBackEdgeLabel : O7.moveEdgeLabel),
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
					...a7,
					color: f
				},
				zIndex: d ? 8 : 10
			});
		});
		let d = M7(u, e), f = ff(u.actionType, s);
		d && f && !df(u.actionType) && c.push({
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
				...a7,
				color: r
			},
			zIndex: 1
		});
	}), c;
}
function R7(e) {
	let t = {};
	return e.forEach((e) => {
		t[e.id] = {
			x: e.position.x,
			y: e.position.y
		};
	}), t;
}
function z7({ onResetRowLayout: e, onFlowViewportChange: t }) {
	let { zoomIn: n, zoomOut: r, setViewport: i, getViewport: a } = l8(), { formatMessage: o } = G(), s = (e) => {
		e.stopPropagation();
	};
	return /* @__PURE__ */ K(xb, {
		position: "top-left",
		children: /* @__PURE__ */ q(B, {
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
				/* @__PURE__ */ K(De, {
					title: o(O7.zoomIn),
					children: /* @__PURE__ */ K(E, {
						size: "small",
						variant: "outlined",
						"aria-label": o(O7.zoomIn),
						onClick: () => {
							n({ duration: 150 }), window.requestAnimationFrame(() => t?.(a()));
						},
						children: "+"
					})
				}),
				/* @__PURE__ */ K(De, {
					title: o(O7.zoomOut),
					children: /* @__PURE__ */ K(E, {
						size: "small",
						variant: "outlined",
						"aria-label": o(O7.zoomOut),
						onClick: () => {
							r({ duration: 150 }), window.requestAnimationFrame(() => t?.(a()));
						},
						children: "−"
					})
				}),
				/* @__PURE__ */ K(De, {
					title: o(O7.resetZoom),
					children: /* @__PURE__ */ K(E, {
						size: "small",
						variant: "outlined",
						"aria-label": o(O7.resetZoom),
						onClick: () => {
							i(lp, { duration: 150 }), window.requestAnimationFrame(() => t?.(a()));
						},
						children: "100%"
					})
				}),
				/* @__PURE__ */ K(De, {
					title: o(O7.alignRowTooltip),
					children: /* @__PURE__ */ K(E, {
						size: "small",
						variant: "contained",
						"aria-label": o(O7.alignRowAriaLabel),
						onClick: e,
						children: o(O7.alignRow)
					})
				})
			]
		})
	});
}
function B7({ showBackwardArrows: e, onShowBackwardArrowsChange: t }) {
	let { formatMessage: n } = G(), r = (e) => {
		e.stopPropagation();
	};
	return /* @__PURE__ */ K(xb, {
		position: "top-right",
		children: /* @__PURE__ */ K(B, {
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
			children: /* @__PURE__ */ K(De, {
				title: n(O7.backwardArrowsTooltip),
				children: /* @__PURE__ */ K(L, {
					control: /* @__PURE__ */ K(V, {
						size: "small",
						checked: e,
						onChange: (e, n) => t(n),
						inputProps: { "aria-label": n(O7.showBackwardArrows) }
					}),
					label: /* @__PURE__ */ K(U, {
						variant: "body2",
						sx: { whiteSpace: "nowrap" },
						children: n(O7.backwardArrows)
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
function V7({ initialFlowViewport: e }) {
	let { setViewport: t } = l8(), n = JSON.stringify(e ?? null), r = u(null);
	return s(() => {
		r.current !== n && (r.current = n, t(e ?? lp, { duration: 0 }));
	}, [
		n,
		e,
		t
	]), null;
}
function H7({ steps: t, flowLayout: n, flowEdgeLayout: r, initialFlowViewport: i, selectedClientKey: o, onSelectStep: c, onFlowLayoutChange: d, onFlowEdgeLayoutChange: f, onFlowViewportChange: p, onTransitionChange: m, onAddStep: h }) {
	r7(iu());
	let g = ke(), { formatMessage: _ } = G(), v = g.palette.text.secondary, y = g.palette.primary.main, b = g.palette.warning.dark, x = g.palette.background.paper, S = g.palette.mode === "dark" ? g.palette.grey[700] : g.palette.grey[300], C = u(!1), [w, D] = e.useState(!1), O = l(() => t.map((e) => e.clientKey).join("|"), [t]), k = l(() => JSON.stringify(n), [n]), A = l(() => t.map((e) => `${e.clientKey}:${e.name}:${e.color}:${e.actionType ?? ""}:${e.allowAddPackage}:${Ef(e.roleRule)}:${Df(e.contentRule)}`).join("|"), [t]), [j, M] = e.useState(() => P7(t, n, o, _)), N = l(() => L7(t, r, v, y, b, w, x, _), [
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
		C.current || M(P7(t, n, o, _));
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
			data: N7(t.find((t) => t.clientKey === e.id) ?? {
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
		M((t) => Gb(e, t));
	}, []), ne = a(() => {
		C.current = !0;
	}, []), L = a(() => {
		C.current = !1, M((e) => (d(R7(e)), e));
	}, [d]), re = a(() => {
		d(k7(t));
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
		te((t) => Kb(e, t)), e.forEach((e) => {
			if (e.type !== "remove") return;
			let n = c7(e.id);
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
		let n = c7(e);
		n && f({
			...r,
			[s7(n.sourceKey, n.targetKey)]: {
				offsetX: t.offsetX,
				offsetY: t.offsetY
			}
		});
	}, [r, f]), se = l(() => ({
		onControlOffsetDrag: z,
		onControlOffsetDragEnd: oe
	}), [z, oe]);
	return /* @__PURE__ */ K(x7.Provider, {
		value: se,
		children: /* @__PURE__ */ q(T, {
			sx: {
				border: 1,
				borderColor: "divider",
				borderRadius: 1.5,
				bgcolor: "background.default",
				overflow: "hidden"
			},
			children: [/* @__PURE__ */ K(T, {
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
				children: /* @__PURE__ */ q(h5, {
					nodes: j,
					edges: ee,
					nodeTypes: w7,
					edgeTypes: T7,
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
					panOnScrollMode: d4.Free,
					panOnScrollSpeed: .75,
					panActivationKeyCode: "Space",
					zoomOnScroll: !1,
					zoomOnPinch: !0,
					connectionMode: u4.Loose,
					connectionLineType: m4.Bezier,
					connectionRadius: 48,
					deleteKeyCode: ["Backspace", "Delete"],
					defaultViewport: i ?? lp,
					minZoom: .5,
					maxZoom: 1.75,
					proOptions: { hideAttribution: !0 },
					children: [
						/* @__PURE__ */ K(S5, {
							gap: 24,
							size: 1.5,
							color: S,
							bgColor: g.palette.background.default
						}),
						/* @__PURE__ */ K(V7, { initialFlowViewport: i }),
						/* @__PURE__ */ K(z7, {
							onResetRowLayout: re,
							onFlowViewportChange: p
						}),
						/* @__PURE__ */ K(B7, {
							showBackwardArrows: w,
							onShowBackwardArrowsChange: D
						})
					]
				})
			}), /* @__PURE__ */ q(T, {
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
				children: [/* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					children: _(O7.canvasHint)
				}), /* @__PURE__ */ K(E, {
					size: "small",
					startIcon: /* @__PURE__ */ K(Pt, {}),
					onClick: h,
					children: _(O7.addStep)
				})]
			})]
		})
	});
}
var U7 = (e) => /* @__PURE__ */ K(d5, { children: /* @__PURE__ */ K(H7, { ...e }) }), W7 = !1, G7 = W({
	newStepName: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.newStepName",
		defaultMessage: "New Step"
	},
	minimumOneStep: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.minimumOneStep",
		defaultMessage: "A workflow must have at least one step."
	},
	workflowNameRequired: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.workflowNameRequired",
		defaultMessage: "Workflow name is required."
	},
	stepNameRequired: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.stepNameRequired",
		defaultMessage: "Every step needs a name."
	},
	stepNameTooLong: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.stepNameTooLong",
		defaultMessage: "Step names must be {maxLength} characters or fewer."
	},
	noActiveSite: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.noActiveSite",
		defaultMessage: "No active site selected."
	},
	invalidEventListener: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.invalidEventListener",
		defaultMessage: "Every event listener needs a package name prefix and target step."
	},
	saveFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.saveFailed",
		defaultMessage: "Unable to save workflow."
	},
	closeEditor: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.closeEditor",
		defaultMessage: "Close workflow editor"
	},
	dialogTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.dialogTitle",
		defaultMessage: "Edit workflow — {name}"
	},
	untitledWorkflow: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.untitledWorkflow",
		defaultMessage: "Untitled"
	},
	saving: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.saving",
		defaultMessage: "Saving…"
	},
	saveWorkflow: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.saveWorkflow",
		defaultMessage: "Save workflow"
	},
	workflowName: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.workflowName",
		defaultMessage: "Workflow name"
	},
	workflowFlow: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.workflowFlow",
		defaultMessage: "Workflow flow"
	},
	workflowFlowHint: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.workflowFlowHint",
		defaultMessage: "Drag steps to move them. Use the toolbar to zoom. Connect steps with the blue dots on each card."
	},
	stepSettingsTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.stepSettingsTitle",
		defaultMessage: "Step settings — {stepName}"
	},
	rules: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.rules",
		defaultMessage: "Rules"
	},
	removeStep: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.removeStep",
		defaultMessage: "Remove step"
	},
	stepName: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.stepName",
		defaultMessage: "Step name"
	},
	color: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.color",
		defaultMessage: "Color"
	},
	allowAddPackage: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.allowAddPackage",
		defaultMessage: "Allow add package"
	},
	noAction: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.noAction",
		defaultMessage: "No Action"
	},
	publishActionLegend: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.publishActionLegend",
		defaultMessage: "Publish action (arrow to next step on success)"
	},
	otherActionsLegend: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.otherActionsLegend",
		defaultMessage: "Other automated actions"
	},
	removeActionHint: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.removeActionHint",
		defaultMessage: "Removing deletes the package permanently from the workflow. No success step is used."
	},
	successStep: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.successStep",
		defaultMessage: "Step on success"
	},
	noSuccessStep: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.noSuccessStep",
		defaultMessage: "None — stay on current step"
	},
	selectStepHint: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.selectStepHint",
		defaultMessage: "Click a step in the flow canvas above to edit its settings."
	},
	eventListeners: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.eventListeners",
		defaultMessage: "Content event listeners"
	}
});
function K7(e, t) {
	if (!e) return {};
	let n = new Map(t.filter((e) => e.id).map((e) => [e.id, e.clientKey])), r = {};
	return Object.entries(e).forEach(([e, i]) => {
		let a = n.get(e) ?? e;
		t.some((e) => e.clientKey === a) && (r[a] = i);
	}), r;
}
function q7(e, t) {
	let n = new Map(t.filter((e) => e.id).map((e) => [e.clientKey, e.id])), r = {};
	return Object.entries(e).forEach(([e, t]) => {
		let i = n.get(e) ?? e;
		r[i] = t;
	}), r;
}
function J7(e) {
	let t = (e || []).map((e, t) => ({
		...e,
		clientKey: e.id || `existing-${t}`,
		color: tm(e.color),
		allowAddPackage: e.allowAddPackage === !0,
		actionType: cf(e.actionType)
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
var Y7 = ({ open: e, detail: t, onClose: n, onSaved: r }) => {
	let i = iu(), { formatMessage: a } = G(), [o, c] = d(""), [f, p] = d([]), [m, h] = d({}), [g, S] = d({}), [C, w] = d(lp), [D, O] = d(null), [k, A] = d(null), [j, M] = d(!1), [P, ee] = d(!1), [te, I] = d(), [ie, z] = d(null), [oe, se] = d(null), [ce, ue] = d([]), [de, fe] = d([]), V = u(null), ge = l(() => k ? f.findIndex((e) => e.clientKey === k) : -1, [k, f]);
	s(() => {
		if (e && t) {
			c(t.workflow.name || "");
			let e = J7(t.steps || []);
			p(e);
			let n = K7(t.workflow.flowLayout, e);
			h({
				...k7(e),
				...n
			}), S(v7(t.workflow.flowEdgeLayout, e));
			let r = up(t.workflow.flowViewport) ?? lp;
			w(r), O(r), A(e[0]?.clientKey ?? null);
			let i = e[0]?.id || "";
			ue(yg(t.createListeners ?? t.workflow.createListeners, i)), fe(yg(t.editListeners ?? t.workflow.editListeners, i)), I(void 0), z(null);
		}
	}, [e, t]), s(() => {
		e && i && vp(i).subscribe({
			next(e) {
				M(!!e.response?.result?.stagingEnabled);
			},
			error() {
				M(!1);
			}
		});
	}, [e, i]);
	let _e = (e) => {
		A(e), window.requestAnimationFrame(() => {
			V.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		});
	}, ve = (e) => {
		h(e);
	}, H = (e) => {
		w(e);
	}, ye = (e) => {
		S(e);
	}, be = (e, t) => {
		p((n) => n.map((n) => n.clientKey === e ? {
			...n,
			transitionStepClientKeys: t
		} : n)), S((n) => {
			let r = new Set(t.map((t) => s7(e, t))), i = {};
			return Object.entries(n).forEach(([t, n]) => {
				let a = l7(t);
				a && (a.sourceKey !== e || r.has(t)) && (i[t] = n);
			}), i;
		});
	}, xe = () => {
		let e = `new-${Date.now()}-${Math.random()}`;
		h((t) => ({
			...t,
			[e]: j7(f, t)
		})), p([...f, {
			clientKey: e,
			name: a(G7.newStepName),
			color: Xp[0].id,
			allowAddPackage: !1,
			actionType: $d
		}]), _e(e);
	}, Se = (e) => {
		if (f.length <= 1) {
			z(a(G7.minimumOneStep));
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
		}), S((e) => b7(e, t)), p(n), k === t && A(n[Math.min(e, n.length - 1)]?.clientKey ?? null);
	}, Ce = (e, t) => {
		p(f.map((n, r) => r === e ? {
			...n,
			...t
		} : n));
	}, we = (e, t) => {
		let n = { actionType: t };
		if (t === "none") n.actionSuccessStepClientKey = void 0, n.actionSuccessStepId = void 0;
		else if (t === "remove_package") n.actionSuccessStepClientKey = void 0, n.actionSuccessStepId = void 0;
		else {
			let t = f[e];
			if (!t.actionSuccessStepClientKey && !t.actionSuccessStepId) {
				let t = f[e + 1];
				t && (n.actionSuccessStepClientKey = t.clientKey);
			}
		}
		Ce(e, n);
	}, De = () => {
		o.trim() ? f.some((e) => !e.name?.trim()) ? z(a(G7.stepNameRequired)) : f.some((e) => (e.name?.trim().length ?? 0) > 80) ? z(a(G7.stepNameTooLong, { maxLength: 80 })) : i ? [...ce, ...de].find((e) => !e.packageNamePrefix?.trim() || !e.stepId) ? z(a(G7.invalidEventListener)) : (z(null), ee(!0), I(void 0), _p(i, t.workflow.id, {
			workflow: {
				...t.workflow,
				name: o.trim(),
				flowLayout: q7(m, f),
				flowEdgeLayout: y7(g, f),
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
				color: tm(e.color),
				allowAddPackage: !!e.allowAddPackage,
				actionType: !e.actionType || e.actionType === "none" ? $d : e.actionType,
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
					message: a(G7.saveFailed)
				});
			}
		})) : z(a(G7.noActiveSite)) : z(a(G7.workflowNameRequired));
	}, Oe = ge >= 0 ? f[ge] : null;
	return /* @__PURE__ */ q(N, {
		fullScreen: !0,
		open: e,
		onClose: n,
		scroll: "paper",
		PaperProps: { sx: {
			display: "flex",
			flexDirection: "column"
		} },
		children: [
			/* @__PURE__ */ K(x, {
				sx: {
					position: "sticky",
					top: 0,
					zIndex: (e) => e.zIndex.appBar + 1
				},
				color: "default",
				elevation: 1,
				children: /* @__PURE__ */ q(Ee, { children: [
					/* @__PURE__ */ K(R, {
						edge: "start",
						"aria-label": a(G7.closeEditor),
						onClick: n,
						disabled: P,
						children: /* @__PURE__ */ K(ze, {})
					}),
					/* @__PURE__ */ K(U, {
						sx: {
							flex: 1,
							ml: 1
						},
						variant: "h6",
						component: "div",
						noWrap: !0,
						children: a(G7.dialogTitle, { name: o.trim() || a(G7.untitledWorkflow) })
					}),
					/* @__PURE__ */ K(E, {
						onClick: n,
						disabled: P,
						sx: { mr: 1 },
						children: a(Z.cancel)
					}),
					/* @__PURE__ */ K(E, {
						variant: "contained",
						onClick: De,
						disabled: P,
						children: a(P ? G7.saving : G7.saveWorkflow)
					})
				] })
			}),
			/* @__PURE__ */ q(F, {
				sx: {
					flex: 1,
					p: 0,
					overflow: "auto"
				},
				children: [
					/* @__PURE__ */ K(T, {
						sx: {
							px: 3,
							py: 1.5,
							borderBottom: 1,
							borderColor: "divider"
						},
						children: /* @__PURE__ */ K(Te, {
							label: a(G7.workflowName),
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
					/* @__PURE__ */ q(T, {
						sx: {
							px: 3,
							py: 2,
							borderBottom: 1,
							borderColor: "divider",
							bgcolor: "background.paper"
						},
						children: [
							/* @__PURE__ */ K(U, {
								variant: "subtitle1",
								fontWeight: 600,
								gutterBottom: !0,
								children: a(G7.workflowFlow)
							}),
							/* @__PURE__ */ K(U, {
								variant: "body2",
								color: "text.secondary",
								sx: { mb: 1 },
								children: a(G7.workflowFlowHint)
							}),
							/* @__PURE__ */ K(U7, {
								steps: f,
								flowLayout: m,
								flowEdgeLayout: g,
								initialFlowViewport: D,
								selectedClientKey: k,
								onSelectStep: _e,
								onFlowLayoutChange: ve,
								onFlowEdgeLayoutChange: ye,
								onFlowViewportChange: H,
								onTransitionChange: be,
								onAddStep: xe
							})
						]
					}),
					/* @__PURE__ */ K(T, {
						sx: {
							px: 3,
							py: 2,
							pb: 4
						},
						children: /* @__PURE__ */ q(B, {
							spacing: 2,
							children: [
								ie && /* @__PURE__ */ K(b, {
									severity: "warning",
									onClose: () => z(null),
									children: ie
								}),
								te && /* @__PURE__ */ K(Fe, { error: te }),
								Oe && ge >= 0 ? /* @__PURE__ */ K(T, {
									ref: V,
									sx: {
										border: 2,
										borderColor: "primary.main",
										borderRadius: 1.5,
										bgcolor: "background.paper",
										p: 2
									},
									children: /* @__PURE__ */ q(B, {
										spacing: 2,
										children: [
											/* @__PURE__ */ q(B, {
												direction: "row",
												alignItems: "center",
												justifyContent: "space-between",
												flexWrap: "wrap",
												gap: 1,
												children: [/* @__PURE__ */ K(U, {
													variant: "subtitle1",
													fontWeight: 600,
													children: a(G7.stepSettingsTitle, { stepName: Oe.name?.trim() || a(Z.untitledStep) })
												}), /* @__PURE__ */ q(B, {
													direction: "row",
													spacing: 1,
													children: [/* @__PURE__ */ K(E, {
														size: "small",
														variant: "outlined",
														startIcon: /* @__PURE__ */ K(It, {}),
														onClick: () => se(ge),
														children: a(G7.rules)
													}), /* @__PURE__ */ K(E, {
														size: "small",
														color: "error",
														variant: "outlined",
														startIcon: /* @__PURE__ */ K(Qe, {}),
														onClick: () => Se(ge),
														children: a(G7.removeStep)
													})]
												})]
											}),
											/* @__PURE__ */ q(B, {
												direction: {
													xs: "column",
													sm: "row"
												},
												spacing: 2,
												alignItems: { sm: "flex-start" },
												flexWrap: "wrap",
												children: [
													/* @__PURE__ */ K(Te, {
														label: a(G7.stepName),
														value: Oe.name,
														onChange: (e) => Ce(ge, { name: e.target.value }),
														size: "small",
														inputProps: { maxLength: 80 },
														sx: { width: {
															xs: "100%",
															sm: 260
														} }
													}),
													/* @__PURE__ */ K(gg, {
														label: a(G7.color),
														swatches: Xp,
														value: tm(Oe.color),
														onChange: (e) => Ce(ge, { color: e }),
														size: 22
													}),
													W7
												]
											}),
											/* @__PURE__ */ q(me, {
												value: Oe.actionType || "none",
												onChange: (e) => we(ge, e.target.value),
												children: [
													/* @__PURE__ */ K(L, {
														value: $d,
														control: /* @__PURE__ */ K(pe, { size: "small" }),
														label: a(G7.noAction)
													}),
													/* @__PURE__ */ q(ne, {
														component: "fieldset",
														variant: "standard",
														sx: { mt: .5 },
														children: [/* @__PURE__ */ K(re, {
															component: "legend",
															sx: {
																typography: "caption",
																color: "text.secondary"
															},
															children: a(G7.publishActionLegend)
														}), /* @__PURE__ */ K(T, {
															sx: {
																display: "flex",
																flexWrap: "wrap",
																gap: .5,
																pl: .5,
																pt: .25
															},
															children: rf.map((e) => /* @__PURE__ */ K(L, {
																value: e.value,
																control: /* @__PURE__ */ K(pe, { size: "small" }),
																label: a(e.label),
																disabled: e.requiresStaging && !j,
																sx: { mr: 1.5 }
															}, e.value))
														})]
													}),
													/* @__PURE__ */ q(ne, {
														component: "fieldset",
														variant: "standard",
														sx: { mt: 1 },
														children: [/* @__PURE__ */ K(re, {
															component: "legend",
															sx: {
																typography: "caption",
																color: "text.secondary"
															},
															children: a(G7.otherActionsLegend)
														}), /* @__PURE__ */ K(T, {
															sx: {
																display: "flex",
																flexWrap: "wrap",
																gap: .5,
																pl: .5,
																pt: .25
															},
															children: af.map((e) => /* @__PURE__ */ K(L, {
																value: e.value,
																control: /* @__PURE__ */ K(pe, { size: "small" }),
																label: a(e.label),
																sx: { mr: 1.5 }
															}, e.value))
														})]
													})
												]
											}),
											df(Oe.actionType) ? /* @__PURE__ */ K(U, {
												variant: "body2",
												color: "text.secondary",
												sx: { maxWidth: 420 },
												children: a(G7.removeActionHint)
											}) : /* @__PURE__ */ q(ne, {
												size: "small",
												sx: { maxWidth: 360 },
												disabled: !Oe.actionType || Oe.actionType === "none",
												children: [/* @__PURE__ */ K(ae, {
													id: `success-step-label-${Oe.clientKey}`,
													children: a(G7.successStep)
												}), /* @__PURE__ */ q(he, {
													labelId: `success-step-label-${Oe.clientKey}`,
													label: a(G7.successStep),
													value: Oe.actionSuccessStepClientKey || Oe.actionSuccessStepId || "__none__",
													onChange: (e) => {
														let t = e.target.value;
														t === "__none__" ? Ce(ge, {
															actionSuccessStepClientKey: void 0,
															actionSuccessStepId: void 0
														}) : Ce(ge, {
															actionSuccessStepClientKey: t,
															actionSuccessStepId: void 0
														});
													},
													children: [/* @__PURE__ */ K(le, {
														value: tf,
														children: a(G7.noSuccessStep)
													}), f.filter((e) => e.clientKey !== Oe.clientKey).map((e) => /* @__PURE__ */ K(le, {
														value: e.clientKey,
														children: e.name?.trim() || a(Z.untitledStep)
													}, e.clientKey))]
												})]
											})
										]
									})
								}) : /* @__PURE__ */ K(U, {
									variant: "body2",
									color: "text.secondary",
									children: a(G7.selectStepHint)
								}),
								/* @__PURE__ */ q(_, {
									disableGutters: !0,
									elevation: 0,
									sx: {
										border: 1,
										borderColor: "divider",
										borderRadius: 1
									},
									children: [/* @__PURE__ */ K(y, {
										expandIcon: /* @__PURE__ */ K(ct, {}),
										children: /* @__PURE__ */ K(U, {
											variant: "subtitle1",
											fontWeight: 600,
											children: a(G7.eventListeners)
										})
									}), /* @__PURE__ */ K(v, { children: /* @__PURE__ */ K(wg, {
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
			oe != null && f[oe] && /* @__PURE__ */ K(Eg, {
				open: !0,
				stepName: f[oe].name?.trim() || a(Z.step),
				roleRule: f[oe].roleRule ?? _f(),
				contentRule: f[oe].contentRule ?? vf(),
				onClose: () => se(null),
				onSave: (e, t) => {
					Ce(oe, {
						roleRule: e,
						contentRule: t
					}), se(null);
				}
			})
		]
	});
}, X7 = W({
	loadFailedList: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.loadFailedList",
		defaultMessage: "Unable to load workflows."
	},
	newWorkflowName: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.newWorkflowName",
		defaultMessage: "New Workflow"
	},
	createFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.createFailed",
		defaultMessage: "Unable to create workflow."
	},
	loadFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.loadFailed",
		defaultMessage: "Unable to load workflow."
	},
	deleteBlocked: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteBlocked",
		defaultMessage: "This workflow still holds {packageCount, plural, one {# package} other {# packages}}. Remove or move the packages before deleting the workflow."
	},
	deleteFailedTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteFailedTitle",
		defaultMessage: "Workflow cannot be deleted"
	},
	confirmDelete: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.confirmDelete",
		defaultMessage: "Delete workflow \"{name}\"?"
	},
	confirmDeleteBody: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.confirmDeleteBody",
		defaultMessage: "The workflow definition is deleted for good."
	},
	schemaMissing: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.schemaMissing",
		defaultMessage: "Install the database schema on the Admin tab before managing workflows."
	},
	heading: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.heading",
		defaultMessage: "Workflows"
	},
	refreshWorkflows: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.refreshWorkflows",
		defaultMessage: "Refresh workflows"
	},
	addWorkflow: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.addWorkflow",
		defaultMessage: "Add workflow"
	},
	loading: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.loading",
		defaultMessage: "Loading workflows…"
	},
	name: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.name",
		defaultMessage: "Name"
	},
	steps: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.steps",
		defaultMessage: "Steps"
	},
	packages: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.packages",
		defaultMessage: "Packages"
	},
	actions: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.actions",
		defaultMessage: "Actions"
	},
	empty: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.empty",
		defaultMessage: "No workflows yet. Click Add workflow to create one."
	},
	editWorkflow: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.editWorkflow",
		defaultMessage: "Edit workflow"
	},
	edit: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.edit",
		defaultMessage: "Edit"
	},
	deleteWorkflow: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteWorkflow",
		defaultMessage: "Delete workflow"
	},
	saved: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.saved",
		defaultMessage: "Workflow saved."
	}
}), Z7 = ({ schemaReady: e }) => {
	let t = iu(), { formatMessage: n } = G(), [r, i] = d(!1), [o, c] = d([]), [l, u] = d(), [f, p] = d(!1), [m, g] = d(!1), [_, v] = d(null), [y, b] = d(null), [x, S] = d(null), C = a(() => {
		e && t && (i(!0), u(void 0), pp(t).subscribe({
			next: (e) => {
				c(e.response.result.workflows || []), i(!1);
			},
			error(e) {
				console.error(e), u(e.response?.response ?? {
					code: "?",
					message: n(X7.loadFailedList)
				}), i(!1);
			}
		}));
	}, [
		e,
		t,
		n
	]);
	s(() => {
		C();
	}, [C]);
	let w = (e) => {
		v(e), p(!0);
	}, D = () => {
		g(!0), hp(t, n(X7.newWorkflowName)).subscribe({
			next: (e) => {
				g(!1), w(e.response.result), C();
			},
			error(e) {
				console.error(e), g(!1), u(e.response?.response ?? {
					code: "?",
					message: n(X7.createFailed)
				});
			}
		});
	}, O = (e) => {
		g(!0), mp(t, e).subscribe({
			next: (e) => {
				g(!1), w(e.response.result);
			},
			error(e) {
				console.error(e), g(!1), u(e.response?.response ?? {
					code: "?",
					message: n(X7.loadFailed)
				});
			}
		});
	}, k = (e) => {
		e.packageCount > 0 ? S(n(X7.deleteBlocked, { packageCount: e.packageCount })) : b(e);
	};
	return e ? /* @__PURE__ */ q(T, {
		sx: {
			p: 2,
			display: "flex",
			flexDirection: "column",
			minHeight: 0,
			flex: 1
		},
		children: [
			/* @__PURE__ */ q(B, {
				direction: "row",
				justifyContent: "space-between",
				alignItems: "center",
				sx: { mb: 2 },
				children: [/* @__PURE__ */ K(U, {
					variant: "h6",
					children: n(X7.heading)
				}), /* @__PURE__ */ q(B, {
					direction: "row",
					spacing: 1,
					children: [/* @__PURE__ */ K(De, {
						title: n(Z.refresh),
						children: /* @__PURE__ */ K(R, {
							onClick: C,
							"aria-label": n(X7.refreshWorkflows),
							children: /* @__PURE__ */ K(h, {})
						})
					}), /* @__PURE__ */ K(E, {
						variant: "contained",
						startIcon: /* @__PURE__ */ K(Pt, {}),
						onClick: D,
						disabled: m,
						children: n(X7.addWorkflow)
					})]
				})]
			}),
			l && /* @__PURE__ */ K(Fe, { error: l }),
			r ? /* @__PURE__ */ q(B, {
				direction: "row",
				spacing: 1,
				alignItems: "center",
				children: [/* @__PURE__ */ K(M, { size: 20 }), /* @__PURE__ */ K(U, {
					variant: "body2",
					children: n(X7.loading)
				})]
			}) : /* @__PURE__ */ K(ye, {
				component: ue,
				variant: "outlined",
				sx: {
					flex: 1,
					minHeight: 0
				},
				children: /* @__PURE__ */ q(_e, {
					size: "small",
					stickyHeader: !0,
					children: [/* @__PURE__ */ K(be, { children: /* @__PURE__ */ q(Se, { children: [
						/* @__PURE__ */ K(H, { children: n(X7.name) }),
						/* @__PURE__ */ K(H, {
							align: "right",
							children: n(X7.steps)
						}),
						/* @__PURE__ */ K(H, {
							align: "right",
							children: n(X7.packages)
						}),
						/* @__PURE__ */ K(H, {
							align: "right",
							children: n(X7.actions)
						})
					] }) }), /* @__PURE__ */ K(ve, { children: o.length === 0 ? /* @__PURE__ */ K(Se, { children: /* @__PURE__ */ K(H, {
						colSpan: 4,
						children: /* @__PURE__ */ K(U, {
							variant: "body2",
							color: "text.secondary",
							children: n(X7.empty)
						})
					}) }) : o.map((e) => /* @__PURE__ */ q(Se, {
						hover: !0,
						children: [
							/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(U, {
								variant: "body2",
								fontWeight: 600,
								children: e.name
							}) }),
							/* @__PURE__ */ K(H, {
								align: "right",
								children: e.stepCount
							}),
							/* @__PURE__ */ K(H, {
								align: "right",
								children: e.packageCount
							}),
							/* @__PURE__ */ q(H, {
								align: "right",
								children: [/* @__PURE__ */ K(De, {
									title: n(X7.editWorkflow),
									children: /* @__PURE__ */ K(R, {
										size: "small",
										onClick: () => O(e.id),
										"aria-label": n(X7.edit),
										children: /* @__PURE__ */ K(Re, { fontSize: "small" })
									})
								}), /* @__PURE__ */ K(De, {
									title: n(X7.deleteWorkflow),
									children: /* @__PURE__ */ K(R, {
										size: "small",
										onClick: () => k(e),
										"aria-label": n(Z.delete),
										children: /* @__PURE__ */ K(Qe, { fontSize: "small" })
									})
								})]
							})
						]
					}, e.id)) })]
				})
			}),
			/* @__PURE__ */ K(Ft, {
				open: y !== null,
				title: n(X7.confirmDelete, { name: y?.name ?? "" }),
				body: n(X7.confirmDeleteBody),
				okButtonText: n(Z.delete),
				onOk: () => {
					let e = y;
					b(null), e && gp(t, e.id).subscribe({
						next: () => C(),
						error(e) {
							S(ip(e, n)), C();
						}
					});
				},
				onCancel: () => b(null)
			}),
			/* @__PURE__ */ K(Ft, {
				open: x !== null,
				title: n(X7.deleteFailedTitle),
				body: x,
				okButtonText: n(Z.close),
				onOk: () => S(null)
			}),
			_ && /* @__PURE__ */ K(Y7, {
				open: f,
				detail: _,
				onClose: () => {
					p(!1), v(null);
				},
				onSaved: () => {
					p(!1), v(null), C(), sp(n(X7.saved));
				}
			})
		]
	}) : /* @__PURE__ */ K(T, {
		sx: { p: 2 },
		children: /* @__PURE__ */ K(U, {
			variant: "body2",
			color: "text.secondary",
			children: n(X7.schemaMissing)
		})
	});
}, Q7 = W({
	allTargetTypes: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.allTargetTypes",
		defaultMessage: "All target types"
	},
	targetTypePackage: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.targetTypePackage",
		defaultMessage: "Package"
	},
	allOperations: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.allOperations",
		defaultMessage: "All operations"
	},
	operationPackageCreated: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageCreated",
		defaultMessage: "Package created"
	},
	operationPackageStepChanged: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageStepChanged",
		defaultMessage: "Package step changed"
	},
	operationPackageStepAction: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageStepAction",
		defaultMessage: "Automatic step action"
	},
	operationPackageModified: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageModified",
		defaultMessage: "Package modified"
	},
	loadFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.loadFailed",
		defaultMessage: "Unable to load audit log."
	},
	heading: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.heading",
		defaultMessage: "Audit Log"
	},
	schemaMissing: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.schemaMissing",
		defaultMessage: "Install the workflow schema on the Admin tab first."
	},
	operation: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.operation",
		defaultMessage: "Operation"
	},
	targetType: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.targetType",
		defaultMessage: "Target type"
	},
	targetId: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.targetId",
		defaultMessage: "Target ID"
	},
	searchNote: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.searchNote",
		defaultMessage: "Search note"
	},
	apply: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.apply",
		defaultMessage: "Apply"
	},
	date: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.date",
		defaultMessage: "Date"
	},
	note: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.note",
		defaultMessage: "Note"
	},
	empty: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.empty",
		defaultMessage: "No audit entries found."
	}
}), $7 = [
	{
		value: "",
		label: Q7.allTargetTypes
	},
	{
		value: "package",
		label: Q7.targetTypePackage
	},
	{
		value: "workflow",
		label: Z.workflow
	}
], e9 = [
	{
		value: "",
		label: Q7.allOperations
	},
	{
		value: "package_created",
		label: Q7.operationPackageCreated
	},
	{
		value: "package_step_changed",
		label: Q7.operationPackageStepChanged
	},
	{
		value: "package_step_action",
		label: Q7.operationPackageStepAction
	},
	{
		value: "package_modified",
		label: Q7.operationPackageModified
	}
];
function t9(e, t) {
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
function n9(e, t, n) {
	let r = e.find((e) => e.value && e.value === t);
	return r ? n(r.label) : t.replace(/_/g, " ");
}
var r9 = ({ schemaReady: e }) => {
	let t = iu(), { formatMessage: n, formatDate: r } = G(), [i, o] = d(!1), [c, l] = d([]), [u, f] = d(0), [p, m] = d(0), [g, _] = d(25), [v, y] = d(), [b, x] = d({
		username: "",
		operation: "",
		targetType: "",
		targetId: "",
		q: ""
	}), S = a(() => {
		e && t && (o(!0), y(void 0), kd(t, {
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
					message: n(Q7.loadFailed)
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
	return /* @__PURE__ */ q(T, {
		sx: { p: 2 },
		children: [/* @__PURE__ */ q(B, {
			direction: "row",
			alignItems: "center",
			justifyContent: "space-between",
			sx: { mb: 2 },
			children: [/* @__PURE__ */ K(U, {
				variant: "subtitle1",
				children: n(Q7.heading)
			}), /* @__PURE__ */ K(De, {
				title: n(Z.refresh),
				children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(R, {
					onClick: S,
					disabled: i || !e,
					size: "small",
					children: /* @__PURE__ */ K(h, {})
				}) })
			})]
		}), e ? /* @__PURE__ */ q(Xe, { children: [
			/* @__PURE__ */ q(B, {
				direction: {
					xs: "column",
					md: "row"
				},
				spacing: 2,
				sx: { mb: 2 },
				children: [
					/* @__PURE__ */ K(Te, {
						label: n(Z.user),
						size: "small",
						value: b.username || "",
						onChange: (e) => C("username", e.target.value),
						sx: { minWidth: 160 }
					}),
					/* @__PURE__ */ q(ne, {
						size: "small",
						sx: { minWidth: 180 },
						children: [/* @__PURE__ */ K(ae, { children: n(Q7.operation) }), /* @__PURE__ */ K(he, {
							label: n(Q7.operation),
							value: b.operation || "",
							onChange: (e) => C("operation", e.target.value),
							children: e9.map((e) => /* @__PURE__ */ K(le, {
								value: e.value,
								children: n(e.label)
							}, e.value || "all"))
						})]
					}),
					/* @__PURE__ */ q(ne, {
						size: "small",
						sx: { minWidth: 160 },
						children: [/* @__PURE__ */ K(ae, { children: n(Q7.targetType) }), /* @__PURE__ */ K(he, {
							label: n(Q7.targetType),
							value: b.targetType || "",
							onChange: (e) => C("targetType", e.target.value),
							children: $7.map((e) => /* @__PURE__ */ K(le, {
								value: e.value,
								children: n(e.label)
							}, e.value || "all"))
						})]
					}),
					/* @__PURE__ */ K(Te, {
						label: n(Q7.targetId),
						size: "small",
						value: b.targetId || "",
						onChange: (e) => C("targetId", e.target.value),
						sx: { minWidth: 220 }
					}),
					/* @__PURE__ */ K(Te, {
						label: n(Q7.searchNote),
						size: "small",
						value: b.q || "",
						onChange: (e) => C("q", e.target.value),
						sx: {
							flex: 1,
							minWidth: 200
						}
					}),
					/* @__PURE__ */ K(E, {
						variant: "outlined",
						onClick: S,
						disabled: i,
						children: n(Q7.apply)
					})
				]
			}),
			v && /* @__PURE__ */ K(U, {
				color: "error",
				sx: { mb: 2 },
				children: v.message
			}),
			/* @__PURE__ */ q(ue, {
				variant: "outlined",
				children: [/* @__PURE__ */ K(ye, { children: /* @__PURE__ */ q(_e, {
					size: "small",
					children: [/* @__PURE__ */ K(be, { children: /* @__PURE__ */ q(Se, { children: [
						/* @__PURE__ */ K(H, { children: n(Q7.date) }),
						/* @__PURE__ */ K(H, { children: n(Z.user) }),
						/* @__PURE__ */ K(H, { children: n(Q7.operation) }),
						/* @__PURE__ */ K(H, { children: n(Q7.targetType) }),
						/* @__PURE__ */ K(H, { children: n(Q7.targetId) }),
						/* @__PURE__ */ K(H, { children: n(Q7.note) })
					] }) }), /* @__PURE__ */ K(ve, { children: i ? /* @__PURE__ */ K(Se, { children: /* @__PURE__ */ K(H, {
						colSpan: 6,
						align: "center",
						sx: { py: 4 },
						children: /* @__PURE__ */ K(M, { size: 24 })
					}) }) : c.length === 0 ? /* @__PURE__ */ K(Se, { children: /* @__PURE__ */ K(H, {
						colSpan: 6,
						align: "center",
						sx: { py: 4 },
						children: /* @__PURE__ */ K(U, {
							color: "text.secondary",
							children: n(Q7.empty)
						})
					}) }) : c.map((e) => /* @__PURE__ */ q(Se, {
						hover: !0,
						children: [
							/* @__PURE__ */ K(H, {
								sx: { whiteSpace: "nowrap" },
								children: t9(r, e.createdOn)
							}),
							/* @__PURE__ */ K(H, { children: e.username }),
							/* @__PURE__ */ K(H, { children: n9(e9, e.operation, n) }),
							/* @__PURE__ */ K(H, { children: n9($7, e.targetType, n) }),
							/* @__PURE__ */ K(H, {
								sx: {
									fontFamily: "monospace",
									fontSize: "0.75rem",
									maxWidth: 220,
									overflow: "hidden",
									textOverflow: "ellipsis"
								},
								children: e.targetId
							}),
							/* @__PURE__ */ K(H, { children: e.note || "—" })
						]
					}, e.id)) })]
				}) }), /* @__PURE__ */ K(xe, {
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
					labelRowsPerPage: n(Z.rowsPerPage),
					labelDisplayedRows: ({ from: e, to: t, count: r }) => n(Z.displayedRows, {
						from: e,
						to: t,
						count: r
					})
				})]
			})
		] }) : /* @__PURE__ */ K(U, {
			color: "text.secondary",
			children: n(Q7.schemaMissing)
		})]
	});
}, i9 = W({ projectToolsTitle: {
	id: "de.xima.craftercms.plugin.crafterwf.projectTools.title",
	defaultMessage: "Crafter Workflow"
} }), a9 = W({
	workflowsTab: {
		id: "de.xima.craftercms.plugin.crafterwf.projectToolsConfiguration.workflowsTab",
		defaultMessage: "Workflows"
	},
	auditLogTab: {
		id: "de.xima.craftercms.plugin.crafterwf.projectToolsConfiguration.auditLogTab",
		defaultMessage: "Audit Log"
	},
	adminTab: {
		id: "de.xima.craftercms.plugin.crafterwf.projectToolsConfiguration.adminTab",
		defaultMessage: "Admin"
	}
});
function o9(e) {
	return typeof e.onMinimize == "function" || e.mountMode === "page";
}
function s9() {
	let e = iu(), { formatMessage: t } = G(), [n, r] = d("workflows"), [i, o] = d(!1), [c, l] = d();
	s(() => {
		if (!e) return;
		l(void 0);
		let n = dp(e).subscribe({
			next: (e) => {
				let t = !!e.response.result?.installed;
				o(t), t || r("admin");
			},
			error(e) {
				console.error(e), l(e.response?.response ?? {
					code: "?",
					message: t(Z.workflowDatabaseStatusReadFailed)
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
	return /* @__PURE__ */ q(T, {
		sx: {
			display: "flex",
			flexDirection: "column",
			minHeight: 0,
			flex: 1,
			height: "100%"
		},
		children: [/* @__PURE__ */ q(T, {
			sx: {
				flexShrink: 0,
				px: 2,
				pt: 1.5,
				borderBottom: 1,
				borderColor: "divider"
			},
			children: [/* @__PURE__ */ K(U, {
				variant: "h6",
				sx: { mb: 1 },
				children: t(i9.projectToolsTitle)
			}), /* @__PURE__ */ q(we, {
				value: n,
				onChange: u,
				variant: "scrollable",
				scrollButtons: "auto",
				children: [
					/* @__PURE__ */ K(ge, {
						label: t(a9.workflowsTab),
						value: "workflows",
						disabled: !i
					}),
					/* @__PURE__ */ K(ge, {
						label: t(a9.auditLogTab),
						value: "audit",
						disabled: !i
					}),
					/* @__PURE__ */ K(ge, {
						label: t(a9.adminTab),
						value: "admin"
					})
				]
			})]
		}), /* @__PURE__ */ q(T, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflow: "auto"
			},
			children: [
				c && /* @__PURE__ */ K(T, {
					sx: {
						px: 2,
						pt: 2
					},
					children: /* @__PURE__ */ K(Fe, { error: c })
				}),
				n === "admin" && /* @__PURE__ */ K(pg, { onSchemaReady: f }),
				n === "workflows" && /* @__PURE__ */ K(Z7, { schemaReady: i }),
				n === "audit" && /* @__PURE__ */ K(r9, { schemaReady: i })
			]
		})]
	});
}
function c9(e) {
	return o9(e) ? /* @__PURE__ */ K(s9, {}) : /* @__PURE__ */ K(T, {
		sx: { p: 2 },
		children: /* @__PURE__ */ K(s9, {})
	});
}
// crafterwf-widget-bundle/i18n/translations/de.json
var l9 = {
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.noPreviewPage": "Öffnen Sie eine Seite in der Vorschau, um aktive Workflows zu sehen",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.noWorkflowsConfigured": "Für dieses Projekt sind noch keine Workflows konfiguriert. Sie können einen Workflow unter Projektwerkzeuge → Crafter Workflow erstellen.",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.packageCount": "{count, plural, one {# Paket} other {# Pakete}}",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogText": "Wählen Sie einen Workflow für diese Seite. Im ersten Schritt wird ein neues Paket mit diesem Inhalt angelegt.",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogTitle": "Workflow starten",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startWorkflowFailed": "Workflow konnte nicht gestartet werden. Prüfen Sie Projektwerkzeuge → Workflows und versuchen Sie es erneut.",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.title": "Seitenpakete",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.tooltipWithPackages": "{title}: {count, plural, =0 {Workflow für diese Seite starten} one {# aktives Paket auf dieser Seite} other {# aktive Pakete auf dieser Seite}}",
	"de.xima.craftercms.plugin.crafterwf.apiError.ADD_PACKAGE_NOT_ALLOWED": "In diesem Schritt können keine Pakete angelegt werden.",
	"de.xima.craftercms.plugin.crafterwf.apiError.INTERNAL_ERROR": "Bei der Anfrage ist ein unerwarteter Fehler aufgetreten.",
	"de.xima.craftercms.plugin.crafterwf.apiError.INVALID_PARAMETER": "Der Wert {name} hat ein ungültiges Format.",
	"de.xima.craftercms.plugin.crafterwf.apiError.MISSING_PARAMETER": "In der Anfrage fehlt der Wert {name}.",
	"de.xima.craftercms.plugin.crafterwf.apiError.PACKAGE_NOT_FOUND": "Das Paket existiert nicht mehr.",
	"de.xima.craftercms.plugin.crafterwf.apiError.STEP_NOT_FOUND": "Der Workflow-Schritt existiert nicht mehr. Laden Sie das Board neu.",
	"de.xima.craftercms.plugin.crafterwf.apiError.WORKFLOW_HAS_PACKAGES": "Der Workflow enthält noch {packageCount, plural, one {# Paket} other {# Pakete}}. Entfernen oder verschieben Sie die Pakete zuerst.",
	"de.xima.craftercms.plugin.crafterwf.apiError.WORKFLOW_NOT_FOUND": "Der Workflow existiert nicht mehr.",
	"de.xima.craftercms.plugin.crafterwf.apiError.unknown": "Die Anfrage ist fehlgeschlagen. Referenz: {requestId}",
	"de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.dependencies": "Abhängigkeiten",
	"de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.history": "Verlauf",
	"de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.preview": "Vorschau",
	"de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.previewItem": "Vorschau des Elements",
	"de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.remove": "Entfernen",
	"de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.removeItem": "Element entfernen",
	"de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.selectItem": "{itemName} auswählen",
	"de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.viewItemDependencies": "Abhängigkeiten des Elements anzeigen",
	"de.xima.craftercms.plugin.crafterwf.attachedContentItemRow.viewItemHistory": "Verlauf des Elements anzeigen",
	"de.xima.craftercms.plugin.crafterwf.attachmentUtils.attachment": "Anhang",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.allOperations": "Alle Vorgänge",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.allTargetTypes": "Alle Zieltypen",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.apply": "Anwenden",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.date": "Datum",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.empty": "Keine Audit-Einträge gefunden.",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.heading": "Audit-Log",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.loadFailed": "Das Audit-Log konnte nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.note": "Notiz",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.operation": "Vorgang",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageCreated": "Paket erstellt",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageModified": "Paket geändert",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageStepAction": "Automatische Schrittaktion",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageStepChanged": "Schritt des Pakets geändert",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.schemaMissing": "Installieren Sie zuerst das Workflow-Schema im Tab „Admin“.",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.searchNote": "Notiz durchsuchen",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.targetId": "Ziel-ID",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.targetType": "Zieltyp",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.targetTypePackage": "Paket",
	"de.xima.craftercms.plugin.crafterwf.board.addPackage": "Paket hinzufügen",
	"de.xima.craftercms.plugin.crafterwf.board.addPackageAriaLabel": "Paket hinzufügen",
	"de.xima.craftercms.plugin.crafterwf.board.automaticActions": "Automatische Aktionen",
	"de.xima.craftercms.plugin.crafterwf.board.automaticActionsForStep": "Automatische Aktionen für {stepName}",
	"de.xima.craftercms.plugin.crafterwf.board.confirm": "Bestätigen",
	"de.xima.craftercms.plugin.crafterwf.board.confirmRemoveStepAction": "Wenn Sie <strong>{packageName}</strong> nach <strong>{stepName}</strong> verschieben, wird automatisch <strong>{actionLabel}</strong> ausgeführt. Das Paket wird endgültig aus dem Workflow entfernt.",
	"de.xima.craftercms.plugin.crafterwf.board.confirmStepAction": "Wenn Sie <strong>{packageName}</strong> nach <strong>{stepName}</strong> verschieben, wird automatisch <strong>{actionLabel}</strong> auf die angehängten Inhalte des Pakets angewendet.",
	"de.xima.craftercms.plugin.crafterwf.board.confirmStepActionTitle": "Automatische Schrittaktion bestätigen",
	"de.xima.craftercms.plugin.crafterwf.board.continueQuestion": "Möchten Sie fortfahren?",
	"de.xima.craftercms.plugin.crafterwf.board.create": "Erstellen",
	"de.xima.craftercms.plugin.crafterwf.board.creating": "Wird erstellt…",
	"de.xima.craftercms.plugin.crafterwf.board.defaultPackageTitle": "Neues Paket",
	"de.xima.craftercms.plugin.crafterwf.board.filteredPackageCount": "{visible} von {total, plural, one {# Paket} other {# Paketen}}",
	"de.xima.craftercms.plugin.crafterwf.board.moving": "Wird verschoben…",
	"de.xima.craftercms.plugin.crafterwf.board.myPackages": "Meine Pakete",
	"de.xima.craftercms.plugin.crafterwf.board.myResponsibility": "Meine Zuständigkeit",
	"de.xima.craftercms.plugin.crafterwf.board.newPackage": "Neues Paket",
	"de.xima.craftercms.plugin.crafterwf.board.noStepSelected": "Kein Workflow-Schritt ausgewählt",
	"de.xima.craftercms.plugin.crafterwf.board.packageCount": "{total, plural, one {# Paket} other {# Pakete}}",
	"de.xima.craftercms.plugin.crafterwf.board.refreshBoard": "Board aktualisieren",
	"de.xima.craftercms.plugin.crafterwf.board.responsibleForStep": "Sie sind zuständig für {stepName}",
	"de.xima.craftercms.plugin.crafterwf.board.roleSatisfiesStepRule": "Ihre Rolle erfüllt die Rollenregel dieses Schritts",
	"de.xima.craftercms.plugin.crafterwf.board.siteNotAvailable": "Projekt ist nicht verfügbar",
	"de.xima.craftercms.plugin.crafterwf.boardCard.attachments": "Anhänge",
	"de.xima.craftercms.plugin.crafterwf.boardCard.cancelTitleEdit": "Titelbearbeitung abbrechen",
	"de.xima.craftercms.plugin.crafterwf.boardCard.packageTitle": "Paketname",
	"de.xima.craftercms.plugin.crafterwf.boardCard.renamePackage": "Paket umbenennen",
	"de.xima.craftercms.plugin.crafterwf.boardCard.saveTitle": "Titel speichern",
	"de.xima.craftercms.plugin.crafterwf.cardActions.actions": "Aktionen",
	"de.xima.craftercms.plugin.crafterwf.cardActions.confirmRemovePackage": "Paket „{name}“ entfernen?",
	"de.xima.craftercms.plugin.crafterwf.cardActions.confirmRemovePackageBody": "Das Paket wird mit seinen Kommentaren endgültig gelöscht und lässt sich nicht wiederherstellen.",
	"de.xima.craftercms.plugin.crafterwf.cardActions.existingContent": "Vorhandener Inhalt",
	"de.xima.craftercms.plugin.crafterwf.cardActions.newComponent": "Neue Komponente",
	"de.xima.craftercms.plugin.crafterwf.cardActions.newPage": "Neue Seite",
	"de.xima.craftercms.plugin.crafterwf.cardActions.packageActions": "Paketaktionen",
	"de.xima.craftercms.plugin.crafterwf.cardActions.removePackage": "Paket entfernen",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.cancelDescriptionEdit": "Beschreibungsbearbeitung abbrechen",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.comments": "Kommentare",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.documentsAndAssets": "Dokumente & Dateien",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.dueDate": "Fälligkeitsdatum",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.dueOn": "Fällig am {dueOn}",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.editDescription": "Beschreibung bearbeiten",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.noFileAttachments": "Keine Dateianhänge.",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.noLinkedContentItems": "Keine verknüpften Inhaltselemente.",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.otherContentType": "Sonstige",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.packageDescription": "Paketbeschreibung",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.relatedContent": "Zugehörige Inhalte",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.removeAttachment": "Anhang entfernen",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.saveDescription": "Beschreibung speichern",
	"de.xima.craftercms.plugin.crafterwf.colorSwatchPicker.color": "Farbe",
	"de.xima.craftercms.plugin.crafterwf.colorSwatchPicker.labeledColor": "{label}: {color}",
	"de.xima.craftercms.plugin.crafterwf.colors.amber": "Bernstein",
	"de.xima.craftercms.plugin.crafterwf.colors.blue": "Blau",
	"de.xima.craftercms.plugin.crafterwf.colors.cyan": "Cyan",
	"de.xima.craftercms.plugin.crafterwf.colors.graphite": "Graphit",
	"de.xima.craftercms.plugin.crafterwf.colors.green": "Grün",
	"de.xima.craftercms.plugin.crafterwf.colors.indigo": "Indigo",
	"de.xima.craftercms.plugin.crafterwf.colors.lime": "Limette",
	"de.xima.craftercms.plugin.crafterwf.colors.orange": "Orange",
	"de.xima.craftercms.plugin.crafterwf.colors.pink": "Pink",
	"de.xima.craftercms.plugin.crafterwf.colors.purple": "Lila",
	"de.xima.craftercms.plugin.crafterwf.colors.red": "Rot",
	"de.xima.craftercms.plugin.crafterwf.colors.teal": "Petrol",
	"de.xima.craftercms.plugin.crafterwf.commentMentionInput.loadingUsers": "Benutzer werden geladen…",
	"de.xima.craftercms.plugin.crafterwf.commentMentionInput.noMatchingUsers": "Keine passenden Benutzer",
	"de.xima.craftercms.plugin.crafterwf.commentMentionInput.noUsersAvailable": "Keine Benutzer verfügbar",
	"de.xima.craftercms.plugin.crafterwf.commentMentionInput.placeholder": "Kommentar hinzufügen… Mit @ erwähnen Sie jemanden",
	"de.xima.craftercms.plugin.crafterwf.commentMentionInput.sendComment": "Kommentar senden",
	"de.xima.craftercms.plugin.crafterwf.commentsSection.noCommentsIncludingArchived": "Keine Kommentare (einschließlich archivierter).",
	"de.xima.craftercms.plugin.crafterwf.commentsSection.noCommentsYet": "Noch keine Kommentare.",
	"de.xima.craftercms.plugin.crafterwf.commentsSection.unknownAuthor": "Unbekannt",
	"de.xima.craftercms.plugin.crafterwf.commentsSection.userWithId": "Benutzer #{userId}",
	"de.xima.craftercms.plugin.crafterwf.common.addDueDate": "Fälligkeitsdatum hinzufügen",
	"de.xima.craftercms.plugin.crafterwf.common.archive": "Archivieren",
	"de.xima.craftercms.plugin.crafterwf.common.archived": "Archiviert",
	"de.xima.craftercms.plugin.crafterwf.common.cancel": "Abbrechen",
	"de.xima.craftercms.plugin.crafterwf.common.close": "Schließen",
	"de.xima.craftercms.plugin.crafterwf.common.delete": "Löschen",
	"de.xima.craftercms.plugin.crafterwf.common.description": "Beschreibung",
	"de.xima.craftercms.plugin.crafterwf.common.displayedRows": "{from}-{to} von {count}",
	"de.xima.craftercms.plugin.crafterwf.common.hideArchived": "Archivierte ausblenden",
	"de.xima.craftercms.plugin.crafterwf.common.refresh": "Aktualisieren",
	"de.xima.craftercms.plugin.crafterwf.common.reopen": "Wieder öffnen",
	"de.xima.craftercms.plugin.crafterwf.common.resolve": "Erledigen",
	"de.xima.craftercms.plugin.crafterwf.common.resolved": "Erledigt",
	"de.xima.craftercms.plugin.crafterwf.common.restore": "Wiederherstellen",
	"de.xima.craftercms.plugin.crafterwf.common.rowsPerPage": "Zeilen pro Seite:",
	"de.xima.craftercms.plugin.crafterwf.common.save": "Speichern",
	"de.xima.craftercms.plugin.crafterwf.common.search": "Suche",
	"de.xima.craftercms.plugin.crafterwf.common.showArchived": "Archivierte anzeigen",
	"de.xima.craftercms.plugin.crafterwf.common.step": "Schritt",
	"de.xima.craftercms.plugin.crafterwf.common.title": "Titel",
	"de.xima.craftercms.plugin.crafterwf.common.unknownError": "Unbekannter Fehler. Details in der Browser-Konsole.",
	"de.xima.craftercms.plugin.crafterwf.common.untitledStep": "Unbenannter Schritt",
	"de.xima.craftercms.plugin.crafterwf.common.user": "Benutzer",
	"de.xima.craftercms.plugin.crafterwf.common.workflow": "Workflow",
	"de.xima.craftercms.plugin.crafterwf.common.workflowDatabaseStatusReadFailed": "Der Status der Workflow-Datenbank konnte nicht gelesen werden.",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.emptyFeed": "In diesem Feed gibt es derzeit nichts anzuzeigen.",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.refreshFeed": "Feed aktualisieren",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.modifiedAt": "Geändert · {when}",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.recentActivity": "{action, select, CREATE {Erstellt} UPDATE {Aktualisiert} MOVE {Verschoben} other {{actionName}}}",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.recentActivityAt": "{action, select, CREATE {Erstellt} UPDATE {Aktualisiert} MOVE {Verschoben} other {{actionName}}} · {when}",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.unpublished": "Unveröffentlicht",
	"de.xima.craftercms.plugin.crafterwf.contentCommentsPanel.loadError": "Kommentare konnten nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.contentCommentsPanel.noContentInPreview": "Öffnen Sie einen Inhalt in der Vorschau, um Kommentare zu sehen.",
	"de.xima.craftercms.plugin.crafterwf.contentCommentsPanel.pageComments": "Seitenkommentare",
	"de.xima.craftercms.plugin.crafterwf.contentCommentsPanel.workflowCards": "Workflow-Karten",
	"de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton.noPageInPreview": "Öffnen Sie eine Seite in der Vorschau, um Kommentare zu sehen",
	"de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton.title": "Kommentare",
	"de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.attach": "{count, plural, =0 {Anhängen} one {Anhängen (#)} other {Anhängen (#)}}",
	"de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.dialogTitle": "Vorhandenen Inhalt hinzufügen",
	"de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.recentActivity": "Meine letzten Aktivitäten",
	"de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.recentActivityDescription": "Hier finden Sie Ihre zuletzt erstellten oder bearbeiteten Seiten und Komponenten. Wählen Sie die Elemente aus, die Sie dem Paket hinzufügen möchten.",
	"de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.recentActivityError": "Ihre letzten Aktivitäten konnten nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.searchSelectionHint": "{count, plural, one {# Element} other {# Elemente}} ausgewählt, mit „Anhängen“ zum Paket hinzufügen",
	"de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.unpublishedWork": "Unveröffentlichte Arbeit",
	"de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.unpublishedWorkDescription": "Hier finden Sie noch nicht veröffentlichte Inhalte. Fassen Sie Ihre abgeschlossenen Arbeiten in einem Paket zusammen.",
	"de.xima.craftercms.plugin.crafterwf.contentSearchAttachDialog.unpublishedWorkError": "Unveröffentlichte Arbeit konnte nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.generalTab.install": "Installieren",
	"de.xima.craftercms.plugin.crafterwf.generalTab.installed": "Installiert",
	"de.xima.craftercms.plugin.crafterwf.generalTab.workflowDatabase": "Workflow-Datenbank:",
	"de.xima.craftercms.plugin.crafterwf.mentionHighlight.noRolesOnSite": "Keine Rollen in diesem Projekt",
	"de.xima.craftercms.plugin.crafterwf.notificationNavigation.open": "Öffnen",
	"de.xima.craftercms.plugin.crafterwf.notificationNavigation.targetContent": "Inhalt",
	"de.xima.craftercms.plugin.crafterwf.notificationNavigation.targetWorkflowPackage": "Workflow-Paket",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.delivery": "Zustellung",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.deliveryDailySummary": "Tägliche Zusammenfassung (demnächst)",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.deliveryImmediate": "Sofort",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.emailDelivery": "E-Mail-Zustellung",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.emailDeliveryDescription": "Für den E-Mail-Versand werden dieselben SMTP-Einstellungen wie für Veröffentlichungs- und Prüfbenachrichtigungen von Crafter Studio verwendet. Erwähnungen erhalten eigene HTML-E-Mail-Vorlagen.",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.loadNotificationsError": "Benachrichtigungen konnten nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.loadSettingsError": "E-Mail-Einstellungen konnten nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.noNotifications": "Keine Benachrichtigungen.",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.openInInspectMode": "Im Inspektionsmodus öffnen",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.saveEmailSettings": "E-Mail-Einstellungen speichern",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.saveSettingsError": "E-Mail-Einstellungen konnten nicht gespeichert werden.",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.saving": "Wird gespeichert…",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.sendEmail": "E-Mail für Workflow-Benachrichtigungen senden",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.summaryTime": "Uhrzeit der Zusammenfassung",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.summaryTimeHelper": "Die tägliche E-Mail-Zusammenfassung ist noch nicht verfügbar. Bis sie implementiert ist, werden Benachrichtigungen sofort per E-Mail versendet.",
	"de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton.title": "Benachrichtigungen",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.auditTrail": "Audit-Log",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.date": "Datum",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.loadFailed": "Audit-Log konnte nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.noEntries": "Keine Audit-Einträge für dieses Paket.",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.note": "Notiz",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.operation": "Vorgang",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.packageAuditTrail": "Audit-Log des Pakets",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.rowsPerPage": "Zeilen:",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.unknownUser": "unbekannt",
	"de.xima.craftercms.plugin.crafterwf.projectTools.title": "Crafter Workflow",
	"de.xima.craftercms.plugin.crafterwf.projectToolsConfiguration.adminTab": "Admin",
	"de.xima.craftercms.plugin.crafterwf.projectToolsConfiguration.auditLogTab": "Audit-Log",
	"de.xima.craftercms.plugin.crafterwf.projectToolsConfiguration.workflowsTab": "Workflows",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.checkRestoreFailed": "Wiederherstellungspfad konnte nicht geprüft werden.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.clearFilter": "Filter zurücksetzen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.collisionText": "Beim Wiederherstellen wird <strong>{name}</strong> zurück an folgenden Ort verschoben:",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.collisionTitle": "Pfad existiert bereits",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.collisionWarning": "Dieser Pfad existiert bereits. Bestätigen Sie nur, wenn Sie das vorhandene Element überschreiben oder damit zusammenführen möchten.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnActions": "Aktionen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnBinned": "In den Papierkorb verschoben",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnCreated": "Erstellt",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnLastModified": "Zuletzt geändert",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnLastState": "Letzter Status",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.columnName": "Name",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.empty": "Der Papierkorb ist leer",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.filterPlaceholder": "Nach Name, Pfad, Benutzer, Status oder Datum filtern…",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.heading": "Papierkorb",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.itemCount": "{count, plural, one {# Element} other {# Elemente}}",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.loadFailed": "Papierkorb konnte nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.newestFirst": "Neueste zuerst",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.noMatches": "Keine Elemente entsprechen Ihrem Filter",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.oldestFirst": "Älteste zuerst",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.order": "Reihenfolge",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.previewAriaLabel": "Vorschau von {name}",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.previewTooltip": "Vorschau in Studio",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeAriaLabel": "{name} endgültig löschen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeConfirm": "Endgültig löschen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeFailed": "Element konnte nicht endgültig gelöscht werden. Prüfen Sie die Berechtigungen und versuchen Sie es erneut.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeQuestion": "<strong>{name}</strong> endgültig löschen?",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeTitle": "Endgültig löschen?",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeTooltip": "Endgültig löschen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeWarning": "Dies kann nicht rückgängig gemacht werden. Der Inhalt wird entfernt und der Eintrag im Papierkorb als endgültig gelöscht gekennzeichnet.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreAnyway": "Trotzdem wiederherstellen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreAriaLabel": "{name} wiederherstellen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreFailed": "Element konnte nicht wiederhergestellt werden. Prüfen Sie die Berechtigungen und versuchen Sie es erneut.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreTooltip": "Am ursprünglichen Pfad wiederherstellen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.sortBy": "Sortieren nach",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.subheading": "Hier können Sie Metadaten prüfen, Inhalte in der Vorschau ansehen, wiederherstellen oder endgültig löschen.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateDeleted": "Gelöscht",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateDisabled": "Deaktiviert",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateLive": "Live",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateLocked": "Gesperrt",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateModified": "Geändert",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateNew": "Neu",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.statePublishing": "Wird veröffentlicht",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateScheduled": "Geplant",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateStaged": "Im Staging",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSubmitted": "Eingereicht",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSubmittedToLive": "Zur Live-Veröffentlichung eingereicht",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSubmittedToStaging": "Zur Staging-Veröffentlichung eingereicht",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateSystemProcessing": "Systemverarbeitung",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.stateUnpublished": "Unveröffentlicht",
	"de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.dialogTitle": "Elemente in den Papierkorb verschieben",
	"de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.moveToRecycleBin": "In den Papierkorb verschieben ({count})",
	"de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.recentDescription": "Elemente auswählen, die in den Papierkorb verschoben werden sollen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.recentLoadFailed": "Ihre letzten Aktivitäten konnten nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.recentTab": "Meine letzten Aktivitäten",
	"de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.unpublishedDescription": "Unveröffentlichte Inhalte auswählen, die in den Papierkorb verschoben werden sollen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.unpublishedLoadFailed": "Unveröffentlichte Inhalte konnten nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinSelectDialog.unpublishedTab": "Unveröffentlichte Inhalte",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.binCurrentPage": "Aktuelle Seite in den Papierkorb verschieben",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.binFailed": "{count, plural, one {Element konnte} other {Elemente konnten}} nicht in den Papierkorb verschoben werden.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmCurrentText": "<strong>{path}</strong> in den Papierkorb verschieben? Sie können es später aus dem Papierkorb wiederherstellen.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmCurrentTitle": "In den Papierkorb verschieben?",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmSelectedText": "Die ausgewählten Elemente werden in den Papierkorb verschoben und können später wiederhergestellt werden.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.confirmSelectedTitle": "{count, plural, one {# Element} other {# Elemente}} in den Papierkorb verschieben?",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.moveToRecycleBin": "In den Papierkorb verschieben",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.noPreviewContent": "Öffnen Sie zuerst einen Inhalt in der Vorschau",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.noPreviewPage": "Öffnen Sie eine Seite in der Vorschau, um sie in den Papierkorb zu verschieben.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.openRecycleBin": "Papierkorb öffnen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.selectItems": "Mehrere Elemente in den Papierkorb verschieben",
	"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.title": "Papierkorb",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.deleted": "Gelöscht",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.disabled": "Deaktiviert",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.live": "Live",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.locked": "Gesperrt",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.lockedBy": "Gesperrt von {username}",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.modified": "Geändert",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.new": "Neu",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.notInWorkflow": "Nicht im Workflow",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.publishing": "Wird veröffentlicht",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.scheduled": "Geplant",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.staged": "Im Staging",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.submitted": "Eingereicht",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.submittedToLive": "Zur Live-Veröffentlichung eingereicht",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.submittedToStaging": "Zur Staging-Veröffentlichung eingereicht",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.systemProcessing": "Systemverarbeitung",
	"de.xima.craftercms.plugin.crafterwf.sandboxItemStateLabel.unpublished": "Unveröffentlicht",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installComplete": "Installation abgeschlossen",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installFailed": "Installation fehlgeschlagen",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installIncomplete": "Die Schema-Installation wurde nicht abgeschlossen.",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installRequestFailed": "Die Schema-Installation ist fehlgeschlagen. Prüfen Sie die Studio-Logs und die Datenbankberechtigungen.",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installing": "Schema und Tabellen werden erstellt…",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.schemaReady": "Schema <strong>{schemaName}</strong> ist bereit (Version {version}).",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.title": "Workflow-Datenbank installieren",
	"de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.noContentSelected": "Noch kein Inhalt ausgewählt.",
	"de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.selectHint": "Wählen Sie Inhalte aus den Suchergebnissen aus. Mit den Kontrollkästchen können Sie mehrere Elemente zum Paket hinzufügen.",
	"de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.selectedCount": "{count, plural, one {# Element} other {# Elemente}} ausgewählt, zum Entfernen abwählen",
	"de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.selectedSource": "Ausgewählte Quelle",
	"de.xima.craftercms.plugin.crafterwf.stepActions.none": "Keine",
	"de.xima.craftercms.plugin.crafterwf.stepActions.publishLive": "Auf Live veröffentlichen",
	"de.xima.craftercms.plugin.crafterwf.stepActions.publishStaging": "Auf Staging veröffentlichen",
	"de.xima.craftercms.plugin.crafterwf.stepActions.removePackage": "Paket entfernen",
	"de.xima.craftercms.plugin.crafterwf.stepRules.contentRuleBlocked": "Die Inhalte des Pakets sind in diesem Schritt nicht zulässig",
	"de.xima.craftercms.plugin.crafterwf.stepRules.roleRuleBlocked": "Ihre Rolle darf keine Pakete in diesen Schritt verschieben",
	"de.xima.craftercms.plugin.crafterwf.studioItemActions.untitled": "Ohne Titel",
	"de.xima.craftercms.plugin.crafterwf.studioItemPreview.loadContentFailed": "// Fehler beim Laden des Inhalts: {message}",
	"de.xima.craftercms.plugin.crafterwf.studioItemPreview.unknownError": "Unbekannter Fehler",
	"de.xima.craftercms.plugin.crafterwf.workflowApi.stepActionFailed": "Die Schritt-Aktion ist fehlgeschlagen. Das Paket wurde in den vorherigen Schritt zurückverschoben.",
	"de.xima.craftercms.plugin.crafterwf.workflowApi.transitionBlocked": "Pakete können nicht direkt in diesen Schritt verschoben werden",
	"de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.blockedText": "Dieser Inhalt gehört zu einem Workflow und kann nicht außerhalb des Workflows {action, select, reject {abgelehnt} other {veröffentlicht}} werden.",
	"de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.blockedTitle": "{action, select, request_publish {Einreichen} reject {Ablehnen} other {Veröffentlichen}} nicht möglich",
	"de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.checkingText": "Es wird geprüft, ob sich dieser Inhalt in einem aktiven Workflow-Paket befindet…",
	"de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.checkingTitle": "Workflow wird geprüft…",
	"de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.violationCurrentStep": "<strong>Aktueller Schritt:</strong> {name}",
	"de.xima.craftercms.plugin.crafterwf.workflowBypassDialog.violationWorkflow": "<strong>Workflow:</strong> {name}",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.allowAddPackage": "Pakete hinzufügen erlauben",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.closeEditor": "Workflow-Editor schließen",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.color": "Farbe",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.dialogTitle": "Workflow bearbeiten: {name}",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.eventListeners": "Automatische Paketzuordnung (Content Event Listener)",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.invalidEventListener": "Jede Zuordnungsregel braucht ein Präfix für den Paketnamen und einen Zielschritt.",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.minimumOneStep": "Ein Workflow braucht mindestens einen Schritt.",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.newStepName": "Neuer Schritt",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.noAction": "Keine Aktion",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.noActiveSite": "Kein aktives Projekt ausgewählt.",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.noSuccessStep": "Keiner (im aktuellen Schritt bleiben)",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.otherActionsLegend": "Weitere automatische Aktionen",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.publishActionLegend": "Veröffentlichungsaktion (Pfeil zum nächsten Schritt bei Erfolg)",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.removeActionHint": "Beim Entfernen wird das Paket endgültig aus dem Workflow gelöscht. Ein Erfolgsschritt wird nicht verwendet.",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.removeStep": "Schritt entfernen",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.rules": "Regeln",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.saveFailed": "Der Workflow konnte nicht gespeichert werden.",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.saveWorkflow": "Workflow speichern",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.saving": "Wird gespeichert…",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.selectStepHint": "Klicken Sie oben im Ablauf auf einen Schritt, um seine Einstellungen zu bearbeiten.",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.stepName": "Schrittname",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.stepNameRequired": "Jeder Schritt braucht einen Namen.",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.stepNameTooLong": "Schrittnamen dürfen höchstens {maxLength} Zeichen lang sein.",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.stepSettingsTitle": "Schritt-Einstellungen: {stepName}",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.successStep": "Schritt bei Erfolg",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.untitledWorkflow": "Unbenannt",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.workflowFlow": "Workflow-Ablauf",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.workflowFlowHint": "Ziehen Sie die Schritte, um ihre Position zu ändern. Mit der Werkzeugleiste können Sie die Ansicht vergrößern oder verkleinern. Verbinden Sie die Schritte über die blauen Verbindungspunkte an den Karten.",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.workflowName": "Workflow-Name",
	"de.xima.craftercms.plugin.crafterwf.workflowEditorDialog.workflowNameRequired": "Der Workflow-Name ist erforderlich.",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.addListener": "Regel hinzufügen",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.anyContentType": "Beliebiger Inhaltstyp",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.contentType": "Inhaltstyp",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.createTab": "Erstellen ({count})",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.editTab": "Bearbeiten ({count})",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.intro": "Wird ein Inhalt erstellt oder bearbeitet und erfüllt er eine der folgenden Regeln, wird er automatisch einem Paket zugeordnet. Das Paket wird anschließend in den festgelegten Schritt verschoben. Sind für das Bearbeiten keine Regeln festgelegt, gelten die Regeln für das Erstellen auch beim Bearbeiten.",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.noCreateListeners": "Keine Regeln für neu erstellte Inhalte.",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.noEditListeners": "Keine Regeln für bearbeitete Inhalte.",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.packageNamePrefix": "Präfix für den Paketnamen",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.packageNamePrefixHelper": "Wird beim Erstellen eines neuen Pakets verwendet",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.pathRegex": "Pfad-Regex",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.pathRegexHelper": "Java-Regex, leer lassen für beliebige Pfade",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.removeListener": "Regel entfernen",
	"de.xima.craftercms.plugin.crafterwf.workflowEventListenersSection.targetStep": "Zielschritt",
	"de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.allowAddPackage": "+ Paket",
	"de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.contentRules": "Inhaltsregeln",
	"de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.roleRules": "Rollenregeln",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.allContent": "Alle Inhalte",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.allRoles": "Alle Rollen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.allowedRoles": "Zugelassene Rollen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.apply": "Übernehmen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentHeading": "Inhalt",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentHint": "Wenn Inhaltsbeschränkungen festgelegt sind, muss jedes dem Paket zugeordnete Element mindestens einem der angegebenen Pfadmuster oder Inhaltstypen entsprechen.",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentTypes": "Inhaltstypen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentTypesHelp": "Ein Inhaltstyp pro Zeile (z. B. /page/article).",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.dialogTitle": "Schrittregeln: {stepName}",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.excludeRoles": "Diese Rollen ausschließen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.excludedRoles": "Ausgeschlossene Rollen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.includeRoles": "Nur diese Rollen zulassen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.matchingContentOnly": "Nur passende Pfade oder Inhaltstypen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.pathPatterns": "Pfadmuster",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.pathPatternsHelp": "Ein Muster pro Zeile. Platzhalter * und ** sind möglich.",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.rolesHeading": "Rollen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.rolesHint": "Legt fest, welche Studio-Gruppen ein Paket in diesen Schritt verschieben dürfen.",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.selectGroups": "Studio-Gruppen auswählen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.addStep": "Schritt hinzufügen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.alignRow": "In Reihe ausrichten",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.alignRowAriaLabel": "Schritte in einer Reihe ausrichten",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.alignRowTooltip": "Schritte in einer horizontalen Reihe ausrichten",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.backwardArrows": "Rückwärts-Pfeile",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.backwardArrowsTooltip": "Rückwärts-Pfeile für Verschieben anzeigen (nur Darstellung, gespeicherte Übergänge bleiben unverändert)",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.canvasHint": "Ziehen Sie die freie Fläche, um die Ansicht zu verschieben (alternativ können Sie beim Ziehen die Leertaste gedrückt halten). Wenn der Zoom deaktiviert ist, können Sie die Ansicht mit dem Mausrad verschieben. Ziehen Sie die einzelnen Schritte, um ihre Position zu ändern. Verbinden Sie die Schritte über die blauen Verbindungspunkte. Um den Verlauf einer Verbindung anzupassen, klicken Sie auf die Verbindungslinie und ziehen Sie daran, um den Mittelpunkt der Kurve zu verschieben. Das funktioniert sowohl für Vorwärts- als auch für Rückwärtsverbindungen. Mit der Entf-Taste können Sie eine ausgewählte Verbindungslinie entfernen.",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.moveBackEdgeLabel": "Verschieben (zurück)",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.moveEdgeLabel": "Verschieben",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.resetZoom": "Zoom zurücksetzen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.showBackwardArrows": "Rückwärts-Pfeile anzeigen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.zoomIn": "Vergrößern",
	"de.xima.craftercms.plugin.crafterwf.workflowStepsFlowView.zoomOut": "Verkleinern",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.actions": "Aktionen",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.addWorkflow": "Workflow hinzufügen",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.confirmDelete": "Workflow „{name}“ löschen?",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.confirmDeleteBody": "Die Workflow-Definition wird endgültig gelöscht.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.createFailed": "Der Workflow konnte nicht erstellt werden.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteBlocked": "Dieser Workflow enthält noch {packageCount, plural, one {# Paket} other {# Pakete}}. Entfernen oder verschieben Sie die Pakete, bevor Sie den Workflow löschen.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteFailedTitle": "Workflow kann nicht gelöscht werden",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteWorkflow": "Workflow löschen",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.edit": "Bearbeiten",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.editWorkflow": "Workflow bearbeiten",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.empty": "Noch keine Workflows. Klicken Sie auf „Workflow hinzufügen“, um einen anzulegen.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.heading": "Workflows",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.loadFailed": "Der Workflow konnte nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.loadFailedList": "Die Workflows konnten nicht geladen werden.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.loading": "Workflows werden geladen…",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.name": "Name",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.newWorkflowName": "Neuer Workflow",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.packages": "Pakete",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.refreshWorkflows": "Workflows aktualisieren",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.saved": "Workflow gespeichert.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.schemaMissing": "Installieren Sie das Datenbankschema im Tab „Admin“, bevor Sie Workflows verwalten.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.steps": "Schritte"
}, u9 = {
	locales: {
		en: { [i9.projectToolsTitle.id]: i9.projectToolsTitle.defaultMessage },
		de: l9
	},
	scripts: void 0,
	stylesheets: ["react-flow.css"],
	id: "de.xima.craftercms.plugin.crafterwf",
	widgets: {
		"de.xima.craftercms.plugin.crafterwf.openBoardButton": Im,
		"de.xima.craftercms.plugin.crafterwf.board": Nm,
		"de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton": eh,
		"de.xima.craftercms.plugin.crafterwf.contentCommentsPanel": Km,
		"de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton": bh,
		"de.xima.craftercms.plugin.crafterwf.notificationsPanel": _h,
		"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton": Sh,
		"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton": Zh,
		"de.xima.craftercms.plugin.crafterwf.recycleBinDialog": Uh,
		"de.xima.craftercms.plugin.crafterwf.workflowBypassGuard": sg,
		[Bd]: c9
	}
};
lg();
export { Sh as ActiveWorkflowsToolbarButton, Nm as Board, Km as ContentCommentsPanel, eh as ContentCommentsToolbarButton, _h as NotificationsPanel, bh as NotificationsToolbarButton, Im as OpenBoardDialogPanelButton, c9 as ProjectToolsConfiguration, Uh as RecycleBinDialog, Zh as RecycleBinToolbarButton, og as WorkflowBypassGuard, u9 as default, Bd as projectToolsConfigurationWidgetId };
