const e = craftercms.libs.React, { createContext: t, createElement: n, forwardRef: r, memo: i, useCallback: a, useContext: o, useEffect: s, useLayoutEffect: c, useMemo: l, useReducer: u, useRef: d, useState: f } = craftercms.libs.React, p = craftercms.libs.React && Object.prototype.hasOwnProperty.call(craftercms.libs.React, "default") ? craftercms.libs.React.default : craftercms.libs.React, m = craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded"), h = craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded"), g = craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded"), _ = craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded"), { Accordion: v, AccordionDetails: y, AccordionSummary: b, Alert: x, AppBar: S, Autocomplete: C, Avatar: w, Badge: T, Box: E, Button: D, Card: O, CardActions: k, CardHeader: A, Checkbox: j, Chip: M, CircularProgress: N, Dialog: P, DialogActions: F, DialogContent: ee, DialogContentText: te, DialogTitle: ne, Divider: I, FormControl: L, FormControlLabel: R, FormLabel: re, IconButton: z, InputAdornment: ie, InputLabel: ae, List: oe, ListItemButton: se, ListItemText: ce, Menu: le, MenuItem: ue, Paper: de, Popover: fe, Popper: pe, Radio: B, RadioGroup: me, Select: he, Stack: V, Switch: ge, Tab: _e, Table: ve, TableBody: ye, TableCell: H, TableContainer: be, TableHead: xe, TablePagination: Se, TableRow: Ce, TableSortLabel: we, Tabs: Te, TextField: Ee, Toolbar: De, Tooltip: Oe, Typography: U, cardClasses: ke, useTheme: Ae } = craftercms.libs.MaterialUI, { Provider: je, connect: Me, useDispatch: Ne, useSelector: Pe } = craftercms.libs.ReactRedux, Fe = craftercms.libs.ReactDOM && Object.prototype.hasOwnProperty.call(craftercms.libs.ReactDOM, "default") ? craftercms.libs.ReactDOM.default : craftercms.libs.ReactDOM, { defineMessages: W, useIntl: G } = craftercms.libs.ReactIntl, { ApiResponseErrorState: Ie, CrafterCMSNextBridge: Le } = craftercms.components, Re = craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded"), ze = craftercms.utils.constants.components.get("@mui/icons-material/EditRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/EditRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/EditRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/EditRounded"), Be = craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded"), { fetchContentXML: Ve, fetchItemsByPath: He, fetchSandboxItem: Ue } = craftercms.services.content, We = craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded"), Ge = craftercms.libs.MaterialUI.List && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.List, "default") ? craftercms.libs.MaterialUI.List.default : craftercms.libs.MaterialUI.List, Ke = craftercms.libs.MaterialUI.ListItem && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItem, "default") ? craftercms.libs.MaterialUI.ListItem.default : craftercms.libs.MaterialUI.ListItem, qe = craftercms.libs.MaterialUI.ListItemText && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemText, "default") ? craftercms.libs.MaterialUI.ListItemText.default : craftercms.libs.MaterialUI.ListItemText, Je = craftercms.components.ItemTypeIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemTypeIcon, "default") ? craftercms.components.ItemTypeIcon.default : craftercms.components.ItemTypeIcon, Ye = craftercms.components.ItemStateIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemStateIcon, "default") ? craftercms.components.ItemStateIcon.default : craftercms.components.ItemStateIcon, Xe = craftercms.components.ItemPublishingTargetIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemPublishingTargetIcon, "default") ? craftercms.components.ItemPublishingTargetIcon.default : craftercms.components.ItemPublishingTargetIcon, { Fragment: Ze, jsx: K, jsxs: q } = craftercms.libs.reactJsxRuntime, Qe = craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined").default : craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined"), $e = craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded"), et = craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded"), tt = craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded"), { createAction: nt } = craftercms.libs.ReduxToolkit, { getPreviewURLFromPath: rt, getRootPath: it } = craftercms.utils.path, { fetchAll: at, fetchRolesInSite: ot, me: st } = craftercms.services.users, ct = craftercms.utils.constants.components.get("@mui/icons-material/SendRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SendRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SendRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SendRounded"), lt = craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded"), { of: ut, throwError: dt } = craftercms.libs.rxjs, { catchError: ft, map: pt } = craftercms.libs.rxjs, { get: mt, postJSON: ht } = craftercms.utils.ajax, { getCurrentIntl: gt } = craftercms.utils.i18n, { createFileBuilder: _t } = craftercms.services.plugin, { fetchMyActivity: vt, fetchUnpublished: yt } = craftercms.services.dashboard, bt = craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded"), xt = craftercms.libs.MaterialUI.Collapse && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Collapse, "default") ? craftercms.libs.MaterialUI.Collapse.default : craftercms.libs.MaterialUI.Collapse, St = craftercms.libs.MaterialUI.ListItemButton && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemButton, "default") ? craftercms.libs.MaterialUI.ListItemButton.default : craftercms.libs.MaterialUI.ListItemButton, Ct = craftercms.components.ToolsPanelListItemButton && Object.prototype.hasOwnProperty.call(craftercms.components.ToolsPanelListItemButton, "default") ? craftercms.components.ToolsPanelListItemButton.default : craftercms.components.ToolsPanelListItemButton, wt = craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded"), Tt = craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded"), Et = craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded"), Dt = craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded"), Ot = craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded"), kt = craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded"), At = craftercms.components.Search && Object.prototype.hasOwnProperty.call(craftercms.components.Search, "default") ? craftercms.components.Search.default : craftercms.components.Search, jt = craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded"), Mt = craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded"), Nt = craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded"), Pt = craftercms.utils.constants.components.get("@mui/icons-material/AddRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AddRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AddRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/AddRounded"), Ft = craftercms.components.ConfirmDialog && Object.prototype.hasOwnProperty.call(craftercms.components.ConfirmDialog, "default") ? craftercms.components.ConfirmDialog.default : craftercms.components.ConfirmDialog, It = craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded"), Lt = craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded"), { fetchContentTypes: Rt } = craftercms.services.contentTypes, zt = craftercms.components.EnhancedDialog && Object.prototype.hasOwnProperty.call(craftercms.components.EnhancedDialog, "default") ? craftercms.components.EnhancedDialog.default : craftercms.components.EnhancedDialog, Bt = craftercms.components.DialogBody && Object.prototype.hasOwnProperty.call(craftercms.components.DialogBody, "default") ? craftercms.components.DialogBody.default : craftercms.components.DialogBody, Vt = craftercms.components.DialogFooter && Object.prototype.hasOwnProperty.call(craftercms.components.DialogFooter, "default") ? craftercms.components.DialogFooter.default : craftercms.components.DialogFooter, Ht = craftercms.components.PrimaryButton && Object.prototype.hasOwnProperty.call(craftercms.components.PrimaryButton, "default") ? craftercms.components.PrimaryButton.default : craftercms.components.PrimaryButton, Ut = craftercms.components.SecondaryButton && Object.prototype.hasOwnProperty.call(craftercms.components.SecondaryButton, "default") ? craftercms.components.SecondaryButton.default : craftercms.components.SecondaryButton;
// \0rolldown/runtime.js
var Wt = Object.create, Gt = Object.defineProperty, Kt = Object.getOwnPropertyDescriptor, qt = Object.getOwnPropertyNames, Jt = Object.getPrototypeOf, Yt = Object.prototype.hasOwnProperty, Xt = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Zt = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of qt(t)) !Yt.call(e, i) && i !== n && (r = Kt(t, i), Gt(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, Qt = (e, t, n) => (n = e == null ? {} : Wt(Jt(e)), Zt(t || !e || !e.__esModule || !Yt.call(e, "default") ? Gt(n, "default", {
	value: e,
	enumerable: !0
}) : n, e));
// node_modules/@babel/runtime/helpers/esm/setPrototypeOf.js
function $t(e, t) {
	return $t = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
		return e.__proto__ = t, e;
	}, $t(e, t);
}
// node_modules/@babel/runtime/helpers/esm/inheritsLoose.js
function en(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, $t(e, t);
}
// node_modules/@babel/runtime/helpers/esm/extends.js
function J() {
	return J = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, J.apply(null, arguments);
}
// node_modules/@babel/runtime/helpers/esm/typeof.js
function tn(e) {
	"@babel/helpers - typeof";
	return tn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, tn(e);
}
// node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function nn(e, t) {
	if (tn(e) != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = nn.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (tn(r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
// node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
function rn(e) {
	var t = nn(e, "string");
	return tn(t) == "symbol" ? t : t + "";
}
// node_modules/@babel/runtime/helpers/esm/defineProperty.js
function an(e, t, n) {
	return (t = rn(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/@babel/runtime/helpers/esm/objectSpread2.js
function on(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function sn(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? on(Object(n), !0).forEach(function(t) {
			an(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : on(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
// node_modules/redux/es/redux.js
function cn(e) {
	return "Minified Redux error #" + e + "; visit https://redux.js.org/Errors?code=" + e + " for the full message or use the non-minified dev environment for full errors. ";
}
var ln = (function() {
	return typeof Symbol == "function" && Symbol.observable || "@@observable";
})(), un = function() {
	return Math.random().toString(36).substring(7).split("").join(".");
}, dn = {
	INIT: "@@redux/INIT" + un(),
	REPLACE: "@@redux/REPLACE" + un(),
	PROBE_UNKNOWN_ACTION: function() {
		return "@@redux/PROBE_UNKNOWN_ACTION" + un();
	}
};
function fn(e) {
	if (typeof e != "object" || !e) return !1;
	for (var t = e; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function pn(e, t, n) {
	var r;
	if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function") throw Error(cn(0));
	if (typeof t == "function" && n === void 0 && (n = t, t = void 0), n !== void 0) {
		if (typeof n != "function") throw Error(cn(1));
		return n(pn)(e, t);
	}
	if (typeof e != "function") throw Error(cn(2));
	var i = e, a = t, o = [], s = o, c = !1;
	function l() {
		s === o && (s = o.slice());
	}
	function u() {
		if (c) throw Error(cn(3));
		return a;
	}
	function d(e) {
		if (typeof e != "function") throw Error(cn(4));
		if (c) throw Error(cn(5));
		var t = !0;
		return l(), s.push(e), function() {
			if (t) {
				if (c) throw Error(cn(6));
				t = !1, l();
				var n = s.indexOf(e);
				s.splice(n, 1), o = null;
			}
		};
	}
	function f(e) {
		if (!fn(e)) throw Error(cn(7));
		if (e.type === void 0) throw Error(cn(8));
		if (c) throw Error(cn(9));
		try {
			c = !0, a = i(a, e);
		} finally {
			c = !1;
		}
		for (var t = o = s, n = 0; n < t.length; n++) (0, t[n])();
		return e;
	}
	function p(e) {
		if (typeof e != "function") throw Error(cn(10));
		i = e, f({ type: dn.REPLACE });
	}
	function m() {
		var e, t = d;
		return e = { subscribe: function(e) {
			if (typeof e != "object" || !e) throw Error(cn(11));
			function n() {
				e.next && e.next(u());
			}
			return n(), { unsubscribe: t(n) };
		} }, e[ln] = function() {
			return this;
		}, e;
	}
	return f({ type: dn.INIT }), r = {
		dispatch: f,
		subscribe: d,
		getState: u,
		replaceReducer: p
	}, r[ln] = m, r;
}
function mn(e, t) {
	return function() {
		return t(e.apply(this, arguments));
	};
}
function hn(e, t) {
	if (typeof e == "function") return mn(e, t);
	if (typeof e != "object" || !e) throw Error(cn(16));
	var n = {};
	for (var r in e) {
		var i = e[r];
		typeof i == "function" && (n[r] = mn(i, t));
	}
	return n;
}
function gn() {
	var e = [...arguments];
	return e.length === 0 ? function(e) {
		return e;
	} : e.length === 1 ? e[0] : e.reduce(function(e, t) {
		return function() {
			return e(t.apply(void 0, arguments));
		};
	});
}
function _n() {
	var e = [...arguments];
	return function(t) {
		return function() {
			var n = t.apply(void 0, arguments), r = function() {
				throw Error(cn(15));
			}, i = {
				getState: n.getState,
				dispatch: function() {
					return r.apply(void 0, arguments);
				}
			}, a = e.map(function(e) {
				return e(i);
			});
			return r = gn.apply(void 0, a)(n.dispatch), sn(sn({}, n), {}, { dispatch: r });
		};
	};
}
// ../node_modules/use-memo-one/dist/use-memo-one.esm.js
function vn(e, t) {
	if (e.length !== t.length) return !1;
	for (var n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function yn(e, t) {
	var n = f(function() {
		return {
			inputs: t,
			result: e()
		};
	})[0], r = d(!0), i = d(n), a = r.current || t && i.current.inputs && vn(t, i.current.inputs) ? i.current : {
		inputs: t,
		result: e()
	};
	return s(function() {
		r.current = !1, i.current = a;
	}, [a]), a.result;
}
function bn(e, t) {
	return yn(function() {
		return e;
	}, t);
}
var xn = yn, Y = bn, Sn = "Invariant failed";
function Cn(e, t) {
	if (!e) throw Error(Sn);
}
// ../node_modules/css-box-model/dist/css-box-model.esm.js
var wn = function(e) {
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
}, Tn = function(e, t) {
	return {
		top: e.top - t.top,
		left: e.left - t.left,
		bottom: e.bottom + t.bottom,
		right: e.right + t.right
	};
}, En = function(e, t) {
	return {
		top: e.top + t.top,
		left: e.left + t.left,
		bottom: e.bottom - t.bottom,
		right: e.right - t.right
	};
}, Dn = function(e, t) {
	return {
		top: e.top + t.y,
		left: e.left + t.x,
		bottom: e.bottom + t.y,
		right: e.right + t.x
	};
}, On = {
	top: 0,
	right: 0,
	bottom: 0,
	left: 0
}, kn = function(e) {
	var t = e.borderBox, n = e.margin, r = n === void 0 ? On : n, i = e.border, a = i === void 0 ? On : i, o = e.padding, s = o === void 0 ? On : o, c = wn(Tn(t, r)), l = wn(En(t, a)), u = wn(En(l, s));
	return {
		marginBox: c,
		borderBox: wn(t),
		paddingBox: l,
		contentBox: u,
		margin: r,
		border: a,
		padding: s
	};
}, An = function(e) {
	var t = e.slice(0, -2);
	if (e.slice(-2) !== "px") return 0;
	var n = Number(t);
	return isNaN(n) && Cn(!1), n;
}, jn = function() {
	return {
		x: window.pageXOffset,
		y: window.pageYOffset
	};
}, Mn = function(e, t) {
	var n = e.borderBox, r = e.border, i = e.margin, a = e.padding;
	return kn({
		borderBox: Dn(n, t),
		border: r,
		margin: i,
		padding: a
	});
}, Nn = function(e, t) {
	return t === void 0 && (t = jn()), Mn(e, t);
}, Pn = function(e, t) {
	return kn({
		borderBox: e,
		margin: {
			top: An(t.marginTop),
			right: An(t.marginRight),
			bottom: An(t.marginBottom),
			left: An(t.marginLeft)
		},
		padding: {
			top: An(t.paddingTop),
			right: An(t.paddingRight),
			bottom: An(t.paddingBottom),
			left: An(t.paddingLeft)
		},
		border: {
			top: An(t.borderTopWidth),
			right: An(t.borderRightWidth),
			bottom: An(t.borderBottomWidth),
			left: An(t.borderLeftWidth)
		}
	});
}, Fn = function(e) {
	return Pn(e.getBoundingClientRect(), window.getComputedStyle(e));
}, In = Number.isNaN || function(e) {
	return typeof e == "number" && e !== e;
};
function Ln(e, t) {
	return !!(e === t || In(e) && In(t));
}
function Rn(e, t) {
	if (e.length !== t.length) return !1;
	for (var n = 0; n < e.length; n++) if (!Ln(e[n], t[n])) return !1;
	return !0;
}
function zn(e, t) {
	t === void 0 && (t = Rn);
	var n, r = [], i, a = !1;
	function o() {
		var o = [...arguments];
		return a && n === this && t(o, r) || (i = e.apply(this, o), a = !0, n = this, r = o), i;
	}
	return o;
}
// ../node_modules/raf-schd/dist/raf-schd.esm.js
var Bn = function(e) {
	var t = [], n = null, r = function() {
		t = [...arguments], n ||= requestAnimationFrame(function() {
			n = null, e.apply(void 0, t);
		});
	};
	return r.cancel = function() {
		n &&= (cancelAnimationFrame(n), null);
	}, r;
}, Vn = !0, Hn = /[ \t]{2,}/g, Un = /^[ \t]*/gm, Wn = function(e) {
	return e.replace(Hn, " ").replace(Un, "").trim();
}, Gn = function(e) {
	return Wn("\n  %creact-beautiful-dnd\n\n  %c" + Wn(e) + "\n\n  %c👷‍ This is a development only message. It will be removed in production builds.\n");
}, Kn = function(e) {
	return [
		Gn(e),
		"color: #00C584; font-size: 1.2em; font-weight: bold;",
		"line-height: 1.5",
		"color: #723874;"
	];
}, qn = "__react-beautiful-dnd-disable-dev-warnings";
function Jn(e, t) {
	var n;
	Vn || typeof window < "u" && window[qn] || (n = console)[e].apply(n, Kn(t));
}
Jn.bind(null, "warn"), Jn.bind(null, "error");
function Yn() {}
function Xn(e, t) {
	return J({}, e, {}, t);
}
function Zn(e, t, n) {
	var r = t.map(function(t) {
		var r = Xn(n, t.options);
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
var Qn = !0, $n = "Invariant failed";
function er(e) {
	this.message = e;
}
er.prototype.toString = function() {
	return this.message;
};
function X(e, t) {
	if (!e) throw Qn ? new er($n) : new er($n + ": " + (t || ""));
}
var tr = function(e) {
	en(t, e);
	function t() {
		var t, n = [...arguments];
		return t = e.call.apply(e, [this].concat(n)) || this, t.callbacks = null, t.unbind = Yn, t.onWindowError = function(e) {
			var n = t.getCallbacks();
			n.isDragging() && n.tryAbort(), e.error instanceof er && e.preventDefault();
		}, t.getCallbacks = function() {
			if (!t.callbacks) throw Error("Unable to find AppCallbacks in <ErrorBoundary/>");
			return t.callbacks;
		}, t.setCallbacks = function(e) {
			t.callbacks = e;
		}, t;
	}
	var n = t.prototype;
	return n.componentDidMount = function() {
		this.unbind = Zn(window, [{
			eventName: "error",
			fn: this.onWindowError
		}]);
	}, n.componentDidCatch = function(e) {
		if (e instanceof er) this.setState({});
		else throw e;
	}, n.componentWillUnmount = function() {
		this.unbind();
	}, n.render = function() {
		return this.props.children(this.setCallbacks);
	}, t;
}(p.Component), nr = "\n  Press space bar to start a drag.\n  When dragging you can use the arrow keys to move the item around and escape to cancel.\n  Some screen readers may require you to be in focus mode or to use your pass through key\n", rr = function(e) {
	return e + 1;
}, ir = function(e) {
	return "\n  You have lifted an item in position " + rr(e.source.index) + "\n";
}, ar = function(e, t) {
	var n = e.droppableId === t.droppableId, r = rr(e.index), i = rr(t.index);
	return n ? "\n      You have moved the item from position " + r + "\n      to position " + i + "\n    " : "\n    You have moved the item from position " + r + "\n    in list " + e.droppableId + "\n    to list " + t.droppableId + "\n    in position " + i + "\n  ";
}, or = function(e, t, n) {
	return t.droppableId === n.droppableId ? "\n      The item " + e + "\n      has been combined with " + n.draggableId : "\n      The item " + e + "\n      in list " + t.droppableId + "\n      has been combined with " + n.draggableId + "\n      in list " + n.droppableId + "\n    ";
}, sr = function(e) {
	var t = e.destination;
	if (t) return ar(e.source, t);
	var n = e.combine;
	return n ? or(e.draggableId, e.source, n) : "You are over an area that cannot be dropped on";
}, cr = function(e) {
	return "\n  The item has returned to its starting position\n  of " + rr(e.index) + "\n";
}, lr = {
	dragHandleUsageInstructions: nr,
	onDragStart: ir,
	onDragUpdate: sr,
	onDragEnd: function(e) {
		if (e.reason === "CANCEL") return "\n      Movement cancelled.\n      " + cr(e.source) + "\n    ";
		var t = e.destination, n = e.combine;
		return t ? "\n      You have dropped the item.\n      " + ar(e.source, t) + "\n    " : n ? "\n      You have dropped the item.\n      " + or(e.draggableId, e.source, n) + "\n    " : "\n    The item has been dropped while not over a drop area.\n    " + cr(e.source) + "\n  ";
	}
}, ur = {
	x: 0,
	y: 0
}, dr = function(e, t) {
	return {
		x: e.x + t.x,
		y: e.y + t.y
	};
}, fr = function(e, t) {
	return {
		x: e.x - t.x,
		y: e.y - t.y
	};
}, pr = function(e, t) {
	return e.x === t.x && e.y === t.y;
}, mr = function(e) {
	return {
		x: e.x === 0 ? 0 : -e.x,
		y: e.y === 0 ? 0 : -e.y
	};
}, hr = function(e, t, n) {
	var r;
	return n === void 0 && (n = 0), r = {}, r[e] = t, r[e === "x" ? "y" : "x"] = n, r;
}, gr = function(e, t) {
	return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}, _r = function(e, t) {
	return Math.min.apply(Math, t.map(function(t) {
		return gr(e, t);
	}));
}, vr = function(e) {
	return function(t) {
		return {
			x: e(t.x),
			y: e(t.y)
		};
	};
}, yr = (function(e, t) {
	var n = wn({
		top: Math.max(t.top, e.top),
		right: Math.min(t.right, e.right),
		bottom: Math.min(t.bottom, e.bottom),
		left: Math.max(t.left, e.left)
	});
	return n.width <= 0 || n.height <= 0 ? null : n;
}), br = function(e, t) {
	return {
		top: e.top + t.y,
		left: e.left + t.x,
		bottom: e.bottom + t.y,
		right: e.right + t.x
	};
}, xr = function(e) {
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
}, Sr = {
	top: 0,
	right: 0,
	bottom: 0,
	left: 0
}, Cr = function(e, t) {
	return t ? br(e, t.scroll.diff.displacement) : e;
}, wr = function(e, t, n) {
	if (n && n.increasedBy) {
		var r;
		return J({}, e, (r = {}, r[t.end] = e[t.end] + n.increasedBy[t.line], r));
	}
	return e;
}, Tr = function(e, t) {
	return t && t.shouldClipSubject ? yr(t.pageMarginBox, e) : wn(e);
}, Er = (function(e) {
	var t = e.page, n = e.withPlaceholder, r = e.axis, i = e.frame;
	return {
		page: t,
		withPlaceholder: n,
		active: Tr(wr(Cr(t.marginBox, i), r, n), i)
	};
}), Dr = (function(e, t) {
	!e.frame && X(!1);
	var n = e.frame, r = fr(t, n.scroll.initial), i = mr(r), a = J({}, n, { scroll: {
		initial: n.scroll.initial,
		current: t,
		diff: {
			value: r,
			displacement: i
		},
		max: n.scroll.max
	} }), o = Er({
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
function Or(e) {
	return Object.values ? Object.values(e) : Object.keys(e).map(function(t) {
		return e[t];
	});
}
function kr(e, t) {
	if (e.findIndex) return e.findIndex(t);
	for (var n = 0; n < e.length; n++) if (t(e[n])) return n;
	return -1;
}
function Ar(e, t) {
	if (e.find) return e.find(t);
	var n = kr(e, t);
	if (n !== -1) return e[n];
}
function jr(e) {
	return Array.prototype.slice.call(e);
}
var Mr = zn(function(e) {
	return e.reduce(function(e, t) {
		return e[t.descriptor.id] = t, e;
	}, {});
}), Nr = zn(function(e) {
	return e.reduce(function(e, t) {
		return e[t.descriptor.id] = t, e;
	}, {});
}), Pr = zn(function(e) {
	return Or(e);
}), Fr = zn(function(e) {
	return Or(e);
}), Ir = zn(function(e, t) {
	return Fr(t).filter(function(t) {
		return e === t.descriptor.droppableId;
	}).sort(function(e, t) {
		return e.descriptor.index - t.descriptor.index;
	});
});
function Lr(e) {
	return e.at && e.at.type === "REORDER" ? e.at.destination : null;
}
function Rr(e) {
	return e.at && e.at.type === "COMBINE" ? e.at.combine : null;
}
var zr = zn(function(e, t) {
	return t.filter(function(t) {
		return t.descriptor.id !== e.descriptor.id;
	});
}), Br = (function(e) {
	var t = e.isMovingForward, n = e.draggable, r = e.destination, i = e.insideDestination, a = e.previousImpact;
	if (!r.isCombineEnabled || !Lr(a)) return null;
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
	var l = zr(n, i);
	if (!c) return l.length ? o(l[l.length - 1].descriptor.id) : null;
	var u = kr(l, function(e) {
		return e.descriptor.id === c;
	});
	u === -1 && X(!1);
	var d = u - 1;
	return d < 0 ? null : o(l[d].descriptor.id);
}), Vr = (function(e, t) {
	return e.descriptor.droppableId === t.descriptor.id;
}), Hr = {
	point: ur,
	value: 0
}, Ur = {
	invisible: {},
	visible: {},
	all: []
}, Wr = {
	displaced: Ur,
	displacedBy: Hr,
	at: null
}, Gr = (function(e, t) {
	return function(n) {
		return e <= n && n <= t;
	};
}), Kr = (function(e) {
	var t = Gr(e.top, e.bottom), n = Gr(e.left, e.right);
	return function(r) {
		if (t(r.top) && t(r.bottom) && n(r.left) && n(r.right)) return !0;
		var i = t(r.top) || t(r.bottom), a = n(r.left) || n(r.right);
		if (i && a) return !0;
		var o = r.top < e.top && r.bottom > e.bottom, s = r.left < e.left && r.right > e.right;
		return o && s ? !0 : o && a || s && i;
	};
}), qr = (function(e) {
	var t = Gr(e.top, e.bottom), n = Gr(e.left, e.right);
	return function(e) {
		return t(e.top) && t(e.bottom) && n(e.left) && n(e.right);
	};
}), Jr = {
	direction: "vertical",
	line: "y",
	crossAxisLine: "x",
	start: "top",
	end: "bottom",
	size: "height",
	crossAxisStart: "left",
	crossAxisEnd: "right",
	crossAxisSize: "width"
}, Yr = {
	direction: "horizontal",
	line: "x",
	crossAxisLine: "y",
	start: "left",
	end: "right",
	size: "width",
	crossAxisStart: "top",
	crossAxisEnd: "bottom",
	crossAxisSize: "height"
}, Xr = (function(e) {
	return function(t) {
		var n = Gr(t.top, t.bottom), r = Gr(t.left, t.right);
		return function(t) {
			return e === Jr ? n(t.top) && n(t.bottom) : r(t.left) && r(t.right);
		};
	};
}), Zr = function(e, t) {
	return br(e, t.frame ? t.frame.scroll.diff.displacement : ur);
}, Qr = function(e, t, n) {
	return t.subject.active ? n(t.subject.active)(e) : !1;
}, $r = function(e, t, n) {
	return n(t)(e);
}, ei = function(e) {
	var t = e.target, n = e.destination, r = e.viewport, i = e.withDroppableDisplacement, a = e.isVisibleThroughFrameFn, o = i ? Zr(t, n) : t;
	return Qr(o, n, a) && $r(o, r, a);
}, ti = function(e) {
	return ei(J({}, e, { isVisibleThroughFrameFn: Kr }));
}, ni = function(e) {
	return ei(J({}, e, { isVisibleThroughFrameFn: qr }));
}, ri = function(e) {
	return ei(J({}, e, { isVisibleThroughFrameFn: Xr(e.destination.axis) }));
}, ii = function(e, t, n) {
	if (typeof n == "boolean") return n;
	if (!t) return !0;
	var r = t.invisible, i = t.visible;
	if (r[e]) return !1;
	var a = i[e];
	return !a || a.shouldAnimate;
};
function ai(e, t) {
	return wn(Tn(e.page.marginBox, {
		top: t.point.y,
		right: 0,
		bottom: 0,
		left: t.point.x
	}));
}
function oi(e) {
	var t = e.afterDragging, n = e.destination, r = e.displacedBy, i = e.viewport, a = e.forceShouldAnimate, o = e.last;
	return t.reduce(function(e, t) {
		var s = ai(t, r), c = t.descriptor.id;
		if (e.all.push(c), !ti({
			target: s,
			destination: n,
			viewport: i,
			withDroppableDisplacement: !0
		})) return e.invisible[t.descriptor.id] = !0, e;
		var l = {
			draggableId: c,
			shouldAnimate: ii(c, o, a)
		};
		return e.visible[c] = l, e;
	}, {
		all: [],
		visible: {},
		invisible: {}
	});
}
function si(e, t) {
	if (!e.length) return 0;
	var n = e[e.length - 1].descriptor.index;
	return t.inHomeList ? n : n + 1;
}
function ci(e) {
	var t = e.insideDestination, n = e.inHomeList, r = e.displacedBy, i = e.destination, a = si(t, { inHomeList: n });
	return {
		displaced: Ur,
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
function li(e) {
	var t = e.draggable, n = e.insideDestination, r = e.destination, i = e.viewport, a = e.displacedBy, o = e.last, s = e.index, c = e.forceShouldAnimate, l = Vr(t, r);
	if (s == null) return ci({
		insideDestination: n,
		inHomeList: l,
		displacedBy: a,
		destination: r
	});
	var u = Ar(n, function(e) {
		return e.descriptor.index === s;
	});
	if (!u) return ci({
		insideDestination: n,
		inHomeList: l,
		displacedBy: a,
		destination: r
	});
	var d = zr(t, n), f = n.indexOf(u);
	return {
		displaced: oi({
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
function ui(e, t) {
	return !!t.effected[e];
}
var di = (function(e) {
	var t = e.isMovingForward, n = e.destination, r = e.draggables, i = e.combine, a = e.afterCritical;
	if (!n.isCombineEnabled) return null;
	var o = i.draggableId, s = r[o].descriptor.index;
	return ui(o, a) ? t ? s : s - 1 : t ? s + 1 : s;
}), fi = (function(e) {
	var t = e.isMovingForward, n = e.isInHomeList, r = e.insideDestination, i = e.location;
	if (!r.length) return null;
	var a = i.index, o = t ? a + 1 : a - 1, s = r[0].descriptor.index, c = r[r.length - 1].descriptor.index, l = n ? c : c + 1;
	return o < s || o > l ? null : o;
}), pi = (function(e) {
	var t = e.isMovingForward, n = e.isInHomeList, r = e.draggable, i = e.draggables, a = e.destination, o = e.insideDestination, s = e.previousImpact, c = e.viewport, l = e.afterCritical, u = s.at;
	if (!u && X(!1), u.type === "REORDER") {
		var d = fi({
			isMovingForward: t,
			isInHomeList: n,
			location: u.destination,
			insideDestination: o
		});
		return d == null ? null : li({
			draggable: r,
			insideDestination: o,
			destination: a,
			viewport: c,
			last: s.displaced,
			displacedBy: s.displacedBy,
			index: d
		});
	}
	var f = di({
		isMovingForward: t,
		destination: a,
		displaced: s.displaced,
		draggables: i,
		combine: u.combine,
		afterCritical: l
	});
	return f == null ? null : li({
		draggable: r,
		insideDestination: o,
		destination: a,
		viewport: c,
		last: s.displaced,
		displacedBy: s.displacedBy,
		index: f
	});
}), mi = (function(e) {
	var t = e.displaced, n = e.afterCritical, r = e.combineWith, i = e.displacedBy, a = !!(t.visible[r] || t.invisible[r]);
	return ui(r, n) ? a ? ur : mr(i.point) : a ? i.point : ur;
}), hi = (function(e) {
	var t = e.afterCritical, n = e.impact, r = e.draggables, i = Rr(n);
	!i && X(!1);
	var a = i.draggableId;
	return dr(r[a].page.borderBox.center, mi({
		displaced: n.displaced,
		afterCritical: t,
		combineWith: a,
		displacedBy: n.displacedBy
	}));
}), gi = function(e, t) {
	return t.margin[e.start] + t.borderBox[e.size] / 2;
}, _i = function(e, t) {
	return t.margin[e.end] + t.borderBox[e.size] / 2;
}, vi = function(e, t, n) {
	return t[e.crossAxisStart] + n.margin[e.crossAxisStart] + n.borderBox[e.crossAxisSize] / 2;
}, yi = function(e) {
	var t = e.axis, n = e.moveRelativeTo, r = e.isMoving;
	return hr(t.line, n.marginBox[t.end] + gi(t, r), vi(t, n.marginBox, r));
}, bi = function(e) {
	var t = e.axis, n = e.moveRelativeTo, r = e.isMoving;
	return hr(t.line, n.marginBox[t.start] - _i(t, r), vi(t, n.marginBox, r));
}, xi = function(e) {
	var t = e.axis, n = e.moveInto, r = e.isMoving;
	return hr(t.line, n.contentBox[t.start] + gi(t, r), vi(t, n.contentBox, r));
}, Si = (function(e) {
	var t = e.impact, n = e.draggable, r = e.draggables, i = e.droppable, a = e.afterCritical, o = Ir(i.descriptor.id, r), s = n.page, c = i.axis;
	if (!o.length) return xi({
		axis: c,
		moveInto: i.page,
		isMoving: s
	});
	var l = t.displaced, u = t.displacedBy, d = l.all[0];
	if (d) {
		var f = r[d];
		return ui(d, a) ? bi({
			axis: c,
			moveRelativeTo: f.page,
			isMoving: s
		}) : bi({
			axis: c,
			moveRelativeTo: Mn(f.page, u.point),
			isMoving: s
		});
	}
	var p = o[o.length - 1];
	return p.descriptor.id === n.descriptor.id ? s.borderBox.center : ui(p.descriptor.id, a) ? yi({
		axis: c,
		moveRelativeTo: Mn(p.page, mr(a.displacedBy.point)),
		isMoving: s
	}) : yi({
		axis: c,
		moveRelativeTo: p.page,
		isMoving: s
	});
}), Ci = (function(e, t) {
	var n = e.frame;
	return n ? dr(t, n.scroll.diff.displacement) : t;
}), wi = function(e) {
	var t = e.impact, n = e.draggable, r = e.droppable, i = e.draggables, a = e.afterCritical, o = n.page.borderBox.center, s = t.at;
	return !r || !s ? o : s.type === "REORDER" ? Si({
		impact: t,
		draggable: n,
		draggables: i,
		droppable: r,
		afterCritical: a
	}) : hi({
		impact: t,
		draggables: i,
		afterCritical: a
	});
}, Ti = (function(e) {
	var t = wi(e), n = e.droppable;
	return n ? Ci(n, t) : t;
}), Ei = (function(e, t) {
	var n = fr(t, e.scroll.initial), r = mr(n);
	return {
		frame: wn({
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
function Di(e, t) {
	return e.map(function(e) {
		return t[e];
	});
}
function Oi(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n].visible[e];
		if (r) return r;
	}
	return null;
}
var ki = (function(e) {
	var t = e.impact, n = e.viewport, r = e.destination, i = e.draggables, a = e.maxScrollChange, o = Ei(n, dr(n.scroll.current, a)), s = r.frame ? Dr(r, dr(r.frame.scroll.current, a)) : r, c = t.displaced, l = oi({
		afterDragging: Di(c.all, i),
		destination: r,
		displacedBy: t.displacedBy,
		viewport: o.frame,
		last: c,
		forceShouldAnimate: !1
	}), u = oi({
		afterDragging: Di(c.all, i),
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
		var t = Oi(e, p);
		t ? f[e] = t : d[e] = !0;
	}), J({}, t, { displaced: {
		all: c.all,
		invisible: d,
		visible: f
	} });
}), Ai = (function(e, t) {
	return dr(e.scroll.diff.displacement, t);
}), ji = (function(e) {
	var t = e.pageBorderBoxCenter, n = e.draggable, r = fr(Ai(e.viewport, t), n.page.borderBox.center);
	return dr(n.client.borderBox.center, r);
}), Mi = (function(e) {
	var t = e.draggable, n = e.destination, r = e.newPageBorderBoxCenter, i = e.viewport, a = e.withDroppableDisplacement, o = e.onlyOnMainAxis, s = o !== void 0 && o, c = fr(r, t.page.borderBox.center), l = {
		target: br(t.page.borderBox, c),
		destination: n,
		withDroppableDisplacement: a,
		viewport: i
	};
	return s ? ri(l) : ni(l);
}), Ni = (function(e) {
	var t = e.isMovingForward, n = e.draggable, r = e.destination, i = e.draggables, a = e.previousImpact, o = e.viewport, s = e.previousPageBorderBoxCenter, c = e.previousClientSelection, l = e.afterCritical;
	if (!r.isEnabled) return null;
	var u = Ir(r.descriptor.id, i), d = Vr(n, r), f = Br({
		isMovingForward: t,
		draggable: n,
		destination: r,
		insideDestination: u,
		previousImpact: a
	}) || pi({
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
	var p = Ti({
		impact: f,
		draggable: n,
		droppable: r,
		draggables: i,
		afterCritical: l
	});
	if (Mi({
		draggable: n,
		destination: r,
		newPageBorderBoxCenter: p,
		viewport: o.frame,
		withDroppableDisplacement: !1,
		onlyOnMainAxis: !0
	})) return {
		clientSelection: ji({
			pageBorderBoxCenter: p,
			draggable: n,
			viewport: o
		}),
		impact: f,
		scrollJumpRequest: null
	};
	var m = fr(p, s);
	return {
		clientSelection: c,
		impact: ki({
			impact: f,
			viewport: o,
			destination: r,
			draggables: i,
			maxScrollChange: m
		}),
		scrollJumpRequest: m
	};
}), Pi = function(e) {
	var t = e.subject.active;
	return !t && X(!1), t;
}, Fi = (function(e) {
	var t = e.isMovingForward, n = e.pageBorderBoxCenter, r = e.source, i = e.droppables, a = e.viewport, o = r.subject.active;
	if (!o) return null;
	var s = r.axis, c = Gr(o[s.start], o[s.end]), l = Pr(i).filter(function(e) {
		return e !== r;
	}).filter(function(e) {
		return e.isEnabled;
	}).filter(function(e) {
		return !!e.subject.active;
	}).filter(function(e) {
		return Kr(a.frame)(Pi(e));
	}).filter(function(e) {
		var n = Pi(e);
		return t ? o[s.crossAxisEnd] < n[s.crossAxisEnd] : n[s.crossAxisStart] < o[s.crossAxisStart];
	}).filter(function(e) {
		var t = Pi(e), n = Gr(t[s.start], t[s.end]);
		return c(t[s.start]) || c(t[s.end]) || n(o[s.start]) || n(o[s.end]);
	}).sort(function(e, n) {
		var r = Pi(e)[s.crossAxisStart], i = Pi(n)[s.crossAxisStart];
		return t ? r - i : i - r;
	}).filter(function(e, t, n) {
		return Pi(e)[s.crossAxisStart] === Pi(n[0])[s.crossAxisStart];
	});
	if (!l.length) return null;
	if (l.length === 1) return l[0];
	var u = l.filter(function(e) {
		return Gr(Pi(e)[s.start], Pi(e)[s.end])(n[s.line]);
	});
	return u.length === 1 ? u[0] : u.length > 1 ? u.sort(function(e, t) {
		return Pi(e)[s.start] - Pi(t)[s.start];
	})[0] : l.sort(function(e, t) {
		var r = _r(n, xr(Pi(e))), i = _r(n, xr(Pi(t)));
		return r === i ? Pi(e)[s.start] - Pi(t)[s.start] : r - i;
	})[0];
}), Ii = function(e, t) {
	var n = e.page.borderBox.center;
	return ui(e.descriptor.id, t) ? fr(n, t.displacedBy.point) : n;
}, Li = function(e, t) {
	var n = e.page.borderBox;
	return ui(e.descriptor.id, t) ? br(n, mr(t.displacedBy.point)) : n;
}, Ri = (function(e) {
	var t = e.pageBorderBoxCenter, n = e.viewport, r = e.destination, i = e.insideDestination, a = e.afterCritical;
	return i.filter(function(e) {
		return ni({
			target: Li(e, a),
			destination: r,
			viewport: n.frame,
			withDroppableDisplacement: !0
		});
	}).sort(function(e, n) {
		var i = gr(t, Ci(r, Ii(e, a))), o = gr(t, Ci(r, Ii(n, a)));
		return i < o ? -1 : o < i ? 1 : e.descriptor.index - n.descriptor.index;
	})[0] || null;
}), zi = zn(function(e, t) {
	var n = t[e.line];
	return {
		value: n,
		point: hr(e.line, n)
	};
}), Bi = function(e, t, n) {
	var r = e.axis;
	if (e.descriptor.mode === "virtual") return hr(r.line, t[r.line]);
	var i = e.subject.page.contentBox[r.size], a = Ir(e.descriptor.id, n).reduce(function(e, t) {
		return e + t.client.marginBox[r.size];
	}, 0) + t[r.line] - i;
	return a <= 0 ? null : hr(r.line, a);
}, Vi = function(e, t) {
	return J({}, e, { scroll: J({}, e.scroll, { max: t }) });
}, Hi = function(e, t, n) {
	var r = e.frame;
	Vr(t, e) && X(!1), e.subject.withPlaceholder && X(!1);
	var i = zi(e.axis, t.displaceBy).point, a = Bi(e, i, n), o = {
		placeholderSize: i,
		increasedBy: a,
		oldFrameMaxScroll: e.frame ? e.frame.scroll.max : null
	};
	if (!r) {
		var s = Er({
			page: e.subject.page,
			withPlaceholder: o,
			axis: e.axis,
			frame: e.frame
		});
		return J({}, e, { subject: s });
	}
	var c = Vi(r, a ? dr(r.scroll.max, a) : r.scroll.max), l = Er({
		page: e.subject.page,
		withPlaceholder: o,
		axis: e.axis,
		frame: c
	});
	return J({}, e, {
		subject: l,
		frame: c
	});
}, Ui = function(e) {
	var t = e.subject.withPlaceholder;
	!t && X(!1);
	var n = e.frame;
	if (!n) {
		var r = Er({
			page: e.subject.page,
			axis: e.axis,
			frame: null,
			withPlaceholder: null
		});
		return J({}, e, { subject: r });
	}
	var i = t.oldFrameMaxScroll;
	!i && X(!1);
	var a = Vi(n, i), o = Er({
		page: e.subject.page,
		axis: e.axis,
		frame: a,
		withPlaceholder: null
	});
	return J({}, e, {
		subject: o,
		frame: a
	});
}, Wi = (function(e) {
	var t = e.previousPageBorderBoxCenter, n = e.moveRelativeTo, r = e.insideDestination, i = e.draggable, a = e.draggables, o = e.destination, s = e.viewport, c = e.afterCritical;
	if (!n) {
		if (r.length) return null;
		var l = {
			displaced: Ur,
			displacedBy: Hr,
			at: {
				type: "REORDER",
				destination: {
					droppableId: o.descriptor.id,
					index: 0
				}
			}
		}, u = Ti({
			impact: l,
			draggable: i,
			droppable: o,
			draggables: a,
			afterCritical: c
		});
		return Mi({
			draggable: i,
			destination: Vr(i, o) ? o : Hi(o, i, a),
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
	return li({
		draggable: i,
		insideDestination: r,
		destination: o,
		viewport: s,
		displacedBy: zi(o.axis, i.displaceBy),
		last: Ur,
		index: f
	});
}), Gi = (function(e) {
	var t = e.isMovingForward, n = e.previousPageBorderBoxCenter, r = e.draggable, i = e.isOver, a = e.draggables, o = e.droppables, s = e.viewport, c = e.afterCritical, l = Fi({
		isMovingForward: t,
		pageBorderBoxCenter: n,
		source: i,
		droppables: o,
		viewport: s
	});
	if (!l) return null;
	var u = Ir(l.descriptor.id, a), d = Wi({
		previousPageBorderBoxCenter: n,
		destination: l,
		draggable: r,
		draggables: a,
		moveRelativeTo: Ri({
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
		clientSelection: ji({
			pageBorderBoxCenter: Ti({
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
}), Ki = (function(e) {
	var t = e.at;
	return t ? t.type === "REORDER" ? t.destination.droppableId : t.combine.droppableId : null;
}), qi = function(e, t) {
	var n = Ki(e);
	return n ? t[n] : null;
}, Ji = (function(e) {
	var t = e.state, n = e.type, r = qi(t.impact, t.dimensions.droppables), i = !!r, a = t.dimensions.droppables[t.critical.droppable.id], o = r || a, s = o.axis.direction, c = s === "vertical" && (n === "MOVE_UP" || n === "MOVE_DOWN") || s === "horizontal" && (n === "MOVE_LEFT" || n === "MOVE_RIGHT");
	if (c && !i) return null;
	var l = n === "MOVE_DOWN" || n === "MOVE_RIGHT", u = t.dimensions.draggables[t.critical.draggable.id], d = t.current.page.borderBoxCenter, f = t.dimensions, p = f.draggables, m = f.droppables;
	return c ? Ni({
		isMovingForward: l,
		previousPageBorderBoxCenter: d,
		draggable: u,
		destination: o,
		draggables: p,
		viewport: t.viewport,
		previousClientSelection: t.current.client.selection,
		previousImpact: t.impact,
		afterCritical: t.afterCritical
	}) : Gi({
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
function Yi(e) {
	return e.phase === "DRAGGING" || e.phase === "COLLECTING";
}
function Xi(e) {
	var t = Gr(e.top, e.bottom), n = Gr(e.left, e.right);
	return function(e) {
		return t(e.y) && n(e.x);
	};
}
function Zi(e, t) {
	return e.left < t.right && e.right > t.left && e.top < t.bottom && e.bottom > t.top;
}
function Qi(e) {
	var t = e.pageBorderBox, n = e.draggable, r = e.candidates, i = n.page.borderBox.center, a = r.map(function(e) {
		var n = e.axis, r = hr(e.axis.line, t.center[n.line], e.page.borderBox.center[n.crossAxisLine]);
		return {
			id: e.descriptor.id,
			distance: gr(i, r)
		};
	}).sort(function(e, t) {
		return t.distance - e.distance;
	});
	return a[0] ? a[0].id : null;
}
function $i(e) {
	var t = e.pageBorderBox, n = e.draggable, r = Pr(e.droppables).filter(function(e) {
		if (!e.isEnabled) return !1;
		var n = e.subject.active;
		if (!n || !Zi(t, n)) return !1;
		if (Xi(n)(t.center)) return !0;
		var r = e.axis, i = n.center[r.crossAxisLine], a = t[r.crossAxisStart], o = t[r.crossAxisEnd], s = Gr(n[r.crossAxisStart], n[r.crossAxisEnd]), c = s(a), l = s(o);
		return !c && !l ? !0 : c ? a < i : o > i;
	});
	return r.length ? r.length === 1 ? r[0].descriptor.id : Qi({
		pageBorderBox: t,
		draggable: n,
		candidates: r
	}) : null;
}
var ea = function(e, t) {
	return wn(br(e, t));
}, ta = (function(e, t) {
	var n = e.frame;
	return n ? ea(t, n.scroll.diff.value) : t;
});
function na(e) {
	var t = e.displaced, n = e.id;
	return !!(t.visible[n] || t.invisible[n]);
}
function ra(e) {
	var t = e.draggable, n = e.closest, r = e.inHomeList;
	return n ? r && n.descriptor.index > t.descriptor.index ? n.descriptor.index - 1 : n.descriptor.index : null;
}
var ia = (function(e) {
	var t = e.pageBorderBoxWithDroppableScroll, n = e.draggable, r = e.destination, i = e.insideDestination, a = e.last, o = e.viewport, s = e.afterCritical, c = r.axis, l = zi(r.axis, n.displaceBy), u = l.value, d = t[c.start], f = t[c.end];
	return li({
		draggable: n,
		insideDestination: i,
		destination: r,
		viewport: o,
		last: a,
		displacedBy: l,
		index: ra({
			draggable: n,
			closest: Ar(zr(n, i), function(e) {
				var t = e.descriptor.id, n = e.page.borderBox.center[c.line], r = ui(t, s), i = na({
					displaced: a,
					id: t
				});
				return r ? i ? f <= n : d < n - u : i ? f <= n + u : d < n;
			}),
			inHomeList: Vr(n, r)
		})
	});
}), aa = 4, oa = (function(e) {
	var t = e.draggable, n = e.pageBorderBoxWithDroppableScroll, r = e.previousImpact, i = e.destination, a = e.insideDestination, o = e.afterCritical;
	if (!i.isCombineEnabled) return null;
	var s = i.axis, c = zi(i.axis, t.displaceBy), l = c.value, u = n[s.start], d = n[s.end], f = Ar(zr(t, a), function(e) {
		var t = e.descriptor.id, n = e.page.borderBox, i = n[s.size] / aa, a = ui(t, o), c = na({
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
}), sa = (function(e) {
	var t = e.pageOffset, n = e.draggable, r = e.draggables, i = e.droppables, a = e.previousImpact, o = e.viewport, s = e.afterCritical, c = ea(n.page.borderBox, t), l = $i({
		pageBorderBox: c,
		draggable: n,
		droppables: i
	});
	if (!l) return Wr;
	var u = i[l], d = Ir(u.descriptor.id, r), f = ta(u, c);
	return oa({
		pageBorderBoxWithDroppableScroll: f,
		draggable: n,
		previousImpact: a,
		destination: u,
		insideDestination: d,
		afterCritical: s
	}) || ia({
		pageBorderBoxWithDroppableScroll: f,
		draggable: n,
		destination: u,
		insideDestination: d,
		last: a.displaced,
		viewport: o,
		afterCritical: s
	});
}), ca = (function(e, t) {
	var n;
	return J({}, e, (n = {}, n[t.descriptor.id] = t, n));
}), la = function(e) {
	var t = e.previousImpact, n = e.impact, r = e.droppables, i = Ki(t), a = Ki(n);
	if (!i || i === a) return r;
	var o = r[i];
	return o.subject.withPlaceholder ? ca(r, Ui(o)) : r;
}, ua = (function(e) {
	var t = e.draggable, n = e.draggables, r = e.droppables, i = e.previousImpact, a = e.impact, o = la({
		previousImpact: i,
		impact: a,
		droppables: r
	}), s = Ki(a);
	if (!s) return o;
	var c = r[s];
	return Vr(t, c) || c.subject.withPlaceholder ? o : ca(o, Hi(c, t, n));
}), da = (function(e) {
	var t = e.state, n = e.clientSelection, r = e.dimensions, i = e.viewport, a = e.impact, o = e.scrollJumpRequest, s = i || t.viewport, c = r || t.dimensions, l = n || t.current.client.selection, u = fr(l, t.initial.client.selection), d = {
		offset: u,
		selection: l,
		borderBoxCenter: dr(t.initial.client.borderBoxCenter, u)
	}, f = {
		selection: dr(d.selection, s.scroll.current),
		borderBoxCenter: dr(d.borderBoxCenter, s.scroll.current),
		offset: dr(d.offset, s.scroll.diff.value)
	}, p = {
		client: d,
		page: f
	};
	if (t.phase === "COLLECTING") return J({ phase: "COLLECTING" }, t, {
		dimensions: c,
		viewport: s,
		current: p
	});
	var m = c.draggables[t.critical.draggable.id], h = a || sa({
		pageOffset: f.offset,
		draggable: m,
		draggables: c.draggables,
		droppables: c.droppables,
		previousImpact: t.impact,
		viewport: s,
		afterCritical: t.afterCritical
	}), g = ua({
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
function fa(e, t) {
	return e.map(function(e) {
		return t[e];
	});
}
var pa = (function(e) {
	var t = e.impact, n = e.viewport, r = e.draggables, i = e.destination, a = e.forceShouldAnimate, o = t.displaced, s = oi({
		afterDragging: fa(o.all, r),
		destination: i,
		displacedBy: t.displacedBy,
		viewport: n.frame,
		forceShouldAnimate: a,
		last: o
	});
	return J({}, t, { displaced: s });
}), ma = (function(e) {
	var t = e.impact, n = e.draggable, r = e.droppable, i = e.draggables, a = e.viewport;
	return ji({
		pageBorderBoxCenter: Ti({
			impact: t,
			draggable: n,
			draggables: i,
			droppable: r,
			afterCritical: e.afterCritical
		}),
		draggable: n,
		viewport: a
	});
}), ha = (function(e) {
	var t = e.state, n = e.dimensions, r = e.viewport;
	t.movementMode !== "SNAP" && X(!1);
	var i = t.impact, a = r || t.viewport, o = n || t.dimensions, s = o.draggables, c = o.droppables, l = s[t.critical.draggable.id], u = Ki(i);
	!u && X(!1);
	var d = c[u], f = pa({
		impact: i,
		viewport: a,
		destination: d,
		draggables: s
	});
	return da({
		impact: f,
		clientSelection: ma({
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
}), ga = (function(e) {
	return {
		index: e.index,
		droppableId: e.droppableId
	};
}), _a = (function(e) {
	var t = e.draggable, n = e.home, r = e.draggables, i = e.viewport, a = zi(n.axis, t.displaceBy), o = Ir(n.descriptor.id, r), s = o.indexOf(t);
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
			displaced: oi({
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
				destination: ga(t.descriptor)
			}
		},
		afterCritical: u
	};
}), va = (function(e, t) {
	return {
		draggables: e.draggables,
		droppables: ca(e.droppables, t)
	};
}), ya = (function(e) {
	var t = e.draggable, n = e.offset, r = e.initialWindowScroll, i = Mn(t.client, n), a = Nn(i, r);
	return J({}, t, {
		placeholder: J({}, t.placeholder, { client: i }),
		client: i,
		page: a
	});
}), ba = (function(e) {
	var t = e.frame;
	return !t && X(!1), t;
}), xa = (function(e) {
	var t = e.additions, n = e.updatedDroppables, r = e.viewport, i = r.scroll.diff.value;
	return t.map(function(e) {
		return ya({
			draggable: e,
			offset: dr(i, ba(n[e.descriptor.droppableId]).scroll.diff.value),
			initialWindowScroll: r.scroll.initial
		});
	});
}), Sa = (function(e) {
	var t = e.state, n = e.published, r = n.modified.map(function(e) {
		return Dr(t.dimensions.droppables[e.droppableId], e.scroll);
	}), i = J({}, t.dimensions.droppables, {}, Mr(r)), a = Nr(xa({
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
	}, c = Ki(t.impact), l = c ? s.droppables[c] : null, u = _a({
		draggable: s.draggables[t.critical.draggable.id],
		home: s.droppables[t.critical.droppable.id],
		draggables: o,
		viewport: t.viewport
	}), d = u.impact, f = u.afterCritical, p = l && l.isCombineEnabled ? t.impact : d, m = sa({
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
}), Ca = function(e) {
	return e.movementMode === "SNAP";
}, wa = function(e, t, n) {
	var r = va(e.dimensions, t);
	return !Ca(e) || n ? da({
		state: e,
		dimensions: r
	}) : ha({
		state: e,
		dimensions: r
	});
};
function Ta(e) {
	return e.isDragging && e.movementMode === "SNAP" ? J({ phase: "DRAGGING" }, e, { scrollJumpRequest: null }) : e;
}
var Ea = {
	phase: "IDLE",
	completed: null,
	shouldFlush: !1
}, Da = (function(e, t) {
	if (e === void 0 && (e = Ea), t.type === "FLUSH") return J({}, Ea, { shouldFlush: !0 });
	if (t.type === "INITIAL_PUBLISH") {
		e.phase !== "IDLE" && X(!1);
		var n = t.payload, r = n.critical, i = n.clientSelection, a = n.viewport, o = n.dimensions, s = n.movementMode, c = o.draggables[r.draggable.id], l = o.droppables[r.droppable.id], u = {
			selection: i,
			borderBoxCenter: c.client.borderBox.center,
			offset: ur
		}, d = {
			client: u,
			page: {
				selection: dr(u.selection, a.scroll.initial),
				borderBoxCenter: dr(u.selection, a.scroll.initial),
				offset: dr(u.selection, a.scroll.diff.value)
			}
		}, f = Pr(o.droppables).every(function(e) {
			return !e.isFixedOnPage;
		}), p = _a({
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
	if (t.type === "PUBLISH_WHILE_DRAGGING") return e.phase !== "COLLECTING" && e.phase !== "DROP_PENDING" && X(!1), Sa({
		state: e,
		published: t.payload
	});
	if (t.type === "MOVE") {
		if (e.phase === "DROP_PENDING") return e;
		!Yi(e) && X(!1);
		var h = t.payload.client;
		return pr(h, e.current.client.selection) ? e : da({
			state: e,
			clientSelection: h,
			impact: Ca(e) ? e.impact : null
		});
	}
	if (t.type === "UPDATE_DROPPABLE_SCROLL") {
		if (e.phase === "DROP_PENDING" || e.phase === "COLLECTING") return Ta(e);
		!Yi(e) && X(!1);
		var g = t.payload, _ = g.id, v = g.newScroll, y = e.dimensions.droppables[_];
		if (!y) return e;
		var b = Dr(y, v);
		return wa(e, b, !1);
	}
	if (t.type === "UPDATE_DROPPABLE_IS_ENABLED") {
		if (e.phase === "DROP_PENDING") return e;
		!Yi(e) && X(!1);
		var x = t.payload, S = x.id, C = x.isEnabled, w = e.dimensions.droppables[S];
		!w && X(!1), w.isEnabled === C && X(!1);
		var T = J({}, w, { isEnabled: C });
		return wa(e, T, !0);
	}
	if (t.type === "UPDATE_DROPPABLE_IS_COMBINE_ENABLED") {
		if (e.phase === "DROP_PENDING") return e;
		!Yi(e) && X(!1);
		var E = t.payload, D = E.id, O = E.isCombineEnabled, k = e.dimensions.droppables[D];
		!k && X(!1), k.isCombineEnabled === O && X(!1);
		var A = J({}, k, { isCombineEnabled: O });
		return wa(e, A, !0);
	}
	if (t.type === "MOVE_BY_WINDOW_SCROLL") {
		if (e.phase === "DROP_PENDING" || e.phase === "DROP_ANIMATING") return e;
		!Yi(e) && X(!1), !e.isWindowScrollAllowed && X(!1);
		var j = t.payload.newScroll;
		if (pr(e.viewport.scroll.current, j)) return Ta(e);
		var M = Ei(e.viewport, j);
		return Ca(e) ? ha({
			state: e,
			viewport: M
		}) : da({
			state: e,
			viewport: M
		});
	}
	if (t.type === "UPDATE_VIEWPORT_MAX_SCROLL") {
		if (!Yi(e)) return e;
		var N = t.payload.maxScroll;
		if (pr(N, e.viewport.scroll.max)) return e;
		var P = J({}, e.viewport, { scroll: J({}, e.viewport.scroll, { max: N }) });
		return J({ phase: "DRAGGING" }, e, { viewport: P });
	}
	if (t.type === "MOVE_UP" || t.type === "MOVE_DOWN" || t.type === "MOVE_LEFT" || t.type === "MOVE_RIGHT") {
		if (e.phase === "COLLECTING" || e.phase === "DROP_PENDING") return e;
		e.phase !== "DRAGGING" && X(!1);
		var F = Ji({
			state: e,
			type: t.type
		});
		return F ? da({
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
		var te = t.payload, ne = te.completed, I = te.dropDuration, L = te.newHomeClientOffset;
		return e.phase !== "DRAGGING" && e.phase !== "DROP_PENDING" && X(!1), {
			phase: "DROP_ANIMATING",
			completed: ne,
			dropDuration: I,
			newHomeClientOffset: L,
			dimensions: e.dimensions
		};
	}
	return t.type === "DROP_COMPLETE" ? {
		phase: "IDLE",
		completed: t.payload.completed,
		shouldFlush: !1
	} : e;
}), Oa = function(e) {
	return {
		type: "BEFORE_INITIAL_CAPTURE",
		payload: e
	};
}, ka = function(e) {
	return {
		type: "LIFT",
		payload: e
	};
}, Aa = function(e) {
	return {
		type: "INITIAL_PUBLISH",
		payload: e
	};
}, ja = function(e) {
	return {
		type: "PUBLISH_WHILE_DRAGGING",
		payload: e
	};
}, Ma = function() {
	return {
		type: "COLLECTION_STARTING",
		payload: null
	};
}, Na = function(e) {
	return {
		type: "UPDATE_DROPPABLE_SCROLL",
		payload: e
	};
}, Pa = function(e) {
	return {
		type: "UPDATE_DROPPABLE_IS_ENABLED",
		payload: e
	};
}, Fa = function(e) {
	return {
		type: "UPDATE_DROPPABLE_IS_COMBINE_ENABLED",
		payload: e
	};
}, Ia = function(e) {
	return {
		type: "MOVE",
		payload: e
	};
}, La = function(e) {
	return {
		type: "MOVE_BY_WINDOW_SCROLL",
		payload: e
	};
}, Ra = function(e) {
	return {
		type: "UPDATE_VIEWPORT_MAX_SCROLL",
		payload: e
	};
}, za = function() {
	return {
		type: "MOVE_UP",
		payload: null
	};
}, Ba = function() {
	return {
		type: "MOVE_DOWN",
		payload: null
	};
}, Va = function() {
	return {
		type: "MOVE_RIGHT",
		payload: null
	};
}, Ha = function() {
	return {
		type: "MOVE_LEFT",
		payload: null
	};
}, Ua = function() {
	return {
		type: "FLUSH",
		payload: null
	};
}, Wa = function(e) {
	return {
		type: "DROP_ANIMATE",
		payload: e
	};
}, Ga = function(e) {
	return {
		type: "DROP_COMPLETE",
		payload: e
	};
}, Ka = function(e) {
	return {
		type: "DROP",
		payload: e
	};
}, qa = function(e) {
	return {
		type: "DROP_PENDING",
		payload: e
	};
}, Ja = function() {
	return {
		type: "DROP_ANIMATION_FINISHED",
		payload: null
	};
}, Ya = (function(e) {
	return function(t) {
		var n = t.getState, r = t.dispatch;
		return function(t) {
			return function(i) {
				if (i.type !== "LIFT") t(i);
				else {
					var a = i.payload, o = a.id, s = a.clientSelection, c = a.movementMode, l = n();
					l.phase === "DROP_ANIMATING" && r(Ga({ completed: l.completed })), n().phase !== "IDLE" && X(!1), r(Ua()), r(Oa({
						draggableId: o,
						movementMode: c
					}));
					var u = {
						draggableId: o,
						scrollOptions: { shouldPublishImmediately: c === "SNAP" }
					}, d = e.startPublishing(u);
					r(Aa({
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
}), Xa = (function(e) {
	return function() {
		return function(t) {
			return function(n) {
				n.type === "INITIAL_PUBLISH" && e.dragging(), n.type === "DROP_ANIMATE" && e.dropping(n.payload.completed.result.reason), (n.type === "FLUSH" || n.type === "DROP_COMPLETE") && e.resting(), t(n);
			};
		};
	};
}), Za = {
	outOfTheWay: "cubic-bezier(0.2, 0, 0, 1)",
	drop: "cubic-bezier(.2,1,.1,1)"
}, Qa = {
	opacity: {
		drop: 0,
		combining: .7
	},
	scale: { drop: .75 }
}, $a = {
	outOfTheWay: .2,
	minDropTime: .33,
	maxDropTime: .55
}, eo = $a.outOfTheWay + "s " + Za.outOfTheWay, to = {
	fluid: "opacity " + eo,
	snap: "transform " + eo + ", opacity " + eo,
	drop: function(e) {
		var t = e + "s " + Za.drop;
		return "transform " + t + ", opacity " + t;
	},
	outOfTheWay: "transform " + eo,
	placeholder: "height " + eo + ", width " + eo + ", margin " + eo
}, no = function(e) {
	return pr(e, ur) ? null : "translate(" + e.x + "px, " + e.y + "px)";
}, ro = {
	moveTo: no,
	drop: function(e, t) {
		var n = no(e);
		return n ? t ? n + " scale(" + Qa.scale.drop + ")" : n : null;
	}
}, io = $a.minDropTime, ao = $a.maxDropTime, oo = ao - io, so = 1500, co = .6, lo = (function(e) {
	var t = e.current, n = e.destination, r = e.reason, i = gr(t, n);
	if (i <= 0) return io;
	if (i >= so) return ao;
	var a = io + i / so * oo, o = r === "CANCEL" ? a * co : a;
	return Number(o.toFixed(2));
}), uo = (function(e) {
	var t = e.impact, n = e.draggable, r = e.dimensions, i = e.viewport, a = e.afterCritical, o = r.draggables, s = r.droppables, c = Ki(t), l = c ? s[c] : null, u = s[n.descriptor.droppableId];
	return fr(ma({
		impact: t,
		draggable: n,
		draggables: o,
		afterCritical: a,
		droppable: l || u,
		viewport: i
	}), n.client.borderBox.center);
}), fo = (function(e) {
	var t = e.draggables, n = e.reason, r = e.lastImpact, i = e.home, a = e.viewport, o = e.onLiftImpact;
	return !r.at || n !== "DROP" ? {
		impact: pa({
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
		impact: J({}, r, { displaced: Ur }),
		didDropInsideDroppable: !0
	};
}), po = (function(e) {
	var t = e.getState, n = e.dispatch;
	return function(e) {
		return function(r) {
			if (r.type !== "DROP") e(r);
			else {
				var i = t(), a = r.payload.reason;
				if (i.phase === "COLLECTING") n(qa({ reason: a }));
				else if (i.phase !== "IDLE") {
					i.phase === "DROP_PENDING" && i.isWaiting && X(!1), i.phase !== "DRAGGING" && i.phase !== "DROP_PENDING" && X(!1);
					var o = i.critical, s = i.dimensions, c = s.draggables[i.critical.draggable.id], l = fo({
						reason: a,
						lastImpact: i.impact,
						afterCritical: i.afterCritical,
						onLiftImpact: i.onLiftImpact,
						home: i.dimensions.droppables[i.critical.droppable.id],
						viewport: i.viewport,
						draggables: i.dimensions.draggables
					}), u = l.impact, d = l.didDropInsideDroppable, f = d ? Lr(u) : null, p = d ? Rr(u) : null, m = {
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
					}, g = uo({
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
					pr(i.current.client.offset, g) && !h.combine ? n(Ga({ completed: _ })) : n(Wa({
						newHomeClientOffset: g,
						dropDuration: lo({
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
}), mo = (function() {
	return {
		x: window.pageXOffset,
		y: window.pageYOffset
	};
});
function ho(e) {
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
function go(e) {
	var t = e.onWindowScroll;
	function n() {
		t(mo());
	}
	var r = Bn(n), i = ho(r), a = Yn;
	function o() {
		return a !== Yn;
	}
	function s() {
		o() && X(!1), a = Zn(window, [i]);
	}
	function c() {
		!o() && X(!1), r.cancel(), a(), a = Yn;
	}
	return {
		start: s,
		stop: c,
		isActive: o
	};
}
var _o = function(e) {
	return e.type === "DROP_COMPLETE" || e.type === "DROP_ANIMATE" || e.type === "FLUSH";
}, vo = (function(e) {
	var t = go({ onWindowScroll: function(t) {
		e.dispatch(La({ newScroll: t }));
	} });
	return function(e) {
		return function(n) {
			!t.isActive() && n.type === "INITIAL_PUBLISH" && t.start(), t.isActive() && _o(n) && t.stop(), e(n);
		};
	};
}), yo = (function(e) {
	var t = !1, n = !1, r = setTimeout(function() {
		n = !0;
	}), i = function(i) {
		t || n || (t = !0, e(i), clearTimeout(r));
	};
	return i.wasCalled = function() {
		return t;
	}, i;
}), bo = (function() {
	var e = [], t = function(t) {
		var n = kr(e, function(e) {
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
}), xo = function(e, t) {
	return e == null && t == null ? !0 : e == null || t == null ? !1 : e.droppableId === t.droppableId && e.index === t.index;
}, So = function(e, t) {
	return e == null && t == null ? !0 : e == null || t == null ? !1 : e.draggableId === t.draggableId && e.droppableId === t.droppableId;
}, Co = function(e, t) {
	if (e === t) return !0;
	var n = e.draggable.id === t.draggable.id && e.draggable.droppableId === t.draggable.droppableId && e.draggable.type === t.draggable.type && e.draggable.index === t.draggable.index, r = e.droppable.id === t.droppable.id && e.droppable.type === t.droppable.type;
	return n && r;
}, wo = function(e, t) {
	t();
}, To = function(e, t) {
	return {
		draggableId: e.draggable.id,
		type: e.droppable.type,
		source: {
			droppableId: e.droppable.id,
			index: e.draggable.index
		},
		mode: t
	};
}, Eo = function(e, t, n, r) {
	if (!e) n(r(t));
	else {
		var i = yo(n);
		e(t, { announce: i }), i.wasCalled() || n(r(t));
	}
}, Do = (function(e, t) {
	var n = bo(), r = null, i = function(t, n) {
		r && X(!1), wo("onBeforeCapture", function() {
			var r = e().onBeforeCapture;
			r && r({
				draggableId: t,
				mode: n
			});
		});
	}, a = function(t, n) {
		r && X(!1), wo("onBeforeDragStart", function() {
			var r = e().onBeforeDragStart;
			r && r(To(t, n));
		});
	}, o = function(i, a) {
		r && X(!1);
		var o = To(i, a);
		r = {
			mode: a,
			lastCritical: i,
			lastLocation: o.source,
			lastCombine: null
		}, n.add(function() {
			wo("onDragStart", function() {
				return Eo(e().onDragStart, o, t, lr.onDragStart);
			});
		});
	}, s = function(i, a) {
		var o = Lr(a), s = Rr(a);
		!r && X(!1);
		var c = !Co(i, r.lastCritical);
		c && (r.lastCritical = i);
		var l = !xo(r.lastLocation, o);
		l && (r.lastLocation = o);
		var u = !So(r.lastCombine, s);
		if (u && (r.lastCombine = s), c || l || u) {
			var d = J({}, To(i, r.mode), {
				combine: s,
				destination: o
			});
			n.add(function() {
				wo("onDragUpdate", function() {
					return Eo(e().onDragUpdate, d, t, lr.onDragUpdate);
				});
			});
		}
	}, c = function() {
		!r && X(!1), n.flush();
	}, l = function(n) {
		!r && X(!1), r = null, wo("onDragEnd", function() {
			return Eo(e().onDragEnd, n, t, lr.onDragEnd);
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
			r && l(J({}, To(r.lastCritical, r.mode), {
				combine: null,
				destination: null,
				reason: "CANCEL"
			}));
		}
	};
}), Oo = (function(e, t) {
	var n = Do(e, t);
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
}), ko = (function(e) {
	return function(t) {
		return function(n) {
			if (n.type !== "DROP_ANIMATION_FINISHED") t(n);
			else {
				var r = e.getState();
				r.phase !== "DROP_ANIMATING" && X(!1), e.dispatch(Ga({ completed: r.completed }));
			}
		};
	};
}), Ao = (function(e) {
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
						e.getState().phase === "DROP_ANIMATING" && e.dispatch(Ja());
					}
				};
				n = requestAnimationFrame(function() {
					n = null, t = Zn(window, [o]);
				});
			}
		};
	};
}), jo = (function(e) {
	return function() {
		return function(t) {
			return function(n) {
				(n.type === "DROP_COMPLETE" || n.type === "FLUSH" || n.type === "DROP_ANIMATE") && e.stopPublishing(), t(n);
			};
		};
	};
}), Mo = (function(e) {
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
}), No = function(e) {
	return e.type === "DROP_COMPLETE" || e.type === "DROP_ANIMATE" || e.type === "FLUSH";
}, Po = (function(e) {
	return function(t) {
		return function(n) {
			return function(r) {
				if (No(r)) e.stop(), n(r);
				else if (r.type === "INITIAL_PUBLISH") {
					n(r);
					var i = t.getState();
					i.phase !== "DRAGGING" && X(!1), e.start(i);
				} else n(r), e.scroll(t.getState());
			};
		};
	};
}), Fo = (function(e) {
	return function(t) {
		return function(n) {
			if (t(n), n.type === "PUBLISH_WHILE_DRAGGING") {
				var r = e.getState();
				r.phase === "DROP_PENDING" && (r.isWaiting || e.dispatch(Ka({ reason: r.reason })));
			}
		};
	};
}), Io = gn, Lo = (function(e) {
	var t = e.dimensionMarshal, n = e.focusMarshal, r = e.styleMarshal, i = e.getResponders, a = e.announce, o = e.autoScroller;
	return pn(Da, Io(_n(Xa(r), jo(t), Ya(t), po, ko, Ao, Fo, Po(o), vo, Mo(n), Oo(i, a))));
}), Ro = function() {
	return {
		additions: {},
		removals: {},
		modified: {}
	};
};
function zo(e) {
	var t = e.registry, n = e.callbacks, r = Ro(), i = null, a = function() {
		i ||= (n.collectionStarting(), requestAnimationFrame(function() {
			i = null;
			var e = r, a = e.additions, o = e.removals, s = e.modified, c = Object.keys(a).map(function(e) {
				return t.draggable.getById(e).getDimension(ur);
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
			r = Ro(), n.publish(u);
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
			i && (cancelAnimationFrame(i), i = null, r = Ro());
		}
	};
}
var Bo = (function(e) {
	var t = e.scrollHeight, n = e.scrollWidth, r = e.height, i = e.width, a = fr({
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
}), Vo = (function() {
	var e = document.documentElement;
	return !e && X(!1), e;
}), Ho = (function() {
	var e = Vo();
	return Bo({
		scrollHeight: e.scrollHeight,
		scrollWidth: e.scrollWidth,
		width: e.clientWidth,
		height: e.clientHeight
	});
}), Uo = (function() {
	var e = mo(), t = Ho(), n = e.y, r = e.x, i = Vo(), a = i.clientWidth, o = i.clientHeight;
	return {
		frame: wn({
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
				value: ur,
				displacement: ur
			}
		}
	};
}), Wo = (function(e) {
	var t = e.critical, n = e.scrollOptions, r = e.registry, i = Uo(), a = i.scroll.current, o = t.droppable, s = r.droppable.getAllByType(o.type).map(function(e) {
		return e.callbacks.getDimensionAndWatchScroll(a, n);
	});
	return {
		dimensions: {
			draggables: Nr(r.draggable.getAllByType(t.draggable.type).map(function(e) {
				return e.getDimension(a);
			})),
			droppables: Mr(s)
		},
		critical: t,
		viewport: i
	};
});
function Go(e, t, n) {
	return n.descriptor.id !== t.id && n.descriptor.type === t.type && e.droppable.getById(n.descriptor.droppableId).descriptor.mode === "virtual";
}
var Ko = (function(e, t) {
	var n = null, r = zo({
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
		t.type === "ADDITION" && Go(e, i, t.value) && r.add(t.value), t.type === "REMOVAL" && Go(e, i, t.value) && r.remove(t.value);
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
			}, Wo({
				critical: a,
				registry: e,
				scrollOptions: t.scrollOptions
			});
		},
		stopPublishing: c
	};
}), qo = (function(e, t) {
	return e.phase === "IDLE" ? !0 : e.phase !== "DROP_ANIMATING" || e.completed.result.draggableId === t ? !1 : e.completed.result.reason === "DROP";
}), Jo = (function(e) {
	window.scrollBy(e.x, e.y);
}), Yo = zn(function(e) {
	return Pr(e).filter(function(e) {
		return !(!e.isEnabled || !e.frame);
	});
}), Xo = function(e, t) {
	return Ar(Yo(t), function(t) {
		return !t.frame && X(!1), Xi(t.frame.pageMarginBox)(e);
	});
}, Zo = (function(e) {
	var t = e.center, n = e.destination, r = e.droppables;
	if (n) {
		var i = r[n];
		return i.frame ? i : null;
	}
	return Xo(t, r);
}), Qo = {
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
}, $o = (function(e, t) {
	return {
		startScrollingFrom: e[t.size] * Qo.startFromPercentage,
		maxScrollValueAt: e[t.size] * Qo.maxScrollAtPercentage
	};
}), es = (function(e) {
	var t = e.startOfRange, n = e.endOfRange, r = e.current, i = n - t;
	return i === 0 ? 0 : (r - t) / i;
}), ts = 1, ns = (function(e, t) {
	if (e > t.startScrollingFrom) return 0;
	if (e <= t.maxScrollValueAt) return Qo.maxPixelScroll;
	if (e === t.startScrollingFrom) return ts;
	var n = 1 - es({
		startOfRange: t.maxScrollValueAt,
		endOfRange: t.startScrollingFrom,
		current: e
	}), r = Qo.maxPixelScroll * Qo.ease(n);
	return Math.ceil(r);
}), rs = Qo.durationDampening.accelerateAt, is = Qo.durationDampening.stopDampeningAt, as = (function(e, t) {
	var n = t, r = is, i = Date.now() - n;
	if (i >= is) return e;
	if (i < rs) return ts;
	var a = es({
		startOfRange: rs,
		endOfRange: r,
		current: i
	}), o = e * Qo.ease(a);
	return Math.ceil(o);
}), os = (function(e) {
	var t = e.distanceToEdge, n = e.thresholds, r = e.dragStartTime, i = e.shouldUseTimeDampening, a = ns(t, n);
	return a === 0 ? 0 : i ? Math.max(as(a, r), ts) : a;
}), ss = (function(e) {
	var t = e.container, n = e.distanceToEdges, r = e.dragStartTime, i = e.axis, a = e.shouldUseTimeDampening, o = $o(t, i);
	return n[i.end] < n[i.start] ? os({
		distanceToEdge: n[i.end],
		thresholds: o,
		dragStartTime: r,
		shouldUseTimeDampening: a
	}) : -1 * os({
		distanceToEdge: n[i.start],
		thresholds: o,
		dragStartTime: r,
		shouldUseTimeDampening: a
	});
}), cs = (function(e) {
	var t = e.container, n = e.subject, r = e.proposedScroll, i = n.height > t.height, a = n.width > t.width;
	return !a && !i ? r : a && i ? null : {
		x: a ? 0 : r.x,
		y: i ? 0 : r.y
	};
}), ls = vr(function(e) {
	return e === 0 ? 0 : e;
}), us = (function(e) {
	var t = e.dragStartTime, n = e.container, r = e.subject, i = e.center, a = e.shouldUseTimeDampening, o = {
		top: i.y - n.top,
		right: n.right - i.x,
		bottom: n.bottom - i.y,
		left: i.x - n.left
	}, s = ss({
		container: n,
		distanceToEdges: o,
		dragStartTime: t,
		axis: Jr,
		shouldUseTimeDampening: a
	}), c = ls({
		x: ss({
			container: n,
			distanceToEdges: o,
			dragStartTime: t,
			axis: Yr,
			shouldUseTimeDampening: a
		}),
		y: s
	});
	if (pr(c, ur)) return null;
	var l = cs({
		container: n,
		subject: r,
		proposedScroll: c
	});
	return l ? pr(l, ur) ? null : l : null;
}), ds = vr(function(e) {
	return e === 0 ? 0 : e > 0 ? 1 : -1;
}), fs = function() {
	var e = function(e, t) {
		return e < 0 ? e : e > t ? e - t : 0;
	};
	return function(t) {
		var n = t.current, r = t.max, i = dr(n, t.change), a = {
			x: e(i.x, r.x),
			y: e(i.y, r.y)
		};
		return pr(a, ur) ? null : a;
	};
}(), ps = function(e) {
	var t = e.max, n = e.current, r = e.change, i = {
		x: Math.max(n.x, t.x),
		y: Math.max(n.y, t.y)
	}, a = ds(r), o = fs({
		max: i,
		current: n,
		change: a
	});
	return !o || a.x !== 0 && o.x === 0 || a.y !== 0 && o.y === 0;
}, ms = function(e, t) {
	return ps({
		current: e.scroll.current,
		max: e.scroll.max,
		change: t
	});
}, hs = function(e, t) {
	if (!ms(e, t)) return null;
	var n = e.scroll.max;
	return fs({
		current: e.scroll.current,
		max: n,
		change: t
	});
}, gs = function(e, t) {
	var n = e.frame;
	return n ? ps({
		current: n.scroll.current,
		max: n.scroll.max,
		change: t
	}) : !1;
}, _s = function(e, t) {
	var n = e.frame;
	return !n || !gs(e, t) ? null : fs({
		current: n.scroll.current,
		max: n.scroll.max,
		change: t
	});
}, vs = (function(e) {
	var t = e.viewport, n = e.subject, r = e.center, i = e.dragStartTime, a = e.shouldUseTimeDampening, o = us({
		dragStartTime: i,
		container: t.frame,
		subject: n,
		center: r,
		shouldUseTimeDampening: a
	});
	return o && ms(t, o) ? o : null;
}), ys = (function(e) {
	var t = e.droppable, n = e.subject, r = e.center, i = e.dragStartTime, a = e.shouldUseTimeDampening, o = t.frame;
	if (!o) return null;
	var s = us({
		dragStartTime: i,
		container: o.pageMarginBox,
		subject: n,
		center: r,
		shouldUseTimeDampening: a
	});
	return s && gs(t, s) ? s : null;
}), bs = (function(e) {
	var t = e.state, n = e.dragStartTime, r = e.shouldUseTimeDampening, i = e.scrollWindow, a = e.scrollDroppable, o = t.current.page.borderBoxCenter, s = t.dimensions.draggables[t.critical.draggable.id].page.marginBox;
	if (t.isWindowScrollAllowed) {
		var c = vs({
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
	var l = Zo({
		center: o,
		destination: Ki(t.impact),
		droppables: t.dimensions.droppables
	});
	if (l) {
		var u = ys({
			dragStartTime: n,
			droppable: l,
			subject: s,
			center: o,
			shouldUseTimeDampening: r
		});
		u && a(l.descriptor.id, u);
	}
}), xs = (function(e) {
	var t = e.scrollWindow, n = e.scrollDroppable, r = Bn(t), i = Bn(n), a = null, o = function(e) {
		!a && X(!1);
		var t = a, n = t.shouldUseTimeDampening;
		bs({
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
			bs({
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
}), Ss = (function(e) {
	var t = e.move, n = e.scrollDroppable, r = e.scrollWindow, i = function(e, n) {
		t({ client: dr(e.current.client.selection, n) });
	}, a = function(e, t) {
		if (!gs(e, t)) return t;
		var r = _s(e, t);
		if (!r) return n(e.descriptor.id, t), null;
		var i = fr(t, r);
		return n(e.descriptor.id, i), fr(t, i);
	}, o = function(e, t, n) {
		if (!e || !ms(t, n)) return n;
		var i = hs(t, n);
		if (!i) return r(n), null;
		var a = fr(n, i);
		return r(a), fr(n, a);
	};
	return function(e) {
		var t = e.scrollJumpRequest;
		if (t) {
			var n = Ki(e.impact);
			!n && X(!1);
			var r = a(e.dimensions.droppables[n], t);
			if (r) {
				var s = e.viewport, c = o(e.isWindowScrollAllowed, s, r);
				c && i(e, c);
			}
		}
	};
}), Cs = (function(e) {
	var t = e.scrollDroppable, n = e.scrollWindow, r = e.move, i = xs({
		scrollWindow: n,
		scrollDroppable: t
	}), a = Ss({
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
}), ws = "data-rbd", Ts = function() {
	var e = ws + "-drag-handle";
	return {
		base: e,
		draggableId: e + "-draggable-id",
		contextId: e + "-context-id"
	};
}(), Es = function() {
	var e = ws + "-draggable";
	return {
		base: e,
		contextId: e + "-context-id",
		id: e + "-id"
	};
}(), Ds = function() {
	var e = ws + "-droppable";
	return {
		base: e,
		contextId: e + "-context-id",
		id: e + "-id"
	};
}(), Os = { contextId: ws + "-scroll-container-context-id" }, ks = function(e) {
	return function(t) {
		return "[" + t + "=\"" + e + "\"]";
	};
}, As = function(e, t) {
	return e.map(function(e) {
		var n = e.styles[t];
		return n ? e.selector + " { " + n + " }" : "";
	}).join(" ");
}, js = "pointer-events: none;", Ms = (function(e) {
	var t = ks(e), n = function() {
		var e = "\n      cursor: -webkit-grab;\n      cursor: grab;\n    ";
		return {
			selector: t(Ts.contextId),
			styles: {
				always: "\n          -webkit-touch-callout: none;\n          -webkit-tap-highlight-color: rgba(0,0,0,0);\n          touch-action: manipulation;\n        ",
				resting: e,
				dragging: js,
				dropAnimating: e
			}
		};
	}(), r = [
		function() {
			var e = "\n      transition: " + to.outOfTheWay + ";\n    ";
			return {
				selector: t(Es.contextId),
				styles: {
					dragging: e,
					dropAnimating: e,
					userCancel: e
				}
			};
		}(),
		n,
		{
			selector: t(Ds.contextId),
			styles: { always: "overflow-anchor: none;" }
		},
		{
			selector: "body",
			styles: { dragging: "\n        cursor: grabbing;\n        cursor: -webkit-grabbing;\n        user-select: none;\n        -webkit-user-select: none;\n        -moz-user-select: none;\n        -ms-user-select: none;\n        overflow-anchor: none;\n      " }
		}
	];
	return {
		always: As(r, "always"),
		resting: As(r, "resting"),
		dragging: As(r, "dragging"),
		dropAnimating: As(r, "dropAnimating"),
		userCancel: As(r, "userCancel")
	};
}), Ns = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? c : s, Ps = function() {
	var e = document.querySelector("head");
	return !e && X(!1), e;
}, Fs = function(e) {
	var t = document.createElement("style");
	return e && t.setAttribute("nonce", e), t.type = "text/css", t;
};
function Is(e, t) {
	var n = xn(function() {
		return Ms(e);
	}, [e]), r = d(null), i = d(null), a = Y(zn(function(e) {
		var t = i.current;
		!t && X(!1), t.textContent = e;
	}), []), o = Y(function(e) {
		var t = r.current;
		!t && X(!1), t.textContent = e;
	}, []);
	Ns(function() {
		(r.current || i.current) && X(!1);
		var s = Fs(t), c = Fs(t);
		return r.current = s, i.current = c, s.setAttribute(ws + "-always", e), c.setAttribute(ws + "-dynamic", e), Ps().appendChild(s), Ps().appendChild(c), o(n.always), a(n.resting), function() {
			var e = function(e) {
				var t = e.current;
				!t && X(!1), Ps().removeChild(t), e.current = null;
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
	return xn(function() {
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
var Ls = (function(e) {
	return e && e.ownerDocument ? e.ownerDocument.defaultView : window;
});
function Rs(e) {
	return e instanceof Ls(e).HTMLElement;
}
function zs(e, t) {
	var n = "[" + Ts.contextId + "=\"" + e + "\"]", r = jr(document.querySelectorAll(n));
	if (!r.length) return null;
	var i = Ar(r, function(e) {
		return e.getAttribute(Ts.draggableId) === t;
	});
	return !i || !Rs(i) ? null : i;
}
function Bs(e) {
	var t = d({}), n = d(null), r = d(null), i = d(!1), a = Y(function(e, n) {
		var r = {
			id: e,
			focus: n
		};
		return t.current[e] = r, function() {
			var n = t.current;
			n[e] !== r && delete n[e];
		};
	}, []), o = Y(function(t) {
		var n = zs(e, t);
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
		t && t.getAttribute(Ts.draggableId) === e && (n.current = e);
	}, []);
	return Ns(function() {
		return i.current = !0, function() {
			i.current = !1;
			var e = r.current;
			e && cancelAnimationFrame(e);
		};
	}, []), xn(function() {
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
function Vs() {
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
	function o(t) {
		return e.droppables[t] || null;
	}
	function s(e) {
		var t = o(e);
		return !t && X(!1), t;
	}
	function c() {
		e.draggables = {}, e.droppables = {}, t.length = 0;
	}
	return {
		draggable: {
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
				return Or(e.draggables).filter(function(e) {
					return e.descriptor.type === t;
				});
			}
		},
		droppable: {
			register: function(t) {
				e.droppables[t.descriptor.id] = t;
			},
			unregister: function(t) {
				var n = o(t.descriptor.id);
				n && t.uniqueId === n.uniqueId && delete e.droppables[t.descriptor.id];
			},
			getById: s,
			findById: o,
			exists: function(e) {
				return !!o(e);
			},
			getAllByType: function(t) {
				return Or(e.droppables).filter(function(e) {
					return e.descriptor.type === t;
				});
			}
		},
		subscribe: n,
		clean: c
	};
}
function Hs() {
	var e = xn(Vs, []);
	return s(function() {
		return function() {
			requestAnimationFrame(e.clean);
		};
	}, [e]), e;
}
var Us = p.createContext(null), Ws = (function() {
	var e = document.body;
	return !e && X(!1), e;
}), Gs = {
	position: "absolute",
	width: "1px",
	height: "1px",
	margin: "-1px",
	border: "0",
	padding: "0",
	overflow: "hidden",
	clip: "rect(0 0 0 0)",
	"clip-path": "inset(100%)"
}, Ks = function(e) {
	return "rbd-announcement-" + e;
};
function qs(e) {
	var t = xn(function() {
		return Ks(e);
	}, [e]), n = d(null);
	return s(function() {
		var e = document.createElement("div");
		return n.current = e, e.id = t, e.setAttribute("aria-live", "assertive"), e.setAttribute("aria-atomic", "true"), J(e.style, Gs), Ws().appendChild(e), function() {
			setTimeout(function() {
				var t = Ws();
				t.contains(e) && t.removeChild(e), e === n.current && (n.current = null);
			});
		};
	}, [t]), Y(function(e) {
		var t = n.current;
		t && (t.textContent = e);
	}, []);
}
var Js = 0, Ys = { separator: "::" };
function Xs(e, t) {
	return t === void 0 && (t = Ys), xn(function() {
		return "" + e + t.separator + Js++;
	}, [t.separator, e]);
}
function Zs(e) {
	var t = e.contextId, n = e.uniqueId;
	return "rbd-hidden-text-" + t + "-" + n;
}
function Qs(e) {
	var t = e.contextId, n = e.text, r = Xs("hidden-text", { separator: "-" }), i = xn(function() {
		return Zs({
			contextId: t,
			uniqueId: r
		});
	}, [r, t]);
	return s(function() {
		var e = document.createElement("div");
		return e.id = i, e.textContent = n, e.style.display = "none", Ws().appendChild(e), function() {
			var t = Ws();
			t.contains(e) && t.removeChild(e);
		};
	}, [i, n]), i;
}
var $s = p.createContext(null);
function ec(e) {
	var t = d(e);
	return s(function() {
		t.current = e;
	}), t;
}
function tc() {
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
var nc = 9, rc = 13, ic = 27, ac = 32, oc = 33, sc = 34, cc = 35, lc = 36, uc = 37, dc = 38, fc = 39, pc = 40, mc = {}, hc = (mc[rc] = !0, mc[nc] = !0, mc), gc = (function(e) {
	hc[e.keyCode] && e.preventDefault();
}), _c = function() {
	var e = "visibilitychange";
	return typeof document > "u" ? e : Ar([
		e,
		"ms" + e,
		"webkit" + e,
		"moz" + e,
		"o" + e
	], function(e) {
		return "on" + e in document;
	}) || e;
}(), vc = 0, yc = 5;
function bc(e, t) {
	return Math.abs(t.x - e.x) >= yc || Math.abs(t.y - e.y) >= yc;
}
var xc = { type: "IDLE" };
function Sc(e) {
	var t = e.cancel, n = e.completed, r = e.getPhase, i = e.setPhase;
	return [
		{
			eventName: "mousemove",
			fn: function(e) {
				var t = e.button, n = e.clientX, a = e.clientY;
				if (t === vc) {
					var o = {
						x: n,
						y: a
					}, s = r();
					s.type === "DRAGGING" ? (e.preventDefault(), s.actions.move(o)) : (s.type !== "PENDING" && X(!1), bc(s.point, o) && (e.preventDefault(), i({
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
				r().type === "PENDING" ? t() : e.keyCode === ic ? (e.preventDefault(), t()) : gc(e);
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
			eventName: _c,
			fn: t
		}
	];
}
function Cc(e) {
	var t = d(xc), n = d(Yn), r = xn(function() {
		return {
			eventName: "mousedown",
			fn: function(t) {
				if (!t.defaultPrevented && t.button === vc && !(t.ctrlKey || t.metaKey || t.shiftKey || t.altKey)) {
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
	}, [e]), i = xn(function() {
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
		n.current = Zn(window, [i, r], {
			passive: !1,
			capture: !0
		});
	}, [i, r]), o = Y(function() {
		t.current.type !== "IDLE" && (t.current = xc, n.current(), a());
	}, [a]), s = Y(function() {
		var e = t.current;
		o(), e.type === "DRAGGING" && e.actions.cancel({ shouldBlockNextClick: !0 }), e.type === "PENDING" && e.actions.abort();
	}, [o]), c = Y(function() {
		var e = {
			capture: !0,
			passive: !1
		}, r = Sc({
			cancel: s,
			completed: o,
			getPhase: function() {
				return t.current;
			},
			setPhase: function(e) {
				t.current = e;
			}
		});
		n.current = Zn(window, r, e);
	}, [s, o]), l = Y(function(e, n) {
		t.current.type !== "IDLE" && X(!1), t.current = {
			type: "PENDING",
			point: n,
			actions: e
		}, c();
	}, [c]);
	Ns(function() {
		return a(), function() {
			n.current();
		};
	}, [a]);
}
var wc;
function Tc() {}
var Ec = (wc = {}, wc[sc] = !0, wc[oc] = !0, wc[lc] = !0, wc[cc] = !0, wc);
function Dc(e, t) {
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
				t.keyCode === ic ? (t.preventDefault(), n()) : t.keyCode === ac ? (t.preventDefault(), r()) : t.keyCode === pc ? (t.preventDefault(), e.moveDown()) : t.keyCode === dc ? (t.preventDefault(), e.moveUp()) : t.keyCode === fc ? (t.preventDefault(), e.moveRight()) : t.keyCode === uc ? (t.preventDefault(), e.moveLeft()) : Ec[t.keyCode] ? t.preventDefault() : gc(t);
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
			eventName: _c,
			fn: n
		}
	];
}
function Oc(e) {
	var t = d(Tc), n = xn(function() {
		return {
			eventName: "keydown",
			fn: function(n) {
				if (n.defaultPrevented || n.keyCode !== ac) return;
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
				t.current = Zn(window, Dc(s, c), {
					capture: !0,
					passive: !1
				});
			}
		};
	}, [e]), r = Y(function() {
		t.current = Zn(window, [n], {
			passive: !1,
			capture: !0
		});
	}, [n]);
	Ns(function() {
		return r(), function() {
			t.current();
		};
	}, [r]);
}
var kc = { type: "IDLE" }, Ac = 120, jc = .15;
function Mc(e) {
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
				n().type === "DRAGGING" && e.keyCode === ic && e.preventDefault(), t();
			}
		},
		{
			eventName: _c,
			fn: t
		}
	];
}
function Nc(e) {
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
				if (i && i.force >= jc) {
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
			eventName: _c,
			fn: t
		}
	];
}
function Pc(e) {
	var t = d(kc), n = d(Yn), r = Y(function() {
		return t.current;
	}, []), i = Y(function(e) {
		t.current = e;
	}, []), a = xn(function() {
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
		n.current = Zn(window, [a], {
			capture: !0,
			passive: !1
		});
	}, [a]), s = Y(function() {
		var e = t.current;
		e.type !== "IDLE" && (e.type === "PENDING" && clearTimeout(e.longPressTimerId), i(kc), n.current(), o());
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
		}, i = Zn(window, Nc(t), e), a = Zn(window, Mc(t), e);
		n.current = function() {
			i(), a();
		};
	}, [
		c,
		r,
		s
	]), u = Y(function() {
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
			longPressTimerId: setTimeout(u, Ac)
		}), l();
	}, [
		l,
		r,
		i,
		u
	]);
	Ns(function() {
		return o(), function() {
			n.current();
			var e = r();
			e.type === "PENDING" && (clearTimeout(e.longPressTimerId), i(kc));
		};
	}, [
		r,
		o,
		i
	]), Ns(function() {
		return Zn(window, [{
			eventName: "touchmove",
			fn: function() {},
			options: {
				capture: !1,
				passive: !1
			}
		}]);
	}, []);
}
var Fc = {
	input: !0,
	button: !0,
	textarea: !0,
	select: !0,
	option: !0,
	optgroup: !0,
	video: !0,
	audio: !0
};
function Ic(e, t) {
	if (t == null) return !1;
	if (Fc[t.tagName.toLowerCase()]) return !0;
	var n = t.getAttribute("contenteditable");
	return n === "true" || n === "" || t !== e && Ic(e, t.parentElement);
}
function Lc(e, t) {
	var n = t.target;
	return Rs(n) ? Ic(e, n) : !1;
}
var Rc = (function(e) {
	return wn(e.getBoundingClientRect()).center;
});
function zc(e) {
	return e instanceof Ls(e).Element;
}
var Bc = function() {
	var e = "matches";
	return typeof document > "u" ? e : Ar([
		e,
		"msMatchesSelector",
		"webkitMatchesSelector"
	], function(e) {
		return e in Element.prototype;
	}) || e;
}();
function Vc(e, t) {
	return e == null ? null : e[Bc](t) ? e : Vc(e.parentElement, t);
}
function Hc(e, t) {
	return e.closest ? e.closest(t) : Vc(e, t);
}
function Uc(e) {
	return "[" + Ts.contextId + "=\"" + e + "\"]";
}
function Wc(e, t) {
	var n = t.target;
	if (!zc(n)) return null;
	var r = Hc(n, Uc(e));
	return !r || !Rs(r) ? null : r;
}
function Gc(e, t) {
	var n = Wc(e, t);
	return n ? n.getAttribute(Ts.draggableId) : null;
}
function Kc(e, t) {
	var n = "[" + Es.contextId + "=\"" + e + "\"]", r = Ar(jr(document.querySelectorAll(n)), function(e) {
		return e.getAttribute(Es.id) === t;
	});
	return !r || !Rs(r) ? null : r;
}
function qc(e) {
	e.preventDefault();
}
function Jc(e) {
	var t = e.expected, n = e.phase, r = e.isLockActive;
	return e.shouldWarn, !(!r() || t !== n);
}
function Yc(e) {
	var t = e.lockAPI, n = e.store, r = e.registry, i = e.draggableId;
	if (t.isClaimed()) return !1;
	var a = r.draggable.findById(i);
	return !(!a || !a.options.isEnabled || !qo(n.getState(), i));
}
function Xc(e) {
	var t = e.lockAPI, n = e.contextId, r = e.store, i = e.registry, a = e.draggableId, o = e.forceSensorStop, s = e.sourceEvent;
	if (!Yc({
		lockAPI: t,
		store: r,
		registry: i,
		draggableId: a
	})) return null;
	var c = i.draggable.getById(a), l = Kc(n, c.descriptor.id);
	if (!l || s && !c.options.canDragInteractiveElements && Lc(l, s)) return null;
	var u = t.claim(o || Yn), d = "PRE_DRAG";
	function f() {
		return c.options.shouldRespectForcePress;
	}
	function p() {
		return t.isActive(u);
	}
	function m(e, t) {
		Jc({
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
		d !== "PRE_DRAG" && (n(), d !== "PRE_DRAG" && X(!1)), r.dispatch(ka(e.liftActionArgs)), d = "DRAGGING";
		function i(t, i) {
			if (i === void 0 && (i = { shouldBlockNextClick: !1 }), e.cleanup(), i.shouldBlockNextClick) {
				var a = Zn(window, [{
					eventName: "click",
					fn: qc,
					options: {
						once: !0,
						passive: !1,
						capture: !0
					}
				}]);
				setTimeout(a);
			}
			n(), r.dispatch(Ka({ reason: t }));
		}
		return J({
			isActive: function() {
				return Jc({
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
		var t = Bn(function(e) {
			h(function() {
				return Ia({ client: e });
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
				clientSelection: Rc(l),
				movementMode: "SNAP"
			},
			cleanup: Yn,
			actions: {
				moveUp: function() {
					return h(za);
				},
				moveRight: function() {
					return h(Va);
				},
				moveDown: function() {
					return h(Ba);
				},
				moveLeft: function() {
					return h(Ha);
				}
			}
		});
	}
	function y() {
		Jc({
			expected: "PRE_DRAG",
			phase: d,
			isLockActive: p,
			shouldWarn: !0
		}) && t.release();
	}
	return {
		isActive: function() {
			return Jc({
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
var Zc = [
	Cc,
	Oc,
	Pc
];
function Qc(e) {
	var t = e.contextId, n = e.store, r = e.registry, i = e.customSensors, a = e.enableDefaultSensors, o = [].concat(a ? Zc : [], i || []), s = f(function() {
		return tc();
	})[0], c = Y(function(e, t) {
		e.isDragging && !t.isDragging && s.tryAbandon();
	}, [s]);
	Ns(function() {
		var e = n.getState();
		return n.subscribe(function() {
			var t = n.getState();
			c(e, t), e = t;
		});
	}, [
		s,
		n,
		c
	]), Ns(function() {
		return s.tryAbandon;
	}, [s.tryAbandon]);
	for (var l = Y(function(e) {
		return Yc({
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
		return Xc({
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
	]), d = Y(function(e) {
		return Gc(t, e);
	}, [t]), p = Y(function(e) {
		var t = r.draggable.findById(e);
		return t ? t.options : null;
	}, [r.draggable]), m = Y(function() {
		s.isClaimed() && (s.tryAbandon(), n.getState().phase !== "IDLE" && n.dispatch(Ua()));
	}, [s, n]), h = Y(s.isClaimed, [s]), g = xn(function() {
		return {
			canGetLock: l,
			tryGetLock: u,
			findClosestDraggableId: d,
			findOptionsForDraggable: p,
			tryReleaseLock: m,
			isLockClaimed: h
		};
	}, [
		l,
		u,
		d,
		p,
		m,
		h
	]), _ = 0; _ < o.length; _++) o[_](g);
}
var $c = function(e) {
	return {
		onBeforeCapture: e.onBeforeCapture,
		onBeforeDragStart: e.onBeforeDragStart,
		onDragStart: e.onDragStart,
		onDragEnd: e.onDragEnd,
		onDragUpdate: e.onDragUpdate
	};
};
function el(e) {
	return !e.current && X(!1), e.current;
}
function tl(e) {
	var t = e.contextId, n = e.setCallbacks, r = e.sensors, i = e.nonce, a = e.dragHandleUsageInstructions, o = d(null), c = ec(e), l = Y(function() {
		return $c(c.current);
	}, [c]), u = qs(t), f = Qs({
		contextId: t,
		text: a
	}), m = Is(t, i), h = Y(function(e) {
		el(o).dispatch(e);
	}, []), g = xn(function() {
		return hn({
			publishWhileDragging: ja,
			updateDroppableScroll: Na,
			updateDroppableIsEnabled: Pa,
			updateDroppableIsCombineEnabled: Fa,
			collectionStarting: Ma
		}, h);
	}, [h]), _ = Hs(), v = xn(function() {
		return Ko(_, g);
	}, [_, g]), y = xn(function() {
		return Cs(J({
			scrollWindow: Jo,
			scrollDroppable: v.scrollDroppable
		}, hn({ move: Ia }, h)));
	}, [v.scrollDroppable, h]), b = Bs(t), x = xn(function() {
		return Lo({
			announce: u,
			autoScroller: y,
			dimensionMarshal: v,
			focusMarshal: b,
			getResponders: l,
			styleMarshal: m
		});
	}, [
		u,
		y,
		v,
		b,
		l,
		m
	]);
	o.current = x;
	var S = Y(function() {
		var e = el(o);
		e.getState().phase !== "IDLE" && e.dispatch(Ua());
	}, []), C = Y(function() {
		var e = el(o).getState();
		return e.isDragging || e.phase === "DROP_ANIMATING";
	}, []);
	n(xn(function() {
		return {
			isDragging: C,
			tryAbort: S
		};
	}, [C, S]));
	var w = Y(function(e) {
		return qo(el(o).getState(), e);
	}, []), T = Y(function() {
		return Yi(el(o).getState());
	}, []), E = xn(function() {
		return {
			marshal: v,
			focus: b,
			contextId: t,
			canLift: w,
			isMovementAllowed: T,
			dragHandleUsageInstructionsId: f,
			registry: _
		};
	}, [
		t,
		v,
		f,
		b,
		w,
		T,
		_
	]);
	return Qc({
		contextId: t,
		store: x,
		registry: _,
		customSensors: r,
		enableDefaultSensors: e.enableDefaultSensors !== !1
	}), s(function() {
		return S;
	}, [S]), p.createElement($s.Provider, { value: E }, p.createElement(je, {
		context: Us,
		store: x
	}, e.children));
}
var nl = 0;
function rl() {
	return xn(function() {
		return "" + nl++;
	}, []);
}
function il(e) {
	var t = rl(), n = e.dragHandleUsageInstructions || lr.dragHandleUsageInstructions;
	return p.createElement(tr, null, function(r) {
		return p.createElement(tl, {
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
var al = function(e) {
	return function(t) {
		return e === t;
	};
}, ol = al("scroll"), sl = al("auto"), cl = function(e, t) {
	return t(e.overflowX) || t(e.overflowY);
}, ll = function(e) {
	var t = window.getComputedStyle(e), n = {
		overflowX: t.overflowX,
		overflowY: t.overflowY
	};
	return cl(n, ol) || cl(n, sl);
}, ul = function() {
	return !1;
}, dl = function e(t) {
	return t == null ? null : t === document.body ? ul() ? t : null : t === document.documentElement ? null : ll(t) ? t : e(t.parentElement);
}, fl = (function(e) {
	return {
		x: e.scrollLeft,
		y: e.scrollTop
	};
}), pl = function e(t) {
	return t ? window.getComputedStyle(t).position === "fixed" || e(t.parentElement) : !1;
}, ml = (function(e) {
	return {
		closestScrollable: dl(e),
		isFixedOnPage: pl(e)
	};
}), hl = (function(e) {
	var t = e.descriptor, n = e.isEnabled, r = e.isCombineEnabled, i = e.isFixedOnPage, a = e.direction, o = e.client, s = e.page, c = e.closest, l = function() {
		if (!c) return null;
		var e = c.scrollSize, t = c.client, n = Bo({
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
					value: ur,
					displacement: ur
				}
			}
		};
	}(), u = a === "vertical" ? Jr : Yr;
	return {
		descriptor: t,
		isCombineEnabled: r,
		isFixedOnPage: i,
		axis: u,
		isEnabled: n,
		client: o,
		page: s,
		frame: l,
		subject: Er({
			page: s,
			withPlaceholder: null,
			axis: u,
			frame: l
		})
	};
}), gl = function(e, t) {
	var n = Fn(e);
	if (!t || e !== t) return n;
	var r = n.paddingBox.top - t.scrollTop, i = n.paddingBox.left - t.scrollLeft, a = r + t.scrollHeight;
	return kn({
		borderBox: Tn({
			top: r,
			right: i + t.scrollWidth,
			bottom: a,
			left: i
		}, n.border),
		margin: n.margin,
		border: n.border,
		padding: n.padding
	});
}, _l = (function(e) {
	var t = e.ref, n = e.descriptor, r = e.env, i = e.windowScroll, a = e.direction, o = e.isDropDisabled, s = e.isCombineEnabled, c = e.shouldClipSubject, l = r.closestScrollable, u = gl(t, l), d = Nn(u, i), f = function() {
		if (!l) return null;
		var e = Fn(l), t = {
			scrollHeight: l.scrollHeight,
			scrollWidth: l.scrollWidth
		};
		return {
			client: e,
			page: Nn(e, i),
			scroll: fl(l),
			scrollSize: t,
			shouldClipSubject: c
		};
	}();
	return hl({
		descriptor: n,
		isEnabled: !o,
		isCombineEnabled: s,
		isFixedOnPage: r.isFixedOnPage,
		direction: a,
		client: u,
		page: d,
		closest: f
	});
}), vl = { passive: !1 }, yl = { passive: !0 }, bl = (function(e) {
	return e.shouldPublishImmediately ? vl : yl;
});
function xl(e) {
	var t = o(e);
	return !t && X(!1), t;
}
var Sl = function(e) {
	return e && e.env.closestScrollable || null;
};
function Cl(e) {
	var t = d(null), n = xl($s), r = Xs("droppable"), i = n.registry, a = n.marshal, o = ec(e), s = xn(function() {
		return {
			id: e.droppableId,
			type: e.type,
			mode: e.mode
		};
	}, [
		e.droppableId,
		e.mode,
		e.type
	]), c = d(s), l = xn(function() {
		return zn(function(e, n) {
			!t.current && X(!1);
			var r = {
				x: e,
				y: n
			};
			a.updateDroppableScroll(s.id, r);
		});
	}, [s.id, a]), u = Y(function() {
		var e = t.current;
		return !e || !e.env.closestScrollable ? ur : fl(e.env.closestScrollable);
	}, []), f = Y(function() {
		var e = u();
		l(e.x, e.y);
	}, [u, l]), p = xn(function() {
		return Bn(f);
	}, [f]), m = Y(function() {
		var e = t.current, n = Sl(e);
		!(e && n) && X(!1), e.scrollOptions.shouldPublishImmediately ? f() : p();
	}, [p, f]), h = Y(function(e, r) {
		t.current && X(!1);
		var i = o.current, a = i.getDroppableRef();
		!a && X(!1);
		var c = ml(a), l = {
			ref: a,
			descriptor: s,
			env: c,
			scrollOptions: r
		};
		t.current = l;
		var u = _l({
			ref: a,
			descriptor: s,
			env: c,
			windowScroll: e,
			direction: i.direction,
			isDropDisabled: i.isDropDisabled,
			isCombineEnabled: i.isCombineEnabled,
			shouldClipSubject: !i.ignoreContainerClipping
		}), d = c.closestScrollable;
		return d && (d.setAttribute(Os.contextId, n.contextId), d.addEventListener("scroll", m, bl(l.scrollOptions))), u;
	}, [
		n.contextId,
		s,
		m,
		o
	]), g = Y(function() {
		var e = t.current, n = Sl(e);
		return !(e && n) && X(!1), fl(n);
	}, []), _ = Y(function() {
		var e = t.current;
		!e && X(!1);
		var n = Sl(e);
		t.current = null, n && (p.cancel(), n.removeAttribute(Os.contextId), n.removeEventListener("scroll", m, bl(e.scrollOptions)));
	}, [m, p]), v = Y(function(e) {
		var n = t.current;
		!n && X(!1);
		var r = Sl(n);
		!r && X(!1), r.scrollTop += e.y, r.scrollLeft += e.x;
	}, []), y = xn(function() {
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
	]), b = xn(function() {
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
	Ns(function() {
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
	]), Ns(function() {
		t.current && a.updateDroppableIsEnabled(c.current.id, !e.isDropDisabled);
	}, [e.isDropDisabled, a]), Ns(function() {
		t.current && a.updateDroppableIsCombineEnabled(c.current.id, e.isCombineEnabled);
	}, [e.isCombineEnabled, a]);
}
function wl() {}
var Tl = {
	width: 0,
	height: 0,
	margin: Sr
}, El = function(e) {
	var t = e.isAnimatingOpenOnMount, n = e.placeholder, r = e.animate;
	return t || r === "close" ? Tl : {
		height: n.client.borderBox.height,
		width: n.client.borderBox.width,
		margin: n.client.margin
	};
}, Dl = function(e) {
	var t = e.isAnimatingOpenOnMount, n = e.placeholder, r = e.animate, i = El({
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
		transition: r === "none" ? null : to.placeholder
	};
};
function Ol(e) {
	var t = d(null), n = Y(function() {
		t.current &&= (clearTimeout(t.current), null);
	}, []), r = e.animate, i = e.onTransitionEnd, a = e.onClose, o = e.contextId, c = f(e.animate === "open"), l = c[0], u = c[1];
	s(function() {
		return l ? r === "open" ? t.current ? wl : (t.current = setTimeout(function() {
			t.current = null, u(!1);
		}), n) : (n(), u(!1), wl) : wl;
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
	]), h = Dl({
		isAnimatingOpenOnMount: l,
		animate: e.animate,
		placeholder: e.placeholder
	});
	return p.createElement(e.placeholder.tagName, {
		style: h,
		"data-rbd-placeholder-context-id": o,
		onTransitionEnd: m,
		ref: e.innerRef
	});
}
var kl = p.memo(Ol), Al = p.createContext(null), jl = function(e) {
	en(t, e);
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
}(p.PureComponent), Ml = {
	dragging: 5e3,
	dropAnimating: 4500
}, Nl = function(e, t) {
	return t ? to.drop(t.duration) : e ? to.snap : to.fluid;
}, Pl = function(e, t) {
	return e ? t ? Qa.opacity.drop : Qa.opacity.combining : null;
}, Fl = function(e) {
	return e.forceShouldAnimate == null ? e.mode === "SNAP" : e.forceShouldAnimate;
};
function Il(e) {
	var t = e.dimension.client, n = e.offset, r = e.combineWith, i = e.dropping, a = !!r, o = Fl(e), s = !!i, c = s ? ro.drop(n, a) : ro.moveTo(n);
	return {
		position: "fixed",
		top: t.marginBox.top,
		left: t.marginBox.left,
		boxSizing: "border-box",
		width: t.borderBox.width,
		height: t.borderBox.height,
		transition: Nl(o, i),
		transform: c,
		opacity: Pl(a, s),
		zIndex: s ? Ml.dropAnimating : Ml.dragging,
		pointerEvents: "none"
	};
}
function Ll(e) {
	return {
		transform: ro.moveTo(e.offset),
		transition: e.shouldAnimateDisplacement ? null : "none"
	};
}
function Rl(e) {
	return e.type === "DRAGGING" ? Il(e) : Ll(e);
}
function zl(e, t, n) {
	n === void 0 && (n = ur);
	var r = window.getComputedStyle(t), i = Pn(t.getBoundingClientRect(), r), a = Nn(i, n);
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
function Bl(e) {
	var t = Xs("draggable"), n = e.descriptor, r = e.registry, i = e.getDraggableRef, a = e.canDragInteractiveElements, o = e.shouldRespectForcePress, s = e.isEnabled, c = xn(function() {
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
		return !t && X(!1), zl(n, t, e);
	}, [n, i]), u = xn(function() {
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
	]), f = d(u), p = d(!0);
	Ns(function() {
		return r.draggable.register(f.current), function() {
			return r.draggable.unregister(f.current);
		};
	}, [r.draggable]), Ns(function() {
		if (p.current) p.current = !1;
		else {
			var e = f.current;
			f.current = u, r.draggable.update(u, e);
		}
	}, [u, r.draggable]);
}
function Vl(e) {
	e.preventDefault();
}
function Hl(e) {
	var t = d(null), n = Y(function(e) {
		t.current = e;
	}, []), r = Y(function() {
		return t.current;
	}, []), i = xl($s), a = i.contextId, o = i.dragHandleUsageInstructionsId, s = i.registry, c = xl(Al), l = c.type, u = c.droppableId, f = xn(function() {
		return {
			id: e.draggableId,
			index: e.index,
			type: l,
			droppableId: u
		};
	}, [
		e.draggableId,
		e.index,
		l,
		u
	]), p = e.children, m = e.draggableId, h = e.isEnabled, g = e.shouldRespectForcePress, _ = e.canDragInteractiveElements, v = e.isClone, y = e.mapped, b = e.dropAnimationFinished;
	v || Bl(xn(function() {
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
	var x = xn(function() {
		return h ? {
			tabIndex: 0,
			role: "button",
			"aria-describedby": o,
			"data-rbd-drag-handle-draggable-id": m,
			"data-rbd-drag-handle-context-id": a,
			draggable: !1,
			onDragStart: Vl
		} : null;
	}, [
		a,
		o,
		m,
		h
	]), S = Y(function(e) {
		y.type === "DRAGGING" && y.dropping && e.propertyName === "transform" && b();
	}, [b, y]), C = xn(function() {
		return {
			innerRef: n,
			draggableProps: {
				"data-rbd-draggable-context-id": a,
				"data-rbd-draggable-id": m,
				style: Rl(y),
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
	]), w = xn(function() {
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
var Ul = (function(e, t) {
	return e === t;
}), Wl = (function(e) {
	var t = e.combine, n = e.destination;
	return n ? n.droppableId : t ? t.droppableId : null;
}), Gl = function(e) {
	return e.combine ? e.combine.draggableId : null;
}, Kl = function(e) {
	return e.at && e.at.type === "COMBINE" ? e.at.combine.draggableId : null;
};
function ql() {
	var e = zn(function(e, t) {
		return {
			x: e,
			y: t
		};
	}), t = zn(function(e, t, n, r, i) {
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
	}), n = zn(function(e, n, r, i, a, o, s) {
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
			var a = r.current.client.offset, o = r.dimensions.draggables[i.draggableId], s = Ki(r.impact), c = Kl(r.impact), l = r.forceShouldAnimate;
			return n(e(a.x, a.y), r.movementMode, o, i.isClone, s, c, l);
		}
		if (r.phase === "DROP_ANIMATING") {
			var u = r.completed;
			if (u.result.draggableId !== i.draggableId) return null;
			var d = i.isClone, f = r.dimensions.draggables[i.draggableId], p = u.result, m = p.mode, h = Wl(p), g = Gl(p), _ = {
				duration: r.dropDuration,
				curve: Za.drop,
				moveTo: r.newHomeClientOffset,
				opacity: g ? Qa.opacity.drop : null,
				scale: g ? Qa.scale.drop : null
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
function Jl(e) {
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
var Yl = { mapped: {
	type: "SECONDARY",
	offset: ur,
	combineTargetFor: null,
	shouldAnimateDisplacement: !0,
	snapshot: Jl(null)
} };
function Xl() {
	var e = zn(function(e, t) {
		return {
			x: e,
			y: t
		};
	}), t = zn(Jl), n = zn(function(e, n, r) {
		return n === void 0 && (n = null), { mapped: {
			type: "SECONDARY",
			offset: e,
			combineTargetFor: n,
			shouldAnimateDisplacement: r,
			snapshot: t(n)
		} };
	}), r = function(e) {
		return e ? n(ur, e, !0) : null;
	}, i = function(t, i, a, o) {
		var s = a.displaced.visible[t], c = !!(o.inVirtualList && o.effected[t]), l = Rr(a), u = l && l.draggableId === t ? i : null;
		if (!s) {
			if (!c) return r(u);
			if (a.displaced.invisible[t]) return null;
			var d = mr(o.displacedBy.point);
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
var Zl = Me(function() {
	var e = ql(), t = Xl();
	return function(n, r) {
		return e(n, r) || t(n, r) || Yl;
	};
}, { dropAnimationFinished: Ja }, null, {
	context: Us,
	pure: !0,
	areStatePropsEqual: Ul
})(Hl);
function Ql(e) {
	return xl(Al).isUsingCloneFor === e.draggableId && !e.isClone ? null : p.createElement(Zl, e);
}
function $l(e) {
	var t = typeof e.isDragDisabled != "boolean" || !e.isDragDisabled, n = !!e.disableInteractiveElementBlocking, r = !!e.shouldRespectForcePress;
	return p.createElement(Ql, J({}, e, {
		isClone: !1,
		isEnabled: t,
		canDragInteractiveElements: n,
		shouldRespectForcePress: r
	}));
}
function eu(e) {
	var t = o($s);
	!t && X(!1);
	var n = t.contextId, r = t.isMovementAllowed, i = d(null), a = d(null), s = e.children, c = e.droppableId, l = e.type, u = e.mode, f = e.direction, m = e.ignoreContainerClipping, h = e.isDropDisabled, g = e.isCombineEnabled, _ = e.snapshot, v = e.useClone, y = e.updateViewportMaxScroll, b = e.getContainerForClone, x = Y(function() {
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
		r() && y({ maxScroll: Ho() });
	}, [r, y]);
	Cl({
		droppableId: c,
		type: l,
		mode: u,
		direction: f,
		isDropDisabled: h,
		isCombineEnabled: g,
		ignoreContainerClipping: m,
		getDroppableRef: x
	});
	var T = p.createElement(jl, {
		on: e.placeholder,
		shouldAnimate: e.shouldAnimatePlaceholder
	}, function(e) {
		var t = e.onClose, r = e.data, i = e.animate;
		return p.createElement(kl, {
			placeholder: r,
			onClose: t,
			innerRef: C,
			animate: i,
			contextId: n,
			onTransitionEnd: w
		});
	}), E = xn(function() {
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
	]), D = v ? v.dragging.draggableId : null, O = xn(function() {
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
		var e = v.dragging, t = v.render, n = p.createElement(Ql, {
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
	return p.createElement(Al.Provider, { value: O }, s(E, _), k());
}
var tu = function(e, t) {
	return e === t.droppable.type;
}, nu = function(e, t) {
	return t.draggables[e.draggable.id];
}, ru = function() {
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
	}, t = J({}, e, { shouldAnimatePlaceholder: !1 }), n = zn(function(e) {
		return {
			draggableId: e.id,
			type: e.type,
			source: {
				index: e.index,
				droppableId: e.droppableId
			}
		};
	}), r = zn(function(r, i, a, o, s, c) {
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
			if (!tu(o, l)) return t;
			var u = nu(l, n.dimensions), d = Ki(n.impact) === a;
			return r(a, s, d, d, u, c);
		}
		if (n.phase === "DROP_ANIMATING") {
			var f = n.completed;
			if (!tu(o, f.critical)) return t;
			var p = nu(f.critical, n.dimensions);
			return r(a, s, Wl(f.result) === a, Ki(f.impact) === a, p, c);
		}
		if (n.phase === "IDLE" && n.completed && !n.shouldFlush) {
			var m = n.completed;
			if (!tu(o, m.critical)) return t;
			var h = Ki(m.impact) === a, g = !!(m.impact.at && m.impact.at.type === "COMBINE"), _ = m.critical.droppable.id === a;
			return h ? g ? e : t : _ ? e : t;
		}
		return t;
	};
}, iu = { updateViewportMaxScroll: Ra };
function au() {
	return !document.body && X(!1), document.body;
}
var ou = {
	mode: "standard",
	type: "DEFAULT",
	direction: "vertical",
	isDropDisabled: !1,
	isCombineEnabled: !1,
	ignoreContainerClipping: !1,
	renderClone: null,
	getContainerForClone: au
}, su = Me(ru, iu, null, {
	context: Us,
	pure: !0,
	areStatePropsEqual: Ul
})(eu);
su.defaultProps = ou;
// ../node_modules/@craftercms/studio-ui/hooks/useActiveSiteId.js
function cu() {
	return Pe((e) => e.sites.active);
}
// src/utils/sandboxItemStateUtils.ts
function lu(e) {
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
function uu(e) {
	return e ? !!(e.deleted || e.disabled || e.systemProcessing || e.locked || e.submittedToLive || e.submittedToStaging || e.submitted || e.scheduled || e.new || e.modified || e.publishing) : !1;
}
// src/utils/sandboxItemStateLabel.ts
var du = W({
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
}), fu = {
	new: du.new,
	modified: du.modified,
	deleted: du.deleted,
	locked: du.locked,
	systemProcessing: du.systemProcessing,
	submitted: du.submitted,
	scheduled: du.scheduled,
	publishing: du.publishing,
	submittedToStaging: du.submittedToStaging,
	submittedToLive: du.submittedToLive,
	disabled: du.disabled
};
function pu(e, t) {
	if (!e?.stateMap) return "";
	if (!uu(e.stateMap)) return e.stateMap.live ? t(du.live) : e.stateMap.staged ? t(du.staged) : t(du.unpublished);
	let n = lu(e.stateMap);
	return n ? n === "locked" && e.lockOwner?.username ? t(du.lockedBy, { username: e.lockOwner.username }) : t(fu[n] ?? du.notInWorkflow) : t(du.notInWorkflow);
}
// src/components/AttachedSandboxItemDisplay.tsx
var mu = {
	display: "flex",
	alignItems: "center",
	gap: .75,
	minWidth: 0
}, hu = {
	display: "inline-flex",
	alignItems: "center",
	flexShrink: 0,
	"& .MuiSvgIcon-root": { fontSize: "1.1rem" }
}, gu = ({ item: e, label: t, onClick: n }) => {
	let r = uu(e.stateMap) || e.systemType === "folder", { formatMessage: i } = G(), a = pu(e, i);
	return /* @__PURE__ */ q(E, {
		sx: {
			minWidth: 0,
			py: .25
		},
		children: [/* @__PURE__ */ q(E, {
			sx: mu,
			children: [/* @__PURE__ */ K(E, {
				sx: hu,
				children: /* @__PURE__ */ K(Je, {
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
		}), a ? /* @__PURE__ */ q(E, {
			sx: {
				...mu,
				pl: .25,
				mt: .25
			},
			children: [/* @__PURE__ */ K(E, {
				sx: hu,
				children: K(r ? Ye : Xe, {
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
// ../node_modules/@craftercms/studio-ui/hooks/useEnv.js
function _u() {
	return Pe((e) => e.env);
}
// src/utils/attachmentUtils.ts
var vu = W({ attachment: {
	id: "de.xima.craftercms.plugin.crafterwf.attachmentUtils.attachment",
	defaultMessage: "Attachment"
} });
function yu(e) {
	if (typeof e == "string") return yu({ path: e });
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
function bu(e) {
	return !!e?.startsWith("/static-assets/");
}
function xu(e) {
	if (!e || !e.trim()) return !1;
	let t = e.trim();
	return t !== "undefined" && t !== "null";
}
function Su(e) {
	if (!xu(e)) return !1;
	let t = e.trim();
	return t.startsWith("/site/") || t.startsWith("/static-assets/");
}
function Cu(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	return e.forEach((e) => {
		if (!xu(e)) return;
		let r = e.trim();
		t.has(r) || (t.add(r), n.push(r));
	}), n;
}
function wu(e) {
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
function Tu(e) {
	let t = wu(e.url || "");
	return t && bu(t) || t && xu(t) ? t : e.url || "#";
}
function Eu(e, t) {
	let n = e.name?.trim();
	if (n && n !== "undefined" && n !== "null") return n;
	let r = wu(e.url || "");
	if (r) {
		let e = r.split("/").filter(Boolean);
		return e[e.length - 1] || r;
	}
	return e.url || t(vu.attachment);
}
// ../node_modules/@craftercms/studio-ui/state/actions/dialogs.js
var Du = /*#__PURE__*/ nt("SHOW_HISTORY_DIALOG"), Ou = /*#__PURE__*/ nt("SHOW_PUBLISH_DIALOG"), ku = /*#__PURE__*/ nt("CLOSE_PUBLISH_DIALOG"), Au = /*#__PURE__*/ nt("SHOW_DEPENDENCIES_DIALOG"), ju = /*#__PURE__*/ nt("SHOW_REJECT_DIALOG"), Mu = /*#__PURE__*/ nt("CLOSE_REJECT_DIALOG"), Nu = /*#__PURE__*/ nt("SHOW_EDIT_DIALOG"), Pu = /*#__PURE__*/ nt("SHOW_PREVIEW_DIALOG"), Fu = /*#__PURE__*/ nt("UPDATE_PREVIEW_DIALOG"), Iu = /*#__PURE__*/ nt("FETCH_GUEST_MODEL");
(/* @__PURE__ */ nt("CONTENT_TYPE_DROP_TARGETS_RESPONSE")).type;
var Lu = /*#__PURE__*/ nt("EDIT_MODE_CHANGED"), Ru = W({
	loadContentFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.studioItemPreview.loadContentFailed",
		defaultMessage: "// Error loading content: {message}"
	},
	unknownError: {
		id: "de.xima.craftercms.plugin.crafterwf.studioItemPreview.unknownError",
		defaultMessage: "Unknown error"
	}
});
function zu(e) {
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
function Bu(e) {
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
function Vu(e, t) {
	let { dispatch: n } = t, r = e.path;
	r && (n(Lu({ editMode: !1 })), n(Iu({ path: r })));
}
function Hu(e, t) {
	let { dispatch: n, site: r, authoringBase: i, guestBase: a, formatMessage: o } = t, s = e.path, c = e.label || e.name || s, l = zu(e);
	switch (e.mimeType?.includes("audio/") && (l = "Audio"), l) {
		case "Image":
			n(Pu({
				type: "image",
				title: c,
				url: s
			}));
			break;
		case "Page":
			n(Pu({
				type: "page",
				title: c,
				url: `${a}${rt(s)}?crafterCMSGuestDisabled=true`
			}));
			break;
		case "Component":
		case "Taxonomy":
			n(Nu({
				site: r,
				path: s,
				authoringBase: i,
				readonly: !0
			}));
			break;
		case "Video":
			n(Pu({
				type: "video",
				title: c,
				url: s
			}));
			break;
		case "Audio":
			n(Pu({
				type: "audio",
				title: c,
				url: s,
				mimeType: e.mimeType
			}));
			break;
		case "Pdf":
			n(Pu({
				type: "pdf",
				title: c,
				url: s
			}));
			break;
		default: {
			let t = "txt";
			t = l === "Template" ? "ftl" : l === "Groovy" ? "groovy" : l === "JavaScript" ? "javascript" : l === "CSS" ? "css" : Bu(e), n(Pu({
				type: "editor",
				title: c,
				url: s,
				path: s,
				mode: t
			})), Ve(r, s).subscribe({
				next: (e) => {
					n(Fu({ content: e }));
				},
				error: (e) => {
					console.error("Failed to fetch content for preview:", e), n(Fu({ content: o(Ru.loadContentFailed, { message: e?.message || o(Ru.unknownError) }) }));
				}
			});
			break;
		}
	}
}
// src/hooks/useStudioItemPreview.ts
function Uu() {
	let e = Ne(), t = cu(), { authoringBase: n, guestBase: r } = _u(), { formatMessage: i } = G();
	return {
		previewItem: a((a) => {
			a?.path && t && Hu(a, {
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
			xu(a) && t && Ue(t, a, { castAsDetailedItem: !0 }).subscribe({
				next(a) {
					Hu(a, {
						dispatch: e,
						site: t,
						authoringBase: n,
						guestBase: r,
						formatMessage: i
					});
				},
				error() {
					Hu({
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
			xu(a) && t && Ue(t, a, { castAsDetailedItem: !0 }).subscribe({
				next(a) {
					Vu(a, {
						dispatch: e,
						site: t,
						authoringBase: n,
						guestBase: r,
						formatMessage: i
					});
				},
				error() {
					Vu({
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
			a?.path && t && Vu(a, {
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
// ../node_modules/@craftercms/studio-ui/state/actions/misc.js
var Wu = /*#__PURE__*/ nt("BATCH_ACTIONS"), Gu = /*#__PURE__*/ nt("FETCH_ITEM_VERSIONS"), Ku = W({ untitled: {
	id: "de.xima.craftercms.plugin.crafterwf.studioItemActions.untitled",
	defaultMessage: "Untitled"
} });
function qu(e, t) {
	t?.path && e(Wu([Gu({
		item: t,
		rootPath: it(t.path)
	}), Du({})]));
}
function Ju(e, t) {
	t?.path && e(Au({
		item: t,
		rootPath: it(t.path)
	}));
}
function Yu(e, t) {
	let n = e.internalName?.trim();
	if (n) return n;
	let r = e.label?.trim();
	if (r) return r;
	if (e.path) {
		let t = e.path.split("/").filter(Boolean);
		return t[t.length - 1] || e.path;
	}
	return t(Ku.untitled);
}
// src/components/AttachedContentItemRow.tsx
var Xu = {
	display: "inline-flex",
	alignItems: "center",
	flexShrink: 0,
	"& .MuiSvgIcon-root": { fontSize: "1.1rem" }
}, Zu = W({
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
}), Qu = ({ item: e, onRemove: t, showPath: n = !0, showSelectionCheckbox: r = !1, selectionChecked: i = !0, onSelectionChange: a }) => {
	let o = Ne(), { previewItem: s } = Uu(), { formatMessage: c } = G(), l = Yu(e, c), u = pu(e, c), d = uu(e.stateMap) || e.systemType === "folder";
	return /* @__PURE__ */ q(E, {
		sx: {
			display: "flex",
			alignItems: "flex-start",
			gap: 1,
			py: .75,
			px: 1,
			minWidth: 0
		},
		children: [
			r ? /* @__PURE__ */ K(j, {
				size: "small",
				checked: i,
				onChange: (e, t) => a?.(t),
				inputProps: { "aria-label": c(Zu.selectItem, { itemName: l }) },
				sx: {
					p: .25,
					flexShrink: 0
				}
			}) : null,
			/* @__PURE__ */ K(E, {
				sx: Xu,
				children: /* @__PURE__ */ K(Je, {
					item: e,
					fontSize: "small"
				})
			}),
			/* @__PURE__ */ q(V, {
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
					u ? /* @__PURE__ */ q(E, {
						sx: {
							display: "flex",
							alignItems: "center",
							gap: .75,
							minWidth: 0
						},
						children: [/* @__PURE__ */ K(E, {
							sx: Xu,
							children: K(d ? Ye : Xe, {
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
			/* @__PURE__ */ q(V, {
				direction: "row",
				spacing: .25,
				sx: {
					flexShrink: 0,
					alignItems: "center"
				},
				children: [
					/* @__PURE__ */ K(Oe, {
						title: c(Zu.preview),
						children: /* @__PURE__ */ K(z, {
							size: "small",
							"aria-label": c(Zu.previewItem),
							onClick: () => s(e),
							children: /* @__PURE__ */ K(tt, { fontSize: "small" })
						})
					}),
					/* @__PURE__ */ K(Oe, {
						title: c(Zu.history),
						children: /* @__PURE__ */ K(z, {
							size: "small",
							"aria-label": c(Zu.viewItemHistory),
							onClick: () => qu(o, e),
							children: /* @__PURE__ */ K(et, { fontSize: "small" })
						})
					}),
					/* @__PURE__ */ K(Oe, {
						title: c(Zu.dependencies),
						children: /* @__PURE__ */ K(z, {
							size: "small",
							"aria-label": c(Zu.viewItemDependencies),
							onClick: () => Ju(o, e),
							children: /* @__PURE__ */ K(Qe, { fontSize: "small" })
						})
					}),
					t ? /* @__PURE__ */ K(Oe, {
						title: c(Zu.remove),
						children: /* @__PURE__ */ K(z, {
							size: "small",
							"aria-label": c(Zu.removeItem),
							onClick: t,
							children: /* @__PURE__ */ K($e, { fontSize: "small" })
						})
					}) : null
				]
			})
		]
	});
};
// src/utils/mentionUtils.ts
function $u(e, t) {
	let n = e.slice(0, t), r = /(?:^|[\s([{])@([\w.-]*)$/.exec(n);
	return r ? r[1] : null;
}
function ed(e, t, n) {
	if (!e) return [];
	let r = e.slice(0, n), i = r.lastIndexOf("@");
	if (!(i >= 0 && /^@[\w.-]*$/.test(r.slice(i)) && $u(e, n) != null)) return nd(e, t);
	let a = e.slice(0, i), o = r.slice(i), s = e.slice(n), c = a ? nd(a, t) : [];
	return o && c.push({
		type: "pendingMention",
		value: o
	}), s && c.push(...nd(s, t)), c.length ? c : [{
		type: "text",
		value: e
	}];
}
function td(e, t) {
	if (!e?.trim() || !t.length) return [];
	let n = /* @__PURE__ */ new Set();
	return t.forEach((t) => {
		let r = t.username.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		RegExp(`(?<![\\w.@])@${r}(?![\\w.\\-])`, "i").test(e) && n.add(t.id);
	}), Array.from(n);
}
function nd(e, t) {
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
// src/utils/userAvatarUtils.ts
function rd(e) {
	return e ? typeof e == "string" ? e.split(" ").map((e) => e.charAt(0)).join("").toUpperCase() : `${e.firstName?.charAt(0) || ""}${e.lastName?.charAt(0) || ""}`.toUpperCase() : "";
}
function id(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
	let n = "#";
	for (let e = 0; e < 3; e++) {
		let r = t >> e * 8 & 255;
		n += `00${r.toString(16)}`.slice(-2);
	}
	return n;
}
function ad(e) {
	let t = e.replace("#", "");
	if (t.length !== 6) return "#ffffff";
	let n = parseInt(t.slice(0, 2), 16), r = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
	return (.299 * n + .587 * r + .114 * i) / 255 > .55 ? "#000000" : "#ffffff";
}
// src/components/users/studioUserDisplay.tsx
function od(e) {
	return e.firstName?.trim() && e.lastName?.trim() ? rd({
		firstName: e.firstName,
		lastName: e.lastName
	}) : rd(e.username);
}
function sd({ user: e, size: t = 24 }) {
	let n = id(e.username);
	return /* @__PURE__ */ K(w, {
		sx: {
			width: t,
			height: t,
			fontSize: Math.max(10, Math.round(t * .42)),
			bgcolor: n,
			color: ad(n)
		},
		children: od(e)
	});
}
function cd(e) {
	let t = [e.firstName, e.lastName].filter(Boolean).join(" ").trim();
	return t ? `${t} (${e.username})` : e.username;
}
function ld(e) {
	return [e.firstName, e.lastName].filter(Boolean).join(" ").trim() || e.username;
}
function ud({ user: e, label: t, size: n = 24, typographyVariant: r = "body2", fontWeight: i }) {
	let a = t ?? cd(e);
	return /* @__PURE__ */ q(V, {
		direction: "row",
		spacing: .75,
		alignItems: "center",
		sx: { minWidth: 0 },
		children: [/* @__PURE__ */ K(sd, {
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
function dd({ username: e, label: t, size: n = 22 }) {
	return /* @__PURE__ */ K(ud, {
		user: { username: e },
		label: t ?? e,
		size: n,
		typographyVariant: "caption"
	});
}
// src/components/comments/MentionHighlight.tsx
var fd = W({ noRolesOnSite: {
	id: "de.xima.craftercms.plugin.crafterwf.mentionHighlight.noRolesOnSite",
	defaultMessage: "No roles on this site"
} });
function pd({ user: e, roles: t, loading: n }) {
	let { formatMessage: r } = G(), i = ld(e);
	return /* @__PURE__ */ q(V, {
		spacing: .75,
		sx: {
			py: .25,
			minWidth: 180,
			maxWidth: 280
		},
		children: [
			/* @__PURE__ */ K(ud, {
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
			n ? /* @__PURE__ */ K(N, {
				size: 14,
				sx: { alignSelf: "flex-start" }
			}) : t?.length ? /* @__PURE__ */ K(U, {
				variant: "caption",
				sx: { lineHeight: 1.4 },
				children: t.join(", ")
			}) : /* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				children: r(fd.noRolesOnSite)
			})
		]
	});
}
function md({ username: e, user: t, siteId: n }) {
	let [r, i] = f(null), [o, c] = f(!1), l = d(null);
	s(() => () => {
		l.current?.unsubscribe();
	}, []);
	let u = a(() => {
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
	if (!t) return /* @__PURE__ */ q(Ze, { children: ["@", e] });
	let p = ld(t);
	return /* @__PURE__ */ K(Oe, {
		arrow: !0,
		placement: "top",
		onOpen: u,
		title: /* @__PURE__ */ K(pd, {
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
		children: /* @__PURE__ */ K(E, {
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
// src/components/comments/CommentBodyWithMentions.tsx
function hd({ body: t, mentionUsers: n, siteId: r }) {
	let i = l(() => nd(t, n), [t, n]);
	return /* @__PURE__ */ K(U, {
		variant: "body2",
		component: "div",
		sx: {
			whiteSpace: "pre-wrap",
			wordBreak: "break-word"
		},
		children: i.map((t, n) => t.type === "text" ? /* @__PURE__ */ K(e.Fragment, { children: t.value }, n) : t.type === "mention" ? /* @__PURE__ */ K(md, {
			username: t.username,
			user: t.user,
			siteId: r
		}, `${t.username}-${n}`) : /* @__PURE__ */ K(e.Fragment, { children: t.value }, n))
	});
}
// src/components/comments/CommentMentionInput.tsx
var gd = "0.875rem", _d = 1.43, vd = "8.5px 36px 8.5px 14px", yd = W({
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
}), bd = (e) => `crafterwf-mention-option-${e}`;
function xd(t, n) {
	return t.type === "mention" ? /* @__PURE__ */ K(E, {
		component: "span",
		sx: { color: "primary.main" },
		children: `@${t.username}`
	}, n) : t.type === "pendingMention" ? /* @__PURE__ */ K(E, {
		component: "span",
		sx: {
			color: "primary.main",
			bgcolor: "action.selected",
			borderRadius: .5
		},
		children: t.value
	}, n) : /* @__PURE__ */ K(e.Fragment, { children: t.value }, n);
}
var Sd = ({ value: e, onChange: t, onSubmit: n, mentionUsers: r, mentionUsersLoading: i = !1, placeholder: o, minRows: c = 2, maxRows: u = 6 }) => {
	let { formatMessage: p } = G(), [m, h] = f(!1), [g, _] = f(""), [v, y] = f(0), [b, x] = f(!1), [S, C] = f(0), w = d(null), T = d(null), D = d(null), O = d(null), k = c * _d * 16 + 17, A = u * _d * 16 + 17, j = l(() => {
		let e = g.toLowerCase();
		return r.filter((t) => !e || t.username.toLowerCase().includes(e) || t.label.toLowerCase().includes(e)).slice(0, 8);
	}, [g, r]), M = j[S] ?? j[0];
	s(() => {
		C(0);
	}, [j]), s(() => {
		m && O.current?.scrollIntoView({ block: "nearest" });
	}, [S, m]);
	let N = l(() => ed(e, r, v), [
		v,
		r,
		e
	]), P = a((e, t) => {
		y(t);
		let n = $u(e, t);
		n == null ? (h(!1), _("")) : (_(n), h(!0));
	}, []), F = (n) => {
		let r = e, i = v, a = r.slice(0, i), o = r.slice(i), s = a.lastIndexOf("@");
		if (s < 0) return;
		let c = a.slice(s);
		if (!/^@[\w.-]*$/.test(c)) return;
		let l = a.slice(0, s), u = `@${n} `;
		t(`${l}${u}${o}`), h(!1), _("");
		let d = l.length + u.length;
		window.requestAnimationFrame(() => {
			let e = w.current;
			e && (e.focus(), e.setSelectionRange(d, d), y(d));
		});
	};
	return /* @__PURE__ */ q(E, {
		ref: D,
		sx: {
			position: "relative",
			pt: .5
		},
		children: [
			/* @__PURE__ */ q(E, {
				sx: {
					position: "relative",
					border: 1,
					borderColor: b ? "primary.main" : "divider",
					borderRadius: 1,
					bgcolor: "background.paper",
					transition: (e) => e.transitions.create(["border-color"], { duration: e.transitions.duration.shortest })
				},
				children: [/* @__PURE__ */ K(E, {
					ref: T,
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
						fontSize: gd,
						lineHeight: _d,
						fontFamily: "inherit",
						color: "text.primary",
						minHeight: k,
						maxHeight: A
					},
					children: e ? N.map((e, t) => xd(e, t)) : /* @__PURE__ */ K(E, {
						component: "span",
						sx: { color: "text.disabled" },
						children: o ?? p(yd.placeholder)
					})
				}), /* @__PURE__ */ K(E, {
					component: "textarea",
					ref: w,
					value: e,
					rows: c,
					placeholder: "",
					"aria-activedescendant": m && M ? bd(M.id) : void 0,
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
						let e = w.current, t = T.current;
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
							if (t.key === "Tab" || t.key === "Enter" && !t.shiftKey && $u(e, v) != null) {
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
						p: vd,
						border: "none",
						outline: "none",
						resize: "none",
						bgcolor: "transparent",
						color: "transparent",
						caretColor: (e) => e.palette.text.primary,
						fontFamily: "inherit",
						fontSize: gd,
						lineHeight: _d,
						position: "relative",
						zIndex: 1
					}
				})]
			}),
			/* @__PURE__ */ K(pe, {
				open: m,
				anchorEl: D.current,
				placement: "top-start",
				sx: { zIndex: (e) => e.zIndex.modal + 2 },
				children: /* @__PURE__ */ K(de, {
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
						children: p(yd.loadingUsers)
					}) : j.length === 0 ? /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						sx: {
							px: 1.5,
							py: 1
						},
						children: r.length === 0 ? p(yd.noUsersAvailable) : p(yd.noMatchingUsers)
					}) : /* @__PURE__ */ K(oe, {
						dense: !0,
						disablePadding: !0,
						role: "listbox",
						children: j.map((e, t) => /* @__PURE__ */ K(se, {
							id: bd(e.id),
							ref: t === S ? O : void 0,
							role: "option",
							"aria-selected": t === S,
							selected: t === S,
							onMouseEnter: () => C(t),
							onMouseDown: (t) => {
								t.preventDefault(), F(e.username);
							},
							children: /* @__PURE__ */ q(V, {
								direction: "row",
								alignItems: "center",
								spacing: 1,
								sx: {
									width: "100%",
									minWidth: 0
								},
								children: [/* @__PURE__ */ K(E, {
									sx: {
										flex: 1,
										minWidth: 0
									},
									children: /* @__PURE__ */ K(ud, {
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
			/* @__PURE__ */ K(z, {
				size: "small",
				color: "primary",
				disabled: !e.trim(),
				onClick: n,
				"aria-label": p(yd.sendComment),
				sx: {
					position: "absolute",
					right: 6,
					bottom: 6,
					zIndex: 2
				},
				children: /* @__PURE__ */ K(ct, { fontSize: "small" })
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
	}
}), Cd = W({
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
function wd(e, t) {
	if (!e) return "";
	let n = new Date(e);
	return Number.isNaN(n.getTime()) ? e : n.toLocaleString(t);
}
var Td = ({ comments: e, onAddComment: t, onResolveComment: n, onArchiveComment: r, showArchived: i = !1, onShowArchivedChange: a, compact: o = !1, mentionUsers: c }) => {
	let l = cu(), { formatMessage: u, locale: d } = G(), [p, m] = f(""), [h, g] = f(c ?? []), [_, v] = f(!1);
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
					label: ld(e)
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
		e && t && (t(e, td(e, h)), m(""));
	}, b = e, x = !!a;
	return /* @__PURE__ */ q(V, {
		spacing: o ? .75 : 1,
		children: [
			b.length === 0 ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: { py: .5 },
				children: u(i && x ? Cd.noCommentsIncludingArchived : Cd.noCommentsYet)
			}) : /* @__PURE__ */ K(V, {
				spacing: .75,
				children: b.map((e) => /* @__PURE__ */ q(E, {
					sx: {
						p: 1.25,
						borderRadius: 1,
						bgcolor: e.archived ? "action.disabledBackground" : e.resolved ? "action.selected" : "action.hover",
						opacity: e.archived || e.resolved ? .85 : 1,
						minWidth: 0
					},
					children: [
						/* @__PURE__ */ q(V, {
							direction: "row",
							spacing: .75,
							alignItems: "center",
							flexWrap: "wrap",
							sx: { mb: .5 },
							children: [
								/* @__PURE__ */ K(dd, {
									username: e.authorUsername || (e.authorId ? `user-${e.authorId}` : "unknown"),
									label: e.authorUsername || (e.authorId ? u(Cd.userWithId, { userId: String(e.authorId) }) : u(Cd.unknownAuthor)),
									size: 22
								}),
								e.resolved && /* @__PURE__ */ K(M, {
									label: u(Z.resolved),
									size: "small",
									color: "success",
									variant: "outlined",
									sx: {
										height: 20,
										fontSize: "0.65rem"
									}
								}),
								e.archived && /* @__PURE__ */ K(M, {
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
									children: wd(e.createdOn, d)
								})
							]
						}),
						/* @__PURE__ */ K(hd, {
							body: e.body,
							mentionUsers: h,
							siteId: l
						}),
						(n || r) && !e.archived && /* @__PURE__ */ q(V, {
							direction: "row",
							spacing: 1,
							sx: { mt: .75 },
							children: [n && /* @__PURE__ */ K(D, {
								size: "small",
								sx: {
									px: 0,
									minWidth: 0
								},
								onClick: () => n(e.id, !e.resolved),
								children: e.resolved ? u(Z.reopen) : u(Z.resolve)
							}), r && /* @__PURE__ */ K(D, {
								size: "small",
								sx: {
									px: 0,
									minWidth: 0
								},
								onClick: () => r(e.id, !0),
								children: u(Z.archive)
							})]
						}),
						r && e.archived && /* @__PURE__ */ K(D, {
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
			x && /* @__PURE__ */ K(D, {
				size: "small",
				sx: {
					alignSelf: "flex-start",
					px: 0,
					minWidth: 0
				},
				onClick: () => a?.(!i),
				children: u(i ? Z.hideArchived : Z.showArchived)
			}),
			t && /* @__PURE__ */ K(Sd, {
				value: p,
				onChange: m,
				onSubmit: y,
				mentionUsers: h,
				mentionUsersLoading: _,
				minRows: 2
			})
		]
	});
}, Ed = "/studio/api/2/plugin/script/plugins/de/xima/craftercms/plugin/crafterwf", Dd = "INTERNAL_ERROR";
function Od(e) {
	let t = e;
	return typeof t?.code == "string" && typeof t?.status == "number";
}
function kd(e, t, n = {}) {
	return mt(jd(e, t, n)).pipe(pt((e) => e.response?.result), ft((e) => dt(() => Md(e))));
}
function Ad(e, t, n) {
	return ht(jd(e, t, {}), n).pipe(pt((e) => e.response?.result), ft((e) => dt(() => Md(e))));
}
function jd(e, t, n) {
	let r = new URLSearchParams({ siteId: e });
	return Object.entries(n).forEach(([e, t]) => {
		t != null && r.append(e, String(t));
	}), `${Ed}/${t}.json?${r.toString()}`;
}
function Md(e) {
	let t = e, n = typeof t?.status == "number" ? t.status : 0, r = t?.response?.result?.error;
	return !r || typeof r.code != "string" ? {
		status: n,
		code: Dd,
		params: {},
		requestId: null
	} : {
		status: n,
		code: r.code,
		params: r.params && typeof r.params == "object" ? r.params : {},
		requestId: typeof r.requestId == "string" ? r.requestId : null
	};
}
// src/api/auditApi.ts
function Nd(e, t = {}) {
	return kd(e, "audit/list", Object.fromEntries(Object.entries(t).map(([e, t]) => [e, t === "" ? void 0 : t])));
}
function Pd(e, t, n = 1, r = 10, i = "createdOn", a = "desc") {
	return Nd(e, {
		targetType: "package",
		targetId: t,
		page: n,
		pageSize: r,
		sortBy: i,
		sortOrder: a
	});
}
// src/api/pluginErrorMessages.ts
var Q = W({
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
	ATTACHMENT_NOT_FOUND: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.ATTACHMENT_NOT_FOUND",
		defaultMessage: "The attachment no longer exists in this package."
	},
	COMMENT_NOT_FOUND: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.COMMENT_NOT_FOUND",
		defaultMessage: "The comment no longer exists."
	},
	NOTIFICATION_NOT_FOUND: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.NOTIFICATION_NOT_FOUND",
		defaultMessage: "The notification no longer exists."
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
	NOT_RESPONSIBLE_FOR_STEP: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.NOT_RESPONSIBLE_FOR_STEP",
		defaultMessage: "You are not responsible for this step and cannot move packages out of it."
	},
	RECYCLE_BIN_ACCESS_DENIED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ACCESS_DENIED",
		defaultMessage: "You have no access to the recycle bin."
	},
	RECYCLE_BIN_CONTENT_DENIED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_CONTENT_DENIED",
		defaultMessage: "You are not allowed to delete {path}."
	},
	RECYCLE_BIN_ITEM_NOT_FOUND: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ITEM_NOT_FOUND",
		defaultMessage: "The recycle bin entry no longer exists."
	},
	CONTENT_NOT_FOUND: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.CONTENT_NOT_FOUND",
		defaultMessage: "There is no content at {path}."
	},
	RECYCLE_BIN_ITEM_NOT_BINNED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ITEM_NOT_BINNED",
		defaultMessage: "The entry is no longer in the recycle bin."
	},
	RECYCLE_BIN_ALREADY_BINNED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ALREADY_BINNED",
		defaultMessage: "{path} is already in the recycle bin."
	},
	RESTORE_PATH_TAKEN: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.RESTORE_PATH_TAKEN",
		defaultMessage: "Content now exists at {originalPath}. Confirm to restore anyway."
	},
	BINNED_CONTENT_MISSING: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.BINNED_CONTENT_MISSING",
		defaultMessage: "The content of this entry is no longer in the recycle bin."
	},
	STEP_ACTION_STAGING_DISABLED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_STAGING_DISABLED",
		defaultMessage: "The step action could not publish because staging is not enabled for this project."
	},
	STEP_ACTION_NO_CONTENT: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_NO_CONTENT",
		defaultMessage: "The step action could not publish because the package contains no publishable content."
	},
	STEP_ACTION_PUBLISH_NOT_PERMITTED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_PUBLISH_NOT_PERMITTED",
		defaultMessage: "The step action could not publish because you are not allowed to publish this content."
	},
	STEP_ACTION_PUBLISH_FAILED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_PUBLISH_FAILED",
		defaultMessage: "The step action could not publish the content of the package."
	},
	STEP_ACTION_INVALID_SUCCESS_STEP: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_INVALID_SUCCESS_STEP",
		defaultMessage: "The step action ran, but the step the package should move on to afterwards no longer exists in the workflow."
	},
	STEP_ACTION_REMOVE_FAILED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_REMOVE_FAILED",
		defaultMessage: "The step action could not remove the package."
	},
	STEP_ACTION_LOOP: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_LOOP",
		defaultMessage: "The step actions were stopped because the workflow keeps sending the package around between the same steps."
	},
	STEP_ACTION_FAILED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_FAILED",
		defaultMessage: "The step action failed."
	},
	MOVE_TRANSITION_NOT_ALLOWED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.MOVE_TRANSITION_NOT_ALLOWED",
		defaultMessage: "Packages cannot be moved directly to that step."
	},
	MOVE_CONTENT_NOT_ALLOWED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.MOVE_CONTENT_NOT_ALLOWED",
		defaultMessage: "The content {contentPath} is not allowed in that step."
	},
	NO_WORKFLOW: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.NO_WORKFLOW",
		defaultMessage: "No workflow has been set up for this project yet. Create one in Project Tools → Crafter Workflow."
	},
	SCHEMA_NOT_READY: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.SCHEMA_NOT_READY",
		defaultMessage: "The workflow database is not installed or not up to date. An administrator has to install or update it in Project Tools → Crafter Workflow."
	},
	SCHEMA_PRIVILEGES_MISSING: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.SCHEMA_PRIVILEGES_MISSING",
		defaultMessage: "Studio's database user has no privileges on the workflow database. A system administrator has to set them up."
	},
	SCHEMA_MIGRATION_LOCKED: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.SCHEMA_MIGRATION_LOCKED",
		defaultMessage: "The workflow database is already being updated. Try again in a moment."
	},
	INTERNAL_ERROR: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.INTERNAL_ERROR",
		defaultMessage: "The request failed unexpectedly."
	},
	unknown: {
		id: "de.xima.craftercms.plugin.crafterwf.apiError.unknown",
		defaultMessage: "The request failed. Reference: {requestId}"
	}
}), Fd = {
	MISSING_PARAMETER: Q.MISSING_PARAMETER,
	INVALID_PARAMETER: Q.INVALID_PARAMETER,
	PACKAGE_NOT_FOUND: Q.PACKAGE_NOT_FOUND,
	ATTACHMENT_NOT_FOUND: Q.ATTACHMENT_NOT_FOUND,
	COMMENT_NOT_FOUND: Q.COMMENT_NOT_FOUND,
	NOTIFICATION_NOT_FOUND: Q.NOTIFICATION_NOT_FOUND,
	WORKFLOW_NOT_FOUND: Q.WORKFLOW_NOT_FOUND,
	WORKFLOW_HAS_PACKAGES: Q.WORKFLOW_HAS_PACKAGES,
	STEP_NOT_FOUND: Q.STEP_NOT_FOUND,
	ADD_PACKAGE_NOT_ALLOWED: Q.ADD_PACKAGE_NOT_ALLOWED,
	NOT_RESPONSIBLE_FOR_STEP: Q.NOT_RESPONSIBLE_FOR_STEP,
	RECYCLE_BIN_ACCESS_DENIED: Q.RECYCLE_BIN_ACCESS_DENIED,
	RECYCLE_BIN_CONTENT_DENIED: Q.RECYCLE_BIN_CONTENT_DENIED,
	RECYCLE_BIN_ITEM_NOT_FOUND: Q.RECYCLE_BIN_ITEM_NOT_FOUND,
	CONTENT_NOT_FOUND: Q.CONTENT_NOT_FOUND,
	RECYCLE_BIN_ITEM_NOT_BINNED: Q.RECYCLE_BIN_ITEM_NOT_BINNED,
	RECYCLE_BIN_ALREADY_BINNED: Q.RECYCLE_BIN_ALREADY_BINNED,
	RESTORE_PATH_TAKEN: Q.RESTORE_PATH_TAKEN,
	BINNED_CONTENT_MISSING: Q.BINNED_CONTENT_MISSING,
	STEP_ACTION_STAGING_DISABLED: Q.STEP_ACTION_STAGING_DISABLED,
	STEP_ACTION_NO_CONTENT: Q.STEP_ACTION_NO_CONTENT,
	STEP_ACTION_PUBLISH_NOT_PERMITTED: Q.STEP_ACTION_PUBLISH_NOT_PERMITTED,
	STEP_ACTION_PUBLISH_FAILED: Q.STEP_ACTION_PUBLISH_FAILED,
	STEP_ACTION_INVALID_SUCCESS_STEP: Q.STEP_ACTION_INVALID_SUCCESS_STEP,
	STEP_ACTION_REMOVE_FAILED: Q.STEP_ACTION_REMOVE_FAILED,
	STEP_ACTION_LOOP: Q.STEP_ACTION_LOOP,
	STEP_ACTION_FAILED: Q.STEP_ACTION_FAILED,
	MOVE_TRANSITION_NOT_ALLOWED: Q.MOVE_TRANSITION_NOT_ALLOWED,
	MOVE_CONTENT_NOT_ALLOWED: Q.MOVE_CONTENT_NOT_ALLOWED,
	NO_WORKFLOW: Q.NO_WORKFLOW,
	SCHEMA_NOT_READY: Q.SCHEMA_NOT_READY,
	SCHEMA_PRIVILEGES_MISSING: Q.SCHEMA_PRIVILEGES_MISSING,
	SCHEMA_MIGRATION_LOCKED: Q.SCHEMA_MIGRATION_LOCKED
}, Id = Q.NOT_RESPONSIBLE_FOR_STEP, Ld = Q.MOVE_TRANSITION_NOT_ALLOWED, Rd = Q.MOVE_CONTENT_NOT_ALLOWED;
function zd(e, t) {
	return !Fd[e.code] && e.requestId ? t(Q.unknown, { requestId: e.requestId }) : Bd(e.code, e.params, t);
}
function Bd(e, t, n) {
	let r = Fd[e];
	return r ? n(r, t) : n(Q[Dd]);
}
// src/components/PackageAuditTrailSection.tsx
var Vd = 10, Hd = W({
	rowsPerPage: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.rowsPerPage",
		defaultMessage: "Rows:"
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
function Ud(e, t) {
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
function Wd(e) {
	return e.replace(/_/g, " ");
}
var Gd = ({ packageId: e, refreshKey: t = 0 }) => {
	let n = cu(), { formatMessage: r, formatDate: i } = G(), [o, c] = f(!1), [l, u] = f(!1), [d, p] = f([]), [m, h] = f(0), [g, _] = f(0), [x, S] = f(Vd), [C, w] = f("createdOn"), [T, D] = f("desc"), [O, k] = f(), A = a(() => {
		n && e && (u(!0), k(void 0), Pd(n, e, g + 1, x, C, T).subscribe({
			next: (e) => {
				p(e.entries), h(e.total), u(!1);
			},
			error(e) {
				console.error(e), p([]), h(0), u(!1), k(zd(e, r));
			}
		}));
	}, [
		n,
		e,
		g,
		x,
		C,
		T,
		t,
		r
	]);
	s(() => {
		c(!1), _(0), S(Vd), w("createdOn"), D("desc"), p([]), h(0), k(void 0);
	}, [e]), s(() => {
		o && A();
	}, [o, A]);
	let j = (e, t) => {
		c(t), t && _(0);
	}, M = (e) => {
		_(0), C === e ? D((e) => e === "asc" ? "desc" : "asc") : (w(e), D(e === "createdOn" ? "desc" : "asc"));
	}, P = (e) => C === e ? T : "asc", F = (e, t, n = !1) => /* @__PURE__ */ K(we, {
		active: C === e,
		direction: P(e),
		onClick: () => M(e),
		sx: n ? { ml: "auto" } : void 0,
		children: t
	});
	return /* @__PURE__ */ q(v, {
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
		children: [/* @__PURE__ */ K(b, {
			expandIcon: /* @__PURE__ */ K(lt, {}),
			sx: {
				minHeight: 44,
				"& .MuiAccordionSummary-content": { my: .5 }
			},
			children: /* @__PURE__ */ K(U, {
				variant: "subtitle2",
				sx: { fontWeight: 600 },
				children: r(Hd.auditTrail)
			})
		}), /* @__PURE__ */ K(y, {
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
			}) : /* @__PURE__ */ q(de, {
				variant: "outlined",
				sx: { overflow: "hidden" },
				children: [
					/* @__PURE__ */ K(be, { children: /* @__PURE__ */ q(ve, {
						size: "small",
						"aria-label": r(Hd.packageAuditTrail),
						children: [/* @__PURE__ */ K(xe, { children: /* @__PURE__ */ q(Ce, {
							sx: { bgcolor: "action.hover" },
							children: [
								/* @__PURE__ */ K(H, {
									sx: {
										fontWeight: 600,
										whiteSpace: "nowrap"
									},
									children: F("createdOn", r(Hd.date))
								}),
								/* @__PURE__ */ K(H, {
									sx: { fontWeight: 600 },
									children: F("username", r(Z.user))
								}),
								/* @__PURE__ */ K(H, {
									sx: { fontWeight: 600 },
									children: F("operation", r(Hd.operation))
								}),
								/* @__PURE__ */ K(H, {
									sx: {
										fontWeight: 600,
										width: "50%"
									},
									children: F("note", r(Hd.note))
								})
							]
						}) }), /* @__PURE__ */ K(ye, { children: l && d.length === 0 ? /* @__PURE__ */ K(Ce, { children: /* @__PURE__ */ K(H, {
							colSpan: 4,
							align: "center",
							sx: { py: 3 },
							children: /* @__PURE__ */ K(N, { size: 22 })
						}) }) : d.length === 0 ? /* @__PURE__ */ K(Ce, { children: /* @__PURE__ */ K(H, {
							colSpan: 4,
							align: "center",
							sx: { py: 3 },
							children: /* @__PURE__ */ K(U, {
								variant: "body2",
								color: "text.secondary",
								children: r(Hd.noEntries)
							})
						}) }) : d.map((e) => /* @__PURE__ */ q(Ce, {
							hover: !0,
							children: [
								/* @__PURE__ */ K(H, {
									sx: {
										whiteSpace: "nowrap",
										verticalAlign: "top"
									},
									children: Ud(e.createdOn, i)
								}),
								/* @__PURE__ */ K(H, {
									sx: { verticalAlign: "top" },
									children: e.username ? /* @__PURE__ */ K(dd, {
										username: e.username,
										size: 22
									}) : r(Hd.unknownUser)
								}),
								/* @__PURE__ */ K(H, {
									sx: {
										textTransform: "capitalize",
										verticalAlign: "top"
									},
									children: Wd(e.operation)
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
					/* @__PURE__ */ K(Se, {
						component: "div",
						count: m,
						page: g,
						onPageChange: (e, t) => _(t),
						rowsPerPage: x,
						onRowsPerPageChange: (e) => {
							S(parseInt(e.target.value, 10)), _(0);
						},
						rowsPerPageOptions: [
							5,
							10,
							25
						],
						labelRowsPerPage: r(Hd.rowsPerPage),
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
					l && d.length > 0 && /* @__PURE__ */ K(E, {
						sx: {
							display: "flex",
							justifyContent: "center",
							py: .75,
							borderTop: 1,
							borderColor: "divider"
						},
						children: /* @__PURE__ */ K(N, { size: 18 })
					})
				]
			})
		})]
	});
};
// src/i18n/studioLocale.ts
function Kd() {
	return gt().locale;
}
// src/utils/dateTimeFormatting.ts
function qd(e) {
	if (!e) return "";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? e : t.toLocaleString(Kd(), {
		month: "short",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit"
	});
}
function Jd(e) {
	if (!e) return "";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
}
function Yd(e) {
	if (!e?.trim()) return null;
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? null : t;
}
// src/consts.ts
var Xd = "de.xima.craftercms.plugin.crafterwf.ProjectToolsConfiguration", Zd = 1e4, Qd = !0, $d = {
	alignItems: "flex-start",
	py: .5,
	minWidth: 0
}, ef = {
	minWidth: 0,
	pr: 1
}, tf = {
	wordBreak: "break-all",
	overflowWrap: "anywhere"
}, nf = "", rf = W({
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
function af(e) {
	let t = e.split("/").filter(Boolean);
	if (t.length === 0) return e;
	let n = t[t.length - 1].replace(/[-_]/g, " "), r = n.charAt(0).toUpperCase() + n.slice(1);
	return t.length > 1 ? `${r} (${t[0].charAt(0).toUpperCase() + t[0].slice(1)})` : r;
}
function of(e) {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let n = e.contentTypeId || nf;
		t.has(n) || t.set(n, []), t.get(n).push(e);
	}), Array.from(t.entries()).sort(([e], [t]) => e === nf || t === nf ? e === t ? 0 : e === nf ? 1 : -1 : e.localeCompare(t));
}
var sf = ({ card: e, cardDetails: t, onRemoveAttachment: n, onRemoveContentItem: r, onAddComment: i, onResolveComment: a, onArchiveComment: o, showArchivedComments: c = !1, onShowArchivedCommentsChange: u, description: d, onSaveDescription: p, savingDescription: h = !1, dueOn: g, onDueOnChange: _, savingDueOn: v = !1, auditRefreshKey: y = 0 }) => {
	let { previewPath: b } = Uu(), { formatMessage: x } = G(), [S, C] = f(!1), [w, T] = f(d), [E, D] = f(!1);
	s(() => {
		T(d), C(!1);
	}, [d, e.id]), s(() => {
		D(!1);
	}, [g, e.id]);
	let O = () => {
		T(d), C(!0);
	}, k = () => {
		T(d), C(!1);
	}, A = () => {
		p && !h && (w.trim() === (d?.trim() || "") ? C(!1) : p(w));
	}, j = (e) => {
		n(e);
	}, M = (e) => {
		r && r(e);
	}, N = t.attachedContentItems ?? [], P = t.attachedDocuments ?? [], F = t.comments ?? [], ee = l(() => of(N), [N]);
	return /* @__PURE__ */ q(V, {
		spacing: 1.25,
		sx: {
			py: 0,
			px: 0,
			minWidth: 0,
			maxWidth: "100%"
		},
		children: [
			/* @__PURE__ */ q(V, {
				spacing: .35,
				sx: { minWidth: 0 },
				children: [/* @__PURE__ */ q(V, {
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
					}), p && !S && /* @__PURE__ */ K(Oe, {
						title: x(rf.editDescription),
						children: /* @__PURE__ */ K(z, {
							size: "small",
							onClick: O,
							"aria-label": x(rf.editDescription),
							children: /* @__PURE__ */ K(ze, { fontSize: "small" })
						})
					})]
				}), S ? /* @__PURE__ */ q(V, {
					spacing: .75,
					children: [/* @__PURE__ */ K(Ee, {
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
						placeholder: x(rf.packageDescription),
						inputProps: {
							maxLength: Zd,
							"aria-label": x(rf.packageDescription)
						}
					}), /* @__PURE__ */ q(V, {
						direction: "row",
						spacing: 1,
						justifyContent: "flex-end",
						children: [/* @__PURE__ */ K(Oe, {
							title: x(Z.cancel),
							children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
								size: "small",
								onClick: k,
								disabled: h,
								"aria-label": x(rf.cancelDescriptionEdit),
								children: /* @__PURE__ */ K(Be, { fontSize: "small" })
							}) })
						}), /* @__PURE__ */ K(Oe, {
							title: x(rf.saveDescription),
							children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
								size: "small",
								onClick: A,
								disabled: h,
								"aria-label": x(rf.saveDescription),
								color: "primary",
								children: /* @__PURE__ */ K(m, { fontSize: "small" })
							}) })
						})]
					})]
				}) : /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.primary",
					sx: {
						whiteSpace: "pre-wrap",
						lineHeight: 1.5,
						...tf
					},
					children: d.trim() || "—"
				})]
			}),
			_ && /* @__PURE__ */ q(Ze, { children: [/* @__PURE__ */ K(I, {
				flexItem: !0,
				sx: { my: .25 }
			}), /* @__PURE__ */ q(V, {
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
					children: x(rf.dueDate)
				}), E ? /* @__PURE__ */ K(Ee, {
					size: "small",
					type: "datetime-local",
					autoFocus: !0,
					disabled: v,
					value: Jd(g),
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
					children: g ? x(rf.dueOn, { dueOn: qd(g) }) : x(Z.addDueDate)
				})]
			})] }),
			/* @__PURE__ */ K(I, {
				flexItem: !0,
				sx: { my: .25 }
			}),
			/* @__PURE__ */ q(V, {
				spacing: .75,
				children: [/* @__PURE__ */ K(U, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(rf.relatedContent)
				}), N.length === 0 ? /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					sx: { py: .5 },
					children: x(rf.noLinkedContentItems)
				}) : /* @__PURE__ */ K(V, {
					spacing: 1,
					children: ee.map(([e, t]) => /* @__PURE__ */ q(V, {
						spacing: .35,
						children: [/* @__PURE__ */ K(U, {
							variant: "caption",
							color: "text.secondary",
							sx: {
								fontWeight: 600,
								pl: .25
							},
							children: e === nf ? x(rf.otherContentType) : af(e)
						}), /* @__PURE__ */ K(Ge, {
							dense: Qd,
							disablePadding: !0,
							sx: {
								bgcolor: "action.hover",
								borderRadius: 1,
								minWidth: 0,
								overflowX: "hidden"
							},
							children: t.map((t, n) => {
								let r = t.path || "";
								return /* @__PURE__ */ K(Ke, {
									sx: {
										...$d,
										display: "block",
										px: .5
									},
									children: /* @__PURE__ */ K(Qu, {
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
			/* @__PURE__ */ q(V, {
				spacing: .5,
				children: [/* @__PURE__ */ K(U, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(rf.documentsAndAssets)
				}), P.length === 0 ? /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					sx: { py: .5 },
					children: x(rf.noFileAttachments)
				}) : /* @__PURE__ */ K(Ge, {
					dense: Qd,
					disablePadding: !0,
					sx: {
						bgcolor: "action.hover",
						borderRadius: 1,
						minWidth: 0,
						overflowX: "hidden"
					},
					children: P.map((e, t) => {
						let n = e.path || e.url || "", r = Eu(e, x);
						return /* @__PURE__ */ K(Ke, {
							secondaryAction: /* @__PURE__ */ K(z, {
								edge: "end",
								"aria-label": x(rf.removeAttachment),
								size: "small",
								onClick: () => j(e.id),
								children: /* @__PURE__ */ K(We, { fontSize: "small" })
							}),
							sx: $d,
							children: /* @__PURE__ */ K(qe, {
								sx: ef,
								primary: /* @__PURE__ */ K(Oe, {
									title: n,
									placement: "top-start",
									enterDelay: 400,
									children: /* @__PURE__ */ K("span", { children: e.sandboxItem ? /* @__PURE__ */ K(gu, {
										item: e.sandboxItem,
										label: r,
										onClick: () => b(n, r)
									}) : /* @__PURE__ */ K(U, {
										variant: "body2",
										component: "span",
										onClick: () => b(n, r),
										sx: (e) => ({
											...tf,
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
			/* @__PURE__ */ q(V, {
				spacing: .75,
				children: [/* @__PURE__ */ K(U, {
					variant: "caption",
					color: "text.secondary",
					sx: {
						fontWeight: 600,
						letterSpacing: .06,
						textTransform: "uppercase"
					},
					children: x(rf.comments)
				}), /* @__PURE__ */ K(Td, {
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
			/* @__PURE__ */ K(Gd, {
				packageId: e.id,
				refreshKey: y
			})
		]
	});
}, cf = "none", lf = "remove_package", uf = "__none__", df = W({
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
}), ff = [{
	value: "publish_staging",
	label: df.publishStaging,
	requiresStaging: !0
}, {
	value: "publish_live",
	label: df.publishLive
}], pf = [{
	value: "remove_package",
	label: df.removePackage
}], mf = [
	{
		value: "none",
		label: df.none
	},
	...ff,
	...pf
], hf = new Set([...ff, ...pf].map((e) => e.value));
function gf(e) {
	let t = typeof e == "string" ? e.trim() : "";
	return hf.has(t) ? t : "none";
}
function _f(e) {
	return gf(e) !== "none";
}
function vf(e) {
	let t = gf(e);
	return t !== "none" && t !== "remove_package";
}
function yf(e) {
	return gf(e) === lf;
}
function bf(e, t) {
	let n = gf(e);
	if (n === "none") return null;
	let r = mf.find((e) => e.value === n)?.label;
	return r ? t(r) : n;
}
function xf(e, t) {
	let n = bf(e, t);
	return n ? [n] : [];
}
// src/stepRules.ts
function Sf() {
	return {
		mode: "all",
		pathPatterns: [],
		contentTypes: []
	};
}
function Cf(e) {
	let t = e.trim();
	return t.startsWith("/") ? t : `/${t}`;
}
function wf(e, t) {
	let n = Cf(e), r = t.trim();
	if (!r) return !1;
	if (r === "*" || r === "**" || r === "/*") return !0;
	let i = Cf(r);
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
function Tf(e, t) {
	return t.some((t) => wf(e, t));
}
function Ef(e, t) {
	return e === t || e.endsWith(t);
}
function Df(e) {
	return (e?.length ?? 0) > 0;
}
function Of(e, t) {
	if (!Df(e)) return !1;
	let n = new Set(t.map((e) => e.toLowerCase()));
	return e.some((e) => n.has(e.toLowerCase()));
}
function kf(e, t, n) {
	if ((e?.mode ?? "all") === "all") return { allowed: !0 };
	let r = e?.pathPatterns ?? [], i = e?.contentTypes ?? [];
	if (!r.length && !i.length || !t.length) return { allowed: !0 };
	for (let e = 0; e < t.length; e += 1) {
		let a = t[e], o = n[e] || "", s = r.length ? Tf(a, r) : !1, c = i.length && o ? i.some((e) => Ef(o, e)) : !1;
		if (!s && !c) return {
			allowed: !1,
			message: Rd,
			values: { contentPath: a }
		};
	}
	return { allowed: !0 };
}
function Af(e, t, n) {
	return kf(e, t, n);
}
function jf(e) {
	let t = e ?? Sf();
	return t.mode === "any" && (t.pathPatterns.length > 0 || t.contentTypes.length > 0);
}
// src/api/workflowApi.ts
var Mf = W({
	stepActionReverted: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowApi.stepActionReverted",
		defaultMessage: "The package is back in step “{stepName}”."
	},
	stepActionRevertedToPreviousStep: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowApi.stepActionRevertedToPreviousStep",
		defaultMessage: "The package is back in the previous step."
	}
});
function Nf(e) {
	return e ? {
		mode: e.mode === "any" ? "any" : "all",
		pathPatterns: e.pathPatterns ?? [],
		contentTypes: e.contentTypes ?? []
	} : Sf();
}
function Pf(e, t, n) {
	let r = e.transitionStepIds ?? [];
	return r.length ? r.includes(t) ? { allowed: !0 } : {
		allowed: !1,
		message: n(Ld)
	} : { allowed: !0 };
}
function Ff(e, t, n, r, i) {
	if (!e || e.id === t.id) return { allowed: !0 };
	if (Df(e.responsibleRoles) && !Of(e.responsibleRoles, r)) return {
		allowed: !1,
		message: i(Id)
	};
	let a = Pf(e, t.id, i);
	if (!a.allowed) return a;
	let o = If(t, n, i);
	return o.blocked ? {
		allowed: !1,
		message: o.message
	} : { allowed: !0 };
}
function If(e, t, n) {
	let r = Af(Nf(e.contentRule), t.contentPaths ?? [], t.contentTypes ?? []);
	return {
		blocked: !r.allowed,
		message: r.message ? n(r.message, r.values) : void 0
	};
}
function Lf(e) {
	return {
		board: {
			id: e.workflow.id,
			name: e.workflow.name,
			url: null
		},
		currentUsername: e.currentUser?.username,
		currentUserRoles: e.currentUser?.roles ?? [],
		lists: e.workflowSteps.map((e) => {
			let t = Nf(e.contentRule);
			return {
				id: e.id,
				name: e.name,
				color: e.color,
				actionType: gf(e.actionType),
				allowAddPackage: e.allowAddPackage === !0,
				responsibleRoles: e.responsibleRoles ?? [],
				contentRule: t,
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
function Rf(e, t) {
	return kd(e, "workflow/board", { workflowId: t });
}
function zf(e, t, n, r, i) {
	return Ad(e, "workflow-package/create", {
		workflowStepId: t,
		title: n,
		description: r,
		coverColor: i
	});
}
function Bf(e, t, n, r) {
	return Ad(e, "workflow-package/move", {
		workflowPackageId: t,
		workflowStepId: n,
		index: r
	});
}
function Vf(e, t, n = []) {
	if (e?.moveBlocked) return Bd(e.moveBlocked.code, e.moveBlocked.params, t);
	if (!e?.stepActionError) return null;
	let r = Bd(e.stepActionError.code, e.stepActionError.params, t);
	if (!e.reverted) return r;
	let i = n.find((t) => t.id === e.workflowStepId)?.name;
	return `${r} ${i ? t(Mf.stepActionReverted, { stepName: i }) : t(Mf.stepActionRevertedToPreviousStep)}`;
}
function Hf(e, t, n) {
	return Ad(e, "workflow-package/update-title", {
		workflowPackageId: t,
		title: n
	});
}
function Uf(e, t, n) {
	return Ad(e, "workflow-package/update-description", {
		workflowPackageId: t,
		description: n
	});
}
function Wf(e, t) {
	return kd(e, "workflow-package/get", { workflowPackageId: t });
}
function Gf(e, t, n) {
	return kd(e, "workflow-package/details", {
		workflowPackageId: t,
		server: n
	});
}
function Kf(e, t, n, r, i) {
	return Ad(e, "workflow-package/attach-content", {
		workflowPackageId: t,
		contentPath: n,
		displayName: r,
		server: i
	});
}
function qf(e, t, n) {
	return Ad(e, "workflow-package/remove-attachment", {
		workflowPackageId: t,
		attachmentId: n
	});
}
var Jf = {
	WORKFLOW_PACKAGE: "workflow_package",
	CONTENT: "content"
};
function Yf(e, t, n = !0, r = !1) {
	return kd(e, "workflow-package/packages-by-content", {
		contentPath: t,
		includeResolved: n,
		includeArchived: r
	});
}
function Xf(e, t, n, r = !0, i = !1) {
	return kd(e, "comment/list", {
		targetType: t,
		targetId: n,
		includeResolved: r,
		includeArchived: i
	});
}
function Zf(e, t, n = !0, r = !1) {
	return Xf(e, Jf.WORKFLOW_PACKAGE, t, n, r);
}
function Qf(e, t, n, r, i = []) {
	return Ad(e, "comment/create", {
		targetType: t,
		targetId: n,
		body: r,
		mentionedUserIds: i
	});
}
function $f(e, t, n, r) {
	return Qf(e, Jf.WORKFLOW_PACKAGE, t, n, r);
}
function ep(e, t, n, r) {
	return Qf(e, Jf.CONTENT, t, n, r);
}
function tp(e, t, n) {
	return Ad(e, "comment/resolve", {
		commentId: t,
		resolved: n
	});
}
function np(e, t, n) {
	return Ad(e, "comment/archive", {
		commentId: t,
		archived: n
	});
}
// src/utils/showStudioErrorSnack.ts
var rp = "SHOW_SYSTEM_NOTIFICATION";
function ip(e) {
	op(e, "error", 8e3);
}
function ap(e) {
	op(e, "success", 5e3);
}
function op(e, t, n) {
	let r = e?.trim();
	if (!r) return;
	let i = window.craftercms, a = {
		type: rp,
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
// src/api/adminApi.ts
var sp = {
	x: 0,
	y: 0,
	zoom: 1
};
function cp(e) {
	if (!e || typeof e != "object") return null;
	let t = e, n = typeof t.x == "number" ? t.x : Number(t.x), r = typeof t.y == "number" ? t.y : Number(t.y), i = typeof t.zoom == "number" ? t.zoom : Number(t.zoom);
	return !Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(i) || i <= 0 ? null : {
		x: n,
		y: r,
		zoom: Math.min(1.75, Math.max(.5, i))
	};
}
function lp(e) {
	return kd(e, "admin/schema/status");
}
function up(e) {
	return Ad(e, "admin/schema/install", {});
}
function dp(e) {
	return kd(e, "admin/workflow/list");
}
function fp(e, t) {
	return kd(e, "admin/workflow/get", { workflowId: t });
}
function pp(e) {
	return kd(e, "admin/site-roles/list");
}
function mp(e, t) {
	return Ad(e, "admin/workflow/create", {
		name: t,
		withDefaultSteps: !0
	});
}
function hp(e, t) {
	return Ad(e, "admin/workflow/delete", { workflowId: t });
}
function gp(e, t, n) {
	let r = n.createListeners ?? n.workflow.createListeners ?? [], i = n.editListeners ?? n.workflow.editListeners ?? [];
	return Ad(e, "admin/workflow/save", {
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
function _p(e) {
	return kd(e, "admin/publishing/targets");
}
// src/utils/pluginWidgets.ts
var vp = "de.xima.craftercms.plugin.crafterwf", yp = "crafterwf", bp = "index.js";
function xp(e) {
	if (e?.trim()) return e.trim();
	if (typeof window > "u") return "";
	let t = new URLSearchParams(window.location.search), n = t.get("site") || t.get("crafterSite");
	if (n) return n;
	let r = window.location.hash.match(/[?&]site=([^&]+)/);
	return r?.[1] ? decodeURIComponent(r[1]) : wp();
}
function Sp(e) {
	if (e) return _t(e, "apps", yp, bp, vp);
}
function Cp(e, t) {
	let n = window.craftercms?.utils?.state?.createWidgetDescriptor;
	if (!n) return { id: e };
	let r = xp(t), i = r ? Sp(r) : void 0;
	return n(i ? {
		id: e,
		plugin: i
	} : { id: e });
}
function wp() {
	return (window.craftercms?.getStore?.()?.getState?.())?.sites?.active?.trim() ?? "";
}
// src/utils/openWorkflowBoard.ts
var Tp = "de.xima.craftercms.plugin.crafterwf.board";
function Ep() {
	return window.craftercms.libs.ReduxToolkit.createAction("SHOW_WIDGET_DIALOG");
}
function Dp(e, t, n, r) {
	e(Ep()({
		title: t,
		extraProps: {
			workflowId: n.workflowId,
			...n.openPackageId ? { openPackageId: n.openPackageId } : {}
		},
		widget: Cp(Tp, r)
	}));
}
function Op(e, t, n, r = gt().formatMessage(Z.workflow)) {
	Dp(e, r, {
		workflowId: t,
		openPackageId: n
	});
}
// src/utils/activeWorkflows.ts
var kp = "crafterwf:workflows-updated";
function Ap() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(kp));
}
function jp(e, t) {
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
function Mp() {
	return typeof window > "u" ? "" : `${window.location.protocol}//${window.location.hostname}${window.location.port ? `:${window.location.port}` : ""}`;
}
function Np(e, t) {
	let n = t.packages.length === 1 ? t.packages[0].workflowPackageId : void 0;
	Dp(e, t.workflowName, {
		workflowId: t.workflowId,
		openPackageId: n
	});
}
function Pp(e, t, n, r, i) {
	return new Promise((a, o) => {
		fp(t, r.id).subscribe({
			next(s) {
				let c = s.steps ?? [];
				if (!c.length) {
					o(/* @__PURE__ */ Error("This workflow has no steps."));
					return;
				}
				let l = [...c].sort((e, t) => (e.position ?? 0) - (t.position ?? 0))[0], u = l?.id;
				u ? Fp(t, n).then((s) => {
					zf(t, u, s, "", l.color || "blue").subscribe({
						next(l) {
							let u = l.id;
							if (!u) {
								o(/* @__PURE__ */ Error("Failed to create workflow package."));
								return;
							}
							let d = Vf(l, i, c);
							d && ip(d), l.removed ? (Dp(e, r.name, { workflowId: r.id }), Ap(), a()) : Kf(t, u, n, s, Mp()).subscribe({
								next() {
									Dp(e, r.name, {
										workflowId: r.id,
										openPackageId: u
									}), Ap(), a();
								},
								error(t) {
									console.error(t), Dp(e, r.name, {
										workflowId: r.id,
										openPackageId: u
									}), Ap(), o(t);
								}
							});
						},
						error(e) {
							o(e);
						}
					});
				}).catch(o) : o(/* @__PURE__ */ Error("Could not resolve the first workflow step."));
			},
			error(e) {
				console.error(e), o(e);
			}
		});
	});
}
async function Fp(e, t) {
	return xu(t) ? new Promise((n) => {
		Ue(e, t, { castAsDetailedItem: !0 }).subscribe({
			next(e) {
				n(yu(e));
			},
			error() {
				n(yu(t));
			}
		});
	}) : yu(t);
}
// src/components/ContentAttachFeedPanel.tsx
var Ip = W({
	refreshFeed: {
		id: "de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.refreshFeed",
		defaultMessage: "Refresh feed"
	},
	emptyFeed: {
		id: "de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.emptyFeed",
		defaultMessage: "Nothing to show in this feed right now."
	}
}), Lp = ({ title: t, description: n, entries: r, loading: i, error: a, selectedPaths: o, onToggle: c, onRefresh: u }) => {
	let d = cu(), { formatMessage: p } = G(), [m, h] = f({}), _ = l(() => r.map((e) => e.path).join("\0"), [r]);
	return s(() => {
		if (!d || r.length === 0) {
			h({});
			return;
		}
		let e = Cu(r.map((e) => e.path));
		e.length === 0 ? h({}) : He(d, e, { castAsDetailedItem: !0 }).subscribe({
			next(e) {
				let t = {};
				e.forEach((e) => {
					e?.path && (t[e.path] = e);
				}), r.forEach((e) => {
					t[e.path] || (t[e.path] = {
						path: e.path,
						label: e.label ?? void 0
					});
				}), h(t);
			},
			error() {
				let e = {};
				r.forEach((t) => {
					e[t.path] = {
						path: t.path,
						label: t.label ?? void 0
					};
				}), h(e);
			}
		});
	}, [_, d]), /* @__PURE__ */ q(E, {
		sx: {
			flex: 1,
			minHeight: 0,
			display: "flex",
			flexDirection: "column",
			overflow: "hidden"
		},
		children: [/* @__PURE__ */ q(V, {
			direction: "row",
			alignItems: "flex-start",
			justifyContent: "space-between",
			sx: {
				px: 2,
				py: 1.25,
				borderBottom: (e) => `1px solid ${e.palette.divider}`
			},
			children: [/* @__PURE__ */ q(E, {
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
			}), u ? /* @__PURE__ */ K(Oe, {
				title: p(Z.refresh),
				children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
					size: "small",
					"aria-label": p(Ip.refreshFeed),
					onClick: u,
					disabled: i,
					children: /* @__PURE__ */ K(g, { fontSize: "small" })
				}) })
			}) : null]
		}), /* @__PURE__ */ K(E, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflowY: "auto"
			},
			children: i ? /* @__PURE__ */ K(E, {
				sx: {
					display: "flex",
					justifyContent: "center",
					py: 4
				},
				children: /* @__PURE__ */ K(N, { size: 28 })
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
				children: p(Ip.emptyFeed)
			}) : r.map((t, n) => {
				let r = o.includes(t.path);
				return /* @__PURE__ */ q(e.Fragment, { children: [n > 0 ? /* @__PURE__ */ K(I, {}) : null, /* @__PURE__ */ q(E, {
					sx: { px: .5 },
					children: [/* @__PURE__ */ K(Qu, {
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
}, Rp = W({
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
}), zp = ({ selectedPaths: t, onRemove: n }) => {
	let r = cu(), { formatMessage: i } = G(), [a, o] = f({}), [c, u] = f(!1), d = l(() => t.slice().sort().join("\0"), [t]);
	return s(() => {
		if (!r || t.length === 0) {
			o({}), u(!1);
			return;
		}
		let e = Cu(t);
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
		d,
		r,
		t
	]), /* @__PURE__ */ q(E, {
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
		children: [/* @__PURE__ */ q(E, {
			sx: {
				px: 2,
				py: 1.25,
				borderBottom: (e) => `1px solid ${e.palette.divider}`
			},
			children: [/* @__PURE__ */ K(U, {
				variant: "subtitle2",
				fontWeight: 600,
				children: i(Rp.selectedSource)
			}), /* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				children: t.length === 0 ? i(Rp.selectHint) : i(Rp.selectedCount, { count: t.length })
			})]
		}), /* @__PURE__ */ K(E, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflowY: "auto"
			},
			children: c && t.length > 0 ? /* @__PURE__ */ K(E, {
				sx: {
					display: "flex",
					justifyContent: "center",
					py: 3
				},
				children: /* @__PURE__ */ K(N, { size: 24 })
			}) : t.length === 0 ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: {
					px: 2,
					py: 2
				},
				children: i(Rp.noContentSelected)
			}) : t.map((t, r) => /* @__PURE__ */ q(e.Fragment, { children: [r > 0 ? /* @__PURE__ */ K(I, {}) : null, /* @__PURE__ */ K(Qu, {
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
}, Bp = 50, Vp = [
	"CREATE",
	"UPDATE",
	"MOVE"
], Hp = W({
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
function Up(e, t) {
	let n = {
		action: e,
		actionName: e.replace(/_/g, " ").toLowerCase(),
		when: t
	};
	return {
		message: t ? Hp.recentActivityAt : Hp.recentActivity,
		values: n
	};
}
function Wp(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	return e.forEach((e) => {
		let r = e.item?.path?.trim();
		if (!r || t.has(r)) return;
		t.add(r);
		let i = e.actionTimestamp ? qd(e.actionTimestamp) : "";
		n.push({
			path: r,
			label: e.item?.label,
			systemType: e.item?.systemType,
			subtitle: Up(e.actionType, i)
		});
	}), n;
}
function Gp(e) {
	return vt(e, {
		limit: Bp,
		offset: 0,
		actions: [...Vp]
	}).pipe(pt((e) => Wp(e)), ft(() => ut([])));
}
function Kp(e) {
	return yt(e, {
		limit: Bp,
		offset: 0,
		sortBy: "dateModified",
		sortOrder: "desc"
	}).pipe(pt((e) => e.filter((e) => xu(e.path)).map((e) => ({
		path: e.path.trim(),
		label: e.label,
		systemType: e.systemType,
		subtitle: e.dateModified ? {
			message: Hp.modifiedAt,
			values: { when: qd(e.dateModified) }
		} : { message: Hp.unpublished }
	}))), ft(() => ut([])));
}
function qp(e, t) {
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
// src/colors.ts
var Jp = W({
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
}), Yp = [
	{
		id: "blue",
		hex: "#2563EB",
		label: Jp.blue
	},
	{
		id: "teal",
		hex: "#0D9488",
		label: Jp.teal
	},
	{
		id: "green",
		hex: "#16A34A",
		label: Jp.green
	},
	{
		id: "lime",
		hex: "#65A30D",
		label: Jp.lime
	},
	{
		id: "amber",
		hex: "#D97706",
		label: Jp.amber
	},
	{
		id: "orange",
		hex: "#EA580C",
		label: Jp.orange
	},
	{
		id: "red",
		hex: "#DC2626",
		label: Jp.red
	},
	{
		id: "pink",
		hex: "#DB2777",
		label: Jp.pink
	},
	{
		id: "purple",
		hex: "#9333EA",
		label: Jp.purple
	},
	{
		id: "indigo",
		hex: "#4F46E5",
		label: Jp.indigo
	},
	{
		id: "cyan",
		hex: "#0891B2",
		label: Jp.cyan
	},
	{
		id: "graphite",
		hex: "#475569",
		label: Jp.graphite
	}
], Xp = {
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
}, Zp = ((e) => e.reduce((e, t) => (e[t.id] = t, e), {}))(Yp);
function Qp(e) {
	return e.startsWith("#") || /^rgba?\(/i.test(e) || /^hsla?\(/i.test(e);
}
function $p(e) {
	let t = Yp[0].hex;
	if (!e?.trim()) return t;
	let n = e.trim();
	return Qp(n) ? n : Zp[n]?.hex ?? Xp[n.toLowerCase()] ?? t;
}
function em(e) {
	if (!e?.trim()) return Yp[0].id;
	let t = e.trim();
	if (Zp[t]) return t;
	if (Xp[t.toLowerCase()]) {
		let e = t.toLowerCase(), n = Yp.find((t) => t.id === e);
		return n ? n.id : Yp.find((t) => t.hex === Xp[e])?.id ?? Yp[0].id;
	}
	return Qp(t) ? Yp.find((e) => e.hex.toLowerCase() === t.toLowerCase())?.id ?? Yp[0].id : Yp[0].id;
}
// src/utils/commentBadgeUtils.ts
var tm = "crafterwf:comments-updated";
function nm() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(tm));
}
function rm(e, t) {
	return `crafterwf:comments-viewed:${e}:${t}`;
}
function im(e, t) {
	typeof window < "u" && sessionStorage.setItem(rm(e, t), (/* @__PURE__ */ new Date()).toISOString());
}
function am(e, t) {
	if (typeof window < "u") return sessionStorage.getItem(rm(e, t)) ?? void 0;
}
function om(e, t) {
	if (!e?.trim() || !t?.trim()) return !1;
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	return RegExp(`(?<![\\w.@])@${n}(?![\\w.\\-@])`, "i").test(e);
}
function sm(e, t, n) {
	if (e.archived || e.resolved || t != null && e.authorId === t) return !1;
	if (n && e.createdOn) {
		let t = Date.parse(n), r = Date.parse(e.createdOn);
		if (!Number.isNaN(t) && !Number.isNaN(r) && r <= t) return !1;
	}
	return !0;
}
function cm(e, t, n, r, i) {
	let a = am(r, i), o = 0, s = 0;
	return e.forEach((e) => {
		sm(e, t, a) && (o += 1, n && om(e.body, n) && (s += 1));
	}), {
		unreadCount: o,
		mentionCount: s
	};
}
function lm(e, t) {
	let n = [...e];
	return t.forEach((e) => {
		n.push(...e.comments ?? []);
	}), n;
}
// src/components/BoardCard.tsx
function um(e) {
	if (e != null && typeof e == "string") return $p(e) || void 0;
}
function dm(e) {
	return um(e) ?? (e?.trim() || void 0);
}
var fm = !1, pm = {
	attachedContentItems: null,
	attachedDocuments: null,
	attachments: null,
	comments: null
}, mm = W({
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
}), hm = ({ card: e, detailsOpen: t = !1, onDetailsOpen: n, onDetailsClose: r, onPackageChanged: i, dialogOnly: a = !1 }) => {
	let o = cu(), { formatMessage: c } = G(), [l, u] = f(pm), [p, h] = f(!1), [g, _] = f(e.name), [v, y] = f(e.desc), [b, x] = f(e.dueOn), [S, C] = f(!1), [w, j] = f(!1), [M, N] = f(!1), [te, I] = f(!1), [L, R] = f(0), re = d(!1), ie = d(void 0), ae = typeof window < "u" ? `${window.location.protocol}//${window.location.hostname}:${window.location.port}` : "", oe = (e) => {
		ip(zd(e, c));
	}, se = (t = p) => {
		Zf(o, e.id, !0, t).subscribe({
			next: (e) => {
				u((t) => ({
					...t,
					comments: e.comments ?? []
				}));
			},
			error: oe
		});
	}, ce = () => {
		Gf(o, e.id, ae).subscribe({
			next: (e) => {
				let t = [], n = [], r = /* @__PURE__ */ new Set();
				e.attachments?.forEach((e) => {
					let i = wu(e.url || "") || (bu(e.url) ? e.url : null), a = Tu(e);
					i && bu(i) ? (n.push({
						id: e.id,
						name: Eu(e, c),
						url: a,
						path: i
					}), r.add(i)) : i && xu(i) && e.url?.includes("contentId") ? (t.push(i), r.add(i)) : i && xu(i) && (n.push({
						id: e.id,
						name: Eu(e, c),
						url: a,
						path: i
					}), r.add(i));
				}), u((t) => ({
					...t,
					attachments: e.attachments,
					attachedDocuments: n,
					attachedContentItems: (r.size, [])
				}));
				let i = Cu(Array.from(r));
				i.length > 0 && He(o, i, { castAsDetailedItem: !0 }).subscribe({ next(e) {
					let r = {};
					e.forEach((e) => {
						e?.path && (r[e.path] = e);
					});
					let i = t.map((e) => r[e]).filter((e) => !!e), a = n.map((e) => ({
						...e,
						sandboxItem: e.path ? r[e.path] : void 0
					}));
					u((e) => ({
						...e,
						attachedContentItems: i,
						attachedDocuments: a
					}));
				} });
			},
			error: oe
		}), se();
	}, le = () => {
		ie.current && window.clearTimeout(ie.current), ie.current = window.setTimeout(() => {
			i?.();
		}, 400);
	}, ue = () => {
		R((e) => e + 1);
	}, de = () => {
		ce(), le(), ue();
	}, fe = () => {
		n?.(), ce();
	}, pe = () => {
		C(!1), _(e.name), y(e.desc), x(e.dueOn), r?.();
	}, B = (e, t) => {
		t === "backdropClick" && re.current || pe();
	};
	s(() => {
		t && ce();
	}, [t, e.id]), s(() => {
		_(e.name), y(e.desc), x(e.dueOn), C(!1);
	}, [
		e.id,
		e.name,
		e.desc,
		e.dueOn
	]);
	let me = (t) => {
		let n = g.trim();
		n ? n === e.name || w ? t?.() : (j(!0), Hf(o, e.id, n).subscribe({
			next: () => {
				j(!1), _(n), le(), Ap(), ue(), t?.();
			},
			error(n) {
				oe(n), j(!1), _(e.name), t?.();
			}
		})) : (_(e.name), t?.());
	}, he = () => {
		_(e.name), C(!0);
	}, V = () => {
		_(e.name), C(!1);
	}, ge = () => {
		me(() => C(!1));
	};
	return s(() => () => {
		ie.current && window.clearTimeout(ie.current);
	}, []), /* @__PURE__ */ q(Ze, { children: [!a && /* @__PURE__ */ q(O, {
		elevation: 0,
		onClick: () => {
			t || fe();
		},
		sx: (t) => ({
			borderRadius: 2,
			border: `1px solid ${t.palette.divider}`,
			borderTop: e.cover?.color ? `4px solid ${dm(e.cover.color)}` : void 0,
			boxShadow: t.shadows[1],
			cursor: "pointer",
			transition: t.transitions.create(["box-shadow", "border-color"], { duration: t.transitions.duration.short }),
			"&:hover": {
				boxShadow: t.shadows[3],
				borderColor: "action.hover"
			}
		}),
		children: [/* @__PURE__ */ K(A, {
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
		}), e.badges.attachments > 0 && /* @__PURE__ */ K(k, {
			disableSpacing: !0,
			children: /* @__PURE__ */ K(z, {
				size: "small",
				"aria-label": c(mm.attachments),
				children: /* @__PURE__ */ K(T, {
					badgeContent: e.badges.attachments,
					color: "primary",
					children: /* @__PURE__ */ K(Re, {})
				})
			})
		})]
	}), /* @__PURE__ */ q(P, {
		open: t,
		onClose: B,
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
			/* @__PURE__ */ q(ne, {
				id: "workflow-package-details-title",
				sx: (t) => {
					let n = um(e.cover?.color);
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
				children: [/* @__PURE__ */ K(E, {
					sx: {
						flex: 1,
						minWidth: 0,
						display: "flex",
						alignItems: "center",
						gap: .5
					},
					children: S ? /* @__PURE__ */ q(Ze, { children: [
						/* @__PURE__ */ K(Ee, {
							value: g,
							onChange: (e) => _(e.target.value),
							onKeyDown: (e) => {
								e.key === "Enter" && (e.preventDefault(), ge()), e.key === "Escape" && (e.preventDefault(), V());
							},
							onClick: (e) => e.stopPropagation(),
							disabled: w,
							variant: "standard",
							fullWidth: !0,
							autoFocus: !0,
							placeholder: c(mm.packageTitle),
							inputProps: {
								maxLength: 512,
								"aria-label": c(mm.packageTitle)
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
						/* @__PURE__ */ K(Oe, {
							title: c(mm.saveTitle),
							children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
								size: "small",
								onClick: ge,
								disabled: w,
								"aria-label": c(mm.saveTitle),
								sx: { color: "inherit" },
								children: /* @__PURE__ */ K(m, { fontSize: "small" })
							}) })
						}),
						/* @__PURE__ */ K(Oe, {
							title: c(Z.cancel),
							children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
								size: "small",
								onClick: V,
								disabled: w,
								"aria-label": c(mm.cancelTitleEdit),
								sx: { color: "inherit" },
								children: /* @__PURE__ */ K(Be, { fontSize: "small" })
							}) })
						})
					] }) : /* @__PURE__ */ q(Ze, { children: [/* @__PURE__ */ K(U, {
						id: "workflow-package-details-title-text",
						variant: "subtitle1",
						component: "span",
						sx: {
							flex: 1,
							minWidth: 0,
							fontWeight: 600,
							wordBreak: "break-word"
						},
						children: g
					}), /* @__PURE__ */ K(Oe, {
						title: c(mm.renamePackage),
						children: /* @__PURE__ */ K(z, {
							size: "small",
							onClick: he,
							"aria-label": c(mm.renamePackage),
							sx: { color: "inherit" },
							children: /* @__PURE__ */ K(ze, { fontSize: "small" })
						})
					})] })
				}), fm]
			}),
			/* @__PURE__ */ K(ee, {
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
				children: /* @__PURE__ */ K(sf, {
					card: e,
					cardDetails: l,
					description: v,
					onSaveDescription: (t) => {
						let n = t.trim();
						n === (v.trim() || "") || M || (N(!0), Uf(o, e.id, n).subscribe({
							next: () => {
								N(!1), y(n), le(), Ap(), ue();
							},
							error(t) {
								oe(t), N(!1), y(e.desc);
							}
						}));
					},
					savingDescription: M,
					dueOn: void 0,
					onDueOnChange: void 0,
					savingDueOn: void 0,
					auditRefreshKey: L,
					onRemoveAttachment: (t) => {
						let n = l.attachments?.find((e) => e.id === t);
						n && qf(o, e.id, n.id).subscribe({
							next: () => de(),
							error: oe
						});
					},
					onRemoveContentItem: (t) => {
						let n = l.attachments?.find((e) => wu(e.url || "") === t);
						n && qf(o, e.id, n.id).subscribe({
							next: () => de(),
							error: oe
						});
					},
					onAddComment: (t, n) => {
						$f(o, e.id, t, n).subscribe({
							next: () => {
								se(), le(), nm();
							},
							error: oe
						});
					},
					onResolveComment: (e, t) => {
						tp(o, e, t).subscribe({
							next: () => {
								se(), le(), nm();
							},
							error: oe
						});
					},
					onArchiveComment: (e, t) => {
						np(o, e, t).subscribe({
							next: () => {
								se(), le(), nm();
							},
							error: oe
						});
					},
					showArchivedComments: p,
					onShowArchivedCommentsChange: (t) => {
						h(t), Zf(o, e.id, !0, t).subscribe({
							next: (e) => {
								u((t) => ({
									...t,
									comments: e.comments ?? []
								}));
							},
							error: oe
						});
					}
				})
			}),
			/* @__PURE__ */ K(F, {
				sx: {
					px: 2,
					py: 1.5,
					justifyContent: "flex-end"
				},
				children: /* @__PURE__ */ K(D, {
					onClick: pe,
					variant: "contained",
					color: "primary",
					size: "medium",
					children: c(Z.close)
				})
			})
		]
	})] });
};
// src/boardFilters.ts
function gm() {
	return {
		mine: !1,
		myResponsibility: !1
	};
}
function _m(e) {
	return e.mine || e.myResponsibility;
}
function vm(e, t) {
	return !t || !e.createdByUsername ? !1 : e.createdByUsername === t;
}
function ym(e, t) {
	return Of(e.responsibleRoles, t);
}
function bm(e, t, n, r, i) {
	return !_m(n) || n.mine && vm(e, r) ? !0 : n.myResponsibility && ym(t, i);
}
function xm(e, t, n, r) {
	return _m(t) ? e.map((e) => ({
		...e,
		cards: e.cards.filter((i) => bm(i, e, t, n, r))
	})) : e;
}
function Sm(e) {
	return (e ?? []).reduce((e, t) => e + t.cards.length, 0);
}
// src/boardFilterPreference.ts
var Cm = "crafterwf:board-filters";
function wm(e, t) {
	return `${Cm}:${e ?? "unknown"}:${t ?? "default"}`;
}
function Tm(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.mine == "boolean" && typeof t.myResponsibility == "boolean";
}
function Em(e, t) {
	if (typeof window > "u") return gm();
	try {
		let n = window.localStorage.getItem(wm(e, t));
		if (!n) return gm();
		let r = JSON.parse(n);
		return Tm(r) ? {
			mine: r.mine,
			myResponsibility: r.myResponsibility
		} : gm();
	} catch {
		return gm();
	}
}
function Dm(e, t, n) {
	if (typeof window < "u") try {
		window.localStorage.setItem(wm(e, t), JSON.stringify(n));
	} catch {}
}
// src/utils/boardDropIndex.ts
function Om(e, t) {
	return e < 0 ? 0 : e > t ? t : e;
}
function km(e, t, n, r) {
	let i = e.filter((e) => e !== r), a = t.filter((e) => e !== r);
	if (!a.length) return i.length;
	let o = Om(n, a.length), s = o >= a.length, c = s ? a[a.length - 1] : a[o], l = i.indexOf(c);
	return l < 0 ? Om(n, i.length) : s ? l + 1 : l;
}
// src/components/Board.tsx
var Am = W({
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
	responsibleRoleTooltip: {
		id: "de.xima.craftercms.plugin.crafterwf.board.responsibleRoleTooltip",
		defaultMessage: "One of your roles is responsible for this step"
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
function jm(e, t, n, r, i) {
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
var Mm = ({ boardId: t, workflowId: n, openPackageId: r }) => {
	let i = cu(), { formatMessage: o } = G(), c = n || t, [u, d] = f(), [p, v] = f(!0), [y, b] = f(!1), [x, S] = e.useState(!1), [C, w] = e.useState(""), [T, O] = e.useState(""), [k, A] = e.useState(""), [j, te] = e.useState(r ?? null), I = e.useRef(r ?? null), [L, R] = e.useState(null), re = e.useRef(null), [ie, ae] = e.useState(!1), [oe, se] = e.useState(!1), [ce, le] = e.useState(null), [ue, fe] = e.useState(null), pe = e.useRef(!1), [B, me] = f({
		board: null,
		lists: null,
		currentUsername: void 0,
		currentUserRoles: []
	}), [he, ge] = f(() => Em(i, c));
	s(() => {
		ge(Em(i, c));
	}, [i, c]);
	let _e = (e) => {
		let t = {
			...he,
			[e]: !he[e]
		};
		ge(t), Dm(i, c, t);
	}, ve = l(() => B.lists ? xm(B.lists, he, B.currentUsername, B.currentUserRoles) : null, [
		B.lists,
		B.currentUsername,
		B.currentUserRoles,
		he
	]), ye = Sm(ve), H = Sm(B.lists), be = _m(he) ? o(Am.filteredPackageCount, {
		visible: ye,
		total: H
	}) : o(Am.packageCount, { total: H });
	s(() => {
		r && (I.current = r, te(r));
	}, [r]), s(() => {
		if (!I.current || p || !B.lists?.length) return;
		let e = I.current;
		B.lists.some((t) => t.cards.some((t) => t.id === e)) && (te(e), I.current = null);
	}, [p, B.lists]), s(() => {
		re.current = L;
	}, [L]);
	let xe = (e) => {
		me((t) => ({
			...t,
			lists: e
		}));
	}, Se = (e) => {
		if (!e.destination) return;
		let t = e.draggableId, n = e.destination.droppableId, r = e.source.droppableId, i = B.lists?.find((e) => e.id === r), a = B.lists?.find((e) => e.id === n), s = i?.cards.find((e) => e.id === t);
		if (r === n && e.source.index === e.destination.index) return;
		let c = km(a?.cards.map((e) => e.id) ?? [], ve?.find((e) => e.id === n)?.cards.map((e) => e.id) ?? [], e.destination.index, t), l = i?.cards.findIndex((e) => e.id === t) ?? -1;
		if (r !== n && i && a && s) {
			let e = Ff(i, a, {
				contentPaths: s.contentPaths,
				contentTypes: s.contentTypes
			}, B.currentUserRoles, o);
			if (!e.allowed) {
				Me(e.message || o(Ld));
				return;
			}
		}
		if (r !== n && a && s && _f(a.actionType)) {
			let e = bf(a.actionType, o);
			if (e && B.lists) {
				let i = jm(B.lists, t, r, n, c);
				i && xe(i), R({
					cardId: t,
					sourceListId: r,
					sourceIndex: l,
					targetListId: n,
					targetIndex: c,
					cardName: s.name,
					stepName: a.name,
					actionLabel: e,
					isRemoveAction: yf(a.actionType)
				});
				return;
			}
		}
		Fe(t, r, n, c);
	}, Ce = () => {
		let e = L;
		if (e && B.lists) {
			let t = jm(B.lists, e.cardId, e.targetListId, e.sourceListId, e.sourceIndex);
			t && xe(t);
		}
		R(null);
	}, we = () => {
		if (!L) return;
		let { cardId: e, sourceListId: t, targetListId: n, targetIndex: r } = L;
		R(null), Fe(e, t, n, r, { skipOptimistic: !0 });
	}, Te = () => {
		let e = C.trim() || o(Am.defaultPackageTitle);
		k ? Pe(k, e, T.trim(), "blue") : d({
			code: "1001",
			message: o(Am.noStepSelected)
		});
	}, Ae = (e) => {
		A(e), w(""), O(""), S(!0);
	}, je = () => {
		S(!1);
	}, Me = a((e) => {
		ip(e);
	}, []), Ne = (e) => {
		let t = Vf(e, o, B.lists ?? []);
		t && Me(t);
	}, Pe = (e, t, n, r) => {
		i ? (b(!0), zf(i, e, t, n, r).subscribe({
			next: (e) => {
				b(!1), d(void 0), S(!1), w(""), O(""), Ne(e), Ap(), W();
			},
			error(e) {
				b(!1), d({
					code: e.code,
					message: zd(e, o)
				});
			}
		})) : d({
			code: "1001",
			message: o(Am.siteNotAvailable)
		});
	}, Fe = (e, t, n, r, a) => {
		if (!a?.skipOptimistic && B.lists) {
			let i = jm(B.lists, e, t, n, r);
			i && xe(i);
		}
		ae(!0), pe.current = !0, Bf(i, e, n, r).subscribe({
			next: (e) => {
				ae(!1), pe.current = !1, Ne(e), W();
			},
			error(e) {
				ae(!1), pe.current = !1;
				let t = zd(e, o);
				Me(t), d({
					code: e.code,
					message: t
				}), W();
			}
		});
	}, W = (e) => {
		i ? Rf(i, c).subscribe({
			next: (t) => {
				let n = Lf(t), r = n.lists, i = re.current;
				if (i) {
					let e = jm(r, i.cardId, i.sourceListId, i.targetListId, i.targetIndex);
					e && (r = e);
				}
				d(void 0), me({
					board: n.board,
					lists: r,
					currentUsername: n.currentUsername,
					currentUserRoles: n.currentUserRoles ?? []
				}), v(!1), e?.onSettled?.();
			},
			error(t) {
				console.error(t), v(!1), d({
					code: t.code,
					message: zd(t, o)
				}), e?.onSettled?.();
			}
		}) : e?.onSettled?.();
	}, Le = () => {
		se(!0), W({ onSettled: () => se(!1) });
	};
	s(() => {
		if (!i) return;
		v(!0), W();
		let e = setInterval(() => {
			!re.current && !pe.current && W();
		}, 5e3);
		return () => clearInterval(e);
	}, [i, c]);
	let Re = e.useCallback(() => {
		W();
	}, [i, c]);
	return /* @__PURE__ */ q(E, {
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
			B.board && /* @__PURE__ */ q(De, {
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
					/* @__PURE__ */ K(M, {
						label: o(Am.myPackages),
						icon: he.mine ? /* @__PURE__ */ K(m, {}) : void 0,
						onClick: () => _e("mine"),
						color: he.mine ? "primary" : "default",
						variant: he.mine ? "filled" : "outlined"
					}),
					/* @__PURE__ */ K(M, {
						label: o(Am.myResponsibility),
						icon: he.myResponsibility ? /* @__PURE__ */ K(m, {}) : void 0,
						onClick: () => _e("myResponsibility"),
						color: he.myResponsibility ? "primary" : "default",
						variant: he.myResponsibility ? "filled" : "outlined"
					}),
					/* @__PURE__ */ K(E, { sx: { flexGrow: 1 } }),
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
						children: be
					}),
					/* @__PURE__ */ K(Oe, {
						title: o(Am.refreshBoard),
						children: /* @__PURE__ */ K(z, {
							onClick: Le,
							"aria-label": o(Am.refreshBoard),
							disabled: oe,
							sx: { flexShrink: 0 },
							children: oe ? /* @__PURE__ */ K(N, { size: 24 }) : /* @__PURE__ */ K(g, {})
						})
					})
				]
			}),
			/* @__PURE__ */ K(il, {
				onDragStart: (e) => {
					le(e.draggableId), fe(e.source.droppableId);
				},
				onDragEnd: (e) => {
					le(null), fe(null), Se(e);
				},
				children: /* @__PURE__ */ q(E, {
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
						u && /* @__PURE__ */ K(Ie, { error: u }),
						p && !B.lists && !u && /* @__PURE__ */ K(E, {
							sx: {
								display: "flex",
								flex: 1,
								alignItems: "center",
								justifyContent: "center",
								minHeight: 200
							},
							children: /* @__PURE__ */ K(N, { size: 32 })
						}),
						/* @__PURE__ */ K(E, {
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
							children: ve && ve.map((e) => {
								let t = ce ? B.lists?.flatMap((e) => e.cards).find((e) => e.id === ce) : void 0, n = ue ? B.lists?.find((e) => e.id === ue) : void 0, r = t ? Ff(n, e, {
									contentPaths: t.contentPaths,
									contentTypes: t.contentTypes
								}, B.currentUserRoles, o) : { allowed: !0 }, i = !r.allowed, a = r.message || o(Ld);
								return /* @__PURE__ */ q(de, {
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
										borderLeft: `4px solid ${$p(e.color)}`,
										bgcolor: i ? t.palette.action.disabledBackground : t.palette.mode === "dark" ? "rgba(18, 18, 18, 0.94)" : "rgba(255, 255, 255, 0.92)",
										opacity: i ? .55 : 1,
										boxShadow: t.shadows[1]
									}),
									children: [
										/* @__PURE__ */ q(V, {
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
												ym(e, B.currentUserRoles) && /* @__PURE__ */ K(Oe, {
													arrow: !0,
													placement: "top",
													enterDelay: 200,
													title: o(Am.responsibleRoleTooltip),
													children: /* @__PURE__ */ K(h, {
														"aria-label": o(Am.responsibleForStep, { stepName: e.name }),
														sx: (e) => ({
															flexShrink: 0,
															fontSize: 17,
															color: e.palette.text.secondary
														})
													})
												}),
												_f(e.actionType) && /* @__PURE__ */ K(Oe, {
													arrow: !0,
													placement: "top",
													enterDelay: 200,
													title: /* @__PURE__ */ q(V, {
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
															children: o(Am.automaticActions)
														}), xf(e.actionType, o).map((e) => /* @__PURE__ */ q(U, {
															component: "span",
															variant: "caption",
															sx: { display: "block" },
															children: ["• ", e]
														}, e))]
													}),
													children: /* @__PURE__ */ K(z, {
														size: "small",
														"aria-label": o(Am.automaticActionsForStep, { stepName: e.name }),
														sx: (e) => ({
															flexShrink: 0,
															p: .35,
															color: e.palette.text.secondary,
															"&:hover": {
																color: e.palette.primary.main,
																bgcolor: "action.hover"
															}
														}),
														children: /* @__PURE__ */ K(_, { sx: { fontSize: 17 } })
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
										/* @__PURE__ */ K(su, {
											droppableId: e.id,
											isDropDisabled: i,
											children: (t) => /* @__PURE__ */ q(E, {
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
												children: [
													e.cards && e.cards.map((e, t) => /* @__PURE__ */ K($l, {
														draggableId: e.id,
														index: t,
														children: (t) => /* @__PURE__ */ K("div", {
															ref: t.innerRef,
															...t.draggableProps,
															...t.dragHandleProps,
															children: /* @__PURE__ */ K(E, {
																sx: { py: .25 },
																children: /* @__PURE__ */ K(hm, {
																	card: e,
																	detailsOpen: j === e.id,
																	onDetailsOpen: () => te(e.id),
																	onDetailsClose: () => te(null),
																	onPackageChanged: Re
																})
															})
														})
													}, e.id)),
													t.placeholder,
													/* @__PURE__ */ K(E, {
														sx: {
															minHeight: 12,
															flexShrink: 0
														},
														"aria-hidden": !0
													})
												]
											})
										}),
										e.allowAddPackage && /* @__PURE__ */ K(D, {
											size: "small",
											variant: "text",
											"aria-label": o(Am.addPackageAriaLabel),
											onClick: () => Ae(e.id),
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
											children: o(Am.addPackage)
										})
									]
								}, e.id);
							})
						})
					]
				})
			}),
			/* @__PURE__ */ q(P, {
				open: x,
				onClose: je,
				fullWidth: !0,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ K(ne, { children: o(Am.newPackage) }),
					/* @__PURE__ */ K(ee, { children: /* @__PURE__ */ q(V, {
						spacing: 2,
						sx: { mt: 1 },
						children: [/* @__PURE__ */ K(Ee, {
							value: C,
							onChange: (e) => w(e.target.value),
							label: o(Z.title),
							placeholder: o(Am.newPackage),
							variant: "outlined",
							fullWidth: !0,
							autoFocus: !0
						}), /* @__PURE__ */ K(Ee, {
							value: T,
							onChange: (e) => O(e.target.value),
							label: o(Z.description),
							variant: "outlined",
							fullWidth: !0,
							multiline: !0,
							minRows: 2
						})]
					}) }),
					/* @__PURE__ */ q(F, { children: [/* @__PURE__ */ K(D, {
						onClick: je,
						disabled: y,
						children: o(Z.cancel)
					}), /* @__PURE__ */ K(D, {
						onClick: Te,
						disabled: y,
						children: o(y ? Am.creating : Am.create)
					})] })
				]
			}),
			/* @__PURE__ */ q(P, {
				open: !!L,
				onClose: Ce,
				fullWidth: !0,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ K(ne, { children: o(Am.confirmStepActionTitle) }),
					/* @__PURE__ */ q(ee, { children: [/* @__PURE__ */ K(U, {
						variant: "body1",
						sx: { mt: .5 },
						children: o(L?.isRemoveAction ? Am.confirmRemoveStepAction : Am.confirmStepAction, {
							packageName: L?.cardName,
							stepName: L?.stepName,
							actionLabel: L?.actionLabel,
							strong: (e) => /* @__PURE__ */ K("strong", { children: e })
						})
					}), /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						sx: { mt: 1.5 },
						children: o(Am.continueQuestion)
					})] }),
					/* @__PURE__ */ q(F, { children: [/* @__PURE__ */ K(D, {
						onClick: Ce,
						disabled: ie,
						children: o(Z.cancel)
					}), /* @__PURE__ */ K(D, {
						onClick: we,
						variant: "contained",
						disabled: ie,
						children: o(ie ? Am.moving : Am.confirm)
					})] })
				]
			})
		]
	});
}, Nm = "@mui/icons-material/AccountTreeOutlined";
function Pm(e) {
	let t = e.icon;
	return t?.id?.trim() ? t.id : Nm;
}
function Fm(e) {
	let t = Ne(), n = cu(), { formatMessage: r } = G(), i = r(Z.workflow), o = Pm(e), [c, l] = f([]), [u, d] = f(!1), [p, m] = f(!1), h = a(() => {
		n ? (d(!0), dp(n).subscribe({
			next(e) {
				l(e.workflows), d(!1);
			},
			error(e) {
				console.error(e), l([]), d(!1);
			}
		})) : l([]);
	}, [n]);
	s(() => {
		h();
	}, [h]);
	let g = (e) => {
		Dp(t, e.name, { workflowId: e.id });
	}, _ = c.length === 1 ? c[0] : null, v = c.length > 1, y = _ ? _.name : i;
	return /* @__PURE__ */ q(Ze, { children: [/* @__PURE__ */ K(Ct, {
		icon: { id: o },
		title: y,
		disabled: u,
		onClick: () => {
			u || (_ ? g(_) : v ? m((e) => !e) : Dp(t, i, { workflowId: "" }));
		},
		onSecondaryActionClick: v ? () => {
			v && m((e) => !e);
		} : void 0,
		secondaryActionIcon: v ? /* @__PURE__ */ K(lt, { sx: {
			transform: p ? "rotate(90deg)" : "rotate(0deg)",
			transition: "transform 0.2s"
		} }) : /* @__PURE__ */ K(bt, {})
	}), v && /* @__PURE__ */ K(xt, {
		in: p,
		timeout: "auto",
		unmountOnExit: !0,
		children: /* @__PURE__ */ K(Ge, {
			disablePadding: !0,
			dense: !0,
			children: c.map((e) => /* @__PURE__ */ K(St, {
				sx: {
					pl: 5,
					py: .75
				},
				onClick: () => g(e),
				children: /* @__PURE__ */ K(qe, {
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
// src/utils/studioReduxStore.ts
function Im() {
	return window.craftercms;
}
function Lm() {
	if (typeof window > "u") return null;
	let e = Im();
	return typeof e?.getStore == "function" ? e.getStore() ?? null : null;
}
function Rm(e) {
	return xp(e) || ((Lm()?.getState?.())?.sites?.active?.trim() ?? "");
}
// src/utils/studioPreview.ts
function zm() {
	return Pe((e) => e.preview?.guest?.path);
}
function Bm() {
	return (Lm()?.getState?.())?.preview?.icePanelStack ?? [];
}
function Vm(e, t) {
	return e[e.length - 1]?.configuration?.widgets?.[0]?.id === t;
}
function Hm(e, t, n) {
	let r = window.craftercms;
	if (!r?.libs?.ReduxToolkit?.createAction || !r?.utils?.state?.createToolsPanelPage) throw Error("CrafterCMS Studio API not available. Ensure the plugin is loaded within Studio.");
	let { createAction: i } = r.libs.ReduxToolkit, { createToolsPanelPage: a } = r.utils.state, o = i("BATCH_ACTIONS"), s = i("EDIT_MODE_CHANGED"), c = i("PUSH_ICE_PANEL_PAGE"), l = i("POP_ICE_PANEL_PAGE"), u = Bm();
	return Vm(u, t) ? s({ editMode: !0 }) : o([
		s({ editMode: !0 }),
		...u.map(() => l()),
		c(a(e, [Cp(t, n)], "icePanel"))
	]);
}
// src/components/contentComments/ContentCommentsPanel.tsx
var Um = W({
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
function Wm(e) {
	if (e) return $p(e) || e;
}
var Gm = () => {
	let e = cu(), t = zm(), { formatMessage: n } = G(), [r, i] = f([]), [o, c] = f([]), [l, u] = f(!1), [d, p] = f(null), [m, h] = f(!1), [g, _] = f(!1), x = (e) => {
		ip(zd(e, n));
	}, S = a(() => {
		!e || !t ? (i([]), c([])) : (u(!0), p(null), Yf(e, t, !0, g).subscribe({
			next(n) {
				i(n.contentComments ?? []);
				let r = n.packages ?? [];
				c(r), r.length === 1 && h(r[0].workflowPackageId), u(!1), im(e, t), nm();
			},
			error(e) {
				p(zd(e, n)), i([]), c([]), u(!1);
			}
		}));
	}, [
		t,
		n,
		e,
		g
	]);
	s(() => {
		S();
	}, [S]);
	let C = () => {
		e && t && Xf(e, Jf.CONTENT, t, !0, g).subscribe({
			next(e) {
				i(e.comments ?? []);
			},
			error: x
		});
	}, w = (t) => {
		Zf(e, t, !0, g).subscribe({
			next(e) {
				let n = e.comments ?? [];
				c((e) => e.map((e) => e.workflowPackageId === t ? {
					...e,
					comments: n
				} : e));
			},
			error: x
		});
	}, T = (n, r) => {
		t && ep(e, t, n, r).subscribe({
			next() {
				C(), nm();
			},
			error: x
		});
	}, D = (t, n, r) => {
		$f(e, t, n, r).subscribe({
			next() {
				w(t), nm();
			},
			error: x
		});
	}, O = (t, n) => {
		tp(e, t, n).subscribe({
			next() {
				C(), o.forEach((e) => w(e.workflowPackageId)), nm();
			},
			error: x
		});
	}, k = (t, n) => {
		np(e, t, n).subscribe({
			next() {
				C(), o.forEach((e) => w(e.workflowPackageId)), nm();
			},
			error: x
		});
	}, A = (e) => {
		_(e);
	}, j = o.length > 0;
	return /* @__PURE__ */ K(V, {
		spacing: 1.5,
		sx: {
			p: 2,
			minWidth: 0
		},
		children: t ? l ? /* @__PURE__ */ K(E, {
			sx: {
				display: "flex",
				justifyContent: "center",
				pt: 2,
				pb: 4
			},
			children: /* @__PURE__ */ K(N, { size: 28 })
		}) : d ? /* @__PURE__ */ K(U, {
			variant: "body2",
			color: "error",
			children: d
		}) : /* @__PURE__ */ q(Ze, { children: [/* @__PURE__ */ q(V, {
			spacing: .75,
			children: [/* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				sx: {
					fontWeight: 600,
					letterSpacing: .06,
					textTransform: "uppercase"
				},
				children: n(Um.pageComments)
			}), /* @__PURE__ */ K(Td, {
				compact: !0,
				comments: r,
				onAddComment: T,
				onResolveComment: O,
				onArchiveComment: k,
				showArchived: g,
				onShowArchivedChange: A
			})]
		}), j && /* @__PURE__ */ q(Ze, { children: [
			/* @__PURE__ */ K(I, { flexItem: !0 }),
			/* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				sx: {
					fontWeight: 600,
					letterSpacing: .06,
					textTransform: "uppercase"
				},
				children: n(Um.workflowCards)
			}),
			o.map((e) => {
				let t = m === e.workflowPackageId, n = e.comments?.length ?? 0, r = Wm(e.coverColor);
				return /* @__PURE__ */ q(v, {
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
					children: [/* @__PURE__ */ K(b, {
						expandIcon: /* @__PURE__ */ K(lt, {}),
						sx: {
							minHeight: 48,
							px: 1.25,
							"& .MuiAccordionSummary-content": { my: .75 }
						},
						children: /* @__PURE__ */ q(V, {
							direction: "row",
							spacing: 1,
							alignItems: "center",
							sx: {
								minWidth: 0,
								pr: .5
							},
							children: [
								r && /* @__PURE__ */ K(E, { sx: {
									width: 8,
									height: 8,
									borderRadius: "50%",
									bgcolor: r,
									flexShrink: 0
								} }),
								/* @__PURE__ */ q(V, {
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
								/* @__PURE__ */ K(M, {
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
					}), /* @__PURE__ */ K(y, {
						sx: {
							pt: 0,
							px: 1.25,
							pb: 1.25
						},
						children: /* @__PURE__ */ K(Td, {
							compact: !0,
							comments: e.comments ?? [],
							onAddComment: (t, n) => D(e.workflowPackageId, t, n),
							onResolveComment: O,
							onArchiveComment: k,
							showArchived: g,
							onShowArchivedChange: A
						})
					})]
				}, e.workflowPackageId);
			})
		] })] }) : /* @__PURE__ */ K(U, {
			variant: "body2",
			color: "text.secondary",
			children: n(Um.noContentInPreview)
		})
	});
};
// src/i18n/useWidgetTitle.ts
function Km(e, t) {
	let { formatMessage: n } = G();
	return typeof e == "string" && e.trim() ? e : e && typeof e == "object" && "id" in e ? n(e) : n(t);
}
// src/utils/toolbarBadge.tsx
var qm = { "& .MuiBadge-badge": {
	fontSize: "0.65rem",
	fontWeight: 600,
	minWidth: 16,
	height: 16,
	padding: "0 4px",
	boxShadow: "0 0 0 2px var(--mui-palette-background-paper, #fff)"
} }, Jm = { "& .MuiBadge-badge": {
	minWidth: 8,
	width: 8,
	height: 8,
	padding: 0,
	fontSize: 0,
	lineHeight: 0,
	boxShadow: "0 0 0 2px var(--mui-palette-background-paper, #fff)"
} };
function Ym({ count: e = 0, overdueCount: t = 0, color: n = "error", max: r = 99, sx: i, children: a, ...o }) {
	let s = t > 0, c = e > 0, l = Array.isArray(i) ? i : [i];
	return !s && !c ? /* @__PURE__ */ K(Ze, { children: a }) : s ? /* @__PURE__ */ K(T, {
		badgeContent: t,
		color: n,
		max: r,
		overlap: "circular",
		sx: [qm, ...l],
		...o,
		children: a
	}) : /* @__PURE__ */ K(T, {
		variant: "dot",
		color: n,
		overlap: "circular",
		sx: [...l, Jm],
		...o,
		children: a
	});
}
// src/components/contentComments/ContentCommentsToolbarButton.tsx
var Xm = "de.xima.craftercms.plugin.crafterwf.contentCommentsPanel", Zm = W({
	title: {
		id: "de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton.title",
		defaultMessage: "Comments"
	},
	noPageInPreview: {
		id: "de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton.noPageInPreview",
		defaultMessage: "Open a page in preview to see comments"
	}
});
function Qm(e) {
	let t = Ne(), n = cu(), r = zm(), { formatMessage: i } = G(), o = Km(e.title, Zm.title), [c, l] = f(0), [u, d] = f(0), [p, m] = f(), [h, g] = f(), [_, v] = f(!1);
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
	let y = a(() => {
		!n || !r ? (l(0), d(0)) : Yf(n, r, !0, !1).subscribe({
			next(e) {
				let t = cm(lm(e.contentComments ?? [], e.packages ?? []), p, h, n, r);
				l(t.unreadCount), d(t.mentionCount);
			},
			error(e) {
				Od(e) && e.code === "SCHEMA_NOT_READY" ? (v(!0), l(0), d(0)) : console.error(e);
			}
		});
	}, [
		r,
		p,
		h,
		n
	]);
	s(() => {
		if (_) return;
		y();
		let e = window.setInterval(y, 3e4), t = () => y();
		return window.addEventListener(tm, t), () => {
			window.clearInterval(e), window.removeEventListener(tm, t);
		};
	}, [y, _]);
	let b = () => {
		n && r && (im(n, r), l(0), d(0)), t(Hm(o, Xm, n ?? void 0)), y();
	};
	return /* @__PURE__ */ K(Oe, {
		title: r ? o : i(Zm.noPageInPreview),
		children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
			"aria-label": o,
			size: "large",
			disabled: !r,
			...e,
			onClick: b,
			children: /* @__PURE__ */ K(Ym, {
				count: c,
				overdueCount: u,
				color: u > 0 ? "error" : "primary",
				children: /* @__PURE__ */ K(wt, {})
			})
		}) })
	});
}
// src/api/notificationApi.ts
var $m = "crafterwf:notifications-updated";
function eh() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent($m));
}
function th(e, t = !1, n = !0, r = !1) {
	return kd(e, "notification/list", {
		unreadOnly: t,
		includeResolved: n,
		includeArchived: r
	});
}
function nh(e) {
	return kd(e, "notification/unread-count");
}
function rh(e, t) {
	return Ad(e, "notification/mark-read", { notificationIds: t });
}
function ih(e, t, n) {
	return Ad(e, "notification/resolve", {
		notificationId: t,
		resolved: n
	});
}
function ah(e, t, n) {
	return Ad(e, "notification/archive", {
		notificationId: t,
		archived: n
	});
}
function oh(e) {
	return kd(e, "notification/preferences/get");
}
function sh(e, t) {
	return Ad(e, "notification/preferences/save", {
		deliveryMode: t.deliveryMode,
		summaryTime: t.summaryTime ?? null,
		emailEnabled: t.emailEnabled
	});
}
// src/utils/notificationNavigation.ts
var ch = W({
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
}), lh = {
	CONTENT: Jf.CONTENT,
	WORKFLOW_PACKAGE: Jf.WORKFLOW_PACKAGE
};
function uh(e, t) {
	switch (e) {
		case lh.CONTENT: return t(ch.targetContent);
		case lh.WORKFLOW_PACKAGE: return t(ch.targetWorkflowPackage);
		default: return e || null;
	}
}
function dh(e, t) {
	return e.targetTitle ? e.targetTitle : e.targetId ? e.targetId : t(ch.open);
}
function fh(e) {
	return !!(e.targetType && e.targetId);
}
function ph(e, t, n, r, i, a) {
	let { targetType: o, targetId: s, targetWorkflowId: c } = n;
	if (o && s && t) switch (o) {
		case lh.CONTENT:
			a ? a(s, n.targetTitle || s) : i(s, n.targetTitle || s);
			break;
		case lh.WORKFLOW_PACKAGE: c ? Op(e, c, s) : Wf(t, s).subscribe({
			next(t) {
				let n = t?.workflowPackage?.workflowId;
				n && Op(e, n, s);
			},
			error(e) {
				ip(zd(e, r));
			}
		});
	}
}
// src/components/notifications/NotificationsPanel.tsx
var mh = W({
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
function hh(e, t) {
	if (!e) return "";
	let n = new Date(e);
	return Number.isNaN(n.getTime()) ? e : n.toLocaleString(t);
}
var gh = () => {
	let e = cu(), t = Ne(), { previewPath: n, inspectPath: r } = Uu(), { formatMessage: i, locale: o } = G(), [c, l] = f([]), [u, d] = f(!1), [p, m] = f(null), [h, g] = f(!1), [_, v] = f(null), [y, b] = f(!1), [x, S] = f(!1), [C, w] = f(null), T = (e) => {
		ip(zd(e, i));
	}, O = a(() => {
		e ? (b(!0), w(null), oh(e).subscribe({
			next(e) {
				v(e ?? null), b(!1);
			},
			error(e) {
				v(null), b(!1), w(zd(e, i));
			}
		})) : v(null);
	}, [i, e]), k = a(() => {
		e ? (d(!0), m(null), th(e, !1, !0, h).subscribe({
			next(t) {
				let n = t.notifications ?? [];
				l(n), d(!1);
				let r = n.filter((e) => !e.read).map((e) => e.id);
				r.length === 0 ? eh() : rh(e, r).subscribe({
					next() {
						l((e) => e.map((e) => r.includes(e.id) ? {
							...e,
							read: !0
						} : e)), eh();
					},
					error(e) {
						ip(zd(e, i));
					}
				});
			},
			error(e) {
				m(zd(e, i)), l([]), d(!1);
			}
		})) : l([]);
	}, [
		i,
		h,
		e
	]);
	s(() => {
		k();
	}, [k]), s(() => {
		O();
	}, [O]);
	let A = () => {
		e && _ && (S(!0), w(null), sh(e, {
			deliveryMode: _.deliveryMode,
			summaryTime: _.summaryTime,
			emailEnabled: _.emailEnabled
		}).subscribe({
			next(e) {
				v(e ?? _), S(!1);
			},
			error(e) {
				S(!1), w(zd(e, i));
			}
		}));
	}, j = (a) => {
		fh(a) && ph(t, e, a, i, n, r);
	}, P = (t, n) => {
		ih(e, t, n).subscribe({
			next() {
				k();
			},
			error: T
		});
	}, F = (t, n) => {
		ah(e, t, n).subscribe({
			next() {
				k();
			},
			error: T
		});
	}, ee = u && c.length === 0;
	return /* @__PURE__ */ q(V, {
		spacing: 1.5,
		sx: {
			p: 2,
			minWidth: 0
		},
		children: [
			/* @__PURE__ */ q(E, {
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
						children: i(mh.emailDelivery)
					}),
					/* @__PURE__ */ K(U, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							display: "block",
							mb: 1
						},
						children: i(mh.emailDeliveryDescription)
					}),
					y && !_ ? /* @__PURE__ */ K(N, { size: 20 }) : _ ? /* @__PURE__ */ q(V, {
						spacing: 1,
						children: [
							/* @__PURE__ */ K(R, {
								control: /* @__PURE__ */ K(ge, {
									size: "small",
									checked: _.emailEnabled,
									onChange: (e, t) => v((e) => e && {
										...e,
										emailEnabled: t
									})
								}),
								label: i(mh.sendEmail)
							}),
							/* @__PURE__ */ q(Ee, {
								select: !0,
								size: "small",
								fullWidth: !0,
								label: i(mh.delivery),
								value: _.deliveryMode,
								disabled: !_.emailEnabled,
								onChange: (e) => v((t) => t && {
									...t,
									deliveryMode: e.target.value
								}),
								children: [/* @__PURE__ */ K(ue, {
									value: "immediate",
									children: i(mh.deliveryImmediate)
								}), /* @__PURE__ */ K(ue, {
									value: "daily_summary",
									children: i(mh.deliveryDailySummary)
								})]
							}),
							_.deliveryMode === "daily_summary" && /* @__PURE__ */ K(Ee, {
								size: "small",
								fullWidth: !0,
								label: i(mh.summaryTime),
								placeholder: "09:00",
								value: _.summaryTime ?? "",
								disabled: !_.emailEnabled,
								onChange: (e) => v((t) => t && {
									...t,
									summaryTime: e.target.value
								}),
								helperText: i(mh.summaryTimeHelper)
							}),
							/* @__PURE__ */ K(D, {
								size: "small",
								variant: "outlined",
								disabled: x,
								onClick: A,
								sx: { alignSelf: "flex-start" },
								children: i(x ? mh.saving : mh.saveEmailSettings)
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
			ee ? /* @__PURE__ */ K(E, {
				sx: {
					display: "flex",
					justifyContent: "center",
					pt: 2.5,
					pb: 4
				},
				children: /* @__PURE__ */ K(N, { size: 28 })
			}) : p ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "error",
				children: p
			}) : c.length === 0 ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: { py: 1 },
				children: i(mh.noNotifications)
			}) : /* @__PURE__ */ K(V, {
				spacing: .75,
				children: c.map((e) => {
					let t = uh(e.targetType, i), n = dh(e, i), r = fh(e);
					return /* @__PURE__ */ q(E, {
						sx: {
							p: 1.25,
							borderRadius: 1,
							bgcolor: e.archived ? "action.disabledBackground" : "action.hover",
							opacity: e.archived ? .85 : 1,
							minWidth: 0
						},
						children: [
							/* @__PURE__ */ q(V, {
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
									e.resolved && /* @__PURE__ */ K(M, {
										label: i(Z.resolved),
										size: "small",
										color: "success",
										variant: "outlined",
										sx: {
											height: 20,
											fontSize: "0.65rem"
										}
									}),
									e.archived && /* @__PURE__ */ K(M, {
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
								children: [/* @__PURE__ */ q(E, {
									component: "span",
									color: "text.secondary",
									children: [
										t,
										":",
										" "
									]
								}), r ? /* @__PURE__ */ K(E, {
									component: "button",
									type: "button",
									title: e.targetType === "content" ? i(mh.openInInspectMode) : void 0,
									onClick: () => j(e),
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
								}) : /* @__PURE__ */ K(E, {
									component: "span",
									color: "text.secondary",
									children: n
								})]
							}),
							/* @__PURE__ */ K(U, {
								variant: "caption",
								color: "text.secondary",
								children: hh(e.createdOn, o)
							}),
							!e.archived && /* @__PURE__ */ q(V, {
								direction: "row",
								spacing: 1,
								sx: {
									mt: .75,
									flexWrap: "wrap"
								},
								children: [/* @__PURE__ */ K(D, {
									size: "small",
									sx: {
										px: 0,
										minWidth: 0
									},
									onClick: () => P(e.id, !e.resolved),
									children: e.resolved ? i(Z.reopen) : i(Z.resolve)
								}), /* @__PURE__ */ K(D, {
									size: "small",
									sx: {
										px: 0,
										minWidth: 0
									},
									onClick: () => F(e.id, !0),
									children: i(Z.archive)
								})]
							}),
							e.archived && /* @__PURE__ */ K(D, {
								size: "small",
								sx: {
									mt: .75,
									px: 0,
									minWidth: 0
								},
								onClick: () => F(e.id, !1),
								children: i(Z.restore)
							})
						]
					}, e.id);
				})
			}),
			!ee && !p && /* @__PURE__ */ K(D, {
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
}, _h = "de.xima.craftercms.plugin.crafterwf.notificationsPanel", vh = W({ title: {
	id: "de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton.title",
	defaultMessage: "Notifications"
} });
function yh(e) {
	let t = Ne(), n = cu(), r = Km(e.title, vh.title), [i, o] = f(0), [c, l] = f(!1), u = a(() => {
		n ? nh(n).subscribe({
			next(e) {
				o(e.unreadCount ?? 0);
			},
			error(e) {
				Od(e) && e.code === "SCHEMA_NOT_READY" ? (l(!0), o(0)) : console.error(e);
			}
		}) : o(0);
	}, [n]);
	s(() => {
		if (c) return;
		u();
		let e = window.setInterval(u, 3e4), t = () => u();
		return window.addEventListener($m, t), () => {
			window.clearInterval(e), window.removeEventListener($m, t);
		};
	}, [u, c]);
	let d = () => {
		t(Hm(r, _h, n ?? void 0)), u();
	};
	return /* @__PURE__ */ K(Oe, {
		title: r,
		children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
			"aria-label": r,
			size: "large",
			...e,
			onClick: d,
			children: /* @__PURE__ */ K(Ym, {
				count: i,
				overdueCount: 0,
				color: "error",
				children: /* @__PURE__ */ K(Tt, {})
			})
		}) })
	});
}
// src/components/activeWorkflows/ActiveWorkflowsToolbarButton.tsx
var bh = W({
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
function xh(e) {
	let t = Ne(), n = cu(), r = zm(), { formatMessage: i } = G(), o = Km(e.title, bh.title), c = i(Z.workflow), [u, d] = f([]), [p, m] = f(!1), [h, g] = f(!1), [_, v] = f(null), [y, b] = f(!1), [x, S] = f([]), [C, w] = f(!1), T = l(() => jp(u, c), [u, c]), E = u.length, O = l(() => u.filter((e) => {
		let t = Yd(e.dueOn);
		return !!(t && t.getTime() < Date.now());
	}).length, [u]), k = a(() => {
		!n || !r ? d([]) : (m(!0), Yf(n, r, !0, !1).subscribe({
			next(e) {
				d(e.packages ?? []), m(!1);
			},
			error(e) {
				Od(e) && e.code === "SCHEMA_NOT_READY" ? w(!0) : console.error(e), d([]), m(!1);
			}
		}));
	}, [r, n]);
	s(() => {
		if (C) return;
		k();
		let e = window.setInterval(k, 3e4), t = () => k();
		return window.addEventListener(kp, t), () => {
			window.clearInterval(e), window.removeEventListener(kp, t);
		};
	}, [k, C]);
	let A = () => new Promise((e, t) => {
		n ? dp(n).subscribe({
			next(t) {
				S(t.workflows), e(t.workflows);
			},
			error(e) {
				console.error(e), t(e);
			}
		}) : e([]);
	}), j = async (e) => {
		if (n && r) {
			b(!1), g(!0);
			try {
				await Pp(t, n, r, e, i);
			} catch (e) {
				console.error(e), ip(Od(e) ? zd(e, i) : i(bh.startWorkflowFailed));
			} finally {
				g(!1);
			}
		}
	}, M = async () => {
		if (r) try {
			let e = x.length ? x : await A();
			if (!e.length) {
				ip(i(bh.noWorkflowsConfigured));
				return;
			}
			if (e.length === 1) {
				await j(e[0]);
				return;
			}
			b(!0);
		} catch (e) {
			console.error(e), ip(Od(e) ? zd(e, i) : i(bh.startWorkflowFailed));
		}
	}, te = (e) => {
		v(null), Np(t, e);
	}, I = (e) => {
		r && (E === 0 ? M() : T.length === 1 ? Np(t, T[0]) : v(e.currentTarget));
	}, L = r ? i(bh.tooltipWithPackages, {
		title: o,
		count: E
	}) : i(bh.noPreviewPage);
	return /* @__PURE__ */ q(Ze, { children: [
		/* @__PURE__ */ K(Oe, {
			title: L,
			children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
				"aria-label": o,
				onClick: I,
				size: "large",
				disabled: !r || p || h,
				...e,
				children: /* @__PURE__ */ K(Ym, {
					count: E,
					overdueCount: O,
					color: O > 0 ? "error" : "secondary",
					sx: O === 0 ? { "& .MuiBadge-badge": { backgroundColor: "#9c27b0" } } : void 0,
					children: h ? /* @__PURE__ */ K(N, {
						size: 22,
						color: "inherit"
					}) : /* @__PURE__ */ K(Qe, {})
				})
			}) })
		}),
		/* @__PURE__ */ K(le, {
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
			children: T.map((e) => /* @__PURE__ */ K(ue, {
				onClick: () => te(e),
				children: /* @__PURE__ */ K(ce, {
					primary: e.workflowName,
					secondary: i(bh.packageCount, { count: e.packages.length })
				})
			}, e.workflowId))
		}),
		/* @__PURE__ */ q(P, {
			open: y,
			onClose: () => b(!1),
			fullWidth: !0,
			maxWidth: "xs",
			children: [
				/* @__PURE__ */ K(ne, { children: i(bh.startDialogTitle) }),
				/* @__PURE__ */ q(ee, { children: [/* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					sx: { mb: 1 },
					children: i(bh.startDialogText)
				}), /* @__PURE__ */ K(oe, {
					disablePadding: !0,
					dense: !0,
					children: x.map((e) => /* @__PURE__ */ K(se, {
						onClick: () => j(e),
						disabled: h,
						children: /* @__PURE__ */ K(ce, { primary: e.name })
					}, e.id))
				})] }),
				/* @__PURE__ */ K(F, { children: /* @__PURE__ */ K(D, {
					onClick: () => b(!1),
					disabled: h,
					children: i(Z.cancel)
				}) })
			]
		})
	] });
}
// src/api/recycleBinApi.ts
var Sh = "crafterwf-recycle-bin-updated";
function Ch(e) {
	return kd(e, "recycle-bin/can-access");
}
function wh(e, t = {}) {
	let { state: n = "binned", page: r = 1, pageSize: i = 10, sortBy: a = "binnedOn", sortOrder: o = "desc", q: s = "" } = t;
	return kd(e, "recycle-bin/list", {
		state: n,
		page: r,
		pageSize: i,
		sortBy: a,
		sortOrder: o,
		q: s.trim() || void 0
	});
}
function Th(e, t) {
	return Ad(e, "recycle-bin/bin", { paths: t });
}
function Eh(e, t) {
	return kd(e, "recycle-bin/check-restore", { id: t });
}
function Dh(e, t, n = !1) {
	return Ad(e, "recycle-bin/restore", {
		id: t,
		confirmCollision: n
	});
}
function Oh(e, t) {
	return Ad(e, "recycle-bin/purge", { id: t });
}
function kh() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(Sh));
}
// src/utils/recycleBinDisplay.ts
var Ah = W({
	pathNotBinned: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.pathNotBinned",
		defaultMessage: "{path} was not moved to the recycle bin: {reason}"
	},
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
}), jh = {
	new: Ah.stateNew,
	modified: Ah.stateModified,
	deleted: Ah.stateDeleted,
	locked: Ah.stateLocked,
	systemProcessing: Ah.stateSystemProcessing,
	submitted: Ah.stateSubmitted,
	scheduled: Ah.stateScheduled,
	publishing: Ah.statePublishing,
	submittedToStaging: Ah.stateSubmittedToStaging,
	submittedToLive: Ah.stateSubmittedToLive,
	disabled: Ah.stateDisabled,
	staged: Ah.stateStaged,
	live: Ah.stateLive,
	unpublished: Ah.stateUnpublished
};
function Mh(e) {
	if (!e) return "—";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? e : t.toLocaleString(Kd());
}
function Nh(e, t) {
	return `${e?.trim() || "—"} · ${Mh(t)}`;
}
function Ph(e, t) {
	if (!e?.trim()) return "—";
	let n = jh[e];
	return n ? t(n) : e;
}
function Fh(e) {
	return e.internalName?.trim() || e.originalPath.split("/").filter(Boolean).pop() || e.originalPath;
}
function Ih(e, t) {
	let n = Bd(e.code, e.params, t);
	return typeof e.params.path == "string" ? n : t(Ah.pathNotBinned, {
		path: e.path,
		reason: n
	});
}
// src/utils/studioContentEvents.ts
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
// src/components/recycleBin/RecycleBinDialog.tsx
var zh = [
	5,
	10,
	25,
	50
], Bh = 300, Vh = W({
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
}), Hh = [
	{
		id: "internalName",
		label: Vh.columnName
	},
	{
		id: "originalCreatedOn",
		label: Vh.columnCreated
	},
	{
		id: "originalModifiedOn",
		label: Vh.columnLastModified
	},
	{
		id: "binnedOn",
		label: Vh.columnBinned
	}
];
function Uh({ username: e, date: t }) {
	return /* @__PURE__ */ K(U, {
		variant: "caption",
		component: "div",
		sx: { whiteSpace: "nowrap" },
		children: Nh(e, t)
	});
}
var Wh = () => {
	let e = Ne(), t = cu(), { previewPath: n } = Uu(), { formatMessage: r } = G(), [i, o] = f([]), [c, l] = f(0), [u, d] = f(0), [p, m] = f(10), [h, g] = f("binnedOn"), [_, v] = f("desc"), [y, b] = f(""), [x, S] = f(""), [C, w] = f(!1), [T, O] = f(null), [k, A] = f(null), [j, R] = f(null), [re, oe] = f(null), [se, ce] = f(null), le = a(() => {
		t ? (w(!0), O(null), wh(t, {
			page: u + 1,
			pageSize: p,
			sortBy: h,
			sortOrder: _,
			q: x
		}).subscribe({
			next(e) {
				o(e.items), l(e.total), w(!1);
			},
			error(e) {
				O(zd(e, r)), o([]), l(0), w(!1);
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
		le();
		let e = () => le();
		return window.addEventListener(Sh, e), () => window.removeEventListener(Sh, e);
	}, [le]);
	let de = (e) => {
		h === e ? v((e) => e === "asc" ? "desc" : "asc") : (g(e), v("desc")), d(0);
	}, fe = async (n, i) => {
		if (t) {
			A(n.id), R("restore");
			try {
				let { item: r } = await new Promise((e, r) => {
					Dh(t, n.id, i).subscribe({
						next: e,
						error: r
					});
				});
				Lh(e, t, r.binPath, r.originalPath), kh(), oe(null);
			} catch (e) {
				let t = e;
				if (t.code === "RESTORE_PATH_TAKEN") {
					let e = t.params.originalPath;
					oe({
						item: n,
						originalPath: typeof e == "string" ? e : n.originalPath
					});
				} else oe(null), ip(zd(t, r));
			} finally {
				A(null), R(null);
			}
		}
	}, pe = async (n) => {
		if (t) {
			A(n.id), R("purge");
			try {
				await new Promise((e, r) => {
					Oh(t, n.id).subscribe({
						next: e,
						error: r
					});
				}), Rh(e, t, n.binPath), kh();
			} catch (e) {
				ip(zd(e, r));
			} finally {
				A(null), R(null), ce(null);
			}
		}
	}, B = (e) => {
		t && Eh(t, e.id).subscribe({
			next(t) {
				t.collision ? oe({
					item: e,
					originalPath: t.originalPath
				}) : fe(e, !1);
			},
			error(e) {
				ip(zd(e, r));
			}
		});
	}, me = (e) => {
		n(e.binPath, Fh(e));
	};
	return /* @__PURE__ */ q(E, {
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
			/* @__PURE__ */ q(V, {
				direction: "row",
				spacing: 1.5,
				alignItems: "center",
				sx: {
					mb: 2,
					flexShrink: 0
				},
				children: [
					/* @__PURE__ */ K(E, {
						sx: (e) => ({
							width: 40,
							height: 40,
							borderRadius: 2,
							display: "grid",
							placeItems: "center",
							bgcolor: e.palette.error.main,
							color: e.palette.error.contrastText
						}),
						children: /* @__PURE__ */ K($e, { fontSize: "small" })
					}),
					/* @__PURE__ */ q(E, {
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
							children: r(Vh.heading)
						}), /* @__PURE__ */ K(U, {
							variant: "body2",
							color: "text.secondary",
							children: r(Vh.subheading)
						})]
					}),
					C ? null : /* @__PURE__ */ K(M, {
						size: "small",
						label: r(Vh.itemCount, { count: c })
					})
				]
			}),
			/* @__PURE__ */ q(V, {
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
					/* @__PURE__ */ K(Ee, {
						size: "small",
						placeholder: r(Vh.filterPlaceholder),
						value: y,
						onChange: (e) => {
							b(e.target.value), d(0);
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
								children: /* @__PURE__ */ K(z, {
									size: "small",
									"aria-label": r(Vh.clearFilter),
									onClick: () => b(""),
									edge: "end",
									children: /* @__PURE__ */ K(We, { fontSize: "small" })
								})
							}) : null
						}
					}),
					/* @__PURE__ */ q(L, {
						size: "small",
						sx: { minWidth: 180 },
						children: [/* @__PURE__ */ K(ae, {
							id: "crafterwf-recycle-bin-sort-label",
							children: r(Vh.sortBy)
						}), /* @__PURE__ */ K(he, {
							labelId: "crafterwf-recycle-bin-sort-label",
							label: r(Vh.sortBy),
							value: h,
							onChange: (e) => {
								g(e.target.value), d(0);
							},
							children: Hh.map((e) => /* @__PURE__ */ K(ue, {
								value: e.id,
								children: r(e.label)
							}, e.id))
						})]
					}),
					/* @__PURE__ */ q(L, {
						size: "small",
						sx: { minWidth: 140 },
						children: [/* @__PURE__ */ K(ae, {
							id: "crafterwf-recycle-bin-order-label",
							children: r(Vh.order)
						}), /* @__PURE__ */ q(he, {
							labelId: "crafterwf-recycle-bin-order-label",
							label: r(Vh.order),
							value: _,
							onChange: (e) => {
								v(e.target.value), d(0);
							},
							children: [/* @__PURE__ */ K(ue, {
								value: "desc",
								children: r(Vh.newestFirst)
							}), /* @__PURE__ */ K(ue, {
								value: "asc",
								children: r(Vh.oldestFirst)
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ K(I, { sx: {
				mb: 1.5,
				flexShrink: 0
			} }),
			/* @__PURE__ */ q(be, {
				sx: {
					flex: 1,
					minHeight: 0
				},
				children: [
					C ? /* @__PURE__ */ K(E, {
						sx: {
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							py: 6
						},
						children: /* @__PURE__ */ K(N, { size: 32 })
					}) : null,
					T ? /* @__PURE__ */ K(U, {
						color: "error",
						variant: "body2",
						sx: { py: 2 },
						children: T
					}) : null,
					!C && !T && i.length === 0 ? /* @__PURE__ */ q(V, {
						spacing: 1,
						alignItems: "center",
						sx: {
							py: 6,
							px: 2,
							textAlign: "center"
						},
						children: [
							/* @__PURE__ */ K($e, { sx: {
								fontSize: 48,
								color: "text.disabled",
								opacity: .5
							} }),
							/* @__PURE__ */ K(U, {
								variant: "subtitle1",
								color: "text.secondary",
								children: r(x ? Vh.noMatches : Vh.empty)
							}),
							x ? /* @__PURE__ */ K(D, {
								size: "small",
								onClick: () => b(""),
								children: r(Vh.clearFilter)
							}) : null
						]
					}) : null,
					!C && i.length > 0 ? /* @__PURE__ */ q(ve, {
						size: "small",
						stickyHeader: !0,
						children: [/* @__PURE__ */ K(xe, { children: /* @__PURE__ */ q(Ce, { children: [
							Hh.map((e) => /* @__PURE__ */ K(H, {
								sortDirection: h === e.id && _,
								children: /* @__PURE__ */ K(we, {
									active: h === e.id,
									direction: h === e.id ? _ : "asc",
									onClick: () => de(e.id),
									children: r(e.label)
								})
							}, e.id)),
							/* @__PURE__ */ K(H, { children: r(Vh.columnLastState) }),
							/* @__PURE__ */ K(H, {
								align: "right",
								children: r(Vh.columnActions)
							})
						] }) }), /* @__PURE__ */ K(ye, { children: i.map((e) => {
							let t = k === e.id;
							return /* @__PURE__ */ q(Ce, {
								hover: !0,
								children: [
									/* @__PURE__ */ q(H, {
										sx: { minWidth: 160 },
										children: [/* @__PURE__ */ K(U, {
											variant: "body2",
											sx: { fontWeight: 600 },
											children: Fh(e)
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
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(Uh, {
										username: e.originalCreatedBy,
										date: e.originalCreatedOn
									}) }),
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(Uh, {
										username: e.originalLastModifier,
										date: e.originalModifiedOn
									}) }),
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(Uh, {
										username: e.binnedByUsername,
										date: e.binnedOn
									}) }),
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(M, {
										size: "small",
										variant: "outlined",
										label: Ph(e.originalSandboxState, r)
									}) }),
									/* @__PURE__ */ q(H, {
										align: "right",
										sx: { whiteSpace: "nowrap" },
										children: [
											/* @__PURE__ */ K(Oe, {
												title: r(Vh.previewTooltip),
												children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
													size: "small",
													"aria-label": r(Vh.previewAriaLabel, { name: Fh(e) }),
													onClick: () => me(e),
													disabled: t,
													children: /* @__PURE__ */ K(Dt, { fontSize: "small" })
												}) })
											}),
											/* @__PURE__ */ K(Oe, {
												title: r(Vh.restoreTooltip),
												children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
													size: "small",
													color: "primary",
													"aria-label": r(Vh.restoreAriaLabel, { name: Fh(e) }),
													onClick: () => B(e),
													disabled: t,
													children: t && j === "restore" ? /* @__PURE__ */ K(N, {
														size: 18,
														color: "inherit"
													}) : /* @__PURE__ */ K(Ot, { fontSize: "small" })
												}) })
											}),
											/* @__PURE__ */ K(Oe, {
												title: r(Vh.purgeTooltip),
												children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
													size: "small",
													color: "error",
													"aria-label": r(Vh.purgeAriaLabel, { name: Fh(e) }),
													onClick: () => ce(e),
													disabled: t,
													children: t && j === "purge" ? /* @__PURE__ */ K(N, {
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
			!C && c > 0 ? /* @__PURE__ */ K(Se, {
				component: "div",
				count: c,
				page: u,
				onPageChange: (e, t) => d(t),
				rowsPerPage: p,
				onRowsPerPageChange: (e) => {
					m(parseInt(e.target.value, 10)), d(0);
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
			/* @__PURE__ */ q(P, {
				open: !!re,
				onClose: () => oe(null),
				maxWidth: "sm",
				fullWidth: !0,
				children: [
					/* @__PURE__ */ K(ne, { children: r(Vh.collisionTitle) }),
					/* @__PURE__ */ K(ee, { children: /* @__PURE__ */ K(te, {
						component: "div",
						children: /* @__PURE__ */ q(V, {
							spacing: 1.5,
							children: [
								/* @__PURE__ */ K(U, {
									variant: "body2",
									children: r(Vh.collisionText, {
										name: re ? Fh(re.item) : "",
										strong: (e) => /* @__PURE__ */ K("strong", { children: e })
									})
								}),
								/* @__PURE__ */ K(U, {
									variant: "body2",
									sx: { fontFamily: "monospace" },
									children: re?.originalPath
								}),
								/* @__PURE__ */ K(U, {
									variant: "body2",
									color: "warning.main",
									children: r(Vh.collisionWarning)
								})
							]
						})
					}) }),
					/* @__PURE__ */ q(F, { children: [/* @__PURE__ */ K(D, {
						onClick: () => oe(null),
						children: r(Z.cancel)
					}), /* @__PURE__ */ K(D, {
						variant: "contained",
						color: "warning",
						onClick: () => re && void fe(re.item, !0),
						disabled: k === re?.item.id,
						children: r(Vh.restoreAnyway)
					})] })
				]
			}),
			/* @__PURE__ */ q(P, {
				open: !!se,
				onClose: () => ce(null),
				maxWidth: "sm",
				fullWidth: !0,
				children: [
					/* @__PURE__ */ K(ne, { children: r(Vh.purgeTitle) }),
					/* @__PURE__ */ K(ee, { children: /* @__PURE__ */ K(te, {
						component: "div",
						children: /* @__PURE__ */ q(V, {
							spacing: 1.5,
							children: [
								/* @__PURE__ */ K(U, {
									variant: "body2",
									children: r(Vh.purgeQuestion, {
										name: se ? Fh(se) : "",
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
									children: r(Vh.purgeWarning)
								})
							]
						})
					}) }),
					/* @__PURE__ */ q(F, { children: [/* @__PURE__ */ K(D, {
						onClick: () => ce(null),
						children: r(Z.cancel)
					}), /* @__PURE__ */ K(D, {
						variant: "contained",
						color: "error",
						onClick: () => se && void pe(se),
						disabled: k === se?.id,
						children: r(Vh.purgeConfirm)
					})] })
				]
			})
		]
	});
}, Gh = "de.xima.craftercms.plugin.crafterwf.recycleBinDialog";
function Kh() {
	return window.craftercms?.libs?.ReduxToolkit?.createAction?.("SHOW_WIDGET_DIALOG");
}
function qh(e, t, n) {
	let r = Kh();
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
		widget: Cp(Gh, n)
	}));
}
// src/components/recycleBin/RecycleBinSelectDialog.tsx
var Jh = [], Yh = W({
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
}), Xh = ({ open: e, onClose: t, onConfirm: n, excludedPaths: r = Jh }) => {
	let i = cu(), { formatMessage: o } = G(), c = d(r);
	c.current = r;
	let [l, u] = f([]), [p, m] = f("recent"), [h, g] = f([]), [_, v] = f(!1), [y, b] = f(null), [x, S] = f([]), [C, w] = f(!1), [T, O] = f(null), k = a(() => {
		u([]), m("recent"), t();
	}, [t]), A = a((e, t) => {
		u((n) => t ? n.includes(e) ? n : [...n, e] : n.filter((t) => t !== e));
	}, []), j = a((e, t) => {
		A(e, t);
	}, [A]), M = a((e) => {
		u((t) => t.filter((t) => t !== e));
	}, []), N = a(() => {
		l.length !== 0 && (n(l), u([]));
	}, [n, l]), te = a(() => {
		if (!i) g([]);
		else return v(!0), b(null), Gp(i).subscribe({
			next(e) {
				g(qp(e, c.current)), v(!1);
			},
			error() {
				b(o(Yh.recentLoadFailed)), g([]), v(!1);
			}
		});
	}, [o, i]), I = a(() => {
		if (!i) S([]);
		else return w(!0), O(null), Kp(i).subscribe({
			next(e) {
				S(qp(e, c.current)), w(!1);
			},
			error() {
				O(o(Yh.unpublishedLoadFailed)), S([]), w(!1);
			}
		});
	}, [o, i]);
	s(() => {
		if (e) {
			if (p === "recent") {
				let e = te();
				return () => e?.unsubscribe();
			}
			if (p === "unpublished") {
				let e = I();
				return () => e?.unsubscribe();
			}
		}
	}, [
		p,
		te,
		I,
		e
	]);
	let L = p === "search";
	return /* @__PURE__ */ q(P, {
		open: e,
		onClose: k,
		fullWidth: !0,
		maxWidth: "lg",
		scroll: "paper",
		children: [
			/* @__PURE__ */ K(ne, { children: o(Yh.dialogTitle) }),
			/* @__PURE__ */ K(ee, {
				dividers: !0,
				sx: {
					p: 0,
					display: "flex",
					flexDirection: "column",
					minHeight: 420
				},
				children: /* @__PURE__ */ q(E, {
					sx: {
						display: "flex",
						flex: 1,
						minHeight: 0,
						flexDirection: {
							xs: "column",
							md: "row"
						}
					},
					children: [/* @__PURE__ */ q(E, {
						sx: {
							flex: 1,
							minWidth: 0,
							minHeight: 0,
							display: "flex",
							flexDirection: "column",
							borderRight: (e) => ({ md: `1px solid ${e.palette.divider}` })
						},
						children: [/* @__PURE__ */ q(Te, {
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
								/* @__PURE__ */ K(_e, {
									value: "recent",
									label: o(Yh.recentTab)
								}),
								/* @__PURE__ */ K(_e, {
									value: "unpublished",
									label: o(Yh.unpublishedTab)
								}),
								/* @__PURE__ */ K(_e, {
									value: "search",
									label: o(Z.search)
								})
							]
						}), /* @__PURE__ */ q(E, {
							sx: {
								flex: 1,
								minHeight: 0,
								overflow: "hidden",
								display: "flex",
								flexDirection: "column"
							},
							children: [
								e && p === "search" ? /* @__PURE__ */ K(E, {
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
								p === "recent" ? /* @__PURE__ */ K(Lp, {
									title: o(Yh.recentTab),
									description: o(Yh.recentDescription),
									entries: h,
									loading: _,
									error: y,
									selectedPaths: l,
									onToggle: j,
									onRefresh: te
								}) : null,
								p === "unpublished" ? /* @__PURE__ */ K(Lp, {
									title: o(Yh.unpublishedTab),
									description: o(Yh.unpublishedDescription),
									entries: x,
									loading: C,
									error: T,
									selectedPaths: l,
									onToggle: j,
									onRefresh: I
								}) : null
							]
						})]
					}), L ? null : /* @__PURE__ */ K(zp, {
						selectedPaths: l,
						onRemove: M
					})]
				})
			}),
			/* @__PURE__ */ q(F, {
				sx: {
					px: 2,
					py: 1.5
				},
				children: [/* @__PURE__ */ K(D, {
					onClick: k,
					children: o(Z.cancel)
				}), /* @__PURE__ */ K(D, {
					variant: "contained",
					color: "error",
					onClick: N,
					disabled: l.length === 0,
					children: o(Yh.moveToRecycleBin, { count: l.length })
				})]
			})
		]
	});
}, Zh = W({
	title: {
		id: "de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton.title",
		defaultMessage: "Recycle bin"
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
function Qh(e) {
	let t = Ne(), n = cu(), r = zm(), { formatMessage: i } = G(), o = Km(e.title, Zh.title), [c, l] = f(!1), [u, p] = f(!0), [m, h] = f(null), [g, _] = f(!1), [v, y] = f(!1), [b, x] = f(!1), [S, C] = f(null), w = d(null), T = a(() => {
		w.current?.unsubscribe(), n ? (p(!0), w.current = Ch(n).subscribe({
			next(e) {
				l(e.allowed), p(!1);
			},
			error(e) {
				console.error("[crafterwf] recycle-bin/can-access failed", e), l(!1), p(!1);
			}
		})) : (l(!1), p(!1));
	}, [n]);
	s(() => (T(), () => w.current?.unsubscribe()), [T]);
	let E = (e) => {
		n && e.forEach((e) => {
			e.originalPath && e.binPath && Lh(t, n, e.originalPath, e.binPath);
		});
	}, O = async (e) => {
		if (n && e.length !== 0) {
			x(!0);
			try {
				let t = await new Promise((t, r) => {
					Th(n, e).subscribe({
						next: t,
						error: r
					});
				});
				t.errors.length && ip(t.errors.map((e) => Ih(e, i)).join(" ")), E(t.items), kh();
			} catch (e) {
				ip(zd(e, i));
			} finally {
				x(!1), _(!1), y(!1), C(null);
			}
		}
	}, k = () => {
		h(null), r ? _(!0) : ip(i(Zh.noPreviewPage));
	}, A = () => {
		h(null), y(!0);
	}, j = () => {
		h(null), qh(t, o, n ?? void 0);
	};
	return u || !c ? null : /* @__PURE__ */ q(Ze, { children: [
		/* @__PURE__ */ K(Oe, {
			title: o,
			children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
				"aria-label": o,
				size: "large",
				disabled: b,
				...e,
				onClick: (e) => h(e.currentTarget),
				children: b ? /* @__PURE__ */ K(N, {
					size: 22,
					color: "inherit"
				}) : /* @__PURE__ */ K($e, {})
			}) })
		}),
		/* @__PURE__ */ q(le, {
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
				/* @__PURE__ */ K(ue, {
					onClick: k,
					disabled: !r || b,
					children: /* @__PURE__ */ K(ce, {
						primary: i(Zh.binCurrentPage),
						secondary: r || i(Zh.noPreviewContent)
					})
				}),
				/* @__PURE__ */ K(ue, {
					onClick: A,
					disabled: b,
					children: /* @__PURE__ */ K(ce, { primary: i(Zh.selectItems) })
				}),
				/* @__PURE__ */ K(ue, {
					onClick: j,
					disabled: b,
					children: /* @__PURE__ */ K(ce, { primary: i(Zh.openRecycleBin) })
				})
			]
		}),
		/* @__PURE__ */ q(P, {
			open: g,
			onClose: () => _(!1),
			maxWidth: "sm",
			fullWidth: !0,
			children: [
				/* @__PURE__ */ K(ne, { children: i(Zh.confirmCurrentTitle) }),
				/* @__PURE__ */ K(ee, { children: /* @__PURE__ */ K(te, { children: i(Zh.confirmCurrentText, {
					path: r ?? "",
					strong: (e) => /* @__PURE__ */ K("strong", { children: e })
				}) }) }),
				/* @__PURE__ */ q(F, { children: [/* @__PURE__ */ K(D, {
					onClick: () => _(!1),
					disabled: b,
					children: i(Z.cancel)
				}), /* @__PURE__ */ K(D, {
					variant: "contained",
					color: "error",
					onClick: () => r && void O([r]),
					disabled: b || !r,
					children: i(Zh.moveToRecycleBin)
				})] })
			]
		}),
		/* @__PURE__ */ K(Xh, {
			open: v,
			onClose: () => y(!1),
			onConfirm: (e) => C(e)
		}),
		/* @__PURE__ */ q(P, {
			open: !!S?.length,
			onClose: () => C(null),
			maxWidth: "sm",
			fullWidth: !0,
			children: [
				/* @__PURE__ */ K(ne, { children: i(Zh.confirmSelectedTitle, { count: S?.length ?? 0 }) }),
				/* @__PURE__ */ K(ee, { children: /* @__PURE__ */ K(te, { children: i(Zh.confirmSelectedText) }) }),
				/* @__PURE__ */ q(F, { children: [/* @__PURE__ */ K(D, {
					onClick: () => C(null),
					disabled: b,
					children: i(Z.cancel)
				}), /* @__PURE__ */ K(D, {
					variant: "contained",
					color: "error",
					onClick: () => S && void O(S),
					disabled: b,
					children: i(Zh.moveToRecycleBin)
				})] })
			]
		})
	] });
}
// src/api/bypassApi.ts
function $h(e, t, n) {
	return kd(e, "workflow-bypass/check", {
		contentPaths: t.filter(Boolean).join(","),
		action: n
	});
}
// src/components/workflowBypass/WorkflowBypassDialog.tsx
var eg = W({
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
}), tg = ({ open: e, checking: t = !1, action: n, violations: r, notice: i = null, onClose: a }) => {
	let { formatMessage: o } = G();
	return /* @__PURE__ */ q(P, {
		open: e,
		onClose: t ? void 0 : a,
		maxWidth: "sm",
		fullWidth: !0,
		sx: { zIndex: (e) => e.zIndex.modal + 20 },
		children: [
			/* @__PURE__ */ q(ne, {
				sx: {
					display: "flex",
					alignItems: "center",
					gap: 1
				},
				children: [t ? /* @__PURE__ */ K(N, { size: 22 }) : /* @__PURE__ */ K(jt, { color: "error" }), o(t ? eg.checkingTitle : eg.blockedTitle, { action: n })]
			}),
			/* @__PURE__ */ K(ee, {
				dividers: !0,
				children: t ? /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					children: o(eg.checkingText)
				}) : i ? /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					children: i
				}) : /* @__PURE__ */ q(V, {
					spacing: 2,
					children: [/* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						children: o(eg.blockedText, { action: n })
					}), r.map((e) => /* @__PURE__ */ q(V, {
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
								children: o(eg.violationWorkflow, {
									name: e.workflowName,
									strong: (e) => /* @__PURE__ */ K("strong", { children: e })
								})
							}),
							/* @__PURE__ */ K(U, {
								variant: "body2",
								children: o(eg.violationCurrentStep, {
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
			/* @__PURE__ */ K(F, { children: t ? /* @__PURE__ */ K(D, {
				onClick: a,
				children: o(Z.cancel)
			}) : /* @__PURE__ */ K(D, {
				variant: "contained",
				onClick: a,
				children: o(Z.close)
			}) })
		]
	});
};
// src/components/workflowBypass/WorkflowBypassGuard.tsx
function ng(e) {
	return typeof e != "string" || !Su(e) ? null : e.trim();
}
function rg(e, t) {
	let n = (e.items ?? []).map((e) => ng(e.path) ?? ng(e.localId)).filter((e) => !!e);
	if (n.length) return Cu(n);
	let r = e.paths;
	if (Array.isArray(r)) return Cu(r.map((e) => ng(e)).filter((e) => !!e));
	if (typeof r == "string") {
		let e = ng(r);
		return e ? [e] : [];
	}
	let i = ng(e.path) ?? ng(e.contentPath);
	if (i) return [i];
	let a = ng(t?.preview?.guest?.path);
	return a ? [a] : [];
}
function ig(e) {
	return e.items?.some((e) => !e.availableActionsMap?.publish) ? "request_publish" : "publish";
}
function ag(e, t) {
	return `${e}:${(t.items ?? []).map((e) => e.path || e.localId || e.id || "").join(",")}:${JSON.stringify(t.scheduling ?? null)}`;
}
var og = () => {
	let e = Ne(), { formatMessage: t } = G(), [n, r] = f(!1), [i, o] = f(!1), [c, l] = f([]), [u, p] = f(null), [m, h] = f("publish"), g = d(null), _ = d(!1), v = d(/* @__PURE__ */ new Set()), y = d(null), b = d(null), x = d([]), S = a((e) => (x.current.push(e), e), []);
	s(() => () => {
		x.current.forEach((e) => e.unsubscribe()), x.current = [];
	}, []);
	let C = a((t) => {
		t.kind === "publish" ? e(Ou(t.payload)) : e(ju(t.payload));
	}, [e]), w = a(() => {
		r(!1), o(!1), l([]), p(null), g.current = null, v.current.clear();
	}, []), T = a((n, i, a, s) => {
		let c = Rm(s.sites?.active);
		if (!c || _.current) return;
		let u = rg(i, s);
		if (!u.length) return;
		let d = `${n}:${u.join("|")}:${a}`;
		v.current.has(d) || (_.current = !0, g.current = {
			kind: n,
			payload: i
		}, e(n === "publish" ? ku() : Mu()), o(!0), r(!0), l([]), p(null), S($h(c, u, a).subscribe({
			next(e) {
				_.current = !1, o(!1);
				let t = g.current;
				!e.blocked || !e.violations?.length ? (r(!1), v.current.add(d), g.current = null, t && C(t)) : (h(a), l(e.violations));
			},
			error(e) {
				if (_.current = !1, o(!1), Od(e) && e.code === "SCHEMA_NOT_READY") {
					g.current = null, h(a), p(zd(e, t));
					return;
				}
				r(!1), console.error("[crafterwf] Workflow bypass check failed", e);
				let n = g.current;
				g.current = null, n && C(n);
			}
		})));
	}, [
		e,
		t,
		C,
		S
	]);
	return s(() => {
		let e = Lm();
		if (!e) return;
		let t = () => {
			let t = e.getState(), n = t.dialogs?.publish, r = t.dialogs?.reject;
			if (!n?.open) y.current = null, r?.open || v.current.clear();
			else {
				let e = ag("publish", n);
				y.current !== e && (y.current = e, T("publish", n, ig(n), t));
			}
			if (!r?.open) b.current = null, n?.open || v.current.clear();
			else {
				let e = ag("reject", r);
				b.current !== e && (b.current = e, T("reject", r, "reject", t));
			}
		};
		return t(), e.subscribe(t);
	}, [T]), /* @__PURE__ */ K(tg, {
		open: n,
		checking: i,
		action: m,
		violations: c,
		notice: u,
		onClose: w
	});
};
// src/components/workflowBypass/WorkflowBypassGuardHost.tsx
function sg() {
	return null;
}
// src/utils/mountWorkflowStudioHooks.ts
function cg() {
	return e.createElement(e.Fragment, null, e.createElement(og, null));
}
function lg() {
	if (typeof window > "u" || window.__crafterwfStudioHooksMounted) return;
	let t = () => e.createElement(Le, {
		mountGlobalDialogManager: !1,
		mountSnackbarProvider: !1
	}, e.createElement(cg));
	t.displayName = "CrafterwfStudioHooksRoot";
	let n = () => {
		let e = window.CrafterCMSNext;
		if (!e?.render || !Lm()) return !1;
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
// src/components/projectTools/SchemaInstallDialog.tsx
var ug = W({
	installIncomplete: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installIncomplete",
		defaultMessage: "The workflow database is still not up to date."
	},
	title: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.title",
		defaultMessage: "Install or update workflow database"
	},
	installing: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installing",
		defaultMessage: "Creating or updating schema and tables…"
	},
	installComplete: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installComplete",
		defaultMessage: "Workflow database is up to date"
	},
	schemaReady: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.schemaReady",
		defaultMessage: "Schema <strong>{schemaName}</strong> is ready (version {version})."
	},
	installFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installFailed",
		defaultMessage: "Installation or update failed"
	}
}), dg = ({ open: e, siteId: t, onClose: n, onInstalled: r }) => {
	let { formatMessage: i } = G(), [a, o] = f("installing"), [c, l] = f(null), [u, p] = f(), m = d(r);
	m.current = r, s(() => {
		if (!e || !t) return;
		o("installing"), l(null), p(void 0);
		let n = up(t).subscribe({
			next: (e) => {
				l(e), e.upToDate ? (o("success"), m.current(e)) : (o("error"), p({
					code: "?",
					message: i(ug.installIncomplete)
				}));
			},
			error(e) {
				console.error(e), o("error"), p({
					code: e.code,
					message: zd(e, i)
				});
			}
		});
		return () => n.unsubscribe();
	}, [e, t]);
	let h = a !== "installing";
	return /* @__PURE__ */ q(P, {
		open: e,
		onClose: h ? n : void 0,
		maxWidth: "sm",
		fullWidth: !0,
		children: [
			/* @__PURE__ */ K(ne, { children: i(ug.title) }),
			/* @__PURE__ */ q(ee, { children: [
				a === "installing" && /* @__PURE__ */ q(V, {
					direction: "row",
					spacing: 2,
					alignItems: "center",
					sx: { py: 2 },
					children: [/* @__PURE__ */ K(N, { size: 28 }), /* @__PURE__ */ K(U, {
						variant: "body2",
						children: i(ug.installing)
					})]
				}),
				a === "success" && c && /* @__PURE__ */ q(V, {
					spacing: 1.5,
					sx: { py: 1 },
					children: [/* @__PURE__ */ q(V, {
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
				a === "error" && /* @__PURE__ */ q(E, {
					sx: { py: 1 },
					children: [/* @__PURE__ */ q(V, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						sx: { mb: 1 },
						children: [/* @__PURE__ */ K(Nt, { color: "error" }), /* @__PURE__ */ K(U, {
							variant: "body1",
							fontWeight: 600,
							children: i(ug.installFailed)
						})]
					}), u && /* @__PURE__ */ K(Ie, { error: u })]
				})
			] }),
			/* @__PURE__ */ K(F, { children: /* @__PURE__ */ K(D, {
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
	notInstalled: {
		id: "de.xima.craftercms.plugin.crafterwf.generalTab.notInstalled",
		defaultMessage: "Not installed"
	},
	updateRequired: {
		id: "de.xima.craftercms.plugin.crafterwf.generalTab.updateRequired",
		defaultMessage: "Update required (version {version}, expected {latestVersion})"
	},
	upToDate: {
		id: "de.xima.craftercms.plugin.crafterwf.generalTab.upToDate",
		defaultMessage: "Up to date (version {version})"
	},
	install: {
		id: "de.xima.craftercms.plugin.crafterwf.generalTab.install",
		defaultMessage: "Install"
	},
	update: {
		id: "de.xima.craftercms.plugin.crafterwf.generalTab.update",
		defaultMessage: "Update"
	}
}), pg = ({ onSchemaReady: e }) => {
	let t = cu(), { formatMessage: n } = G(), [r, i] = f(!0), [o, c] = f(null), [l, u] = f(), [p, m] = f(!1), h = d(e);
	h.current = e;
	let g = a(() => {
		t && (i(!0), u(void 0), lp(t).subscribe({
			next: (e) => {
				c(e), i(!1), e.upToDate && h.current?.();
			},
			error(e) {
				console.error(e), i(!1), c(null), u({
					code: e.code,
					message: zd(e, n)
				});
			}
		}));
	}, [t, n]);
	return s(() => {
		g();
	}, [g]), /* @__PURE__ */ q(E, {
		sx: {
			p: 2,
			maxWidth: 720
		},
		children: [
			/* @__PURE__ */ q(V, {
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
					r && /* @__PURE__ */ K(N, { size: 18 }),
					!r && o?.upToDate && /* @__PURE__ */ q(Ze, { children: [/* @__PURE__ */ K(Mt, {
						color: "success",
						fontSize: "small",
						"aria-hidden": !0
					}), /* @__PURE__ */ K(U, {
						variant: "body1",
						component: "span",
						color: "success.main",
						fontWeight: 500,
						children: n(fg.upToDate, { version: o.version })
					})] }),
					!r && o && !o.upToDate && /* @__PURE__ */ q(Ze, { children: [/* @__PURE__ */ K(U, {
						variant: "body1",
						component: "span",
						color: "warning.main",
						fontWeight: 500,
						children: o.installed ? n(fg.updateRequired, {
							version: o.version,
							latestVersion: o.latestVersion
						}) : n(fg.notInstalled)
					}), /* @__PURE__ */ K(D, {
						variant: "contained",
						size: "small",
						onClick: () => m(!0),
						children: n(o.installed ? fg.update : fg.install)
					})] })
				]
			}),
			l && /* @__PURE__ */ K(E, {
				sx: { mt: 2 },
				children: /* @__PURE__ */ K(Ie, { error: l })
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
};
// ../node_modules/@craftercms/studio-ui/hooks/useSpreadState.js
function mg(e, t) {
	return u((t, n) => String(n) === "$RESET$" ? { ...e } : {
		...t,
		...n
	}, e, t);
}
// ../node_modules/@craftercms/studio-ui/utils/object.js
var hg;
function gg(e) {
	return e !== null && e !== hg;
}
// ../node_modules/@craftercms/studio-ui/hooks/useEnhancedDialogState.js
function _g(e) {
	let [t, n] = mg({
		open: !1,
		isMinimized: !1,
		isFullScreen: !1,
		hasPendingChanges: !1,
		isSubmitting: !1,
		...e
	});
	return l(() => {
		let r = () => n({ open: !0 }), i = () => n({ open: !1 }), a = () => n({
			open: !1,
			isMinimized: !1,
			isFullScreen: !1,
			hasPendingChanges: !1,
			isSubmitting: !1,
			...e
		}), o = () => n({ isFullScreen: !0 }), s = () => n({ isFullScreen: !1 }), c = () => n({ isMinimized: !1 }), l = () => n({ isMinimized: !0 }), u = (e) => n({ isSubmitting: e }), d = (e) => n({ hasPendingChanges: e }), f = ({ isSubmitting: e, hasPendingChanges: r }) => {
			(gg(e) && t.isSubmitting !== e || gg(r) && t.hasPendingChanges !== r) && n({
				isSubmitting: e ?? t.isSubmitting,
				hasPendingChanges: r ?? t.hasPendingChanges
			});
		};
		return {
			...t,
			onOpen: r,
			onClose: i,
			onResetState: a,
			onMaximize: c,
			onMinimize: l,
			onFullScreen: o,
			onCancelFullScreen: s,
			onSubmittingChange: u,
			onHasPendingChange: d,
			onSubmittingAndOrPendingChange: f
		};
	}, [n, t]);
}
// src/components/ColorSwatchPicker.tsx
var vg = W({
	color: {
		id: "de.xima.craftercms.plugin.crafterwf.colorSwatchPicker.color",
		defaultMessage: "Color"
	},
	labeledColor: {
		id: "de.xima.craftercms.plugin.crafterwf.colorSwatchPicker.labeledColor",
		defaultMessage: "{label}: {color}"
	}
});
function yg({ swatch: e, selected: t, resolveColor: n, size: r, onSelect: i }) {
	let { formatMessage: a } = G(), o = a(e.label);
	return /* @__PURE__ */ K(E, {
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
var bg = ({ label: e, swatches: t, value: n, onChange: r, resolveColor: i = $p, size: a = 28, variant: o = "menu" }) => {
	let { formatMessage: s } = G(), [c, l] = f(null), u = t.find((e) => e.id === n) ?? t[0], d = s(u.label), p = !!c, m = /* @__PURE__ */ K(E, {
		role: "radiogroup",
		"aria-label": e || s(vg.color),
		sx: {
			display: "flex",
			flexWrap: "wrap",
			gap: 1,
			maxWidth: 320
		},
		children: t.map((e) => /* @__PURE__ */ K(yg, {
			swatch: e,
			selected: n === e.id,
			resolveColor: i,
			size: a,
			onSelect: () => {
				r(e.id), l(null);
			}
		}, e.id))
	});
	return o === "inline" ? /* @__PURE__ */ q(V, {
		spacing: .75,
		children: [e && /* @__PURE__ */ K(U, {
			variant: "caption",
			color: "text.secondary",
			fontWeight: 600,
			children: e
		}), m]
	}) : /* @__PURE__ */ q(Ze, { children: [/* @__PURE__ */ q(D, {
		size: "small",
		variant: "outlined",
		onClick: (e) => l(e.currentTarget),
		"aria-haspopup": "listbox",
		"aria-expanded": p,
		"aria-label": e ? s(vg.labeledColor, {
			label: e,
			color: d
		}) : d,
		sx: {
			minWidth: 0,
			px: 1,
			py: .5,
			textTransform: "none",
			gap: .75,
			flexShrink: 0
		},
		children: [
			/* @__PURE__ */ K(E, {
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
	}), /* @__PURE__ */ K(fe, {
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
// src/eventListeners.ts
function xg(e = "") {
	return {
		contentType: "",
		pathRegex: "",
		packageNamePrefix: "",
		stepId: e
	};
}
function Sg() {
	return `listener-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function Cg(e) {
	return (e ?? []).map((e, t) => ({
		...e,
		clientKey: e.id || `existing-listener-${t}`
	}));
}
// src/utils/contentTypeLabel.ts
function wg(e) {
	let t = e.split("/").filter(Boolean);
	if (t.length === 0) return e;
	let n = t[t.length - 1].replace(/[-_]/g, " "), r = n.charAt(0).toUpperCase() + n.slice(1);
	return t.length > 1 ? `${r} (${t[0].charAt(0).toUpperCase() + t[0].slice(1)})` : r;
}
// src/components/projectTools/WorkflowEventListenersSection.tsx
var Tg = "*", Eg = W({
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
function Dg(e, t) {
	return t.find((t) => t.id === e) || t.find((t) => t.label === e) || {
		id: e,
		label: e.startsWith("/") ? wg(e) : e
	};
}
var Og = ({ steps: e, createListeners: t, editListeners: r, onCreateListenersChange: i, onEditListenersChange: a }) => {
	let o = cu(), { formatMessage: c } = G(), [u, p] = f("create"), [m, h] = f([]), g = e[0]?.id || "", _ = d(i), v = d(a);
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
				let t = Dg(e.contentType, m);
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
	})), [e, c]), b = u === "create" ? t : r, x = u === "create" ? i : a, S = () => {
		x([...b, {
			...xg(g),
			clientKey: Sg()
		}]);
	}, w = (e) => {
		x(b.filter((t, n) => n !== e));
	}, T = (e, t) => {
		x(b.map((n, r) => r === e ? {
			...n,
			...t
		} : n));
	};
	return /* @__PURE__ */ q(V, {
		spacing: 1.5,
		sx: { flexShrink: 0 },
		children: [
			/* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				children: c(Eg.intro)
			}),
			/* @__PURE__ */ q(Te, {
				value: u,
				onChange: (e, t) => p(t),
				children: [/* @__PURE__ */ K(_e, {
					value: "create",
					label: c(Eg.createTab, { count: t.length })
				}), /* @__PURE__ */ K(_e, {
					value: "edit",
					label: c(Eg.editTab, { count: r.length })
				})]
			}),
			/* @__PURE__ */ K(E, {
				sx: {
					display: "flex",
					justifyContent: "flex-end"
				},
				children: /* @__PURE__ */ K(D, {
					size: "small",
					startIcon: /* @__PURE__ */ K(Pt, {}),
					onClick: S,
					children: c(Eg.addListener)
				})
			}),
			/* @__PURE__ */ q(V, {
				spacing: 1.25,
				children: [b.length === 0 && /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					children: c(u === "create" ? Eg.noCreateListeners : Eg.noEditListeners)
				}), b.map((e, t) => /* @__PURE__ */ q(E, {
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
						/* @__PURE__ */ K(C, {
							size: "small",
							options: [{
								id: Tg,
								label: c(Eg.anyContentType)
							}, ...m],
							value: e.contentType ? Dg(e.contentType, m) : {
								id: Tg,
								label: c(Eg.anyContentType)
							},
							onChange: (e, n) => T(t, { contentType: n?.id === Tg ? "" : n?.id || "" }),
							getOptionLabel: (e) => e.label || e.id,
							isOptionEqualToValue: (e, t) => e.id === t.id,
							renderOption: (e, t) => /* @__PURE__ */ n("li", {
								...e,
								key: t.id
							}, /* @__PURE__ */ q(V, {
								spacing: 0,
								children: [/* @__PURE__ */ K(U, {
									variant: "body2",
									children: t.label
								}), t.id !== Tg && t.id !== t.label && /* @__PURE__ */ K(U, {
									variant: "caption",
									color: "text.secondary",
									children: t.id
								})]
							})),
							renderInput: (e) => /* @__PURE__ */ K(Ee, {
								...e,
								label: c(Eg.contentType)
							})
						}),
						/* @__PURE__ */ K(Ee, {
							size: "small",
							label: c(Eg.pathRegex),
							placeholder: "^/site/website/.*",
							value: e.pathRegex,
							onChange: (e) => T(t, { pathRegex: e.target.value }),
							helperText: c(Eg.pathRegexHelper)
						}),
						/* @__PURE__ */ K(Ee, {
							size: "small",
							label: c(Eg.packageNamePrefix),
							required: !0,
							value: e.packageNamePrefix,
							onChange: (e) => T(t, { packageNamePrefix: e.target.value }),
							helperText: c(Eg.packageNamePrefixHelper)
						}),
						/* @__PURE__ */ q(L, {
							size: "small",
							required: !0,
							children: [/* @__PURE__ */ K(ae, {
								id: `listener-step-${e.clientKey}`,
								children: c(Eg.targetStep)
							}), /* @__PURE__ */ K(he, {
								labelId: `listener-step-${e.clientKey}`,
								label: c(Eg.targetStep),
								value: e.stepId || "",
								onChange: (e) => T(t, { stepId: e.target.value }),
								children: y.map((e) => /* @__PURE__ */ K(ue, {
									value: e.id,
									children: e.name
								}, e.id))
							})]
						}),
						/* @__PURE__ */ K(z, {
							"aria-label": c(Eg.removeListener),
							onClick: () => w(t),
							sx: { mt: {
								xs: 0,
								md: .5
							} },
							children: /* @__PURE__ */ K($e, {})
						})
					]
				}, e.clientKey))]
			})
		]
	});
}, kg = W({
	dialogTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.dialogTitle",
		defaultMessage: "Step rules: {stepName}"
	},
	responsibleRolesHeading: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.responsibleRolesHeading",
		defaultMessage: "Responsible roles"
	},
	responsibleRolesHint: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.responsibleRolesHint",
		defaultMessage: "Only users with one of these roles can move packages out of this step through the configured transitions. Without a selection, anyone can."
	},
	responsibleRoles: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.responsibleRoles",
		defaultMessage: "Responsible roles"
	},
	selectRoles: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.selectRoles",
		defaultMessage: "Select roles"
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
}), Ag = ({ open: e, stepName: t, responsibleRoles: n, contentRule: r, onClose: i, onClosed: a, onSave: o }) => {
	let { formatMessage: s } = G();
	return /* @__PURE__ */ K(zt, {
		open: e,
		onClose: i,
		onClosed: a,
		maxWidth: "sm",
		title: s(kg.dialogTitle, { stepName: t }),
		children: /* @__PURE__ */ K(jg, {
			responsibleRoles: n,
			contentRule: r,
			onSave: o
		})
	});
}, jg = ({ responsibleRoles: e, contentRule: t, onSave: r, onClose: i }) => {
	let { formatMessage: a } = G(), o = cu(), [c, u] = f(e), [d, p] = f(t.mode), [m, h] = f((t.pathPatterns ?? []).join("\n")), [g, _] = f((t.contentTypes ?? []).join("\n")), [v, y] = f([]), [b, x] = f();
	s(() => {
		let e = pp(o).subscribe({
			next({ roles: e }) {
				y(e ?? []);
			},
			error(e) {
				x({
					code: e.code,
					message: zd(e, a)
				});
			}
		});
		return () => e.unsubscribe();
	}, [o, a]);
	let S = l(() => {
		let t = new Set(v.map((e) => e.toLowerCase()));
		return [...v, ...e.filter((e) => !t.has(e.toLowerCase()))];
	}, [v, e]), w = (e) => e.split(/\r?\n/).map((e) => e.trim()).filter(Boolean);
	return /* @__PURE__ */ q(Ze, { children: [/* @__PURE__ */ K(Bt, { children: /* @__PURE__ */ q(V, {
		spacing: 2.5,
		children: [/* @__PURE__ */ q(E, { children: [
			/* @__PURE__ */ K(U, {
				variant: "subtitle2",
				fontWeight: 600,
				gutterBottom: !0,
				children: a(kg.responsibleRolesHeading)
			}),
			/* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: { mb: 1 },
				children: a(kg.responsibleRolesHint)
			}),
			b && /* @__PURE__ */ K(Ie, { error: b }),
			/* @__PURE__ */ K(C, {
				multiple: !0,
				options: S,
				value: c,
				onChange: (e, t) => u(t),
				isOptionEqualToValue: (e, t) => e.toLowerCase() === t.toLowerCase(),
				renderTags: (e, t) => e.map((e, r) => /* @__PURE__ */ n(M, {
					...t({ index: r }),
					key: e,
					label: e,
					size: "small"
				})),
				renderInput: (e) => /* @__PURE__ */ K(Ee, {
					...e,
					label: a(kg.responsibleRoles),
					placeholder: a(kg.selectRoles),
					size: "small",
					sx: { mt: 1 }
				})
			})
		] }), /* @__PURE__ */ q(E, { children: [
			/* @__PURE__ */ K(U, {
				variant: "subtitle2",
				fontWeight: 600,
				gutterBottom: !0,
				children: a(kg.contentHeading)
			}),
			/* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: { mb: 1 },
				children: a(kg.contentHint)
			}),
			/* @__PURE__ */ K(L, {
				component: "fieldset",
				variant: "standard",
				children: /* @__PURE__ */ q(me, {
					value: d,
					onChange: (e) => p(e.target.value),
					children: [/* @__PURE__ */ K(R, {
						value: "all",
						control: /* @__PURE__ */ K(B, { size: "small" }),
						label: a(kg.allContent)
					}), /* @__PURE__ */ K(R, {
						value: "any",
						control: /* @__PURE__ */ K(B, { size: "small" }),
						label: a(kg.matchingContentOnly)
					})]
				})
			}),
			d === "any" && /* @__PURE__ */ q(V, {
				spacing: 1.5,
				sx: { mt: 1 },
				children: [/* @__PURE__ */ K(Ee, {
					label: a(kg.pathPatterns),
					value: m,
					onChange: (e) => h(e.target.value),
					multiline: !0,
					minRows: 3,
					placeholder: "/site/website/**\n/static-assets/images/**",
					helperText: a(kg.pathPatternsHelp),
					fullWidth: !0,
					size: "small"
				}), /* @__PURE__ */ K(Ee, {
					label: a(kg.contentTypes),
					value: g,
					onChange: (e) => _(e.target.value),
					multiline: !0,
					minRows: 2,
					placeholder: "/page/home\n/component/hero",
					helperText: a(kg.contentTypesHelp),
					fullWidth: !0,
					size: "small"
				})]
			})
		] })]
	}) }), /* @__PURE__ */ q(Vt, { children: [/* @__PURE__ */ K(Ut, {
		onClick: i,
		children: a(Z.cancel)
	}), /* @__PURE__ */ K(Ht, {
		onClick: () => {
			r(c, {
				mode: d,
				pathPatterns: d === "all" ? [] : w(m),
				contentTypes: d === "all" ? [] : w(g)
			}), i?.();
		},
		children: a(kg.apply)
	})] })] });
};
// ../node_modules/classcat/index.js
function Mg(e) {
	if (typeof e == "string" || typeof e == "number") return "" + e;
	let t = "";
	if (Array.isArray(e)) for (let n = 0, r; n < e.length; n++) (r = Mg(e[n])) !== "" && (t += (t && " ") + r);
	else for (let n in e) e[n] && (t += (t && " ") + n);
	return t;
}
// ../node_modules/d3-dispatch/dist/d3-dispatch.mjs
var Ng = { value: () => {} };
function Pg() {
	for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
		if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw Error("illegal type: " + r);
		n[r] = [];
	}
	return new Fg(n);
}
function Fg(e) {
	this._ = e;
}
function Ig(e, t) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var n = "", r = e.indexOf(".");
		if (r >= 0 && (n = e.slice(r + 1), e = e.slice(0, r)), e && !t.hasOwnProperty(e)) throw Error("unknown type: " + e);
		return {
			type: e,
			name: n
		};
	});
}
Fg.prototype = Pg.prototype = {
	constructor: Fg,
	on: function(e, t) {
		var n = this._, r = Ig(e + "", n), i, a = -1, o = r.length;
		if (arguments.length < 2) {
			for (; ++a < o;) if ((i = (e = r[a]).type) && (i = Lg(n[i], e.name))) return i;
		} else {
			if (t != null && typeof t != "function") throw Error("invalid callback: " + t);
			for (; ++a < o;) if (i = (e = r[a]).type) n[i] = Rg(n[i], e.name, t);
			else if (t == null) for (i in n) n[i] = Rg(n[i], e.name, null);
			return this;
		}
	},
	copy: function() {
		var e = {}, t = this._;
		for (var n in t) e[n] = t[n].slice();
		return new Fg(e);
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
function Lg(e, t) {
	for (var n = 0, r = e.length, i; n < r; ++n) if ((i = e[n]).name === t) return i.value;
}
function Rg(e, t, n) {
	for (var r = 0, i = e.length; r < i; ++r) if (e[r].name === t) {
		e[r] = Ng, e = e.slice(0, r).concat(e.slice(r + 1));
		break;
	}
	return n != null && e.push({
		name: t,
		value: n
	}), e;
}
// ../node_modules/d3-selection/dist/d3-selection.mjs
var zg = "http://www.w3.org/1999/xhtml", Bg = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: zg,
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
function Vg(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Bg.hasOwnProperty(t) ? {
		space: Bg[t],
		local: e
	} : e;
}
function Hg(e) {
	return function() {
		var t = this.ownerDocument, n = this.namespaceURI;
		return n === zg && t.documentElement.namespaceURI === zg ? t.createElement(e) : t.createElementNS(n, e);
	};
}
function Ug(e) {
	return function() {
		return this.ownerDocument.createElementNS(e.space, e.local);
	};
}
function Wg(e) {
	var t = Vg(e);
	return (t.local ? Ug : Hg)(t);
}
function Gg() {}
function Kg(e) {
	return e == null ? Gg : function() {
		return this.querySelector(e);
	};
}
function qg(e) {
	typeof e != "function" && (e = Kg(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
	return new F1(r, this._parents);
}
function Jg(e) {
	return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Yg() {
	return [];
}
function Xg(e) {
	return e == null ? Yg : function() {
		return this.querySelectorAll(e);
	};
}
function Zg(e) {
	return function() {
		return Jg(e.apply(this, arguments));
	};
}
function Qg(e) {
	e = typeof e == "function" ? Zg(e) : Xg(e);
	for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
	return new F1(r, i);
}
function $g(e) {
	return function() {
		return this.matches(e);
	};
}
function e_(e) {
	return function(t) {
		return t.matches(e);
	};
}
var t_ = Array.prototype.find;
function n_(e) {
	return function() {
		return t_.call(this.children, e);
	};
}
function r_() {
	return this.firstElementChild;
}
function i_(e) {
	return this.select(e == null ? r_ : n_(typeof e == "function" ? e : e_(e)));
}
var a_ = Array.prototype.filter;
function o_() {
	return Array.from(this.children);
}
function s_(e) {
	return function() {
		return a_.call(this.children, e);
	};
}
function c_(e) {
	return this.selectAll(e == null ? o_ : s_(typeof e == "function" ? e : e_(e)));
}
function l_(e) {
	typeof e != "function" && (e = $g(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new F1(r, this._parents);
}
function u_(e) {
	return Array(e.length);
}
function d_() {
	return new F1(this._enter || this._groups.map(u_), this._parents);
}
function f_(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
f_.prototype = {
	constructor: f_,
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
function p_(e) {
	return function() {
		return e;
	};
}
function m_(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new f_(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function h_(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new f_(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function g_(e) {
	return e.__data__;
}
function __(e, t) {
	if (!arguments.length) return Array.from(this, g_);
	var n = t ? h_ : m_, r = this._parents, i = this._groups;
	typeof e != "function" && (e = p_(e));
	for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
		var u = r[l], d = i[l], f = d.length, p = v_(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
		n(u, d, h, g, c[l] = Array(f), p, t);
		for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
			for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
			y._next = b || null;
		}
	}
	return o = new F1(o, r), o._enter = s, o._exit = c, o;
}
function v_(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function y_() {
	return new F1(this._exit || this._groups.map(u_), this._parents);
}
function b_(e, t, n) {
	var r = this.enter(), i = this, a = this.exit();
	return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
}
function x_(e) {
	for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
	for (; c < i; ++c) s[c] = n[c];
	return new F1(s, this._parents);
}
function S_() {
	for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
	return this;
}
function C_(e) {
	e ||= w_;
	function t(t, n) {
		return t && n ? e(t.__data__, n.__data__) : !t - !n;
	}
	for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
		for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
		c.sort(t);
	}
	return new F1(i, this._parents).order();
}
function w_(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function T_() {
	var e = arguments[0];
	return arguments[0] = this, e.apply(null, arguments), this;
}
function E_() {
	return Array.from(this);
}
function D_() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
		var o = r[i];
		if (o) return o;
	}
	return null;
}
function O_() {
	let e = 0;
	for (let t of this) ++e;
	return e;
}
function k_() {
	return !this.node();
}
function A_(e) {
	for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
	return this;
}
function j_(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function M_(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function N_(e, t) {
	return function() {
		this.setAttribute(e, t);
	};
}
function P_(e, t) {
	return function() {
		this.setAttributeNS(e.space, e.local, t);
	};
}
function F_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
	};
}
function I_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
	};
}
function L_(e, t) {
	var n = Vg(e);
	if (arguments.length < 2) {
		var r = this.node();
		return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
	}
	return this.each((t == null ? n.local ? M_ : j_ : typeof t == "function" ? n.local ? I_ : F_ : n.local ? P_ : N_)(n, t));
}
function R_(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function z_(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function B_(e, t, n) {
	return function() {
		this.style.setProperty(e, t, n);
	};
}
function V_(e, t, n) {
	return function() {
		var r = t.apply(this, arguments);
		r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
	};
}
function H_(e, t, n) {
	return arguments.length > 1 ? this.each((t == null ? z_ : typeof t == "function" ? V_ : B_)(e, t, n ?? "")) : U_(this.node(), e);
}
function U_(e, t) {
	return e.style.getPropertyValue(t) || R_(e).getComputedStyle(e, null).getPropertyValue(t);
}
function W_(e) {
	return function() {
		delete this[e];
	};
}
function G_(e, t) {
	return function() {
		this[e] = t;
	};
}
function K_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? delete this[e] : this[e] = n;
	};
}
function q_(e, t) {
	return arguments.length > 1 ? this.each((t == null ? W_ : typeof t == "function" ? K_ : G_)(e, t)) : this.node()[e];
}
function J_(e) {
	return e.trim().split(/^|\s+/);
}
function Y_(e) {
	return e.classList || new X_(e);
}
function X_(e) {
	this._node = e, this._names = J_(e.getAttribute("class") || "");
}
X_.prototype = {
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
function Z_(e, t) {
	for (var n = Y_(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function Q_(e, t) {
	for (var n = Y_(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function $_(e) {
	return function() {
		Z_(this, e);
	};
}
function e1(e) {
	return function() {
		Q_(this, e);
	};
}
function t1(e, t) {
	return function() {
		(t.apply(this, arguments) ? Z_ : Q_)(this, e);
	};
}
function n1(e, t) {
	var n = J_(e + "");
	if (arguments.length < 2) {
		for (var r = Y_(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
		return !0;
	}
	return this.each((typeof t == "function" ? t1 : t ? $_ : e1)(n, t));
}
function r1() {
	this.textContent = "";
}
function i1(e) {
	return function() {
		this.textContent = e;
	};
}
function a1(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.textContent = t ?? "";
	};
}
function o1(e) {
	return arguments.length ? this.each(e == null ? r1 : (typeof e == "function" ? a1 : i1)(e)) : this.node().textContent;
}
function s1() {
	this.innerHTML = "";
}
function c1(e) {
	return function() {
		this.innerHTML = e;
	};
}
function l1(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.innerHTML = t ?? "";
	};
}
function u1(e) {
	return arguments.length ? this.each(e == null ? s1 : (typeof e == "function" ? l1 : c1)(e)) : this.node().innerHTML;
}
function d1() {
	this.nextSibling && this.parentNode.appendChild(this);
}
function f1() {
	return this.each(d1);
}
function p1() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function m1() {
	return this.each(p1);
}
function h1(e) {
	var t = typeof e == "function" ? e : Wg(e);
	return this.select(function() {
		return this.appendChild(t.apply(this, arguments));
	});
}
function g1() {
	return null;
}
function _1(e, t) {
	var n = typeof e == "function" ? e : Wg(e), r = t == null ? g1 : typeof t == "function" ? t : Kg(t);
	return this.select(function() {
		return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
	});
}
function v1() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
function y1() {
	return this.each(v1);
}
function b1() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function x1() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function S1(e) {
	return this.select(e ? x1 : b1);
}
function C1(e) {
	return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function w1(e) {
	return function(t) {
		e.call(this, t, this.__data__);
	};
}
function T1(e) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var t = "", n = e.indexOf(".");
		return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
			type: e,
			name: t
		};
	});
}
function E1(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function D1(e, t, n) {
	return function() {
		var r = this.__on, i, a = w1(t);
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
function O1(e, t, n) {
	var r = T1(e + ""), i, a = r.length, o;
	if (arguments.length < 2) {
		var s = this.node().__on;
		if (s) {
			for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
		}
	} else {
		for (s = t ? D1 : E1, i = 0; i < a; ++i) this.each(s(r[i], t, n));
		return this;
	}
}
function k1(e, t, n) {
	var r = R_(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function A1(e, t) {
	return function() {
		return k1(this, e, t);
	};
}
function j1(e, t) {
	return function() {
		return k1(this, e, t.apply(this, arguments));
	};
}
function M1(e, t) {
	return this.each((typeof t == "function" ? j1 : A1)(e, t));
}
function* N1() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
}
var P1 = [null];
function F1(e, t) {
	this._groups = e, this._parents = t;
}
function I1() {
	return new F1([[document.documentElement]], P1);
}
function L1() {
	return this;
}
F1.prototype = I1.prototype = {
	constructor: F1,
	select: qg,
	selectAll: Qg,
	selectChild: i_,
	selectChildren: c_,
	filter: l_,
	data: __,
	enter: d_,
	exit: y_,
	join: b_,
	merge: x_,
	selection: L1,
	order: S_,
	sort: C_,
	call: T_,
	nodes: E_,
	node: D_,
	size: O_,
	empty: k_,
	each: A_,
	attr: L_,
	style: H_,
	property: q_,
	classed: n1,
	text: o1,
	html: u1,
	raise: f1,
	lower: m1,
	append: h1,
	insert: _1,
	remove: y1,
	clone: S1,
	datum: C1,
	on: O1,
	dispatch: M1,
	[Symbol.iterator]: N1
};
function R1(e) {
	return typeof e == "string" ? new F1([[document.querySelector(e)]], [document.documentElement]) : new F1([[e]], P1);
}
var z1 = 0;
function B1() {
	return new V1();
}
function V1() {
	this._ = "@" + (++z1).toString(36);
}
V1.prototype = B1.prototype = {
	constructor: V1,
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
function H1(e) {
	let t;
	for (; t = e.sourceEvent;) e = t;
	return e;
}
function U1(e, t) {
	if (e = H1(e), t === void 0 && (t = e.currentTarget), t) {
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
// ../node_modules/d3-drag/dist/d3-drag.mjs
var W1 = { passive: !1 }, G1 = {
	capture: !0,
	passive: !1
};
function K1(e) {
	e.stopImmediatePropagation();
}
function q1(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function J1(e) {
	var t = e.document.documentElement, n = R1(e).on("dragstart.drag", q1, G1);
	"onselectstart" in t ? n.on("selectstart.drag", q1, G1) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Y1(e, t) {
	var n = e.document.documentElement, r = R1(e).on("dragstart.drag", null);
	t && (r.on("click.drag", q1, G1), setTimeout(function() {
		r.on("click.drag", null);
	}, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
var X1 = (e) => () => e;
function Z1(e, { sourceEvent: t, subject: n, target: r, identifier: i, active: a, x: o, y: s, dx: c, dy: l, dispatch: u }) {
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
Z1.prototype.on = function() {
	var e = this._.on.apply(this._, arguments);
	return e === this._ ? this : e;
};
function Q1(e) {
	return !e.ctrlKey && !e.button;
}
function $1() {
	return this.parentNode;
}
function e0(e, t) {
	return t ?? {
		x: e.x,
		y: e.y
	};
}
function t0() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function n0() {
	var e = Q1, t = $1, n = e0, r = t0, i = {}, a = Pg("start", "drag", "end"), o = 0, s, c, l, u, d = 0;
	function f(e) {
		e.on("mousedown.drag", p).filter(r).on("touchstart.drag", g).on("touchmove.drag", _, W1).on("touchend.drag touchcancel.drag", v).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	function p(n, r) {
		if (!u && e.call(this, n, r)) {
			var i = y(this, t.call(this, n, r), n, r, "mouse");
			i && (R1(n.view).on("mousemove.drag", m, G1).on("mouseup.drag", h, G1), J1(n.view), K1(n), l = !1, s = n.clientX, c = n.clientY, i("start", n));
		}
	}
	function m(e) {
		if (q1(e), !l) {
			var t = e.clientX - s, n = e.clientY - c;
			l = t * t + n * n > d;
		}
		i.mouse("drag", e);
	}
	function h(e) {
		R1(e.view).on("mousemove.drag mouseup.drag", null), Y1(e.view, l), q1(e), i.mouse("end", e);
	}
	function g(n, r) {
		if (e.call(this, n, r)) for (var i = n.changedTouches, a = t.call(this, n, r), o = i.length, s = 0, c; s < o; ++s) (c = y(this, a, n, r, i[s].identifier, i[s])) && (K1(n), c("start", n, i[s]));
	}
	function _(e) {
		for (var t = e.changedTouches, n = t.length, r = 0, a; r < n; ++r) (a = i[t[r].identifier]) && (q1(e), a("drag", e, t[r]));
	}
	function v(e) {
		var t = e.changedTouches, n = t.length, r, a;
		for (u && clearTimeout(u), u = setTimeout(function() {
			u = null;
		}, 500), r = 0; r < n; ++r) (a = i[t[r].identifier]) && (K1(e), a("end", e, t[r]));
	}
	function y(e, t, r, s, c, l) {
		var u = a.copy(), d = U1(l || r, t), p, m, h;
		if ((h = n.call(e, new Z1("beforestart", {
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
				case "drag": d = U1(l || a, t), _ = o;
			}
			u.call(r, e, new Z1(r, {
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
		return arguments.length ? (e = typeof t == "function" ? t : X1(!!t), f) : e;
	}, f.container = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : X1(e), f) : t;
	}, f.subject = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : X1(e), f) : n;
	}, f.touchable = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : X1(!!e), f) : r;
	}, f.on = function() {
		var e = a.on.apply(a, arguments);
		return e === a ? f : e;
	}, f.clickDistance = function(e) {
		return arguments.length ? (d = (e = +e) * e, f) : Math.sqrt(d);
	}, f;
}
// ../node_modules/d3-color/dist/d3-color.mjs
function r0(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function i0(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
function a0() {}
var o0 = .7, s0 = 1 / o0, c0 = "\\s*([+-]?\\d+)\\s*", l0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", u0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", d0 = /^#([0-9a-f]{3,8})$/, f0 = RegExp(`^rgb\\(${c0},${c0},${c0}\\)$`), p0 = RegExp(`^rgb\\(${u0},${u0},${u0}\\)$`), m0 = RegExp(`^rgba\\(${c0},${c0},${c0},${l0}\\)$`), h0 = RegExp(`^rgba\\(${u0},${u0},${u0},${l0}\\)$`), g0 = RegExp(`^hsl\\(${l0},${u0},${u0}\\)$`), _0 = RegExp(`^hsla\\(${l0},${u0},${u0},${l0}\\)$`), v0 = {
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
r0(a0, C0, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: y0,
	formatHex: y0,
	formatHex8: b0,
	formatHsl: x0,
	formatRgb: S0,
	toString: S0
});
function y0() {
	return this.rgb().formatHex();
}
function b0() {
	return this.rgb().formatHex8();
}
function x0() {
	return I0(this).formatHsl();
}
function S0() {
	return this.rgb().formatRgb();
}
function C0(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = d0.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? w0(t) : n === 3 ? new O0(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? T0(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? T0(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = f0.exec(e)) ? new O0(t[1], t[2], t[3], 1) : (t = p0.exec(e)) ? new O0(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = m0.exec(e)) ? T0(t[1], t[2], t[3], t[4]) : (t = h0.exec(e)) ? T0(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = g0.exec(e)) ? F0(t[1], t[2] / 100, t[3] / 100, 1) : (t = _0.exec(e)) ? F0(t[1], t[2] / 100, t[3] / 100, t[4]) : v0.hasOwnProperty(e) ? w0(v0[e]) : e === "transparent" ? new O0(NaN, NaN, NaN, 0) : null;
}
function w0(e) {
	return new O0(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function T0(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new O0(e, t, n, r);
}
function E0(e) {
	return e instanceof a0 || (e = C0(e)), e ? (e = e.rgb(), new O0(e.r, e.g, e.b, e.opacity)) : new O0();
}
function D0(e, t, n, r) {
	return arguments.length === 1 ? E0(e) : new O0(e, t, n, r ?? 1);
}
function O0(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
r0(O0, D0, i0(a0, {
	brighter(e) {
		return e = e == null ? s0 : s0 ** +e, new O0(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? o0 : o0 ** +e, new O0(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new O0(N0(this.r), N0(this.g), N0(this.b), M0(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: k0,
	formatHex: k0,
	formatHex8: A0,
	formatRgb: j0,
	toString: j0
}));
function k0() {
	return `#${P0(this.r)}${P0(this.g)}${P0(this.b)}`;
}
function A0() {
	return `#${P0(this.r)}${P0(this.g)}${P0(this.b)}${P0((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function j0() {
	let e = M0(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${N0(this.r)}, ${N0(this.g)}, ${N0(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function M0(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function N0(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function P0(e) {
	return e = N0(e), (e < 16 ? "0" : "") + e.toString(16);
}
function F0(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new R0(e, t, n, r);
}
function I0(e) {
	if (e instanceof R0) return new R0(e.h, e.s, e.l, e.opacity);
	if (e instanceof a0 || (e = C0(e)), !e) return new R0();
	if (e instanceof R0) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new R0(o, s, c, e.opacity);
}
function L0(e, t, n, r) {
	return arguments.length === 1 ? I0(e) : new R0(e, t, n, r ?? 1);
}
function R0(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
r0(R0, L0, i0(a0, {
	brighter(e) {
		return e = e == null ? s0 : s0 ** +e, new R0(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? o0 : o0 ** +e, new R0(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new O0(V0(e >= 240 ? e - 240 : e + 120, i, r), V0(e, i, r), V0(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new R0(z0(this.h), B0(this.s), B0(this.l), M0(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = M0(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${z0(this.h)}, ${B0(this.s) * 100}%, ${B0(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function z0(e) {
	return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function B0(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function V0(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
var H0 = Math.PI / 180, U0 = 180 / Math.PI, W0 = 18, G0 = .96422, K0 = 1, q0 = .82521, J0 = 4 / 29, Y0 = 6 / 29, X0 = 3 * Y0 * Y0, Z0 = Y0 * Y0 * Y0;
function Q0(e) {
	if (e instanceof ev) return new ev(e.l, e.a, e.b, e.opacity);
	if (e instanceof sv) return cv(e);
	e instanceof O0 || (e = E0(e));
	var t = iv(e.r), n = iv(e.g), r = iv(e.b), i = tv((.2225045 * t + .7168786 * n + .0606169 * r) / K0), a, o;
	return t === n && n === r ? a = o = i : (a = tv((.4360747 * t + .3850649 * n + .1430804 * r) / G0), o = tv((.0139322 * t + .0971045 * n + .7141733 * r) / q0)), new ev(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity);
}
function $0(e, t, n, r) {
	return arguments.length === 1 ? Q0(e) : new ev(e, t, n, r ?? 1);
}
function ev(e, t, n, r) {
	this.l = +e, this.a = +t, this.b = +n, this.opacity = +r;
}
r0(ev, $0, i0(a0, {
	brighter(e) {
		return new ev(this.l + W0 * (e ?? 1), this.a, this.b, this.opacity);
	},
	darker(e) {
		return new ev(this.l - W0 * (e ?? 1), this.a, this.b, this.opacity);
	},
	rgb() {
		var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, n = isNaN(this.b) ? e : e - this.b / 200;
		return t = G0 * nv(t), e = K0 * nv(e), n = q0 * nv(n), new O0(rv(3.1338561 * t - 1.6168667 * e - .4906146 * n), rv(-.9787684 * t + 1.9161415 * e + .033454 * n), rv(.0719453 * t - .2289914 * e + 1.4052427 * n), this.opacity);
	}
}));
function tv(e) {
	return e > Z0 ? e ** (1 / 3) : e / X0 + J0;
}
function nv(e) {
	return e > Y0 ? e * e * e : X0 * (e - J0);
}
function rv(e) {
	return 255 * (e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055);
}
function iv(e) {
	return (e /= 255) <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function av(e) {
	if (e instanceof sv) return new sv(e.h, e.c, e.l, e.opacity);
	if (e instanceof ev || (e = Q0(e)), e.a === 0 && e.b === 0) return new sv(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
	var t = Math.atan2(e.b, e.a) * U0;
	return new sv(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function ov(e, t, n, r) {
	return arguments.length === 1 ? av(e) : new sv(e, t, n, r ?? 1);
}
function sv(e, t, n, r) {
	this.h = +e, this.c = +t, this.l = +n, this.opacity = +r;
}
function cv(e) {
	if (isNaN(e.h)) return new ev(e.l, 0, 0, e.opacity);
	var t = e.h * H0;
	return new ev(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
r0(sv, ov, i0(a0, {
	brighter(e) {
		return new sv(this.h, this.c, this.l + W0 * (e ?? 1), this.opacity);
	},
	darker(e) {
		return new sv(this.h, this.c, this.l - W0 * (e ?? 1), this.opacity);
	},
	rgb() {
		return cv(this).rgb();
	}
}));
var lv = -.14861, uv = 1.78277, dv = -.29227, fv = -.90649, pv = 1.97294, mv = pv * fv, hv = pv * uv, gv = uv * dv - fv * lv;
function _v(e) {
	if (e instanceof yv) return new yv(e.h, e.s, e.l, e.opacity);
	e instanceof O0 || (e = E0(e));
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = (gv * r + mv * t - hv * n) / (gv + mv - hv), a = r - i, o = (pv * (n - i) - dv * a) / fv, s = Math.sqrt(o * o + a * a) / (pv * i * (1 - i)), c = s ? Math.atan2(o, a) * U0 - 120 : NaN;
	return new yv(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function vv(e, t, n, r) {
	return arguments.length === 1 ? _v(e) : new yv(e, t, n, r ?? 1);
}
function yv(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
r0(yv, vv, i0(a0, {
	brighter(e) {
		return e = e == null ? s0 : s0 ** +e, new yv(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? o0 : o0 ** +e, new yv(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = isNaN(this.h) ? 0 : (this.h + 120) * H0, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e), i = Math.sin(e);
		return new O0(255 * (t + n * (lv * r + uv * i)), 255 * (t + n * (dv * r + fv * i)), 255 * (t + pv * r * n), this.opacity);
	}
}));
var bv = (e) => () => e;
function xv(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function Sv(e, t, n) {
	return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
		return (e + r * t) ** +n;
	};
}
function Cv(e, t) {
	var n = t - e;
	return n ? xv(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : bv(isNaN(e) ? t : e);
}
function wv(e) {
	return (e = +e) == 1 ? Tv : function(t, n) {
		return n - t ? Sv(t, n, e) : bv(isNaN(t) ? n : t);
	};
}
function Tv(e, t) {
	var n = t - e;
	return n ? xv(e, n) : bv(isNaN(e) ? t : e);
}
var Ev = (function e(t) {
	var n = wv(t);
	function r(e, t) {
		var r = n((e = D0(e)).r, (t = D0(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = Tv(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
function Dv(e, t) {
	t ||= [];
	var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), i;
	return function(a) {
		for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
		return r;
	};
}
function Ov(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function kv(e, t) {
	for (var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, i = Array(r), a = Array(n), o = 0; o < r; ++o) i[o] = Rv(e[o], t[o]);
	for (; o < n; ++o) a[o] = t[o];
	return function(e) {
		for (o = 0; o < r; ++o) a[o] = i[o](e);
		return a;
	};
}
function Av(e, t) {
	var n = /* @__PURE__ */ new Date();
	return e = +e, t = +t, function(r) {
		return n.setTime(e * (1 - r) + t * r), n;
	};
}
function jv(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
function Mv(e, t) {
	var n = {}, r = {}, i;
	for (i in typeof e == "object" && e || (e = {}), typeof t == "object" && t || (t = {}), t) i in e ? n[i] = Rv(e[i], t[i]) : r[i] = t[i];
	return function(e) {
		for (i in n) r[i] = n[i](e);
		return r;
	};
}
var Nv = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Pv = new RegExp(Nv.source, "g");
function Fv(e) {
	return function() {
		return e;
	};
}
function Iv(e) {
	return function(t) {
		return e(t) + "";
	};
}
function Lv(e, t) {
	var n = Nv.lastIndex = Pv.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = Nv.exec(e)) && (i = Pv.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: jv(r, i)
	})), n = Pv.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? Iv(c[0].x) : Fv(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
function Rv(e, t) {
	var n = typeof t, r;
	return t == null || n === "boolean" ? bv(t) : (n === "number" ? jv : n === "string" ? (r = C0(t)) ? (t = r, Ev) : Lv : t instanceof C0 ? Ev : t instanceof Date ? Av : Ov(t) ? Dv : Array.isArray(t) ? kv : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Mv : jv)(e, t);
}
var zv = 180 / Math.PI, Bv = {
	translateX: 0,
	translateY: 0,
	rotate: 0,
	skewX: 0,
	scaleX: 1,
	scaleY: 1
};
function Vv(e, t, n, r, i, a) {
	var o, s, c;
	return (o = Math.sqrt(e * e + t * t)) && (e /= o, t /= o), (c = e * n + t * r) && (n -= e * c, r -= t * c), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, c /= s), e * r < t * n && (e = -e, t = -t, c = -c, o = -o), {
		translateX: i,
		translateY: a,
		rotate: Math.atan2(t, e) * zv,
		skewX: Math.atan(c) * zv,
		scaleX: o,
		scaleY: s
	};
}
var Hv;
function Uv(e) {
	let t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
	return t.isIdentity ? Bv : Vv(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Wv(e) {
	return e == null || (Hv ||= document.createElementNS("http://www.w3.org/2000/svg", "g"), Hv.setAttribute("transform", e), !(e = Hv.transform.baseVal.consolidate())) ? Bv : (e = e.matrix, Vv(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Gv(e, t, n, r) {
	function i(e) {
		return e.length ? e.pop() + " " : "";
	}
	function a(e, r, i, a, o, s) {
		if (e !== i || r !== a) {
			var c = o.push("translate(", null, t, null, n);
			s.push({
				i: c - 4,
				x: jv(e, i)
			}, {
				i: c - 2,
				x: jv(r, a)
			});
		} else (i || a) && o.push("translate(" + i + t + a + n);
	}
	function o(e, t, n, a) {
		e === t ? t && n.push(i(n) + "rotate(" + t + r) : (e - t > 180 ? t += 360 : t - e > 180 && (e += 360), a.push({
			i: n.push(i(n) + "rotate(", null, r) - 2,
			x: jv(e, t)
		}));
	}
	function s(e, t, n, a) {
		e === t ? t && n.push(i(n) + "skewX(" + t + r) : a.push({
			i: n.push(i(n) + "skewX(", null, r) - 2,
			x: jv(e, t)
		});
	}
	function c(e, t, n, r, a, o) {
		if (e !== n || t !== r) {
			var s = a.push(i(a) + "scale(", null, ",", null, ")");
			o.push({
				i: s - 4,
				x: jv(e, n)
			}, {
				i: s - 2,
				x: jv(t, r)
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
var Kv = Gv(Uv, "px, ", "px)", "deg)"), qv = Gv(Wv, ", ", ")", ")"), Jv = 1e-12;
function Yv(e) {
	return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Xv(e) {
	return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Zv(e) {
	return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Qv = (function e(t, n, r) {
	function i(e, i) {
		var a = e[0], o = e[1], s = e[2], c = i[0], l = i[1], u = i[2], d = c - a, f = l - o, p = d * d + f * f, m, h;
		if (p < Jv) h = Math.log(u / s) / t, m = function(e) {
			return [
				a + e * d,
				o + e * f,
				s * Math.exp(t * e * h)
			];
		};
		else {
			var g = Math.sqrt(p), _ = (u * u - s * s + r * p) / (2 * s * n * g), v = (u * u - s * s - r * p) / (2 * u * n * g), y = Math.log(Math.sqrt(_ * _ + 1) - _);
			h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t, m = function(e) {
				var r = e * h, i = Yv(y), c = s / (n * g) * (i * Zv(t * r + y) - Xv(y));
				return [
					a + c * d,
					o + c * f,
					s * i / Yv(t * r + y)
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
function $v(e) {
	return (function t(n) {
		n = +n;
		function r(t, r) {
			var i = e((t = vv(t)).h, (r = vv(r)).h), a = Tv(t.s, r.s), o = Tv(t.l, r.l), s = Tv(t.opacity, r.opacity);
			return function(e) {
				return t.h = i(e), t.s = a(e), t.l = o(e ** +n), t.opacity = s(e), t + "";
			};
		}
		return r.gamma = t, r;
	})(1);
}
$v(Cv), $v(Tv);
// ../node_modules/d3-timer/dist/d3-timer.mjs
var ey = 0, ty = 0, ny = 0, ry = 1e3, iy, ay, oy = 0, sy = 0, cy = 0, ly = typeof performance == "object" && performance.now ? performance : Date, uy = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
	setTimeout(e, 17);
};
function dy() {
	return sy ||= (uy(fy), ly.now() + cy);
}
function fy() {
	sy = 0;
}
function py() {
	this._call = this._time = this._next = null;
}
py.prototype = my.prototype = {
	constructor: py,
	restart: function(e, t, n) {
		if (typeof e != "function") throw TypeError("callback is not a function");
		n = (n == null ? dy() : +n) + (t == null ? 0 : +t), !this._next && ay !== this && (ay ? ay._next = this : iy = this, ay = this), this._call = e, this._time = n, yy();
	},
	stop: function() {
		this._call && (this._call = null, this._time = 1e400, yy());
	}
};
function my(e, t, n) {
	var r = new py();
	return r.restart(e, t, n), r;
}
function hy() {
	dy(), ++ey;
	for (var e = iy, t; e;) (t = sy - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
	--ey;
}
function gy() {
	sy = (oy = ly.now()) + cy, ey = ty = 0;
	try {
		hy();
	} finally {
		ey = 0, vy(), sy = 0;
	}
}
function _y() {
	var e = ly.now(), t = e - oy;
	t > ry && (cy -= t, oy = e);
}
function vy() {
	for (var e, t = iy, n, r = 1e400; t;) t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : iy = n);
	ay = e, yy(r);
}
function yy(e) {
	ey || (ty &&= clearTimeout(ty), e - sy > 24 ? (e < 1e400 && (ty = setTimeout(gy, Math.ceil(e - ly.now() - cy) + 1)), ny &&= clearInterval(ny)) : (ny ||= (oy = ly.now(), setInterval(_y, ry)), ey = 1, uy(gy)));
}
function by(e, t, n) {
	var r = new py();
	return t = t == null ? 0 : +t, r.restart((n) => {
		r.stop(), e(n + t);
	}, t, n), r;
}
// ../node_modules/d3-ease/dist/d3-ease.mjs
function xy(e) {
	return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Sy = 3;
(function e(t) {
	t = +t;
	function n(e) {
		return e ** +t;
	}
	return n.exponent = e, n;
})(Sy), (function e(t) {
	t = +t;
	function n(e) {
		return 1 - (1 - e) ** t;
	}
	return n.exponent = e, n;
})(Sy), (function e(t) {
	t = +t;
	function n(e) {
		return ((e *= 2) <= 1 ? e ** +t : 2 - (2 - e) ** t) / 2;
	}
	return n.exponent = e, n;
})(Sy);
function Cy(e) {
	return (2 ** (-10 * e) - .0009765625) * 1.0009775171065494;
}
var wy = 4 / 11;
1 / wy / wy;
var Ty = 1.70158;
(function e(t) {
	t = +t;
	function n(e) {
		return (e = +e) * e * (t * (e - 1) + e);
	}
	return n.overshoot = e, n;
})(Ty), (function e(t) {
	t = +t;
	function n(e) {
		return --e * e * ((e + 1) * t + e) + 1;
	}
	return n.overshoot = e, n;
})(Ty), (function e(t) {
	t = +t;
	function n(e) {
		return ((e *= 2) < 1 ? e * e * ((t + 1) * e - t) : (e -= 2) * e * ((t + 1) * e + t) + 2) / 2;
	}
	return n.overshoot = e, n;
})(Ty);
var Ey = 2 * Math.PI, Dy = 1, Oy = .3;
(function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= Ey);
	function i(e) {
		return t * Cy(- --e) * Math.sin((r - e) / n);
	}
	return i.amplitude = function(t) {
		return e(t, n * Ey);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Dy, Oy), (function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= Ey);
	function i(e) {
		return 1 - t * Cy(e = +e) * Math.sin((e + r) / n);
	}
	return i.amplitude = function(t) {
		return e(t, n * Ey);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Dy, Oy), (function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= Ey);
	function i(e) {
		return ((e = e * 2 - 1) < 0 ? t * Cy(-e) * Math.sin((r - e) / n) : 2 - t * Cy(e) * Math.sin((r + e) / n)) / 2;
	}
	return i.amplitude = function(t) {
		return e(t, n * Ey);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Dy, Oy);
// ../node_modules/d3-transition/dist/d3-transition.mjs
var ky = Pg("start", "end", "cancel", "interrupt"), Ay = [], jy = 0, My = 1, Ny = 2, Py = 3, Fy = 4, Iy = 5, Ly = 6;
function Ry(e, t, n, r, i, a) {
	var o = e.__transition;
	if (!o) e.__transition = {};
	else if (n in o) return;
	Hy(e, n, {
		name: t,
		index: r,
		group: i,
		on: ky,
		tween: Ay,
		time: a.time,
		delay: a.delay,
		duration: a.duration,
		ease: a.ease,
		timer: null,
		state: jy
	});
}
function zy(e, t) {
	var n = Vy(e, t);
	if (n.state > jy) throw Error("too late; already scheduled");
	return n;
}
function By(e, t) {
	var n = Vy(e, t);
	if (n.state > Py) throw Error("too late; already running");
	return n;
}
function Vy(e, t) {
	var n = e.__transition;
	if (!n || !(n = n[t])) throw Error("transition not found");
	return n;
}
function Hy(e, t, n) {
	var r = e.__transition, i;
	r[t] = n, n.timer = my(a, 0, n.time);
	function a(e) {
		n.state = My, n.timer.restart(o, n.delay, n.time), n.delay <= e && o(e - n.delay);
	}
	function o(a) {
		var l, u, d, f;
		if (n.state !== My) return c();
		for (l in r) if (f = r[l], f.name === n.name) {
			if (f.state === Py) return by(o);
			f.state === Fy ? (f.state = Ly, f.timer.stop(), f.on.call("interrupt", e, e.__data__, f.index, f.group), delete r[l]) : +l < t && (f.state = Ly, f.timer.stop(), f.on.call("cancel", e, e.__data__, f.index, f.group), delete r[l]);
		}
		if (by(function() {
			n.state === Py && (n.state = Fy, n.timer.restart(s, n.delay, n.time), s(a));
		}), n.state = Ny, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Ny) {
			for (n.state = Py, i = Array(d = n.tween.length), l = 0, u = -1; l < d; ++l) (f = n.tween[l].value.call(e, e.__data__, n.index, n.group)) && (i[++u] = f);
			i.length = u + 1;
		}
	}
	function s(t) {
		for (var r = t < n.duration ? n.ease.call(null, t / n.duration) : (n.timer.restart(c), n.state = Iy, 1), a = -1, o = i.length; ++a < o;) i[a].call(e, r);
		n.state === Iy && (n.on.call("end", e, e.__data__, n.index, n.group), c());
	}
	function c() {
		for (var i in n.state = Ly, n.timer.stop(), delete r[t], r) return;
		delete e.__transition;
	}
}
function Uy(e, t) {
	var n = e.__transition, r, i, a = !0, o;
	if (n) {
		for (o in t = t == null ? null : t + "", n) (r = n[o]).name === t ? (i = r.state > Ny && r.state < Iy, r.state = Ly, r.timer.stop(), r.on.call(i ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[o]) : a = !1;
		a && delete e.__transition;
	}
}
function Wy(e, t) {
	var n, r;
	return function() {
		var i = By(this, e), a = i.tween;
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
function Gy(e, t, n) {
	var r, i;
	if (typeof n != "function") throw Error();
	return function() {
		var a = By(this, e), o = a.tween;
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
function Ky(e, t) {
	var n = this._id;
	if (e += "", arguments.length < 2) {
		for (var r = Vy(this.node(), n).tween, i = 0, a = r.length, o; i < a; ++i) if ((o = r[i]).name === e) return o.value;
		return null;
	}
	return this.each((t == null ? Wy : Gy)(n, e, t));
}
function qy(e, t, n) {
	var r = e._id;
	return e.each(function() {
		var e = By(this, r);
		(e.value ||= {})[t] = n.apply(this, arguments);
	}), function(e) {
		return Vy(e, r).value[t];
	};
}
function Jy(e, t) {
	var n;
	return (typeof t == "number" ? jv : t instanceof C0 ? Ev : (n = C0(t)) ? (t = n, Ev) : Lv)(e, t);
}
function Yy(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function Xy(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function Zy(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttribute(e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function Qy(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttributeNS(e.space, e.local);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function $y(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttribute(e) : (o = this.getAttribute(e), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function e2(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttributeNS(e.space, e.local) : (o = this.getAttributeNS(e.space, e.local), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function t2(e, t) {
	var n = Vg(e), r = n === "transform" ? qv : Jy;
	return this.attrTween(e, typeof t == "function" ? (n.local ? e2 : $y)(n, r, qy(this, "attr." + e, t)) : t == null ? (n.local ? Xy : Yy)(n) : (n.local ? Qy : Zy)(n, r, t));
}
function n2(e, t) {
	return function(n) {
		this.setAttribute(e, t.call(this, n));
	};
}
function r2(e, t) {
	return function(n) {
		this.setAttributeNS(e.space, e.local, t.call(this, n));
	};
}
function i2(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && r2(e, i)), n;
	}
	return i._value = t, i;
}
function a2(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && n2(e, i)), n;
	}
	return i._value = t, i;
}
function o2(e, t) {
	var n = "attr." + e;
	if (arguments.length < 2) return (n = this.tween(n)) && n._value;
	if (t == null) return this.tween(n, null);
	if (typeof t != "function") throw Error();
	var r = Vg(e);
	return this.tween(n, (r.local ? i2 : a2)(r, t));
}
function s2(e, t) {
	return function() {
		zy(this, e).delay = +t.apply(this, arguments);
	};
}
function c2(e, t) {
	return t = +t, function() {
		zy(this, e).delay = t;
	};
}
function l2(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? s2 : c2)(t, e)) : Vy(this.node(), t).delay;
}
function u2(e, t) {
	return function() {
		By(this, e).duration = +t.apply(this, arguments);
	};
}
function d2(e, t) {
	return t = +t, function() {
		By(this, e).duration = t;
	};
}
function f2(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? u2 : d2)(t, e)) : Vy(this.node(), t).duration;
}
function p2(e, t) {
	if (typeof t != "function") throw Error();
	return function() {
		By(this, e).ease = t;
	};
}
function m2(e) {
	var t = this._id;
	return arguments.length ? this.each(p2(t, e)) : Vy(this.node(), t).ease;
}
function h2(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		if (typeof n != "function") throw Error();
		By(this, e).ease = n;
	};
}
function g2(e) {
	if (typeof e != "function") throw Error();
	return this.each(h2(this._id, e));
}
function _2(e) {
	typeof e != "function" && (e = $g(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new K2(r, this._parents, this._name, this._id);
}
function v2(e) {
	if (e._id !== this._id) throw Error();
	for (var t = this._groups, n = e._groups, r = t.length, i = n.length, a = Math.min(r, i), o = Array(r), s = 0; s < a; ++s) for (var c = t[s], l = n[s], u = c.length, d = o[s] = Array(u), f, p = 0; p < u; ++p) (f = c[p] || l[p]) && (d[p] = f);
	for (; s < r; ++s) o[s] = t[s];
	return new K2(o, this._parents, this._name, this._id);
}
function y2(e) {
	return (e + "").trim().split(/^|\s+/).every(function(e) {
		var t = e.indexOf(".");
		return t >= 0 && (e = e.slice(0, t)), !e || e === "start";
	});
}
function b2(e, t, n) {
	var r, i, a = y2(t) ? zy : By;
	return function() {
		var o = a(this, e), s = o.on;
		s !== r && (i = (r = s).copy()).on(t, n), o.on = i;
	};
}
function x2(e, t) {
	var n = this._id;
	return arguments.length < 2 ? Vy(this.node(), n).on.on(e) : this.each(b2(n, e, t));
}
function S2(e) {
	return function() {
		var t = this.parentNode;
		for (var n in this.__transition) if (+n !== e) return;
		t && t.removeChild(this);
	};
}
function C2() {
	return this.on("end.remove", S2(this._id));
}
function w2(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = Kg(e));
	for (var r = this._groups, i = r.length, a = Array(i), o = 0; o < i; ++o) for (var s = r[o], c = s.length, l = a[o] = Array(c), u, d, f = 0; f < c; ++f) (u = s[f]) && (d = e.call(u, u.__data__, f, s)) && ("__data__" in u && (d.__data__ = u.__data__), l[f] = d, Ry(l[f], t, n, f, l, Vy(u, n)));
	return new K2(a, this._parents, t, n);
}
function T2(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = Xg(e));
	for (var r = this._groups, i = r.length, a = [], o = [], s = 0; s < i; ++s) for (var c = r[s], l = c.length, u, d = 0; d < l; ++d) if (u = c[d]) {
		for (var f = e.call(u, u.__data__, d, c), p, m = Vy(u, n), h = 0, g = f.length; h < g; ++h) (p = f[h]) && Ry(p, t, n, h, f, m);
		a.push(f), o.push(u);
	}
	return new K2(a, o, t, n);
}
var E2 = I1.prototype.constructor;
function D2() {
	return new E2(this._groups, this._parents);
}
function O2(e, t) {
	var n, r, i;
	return function() {
		var a = U_(this, e), o = (this.style.removeProperty(e), U_(this, e));
		return a === o ? null : a === n && o === r ? i : i = t(n = a, r = o);
	};
}
function k2(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function A2(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = U_(this, e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function j2(e, t, n) {
	var r, i, a;
	return function() {
		var o = U_(this, e), s = n(this), c = s + "";
		return s ?? (c = s = (this.style.removeProperty(e), U_(this, e))), o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s));
	};
}
function M2(e, t) {
	var n, r, i, a = "style." + t, o = "end." + a, s;
	return function() {
		var c = By(this, e), l = c.on, u = c.value[a] == null ? s ||= k2(t) : void 0;
		(l !== n || i !== u) && (r = (n = l).copy()).on(o, i = u), c.on = r;
	};
}
function N2(e, t, n) {
	var r = (e += "") == "transform" ? Kv : Jy;
	return t == null ? this.styleTween(e, O2(e, r)).on("end.style." + e, k2(e)) : typeof t == "function" ? this.styleTween(e, j2(e, r, qy(this, "style." + e, t))).each(M2(this._id, e)) : this.styleTween(e, A2(e, r, t), n).on("end.style." + e, null);
}
function P2(e, t, n) {
	return function(r) {
		this.style.setProperty(e, t.call(this, r), n);
	};
}
function F2(e, t, n) {
	var r, i;
	function a() {
		var a = t.apply(this, arguments);
		return a !== i && (r = (i = a) && P2(e, a, n)), r;
	}
	return a._value = t, a;
}
function I2(e, t, n) {
	var r = "style." + (e += "");
	if (arguments.length < 2) return (r = this.tween(r)) && r._value;
	if (t == null) return this.tween(r, null);
	if (typeof t != "function") throw Error();
	return this.tween(r, F2(e, t, n ?? ""));
}
function L2(e) {
	return function() {
		this.textContent = e;
	};
}
function R2(e) {
	return function() {
		var t = e(this);
		this.textContent = t ?? "";
	};
}
function z2(e) {
	return this.tween("text", typeof e == "function" ? R2(qy(this, "text", e)) : L2(e == null ? "" : e + ""));
}
function B2(e) {
	return function(t) {
		this.textContent = e.call(this, t);
	};
}
function V2(e) {
	var t, n;
	function r() {
		var r = e.apply(this, arguments);
		return r !== n && (t = (n = r) && B2(r)), t;
	}
	return r._value = e, r;
}
function H2(e) {
	var t = "text";
	if (arguments.length < 1) return (t = this.tween(t)) && t._value;
	if (e == null) return this.tween(t, null);
	if (typeof e != "function") throw Error();
	return this.tween(t, V2(e));
}
function U2() {
	for (var e = this._name, t = this._id, n = q2(), r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) if (c = o[l]) {
		var u = Vy(c, t);
		Ry(c, e, n, l, o, {
			time: u.time + u.delay + u.duration,
			delay: 0,
			duration: u.duration,
			ease: u.ease
		});
	}
	return new K2(r, this._parents, e, n);
}
function W2() {
	var e, t, n = this, r = n._id, i = n.size();
	return new Promise(function(a, o) {
		var s = { value: o }, c = { value: function() {
			--i === 0 && a();
		} };
		n.each(function() {
			var n = By(this, r), i = n.on;
			i !== e && (t = (e = i).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(c)), n.on = t;
		}), i === 0 && a();
	});
}
var G2 = 0;
function K2(e, t, n, r) {
	this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function q2() {
	return ++G2;
}
var J2 = I1.prototype;
K2.prototype = {
	constructor: K2,
	select: w2,
	selectAll: T2,
	selectChild: J2.selectChild,
	selectChildren: J2.selectChildren,
	filter: _2,
	merge: v2,
	selection: D2,
	transition: U2,
	call: J2.call,
	nodes: J2.nodes,
	node: J2.node,
	size: J2.size,
	empty: J2.empty,
	each: J2.each,
	on: x2,
	attr: t2,
	attrTween: o2,
	style: N2,
	styleTween: I2,
	text: z2,
	textTween: H2,
	remove: C2,
	tween: Ky,
	delay: l2,
	duration: f2,
	ease: m2,
	easeVarying: g2,
	end: W2,
	[Symbol.iterator]: J2[Symbol.iterator]
};
var Y2 = {
	time: null,
	delay: 0,
	duration: 250,
	ease: xy
};
function X2(e, t) {
	for (var n; !(n = e.__transition) || !(n = n[t]);) if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
	return n;
}
I1.prototype.interrupt = function(e) {
	return this.each(function() {
		Uy(this, e);
	});
}, I1.prototype.transition = function(e) {
	var t, n;
	e instanceof K2 ? (t = e._id, e = e._name) : (t = q2(), (n = Y2).time = dy(), e = e == null ? null : e + "");
	for (var r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && Ry(c, e, t, l, o, n || X2(c, t));
	return new K2(r, this._parents, e, t);
};
// ../node_modules/d3-zoom/dist/d3-zoom.mjs
var Z2 = (e) => () => e;
function Q2(e, { sourceEvent: t, target: n, transform: r, dispatch: i }) {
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
function $2(e, t, n) {
	this.k = e, this.x = t, this.y = n;
}
$2.prototype = {
	constructor: $2,
	scale: function(e) {
		return e === 1 ? this : new $2(this.k * e, this.x, this.y);
	},
	translate: function(e, t) {
		return e === 0 & t === 0 ? this : new $2(this.k, this.x + this.k * e, this.y + this.k * t);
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
var e4 = new $2(1, 0, 0);
t4.prototype = $2.prototype;
function t4(e) {
	for (; !e.__zoom;) if (!(e = e.parentNode)) return e4;
	return e.__zoom;
}
function n4(e) {
	e.stopImmediatePropagation();
}
function r4(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function i4(e) {
	return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function a4() {
	var e = this;
	return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function o4() {
	return this.__zoom || e4;
}
function s4(e) {
	return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * (e.ctrlKey ? 10 : 1);
}
function c4() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function l4(e, t, n) {
	var r = e.invertX(t[0][0]) - n[0][0], i = e.invertX(t[1][0]) - n[1][0], a = e.invertY(t[0][1]) - n[0][1], o = e.invertY(t[1][1]) - n[1][1];
	return e.translate(i > r ? (r + i) / 2 : Math.min(0, r) || Math.max(0, i), o > a ? (a + o) / 2 : Math.min(0, a) || Math.max(0, o));
}
function u4() {
	var e = i4, t = a4, n = l4, r = s4, i = c4, a = [0, 1e400], o = [[-1e400, -1e400], [1e400, 1e400]], s = 250, c = Qv, l = Pg("start", "zoom", "end"), u, d, f, p = 500, m = 150, h = 0, g = 10;
	function _(e) {
		e.property("__zoom", o4).on("wheel.zoom", w, { passive: !1 }).on("mousedown.zoom", T).on("dblclick.zoom", E).filter(i).on("touchstart.zoom", D).on("touchmove.zoom", O).on("touchend.zoom touchcancel.zoom", k).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	_.transform = function(e, t, n, r) {
		var i = e.selection ? e.selection() : e;
		i.property("__zoom", o4), e === i ? i.interrupt().each(function() {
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
			return n(e4.translate(c[0], c[1]).scale(s.k).translate(typeof r == "function" ? -r.apply(this, arguments) : -r, typeof i == "function" ? -i.apply(this, arguments) : -i), e, o);
		}, a, s);
	};
	function v(e, t) {
		return t = Math.max(a[0], Math.min(a[1], t)), t === e.k ? e : new $2(t, e.x, e.y);
	}
	function y(e, t, n) {
		var r = t[0] - n[0] * e.k, i = t[1] - n[1] * e.k;
		return r === e.x && i === e.y ? e : new $2(e.k, r, i);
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
					e = new $2(n, l[0] - t[0] * n, l[1] - t[1] * n);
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
			var t = R1(this.that).datum();
			l.call(e, this.that, new Q2(e, {
				sourceEvent: this.sourceEvent,
				target: _,
				transform: this.that.__zoom,
				dispatch: l
			}), t);
		}
	};
	function w(t, ...i) {
		if (!e.apply(this, arguments)) return;
		var s = S(this, i).event(t), c = this.__zoom, l = Math.max(a[0], Math.min(a[1], c.k * 2 ** r.apply(this, arguments))), u = U1(t);
		if (s.wheel) (s.mouse[0][0] !== u[0] || s.mouse[0][1] !== u[1]) && (s.mouse[1] = c.invert(s.mouse[0] = u)), clearTimeout(s.wheel);
		else if (c.k === l) return;
		else s.mouse = [u, c.invert(u)], Uy(this), s.start();
		r4(t), s.wheel = setTimeout(d, m), s.zoom("mouse", n(y(v(c, l), s.mouse[0], s.mouse[1]), s.extent, o));
		function d() {
			s.wheel = null, s.end();
		}
	}
	function T(t, ...r) {
		if (f || !e.apply(this, arguments)) return;
		var i = t.currentTarget, a = S(this, r, !0).event(t), s = R1(t.view).on("mousemove.zoom", d, !0).on("mouseup.zoom", p, !0), c = U1(t, i), l = t.clientX, u = t.clientY;
		J1(t.view), n4(t), a.mouse = [c, this.__zoom.invert(c)], Uy(this), a.start();
		function d(e) {
			if (r4(e), !a.moved) {
				var t = e.clientX - l, r = e.clientY - u;
				a.moved = t * t + r * r > h;
			}
			a.event(e).zoom("mouse", n(y(a.that.__zoom, a.mouse[0] = U1(e, i), a.mouse[1]), a.extent, o));
		}
		function p(e) {
			s.on("mousemove.zoom mouseup.zoom", null), Y1(e.view, a.moved), r4(e), a.event(e).end();
		}
	}
	function E(r, ...i) {
		if (e.apply(this, arguments)) {
			var a = this.__zoom, c = U1(r.changedTouches ? r.changedTouches[0] : r, this), l = a.invert(c), u = a.k * (r.shiftKey ? .5 : 2), d = n(y(v(a, u), c, l), t.apply(this, i), o);
			r4(r), s > 0 ? R1(this).transition().duration(s).call(x, d, c, r) : R1(this).call(_.transform, d, c, r);
		}
	}
	function D(t, ...n) {
		if (e.apply(this, arguments)) {
			var r = t.touches, i = r.length, a = S(this, n, t.changedTouches.length === i).event(t), o, s, c, l;
			for (n4(t), s = 0; s < i; ++s) c = r[s], l = U1(c, this), l = [
				l,
				this.__zoom.invert(l),
				c.identifier
			], a.touch0 ? !a.touch1 && a.touch0[2] !== l[2] && (a.touch1 = l, a.taps = 0) : (a.touch0 = l, o = !0, a.taps = 1 + !!u);
			u &&= clearTimeout(u), o && (a.taps < 2 && (d = l[0], u = setTimeout(function() {
				u = null;
			}, p)), Uy(this), a.start());
		}
	}
	function O(e, ...t) {
		if (this.__zooming) {
			var r = S(this, t).event(e), i = e.changedTouches, a = i.length, s, c, l, u;
			for (r4(e), s = 0; s < a; ++s) c = i[s], l = U1(c, this), r.touch0 && r.touch0[2] === c.identifier ? r.touch0[0] = l : r.touch1 && r.touch1[2] === c.identifier && (r.touch1[0] = l);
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
			for (n4(e), f && clearTimeout(f), f = setTimeout(function() {
				f = null;
			}, p), a = 0; a < i; ++a) o = r[a], n.touch0 && n.touch0[2] === o.identifier ? delete n.touch0 : n.touch1 && n.touch1[2] === o.identifier && delete n.touch1;
			if (n.touch1 && !n.touch0 && (n.touch0 = n.touch1, delete n.touch1), n.touch0) n.touch0[1] = this.__zoom.invert(n.touch0[0]);
			else if (n.end(), n.taps === 2 && (o = U1(o, this), Math.hypot(d[0] - o[0], d[1] - o[1]) < g)) {
				var s = R1(this).on("dblclick.zoom");
				s && s.apply(this, arguments);
			}
		}
	}
	return _.wheelDelta = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : Z2(+e), _) : r;
	}, _.filter = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : Z2(!!t), _) : e;
	}, _.touchable = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : Z2(!!e), _) : i;
	}, _.extent = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : Z2([[+e[0][0], +e[0][1]], [+e[1][0], +e[1][1]]]), _) : t;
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
// ../node_modules/@xyflow/system/dist/esm/index.js
var d4 = {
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
}, f4 = [[-1e400, -1e400], [1e400, 1e400]], p4 = [
	"Enter",
	" ",
	"Escape"
], m4 = {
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
}, h4;
(function(e) {
	e.Strict = "strict", e.Loose = "loose";
})(h4 ||= {});
var g4;
(function(e) {
	e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(g4 ||= {});
var _4;
(function(e) {
	e.Partial = "partial", e.Full = "full";
})(_4 ||= {});
var v4 = {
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
}, y4;
(function(e) {
	e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(y4 ||= {});
var b4;
(function(e) {
	e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(b4 ||= {});
var $;
(function(e) {
	e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})($ ||= {});
var x4 = {
	[$.Left]: $.Right,
	[$.Right]: $.Left,
	[$.Top]: $.Bottom,
	[$.Bottom]: $.Top
}, S4 = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, C4 = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), w4 = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), T4 = (e, t = [0, 0]) => {
	let { width: n, height: r } = a3(e), i = e.origin ?? t, a = n * i[0], o = r * i[1];
	return {
		x: e.position.x - a,
		y: e.position.y - o
	};
}, E4 = (e, t = { nodeOrigin: [0, 0] }) => {
	if (e.length === 0) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	let n = !1, r = e.reduce((e, r) => {
		let i = typeof r == "string", a = !t.nodeLookup && !i ? r : void 0;
		return t.nodeLookup && (a = i ? t.nodeLookup.get(r) : w4(r) ? r : t.nodeLookup.get(r.id)), a ? (n = !0, z4(e, U4(a, t.nodeOrigin))) : e;
	}, {
		x: 1e400,
		y: 1e400,
		x2: -1e400,
		y2: -1e400
	});
	return n ? V4(r) : {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
}, D4 = (e, t = {}) => {
	let n = {
		x: 1e400,
		y: 1e400,
		x2: -1e400,
		y2: -1e400
	}, r = !1;
	return e.forEach((e) => {
		(t.filter === void 0 || t.filter(e)) && (n = z4(n, U4(e)), r = !0);
	}), r ? V4(n) : {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
}, O4 = (e, t, [n, r, i] = [
	0,
	0,
	1
], a = !1, o = !1) => {
	let s = (t.x - n) / i, c = (t.y - r) / i, l = t.width / i, u = t.height / i, d = [];
	for (let t of e.values()) {
		let { measured: e, selectable: n = !0, hidden: r = !1 } = t;
		if (o && !n || r) continue;
		let i = e.width ?? t.width ?? t.initialWidth ?? 0, f = e.height ?? t.height ?? t.initialHeight ?? 0, { x: p, y: m } = t.internals.positionAbsolute, h = G4(s, c, l, u, p, m, i, f), g = i * f, _ = a && h > 0;
		(!t.internals.handleBounds || _ || h >= g || t.dragging) && d.push(t);
	}
	return d;
}, k4 = (e, t) => {
	let n = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		n.add(e.id);
	}), t.filter((e) => n.has(e.source) || n.has(e.target));
};
function A4(e, t) {
	let n = /* @__PURE__ */ new Map(), r = t?.nodes ? new Set(t.nodes.map((e) => e.id)) : null;
	return e.forEach((e) => {
		let i;
		if (t?.includeHiddenNodes) {
			let { width: t, height: n } = a3(e);
			i = t > 0 && n > 0;
		} else i = !!(e.measured.width && e.measured.height && !e.hidden);
		i && (!r || r.has(e.id)) && n.set(e.id, e);
	}), n;
}
async function j4({ nodes: e, width: t, height: n, panZoom: r, minZoom: i, maxZoom: a }, o) {
	if (e.size === 0) return !0;
	let s = n3(D4(A4(e, o)), t, n, o?.minZoom ?? i, o?.maxZoom ?? a, o?.padding ?? .1);
	return await r.setViewport(s, {
		duration: o?.duration,
		ease: o?.ease,
		interpolate: o?.interpolate
	}), !0;
}
function M4({ nodeId: e, nextPosition: t, nodeLookup: n, nodeOrigin: r = [0, 0], nodeExtent: i, onError: a }) {
	let o = n.get(e), s = o.parentId ? n.get(o.parentId) : void 0, { x: c, y: l } = s ? s.internals.positionAbsolute : {
		x: 0,
		y: 0
	}, u = o.origin ?? r, d = o.extent || i;
	if (o.extent === "parent" && !o.expandParent) {
		if (!s) a?.("005", d4.error005());
		else {
			let { width: e, height: t } = a3(s);
			e && t && (d = [[c, l], [c + e, l + t]]);
		}
	} else s && i3(o.extent) && (d = [[o.extent[0][0] + c, o.extent[0][1] + l], [o.extent[1][0] + c, o.extent[1][1] + l]]);
	let f = i3(d) ? F4(t, d, o.measured) : t;
	return (o.measured.width === void 0 || o.measured.height === void 0) && a?.("015", d4.error015()), {
		position: {
			x: f.x - c + (o.measured.width ?? 0) * u[0],
			y: f.y - l + (o.measured.height ?? 0) * u[1]
		},
		positionAbsolute: f
	};
}
async function N4({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: n, edges: r, onBeforeDelete: i }) {
	let a = new Set(e.map((e) => e.id)), o = [];
	for (let e of n) {
		if (e.deletable === !1) continue;
		let t = a.has(e.id), n = !t && e.parentId && o.find((t) => t.id === e.parentId);
		(t || n) && o.push(e);
	}
	let s = new Set(t.map((e) => e.id)), c = r.filter((e) => e.deletable !== !1), l = k4(o, c);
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
var P4 = (e, t = 0, n = 1) => Math.min(Math.max(e, t), n), F4 = (e = {
	x: 0,
	y: 0
}, t, n) => ({
	x: P4(e.x, t[0][0], t[1][0] - (n?.width ?? 0)),
	y: P4(e.y, t[0][1], t[1][1] - (n?.height ?? 0))
});
function I4(e, t, n) {
	let { width: r, height: i } = a3(n), { x: a, y: o } = n.internals.positionAbsolute;
	return F4(e, [[a, o], [a + r, o + i]], t);
}
var L4 = (e, t, n) => e < t ? P4(Math.abs(e - t), 1, t) / t : e > n ? -P4(Math.abs(e - n), 1, t) / t : 0, R4 = (e, t, n = 15, r = 40) => [L4(e.x, r, t.width - r) * n, L4(e.y, r, t.height - r) * n], z4 = (e, t) => ({
	x: Math.min(e.x, t.x),
	y: Math.min(e.y, t.y),
	x2: Math.max(e.x2, t.x2),
	y2: Math.max(e.y2, t.y2)
}), B4 = ({ x: e, y: t, width: n, height: r }) => ({
	x: e,
	y: t,
	x2: e + n,
	y2: t + r
}), V4 = ({ x: e, y: t, x2: n, y2: r }) => ({
	x: e,
	y: t,
	width: n - e,
	height: r - t
}), H4 = (e, t = [0, 0]) => {
	let { x: n, y: r } = w4(e) ? e.internals.positionAbsolute : T4(e, t);
	return {
		x: n,
		y: r,
		width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
		height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
	};
}, U4 = (e, t = [0, 0]) => {
	let { x: n, y: r } = w4(e) ? e.internals.positionAbsolute : T4(e, t);
	return {
		x: n,
		y: r,
		x2: n + (e.measured?.width ?? e.width ?? e.initialWidth ?? 0),
		y2: r + (e.measured?.height ?? e.height ?? e.initialHeight ?? 0)
	};
}, W4 = (e, t) => V4(z4(B4(e), B4(t))), G4 = (e, t, n, r, i, a, o, s) => {
	let c = Math.max(0, Math.min(e + n, i + o) - Math.max(e, i)), l = Math.max(0, Math.min(t + r, a + s) - Math.max(t, a));
	return Math.ceil(c * l);
}, K4 = (e, t) => G4(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), q4 = (e) => J4(e.width) && J4(e.height) && J4(e.x) && J4(e.y), J4 = (e) => !isNaN(e) && isFinite(e), Y4 = (e, t) => (e, t) => {}, X4 = (e, t = [1, 1]) => ({
	x: t[0] * Math.round(e.x / t[0]),
	y: t[1] * Math.round(e.y / t[1])
}), Z4 = ({ x: e, y: t }, [n, r, i], a = !1, o = [1, 1]) => {
	let s = {
		x: (e - n) / i,
		y: (t - r) / i
	};
	return a ? X4(s, o) : s;
}, Q4 = ({ x: e, y: t }, [n, r, i]) => ({
	x: e * i + n,
	y: t * i + r
});
function $4(e, t) {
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
function e3(e, t, n) {
	if (typeof e == "string" || typeof e == "number") {
		let r = $4(e, n), i = $4(e, t);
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
		let r = $4(e.top ?? e.y ?? 0, n), i = $4(e.bottom ?? e.y ?? 0, n), a = $4(e.left ?? e.x ?? 0, t), o = $4(e.right ?? e.x ?? 0, t);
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
function t3(e, t, n, r, i, a) {
	let { x: o, y: s } = Q4(e, [
		t,
		n,
		r
	]), { x: c, y: l } = Q4({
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
var n3 = (e, t, n, r, i, a) => {
	let o = e3(a, t, n), s = (t - o.x) / e.width, c = (n - o.y) / e.height, l = P4(Math.min(s, c), r, i), u = e.x + e.width / 2, d = e.y + e.height / 2, f = t / 2 - u * l, p = n / 2 - d * l, m = t3(e, f, p, l, t, n), h = {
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
}, r3 = () => typeof navigator < "u" && navigator?.userAgent?.indexOf("Mac") >= 0;
function i3(e) {
	return e != null && e !== "parent";
}
function a3(e) {
	return {
		width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
		height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
	};
}
function o3(e) {
	return (e.measured?.width ?? e.width ?? e.initialWidth) !== void 0 && (e.measured?.height ?? e.height ?? e.initialHeight) !== void 0;
}
function s3(e, t = {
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
function c3(e, t) {
	if (e.size !== t.size) return !1;
	for (let n of e) if (!t.has(n)) return !1;
	return !0;
}
function l3() {
	let e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function u3(e) {
	return {
		...m4,
		...e || {}
	};
}
function d3(e) {
	return e === null ? null : e ? "valid" : "invalid";
}
function f3(e, { snapGrid: t = [0, 0], snapToGrid: n = !1, transform: r, containerBounds: i }) {
	let { x: a, y: o } = v3(e), s = Z4({
		x: a - (i?.left ?? 0),
		y: o - (i?.top ?? 0)
	}, r), { x: c, y: l } = n ? X4(s, t) : s;
	return {
		xSnapped: c,
		ySnapped: l,
		...s
	};
}
var p3 = (e) => ({
	width: e.offsetWidth,
	height: e.offsetHeight
}), m3 = (e) => e?.getRootNode?.() || window?.document, h3 = [
	"INPUT",
	"SELECT",
	"TEXTAREA"
];
function g3(e) {
	let t = e.composedPath?.()?.[0] || e.target;
	return t?.nodeType === 1 ? h3.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey") : !1;
}
var _3 = (e) => "clientX" in e, v3 = (e, t) => {
	let n = _3(e), r = n ? e.clientX : e.touches?.[0].clientX, i = n ? e.clientY : e.touches?.[0].clientY;
	return {
		x: r - (t?.left ?? 0),
		y: i - (t?.top ?? 0)
	};
}, y3 = (e, t, n, r, i) => {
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
			...p3(t)
		};
	});
};
function b3({ sourceX: e, sourceY: t, targetX: n, targetY: r, sourceControlX: i, sourceControlY: a, targetControlX: o, targetControlY: s }) {
	let c = e * .125 + i * .375 + o * .375 + n * .125, l = t * .125 + a * .375 + s * .375 + r * .125;
	return [
		c,
		l,
		Math.abs(c - e),
		Math.abs(l - t)
	];
}
function x3(e, t) {
	return e >= 0 ? .5 * e : t * 25 * Math.sqrt(-e);
}
function S3({ pos: e, x1: t, y1: n, x2: r, y2: i, c: a }) {
	switch (e) {
		case $.Left: return [t - x3(t - r, a), n];
		case $.Right: return [t + x3(r - t, a), n];
		case $.Top: return [t, n - x3(n - i, a)];
		case $.Bottom: return [t, n + x3(i - n, a)];
	}
}
function C3({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top, curvature: o = .25 }) {
	let [s, c] = S3({
		pos: n,
		x1: e,
		y1: t,
		x2: r,
		y2: i,
		c: o
	}), [l, u] = S3({
		pos: a,
		x1: r,
		y1: i,
		x2: e,
		y2: t,
		c: o
	}), [d, f, p, m] = b3({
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
function w3({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
	let i = Math.abs(n - e) / 2, a = n < e ? n + i : n - i, o = Math.abs(r - t) / 2;
	return [
		a,
		r < t ? r + o : r - o,
		i,
		o
	];
}
function T3({ sourceNode: e, targetNode: t, selected: n = !1, zIndex: r = 0, elevateOnSelect: i = !1, zIndexMode: a = "basic" }) {
	return a === "manual" ? r : (i && n ? r + 1e3 : r) + Math.max(e.parentId || i && e.selected ? e.internals.z : 0, t.parentId || i && t.selected ? t.internals.z : 0);
}
function E3({ sourceNode: e, targetNode: t, width: n, height: r, transform: i }) {
	let a = z4(U4(e), U4(t));
	return a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1), K4({
		x: -i[0] / i[2],
		y: -i[1] / i[2],
		width: n / i[2],
		height: r / i[2]
	}, V4(a)) > 0;
}
var D3 = ({ source: e, sourceHandle: t, target: n, targetHandle: r }) => `xy-edge__${e}${t || ""}-${n}${r || ""}`, O3 = (e, t) => t.some((t) => t.source === e.source && t.target === e.target && (t.sourceHandle === e.sourceHandle || !t.sourceHandle && !e.sourceHandle) && (t.targetHandle === e.targetHandle || !t.targetHandle && !e.targetHandle)), k3 = (e, t, n = {}) => {
	if (!e.source || !e.target) return n.onError?.("006", d4.error006()), t;
	let r = n.getEdgeId || D3, i;
	return i = S4(e) ? { ...e } : {
		...e,
		id: r(e)
	}, O3(i, t) ? t : (i.sourceHandle === null && delete i.sourceHandle, i.targetHandle === null && delete i.targetHandle, t.concat(i));
};
function A3({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
	let [i, a, o, s] = w3({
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
var j3 = {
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
}, M3 = ({ source: e, sourcePosition: t = $.Bottom, target: n }) => t === $.Left || t === $.Right ? e.x < n.x ? {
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
}, N3 = (e, t) => Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2), P3 = (e, t, n) => e.x === t.x && t.x === n.x && (t.y - e.y) * (n.y - t.y) >= 0 || e.y === t.y && t.y === n.y && (t.x - e.x) * (n.x - t.x) >= 0;
function F3({ source: e, sourcePosition: t = $.Bottom, target: n, targetPosition: r = $.Top, center: i, offset: a, stepPosition: o }) {
	let s = j3[t], c = j3[r], l = {
		x: e.x + s.x * a,
		y: e.y + s.y * a
	}, u = {
		x: n.x + c.x * a,
		y: n.y + c.y * a
	}, d = M3({
		source: l,
		sourcePosition: t,
		target: u
	}), f = d.x === 0 ? "y" : "x", p = d[f], m = [], h, g, _ = {
		x: 0,
		y: 0
	}, v = {
		x: 0,
		y: 0
	}, [, , y, b] = w3({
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
		n && P3(e, n, t) && C.pop(), C.push(t);
	}
	return [
		C,
		h,
		g,
		y,
		b
	];
}
function I3(e, t, n, r) {
	let i = Math.min(N3(e, t) / 2, N3(t, n) / 2, r), { x: a, y: o } = t;
	if (e.x === a && a === n.x || e.y === o && o === n.y) return `L${a} ${o}`;
	if (e.y === o) {
		let t = e.x < n.x ? -1 : 1, r = e.y < n.y ? 1 : -1;
		return `L ${a + i * t},${o}Q ${a},${o} ${a},${o + i * r}`;
	}
	let s = e.x < n.x ? 1 : -1;
	return `L ${a},${o + i * (e.y < n.y ? -1 : 1)}Q ${a},${o} ${a + i * s},${o}`;
}
function L3({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top, borderRadius: o = 5, centerX: s, centerY: c, offset: l = 20, stepPosition: u = .5 }) {
	let [d, f, p, m, h] = F3({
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
	for (let e = 1; e < d.length - 1; e++) g += I3(d[e - 1], d[e], d[e + 1], o);
	return g += `L${d[d.length - 1].x} ${d[d.length - 1].y}`, [
		g,
		f,
		p,
		m,
		h
	];
}
function R3(e) {
	return e && !!(e.internals.handleBounds || e.handles?.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function z3(e) {
	let { sourceNode: t, targetNode: n } = e;
	if (!R3(t) || !R3(n)) return null;
	let r = t.internals.handleBounds || B3(t.handles), i = n.internals.handleBounds || B3(n.handles), a = H3(r?.source ?? [], e.sourceHandle), o = H3(e.connectionMode === h4.Strict ? i?.target ?? [] : (i?.target ?? []).concat(i?.source ?? []), e.targetHandle);
	if (!a || !o) return e.onError?.("008", d4.error008(a ? "target" : "source", {
		id: e.id,
		sourceHandle: e.sourceHandle,
		targetHandle: e.targetHandle
	})), null;
	let s = a?.position || $.Bottom, c = o?.position || $.Top, l = V3(t, a, s), u = V3(n, o, c);
	return {
		sourceX: l.x,
		sourceY: l.y,
		targetX: u.x,
		targetY: u.y,
		sourcePosition: s,
		targetPosition: c
	};
}
function B3(e) {
	if (!e) return null;
	let t = [], n = [];
	for (let r of e) r.width = r.width ?? 1, r.height = r.height ?? 1, r.type === "source" ? t.push(r) : r.type === "target" && n.push(r);
	return {
		source: t,
		target: n
	};
}
function V3(e, t, n = $.Left, r = !1) {
	let i = (t?.x ?? 0) + e.internals.positionAbsolute.x, a = (t?.y ?? 0) + e.internals.positionAbsolute.y, { width: o, height: s } = t ?? a3(e);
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
function H3(e, t) {
	return e && (t ? e.find((e) => e.id === t) : e[0]) || null;
}
function U3(e, t) {
	return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((t) => `${t}=${e[t]}`).join("&")}` : "";
}
function W3(e, { id: t, defaultColor: n, defaultMarkerStart: r, defaultMarkerEnd: i }) {
	let a = /* @__PURE__ */ new Set();
	return e.reduce((e, o) => ([o.markerStart || r, o.markerEnd || i].forEach((r) => {
		if (r && typeof r == "object") {
			let i = U3(r, t);
			a.has(i) || (e.push({
				id: i,
				color: r.color || n,
				...r
			}), a.add(i));
		}
	}), e), []).sort((e, t) => e.id.localeCompare(t.id));
}
var G3 = 1e3, K3 = 10, q3 = {
	nodeOrigin: [0, 0],
	nodeExtent: f4,
	elevateNodesOnSelect: !0,
	zIndexMode: "basic",
	defaults: {}
}, J3 = {
	...q3,
	checkEquality: !0
};
function Y3(e, t) {
	let n = { ...e };
	for (let e in t) t[e] !== void 0 && (n[e] = t[e]);
	return n;
}
function X3(e, t, n) {
	let r = Y3(q3, n);
	for (let n of e.values()) if (n.parentId) t6(n, e, t, r);
	else {
		let e = F4(T4(n, r.nodeOrigin), i3(n.extent) ? n.extent : r.nodeExtent, a3(n));
		n.internals.positionAbsolute = e;
	}
}
function Z3(e, t) {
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
function Q3(e) {
	return e === "manual";
}
function $3(e, t, n, r = {}) {
	let i = Y3(J3, r), a = { i: 0 }, o = new Map(t), s = i?.elevateNodesOnSelect && !Q3(i.zIndexMode) ? G3 : 0, c = e.length > 0, l = !1;
	t.clear(), n.clear();
	for (let u of e) {
		let e = o.get(u.id);
		if (i.checkEquality && u === e?.internals.userNode) t.set(u.id, e);
		else {
			let n = F4(T4(u, i.nodeOrigin), i3(u.extent) ? u.extent : i.nodeExtent, a3(u));
			e = {
				...i.defaults,
				...u,
				measured: {
					width: u.measured?.width,
					height: u.measured?.height
				},
				internals: {
					positionAbsolute: n,
					handleBounds: Z3(u, e),
					z: n6(u, s, i.zIndexMode),
					userNode: u
				}
			}, t.set(u.id, e);
		}
		e.measured !== void 0 && e.measured.width !== void 0 && e.measured.height !== void 0 || e.hidden || (c = !1), u.parentId && t6(e, t, n, r, a), l ||= u.selected ?? !1;
	}
	return {
		nodesInitialized: c,
		hasSelectedNodes: l
	};
}
function e6(e, t) {
	if (!e.parentId) return;
	let n = t.get(e.parentId);
	n ? n.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function t6(e, t, n, r, i) {
	let { elevateNodesOnSelect: a, nodeOrigin: o, nodeExtent: s, zIndexMode: c } = Y3(q3, r), l = e.parentId, u = t.get(l);
	if (!u) {
		console.warn(`Parent node ${l} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
		return;
	}
	e6(e, n), i && !u.parentId && u.internals.rootParentIndex === void 0 && c === "auto" && (u.internals.rootParentIndex = ++i.i, u.internals.z = u.internals.z + i.i * K3), i && u.internals.rootParentIndex !== void 0 && (i.i = u.internals.rootParentIndex);
	let { x: d, y: f, z: p } = r6(e, u, o, s, a && !Q3(c) ? G3 : 0, c), { positionAbsolute: m } = e.internals, h = d !== m.x || f !== m.y;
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
function n6(e, t, n) {
	let r = J4(e.zIndex) ? e.zIndex : 0;
	return Q3(n) ? r : r + (e.selected ? t : 0);
}
function r6(e, t, n, r, i, a) {
	let { x: o, y: s } = t.internals.positionAbsolute, c = a3(e), l = T4(e, n), u = i3(e.extent) ? F4(l, e.extent, c) : l, d = F4({
		x: o + u.x,
		y: s + u.y
	}, r, c);
	e.extent === "parent" && (d = I4(d, c, t));
	let f = n6(e, i, a), p = t.internals.z ?? 0;
	return {
		x: d.x,
		y: d.y,
		z: p >= f ? p + 1 : f
	};
}
function i6(e, t, n, r = [0, 0]) {
	let i = [], a = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.parentId);
		if (!e) continue;
		let r = W4(a.get(n.parentId)?.expandedRect ?? H4(e), n.rect);
		a.set(n.parentId, {
			expandedRect: r,
			parent: e
		});
	}
	return a.size > 0 && a.forEach(({ expandedRect: t, parent: a }, o) => {
		let s = a.internals.positionAbsolute, c = a3(a), l = a.origin ?? r, u = t.x < s.x ? Math.round(Math.abs(s.x - t.x)) : 0, d = t.y < s.y ? Math.round(Math.abs(s.y - t.y)) : 0, f = Math.max(c.width, Math.round(t.width)), p = Math.max(c.height, Math.round(t.height)), m = (f - c.width) * l[0], h = (p - c.height) * l[1];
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
function a6(e, t, n, r, i, a, o) {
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
		let s = p3(r.nodeElement), u = e.measured.width !== s.width || e.measured.height !== s.height;
		if (s.width && s.height && (u || !e.internals.handleBounds || r.force)) {
			let p = r.nodeElement.getBoundingClientRect(), m = i3(e.extent) ? e.extent : a, { positionAbsolute: h } = e.internals;
			if (e.parentId && e.extent === "parent") {
				let n = t.get(e.parentId);
				n && (h = I4(h, s, n));
			} else m && (h = F4(h, m, s));
			let g = {
				...e,
				measured: s,
				internals: {
					...e.internals,
					positionAbsolute: h,
					handleBounds: {
						source: y3("source", r.nodeElement, p, d, e.id),
						target: y3("target", r.nodeElement, p, d, e.id)
					}
				}
			};
			t.set(e.id, g), e.parentId && t6(g, t, n, {
				nodeOrigin: i,
				zIndexMode: o
			}), c = !0, u && (l.push({
				id: e.id,
				type: "dimensions",
				dimensions: s
			}), e.expandParent && e.parentId && f.push({
				id: e.id,
				parentId: e.parentId,
				rect: H4(g, i)
			}));
		}
	}
	if (f.length > 0) {
		let e = i6(f, t, n, i);
		l.push(...e);
	}
	return {
		changes: l,
		updatedInternals: c
	};
}
async function o6({ delta: e, panZoom: t, transform: n, translateExtent: r, width: i, height: a }) {
	if (!t || !e.x && !e.y) return !1;
	let o = await t.setViewportConstrained({
		x: n[0] + e.x,
		y: n[1] + e.y,
		zoom: n[2]
	}, [[0, 0], [i, a]], r);
	return !!o && (o.x !== n[0] || o.y !== n[1] || o.k !== n[2]);
}
function s6(e, t, n, r, i, a) {
	let o = i, s = r.get(o) || /* @__PURE__ */ new Map();
	r.set(o, s.set(n, t)), o = `${i}-${e}`;
	let c = r.get(o) || /* @__PURE__ */ new Map();
	if (r.set(o, c.set(n, t)), a) {
		o = `${i}-${e}-${a}`;
		let s = r.get(o) || /* @__PURE__ */ new Map();
		r.set(o, s.set(n, t));
	}
}
function c6(e, t, n) {
	e.clear(), t.clear();
	for (let r of n) {
		let { source: n, target: i, sourceHandle: a = null, targetHandle: o = null } = r, s = {
			edgeId: r.id,
			source: n,
			target: i,
			sourceHandle: a,
			targetHandle: o
		}, c = `${n}-${a}--${i}-${o}`;
		s6("source", s, `${i}-${o}--${n}-${a}`, e, n, a), s6("target", s, c, e, i, o), t.set(r.id, r);
	}
}
function l6(e, t) {
	if (!e.parentId) return !1;
	let n = t.get(e.parentId);
	return n ? n.selected ? !0 : l6(n, t) : !1;
}
function u6(e, t, n) {
	let r = e;
	do {
		if (r?.matches?.(t)) return !0;
		if (r === n) return !1;
		r = r?.parentElement;
	} while (r);
	return !1;
}
function d6(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map();
	for (let [o, s] of e) if ((i ? s.id === r : s.selected || s.id === r) && (i || !s.parentId || !l6(s, e)) && (s.draggable || t && s.draggable === void 0)) {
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
function f6({ nodeId: e, dragItems: t, nodeLookup: n, dragging: r = !0 }) {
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
function p6({ dragItems: e, snapGrid: t, x: n, y: r }) {
	let i = e.values().next().value;
	if (!i) return null;
	let a = {
		x: n - i.distance.x,
		y: r - i.distance.y
	}, o = X4(a, t);
	return {
		x: o.x - a.x,
		y: o.y - a.y
	};
}
function m6({ onNodeMouseDown: e, getStoreItems: t, onDragStart: n, onDrag: r, onDragStop: i }) {
	let a = {
		x: null,
		y: null
	}, o = 0, s = /* @__PURE__ */ new Map(), c = !1, l = {
		x: 0,
		y: 0
	}, u = null, d = !1, f = null, p = !1, m = !1, h = null;
	function g({ noDragClassName: g, handleSelector: _, domNode: v, isSelectable: y, nodeId: b, nodeClickDistance: x = 0 }) {
		f = R1(v);
		function S({ x: e, y: n }) {
			let { nodeLookup: i, nodeExtent: o, snapGrid: c, snapToGrid: l, nodeOrigin: u, onNodeDrag: d, onSelectionDrag: f, onError: p, updateNodePositions: g } = t();
			a = {
				x: e,
				y: n
			};
			let _ = !1, v = s.size > 1, y = v && o ? B4(D4(s)) : null, x = v && l ? p6({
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
				} : X4(a, c));
				let s = null;
				if (v && o && !r.extent && y) {
					let { positionAbsolute: e } = r.internals, t = e.x - y.x + o[0][0], n = e.x + r.measured.width - y.x2 + o[1][0], i = e.y - y.y + o[0][1], a = e.y + r.measured.height - y.y2 + o[1][1];
					s = [[t, i], [n, a]];
				}
				let { position: d, positionAbsolute: f } = M4({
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
				let [e, t] = f6({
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
			let [s, d] = R4(l, u, r);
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
			let x = f3(r.sourceEvent, {
				transform: l,
				snapGrid: f,
				snapToGrid: p,
				containerBounds: u
			});
			if (a = x, s = d6(i, c, x, b, v), s.size > 0 && (n || h || !b && g)) {
				let [e, t] = f6({
					nodeId: b,
					dragItems: s,
					nodeLookup: i
				});
				n?.(r.sourceEvent, s, e, t), h?.(r.sourceEvent, e, t), b || g?.(r.sourceEvent, t);
			}
		}
		let T = n0().clickDistance(x).on("start", (e) => {
			let { domNode: n, nodeDragThreshold: r, transform: i, snapGrid: o, snapToGrid: s } = t();
			u = n?.getBoundingClientRect() || null, p = !1, m = !1, h = e.sourceEvent, r === 0 && w(e), a = f3(e.sourceEvent, {
				transform: i,
				snapGrid: o,
				snapToGrid: s,
				containerBounds: u
			}), l = v3(e.sourceEvent, u);
		}).on("drag", (e) => {
			let { autoPanOnNodeDrag: n, transform: r, snapGrid: i, snapToGrid: o, nodeDragThreshold: f, nodeLookup: m } = t(), g = f3(e.sourceEvent, {
				transform: r,
				snapGrid: i,
				snapToGrid: o,
				containerBounds: u
			});
			if (h = e.sourceEvent, (e.sourceEvent.type === "touchmove" && e.sourceEvent.touches.length > 1 || b && !m.has(b)) && (p = !0), !p) {
				if (!c && n && d && (c = !0, C()), !d) {
					let t = v3(e.sourceEvent, u), n = t.x - l.x, r = t.y - l.y;
					Math.sqrt(n * n + r * r) > f && w(e);
				}
				(a.x !== g.xSnapped || a.y !== g.ySnapped) && s && d && (l = v3(e.sourceEvent, u), S(g));
			}
		}).on("end", (e) => {
			if (!d || p) p && s.size > 0 && t().updateNodePositions(s, !1);
			else if (c = !1, d = !1, cancelAnimationFrame(o), s.size > 0) {
				let { nodeLookup: n, updateNodePositions: r, onNodeDragStop: a, onSelectionDragStop: o } = t();
				if (m &&= (r(s, !1), !1), i || a || !b && o) {
					let [t, r] = f6({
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
			return !e.button && (!g || !u6(t, `.${g}`, v)) && (!_ || u6(t, _, v));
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
function h6(e, t, n) {
	let r = [], i = {
		x: e.x - n,
		y: e.y - n,
		width: n * 2,
		height: n * 2
	};
	for (let e of t.values()) K4(i, H4(e)) > 0 && r.push(e);
	return r;
}
var g6 = 250;
function _6(e, t, n, r) {
	let i = [], a = 1e400, o = h6(e, n, t + g6);
	for (let n of o) {
		let o = [...n.internals.handleBounds?.source ?? [], ...n.internals.handleBounds?.target ?? []];
		for (let s of o) {
			if (r.nodeId === s.nodeId && r.type === s.type && r.id === s.id) continue;
			let { x: o, y: c } = V3(n, s, s.position, !0), l = Math.sqrt((o - e.x) ** 2 + (c - e.y) ** 2);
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
function v6(e, t, n, r, i, a = !1) {
	let o = r.get(e);
	if (!o) return null;
	let s = i === "strict" ? o.internals.handleBounds?.[t] : [...o.internals.handleBounds?.source ?? [], ...o.internals.handleBounds?.target ?? []], c = (n ? s?.find((e) => e.id === n) : s?.[0]) ?? null;
	return c && a ? {
		...c,
		...V3(o, c, c.position, !0)
	} : c;
}
function y6(e, t) {
	return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function b6(e, t) {
	let n = null;
	return t ? n = !0 : e && !t && (n = !1), n;
}
var x6 = () => !0;
function S6(e, { connectionMode: t, connectionRadius: n, handleId: r, nodeId: i, edgeUpdaterType: a, isTarget: o, domNode: s, nodeLookup: c, lib: l, autoPanOnConnect: u, flowId: d, panBy: f, cancelConnection: p, onConnectStart: m, onConnect: h, onConnectEnd: g, isValidConnection: _ = x6, onReconnectEnd: v, updateConnection: y, getTransform: b, getFromHandle: x, autoPanSpeed: S, dragThreshold: C = 1, handleDomNode: w }) {
	let T = m3(e.target), E = 0, D, { x: O, y: k } = v3(e), A = y6(a, w), j = s?.getBoundingClientRect(), M = !1;
	if (!j || !A) return;
	let N = v6(i, A, r, c, t);
	if (!N) return;
	let P = v3(e, j), F = !1, ee = null, te = !1, ne = null;
	function I() {
		if (!u || !j) return;
		let [e, t] = R4(P, j, S);
		f({
			x: e,
			y: t
		}), E = requestAnimationFrame(I);
	}
	let L = {
		...N,
		nodeId: i,
		type: A,
		position: N.position
	}, R = c.get(i), re = {
		inProgress: !0,
		isValid: null,
		from: V3(R, L, $.Left, !0),
		fromHandle: L,
		fromPosition: L.position,
		fromNode: R,
		to: P,
		toHandle: null,
		toPosition: x4[L.position],
		toNode: null,
		pointer: P
	};
	function z() {
		M = !0, y(re), m?.(e, {
			nodeId: i,
			handleId: r,
			handleType: A
		});
	}
	C === 0 && z();
	function ie(e) {
		if (!M) {
			let { x: t, y: n } = v3(e), r = t - O, i = n - k;
			if (!(r * r + i * i > C * C)) return;
			z();
		}
		if (!x() || !L) {
			ae(e);
			return;
		}
		let a = b();
		P = v3(e, j), D = _6(Z4(P, a, !1, [1, 1]), n, c, L), F ||= (I(), !0);
		let s = C6(e, {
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
		ne = s.handleDomNode, ee = s.connection, te = b6(!!D, s.isValid);
		let u = c.get(i), f = u ? V3(u, L, $.Left, !0) : re.from, p = {
			...re,
			from: f,
			isValid: te,
			to: s.toHandle && te ? Q4({
				x: s.toHandle.x,
				y: s.toHandle.y
			}, a) : P,
			toHandle: s.toHandle,
			toPosition: te && s.toHandle ? s.toHandle.position : x4[L.position],
			toNode: s.toHandle ? c.get(s.toHandle.nodeId) : null,
			pointer: P
		};
		y(p), re = p;
	}
	function ae(e) {
		if (!("touches" in e && e.touches.length > 0)) {
			if (M) {
				(D || ne) && ee && te && h?.(ee);
				let { inProgress: t, ...n } = re, r = {
					...n,
					toPosition: re.toHandle ? re.toPosition : null
				};
				g?.(e, r), a && v?.(e, r);
			}
			p(), cancelAnimationFrame(E), F = !1, te = !1, ee = null, ne = null, T.removeEventListener("mousemove", ie), T.removeEventListener("mouseup", ae), T.removeEventListener("touchmove", ie), T.removeEventListener("touchend", ae);
		}
	}
	T.addEventListener("mousemove", ie), T.addEventListener("mouseup", ae), T.addEventListener("touchmove", ie), T.addEventListener("touchend", ae);
}
function C6(e, { handle: t, connectionMode: n, fromNodeId: r, fromHandleId: i, fromType: a, doc: o, lib: s, flowId: c, isValidConnection: l = x6, nodeLookup: u }) {
	let d = a === "target", f = t ? o.querySelector(`.${s}-flow__handle[data-id="${c}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: p, y: m } = v3(e), h = o.elementFromPoint(p, m), g = h?.classList.contains(`${s}-flow__handle`) ? h : f, _ = {
		handleDomNode: g,
		isValid: !1,
		connection: null,
		toHandle: null
	};
	if (g) {
		let e = y6(void 0, g), t = g.getAttribute("data-nodeid"), a = g.getAttribute("data-handleid"), o = g.classList.contains("connectable"), s = g.classList.contains("connectableend");
		if (!t || !e) return _;
		let c = {
			source: d ? t : r,
			sourceHandle: d ? a : i,
			target: d ? r : t,
			targetHandle: d ? i : a
		};
		_.connection = c, _.isValid = o && s && (n === h4.Strict ? d && e === "source" || !d && e === "target" : t !== r || a !== i) && l(c), _.toHandle = v6(t, e, a, u, n, !0);
	}
	return _;
}
var w6 = {
	onPointerDown: S6,
	isValid: C6
};
function T6({ domNode: e, panZoom: t, getTransform: n, getViewScale: r }) {
	let i = R1(e);
	function a({ translateExtent: e, width: a, height: o, zoomStep: s = 1, pannable: c = !0, zoomable: l = !0, inversePan: u = !1 }) {
		let d = (e) => {
			if (e.sourceEvent.type !== "wheel" || !t) return;
			let r = n(), i = e.sourceEvent.ctrlKey && r3() ? 10 : 1, a = -e.sourceEvent.deltaY * (e.sourceEvent.deltaMode === 1 ? .05 : e.sourceEvent.deltaMode ? 1 : .002) * s, o = r[2] * 2 ** (a * i);
			t.scaleTo(o);
		}, f = [0, 0], p = u4().on("start", (e) => {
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
		pointer: U1
	};
}
var E6 = (e) => ({
	x: e.x,
	y: e.y,
	zoom: e.k
}), D6 = ({ x: e, y: t, zoom: n }) => e4.translate(e, t).scale(n), O6 = (e, t) => e.target.closest(`.${t}`), k6 = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), A6 = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, j6 = (e, t = 0, n = A6, r = () => {}) => {
	let i = typeof t == "number" && t > 0;
	return i || r(), i ? e.transition().duration(t).ease(n).on("end", r) : e;
}, M6 = (e) => {
	let t = e.ctrlKey && r3() ? 10 : 1;
	return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * t;
};
function N6({ zoomPanValues: e, noWheelClassName: t, d3Selection: n, d3Zoom: r, panOnScrollMode: i, panOnScrollSpeed: a, zoomOnPinch: o, onPanZoomStart: s, onPanZoom: c, onPanZoomEnd: l }) {
	return (u) => {
		if (O6(u, t)) return u.ctrlKey && u.preventDefault(), !1;
		u.preventDefault(), u.stopImmediatePropagation();
		let d = n.property("__zoom").k || 1;
		if (u.ctrlKey && o) {
			let e = U1(u), t = d * 2 ** M6(u);
			r.scaleTo(n, t, e, u);
			return;
		}
		let f = u.deltaMode === 1 ? 20 : 1, p = i === g4.Vertical ? 0 : u.deltaX * f, m = i === g4.Horizontal ? 0 : u.deltaY * f;
		!r3() && u.shiftKey && i !== g4.Vertical && (p = u.deltaY * f, m = 0), r.translateBy(n, -(p / d) * a, -(m / d) * a, { internal: !0 });
		let h = E6(n.property("__zoom"));
		clearTimeout(e.panScrollTimeout), e.isPanScrolling ? c?.(u, h) : (e.isPanScrolling = !0, s?.(u, h)), e.panScrollTimeout = setTimeout(() => {
			l?.(u, h), e.isPanScrolling = !1;
		}, 150);
	};
}
function P6({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: n }) {
	return function(r, i) {
		let a = r.type === "wheel", o = !t && a && !r.ctrlKey, s = O6(r, e);
		if (r.ctrlKey && a && s && r.preventDefault(), o || s) return null;
		r.preventDefault(), n.call(this, r, i);
	};
}
function F6({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: n }) {
	return (r) => {
		if (r.sourceEvent?.internal) return;
		let i = E6(r.transform);
		e.mouseButton = r.sourceEvent?.button || 0, e.isZoomingOrPanning = !0, e.prevViewport = i, r.sourceEvent?.type === "mousedown" && t(!0), n && n?.(r.sourceEvent, i);
	};
}
function I6({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: n, onTransformChange: r, onPanZoom: i }) {
	return (a) => {
		e.usedRightMouseButton = !!(n && k6(t, e.mouseButton ?? 0)), a.sourceEvent?.sync || r([
			a.transform.x,
			a.transform.y,
			a.transform.k
		]), i && !a.sourceEvent?.internal && i?.(a.sourceEvent, E6(a.transform));
	};
}
function L6({ zoomPanValues: e, panOnDrag: t, panOnScroll: n, onDraggingChange: r, onPanZoomEnd: i, onPaneContextMenu: a }) {
	return (o) => {
		if (!o.sourceEvent?.internal && (e.isZoomingOrPanning = !1, a && k6(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && o.sourceEvent && a(o.sourceEvent), e.usedRightMouseButton = !1, r(!1), i)) {
			let t = E6(o.transform);
			e.prevViewport = t, clearTimeout(e.timerId), e.timerId = setTimeout(() => {
				i?.(o.sourceEvent, t);
			}, n ? 150 : 0);
		}
	};
}
function R6({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: n, zoomOnPinch: r, panOnDrag: i, panOnScroll: a, zoomOnDoubleClick: o, userSelectionActive: s, noWheelClassName: c, noPanClassName: l, lib: u, connectionInProgress: d }) {
	return (f) => {
		let p = t || n, m = r && f.ctrlKey, h = f.type === "wheel";
		if (f.button === 1 && f.type === "mousedown" && (O6(f, `${u}-flow__node`) || O6(f, `${u}-flow__edge`) || O6(f, `${u}-flow__selection`) || O6(f, `${u}-flow__nodesselection`))) return !0;
		if (!i && !p && !a && !o && !r || s || d && !h || O6(f, c) && h || O6(f, l) && (!h || a && h && !t) || !r && f.ctrlKey && h) return !1;
		if (!r && f.type === "touchstart" && f.touches?.length > 1) return f.preventDefault(), !1;
		if (!p && !a && !m && h || !i && (f.type === "mousedown" || f.type === "touchstart") || Array.isArray(i) && !i.includes(f.button) && f.type === "mousedown") return !1;
		let g = Array.isArray(i) && i.includes(f.button) || !f.button || f.button <= 1;
		return (!f.ctrlKey || h || e) && g;
	};
}
function z6({ domNode: e, minZoom: t, maxZoom: n, translateExtent: r, viewport: i, onPanZoom: a, onPanZoomStart: o, onPanZoomEnd: s, onDraggingChange: c }) {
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
	let p = u4().extent(() => d).scaleExtent([t, n]).translateExtent(r), m = R1(e).call(p);
	b({
		x: i.x,
		y: i.y,
		zoom: P4(i.zoom, t, n)
	}, [[0, 0], [u.width, u.height]], r);
	let h = m.on("wheel.zoom"), g = m.on("dblclick.zoom");
	p.wheelDelta(M6);
	async function _(e, t) {
		return m ? new Promise((n) => {
			p?.interpolate(t?.interpolate === "linear" ? Rv : Qv).transform(j6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	function v({ noWheelClassName: e, noPanClassName: t, onPaneContextMenu: n, userSelectionActive: r, panOnScroll: i, panOnDrag: u, panOnScrollMode: d, panOnScrollSpeed: f, preventScrolling: _, zoomOnPinch: v, zoomOnScroll: y, zoomOnDoubleClick: b, panActivationKeyPressed: x = !1, zoomActivationKeyPressed: S, lib: C, onTransformChange: w, connectionInProgress: T, paneClickDistance: E, selectionOnDrag: D }) {
		r && !l.isZoomingOrPanning && p.on("zoom", null);
		let O = i && !S && !r;
		p.clickDistance(D ? 1e400 : !J4(E) || E < 0 ? 0 : E);
		let k = O ? N6({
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
		}) : P6({
			noWheelClassName: e,
			preventScrolling: _,
			d3ZoomHandler: h
		});
		m.on("wheel.zoom", k, { passive: !1 });
		let A = F6({
			zoomPanValues: l,
			onDraggingChange: c,
			onPanZoomStart: o
		});
		p.on("start", A);
		let j = I6({
			zoomPanValues: l,
			panOnDrag: u,
			onPaneContextMenu: !!n,
			onPanZoom: a,
			onTransformChange: w
		});
		p.on("zoom", j);
		let M = L6({
			zoomPanValues: l,
			panOnDrag: u,
			panOnScroll: i,
			onPaneContextMenu: n,
			onPanZoomEnd: s,
			onDraggingChange: c
		});
		p.on("end", M);
		let N = R6({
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
		let r = D6(e), i = p?.constrain()(r, t, n);
		return i && await _(i), i;
	}
	async function x(e, t) {
		let n = D6(e);
		return await _(n, t), n;
	}
	function S(e) {
		if (m) {
			let t = D6(e), n = m.property("__zoom");
			(n.k !== e.zoom || n.x !== e.x || n.y !== e.y) && p?.transform(m, t, null, { sync: !0 });
		}
	}
	function C() {
		let e = m ? t4(m.node()) : {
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
			p?.interpolate(t?.interpolate === "linear" ? Rv : Qv).scaleTo(j6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	async function T(e, t) {
		return m ? new Promise((n) => {
			p?.interpolate(t?.interpolate === "linear" ? Rv : Qv).scaleBy(j6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	function E(e) {
		p?.scaleExtent(e);
	}
	function D(e) {
		p?.translateExtent(e);
	}
	function O(e) {
		let t = !J4(e) || e < 0 ? 0 : e;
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
var B6;
(function(e) {
	e.Line = "line", e.Handle = "handle";
})(B6 ||= {});
function V6({ width: e, prevWidth: t, height: n, prevHeight: r, affectsX: i, affectsY: a }) {
	let o = e - t, s = n - r, c = [o > 0 ? 1 : o < 0 ? -1 : 0, s > 0 ? 1 : s < 0 ? -1 : 0];
	return o && i && (c[0] *= -1), s && a && (c[1] *= -1), c;
}
function H6(e) {
	return {
		isHorizontal: e.includes("right") || e.includes("left"),
		isVertical: e.includes("bottom") || e.includes("top"),
		affectsX: e.includes("left"),
		affectsY: e.includes("top")
	};
}
function U6(e, t) {
	return Math.max(0, t - e);
}
function W6(e, t) {
	return Math.max(0, e - t);
}
function G6(e, t, n) {
	return Math.max(0, t - e, e - n);
}
function K6(e, t) {
	return e ? !t : t;
}
function q6(e, t, n, r, i, a, o, s) {
	let { affectsX: c, affectsY: l } = t, { isHorizontal: u, isVertical: d } = t, f = u && d, { xSnapped: p, ySnapped: m } = n, { minWidth: h, maxWidth: g, minHeight: _, maxHeight: v } = r, { x: y, y: b, width: x, height: S, aspectRatio: C } = e, w = Math.floor(u ? p - e.pointerX : 0), T = Math.floor(d ? m - e.pointerY : 0), E = x + (c ? -w : w), D = S + (l ? -T : T), O = -a[0] * x, k = -a[1] * S, A = G6(E, h, g), j = G6(D, _, v);
	if (o) {
		let e = 0, t = 0;
		c && w < 0 ? e = U6(y + w + O, o[0][0]) : !c && w > 0 && (e = W6(y + E + O, o[1][0])), l && T < 0 ? t = U6(b + T + k, o[0][1]) : !l && T > 0 && (t = W6(b + D + k, o[1][1])), A = Math.max(A, e), j = Math.max(j, t);
	}
	if (s) {
		let e = 0, t = 0;
		c && w > 0 ? e = W6(y + w, s[0][0]) : !c && w < 0 && (e = U6(y + E, s[1][0])), l && T > 0 ? t = W6(b + T, s[0][1]) : !l && T < 0 && (t = U6(b + D, s[1][1])), A = Math.max(A, e), j = Math.max(j, t);
	}
	if (i) {
		if (u) {
			let e = G6(E / C, _, v) * C;
			if (A = Math.max(A, e), o) {
				let e = 0;
				e = !c && !l || c && !l && f ? W6(b + k + E / C, o[1][1]) * C : U6(b + k + (c ? w : -w) / C, o[0][1]) * C, A = Math.max(A, e);
			}
			if (s) {
				let e = 0;
				e = !c && !l || c && !l && f ? U6(b + E / C, s[1][1]) * C : W6(b + (c ? w : -w) / C, s[0][1]) * C, A = Math.max(A, e);
			}
		}
		if (d) {
			let e = G6(D * C, h, g) / C;
			if (j = Math.max(j, e), o) {
				let e = 0;
				e = !c && !l || l && !c && f ? W6(y + D * C + O, o[1][0]) / C : U6(y + (l ? T : -T) * C + O, o[0][0]) / C, j = Math.max(j, e);
			}
			if (s) {
				let e = 0;
				e = !c && !l || l && !c && f ? U6(y + D * C, s[1][0]) / C : W6(y + (l ? T : -T) * C, s[0][0]) / C, j = Math.max(j, e);
			}
		}
	}
	T += T < 0 ? j : -j, w += w < 0 ? A : -A, i && (f ? E > D * C ? T = (K6(c, l) ? -w : w) / C : w = (K6(c, l) ? -T : T) * C : u ? (T = w / C, l = c) : (w = T * C, c = l));
	let M = c ? y + w : y, N = l ? b + T : b;
	return {
		width: x + (c ? -w : w),
		height: S + (l ? -T : T),
		x: a[0] * w * (c ? -1 : 1) + M,
		y: a[1] * T * (l ? -1 : 1) + N
	};
}
var J6 = {
	width: 0,
	height: 0,
	x: 0,
	y: 0
}, Y6 = {
	...J6,
	pointerX: 0,
	pointerY: 0,
	aspectRatio: 1
};
function X6(e, t, n) {
	let r = t.position.x + e.position.x, i = t.position.y + e.position.y, a = e.measured.width ?? 0, o = e.measured.height ?? 0, s = n[0] * a, c = n[1] * o;
	return [[r - s, i - c], [r + a - s, i + o - c]];
}
function Z6({ domNode: e, nodeId: t, getStoreItems: n, onChange: r, onEnd: i }) {
	let a = R1(e), o = {
		controlDirection: H6("bottom-right"),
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
		let m = { ...J6 }, h = { ...Y6 };
		o = {
			boundaries: s,
			resizeDirection: l,
			keepAspectRatio: c,
			controlDirection: H6(e)
		};
		let g, _ = null, v = [], y, b, x, S = n0().on("start", (e) => {
			let { nodeLookup: r, transform: i, snapGrid: a, snapToGrid: o, nodeOrigin: s, paneDomNode: c } = n();
			if (g = r.get(t), !g) return;
			_ = c?.getBoundingClientRect() ?? null;
			let { xSnapped: l, ySnapped: d } = f3(e.sourceEvent, {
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
			}, y = void 0, b = i3(g.extent) ? g.extent : void 0, g.parentId && (g.extent === "parent" || g.expandParent) && (y = r.get(g.parentId)), y && g.extent === "parent" && (b = [[0, 0], [y.measured.width, y.measured.height]]), v = [], x = void 0;
			for (let [e, n] of r) if (n.parentId === t && (v.push({
				id: e,
				position: { ...n.position },
				extent: n.extent
			}), n.extent === "parent" || n.expandParent)) {
				let e = X6(n, g, n.origin ?? s);
				x = x ? [[Math.min(e[0][0], x[0][0]), Math.min(e[0][1], x[0][1])], [Math.max(e[1][0], x[1][0]), Math.max(e[1][1], x[1][1])]] : e;
			}
			u?.(e, { ...m });
		}).on("drag", (e) => {
			let { transform: t, snapGrid: i, snapToGrid: a, nodeOrigin: s } = n(), c = f3(e.sourceEvent, {
				transform: t,
				snapGrid: i,
				snapToGrid: a,
				containerBounds: _
			}), l = [];
			if (!g) return;
			let { x: u, y: f, width: S, height: C } = m, w = {}, T = g.origin ?? s, { width: E, height: D, x: O, y: k } = q6(h, o.controlDirection, c, o.boundaries, o.keepAspectRatio, T, b, x), A = E !== S, j = D !== C, M = O !== u && A, N = k !== f && j;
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
			let F = V6({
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
var Q6 = /* @__PURE__ */ Xt(((t, n) => {
	n.exports = Object.prototype.hasOwnProperty.call(e, "module.exports") ? e["module.exports"] : { ...e };
})), $6 = /* @__PURE__ */ Xt(((e) => {
	var t = Q6();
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
})), eb = /* @__PURE__ */ Xt(((e, t) => {
	t.exports = $6();
})), tb = /* @__PURE__ */ Xt(((e) => {
	var t = Q6(), n = eb();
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
})), nb = /* @__PURE__ */ Qt((/* @__PURE__ */ Xt(((e, t) => {
	t.exports = tb();
})))(), 1), rb = (e) => {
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
			n.clear();
		}
	}, o = t = e(r, i, a);
	return a;
}, ib = (e) => e ? rb(e) : rb, { useDebugValue: ab } = p, { useSyncExternalStoreWithSelector: ob } = nb.default, sb = (e) => e;
function cb(e, t = sb, n) {
	let r = ob(e.subscribe, e.getState, e.getServerState || e.getInitialState, t, n);
	return ab(r), r;
}
var lb = (e, t) => {
	let n = ib(e), r = (e, r = t) => cb(n, e, r);
	return Object.assign(r, n), r;
}, ub = (e, t) => e ? lb(e, t) : lb;
// ../node_modules/zustand/esm/shallow.mjs
function db(e, t) {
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
// ../node_modules/@xyflow/react/dist/esm/index.js
var fb = t(null), pb = fb.Provider, mb = d4.error001("react");
function hb(e, t) {
	let n = o(fb);
	if (n === null) throw Error(mb);
	return cb(n, e, t);
}
function gb() {
	let e = o(fb);
	if (e === null) throw Error(mb);
	return l(() => ({
		getState: e.getState,
		setState: e.setState,
		subscribe: e.subscribe
	}), [e]);
}
var _b = { display: "none" }, vb = {
	position: "absolute",
	width: 1,
	height: 1,
	margin: -1,
	border: 0,
	padding: 0,
	overflow: "hidden",
	clip: "rect(0px, 0px, 0px, 0px)",
	clipPath: "inset(100%)"
}, yb = "react-flow__node-desc", bb = "react-flow__edge-desc", xb = "react-flow__aria-live", Sb = (e) => e.ariaLiveMessage, Cb = (e) => e.ariaLabelConfig;
function wb({ rfId: e }) {
	let t = hb(Sb);
	return K("div", {
		id: `${xb}-${e}`,
		"aria-live": "assertive",
		"aria-atomic": "true",
		style: vb,
		children: t
	});
}
function Tb({ rfId: e, disableKeyboardA11y: t }) {
	let n = hb(Cb);
	return q(Ze, { children: [
		K("div", {
			id: `${yb}-${e}`,
			style: _b,
			children: t ? n["node.a11yDescription.default"] : n["node.a11yDescription.keyboardDisabled"]
		}),
		K("div", {
			id: `${bb}-${e}`,
			style: _b,
			children: n["edge.a11yDescription.default"]
		}),
		!t && K(wb, { rfId: e })
	] });
}
var Eb = r(({ position: e = "top-left", children: t, className: n, style: r, ...i }, a) => {
	let o = `${e}`.split("-");
	return K("div", {
		className: Mg([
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
Eb.displayName = "Panel";
var Db = "https://reactflow.dev?utm_source=attribution";
function Ob({ proOptions: e, position: t = "bottom-right" }) {
	return s(() => {}, []), e?.hideAttribution ? null : K(Eb, {
		position: t,
		className: "react-flow__attribution",
		"data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${Db}`,
		children: K("a", {
			href: Db,
			target: "_blank",
			rel: "noopener noreferrer",
			"aria-label": "React Flow attribution",
			children: "React Flow"
		})
	});
}
var kb = (e) => {
	let t = [], n = [];
	for (let [, n] of e.nodeLookup) n.selected && t.push(n.internals.userNode);
	for (let [, t] of e.edgeLookup) t.selected && n.push(t);
	return {
		selectedNodes: t,
		selectedEdges: n
	};
}, Ab = (e) => e.id;
function jb(e, t) {
	return db(e.selectedNodes.map(Ab), t.selectedNodes.map(Ab)) && db(e.selectedEdges.map(Ab), t.selectedEdges.map(Ab));
}
function Mb({ onSelectionChange: e }) {
	let t = gb(), { selectedNodes: n, selectedEdges: r } = hb(kb, jb);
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
var Nb = (e) => !!e.onSelectionChangeHandlers;
function Pb({ onSelectionChange: e }) {
	let t = hb(Nb);
	return e || t ? K(Mb, { onSelectionChange: e }) : null;
}
var Fb = [0, 0], Ib = {
	x: 0,
	y: 0,
	zoom: 1
}, Lb = [.../* @__PURE__ */ "nodes.edges.defaultNodes.defaultEdges.onConnect.onConnectStart.onConnectEnd.onClickConnectStart.onClickConnectEnd.nodesDraggable.autoPanOnNodeFocus.nodesConnectable.nodesFocusable.edgesFocusable.edgesReconnectable.elevateNodesOnSelect.elevateEdgesOnSelect.minZoom.maxZoom.nodeExtent.onNodesChange.onEdgesChange.elementsSelectable.connectionMode.snapGrid.snapToGrid.translateExtent.connectOnClick.defaultEdgeOptions.fitView.fitViewOptions.onNodesDelete.onEdgesDelete.onDelete.onNodeDrag.onNodeDragStart.onNodeDragStop.onSelectionDrag.onSelectionDragStart.onSelectionDragStop.onMoveStart.onMove.onMoveEnd.noPanClassName.nodeOrigin.autoPanOnConnect.autoPanOnNodeDrag.onError.connectionRadius.isValidConnection.selectNodesOnDrag.nodeDragThreshold.connectionDragThreshold.onBeforeDelete.debug.autoPanSpeed.ariaLabelConfig.zIndexMode".split("."), "rfId"], Rb = (e) => ({
	setNodes: e.setNodes,
	setEdges: e.setEdges,
	setMinZoom: e.setMinZoom,
	setMaxZoom: e.setMaxZoom,
	setTranslateExtent: e.setTranslateExtent,
	setNodeExtent: e.setNodeExtent,
	reset: e.reset,
	setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), zb = {
	translateExtent: f4,
	nodeOrigin: Fb,
	minZoom: .5,
	maxZoom: 2,
	elementsSelectable: !0,
	noPanClassName: "nopan",
	rfId: "1"
};
function Bb(e) {
	let { setNodes: t, setEdges: n, setMinZoom: r, setMaxZoom: i, setTranslateExtent: a, setNodeExtent: o, reset: c, setDefaultNodesAndEdges: l } = hb(Rb, db), u = gb();
	s(() => (l(e.defaultNodes, e.defaultEdges), () => {
		f.current = zb, c();
	}), []);
	let f = d(zb);
	return s(() => {
		for (let s of Lb) {
			let c = e[s];
			c !== f.current[s] && e[s] !== void 0 && (s === "nodes" ? t(c) : s === "edges" ? n(c) : s === "minZoom" ? r(c) : s === "maxZoom" ? i(c) : s === "translateExtent" ? a(c) : s === "nodeExtent" ? o(c) : s === "ariaLabelConfig" ? u.setState({ ariaLabelConfig: u3(c) }) : s === "fitView" ? u.setState({ fitViewQueued: c }) : s === "fitViewOptions" ? u.setState({ fitViewOptions: c }) : u.setState({ [s]: c }));
		}
		f.current = e;
	}, Lb.map((t) => e[t])), null;
}
function Vb() {
	return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function Hb(e) {
	let [t, n] = f(e === "system" ? null : e);
	return s(() => {
		if (e !== "system") {
			n(e);
			return;
		}
		let t = Vb(), r = () => n(t?.matches ? "dark" : "light");
		return r(), t?.addEventListener("change", r), () => {
			t?.removeEventListener("change", r);
		};
	}, [e]), t === null ? Vb()?.matches ? "dark" : "light" : t;
}
var Ub = typeof document < "u" ? document : null;
function Wb(e = null, t = {
	target: Ub,
	actInsideInputWithModifier: !0
}) {
	let [n, r] = f(!1), i = d(!1), a = d(/* @__PURE__ */ new Set([])), [o, c] = l(() => {
		if (e !== null) {
			let t = (Array.isArray(e) ? e : [e]).filter((e) => typeof e == "string").map((e) => e.replace(/\+/g, "\n").replace("\n\n", "\n+").split("\n"));
			return [t, t.reduce((e, t) => e.concat(...t), [])];
		}
		return [[], []];
	}, [e]);
	return s(() => {
		let n = t?.target ?? Ub, s = t?.actInsideInputWithModifier ?? !0;
		if (e !== null) {
			let e = (e) => {
				if (i.current = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey, (!i.current || i.current && !s) && g3(e)) return !1;
				let n = Kb(e.code, c);
				if (a.current.add(e[n]), Gb(o, a.current, !1)) {
					let n = e.composedPath?.()?.[0] || e.target, a = n?.nodeName === "BUTTON" || n?.nodeName === "A";
					t.preventDefault !== !1 && (i.current || !a) && e.preventDefault(), r(!0);
				}
			}, l = (e) => {
				let t = Kb(e.code, c);
				Gb(o, a.current, !0) ? (r(!1), a.current.clear()) : a.current.delete(e[t]), e.key === "Meta" && a.current.clear(), i.current = !1;
			}, u = () => {
				a.current.clear(), r(!1);
			};
			return n?.addEventListener("keydown", e), n?.addEventListener("keyup", l), window.addEventListener("blur", u), window.addEventListener("contextmenu", u), () => {
				n?.removeEventListener("keydown", e), n?.removeEventListener("keyup", l), window.removeEventListener("blur", u), window.removeEventListener("contextmenu", u);
			};
		}
	}, [e, r]), n;
}
function Gb(e, t, n) {
	return e.filter((e) => n || e.length === t.size).some((e) => e.every((e) => t.has(e)));
}
function Kb(e, t) {
	return t.includes(e) ? "code" : "key";
}
var qb = () => {
	let e = gb();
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
			let { width: r, height: i, minZoom: a, maxZoom: o, panZoom: s } = e.getState(), c = n3(t, r, i, a, o, n?.padding ?? .1);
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
			return Z4(l, r, n.snapToGrid ?? a, u);
		},
		flowToScreenPosition: (t) => {
			let { transform: n, domNode: r } = e.getState();
			if (!r) return t;
			let { x: i, y: a } = r.getBoundingClientRect(), o = Q4(t, n);
			return {
				x: o.x + i,
				y: o.y + a
			};
		}
	}), []);
};
function Jb(e, t) {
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
		for (let e of t) Yb(e, i);
		n.push(i);
	}
	return i.length && i.forEach((e) => {
		e.index === void 0 ? n.push({ ...e.item }) : n.splice(e.index, 0, { ...e.item });
	}), n;
}
function Yb(e, t) {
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
function Xb(e, t) {
	return Jb(e, t);
}
function Zb(e, t) {
	return Jb(e, t);
}
function Qb(e, t) {
	return {
		id: e,
		type: "select",
		selected: t
	};
}
function $b(e, t = /* @__PURE__ */ new Set()) {
	let n = [];
	for (let [r, i] of e) {
		let e = t.has(r);
		(i.selected !== void 0 || e) && i.selected !== e && n.push(Qb(i.id, e));
	}
	return n;
}
function e8({ items: e = [], lookup: t }) {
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
function t8(e) {
	return {
		id: e.id,
		type: "remove"
	};
}
var n8 = Y4("React Flow", "https://reactflow.dev/");
function r8(e, t, n = {}) {
	return k3(e, t, {
		...n,
		onError: n.onError ?? n8
	});
}
var i8 = (e) => C4(e), a8 = (e) => S4(e);
function o8(e) {
	return r(e);
}
var s8 = typeof window < "u" ? c : s;
function c8(e) {
	let [t, n] = f(BigInt(0)), [r] = f(() => l8(() => n((e) => e + BigInt(1))));
	return s8(() => {
		let t = r.get();
		t.length && (e(t), r.reset());
	}, [t]), r;
}
function l8(e) {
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
var u8 = t(null);
function d8({ children: e }) {
	let t = gb(), n = c8(a((e) => {
		let { nodes: n = [], setNodes: r, hasDefaultNodes: i, onNodesChange: a, nodeLookup: o, fitViewQueued: s, onNodesChangeMiddlewareMap: c } = t.getState(), l = n;
		for (let t of e) l = typeof t == "function" ? t(l) : t;
		let u = e8({
			items: l,
			lookup: o
		});
		for (let e of c.values()) u = e(u);
		i && r(l), u.length > 0 ? a?.(u) : s && window.requestAnimationFrame(() => {
			let { fitViewQueued: e, nodes: n, setNodes: r } = t.getState();
			e && r(n);
		});
	}, [])), r = c8(a((e) => {
		let { edges: n = [], setEdges: r, hasDefaultEdges: i, onEdgesChange: a, edgeLookup: o } = t.getState(), s = n;
		for (let t of e) s = typeof t == "function" ? t(s) : t;
		i ? r(s) : a && a(e8({
			items: s,
			lookup: o
		}));
	}, [])), i = l(() => ({
		nodeQueue: n,
		edgeQueue: r
	}), []);
	return K(u8.Provider, {
		value: i,
		children: e
	});
}
function f8() {
	let e = o(u8);
	if (!e) throw Error("useBatchContext must be used within a BatchProvider");
	return e;
}
var p8 = (e) => !!e.panZoom;
function m8() {
	let e = qb(), t = gb(), n = f8(), r = hb(p8), i = l(() => {
		let e = (e) => t.getState().nodeLookup.get(e), r = (e) => {
			n.nodeQueue.push(e);
		}, i = (e) => {
			n.edgeQueue.push(e);
		}, a = (e) => {
			let { nodeLookup: n, nodeOrigin: r } = t.getState(), i = i8(e) ? e : n.get(e.id), a = i.parentId ? s3(i.position, i.measured, i.parentId, n, r) : i.position;
			return H4({
				...i,
				position: a,
				width: i.measured?.width ?? i.width,
				height: i.measured?.height ?? i.height
			}, i.parentId ? void 0 : r);
		}, o = (e, t, n = { replace: !1 }) => {
			r((r) => r.map((r) => {
				if (r.id === e) {
					let e = typeof t == "function" ? t(r) : t;
					return n.replace && i8(e) ? e : {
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
					return n.replace && a8(e) ? e : {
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
				let { nodes: r, edges: i, onNodesDelete: a, onEdgesDelete: o, triggerNodeChanges: s, triggerEdgeChanges: c, onDelete: l, onBeforeDelete: u } = t.getState(), { nodes: d, edges: f } = await N4({
					nodesToRemove: e,
					edgesToRemove: n,
					nodes: r,
					edges: i,
					onBeforeDelete: u
				}), p = f.length > 0, m = d.length > 0;
				if (p) {
					let e = f.map(t8);
					o?.(f), c(e);
				}
				if (m) {
					let e = d.map(t8);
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
				let i = q4(e), o = i ? e : a(e), s = r !== void 0;
				if (!o) return [];
				let { nodeOrigin: c } = t.getState();
				return (r || t.getState().nodes).filter((r) => {
					let a = t.getState().nodeLookup.get(r.id);
					if (a && !i && (r.id === e.id || !a.internals.positionAbsolute)) return !1;
					let l = H4(s ? r : a, c), u = K4(l, o);
					return n && u > 0 || u >= l.width * l.height || u >= o.width * o.height;
				});
			},
			isNodeIntersecting: (e, t, n = !0) => {
				let r = q4(e) ? e : a(e);
				if (!r) return !1;
				let i = K4(r, t);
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
				return E4(e, {
					nodeLookup: n,
					nodeOrigin: r
				});
			},
			getHandleConnections: ({ type: e, id: n, nodeId: r }) => Array.from(t.getState().connectionLookup.get(`${r}-${e}${n ? `-${n}` : ""}`)?.values() ?? []),
			getNodeConnections: ({ type: e, handleId: n, nodeId: r }) => Array.from(t.getState().connectionLookup.get(`${r}${e ? n ? `-${e}-${n}` : `-${e}` : ""}`)?.values() ?? []),
			fitView: async (e) => {
				let r = t.getState().fitViewResolver ?? l3();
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
var h8 = (e) => e.selected, g8 = typeof window < "u" ? window : void 0;
function _8({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
	let n = gb(), { deleteElements: r } = m8(), i = Wb(e, { actInsideInputWithModifier: !1 }), a = Wb(t, { target: g8 });
	s(() => {
		if (i) {
			let { edges: e, nodes: t } = n.getState();
			r({
				nodes: t.filter(h8),
				edges: e.filter(h8)
			}), n.setState({ nodesSelectionActive: !1 });
		}
	}, [i]), s(() => {
		n.setState({ multiSelectionActive: a });
	}, [a]);
}
function v8(e) {
	let t = gb();
	s(() => {
		let n = () => {
			if (!e.current || !(e.current.checkVisibility?.() ?? !0)) return !1;
			let n = p3(e.current);
			(n.height === 0 || n.width === 0) && t.getState().onError?.("004", d4.error004()), t.setState({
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
var y8 = {
	position: "absolute",
	width: "100%",
	height: "100%",
	top: 0,
	left: 0
}, b8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	lib: e.lib,
	connectionInProgress: e.connection.inProgress
});
function x8({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: n = !0, panOnScroll: r = !1, panActivationKeyPressed: i, panOnScrollSpeed: o = .5, panOnScrollMode: c = g4.Free, zoomOnDoubleClick: l = !0, panOnDrag: u = !0, defaultViewport: f, translateExtent: p, minZoom: m, maxZoom: h, zoomActivationKeyCode: g, preventScrolling: _ = !0, children: v, noWheelClassName: y, noPanClassName: b, onViewportChange: x, isControlledViewport: S, paneClickDistance: C, selectionOnDrag: w }) {
	let T = gb(), E = d(null), { userSelectionActive: D, lib: O, connectionInProgress: k } = hb(b8, db), A = Wb(g), j = d();
	v8(E);
	let M = a((e) => {
		x?.({
			x: e[0],
			y: e[1],
			zoom: e[2]
		}), S || T.setState({ transform: e });
	}, [x, S]);
	return s(() => {
		if (E.current) {
			j.current = z6({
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
			panOnDrag: u,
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
		u,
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
		style: y8,
		children: v
	});
}
var S8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	userSelectionRect: e.userSelectionRect
});
function C8() {
	let { userSelectionActive: e, userSelectionRect: t } = hb(S8, db);
	return e && t ? K("div", {
		className: "react-flow__selection react-flow__container",
		style: {
			width: t.width,
			height: t.height,
			transform: `translate(${t.x}px, ${t.y}px)`
		}
	}) : null;
}
var w8 = (e, t) => (n) => {
	n.target === t.current && e?.(n);
}, T8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	elementsSelectable: e.elementsSelectable,
	dragging: e.paneDragging,
	panBy: e.panBy,
	autoPanSpeed: e.autoPanSpeed
});
function E8({ isSelecting: e, selectionKeyPressed: t, selectionMode: n = _4.Full, panOnDrag: r, autoPanOnSelection: i, paneClickDistance: a, selectionOnDrag: o, onSelectionStart: c, onSelectionEnd: l, onPaneClick: u, onPaneContextMenu: f, onPaneScroll: p, onPaneMouseEnter: m, onPaneMouseMove: h, onPaneMouseLeave: g, children: _ }) {
	let v = d(0), y = gb(), { userSelectionActive: b, elementsSelectable: x, dragging: S, panBy: C, autoPanSpeed: w } = hb(T8, db), T = x && (e || b), E = d(null), D = d(), O = d(/* @__PURE__ */ new Set()), k = d(/* @__PURE__ */ new Set()), A = d(!1), j = d(!1), M = d({
		x: 0,
		y: 0
	}), N = d(!1), P = (e) => {
		if (j.current || A.current || y.getState().connection.inProgress) {
			j.current = !1, A.current = !1;
			return;
		}
		let { connectionClickStartHandle: t, connection: n, onClickConnectEnd: r, resetSelectedElements: i } = y.getState();
		if (t) {
			let t = structuredClone(n);
			delete t.inProgress, t.toPosition = t.toHandle ? t.toHandle.position : null, r?.(e.nativeEvent, t), y.setState({ connectionClickStartHandle: null });
		}
		u?.(e), i(), y.setState({ nodesSelectionActive: !1 });
	}, F = (e) => {
		Array.isArray(r) && r?.includes(2) ? e.preventDefault() : f?.(e);
	}, ee = p ? (e) => p(e) : void 0, te = (e) => {
		j.current &&= (e.stopPropagation(), !1);
	}, ne = (n) => {
		if (n.pointerType === "touch" && r !== !1 && !t) return;
		let { domNode: i, transform: a } = y.getState();
		if (D.current = i?.getBoundingClientRect(), !D.current) return;
		let s = n.target === E.current;
		if (!s && n.target.closest(".nokey") || !e || !(o && s || t) || n.button !== 0 || !n.isPrimary) return;
		n.target?.setPointerCapture?.(n.pointerId), j.current = !1;
		let { x: c, y: l } = v3(n.nativeEvent, D.current), u = Z4({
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
	function I(e, t) {
		let { userSelectionRect: r } = y.getState();
		if (!r) return;
		let { transform: i, nodeLookup: a, edgeLookup: o, connectionLookup: s, triggerNodeChanges: c, triggerEdgeChanges: l, defaultEdgeOptions: u } = y.getState(), d = {
			x: r.startX,
			y: r.startY
		}, { x: f, y: p } = Q4(d, i), m = {
			startX: d.x,
			startY: d.y,
			x: e < f ? e : f,
			y: t < p ? t : p,
			width: Math.abs(e - f),
			height: Math.abs(t - p)
		}, h = O.current, g = k.current;
		O.current = new Set(O4(a, m, i, n === _4.Partial, !0).map((e) => e.id)), k.current = /* @__PURE__ */ new Set();
		let _ = u?.selectable ?? !0;
		for (let e of O.current) {
			let t = s.get(e);
			if (t) for (let { edgeId: e } of t.values()) {
				let t = o.get(e);
				t && (t.selectable ?? _) && k.current.add(e);
			}
		}
		c3(h, O.current) || c($b(a, O.current)), c3(g, k.current) || l($b(o, k.current)), y.setState({
			userSelectionRect: m,
			userSelectionActive: !0,
			nodesSelectionActive: !1
		});
	}
	function L() {
		if (!i || !D.current) return;
		let [e, t] = R4(M.current, D.current, w);
		C({
			x: e,
			y: t
		}).then((e) => {
			if (!j.current || !e) {
				v.current = requestAnimationFrame(L);
				return;
			}
			let { x: t, y: n } = M.current;
			I(t, n), v.current = requestAnimationFrame(L);
		});
	}
	let R = () => {
		cancelAnimationFrame(v.current), v.current = 0, N.current = !1;
	};
	s(() => () => R(), []);
	let re = (e) => {
		let { userSelectionRect: n, transform: r, resetSelectedElements: i } = y.getState();
		if (!D.current || !n) return;
		let { x: o, y: s } = v3(e.nativeEvent, D.current);
		M.current = {
			x: o,
			y: s
		};
		let l = Q4({
			x: n.startX,
			y: n.startY
		}, r);
		if (!j.current) {
			let n = t ? 0 : a;
			if (Math.hypot(o - l.x, s - l.y) <= n) return;
			i(), c?.(e);
		}
		j.current = !0, N.current ||= (L(), !0), I(o, s);
	}, z = (e) => {
		T ? e.button === 0 && (e.target?.releasePointerCapture?.(e.pointerId), !b && e.target === E.current && y.getState().userSelectionRect && P?.(e), y.setState({
			userSelectionActive: !1,
			userSelectionRect: null
		}), j.current && (l?.(e), y.setState({ nodesSelectionActive: O.current.size > 0 })), R()) : e.target === E.current && y.getState().connection.inProgress && (A.current = !0);
	}, ie = (e) => {
		e.target?.releasePointerCapture?.(e.pointerId), R();
	}, ae = r === !0 || Array.isArray(r) && r.includes(0);
	return q("div", {
		className: Mg(["react-flow__pane", {
			draggable: ae,
			dragging: S,
			selection: e
		}]),
		onClick: T ? void 0 : w8(P, E),
		onContextMenu: w8(F, E),
		onWheel: w8(ee, E),
		onPointerEnter: T ? void 0 : m,
		onPointerMove: T ? re : h,
		onPointerUp: z,
		onPointerCancel: T ? ie : void 0,
		onPointerDownCapture: T ? ne : void 0,
		onClickCapture: T ? te : void 0,
		onPointerLeave: g,
		ref: E,
		style: y8,
		children: [_, K(C8, {})]
	});
}
function D8({ id: e, store: t, unselect: n = !1, nodeRef: r }) {
	let { addSelectedNodes: i, unselectNodesAndEdges: a, multiSelectionActive: o, nodeLookup: s, onError: c } = t.getState(), l = s.get(e);
	l ? (t.setState({ nodesSelectionActive: !1 }), l.selected ? (n || l.selected && o) && (a({
		nodes: [l],
		edges: []
	}), requestAnimationFrame(() => r?.current?.blur())) : i([e])) : c?.("012", d4.error012(e));
}
function O8({ nodeRef: e, disabled: t = !1, noDragClassName: n, handleSelector: r, nodeId: i, isSelectable: a, nodeClickDistance: o }) {
	let c = gb(), [l, u] = f(!1), p = d();
	return s(() => {
		if (!t) return p.current = m6({
			getStoreItems: () => c.getState(),
			onNodeMouseDown: (t) => {
				D8({
					id: t,
					store: c,
					nodeRef: e
				});
			},
			onDragStart: () => {
				u(!0);
			},
			onDragStop: () => {
				u(!1);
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
var k8 = (e) => (t) => t.selected && (t.draggable || e && t.draggable === void 0);
function A8() {
	let e = gb();
	return a((t) => {
		let { nodeExtent: n, snapToGrid: r, snapGrid: i, nodesDraggable: a, onError: o, updateNodePositions: s, nodeLookup: c, nodeOrigin: l } = e.getState(), u = /* @__PURE__ */ new Map(), d = k8(a), f = r ? i[0] : 5, p = r ? i[1] : 5, m = t.direction.x * f * t.factor, h = t.direction.y * p * t.factor;
		for (let [, e] of c) {
			if (!d(e)) continue;
			let t = {
				x: e.internals.positionAbsolute.x + m,
				y: e.internals.positionAbsolute.y + h
			};
			r && (t = X4(t, i));
			let { position: a, positionAbsolute: s } = M4({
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
var j8 = t(null), M8 = j8.Provider;
j8.Consumer;
var N8 = () => o(j8), P8 = (e) => ({
	connectOnClick: e.connectOnClick,
	noPanClassName: e.noPanClassName,
	rfId: e.rfId
}), F8 = t(null);
function I8({ children: e }) {
	let t = hb(P8, db);
	return K(F8.Provider, {
		value: t,
		children: e
	});
}
function L8() {
	let e = o(F8);
	if (!e) throw Error("useHandleConfig must be used within a HandleConfigProvider");
	return e;
}
var R8 = {
	connectingFrom: !1,
	connectingTo: !1,
	clickConnecting: !1,
	isPossibleEndHandle: !0,
	connectionInProcess: !1,
	clickConnectionInProcess: !1,
	valid: !1
}, z8 = (e, t, n) => (r) => {
	let { connectionClickStartHandle: i, connectionMode: a, connection: o } = r, { fromHandle: s, toHandle: c, isValid: l } = o;
	if (!s && !i) return R8;
	let u = c?.nodeId === e && c?.id === t && c?.type === n;
	return {
		connectingFrom: s?.nodeId === e && s?.id === t && s?.type === n,
		connectingTo: u,
		clickConnecting: i?.nodeId === e && i?.id === t && i?.type === n,
		isPossibleEndHandle: a === h4.Strict ? s?.type !== n : e !== s?.nodeId || t !== s?.id,
		connectionInProcess: !!s,
		clickConnectionInProcess: !!i,
		valid: u && l
	};
};
function B8({ type: e = "source", position: t = $.Top, isValidConnection: n, isConnectable: r = !0, isConnectableStart: i = !0, isConnectableEnd: a = !0, id: o, onConnect: s, children: c, className: l, onMouseDown: u, onTouchStart: d, ...f }, p) {
	let m = o || null, h = e === "target", g = gb(), _ = N8(), { connectOnClick: v, noPanClassName: y, rfId: b } = L8(), { connectingFrom: x, connectingTo: S, clickConnecting: C, isPossibleEndHandle: w, connectionInProcess: T, clickConnectionInProcess: E, valid: D } = hb(z8(_, m, e), db);
	_ || g.getState().onError?.("010", d4.error010());
	let O = (e) => {
		let { defaultEdgeOptions: t, onConnect: n, hasDefaultEdges: r } = g.getState(), i = {
			...t,
			...e
		};
		if (r) {
			let { edges: e, setEdges: t, onError: n } = g.getState();
			t(r8(i, e, { onError: n }));
		}
		n?.(i), s?.(i);
	}, k = (e) => {
		if (!_) return;
		let t = _3(e.nativeEvent);
		if (i && (t && e.button === 0 || !t)) {
			let t = g.getState();
			w6.onPointerDown(e.nativeEvent, {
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
		className: Mg([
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
			let p = m3(t.target), h = n || c, { connection: v, isValid: y } = w6.isValid(t.nativeEvent, {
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
var V8 = i(o8(B8));
function H8({ data: e, isConnectable: t, sourcePosition: n = $.Bottom }) {
	return q(Ze, { children: [e?.label, K(V8, {
		type: "source",
		position: n,
		isConnectable: t
	})] });
}
function U8({ data: e, isConnectable: t, targetPosition: n = $.Top, sourcePosition: r = $.Bottom }) {
	return q(Ze, { children: [
		K(V8, {
			type: "target",
			position: n,
			isConnectable: t
		}),
		e?.label,
		K(V8, {
			type: "source",
			position: r,
			isConnectable: t
		})
	] });
}
function W8() {
	return null;
}
function G8({ data: e, isConnectable: t, targetPosition: n = $.Top }) {
	return q(Ze, { children: [K(V8, {
		type: "target",
		position: n,
		isConnectable: t
	}), e?.label] });
}
var K8 = {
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
}, q8 = {
	input: H8,
	default: U8,
	output: G8,
	group: W8
};
function J8(e) {
	return e.internals.handleBounds === void 0 ? {
		width: e.width ?? e.initialWidth ?? e.style?.width,
		height: e.height ?? e.initialHeight ?? e.style?.height
	} : {
		width: e.width ?? e.style?.width,
		height: e.height ?? e.style?.height
	};
}
var Y8 = (e) => {
	let { width: t, height: n, x: r, y: i } = D4(e.nodeLookup, { filter: (e) => !!e.selected });
	return {
		width: J4(t) ? t : null,
		height: J4(n) ? n : null,
		userSelectionActive: e.userSelectionActive,
		transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${i}px)`
	};
};
function X8({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: n }) {
	let r = gb(), { width: i, height: a, transformString: o, userSelectionActive: c } = hb(Y8, db), l = A8(), u = d(null);
	s(() => {
		n || u.current?.focus({ preventScroll: !0 });
	}, [n]);
	let f = !c && i !== null && a !== null;
	if (O8({
		nodeRef: u,
		disabled: !f
	}), !f) return null;
	let p = e ? (t) => {
		e(t, r.getState().nodes.filter((e) => e.selected));
	} : void 0;
	return K("div", {
		className: Mg([
			"react-flow__nodesselection",
			"react-flow__container",
			t
		]),
		style: { transform: o },
		children: K("div", {
			ref: u,
			className: "react-flow__nodesselection-rect",
			onContextMenu: p,
			tabIndex: n ? void 0 : -1,
			onKeyDown: n ? void 0 : (e) => {
				Object.prototype.hasOwnProperty.call(K8, e.key) && (e.preventDefault(), l({
					direction: K8[e.key],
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
var Z8 = typeof window < "u" ? window : void 0, Q8 = (e) => ({
	nodesSelectionActive: e.nodesSelectionActive,
	userSelectionActive: e.userSelectionActive
});
function $8({ children: e, onPaneClick: t, onPaneMouseEnter: n, onPaneMouseMove: r, onPaneMouseLeave: i, onPaneContextMenu: a, onPaneScroll: o, paneClickDistance: s, deleteKeyCode: c, selectionKeyCode: l, selectionOnDrag: u, selectionMode: d, onSelectionStart: f, onSelectionEnd: p, multiSelectionKeyCode: m, panActivationKeyCode: h, zoomActivationKeyCode: g, elementsSelectable: _, zoomOnScroll: v, zoomOnPinch: y, panOnScroll: b, panOnScrollSpeed: x, panOnScrollMode: S, zoomOnDoubleClick: C, panOnDrag: w, autoPanOnSelection: T, defaultViewport: E, translateExtent: D, minZoom: O, maxZoom: k, preventScrolling: A, onSelectionContextMenu: j, noWheelClassName: M, noPanClassName: N, disableKeyboardA11y: P, onViewportChange: F, isControlledViewport: ee }) {
	let { nodesSelectionActive: te, userSelectionActive: ne } = hb(Q8, db), I = Wb(l, { target: Z8 }), L = Wb(h, { target: Z8 }), R = L || w, re = L || b, z = u && R !== !0, ie = I || ne || z;
	return _8({
		deleteKeyCode: c,
		multiSelectionKeyCode: m
	}), K(x8, {
		onPaneContextMenu: a,
		elementsSelectable: _,
		zoomOnScroll: v,
		zoomOnPinch: y,
		panOnScroll: re,
		panActivationKeyPressed: L,
		panOnScrollSpeed: x,
		panOnScrollMode: S,
		zoomOnDoubleClick: C,
		panOnDrag: !I && R,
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
		selectionOnDrag: z,
		children: q(E8, {
			onSelectionStart: f,
			onSelectionEnd: p,
			onPaneClick: t,
			onPaneMouseEnter: n,
			onPaneMouseMove: r,
			onPaneMouseLeave: i,
			onPaneContextMenu: a,
			onPaneScroll: o,
			panOnDrag: R,
			autoPanOnSelection: T,
			isSelecting: !!ie,
			selectionMode: d,
			selectionKeyPressed: I,
			paneClickDistance: s,
			selectionOnDrag: z,
			children: [e, te && K(X8, {
				onSelectionContextMenu: j,
				noPanClassName: N,
				disableKeyboardA11y: P
			})]
		})
	});
}
$8.displayName = "FlowRenderer";
var ex = i($8), tx = (e) => (t) => e ? O4(t.nodeLookup, {
	x: 0,
	y: 0,
	width: t.width,
	height: t.height
}, t.transform, !0).map((e) => e.id) : Array.from(t.nodeLookup.keys());
function nx(e) {
	return hb(a(tx(e), [e]), db);
}
var rx = (e) => e.updateNodeInternals;
function ix() {
	let e = hb(rx), [t] = f(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((t) => {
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
function ax({ node: e, nodeType: t, hasDimensions: n, resizeObserver: r }) {
	let i = gb(), a = d(null), o = d(null), c = d(e.sourcePosition), l = d(e.targetPosition), u = d(t), f = n && !!e.internals.handleBounds;
	return s(() => {
		!a.current || e.hidden || f && o.current === a.current || (o.current && r?.unobserve(o.current), r?.observe(a.current), o.current = a.current);
	}, [f, e.hidden]), s(() => () => {
		o.current &&= (r?.unobserve(o.current), null);
	}, []), s(() => {
		if (a.current) {
			let n = u.current !== t, r = c.current !== e.sourcePosition, o = l.current !== e.targetPosition;
			(n || r || o) && (u.current = t, c.current = e.sourcePosition, l.current = e.targetPosition, i.getState().updateNodeInternals(/* @__PURE__ */ new Map([[e.id, {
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
function ox({ id: e, onClick: t, onMouseEnter: n, onMouseMove: r, onMouseLeave: i, onContextMenu: a, onDoubleClick: o, nodesDraggable: s, elementsSelectable: c, nodesConnectable: l, nodesFocusable: u, resizeObserver: d, noDragClassName: f, noPanClassName: p, disableKeyboardA11y: m, rfId: h, nodeTypes: g, nodeClickDistance: _, onError: v }) {
	let { node: y, internals: b, isParent: x } = hb((t) => {
		let n = t.nodeLookup.get(e), r = t.parentLookup.has(e);
		return {
			node: n,
			internals: n.internals,
			isParent: r
		};
	}, db), S = y.type || "default", C = g?.[S] || q8[S];
	C === void 0 && (v?.("003", d4.error003(S)), S = "default", C = g?.default || q8.default);
	let w = !!(y.draggable || s && y.draggable === void 0), T = !!(y.selectable || c && y.selectable === void 0), E = !!(y.connectable || l && y.connectable === void 0), D = !!(y.focusable || u && y.focusable === void 0), O = gb(), k = o3(y), A = ax({
		node: y,
		nodeType: S,
		hasDimensions: k,
		resizeObserver: d
	}), j = O8({
		nodeRef: A,
		disabled: y.hidden || !w,
		noDragClassName: f,
		handleSelector: y.dragHandle,
		nodeId: e,
		isSelectable: T,
		nodeClickDistance: _
	}), M = A8();
	if (y.hidden) return null;
	let N = a3(y), P = J8(y), F = T || w || t || n || r || i, ee = n ? (e) => n(e, { ...b.userNode }) : void 0, te = r ? (e) => r(e, { ...b.userNode }) : void 0, ne = i ? (e) => i(e, { ...b.userNode }) : void 0, I = a ? (e) => a(e, { ...b.userNode }) : void 0, L = o ? (e) => o(e, { ...b.userNode }) : void 0, R = (n) => {
		let { selectNodesOnDrag: r, nodeDragThreshold: i } = O.getState();
		T && (!r || !w || i > 0) && D8({
			id: e,
			store: O,
			nodeRef: A
		}), t && t(n, { ...b.userNode });
	}, re = (t) => {
		if (!(g3(t.nativeEvent) || m)) {
			if (p4.includes(t.key) && T) {
				let n = t.key === "Escape";
				D8({
					id: e,
					store: O,
					unselect: n,
					nodeRef: A
				});
			} else if (w && y.selected && Object.prototype.hasOwnProperty.call(K8, t.key)) {
				t.preventDefault();
				let { ariaLabelConfig: e } = O.getState();
				O.setState({ ariaLiveMessage: e["node.a11yDescription.ariaLiveMessage"]({
					direction: t.key.replace("Arrow", "").toLowerCase(),
					x: ~~b.positionAbsolute.x,
					y: ~~b.positionAbsolute.y
				}) }), M({
					direction: K8[t.key],
					factor: t.shiftKey ? 4 : 1
				});
			}
		}
	}, z = () => {
		if (m || !A.current?.matches(":focus-visible")) return;
		let { transform: t, width: n, height: r, autoPanOnNodeFocus: i, setCenter: a } = O.getState();
		i && (O4(/* @__PURE__ */ new Map([[e, y]]), {
			x: 0,
			y: 0,
			width: n,
			height: r
		}, t, !0).length > 0 || a(y.position.x + N.width / 2, y.position.y + N.height / 2, { zoom: t[2] }));
	};
	return K("div", {
		className: Mg([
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
		onMouseLeave: ne,
		onContextMenu: I,
		onClick: R,
		onDoubleClick: L,
		onKeyDown: D ? re : void 0,
		tabIndex: D ? 0 : void 0,
		onFocus: D ? z : void 0,
		role: y.ariaRole ?? (D ? "group" : void 0),
		"aria-roledescription": "node",
		"aria-describedby": m ? void 0 : `${yb}-${h}`,
		"aria-label": y.ariaLabel,
		...y.domAttributes,
		children: K(M8, {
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
var sx = i(ox), cx = (e) => ({
	nodesConnectable: e.nodesConnectable,
	nodesFocusable: e.nodesFocusable,
	elementsSelectable: e.elementsSelectable,
	onError: e.onError
});
function lx(e) {
	let { nodesConnectable: t, nodesFocusable: n, elementsSelectable: r, onError: i } = hb(cx, db), a = nx(e.onlyRenderVisibleElements), o = ix();
	return K("div", {
		className: "react-flow__nodes",
		style: y8,
		children: a.map((a) => K(sx, {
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
lx.displayName = "NodeRenderer";
var ux = i(lx);
function dx(e) {
	return hb(a((t) => {
		if (!e) return t.edges.map((e) => e.id);
		let n = [];
		if (t.width && t.height) for (let e of t.edges) {
			let r = t.nodeLookup.get(e.source), i = t.nodeLookup.get(e.target);
			r && i && E3({
				sourceNode: r,
				targetNode: i,
				width: t.width,
				height: t.height,
				transform: t.transform
			}) && n.push(e.id);
		}
		return n;
	}, [e]), db);
}
var fx = ({ color: e = "none", strokeWidth: t = 1 }) => {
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
}, px = ({ color: e = "none", strokeWidth: t = 1 }) => {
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
}, mx = {
	[b4.Arrow]: fx,
	[b4.ArrowClosed]: px
};
function hx(e) {
	let t = gb();
	return l(() => Object.prototype.hasOwnProperty.call(mx, e) ? mx[e] : (t.getState().onError?.("009", d4.error009(e)), null), [e]);
}
var gx = ({ id: e, type: t, color: n, width: r = 12.5, height: i = 12.5, markerUnits: a = "strokeWidth", strokeWidth: o, orient: s = "auto-start-reverse" }) => {
	let c = hx(t);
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
}, _x = ({ defaultColor: e, rfId: t }) => {
	let n = hb((e) => e.edges), r = hb((e) => e.defaultEdgeOptions), i = l(() => W3(n, {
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
		children: K("defs", { children: i.map((e) => K(gx, {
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
_x.displayName = "MarkerDefinitions";
var vx = i(_x);
function yx({ x: e, y: t, label: n, labelStyle: r, labelShowBg: i = !0, labelBgStyle: a, labelBgPadding: o = [2, 4], labelBgBorderRadius: c = 2, children: l, className: u, ...p }) {
	let [m, h] = f({
		x: 1,
		y: 0,
		width: 0,
		height: 0
	}), g = Mg(["react-flow__edge-textwrapper", u]), _ = d(null);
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
yx.displayName = "EdgeText";
var bx = i(yx);
function xx({ path: e, labelX: t, labelY: n, label: r, labelStyle: i, labelShowBg: a, labelBgStyle: o, labelBgPadding: s, labelBgBorderRadius: c, interactionWidth: l = 20, ...u }) {
	return q(Ze, { children: [
		K("path", {
			...u,
			d: e,
			fill: "none",
			className: Mg(["react-flow__edge-path", u.className])
		}),
		l ? K("path", {
			d: e,
			fill: "none",
			strokeOpacity: 0,
			strokeWidth: l,
			className: "react-flow__edge-interaction"
		}) : null,
		r && J4(t) && J4(n) ? K(bx, {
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
function Sx({ pos: e, x1: t, y1: n, x2: r, y2: i }) {
	return e === $.Left || e === $.Right ? [.5 * (t + r), n] : [t, .5 * (n + i)];
}
function Cx({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top }) {
	let [o, s] = Sx({
		pos: n,
		x1: e,
		y1: t,
		x2: r,
		y2: i
	}), [c, l] = Sx({
		pos: a,
		x1: r,
		y1: i,
		x2: e,
		y2: t
	}), [u, d, f, p] = b3({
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
function wx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, sourcePosition: o, targetPosition: s, label: c, labelStyle: l, labelShowBg: u, labelBgStyle: d, labelBgPadding: f, labelBgBorderRadius: p, style: m, markerEnd: h, markerStart: g, interactionWidth: _ }) => {
		let [v, y, b] = Cx({
			sourceX: n,
			sourceY: r,
			sourcePosition: o,
			targetX: i,
			targetY: a,
			targetPosition: s
		}), x = e.isInternal ? void 0 : t;
		return K(xx, {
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
var Tx = wx({ isInternal: !1 }), Ex = wx({ isInternal: !0 });
Tx.displayName = "SimpleBezierEdge", Ex.displayName = "SimpleBezierEdgeInternal";
function Dx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, label: o, labelStyle: s, labelShowBg: c, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: d, style: f, sourcePosition: p = $.Bottom, targetPosition: m = $.Top, markerEnd: h, markerStart: g, pathOptions: _, interactionWidth: v }) => {
		let [y, b, x] = L3({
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
		return K(xx, {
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
var Ox = Dx({ isInternal: !1 }), kx = Dx({ isInternal: !0 });
Ox.displayName = "SmoothStepEdge", kx.displayName = "SmoothStepEdgeInternal";
function Ax(e) {
	return i(({ id: t, ...n }) => {
		let r = e.isInternal ? void 0 : t;
		return K(Ox, {
			...n,
			id: r,
			pathOptions: l(() => ({
				borderRadius: 0,
				offset: n.pathOptions?.offset
			}), [n.pathOptions?.offset])
		});
	});
}
var jx = Ax({ isInternal: !1 }), Mx = Ax({ isInternal: !0 });
jx.displayName = "StepEdge", Mx.displayName = "StepEdgeInternal";
function Nx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, label: o, labelStyle: s, labelShowBg: c, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: d, style: f, markerEnd: p, markerStart: m, interactionWidth: h }) => {
		let [g, _, v] = A3({
			sourceX: n,
			sourceY: r,
			targetX: i,
			targetY: a
		}), y = e.isInternal ? void 0 : t;
		return K(xx, {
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
var Px = Nx({ isInternal: !1 }), Fx = Nx({ isInternal: !0 });
Px.displayName = "StraightEdge", Fx.displayName = "StraightEdgeInternal";
function Ix(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, sourcePosition: o = $.Bottom, targetPosition: s = $.Top, label: c, labelStyle: l, labelShowBg: u, labelBgStyle: d, labelBgPadding: f, labelBgBorderRadius: p, style: m, markerEnd: h, markerStart: g, pathOptions: _, interactionWidth: v }) => {
		let [y, b, x] = C3({
			sourceX: n,
			sourceY: r,
			sourcePosition: o,
			targetX: i,
			targetY: a,
			targetPosition: s,
			curvature: _?.curvature
		}), S = e.isInternal ? void 0 : t;
		return K(xx, {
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
var Lx = Ix({ isInternal: !1 }), Rx = Ix({ isInternal: !0 });
Lx.displayName = "BezierEdge", Rx.displayName = "BezierEdgeInternal";
var zx = {
	default: Rx,
	straight: Fx,
	step: Mx,
	smoothstep: kx,
	simplebezier: Ex
}, Bx = {
	sourceX: null,
	sourceY: null,
	targetX: null,
	targetY: null,
	sourcePosition: null,
	targetPosition: null,
	zIndex: void 0
}, Vx = (e, t, n) => n === $.Left ? e - t : n === $.Right ? e + t : e, Hx = (e, t, n) => n === $.Top ? e - t : n === $.Bottom ? e + t : e, Ux = "react-flow__edgeupdater";
function Wx({ position: e, centerX: t, centerY: n, radius: r = 10, onMouseDown: i, onMouseEnter: a, onMouseOut: o, type: s }) {
	return K("circle", {
		onMouseDown: i,
		onMouseEnter: a,
		onMouseOut: o,
		className: Mg([Ux, `${Ux}-${s}`]),
		cx: Vx(t, r, e),
		cy: Hx(n, r, e),
		r,
		stroke: "transparent",
		fill: "transparent"
	});
}
function Gx({ isReconnectable: e, reconnectRadius: t, edge: n, sourceX: r, sourceY: i, targetX: a, targetY: o, sourcePosition: s, targetPosition: c, onReconnect: l, onReconnectStart: u, onReconnectEnd: d, setReconnecting: f, setUpdateHover: p }) {
	let m = gb(), h = (e, t) => {
		if (e.button !== 0) return;
		let { autoPanOnConnect: r, domNode: i, connectionMode: a, connectionRadius: o, lib: s, onConnectStart: c, cancelConnection: p, nodeLookup: h, rfId: g, panBy: _, updateConnection: v } = m.getState(), y = t.type === "target";
		w6.onPointerDown(e.nativeEvent, {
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
	return q(Ze, { children: [(e === !0 || e === "source") && K(Wx, {
		position: s,
		centerX: r,
		centerY: i,
		radius: t,
		onMouseDown: g,
		onMouseEnter: v,
		onMouseOut: y,
		type: "source"
	}), (e === !0 || e === "target") && K(Wx, {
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
function Kx({ id: e, edgesFocusable: t, edgesReconnectable: n, elementsSelectable: r, onClick: i, onDoubleClick: o, onContextMenu: s, onMouseEnter: c, onMouseMove: u, onMouseLeave: p, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: _, rfId: v, edgeTypes: y, noPanClassName: b, onError: x, disableKeyboardA11y: S }) {
	let C = hb((t) => t.edgeLookup.get(e)), w = hb((e) => e.defaultEdgeOptions);
	C = w ? {
		...w,
		...C
	} : C;
	let T = C.type || "default", E = y?.[T] || zx[T];
	E === void 0 && (x?.("011", d4.error011(T)), T = "default", E = y?.default || zx.default);
	let D = !!(C.focusable || t && C.focusable === void 0), O = h !== void 0 && (C.reconnectable || n && C.reconnectable === void 0), k = !!(C.selectable || r && C.selectable === void 0), A = d(null), [j, M] = f(!1), [N, P] = f(!1), F = gb(), { zIndex: ee = C.zIndex, sourceX: te, sourceY: ne, targetX: I, targetY: L, sourcePosition: R, targetPosition: re } = hb(a((t) => {
		let n = t.nodeLookup.get(C.source), r = t.nodeLookup.get(C.target);
		if (!n || !r) return Bx;
		let i = z3({
			id: e,
			sourceNode: n,
			targetNode: r,
			sourceHandle: C.sourceHandle || null,
			targetHandle: C.targetHandle || null,
			connectionMode: t.connectionMode,
			onError: x
		}), a = T3({
			selected: C.selected,
			zIndex: C.zIndex,
			sourceNode: n,
			targetNode: r,
			elevateOnSelect: t.elevateEdgesOnSelect,
			zIndexMode: t.zIndexMode
		});
		return {
			...i || Bx,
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
	]), db), z = l(() => C.markerStart ? `url('#${U3(C.markerStart, v)}')` : void 0, [C.markerStart, v]), ie = l(() => C.markerEnd ? `url('#${U3(C.markerEnd, v)}')` : void 0, [C.markerEnd, v]);
	if (C.hidden || te === null || ne === null || I === null || L === null) return null;
	let ae = (t) => {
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
	} : void 0, le = u ? (e) => {
		u(e, { ...C });
	} : void 0, ue = p ? (e) => {
		p(e, { ...C });
	} : void 0;
	return K("svg", {
		style: { zIndex: ee },
		children: q("g", {
			className: Mg([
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
			onClick: ae,
			onDoubleClick: oe,
			onContextMenu: se,
			onMouseEnter: ce,
			onMouseMove: le,
			onMouseLeave: ue,
			onKeyDown: D ? (t) => {
				if (!S && p4.includes(t.key) && k) {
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
			"aria-describedby": D ? `${bb}-${v}` : void 0,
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
				sourceY: ne,
				targetX: I,
				targetY: L,
				sourcePosition: R,
				targetPosition: re,
				data: C.data,
				style: C.style,
				sourceHandleId: C.sourceHandle,
				targetHandleId: C.targetHandle,
				markerStart: z,
				markerEnd: ie,
				pathOptions: "pathOptions" in C ? C.pathOptions : void 0,
				interactionWidth: C.interactionWidth
			}), O && K(Gx, {
				edge: C,
				isReconnectable: O,
				reconnectRadius: m,
				onReconnect: h,
				onReconnectStart: g,
				onReconnectEnd: _,
				sourceX: te,
				sourceY: ne,
				targetX: I,
				targetY: L,
				sourcePosition: R,
				targetPosition: re,
				setUpdateHover: M,
				setReconnecting: P
			})]
		})
	});
}
var qx = i(Kx), Jx = (e) => ({
	edgesFocusable: e.edgesFocusable,
	edgesReconnectable: e.edgesReconnectable,
	elementsSelectable: e.elementsSelectable,
	connectionMode: e.connectionMode,
	onError: e.onError
});
function Yx({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: n, edgeTypes: r, noPanClassName: i, onReconnect: a, onEdgeContextMenu: o, onEdgeMouseEnter: s, onEdgeMouseMove: c, onEdgeMouseLeave: l, onEdgeClick: u, reconnectRadius: d, onEdgeDoubleClick: f, onReconnectStart: p, onReconnectEnd: m, disableKeyboardA11y: h }) {
	let { edgesFocusable: g, edgesReconnectable: _, elementsSelectable: v, onError: y } = hb(Jx, db), b = dx(t);
	return q("div", {
		className: "react-flow__edges",
		children: [K(vx, {
			defaultColor: e,
			rfId: n
		}), b.map((e) => K(qx, {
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
Yx.displayName = "EdgeRenderer";
var Xx = i(Yx), Zx = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function Qx({ children: e }) {
	let t = gb(), n = d(null), [r] = f(() => t.getState().transform);
	return s8(() => {
		let e = null, r = () => {
			let r = t.getState().transform;
			e && r[0] === e[0] && r[1] === e[1] && r[2] === e[2] || (e = r, n.current && (n.current.style.transform = Zx(r)));
		};
		return r(), t.subscribe(r);
	}, [t]), K("div", {
		ref: n,
		className: "react-flow__viewport xyflow__viewport react-flow__container",
		style: { transform: Zx(r) },
		children: e
	});
}
function $x(e) {
	let t = m8(), n = d(!1);
	s(() => {
		!n.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), n.current = !0);
	}, [e, t.viewportInitialized]);
}
var e5 = (e) => e.panZoom?.syncViewport;
function t5(e) {
	let t = hb(e5), n = gb();
	return s(() => {
		e && (t?.(e), n.setState({ transform: [
			e.x,
			e.y,
			e.zoom
		] }));
	}, [e, t]), null;
}
function n5(e) {
	return e.connection.inProgress ? {
		...e.connection,
		to: Z4(e.connection.to, e.transform)
	} : { ...e.connection };
}
function r5(e) {
	return e ? (t) => e(n5(t)) : n5;
}
function i5(e) {
	return hb(r5(e), db);
}
var a5 = (e) => ({
	nodesConnectable: e.nodesConnectable,
	isValid: e.connection.isValid,
	inProgress: e.connection.inProgress,
	width: e.width,
	height: e.height
});
function o5({ containerStyle: e, style: t, type: n, component: r }) {
	let { nodesConnectable: i, width: a, height: o, isValid: s, inProgress: c } = hb(a5, db);
	return a && i && c ? K("svg", {
		style: e,
		width: a,
		height: o,
		className: "react-flow__connectionline react-flow__container",
		children: K("g", {
			className: Mg(["react-flow__connection", d3(s)]),
			children: K(s5, {
				style: t,
				type: n,
				CustomComponent: r,
				isValid: s
			})
		})
	}) : null;
}
var s5 = ({ style: e, type: t = y4.Bezier, CustomComponent: n, isValid: r }) => {
	let { inProgress: i, from: a, fromNode: o, fromHandle: s, fromPosition: c, to: l, toNode: u, toHandle: d, toPosition: f, pointer: p } = i5();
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
		connectionStatus: d3(r),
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
		case y4.Bezier:
			[m] = C3(h);
			break;
		case y4.SimpleBezier:
			[m] = Cx(h);
			break;
		case y4.Step:
			[m] = L3({
				...h,
				borderRadius: 0
			});
			break;
		case y4.SmoothStep:
			[m] = L3(h);
			break;
		default: [m] = A3(h);
	}
	return K("path", {
		d: m,
		fill: "none",
		className: "react-flow__connection-path",
		style: e
	});
};
s5.displayName = "ConnectionLine";
var c5 = {};
function l5(e = c5) {
	d(e), gb(), s(() => {}, [e]);
}
function u5() {
	gb(), d(!1), s(() => {}, []);
}
function d5({ nodeTypes: e, edgeTypes: t, onInit: n, onNodeClick: r, onEdgeClick: i, onNodeDoubleClick: a, onEdgeDoubleClick: o, onNodeMouseEnter: s, onNodeMouseMove: c, onNodeMouseLeave: l, onNodeContextMenu: u, onSelectionContextMenu: d, onSelectionStart: f, onSelectionEnd: p, connectionLineType: m, connectionLineStyle: h, connectionLineComponent: g, connectionLineContainerStyle: _, selectionKeyCode: v, selectionOnDrag: y, selectionMode: b, multiSelectionKeyCode: x, panActivationKeyCode: S, zoomActivationKeyCode: C, deleteKeyCode: w, onlyRenderVisibleElements: T, elementsSelectable: E, defaultViewport: D, translateExtent: O, minZoom: k, maxZoom: A, preventScrolling: j, defaultMarkerColor: M, zoomOnScroll: N, zoomOnPinch: P, panOnScroll: F, panOnScrollSpeed: ee, panOnScrollMode: te, zoomOnDoubleClick: ne, panOnDrag: I, autoPanOnSelection: L, onPaneClick: R, onPaneMouseEnter: re, onPaneMouseMove: z, onPaneMouseLeave: ie, onPaneScroll: ae, onPaneContextMenu: oe, paneClickDistance: se, nodeClickDistance: ce, onEdgeContextMenu: le, onEdgeMouseEnter: ue, onEdgeMouseMove: de, onEdgeMouseLeave: fe, reconnectRadius: pe, onReconnect: B, onReconnectStart: me, onReconnectEnd: he, noDragClassName: V, noWheelClassName: ge, noPanClassName: _e, disableKeyboardA11y: ve, nodeExtent: ye, rfId: H, viewport: be, onViewportChange: xe, nodesDraggable: Se }) {
	return l5(e), l5(t), u5(), $x(n), t5(be), K(ex, {
		onPaneClick: R,
		onPaneMouseEnter: re,
		onPaneMouseMove: z,
		onPaneMouseLeave: ie,
		onPaneContextMenu: oe,
		onPaneScroll: ae,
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
		zoomOnDoubleClick: ne,
		panOnScroll: F,
		panOnScrollSpeed: ee,
		panOnScrollMode: te,
		panOnDrag: I,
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
		children: q(Qx, { children: [
			K(Xx, {
				edgeTypes: t,
				onEdgeClick: i,
				onEdgeDoubleClick: o,
				onReconnect: B,
				onReconnectStart: me,
				onReconnectEnd: he,
				onlyRenderVisibleElements: T,
				onEdgeContextMenu: le,
				onEdgeMouseEnter: ue,
				onEdgeMouseMove: de,
				onEdgeMouseLeave: fe,
				reconnectRadius: pe,
				defaultMarkerColor: M,
				noPanClassName: _e,
				disableKeyboardA11y: ve,
				rfId: H
			}),
			K(o5, {
				style: h,
				type: m,
				component: g,
				containerStyle: _
			}),
			K("div", { className: "react-flow__edgelabel-renderer" }),
			K(ux, {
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
				nodeExtent: ye,
				rfId: H,
				nodesDraggable: Se
			}),
			K("div", { className: "react-flow__viewport-portal" })
		] })
	});
}
d5.displayName = "GraphView";
var f5 = i(d5), p5 = Y4("React Flow", "https://reactflow.dev/"), m5 = ({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, width: i, height: a, fitView: o, fitViewOptions: s, minZoom: c = .5, maxZoom: l = 2, nodeOrigin: u, nodeExtent: d, zIndexMode: f = "basic" } = {}) => {
	let p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = r ?? t ?? [], v = n ?? e ?? [], y = u ?? [0, 0], b = d ?? f4;
	c6(h, g, _);
	let { nodesInitialized: x } = $3(v, p, m, {
		nodeOrigin: y,
		nodeExtent: b,
		zIndexMode: f
	}), S = [
		0,
		0,
		1
	];
	if (o && i && a) {
		let { x: e, y: t, zoom: n } = n3(D4(p, { filter: (e) => !(!e.width && !e.initialWidth || !e.height && !e.initialHeight) }), i, a, c, l, s?.padding ?? .1);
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
		translateExtent: f4,
		nodeExtent: b,
		nodesSelectionActive: !1,
		userSelectionActive: !1,
		userSelectionRect: null,
		connectionMode: h4.Strict,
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
		connection: { ...v4 },
		connectionClickStartHandle: null,
		connectOnClick: !0,
		ariaLiveMessage: "",
		autoPanOnConnect: !0,
		autoPanOnNodeDrag: !0,
		autoPanOnNodeFocus: !0,
		autoPanSpeed: 15,
		connectionRadius: 20,
		onError: p5,
		isValidConnection: void 0,
		onSelectionChangeHandlers: [],
		lib: "react",
		debug: !1,
		ariaLabelConfig: m4,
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
}, h5 = ({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, width: i, height: a, fitView: o, fitViewOptions: s, minZoom: c, maxZoom: l, nodeOrigin: u, nodeExtent: d, zIndexMode: f }) => ub((p, m) => {
	async function h() {
		let { nodeLookup: e, panZoom: t, fitViewOptions: n, fitViewResolver: r, width: i, height: a, minZoom: o, maxZoom: s } = m();
		t && (await j4({
			nodes: e,
			width: i,
			height: a,
			panZoom: t,
			minZoom: o,
			maxZoom: s
		}, n), r?.resolve(!0), p({ fitViewResolver: null }));
	}
	return {
		...m5({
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
			let { nodeLookup: t, parentLookup: n, nodeOrigin: r, nodeExtent: i, elevateNodesOnSelect: a, fitViewQueued: o, zIndexMode: s, nodesSelectionActive: c } = m(), { nodesInitialized: l, hasSelectedNodes: u } = $3(e, t, n, {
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
			c6(t, n, e), p({ edges: e });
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
			let { triggerNodeChanges: t, nodeLookup: n, parentLookup: r, domNode: i, nodeOrigin: a, nodeExtent: o, debug: s, fitViewQueued: c, zIndexMode: l } = m(), { changes: u, updatedInternals: d } = a6(e, n, r, i, a, o, l);
			d && (X3(n, r, {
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
					let t = V3(e, o.fromHandle, $.Left, !0);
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
				let { parentLookup: e, nodeOrigin: t } = m(), a = i6(n, i, e, t);
				r.push(...a);
			}
			for (let e of c.values()) r = e(r);
			a(r);
		},
		triggerNodeChanges: (e) => {
			let { onNodesChange: t, setNodes: n, nodes: r, hasDefaultNodes: i, debug: a } = m();
			e?.length && (i && n(Xb(e, r)), a && console.log("React Flow: trigger node changes", e), t?.(e));
		},
		triggerEdgeChanges: (e) => {
			let { onEdgesChange: t, setEdges: n, edges: r, hasDefaultEdges: i, debug: a } = m();
			e?.length && (i && n(Zb(e, r)), a && console.log("React Flow: trigger edge changes", e), t?.(e));
		},
		addSelectedNodes: (e) => {
			let { multiSelectionActive: t, edgeLookup: n, nodeLookup: r, triggerNodeChanges: i, triggerEdgeChanges: a } = m();
			t ? i(e.map((e) => Qb(e, !0))) : (i($b(r, /* @__PURE__ */ new Set([...e]))), a($b(n)));
		},
		addSelectedEdges: (e) => {
			let { multiSelectionActive: t, edgeLookup: n, nodeLookup: r, triggerNodeChanges: i, triggerEdgeChanges: a } = m();
			t ? a(e.map((e) => Qb(e, !0))) : (a($b(n, /* @__PURE__ */ new Set([...e]))), i($b(r, /* @__PURE__ */ new Set())));
		},
		unselectNodesAndEdges: ({ nodes: e, edges: t } = {}) => {
			let { edges: n, nodes: r, nodeLookup: i, triggerNodeChanges: a, triggerEdgeChanges: o } = m(), s = e || r, c = t || n, l = [];
			for (let e of s) e.selected && l.push(Qb(e.id, !1));
			let u = [];
			for (let e of c) e.selected && u.push(Qb(e.id, !1));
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
			let a = t.reduce((e, t) => t.selected ? [...e, Qb(t.id, !1)] : e, []), o = e.reduce((e, t) => t.selected ? [...e, Qb(t.id, !1)] : e, []);
			n(a), r(o);
		},
		setNodeExtent: (e) => {
			let { nodes: t, nodeLookup: n, parentLookup: r, nodeOrigin: i, elevateNodesOnSelect: a, nodeExtent: o, zIndexMode: s } = m();
			(e[0][0] !== o[0][0] || e[0][1] !== o[0][1] || e[1][0] !== o[1][0] || e[1][1] !== o[1][1]) && ($3(t, n, r, {
				nodeOrigin: i,
				nodeExtent: e,
				elevateNodesOnSelect: a,
				checkEquality: !1,
				zIndexMode: s
			}), p({ nodeExtent: e }));
		},
		panBy: (e) => {
			let { transform: t, width: n, height: r, panZoom: i, translateExtent: a } = m();
			return o6({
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
			p({ connection: { ...v4 } });
		},
		updateConnection: (e) => {
			p({ connection: e });
		},
		reset: () => p({ ...m5() })
	};
}, Object.is);
function g5({ initialNodes: e, initialEdges: t, defaultNodes: n, defaultEdges: r, initialWidth: i, initialHeight: a, initialMinZoom: o, initialMaxZoom: s, initialFitViewOptions: c, fitView: l, nodeOrigin: u, nodeExtent: d, zIndexMode: p, children: m }) {
	let [h] = f(() => h5({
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
		nodeExtent: d,
		zIndexMode: p
	}));
	return K(pb, {
		value: h,
		children: K(d8, { children: K(I8, { children: m }) })
	});
}
function _5({ children: e, nodes: t, edges: n, defaultNodes: r, defaultEdges: i, width: a, height: s, fitView: c, fitViewOptions: l, minZoom: u, maxZoom: d, nodeOrigin: f, nodeExtent: p, zIndexMode: m }) {
	return o(fb) ? K(Ze, { children: e }) : K(g5, {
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
var v5 = {
	width: "100%",
	height: "100%",
	overflow: "hidden",
	position: "relative",
	zIndex: 0
};
function y5({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, className: i, nodeTypes: o, edgeTypes: s, onNodeClick: c, onEdgeClick: l, onInit: u, onMove: d, onMoveStart: f, onMoveEnd: p, onConnect: m, onConnectStart: h, onConnectEnd: g, onClickConnectStart: _, onClickConnectEnd: v, onNodeMouseEnter: y, onNodeMouseMove: b, onNodeMouseLeave: x, onNodeContextMenu: S, onNodeDoubleClick: C, onNodeDragStart: w, onNodeDrag: T, onNodeDragStop: E, onNodesDelete: D, onEdgesDelete: O, onDelete: k, onSelectionChange: A, onSelectionDragStart: j, onSelectionDrag: M, onSelectionDragStop: N, onSelectionContextMenu: P, onSelectionStart: F, onSelectionEnd: ee, onBeforeDelete: te, connectionMode: ne, connectionLineType: I = y4.Bezier, connectionLineStyle: L, connectionLineComponent: R, connectionLineContainerStyle: re, deleteKeyCode: z = "Backspace", selectionKeyCode: ie = "Shift", selectionOnDrag: ae = !1, selectionMode: oe = _4.Full, panActivationKeyCode: se = "Space", multiSelectionKeyCode: ce = r3() ? "Meta" : "Control", zoomActivationKeyCode: le = r3() ? "Meta" : "Control", snapToGrid: ue, snapGrid: de, onlyRenderVisibleElements: fe = !1, selectNodesOnDrag: pe, nodesDraggable: B, autoPanOnNodeFocus: me, nodesConnectable: he, nodesFocusable: V, nodeOrigin: ge = Fb, edgesFocusable: _e, edgesReconnectable: ve, elementsSelectable: ye = !0, defaultViewport: H = Ib, minZoom: be = .5, maxZoom: xe = 2, translateExtent: Se = f4, preventScrolling: Ce = !0, nodeExtent: we, defaultMarkerColor: Te = "#b1b1b7", zoomOnScroll: Ee = !0, zoomOnPinch: De = !0, panOnScroll: Oe = !1, panOnScrollSpeed: U = .5, panOnScrollMode: ke = g4.Free, zoomOnDoubleClick: Ae = !0, panOnDrag: je = !0, onPaneClick: Me, onPaneMouseEnter: Ne, onPaneMouseMove: Pe, onPaneMouseLeave: Fe, onPaneScroll: W, onPaneContextMenu: G, paneClickDistance: Ie = 1, nodeClickDistance: Le = 0, children: Re, onReconnect: ze, onReconnectStart: Be, onReconnectEnd: Ve, onEdgeContextMenu: He, onEdgeDoubleClick: Ue, onEdgeMouseEnter: We, onEdgeMouseMove: Ge, onEdgeMouseLeave: Ke, reconnectRadius: qe = 10, onNodesChange: Je, onEdgesChange: Ye, noDragClassName: Xe = "nodrag", noWheelClassName: Ze = "nowheel", noPanClassName: Qe = "nopan", fitView: $e, fitViewOptions: et, connectOnClick: tt, attributionPosition: nt, proOptions: rt, defaultEdgeOptions: it, elevateNodesOnSelect: at = !0, elevateEdgesOnSelect: ot = !1, disableKeyboardA11y: st = !1, autoPanOnConnect: ct, autoPanOnNodeDrag: lt, autoPanOnSelection: ut = !0, autoPanSpeed: dt, connectionRadius: ft, isValidConnection: pt, onError: mt, style: ht, id: gt, nodeDragThreshold: _t, connectionDragThreshold: vt, viewport: yt, onViewportChange: bt, width: xt, height: St, colorMode: Ct = "light", debug: wt, onScroll: Tt, ariaLabelConfig: Et, zIndexMode: Dt = "basic", ...Ot }, kt) {
	let At = gt || "1", jt = Hb(Ct), Mt = a((e) => {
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
			...v5
		},
		ref: kt,
		className: Mg([
			"react-flow",
			i,
			jt
		]),
		id: gt,
		role: "application",
		children: q(_5, {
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
				K(Bb, {
					nodes: e,
					edges: t,
					defaultNodes: n,
					defaultEdges: r,
					onConnect: m,
					onConnectStart: h,
					onConnectEnd: g,
					onClickConnectStart: _,
					onClickConnectEnd: v,
					nodesDraggable: B,
					autoPanOnNodeFocus: me,
					nodesConnectable: he,
					nodesFocusable: V,
					edgesFocusable: _e,
					edgesReconnectable: ve,
					elementsSelectable: ye,
					elevateNodesOnSelect: at,
					elevateEdgesOnSelect: ot,
					minZoom: be,
					maxZoom: xe,
					nodeExtent: we,
					onNodesChange: Je,
					onEdgesChange: Ye,
					snapToGrid: ue,
					snapGrid: de,
					connectionMode: ne,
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
				K(f5, {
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
					connectionLineType: I,
					connectionLineStyle: L,
					connectionLineComponent: R,
					connectionLineContainerStyle: re,
					selectionKeyCode: ie,
					selectionOnDrag: ae,
					selectionMode: oe,
					deleteKeyCode: z,
					multiSelectionKeyCode: ce,
					panActivationKeyCode: se,
					zoomActivationKeyCode: le,
					onlyRenderVisibleElements: fe,
					defaultViewport: H,
					translateExtent: Se,
					minZoom: be,
					maxZoom: xe,
					preventScrolling: Ce,
					zoomOnScroll: Ee,
					zoomOnPinch: De,
					zoomOnDoubleClick: Ae,
					panOnScroll: Oe,
					panOnScrollSpeed: U,
					panOnScrollMode: ke,
					panOnDrag: je,
					autoPanOnSelection: ut,
					onPaneClick: Me,
					onPaneMouseEnter: Ne,
					onPaneMouseMove: Pe,
					onPaneMouseLeave: Fe,
					onPaneScroll: W,
					onPaneContextMenu: G,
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
					nodesDraggable: B
				}),
				K(Pb, { onSelectionChange: A }),
				Re,
				K(Ob, {
					proOptions: rt,
					position: nt
				}),
				K(Tb, {
					rfId: At,
					disableKeyboardA11y: st
				})
			]
		})
	});
}
var b5 = o8(y5);
d4.error014();
function x5({ dimensions: e, lineWidth: t, variant: n, className: r }) {
	return K("path", {
		strokeWidth: t,
		d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`,
		className: Mg([
			"react-flow__background-pattern",
			n,
			r
		])
	});
}
function S5({ radius: e, className: t }) {
	return K("circle", {
		cx: e,
		cy: e,
		r: e,
		className: Mg([
			"react-flow__background-pattern",
			"dots",
			t
		])
	});
}
var C5;
(function(e) {
	e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(C5 ||= {});
var w5 = {
	[C5.Dots]: 1,
	[C5.Lines]: 1,
	[C5.Cross]: 6
}, T5 = (e) => ({
	transform: e.transform,
	patternId: `pattern-${e.rfId}`
});
function E5({ id: e, variant: t = C5.Dots, gap: n = 20, size: r, lineWidth: i = 1, offset: a = 0, color: o, bgColor: s, style: c, className: l, patternClassName: u }) {
	let f = d(null), { transform: p, patternId: m } = hb(T5, db), h = r || w5[t], g = t === C5.Dots, _ = t === C5.Cross, v = Array.isArray(n) ? n : [n, n], y = [v[0] * p[2] || 1, v[1] * p[2] || 1], b = h * p[2], x = Array.isArray(a) ? a : [a, a], S = _ ? [b, b] : y, C = [x[0] * p[2] + S[0] / 2, x[1] * p[2] + S[1] / 2], w = `${m}${e || ""}`;
	return q("svg", {
		className: Mg(["react-flow__background", l]),
		style: {
			...c,
			...y8,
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
			children: g ? K(S5, {
				radius: b / 2,
				className: u
			}) : K(x5, {
				dimensions: S,
				lineWidth: i,
				variant: t,
				className: u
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
E5.displayName = "Background";
var D5 = i(E5);
function O5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		children: K("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" })
	});
}
function k5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 5",
		children: K("path", { d: "M0 0h32v4.2H0z" })
	});
}
function A5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 30",
		children: K("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" })
	});
}
function j5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 25 32",
		children: K("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" })
	});
}
function M5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 25 32",
		children: K("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" })
	});
}
function N5({ children: e, className: t, ...n }) {
	return K("button", {
		type: "button",
		className: Mg(["react-flow__controls-button", t]),
		...n,
		children: e
	});
}
var P5 = (e) => ({
	isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
	minZoomReached: e.transform[2] <= e.minZoom,
	maxZoomReached: e.transform[2] >= e.maxZoom,
	ariaLabelConfig: e.ariaLabelConfig
});
function F5({ style: e, showZoom: t = !0, showFitView: n = !0, showInteractive: r = !0, fitViewOptions: i, onZoomIn: a, onZoomOut: o, onFitView: s, onInteractiveChange: c, className: l, children: u, position: d = "bottom-left", orientation: f = "vertical", "aria-label": p }) {
	let m = gb(), { isInteractive: h, minZoomReached: g, maxZoomReached: _, ariaLabelConfig: v } = hb(P5, db), { zoomIn: y, zoomOut: b, fitView: x } = m8();
	return q(Eb, {
		className: Mg([
			"react-flow__controls",
			f === "horizontal" ? "horizontal" : "vertical",
			l
		]),
		position: d,
		style: e,
		"data-testid": "rf__controls",
		"aria-label": p ?? v["controls.ariaLabel"],
		children: [
			t && q(Ze, { children: [K(N5, {
				onClick: () => {
					y(), a?.();
				},
				className: "react-flow__controls-zoomin",
				title: v["controls.zoomIn.ariaLabel"],
				"aria-label": v["controls.zoomIn.ariaLabel"],
				disabled: _,
				children: K(O5, {})
			}), K(N5, {
				onClick: () => {
					b(), o?.();
				},
				className: "react-flow__controls-zoomout",
				title: v["controls.zoomOut.ariaLabel"],
				"aria-label": v["controls.zoomOut.ariaLabel"],
				disabled: g,
				children: K(k5, {})
			})] }),
			n && K(N5, {
				className: "react-flow__controls-fitview",
				onClick: () => {
					x(i), s?.();
				},
				title: v["controls.fitView.ariaLabel"],
				"aria-label": v["controls.fitView.ariaLabel"],
				children: K(A5, {})
			}),
			r && K(N5, {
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
				children: K(h ? M5 : j5, {})
			}),
			u
		]
	});
}
F5.displayName = "Controls", i(F5);
function I5({ id: e, x: t, y: n, width: r, height: i, style: a, color: o, strokeColor: s, strokeWidth: c, className: l, borderRadius: u, shapeRendering: d, selected: f, onClick: p }) {
	let { background: m, backgroundColor: h } = a || {}, g = o || m || h;
	return K("rect", {
		className: Mg([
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
var L5 = i(I5), R5 = (e) => e.nodes.map((e) => e.id), z5 = (e) => e instanceof Function ? e : () => e;
function B5({ nodeStrokeColor: e, nodeColor: t, nodeClassName: n = "", nodeBorderRadius: r = 5, nodeStrokeWidth: i, nodeComponent: a = L5, onClick: o }) {
	let s = hb(R5, db), c = z5(t), l = z5(e), u = z5(n), d = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
	return K(Ze, { children: s.map((e) => K(H5, {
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
function V5({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: n, nodeClassNameFunc: r, nodeBorderRadius: i, nodeStrokeWidth: a, shapeRendering: o, NodeComponent: s, onClick: c }) {
	let { node: l, x: u, y: d, width: f, height: p } = hb((t) => {
		let n = t.nodeLookup.get(e);
		if (!n) return {
			node: void 0,
			x: 0,
			y: 0,
			width: 0,
			height: 0
		};
		let r = n.internals.userNode, { x: i, y: a } = n.internals.positionAbsolute, { width: o, height: s } = a3(r);
		return {
			node: r,
			x: i,
			y: a,
			width: o,
			height: s
		};
	}, db);
	return !l || l.hidden || !o3(l) ? null : K(s, {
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
var H5 = i(V5), U5 = i(B5), W5 = 200, G5 = 150, K5 = (e) => !e.hidden, q5 = (e) => {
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
		boundingRect: n ? W4(D4(e.nodeLookup, { filter: K5 }), t) : t,
		rfId: e.rfId,
		panZoom: e.panZoom,
		translateExtent: e.translateExtent,
		flowWidth: e.width,
		flowHeight: e.height,
		ariaLabelConfig: e.ariaLabelConfig
	};
}, J5 = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, Y5 = (e, t) => J5(e.viewBB, t.viewBB) && J5(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, X5 = "react-flow__minimap-desc";
function Z5({ style: e, className: t, nodeStrokeColor: n, nodeColor: r, nodeClassName: i = "", nodeBorderRadius: o = 5, nodeStrokeWidth: c, nodeComponent: l, bgColor: u, maskColor: f, maskStrokeColor: p, maskStrokeWidth: m, position: h = "bottom-right", onClick: g, onNodeClick: _, pannable: v = !1, zoomable: y = !1, ariaLabel: b, inversePan: x, zoomStep: S = 1, offsetScale: C = 5 }) {
	let w = gb(), T = d(null), { boundingRect: E, panZoom: D, viewBB: O, rfId: k, translateExtent: A, flowWidth: j, flowHeight: M, ariaLabelConfig: N } = hb(q5, Y5), P = e?.width ?? W5, F = e?.height ?? G5, ee = E.width / P, te = E.height / F, ne = Math.max(ee, te), I = ne * P, L = ne * F, R = C * ne, re = E.x - (I - E.width) / 2 - R, z = E.y - (L - E.height) / 2 - R, ie = I + R * 2, ae = L + R * 2, oe = `${X5}-${k}`, se = d(0), ce = d();
	se.current = ne, s(() => {
		let e = w.getState().panZoom;
		if (T.current && e) return ce.current = T6({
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
	return K(Eb, {
		position: h,
		style: {
			...e,
			"--xy-minimap-background-color-props": typeof u == "string" ? u : void 0,
			"--xy-minimap-mask-background-color-props": typeof f == "string" ? f : void 0,
			"--xy-minimap-mask-stroke-color-props": typeof p == "string" ? p : void 0,
			"--xy-minimap-mask-stroke-width-props": typeof m == "number" ? m * ne : void 0,
			"--xy-minimap-node-background-color-props": typeof r == "string" ? r : void 0,
			"--xy-minimap-node-stroke-color-props": typeof n == "string" ? n : void 0,
			"--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
		},
		className: Mg(["react-flow__minimap", t]),
		"data-testid": "rf__minimap",
		children: q("svg", {
			width: P,
			height: F,
			viewBox: `${re} ${z} ${ie} ${ae}`,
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
				K(U5, {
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
					d: `M${re - R},${z - R}h${ie + R * 2}v${ae + R * 2}h${-ie - R * 2}z
        M${O.x},${O.y}h${O.width}v${O.height}h${-O.width}z`,
					fillRule: "evenodd",
					pointerEvents: "none"
				})
			]
		})
	});
}
Z5.displayName = "MiniMap", i(Z5);
var Q5 = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, $5 = {
	[B6.Line]: "right",
	[B6.Handle]: "bottom-right"
};
function e7({ nodeId: e, position: t, variant: n = B6.Handle, className: r, style: i = void 0, children: o, color: c, minWidth: l = 10, minHeight: u = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: p = Number.MAX_VALUE, keepAspectRatio: m = !1, resizeDirection: h, autoScale: g = !0, shouldResize: _, onResizeStart: v, onResize: y, onResizeEnd: b }) {
	let x = N8(), S = typeof e == "string" ? e : x, C = gb(), w = d(null), T = n === B6.Handle, E = hb(a(Q5(T && g), [T, g]), db), D = d(null), O = t ?? $5[n];
	s(() => {
		if (w.current && S) return D.current ||= Z6({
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
					let t = c.origin ?? a, n = e.width ?? c.measured.width ?? 0, l = e.height ?? c.measured.height ?? 0, u = i6([{
						id: c.id,
						parentId: c.parentId,
						rect: {
							width: n,
							height: l,
							...s3({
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
				minHeight: u,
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
		u,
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
		className: Mg([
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
i(e7);
// src/components/projectTools/workflowFlowHandle.js
function t7(e) {
	return p.createElement(V8, {
		isConnectable: !0,
		isConnectableStart: e.type === "source",
		isConnectableEnd: e.type === "target",
		...e
	});
}
var n7 = W({
	allowAddPackage: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.allowAddPackage",
		defaultMessage: "+ Package"
	},
	responsibleRoles: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.responsibleRoles",
		defaultMessage: "Responsible roles"
	},
	contentRules: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.contentRules",
		defaultMessage: "Content rules"
	}
}), r7 = i(({ data: e, selected: t }) => {
	let n = Ae(), { formatMessage: r } = G(), i = e, a = $p(i.color), o = t || i.selected ? n.palette.primary.main : n.palette.divider, s = _f(i.actionType) ? bf(i.actionType, r) : null, c = {
		width: 20,
		height: 20,
		border: `3px solid ${n.palette.background.paper}`,
		background: n.palette.primary.main,
		boxShadow: n.shadows[2]
	};
	return /* @__PURE__ */ q(Ze, { children: [
		/* @__PURE__ */ K(t7, {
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
					i.allowAddPackage ? /* @__PURE__ */ K(M, {
						label: r(n7.allowAddPackage),
						size: "medium",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					s ? /* @__PURE__ */ K(M, {
						label: s,
						size: "medium",
						color: "primary",
						variant: "outlined",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					i.hasResponsibleRoles ? /* @__PURE__ */ K(M, {
						label: r(n7.responsibleRoles),
						size: "medium",
						variant: "outlined",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					i.hasContentRules ? /* @__PURE__ */ K(M, {
						label: r(n7.contentRules),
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
		/* @__PURE__ */ K(t7, {
			type: "source",
			position: $.Right,
			id: "source",
			style: c
		})
	] });
}), i7 = "crafterwf-react-flow-styles", a7 = "crafterwf-react-flow-critical";
function o7(e, t, n, r) {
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
function s7(e) {
	let t = "/studio/static-assets/plugins/de/xima/craftercms/plugin/crafterwf/apps/crafterwf/react-flow.css";
	return e ? `${t}?siteId=${encodeURIComponent(e)}` : t;
}
function c7(e) {
	let t = Ae();
	s(() => {
		let n = t.palette.background.default, r = t.palette.background.paper, i = t.palette.background.paper, a = t.palette.primary.main, o = document.getElementById(a7);
		o || (o = document.createElement("style"), o.id = a7, document.head.appendChild(o)), o.textContent = o7(n, r, i, a);
		let s = i7, c = s7(e), l = document.getElementById(s);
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
// src/components/projectTools/workflowFlowEdges.ts
var l7 = "transition::", u7 = {
	type: b4.ArrowClosed,
	width: 14,
	height: 14
};
function d7(e, t) {
	return `${l7}${f7(e, t)}`;
}
function f7(e, t) {
	return `${e}::${t}`;
}
function p7(e) {
	return e.startsWith("transition::") ? m7(e.slice(12)) : null;
}
function m7(e) {
	let t = e.indexOf("::");
	if (t <= 0) return null;
	let n = e.slice(0, t), r = e.slice(t + 2);
	return !n || !r ? null : {
		sourceKey: n,
		targetKey: r
	};
}
function h7(e, t, n, r) {
	return {
		x: (e + n) / 2,
		y: (t + r) / 2
	};
}
function g7(e, t, n, r) {
	let i = n - e, a = r - t, o = Math.hypot(i, a) || 1;
	return {
		x: -a / o,
		y: i / o
	};
}
function _7(e, t, n, r, i) {
	let { x: a, y: o } = g7(e, t, n, r), s = (Math.hypot(n - e, r - t) || 1) * (i ? .22 : .12), c = i ? -1 : 1;
	return {
		offsetX: a * s * c,
		offsetY: o * s * c
	};
}
function v7(e, t, n, r, i) {
	let { x: a, y: o } = g7(e, t, n, r), s = (Math.hypot(n - e, r - t) || 1) * (i - .25) * .55;
	return {
		offsetX: a * s,
		offsetY: o * s
	};
}
function y7(e, t, n, r, i, a) {
	let { x: o, y: s } = h7(e, t, n, r);
	return {
		offsetX: i - o,
		offsetY: a - s
	};
}
function b7(e, t, n) {
	return e?.[f7(t, n)];
}
function x7(e, t, n, r, i, a) {
	return e && typeof e.offsetX == "number" && typeof e.offsetY == "number" ? {
		offsetX: e.offsetX,
		offsetY: e.offsetY
	} : e && typeof e.curvature == "number" && Number.isFinite(e.curvature) ? v7(t, n, r, i, Math.max(.05, Math.min(.9, e.curvature))) : _7(t, n, r, i, a);
}
function S7(e, t, n, r, i) {
	let { x: a, y: o } = h7(e, t, n, r), s = a + i.offsetX, c = o + i.offsetY, l = 2 * s - a, u = 2 * c - o, d = `M ${e},${t} Q ${l},${u} ${n},${r}`, f = .5;
	return {
		path: d,
		handleX: s,
		handleY: c,
		labelX: .25 * e + f * l + f * f * n,
		labelY: .25 * t + f * u + f * f * r
	};
}
function C7(e, t) {
	if (!e) return {};
	let n = new Map(t.filter((e) => e.id).map((e) => [e.id, e.clientKey])), r = {};
	return Object.entries(e).forEach(([e, i]) => {
		let a = m7(e);
		if (!a || !i || typeof i != "object") return;
		let o = n.get(a.sourceKey) ?? a.sourceKey, s = n.get(a.targetKey) ?? a.targetKey;
		t.some((e) => e.clientKey === o) && t.some((e) => e.clientKey === s) && (r[f7(o, s)] = i);
	}), r;
}
function w7(e, t) {
	let n = new Map(t.filter((e) => e.id).map((e) => [e.clientKey, e.id])), r = {};
	return Object.entries(e).forEach(([e, t]) => {
		let i = m7(e);
		if (!i) return;
		let a = n.get(i.sourceKey) ?? i.sourceKey, o = n.get(i.targetKey) ?? i.targetKey;
		r[f7(a, o)] = t;
	}), r;
}
function T7(e, t) {
	let n = {};
	return Object.entries(e).forEach(([e, r]) => {
		let i = m7(e);
		i && i.sourceKey !== t && i.targetKey !== t && (n[e] = r);
	}), n;
}
// src/components/projectTools/WorkflowMoveEdge.tsx
var E7 = e.createContext(null);
function D7(e, t, n, r, i) {
	return e && typeof e.offsetX == "number" && typeof e.offsetY == "number" ? {
		offsetX: e.offsetX,
		offsetY: e.offsetY
	} : x7(e, t, n, r, i, !!e?.backward);
}
var O7 = i(({ id: e, sourceX: t, sourceY: n, targetX: r, targetY: i, markerEnd: c, style: l, selected: u, label: f, labelStyle: p, labelBgStyle: m, labelBgPadding: h, labelBgBorderRadius: g, data: _ }) => {
	let v = Ae(), { screenToFlowPosition: y } = m8(), b = o(E7), x = _, S = d(D7(x, t, n, r, i)), C = d(null), w = D7(x, t, n, r, i);
	S.current = w, s(() => () => {
		C.current?.(), C.current = null;
	}, []);
	let { path: T, handleX: E, handleY: D, labelX: O, labelY: k } = S7(t, n, r, i, w), A = a((a) => {
		a.stopPropagation(), a.preventDefault(), C.current?.();
		let o = !1, s = (a, o) => {
			let s = y7(t, n, r, i, a, o);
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
	return /* @__PURE__ */ q(Ze, { children: [/* @__PURE__ */ K(xx, {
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
	}), u ? /* @__PURE__ */ K("circle", {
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
}), k7 = { workflowStep: r7 }, A7 = { workflowMove: O7 }, j7 = 24, M7 = {
	x: 32,
	y: 48
}, N7 = W({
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
function P7(e) {
	let t = {};
	return e.forEach((e, n) => {
		t[e.clientKey] = F7(n);
	}), t;
}
function F7(e) {
	return {
		x: M7.x + e * (340 + j7),
		y: M7.y
	};
}
function I7(e, t) {
	let n = e.map((e) => t[e.clientKey]).filter((e) => !!e);
	if (n.length === 0) return F7(e.length);
	let r = n.reduce((e, t) => t.x > e.x ? t : e);
	return {
		x: r.x + 340 + j7,
		y: r.y
	};
}
function L7(e, t) {
	if (!vf(e.actionType)) return null;
	let n = e.actionSuccessStepClientKey || e.actionSuccessStepId;
	return !n || n === "__none__" ? null : t.find((e) => e.clientKey === n || e.id === n) ?? null;
}
function R7(e, t, n) {
	return {
		label: e.name?.trim() || n(Z.untitledStep),
		color: e.color || "",
		allowAddPackage: !!e.allowAddPackage,
		selected: t === e.clientKey,
		actionType: e.actionType,
		hasResponsibleRoles: Df(e.responsibleRoles),
		hasContentRules: jf(e.contentRule)
	};
}
function z7(e, t, n, r) {
	return e.map((e, i) => {
		let a = t[e.clientKey] ?? F7(i);
		return {
			id: e.clientKey,
			type: "workflowStep",
			position: a,
			width: 340,
			height: 140,
			data: R7(e, n, r),
			draggable: !0,
			selectable: !0,
			connectable: !0
		};
	});
}
function B7(e, t) {
	return e.findIndex((e) => e.clientKey === t);
}
function V7(e, t, n) {
	let r = B7(e, t), i = B7(e, n);
	return r < 0 || i < 0 ? !1 : i < r;
}
function H7(e, t, n, r, i, a, o, s) {
	let c = [], l = new Map(e.map((e) => [e.clientKey, e]));
	return e.forEach((u) => {
		(u.transitionStepClientKeys ?? []).forEach((r) => {
			if (!l.has(r) || r === u.clientKey) return;
			let d = V7(e, u.clientKey, r);
			if (d && !a) return;
			let f = d ? i : n, p = b7(t, u.clientKey, r);
			c.push({
				id: d7(u.clientKey, r),
				source: u.clientKey,
				target: r,
				sourceHandle: "source",
				targetHandle: "target",
				type: "workflowMove",
				selectable: !0,
				deletable: !0,
				focusable: !0,
				interactionWidth: 40,
				label: s(d ? N7.moveBackEdgeLabel : N7.moveEdgeLabel),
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
					...u7,
					color: f
				},
				zIndex: d ? 8 : 10
			});
		});
		let d = L7(u, e), f = bf(u.actionType, s);
		d && f && !yf(u.actionType) && c.push({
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
				...u7,
				color: r
			},
			zIndex: 1
		});
	}), c;
}
function U7(e) {
	let t = {};
	return e.forEach((e) => {
		t[e.id] = {
			x: e.position.x,
			y: e.position.y
		};
	}), t;
}
function W7({ onResetRowLayout: e, onFlowViewportChange: t }) {
	let { zoomIn: n, zoomOut: r, setViewport: i, getViewport: a } = m8(), { formatMessage: o } = G(), s = (e) => {
		e.stopPropagation();
	};
	return /* @__PURE__ */ K(Eb, {
		position: "top-left",
		children: /* @__PURE__ */ q(V, {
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
				/* @__PURE__ */ K(Oe, {
					title: o(N7.zoomIn),
					children: /* @__PURE__ */ K(D, {
						size: "small",
						variant: "outlined",
						"aria-label": o(N7.zoomIn),
						onClick: () => {
							n({ duration: 150 }).then(() => t?.(a()));
						},
						children: "+"
					})
				}),
				/* @__PURE__ */ K(Oe, {
					title: o(N7.zoomOut),
					children: /* @__PURE__ */ K(D, {
						size: "small",
						variant: "outlined",
						"aria-label": o(N7.zoomOut),
						onClick: () => {
							r({ duration: 150 }).then(() => t?.(a()));
						},
						children: "−"
					})
				}),
				/* @__PURE__ */ K(Oe, {
					title: o(N7.resetZoom),
					children: /* @__PURE__ */ K(D, {
						size: "small",
						variant: "outlined",
						"aria-label": o(N7.resetZoom),
						onClick: () => {
							i(sp, { duration: 150 }).then(() => t?.(a()));
						},
						children: "100%"
					})
				}),
				/* @__PURE__ */ K(Oe, {
					title: o(N7.alignRowTooltip),
					children: /* @__PURE__ */ K(D, {
						size: "small",
						variant: "contained",
						"aria-label": o(N7.alignRowAriaLabel),
						onClick: e,
						children: o(N7.alignRow)
					})
				})
			]
		})
	});
}
function G7({ showBackwardArrows: e, onShowBackwardArrowsChange: t }) {
	let { formatMessage: n } = G(), r = (e) => {
		e.stopPropagation();
	};
	return /* @__PURE__ */ K(Eb, {
		position: "top-right",
		children: /* @__PURE__ */ K(V, {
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
			children: /* @__PURE__ */ K(Oe, {
				title: n(N7.backwardArrowsTooltip),
				children: /* @__PURE__ */ K(R, {
					control: /* @__PURE__ */ K(ge, {
						size: "small",
						checked: e,
						onChange: (e, n) => t(n),
						inputProps: { "aria-label": n(N7.showBackwardArrows) }
					}),
					label: /* @__PURE__ */ K(U, {
						variant: "body2",
						sx: { whiteSpace: "nowrap" },
						children: n(N7.backwardArrows)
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
function K7({ initialFlowViewport: e }) {
	let { setViewport: t } = m8(), n = JSON.stringify(e ?? null), r = d(null);
	return s(() => {
		r.current !== n && (r.current = n, t(e ?? sp, { duration: 0 }));
	}, [
		n,
		e,
		t
	]), null;
}
function q7({ steps: t, flowLayout: n, flowEdgeLayout: r, initialFlowViewport: i, selectedClientKey: o, onSelectStep: c, onFlowLayoutChange: u, onFlowEdgeLayoutChange: f, onFlowViewportChange: p, onTransitionChange: m, onAddStep: h }) {
	c7(cu());
	let g = Ae(), { formatMessage: _ } = G(), v = g.palette.text.secondary, y = g.palette.primary.main, b = g.palette.warning.dark, x = g.palette.background.paper, S = g.palette.mode === "dark" ? g.palette.grey[700] : g.palette.grey[300], C = d(!1), [w, T] = e.useState(!1), O = l(() => t.map((e) => e.clientKey).join("|"), [t]), k = l(() => JSON.stringify(n), [n]), A = l(() => t.map((e) => [
		e.clientKey,
		e.name,
		e.color,
		e.actionType ?? "",
		e.allowAddPackage,
		Df(e.responsibleRoles),
		jf(e.contentRule)
	].join(":")).join("|"), [t]), [j, M] = e.useState(() => z7(t, n, o, _)), N = l(() => H7(t, r, v, y, b, w, x, _), [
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
		C.current || M(z7(t, n, o, _));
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
			data: R7(t.find((t) => t.clientKey === e.id) ?? {
				clientKey: e.id,
				name: e.data.label
			}, o, _)
		})));
	}, [
		o,
		A,
		t,
		_
	]);
	let ne = a((e) => {
		M((t) => Xb(e, t));
	}, []), I = a(() => {
		C.current = !0;
	}, []), L = a(() => {
		C.current = !1, M((e) => (u(U7(e)), e));
	}, [u]), R = a(() => {
		u(P7(t));
	}, [u, t]), re = a((e, t) => {
		p?.(t);
	}, [p]), z = a((e) => {
		let n = e.source, r = e.target;
		if (!n || !r || n === r) return;
		let i = t.find((e) => e.clientKey === n);
		if (!i) return;
		let a = i.transitionStepClientKeys ?? [];
		a.includes(r) || m(n, [...a, r]);
	}, [m, t]), ie = a((e) => {
		te((t) => Zb(e, t)), e.forEach((e) => {
			if (e.type !== "remove") return;
			let n = p7(e.id);
			if (!n) return;
			let r = t.find((e) => e.clientKey === n.sourceKey);
			if (!r) return;
			let i = (r.transitionStepClientKeys ?? []).filter((e) => e !== n.targetKey);
			m(n.sourceKey, i);
		});
	}, [m, t]), ae = a((e, t) => {
		te((n) => n.map((n) => n.id === e ? {
			...n,
			data: {
				...n.data,
				offsetX: t.offsetX,
				offsetY: t.offsetY
			}
		} : n));
	}, []), oe = a((e, t) => {
		let n = p7(e);
		n && f({
			...r,
			[f7(n.sourceKey, n.targetKey)]: {
				offsetX: t.offsetX,
				offsetY: t.offsetY
			}
		});
	}, [r, f]), se = l(() => ({
		onControlOffsetDrag: ae,
		onControlOffsetDragEnd: oe
	}), [ae, oe]);
	return /* @__PURE__ */ K(E7.Provider, {
		value: se,
		children: /* @__PURE__ */ q(E, {
			sx: {
				border: 1,
				borderColor: "divider",
				borderRadius: 1.5,
				bgcolor: "background.default",
				overflow: "hidden"
			},
			children: [/* @__PURE__ */ K(E, {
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
				children: /* @__PURE__ */ q(b5, {
					nodes: j,
					edges: ee,
					nodeTypes: k7,
					edgeTypes: A7,
					onNodesChange: ne,
					onEdgesChange: ie,
					onNodeClick: (e, t) => c(t.id),
					onNodeDragStart: I,
					onNodeDragStop: L,
					onConnect: z,
					onMoveEnd: re,
					nodesConnectable: !0,
					nodesDraggable: !0,
					elementsSelectable: !0,
					edgesFocusable: !0,
					selectNodesOnDrag: !1,
					panOnDrag: !0,
					panOnScroll: !0,
					panOnScrollMode: g4.Free,
					panOnScrollSpeed: .75,
					panActivationKeyCode: "Space",
					zoomOnScroll: !1,
					zoomOnPinch: !0,
					connectionMode: h4.Loose,
					connectionLineType: y4.Bezier,
					connectionRadius: 48,
					deleteKeyCode: ["Backspace", "Delete"],
					defaultViewport: i ?? sp,
					minZoom: .5,
					maxZoom: 1.75,
					proOptions: { hideAttribution: !0 },
					children: [
						/* @__PURE__ */ K(D5, {
							gap: 24,
							size: 1.5,
							color: S,
							bgColor: g.palette.background.default
						}),
						/* @__PURE__ */ K(K7, { initialFlowViewport: i }),
						/* @__PURE__ */ K(W7, {
							onResetRowLayout: R,
							onFlowViewportChange: p
						}),
						/* @__PURE__ */ K(G7, {
							showBackwardArrows: w,
							onShowBackwardArrowsChange: T
						})
					]
				})
			}), /* @__PURE__ */ q(E, {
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
					children: _(N7.canvasHint)
				}), /* @__PURE__ */ K(D, {
					size: "small",
					startIcon: /* @__PURE__ */ K(Pt, {}),
					onClick: h,
					children: _(N7.addStep)
				})]
			})]
		})
	});
}
var J7 = (e) => /* @__PURE__ */ K(g5, { children: /* @__PURE__ */ K(q7, { ...e }) }), Y7 = !1, X7 = W({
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
function Z7(e, t) {
	if (!e) return {};
	let n = new Map(t.filter((e) => e.id).map((e) => [e.id, e.clientKey])), r = {};
	return Object.entries(e).forEach(([e, i]) => {
		let a = n.get(e) ?? e;
		t.some((e) => e.clientKey === a) && (r[a] = i);
	}), r;
}
function Q7(e, t) {
	let n = new Map(t.filter((e) => e.id).map((e) => [e.clientKey, e.id])), r = {};
	return Object.entries(e).forEach(([e, t]) => {
		let i = n.get(e) ?? e;
		r[i] = t;
	}), r;
}
function $7(e) {
	let t = (e || []).map((e, t) => ({
		...e,
		clientKey: e.id || `existing-${t}`,
		color: em(e.color),
		allowAddPackage: e.allowAddPackage === !0,
		actionType: gf(e.actionType)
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
var e9 = ({ open: e, detail: t, onClose: n, onSaved: r }) => {
	let i = cu(), { formatMessage: a } = G(), [o, c] = f(""), [u, p] = f([]), [m, h] = f({}), [g, _] = f({}), [C, w] = f(sp), [T, O] = f(null), [k, A] = f(null), [j, M] = f(!1), [N, F] = f(!1), [te, ne] = f(), [I, ie] = f(null), [oe, se] = f(null), ce = _g(), [le, de] = f([]), [fe, pe] = f([]), ge = d(null), _e = l(() => k ? u.findIndex((e) => e.clientKey === k) : -1, [k, u]);
	s(() => {
		if (e && t) {
			c(t.workflow.name || "");
			let e = $7(t.steps || []);
			p(e);
			let n = Z7(t.workflow.flowLayout, e);
			h({
				...P7(e),
				...n
			}), _(C7(t.workflow.flowEdgeLayout, e));
			let r = cp(t.workflow.flowViewport) ?? sp;
			w(r), O(r), A(e[0]?.clientKey ?? null), de(Cg(t.createListeners ?? t.workflow.createListeners)), pe(Cg(t.editListeners ?? t.workflow.editListeners)), ne(void 0), ie(null);
		}
	}, [e, t]), s(() => {
		e && i && _p(i).subscribe({
			next(e) {
				M(e.stagingEnabled);
			},
			error(e) {
				M(!1), ne({
					code: e.code,
					message: zd(e, a)
				});
			}
		});
	}, [
		e,
		i,
		a
	]);
	let ve = (e) => {
		A(e), window.requestAnimationFrame(() => {
			ge.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		});
	}, ye = (e) => {
		h(e);
	}, H = (e) => {
		w(e);
	}, be = (e) => {
		_(e);
	}, xe = (e, t) => {
		p((n) => n.map((n) => n.clientKey === e ? {
			...n,
			transitionStepClientKeys: t
		} : n)), _((n) => {
			let r = new Set(t.map((t) => f7(e, t))), i = {};
			return Object.entries(n).forEach(([t, n]) => {
				let a = m7(t);
				a && (a.sourceKey !== e || r.has(t)) && (i[t] = n);
			}), i;
		});
	}, Se = () => {
		let e = `new-${Date.now()}-${Math.random()}`;
		h((t) => ({
			...t,
			[e]: I7(u, t)
		})), p([...u, {
			clientKey: e,
			name: a(X7.newStepName),
			color: Yp[0].id,
			allowAddPackage: !1,
			actionType: cf
		}]), ve(e);
	}, Ce = (e) => {
		if (u.length <= 1) {
			ie(a(X7.minimumOneStep));
			return;
		}
		ie(null);
		let t = u[e].clientKey, n = u.filter((t, n) => n !== e).map((e) => ({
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
		}), _((e) => T7(e, t)), p(n), k === t && A(n[Math.min(e, n.length - 1)]?.clientKey ?? null);
	}, we = (e, t) => {
		p(u.map((n, r) => r === e ? {
			...n,
			...t
		} : n));
	}, Te = (e, t) => {
		let n = { actionType: t };
		if (t === "none") n.actionSuccessStepClientKey = void 0, n.actionSuccessStepId = void 0;
		else if (t === "remove_package") n.actionSuccessStepClientKey = void 0, n.actionSuccessStepId = void 0;
		else {
			let t = u[e];
			if (!t.actionSuccessStepClientKey && !t.actionSuccessStepId) {
				let t = u[e + 1];
				t && (n.actionSuccessStepClientKey = t.clientKey);
			}
		}
		we(e, n);
	}, Oe = () => {
		o.trim() ? u.some((e) => !e.name?.trim()) ? ie(a(X7.stepNameRequired)) : u.some((e) => (e.name?.trim().length ?? 0) > 80) ? ie(a(X7.stepNameTooLong, { maxLength: 80 })) : i ? [...le, ...fe].find((e) => !e.packageNamePrefix?.trim() || !e.stepId) ? ie(a(X7.invalidEventListener)) : (ie(null), F(!0), ne(void 0), gp(i, t.workflow.id, {
			workflow: {
				...t.workflow,
				name: o.trim(),
				flowLayout: Q7(m, u),
				flowEdgeLayout: w7(g, u),
				flowViewport: C
			},
			createListeners: le.map((e) => ({
				id: e.id,
				contentType: e.contentType?.trim() || "",
				pathRegex: e.pathRegex?.trim() || "",
				packageNamePrefix: e.packageNamePrefix.trim(),
				stepId: e.stepId
			})),
			editListeners: fe.map((e) => ({
				id: e.id,
				contentType: e.contentType?.trim() || "",
				pathRegex: e.pathRegex?.trim() || "",
				packageNamePrefix: e.packageNamePrefix.trim(),
				stepId: e.stepId
			})),
			steps: u.map((e, t) => ({
				id: e.id,
				clientKey: e.clientKey,
				name: e.name.trim(),
				color: em(e.color),
				allowAddPackage: !!e.allowAddPackage,
				actionType: !e.actionType || e.actionType === "none" ? cf : e.actionType,
				actionSuccessStepId: e.actionSuccessStepId,
				actionSuccessStepClientKey: e.actionSuccessStepClientKey,
				transitionStepClientKeys: e.transitionStepClientKeys ?? [],
				responsibleRoles: e.responsibleRoles ?? [],
				contentRule: e.contentRule,
				position: (t + 1) * 1e3
			}))
		}).subscribe({
			next: () => {
				F(!1), r();
			},
			error(e) {
				console.error(e), F(!1), ne({
					code: e.code,
					message: zd(e, a)
				});
			}
		})) : ie(a(X7.noActiveSite)) : ie(a(X7.workflowNameRequired));
	}, ke = _e >= 0 ? u[_e] : null;
	return /* @__PURE__ */ q(P, {
		fullScreen: !0,
		open: e,
		onClose: n,
		scroll: "paper",
		PaperProps: { sx: {
			display: "flex",
			flexDirection: "column"
		} },
		children: [
			/* @__PURE__ */ K(S, {
				sx: {
					position: "sticky",
					top: 0,
					zIndex: (e) => e.zIndex.appBar + 1
				},
				color: "default",
				elevation: 1,
				children: /* @__PURE__ */ q(De, { children: [
					/* @__PURE__ */ K(z, {
						edge: "start",
						"aria-label": a(X7.closeEditor),
						onClick: n,
						disabled: N,
						children: /* @__PURE__ */ K(Be, {})
					}),
					/* @__PURE__ */ K(U, {
						sx: {
							flex: 1,
							ml: 1
						},
						variant: "h6",
						component: "div",
						noWrap: !0,
						children: a(X7.dialogTitle, { name: o.trim() || a(X7.untitledWorkflow) })
					}),
					/* @__PURE__ */ K(D, {
						onClick: n,
						disabled: N,
						sx: { mr: 1 },
						children: a(Z.cancel)
					}),
					/* @__PURE__ */ K(D, {
						variant: "contained",
						onClick: Oe,
						disabled: N,
						children: a(N ? X7.saving : X7.saveWorkflow)
					})
				] })
			}),
			/* @__PURE__ */ q(ee, {
				sx: {
					flex: 1,
					p: 0,
					overflow: "auto"
				},
				children: [
					/* @__PURE__ */ K(E, {
						sx: {
							px: 3,
							py: 1.5,
							borderBottom: 1,
							borderColor: "divider"
						},
						children: /* @__PURE__ */ K(Ee, {
							label: a(X7.workflowName),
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
					/* @__PURE__ */ q(E, {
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
								children: a(X7.workflowFlow)
							}),
							/* @__PURE__ */ K(U, {
								variant: "body2",
								color: "text.secondary",
								sx: { mb: 1 },
								children: a(X7.workflowFlowHint)
							}),
							/* @__PURE__ */ K(J7, {
								steps: u,
								flowLayout: m,
								flowEdgeLayout: g,
								initialFlowViewport: T,
								selectedClientKey: k,
								onSelectStep: ve,
								onFlowLayoutChange: ye,
								onFlowEdgeLayoutChange: be,
								onFlowViewportChange: H,
								onTransitionChange: xe,
								onAddStep: Se
							})
						]
					}),
					/* @__PURE__ */ K(E, {
						sx: {
							px: 3,
							py: 2,
							pb: 4
						},
						children: /* @__PURE__ */ q(V, {
							spacing: 2,
							children: [
								I && /* @__PURE__ */ K(x, {
									severity: "warning",
									onClose: () => ie(null),
									children: I
								}),
								te && /* @__PURE__ */ K(Ie, { error: te }),
								ke && _e >= 0 ? /* @__PURE__ */ K(E, {
									ref: ge,
									sx: {
										border: 2,
										borderColor: "primary.main",
										borderRadius: 1.5,
										bgcolor: "background.paper",
										p: 2
									},
									children: /* @__PURE__ */ q(V, {
										spacing: 2,
										children: [
											/* @__PURE__ */ q(V, {
												direction: "row",
												alignItems: "center",
												justifyContent: "space-between",
												flexWrap: "wrap",
												gap: 1,
												children: [/* @__PURE__ */ K(U, {
													variant: "subtitle1",
													fontWeight: 600,
													children: a(X7.stepSettingsTitle, { stepName: ke.name?.trim() || a(Z.untitledStep) })
												}), /* @__PURE__ */ q(V, {
													direction: "row",
													spacing: 1,
													children: [/* @__PURE__ */ K(D, {
														size: "small",
														variant: "outlined",
														startIcon: /* @__PURE__ */ K(It, {}),
														onClick: () => {
															se(_e), ce.onOpen();
														},
														children: a(X7.rules)
													}), /* @__PURE__ */ K(D, {
														size: "small",
														color: "error",
														variant: "outlined",
														startIcon: /* @__PURE__ */ K($e, {}),
														onClick: () => Ce(_e),
														children: a(X7.removeStep)
													})]
												})]
											}),
											/* @__PURE__ */ q(V, {
												direction: {
													xs: "column",
													sm: "row"
												},
												spacing: 2,
												alignItems: { sm: "flex-start" },
												flexWrap: "wrap",
												children: [
													/* @__PURE__ */ K(Ee, {
														label: a(X7.stepName),
														value: ke.name,
														onChange: (e) => we(_e, { name: e.target.value }),
														size: "small",
														inputProps: { maxLength: 80 },
														sx: { width: {
															xs: "100%",
															sm: 260
														} }
													}),
													/* @__PURE__ */ K(bg, {
														label: a(X7.color),
														swatches: Yp,
														value: em(ke.color),
														onChange: (e) => we(_e, { color: e }),
														size: 22
													}),
													Y7
												]
											}),
											/* @__PURE__ */ q(me, {
												value: ke.actionType || "none",
												onChange: (e) => Te(_e, e.target.value),
												children: [
													/* @__PURE__ */ K(R, {
														value: cf,
														control: /* @__PURE__ */ K(B, { size: "small" }),
														label: a(X7.noAction)
													}),
													/* @__PURE__ */ q(L, {
														component: "fieldset",
														variant: "standard",
														sx: { mt: .5 },
														children: [/* @__PURE__ */ K(re, {
															component: "legend",
															sx: {
																typography: "caption",
																color: "text.secondary"
															},
															children: a(X7.publishActionLegend)
														}), /* @__PURE__ */ K(E, {
															sx: {
																display: "flex",
																flexWrap: "wrap",
																gap: .5,
																pl: .5,
																pt: .25
															},
															children: ff.map((e) => /* @__PURE__ */ K(R, {
																value: e.value,
																control: /* @__PURE__ */ K(B, { size: "small" }),
																label: a(e.label),
																disabled: e.requiresStaging && !j,
																sx: { mr: 1.5 }
															}, e.value))
														})]
													}),
													/* @__PURE__ */ q(L, {
														component: "fieldset",
														variant: "standard",
														sx: { mt: 1 },
														children: [/* @__PURE__ */ K(re, {
															component: "legend",
															sx: {
																typography: "caption",
																color: "text.secondary"
															},
															children: a(X7.otherActionsLegend)
														}), /* @__PURE__ */ K(E, {
															sx: {
																display: "flex",
																flexWrap: "wrap",
																gap: .5,
																pl: .5,
																pt: .25
															},
															children: pf.map((e) => /* @__PURE__ */ K(R, {
																value: e.value,
																control: /* @__PURE__ */ K(B, { size: "small" }),
																label: a(e.label),
																sx: { mr: 1.5 }
															}, e.value))
														})]
													})
												]
											}),
											yf(ke.actionType) ? /* @__PURE__ */ K(U, {
												variant: "body2",
												color: "text.secondary",
												sx: { maxWidth: 420 },
												children: a(X7.removeActionHint)
											}) : /* @__PURE__ */ q(L, {
												size: "small",
												sx: { maxWidth: 360 },
												disabled: !ke.actionType || ke.actionType === "none",
												children: [/* @__PURE__ */ K(ae, {
													id: `success-step-label-${ke.clientKey}`,
													children: a(X7.successStep)
												}), /* @__PURE__ */ q(he, {
													labelId: `success-step-label-${ke.clientKey}`,
													label: a(X7.successStep),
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
													children: [/* @__PURE__ */ K(ue, {
														value: uf,
														children: a(X7.noSuccessStep)
													}), u.filter((e) => e.clientKey !== ke.clientKey).map((e) => /* @__PURE__ */ K(ue, {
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
									children: a(X7.selectStepHint)
								}),
								/* @__PURE__ */ q(v, {
									disableGutters: !0,
									elevation: 0,
									sx: {
										border: 1,
										borderColor: "divider",
										borderRadius: 1
									},
									children: [/* @__PURE__ */ K(b, {
										expandIcon: /* @__PURE__ */ K(lt, {}),
										children: /* @__PURE__ */ K(U, {
											variant: "subtitle1",
											fontWeight: 600,
											children: a(X7.eventListeners)
										})
									}), /* @__PURE__ */ K(y, { children: /* @__PURE__ */ K(Og, {
										steps: u,
										createListeners: le,
										editListeners: fe,
										onCreateListenersChange: de,
										onEditListenersChange: pe
									}) })]
								})
							]
						})
					})
				]
			}),
			oe != null && u[oe] && /* @__PURE__ */ K(Ag, {
				open: ce.open,
				stepName: u[oe].name?.trim() || a(Z.step),
				responsibleRoles: u[oe].responsibleRoles ?? [],
				contentRule: u[oe].contentRule ?? Sf(),
				onClose: ce.onClose,
				onClosed: () => se(null),
				onSave: (e, t) => we(oe, {
					responsibleRoles: e,
					contentRule: t
				})
			})
		]
	});
}, t9 = W({
	newWorkflowName: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowsTab.newWorkflowName",
		defaultMessage: "New Workflow"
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
		defaultMessage: "Install or update the workflow database on the Admin tab before managing workflows."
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
}), n9 = ({ schemaReady: e }) => {
	let t = cu(), { formatMessage: n } = G(), [r, i] = f(!1), [o, c] = f([]), [l, u] = f(), [d, p] = f(!1), [m, h] = f(!1), [_, v] = f(null), [y, b] = f(null), [x, S] = f(null), C = a(() => {
		e && t && (i(!0), u(void 0), dp(t).subscribe({
			next: (e) => {
				c(e.workflows), i(!1);
			},
			error(e) {
				console.error(e), u({
					code: e.code,
					message: zd(e, n)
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
	}, T = () => {
		h(!0), mp(t, n(t9.newWorkflowName)).subscribe({
			next: (e) => {
				h(!1), w(e), C();
			},
			error(e) {
				console.error(e), h(!1), u({
					code: e.code,
					message: zd(e, n)
				});
			}
		});
	}, O = (e) => {
		h(!0), fp(t, e).subscribe({
			next: (e) => {
				h(!1), w(e);
			},
			error(e) {
				console.error(e), h(!1), u({
					code: e.code,
					message: zd(e, n)
				});
			}
		});
	}, k = (e) => {
		e.packageCount > 0 ? S(n(t9.deleteBlocked, { packageCount: e.packageCount })) : b(e);
	};
	return e ? /* @__PURE__ */ q(E, {
		sx: {
			p: 2,
			display: "flex",
			flexDirection: "column",
			minHeight: 0,
			flex: 1
		},
		children: [
			/* @__PURE__ */ q(V, {
				direction: "row",
				justifyContent: "space-between",
				alignItems: "center",
				sx: { mb: 2 },
				children: [/* @__PURE__ */ K(U, {
					variant: "h6",
					children: n(t9.heading)
				}), /* @__PURE__ */ q(V, {
					direction: "row",
					spacing: 1,
					children: [/* @__PURE__ */ K(Oe, {
						title: n(Z.refresh),
						children: /* @__PURE__ */ K(z, {
							onClick: C,
							"aria-label": n(t9.refreshWorkflows),
							children: /* @__PURE__ */ K(g, {})
						})
					}), /* @__PURE__ */ K(D, {
						variant: "contained",
						startIcon: /* @__PURE__ */ K(Pt, {}),
						onClick: T,
						disabled: m,
						children: n(t9.addWorkflow)
					})]
				})]
			}),
			l && /* @__PURE__ */ K(Ie, { error: l }),
			r ? /* @__PURE__ */ q(V, {
				direction: "row",
				spacing: 1,
				alignItems: "center",
				children: [/* @__PURE__ */ K(N, { size: 20 }), /* @__PURE__ */ K(U, {
					variant: "body2",
					children: n(t9.loading)
				})]
			}) : /* @__PURE__ */ K(be, {
				component: de,
				variant: "outlined",
				sx: {
					flex: 1,
					minHeight: 0
				},
				children: /* @__PURE__ */ q(ve, {
					size: "small",
					stickyHeader: !0,
					children: [/* @__PURE__ */ K(xe, { children: /* @__PURE__ */ q(Ce, { children: [
						/* @__PURE__ */ K(H, { children: n(t9.name) }),
						/* @__PURE__ */ K(H, {
							align: "right",
							children: n(t9.steps)
						}),
						/* @__PURE__ */ K(H, {
							align: "right",
							children: n(t9.packages)
						}),
						/* @__PURE__ */ K(H, {
							align: "right",
							children: n(t9.actions)
						})
					] }) }), /* @__PURE__ */ K(ye, { children: o.length === 0 ? /* @__PURE__ */ K(Ce, { children: /* @__PURE__ */ K(H, {
						colSpan: 4,
						children: /* @__PURE__ */ K(U, {
							variant: "body2",
							color: "text.secondary",
							children: n(t9.empty)
						})
					}) }) : o.map((e) => /* @__PURE__ */ q(Ce, {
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
								children: [/* @__PURE__ */ K(Oe, {
									title: n(t9.editWorkflow),
									children: /* @__PURE__ */ K(z, {
										size: "small",
										onClick: () => O(e.id),
										"aria-label": n(t9.edit),
										children: /* @__PURE__ */ K(ze, { fontSize: "small" })
									})
								}), /* @__PURE__ */ K(Oe, {
									title: n(t9.deleteWorkflow),
									children: /* @__PURE__ */ K(z, {
										size: "small",
										onClick: () => k(e),
										"aria-label": n(Z.delete),
										children: /* @__PURE__ */ K($e, { fontSize: "small" })
									})
								})]
							})
						]
					}, e.id)) })]
				})
			}),
			/* @__PURE__ */ K(Ft, {
				open: y !== null,
				title: n(t9.confirmDelete, { name: y?.name ?? "" }),
				body: n(t9.confirmDeleteBody),
				okButtonText: n(Z.delete),
				onOk: () => {
					let e = y;
					b(null), e && hp(t, e.id).subscribe({
						next: () => C(),
						error(e) {
							S(zd(e, n)), C();
						}
					});
				},
				onCancel: () => b(null)
			}),
			/* @__PURE__ */ K(Ft, {
				open: x !== null,
				title: n(t9.deleteFailedTitle),
				body: x,
				okButtonText: n(Z.close),
				onOk: () => S(null)
			}),
			_ && /* @__PURE__ */ K(e9, {
				open: d,
				detail: _,
				onClose: () => {
					p(!1), v(null);
				},
				onSaved: () => {
					p(!1), v(null), C(), ap(n(t9.saved));
				}
			})
		]
	}) : /* @__PURE__ */ K(E, {
		sx: { p: 2 },
		children: /* @__PURE__ */ K(U, {
			variant: "body2",
			color: "text.secondary",
			children: n(t9.schemaMissing)
		})
	});
}, r9 = W({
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
	heading: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.heading",
		defaultMessage: "Audit Log"
	},
	schemaMissing: {
		id: "de.xima.craftercms.plugin.crafterwf.auditLogTab.schemaMissing",
		defaultMessage: "Install or update the workflow database on the Admin tab first."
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
}), i9 = [
	{
		value: "",
		label: r9.allTargetTypes
	},
	{
		value: "package",
		label: r9.targetTypePackage
	},
	{
		value: "workflow",
		label: Z.workflow
	}
], a9 = [
	{
		value: "",
		label: r9.allOperations
	},
	{
		value: "package_created",
		label: r9.operationPackageCreated
	},
	{
		value: "package_step_changed",
		label: r9.operationPackageStepChanged
	},
	{
		value: "package_step_action",
		label: r9.operationPackageStepAction
	},
	{
		value: "package_modified",
		label: r9.operationPackageModified
	}
];
function o9(e, t) {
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
function s9(e, t, n) {
	let r = e.find((e) => e.value && e.value === t);
	return r ? n(r.label) : t.replace(/_/g, " ");
}
var c9 = ({ schemaReady: e }) => {
	let t = cu(), { formatMessage: n, formatDate: r } = G(), [i, o] = f(!1), [c, l] = f([]), [u, d] = f(0), [p, m] = f(0), [h, _] = f(25), [v, y] = f(), [b, x] = f({
		username: "",
		operation: "",
		targetType: "",
		targetId: "",
		q: ""
	}), S = a(() => {
		e && t && (o(!0), y(void 0), Nd(t, {
			...b,
			username: b.username || void 0,
			operation: b.operation || void 0,
			targetType: b.targetType || void 0,
			targetId: b.targetId || void 0,
			q: b.q || void 0,
			page: p + 1,
			pageSize: h
		}).subscribe({
			next: (e) => {
				l(e.entries), d(e.total), o(!1);
			},
			error(e) {
				console.error(e), y({
					code: e.code,
					message: zd(e, n)
				}), o(!1);
			}
		}));
	}, [
		e,
		t,
		b,
		p,
		h,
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
	return /* @__PURE__ */ q(E, {
		sx: { p: 2 },
		children: [/* @__PURE__ */ q(V, {
			direction: "row",
			alignItems: "center",
			justifyContent: "space-between",
			sx: { mb: 2 },
			children: [/* @__PURE__ */ K(U, {
				variant: "subtitle1",
				children: n(r9.heading)
			}), /* @__PURE__ */ K(Oe, {
				title: n(Z.refresh),
				children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(z, {
					onClick: S,
					disabled: i || !e,
					size: "small",
					children: /* @__PURE__ */ K(g, {})
				}) })
			})]
		}), e ? /* @__PURE__ */ q(Ze, { children: [
			/* @__PURE__ */ q(V, {
				direction: {
					xs: "column",
					md: "row"
				},
				spacing: 2,
				sx: { mb: 2 },
				children: [
					/* @__PURE__ */ K(Ee, {
						label: n(Z.user),
						size: "small",
						value: b.username || "",
						onChange: (e) => C("username", e.target.value),
						sx: { minWidth: 160 }
					}),
					/* @__PURE__ */ q(L, {
						size: "small",
						sx: { minWidth: 180 },
						children: [/* @__PURE__ */ K(ae, { children: n(r9.operation) }), /* @__PURE__ */ K(he, {
							label: n(r9.operation),
							value: b.operation || "",
							onChange: (e) => C("operation", e.target.value),
							children: a9.map((e) => /* @__PURE__ */ K(ue, {
								value: e.value,
								children: n(e.label)
							}, e.value || "all"))
						})]
					}),
					/* @__PURE__ */ q(L, {
						size: "small",
						sx: { minWidth: 160 },
						children: [/* @__PURE__ */ K(ae, { children: n(r9.targetType) }), /* @__PURE__ */ K(he, {
							label: n(r9.targetType),
							value: b.targetType || "",
							onChange: (e) => C("targetType", e.target.value),
							children: i9.map((e) => /* @__PURE__ */ K(ue, {
								value: e.value,
								children: n(e.label)
							}, e.value || "all"))
						})]
					}),
					/* @__PURE__ */ K(Ee, {
						label: n(r9.targetId),
						size: "small",
						value: b.targetId || "",
						onChange: (e) => C("targetId", e.target.value),
						sx: { minWidth: 220 }
					}),
					/* @__PURE__ */ K(Ee, {
						label: n(r9.searchNote),
						size: "small",
						value: b.q || "",
						onChange: (e) => C("q", e.target.value),
						sx: {
							flex: 1,
							minWidth: 200
						}
					}),
					/* @__PURE__ */ K(D, {
						variant: "outlined",
						onClick: S,
						disabled: i,
						children: n(r9.apply)
					})
				]
			}),
			v && /* @__PURE__ */ K(U, {
				color: "error",
				sx: { mb: 2 },
				children: v.message
			}),
			/* @__PURE__ */ q(de, {
				variant: "outlined",
				children: [/* @__PURE__ */ K(be, { children: /* @__PURE__ */ q(ve, {
					size: "small",
					children: [/* @__PURE__ */ K(xe, { children: /* @__PURE__ */ q(Ce, { children: [
						/* @__PURE__ */ K(H, { children: n(r9.date) }),
						/* @__PURE__ */ K(H, { children: n(Z.user) }),
						/* @__PURE__ */ K(H, { children: n(r9.operation) }),
						/* @__PURE__ */ K(H, { children: n(r9.targetType) }),
						/* @__PURE__ */ K(H, { children: n(r9.targetId) }),
						/* @__PURE__ */ K(H, { children: n(r9.note) })
					] }) }), /* @__PURE__ */ K(ye, { children: i ? /* @__PURE__ */ K(Ce, { children: /* @__PURE__ */ K(H, {
						colSpan: 6,
						align: "center",
						sx: { py: 4 },
						children: /* @__PURE__ */ K(N, { size: 24 })
					}) }) : c.length === 0 ? /* @__PURE__ */ K(Ce, { children: /* @__PURE__ */ K(H, {
						colSpan: 6,
						align: "center",
						sx: { py: 4 },
						children: /* @__PURE__ */ K(U, {
							color: "text.secondary",
							children: n(r9.empty)
						})
					}) }) : c.map((e) => /* @__PURE__ */ q(Ce, {
						hover: !0,
						children: [
							/* @__PURE__ */ K(H, {
								sx: { whiteSpace: "nowrap" },
								children: o9(r, e.createdOn)
							}),
							/* @__PURE__ */ K(H, { children: e.username }),
							/* @__PURE__ */ K(H, { children: s9(a9, e.operation, n) }),
							/* @__PURE__ */ K(H, { children: s9(i9, e.targetType, n) }),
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
				}) }), /* @__PURE__ */ K(Se, {
					component: "div",
					count: u,
					page: p,
					onPageChange: (e, t) => m(t),
					rowsPerPage: h,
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
			children: n(r9.schemaMissing)
		})]
	});
}, l9 = W({ projectToolsTitle: {
	id: "de.xima.craftercms.plugin.crafterwf.projectTools.title",
	defaultMessage: "Crafter Workflow"
} }), u9 = W({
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
function d9(e) {
	return typeof e.onMinimize == "function" || e.mountMode === "page";
}
function f9() {
	let e = cu(), { formatMessage: t } = G(), [n, r] = f("workflows"), [i, o] = f(!1), [c, l] = f();
	s(() => {
		if (!e) return;
		l(void 0);
		let n = lp(e).subscribe({
			next: (e) => {
				o(e.upToDate), e.upToDate || r("admin");
			},
			error(e) {
				console.error(e), l({
					code: e.code,
					message: zd(e, t)
				});
			}
		});
		return () => n.unsubscribe();
	}, [e]);
	let u = (e, t) => {
		r(t);
	}, d = a(() => {
		o(!0);
	}, []);
	return /* @__PURE__ */ q(E, {
		sx: {
			display: "flex",
			flexDirection: "column",
			minHeight: 0,
			flex: 1,
			height: "100%"
		},
		children: [/* @__PURE__ */ q(E, {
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
				children: t(l9.projectToolsTitle)
			}), /* @__PURE__ */ q(Te, {
				value: n,
				onChange: u,
				variant: "scrollable",
				scrollButtons: "auto",
				children: [
					/* @__PURE__ */ K(_e, {
						label: t(u9.workflowsTab),
						value: "workflows",
						disabled: !i
					}),
					/* @__PURE__ */ K(_e, {
						label: t(u9.auditLogTab),
						value: "audit",
						disabled: !i
					}),
					/* @__PURE__ */ K(_e, {
						label: t(u9.adminTab),
						value: "admin"
					})
				]
			})]
		}), /* @__PURE__ */ q(E, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflow: "auto"
			},
			children: [
				c && /* @__PURE__ */ K(E, {
					sx: {
						px: 2,
						pt: 2
					},
					children: /* @__PURE__ */ K(Ie, { error: c })
				}),
				n === "admin" && /* @__PURE__ */ K(pg, { onSchemaReady: d }),
				n === "workflows" && /* @__PURE__ */ K(n9, { schemaReady: i }),
				n === "audit" && /* @__PURE__ */ K(c9, { schemaReady: i })
			]
		})]
	});
}
function p9(e) {
	return d9(e) ? /* @__PURE__ */ K(f9, {}) : /* @__PURE__ */ K(E, {
		sx: { p: 2 },
		children: /* @__PURE__ */ K(f9, {})
	});
}
// src/i18n/translations/de.json
var m9 = {
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.noPreviewPage": "Öffnen Sie eine Seite in der Vorschau, um aktive Workflows zu sehen",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.noWorkflowsConfigured": "Für dieses Projekt sind noch keine Workflows konfiguriert. Sie können einen Workflow unter Projektwerkzeuge → Crafter Workflow erstellen.",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.packageCount": "{count, plural, one {# Paket} other {# Pakete}}",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogText": "Wählen Sie einen Workflow für diese Seite. Im ersten Schritt wird ein neues Paket mit diesem Inhalt angelegt.",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startDialogTitle": "Workflow starten",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.startWorkflowFailed": "Workflow konnte nicht gestartet werden. Prüfen Sie Projektwerkzeuge → Workflows und versuchen Sie es erneut.",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.title": "Seitenpakete",
	"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton.tooltipWithPackages": "{title}: {count, plural, =0 {Workflow für diese Seite starten} one {# aktives Paket auf dieser Seite} other {# aktive Pakete auf dieser Seite}}",
	"de.xima.craftercms.plugin.crafterwf.apiError.ADD_PACKAGE_NOT_ALLOWED": "In diesem Schritt können keine Pakete angelegt werden.",
	"de.xima.craftercms.plugin.crafterwf.apiError.ATTACHMENT_NOT_FOUND": "Der Anhang existiert in diesem Paket nicht mehr.",
	"de.xima.craftercms.plugin.crafterwf.apiError.BINNED_CONTENT_MISSING": "Der Inhalt dieses Eintrags liegt nicht mehr im Papierkorb.",
	"de.xima.craftercms.plugin.crafterwf.apiError.COMMENT_NOT_FOUND": "Der Kommentar existiert nicht mehr.",
	"de.xima.craftercms.plugin.crafterwf.apiError.CONTENT_NOT_FOUND": "Unter {path} gibt es keinen Inhalt.",
	"de.xima.craftercms.plugin.crafterwf.apiError.INTERNAL_ERROR": "Bei der Anfrage ist ein unerwarteter Fehler aufgetreten.",
	"de.xima.craftercms.plugin.crafterwf.apiError.INVALID_PARAMETER": "Der Wert {name} hat ein ungültiges Format.",
	"de.xima.craftercms.plugin.crafterwf.apiError.MISSING_PARAMETER": "In der Anfrage fehlt der Wert {name}.",
	"de.xima.craftercms.plugin.crafterwf.apiError.MOVE_CONTENT_NOT_ALLOWED": "Der Inhalt {contentPath} ist in diesem Schritt nicht zulässig.",
	"de.xima.craftercms.plugin.crafterwf.apiError.MOVE_TRANSITION_NOT_ALLOWED": "Pakete können nicht direkt in diesen Schritt verschoben werden.",
	"de.xima.craftercms.plugin.crafterwf.apiError.NOTIFICATION_NOT_FOUND": "Die Benachrichtigung existiert nicht mehr.",
	"de.xima.craftercms.plugin.crafterwf.apiError.NOT_RESPONSIBLE_FOR_STEP": "Sie sind für den Schritt nicht zuständig und können Pakete daraus nicht weiterbewegen.",
	"de.xima.craftercms.plugin.crafterwf.apiError.NO_WORKFLOW": "Für dieses Projekt ist noch kein Workflow eingerichtet. Sie können einen Workflow unter Projektwerkzeuge → Crafter Workflow erstellen.",
	"de.xima.craftercms.plugin.crafterwf.apiError.PACKAGE_NOT_FOUND": "Das Paket existiert nicht mehr.",
	"de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ACCESS_DENIED": "Sie haben keinen Zugriff auf den Papierkorb.",
	"de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ALREADY_BINNED": "{path} liegt bereits im Papierkorb.",
	"de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_CONTENT_DENIED": "Sie dürfen {path} nicht löschen.",
	"de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ITEM_NOT_BINNED": "Der Eintrag liegt nicht mehr im Papierkorb.",
	"de.xima.craftercms.plugin.crafterwf.apiError.RECYCLE_BIN_ITEM_NOT_FOUND": "Der Eintrag im Papierkorb existiert nicht mehr.",
	"de.xima.craftercms.plugin.crafterwf.apiError.RESTORE_PATH_TAKEN": "Unter {originalPath} liegt inzwischen anderer Inhalt. Bestätigen Sie, um trotzdem wiederherzustellen.",
	"de.xima.craftercms.plugin.crafterwf.apiError.SCHEMA_MIGRATION_LOCKED": "Die Workflow-Datenbank wird bereits aktualisiert. Versuchen Sie es später erneut.",
	"de.xima.craftercms.plugin.crafterwf.apiError.SCHEMA_NOT_READY": "Die Workflow-Datenbank ist nicht installiert oder nicht aktuell. Ein Administrator muss sie unter Projektwerkzeuge → Crafter Workflow installieren oder aktualisieren.",
	"de.xima.craftercms.plugin.crafterwf.apiError.SCHEMA_PRIVILEGES_MISSING": "Der Datenbankbenutzer von Studio hat keine Rechte auf die Workflow-Datenbank. Ein Systemadministrator muss sie einrichten.",
	"de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_FAILED": "Die Schritt-Aktion ist fehlgeschlagen.",
	"de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_INVALID_SUCCESS_STEP": "Die Schritt-Aktion wurde ausgeführt, aber der Schritt, in den das Paket danach wechseln soll, existiert im Workflow nicht mehr.",
	"de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_LOOP": "Die Schritt-Aktionen wurden angehalten, weil der Workflow das Paket immer wieder zwischen denselben Schritten weiterschickt.",
	"de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_NO_CONTENT": "Die Schritt-Aktion konnte nicht veröffentlichen, weil das Paket keine veröffentlichbaren Inhalte enthält.",
	"de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_PUBLISH_FAILED": "Die Schritt-Aktion konnte die Inhalte des Pakets nicht veröffentlichen.",
	"de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_PUBLISH_NOT_PERMITTED": "Die Schritt-Aktion konnte nicht veröffentlichen, weil Sie diese Inhalte nicht veröffentlichen dürfen.",
	"de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_REMOVE_FAILED": "Die Schritt-Aktion konnte das Paket nicht entfernen.",
	"de.xima.craftercms.plugin.crafterwf.apiError.STEP_ACTION_STAGING_DISABLED": "Die Schritt-Aktion konnte nicht veröffentlichen, weil Staging für dieses Projekt nicht aktiviert ist.",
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
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.note": "Notiz",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.operation": "Vorgang",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageCreated": "Paket erstellt",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageModified": "Paket geändert",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageStepAction": "Automatische Schrittaktion",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.operationPackageStepChanged": "Schritt des Pakets geändert",
	"de.xima.craftercms.plugin.crafterwf.auditLogTab.schemaMissing": "Installieren oder aktualisieren Sie zuerst die Workflow-Datenbank im Tab „Admin“.",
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
	"de.xima.craftercms.plugin.crafterwf.board.responsibleRoleTooltip": "Eine Ihrer Rollen ist für diesen Schritt zuständig",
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
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.emptyFeed": "In diesem Feed gibt es derzeit nichts anzuzeigen.",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.refreshFeed": "Feed aktualisieren",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.modifiedAt": "Geändert · {when}",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.recentActivity": "{action, select, CREATE {Erstellt} UPDATE {Aktualisiert} MOVE {Verschoben} other {{actionName}}}",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.recentActivityAt": "{action, select, CREATE {Erstellt} UPDATE {Aktualisiert} MOVE {Verschoben} other {{actionName}}} · {when}",
	"de.xima.craftercms.plugin.crafterwf.contentAttachFeeds.unpublished": "Unveröffentlicht",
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
	"de.xima.craftercms.plugin.crafterwf.generalTab.notInstalled": "Nicht installiert",
	"de.xima.craftercms.plugin.crafterwf.generalTab.upToDate": "Aktuell (Version {version})",
	"de.xima.craftercms.plugin.crafterwf.generalTab.update": "Aktualisieren",
	"de.xima.craftercms.plugin.crafterwf.generalTab.updateRequired": "Update nötig (Version {version}, erwartet {latestVersion})",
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
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.noNotifications": "Keine Benachrichtigungen.",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.openInInspectMode": "Im Inspektionsmodus öffnen",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.saveEmailSettings": "E-Mail-Einstellungen speichern",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.saving": "Wird gespeichert…",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.sendEmail": "E-Mail für Workflow-Benachrichtigungen senden",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.summaryTime": "Uhrzeit der Zusammenfassung",
	"de.xima.craftercms.plugin.crafterwf.notificationsPanel.summaryTimeHelper": "Die tägliche E-Mail-Zusammenfassung ist noch nicht verfügbar. Bis sie implementiert ist, werden Benachrichtigungen sofort per E-Mail versendet.",
	"de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton.title": "Benachrichtigungen",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.auditTrail": "Audit-Log",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.date": "Datum",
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
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.newestFirst": "Neueste zuerst",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.noMatches": "Keine Elemente entsprechen Ihrem Filter",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.oldestFirst": "Älteste zuerst",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.order": "Reihenfolge",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.previewAriaLabel": "Vorschau von {name}",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.previewTooltip": "Vorschau in Studio",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeAriaLabel": "{name} endgültig löschen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeConfirm": "Endgültig löschen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeQuestion": "<strong>{name}</strong> endgültig löschen?",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeTitle": "Endgültig löschen?",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeTooltip": "Endgültig löschen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.purgeWarning": "Dies kann nicht rückgängig gemacht werden. Der Inhalt wird entfernt und der Eintrag im Papierkorb als endgültig gelöscht gekennzeichnet.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreAnyway": "Trotzdem wiederherstellen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreAriaLabel": "{name} wiederherstellen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.restoreTooltip": "Am ursprünglichen Pfad wiederherstellen",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.sortBy": "Sortieren nach",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDialog.subheading": "Hier können Sie Metadaten prüfen, Inhalte in der Vorschau ansehen, wiederherstellen oder endgültig löschen.",
	"de.xima.craftercms.plugin.crafterwf.recycleBinDisplay.pathNotBinned": "{path} wurde nicht in den Papierkorb verschoben: {reason}",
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
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installComplete": "Die Workflow-Datenbank ist aktuell",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installFailed": "Installation oder Aktualisierung fehlgeschlagen",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installIncomplete": "Die Workflow-Datenbank ist danach noch nicht aktuell.",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.installing": "Schema und Tabellen werden erstellt oder aktualisiert…",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.schemaReady": "Schema <strong>{schemaName}</strong> ist bereit (Version {version}).",
	"de.xima.craftercms.plugin.crafterwf.schemaInstallDialog.title": "Workflow-Datenbank installieren oder aktualisieren",
	"de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.noContentSelected": "Noch kein Inhalt ausgewählt.",
	"de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.selectHint": "Wählen Sie Inhalte aus den Suchergebnissen aus. Mit den Kontrollkästchen können Sie mehrere Elemente zum Paket hinzufügen.",
	"de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.selectedCount": "{count, plural, one {# Element} other {# Elemente}} ausgewählt, zum Entfernen abwählen",
	"de.xima.craftercms.plugin.crafterwf.selectedContentSourcePanel.selectedSource": "Ausgewählte Quelle",
	"de.xima.craftercms.plugin.crafterwf.stepActions.none": "Keine",
	"de.xima.craftercms.plugin.crafterwf.stepActions.publishLive": "Auf Live veröffentlichen",
	"de.xima.craftercms.plugin.crafterwf.stepActions.publishStaging": "Auf Staging veröffentlichen",
	"de.xima.craftercms.plugin.crafterwf.stepActions.removePackage": "Paket entfernen",
	"de.xima.craftercms.plugin.crafterwf.studioItemActions.untitled": "Ohne Titel",
	"de.xima.craftercms.plugin.crafterwf.studioItemPreview.loadContentFailed": "// Fehler beim Laden des Inhalts: {message}",
	"de.xima.craftercms.plugin.crafterwf.studioItemPreview.unknownError": "Unbekannter Fehler",
	"de.xima.craftercms.plugin.crafterwf.workflowApi.stepActionReverted": "Das Paket liegt wieder im Schritt „{stepName}“.",
	"de.xima.craftercms.plugin.crafterwf.workflowApi.stepActionRevertedToPreviousStep": "Das Paket liegt wieder im vorherigen Schritt.",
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
	"de.xima.craftercms.plugin.crafterwf.workflowStepFlowNode.responsibleRoles": "Zuständige Rollen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.allContent": "Alle Inhalte",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.apply": "Übernehmen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentHeading": "Inhalt",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentHint": "Wenn Inhaltsbeschränkungen festgelegt sind, muss jedes dem Paket zugeordnete Element mindestens einem der angegebenen Pfadmuster oder Inhaltstypen entsprechen.",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentTypes": "Inhaltstypen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.contentTypesHelp": "Ein Inhaltstyp pro Zeile (z. B. /page/article).",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.dialogTitle": "Schrittregeln: {stepName}",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.matchingContentOnly": "Nur passende Pfade oder Inhaltstypen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.pathPatterns": "Pfadmuster",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.pathPatternsHelp": "Ein Muster pro Zeile. Platzhalter * und ** sind möglich.",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.responsibleRoles": "Zuständige Rollen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.responsibleRolesHeading": "Zuständige Rollen",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.responsibleRolesHint": "Nur Benutzer mit einer dieser Rollen können Pakete aus diesem Schritt über die konfigurierten Übergänge weiterbewegen. Ohne Auswahl kann das jeder.",
	"de.xima.craftercms.plugin.crafterwf.workflowStepRulesDialog.selectRoles": "Rollen auswählen",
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
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteBlocked": "Dieser Workflow enthält noch {packageCount, plural, one {# Paket} other {# Pakete}}. Entfernen oder verschieben Sie die Pakete, bevor Sie den Workflow löschen.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteFailedTitle": "Workflow kann nicht gelöscht werden",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.deleteWorkflow": "Workflow löschen",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.edit": "Bearbeiten",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.editWorkflow": "Workflow bearbeiten",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.empty": "Noch keine Workflows. Klicken Sie auf „Workflow hinzufügen“, um einen anzulegen.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.heading": "Workflows",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.loading": "Workflows werden geladen…",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.name": "Name",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.newWorkflowName": "Neuer Workflow",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.packages": "Pakete",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.refreshWorkflows": "Workflows aktualisieren",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.saved": "Workflow gespeichert.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.schemaMissing": "Installieren oder aktualisieren Sie die Workflow-Datenbank im Tab „Admin“, bevor Sie Workflows verwalten.",
	"de.xima.craftercms.plugin.crafterwf.workflowsTab.steps": "Schritte"
}, h9 = {
	locales: {
		en: { [l9.projectToolsTitle.id]: l9.projectToolsTitle.defaultMessage },
		de: m9
	},
	scripts: void 0,
	stylesheets: ["react-flow.css"],
	id: "de.xima.craftercms.plugin.crafterwf",
	widgets: {
		"de.xima.craftercms.plugin.crafterwf.openBoardButton": Fm,
		"de.xima.craftercms.plugin.crafterwf.board": Mm,
		"de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton": Qm,
		"de.xima.craftercms.plugin.crafterwf.contentCommentsPanel": Gm,
		"de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton": yh,
		"de.xima.craftercms.plugin.crafterwf.notificationsPanel": gh,
		"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton": xh,
		"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton": Qh,
		"de.xima.craftercms.plugin.crafterwf.recycleBinDialog": Wh,
		"de.xima.craftercms.plugin.crafterwf.workflowBypassGuard": sg,
		[Xd]: p9
	}
};
lg();
export { xh as ActiveWorkflowsToolbarButton, Mm as Board, Gm as ContentCommentsPanel, Qm as ContentCommentsToolbarButton, gh as NotificationsPanel, yh as NotificationsToolbarButton, Fm as OpenBoardDialogPanelButton, p9 as ProjectToolsConfiguration, Wh as RecycleBinDialog, Qh as RecycleBinToolbarButton, og as WorkflowBypassGuard, h9 as default, Xd as projectToolsConfigurationWidgetId };
