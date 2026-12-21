const e = craftercms.libs.React, { createContext: t, createElement: n, forwardRef: r, memo: i, useCallback: a, useContext: o, useEffect: s, useId: c, useLayoutEffect: l, useMemo: u, useReducer: d, useRef: f, useState: p } = craftercms.libs.React, m = craftercms.libs.React && Object.prototype.hasOwnProperty.call(craftercms.libs.React, "default") ? craftercms.libs.React.default : craftercms.libs.React, h = craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CheckRounded"), g = craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/PersonRounded"), _ = craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RefreshRounded"), v = craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SettingsRounded"), { Accordion: y, AccordionDetails: b, AccordionSummary: x, Alert: S, AppBar: C, Autocomplete: w, Avatar: T, Badge: E, Box: D, Button: O, Card: k, CardActions: A, CardContent: j, CardHeader: M, Checkbox: N, Chip: P, CircularProgress: F, Dialog: ee, DialogActions: I, DialogContent: te, DialogContentText: L, DialogTitle: R, Divider: z, FormControl: ne, FormControlLabel: re, FormLabel: ie, IconButton: B, InputAdornment: ae, InputLabel: oe, List: se, ListItemButton: ce, ListItemText: le, Menu: ue, MenuItem: de, Paper: fe, Popover: pe, Popper: me, Radio: he, RadioGroup: ge, Select: _e, Stack: V, Switch: ve, Tab: ye, Table: be, TableBody: xe, TableCell: H, TableContainer: Se, TableHead: Ce, TablePagination: we, TableRow: Te, TableSortLabel: Ee, Tabs: De, TextField: Oe, Toolbar: ke, Tooltip: Ae, Typography: U, cardClasses: je, useTheme: Me } = craftercms.libs.MaterialUI, { Provider: Ne, connect: Pe, useDispatch: Fe, useSelector: Ie } = craftercms.libs.ReactRedux, Le = craftercms.libs.ReactDOM && Object.prototype.hasOwnProperty.call(craftercms.libs.ReactDOM, "default") ? craftercms.libs.ReactDOM.default : craftercms.libs.ReactDOM, { defineMessages: W, useIntl: G } = craftercms.libs.ReactIntl, { ApiResponseErrorState: Re, CrafterCMSNextBridge: ze } = craftercms.components, Be = craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/AttachmentRounded"), { createAction: Ve } = craftercms.libs.ReduxToolkit, { of: He, throwError: Ue } = craftercms.libs.rxjs, { catchError: We, map: Ge } = craftercms.libs.rxjs, { get: Ke, postJSON: qe } = craftercms.utils.ajax, { fetchContentXML: Je, fetchItemsByPath: Ye, fetchSandboxItem: Xe } = craftercms.services.content, { getCurrentIntl: Ze } = craftercms.utils.i18n, { createFileBuilder: Qe } = craftercms.services.plugin, $e = craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined").default : craftercms.utils.constants.components.get("@mui/icons-material/AccountTreeOutlined"), et = craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/DeleteOutlineRounded"), tt = craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/HistoryRounded"), nt = craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/VisibilityRounded"), rt = craftercms.components.ItemTypeIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemTypeIcon, "default") ? craftercms.components.ItemTypeIcon.default : craftercms.components.ItemTypeIcon, it = craftercms.components.ItemStateIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemStateIcon, "default") ? craftercms.components.ItemStateIcon.default : craftercms.components.ItemStateIcon, at = craftercms.components.ItemPublishingTargetIcon && Object.prototype.hasOwnProperty.call(craftercms.components.ItemPublishingTargetIcon, "default") ? craftercms.components.ItemPublishingTargetIcon.default : craftercms.components.ItemPublishingTargetIcon, { getPreviewURLFromPath: ot, getRootPath: st } = craftercms.utils.path, { Fragment: ct, jsx: K, jsxs: q } = craftercms.libs.reactJsxRuntime, { fetchMyActivity: lt, fetchUnpublished: ut } = craftercms.services.dashboard, dt = craftercms.components.EnhancedDialog && Object.prototype.hasOwnProperty.call(craftercms.components.EnhancedDialog, "default") ? craftercms.components.EnhancedDialog.default : craftercms.components.EnhancedDialog, ft = craftercms.components.DialogBody && Object.prototype.hasOwnProperty.call(craftercms.components.DialogBody, "default") ? craftercms.components.DialogBody.default : craftercms.components.DialogBody, pt = craftercms.components.ConfirmDialog && Object.prototype.hasOwnProperty.call(craftercms.components.ConfirmDialog, "default") ? craftercms.components.ConfirmDialog.default : craftercms.components.ConfirmDialog, mt = craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ClearRounded"), ht = craftercms.libs.MaterialUI.List && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.List, "default") ? craftercms.libs.MaterialUI.List.default : craftercms.libs.MaterialUI.List, gt = craftercms.libs.MaterialUI.ListItem && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItem, "default") ? craftercms.libs.MaterialUI.ListItem.default : craftercms.libs.MaterialUI.ListItem, _t = craftercms.libs.MaterialUI.ListItemText && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemText, "default") ? craftercms.libs.MaterialUI.ListItemText.default : craftercms.libs.MaterialUI.ListItemText, { fetchAll: vt, fetchRolesInSite: yt, me: bt } = craftercms.services.users, { getInitials: xt, toColor: St } = craftercms.utils.string, Ct = craftercms.utils.constants.components.get("@mui/icons-material/SendRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SendRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SendRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SendRounded"), wt = craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CloseRounded"), Tt = craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ChevronRightRounded"), Et = craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ExpandMoreRounded"), Dt = craftercms.libs.MaterialUI.Collapse && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Collapse, "default") ? craftercms.libs.MaterialUI.Collapse.default : craftercms.libs.MaterialUI.Collapse, Ot = craftercms.libs.MaterialUI.ListItemButton && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemButton, "default") ? craftercms.libs.MaterialUI.ListItemButton.default : craftercms.libs.MaterialUI.ListItemButton, kt = craftercms.components.ToolsPanelListItemButton && Object.prototype.hasOwnProperty.call(craftercms.components.ToolsPanelListItemButton, "default") ? craftercms.components.ToolsPanelListItemButton.default : craftercms.components.ToolsPanelListItemButton, At = craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CommentRounded"), jt = craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/NotificationsNoneRounded"), Mt = craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/DeleteForeverRounded"), Nt = craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/PreviewRounded"), Pt = craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RestoreFromTrashRounded"), Ft = craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/SearchRounded"), It = craftercms.components.Search && Object.prototype.hasOwnProperty.call(craftercms.components.Search, "default") ? craftercms.components.Search.default : craftercms.components.Search, Lt = craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/BlockRounded"), Rt = craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/CheckCircleRounded"), zt = craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ErrorOutlineRounded"), Bt = craftercms.utils.constants.components.get("@mui/icons-material/AddRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/AddRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/AddRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/AddRounded"), Vt = craftercms.utils.constants.components.get("@mui/icons-material/EditRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/EditRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/EditRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/EditRounded"), Ht = craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/RuleRounded"), Ut = craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded") && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded"), "default") ? craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded").default : craftercms.utils.constants.components.get("@mui/icons-material/ArrowDropDownRounded"), { fetchContentTypes: Wt } = craftercms.services.contentTypes, Gt = craftercms.components.DialogFooter && Object.prototype.hasOwnProperty.call(craftercms.components.DialogFooter, "default") ? craftercms.components.DialogFooter.default : craftercms.components.DialogFooter, Kt = craftercms.components.PrimaryButton && Object.prototype.hasOwnProperty.call(craftercms.components.PrimaryButton, "default") ? craftercms.components.PrimaryButton.default : craftercms.components.PrimaryButton, qt = craftercms.components.SecondaryButton && Object.prototype.hasOwnProperty.call(craftercms.components.SecondaryButton, "default") ? craftercms.components.SecondaryButton.default : craftercms.components.SecondaryButton;
// \0rolldown/runtime.js
var Jt = Object.create, Yt = Object.defineProperty, Xt = Object.getOwnPropertyDescriptor, Zt = Object.getOwnPropertyNames, Qt = Object.getPrototypeOf, $t = Object.prototype.hasOwnProperty, en = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), tn = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of Zt(t)) !$t.call(e, i) && i !== n && (r = Xt(t, i), Yt(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, nn = (e, t, n) => (n = e == null ? {} : Jt(Qt(e)), tn(t || !e || !e.__esModule || !$t.call(e, "default") ? Yt(n, "default", {
	value: e,
	enumerable: !0
}) : n, e));
// node_modules/@babel/runtime/helpers/esm/setPrototypeOf.js
function rn(e, t) {
	return rn = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
		return e.__proto__ = t, e;
	}, rn(e, t);
}
// node_modules/@babel/runtime/helpers/esm/inheritsLoose.js
function an(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, rn(e, t);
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
function on(e) {
	"@babel/helpers - typeof";
	return on = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, on(e);
}
// node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function sn(e, t) {
	if (on(e) != "object" && typeof e != "function" || !e) return e;
	for (var n, r, i = sn.call, a = typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) != null, o = a ? 1 : 2; o--;) if ((a || typeof (n = t === "string" == !o ? e.valueOf : e.toString) == "function") && (on(r = a ? i.call(n, e, t || "default") : i.call(n, e)) != "object" && typeof r != "function" || !r)) return r;
	throw TypeError(a ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
// node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
function cn(e) {
	var t = sn(e, "string");
	return on(t) == "symbol" ? t : t + "";
}
// node_modules/@babel/runtime/helpers/esm/defineProperty.js
function ln(e, t, n) {
	return (t = cn(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/@babel/runtime/helpers/esm/objectSpread2.js
function un(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function dn(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? un(Object(n), !0).forEach(function(t) {
			ln(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : un(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
// node_modules/redux/es/redux.js
function fn(e) {
	return "Minified Redux error #" + e + "; visit https://redux.js.org/Errors?code=" + e + " for the full message or use the non-minified dev environment for full errors. ";
}
var pn = (function() {
	return typeof Symbol == "function" && Symbol.observable || "@@observable";
})(), mn = function() {
	return Math.random().toString(36).substring(7).split("").join(".");
}, hn = {
	INIT: "@@redux/INIT" + mn(),
	REPLACE: "@@redux/REPLACE" + mn(),
	PROBE_UNKNOWN_ACTION: function() {
		return "@@redux/PROBE_UNKNOWN_ACTION" + mn();
	}
};
function gn(e) {
	if (typeof e != "object" || !e) return !1;
	for (var t = e; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function _n(e, t, n) {
	var r;
	if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function") throw Error(fn(0));
	if (typeof t == "function" && n === void 0 && (n = t, t = void 0), n !== void 0) {
		if (typeof n != "function") throw Error(fn(1));
		return n(_n)(e, t);
	}
	if (typeof e != "function") throw Error(fn(2));
	var i = e, a = t, o = [], s = o, c = !1;
	function l() {
		s === o && (s = o.slice());
	}
	function u() {
		if (c) throw Error(fn(3));
		return a;
	}
	function d(e) {
		if (typeof e != "function") throw Error(fn(4));
		if (c) throw Error(fn(5));
		var t = !0;
		return l(), s.push(e), function() {
			if (t) {
				if (c) throw Error(fn(6));
				t = !1, l();
				var n = s.indexOf(e);
				s.splice(n, 1), o = null;
			}
		};
	}
	function f(e) {
		if (!gn(e)) throw Error(fn(7));
		if (e.type === void 0) throw Error(fn(8));
		if (c) throw Error(fn(9));
		try {
			c = !0, a = i(a, e);
		} finally {
			c = !1;
		}
		for (var t = o = s, n = 0; n < t.length; n++) (0, t[n])();
		return e;
	}
	function p(e) {
		if (typeof e != "function") throw Error(fn(10));
		i = e, f({ type: hn.REPLACE });
	}
	function m() {
		var e, t = d;
		return e = { subscribe: function(e) {
			if (typeof e != "object" || !e) throw Error(fn(11));
			function n() {
				e.next && e.next(u());
			}
			return n(), { unsubscribe: t(n) };
		} }, e[pn] = function() {
			return this;
		}, e;
	}
	return f({ type: hn.INIT }), r = {
		dispatch: f,
		subscribe: d,
		getState: u,
		replaceReducer: p
	}, r[pn] = m, r;
}
function vn(e, t) {
	return function() {
		return t(e.apply(this, arguments));
	};
}
function yn(e, t) {
	if (typeof e == "function") return vn(e, t);
	if (typeof e != "object" || !e) throw Error(fn(16));
	var n = {};
	for (var r in e) {
		var i = e[r];
		typeof i == "function" && (n[r] = vn(i, t));
	}
	return n;
}
function bn() {
	var e = [...arguments];
	return e.length === 0 ? function(e) {
		return e;
	} : e.length === 1 ? e[0] : e.reduce(function(e, t) {
		return function() {
			return e(t.apply(void 0, arguments));
		};
	});
}
function xn() {
	var e = [...arguments];
	return function(t) {
		return function() {
			var n = t.apply(void 0, arguments), r = function() {
				throw Error(fn(15));
			}, i = {
				getState: n.getState,
				dispatch: function() {
					return r.apply(void 0, arguments);
				}
			}, a = e.map(function(e) {
				return e(i);
			});
			return r = bn.apply(void 0, a)(n.dispatch), dn(dn({}, n), {}, { dispatch: r });
		};
	};
}
// ../node_modules/use-memo-one/dist/use-memo-one.esm.js
function Sn(e, t) {
	if (e.length !== t.length) return !1;
	for (var n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function Cn(e, t) {
	var n = p(function() {
		return {
			inputs: t,
			result: e()
		};
	})[0], r = f(!0), i = f(n), a = r.current || t && i.current.inputs && Sn(t, i.current.inputs) ? i.current : {
		inputs: t,
		result: e()
	};
	return s(function() {
		r.current = !1, i.current = a;
	}, [a]), a.result;
}
function wn(e, t) {
	return Cn(function() {
		return e;
	}, t);
}
var Tn = Cn, Y = wn, En = "Invariant failed";
function Dn(e, t) {
	if (!e) throw Error(En);
}
// ../node_modules/css-box-model/dist/css-box-model.esm.js
var On = function(e) {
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
}, kn = function(e, t) {
	return {
		top: e.top - t.top,
		left: e.left - t.left,
		bottom: e.bottom + t.bottom,
		right: e.right + t.right
	};
}, An = function(e, t) {
	return {
		top: e.top + t.top,
		left: e.left + t.left,
		bottom: e.bottom - t.bottom,
		right: e.right - t.right
	};
}, jn = function(e, t) {
	return {
		top: e.top + t.y,
		left: e.left + t.x,
		bottom: e.bottom + t.y,
		right: e.right + t.x
	};
}, Mn = {
	top: 0,
	right: 0,
	bottom: 0,
	left: 0
}, Nn = function(e) {
	var t = e.borderBox, n = e.margin, r = n === void 0 ? Mn : n, i = e.border, a = i === void 0 ? Mn : i, o = e.padding, s = o === void 0 ? Mn : o, c = On(kn(t, r)), l = On(An(t, a)), u = On(An(l, s));
	return {
		marginBox: c,
		borderBox: On(t),
		paddingBox: l,
		contentBox: u,
		margin: r,
		border: a,
		padding: s
	};
}, Pn = function(e) {
	var t = e.slice(0, -2);
	if (e.slice(-2) !== "px") return 0;
	var n = Number(t);
	return isNaN(n) && Dn(!1), n;
}, Fn = function() {
	return {
		x: window.pageXOffset,
		y: window.pageYOffset
	};
}, In = function(e, t) {
	var n = e.borderBox, r = e.border, i = e.margin, a = e.padding;
	return Nn({
		borderBox: jn(n, t),
		border: r,
		margin: i,
		padding: a
	});
}, Ln = function(e, t) {
	return t === void 0 && (t = Fn()), In(e, t);
}, Rn = function(e, t) {
	return Nn({
		borderBox: e,
		margin: {
			top: Pn(t.marginTop),
			right: Pn(t.marginRight),
			bottom: Pn(t.marginBottom),
			left: Pn(t.marginLeft)
		},
		padding: {
			top: Pn(t.paddingTop),
			right: Pn(t.paddingRight),
			bottom: Pn(t.paddingBottom),
			left: Pn(t.paddingLeft)
		},
		border: {
			top: Pn(t.borderTopWidth),
			right: Pn(t.borderRightWidth),
			bottom: Pn(t.borderBottomWidth),
			left: Pn(t.borderLeftWidth)
		}
	});
}, zn = function(e) {
	return Rn(e.getBoundingClientRect(), window.getComputedStyle(e));
}, Bn = Number.isNaN || function(e) {
	return typeof e == "number" && e !== e;
};
function Vn(e, t) {
	return !!(e === t || Bn(e) && Bn(t));
}
function Hn(e, t) {
	if (e.length !== t.length) return !1;
	for (var n = 0; n < e.length; n++) if (!Vn(e[n], t[n])) return !1;
	return !0;
}
function Un(e, t) {
	t === void 0 && (t = Hn);
	var n, r = [], i, a = !1;
	function o() {
		var o = [...arguments];
		return a && n === this && t(o, r) || (i = e.apply(this, o), a = !0, n = this, r = o), i;
	}
	return o;
}
// ../node_modules/raf-schd/dist/raf-schd.esm.js
var Wn = function(e) {
	var t = [], n = null, r = function() {
		t = [...arguments], n ||= requestAnimationFrame(function() {
			n = null, e.apply(void 0, t);
		});
	};
	return r.cancel = function() {
		n &&= (cancelAnimationFrame(n), null);
	}, r;
}, Gn = !0, Kn = /[ \t]{2,}/g, qn = /^[ \t]*/gm, Jn = function(e) {
	return e.replace(Kn, " ").replace(qn, "").trim();
}, Yn = function(e) {
	return Jn("\n  %creact-beautiful-dnd\n\n  %c" + Jn(e) + "\n\n  %c👷‍ This is a development only message. It will be removed in production builds.\n");
}, Xn = function(e) {
	return [
		Yn(e),
		"color: #00C584; font-size: 1.2em; font-weight: bold;",
		"line-height: 1.5",
		"color: #723874;"
	];
}, Zn = "__react-beautiful-dnd-disable-dev-warnings";
function Qn(e, t) {
	var n;
	Gn || typeof window < "u" && window[Zn] || (n = console)[e].apply(n, Xn(t));
}
Qn.bind(null, "warn"), Qn.bind(null, "error");
function $n() {}
function er(e, t) {
	return J({}, e, {}, t);
}
function tr(e, t, n) {
	var r = t.map(function(t) {
		var r = er(n, t.options);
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
var nr = !0, rr = "Invariant failed";
function ir(e) {
	this.message = e;
}
ir.prototype.toString = function() {
	return this.message;
};
function X(e, t) {
	if (!e) throw nr ? new ir(rr) : new ir(rr + ": " + (t || ""));
}
var ar = function(e) {
	an(t, e);
	function t() {
		var t, n = [...arguments];
		return t = e.call.apply(e, [this].concat(n)) || this, t.callbacks = null, t.unbind = $n, t.onWindowError = function(e) {
			var n = t.getCallbacks();
			n.isDragging() && n.tryAbort(), e.error instanceof ir && e.preventDefault();
		}, t.getCallbacks = function() {
			if (!t.callbacks) throw Error("Unable to find AppCallbacks in <ErrorBoundary/>");
			return t.callbacks;
		}, t.setCallbacks = function(e) {
			t.callbacks = e;
		}, t;
	}
	var n = t.prototype;
	return n.componentDidMount = function() {
		this.unbind = tr(window, [{
			eventName: "error",
			fn: this.onWindowError
		}]);
	}, n.componentDidCatch = function(e) {
		if (e instanceof ir) this.setState({});
		else throw e;
	}, n.componentWillUnmount = function() {
		this.unbind();
	}, n.render = function() {
		return this.props.children(this.setCallbacks);
	}, t;
}(m.Component), or = "\n  Press space bar to start a drag.\n  When dragging you can use the arrow keys to move the item around and escape to cancel.\n  Some screen readers may require you to be in focus mode or to use your pass through key\n", sr = function(e) {
	return e + 1;
}, cr = function(e) {
	return "\n  You have lifted an item in position " + sr(e.source.index) + "\n";
}, lr = function(e, t) {
	var n = e.droppableId === t.droppableId, r = sr(e.index), i = sr(t.index);
	return n ? "\n      You have moved the item from position " + r + "\n      to position " + i + "\n    " : "\n    You have moved the item from position " + r + "\n    in list " + e.droppableId + "\n    to list " + t.droppableId + "\n    in position " + i + "\n  ";
}, ur = function(e, t, n) {
	return t.droppableId === n.droppableId ? "\n      The item " + e + "\n      has been combined with " + n.draggableId : "\n      The item " + e + "\n      in list " + t.droppableId + "\n      has been combined with " + n.draggableId + "\n      in list " + n.droppableId + "\n    ";
}, dr = function(e) {
	var t = e.destination;
	if (t) return lr(e.source, t);
	var n = e.combine;
	return n ? ur(e.draggableId, e.source, n) : "You are over an area that cannot be dropped on";
}, fr = function(e) {
	return "\n  The item has returned to its starting position\n  of " + sr(e.index) + "\n";
}, pr = {
	dragHandleUsageInstructions: or,
	onDragStart: cr,
	onDragUpdate: dr,
	onDragEnd: function(e) {
		if (e.reason === "CANCEL") return "\n      Movement cancelled.\n      " + fr(e.source) + "\n    ";
		var t = e.destination, n = e.combine;
		return t ? "\n      You have dropped the item.\n      " + lr(e.source, t) + "\n    " : n ? "\n      You have dropped the item.\n      " + ur(e.draggableId, e.source, n) + "\n    " : "\n    The item has been dropped while not over a drop area.\n    " + fr(e.source) + "\n  ";
	}
}, mr = {
	x: 0,
	y: 0
}, hr = function(e, t) {
	return {
		x: e.x + t.x,
		y: e.y + t.y
	};
}, gr = function(e, t) {
	return {
		x: e.x - t.x,
		y: e.y - t.y
	};
}, _r = function(e, t) {
	return e.x === t.x && e.y === t.y;
}, vr = function(e) {
	return {
		x: e.x === 0 ? 0 : -e.x,
		y: e.y === 0 ? 0 : -e.y
	};
}, yr = function(e, t, n) {
	var r;
	return n === void 0 && (n = 0), r = {}, r[e] = t, r[e === "x" ? "y" : "x"] = n, r;
}, br = function(e, t) {
	return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}, xr = function(e, t) {
	return Math.min.apply(Math, t.map(function(t) {
		return br(e, t);
	}));
}, Sr = function(e) {
	return function(t) {
		return {
			x: e(t.x),
			y: e(t.y)
		};
	};
}, Cr = (function(e, t) {
	var n = On({
		top: Math.max(t.top, e.top),
		right: Math.min(t.right, e.right),
		bottom: Math.min(t.bottom, e.bottom),
		left: Math.max(t.left, e.left)
	});
	return n.width <= 0 || n.height <= 0 ? null : n;
}), wr = function(e, t) {
	return {
		top: e.top + t.y,
		left: e.left + t.x,
		bottom: e.bottom + t.y,
		right: e.right + t.x
	};
}, Tr = function(e) {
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
}, Er = {
	top: 0,
	right: 0,
	bottom: 0,
	left: 0
}, Dr = function(e, t) {
	return t ? wr(e, t.scroll.diff.displacement) : e;
}, Or = function(e, t, n) {
	if (n && n.increasedBy) {
		var r;
		return J({}, e, (r = {}, r[t.end] = e[t.end] + n.increasedBy[t.line], r));
	}
	return e;
}, kr = function(e, t) {
	return t && t.shouldClipSubject ? Cr(t.pageMarginBox, e) : On(e);
}, Ar = (function(e) {
	var t = e.page, n = e.withPlaceholder, r = e.axis, i = e.frame;
	return {
		page: t,
		withPlaceholder: n,
		active: kr(Or(Dr(t.marginBox, i), r, n), i)
	};
}), jr = (function(e, t) {
	!e.frame && X(!1);
	var n = e.frame, r = gr(t, n.scroll.initial), i = vr(r), a = J({}, n, { scroll: {
		initial: n.scroll.initial,
		current: t,
		diff: {
			value: r,
			displacement: i
		},
		max: n.scroll.max
	} }), o = Ar({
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
function Mr(e) {
	return Object.values ? Object.values(e) : Object.keys(e).map(function(t) {
		return e[t];
	});
}
function Nr(e, t) {
	if (e.findIndex) return e.findIndex(t);
	for (var n = 0; n < e.length; n++) if (t(e[n])) return n;
	return -1;
}
function Pr(e, t) {
	if (e.find) return e.find(t);
	var n = Nr(e, t);
	if (n !== -1) return e[n];
}
function Fr(e) {
	return Array.prototype.slice.call(e);
}
var Ir = Un(function(e) {
	return e.reduce(function(e, t) {
		return e[t.descriptor.id] = t, e;
	}, {});
}), Lr = Un(function(e) {
	return e.reduce(function(e, t) {
		return e[t.descriptor.id] = t, e;
	}, {});
}), Rr = Un(function(e) {
	return Mr(e);
}), zr = Un(function(e) {
	return Mr(e);
}), Br = Un(function(e, t) {
	return zr(t).filter(function(t) {
		return e === t.descriptor.droppableId;
	}).sort(function(e, t) {
		return e.descriptor.index - t.descriptor.index;
	});
});
function Vr(e) {
	return e.at && e.at.type === "REORDER" ? e.at.destination : null;
}
function Hr(e) {
	return e.at && e.at.type === "COMBINE" ? e.at.combine : null;
}
var Ur = Un(function(e, t) {
	return t.filter(function(t) {
		return t.descriptor.id !== e.descriptor.id;
	});
}), Wr = (function(e) {
	var t = e.isMovingForward, n = e.draggable, r = e.destination, i = e.insideDestination, a = e.previousImpact;
	if (!r.isCombineEnabled || !Vr(a)) return null;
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
	var l = Ur(n, i);
	if (!c) return l.length ? o(l[l.length - 1].descriptor.id) : null;
	var u = Nr(l, function(e) {
		return e.descriptor.id === c;
	});
	u === -1 && X(!1);
	var d = u - 1;
	return d < 0 ? null : o(l[d].descriptor.id);
}), Gr = (function(e, t) {
	return e.descriptor.droppableId === t.descriptor.id;
}), Kr = {
	point: mr,
	value: 0
}, qr = {
	invisible: {},
	visible: {},
	all: []
}, Jr = {
	displaced: qr,
	displacedBy: Kr,
	at: null
}, Yr = (function(e, t) {
	return function(n) {
		return e <= n && n <= t;
	};
}), Xr = (function(e) {
	var t = Yr(e.top, e.bottom), n = Yr(e.left, e.right);
	return function(r) {
		if (t(r.top) && t(r.bottom) && n(r.left) && n(r.right)) return !0;
		var i = t(r.top) || t(r.bottom), a = n(r.left) || n(r.right);
		if (i && a) return !0;
		var o = r.top < e.top && r.bottom > e.bottom, s = r.left < e.left && r.right > e.right;
		return o && s ? !0 : o && a || s && i;
	};
}), Zr = (function(e) {
	var t = Yr(e.top, e.bottom), n = Yr(e.left, e.right);
	return function(e) {
		return t(e.top) && t(e.bottom) && n(e.left) && n(e.right);
	};
}), Qr = {
	direction: "vertical",
	line: "y",
	crossAxisLine: "x",
	start: "top",
	end: "bottom",
	size: "height",
	crossAxisStart: "left",
	crossAxisEnd: "right",
	crossAxisSize: "width"
}, $r = {
	direction: "horizontal",
	line: "x",
	crossAxisLine: "y",
	start: "left",
	end: "right",
	size: "width",
	crossAxisStart: "top",
	crossAxisEnd: "bottom",
	crossAxisSize: "height"
}, ei = (function(e) {
	return function(t) {
		var n = Yr(t.top, t.bottom), r = Yr(t.left, t.right);
		return function(t) {
			return e === Qr ? n(t.top) && n(t.bottom) : r(t.left) && r(t.right);
		};
	};
}), ti = function(e, t) {
	return wr(e, t.frame ? t.frame.scroll.diff.displacement : mr);
}, ni = function(e, t, n) {
	return t.subject.active ? n(t.subject.active)(e) : !1;
}, ri = function(e, t, n) {
	return n(t)(e);
}, ii = function(e) {
	var t = e.target, n = e.destination, r = e.viewport, i = e.withDroppableDisplacement, a = e.isVisibleThroughFrameFn, o = i ? ti(t, n) : t;
	return ni(o, n, a) && ri(o, r, a);
}, ai = function(e) {
	return ii(J({}, e, { isVisibleThroughFrameFn: Xr }));
}, oi = function(e) {
	return ii(J({}, e, { isVisibleThroughFrameFn: Zr }));
}, si = function(e) {
	return ii(J({}, e, { isVisibleThroughFrameFn: ei(e.destination.axis) }));
}, ci = function(e, t, n) {
	if (typeof n == "boolean") return n;
	if (!t) return !0;
	var r = t.invisible, i = t.visible;
	if (r[e]) return !1;
	var a = i[e];
	return !a || a.shouldAnimate;
};
function li(e, t) {
	return On(kn(e.page.marginBox, {
		top: t.point.y,
		right: 0,
		bottom: 0,
		left: t.point.x
	}));
}
function ui(e) {
	var t = e.afterDragging, n = e.destination, r = e.displacedBy, i = e.viewport, a = e.forceShouldAnimate, o = e.last;
	return t.reduce(function(e, t) {
		var s = li(t, r), c = t.descriptor.id;
		if (e.all.push(c), !ai({
			target: s,
			destination: n,
			viewport: i,
			withDroppableDisplacement: !0
		})) return e.invisible[t.descriptor.id] = !0, e;
		var l = {
			draggableId: c,
			shouldAnimate: ci(c, o, a)
		};
		return e.visible[c] = l, e;
	}, {
		all: [],
		visible: {},
		invisible: {}
	});
}
function di(e, t) {
	if (!e.length) return 0;
	var n = e[e.length - 1].descriptor.index;
	return t.inHomeList ? n : n + 1;
}
function fi(e) {
	var t = e.insideDestination, n = e.inHomeList, r = e.displacedBy, i = e.destination, a = di(t, { inHomeList: n });
	return {
		displaced: qr,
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
function pi(e) {
	var t = e.draggable, n = e.insideDestination, r = e.destination, i = e.viewport, a = e.displacedBy, o = e.last, s = e.index, c = e.forceShouldAnimate, l = Gr(t, r);
	if (s == null) return fi({
		insideDestination: n,
		inHomeList: l,
		displacedBy: a,
		destination: r
	});
	var u = Pr(n, function(e) {
		return e.descriptor.index === s;
	});
	if (!u) return fi({
		insideDestination: n,
		inHomeList: l,
		displacedBy: a,
		destination: r
	});
	var d = Ur(t, n), f = n.indexOf(u);
	return {
		displaced: ui({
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
function mi(e, t) {
	return !!t.effected[e];
}
var hi = (function(e) {
	var t = e.isMovingForward, n = e.destination, r = e.draggables, i = e.combine, a = e.afterCritical;
	if (!n.isCombineEnabled) return null;
	var o = i.draggableId, s = r[o].descriptor.index;
	return mi(o, a) ? t ? s : s - 1 : t ? s + 1 : s;
}), gi = (function(e) {
	var t = e.isMovingForward, n = e.isInHomeList, r = e.insideDestination, i = e.location;
	if (!r.length) return null;
	var a = i.index, o = t ? a + 1 : a - 1, s = r[0].descriptor.index, c = r[r.length - 1].descriptor.index, l = n ? c : c + 1;
	return o < s || o > l ? null : o;
}), _i = (function(e) {
	var t = e.isMovingForward, n = e.isInHomeList, r = e.draggable, i = e.draggables, a = e.destination, o = e.insideDestination, s = e.previousImpact, c = e.viewport, l = e.afterCritical, u = s.at;
	if (!u && X(!1), u.type === "REORDER") {
		var d = gi({
			isMovingForward: t,
			isInHomeList: n,
			location: u.destination,
			insideDestination: o
		});
		return d == null ? null : pi({
			draggable: r,
			insideDestination: o,
			destination: a,
			viewport: c,
			last: s.displaced,
			displacedBy: s.displacedBy,
			index: d
		});
	}
	var f = hi({
		isMovingForward: t,
		destination: a,
		displaced: s.displaced,
		draggables: i,
		combine: u.combine,
		afterCritical: l
	});
	return f == null ? null : pi({
		draggable: r,
		insideDestination: o,
		destination: a,
		viewport: c,
		last: s.displaced,
		displacedBy: s.displacedBy,
		index: f
	});
}), vi = (function(e) {
	var t = e.displaced, n = e.afterCritical, r = e.combineWith, i = e.displacedBy, a = !!(t.visible[r] || t.invisible[r]);
	return mi(r, n) ? a ? mr : vr(i.point) : a ? i.point : mr;
}), yi = (function(e) {
	var t = e.afterCritical, n = e.impact, r = e.draggables, i = Hr(n);
	!i && X(!1);
	var a = i.draggableId;
	return hr(r[a].page.borderBox.center, vi({
		displaced: n.displaced,
		afterCritical: t,
		combineWith: a,
		displacedBy: n.displacedBy
	}));
}), bi = function(e, t) {
	return t.margin[e.start] + t.borderBox[e.size] / 2;
}, xi = function(e, t) {
	return t.margin[e.end] + t.borderBox[e.size] / 2;
}, Si = function(e, t, n) {
	return t[e.crossAxisStart] + n.margin[e.crossAxisStart] + n.borderBox[e.crossAxisSize] / 2;
}, Ci = function(e) {
	var t = e.axis, n = e.moveRelativeTo, r = e.isMoving;
	return yr(t.line, n.marginBox[t.end] + bi(t, r), Si(t, n.marginBox, r));
}, wi = function(e) {
	var t = e.axis, n = e.moveRelativeTo, r = e.isMoving;
	return yr(t.line, n.marginBox[t.start] - xi(t, r), Si(t, n.marginBox, r));
}, Ti = function(e) {
	var t = e.axis, n = e.moveInto, r = e.isMoving;
	return yr(t.line, n.contentBox[t.start] + bi(t, r), Si(t, n.contentBox, r));
}, Ei = (function(e) {
	var t = e.impact, n = e.draggable, r = e.draggables, i = e.droppable, a = e.afterCritical, o = Br(i.descriptor.id, r), s = n.page, c = i.axis;
	if (!o.length) return Ti({
		axis: c,
		moveInto: i.page,
		isMoving: s
	});
	var l = t.displaced, u = t.displacedBy, d = l.all[0];
	if (d) {
		var f = r[d];
		return mi(d, a) ? wi({
			axis: c,
			moveRelativeTo: f.page,
			isMoving: s
		}) : wi({
			axis: c,
			moveRelativeTo: In(f.page, u.point),
			isMoving: s
		});
	}
	var p = o[o.length - 1];
	return p.descriptor.id === n.descriptor.id ? s.borderBox.center : mi(p.descriptor.id, a) ? Ci({
		axis: c,
		moveRelativeTo: In(p.page, vr(a.displacedBy.point)),
		isMoving: s
	}) : Ci({
		axis: c,
		moveRelativeTo: p.page,
		isMoving: s
	});
}), Di = (function(e, t) {
	var n = e.frame;
	return n ? hr(t, n.scroll.diff.displacement) : t;
}), Oi = function(e) {
	var t = e.impact, n = e.draggable, r = e.droppable, i = e.draggables, a = e.afterCritical, o = n.page.borderBox.center, s = t.at;
	return !r || !s ? o : s.type === "REORDER" ? Ei({
		impact: t,
		draggable: n,
		draggables: i,
		droppable: r,
		afterCritical: a
	}) : yi({
		impact: t,
		draggables: i,
		afterCritical: a
	});
}, ki = (function(e) {
	var t = Oi(e), n = e.droppable;
	return n ? Di(n, t) : t;
}), Ai = (function(e, t) {
	var n = gr(t, e.scroll.initial), r = vr(n);
	return {
		frame: On({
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
function ji(e, t) {
	return e.map(function(e) {
		return t[e];
	});
}
function Mi(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n].visible[e];
		if (r) return r;
	}
	return null;
}
var Ni = (function(e) {
	var t = e.impact, n = e.viewport, r = e.destination, i = e.draggables, a = e.maxScrollChange, o = Ai(n, hr(n.scroll.current, a)), s = r.frame ? jr(r, hr(r.frame.scroll.current, a)) : r, c = t.displaced, l = ui({
		afterDragging: ji(c.all, i),
		destination: r,
		displacedBy: t.displacedBy,
		viewport: o.frame,
		last: c,
		forceShouldAnimate: !1
	}), u = ui({
		afterDragging: ji(c.all, i),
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
		var t = Mi(e, p);
		t ? f[e] = t : d[e] = !0;
	}), J({}, t, { displaced: {
		all: c.all,
		invisible: d,
		visible: f
	} });
}), Pi = (function(e, t) {
	return hr(e.scroll.diff.displacement, t);
}), Fi = (function(e) {
	var t = e.pageBorderBoxCenter, n = e.draggable, r = gr(Pi(e.viewport, t), n.page.borderBox.center);
	return hr(n.client.borderBox.center, r);
}), Ii = (function(e) {
	var t = e.draggable, n = e.destination, r = e.newPageBorderBoxCenter, i = e.viewport, a = e.withDroppableDisplacement, o = e.onlyOnMainAxis, s = o !== void 0 && o, c = gr(r, t.page.borderBox.center), l = {
		target: wr(t.page.borderBox, c),
		destination: n,
		withDroppableDisplacement: a,
		viewport: i
	};
	return s ? si(l) : oi(l);
}), Li = (function(e) {
	var t = e.isMovingForward, n = e.draggable, r = e.destination, i = e.draggables, a = e.previousImpact, o = e.viewport, s = e.previousPageBorderBoxCenter, c = e.previousClientSelection, l = e.afterCritical;
	if (!r.isEnabled) return null;
	var u = Br(r.descriptor.id, i), d = Gr(n, r), f = Wr({
		isMovingForward: t,
		draggable: n,
		destination: r,
		insideDestination: u,
		previousImpact: a
	}) || _i({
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
	var p = ki({
		impact: f,
		draggable: n,
		droppable: r,
		draggables: i,
		afterCritical: l
	});
	if (Ii({
		draggable: n,
		destination: r,
		newPageBorderBoxCenter: p,
		viewport: o.frame,
		withDroppableDisplacement: !1,
		onlyOnMainAxis: !0
	})) return {
		clientSelection: Fi({
			pageBorderBoxCenter: p,
			draggable: n,
			viewport: o
		}),
		impact: f,
		scrollJumpRequest: null
	};
	var m = gr(p, s);
	return {
		clientSelection: c,
		impact: Ni({
			impact: f,
			viewport: o,
			destination: r,
			draggables: i,
			maxScrollChange: m
		}),
		scrollJumpRequest: m
	};
}), Ri = function(e) {
	var t = e.subject.active;
	return !t && X(!1), t;
}, zi = (function(e) {
	var t = e.isMovingForward, n = e.pageBorderBoxCenter, r = e.source, i = e.droppables, a = e.viewport, o = r.subject.active;
	if (!o) return null;
	var s = r.axis, c = Yr(o[s.start], o[s.end]), l = Rr(i).filter(function(e) {
		return e !== r;
	}).filter(function(e) {
		return e.isEnabled;
	}).filter(function(e) {
		return !!e.subject.active;
	}).filter(function(e) {
		return Xr(a.frame)(Ri(e));
	}).filter(function(e) {
		var n = Ri(e);
		return t ? o[s.crossAxisEnd] < n[s.crossAxisEnd] : n[s.crossAxisStart] < o[s.crossAxisStart];
	}).filter(function(e) {
		var t = Ri(e), n = Yr(t[s.start], t[s.end]);
		return c(t[s.start]) || c(t[s.end]) || n(o[s.start]) || n(o[s.end]);
	}).sort(function(e, n) {
		var r = Ri(e)[s.crossAxisStart], i = Ri(n)[s.crossAxisStart];
		return t ? r - i : i - r;
	}).filter(function(e, t, n) {
		return Ri(e)[s.crossAxisStart] === Ri(n[0])[s.crossAxisStart];
	});
	if (!l.length) return null;
	if (l.length === 1) return l[0];
	var u = l.filter(function(e) {
		return Yr(Ri(e)[s.start], Ri(e)[s.end])(n[s.line]);
	});
	return u.length === 1 ? u[0] : u.length > 1 ? u.sort(function(e, t) {
		return Ri(e)[s.start] - Ri(t)[s.start];
	})[0] : l.sort(function(e, t) {
		var r = xr(n, Tr(Ri(e))), i = xr(n, Tr(Ri(t)));
		return r === i ? Ri(e)[s.start] - Ri(t)[s.start] : r - i;
	})[0];
}), Bi = function(e, t) {
	var n = e.page.borderBox.center;
	return mi(e.descriptor.id, t) ? gr(n, t.displacedBy.point) : n;
}, Vi = function(e, t) {
	var n = e.page.borderBox;
	return mi(e.descriptor.id, t) ? wr(n, vr(t.displacedBy.point)) : n;
}, Hi = (function(e) {
	var t = e.pageBorderBoxCenter, n = e.viewport, r = e.destination, i = e.insideDestination, a = e.afterCritical;
	return i.filter(function(e) {
		return oi({
			target: Vi(e, a),
			destination: r,
			viewport: n.frame,
			withDroppableDisplacement: !0
		});
	}).sort(function(e, n) {
		var i = br(t, Di(r, Bi(e, a))), o = br(t, Di(r, Bi(n, a)));
		return i < o ? -1 : o < i ? 1 : e.descriptor.index - n.descriptor.index;
	})[0] || null;
}), Ui = Un(function(e, t) {
	var n = t[e.line];
	return {
		value: n,
		point: yr(e.line, n)
	};
}), Wi = function(e, t, n) {
	var r = e.axis;
	if (e.descriptor.mode === "virtual") return yr(r.line, t[r.line]);
	var i = e.subject.page.contentBox[r.size], a = Br(e.descriptor.id, n).reduce(function(e, t) {
		return e + t.client.marginBox[r.size];
	}, 0) + t[r.line] - i;
	return a <= 0 ? null : yr(r.line, a);
}, Gi = function(e, t) {
	return J({}, e, { scroll: J({}, e.scroll, { max: t }) });
}, Ki = function(e, t, n) {
	var r = e.frame;
	Gr(t, e) && X(!1), e.subject.withPlaceholder && X(!1);
	var i = Ui(e.axis, t.displaceBy).point, a = Wi(e, i, n), o = {
		placeholderSize: i,
		increasedBy: a,
		oldFrameMaxScroll: e.frame ? e.frame.scroll.max : null
	};
	if (!r) {
		var s = Ar({
			page: e.subject.page,
			withPlaceholder: o,
			axis: e.axis,
			frame: e.frame
		});
		return J({}, e, { subject: s });
	}
	var c = Gi(r, a ? hr(r.scroll.max, a) : r.scroll.max), l = Ar({
		page: e.subject.page,
		withPlaceholder: o,
		axis: e.axis,
		frame: c
	});
	return J({}, e, {
		subject: l,
		frame: c
	});
}, qi = function(e) {
	var t = e.subject.withPlaceholder;
	!t && X(!1);
	var n = e.frame;
	if (!n) {
		var r = Ar({
			page: e.subject.page,
			axis: e.axis,
			frame: null,
			withPlaceholder: null
		});
		return J({}, e, { subject: r });
	}
	var i = t.oldFrameMaxScroll;
	!i && X(!1);
	var a = Gi(n, i), o = Ar({
		page: e.subject.page,
		axis: e.axis,
		frame: a,
		withPlaceholder: null
	});
	return J({}, e, {
		subject: o,
		frame: a
	});
}, Ji = (function(e) {
	var t = e.previousPageBorderBoxCenter, n = e.moveRelativeTo, r = e.insideDestination, i = e.draggable, a = e.draggables, o = e.destination, s = e.viewport, c = e.afterCritical;
	if (!n) {
		if (r.length) return null;
		var l = {
			displaced: qr,
			displacedBy: Kr,
			at: {
				type: "REORDER",
				destination: {
					droppableId: o.descriptor.id,
					index: 0
				}
			}
		}, u = ki({
			impact: l,
			draggable: i,
			droppable: o,
			draggables: a,
			afterCritical: c
		});
		return Ii({
			draggable: i,
			destination: Gr(i, o) ? o : Ki(o, i, a),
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
	return pi({
		draggable: i,
		insideDestination: r,
		destination: o,
		viewport: s,
		displacedBy: Ui(o.axis, i.displaceBy),
		last: qr,
		index: f
	});
}), Yi = (function(e) {
	var t = e.isMovingForward, n = e.previousPageBorderBoxCenter, r = e.draggable, i = e.isOver, a = e.draggables, o = e.droppables, s = e.viewport, c = e.afterCritical, l = zi({
		isMovingForward: t,
		pageBorderBoxCenter: n,
		source: i,
		droppables: o,
		viewport: s
	});
	if (!l) return null;
	var u = Br(l.descriptor.id, a), d = Ji({
		previousPageBorderBoxCenter: n,
		destination: l,
		draggable: r,
		draggables: a,
		moveRelativeTo: Hi({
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
		clientSelection: Fi({
			pageBorderBoxCenter: ki({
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
}), Xi = (function(e) {
	var t = e.at;
	return t ? t.type === "REORDER" ? t.destination.droppableId : t.combine.droppableId : null;
}), Zi = function(e, t) {
	var n = Xi(e);
	return n ? t[n] : null;
}, Qi = (function(e) {
	var t = e.state, n = e.type, r = Zi(t.impact, t.dimensions.droppables), i = !!r, a = t.dimensions.droppables[t.critical.droppable.id], o = r || a, s = o.axis.direction, c = s === "vertical" && (n === "MOVE_UP" || n === "MOVE_DOWN") || s === "horizontal" && (n === "MOVE_LEFT" || n === "MOVE_RIGHT");
	if (c && !i) return null;
	var l = n === "MOVE_DOWN" || n === "MOVE_RIGHT", u = t.dimensions.draggables[t.critical.draggable.id], d = t.current.page.borderBoxCenter, f = t.dimensions, p = f.draggables, m = f.droppables;
	return c ? Li({
		isMovingForward: l,
		previousPageBorderBoxCenter: d,
		draggable: u,
		destination: o,
		draggables: p,
		viewport: t.viewport,
		previousClientSelection: t.current.client.selection,
		previousImpact: t.impact,
		afterCritical: t.afterCritical
	}) : Yi({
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
function $i(e) {
	return e.phase === "DRAGGING" || e.phase === "COLLECTING";
}
function ea(e) {
	var t = Yr(e.top, e.bottom), n = Yr(e.left, e.right);
	return function(e) {
		return t(e.y) && n(e.x);
	};
}
function ta(e, t) {
	return e.left < t.right && e.right > t.left && e.top < t.bottom && e.bottom > t.top;
}
function na(e) {
	var t = e.pageBorderBox, n = e.draggable, r = e.candidates, i = n.page.borderBox.center, a = r.map(function(e) {
		var n = e.axis, r = yr(e.axis.line, t.center[n.line], e.page.borderBox.center[n.crossAxisLine]);
		return {
			id: e.descriptor.id,
			distance: br(i, r)
		};
	}).sort(function(e, t) {
		return t.distance - e.distance;
	});
	return a[0] ? a[0].id : null;
}
function ra(e) {
	var t = e.pageBorderBox, n = e.draggable, r = Rr(e.droppables).filter(function(e) {
		if (!e.isEnabled) return !1;
		var n = e.subject.active;
		if (!n || !ta(t, n)) return !1;
		if (ea(n)(t.center)) return !0;
		var r = e.axis, i = n.center[r.crossAxisLine], a = t[r.crossAxisStart], o = t[r.crossAxisEnd], s = Yr(n[r.crossAxisStart], n[r.crossAxisEnd]), c = s(a), l = s(o);
		return !c && !l ? !0 : c ? a < i : o > i;
	});
	return r.length ? r.length === 1 ? r[0].descriptor.id : na({
		pageBorderBox: t,
		draggable: n,
		candidates: r
	}) : null;
}
var ia = function(e, t) {
	return On(wr(e, t));
}, aa = (function(e, t) {
	var n = e.frame;
	return n ? ia(t, n.scroll.diff.value) : t;
});
function oa(e) {
	var t = e.displaced, n = e.id;
	return !!(t.visible[n] || t.invisible[n]);
}
function sa(e) {
	var t = e.draggable, n = e.closest, r = e.inHomeList;
	return n ? r && n.descriptor.index > t.descriptor.index ? n.descriptor.index - 1 : n.descriptor.index : null;
}
var ca = (function(e) {
	var t = e.pageBorderBoxWithDroppableScroll, n = e.draggable, r = e.destination, i = e.insideDestination, a = e.last, o = e.viewport, s = e.afterCritical, c = r.axis, l = Ui(r.axis, n.displaceBy), u = l.value, d = t[c.start], f = t[c.end];
	return pi({
		draggable: n,
		insideDestination: i,
		destination: r,
		viewport: o,
		last: a,
		displacedBy: l,
		index: sa({
			draggable: n,
			closest: Pr(Ur(n, i), function(e) {
				var t = e.descriptor.id, n = e.page.borderBox.center[c.line], r = mi(t, s), i = oa({
					displaced: a,
					id: t
				});
				return r ? i ? f <= n : d < n - u : i ? f <= n + u : d < n;
			}),
			inHomeList: Gr(n, r)
		})
	});
}), la = 4, ua = (function(e) {
	var t = e.draggable, n = e.pageBorderBoxWithDroppableScroll, r = e.previousImpact, i = e.destination, a = e.insideDestination, o = e.afterCritical;
	if (!i.isCombineEnabled) return null;
	var s = i.axis, c = Ui(i.axis, t.displaceBy), l = c.value, u = n[s.start], d = n[s.end], f = Pr(Ur(t, a), function(e) {
		var t = e.descriptor.id, n = e.page.borderBox, i = n[s.size] / la, a = mi(t, o), c = oa({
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
}), da = (function(e) {
	var t = e.pageOffset, n = e.draggable, r = e.draggables, i = e.droppables, a = e.previousImpact, o = e.viewport, s = e.afterCritical, c = ia(n.page.borderBox, t), l = ra({
		pageBorderBox: c,
		draggable: n,
		droppables: i
	});
	if (!l) return Jr;
	var u = i[l], d = Br(u.descriptor.id, r), f = aa(u, c);
	return ua({
		pageBorderBoxWithDroppableScroll: f,
		draggable: n,
		previousImpact: a,
		destination: u,
		insideDestination: d,
		afterCritical: s
	}) || ca({
		pageBorderBoxWithDroppableScroll: f,
		draggable: n,
		destination: u,
		insideDestination: d,
		last: a.displaced,
		viewport: o,
		afterCritical: s
	});
}), fa = (function(e, t) {
	var n;
	return J({}, e, (n = {}, n[t.descriptor.id] = t, n));
}), pa = function(e) {
	var t = e.previousImpact, n = e.impact, r = e.droppables, i = Xi(t), a = Xi(n);
	if (!i || i === a) return r;
	var o = r[i];
	return o.subject.withPlaceholder ? fa(r, qi(o)) : r;
}, ma = (function(e) {
	var t = e.draggable, n = e.draggables, r = e.droppables, i = e.previousImpact, a = e.impact, o = pa({
		previousImpact: i,
		impact: a,
		droppables: r
	}), s = Xi(a);
	if (!s) return o;
	var c = r[s];
	return Gr(t, c) || c.subject.withPlaceholder ? o : fa(o, Ki(c, t, n));
}), ha = (function(e) {
	var t = e.state, n = e.clientSelection, r = e.dimensions, i = e.viewport, a = e.impact, o = e.scrollJumpRequest, s = i || t.viewport, c = r || t.dimensions, l = n || t.current.client.selection, u = gr(l, t.initial.client.selection), d = {
		offset: u,
		selection: l,
		borderBoxCenter: hr(t.initial.client.borderBoxCenter, u)
	}, f = {
		selection: hr(d.selection, s.scroll.current),
		borderBoxCenter: hr(d.borderBoxCenter, s.scroll.current),
		offset: hr(d.offset, s.scroll.diff.value)
	}, p = {
		client: d,
		page: f
	};
	if (t.phase === "COLLECTING") return J({ phase: "COLLECTING" }, t, {
		dimensions: c,
		viewport: s,
		current: p
	});
	var m = c.draggables[t.critical.draggable.id], h = a || da({
		pageOffset: f.offset,
		draggable: m,
		draggables: c.draggables,
		droppables: c.droppables,
		previousImpact: t.impact,
		viewport: s,
		afterCritical: t.afterCritical
	}), g = ma({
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
function ga(e, t) {
	return e.map(function(e) {
		return t[e];
	});
}
var _a = (function(e) {
	var t = e.impact, n = e.viewport, r = e.draggables, i = e.destination, a = e.forceShouldAnimate, o = t.displaced, s = ui({
		afterDragging: ga(o.all, r),
		destination: i,
		displacedBy: t.displacedBy,
		viewport: n.frame,
		forceShouldAnimate: a,
		last: o
	});
	return J({}, t, { displaced: s });
}), va = (function(e) {
	var t = e.impact, n = e.draggable, r = e.droppable, i = e.draggables, a = e.viewport;
	return Fi({
		pageBorderBoxCenter: ki({
			impact: t,
			draggable: n,
			draggables: i,
			droppable: r,
			afterCritical: e.afterCritical
		}),
		draggable: n,
		viewport: a
	});
}), ya = (function(e) {
	var t = e.state, n = e.dimensions, r = e.viewport;
	t.movementMode !== "SNAP" && X(!1);
	var i = t.impact, a = r || t.viewport, o = n || t.dimensions, s = o.draggables, c = o.droppables, l = s[t.critical.draggable.id], u = Xi(i);
	!u && X(!1);
	var d = c[u], f = _a({
		impact: i,
		viewport: a,
		destination: d,
		draggables: s
	});
	return ha({
		impact: f,
		clientSelection: va({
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
}), ba = (function(e) {
	return {
		index: e.index,
		droppableId: e.droppableId
	};
}), xa = (function(e) {
	var t = e.draggable, n = e.home, r = e.draggables, i = e.viewport, a = Ui(n.axis, t.displaceBy), o = Br(n.descriptor.id, r), s = o.indexOf(t);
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
			displaced: ui({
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
				destination: ba(t.descriptor)
			}
		},
		afterCritical: u
	};
}), Sa = (function(e, t) {
	return {
		draggables: e.draggables,
		droppables: fa(e.droppables, t)
	};
}), Ca = (function(e) {
	var t = e.draggable, n = e.offset, r = e.initialWindowScroll, i = In(t.client, n), a = Ln(i, r);
	return J({}, t, {
		placeholder: J({}, t.placeholder, { client: i }),
		client: i,
		page: a
	});
}), wa = (function(e) {
	var t = e.frame;
	return !t && X(!1), t;
}), Ta = (function(e) {
	var t = e.additions, n = e.updatedDroppables, r = e.viewport, i = r.scroll.diff.value;
	return t.map(function(e) {
		return Ca({
			draggable: e,
			offset: hr(i, wa(n[e.descriptor.droppableId]).scroll.diff.value),
			initialWindowScroll: r.scroll.initial
		});
	});
}), Ea = (function(e) {
	var t = e.state, n = e.published, r = n.modified.map(function(e) {
		return jr(t.dimensions.droppables[e.droppableId], e.scroll);
	}), i = J({}, t.dimensions.droppables, {}, Ir(r)), a = Lr(Ta({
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
	}, c = Xi(t.impact), l = c ? s.droppables[c] : null, u = xa({
		draggable: s.draggables[t.critical.draggable.id],
		home: s.droppables[t.critical.droppable.id],
		draggables: o,
		viewport: t.viewport
	}), d = u.impact, f = u.afterCritical, p = l && l.isCombineEnabled ? t.impact : d, m = da({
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
}), Da = function(e) {
	return e.movementMode === "SNAP";
}, Oa = function(e, t, n) {
	var r = Sa(e.dimensions, t);
	return !Da(e) || n ? ha({
		state: e,
		dimensions: r
	}) : ya({
		state: e,
		dimensions: r
	});
};
function ka(e) {
	return e.isDragging && e.movementMode === "SNAP" ? J({ phase: "DRAGGING" }, e, { scrollJumpRequest: null }) : e;
}
var Aa = {
	phase: "IDLE",
	completed: null,
	shouldFlush: !1
}, ja = (function(e, t) {
	if (e === void 0 && (e = Aa), t.type === "FLUSH") return J({}, Aa, { shouldFlush: !0 });
	if (t.type === "INITIAL_PUBLISH") {
		e.phase !== "IDLE" && X(!1);
		var n = t.payload, r = n.critical, i = n.clientSelection, a = n.viewport, o = n.dimensions, s = n.movementMode, c = o.draggables[r.draggable.id], l = o.droppables[r.droppable.id], u = {
			selection: i,
			borderBoxCenter: c.client.borderBox.center,
			offset: mr
		}, d = {
			client: u,
			page: {
				selection: hr(u.selection, a.scroll.initial),
				borderBoxCenter: hr(u.selection, a.scroll.initial),
				offset: hr(u.selection, a.scroll.diff.value)
			}
		}, f = Rr(o.droppables).every(function(e) {
			return !e.isFixedOnPage;
		}), p = xa({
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
	if (t.type === "PUBLISH_WHILE_DRAGGING") return e.phase !== "COLLECTING" && e.phase !== "DROP_PENDING" && X(!1), Ea({
		state: e,
		published: t.payload
	});
	if (t.type === "MOVE") {
		if (e.phase === "DROP_PENDING") return e;
		!$i(e) && X(!1);
		var h = t.payload.client;
		return _r(h, e.current.client.selection) ? e : ha({
			state: e,
			clientSelection: h,
			impact: Da(e) ? e.impact : null
		});
	}
	if (t.type === "UPDATE_DROPPABLE_SCROLL") {
		if (e.phase === "DROP_PENDING" || e.phase === "COLLECTING") return ka(e);
		!$i(e) && X(!1);
		var g = t.payload, _ = g.id, v = g.newScroll, y = e.dimensions.droppables[_];
		if (!y) return e;
		var b = jr(y, v);
		return Oa(e, b, !1);
	}
	if (t.type === "UPDATE_DROPPABLE_IS_ENABLED") {
		if (e.phase === "DROP_PENDING") return e;
		!$i(e) && X(!1);
		var x = t.payload, S = x.id, C = x.isEnabled, w = e.dimensions.droppables[S];
		!w && X(!1), w.isEnabled === C && X(!1);
		var T = J({}, w, { isEnabled: C });
		return Oa(e, T, !0);
	}
	if (t.type === "UPDATE_DROPPABLE_IS_COMBINE_ENABLED") {
		if (e.phase === "DROP_PENDING") return e;
		!$i(e) && X(!1);
		var E = t.payload, D = E.id, O = E.isCombineEnabled, k = e.dimensions.droppables[D];
		!k && X(!1), k.isCombineEnabled === O && X(!1);
		var A = J({}, k, { isCombineEnabled: O });
		return Oa(e, A, !0);
	}
	if (t.type === "MOVE_BY_WINDOW_SCROLL") {
		if (e.phase === "DROP_PENDING" || e.phase === "DROP_ANIMATING") return e;
		!$i(e) && X(!1), !e.isWindowScrollAllowed && X(!1);
		var j = t.payload.newScroll;
		if (_r(e.viewport.scroll.current, j)) return ka(e);
		var M = Ai(e.viewport, j);
		return Da(e) ? ya({
			state: e,
			viewport: M
		}) : ha({
			state: e,
			viewport: M
		});
	}
	if (t.type === "UPDATE_VIEWPORT_MAX_SCROLL") {
		if (!$i(e)) return e;
		var N = t.payload.maxScroll;
		if (_r(N, e.viewport.scroll.max)) return e;
		var P = J({}, e.viewport, { scroll: J({}, e.viewport.scroll, { max: N }) });
		return J({ phase: "DRAGGING" }, e, { viewport: P });
	}
	if (t.type === "MOVE_UP" || t.type === "MOVE_DOWN" || t.type === "MOVE_LEFT" || t.type === "MOVE_RIGHT") {
		if (e.phase === "COLLECTING" || e.phase === "DROP_PENDING") return e;
		e.phase !== "DRAGGING" && X(!1);
		var F = Qi({
			state: e,
			type: t.type
		});
		return F ? ha({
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
		var I = t.payload, te = I.completed, L = I.dropDuration, R = I.newHomeClientOffset;
		return e.phase !== "DRAGGING" && e.phase !== "DROP_PENDING" && X(!1), {
			phase: "DROP_ANIMATING",
			completed: te,
			dropDuration: L,
			newHomeClientOffset: R,
			dimensions: e.dimensions
		};
	}
	return t.type === "DROP_COMPLETE" ? {
		phase: "IDLE",
		completed: t.payload.completed,
		shouldFlush: !1
	} : e;
}), Ma = function(e) {
	return {
		type: "BEFORE_INITIAL_CAPTURE",
		payload: e
	};
}, Na = function(e) {
	return {
		type: "LIFT",
		payload: e
	};
}, Pa = function(e) {
	return {
		type: "INITIAL_PUBLISH",
		payload: e
	};
}, Fa = function(e) {
	return {
		type: "PUBLISH_WHILE_DRAGGING",
		payload: e
	};
}, Ia = function() {
	return {
		type: "COLLECTION_STARTING",
		payload: null
	};
}, La = function(e) {
	return {
		type: "UPDATE_DROPPABLE_SCROLL",
		payload: e
	};
}, Ra = function(e) {
	return {
		type: "UPDATE_DROPPABLE_IS_ENABLED",
		payload: e
	};
}, za = function(e) {
	return {
		type: "UPDATE_DROPPABLE_IS_COMBINE_ENABLED",
		payload: e
	};
}, Ba = function(e) {
	return {
		type: "MOVE",
		payload: e
	};
}, Va = function(e) {
	return {
		type: "MOVE_BY_WINDOW_SCROLL",
		payload: e
	};
}, Ha = function(e) {
	return {
		type: "UPDATE_VIEWPORT_MAX_SCROLL",
		payload: e
	};
}, Ua = function() {
	return {
		type: "MOVE_UP",
		payload: null
	};
}, Wa = function() {
	return {
		type: "MOVE_DOWN",
		payload: null
	};
}, Ga = function() {
	return {
		type: "MOVE_RIGHT",
		payload: null
	};
}, Ka = function() {
	return {
		type: "MOVE_LEFT",
		payload: null
	};
}, qa = function() {
	return {
		type: "FLUSH",
		payload: null
	};
}, Ja = function(e) {
	return {
		type: "DROP_ANIMATE",
		payload: e
	};
}, Ya = function(e) {
	return {
		type: "DROP_COMPLETE",
		payload: e
	};
}, Xa = function(e) {
	return {
		type: "DROP",
		payload: e
	};
}, Za = function(e) {
	return {
		type: "DROP_PENDING",
		payload: e
	};
}, Qa = function() {
	return {
		type: "DROP_ANIMATION_FINISHED",
		payload: null
	};
}, $a = (function(e) {
	return function(t) {
		var n = t.getState, r = t.dispatch;
		return function(t) {
			return function(i) {
				if (i.type !== "LIFT") t(i);
				else {
					var a = i.payload, o = a.id, s = a.clientSelection, c = a.movementMode, l = n();
					l.phase === "DROP_ANIMATING" && r(Ya({ completed: l.completed })), n().phase !== "IDLE" && X(!1), r(qa()), r(Ma({
						draggableId: o,
						movementMode: c
					}));
					var u = {
						draggableId: o,
						scrollOptions: { shouldPublishImmediately: c === "SNAP" }
					}, d = e.startPublishing(u);
					r(Pa({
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
}), eo = (function(e) {
	return function() {
		return function(t) {
			return function(n) {
				n.type === "INITIAL_PUBLISH" && e.dragging(), n.type === "DROP_ANIMATE" && e.dropping(n.payload.completed.result.reason), (n.type === "FLUSH" || n.type === "DROP_COMPLETE") && e.resting(), t(n);
			};
		};
	};
}), to = {
	outOfTheWay: "cubic-bezier(0.2, 0, 0, 1)",
	drop: "cubic-bezier(.2,1,.1,1)"
}, no = {
	opacity: {
		drop: 0,
		combining: .7
	},
	scale: { drop: .75 }
}, ro = {
	outOfTheWay: .2,
	minDropTime: .33,
	maxDropTime: .55
}, io = ro.outOfTheWay + "s " + to.outOfTheWay, ao = {
	fluid: "opacity " + io,
	snap: "transform " + io + ", opacity " + io,
	drop: function(e) {
		var t = e + "s " + to.drop;
		return "transform " + t + ", opacity " + t;
	},
	outOfTheWay: "transform " + io,
	placeholder: "height " + io + ", width " + io + ", margin " + io
}, oo = function(e) {
	return _r(e, mr) ? null : "translate(" + e.x + "px, " + e.y + "px)";
}, so = {
	moveTo: oo,
	drop: function(e, t) {
		var n = oo(e);
		return n ? t ? n + " scale(" + no.scale.drop + ")" : n : null;
	}
}, co = ro.minDropTime, lo = ro.maxDropTime, uo = lo - co, fo = 1500, po = .6, mo = (function(e) {
	var t = e.current, n = e.destination, r = e.reason, i = br(t, n);
	if (i <= 0) return co;
	if (i >= fo) return lo;
	var a = co + i / fo * uo, o = r === "CANCEL" ? a * po : a;
	return Number(o.toFixed(2));
}), ho = (function(e) {
	var t = e.impact, n = e.draggable, r = e.dimensions, i = e.viewport, a = e.afterCritical, o = r.draggables, s = r.droppables, c = Xi(t), l = c ? s[c] : null, u = s[n.descriptor.droppableId];
	return gr(va({
		impact: t,
		draggable: n,
		draggables: o,
		afterCritical: a,
		droppable: l || u,
		viewport: i
	}), n.client.borderBox.center);
}), go = (function(e) {
	var t = e.draggables, n = e.reason, r = e.lastImpact, i = e.home, a = e.viewport, o = e.onLiftImpact;
	return !r.at || n !== "DROP" ? {
		impact: _a({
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
		impact: J({}, r, { displaced: qr }),
		didDropInsideDroppable: !0
	};
}), _o = (function(e) {
	var t = e.getState, n = e.dispatch;
	return function(e) {
		return function(r) {
			if (r.type !== "DROP") e(r);
			else {
				var i = t(), a = r.payload.reason;
				if (i.phase === "COLLECTING") n(Za({ reason: a }));
				else if (i.phase !== "IDLE") {
					i.phase === "DROP_PENDING" && i.isWaiting && X(!1), i.phase !== "DRAGGING" && i.phase !== "DROP_PENDING" && X(!1);
					var o = i.critical, s = i.dimensions, c = s.draggables[i.critical.draggable.id], l = go({
						reason: a,
						lastImpact: i.impact,
						afterCritical: i.afterCritical,
						onLiftImpact: i.onLiftImpact,
						home: i.dimensions.droppables[i.critical.droppable.id],
						viewport: i.viewport,
						draggables: i.dimensions.draggables
					}), u = l.impact, d = l.didDropInsideDroppable, f = d ? Vr(u) : null, p = d ? Hr(u) : null, m = {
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
					}, g = ho({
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
					_r(i.current.client.offset, g) && !h.combine ? n(Ya({ completed: _ })) : n(Ja({
						newHomeClientOffset: g,
						dropDuration: mo({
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
}), vo = (function() {
	return {
		x: window.pageXOffset,
		y: window.pageYOffset
	};
});
function yo(e) {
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
function bo(e) {
	var t = e.onWindowScroll;
	function n() {
		t(vo());
	}
	var r = Wn(n), i = yo(r), a = $n;
	function o() {
		return a !== $n;
	}
	function s() {
		o() && X(!1), a = tr(window, [i]);
	}
	function c() {
		!o() && X(!1), r.cancel(), a(), a = $n;
	}
	return {
		start: s,
		stop: c,
		isActive: o
	};
}
var xo = function(e) {
	return e.type === "DROP_COMPLETE" || e.type === "DROP_ANIMATE" || e.type === "FLUSH";
}, So = (function(e) {
	var t = bo({ onWindowScroll: function(t) {
		e.dispatch(Va({ newScroll: t }));
	} });
	return function(e) {
		return function(n) {
			!t.isActive() && n.type === "INITIAL_PUBLISH" && t.start(), t.isActive() && xo(n) && t.stop(), e(n);
		};
	};
}), Co = (function(e) {
	var t = !1, n = !1, r = setTimeout(function() {
		n = !0;
	}), i = function(i) {
		t || n || (t = !0, e(i), clearTimeout(r));
	};
	return i.wasCalled = function() {
		return t;
	}, i;
}), wo = (function() {
	var e = [], t = function(t) {
		var n = Nr(e, function(e) {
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
}), To = function(e, t) {
	return e == null && t == null ? !0 : e == null || t == null ? !1 : e.droppableId === t.droppableId && e.index === t.index;
}, Eo = function(e, t) {
	return e == null && t == null ? !0 : e == null || t == null ? !1 : e.draggableId === t.draggableId && e.droppableId === t.droppableId;
}, Do = function(e, t) {
	if (e === t) return !0;
	var n = e.draggable.id === t.draggable.id && e.draggable.droppableId === t.draggable.droppableId && e.draggable.type === t.draggable.type && e.draggable.index === t.draggable.index, r = e.droppable.id === t.droppable.id && e.droppable.type === t.droppable.type;
	return n && r;
}, Oo = function(e, t) {
	t();
}, ko = function(e, t) {
	return {
		draggableId: e.draggable.id,
		type: e.droppable.type,
		source: {
			droppableId: e.droppable.id,
			index: e.draggable.index
		},
		mode: t
	};
}, Ao = function(e, t, n, r) {
	if (!e) n(r(t));
	else {
		var i = Co(n);
		e(t, { announce: i }), i.wasCalled() || n(r(t));
	}
}, jo = (function(e, t) {
	var n = wo(), r = null, i = function(t, n) {
		r && X(!1), Oo("onBeforeCapture", function() {
			var r = e().onBeforeCapture;
			r && r({
				draggableId: t,
				mode: n
			});
		});
	}, a = function(t, n) {
		r && X(!1), Oo("onBeforeDragStart", function() {
			var r = e().onBeforeDragStart;
			r && r(ko(t, n));
		});
	}, o = function(i, a) {
		r && X(!1);
		var o = ko(i, a);
		r = {
			mode: a,
			lastCritical: i,
			lastLocation: o.source,
			lastCombine: null
		}, n.add(function() {
			Oo("onDragStart", function() {
				return Ao(e().onDragStart, o, t, pr.onDragStart);
			});
		});
	}, s = function(i, a) {
		var o = Vr(a), s = Hr(a);
		!r && X(!1);
		var c = !Do(i, r.lastCritical);
		c && (r.lastCritical = i);
		var l = !To(r.lastLocation, o);
		l && (r.lastLocation = o);
		var u = !Eo(r.lastCombine, s);
		if (u && (r.lastCombine = s), c || l || u) {
			var d = J({}, ko(i, r.mode), {
				combine: s,
				destination: o
			});
			n.add(function() {
				Oo("onDragUpdate", function() {
					return Ao(e().onDragUpdate, d, t, pr.onDragUpdate);
				});
			});
		}
	}, c = function() {
		!r && X(!1), n.flush();
	}, l = function(n) {
		!r && X(!1), r = null, Oo("onDragEnd", function() {
			return Ao(e().onDragEnd, n, t, pr.onDragEnd);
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
			r && l(J({}, ko(r.lastCritical, r.mode), {
				combine: null,
				destination: null,
				reason: "CANCEL"
			}));
		}
	};
}), Mo = (function(e, t) {
	var n = jo(e, t);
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
}), No = (function(e) {
	return function(t) {
		return function(n) {
			if (n.type !== "DROP_ANIMATION_FINISHED") t(n);
			else {
				var r = e.getState();
				r.phase !== "DROP_ANIMATING" && X(!1), e.dispatch(Ya({ completed: r.completed }));
			}
		};
	};
}), Po = (function(e) {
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
						e.getState().phase === "DROP_ANIMATING" && e.dispatch(Qa());
					}
				};
				n = requestAnimationFrame(function() {
					n = null, t = tr(window, [o]);
				});
			}
		};
	};
}), Fo = (function(e) {
	return function() {
		return function(t) {
			return function(n) {
				(n.type === "DROP_COMPLETE" || n.type === "FLUSH" || n.type === "DROP_ANIMATE") && e.stopPublishing(), t(n);
			};
		};
	};
}), Io = (function(e) {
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
}), Lo = function(e) {
	return e.type === "DROP_COMPLETE" || e.type === "DROP_ANIMATE" || e.type === "FLUSH";
}, Ro = (function(e) {
	return function(t) {
		return function(n) {
			return function(r) {
				if (Lo(r)) e.stop(), n(r);
				else if (r.type === "INITIAL_PUBLISH") {
					n(r);
					var i = t.getState();
					i.phase !== "DRAGGING" && X(!1), e.start(i);
				} else n(r), e.scroll(t.getState());
			};
		};
	};
}), zo = (function(e) {
	return function(t) {
		return function(n) {
			if (t(n), n.type === "PUBLISH_WHILE_DRAGGING") {
				var r = e.getState();
				r.phase === "DROP_PENDING" && (r.isWaiting || e.dispatch(Xa({ reason: r.reason })));
			}
		};
	};
}), Bo = bn, Vo = (function(e) {
	var t = e.dimensionMarshal, n = e.focusMarshal, r = e.styleMarshal, i = e.getResponders, a = e.announce, o = e.autoScroller;
	return _n(ja, Bo(xn(eo(r), Fo(t), $a(t), _o, No, Po, zo, Ro(o), So, Io(n), Mo(i, a))));
}), Ho = function() {
	return {
		additions: {},
		removals: {},
		modified: {}
	};
};
function Uo(e) {
	var t = e.registry, n = e.callbacks, r = Ho(), i = null, a = function() {
		i ||= (n.collectionStarting(), requestAnimationFrame(function() {
			i = null;
			var e = r, a = e.additions, o = e.removals, s = e.modified, c = Object.keys(a).map(function(e) {
				return t.draggable.getById(e).getDimension(mr);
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
			r = Ho(), n.publish(u);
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
			i && (cancelAnimationFrame(i), i = null, r = Ho());
		}
	};
}
var Wo = (function(e) {
	var t = e.scrollHeight, n = e.scrollWidth, r = e.height, i = e.width, a = gr({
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
}), Go = (function() {
	var e = document.documentElement;
	return !e && X(!1), e;
}), Ko = (function() {
	var e = Go();
	return Wo({
		scrollHeight: e.scrollHeight,
		scrollWidth: e.scrollWidth,
		width: e.clientWidth,
		height: e.clientHeight
	});
}), qo = (function() {
	var e = vo(), t = Ko(), n = e.y, r = e.x, i = Go(), a = i.clientWidth, o = i.clientHeight;
	return {
		frame: On({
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
				value: mr,
				displacement: mr
			}
		}
	};
}), Jo = (function(e) {
	var t = e.critical, n = e.scrollOptions, r = e.registry, i = qo(), a = i.scroll.current, o = t.droppable, s = r.droppable.getAllByType(o.type).map(function(e) {
		return e.callbacks.getDimensionAndWatchScroll(a, n);
	});
	return {
		dimensions: {
			draggables: Lr(r.draggable.getAllByType(t.draggable.type).map(function(e) {
				return e.getDimension(a);
			})),
			droppables: Ir(s)
		},
		critical: t,
		viewport: i
	};
});
function Yo(e, t, n) {
	return n.descriptor.id !== t.id && n.descriptor.type === t.type && e.droppable.getById(n.descriptor.droppableId).descriptor.mode === "virtual";
}
var Xo = (function(e, t) {
	var n = null, r = Uo({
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
		t.type === "ADDITION" && Yo(e, i, t.value) && r.add(t.value), t.type === "REMOVAL" && Yo(e, i, t.value) && r.remove(t.value);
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
			}, Jo({
				critical: a,
				registry: e,
				scrollOptions: t.scrollOptions
			});
		},
		stopPublishing: c
	};
}), Zo = (function(e, t) {
	return e.phase === "IDLE" ? !0 : e.phase !== "DROP_ANIMATING" || e.completed.result.draggableId === t ? !1 : e.completed.result.reason === "DROP";
}), Qo = (function(e) {
	window.scrollBy(e.x, e.y);
}), $o = Un(function(e) {
	return Rr(e).filter(function(e) {
		return !(!e.isEnabled || !e.frame);
	});
}), es = function(e, t) {
	return Pr($o(t), function(t) {
		return !t.frame && X(!1), ea(t.frame.pageMarginBox)(e);
	});
}, ts = (function(e) {
	var t = e.center, n = e.destination, r = e.droppables;
	if (n) {
		var i = r[n];
		return i.frame ? i : null;
	}
	return es(t, r);
}), ns = {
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
}, rs = (function(e, t) {
	return {
		startScrollingFrom: e[t.size] * ns.startFromPercentage,
		maxScrollValueAt: e[t.size] * ns.maxScrollAtPercentage
	};
}), is = (function(e) {
	var t = e.startOfRange, n = e.endOfRange, r = e.current, i = n - t;
	return i === 0 ? 0 : (r - t) / i;
}), as = 1, os = (function(e, t) {
	if (e > t.startScrollingFrom) return 0;
	if (e <= t.maxScrollValueAt) return ns.maxPixelScroll;
	if (e === t.startScrollingFrom) return as;
	var n = 1 - is({
		startOfRange: t.maxScrollValueAt,
		endOfRange: t.startScrollingFrom,
		current: e
	}), r = ns.maxPixelScroll * ns.ease(n);
	return Math.ceil(r);
}), ss = ns.durationDampening.accelerateAt, cs = ns.durationDampening.stopDampeningAt, ls = (function(e, t) {
	var n = t, r = cs, i = Date.now() - n;
	if (i >= cs) return e;
	if (i < ss) return as;
	var a = is({
		startOfRange: ss,
		endOfRange: r,
		current: i
	}), o = e * ns.ease(a);
	return Math.ceil(o);
}), us = (function(e) {
	var t = e.distanceToEdge, n = e.thresholds, r = e.dragStartTime, i = e.shouldUseTimeDampening, a = os(t, n);
	return a === 0 ? 0 : i ? Math.max(ls(a, r), as) : a;
}), ds = (function(e) {
	var t = e.container, n = e.distanceToEdges, r = e.dragStartTime, i = e.axis, a = e.shouldUseTimeDampening, o = rs(t, i);
	return n[i.end] < n[i.start] ? us({
		distanceToEdge: n[i.end],
		thresholds: o,
		dragStartTime: r,
		shouldUseTimeDampening: a
	}) : -1 * us({
		distanceToEdge: n[i.start],
		thresholds: o,
		dragStartTime: r,
		shouldUseTimeDampening: a
	});
}), fs = (function(e) {
	var t = e.container, n = e.subject, r = e.proposedScroll, i = n.height > t.height, a = n.width > t.width;
	return !a && !i ? r : a && i ? null : {
		x: a ? 0 : r.x,
		y: i ? 0 : r.y
	};
}), ps = Sr(function(e) {
	return e === 0 ? 0 : e;
}), ms = (function(e) {
	var t = e.dragStartTime, n = e.container, r = e.subject, i = e.center, a = e.shouldUseTimeDampening, o = {
		top: i.y - n.top,
		right: n.right - i.x,
		bottom: n.bottom - i.y,
		left: i.x - n.left
	}, s = ds({
		container: n,
		distanceToEdges: o,
		dragStartTime: t,
		axis: Qr,
		shouldUseTimeDampening: a
	}), c = ps({
		x: ds({
			container: n,
			distanceToEdges: o,
			dragStartTime: t,
			axis: $r,
			shouldUseTimeDampening: a
		}),
		y: s
	});
	if (_r(c, mr)) return null;
	var l = fs({
		container: n,
		subject: r,
		proposedScroll: c
	});
	return l ? _r(l, mr) ? null : l : null;
}), hs = Sr(function(e) {
	return e === 0 ? 0 : e > 0 ? 1 : -1;
}), gs = function() {
	var e = function(e, t) {
		return e < 0 ? e : e > t ? e - t : 0;
	};
	return function(t) {
		var n = t.current, r = t.max, i = hr(n, t.change), a = {
			x: e(i.x, r.x),
			y: e(i.y, r.y)
		};
		return _r(a, mr) ? null : a;
	};
}(), _s = function(e) {
	var t = e.max, n = e.current, r = e.change, i = {
		x: Math.max(n.x, t.x),
		y: Math.max(n.y, t.y)
	}, a = hs(r), o = gs({
		max: i,
		current: n,
		change: a
	});
	return !o || a.x !== 0 && o.x === 0 || a.y !== 0 && o.y === 0;
}, vs = function(e, t) {
	return _s({
		current: e.scroll.current,
		max: e.scroll.max,
		change: t
	});
}, ys = function(e, t) {
	if (!vs(e, t)) return null;
	var n = e.scroll.max;
	return gs({
		current: e.scroll.current,
		max: n,
		change: t
	});
}, bs = function(e, t) {
	var n = e.frame;
	return n ? _s({
		current: n.scroll.current,
		max: n.scroll.max,
		change: t
	}) : !1;
}, xs = function(e, t) {
	var n = e.frame;
	return !n || !bs(e, t) ? null : gs({
		current: n.scroll.current,
		max: n.scroll.max,
		change: t
	});
}, Ss = (function(e) {
	var t = e.viewport, n = e.subject, r = e.center, i = e.dragStartTime, a = e.shouldUseTimeDampening, o = ms({
		dragStartTime: i,
		container: t.frame,
		subject: n,
		center: r,
		shouldUseTimeDampening: a
	});
	return o && vs(t, o) ? o : null;
}), Cs = (function(e) {
	var t = e.droppable, n = e.subject, r = e.center, i = e.dragStartTime, a = e.shouldUseTimeDampening, o = t.frame;
	if (!o) return null;
	var s = ms({
		dragStartTime: i,
		container: o.pageMarginBox,
		subject: n,
		center: r,
		shouldUseTimeDampening: a
	});
	return s && bs(t, s) ? s : null;
}), ws = (function(e) {
	var t = e.state, n = e.dragStartTime, r = e.shouldUseTimeDampening, i = e.scrollWindow, a = e.scrollDroppable, o = t.current.page.borderBoxCenter, s = t.dimensions.draggables[t.critical.draggable.id].page.marginBox;
	if (t.isWindowScrollAllowed) {
		var c = Ss({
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
	var l = ts({
		center: o,
		destination: Xi(t.impact),
		droppables: t.dimensions.droppables
	});
	if (l) {
		var u = Cs({
			dragStartTime: n,
			droppable: l,
			subject: s,
			center: o,
			shouldUseTimeDampening: r
		});
		u && a(l.descriptor.id, u);
	}
}), Ts = (function(e) {
	var t = e.scrollWindow, n = e.scrollDroppable, r = Wn(t), i = Wn(n), a = null, o = function(e) {
		!a && X(!1);
		var t = a, n = t.shouldUseTimeDampening;
		ws({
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
			ws({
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
}), Es = (function(e) {
	var t = e.move, n = e.scrollDroppable, r = e.scrollWindow, i = function(e, n) {
		t({ client: hr(e.current.client.selection, n) });
	}, a = function(e, t) {
		if (!bs(e, t)) return t;
		var r = xs(e, t);
		if (!r) return n(e.descriptor.id, t), null;
		var i = gr(t, r);
		return n(e.descriptor.id, i), gr(t, i);
	}, o = function(e, t, n) {
		if (!e || !vs(t, n)) return n;
		var i = ys(t, n);
		if (!i) return r(n), null;
		var a = gr(n, i);
		return r(a), gr(n, a);
	};
	return function(e) {
		var t = e.scrollJumpRequest;
		if (t) {
			var n = Xi(e.impact);
			!n && X(!1);
			var r = a(e.dimensions.droppables[n], t);
			if (r) {
				var s = e.viewport, c = o(e.isWindowScrollAllowed, s, r);
				c && i(e, c);
			}
		}
	};
}), Ds = (function(e) {
	var t = e.scrollDroppable, n = e.scrollWindow, r = e.move, i = Ts({
		scrollWindow: n,
		scrollDroppable: t
	}), a = Es({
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
}), Os = "data-rbd", ks = function() {
	var e = Os + "-drag-handle";
	return {
		base: e,
		draggableId: e + "-draggable-id",
		contextId: e + "-context-id"
	};
}(), As = function() {
	var e = Os + "-draggable";
	return {
		base: e,
		contextId: e + "-context-id",
		id: e + "-id"
	};
}(), js = function() {
	var e = Os + "-droppable";
	return {
		base: e,
		contextId: e + "-context-id",
		id: e + "-id"
	};
}(), Ms = { contextId: Os + "-scroll-container-context-id" }, Ns = function(e) {
	return function(t) {
		return "[" + t + "=\"" + e + "\"]";
	};
}, Ps = function(e, t) {
	return e.map(function(e) {
		var n = e.styles[t];
		return n ? e.selector + " { " + n + " }" : "";
	}).join(" ");
}, Fs = "pointer-events: none;", Is = (function(e) {
	var t = Ns(e), n = function() {
		var e = "\n      cursor: -webkit-grab;\n      cursor: grab;\n    ";
		return {
			selector: t(ks.contextId),
			styles: {
				always: "\n          -webkit-touch-callout: none;\n          -webkit-tap-highlight-color: rgba(0,0,0,0);\n          touch-action: manipulation;\n        ",
				resting: e,
				dragging: Fs,
				dropAnimating: e
			}
		};
	}(), r = [
		function() {
			var e = "\n      transition: " + ao.outOfTheWay + ";\n    ";
			return {
				selector: t(As.contextId),
				styles: {
					dragging: e,
					dropAnimating: e,
					userCancel: e
				}
			};
		}(),
		n,
		{
			selector: t(js.contextId),
			styles: { always: "overflow-anchor: none;" }
		},
		{
			selector: "body",
			styles: { dragging: "\n        cursor: grabbing;\n        cursor: -webkit-grabbing;\n        user-select: none;\n        -webkit-user-select: none;\n        -moz-user-select: none;\n        -ms-user-select: none;\n        overflow-anchor: none;\n      " }
		}
	];
	return {
		always: Ps(r, "always"),
		resting: Ps(r, "resting"),
		dragging: Ps(r, "dragging"),
		dropAnimating: Ps(r, "dropAnimating"),
		userCancel: Ps(r, "userCancel")
	};
}), Ls = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? l : s, Rs = function() {
	var e = document.querySelector("head");
	return !e && X(!1), e;
}, zs = function(e) {
	var t = document.createElement("style");
	return e && t.setAttribute("nonce", e), t.type = "text/css", t;
};
function Bs(e, t) {
	var n = Tn(function() {
		return Is(e);
	}, [e]), r = f(null), i = f(null), a = Y(Un(function(e) {
		var t = i.current;
		!t && X(!1), t.textContent = e;
	}), []), o = Y(function(e) {
		var t = r.current;
		!t && X(!1), t.textContent = e;
	}, []);
	Ls(function() {
		(r.current || i.current) && X(!1);
		var s = zs(t), c = zs(t);
		return r.current = s, i.current = c, s.setAttribute(Os + "-always", e), c.setAttribute(Os + "-dynamic", e), Rs().appendChild(s), Rs().appendChild(c), o(n.always), a(n.resting), function() {
			var e = function(e) {
				var t = e.current;
				!t && X(!1), Rs().removeChild(t), e.current = null;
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
	return Tn(function() {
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
var Vs = (function(e) {
	return e && e.ownerDocument ? e.ownerDocument.defaultView : window;
});
function Hs(e) {
	return e instanceof Vs(e).HTMLElement;
}
function Us(e, t) {
	var n = "[" + ks.contextId + "=\"" + e + "\"]", r = Fr(document.querySelectorAll(n));
	if (!r.length) return null;
	var i = Pr(r, function(e) {
		return e.getAttribute(ks.draggableId) === t;
	});
	return !i || !Hs(i) ? null : i;
}
function Ws(e) {
	var t = f({}), n = f(null), r = f(null), i = f(!1), a = Y(function(e, n) {
		var r = {
			id: e,
			focus: n
		};
		return t.current[e] = r, function() {
			var n = t.current;
			n[e] !== r && delete n[e];
		};
	}, []), o = Y(function(t) {
		var n = Us(e, t);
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
		t && t.getAttribute(ks.draggableId) === e && (n.current = e);
	}, []);
	return Ls(function() {
		return i.current = !0, function() {
			i.current = !1;
			var e = r.current;
			e && cancelAnimationFrame(e);
		};
	}, []), Tn(function() {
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
function Gs() {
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
				return Mr(e.draggables).filter(function(e) {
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
				return Mr(e.droppables).filter(function(e) {
					return e.descriptor.type === t;
				});
			}
		},
		subscribe: n,
		clean: c
	};
}
function Ks() {
	var e = Tn(Gs, []);
	return s(function() {
		return function() {
			requestAnimationFrame(e.clean);
		};
	}, [e]), e;
}
var qs = m.createContext(null), Js = (function() {
	var e = document.body;
	return !e && X(!1), e;
}), Ys = {
	position: "absolute",
	width: "1px",
	height: "1px",
	margin: "-1px",
	border: "0",
	padding: "0",
	overflow: "hidden",
	clip: "rect(0 0 0 0)",
	"clip-path": "inset(100%)"
}, Xs = function(e) {
	return "rbd-announcement-" + e;
};
function Zs(e) {
	var t = Tn(function() {
		return Xs(e);
	}, [e]), n = f(null);
	return s(function() {
		var e = document.createElement("div");
		return n.current = e, e.id = t, e.setAttribute("aria-live", "assertive"), e.setAttribute("aria-atomic", "true"), J(e.style, Ys), Js().appendChild(e), function() {
			setTimeout(function() {
				var t = Js();
				t.contains(e) && t.removeChild(e), e === n.current && (n.current = null);
			});
		};
	}, [t]), Y(function(e) {
		var t = n.current;
		t && (t.textContent = e);
	}, []);
}
var Qs = 0, $s = { separator: "::" };
function ec(e, t) {
	return t === void 0 && (t = $s), Tn(function() {
		return "" + e + t.separator + Qs++;
	}, [t.separator, e]);
}
function tc(e) {
	var t = e.contextId, n = e.uniqueId;
	return "rbd-hidden-text-" + t + "-" + n;
}
function nc(e) {
	var t = e.contextId, n = e.text, r = ec("hidden-text", { separator: "-" }), i = Tn(function() {
		return tc({
			contextId: t,
			uniqueId: r
		});
	}, [r, t]);
	return s(function() {
		var e = document.createElement("div");
		return e.id = i, e.textContent = n, e.style.display = "none", Js().appendChild(e), function() {
			var t = Js();
			t.contains(e) && t.removeChild(e);
		};
	}, [i, n]), i;
}
var rc = m.createContext(null);
function ic(e) {
	var t = f(e);
	return s(function() {
		t.current = e;
	}), t;
}
function ac() {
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
var oc = 9, sc = 13, cc = 27, lc = 32, uc = 33, dc = 34, fc = 35, pc = 36, mc = 37, hc = 38, gc = 39, _c = 40, vc = {}, yc = (vc[sc] = !0, vc[oc] = !0, vc), bc = (function(e) {
	yc[e.keyCode] && e.preventDefault();
}), xc = function() {
	var e = "visibilitychange";
	return typeof document > "u" ? e : Pr([
		e,
		"ms" + e,
		"webkit" + e,
		"moz" + e,
		"o" + e
	], function(e) {
		return "on" + e in document;
	}) || e;
}(), Sc = 0, Cc = 5;
function wc(e, t) {
	return Math.abs(t.x - e.x) >= Cc || Math.abs(t.y - e.y) >= Cc;
}
var Tc = { type: "IDLE" };
function Ec(e) {
	var t = e.cancel, n = e.completed, r = e.getPhase, i = e.setPhase;
	return [
		{
			eventName: "mousemove",
			fn: function(e) {
				var t = e.button, n = e.clientX, a = e.clientY;
				if (t === Sc) {
					var o = {
						x: n,
						y: a
					}, s = r();
					s.type === "DRAGGING" ? (e.preventDefault(), s.actions.move(o)) : (s.type !== "PENDING" && X(!1), wc(s.point, o) && (e.preventDefault(), i({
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
				r().type === "PENDING" ? t() : e.keyCode === cc ? (e.preventDefault(), t()) : bc(e);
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
			eventName: xc,
			fn: t
		}
	];
}
function Dc(e) {
	var t = f(Tc), n = f($n), r = Tn(function() {
		return {
			eventName: "mousedown",
			fn: function(t) {
				if (!t.defaultPrevented && t.button === Sc && !(t.ctrlKey || t.metaKey || t.shiftKey || t.altKey)) {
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
	}, [e]), i = Tn(function() {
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
		n.current = tr(window, [i, r], {
			passive: !1,
			capture: !0
		});
	}, [i, r]), o = Y(function() {
		t.current.type !== "IDLE" && (t.current = Tc, n.current(), a());
	}, [a]), s = Y(function() {
		var e = t.current;
		o(), e.type === "DRAGGING" && e.actions.cancel({ shouldBlockNextClick: !0 }), e.type === "PENDING" && e.actions.abort();
	}, [o]), c = Y(function() {
		var e = {
			capture: !0,
			passive: !1
		}, r = Ec({
			cancel: s,
			completed: o,
			getPhase: function() {
				return t.current;
			},
			setPhase: function(e) {
				t.current = e;
			}
		});
		n.current = tr(window, r, e);
	}, [s, o]), l = Y(function(e, n) {
		t.current.type !== "IDLE" && X(!1), t.current = {
			type: "PENDING",
			point: n,
			actions: e
		}, c();
	}, [c]);
	Ls(function() {
		return a(), function() {
			n.current();
		};
	}, [a]);
}
var Oc;
function kc() {}
var Ac = (Oc = {}, Oc[dc] = !0, Oc[uc] = !0, Oc[pc] = !0, Oc[fc] = !0, Oc);
function jc(e, t) {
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
				t.keyCode === cc ? (t.preventDefault(), n()) : t.keyCode === lc ? (t.preventDefault(), r()) : t.keyCode === _c ? (t.preventDefault(), e.moveDown()) : t.keyCode === hc ? (t.preventDefault(), e.moveUp()) : t.keyCode === gc ? (t.preventDefault(), e.moveRight()) : t.keyCode === mc ? (t.preventDefault(), e.moveLeft()) : Ac[t.keyCode] ? t.preventDefault() : bc(t);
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
			eventName: xc,
			fn: n
		}
	];
}
function Mc(e) {
	var t = f(kc), n = Tn(function() {
		return {
			eventName: "keydown",
			fn: function(n) {
				if (n.defaultPrevented || n.keyCode !== lc) return;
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
				t.current = tr(window, jc(s, c), {
					capture: !0,
					passive: !1
				});
			}
		};
	}, [e]), r = Y(function() {
		t.current = tr(window, [n], {
			passive: !1,
			capture: !0
		});
	}, [n]);
	Ls(function() {
		return r(), function() {
			t.current();
		};
	}, [r]);
}
var Nc = { type: "IDLE" }, Pc = 120, Fc = .15;
function Ic(e) {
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
				n().type === "DRAGGING" && e.keyCode === cc && e.preventDefault(), t();
			}
		},
		{
			eventName: xc,
			fn: t
		}
	];
}
function Lc(e) {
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
				if (i && i.force >= Fc) {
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
			eventName: xc,
			fn: t
		}
	];
}
function Rc(e) {
	var t = f(Nc), n = f($n), r = Y(function() {
		return t.current;
	}, []), i = Y(function(e) {
		t.current = e;
	}, []), a = Tn(function() {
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
							n.current(), d(i, o);
						}
					}
				}
			}
		};
	}, [e]), o = Y(function() {
		n.current = tr(window, [a], {
			capture: !0,
			passive: !1
		});
	}, [a]), s = Y(function() {
		var e = t.current;
		e.type !== "IDLE" && (e.type === "PENDING" && clearTimeout(e.longPressTimerId), i(Nc), n.current(), o());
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
		}, i = tr(window, Lc(t), e), a = tr(window, Ic(t), e);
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
	}, [r, i]), d = Y(function(e, t) {
		r().type !== "IDLE" && X(!1), i({
			type: "PENDING",
			point: t,
			actions: e,
			longPressTimerId: setTimeout(u, Pc)
		}), l();
	}, [
		l,
		r,
		i,
		u
	]);
	Ls(function() {
		return o(), function() {
			n.current();
			var e = r();
			e.type === "PENDING" && (clearTimeout(e.longPressTimerId), i(Nc));
		};
	}, [
		r,
		o,
		i
	]), Ls(function() {
		return tr(window, [{
			eventName: "touchmove",
			fn: function() {},
			options: {
				capture: !1,
				passive: !1
			}
		}]);
	}, []);
}
var zc = {
	input: !0,
	button: !0,
	textarea: !0,
	select: !0,
	option: !0,
	optgroup: !0,
	video: !0,
	audio: !0
};
function Bc(e, t) {
	if (t == null) return !1;
	if (zc[t.tagName.toLowerCase()]) return !0;
	var n = t.getAttribute("contenteditable");
	return n === "true" || n === "" || t !== e && Bc(e, t.parentElement);
}
function Vc(e, t) {
	var n = t.target;
	return Hs(n) ? Bc(e, n) : !1;
}
var Hc = (function(e) {
	return On(e.getBoundingClientRect()).center;
});
function Uc(e) {
	return e instanceof Vs(e).Element;
}
var Wc = function() {
	var e = "matches";
	return typeof document > "u" ? e : Pr([
		e,
		"msMatchesSelector",
		"webkitMatchesSelector"
	], function(e) {
		return e in Element.prototype;
	}) || e;
}();
function Gc(e, t) {
	return e == null ? null : e[Wc](t) ? e : Gc(e.parentElement, t);
}
function Kc(e, t) {
	return e.closest ? e.closest(t) : Gc(e, t);
}
function qc(e) {
	return "[" + ks.contextId + "=\"" + e + "\"]";
}
function Jc(e, t) {
	var n = t.target;
	if (!Uc(n)) return null;
	var r = Kc(n, qc(e));
	return !r || !Hs(r) ? null : r;
}
function Yc(e, t) {
	var n = Jc(e, t);
	return n ? n.getAttribute(ks.draggableId) : null;
}
function Xc(e, t) {
	var n = "[" + As.contextId + "=\"" + e + "\"]", r = Pr(Fr(document.querySelectorAll(n)), function(e) {
		return e.getAttribute(As.id) === t;
	});
	return !r || !Hs(r) ? null : r;
}
function Zc(e) {
	e.preventDefault();
}
function Qc(e) {
	var t = e.expected, n = e.phase, r = e.isLockActive;
	return e.shouldWarn, !(!r() || t !== n);
}
function $c(e) {
	var t = e.lockAPI, n = e.store, r = e.registry, i = e.draggableId;
	if (t.isClaimed()) return !1;
	var a = r.draggable.findById(i);
	return !(!a || !a.options.isEnabled || !Zo(n.getState(), i));
}
function el(e) {
	var t = e.lockAPI, n = e.contextId, r = e.store, i = e.registry, a = e.draggableId, o = e.forceSensorStop, s = e.sourceEvent;
	if (!$c({
		lockAPI: t,
		store: r,
		registry: i,
		draggableId: a
	})) return null;
	var c = i.draggable.getById(a), l = Xc(n, c.descriptor.id);
	if (!l || s && !c.options.canDragInteractiveElements && Vc(l, s)) return null;
	var u = t.claim(o || $n), d = "PRE_DRAG";
	function f() {
		return c.options.shouldRespectForcePress;
	}
	function p() {
		return t.isActive(u);
	}
	function m(e, t) {
		Qc({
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
		d !== "PRE_DRAG" && (n(), d !== "PRE_DRAG" && X(!1)), r.dispatch(Na(e.liftActionArgs)), d = "DRAGGING";
		function i(t, i) {
			if (i === void 0 && (i = { shouldBlockNextClick: !1 }), e.cleanup(), i.shouldBlockNextClick) {
				var a = tr(window, [{
					eventName: "click",
					fn: Zc,
					options: {
						once: !0,
						passive: !1,
						capture: !0
					}
				}]);
				setTimeout(a);
			}
			n(), r.dispatch(Xa({ reason: t }));
		}
		return J({
			isActive: function() {
				return Qc({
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
		var t = Wn(function(e) {
			h(function() {
				return Ba({ client: e });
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
				clientSelection: Hc(l),
				movementMode: "SNAP"
			},
			cleanup: $n,
			actions: {
				moveUp: function() {
					return h(Ua);
				},
				moveRight: function() {
					return h(Ga);
				},
				moveDown: function() {
					return h(Wa);
				},
				moveLeft: function() {
					return h(Ka);
				}
			}
		});
	}
	function y() {
		Qc({
			expected: "PRE_DRAG",
			phase: d,
			isLockActive: p,
			shouldWarn: !0
		}) && t.release();
	}
	return {
		isActive: function() {
			return Qc({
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
var tl = [
	Dc,
	Mc,
	Rc
];
function nl(e) {
	var t = e.contextId, n = e.store, r = e.registry, i = e.customSensors, a = e.enableDefaultSensors, o = [].concat(a ? tl : [], i || []), s = p(function() {
		return ac();
	})[0], c = Y(function(e, t) {
		e.isDragging && !t.isDragging && s.tryAbandon();
	}, [s]);
	Ls(function() {
		var e = n.getState();
		return n.subscribe(function() {
			var t = n.getState();
			c(e, t), e = t;
		});
	}, [
		s,
		n,
		c
	]), Ls(function() {
		return s.tryAbandon;
	}, [s.tryAbandon]);
	for (var l = Y(function(e) {
		return $c({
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
		return el({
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
		return Yc(t, e);
	}, [t]), f = Y(function(e) {
		var t = r.draggable.findById(e);
		return t ? t.options : null;
	}, [r.draggable]), m = Y(function() {
		s.isClaimed() && (s.tryAbandon(), n.getState().phase !== "IDLE" && n.dispatch(qa()));
	}, [s, n]), h = Y(s.isClaimed, [s]), g = Tn(function() {
		return {
			canGetLock: l,
			tryGetLock: u,
			findClosestDraggableId: d,
			findOptionsForDraggable: f,
			tryReleaseLock: m,
			isLockClaimed: h
		};
	}, [
		l,
		u,
		d,
		f,
		m,
		h
	]), _ = 0; _ < o.length; _++) o[_](g);
}
var rl = function(e) {
	return {
		onBeforeCapture: e.onBeforeCapture,
		onBeforeDragStart: e.onBeforeDragStart,
		onDragStart: e.onDragStart,
		onDragEnd: e.onDragEnd,
		onDragUpdate: e.onDragUpdate
	};
};
function il(e) {
	return !e.current && X(!1), e.current;
}
function al(e) {
	var t = e.contextId, n = e.setCallbacks, r = e.sensors, i = e.nonce, a = e.dragHandleUsageInstructions, o = f(null), c = ic(e), l = Y(function() {
		return rl(c.current);
	}, [c]), u = Zs(t), d = nc({
		contextId: t,
		text: a
	}), p = Bs(t, i), h = Y(function(e) {
		il(o).dispatch(e);
	}, []), g = Tn(function() {
		return yn({
			publishWhileDragging: Fa,
			updateDroppableScroll: La,
			updateDroppableIsEnabled: Ra,
			updateDroppableIsCombineEnabled: za,
			collectionStarting: Ia
		}, h);
	}, [h]), _ = Ks(), v = Tn(function() {
		return Xo(_, g);
	}, [_, g]), y = Tn(function() {
		return Ds(J({
			scrollWindow: Qo,
			scrollDroppable: v.scrollDroppable
		}, yn({ move: Ba }, h)));
	}, [v.scrollDroppable, h]), b = Ws(t), x = Tn(function() {
		return Vo({
			announce: u,
			autoScroller: y,
			dimensionMarshal: v,
			focusMarshal: b,
			getResponders: l,
			styleMarshal: p
		});
	}, [
		u,
		y,
		v,
		b,
		l,
		p
	]);
	o.current = x;
	var S = Y(function() {
		var e = il(o);
		e.getState().phase !== "IDLE" && e.dispatch(qa());
	}, []), C = Y(function() {
		var e = il(o).getState();
		return e.isDragging || e.phase === "DROP_ANIMATING";
	}, []);
	n(Tn(function() {
		return {
			isDragging: C,
			tryAbort: S
		};
	}, [C, S]));
	var w = Y(function(e) {
		return Zo(il(o).getState(), e);
	}, []), T = Y(function() {
		return $i(il(o).getState());
	}, []), E = Tn(function() {
		return {
			marshal: v,
			focus: b,
			contextId: t,
			canLift: w,
			isMovementAllowed: T,
			dragHandleUsageInstructionsId: d,
			registry: _
		};
	}, [
		t,
		v,
		d,
		b,
		w,
		T,
		_
	]);
	return nl({
		contextId: t,
		store: x,
		registry: _,
		customSensors: r,
		enableDefaultSensors: e.enableDefaultSensors !== !1
	}), s(function() {
		return S;
	}, [S]), m.createElement(rc.Provider, { value: E }, m.createElement(Ne, {
		context: qs,
		store: x
	}, e.children));
}
var ol = 0;
function sl() {
	return Tn(function() {
		return "" + ol++;
	}, []);
}
function cl(e) {
	var t = sl(), n = e.dragHandleUsageInstructions || pr.dragHandleUsageInstructions;
	return m.createElement(ar, null, function(r) {
		return m.createElement(al, {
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
var ll = function(e) {
	return function(t) {
		return e === t;
	};
}, ul = ll("scroll"), dl = ll("auto"), fl = function(e, t) {
	return t(e.overflowX) || t(e.overflowY);
}, pl = function(e) {
	var t = window.getComputedStyle(e), n = {
		overflowX: t.overflowX,
		overflowY: t.overflowY
	};
	return fl(n, ul) || fl(n, dl);
}, ml = function() {
	return !1;
}, hl = function e(t) {
	return t == null ? null : t === document.body ? ml() ? t : null : t === document.documentElement ? null : pl(t) ? t : e(t.parentElement);
}, gl = (function(e) {
	return {
		x: e.scrollLeft,
		y: e.scrollTop
	};
}), _l = function e(t) {
	return t ? window.getComputedStyle(t).position === "fixed" || e(t.parentElement) : !1;
}, vl = (function(e) {
	return {
		closestScrollable: hl(e),
		isFixedOnPage: _l(e)
	};
}), yl = (function(e) {
	var t = e.descriptor, n = e.isEnabled, r = e.isCombineEnabled, i = e.isFixedOnPage, a = e.direction, o = e.client, s = e.page, c = e.closest, l = function() {
		if (!c) return null;
		var e = c.scrollSize, t = c.client, n = Wo({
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
					value: mr,
					displacement: mr
				}
			}
		};
	}(), u = a === "vertical" ? Qr : $r;
	return {
		descriptor: t,
		isCombineEnabled: r,
		isFixedOnPage: i,
		axis: u,
		isEnabled: n,
		client: o,
		page: s,
		frame: l,
		subject: Ar({
			page: s,
			withPlaceholder: null,
			axis: u,
			frame: l
		})
	};
}), bl = function(e, t) {
	var n = zn(e);
	if (!t || e !== t) return n;
	var r = n.paddingBox.top - t.scrollTop, i = n.paddingBox.left - t.scrollLeft, a = r + t.scrollHeight;
	return Nn({
		borderBox: kn({
			top: r,
			right: i + t.scrollWidth,
			bottom: a,
			left: i
		}, n.border),
		margin: n.margin,
		border: n.border,
		padding: n.padding
	});
}, xl = (function(e) {
	var t = e.ref, n = e.descriptor, r = e.env, i = e.windowScroll, a = e.direction, o = e.isDropDisabled, s = e.isCombineEnabled, c = e.shouldClipSubject, l = r.closestScrollable, u = bl(t, l), d = Ln(u, i), f = function() {
		if (!l) return null;
		var e = zn(l), t = {
			scrollHeight: l.scrollHeight,
			scrollWidth: l.scrollWidth
		};
		return {
			client: e,
			page: Ln(e, i),
			scroll: gl(l),
			scrollSize: t,
			shouldClipSubject: c
		};
	}();
	return yl({
		descriptor: n,
		isEnabled: !o,
		isCombineEnabled: s,
		isFixedOnPage: r.isFixedOnPage,
		direction: a,
		client: u,
		page: d,
		closest: f
	});
}), Sl = { passive: !1 }, Cl = { passive: !0 }, wl = (function(e) {
	return e.shouldPublishImmediately ? Sl : Cl;
});
function Tl(e) {
	var t = o(e);
	return !t && X(!1), t;
}
var El = function(e) {
	return e && e.env.closestScrollable || null;
};
function Dl(e) {
	var t = f(null), n = Tl(rc), r = ec("droppable"), i = n.registry, a = n.marshal, o = ic(e), s = Tn(function() {
		return {
			id: e.droppableId,
			type: e.type,
			mode: e.mode
		};
	}, [
		e.droppableId,
		e.mode,
		e.type
	]), c = f(s), l = Tn(function() {
		return Un(function(e, n) {
			!t.current && X(!1);
			var r = {
				x: e,
				y: n
			};
			a.updateDroppableScroll(s.id, r);
		});
	}, [s.id, a]), u = Y(function() {
		var e = t.current;
		return !e || !e.env.closestScrollable ? mr : gl(e.env.closestScrollable);
	}, []), d = Y(function() {
		var e = u();
		l(e.x, e.y);
	}, [u, l]), p = Tn(function() {
		return Wn(d);
	}, [d]), m = Y(function() {
		var e = t.current, n = El(e);
		!(e && n) && X(!1), e.scrollOptions.shouldPublishImmediately ? d() : p();
	}, [p, d]), h = Y(function(e, r) {
		t.current && X(!1);
		var i = o.current, a = i.getDroppableRef();
		!a && X(!1);
		var c = vl(a), l = {
			ref: a,
			descriptor: s,
			env: c,
			scrollOptions: r
		};
		t.current = l;
		var u = xl({
			ref: a,
			descriptor: s,
			env: c,
			windowScroll: e,
			direction: i.direction,
			isDropDisabled: i.isDropDisabled,
			isCombineEnabled: i.isCombineEnabled,
			shouldClipSubject: !i.ignoreContainerClipping
		}), d = c.closestScrollable;
		return d && (d.setAttribute(Ms.contextId, n.contextId), d.addEventListener("scroll", m, wl(l.scrollOptions))), u;
	}, [
		n.contextId,
		s,
		m,
		o
	]), g = Y(function() {
		var e = t.current, n = El(e);
		return !(e && n) && X(!1), gl(n);
	}, []), _ = Y(function() {
		var e = t.current;
		!e && X(!1);
		var n = El(e);
		t.current = null, n && (p.cancel(), n.removeAttribute(Ms.contextId), n.removeEventListener("scroll", m, wl(e.scrollOptions)));
	}, [m, p]), v = Y(function(e) {
		var n = t.current;
		!n && X(!1);
		var r = El(n);
		!r && X(!1), r.scrollTop += e.y, r.scrollLeft += e.x;
	}, []), y = Tn(function() {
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
	]), b = Tn(function() {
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
	Ls(function() {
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
	]), Ls(function() {
		t.current && a.updateDroppableIsEnabled(c.current.id, !e.isDropDisabled);
	}, [e.isDropDisabled, a]), Ls(function() {
		t.current && a.updateDroppableIsCombineEnabled(c.current.id, e.isCombineEnabled);
	}, [e.isCombineEnabled, a]);
}
function Ol() {}
var kl = {
	width: 0,
	height: 0,
	margin: Er
}, Al = function(e) {
	var t = e.isAnimatingOpenOnMount, n = e.placeholder, r = e.animate;
	return t || r === "close" ? kl : {
		height: n.client.borderBox.height,
		width: n.client.borderBox.width,
		margin: n.client.margin
	};
}, jl = function(e) {
	var t = e.isAnimatingOpenOnMount, n = e.placeholder, r = e.animate, i = Al({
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
		transition: r === "none" ? null : ao.placeholder
	};
};
function Ml(e) {
	var t = f(null), n = Y(function() {
		t.current &&= (clearTimeout(t.current), null);
	}, []), r = e.animate, i = e.onTransitionEnd, a = e.onClose, o = e.contextId, c = p(e.animate === "open"), l = c[0], u = c[1];
	s(function() {
		return l ? r === "open" ? t.current ? Ol : (t.current = setTimeout(function() {
			t.current = null, u(!1);
		}), n) : (n(), u(!1), Ol) : Ol;
	}, [
		r,
		l,
		n
	]);
	var d = Y(function(e) {
		e.propertyName === "height" && (i(), r === "close" && a());
	}, [
		r,
		a,
		i
	]), h = jl({
		isAnimatingOpenOnMount: l,
		animate: e.animate,
		placeholder: e.placeholder
	});
	return m.createElement(e.placeholder.tagName, {
		style: h,
		"data-rbd-placeholder-context-id": o,
		onTransitionEnd: d,
		ref: e.innerRef
	});
}
var Nl = m.memo(Ml), Pl = m.createContext(null), Fl = function(e) {
	an(t, e);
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
}(m.PureComponent), Il = {
	dragging: 5e3,
	dropAnimating: 4500
}, Ll = function(e, t) {
	return t ? ao.drop(t.duration) : e ? ao.snap : ao.fluid;
}, Rl = function(e, t) {
	return e ? t ? no.opacity.drop : no.opacity.combining : null;
}, zl = function(e) {
	return e.forceShouldAnimate == null ? e.mode === "SNAP" : e.forceShouldAnimate;
};
function Bl(e) {
	var t = e.dimension.client, n = e.offset, r = e.combineWith, i = e.dropping, a = !!r, o = zl(e), s = !!i, c = s ? so.drop(n, a) : so.moveTo(n);
	return {
		position: "fixed",
		top: t.marginBox.top,
		left: t.marginBox.left,
		boxSizing: "border-box",
		width: t.borderBox.width,
		height: t.borderBox.height,
		transition: Ll(o, i),
		transform: c,
		opacity: Rl(a, s),
		zIndex: s ? Il.dropAnimating : Il.dragging,
		pointerEvents: "none"
	};
}
function Vl(e) {
	return {
		transform: so.moveTo(e.offset),
		transition: e.shouldAnimateDisplacement ? null : "none"
	};
}
function Hl(e) {
	return e.type === "DRAGGING" ? Bl(e) : Vl(e);
}
function Ul(e, t, n) {
	n === void 0 && (n = mr);
	var r = window.getComputedStyle(t), i = Rn(t.getBoundingClientRect(), r), a = Ln(i, n);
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
function Wl(e) {
	var t = ec("draggable"), n = e.descriptor, r = e.registry, i = e.getDraggableRef, a = e.canDragInteractiveElements, o = e.shouldRespectForcePress, s = e.isEnabled, c = Tn(function() {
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
		return !t && X(!1), Ul(n, t, e);
	}, [n, i]), u = Tn(function() {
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
	]), d = f(u), p = f(!0);
	Ls(function() {
		return r.draggable.register(d.current), function() {
			return r.draggable.unregister(d.current);
		};
	}, [r.draggable]), Ls(function() {
		if (p.current) p.current = !1;
		else {
			var e = d.current;
			d.current = u, r.draggable.update(u, e);
		}
	}, [u, r.draggable]);
}
function Gl(e) {
	e.preventDefault();
}
function Kl(e) {
	var t = f(null), n = Y(function(e) {
		t.current = e;
	}, []), r = Y(function() {
		return t.current;
	}, []), i = Tl(rc), a = i.contextId, o = i.dragHandleUsageInstructionsId, s = i.registry, c = Tl(Pl), l = c.type, u = c.droppableId, d = Tn(function() {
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
	v || Wl(Tn(function() {
		return {
			descriptor: d,
			registry: s,
			getDraggableRef: r,
			canDragInteractiveElements: _,
			shouldRespectForcePress: g,
			isEnabled: h
		};
	}, [
		d,
		s,
		r,
		_,
		g,
		h
	]));
	var x = Tn(function() {
		return h ? {
			tabIndex: 0,
			role: "button",
			"aria-describedby": o,
			"data-rbd-drag-handle-draggable-id": m,
			"data-rbd-drag-handle-context-id": a,
			draggable: !1,
			onDragStart: Gl
		} : null;
	}, [
		a,
		o,
		m,
		h
	]), S = Y(function(e) {
		y.type === "DRAGGING" && y.dropping && e.propertyName === "transform" && b();
	}, [b, y]), C = Tn(function() {
		return {
			innerRef: n,
			draggableProps: {
				"data-rbd-draggable-context-id": a,
				"data-rbd-draggable-id": m,
				style: Hl(y),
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
	]), w = Tn(function() {
		return {
			draggableId: d.id,
			type: d.type,
			source: {
				index: d.index,
				droppableId: d.droppableId
			}
		};
	}, [
		d.droppableId,
		d.id,
		d.index,
		d.type
	]);
	return p(C, y.snapshot, w);
}
var ql = (function(e, t) {
	return e === t;
}), Jl = (function(e) {
	var t = e.combine, n = e.destination;
	return n ? n.droppableId : t ? t.droppableId : null;
}), Yl = function(e) {
	return e.combine ? e.combine.draggableId : null;
}, Xl = function(e) {
	return e.at && e.at.type === "COMBINE" ? e.at.combine.draggableId : null;
};
function Zl() {
	var e = Un(function(e, t) {
		return {
			x: e,
			y: t
		};
	}), t = Un(function(e, t, n, r, i) {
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
	}), n = Un(function(e, n, r, i, a, o, s) {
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
			var a = r.current.client.offset, o = r.dimensions.draggables[i.draggableId], s = Xi(r.impact), c = Xl(r.impact), l = r.forceShouldAnimate;
			return n(e(a.x, a.y), r.movementMode, o, i.isClone, s, c, l);
		}
		if (r.phase === "DROP_ANIMATING") {
			var u = r.completed;
			if (u.result.draggableId !== i.draggableId) return null;
			var d = i.isClone, f = r.dimensions.draggables[i.draggableId], p = u.result, m = p.mode, h = Jl(p), g = Yl(p), _ = {
				duration: r.dropDuration,
				curve: to.drop,
				moveTo: r.newHomeClientOffset,
				opacity: g ? no.opacity.drop : null,
				scale: g ? no.scale.drop : null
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
function Ql(e) {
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
var $l = { mapped: {
	type: "SECONDARY",
	offset: mr,
	combineTargetFor: null,
	shouldAnimateDisplacement: !0,
	snapshot: Ql(null)
} };
function eu() {
	var e = Un(function(e, t) {
		return {
			x: e,
			y: t
		};
	}), t = Un(Ql), n = Un(function(e, n, r) {
		return n === void 0 && (n = null), { mapped: {
			type: "SECONDARY",
			offset: e,
			combineTargetFor: n,
			shouldAnimateDisplacement: r,
			snapshot: t(n)
		} };
	}), r = function(e) {
		return e ? n(mr, e, !0) : null;
	}, i = function(t, i, a, o) {
		var s = a.displaced.visible[t], c = !!(o.inVirtualList && o.effected[t]), l = Hr(a), u = l && l.draggableId === t ? i : null;
		if (!s) {
			if (!c) return r(u);
			if (a.displaced.invisible[t]) return null;
			var d = vr(o.displacedBy.point);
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
var tu = Pe(function() {
	var e = Zl(), t = eu();
	return function(n, r) {
		return e(n, r) || t(n, r) || $l;
	};
}, { dropAnimationFinished: Qa }, null, {
	context: qs,
	pure: !0,
	areStatePropsEqual: ql
})(Kl);
function nu(e) {
	return Tl(Pl).isUsingCloneFor === e.draggableId && !e.isClone ? null : m.createElement(tu, e);
}
function ru(e) {
	var t = typeof e.isDragDisabled != "boolean" || !e.isDragDisabled, n = !!e.disableInteractiveElementBlocking, r = !!e.shouldRespectForcePress;
	return m.createElement(nu, J({}, e, {
		isClone: !1,
		isEnabled: t,
		canDragInteractiveElements: n,
		shouldRespectForcePress: r
	}));
}
function iu(e) {
	var t = o(rc);
	!t && X(!1);
	var n = t.contextId, r = t.isMovementAllowed, i = f(null), a = f(null), s = e.children, c = e.droppableId, l = e.type, u = e.mode, d = e.direction, p = e.ignoreContainerClipping, h = e.isDropDisabled, g = e.isCombineEnabled, _ = e.snapshot, v = e.useClone, y = e.updateViewportMaxScroll, b = e.getContainerForClone, x = Y(function() {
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
		r() && y({ maxScroll: Ko() });
	}, [r, y]);
	Dl({
		droppableId: c,
		type: l,
		mode: u,
		direction: d,
		isDropDisabled: h,
		isCombineEnabled: g,
		ignoreContainerClipping: p,
		getDroppableRef: x
	});
	var T = m.createElement(Fl, {
		on: e.placeholder,
		shouldAnimate: e.shouldAnimatePlaceholder
	}, function(e) {
		var t = e.onClose, r = e.data, i = e.animate;
		return m.createElement(Nl, {
			placeholder: r,
			onClose: t,
			innerRef: C,
			animate: i,
			contextId: n,
			onTransitionEnd: w
		});
	}), E = Tn(function() {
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
	]), D = v ? v.dragging.draggableId : null, O = Tn(function() {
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
		var e = v.dragging, t = v.render, n = m.createElement(nu, {
			draggableId: e.draggableId,
			index: e.source.index,
			isClone: !0,
			isEnabled: !0,
			shouldRespectForcePress: !1,
			canDragInteractiveElements: !0
		}, function(n, r) {
			return t(n, r, e);
		});
		return Le.createPortal(n, b());
	}
	return m.createElement(Pl.Provider, { value: O }, s(E, _), k());
}
var au = function(e, t) {
	return e === t.droppable.type;
}, ou = function(e, t) {
	return t.draggables[e.draggable.id];
}, su = function() {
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
	}, t = J({}, e, { shouldAnimatePlaceholder: !1 }), n = Un(function(e) {
		return {
			draggableId: e.id,
			type: e.type,
			source: {
				index: e.index,
				droppableId: e.droppableId
			}
		};
	}), r = Un(function(r, i, a, o, s, c) {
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
			if (!au(o, l)) return t;
			var u = ou(l, n.dimensions), d = Xi(n.impact) === a;
			return r(a, s, d, d, u, c);
		}
		if (n.phase === "DROP_ANIMATING") {
			var f = n.completed;
			if (!au(o, f.critical)) return t;
			var p = ou(f.critical, n.dimensions);
			return r(a, s, Jl(f.result) === a, Xi(f.impact) === a, p, c);
		}
		if (n.phase === "IDLE" && n.completed && !n.shouldFlush) {
			var m = n.completed;
			if (!au(o, m.critical)) return t;
			var h = Xi(m.impact) === a, g = !!(m.impact.at && m.impact.at.type === "COMBINE"), _ = m.critical.droppable.id === a;
			return h ? g ? e : t : _ ? e : t;
		}
		return t;
	};
}, cu = { updateViewportMaxScroll: Ha };
function lu() {
	return !document.body && X(!1), document.body;
}
var uu = {
	mode: "standard",
	type: "DEFAULT",
	direction: "vertical",
	isDropDisabled: !1,
	isCombineEnabled: !1,
	ignoreContainerClipping: !1,
	renderClone: null,
	getContainerForClone: lu
}, du = Pe(su, cu, null, {
	context: qs,
	pure: !0,
	areStatePropsEqual: ql
})(iu);
du.defaultProps = uu;
// ../node_modules/@craftercms/studio-ui/hooks/useActiveSiteId.js
function fu() {
	return Ie((e) => e.sites.active);
}
// ../node_modules/@craftercms/studio-ui/state/actions/dialogs.js
var pu = /*#__PURE__*/ Ve("SHOW_HISTORY_DIALOG"), mu = /*#__PURE__*/ Ve("SHOW_PUBLISH_DIALOG"), hu = /*#__PURE__*/ Ve("CLOSE_PUBLISH_DIALOG"), gu = /*#__PURE__*/ Ve("SHOW_DEPENDENCIES_DIALOG"), _u = /*#__PURE__*/ Ve("SHOW_REJECT_DIALOG"), vu = /*#__PURE__*/ Ve("CLOSE_REJECT_DIALOG"), yu = /*#__PURE__*/ Ve("SHOW_EDIT_DIALOG"), bu = /*#__PURE__*/ Ve("SHOW_PREVIEW_DIALOG"), xu = /*#__PURE__*/ Ve("UPDATE_PREVIEW_DIALOG"), Su = /*#__PURE__*/ Ve("BATCH_ACTIONS"), Cu = "/studio/api/2/plugin/script/plugins/de/xima/craftercms/plugin/crafterwf", wu = "INTERNAL_ERROR";
function Tu(e) {
	let t = e;
	return typeof t?.code == "string" && typeof t?.status == "number";
}
function Eu(e, t, n = {}) {
	return Ke(Ou(e, t, n)).pipe(Ge((e) => e.response?.result), We((e) => Ue(() => ku(e))));
}
function Du(e, t, n) {
	return qe(Ou(e, t, {}), n).pipe(Ge((e) => e.response?.result), We((e) => Ue(() => ku(e))));
}
function Ou(e, t, n) {
	let r = new URLSearchParams({ siteId: e });
	return Object.entries(n).forEach(([e, t]) => {
		t != null && r.append(e, String(t));
	}), `${Cu}/${t}.json?${r.toString()}`;
}
function ku(e) {
	let t = e, n = typeof t?.status == "number" ? t.status : 0, r = t?.response?.result?.error;
	return !r || typeof r.code != "string" ? {
		status: n,
		code: wu,
		params: {},
		requestId: null
	} : {
		status: n,
		code: r.code,
		params: r.params && typeof r.params == "object" ? r.params : {},
		requestId: typeof r.requestId == "string" ? r.requestId : null
	};
}
// src/stepActions.ts
var Au = "none", ju = "remove_package", Mu = "__none__", Nu = W({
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
}), Pu = [{
	value: "publish_staging",
	label: Nu.publishStaging,
	requiresStaging: !0
}, {
	value: "publish_live",
	label: Nu.publishLive
}], Fu = [{
	value: "remove_package",
	label: Nu.removePackage
}], Iu = [
	{
		value: "none",
		label: Nu.none
	},
	...Pu,
	...Fu
], Lu = new Set([...Pu, ...Fu].map((e) => e.value));
function Ru(e) {
	let t = typeof e == "string" ? e.trim() : "";
	return Lu.has(t) ? t : "none";
}
function zu(e) {
	return Ru(e) !== "none";
}
function Bu(e) {
	let t = Ru(e);
	return t !== "none" && t !== "remove_package";
}
function Vu(e) {
	return Ru(e) === ju;
}
function Hu(e, t) {
	let n = Ru(e);
	if (n === "none") return null;
	let r = Iu.find((e) => e.value === n)?.label;
	return r ? t(r) : n;
}
function Uu(e, t) {
	let n = Hu(e, t);
	return n ? [n] : [];
}
// src/api/pluginErrorMessages.ts
var Z = W({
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
}), Wu = {
	MISSING_PARAMETER: Z.MISSING_PARAMETER,
	INVALID_PARAMETER: Z.INVALID_PARAMETER,
	PACKAGE_NOT_FOUND: Z.PACKAGE_NOT_FOUND,
	ATTACHMENT_NOT_FOUND: Z.ATTACHMENT_NOT_FOUND,
	COMMENT_NOT_FOUND: Z.COMMENT_NOT_FOUND,
	NOTIFICATION_NOT_FOUND: Z.NOTIFICATION_NOT_FOUND,
	WORKFLOW_NOT_FOUND: Z.WORKFLOW_NOT_FOUND,
	WORKFLOW_HAS_PACKAGES: Z.WORKFLOW_HAS_PACKAGES,
	STEP_NOT_FOUND: Z.STEP_NOT_FOUND,
	ADD_PACKAGE_NOT_ALLOWED: Z.ADD_PACKAGE_NOT_ALLOWED,
	NOT_RESPONSIBLE_FOR_STEP: Z.NOT_RESPONSIBLE_FOR_STEP,
	RECYCLE_BIN_ACCESS_DENIED: Z.RECYCLE_BIN_ACCESS_DENIED,
	RECYCLE_BIN_CONTENT_DENIED: Z.RECYCLE_BIN_CONTENT_DENIED,
	RECYCLE_BIN_ITEM_NOT_FOUND: Z.RECYCLE_BIN_ITEM_NOT_FOUND,
	CONTENT_NOT_FOUND: Z.CONTENT_NOT_FOUND,
	RECYCLE_BIN_ITEM_NOT_BINNED: Z.RECYCLE_BIN_ITEM_NOT_BINNED,
	RECYCLE_BIN_ALREADY_BINNED: Z.RECYCLE_BIN_ALREADY_BINNED,
	RESTORE_PATH_TAKEN: Z.RESTORE_PATH_TAKEN,
	BINNED_CONTENT_MISSING: Z.BINNED_CONTENT_MISSING,
	STEP_ACTION_STAGING_DISABLED: Z.STEP_ACTION_STAGING_DISABLED,
	STEP_ACTION_NO_CONTENT: Z.STEP_ACTION_NO_CONTENT,
	STEP_ACTION_PUBLISH_NOT_PERMITTED: Z.STEP_ACTION_PUBLISH_NOT_PERMITTED,
	STEP_ACTION_PUBLISH_FAILED: Z.STEP_ACTION_PUBLISH_FAILED,
	STEP_ACTION_INVALID_SUCCESS_STEP: Z.STEP_ACTION_INVALID_SUCCESS_STEP,
	STEP_ACTION_REMOVE_FAILED: Z.STEP_ACTION_REMOVE_FAILED,
	STEP_ACTION_LOOP: Z.STEP_ACTION_LOOP,
	STEP_ACTION_FAILED: Z.STEP_ACTION_FAILED,
	MOVE_TRANSITION_NOT_ALLOWED: Z.MOVE_TRANSITION_NOT_ALLOWED,
	MOVE_CONTENT_NOT_ALLOWED: Z.MOVE_CONTENT_NOT_ALLOWED,
	NO_WORKFLOW: Z.NO_WORKFLOW,
	SCHEMA_NOT_READY: Z.SCHEMA_NOT_READY,
	SCHEMA_PRIVILEGES_MISSING: Z.SCHEMA_PRIVILEGES_MISSING,
	SCHEMA_MIGRATION_LOCKED: Z.SCHEMA_MIGRATION_LOCKED
}, Gu = Z.NOT_RESPONSIBLE_FOR_STEP, Ku = Z.MOVE_TRANSITION_NOT_ALLOWED, qu = Z.MOVE_CONTENT_NOT_ALLOWED;
function Ju(e, t) {
	return !Wu[e.code] && e.requestId ? t(Z.unknown, { requestId: e.requestId }) : Yu(e.code, e.params, t);
}
function Yu(e, t, n) {
	let r = Wu[e];
	return r ? n(r, t) : n(Z[wu]);
}
// src/stepRules.ts
function Xu() {
	return {
		mode: "all",
		pathPatterns: [],
		contentTypes: []
	};
}
function Zu(e) {
	let t = e.trim();
	return t.startsWith("/") ? t : `/${t}`;
}
function Qu(e, t) {
	let n = Zu(e), r = t.trim();
	if (!r) return !1;
	if (r === "*" || r === "**" || r === "/*") return !0;
	let i = Zu(r);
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
function $u(e, t) {
	return t.some((t) => Qu(e, t));
}
function ed(e, t) {
	return e === t || e.endsWith(t);
}
function td(e) {
	return (e?.length ?? 0) > 0;
}
function nd(e, t) {
	if (!td(e)) return !1;
	let n = new Set(t.map((e) => e.toLowerCase()));
	return e.some((e) => n.has(e.toLowerCase()));
}
function rd(e, t, n) {
	if ((e?.mode ?? "all") === "all") return { allowed: !0 };
	let r = e?.pathPatterns ?? [], i = e?.contentTypes ?? [];
	if (!r.length && !i.length || !t.length) return { allowed: !0 };
	for (let e = 0; e < t.length; e += 1) {
		let a = t[e], o = n[e] || "", s = r.length ? $u(a, r) : !1, c = i.length && o ? i.some((e) => ed(o, e)) : !1;
		if (!s && !c) return {
			allowed: !1,
			message: qu,
			values: { contentPath: a }
		};
	}
	return { allowed: !0 };
}
function id(e, t, n) {
	return rd(e, t, n);
}
function ad(e) {
	let t = e ?? Xu();
	return t.mode === "any" && (t.pathPatterns.length > 0 || t.contentTypes.length > 0);
}
// src/api/workflowApi.ts
var od = W({
	stepActionReverted: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowApi.stepActionReverted",
		defaultMessage: "The package is back in step “{stepName}”."
	},
	stepActionRevertedToPreviousStep: {
		id: "de.xima.craftercms.plugin.crafterwf.workflowApi.stepActionRevertedToPreviousStep",
		defaultMessage: "The package is back in the previous step."
	}
});
function sd(e) {
	return e ? {
		mode: e.mode === "any" ? "any" : "all",
		pathPatterns: e.pathPatterns ?? [],
		contentTypes: e.contentTypes ?? []
	} : Xu();
}
function cd(e, t, n) {
	let r = e.transitionStepIds ?? [];
	return r.length ? r.includes(t) ? { allowed: !0 } : {
		allowed: !1,
		message: n(Ku)
	} : { allowed: !0 };
}
function ld(e, t, n, r, i) {
	if (!e || e.id === t.id) return { allowed: !0 };
	if (td(e.responsibleRoles) && !nd(e.responsibleRoles, r)) return {
		allowed: !1,
		message: i(Gu)
	};
	let a = cd(e, t.id, i);
	if (!a.allowed) return a;
	let o = ud(t, n, i);
	return o.blocked ? {
		allowed: !1,
		message: o.message
	} : { allowed: !0 };
}
function ud(e, t, n) {
	let r = id(sd(e.contentRule), t.contentPaths ?? [], t.contentTypes ?? []);
	return {
		blocked: !r.allowed,
		message: r.message ? n(r.message, r.values) : void 0
	};
}
function dd(e) {
	return {
		board: {
			id: e.workflow.id,
			name: e.workflow.name,
			url: null
		},
		currentUsername: e.currentUser?.username,
		currentUserRoles: e.currentUser?.roles ?? [],
		lists: e.workflowSteps.map((e) => {
			let t = sd(e.contentRule);
			return {
				id: e.id,
				name: e.name,
				color: e.color,
				actionType: Ru(e.actionType),
				allowAddPackage: e.allowAddPackage === !0,
				responsibleRoles: e.responsibleRoles ?? [],
				contentRule: t,
				transitionStepIds: e.transitionStepIds ?? [],
				cards: e.workflowPackages.map((e) => ({
					id: e.id,
					name: e.title,
					desc: e.description || "",
					dueOn: e.dueOn,
					createdBy: e.createdBy ?? null,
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
function fd(e, t) {
	return Eu(e, "workflow/board", { workflowId: t });
}
function pd(e, t, n, r, i) {
	return Du(e, "workflow-package/create", {
		workflowStepId: t,
		title: n,
		description: r,
		coverColor: i
	});
}
function md(e, t, n, r) {
	return Du(e, "workflow-package/move", {
		workflowPackageId: t,
		workflowStepId: n,
		index: r
	});
}
function hd(e, t, n = []) {
	if (e?.moveBlocked) return Yu(e.moveBlocked.code, e.moveBlocked.params, t);
	if (!e?.stepActionError) return null;
	let r = Yu(e.stepActionError.code, e.stepActionError.params, t);
	if (!e.reverted) return r;
	let i = n.find((t) => t.id === e.workflowStepId)?.name;
	return `${r} ${i ? t(od.stepActionReverted, { stepName: i }) : t(od.stepActionRevertedToPreviousStep)}`;
}
function gd(e, t, n) {
	return Du(e, "workflow-package/update-title", {
		workflowPackageId: t,
		title: n
	});
}
function _d(e, t, n) {
	return Du(e, "workflow-package/update-description", {
		workflowPackageId: t,
		description: n
	});
}
function vd(e, t, n) {
	return Du(e, "workflow-package/update-due-on", {
		workflowPackageId: t,
		dueOn: n
	});
}
function yd(e, t) {
	return Eu(e, "workflow-package/get", { workflowPackageId: t });
}
function bd(e, t, n) {
	return Eu(e, "workflow-package/details", {
		workflowPackageId: t,
		server: n
	});
}
function xd(e, t, n, r, i) {
	return Du(e, "workflow-package/attach-content", {
		workflowPackageId: t,
		contentPath: n,
		displayName: r,
		server: i
	});
}
function Sd(e, t, n) {
	return Du(e, "workflow-package/remove-attachment", {
		workflowPackageId: t,
		attachmentId: n
	});
}
var Cd = {
	WORKFLOW_PACKAGE: "workflow_package",
	CONTENT: "content"
};
function wd(e, t, n = !0, r = !1) {
	return Eu(e, "workflow-package/packages-by-content", {
		contentPath: t,
		includeResolved: n,
		includeArchived: r
	});
}
function Td(e, t, n, r = !0, i = !1) {
	return Eu(e, "comment/list", {
		targetType: t,
		targetId: n,
		includeResolved: r,
		includeArchived: i
	});
}
function Ed(e, t, n = !0, r = !1) {
	return Td(e, Cd.WORKFLOW_PACKAGE, t, n, r);
}
function Dd(e, t, n, r, i = []) {
	return Du(e, "comment/create", {
		targetType: t,
		targetId: n,
		body: r,
		mentionedUserIds: i
	});
}
function Od(e, t, n, r) {
	return Dd(e, Cd.WORKFLOW_PACKAGE, t, n, r);
}
function kd(e, t, n, r) {
	return Dd(e, Cd.CONTENT, t, n, r);
}
function Ad(e, t, n) {
	return Du(e, "comment/resolve", {
		commentId: t,
		resolved: n
	});
}
function jd(e, t, n) {
	return Du(e, "comment/archive", {
		commentId: t,
		archived: n
	});
}
// src/utils/showStudioErrorSnack.ts
var Md = "SHOW_SYSTEM_NOTIFICATION";
function Nd(e) {
	Fd(e, "error", 8e3);
}
function Pd(e) {
	Fd(e, "success", 5e3);
}
function Fd(e, t, n) {
	let r = e?.trim();
	if (!r) return;
	let i = window.craftercms, a = {
		type: Md,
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
// src/utils/attachmentUtils.ts
var Id = W({ attachment: {
	id: "de.xima.craftercms.plugin.crafterwf.attachmentUtils.attachment",
	defaultMessage: "Attachment"
} });
function Ld(e) {
	if (typeof e == "string") return Ld({ path: e });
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
function Rd(e) {
	return !!e?.startsWith("/static-assets/");
}
function zd(e) {
	if (!e || !e.trim()) return !1;
	let t = e.trim();
	return t !== "undefined" && t !== "null";
}
function Bd(e) {
	if (!zd(e)) return !1;
	let t = e.trim();
	return t.startsWith("/site/") || t.startsWith("/static-assets/");
}
function Vd(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	return e.forEach((e) => {
		if (!zd(e)) return;
		let r = e.trim();
		t.has(r) || (t.add(r), n.push(r));
	}), n;
}
function Hd(e) {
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
function Ud(e) {
	let t = Hd(e.url || "");
	return t && Rd(t) || t && zd(t) ? t : e.url || "#";
}
function Wd(e, t) {
	let n = e.name?.trim();
	if (n && n !== "undefined" && n !== "null") return n;
	let r = Hd(e.url || "");
	if (r) {
		let e = r.split("/").filter(Boolean);
		return e[e.length - 1] || r;
	}
	return e.url || t(Id.attachment);
}
// src/api/adminApi.ts
var Gd = {
	x: 0,
	y: 0,
	zoom: 1
};
function Kd(e) {
	if (!e || typeof e != "object") return null;
	let t = e, n = typeof t.x == "number" ? t.x : Number(t.x), r = typeof t.y == "number" ? t.y : Number(t.y), i = typeof t.zoom == "number" ? t.zoom : Number(t.zoom);
	return !Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(i) || i <= 0 ? null : {
		x: n,
		y: r,
		zoom: Math.min(1.75, Math.max(.5, i))
	};
}
function qd(e) {
	return Eu(e, "admin/schema/status");
}
function Jd(e) {
	return Du(e, "admin/schema/install", {});
}
function Yd(e) {
	return Eu(e, "admin/workflow/list");
}
function Xd(e, t) {
	return Eu(e, "admin/workflow/get", { workflowId: t });
}
function Zd(e) {
	return Eu(e, "admin/site-roles/list");
}
function Qd(e, t) {
	return Du(e, "admin/workflow/create", {
		name: t,
		withDefaultSteps: !0
	});
}
function $d(e, t) {
	return Du(e, "admin/workflow/delete", { workflowId: t });
}
function ef(e, t, n) {
	let r = n.createListeners ?? n.workflow.createListeners ?? [], i = n.editListeners ?? n.workflow.editListeners ?? [];
	return Du(e, "admin/workflow/save", {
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
function tf(e) {
	return Eu(e, "admin/publishing/targets");
}
// src/i18n/commonMessages.ts
var Q = W({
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
	unknownUser: {
		id: "de.xima.craftercms.plugin.crafterwf.common.unknownUser",
		defaultMessage: "Unknown"
	},
	unknownError: {
		id: "de.xima.craftercms.plugin.crafterwf.common.unknownError",
		defaultMessage: "Unknown Error. Check browser console."
	}
}), nf = "de.xima.craftercms.plugin.crafterwf", rf = "crafterwf", af = "index.js";
function of(e) {
	if (e?.trim()) return e.trim();
	if (typeof window > "u") return "";
	let t = new URLSearchParams(window.location.search), n = t.get("site") || t.get("crafterSite");
	if (n) return n;
	let r = window.location.hash.match(/[?&]site=([^&]+)/);
	return r?.[1] ? decodeURIComponent(r[1]) : lf();
}
function sf(e) {
	if (e) return Qe(e, "apps", rf, af, nf);
}
function cf(e, t) {
	let n = window.craftercms?.utils?.state?.createWidgetDescriptor;
	if (!n) return { id: e };
	let r = of(t), i = r ? sf(r) : void 0;
	return n(i ? {
		id: e,
		plugin: i
	} : { id: e });
}
function lf() {
	return (window.craftercms?.getStore?.()?.getState?.())?.sites?.active?.trim() ?? "";
}
// src/utils/openWorkflowBoard.ts
var uf = "de.xima.craftercms.plugin.crafterwf.board";
function df() {
	return window.craftercms.libs.ReduxToolkit.createAction("SHOW_WIDGET_DIALOG");
}
function ff(e, t, n, r) {
	e(df()({
		title: t,
		extraProps: {
			workflowId: n.workflowId,
			...n.openPackageId ? { openPackageId: n.openPackageId } : {}
		},
		widget: cf(uf, r)
	}));
}
function pf(e, t, n, r = Ze().formatMessage(Q.workflow)) {
	ff(e, r, {
		workflowId: t,
		openPackageId: n
	});
}
// src/utils/activeWorkflows.ts
var mf = "crafterwf:workflows-updated";
function hf() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(mf));
}
function gf(e, t) {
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
function _f() {
	return typeof window > "u" ? "" : `${window.location.protocol}//${window.location.hostname}${window.location.port ? `:${window.location.port}` : ""}`;
}
function vf(e, t) {
	let n = t.packages.length === 1 ? t.packages[0].workflowPackageId : void 0;
	ff(e, t.workflowName, {
		workflowId: t.workflowId,
		openPackageId: n
	});
}
function yf(e, t, n, r, i) {
	return new Promise((a, o) => {
		Xd(t, r.id).subscribe({
			next(s) {
				let c = s.steps ?? [];
				if (!c.length) {
					o(/* @__PURE__ */ Error("This workflow has no steps."));
					return;
				}
				let l = [...c].sort((e, t) => (e.position ?? 0) - (t.position ?? 0))[0], u = l?.id;
				u ? bf(t, n).then((s) => {
					pd(t, u, s, "", l.color || "blue").subscribe({
						next(l) {
							let u = l.id;
							if (!u) {
								o(/* @__PURE__ */ Error("Failed to create workflow package."));
								return;
							}
							let d = hd(l, i, c);
							d && Nd(d), l.removed ? (ff(e, r.name, { workflowId: r.id }), hf(), a()) : xd(t, u, n, s, _f()).subscribe({
								next() {
									ff(e, r.name, {
										workflowId: r.id,
										openPackageId: u
									}), hf(), a();
								},
								error(t) {
									console.error(t), ff(e, r.name, {
										workflowId: r.id,
										openPackageId: u
									}), hf(), o(t);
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
async function bf(e, t) {
	return zd(t) ? new Promise((n) => {
		Xe(e, t, { castAsDetailedItem: !0 }).subscribe({
			next(e) {
				n(Ld(e));
			},
			error() {
				n(Ld(t));
			}
		});
	}) : Ld(t);
}
// ../node_modules/@craftercms/studio-ui/hooks/useEnv.js
function xf() {
	return Ie((e) => e.env);
}
// ../node_modules/@craftercms/studio-ui/state/actions/preview.js
var Sf = /*#__PURE__*/ Ve("FETCH_GUEST_MODEL");
(/* @__PURE__ */ Ve("CONTENT_TYPE_DROP_TARGETS_RESPONSE")).type;
var Cf = /*#__PURE__*/ Ve("EDIT_MODE_CHANGED"), wf = W({
	loadContentFailed: {
		id: "de.xima.craftercms.plugin.crafterwf.studioItemPreview.loadContentFailed",
		defaultMessage: "// Error loading content: {message}"
	},
	unknownError: {
		id: "de.xima.craftercms.plugin.crafterwf.studioItemPreview.unknownError",
		defaultMessage: "Unknown error"
	}
});
function Tf(e) {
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
function Ef(e) {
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
function Df(e, t) {
	let { dispatch: n } = t, r = e.path;
	r && (n(Cf({ editMode: !1 })), n(Sf({ path: r })));
}
function Of(e, t) {
	let { dispatch: n, site: r, authoringBase: i, guestBase: a, formatMessage: o } = t, s = e.path, c = e.label || e.name || s, l = Tf(e);
	switch (e.mimeType?.includes("audio/") && (l = "Audio"), l) {
		case "Image":
			n(bu({
				type: "image",
				title: c,
				url: s
			}));
			break;
		case "Page":
			n(bu({
				type: "page",
				title: c,
				url: `${a}${ot(s)}?crafterCMSGuestDisabled=true`
			}));
			break;
		case "Component":
		case "Taxonomy":
			n(yu({
				site: r,
				path: s,
				authoringBase: i,
				readonly: !0
			}));
			break;
		case "Video":
			n(bu({
				type: "video",
				title: c,
				url: s
			}));
			break;
		case "Audio":
			n(bu({
				type: "audio",
				title: c,
				url: s,
				mimeType: e.mimeType
			}));
			break;
		case "Pdf":
			n(bu({
				type: "pdf",
				title: c,
				url: s
			}));
			break;
		default: {
			let t = "txt";
			t = l === "Template" ? "ftl" : l === "Groovy" ? "groovy" : l === "JavaScript" ? "javascript" : l === "CSS" ? "css" : Ef(e), n(bu({
				type: "editor",
				title: c,
				url: s,
				path: s,
				mode: t
			})), Je(r, s).subscribe({
				next: (e) => {
					n(xu({ content: e }));
				},
				error: (e) => {
					console.error("Failed to fetch content for preview:", e), n(xu({ content: o(wf.loadContentFailed, { message: e?.message || o(wf.unknownError) }) }));
				}
			});
			break;
		}
	}
}
// src/hooks/useStudioItemPreview.ts
function kf() {
	let e = Fe(), t = fu(), { authoringBase: n, guestBase: r } = xf(), { formatMessage: i } = G();
	return {
		previewItem: a((a) => {
			a?.path && t && Of(a, {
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
			zd(a) && t && Xe(t, a, { castAsDetailedItem: !0 }).subscribe({
				next(a) {
					Of(a, {
						dispatch: e,
						site: t,
						authoringBase: n,
						guestBase: r,
						formatMessage: i
					});
				},
				error() {
					Of({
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
			zd(a) && t && Xe(t, a, { castAsDetailedItem: !0 }).subscribe({
				next(a) {
					Df(a, {
						dispatch: e,
						site: t,
						authoringBase: n,
						guestBase: r,
						formatMessage: i
					});
				},
				error() {
					Df({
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
			a?.path && t && Df(a, {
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
// src/utils/sandboxItemStateUtils.ts
function Af(e) {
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
function jf(e) {
	return e ? !!(e.deleted || e.disabled || e.systemProcessing || e.locked || e.submittedToLive || e.submittedToStaging || e.submitted || e.scheduled || e.new || e.modified || e.publishing) : !1;
}
// src/utils/sandboxItemStateLabel.ts
var Mf = W({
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
}), Nf = {
	new: Mf.new,
	modified: Mf.modified,
	deleted: Mf.deleted,
	locked: Mf.locked,
	systemProcessing: Mf.systemProcessing,
	submitted: Mf.submitted,
	scheduled: Mf.scheduled,
	publishing: Mf.publishing,
	submittedToStaging: Mf.submittedToStaging,
	submittedToLive: Mf.submittedToLive,
	disabled: Mf.disabled
};
function Pf(e, t) {
	if (!e?.stateMap) return "";
	if (!jf(e.stateMap)) return e.stateMap.live ? t(Mf.live) : e.stateMap.staged ? t(Mf.staged) : t(Mf.unpublished);
	let n = Af(e.stateMap);
	return n ? n === "locked" && e.lockOwner?.username ? t(Mf.lockedBy, { username: e.lockOwner.username }) : t(Nf[n] ?? Mf.notInWorkflow) : t(Mf.notInWorkflow);
}
// ../node_modules/@craftercms/studio-ui/state/actions/versions.js
var Ff = /*#__PURE__*/ Ve("FETCH_ITEM_VERSIONS"), If = W({ untitled: {
	id: "de.xima.craftercms.plugin.crafterwf.studioItemActions.untitled",
	defaultMessage: "Untitled"
} });
function Lf(e, t) {
	t?.path && e(Su([Ff({
		item: t,
		rootPath: st(t.path)
	}), pu({})]));
}
function Rf(e, t) {
	t?.path && e(gu({
		item: t,
		rootPath: st(t.path)
	}));
}
function zf(e, t) {
	let n = e.internalName?.trim();
	if (n) return n;
	let r = e.label?.trim();
	if (r) return r;
	if (e.path) {
		let t = e.path.split("/").filter(Boolean);
		return t[t.length - 1] || e.path;
	}
	return t(If.untitled);
}
// src/components/AttachedContentItemRow.tsx
var Bf = {
	display: "inline-flex",
	alignItems: "center",
	flexShrink: 0,
	"& .MuiSvgIcon-root": { fontSize: "1.1rem" }
}, Vf = W({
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
}), Hf = ({ item: e, onRemove: t, showPath: n = !0, showSelectionCheckbox: r = !1, selectionChecked: i = !0, onSelectionChange: a }) => {
	let o = Fe(), { previewItem: s } = kf(), { formatMessage: c } = G(), l = zf(e, c), u = Pf(e, c), d = jf(e.stateMap) || e.systemType === "folder";
	return /* @__PURE__ */ q(D, {
		sx: {
			display: "flex",
			alignItems: "flex-start",
			gap: 1,
			py: .75,
			px: 1,
			minWidth: 0
		},
		children: [
			r ? /* @__PURE__ */ K(N, {
				size: "small",
				checked: i,
				onChange: (e, t) => a?.(t),
				inputProps: { "aria-label": c(Vf.selectItem, { itemName: l }) },
				sx: {
					p: .25,
					flexShrink: 0
				}
			}) : null,
			/* @__PURE__ */ K(D, {
				sx: Bf,
				children: /* @__PURE__ */ K(rt, {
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
					u ? /* @__PURE__ */ q(D, {
						sx: {
							display: "flex",
							alignItems: "center",
							gap: .75,
							minWidth: 0
						},
						children: [/* @__PURE__ */ K(D, {
							sx: Bf,
							children: K(d ? it : at, {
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
					/* @__PURE__ */ K(Ae, {
						title: c(Vf.preview),
						children: /* @__PURE__ */ K(B, {
							size: "small",
							"aria-label": c(Vf.previewItem),
							onClick: () => s(e),
							children: /* @__PURE__ */ K(nt, { fontSize: "small" })
						})
					}),
					/* @__PURE__ */ K(Ae, {
						title: c(Vf.history),
						children: /* @__PURE__ */ K(B, {
							size: "small",
							"aria-label": c(Vf.viewItemHistory),
							onClick: () => Lf(o, e),
							children: /* @__PURE__ */ K(tt, { fontSize: "small" })
						})
					}),
					/* @__PURE__ */ K(Ae, {
						title: c(Vf.dependencies),
						children: /* @__PURE__ */ K(B, {
							size: "small",
							"aria-label": c(Vf.viewItemDependencies),
							onClick: () => Rf(o, e),
							children: /* @__PURE__ */ K($e, { fontSize: "small" })
						})
					}),
					t ? /* @__PURE__ */ K(Ae, {
						title: c(Vf.remove),
						children: /* @__PURE__ */ K(B, {
							size: "small",
							"aria-label": c(Vf.removeItem),
							onClick: t,
							children: /* @__PURE__ */ K(et, { fontSize: "small" })
						})
					}) : null
				]
			})
		]
	});
}, Uf = W({
	refreshFeed: {
		id: "de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.refreshFeed",
		defaultMessage: "Refresh feed"
	},
	emptyFeed: {
		id: "de.xima.craftercms.plugin.crafterwf.contentAttachFeedPanel.emptyFeed",
		defaultMessage: "Nothing to show in this feed right now."
	}
}), Wf = ({ title: t, description: n, entries: r, loading: i, error: a, selectedPaths: o, onToggle: c, onRefresh: l }) => {
	let d = fu(), { formatMessage: f } = G(), [m, h] = p({}), g = u(() => r.map((e) => e.path).join("\0"), [r]);
	return s(() => {
		if (!d || r.length === 0) {
			h({});
			return;
		}
		let e = Vd(r.map((e) => e.path));
		e.length === 0 ? h({}) : Ye(d, e, { castAsDetailedItem: !0 }).subscribe({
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
	}, [g, d]), /* @__PURE__ */ q(D, {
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
			children: [/* @__PURE__ */ q(D, {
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
			}), l ? /* @__PURE__ */ K(Ae, {
				title: f(Q.refresh),
				children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
					size: "small",
					"aria-label": f(Uf.refreshFeed),
					onClick: l,
					disabled: i,
					children: /* @__PURE__ */ K(_, { fontSize: "small" })
				}) })
			}) : null]
		}), /* @__PURE__ */ K(D, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflowY: "auto"
			},
			children: i ? /* @__PURE__ */ K(D, {
				sx: {
					display: "flex",
					justifyContent: "center",
					py: 4
				},
				children: /* @__PURE__ */ K(F, { size: 28 })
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
				children: f(Uf.emptyFeed)
			}) : r.map((t, n) => {
				let r = o.includes(t.path);
				return /* @__PURE__ */ q(e.Fragment, { children: [n > 0 ? /* @__PURE__ */ K(z, {}) : null, /* @__PURE__ */ q(D, {
					sx: { px: .5 },
					children: [/* @__PURE__ */ K(Hf, {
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
						children: f(t.subtitle.message, t.subtitle.values)
					}) : null]
				})] }, t.path);
			})
		})]
	});
}, Gf = W({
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
}), Kf = ({ selectedPaths: t, onRemove: n }) => {
	let r = fu(), { formatMessage: i } = G(), [a, o] = p({}), [c, l] = p(!1), d = u(() => t.slice().sort().join("\0"), [t]);
	return s(() => {
		if (!r || t.length === 0) {
			o({}), l(!1);
			return;
		}
		let e = Vd(t);
		e.length === 0 ? (o({}), l(!1)) : (l(!0), Ye(r, e, { castAsDetailedItem: !0 }).subscribe({
			next(t) {
				let n = {};
				t.forEach((e) => {
					e?.path && (n[e.path] = e);
				}), e.forEach((e) => {
					n[e] || (n[e] = { path: e });
				}), o(n), l(!1);
			},
			error() {
				let t = {};
				e.forEach((e) => {
					t[e] = { path: e };
				}), o(t), l(!1);
			}
		}));
	}, [
		d,
		r,
		t
	]), /* @__PURE__ */ q(D, {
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
		children: [/* @__PURE__ */ q(D, {
			sx: {
				px: 2,
				py: 1.25,
				borderBottom: (e) => `1px solid ${e.palette.divider}`
			},
			children: [/* @__PURE__ */ K(U, {
				variant: "subtitle2",
				fontWeight: 600,
				children: i(Gf.selectedSource)
			}), /* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				children: t.length === 0 ? i(Gf.selectHint) : i(Gf.selectedCount, { count: t.length })
			})]
		}), /* @__PURE__ */ K(D, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflowY: "auto"
			},
			children: c && t.length > 0 ? /* @__PURE__ */ K(D, {
				sx: {
					display: "flex",
					justifyContent: "center",
					py: 3
				},
				children: /* @__PURE__ */ K(F, { size: 24 })
			}) : t.length === 0 ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: {
					px: 2,
					py: 2
				},
				children: i(Gf.noContentSelected)
			}) : t.map((t, r) => /* @__PURE__ */ q(e.Fragment, { children: [r > 0 ? /* @__PURE__ */ K(z, {}) : null, /* @__PURE__ */ K(Hf, {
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
};
// src/i18n/studioLocale.ts
function qf() {
	return Ze().locale;
}
// src/utils/dateTimeFormatting.ts
function Jf(e) {
	if (!e) return "";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? e : t.toLocaleString(qf(), {
		month: "short",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit"
	});
}
function Yf(e) {
	if (!e) return "";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
}
function Xf(e) {
	if (!e?.trim()) return null;
	let t = e.trim(), n = new Date(/^\d{4}-\d{2}-\d{2}$/.test(t) ? `${t}T00:00` : t);
	return Number.isNaN(n.getTime()) ? t : n.toISOString();
}
function Zf(e) {
	if (!e?.trim()) return null;
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? null : t;
}
// src/utils/contentAttachFeeds.ts
var Qf = 50, $f = [
	"CREATE",
	"UPDATE",
	"MOVE"
], ep = W({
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
function tp(e, t) {
	let n = {
		action: e,
		actionName: e.replace(/_/g, " ").toLowerCase(),
		when: t
	};
	return {
		message: t ? ep.recentActivityAt : ep.recentActivity,
		values: n
	};
}
function np(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	return e.forEach((e) => {
		let r = e.item?.path?.trim();
		if (!r || t.has(r)) return;
		t.add(r);
		let i = e.actionTimestamp ? Jf(e.actionTimestamp) : "";
		n.push({
			path: r,
			label: e.item?.label,
			systemType: e.item?.systemType,
			subtitle: tp(e.actionType, i)
		});
	}), n;
}
function rp(e) {
	return lt(e, {
		limit: Qf,
		offset: 0,
		actions: [...$f]
	}).pipe(Ge((e) => np(e)), We(() => He([])));
}
function ip(e) {
	return ut(e, {
		limit: Qf,
		offset: 0,
		sortBy: "dateModified",
		sortOrder: "desc"
	}).pipe(Ge((e) => e.filter((e) => zd(e.path)).map((e) => ({
		path: e.path.trim(),
		label: e.label,
		systemType: e.systemType,
		subtitle: e.dateModified ? {
			message: ep.modifiedAt,
			values: { when: Jf(e.dateModified) }
		} : { message: ep.unpublished }
	}))), We(() => He([])));
}
function ap(e, t) {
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
// src/components/AttachedSandboxItemDisplay.tsx
var op = {
	display: "flex",
	alignItems: "center",
	gap: .75,
	minWidth: 0
}, sp = {
	display: "inline-flex",
	alignItems: "center",
	flexShrink: 0,
	"& .MuiSvgIcon-root": { fontSize: "1.1rem" }
}, cp = ({ item: e, label: t, onClick: n }) => {
	let r = jf(e.stateMap) || e.systemType === "folder", { formatMessage: i } = G(), a = Pf(e, i);
	return /* @__PURE__ */ q(D, {
		sx: {
			minWidth: 0,
			py: .25
		},
		children: [/* @__PURE__ */ q(D, {
			sx: op,
			children: [/* @__PURE__ */ K(D, {
				sx: sp,
				children: /* @__PURE__ */ K(rt, {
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
		}), a ? /* @__PURE__ */ q(D, {
			sx: {
				...op,
				pl: .25,
				mt: .25
			},
			children: [/* @__PURE__ */ K(D, {
				sx: sp,
				children: K(r ? it : at, {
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
// src/utils/mentionUtils.ts
function lp(e, t) {
	let n = e.slice(0, t), r = /(?:^|[\s([{])@([\w.-]*)$/.exec(n);
	return r ? r[1] : null;
}
function up(e, t, n) {
	if (!e) return [];
	let r = e.slice(0, n), i = r.lastIndexOf("@");
	if (!(i >= 0 && /^@[\w.-]*$/.test(r.slice(i)) && lp(e, n) != null)) return fp(e, t);
	let a = e.slice(0, i), o = r.slice(i), s = e.slice(n), c = a ? fp(a, t) : [];
	return o && c.push({
		type: "pendingMention",
		value: o
	}), s && c.push(...fp(s, t)), c.length ? c : [{
		type: "text",
		value: e
	}];
}
function dp(e, t) {
	if (!e?.trim() || !t.length) return [];
	let n = /* @__PURE__ */ new Set();
	return t.forEach((t) => {
		let r = t.username.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		RegExp(`(?<![\\w.@])@${r}(?![\\w.\\-])`, "i").test(e) && n.add(t.id);
	}), Array.from(n);
}
function fp(e, t) {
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
// src/components/users/studioUserDisplay.tsx
function pp(e) {
	let t = e.firstName?.trim(), n = e.lastName?.trim();
	return xt(t && n ? {
		username: e.username,
		firstName: t,
		lastName: n,
		avatar: ""
	} : t || n || e.username);
}
function mp({ user: e, size: t = 24 }) {
	let n = St(e.username);
	return /* @__PURE__ */ K(T, {
		sx: (e) => ({
			width: t,
			height: t,
			fontSize: Math.max(10, Math.round(t * .42)),
			bgcolor: n,
			color: e.palette.getContrastText(n)
		}),
		children: pp(e)
	});
}
function hp(e) {
	let t = [e.firstName, e.lastName].filter(Boolean).join(" ").trim();
	return t ? `${t} (${e.username})` : e.username;
}
function gp(e) {
	return [e.firstName, e.lastName].filter(Boolean).join(" ").trim() || e.username;
}
function _p({ user: e, label: t, size: n = 24, typographyVariant: r = "body2", fontWeight: i }) {
	let a = t ?? hp(e);
	return /* @__PURE__ */ q(V, {
		direction: "row",
		spacing: .75,
		alignItems: "center",
		sx: { minWidth: 0 },
		children: [/* @__PURE__ */ K(mp, {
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
// src/components/comments/MentionHighlight.tsx
var vp = W({ noRolesOnSite: {
	id: "de.xima.craftercms.plugin.crafterwf.mentionHighlight.noRolesOnSite",
	defaultMessage: "No roles on this site"
} });
function yp({ user: e, roles: t, loading: n }) {
	let { formatMessage: r } = G(), i = gp(e);
	return /* @__PURE__ */ q(V, {
		spacing: .75,
		sx: {
			py: .25,
			minWidth: 180,
			maxWidth: 280
		},
		children: [
			/* @__PURE__ */ K(_p, {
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
			n ? /* @__PURE__ */ K(F, {
				size: 14,
				sx: { alignSelf: "flex-start" }
			}) : t?.length ? /* @__PURE__ */ K(U, {
				variant: "caption",
				sx: { lineHeight: 1.4 },
				children: t.join(", ")
			}) : /* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				children: r(vp.noRolesOnSite)
			})
		]
	});
}
function bp({ username: e, user: t, siteId: n }) {
	let [r, i] = p(null), [o, c] = p(!1), l = f(null);
	s(() => () => {
		l.current?.unsubscribe();
	}, []);
	let u = a(() => {
		n && t && r === null && !o && (c(!0), l.current?.unsubscribe(), l.current = yt(t.username, n).subscribe({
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
	if (!t) return /* @__PURE__ */ q(ct, { children: ["@", e] });
	let d = gp(t);
	return /* @__PURE__ */ K(Ae, {
		arrow: !0,
		placement: "top",
		onOpen: u,
		title: /* @__PURE__ */ K(yp, {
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
		children: /* @__PURE__ */ K(D, {
			component: "span",
			sx: {
				fontWeight: 700,
				color: "primary.main",
				cursor: "default"
			},
			children: d
		})
	});
}
// src/components/comments/CommentBodyWithMentions.tsx
function xp({ body: t, mentionUsers: n, siteId: r }) {
	let i = u(() => fp(t, n), [t, n]);
	return /* @__PURE__ */ K(U, {
		variant: "body2",
		component: "div",
		sx: {
			whiteSpace: "pre-wrap",
			wordBreak: "break-word"
		},
		children: i.map((t, n) => t.type === "text" ? /* @__PURE__ */ K(e.Fragment, { children: t.value }, n) : t.type === "mention" ? /* @__PURE__ */ K(bp, {
			username: t.username,
			user: t.user,
			siteId: r
		}, `${t.username}-${n}`) : /* @__PURE__ */ K(e.Fragment, { children: t.value }, n))
	});
}
// src/components/comments/CommentMentionInput.tsx
var Sp = "0.875rem", Cp = 1.43, wp = "8.5px 36px 8.5px 14px", Tp = W({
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
}), Ep = (e) => `crafterwf-mention-option-${e}`;
function Dp(t, n) {
	return t.type === "mention" ? /* @__PURE__ */ K(D, {
		component: "span",
		sx: { color: "primary.main" },
		children: `@${t.username}`
	}, n) : t.type === "pendingMention" ? /* @__PURE__ */ K(D, {
		component: "span",
		sx: {
			color: "primary.main",
			bgcolor: "action.selected",
			borderRadius: .5
		},
		children: t.value
	}, n) : /* @__PURE__ */ K(e.Fragment, { children: t.value }, n);
}
var Op = ({ value: e, onChange: t, onSubmit: n, mentionUsers: r, mentionUsersLoading: i = !1, placeholder: o, minRows: c = 2, maxRows: l = 6 }) => {
	let { formatMessage: d } = G(), [m, h] = p(!1), [g, _] = p(""), [v, y] = p(0), [b, x] = p(!1), [S, C] = p(0), w = f(null), T = f(null), E = f(null), O = f(null), k = c * Cp * 16 + 17, A = l * Cp * 16 + 17, j = u(() => {
		let e = g.toLowerCase();
		return r.filter((t) => !e || t.username.toLowerCase().includes(e) || t.label.toLowerCase().includes(e)).slice(0, 8);
	}, [g, r]), M = j[S] ?? j[0];
	s(() => {
		C(0);
	}, [j]), s(() => {
		m && O.current?.scrollIntoView({ block: "nearest" });
	}, [S, m]);
	let N = u(() => up(e, r, v), [
		v,
		r,
		e
	]), P = a((e, t) => {
		y(t);
		let n = lp(e, t);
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
	return /* @__PURE__ */ q(D, {
		ref: E,
		sx: {
			position: "relative",
			pt: .5
		},
		children: [
			/* @__PURE__ */ q(D, {
				sx: {
					position: "relative",
					border: 1,
					borderColor: b ? "primary.main" : "divider",
					borderRadius: 1,
					bgcolor: "background.paper",
					transition: (e) => e.transitions.create(["border-color"], { duration: e.transitions.duration.shortest })
				},
				children: [/* @__PURE__ */ K(D, {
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
						fontSize: Sp,
						lineHeight: Cp,
						fontFamily: "inherit",
						color: "text.primary",
						minHeight: k,
						maxHeight: A
					},
					children: e ? N.map((e, t) => Dp(e, t)) : /* @__PURE__ */ K(D, {
						component: "span",
						sx: { color: "text.disabled" },
						children: o ?? d(Tp.placeholder)
					})
				}), /* @__PURE__ */ K(D, {
					component: "textarea",
					ref: w,
					value: e,
					rows: c,
					placeholder: "",
					"aria-activedescendant": m && M ? Ep(M.id) : void 0,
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
							if (t.key === "Tab" || t.key === "Enter" && !t.shiftKey && lp(e, v) != null) {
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
						p: wp,
						border: "none",
						outline: "none",
						resize: "none",
						bgcolor: "transparent",
						color: "transparent",
						caretColor: (e) => e.palette.text.primary,
						fontFamily: "inherit",
						fontSize: Sp,
						lineHeight: Cp,
						position: "relative",
						zIndex: 1
					}
				})]
			}),
			/* @__PURE__ */ K(me, {
				open: m,
				anchorEl: E.current,
				placement: "top-start",
				sx: { zIndex: (e) => e.zIndex.modal + 2 },
				children: /* @__PURE__ */ K(fe, {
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
						children: d(Tp.loadingUsers)
					}) : j.length === 0 ? /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						sx: {
							px: 1.5,
							py: 1
						},
						children: r.length === 0 ? d(Tp.noUsersAvailable) : d(Tp.noMatchingUsers)
					}) : /* @__PURE__ */ K(se, {
						dense: !0,
						disablePadding: !0,
						role: "listbox",
						children: j.map((e, t) => /* @__PURE__ */ K(ce, {
							id: Ep(e.id),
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
								children: [/* @__PURE__ */ K(D, {
									sx: {
										flex: 1,
										minWidth: 0
									},
									children: /* @__PURE__ */ K(_p, {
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
			/* @__PURE__ */ K(B, {
				size: "small",
				color: "primary",
				disabled: !e.trim(),
				onClick: n,
				"aria-label": d(Tp.sendComment),
				sx: {
					position: "absolute",
					right: 6,
					bottom: 6,
					zIndex: 2
				},
				children: /* @__PURE__ */ K(Ct, { fontSize: "small" })
			})
		]
	});
}, kp = W({
	noCommentsIncludingArchived: {
		id: "de.xima.craftercms.plugin.crafterwf.commentsSection.noCommentsIncludingArchived",
		defaultMessage: "No comments (including archived)."
	},
	noCommentsYet: {
		id: "de.xima.craftercms.plugin.crafterwf.commentsSection.noCommentsYet",
		defaultMessage: "No comments yet."
	}
});
function Ap(e, t) {
	if (!e) return "";
	let n = new Date(e);
	return Number.isNaN(n.getTime()) ? e : n.toLocaleString(t);
}
var jp = ({ comments: e, onAddComment: t, onResolveComment: n, onArchiveComment: r, showArchived: i = !1, onShowArchivedChange: a, compact: o = !1, mentionUsers: c }) => {
	let l = fu(), { formatMessage: u, locale: d } = G(), [f, m] = p(""), [h, g] = p(c ?? []), [_, v] = p(!1), y = !!t;
	s(() => {
		c ? g(c) : y && (v(!0), vt({
			limit: 500,
			offset: 0
		}).subscribe({
			next(e) {
				let t = (e ?? []).filter((e) => e.enabled !== !1).map((e) => ({
					id: e.id,
					username: e.username,
					firstName: e.firstName,
					lastName: e.lastName,
					label: gp(e)
				}));
				g(t), v(!1);
			},
			error(e) {
				console.error(e), v(!1);
			}
		}));
	}, [c, y]);
	let b = () => {
		let e = f.trim();
		e && t && (t(e, dp(e, h)), m(""));
	}, x = e, S = !!a;
	return /* @__PURE__ */ q(V, {
		spacing: o ? .75 : 1,
		children: [
			x.length === 0 ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: { py: .5 },
				children: u(i && S ? kp.noCommentsIncludingArchived : kp.noCommentsYet)
			}) : /* @__PURE__ */ K(V, {
				spacing: .75,
				children: x.map((e) => /* @__PURE__ */ q(D, {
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
								e.author ? /* @__PURE__ */ K(_p, {
									user: e.author,
									label: gp(e.author),
									size: 22,
									typographyVariant: "caption"
								}) : /* @__PURE__ */ K(U, {
									variant: "caption",
									color: "text.secondary",
									children: u(Q.unknownUser)
								}),
								e.resolved && /* @__PURE__ */ K(P, {
									label: u(Q.resolved),
									size: "small",
									color: "success",
									variant: "outlined",
									sx: {
										height: 20,
										fontSize: "0.65rem"
									}
								}),
								e.archived && /* @__PURE__ */ K(P, {
									label: u(Q.archived),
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
									children: Ap(e.createdOn, d)
								})
							]
						}),
						/* @__PURE__ */ K(xp, {
							body: e.body,
							mentionUsers: h,
							siteId: l
						}),
						(n || r) && !e.archived && /* @__PURE__ */ q(V, {
							direction: "row",
							spacing: 1,
							sx: { mt: .75 },
							children: [n && /* @__PURE__ */ K(O, {
								size: "small",
								sx: {
									px: 0,
									minWidth: 0
								},
								onClick: () => n(e.id, !e.resolved),
								children: e.resolved ? u(Q.reopen) : u(Q.resolve)
							}), r && /* @__PURE__ */ K(O, {
								size: "small",
								sx: {
									px: 0,
									minWidth: 0
								},
								onClick: () => r(e.id, !0),
								children: u(Q.archive)
							})]
						}),
						r && e.archived && /* @__PURE__ */ K(O, {
							size: "small",
							sx: {
								mt: .75,
								px: 0,
								minWidth: 0
							},
							onClick: () => r(e.id, !1),
							children: u(Q.restore)
						})
					]
				}, e.id))
			}),
			S && /* @__PURE__ */ K(O, {
				size: "small",
				sx: {
					alignSelf: "flex-start",
					px: 0,
					minWidth: 0
				},
				onClick: () => a?.(!i),
				children: u(i ? Q.hideArchived : Q.showArchived)
			}),
			t && /* @__PURE__ */ K(Op, {
				value: f,
				onChange: m,
				onSubmit: b,
				mentionUsers: h,
				mentionUsersLoading: _,
				minRows: 2
			})
		]
	});
};
// src/api/auditApi.ts
function Mp(e, t = {}) {
	return Eu(e, "audit/list", Object.fromEntries(Object.entries(t).map(([e, t]) => [e, t === "" ? void 0 : t])));
}
function Np(e, t, n = 1, r = 10, i = "createdOn", a = "desc") {
	return Mp(e, {
		targetType: "package",
		targetId: t,
		page: n,
		pageSize: r,
		sortBy: i,
		sortOrder: a
	});
}
// src/components/PackageAuditTrailSection.tsx
var Pp = 10, Fp = W({
	rowsPerPage: {
		id: "de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.rowsPerPage",
		defaultMessage: "Rows:"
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
	}
});
function Ip(e, t) {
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
function Lp(e) {
	return e.replace(/_/g, " ");
}
var Rp = ({ packageId: e, refreshKey: t = 0 }) => {
	let n = fu(), { formatMessage: r, formatDate: i } = G(), [o, c] = p(!1), [l, u] = p([]), [d, f] = p(0), [m, h] = p(0), [g, _] = p(Pp), [v, y] = p("createdOn"), [b, x] = p("desc"), [S, C] = p(), w = a(() => {
		n && e && (c(!0), C(void 0), Np(n, e, m + 1, g, v, b).subscribe({
			next: (e) => {
				u(e.entries), f(e.total), c(!1);
			},
			error(e) {
				console.error(e), u([]), f(0), c(!1), C(Ju(e, r));
			}
		}));
	}, [
		n,
		e,
		m,
		g,
		v,
		b,
		t,
		r
	]);
	s(() => {
		h(0), _(Pp), y("createdOn"), x("desc"), u([]), f(0), C(void 0);
	}, [e]), s(() => {
		w();
	}, [w]);
	let T = (e) => {
		h(0), v === e ? x((e) => e === "asc" ? "desc" : "asc") : (y(e), x(e === "createdOn" ? "desc" : "asc"));
	}, E = (e) => v === e ? b : "asc", O = (e, t, n = !1) => /* @__PURE__ */ K(Ee, {
		active: v === e,
		direction: E(e),
		onClick: () => T(e),
		sx: n ? { ml: "auto" } : void 0,
		children: t
	});
	return S ? /* @__PURE__ */ K(U, {
		variant: "body2",
		color: "error",
		sx: { py: .5 },
		children: S
	}) : /* @__PURE__ */ q(fe, {
		variant: "outlined",
		sx: { overflow: "hidden" },
		children: [
			/* @__PURE__ */ K(Se, { children: /* @__PURE__ */ q(be, {
				size: "small",
				"aria-label": r(Fp.packageAuditTrail),
				children: [/* @__PURE__ */ K(Ce, { children: /* @__PURE__ */ q(Te, {
					sx: { bgcolor: "action.hover" },
					children: [
						/* @__PURE__ */ K(H, {
							sx: {
								fontWeight: 600,
								whiteSpace: "nowrap"
							},
							children: O("createdOn", r(Fp.date))
						}),
						/* @__PURE__ */ K(H, {
							sx: { fontWeight: 600 },
							children: O("username", r(Q.user))
						}),
						/* @__PURE__ */ K(H, {
							sx: { fontWeight: 600 },
							children: O("operation", r(Fp.operation))
						}),
						/* @__PURE__ */ K(H, {
							sx: {
								fontWeight: 600,
								width: "50%"
							},
							children: O("note", r(Fp.note))
						})
					]
				}) }), /* @__PURE__ */ K(xe, { children: o && l.length === 0 ? /* @__PURE__ */ K(Te, { children: /* @__PURE__ */ K(H, {
					colSpan: 4,
					align: "center",
					sx: { py: 3 },
					children: /* @__PURE__ */ K(F, { size: 22 })
				}) }) : l.length === 0 ? /* @__PURE__ */ K(Te, { children: /* @__PURE__ */ K(H, {
					colSpan: 4,
					align: "center",
					sx: { py: 3 },
					children: /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						children: r(Fp.noEntries)
					})
				}) }) : l.map((e) => /* @__PURE__ */ q(Te, {
					hover: !0,
					children: [
						/* @__PURE__ */ K(H, {
							sx: {
								whiteSpace: "nowrap",
								verticalAlign: "top"
							},
							children: Ip(e.createdOn, i)
						}),
						/* @__PURE__ */ K(H, {
							sx: { verticalAlign: "top" },
							children: e.user ? /* @__PURE__ */ K(_p, {
								user: e.user,
								label: gp(e.user),
								size: 22,
								typographyVariant: "caption"
							}) : r(Q.unknownUser)
						}),
						/* @__PURE__ */ K(H, {
							sx: {
								textTransform: "capitalize",
								verticalAlign: "top"
							},
							children: Lp(e.operation)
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
			/* @__PURE__ */ K(we, {
				component: "div",
				count: d,
				page: m,
				onPageChange: (e, t) => h(t),
				rowsPerPage: g,
				onRowsPerPageChange: (e) => {
					_(parseInt(e.target.value, 10)), h(0);
				},
				rowsPerPageOptions: [
					5,
					10,
					25
				],
				labelRowsPerPage: r(Fp.rowsPerPage),
				labelDisplayedRows: ({ from: e, to: t, count: n }) => r(Q.displayedRows, {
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
			o && l.length > 0 && /* @__PURE__ */ K(D, {
				sx: {
					display: "flex",
					justifyContent: "center",
					py: .75,
					borderTop: 1,
					borderColor: "divider"
				},
				children: /* @__PURE__ */ K(F, { size: 18 })
			})
		]
	});
}, zp = {
	border: 0,
	clip: "rect(0 0 0 0)",
	height: "1px",
	margin: "-1px",
	overflow: "hidden",
	padding: 0,
	position: "absolute",
	whiteSpace: "nowrap",
	width: "1px"
}, Bp = ({ value: e, onSave: t, label: n, placeholder: r, multiline: i = !1, allowEmpty: a = !1, maxLength: o, variant: l = "body2", fontWeight: u, onDirtyChange: d }) => {
	let { formatMessage: f } = G(), [m, g] = p(!1), [_, v] = p(e), [y, b] = p(!1), x = c();
	s(() => {
		m || v(e);
	}, [e, m]);
	let S = m && _.trim() !== e.trim();
	s(() => (d?.(S), () => d?.(!1)), [S, d]);
	let C = () => {
		v(e), g(!0);
	}, w = () => {
		v(e), g(!1);
	}, T = () => {
		let n = _.trim();
		n === e.trim() || !n && !a ? w() : (b(!0), t(n, () => {
			b(!1), g(!1);
		}));
	}, E = (e) => {
		e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), w()) : e.key === "Enter" && !i && (e.preventDefault(), T());
	}, O = (e) => {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), C());
	};
	if (m) return /* @__PURE__ */ q(V, {
		spacing: .75,
		sx: { minWidth: 0 },
		children: [/* @__PURE__ */ K(Oe, {
			value: _,
			onChange: (e) => v(e.target.value),
			onKeyDown: E,
			disabled: y,
			multiline: i,
			minRows: i ? 3 : void 0,
			maxRows: i ? 12 : void 0,
			fullWidth: !0,
			size: "small",
			autoFocus: !0,
			placeholder: r,
			slotProps: {
				htmlInput: {
					maxLength: o,
					"aria-label": n
				},
				input: { sx: {
					typography: l,
					fontWeight: u
				} }
			}
		}), /* @__PURE__ */ q(V, {
			direction: "row",
			spacing: .5,
			justifyContent: "flex-end",
			children: [/* @__PURE__ */ K(Ae, {
				title: f(Q.save),
				children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
					size: "small",
					color: "primary",
					onClick: T,
					disabled: y,
					"aria-label": f(Q.save),
					children: /* @__PURE__ */ K(h, { fontSize: "small" })
				}) })
			}), /* @__PURE__ */ K(Ae, {
				title: f(Q.cancel),
				children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
					size: "small",
					onClick: w,
					disabled: y,
					"aria-label": f(Q.cancel),
					children: /* @__PURE__ */ K(wt, { fontSize: "small" })
				}) })
			})]
		})]
	});
	let k = !e.trim();
	return /* @__PURE__ */ q(D, {
		sx: { minWidth: 0 },
		children: [/* @__PURE__ */ K(D, {
			role: "button",
			tabIndex: 0,
			"aria-describedby": x,
			onClick: C,
			onKeyDown: O,
			sx: (e) => ({
				mx: -.75,
				px: .75,
				py: .5,
				minWidth: 0,
				borderRadius: 1,
				cursor: "text",
				transition: e.transitions.create("background-color", { duration: e.transitions.duration.shortest }),
				"&:hover": { bgcolor: "action.hover" },
				"&:focus-visible": {
					outline: `2px solid ${e.palette.primary.main}`,
					outlineOffset: 0
				}
			}),
			children: /* @__PURE__ */ K(U, {
				variant: l,
				fontWeight: u,
				color: k ? "text.secondary" : "text.primary",
				sx: {
					whiteSpace: i ? "pre-wrap" : void 0,
					wordBreak: "break-word",
					overflowWrap: "anywhere"
				},
				children: k ? r : e
			})
		}), /* @__PURE__ */ K(D, {
			component: "span",
			id: x,
			sx: zp,
			children: n
		})]
	});
}, Vp = "de.xima.craftercms.plugin.crafterwf.ProjectToolsConfiguration", Hp = 1e4, Up = !0, Wp = {
	alignItems: "flex-start",
	py: .5,
	minWidth: 0
}, Gp = {
	minWidth: 0,
	pr: 1
}, Kp = {
	wordBreak: "break-all",
	overflowWrap: "anywhere"
}, qp = "", Jp = W({
	packageTitle: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.packageTitle",
		defaultMessage: "Package title"
	},
	packageDescription: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.packageDescription",
		defaultMessage: "Package description"
	},
	addDescription: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.addDescription",
		defaultMessage: "Add a description…"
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
	packageMetadata: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.packageMetadata",
		defaultMessage: "Details"
	},
	creator: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.creator",
		defaultMessage: "Creator"
	},
	commentsTab: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.commentsTab",
		defaultMessage: "Comments ({count})"
	},
	historyTab: {
		id: "de.xima.craftercms.plugin.crafterwf.cardDetails.historyTab",
		defaultMessage: "History"
	}
}), Yp = {
	fontWeight: 600,
	letterSpacing: .06,
	textTransform: "uppercase"
}, Xp = {
	minWidth: 0,
	minHeight: 0,
	overflowY: { md: "auto" },
	scrollbarWidth: "thin"
};
function Zp(e) {
	let t = e.split("/").filter(Boolean);
	if (t.length === 0) return e;
	let n = t[t.length - 1].replace(/[-_]/g, " "), r = n.charAt(0).toUpperCase() + n.slice(1);
	return t.length > 1 ? `${r} (${t[0].charAt(0).toUpperCase() + t[0].slice(1)})` : r;
}
function Qp(e) {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let n = e.contentTypeId || qp;
		t.has(n) || t.set(n, []), t.get(n).push(e);
	}), Array.from(t.entries()).sort(([e], [t]) => e === qp || t === qp ? e === t ? 0 : e === qp ? 1 : -1 : e.localeCompare(t));
}
var $p = ({ card: e, cardDetails: t, onRemoveAttachment: n, onRemoveContentItem: r, onAddComment: i, onResolveComment: a, onArchiveComment: o, showArchivedComments: c = !1, onShowArchivedCommentsChange: l, title: d, onSaveTitle: f, onTitleDirtyChange: m, description: h, onSaveDescription: g, onDescriptionDirtyChange: _, dueOn: v, onDueOnChange: y, savingDueOn: b = !1, auditRefreshKey: x = 0 }) => {
	let { previewPath: S } = kf(), { formatMessage: C } = G(), [w, T] = p(!1), [E, O] = p("comments"), A = e.createdBy;
	s(() => {
		T(!1);
	}, [v, e.id]);
	let N = (e) => {
		n(e);
	}, P = (e) => {
		r && r(e);
	}, F = t.attachedContentItems ?? [], ee = t.attachedDocuments ?? [], I = t.comments ?? [], te = u(() => Qp(F), [F]), L = I.filter((e) => !e.archived).length;
	return /* @__PURE__ */ q(D, {
		sx: {
			display: "grid",
			gridTemplateColumns: {
				xs: "minmax(0, 1fr)",
				md: "minmax(0, 2fr) minmax(0, 1fr)"
			},
			gridTemplateRows: { md: "minmax(0, 1fr)" },
			gap: 3,
			flex: 1,
			minWidth: 0,
			minHeight: 0
		},
		children: [/* @__PURE__ */ q(V, {
			spacing: 1.25,
			sx: {
				...Xp,
				pr: { md: 1 },
				"& > *": { flexShrink: 0 }
			},
			children: [
				/* @__PURE__ */ K(Bp, {
					value: d,
					onSave: f,
					onDirtyChange: m,
					label: C(Jp.packageTitle),
					maxLength: 512,
					variant: "h6",
					fontWeight: 600
				}),
				/* @__PURE__ */ q(V, {
					spacing: .35,
					sx: { minWidth: 0 },
					children: [/* @__PURE__ */ K(U, {
						variant: "caption",
						color: "text.secondary",
						sx: Yp,
						children: C(Q.description)
					}), /* @__PURE__ */ K(Bp, {
						value: h,
						onSave: g,
						onDirtyChange: _,
						label: C(Jp.packageDescription),
						placeholder: C(Jp.addDescription),
						maxLength: Hp,
						multiline: !0,
						allowEmpty: !0
					})]
				}),
				y && /* @__PURE__ */ q(ct, { children: [/* @__PURE__ */ K(z, {
					flexItem: !0,
					sx: { my: .25 }
				}), /* @__PURE__ */ q(V, {
					spacing: .35,
					sx: { minWidth: 0 },
					children: [/* @__PURE__ */ K(U, {
						variant: "caption",
						color: "text.secondary",
						sx: Yp,
						children: C(Jp.dueDate)
					}), w ? /* @__PURE__ */ K(Oe, {
						size: "small",
						type: "datetime-local",
						autoFocus: !0,
						disabled: b,
						value: Yf(v),
						onChange: (e) => {
							y(e.target.value || null), T(!1);
						},
						onBlur: () => T(!1),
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
						disabled: b,
						onClick: () => !b && T(!0),
						sx: {
							fontWeight: 600,
							border: 0,
							bgcolor: "transparent",
							p: 0,
							m: 0,
							cursor: b ? "default" : "pointer",
							color: v ? "text.primary" : "primary.main",
							textAlign: "left",
							textDecoration: b ? "none" : "underline",
							textUnderlineOffset: 2,
							"&:hover": b ? void 0 : { color: "primary.main" }
						},
						children: v ? C(Jp.dueOn, { dueOn: Jf(v) }) : C(Q.addDueDate)
					})]
				})] }),
				/* @__PURE__ */ K(z, {
					flexItem: !0,
					sx: { my: .25 }
				}),
				/* @__PURE__ */ q(V, {
					spacing: .75,
					children: [/* @__PURE__ */ K(U, {
						variant: "caption",
						color: "text.secondary",
						sx: Yp,
						children: C(Jp.relatedContent)
					}), F.length === 0 ? /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						sx: { py: .5 },
						children: C(Jp.noLinkedContentItems)
					}) : /* @__PURE__ */ K(V, {
						spacing: 1,
						children: te.map(([e, t]) => /* @__PURE__ */ q(V, {
							spacing: .35,
							children: [/* @__PURE__ */ K(U, {
								variant: "caption",
								color: "text.secondary",
								sx: {
									fontWeight: 600,
									pl: .25
								},
								children: e === qp ? C(Jp.otherContentType) : Zp(e)
							}), /* @__PURE__ */ K(ht, {
								dense: Up,
								disablePadding: !0,
								sx: {
									bgcolor: "action.hover",
									borderRadius: 1,
									minWidth: 0,
									overflowX: "hidden"
								},
								children: t.map((t, n) => {
									let r = t.path || "";
									return /* @__PURE__ */ K(gt, {
										sx: {
											...Wp,
											display: "block",
											px: .5
										},
										children: /* @__PURE__ */ K(Hf, {
											item: t,
											onRemove: r ? () => P(r) : void 0
										})
									}, r || `${e}-${n}`);
								})
							})]
						}, e))
					})]
				}),
				/* @__PURE__ */ K(z, {
					flexItem: !0,
					sx: { my: .25 }
				}),
				/* @__PURE__ */ q(V, {
					spacing: .5,
					children: [/* @__PURE__ */ K(U, {
						variant: "caption",
						color: "text.secondary",
						sx: Yp,
						children: C(Jp.documentsAndAssets)
					}), ee.length === 0 ? /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						sx: { py: .5 },
						children: C(Jp.noFileAttachments)
					}) : /* @__PURE__ */ K(ht, {
						dense: Up,
						disablePadding: !0,
						sx: {
							bgcolor: "action.hover",
							borderRadius: 1,
							minWidth: 0,
							overflowX: "hidden"
						},
						children: ee.map((e, t) => {
							let n = e.path || e.url || "", r = Wd(e, C);
							return /* @__PURE__ */ K(gt, {
								secondaryAction: /* @__PURE__ */ K(B, {
									edge: "end",
									"aria-label": C(Jp.removeAttachment),
									size: "small",
									onClick: () => N(e.id),
									children: /* @__PURE__ */ K(mt, { fontSize: "small" })
								}),
								sx: Wp,
								children: /* @__PURE__ */ K(_t, {
									sx: Gp,
									primary: /* @__PURE__ */ K(Ae, {
										title: n,
										placement: "top-start",
										enterDelay: 400,
										children: /* @__PURE__ */ K("span", { children: e.sandboxItem ? /* @__PURE__ */ K(cp, {
											item: e.sandboxItem,
											label: r,
											onClick: () => S(n, r)
										}) : /* @__PURE__ */ K(U, {
											variant: "body2",
											component: "span",
											onClick: () => S(n, r),
											sx: (e) => ({
												...Kp,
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
				/* @__PURE__ */ q(D, { children: [/* @__PURE__ */ q(De, {
					value: E,
					onChange: (e, t) => O(t),
					sx: {
						borderBottom: 1,
						borderColor: "divider",
						minHeight: 40
					},
					children: [/* @__PURE__ */ K(ye, {
						value: "comments",
						label: C(Jp.commentsTab, { count: L }),
						sx: { minHeight: 40 }
					}), /* @__PURE__ */ K(ye, {
						value: "history",
						label: C(Jp.historyTab),
						sx: { minHeight: 40 }
					})]
				}), /* @__PURE__ */ q(D, {
					sx: { pt: 1.5 },
					children: [/* @__PURE__ */ K(D, {
						hidden: E !== "comments",
						children: /* @__PURE__ */ K(jp, {
							comments: I,
							onAddComment: i,
							onResolveComment: a,
							onArchiveComment: o,
							showArchived: c,
							onShowArchivedChange: l
						})
					}), E === "history" && /* @__PURE__ */ K(Rp, {
						packageId: e.id,
						refreshKey: x
					})]
				})] })
			]
		}), /* @__PURE__ */ K(D, {
			sx: { minWidth: 0 },
			children: /* @__PURE__ */ q(k, {
				variant: "outlined",
				children: [/* @__PURE__ */ K(M, {
					title: C(Jp.packageMetadata),
					titleTypographyProps: {
						variant: "subtitle2",
						fontWeight: 600
					},
					sx: {
						py: 1.25,
						borderBottom: 1,
						borderColor: "divider"
					}
				}), /* @__PURE__ */ K(j, { children: /* @__PURE__ */ q(D, {
					component: "dl",
					sx: {
						display: "grid",
						gridTemplateColumns: "auto minmax(0, 1fr)",
						columnGap: 2,
						rowGap: 1.25,
						alignItems: "center",
						m: 0
					},
					children: [/* @__PURE__ */ K(U, {
						component: "dt",
						variant: "body2",
						color: "text.secondary",
						children: C(Jp.creator)
					}), /* @__PURE__ */ K(D, {
						component: "dd",
						sx: {
							m: 0,
							minWidth: 0
						},
						children: A ? /* @__PURE__ */ K(_p, {
							user: A,
							label: gp(A)
						}) : /* @__PURE__ */ K(U, {
							variant: "body2",
							color: "text.secondary",
							children: C(Q.unknownUser)
						})
					})]
				}) })]
			})
		})]
	});
}, em = W({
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
}), tm = [
	{
		id: "blue",
		hex: "#2563EB",
		label: em.blue
	},
	{
		id: "teal",
		hex: "#0D9488",
		label: em.teal
	},
	{
		id: "green",
		hex: "#16A34A",
		label: em.green
	},
	{
		id: "lime",
		hex: "#65A30D",
		label: em.lime
	},
	{
		id: "amber",
		hex: "#D97706",
		label: em.amber
	},
	{
		id: "orange",
		hex: "#EA580C",
		label: em.orange
	},
	{
		id: "red",
		hex: "#DC2626",
		label: em.red
	},
	{
		id: "pink",
		hex: "#DB2777",
		label: em.pink
	},
	{
		id: "purple",
		hex: "#9333EA",
		label: em.purple
	},
	{
		id: "indigo",
		hex: "#4F46E5",
		label: em.indigo
	},
	{
		id: "cyan",
		hex: "#0891B2",
		label: em.cyan
	},
	{
		id: "graphite",
		hex: "#475569",
		label: em.graphite
	}
], nm = {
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
}, rm = ((e) => e.reduce((e, t) => (e[t.id] = t, e), {}))(tm);
function im(e) {
	return e.startsWith("#") || /^rgba?\(/i.test(e) || /^hsla?\(/i.test(e);
}
function am(e) {
	let t = tm[0].hex;
	if (!e?.trim()) return t;
	let n = e.trim();
	return im(n) ? n : rm[n]?.hex ?? nm[n.toLowerCase()] ?? t;
}
function om(e) {
	if (!e?.trim()) return tm[0].id;
	let t = e.trim();
	if (rm[t]) return t;
	if (nm[t.toLowerCase()]) {
		let e = t.toLowerCase(), n = tm.find((t) => t.id === e);
		return n ? n.id : tm.find((t) => t.hex === nm[e])?.id ?? tm[0].id;
	}
	return im(t) ? tm.find((e) => e.hex.toLowerCase() === t.toLowerCase())?.id ?? tm[0].id : tm[0].id;
}
var sm = W({ discardChanges: {
	id: "de.xima.craftercms.plugin.crafterwf.packageDetailsDialog.discardChanges",
	defaultMessage: "Close without saving changes?"
} }), cm = { component: "div" }, lm = ({ card: e, step: t, open: n, onClose: r, packageDetails: i }) => {
	let { formatMessage: a } = G(), o = am(t.color), [s, c] = p(!1), [l, u] = p(!1), [d, f] = p(!1), m = (e) => e === "backdropClick" && i.ignoreBackdropCloseRef.current, h = (e, t) => {
		m(t) || (i.reset(), r());
	}, g = (e, t) => {
		m(t) || f(!0);
	}, _ = () => {
		f(!1), h();
	}, v = /* @__PURE__ */ q(V, {
		direction: "row",
		alignItems: "center",
		spacing: 1,
		sx: { minWidth: 0 },
		children: [/* @__PURE__ */ K(P, {
			label: t.name,
			size: "small",
			sx: (e) => ({
				maxWidth: "100%",
				fontWeight: 600,
				bgcolor: o,
				color: e.palette.getContrastText(o)
			})
		}), !1]
	});
	return /* @__PURE__ */ q(ct, { children: [/* @__PURE__ */ K(dt, {
		open: n,
		onClose: h,
		hasPendingChanges: s || l,
		onWithPendingChangesCloseRequest: g,
		"aria-label": i.title,
		maxWidth: "lg",
		disableRestoreFocus: !0,
		title: v,
		dialogHeaderProps: {
			titleTypographyProps: cm,
			sxs: { title: {
				flex: 1,
				minWidth: 0
			} }
		},
		PaperProps: { sx: { height: { md: "min(85vh, 760px)" } } },
		children: /* @__PURE__ */ K(ft, {
			sx: { overflowY: {
				xs: "auto",
				md: "hidden"
			} },
			children: /* @__PURE__ */ K($p, {
				card: e,
				cardDetails: i.details,
				title: i.title,
				onSaveTitle: i.saveTitle,
				onTitleDirtyChange: c,
				description: i.description,
				onSaveDescription: i.saveDescription,
				onDescriptionDirtyChange: u,
				dueOn: void 0,
				onDueOnChange: void 0,
				savingDueOn: void 0,
				auditRefreshKey: i.auditRefreshKey,
				onRemoveAttachment: i.removeAttachment,
				onRemoveContentItem: i.removeContentItem,
				onAddComment: i.addComment,
				onResolveComment: i.resolveComment,
				onArchiveComment: i.archiveComment,
				showArchivedComments: i.showArchivedComments,
				onShowArchivedCommentsChange: i.changeShowArchivedComments
			})
		})
	}), /* @__PURE__ */ K(pt, {
		open: d,
		title: a(sm.discardChanges),
		onOk: _,
		onCancel: () => f(!1)
	})] });
}, um = "crafterwf:comments-updated";
function dm() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(um));
}
function fm(e, t) {
	return `crafterwf:comments-viewed:${e}:${t}`;
}
function pm(e, t) {
	typeof window < "u" && sessionStorage.setItem(fm(e, t), (/* @__PURE__ */ new Date()).toISOString());
}
function mm(e, t) {
	if (typeof window < "u") return sessionStorage.getItem(fm(e, t)) ?? void 0;
}
function hm(e, t) {
	if (!e?.trim() || !t?.trim()) return !1;
	let n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	return RegExp(`(?<![\\w.@])@${n}(?![\\w.\\-@])`, "i").test(e);
}
function gm(e, t, n) {
	if (e.archived || e.resolved || t != null && e.authorId === t) return !1;
	if (n && e.createdOn) {
		let t = Date.parse(n), r = Date.parse(e.createdOn);
		if (!Number.isNaN(t) && !Number.isNaN(r) && r <= t) return !1;
	}
	return !0;
}
function _m(e, t, n, r, i) {
	let a = mm(r, i), o = 0, s = 0;
	return e.forEach((e) => {
		gm(e, t, a) && (o += 1, n && hm(e.body, n) && (s += 1));
	}), {
		unreadCount: o,
		mentionCount: s
	};
}
function vm(e, t) {
	let n = [...e];
	return t.forEach((e) => {
		n.push(...e.comments ?? []);
	}), n;
}
// src/hooks/usePackageDetails.ts
var ym = {
	attachedContentItems: null,
	attachedDocuments: null,
	attachments: null,
	comments: null
};
function bm(e, t) {
	let { open: n, onPackageChanged: r, onClose: i } = t, a = fu(), { formatMessage: o } = G(), [c, l] = p(ym), [u, d] = p(!1), [m, h] = p(e.name), [g, _] = p(e.desc), [v, y] = p(e.dueOn), [b, x] = p(!1), [S, C] = p(!1), [w, T] = p(!1), [E, D] = p(0), O = f(!1), k = f(void 0), A = typeof window < "u" ? `${window.location.protocol}//${window.location.hostname}:${window.location.port}` : "", j = (e) => {
		Nd(Ju(e, o));
	}, M = (t = u) => {
		Ed(a, e.id, !0, t).subscribe({
			next: (e) => {
				l((t) => ({
					...t,
					comments: e.comments ?? []
				}));
			},
			error: j
		});
	}, N = () => {
		bd(a, e.id, A).subscribe({
			next: (e) => {
				let t = [], n = [], r = /* @__PURE__ */ new Set();
				e.attachments?.forEach((e) => {
					let i = Hd(e.url || "") || (Rd(e.url) ? e.url : null), a = Ud(e);
					i && Rd(i) ? (n.push({
						id: e.id,
						name: Wd(e, o),
						url: a,
						path: i
					}), r.add(i)) : i && zd(i) && e.url?.includes("contentId") ? (t.push(i), r.add(i)) : i && zd(i) && (n.push({
						id: e.id,
						name: Wd(e, o),
						url: a,
						path: i
					}), r.add(i));
				}), l((t) => ({
					...t,
					attachments: e.attachments,
					attachedDocuments: n,
					attachedContentItems: []
				}));
				let i = Vd(Array.from(r));
				i.length > 0 && Ye(a, i, { castAsDetailedItem: !0 }).subscribe({ next(e) {
					let r = {};
					e.forEach((e) => {
						e?.path && (r[e.path] = e);
					});
					let i = t.map((e) => r[e]).filter((e) => !!e), a = n.map((e) => ({
						...e,
						sandboxItem: e.path ? r[e.path] : void 0
					}));
					l((e) => ({
						...e,
						attachedContentItems: i,
						attachedDocuments: a
					}));
				} });
			},
			error: j
		}), M();
	}, P = () => {
		k.current && window.clearTimeout(k.current), k.current = window.setTimeout(() => {
			r?.();
		}, 400);
	}, F = () => {
		D((e) => e + 1);
	}, ee = () => {
		h(e.name), _(e.desc), y(e.dueOn);
	};
	s(() => {
		n && N();
	}, [n, e.id]), s(() => {
		ee();
	}, [
		e.id,
		e.name,
		e.desc,
		e.dueOn
	]), s(() => () => {
		k.current && window.clearTimeout(k.current);
	}, []);
	let I = (t, n) => {
		let r = t.trim();
		!r || r === m || b ? n?.() : (x(!0), gd(a, e.id, r).subscribe({
			next: () => {
				x(!1), h(r), P(), hf(), F(), n?.();
			},
			error(e) {
				j(e), x(!1), n?.();
			}
		}));
	}, te = (t, n) => {
		let r = t.trim();
		r === g.trim() || S ? n?.() : (C(!0), _d(a, e.id, r).subscribe({
			next: () => {
				C(!1), _(r), P(), hf(), F(), n?.();
			},
			error(e) {
				j(e), C(!1), n?.();
			}
		}));
	}, L = (t) => {
		let n = Xf(t);
		n === Xf(v ?? null) || w || (T(!0), vd(a, e.id, n).subscribe({
			next: () => {
				T(!1), y(n ?? void 0), P(), F();
			},
			error(t) {
				j(t), T(!1), y(e.dueOn);
			}
		}));
	}, R = () => {
		N(), P(), F();
	}, z = () => {
		N(), r?.(), n && i?.();
	}, ne = (e) => {
		O.current = e, e || window.setTimeout(() => {
			O.current = !1;
		}, 300);
	}, re = (t) => {
		let n = c.attachments?.find((e) => e.id === t);
		n && Sd(a, e.id, n.id).subscribe({
			next: () => R(),
			error: j
		});
	}, ie = (e) => {
		let t = c.attachments?.find((t) => Hd(t.url || "") === e);
		t && re(t.id);
	}, B = () => {
		M(), P(), dm();
	};
	return {
		details: c,
		title: m,
		description: g,
		dueOn: v,
		savingDueOn: w,
		showArchivedComments: u,
		auditRefreshKey: E,
		ignoreBackdropCloseRef: O,
		load: N,
		reset: ee,
		saveTitle: I,
		saveDescription: te,
		changeDueOn: L,
		removeAttachment: re,
		removeContentItem: ie,
		addComment: (t, n) => {
			Od(a, e.id, t, n).subscribe({
				next: B,
				error: j
			});
		},
		resolveComment: (e, t) => {
			Ad(a, e, t).subscribe({
				next: B,
				error: j
			});
		},
		archiveComment: (e, t) => {
			jd(a, e, t).subscribe({
				next: B,
				error: j
			});
		},
		changeShowArchivedComments: (e) => {
			d(e), M(e);
		},
		handleDetailsChanged: R,
		handlePackageChanged: z,
		handleNestedDialogChange: ne
	};
}
// src/components/BoardCard.tsx
function xm(e) {
	if (e != null && typeof e == "string") return am(e) || e.trim() || void 0;
}
var Sm = W({
	attachments: {
		id: "de.xima.craftercms.plugin.crafterwf.boardCard.attachments",
		defaultMessage: "attachments"
	},
	createdBy: {
		id: "de.xima.craftercms.plugin.crafterwf.boardCard.createdBy",
		defaultMessage: "Created by {name}"
	}
}), Cm = ({ card: e, step: t, detailsOpen: n = !1, onDetailsOpen: r, onDetailsClose: i, onPackageChanged: a }) => {
	let { formatMessage: o } = G(), s = e.createdBy, c = bm(e, {
		open: n,
		onPackageChanged: a,
		onClose: i
	});
	return /* @__PURE__ */ q(ct, { children: [/* @__PURE__ */ q(k, {
		elevation: 0,
		onClick: () => {
			n || r?.();
		},
		sx: (t) => ({
			borderRadius: 2,
			border: `1px solid ${t.palette.divider}`,
			borderTop: e.cover?.color ? `4px solid ${xm(e.cover.color)}` : void 0,
			boxShadow: t.shadows[1],
			cursor: "pointer",
			transition: t.transitions.create(["box-shadow", "border-color"], { duration: t.transitions.duration.short }),
			"&:hover": {
				boxShadow: t.shadows[3],
				borderColor: "action.hover"
			}
		}),
		children: [/* @__PURE__ */ K(M, {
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
		}), (e.badges.attachments > 0 || s) && /* @__PURE__ */ q(A, {
			disableSpacing: !0,
			sx: { pt: 0 },
			children: [e.badges.attachments > 0 && /* @__PURE__ */ K(B, {
				size: "small",
				"aria-label": o(Sm.attachments),
				children: /* @__PURE__ */ K(E, {
					badgeContent: e.badges.attachments,
					color: "primary",
					children: /* @__PURE__ */ K(Be, {})
				})
			}), s && /* @__PURE__ */ K(Ae, {
				title: o(Sm.createdBy, { name: gp(s) }),
				children: /* @__PURE__ */ K(D, {
					sx: {
						ml: "auto",
						display: "inline-flex"
					},
					children: /* @__PURE__ */ K(mp, {
						user: s,
						size: 24
					})
				})
			})]
		})]
	}), /* @__PURE__ */ K(lm, {
		card: e,
		step: t,
		open: n,
		onClose: () => i?.(),
		packageDetails: c
	})] });
};
// src/boardFilters.ts
function wm() {
	return {
		mine: !1,
		myResponsibility: !1
	};
}
function Tm(e) {
	return e.mine || e.myResponsibility;
}
function Em(e, t) {
	return !t || !e.createdBy?.username ? !1 : e.createdBy.username === t;
}
function Dm(e, t) {
	return nd(e.responsibleRoles, t);
}
function Om(e, t, n, r, i) {
	return !Tm(n) || n.mine && Em(e, r) ? !0 : n.myResponsibility && Dm(t, i);
}
function km(e, t, n, r) {
	return Tm(t) ? e.map((e) => ({
		...e,
		cards: e.cards.filter((i) => Om(i, e, t, n, r))
	})) : e;
}
function Am(e) {
	return (e ?? []).reduce((e, t) => e + t.cards.length, 0);
}
// src/boardFilterPreference.ts
var jm = "crafterwf:board-filters";
function Mm(e, t) {
	return `${jm}:${e ?? "unknown"}:${t ?? "default"}`;
}
function Nm(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.mine == "boolean" && typeof t.myResponsibility == "boolean";
}
function Pm(e, t) {
	if (typeof window > "u") return wm();
	try {
		let n = window.localStorage.getItem(Mm(e, t));
		if (!n) return wm();
		let r = JSON.parse(n);
		return Nm(r) ? {
			mine: r.mine,
			myResponsibility: r.myResponsibility
		} : wm();
	} catch {
		return wm();
	}
}
function Fm(e, t, n) {
	if (typeof window < "u") try {
		window.localStorage.setItem(Mm(e, t), JSON.stringify(n));
	} catch {}
}
// src/utils/boardDropIndex.ts
function Im(e, t) {
	return e < 0 ? 0 : e > t ? t : e;
}
function Lm(e, t, n, r) {
	let i = e.filter((e) => e !== r), a = t.filter((e) => e !== r);
	if (!a.length) return i.length;
	let o = Im(n, a.length), s = o >= a.length, c = s ? a[a.length - 1] : a[o], l = i.indexOf(c);
	return l < 0 ? Im(n, i.length) : s ? l + 1 : l;
}
// src/components/Board.tsx
var Rm = W({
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
function zm(e, t, n, r, i) {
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
var Bm = ({ boardId: t, workflowId: n, openPackageId: r }) => {
	let i = fu(), { formatMessage: o } = G(), c = n || t, [l, d] = p(), [f, m] = p(!0), [y, b] = p(!1), [x, S] = e.useState(!1), [C, w] = e.useState(""), [T, E] = e.useState(""), [k, A] = e.useState(""), [j, M] = e.useState(r ?? null), N = e.useRef(r ?? null), [L, z] = e.useState(null), ne = e.useRef(null), [re, ie] = e.useState(!1), [ae, oe] = e.useState(!1), [se, ce] = e.useState(null), [le, ue] = e.useState(null), de = e.useRef(!1), [pe, me] = p({
		board: null,
		lists: null,
		currentUsername: void 0,
		currentUserRoles: []
	}), [he, ge] = p(() => Pm(i, c));
	s(() => {
		ge(Pm(i, c));
	}, [i, c]);
	let _e = (e) => {
		let t = {
			...he,
			[e]: !he[e]
		};
		ge(t), Fm(i, c, t);
	}, ve = u(() => pe.lists ? km(pe.lists, he, pe.currentUsername, pe.currentUserRoles) : null, [
		pe.lists,
		pe.currentUsername,
		pe.currentUserRoles,
		he
	]), ye = Am(ve), be = Am(pe.lists), xe = Tm(he) ? o(Rm.filteredPackageCount, {
		visible: ye,
		total: be
	}) : o(Rm.packageCount, { total: be });
	s(() => {
		r && (N.current = r, M(r));
	}, [r]), s(() => {
		if (!N.current || f || !pe.lists?.length) return;
		let e = N.current;
		pe.lists.some((t) => t.cards.some((t) => t.id === e)) && (M(e), N.current = null);
	}, [f, pe.lists]), s(() => {
		ne.current = L;
	}, [L]);
	let H = (e) => {
		me((t) => ({
			...t,
			lists: e
		}));
	}, Se = (e) => {
		if (!e.destination) return;
		let t = e.draggableId, n = e.destination.droppableId, r = e.source.droppableId, i = pe.lists?.find((e) => e.id === r), a = pe.lists?.find((e) => e.id === n), s = i?.cards.find((e) => e.id === t);
		if (r === n && e.source.index === e.destination.index) return;
		let c = Lm(a?.cards.map((e) => e.id) ?? [], ve?.find((e) => e.id === n)?.cards.map((e) => e.id) ?? [], e.destination.index, t), l = i?.cards.findIndex((e) => e.id === t) ?? -1;
		if (r !== n && i && a && s) {
			let e = ld(i, a, {
				contentPaths: s.contentPaths,
				contentTypes: s.contentTypes
			}, pe.currentUserRoles, o);
			if (!e.allowed) {
				Me(e.message || o(Ku));
				return;
			}
		}
		if (r !== n && a && s && zu(a.actionType)) {
			let e = Hu(a.actionType, o);
			if (e && pe.lists) {
				let i = zm(pe.lists, t, r, n, c);
				i && H(i), z({
					cardId: t,
					sourceListId: r,
					sourceIndex: l,
					targetListId: n,
					targetIndex: c,
					cardName: s.name,
					stepName: a.name,
					actionLabel: e,
					isRemoveAction: Vu(a.actionType)
				});
				return;
			}
		}
		Fe(t, r, n, c);
	}, Ce = () => {
		let e = L;
		if (e && pe.lists) {
			let t = zm(pe.lists, e.cardId, e.targetListId, e.sourceListId, e.sourceIndex);
			t && H(t);
		}
		z(null);
	}, we = () => {
		if (!L) return;
		let { cardId: e, sourceListId: t, targetListId: n, targetIndex: r } = L;
		z(null), Fe(e, t, n, r, { skipOptimistic: !0 });
	}, Te = () => {
		let e = C.trim() || o(Rm.defaultPackageTitle);
		k ? Pe(k, e, T.trim(), "blue") : d({
			code: "1001",
			message: o(Rm.noStepSelected)
		});
	}, Ee = (e) => {
		A(e), w(""), E(""), S(!0);
	}, De = () => {
		S(!1);
	}, Me = a((e) => {
		Nd(e);
	}, []), Ne = (e) => {
		let t = hd(e, o, pe.lists ?? []);
		t && Me(t);
	}, Pe = (e, t, n, r) => {
		i ? (b(!0), pd(i, e, t, n, r).subscribe({
			next: (e) => {
				b(!1), d(void 0), S(!1), w(""), E(""), Ne(e), hf(), Ie();
			},
			error(e) {
				b(!1), d({
					code: e.code,
					message: Ju(e, o)
				});
			}
		})) : d({
			code: "1001",
			message: o(Rm.siteNotAvailable)
		});
	}, Fe = (e, t, n, r, a) => {
		if (!a?.skipOptimistic && pe.lists) {
			let i = zm(pe.lists, e, t, n, r);
			i && H(i);
		}
		ie(!0), de.current = !0, md(i, e, n, r).subscribe({
			next: (e) => {
				ie(!1), de.current = !1, Ne(e), Ie();
			},
			error(e) {
				ie(!1), de.current = !1;
				let t = Ju(e, o);
				Me(t), d({
					code: e.code,
					message: t
				}), Ie();
			}
		});
	}, Ie = (e) => {
		i ? fd(i, c).subscribe({
			next: (t) => {
				let n = dd(t), r = n.lists, i = ne.current;
				if (i) {
					let e = zm(r, i.cardId, i.sourceListId, i.targetListId, i.targetIndex);
					e && (r = e);
				}
				d(void 0), me({
					board: n.board,
					lists: r,
					currentUsername: n.currentUsername,
					currentUserRoles: n.currentUserRoles ?? []
				}), m(!1), e?.onSettled?.();
			},
			error(t) {
				console.error(t), m(!1), d({
					code: t.code,
					message: Ju(t, o)
				}), e?.onSettled?.();
			}
		}) : e?.onSettled?.();
	}, Le = () => {
		oe(!0), Ie({ onSettled: () => oe(!1) });
	};
	s(() => {
		if (!i) return;
		m(!0), Ie();
		let e = setInterval(() => {
			!ne.current && !de.current && Ie();
		}, 5e3);
		return () => clearInterval(e);
	}, [i, c]);
	let W = e.useCallback(() => {
		Ie();
	}, [i, c]);
	return /* @__PURE__ */ q(D, {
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
			pe.board && /* @__PURE__ */ q(ke, {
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
					/* @__PURE__ */ K(P, {
						label: o(Rm.myPackages),
						icon: he.mine ? /* @__PURE__ */ K(h, {}) : void 0,
						onClick: () => _e("mine"),
						color: he.mine ? "primary" : "default",
						variant: he.mine ? "filled" : "outlined"
					}),
					/* @__PURE__ */ K(P, {
						label: o(Rm.myResponsibility),
						icon: he.myResponsibility ? /* @__PURE__ */ K(h, {}) : void 0,
						onClick: () => _e("myResponsibility"),
						color: he.myResponsibility ? "primary" : "default",
						variant: he.myResponsibility ? "filled" : "outlined"
					}),
					/* @__PURE__ */ K(D, { sx: { flexGrow: 1 } }),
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
						children: xe
					}),
					/* @__PURE__ */ K(Ae, {
						title: o(Rm.refreshBoard),
						children: /* @__PURE__ */ K(B, {
							onClick: Le,
							"aria-label": o(Rm.refreshBoard),
							disabled: ae,
							sx: { flexShrink: 0 },
							children: ae ? /* @__PURE__ */ K(F, { size: 24 }) : /* @__PURE__ */ K(_, {})
						})
					})
				]
			}),
			/* @__PURE__ */ K(cl, {
				onDragStart: (e) => {
					ce(e.draggableId), ue(e.source.droppableId);
				},
				onDragEnd: (e) => {
					ce(null), ue(null), Se(e);
				},
				children: /* @__PURE__ */ q(D, {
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
						l && /* @__PURE__ */ K(Re, { error: l }),
						f && !pe.lists && !l && /* @__PURE__ */ K(D, {
							sx: {
								display: "flex",
								flex: 1,
								alignItems: "center",
								justifyContent: "center",
								minHeight: 200
							},
							children: /* @__PURE__ */ K(F, { size: 32 })
						}),
						/* @__PURE__ */ K(D, {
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
								let t = se ? pe.lists?.flatMap((e) => e.cards).find((e) => e.id === se) : void 0, n = le ? pe.lists?.find((e) => e.id === le) : void 0, r = t ? ld(n, e, {
									contentPaths: t.contentPaths,
									contentTypes: t.contentTypes
								}, pe.currentUserRoles, o) : { allowed: !0 }, i = !r.allowed, a = r.message || o(Ku);
								return /* @__PURE__ */ q(fe, {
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
										borderLeft: `4px solid ${am(e.color)}`,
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
												Dm(e, pe.currentUserRoles) && /* @__PURE__ */ K(Ae, {
													arrow: !0,
													placement: "top",
													enterDelay: 200,
													title: o(Rm.responsibleRoleTooltip),
													children: /* @__PURE__ */ K(g, {
														"aria-label": o(Rm.responsibleForStep, { stepName: e.name }),
														sx: (e) => ({
															flexShrink: 0,
															fontSize: 17,
															color: e.palette.text.secondary
														})
													})
												}),
												zu(e.actionType) && /* @__PURE__ */ K(Ae, {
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
															children: o(Rm.automaticActions)
														}), Uu(e.actionType, o).map((e) => /* @__PURE__ */ q(U, {
															component: "span",
															variant: "caption",
															sx: { display: "block" },
															children: ["• ", e]
														}, e))]
													}),
													children: /* @__PURE__ */ K(B, {
														size: "small",
														"aria-label": o(Rm.automaticActionsForStep, { stepName: e.name }),
														sx: (e) => ({
															flexShrink: 0,
															p: .35,
															color: e.palette.text.secondary,
															"&:hover": {
																color: e.palette.primary.main,
																bgcolor: "action.hover"
															}
														}),
														children: /* @__PURE__ */ K(v, { sx: { fontSize: 17 } })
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
										/* @__PURE__ */ K(du, {
											droppableId: e.id,
											isDropDisabled: i,
											children: (t) => /* @__PURE__ */ q(D, {
												sx: (e) => ({
													flex: 1,
													minHeight: 0,
													display: "flex",
													flexDirection: "column",
													[`.${je.root}:not(:last-child)`]: { mb: 1 },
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
													e.cards && e.cards.map((t, n) => /* @__PURE__ */ K(ru, {
														draggableId: t.id,
														index: n,
														children: (n) => /* @__PURE__ */ K("div", {
															ref: n.innerRef,
															...n.draggableProps,
															...n.dragHandleProps,
															children: /* @__PURE__ */ K(D, {
																sx: { py: .25 },
																children: /* @__PURE__ */ K(Cm, {
																	card: t,
																	step: e,
																	detailsOpen: j === t.id,
																	onDetailsOpen: () => M(t.id),
																	onDetailsClose: () => M(null),
																	onPackageChanged: W
																})
															})
														})
													}, t.id)),
													t.placeholder,
													/* @__PURE__ */ K(D, {
														sx: {
															minHeight: 12,
															flexShrink: 0
														},
														"aria-hidden": !0
													})
												]
											})
										}),
										e.allowAddPackage && /* @__PURE__ */ K(O, {
											size: "small",
											variant: "text",
											"aria-label": o(Rm.addPackageAriaLabel),
											onClick: () => Ee(e.id),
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
											children: o(Rm.addPackage)
										})
									]
								}, e.id);
							})
						})
					]
				})
			}),
			/* @__PURE__ */ q(ee, {
				open: x,
				onClose: De,
				fullWidth: !0,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ K(R, { children: o(Rm.newPackage) }),
					/* @__PURE__ */ K(te, { children: /* @__PURE__ */ q(V, {
						spacing: 2,
						sx: { mt: 1 },
						children: [/* @__PURE__ */ K(Oe, {
							value: C,
							onChange: (e) => w(e.target.value),
							label: o(Q.title),
							placeholder: o(Rm.newPackage),
							variant: "outlined",
							fullWidth: !0,
							autoFocus: !0
						}), /* @__PURE__ */ K(Oe, {
							value: T,
							onChange: (e) => E(e.target.value),
							label: o(Q.description),
							variant: "outlined",
							fullWidth: !0,
							multiline: !0,
							minRows: 2
						})]
					}) }),
					/* @__PURE__ */ q(I, { children: [/* @__PURE__ */ K(O, {
						onClick: De,
						disabled: y,
						children: o(Q.cancel)
					}), /* @__PURE__ */ K(O, {
						onClick: Te,
						disabled: y,
						children: o(y ? Rm.creating : Rm.create)
					})] })
				]
			}),
			/* @__PURE__ */ q(ee, {
				open: !!L,
				onClose: Ce,
				fullWidth: !0,
				maxWidth: "sm",
				children: [
					/* @__PURE__ */ K(R, { children: o(Rm.confirmStepActionTitle) }),
					/* @__PURE__ */ q(te, { children: [/* @__PURE__ */ K(U, {
						variant: "body1",
						sx: { mt: .5 },
						children: o(L?.isRemoveAction ? Rm.confirmRemoveStepAction : Rm.confirmStepAction, {
							packageName: L?.cardName,
							stepName: L?.stepName,
							actionLabel: L?.actionLabel,
							strong: (e) => /* @__PURE__ */ K("strong", { children: e })
						})
					}), /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						sx: { mt: 1.5 },
						children: o(Rm.continueQuestion)
					})] }),
					/* @__PURE__ */ q(I, { children: [/* @__PURE__ */ K(O, {
						onClick: Ce,
						disabled: re,
						children: o(Q.cancel)
					}), /* @__PURE__ */ K(O, {
						onClick: we,
						variant: "contained",
						disabled: re,
						children: o(re ? Rm.moving : Rm.confirm)
					})] })
				]
			})
		]
	});
}, Vm = "@mui/icons-material/AccountTreeOutlined";
function Hm(e) {
	let t = e.icon;
	return t?.id?.trim() ? t.id : Vm;
}
function Um(e) {
	let t = Fe(), n = fu(), { formatMessage: r } = G(), i = r(Q.workflow), o = Hm(e), [c, l] = p([]), [u, d] = p(!1), [f, m] = p(!1), h = a(() => {
		n ? (d(!0), Yd(n).subscribe({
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
		ff(t, e.name, { workflowId: e.id });
	}, _ = c.length === 1 ? c[0] : null, v = c.length > 1, y = _ ? _.name : i;
	return /* @__PURE__ */ q(ct, { children: [/* @__PURE__ */ K(kt, {
		icon: { id: o },
		title: y,
		disabled: u,
		onClick: () => {
			u || (_ ? g(_) : v ? m((e) => !e) : ff(t, i, { workflowId: "" }));
		},
		onSecondaryActionClick: v ? () => {
			v && m((e) => !e);
		} : void 0,
		secondaryActionIcon: v ? /* @__PURE__ */ K(Et, { sx: {
			transform: f ? "rotate(90deg)" : "rotate(0deg)",
			transition: "transform 0.2s"
		} }) : /* @__PURE__ */ K(Tt, {})
	}), v && /* @__PURE__ */ K(Dt, {
		in: f,
		timeout: "auto",
		unmountOnExit: !0,
		children: /* @__PURE__ */ K(ht, {
			disablePadding: !0,
			dense: !0,
			children: c.map((e) => /* @__PURE__ */ K(Ot, {
				sx: {
					pl: 5,
					py: .75
				},
				onClick: () => g(e),
				children: /* @__PURE__ */ K(_t, {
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
function Wm() {
	return window.craftercms;
}
function Gm() {
	if (typeof window > "u") return null;
	let e = Wm();
	return typeof e?.getStore == "function" ? e.getStore() ?? null : null;
}
function Km(e) {
	return of(e) || ((Gm()?.getState?.())?.sites?.active?.trim() ?? "");
}
// src/utils/studioPreview.ts
function qm() {
	return Ie((e) => e.preview?.guest?.path);
}
function Jm() {
	return (Gm()?.getState?.())?.preview?.icePanelStack ?? [];
}
function Ym(e, t) {
	return e[e.length - 1]?.configuration?.widgets?.[0]?.id === t;
}
function Xm(e, t, n) {
	let r = window.craftercms;
	if (!r?.libs?.ReduxToolkit?.createAction || !r?.utils?.state?.createToolsPanelPage) throw Error("CrafterCMS Studio API not available. Ensure the plugin is loaded within Studio.");
	let { createAction: i } = r.libs.ReduxToolkit, { createToolsPanelPage: a } = r.utils.state, o = i("BATCH_ACTIONS"), s = i("EDIT_MODE_CHANGED"), c = i("PUSH_ICE_PANEL_PAGE"), l = i("POP_ICE_PANEL_PAGE"), u = Jm();
	return Ym(u, t) ? s({ editMode: !0 }) : o([
		s({ editMode: !0 }),
		...u.map(() => l()),
		c(a(e, [cf(t, n)], "icePanel"))
	]);
}
// src/components/contentComments/ContentCommentsPanel.tsx
var Zm = W({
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
function Qm(e) {
	if (e) return am(e) || e;
}
var $m = () => {
	let e = fu(), t = qm(), { formatMessage: n } = G(), [r, i] = p([]), [o, c] = p([]), [l, u] = p(!1), [d, f] = p(null), [m, h] = p(!1), [g, _] = p(!1), v = (e) => {
		Nd(Ju(e, n));
	}, S = a(() => {
		!e || !t ? (i([]), c([])) : (u(!0), f(null), wd(e, t, !0, g).subscribe({
			next(n) {
				i(n.contentComments ?? []);
				let r = n.packages ?? [];
				c(r), r.length === 1 && h(r[0].workflowPackageId), u(!1), pm(e, t), dm();
			},
			error(e) {
				f(Ju(e, n)), i([]), c([]), u(!1);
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
		e && t && Td(e, Cd.CONTENT, t, !0, g).subscribe({
			next(e) {
				i(e.comments ?? []);
			},
			error: v
		});
	}, w = (t) => {
		Ed(e, t, !0, g).subscribe({
			next(e) {
				let n = e.comments ?? [];
				c((e) => e.map((e) => e.workflowPackageId === t ? {
					...e,
					comments: n
				} : e));
			},
			error: v
		});
	}, T = (n, r) => {
		t && kd(e, t, n, r).subscribe({
			next() {
				C(), dm();
			},
			error: v
		});
	}, E = (t, n, r) => {
		Od(e, t, n, r).subscribe({
			next() {
				w(t), dm();
			},
			error: v
		});
	}, O = (t, n) => {
		Ad(e, t, n).subscribe({
			next() {
				C(), o.forEach((e) => w(e.workflowPackageId)), dm();
			},
			error: v
		});
	}, k = (t, n) => {
		jd(e, t, n).subscribe({
			next() {
				C(), o.forEach((e) => w(e.workflowPackageId)), dm();
			},
			error: v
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
		children: t ? l ? /* @__PURE__ */ K(D, {
			sx: {
				display: "flex",
				justifyContent: "center",
				pt: 2,
				pb: 4
			},
			children: /* @__PURE__ */ K(F, { size: 28 })
		}) : d ? /* @__PURE__ */ K(U, {
			variant: "body2",
			color: "error",
			children: d
		}) : /* @__PURE__ */ q(ct, { children: [/* @__PURE__ */ q(V, {
			spacing: .75,
			children: [/* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				sx: {
					fontWeight: 600,
					letterSpacing: .06,
					textTransform: "uppercase"
				},
				children: n(Zm.pageComments)
			}), /* @__PURE__ */ K(jp, {
				compact: !0,
				comments: r,
				onAddComment: T,
				onResolveComment: O,
				onArchiveComment: k,
				showArchived: g,
				onShowArchivedChange: A
			})]
		}), j && /* @__PURE__ */ q(ct, { children: [
			/* @__PURE__ */ K(z, { flexItem: !0 }),
			/* @__PURE__ */ K(U, {
				variant: "caption",
				color: "text.secondary",
				sx: {
					fontWeight: 600,
					letterSpacing: .06,
					textTransform: "uppercase"
				},
				children: n(Zm.workflowCards)
			}),
			o.map((e) => {
				let t = m === e.workflowPackageId, n = e.comments?.length ?? 0, r = Qm(e.coverColor);
				return /* @__PURE__ */ q(y, {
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
					children: [/* @__PURE__ */ K(x, {
						expandIcon: /* @__PURE__ */ K(Et, {}),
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
								r && /* @__PURE__ */ K(D, { sx: {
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
								/* @__PURE__ */ K(P, {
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
					}), /* @__PURE__ */ K(b, {
						sx: {
							pt: 0,
							px: 1.25,
							pb: 1.25
						},
						children: /* @__PURE__ */ K(jp, {
							compact: !0,
							comments: e.comments ?? [],
							onAddComment: (t, n) => E(e.workflowPackageId, t, n),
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
			children: n(Zm.noContentInPreview)
		})
	});
};
// src/i18n/useWidgetTitle.ts
function eh(e, t) {
	let { formatMessage: n } = G();
	return typeof e == "string" && e.trim() ? e : e && typeof e == "object" && "id" in e ? n(e) : n(t);
}
// src/utils/toolbarBadge.tsx
var th = { "& .MuiBadge-badge": {
	fontSize: "0.65rem",
	fontWeight: 600,
	minWidth: 16,
	height: 16,
	padding: "0 4px",
	boxShadow: "0 0 0 2px var(--mui-palette-background-paper, #fff)"
} }, nh = { "& .MuiBadge-badge": {
	minWidth: 8,
	width: 8,
	height: 8,
	padding: 0,
	fontSize: 0,
	lineHeight: 0,
	boxShadow: "0 0 0 2px var(--mui-palette-background-paper, #fff)"
} };
function rh({ count: e = 0, overdueCount: t = 0, color: n = "error", max: r = 99, sx: i, children: a, ...o }) {
	let s = t > 0, c = e > 0, l = Array.isArray(i) ? i : [i];
	return !s && !c ? /* @__PURE__ */ K(ct, { children: a }) : s ? /* @__PURE__ */ K(E, {
		badgeContent: t,
		color: n,
		max: r,
		overlap: "circular",
		sx: [th, ...l],
		...o,
		children: a
	}) : /* @__PURE__ */ K(E, {
		variant: "dot",
		color: n,
		overlap: "circular",
		sx: [...l, nh],
		...o,
		children: a
	});
}
// src/components/contentComments/ContentCommentsToolbarButton.tsx
var ih = "de.xima.craftercms.plugin.crafterwf.contentCommentsPanel", ah = W({
	title: {
		id: "de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton.title",
		defaultMessage: "Comments"
	},
	noPageInPreview: {
		id: "de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton.noPageInPreview",
		defaultMessage: "Open a page in preview to see comments"
	}
});
function oh(e) {
	let t = Fe(), n = fu(), r = qm(), { formatMessage: i } = G(), o = eh(e.title, ah.title), [c, l] = p(0), [u, d] = p(0), [f, m] = p(), [h, g] = p(), [_, v] = p(!1);
	s(() => {
		let e = bt().subscribe({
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
		!n || !r ? (l(0), d(0)) : wd(n, r, !0, !1).subscribe({
			next(e) {
				let t = _m(vm(e.contentComments ?? [], e.packages ?? []), f, h, n, r);
				l(t.unreadCount), d(t.mentionCount);
			},
			error(e) {
				Tu(e) && e.code === "SCHEMA_NOT_READY" ? (v(!0), l(0), d(0)) : console.error(e);
			}
		});
	}, [
		r,
		f,
		h,
		n
	]);
	s(() => {
		if (_) return;
		y();
		let e = window.setInterval(y, 3e4), t = () => y();
		return window.addEventListener(um, t), () => {
			window.clearInterval(e), window.removeEventListener(um, t);
		};
	}, [y, _]);
	let b = () => {
		n && r && (pm(n, r), l(0), d(0)), t(Xm(o, ih, n ?? void 0)), y();
	};
	return /* @__PURE__ */ K(Ae, {
		title: r ? o : i(ah.noPageInPreview),
		children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
			"aria-label": o,
			size: "large",
			disabled: !r,
			...e,
			onClick: b,
			children: /* @__PURE__ */ K(rh, {
				count: c,
				overdueCount: u,
				color: u > 0 ? "error" : "primary",
				children: /* @__PURE__ */ K(At, {})
			})
		}) })
	});
}
// src/api/notificationApi.ts
var sh = "crafterwf:notifications-updated";
function ch() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(sh));
}
function lh(e, t = !1, n = !0, r = !1) {
	return Eu(e, "notification/list", {
		unreadOnly: t,
		includeResolved: n,
		includeArchived: r
	});
}
function uh(e) {
	return Eu(e, "notification/unread-count");
}
function dh(e, t) {
	return Du(e, "notification/mark-read", { notificationIds: t });
}
function fh(e, t, n) {
	return Du(e, "notification/resolve", {
		notificationId: t,
		resolved: n
	});
}
function ph(e, t, n) {
	return Du(e, "notification/archive", {
		notificationId: t,
		archived: n
	});
}
function mh(e) {
	return Eu(e, "notification/preferences/get");
}
function hh(e, t) {
	return Du(e, "notification/preferences/save", {
		deliveryMode: t.deliveryMode,
		summaryTime: t.summaryTime ?? null,
		emailEnabled: t.emailEnabled
	});
}
// src/utils/notificationNavigation.ts
var gh = W({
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
}), _h = {
	CONTENT: Cd.CONTENT,
	WORKFLOW_PACKAGE: Cd.WORKFLOW_PACKAGE
};
function vh(e, t) {
	switch (e) {
		case _h.CONTENT: return t(gh.targetContent);
		case _h.WORKFLOW_PACKAGE: return t(gh.targetWorkflowPackage);
		default: return e || null;
	}
}
function yh(e, t) {
	return e.targetTitle ? e.targetTitle : e.targetId ? e.targetId : t(gh.open);
}
function bh(e) {
	return !!(e.targetType && e.targetId);
}
function xh(e, t, n, r, i, a) {
	let { targetType: o, targetId: s, targetWorkflowId: c } = n;
	if (o && s && t) switch (o) {
		case _h.CONTENT:
			a ? a(s, n.targetTitle || s) : i(s, n.targetTitle || s);
			break;
		case _h.WORKFLOW_PACKAGE: c ? pf(e, c, s) : yd(t, s).subscribe({
			next(t) {
				let n = t?.workflowPackage?.workflowId;
				n && pf(e, n, s);
			},
			error(e) {
				Nd(Ju(e, r));
			}
		});
	}
}
// src/components/notifications/NotificationsPanel.tsx
var Sh = W({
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
function Ch(e, t) {
	if (!e) return "";
	let n = new Date(e);
	return Number.isNaN(n.getTime()) ? e : n.toLocaleString(t);
}
var wh = () => {
	let e = fu(), t = Fe(), { previewPath: n, inspectPath: r } = kf(), { formatMessage: i, locale: o } = G(), [c, l] = p([]), [u, d] = p(!1), [f, m] = p(null), [h, g] = p(!1), [_, v] = p(null), [y, b] = p(!1), [x, S] = p(!1), [C, w] = p(null), T = (e) => {
		Nd(Ju(e, i));
	}, E = a(() => {
		e ? (b(!0), w(null), mh(e).subscribe({
			next(e) {
				v(e ?? null), b(!1);
			},
			error(e) {
				v(null), b(!1), w(Ju(e, i));
			}
		})) : v(null);
	}, [i, e]), k = a(() => {
		e ? (d(!0), m(null), lh(e, !1, !0, h).subscribe({
			next(t) {
				let n = t.notifications ?? [];
				l(n), d(!1);
				let r = n.filter((e) => !e.read).map((e) => e.id);
				r.length === 0 ? ch() : dh(e, r).subscribe({
					next() {
						l((e) => e.map((e) => r.includes(e.id) ? {
							...e,
							read: !0
						} : e)), ch();
					},
					error(e) {
						Nd(Ju(e, i));
					}
				});
			},
			error(e) {
				m(Ju(e, i)), l([]), d(!1);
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
		E();
	}, [E]);
	let A = () => {
		e && _ && (S(!0), w(null), hh(e, {
			deliveryMode: _.deliveryMode,
			summaryTime: _.summaryTime,
			emailEnabled: _.emailEnabled
		}).subscribe({
			next(e) {
				v(e ?? _), S(!1);
			},
			error(e) {
				S(!1), w(Ju(e, i));
			}
		}));
	}, j = (a) => {
		bh(a) && xh(t, e, a, i, n, r);
	}, M = (t, n) => {
		fh(e, t, n).subscribe({
			next() {
				k();
			},
			error: T
		});
	}, N = (t, n) => {
		ph(e, t, n).subscribe({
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
			/* @__PURE__ */ q(D, {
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
						children: i(Sh.emailDelivery)
					}),
					/* @__PURE__ */ K(U, {
						variant: "caption",
						color: "text.secondary",
						sx: {
							display: "block",
							mb: 1
						},
						children: i(Sh.emailDeliveryDescription)
					}),
					y && !_ ? /* @__PURE__ */ K(F, { size: 20 }) : _ ? /* @__PURE__ */ q(V, {
						spacing: 1,
						children: [
							/* @__PURE__ */ K(re, {
								control: /* @__PURE__ */ K(ve, {
									size: "small",
									checked: _.emailEnabled,
									onChange: (e, t) => v((e) => e && {
										...e,
										emailEnabled: t
									})
								}),
								label: i(Sh.sendEmail)
							}),
							/* @__PURE__ */ q(Oe, {
								select: !0,
								size: "small",
								fullWidth: !0,
								label: i(Sh.delivery),
								value: _.deliveryMode,
								disabled: !_.emailEnabled,
								onChange: (e) => v((t) => t && {
									...t,
									deliveryMode: e.target.value
								}),
								children: [/* @__PURE__ */ K(de, {
									value: "immediate",
									children: i(Sh.deliveryImmediate)
								}), /* @__PURE__ */ K(de, {
									value: "daily_summary",
									children: i(Sh.deliveryDailySummary)
								})]
							}),
							_.deliveryMode === "daily_summary" && /* @__PURE__ */ K(Oe, {
								size: "small",
								fullWidth: !0,
								label: i(Sh.summaryTime),
								placeholder: "09:00",
								value: _.summaryTime ?? "",
								disabled: !_.emailEnabled,
								onChange: (e) => v((t) => t && {
									...t,
									summaryTime: e.target.value
								}),
								helperText: i(Sh.summaryTimeHelper)
							}),
							/* @__PURE__ */ K(O, {
								size: "small",
								variant: "outlined",
								disabled: x,
								onClick: A,
								sx: { alignSelf: "flex-start" },
								children: i(x ? Sh.saving : Sh.saveEmailSettings)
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
			ee ? /* @__PURE__ */ K(D, {
				sx: {
					display: "flex",
					justifyContent: "center",
					pt: 2.5,
					pb: 4
				},
				children: /* @__PURE__ */ K(F, { size: 28 })
			}) : f ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "error",
				children: f
			}) : c.length === 0 ? /* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: { py: 1 },
				children: i(Sh.noNotifications)
			}) : /* @__PURE__ */ K(V, {
				spacing: .75,
				children: c.map((e) => {
					let t = vh(e.targetType, i), n = yh(e, i), r = bh(e);
					return /* @__PURE__ */ q(D, {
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
									e.resolved && /* @__PURE__ */ K(P, {
										label: i(Q.resolved),
										size: "small",
										color: "success",
										variant: "outlined",
										sx: {
											height: 20,
											fontSize: "0.65rem"
										}
									}),
									e.archived && /* @__PURE__ */ K(P, {
										label: i(Q.archived),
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
								children: [/* @__PURE__ */ q(D, {
									component: "span",
									color: "text.secondary",
									children: [
										t,
										":",
										" "
									]
								}), r ? /* @__PURE__ */ K(D, {
									component: "button",
									type: "button",
									title: e.targetType === "content" ? i(Sh.openInInspectMode) : void 0,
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
								}) : /* @__PURE__ */ K(D, {
									component: "span",
									color: "text.secondary",
									children: n
								})]
							}),
							/* @__PURE__ */ K(U, {
								variant: "caption",
								color: "text.secondary",
								children: Ch(e.createdOn, o)
							}),
							!e.archived && /* @__PURE__ */ q(V, {
								direction: "row",
								spacing: 1,
								sx: {
									mt: .75,
									flexWrap: "wrap"
								},
								children: [/* @__PURE__ */ K(O, {
									size: "small",
									sx: {
										px: 0,
										minWidth: 0
									},
									onClick: () => M(e.id, !e.resolved),
									children: e.resolved ? i(Q.reopen) : i(Q.resolve)
								}), /* @__PURE__ */ K(O, {
									size: "small",
									sx: {
										px: 0,
										minWidth: 0
									},
									onClick: () => N(e.id, !0),
									children: i(Q.archive)
								})]
							}),
							e.archived && /* @__PURE__ */ K(O, {
								size: "small",
								sx: {
									mt: .75,
									px: 0,
									minWidth: 0
								},
								onClick: () => N(e.id, !1),
								children: i(Q.restore)
							})
						]
					}, e.id);
				})
			}),
			!ee && !f && /* @__PURE__ */ K(O, {
				size: "small",
				sx: {
					alignSelf: "flex-start",
					px: 0,
					minWidth: 0
				},
				onClick: () => g((e) => !e),
				children: i(h ? Q.hideArchived : Q.showArchived)
			})
		]
	});
}, Th = "de.xima.craftercms.plugin.crafterwf.notificationsPanel", Eh = W({ title: {
	id: "de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton.title",
	defaultMessage: "Notifications"
} });
function Dh(e) {
	let t = Fe(), n = fu(), r = eh(e.title, Eh.title), [i, o] = p(0), [c, l] = p(!1), u = a(() => {
		n ? uh(n).subscribe({
			next(e) {
				o(e.unreadCount ?? 0);
			},
			error(e) {
				Tu(e) && e.code === "SCHEMA_NOT_READY" ? (l(!0), o(0)) : console.error(e);
			}
		}) : o(0);
	}, [n]);
	s(() => {
		if (c) return;
		u();
		let e = window.setInterval(u, 3e4), t = () => u();
		return window.addEventListener(sh, t), () => {
			window.clearInterval(e), window.removeEventListener(sh, t);
		};
	}, [u, c]);
	let d = () => {
		t(Xm(r, Th, n ?? void 0)), u();
	};
	return /* @__PURE__ */ K(Ae, {
		title: r,
		children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
			"aria-label": r,
			size: "large",
			...e,
			onClick: d,
			children: /* @__PURE__ */ K(rh, {
				count: i,
				overdueCount: 0,
				color: "error",
				children: /* @__PURE__ */ K(jt, {})
			})
		}) })
	});
}
// src/components/activeWorkflows/ActiveWorkflowsToolbarButton.tsx
var Oh = W({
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
function kh(e) {
	let t = Fe(), n = fu(), r = qm(), { formatMessage: i } = G(), o = eh(e.title, Oh.title), c = i(Q.workflow), [l, d] = p([]), [f, m] = p(!1), [h, g] = p(!1), [_, v] = p(null), [y, b] = p(!1), [x, S] = p([]), [C, w] = p(!1), T = u(() => gf(l, c), [l, c]), E = l.length, D = u(() => l.filter((e) => {
		let t = Zf(e.dueOn);
		return !!(t && t.getTime() < Date.now());
	}).length, [l]), k = a(() => {
		!n || !r ? d([]) : (m(!0), wd(n, r, !0, !1).subscribe({
			next(e) {
				d(e.packages ?? []), m(!1);
			},
			error(e) {
				Tu(e) && e.code === "SCHEMA_NOT_READY" ? w(!0) : console.error(e), d([]), m(!1);
			}
		}));
	}, [r, n]);
	s(() => {
		if (C) return;
		k();
		let e = window.setInterval(k, 3e4), t = () => k();
		return window.addEventListener(mf, t), () => {
			window.clearInterval(e), window.removeEventListener(mf, t);
		};
	}, [k, C]);
	let A = () => new Promise((e, t) => {
		n ? Yd(n).subscribe({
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
				await yf(t, n, r, e, i);
			} catch (e) {
				console.error(e), Nd(Tu(e) ? Ju(e, i) : i(Oh.startWorkflowFailed));
			} finally {
				g(!1);
			}
		}
	}, M = async () => {
		if (r) try {
			let e = x.length ? x : await A();
			if (!e.length) {
				Nd(i(Oh.noWorkflowsConfigured));
				return;
			}
			if (e.length === 1) {
				await j(e[0]);
				return;
			}
			b(!0);
		} catch (e) {
			console.error(e), Nd(Tu(e) ? Ju(e, i) : i(Oh.startWorkflowFailed));
		}
	}, N = (e) => {
		v(null), vf(t, e);
	}, P = (e) => {
		r && (E === 0 ? M() : T.length === 1 ? vf(t, T[0]) : v(e.currentTarget));
	}, L = r ? i(Oh.tooltipWithPackages, {
		title: o,
		count: E
	}) : i(Oh.noPreviewPage);
	return /* @__PURE__ */ q(ct, { children: [
		/* @__PURE__ */ K(Ae, {
			title: L,
			children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
				"aria-label": o,
				onClick: P,
				size: "large",
				disabled: !r || f || h,
				...e,
				children: /* @__PURE__ */ K(rh, {
					count: E,
					overdueCount: D,
					color: D > 0 ? "error" : "secondary",
					sx: D === 0 ? { "& .MuiBadge-badge": { backgroundColor: "#9c27b0" } } : void 0,
					children: h ? /* @__PURE__ */ K(F, {
						size: 22,
						color: "inherit"
					}) : /* @__PURE__ */ K($e, {})
				})
			}) })
		}),
		/* @__PURE__ */ K(ue, {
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
			children: T.map((e) => /* @__PURE__ */ K(de, {
				onClick: () => N(e),
				children: /* @__PURE__ */ K(le, {
					primary: e.workflowName,
					secondary: i(Oh.packageCount, { count: e.packages.length })
				})
			}, e.workflowId))
		}),
		/* @__PURE__ */ q(ee, {
			open: y,
			onClose: () => b(!1),
			fullWidth: !0,
			maxWidth: "xs",
			children: [
				/* @__PURE__ */ K(R, { children: i(Oh.startDialogTitle) }),
				/* @__PURE__ */ q(te, { children: [/* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					sx: { mb: 1 },
					children: i(Oh.startDialogText)
				}), /* @__PURE__ */ K(se, {
					disablePadding: !0,
					dense: !0,
					children: x.map((e) => /* @__PURE__ */ K(ce, {
						onClick: () => j(e),
						disabled: h,
						children: /* @__PURE__ */ K(le, { primary: e.name })
					}, e.id))
				})] }),
				/* @__PURE__ */ K(I, { children: /* @__PURE__ */ K(O, {
					onClick: () => b(!1),
					disabled: h,
					children: i(Q.cancel)
				}) })
			]
		})
	] });
}
// src/api/recycleBinApi.ts
var Ah = "crafterwf-recycle-bin-updated";
function jh(e) {
	return Eu(e, "recycle-bin/can-access");
}
function Mh(e, t = {}) {
	let { state: n = "binned", page: r = 1, pageSize: i = 10, sortBy: a = "binnedOn", sortOrder: o = "desc", q: s = "" } = t;
	return Eu(e, "recycle-bin/list", {
		state: n,
		page: r,
		pageSize: i,
		sortBy: a,
		sortOrder: o,
		q: s.trim() || void 0
	});
}
function Nh(e, t) {
	return Du(e, "recycle-bin/bin", { paths: t });
}
function Ph(e, t) {
	return Eu(e, "recycle-bin/check-restore", { id: t });
}
function Fh(e, t, n = !1) {
	return Du(e, "recycle-bin/restore", {
		id: t,
		confirmCollision: n
	});
}
function Ih(e, t) {
	return Du(e, "recycle-bin/purge", { id: t });
}
function Lh() {
	typeof window < "u" && window.dispatchEvent(new CustomEvent(Ah));
}
// src/utils/recycleBinDisplay.ts
var Rh = W({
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
}), zh = {
	new: Rh.stateNew,
	modified: Rh.stateModified,
	deleted: Rh.stateDeleted,
	locked: Rh.stateLocked,
	systemProcessing: Rh.stateSystemProcessing,
	submitted: Rh.stateSubmitted,
	scheduled: Rh.stateScheduled,
	publishing: Rh.statePublishing,
	submittedToStaging: Rh.stateSubmittedToStaging,
	submittedToLive: Rh.stateSubmittedToLive,
	disabled: Rh.stateDisabled,
	staged: Rh.stateStaged,
	live: Rh.stateLive,
	unpublished: Rh.stateUnpublished
};
function Bh(e) {
	if (!e) return "—";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? e : t.toLocaleString(qf());
}
function Vh(e, t) {
	if (!e?.trim()) return "—";
	let n = zh[e];
	return n ? t(n) : e;
}
function Hh(e) {
	return e.internalName?.trim() || e.originalPath.split("/").filter(Boolean).pop() || e.originalPath;
}
function Uh(e, t) {
	let n = Yu(e.code, e.params, t);
	return typeof e.params.path == "string" ? n : t(Rh.pathNotBinned, {
		path: e.path,
		reason: n
	});
}
// src/utils/studioContentEvents.ts
function Wh(e, t, n, r) {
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
function Gh(e, t, n) {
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
var Kh = [
	5,
	10,
	25,
	50
], qh = 300, Jh = W({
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
}), Yh = [
	{
		id: "internalName",
		label: Jh.columnName
	},
	{
		id: "originalCreatedOn",
		label: Jh.columnCreated
	},
	{
		id: "originalModifiedOn",
		label: Jh.columnLastModified
	},
	{
		id: "binnedOn",
		label: Jh.columnBinned
	}
];
function Xh({ person: e, date: t }) {
	let { formatMessage: n } = G();
	return /* @__PURE__ */ q(V, {
		spacing: .25,
		sx: { minWidth: 0 },
		children: [e ? /* @__PURE__ */ K(_p, {
			user: e,
			label: gp(e),
			size: 20,
			typographyVariant: "caption"
		}) : /* @__PURE__ */ K(U, {
			variant: "caption",
			children: n(Q.unknownUser)
		}), /* @__PURE__ */ K(U, {
			variant: "caption",
			color: "text.secondary",
			sx: { whiteSpace: "nowrap" },
			children: Bh(t)
		})]
	});
}
var Zh = () => {
	let e = Fe(), t = fu(), { previewPath: n } = kf(), { formatMessage: r } = G(), [i, o] = p([]), [c, l] = p(0), [u, d] = p(0), [f, m] = p(10), [h, g] = p("binnedOn"), [_, v] = p("desc"), [y, b] = p(""), [x, S] = p(""), [C, w] = p(!1), [T, E] = p(null), [k, A] = p(null), [j, M] = p(null), [N, re] = p(null), [ie, se] = p(null), ce = a(() => {
		t ? (w(!0), E(null), Mh(t, {
			page: u + 1,
			pageSize: f,
			sortBy: h,
			sortOrder: _,
			q: x
		}).subscribe({
			next(e) {
				o(e.items), l(e.total), w(!1);
			},
			error(e) {
				E(Ju(e, r)), o([]), l(0), w(!1);
			}
		})) : (o([]), l(0));
	}, [
		x,
		r,
		u,
		f,
		t,
		h,
		_
	]);
	s(() => {
		let e = window.setTimeout(() => S(y.trim()), qh);
		return () => window.clearTimeout(e);
	}, [y]), s(() => {
		ce();
		let e = () => ce();
		return window.addEventListener(Ah, e), () => window.removeEventListener(Ah, e);
	}, [ce]);
	let le = (e) => {
		h === e ? v((e) => e === "asc" ? "desc" : "asc") : (g(e), v("desc")), d(0);
	}, ue = async (n, i) => {
		if (t) {
			A(n.id), M("restore");
			try {
				let { item: r } = await new Promise((e, r) => {
					Fh(t, n.id, i).subscribe({
						next: e,
						error: r
					});
				});
				Wh(e, t, r.binPath, r.originalPath), Lh(), re(null);
			} catch (e) {
				let t = e;
				if (t.code === "RESTORE_PATH_TAKEN") {
					let e = t.params.originalPath;
					re({
						item: n,
						originalPath: typeof e == "string" ? e : n.originalPath
					});
				} else re(null), Nd(Ju(t, r));
			} finally {
				A(null), M(null);
			}
		}
	}, fe = async (n) => {
		if (t) {
			A(n.id), M("purge");
			try {
				await new Promise((e, r) => {
					Ih(t, n.id).subscribe({
						next: e,
						error: r
					});
				}), Gh(e, t, n.binPath), Lh();
			} catch (e) {
				Nd(Ju(e, r));
			} finally {
				A(null), M(null), se(null);
			}
		}
	}, pe = (e) => {
		t && Ph(t, e.id).subscribe({
			next(t) {
				t.collision ? re({
					item: e,
					originalPath: t.originalPath
				}) : ue(e, !1);
			},
			error(e) {
				Nd(Ju(e, r));
			}
		});
	}, me = (e) => {
		n(e.binPath, Hh(e));
	};
	return /* @__PURE__ */ q(D, {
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
					/* @__PURE__ */ K(D, {
						sx: (e) => ({
							width: 40,
							height: 40,
							borderRadius: 2,
							display: "grid",
							placeItems: "center",
							bgcolor: e.palette.error.main,
							color: e.palette.error.contrastText
						}),
						children: /* @__PURE__ */ K(et, { fontSize: "small" })
					}),
					/* @__PURE__ */ q(D, {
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
							children: r(Jh.heading)
						}), /* @__PURE__ */ K(U, {
							variant: "body2",
							color: "text.secondary",
							children: r(Jh.subheading)
						})]
					}),
					C ? null : /* @__PURE__ */ K(P, {
						size: "small",
						label: r(Jh.itemCount, { count: c })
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
					/* @__PURE__ */ K(Oe, {
						size: "small",
						placeholder: r(Jh.filterPlaceholder),
						value: y,
						onChange: (e) => {
							b(e.target.value), d(0);
						},
						sx: {
							flex: 1,
							minWidth: 220
						},
						InputProps: {
							startAdornment: /* @__PURE__ */ K(ae, {
								position: "start",
								children: /* @__PURE__ */ K(Ft, {
									fontSize: "small",
									color: "action"
								})
							}),
							endAdornment: y ? /* @__PURE__ */ K(ae, {
								position: "end",
								children: /* @__PURE__ */ K(B, {
									size: "small",
									"aria-label": r(Jh.clearFilter),
									onClick: () => b(""),
									edge: "end",
									children: /* @__PURE__ */ K(mt, { fontSize: "small" })
								})
							}) : null
						}
					}),
					/* @__PURE__ */ q(ne, {
						size: "small",
						sx: { minWidth: 180 },
						children: [/* @__PURE__ */ K(oe, {
							id: "crafterwf-recycle-bin-sort-label",
							children: r(Jh.sortBy)
						}), /* @__PURE__ */ K(_e, {
							labelId: "crafterwf-recycle-bin-sort-label",
							label: r(Jh.sortBy),
							value: h,
							onChange: (e) => {
								g(e.target.value), d(0);
							},
							children: Yh.map((e) => /* @__PURE__ */ K(de, {
								value: e.id,
								children: r(e.label)
							}, e.id))
						})]
					}),
					/* @__PURE__ */ q(ne, {
						size: "small",
						sx: { minWidth: 140 },
						children: [/* @__PURE__ */ K(oe, {
							id: "crafterwf-recycle-bin-order-label",
							children: r(Jh.order)
						}), /* @__PURE__ */ q(_e, {
							labelId: "crafterwf-recycle-bin-order-label",
							label: r(Jh.order),
							value: _,
							onChange: (e) => {
								v(e.target.value), d(0);
							},
							children: [/* @__PURE__ */ K(de, {
								value: "desc",
								children: r(Jh.newestFirst)
							}), /* @__PURE__ */ K(de, {
								value: "asc",
								children: r(Jh.oldestFirst)
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ K(z, { sx: {
				mb: 1.5,
				flexShrink: 0
			} }),
			/* @__PURE__ */ q(Se, {
				sx: {
					flex: 1,
					minHeight: 0
				},
				children: [
					C ? /* @__PURE__ */ K(D, {
						sx: {
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							py: 6
						},
						children: /* @__PURE__ */ K(F, { size: 32 })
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
							/* @__PURE__ */ K(et, { sx: {
								fontSize: 48,
								color: "text.disabled",
								opacity: .5
							} }),
							/* @__PURE__ */ K(U, {
								variant: "subtitle1",
								color: "text.secondary",
								children: r(x ? Jh.noMatches : Jh.empty)
							}),
							x ? /* @__PURE__ */ K(O, {
								size: "small",
								onClick: () => b(""),
								children: r(Jh.clearFilter)
							}) : null
						]
					}) : null,
					!C && i.length > 0 ? /* @__PURE__ */ q(be, {
						size: "small",
						stickyHeader: !0,
						children: [/* @__PURE__ */ K(Ce, { children: /* @__PURE__ */ q(Te, { children: [
							Yh.map((e) => /* @__PURE__ */ K(H, {
								sortDirection: h === e.id && _,
								children: /* @__PURE__ */ K(Ee, {
									active: h === e.id,
									direction: h === e.id ? _ : "asc",
									onClick: () => le(e.id),
									children: r(e.label)
								})
							}, e.id)),
							/* @__PURE__ */ K(H, { children: r(Jh.columnLastState) }),
							/* @__PURE__ */ K(H, {
								align: "right",
								children: r(Jh.columnActions)
							})
						] }) }), /* @__PURE__ */ K(xe, { children: i.map((e) => {
							let t = k === e.id;
							return /* @__PURE__ */ q(Te, {
								hover: !0,
								children: [
									/* @__PURE__ */ q(H, {
										sx: { minWidth: 160 },
										children: [/* @__PURE__ */ K(U, {
											variant: "body2",
											sx: { fontWeight: 600 },
											children: Hh(e)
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
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(Xh, {
										person: e.originalCreatedBy,
										date: e.originalCreatedOn
									}) }),
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(Xh, {
										person: e.originalLastModifier,
										date: e.originalModifiedOn
									}) }),
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(Xh, {
										person: e.binnedBy,
										date: e.binnedOn
									}) }),
									/* @__PURE__ */ K(H, { children: /* @__PURE__ */ K(P, {
										size: "small",
										variant: "outlined",
										label: Vh(e.originalSandboxState, r)
									}) }),
									/* @__PURE__ */ q(H, {
										align: "right",
										sx: { whiteSpace: "nowrap" },
										children: [
											/* @__PURE__ */ K(Ae, {
												title: r(Jh.previewTooltip),
												children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
													size: "small",
													"aria-label": r(Jh.previewAriaLabel, { name: Hh(e) }),
													onClick: () => me(e),
													disabled: t,
													children: /* @__PURE__ */ K(Nt, { fontSize: "small" })
												}) })
											}),
											/* @__PURE__ */ K(Ae, {
												title: r(Jh.restoreTooltip),
												children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
													size: "small",
													color: "primary",
													"aria-label": r(Jh.restoreAriaLabel, { name: Hh(e) }),
													onClick: () => pe(e),
													disabled: t,
													children: t && j === "restore" ? /* @__PURE__ */ K(F, {
														size: 18,
														color: "inherit"
													}) : /* @__PURE__ */ K(Pt, { fontSize: "small" })
												}) })
											}),
											/* @__PURE__ */ K(Ae, {
												title: r(Jh.purgeTooltip),
												children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
													size: "small",
													color: "error",
													"aria-label": r(Jh.purgeAriaLabel, { name: Hh(e) }),
													onClick: () => se(e),
													disabled: t,
													children: t && j === "purge" ? /* @__PURE__ */ K(F, {
														size: 18,
														color: "inherit"
													}) : /* @__PURE__ */ K(Mt, { fontSize: "small" })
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
			!C && c > 0 ? /* @__PURE__ */ K(we, {
				component: "div",
				count: c,
				page: u,
				onPageChange: (e, t) => d(t),
				rowsPerPage: f,
				onRowsPerPageChange: (e) => {
					m(parseInt(e.target.value, 10)), d(0);
				},
				rowsPerPageOptions: Kh,
				labelRowsPerPage: r(Q.rowsPerPage),
				labelDisplayedRows: ({ from: e, to: t, count: n }) => r(Q.displayedRows, {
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
			/* @__PURE__ */ q(ee, {
				open: !!N,
				onClose: () => re(null),
				maxWidth: "sm",
				fullWidth: !0,
				children: [
					/* @__PURE__ */ K(R, { children: r(Jh.collisionTitle) }),
					/* @__PURE__ */ K(te, { children: /* @__PURE__ */ K(L, {
						component: "div",
						children: /* @__PURE__ */ q(V, {
							spacing: 1.5,
							children: [
								/* @__PURE__ */ K(U, {
									variant: "body2",
									children: r(Jh.collisionText, {
										name: N ? Hh(N.item) : "",
										strong: (e) => /* @__PURE__ */ K("strong", { children: e })
									})
								}),
								/* @__PURE__ */ K(U, {
									variant: "body2",
									sx: { fontFamily: "monospace" },
									children: N?.originalPath
								}),
								/* @__PURE__ */ K(U, {
									variant: "body2",
									color: "warning.main",
									children: r(Jh.collisionWarning)
								})
							]
						})
					}) }),
					/* @__PURE__ */ q(I, { children: [/* @__PURE__ */ K(O, {
						onClick: () => re(null),
						children: r(Q.cancel)
					}), /* @__PURE__ */ K(O, {
						variant: "contained",
						color: "warning",
						onClick: () => N && void ue(N.item, !0),
						disabled: k === N?.item.id,
						children: r(Jh.restoreAnyway)
					})] })
				]
			}),
			/* @__PURE__ */ q(ee, {
				open: !!ie,
				onClose: () => se(null),
				maxWidth: "sm",
				fullWidth: !0,
				children: [
					/* @__PURE__ */ K(R, { children: r(Jh.purgeTitle) }),
					/* @__PURE__ */ K(te, { children: /* @__PURE__ */ K(L, {
						component: "div",
						children: /* @__PURE__ */ q(V, {
							spacing: 1.5,
							children: [
								/* @__PURE__ */ K(U, {
									variant: "body2",
									children: r(Jh.purgeQuestion, {
										name: ie ? Hh(ie) : "",
										strong: (e) => /* @__PURE__ */ K("strong", { children: e })
									})
								}),
								/* @__PURE__ */ K(U, {
									variant: "body2",
									sx: { fontFamily: "monospace" },
									children: ie?.binPath
								}),
								/* @__PURE__ */ K(U, {
									variant: "body2",
									color: "error",
									children: r(Jh.purgeWarning)
								})
							]
						})
					}) }),
					/* @__PURE__ */ q(I, { children: [/* @__PURE__ */ K(O, {
						onClick: () => se(null),
						children: r(Q.cancel)
					}), /* @__PURE__ */ K(O, {
						variant: "contained",
						color: "error",
						onClick: () => ie && void fe(ie),
						disabled: k === ie?.id,
						children: r(Jh.purgeConfirm)
					})] })
				]
			})
		]
	});
}, Qh = "de.xima.craftercms.plugin.crafterwf.recycleBinDialog";
function $h() {
	return window.craftercms?.libs?.ReduxToolkit?.createAction?.("SHOW_WIDGET_DIALOG");
}
function eg(e, t, n) {
	let r = $h();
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
		widget: cf(Qh, n)
	}));
}
// src/components/recycleBin/RecycleBinSelectDialog.tsx
var tg = [], ng = W({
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
}), rg = ({ open: e, onClose: t, onConfirm: n, excludedPaths: r = tg }) => {
	let i = fu(), { formatMessage: o } = G(), c = f(r);
	c.current = r;
	let [l, u] = p([]), [d, m] = p("recent"), [h, g] = p([]), [_, v] = p(!1), [y, b] = p(null), [x, S] = p([]), [C, w] = p(!1), [T, E] = p(null), k = a(() => {
		u([]), m("recent"), t();
	}, [t]), A = a((e, t) => {
		u((n) => t ? n.includes(e) ? n : [...n, e] : n.filter((t) => t !== e));
	}, []), j = a((e, t) => {
		A(e, t);
	}, [A]), M = a((e) => {
		u((t) => t.filter((t) => t !== e));
	}, []), N = a(() => {
		l.length !== 0 && (n(l), u([]));
	}, [n, l]), P = a(() => {
		if (!i) g([]);
		else return v(!0), b(null), rp(i).subscribe({
			next(e) {
				g(ap(e, c.current)), v(!1);
			},
			error() {
				b(o(ng.recentLoadFailed)), g([]), v(!1);
			}
		});
	}, [o, i]), F = a(() => {
		if (!i) S([]);
		else return w(!0), E(null), ip(i).subscribe({
			next(e) {
				S(ap(e, c.current)), w(!1);
			},
			error() {
				E(o(ng.unpublishedLoadFailed)), S([]), w(!1);
			}
		});
	}, [o, i]);
	s(() => {
		if (e) {
			if (d === "recent") {
				let e = P();
				return () => e?.unsubscribe();
			}
			if (d === "unpublished") {
				let e = F();
				return () => e?.unsubscribe();
			}
		}
	}, [
		d,
		P,
		F,
		e
	]);
	let L = d === "search";
	return /* @__PURE__ */ q(ee, {
		open: e,
		onClose: k,
		fullWidth: !0,
		maxWidth: "lg",
		scroll: "paper",
		children: [
			/* @__PURE__ */ K(R, { children: o(ng.dialogTitle) }),
			/* @__PURE__ */ K(te, {
				dividers: !0,
				sx: {
					p: 0,
					display: "flex",
					flexDirection: "column",
					minHeight: 420
				},
				children: /* @__PURE__ */ q(D, {
					sx: {
						display: "flex",
						flex: 1,
						minHeight: 0,
						flexDirection: {
							xs: "column",
							md: "row"
						}
					},
					children: [/* @__PURE__ */ q(D, {
						sx: {
							flex: 1,
							minWidth: 0,
							minHeight: 0,
							display: "flex",
							flexDirection: "column",
							borderRight: (e) => ({ md: `1px solid ${e.palette.divider}` })
						},
						children: [/* @__PURE__ */ q(De, {
							value: d,
							onChange: (e, t) => m(t),
							variant: "scrollable",
							scrollButtons: "auto",
							sx: {
								px: 2,
								borderBottom: (e) => `1px solid ${e.palette.divider}`,
								flexShrink: 0
							},
							children: [
								/* @__PURE__ */ K(ye, {
									value: "recent",
									label: o(ng.recentTab)
								}),
								/* @__PURE__ */ K(ye, {
									value: "unpublished",
									label: o(ng.unpublishedTab)
								}),
								/* @__PURE__ */ K(ye, {
									value: "search",
									label: o(Q.search)
								})
							]
						}), /* @__PURE__ */ q(D, {
							sx: {
								flex: 1,
								minHeight: 0,
								overflow: "hidden",
								display: "flex",
								flexDirection: "column"
							},
							children: [
								e && d === "search" ? /* @__PURE__ */ K(D, {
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
									children: /* @__PURE__ */ K(It, {
										embedded: !0,
										mode: "select",
										onClose: k,
										onSelect: A
									})
								}) : null,
								d === "recent" ? /* @__PURE__ */ K(Wf, {
									title: o(ng.recentTab),
									description: o(ng.recentDescription),
									entries: h,
									loading: _,
									error: y,
									selectedPaths: l,
									onToggle: j,
									onRefresh: P
								}) : null,
								d === "unpublished" ? /* @__PURE__ */ K(Wf, {
									title: o(ng.unpublishedTab),
									description: o(ng.unpublishedDescription),
									entries: x,
									loading: C,
									error: T,
									selectedPaths: l,
									onToggle: j,
									onRefresh: F
								}) : null
							]
						})]
					}), L ? null : /* @__PURE__ */ K(Kf, {
						selectedPaths: l,
						onRemove: M
					})]
				})
			}),
			/* @__PURE__ */ q(I, {
				sx: {
					px: 2,
					py: 1.5
				},
				children: [/* @__PURE__ */ K(O, {
					onClick: k,
					children: o(Q.cancel)
				}), /* @__PURE__ */ K(O, {
					variant: "contained",
					color: "error",
					onClick: N,
					disabled: l.length === 0,
					children: o(ng.moveToRecycleBin, { count: l.length })
				})]
			})
		]
	});
}, ig = W({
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
function ag(e) {
	let t = Fe(), n = fu(), r = qm(), { formatMessage: i } = G(), o = eh(e.title, ig.title), [c, l] = p(!1), [u, d] = p(!0), [m, h] = p(null), [g, _] = p(!1), [v, y] = p(!1), [b, x] = p(!1), [S, C] = p(null), w = f(null), T = a(() => {
		w.current?.unsubscribe(), n ? (d(!0), w.current = jh(n).subscribe({
			next(e) {
				l(e.allowed), d(!1);
			},
			error(e) {
				console.error("[crafterwf] recycle-bin/can-access failed", e), l(!1), d(!1);
			}
		})) : (l(!1), d(!1));
	}, [n]);
	s(() => (T(), () => w.current?.unsubscribe()), [T]);
	let E = (e) => {
		n && e.forEach((e) => {
			e.originalPath && e.binPath && Wh(t, n, e.originalPath, e.binPath);
		});
	}, D = async (e) => {
		if (n && e.length !== 0) {
			x(!0);
			try {
				let t = await new Promise((t, r) => {
					Nh(n, e).subscribe({
						next: t,
						error: r
					});
				});
				t.errors.length && Nd(t.errors.map((e) => Uh(e, i)).join(" ")), E(t.items), Lh();
			} catch (e) {
				Nd(Ju(e, i));
			} finally {
				x(!1), _(!1), y(!1), C(null);
			}
		}
	}, k = () => {
		h(null), r ? _(!0) : Nd(i(ig.noPreviewPage));
	}, A = () => {
		h(null), y(!0);
	}, j = () => {
		h(null), eg(t, o, n ?? void 0);
	};
	return u || !c ? null : /* @__PURE__ */ q(ct, { children: [
		/* @__PURE__ */ K(Ae, {
			title: o,
			children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
				"aria-label": o,
				size: "large",
				disabled: b,
				...e,
				onClick: (e) => h(e.currentTarget),
				children: b ? /* @__PURE__ */ K(F, {
					size: 22,
					color: "inherit"
				}) : /* @__PURE__ */ K(et, {})
			}) })
		}),
		/* @__PURE__ */ q(ue, {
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
				/* @__PURE__ */ K(de, {
					onClick: k,
					disabled: !r || b,
					children: /* @__PURE__ */ K(le, {
						primary: i(ig.binCurrentPage),
						secondary: r || i(ig.noPreviewContent)
					})
				}),
				/* @__PURE__ */ K(de, {
					onClick: A,
					disabled: b,
					children: /* @__PURE__ */ K(le, { primary: i(ig.selectItems) })
				}),
				/* @__PURE__ */ K(de, {
					onClick: j,
					disabled: b,
					children: /* @__PURE__ */ K(le, { primary: i(ig.openRecycleBin) })
				})
			]
		}),
		/* @__PURE__ */ q(ee, {
			open: g,
			onClose: () => _(!1),
			maxWidth: "sm",
			fullWidth: !0,
			children: [
				/* @__PURE__ */ K(R, { children: i(ig.confirmCurrentTitle) }),
				/* @__PURE__ */ K(te, { children: /* @__PURE__ */ K(L, { children: i(ig.confirmCurrentText, {
					path: r ?? "",
					strong: (e) => /* @__PURE__ */ K("strong", { children: e })
				}) }) }),
				/* @__PURE__ */ q(I, { children: [/* @__PURE__ */ K(O, {
					onClick: () => _(!1),
					disabled: b,
					children: i(Q.cancel)
				}), /* @__PURE__ */ K(O, {
					variant: "contained",
					color: "error",
					onClick: () => r && void D([r]),
					disabled: b || !r,
					children: i(ig.moveToRecycleBin)
				})] })
			]
		}),
		/* @__PURE__ */ K(rg, {
			open: v,
			onClose: () => y(!1),
			onConfirm: (e) => C(e)
		}),
		/* @__PURE__ */ q(ee, {
			open: !!S?.length,
			onClose: () => C(null),
			maxWidth: "sm",
			fullWidth: !0,
			children: [
				/* @__PURE__ */ K(R, { children: i(ig.confirmSelectedTitle, { count: S?.length ?? 0 }) }),
				/* @__PURE__ */ K(te, { children: /* @__PURE__ */ K(L, { children: i(ig.confirmSelectedText) }) }),
				/* @__PURE__ */ q(I, { children: [/* @__PURE__ */ K(O, {
					onClick: () => C(null),
					disabled: b,
					children: i(Q.cancel)
				}), /* @__PURE__ */ K(O, {
					variant: "contained",
					color: "error",
					onClick: () => S && void D(S),
					disabled: b,
					children: i(ig.moveToRecycleBin)
				})] })
			]
		})
	] });
}
// src/api/bypassApi.ts
function og(e, t, n) {
	return Eu(e, "workflow-bypass/check", {
		contentPaths: t.filter(Boolean).join(","),
		action: n
	});
}
// src/components/workflowBypass/WorkflowBypassDialog.tsx
var sg = W({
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
}), cg = ({ open: e, checking: t = !1, action: n, violations: r, notice: i = null, onClose: a }) => {
	let { formatMessage: o } = G();
	return /* @__PURE__ */ q(ee, {
		open: e,
		onClose: t ? void 0 : a,
		maxWidth: "sm",
		fullWidth: !0,
		sx: { zIndex: (e) => e.zIndex.modal + 20 },
		children: [
			/* @__PURE__ */ q(R, {
				sx: {
					display: "flex",
					alignItems: "center",
					gap: 1
				},
				children: [t ? /* @__PURE__ */ K(F, { size: 22 }) : /* @__PURE__ */ K(Lt, { color: "error" }), o(t ? sg.checkingTitle : sg.blockedTitle, { action: n })]
			}),
			/* @__PURE__ */ K(te, {
				dividers: !0,
				children: t ? /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					children: o(sg.checkingText)
				}) : i ? /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					children: i
				}) : /* @__PURE__ */ q(V, {
					spacing: 2,
					children: [/* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						children: o(sg.blockedText, { action: n })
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
								children: o(sg.violationWorkflow, {
									name: e.workflowName,
									strong: (e) => /* @__PURE__ */ K("strong", { children: e })
								})
							}),
							/* @__PURE__ */ K(U, {
								variant: "body2",
								children: o(sg.violationCurrentStep, {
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
			/* @__PURE__ */ K(I, { children: t ? /* @__PURE__ */ K(O, {
				onClick: a,
				children: o(Q.cancel)
			}) : /* @__PURE__ */ K(O, {
				variant: "contained",
				onClick: a,
				children: o(Q.close)
			}) })
		]
	});
};
// src/components/workflowBypass/WorkflowBypassGuard.tsx
function lg(e) {
	return typeof e != "string" || !Bd(e) ? null : e.trim();
}
function ug(e, t) {
	let n = (e.items ?? []).map((e) => lg(e.path) ?? lg(e.localId)).filter((e) => !!e);
	if (n.length) return Vd(n);
	let r = e.paths;
	if (Array.isArray(r)) return Vd(r.map((e) => lg(e)).filter((e) => !!e));
	if (typeof r == "string") {
		let e = lg(r);
		return e ? [e] : [];
	}
	let i = lg(e.path) ?? lg(e.contentPath);
	if (i) return [i];
	let a = lg(t?.preview?.guest?.path);
	return a ? [a] : [];
}
function dg(e) {
	return e.items?.some((e) => !e.availableActionsMap?.publish) ? "request_publish" : "publish";
}
function fg(e, t) {
	return `${e}:${(t.items ?? []).map((e) => e.path || e.localId || e.id || "").join(",")}:${JSON.stringify(t.scheduling ?? null)}`;
}
var pg = () => {
	let e = Fe(), { formatMessage: t } = G(), [n, r] = p(!1), [i, o] = p(!1), [c, l] = p([]), [u, d] = p(null), [m, h] = p("publish"), g = f(null), _ = f(!1), v = f(/* @__PURE__ */ new Set()), y = f(null), b = f(null), x = f([]), S = a((e) => (x.current.push(e), e), []);
	s(() => () => {
		x.current.forEach((e) => e.unsubscribe()), x.current = [];
	}, []);
	let C = a((t) => {
		t.kind === "publish" ? e(mu(t.payload)) : e(_u(t.payload));
	}, [e]), w = a(() => {
		r(!1), o(!1), l([]), d(null), g.current = null, v.current.clear();
	}, []), T = a((n, i, a, s) => {
		let c = Km(s.sites?.active);
		if (!c || _.current) return;
		let u = ug(i, s);
		if (!u.length) return;
		let f = `${n}:${u.join("|")}:${a}`;
		v.current.has(f) || (_.current = !0, g.current = {
			kind: n,
			payload: i
		}, e(n === "publish" ? hu() : vu()), o(!0), r(!0), l([]), d(null), S(og(c, u, a).subscribe({
			next(e) {
				_.current = !1, o(!1);
				let t = g.current;
				!e.blocked || !e.violations?.length ? (r(!1), v.current.add(f), g.current = null, t && C(t)) : (h(a), l(e.violations));
			},
			error(e) {
				if (_.current = !1, o(!1), Tu(e) && e.code === "SCHEMA_NOT_READY") {
					g.current = null, h(a), d(Ju(e, t));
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
		let e = Gm();
		if (!e) return;
		let t = () => {
			let t = e.getState(), n = t.dialogs?.publish, r = t.dialogs?.reject;
			if (!n?.open) y.current = null, r?.open || v.current.clear();
			else {
				let e = fg("publish", n);
				y.current !== e && (y.current = e, T("publish", n, dg(n), t));
			}
			if (!r?.open) b.current = null, n?.open || v.current.clear();
			else {
				let e = fg("reject", r);
				b.current !== e && (b.current = e, T("reject", r, "reject", t));
			}
		};
		return t(), e.subscribe(t);
	}, [T]), /* @__PURE__ */ K(cg, {
		open: n,
		checking: i,
		action: m,
		violations: c,
		notice: u,
		onClose: w
	});
};
// src/components/workflowBypass/WorkflowBypassGuardHost.tsx
function mg() {
	return null;
}
// src/utils/mountWorkflowStudioHooks.ts
function hg() {
	return e.createElement(e.Fragment, null, e.createElement(pg, null));
}
function gg() {
	if (typeof window > "u" || window.__crafterwfStudioHooksMounted) return;
	let t = () => e.createElement(ze, {
		mountGlobalDialogManager: !1,
		mountSnackbarProvider: !1
	}, e.createElement(hg));
	t.displayName = "CrafterwfStudioHooksRoot";
	let n = () => {
		let e = window.CrafterCMSNext;
		if (!e?.render || !Gm()) return !1;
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
var _g = W({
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
}), vg = ({ open: e, siteId: t, onClose: n, onInstalled: r }) => {
	let { formatMessage: i } = G(), [a, o] = p("installing"), [c, l] = p(null), [u, d] = p(), m = f(r);
	m.current = r, s(() => {
		if (!e || !t) return;
		o("installing"), l(null), d(void 0);
		let n = Jd(t).subscribe({
			next: (e) => {
				l(e), e.upToDate ? (o("success"), m.current(e)) : (o("error"), d({
					code: "?",
					message: i(_g.installIncomplete)
				}));
			},
			error(e) {
				console.error(e), o("error"), d({
					code: e.code,
					message: Ju(e, i)
				});
			}
		});
		return () => n.unsubscribe();
	}, [e, t]);
	let h = a !== "installing";
	return /* @__PURE__ */ q(ee, {
		open: e,
		onClose: h ? n : void 0,
		maxWidth: "sm",
		fullWidth: !0,
		children: [
			/* @__PURE__ */ K(R, { children: i(_g.title) }),
			/* @__PURE__ */ q(te, { children: [
				a === "installing" && /* @__PURE__ */ q(V, {
					direction: "row",
					spacing: 2,
					alignItems: "center",
					sx: { py: 2 },
					children: [/* @__PURE__ */ K(F, { size: 28 }), /* @__PURE__ */ K(U, {
						variant: "body2",
						children: i(_g.installing)
					})]
				}),
				a === "success" && c && /* @__PURE__ */ q(V, {
					spacing: 1.5,
					sx: { py: 1 },
					children: [/* @__PURE__ */ q(V, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						children: [/* @__PURE__ */ K(Rt, { color: "success" }), /* @__PURE__ */ K(U, {
							variant: "body1",
							fontWeight: 600,
							children: i(_g.installComplete)
						})]
					}), /* @__PURE__ */ K(U, {
						variant: "body2",
						color: "text.secondary",
						children: i(_g.schemaReady, {
							schemaName: c.schemaName,
							version: c.version,
							strong: (e) => /* @__PURE__ */ K("strong", { children: e })
						})
					})]
				}),
				a === "error" && /* @__PURE__ */ q(D, {
					sx: { py: 1 },
					children: [/* @__PURE__ */ q(V, {
						direction: "row",
						spacing: 1,
						alignItems: "center",
						sx: { mb: 1 },
						children: [/* @__PURE__ */ K(zt, { color: "error" }), /* @__PURE__ */ K(U, {
							variant: "body1",
							fontWeight: 600,
							children: i(_g.installFailed)
						})]
					}), u && /* @__PURE__ */ K(Re, { error: u })]
				})
			] }),
			/* @__PURE__ */ K(I, { children: /* @__PURE__ */ K(O, {
				onClick: n,
				disabled: !h,
				variant: "contained",
				children: i(Q.close)
			}) })
		]
	});
}, yg = W({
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
}), bg = ({ onSchemaReady: e }) => {
	let t = fu(), { formatMessage: n } = G(), [r, i] = p(!0), [o, c] = p(null), [l, u] = p(), [d, m] = p(!1), h = f(e);
	h.current = e;
	let g = a(() => {
		t && (i(!0), u(void 0), qd(t).subscribe({
			next: (e) => {
				c(e), i(!1), e.upToDate && h.current?.();
			},
			error(e) {
				console.error(e), i(!1), c(null), u({
					code: e.code,
					message: Ju(e, n)
				});
			}
		}));
	}, [t, n]);
	return s(() => {
		g();
	}, [g]), /* @__PURE__ */ q(D, {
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
						children: n(yg.workflowDatabase)
					}),
					r && /* @__PURE__ */ K(F, { size: 18 }),
					!r && o?.upToDate && /* @__PURE__ */ q(ct, { children: [/* @__PURE__ */ K(Rt, {
						color: "success",
						fontSize: "small",
						"aria-hidden": !0
					}), /* @__PURE__ */ K(U, {
						variant: "body1",
						component: "span",
						color: "success.main",
						fontWeight: 500,
						children: n(yg.upToDate, { version: o.version })
					})] }),
					!r && o && !o.upToDate && /* @__PURE__ */ q(ct, { children: [/* @__PURE__ */ K(U, {
						variant: "body1",
						component: "span",
						color: "warning.main",
						fontWeight: 500,
						children: o.installed ? n(yg.updateRequired, {
							version: o.version,
							latestVersion: o.latestVersion
						}) : n(yg.notInstalled)
					}), /* @__PURE__ */ K(O, {
						variant: "contained",
						size: "small",
						onClick: () => m(!0),
						children: n(o.installed ? yg.update : yg.install)
					})] })
				]
			}),
			l && /* @__PURE__ */ K(D, {
				sx: { mt: 2 },
				children: /* @__PURE__ */ K(Re, { error: l })
			}),
			t && /* @__PURE__ */ K(vg, {
				open: d,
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
function xg(e, t) {
	return d((t, n) => String(n) === "$RESET$" ? { ...e } : {
		...t,
		...n
	}, e, t);
}
// ../node_modules/@craftercms/studio-ui/utils/object.js
var Sg;
function Cg(e) {
	return e !== null && e !== Sg;
}
// ../node_modules/@craftercms/studio-ui/hooks/useEnhancedDialogState.js
function wg(e) {
	let [t, n] = xg({
		open: !1,
		isMinimized: !1,
		isFullScreen: !1,
		hasPendingChanges: !1,
		isSubmitting: !1,
		...e
	});
	return u(() => {
		let r = () => n({ open: !0 }), i = () => n({ open: !1 }), a = () => n({
			open: !1,
			isMinimized: !1,
			isFullScreen: !1,
			hasPendingChanges: !1,
			isSubmitting: !1,
			...e
		}), o = () => n({ isFullScreen: !0 }), s = () => n({ isFullScreen: !1 }), c = () => n({ isMinimized: !1 }), l = () => n({ isMinimized: !0 }), u = (e) => n({ isSubmitting: e }), d = (e) => n({ hasPendingChanges: e }), f = ({ isSubmitting: e, hasPendingChanges: r }) => {
			(Cg(e) && t.isSubmitting !== e || Cg(r) && t.hasPendingChanges !== r) && n({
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
var Tg = W({
	color: {
		id: "de.xima.craftercms.plugin.crafterwf.colorSwatchPicker.color",
		defaultMessage: "Color"
	},
	labeledColor: {
		id: "de.xima.craftercms.plugin.crafterwf.colorSwatchPicker.labeledColor",
		defaultMessage: "{label}: {color}"
	}
});
function Eg({ swatch: e, selected: t, resolveColor: n, size: r, onSelect: i }) {
	let { formatMessage: a } = G(), o = a(e.label);
	return /* @__PURE__ */ K(D, {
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
var Dg = ({ label: e, swatches: t, value: n, onChange: r, resolveColor: i = am, size: a = 28, variant: o = "menu" }) => {
	let { formatMessage: s } = G(), [c, l] = p(null), u = t.find((e) => e.id === n) ?? t[0], d = s(u.label), f = !!c, m = /* @__PURE__ */ K(D, {
		role: "radiogroup",
		"aria-label": e || s(Tg.color),
		sx: {
			display: "flex",
			flexWrap: "wrap",
			gap: 1,
			maxWidth: 320
		},
		children: t.map((e) => /* @__PURE__ */ K(Eg, {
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
	}) : /* @__PURE__ */ q(ct, { children: [/* @__PURE__ */ q(O, {
		size: "small",
		variant: "outlined",
		onClick: (e) => l(e.currentTarget),
		"aria-haspopup": "listbox",
		"aria-expanded": f,
		"aria-label": e ? s(Tg.labeledColor, {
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
			/* @__PURE__ */ K(D, {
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
			/* @__PURE__ */ K(Ut, {
				fontSize: "small",
				sx: {
					color: "text.secondary",
					ml: -.25
				}
			})
		]
	}), /* @__PURE__ */ K(pe, {
		open: f,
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
function Og(e = "") {
	return {
		contentType: "",
		pathRegex: "",
		packageNamePrefix: "",
		stepId: e
	};
}
function kg() {
	return `listener-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function Ag(e) {
	return (e ?? []).map((e, t) => ({
		...e,
		clientKey: e.id || `existing-listener-${t}`
	}));
}
// src/utils/contentTypeLabel.ts
function jg(e) {
	let t = e.split("/").filter(Boolean);
	if (t.length === 0) return e;
	let n = t[t.length - 1].replace(/[-_]/g, " "), r = n.charAt(0).toUpperCase() + n.slice(1);
	return t.length > 1 ? `${r} (${t[0].charAt(0).toUpperCase() + t[0].slice(1)})` : r;
}
// src/components/projectTools/WorkflowEventListenersSection.tsx
var Mg = "*", Ng = W({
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
function Pg(e, t) {
	return t.find((t) => t.id === e) || t.find((t) => t.label === e) || {
		id: e,
		label: e.startsWith("/") ? jg(e) : e
	};
}
var Fg = ({ steps: e, createListeners: t, editListeners: r, onCreateListenersChange: i, onEditListenersChange: a }) => {
	let o = fu(), { formatMessage: c } = G(), [l, d] = p("create"), [m, h] = p([]), g = e[0]?.id || "", _ = f(i), v = f(a);
	s(() => {
		_.current = i, v.current = a;
	}), s(() => {
		if (!o) return;
		let e = Wt(o).subscribe({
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
				let t = Pg(e.contentType, m);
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
	let y = u(() => e.filter((e) => e.id).map((e) => ({
		id: e.id,
		name: e.name?.trim() || e.id || c(Q.step)
	})), [e, c]), b = l === "create" ? t : r, x = l === "create" ? i : a, S = () => {
		x([...b, {
			...Og(g),
			clientKey: kg()
		}]);
	}, C = (e) => {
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
				children: c(Ng.intro)
			}),
			/* @__PURE__ */ q(De, {
				value: l,
				onChange: (e, t) => d(t),
				children: [/* @__PURE__ */ K(ye, {
					value: "create",
					label: c(Ng.createTab, { count: t.length })
				}), /* @__PURE__ */ K(ye, {
					value: "edit",
					label: c(Ng.editTab, { count: r.length })
				})]
			}),
			/* @__PURE__ */ K(D, {
				sx: {
					display: "flex",
					justifyContent: "flex-end"
				},
				children: /* @__PURE__ */ K(O, {
					size: "small",
					startIcon: /* @__PURE__ */ K(Bt, {}),
					onClick: S,
					children: c(Ng.addListener)
				})
			}),
			/* @__PURE__ */ q(V, {
				spacing: 1.25,
				children: [b.length === 0 && /* @__PURE__ */ K(U, {
					variant: "body2",
					color: "text.secondary",
					children: c(l === "create" ? Ng.noCreateListeners : Ng.noEditListeners)
				}), b.map((e, t) => /* @__PURE__ */ q(D, {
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
						/* @__PURE__ */ K(w, {
							size: "small",
							options: [{
								id: Mg,
								label: c(Ng.anyContentType)
							}, ...m],
							value: e.contentType ? Pg(e.contentType, m) : {
								id: Mg,
								label: c(Ng.anyContentType)
							},
							onChange: (e, n) => T(t, { contentType: n?.id === Mg ? "" : n?.id || "" }),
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
								}), t.id !== Mg && t.id !== t.label && /* @__PURE__ */ K(U, {
									variant: "caption",
									color: "text.secondary",
									children: t.id
								})]
							})),
							renderInput: (e) => /* @__PURE__ */ K(Oe, {
								...e,
								label: c(Ng.contentType)
							})
						}),
						/* @__PURE__ */ K(Oe, {
							size: "small",
							label: c(Ng.pathRegex),
							placeholder: "^/site/website/.*",
							value: e.pathRegex,
							onChange: (e) => T(t, { pathRegex: e.target.value }),
							helperText: c(Ng.pathRegexHelper)
						}),
						/* @__PURE__ */ K(Oe, {
							size: "small",
							label: c(Ng.packageNamePrefix),
							required: !0,
							value: e.packageNamePrefix,
							onChange: (e) => T(t, { packageNamePrefix: e.target.value }),
							helperText: c(Ng.packageNamePrefixHelper)
						}),
						/* @__PURE__ */ q(ne, {
							size: "small",
							required: !0,
							children: [/* @__PURE__ */ K(oe, {
								id: `listener-step-${e.clientKey}`,
								children: c(Ng.targetStep)
							}), /* @__PURE__ */ K(_e, {
								labelId: `listener-step-${e.clientKey}`,
								label: c(Ng.targetStep),
								value: e.stepId || "",
								onChange: (e) => T(t, { stepId: e.target.value }),
								children: y.map((e) => /* @__PURE__ */ K(de, {
									value: e.id,
									children: e.name
								}, e.id))
							})]
						}),
						/* @__PURE__ */ K(B, {
							"aria-label": c(Ng.removeListener),
							onClick: () => C(t),
							sx: { mt: {
								xs: 0,
								md: .5
							} },
							children: /* @__PURE__ */ K(et, {})
						})
					]
				}, e.clientKey))]
			})
		]
	});
}, Ig = W({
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
}), Lg = ({ open: e, stepName: t, responsibleRoles: n, contentRule: r, onClose: i, onClosed: a, onSave: o }) => {
	let { formatMessage: s } = G();
	return /* @__PURE__ */ K(dt, {
		open: e,
		onClose: i,
		onClosed: a,
		maxWidth: "sm",
		title: s(Ig.dialogTitle, { stepName: t }),
		children: /* @__PURE__ */ K(Rg, {
			responsibleRoles: n,
			contentRule: r,
			onSave: o
		})
	});
}, Rg = ({ responsibleRoles: e, contentRule: t, onSave: r, onClose: i }) => {
	let { formatMessage: a } = G(), o = fu(), [c, l] = p(e), [d, f] = p(t.mode), [m, h] = p((t.pathPatterns ?? []).join("\n")), [g, _] = p((t.contentTypes ?? []).join("\n")), [v, y] = p([]), [b, x] = p();
	s(() => {
		let e = Zd(o).subscribe({
			next({ roles: e }) {
				y(e ?? []);
			},
			error(e) {
				x({
					code: e.code,
					message: Ju(e, a)
				});
			}
		});
		return () => e.unsubscribe();
	}, [o, a]);
	let S = u(() => {
		let t = new Set(v.map((e) => e.toLowerCase()));
		return [...v, ...e.filter((e) => !t.has(e.toLowerCase()))];
	}, [v, e]), C = (e) => e.split(/\r?\n/).map((e) => e.trim()).filter(Boolean);
	return /* @__PURE__ */ q(ct, { children: [/* @__PURE__ */ K(ft, { children: /* @__PURE__ */ q(V, {
		spacing: 2.5,
		children: [/* @__PURE__ */ q(D, { children: [
			/* @__PURE__ */ K(U, {
				variant: "subtitle2",
				fontWeight: 600,
				gutterBottom: !0,
				children: a(Ig.responsibleRolesHeading)
			}),
			/* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: { mb: 1 },
				children: a(Ig.responsibleRolesHint)
			}),
			b && /* @__PURE__ */ K(Re, { error: b }),
			/* @__PURE__ */ K(w, {
				multiple: !0,
				options: S,
				value: c,
				onChange: (e, t) => l(t),
				isOptionEqualToValue: (e, t) => e.toLowerCase() === t.toLowerCase(),
				renderTags: (e, t) => e.map((e, r) => /* @__PURE__ */ n(P, {
					...t({ index: r }),
					key: e,
					label: e,
					size: "small"
				})),
				renderInput: (e) => /* @__PURE__ */ K(Oe, {
					...e,
					label: a(Ig.responsibleRoles),
					placeholder: a(Ig.selectRoles),
					size: "small",
					sx: { mt: 1 }
				})
			})
		] }), /* @__PURE__ */ q(D, { children: [
			/* @__PURE__ */ K(U, {
				variant: "subtitle2",
				fontWeight: 600,
				gutterBottom: !0,
				children: a(Ig.contentHeading)
			}),
			/* @__PURE__ */ K(U, {
				variant: "body2",
				color: "text.secondary",
				sx: { mb: 1 },
				children: a(Ig.contentHint)
			}),
			/* @__PURE__ */ K(ne, {
				component: "fieldset",
				variant: "standard",
				children: /* @__PURE__ */ q(ge, {
					value: d,
					onChange: (e) => f(e.target.value),
					children: [/* @__PURE__ */ K(re, {
						value: "all",
						control: /* @__PURE__ */ K(he, { size: "small" }),
						label: a(Ig.allContent)
					}), /* @__PURE__ */ K(re, {
						value: "any",
						control: /* @__PURE__ */ K(he, { size: "small" }),
						label: a(Ig.matchingContentOnly)
					})]
				})
			}),
			d === "any" && /* @__PURE__ */ q(V, {
				spacing: 1.5,
				sx: { mt: 1 },
				children: [/* @__PURE__ */ K(Oe, {
					label: a(Ig.pathPatterns),
					value: m,
					onChange: (e) => h(e.target.value),
					multiline: !0,
					minRows: 3,
					placeholder: "/site/website/**\n/static-assets/images/**",
					helperText: a(Ig.pathPatternsHelp),
					fullWidth: !0,
					size: "small"
				}), /* @__PURE__ */ K(Oe, {
					label: a(Ig.contentTypes),
					value: g,
					onChange: (e) => _(e.target.value),
					multiline: !0,
					minRows: 2,
					placeholder: "/page/home\n/component/hero",
					helperText: a(Ig.contentTypesHelp),
					fullWidth: !0,
					size: "small"
				})]
			})
		] })]
	}) }), /* @__PURE__ */ q(Gt, { children: [/* @__PURE__ */ K(qt, {
		onClick: i,
		children: a(Q.cancel)
	}), /* @__PURE__ */ K(Kt, {
		onClick: () => {
			r(c, {
				mode: d,
				pathPatterns: d === "all" ? [] : C(m),
				contentTypes: d === "all" ? [] : C(g)
			}), i?.();
		},
		children: a(Ig.apply)
	})] })] });
};
// ../node_modules/classcat/index.js
function zg(e) {
	if (typeof e == "string" || typeof e == "number") return "" + e;
	let t = "";
	if (Array.isArray(e)) for (let n = 0, r; n < e.length; n++) (r = zg(e[n])) !== "" && (t += (t && " ") + r);
	else for (let n in e) e[n] && (t += (t && " ") + n);
	return t;
}
// ../node_modules/d3-dispatch/dist/d3-dispatch.mjs
var Bg = { value: () => {} };
function Vg() {
	for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
		if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw Error("illegal type: " + r);
		n[r] = [];
	}
	return new Hg(n);
}
function Hg(e) {
	this._ = e;
}
function Ug(e, t) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var n = "", r = e.indexOf(".");
		if (r >= 0 && (n = e.slice(r + 1), e = e.slice(0, r)), e && !t.hasOwnProperty(e)) throw Error("unknown type: " + e);
		return {
			type: e,
			name: n
		};
	});
}
Hg.prototype = Vg.prototype = {
	constructor: Hg,
	on: function(e, t) {
		var n = this._, r = Ug(e + "", n), i, a = -1, o = r.length;
		if (arguments.length < 2) {
			for (; ++a < o;) if ((i = (e = r[a]).type) && (i = Wg(n[i], e.name))) return i;
		} else {
			if (t != null && typeof t != "function") throw Error("invalid callback: " + t);
			for (; ++a < o;) if (i = (e = r[a]).type) n[i] = Gg(n[i], e.name, t);
			else if (t == null) for (i in n) n[i] = Gg(n[i], e.name, null);
			return this;
		}
	},
	copy: function() {
		var e = {}, t = this._;
		for (var n in t) e[n] = t[n].slice();
		return new Hg(e);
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
function Wg(e, t) {
	for (var n = 0, r = e.length, i; n < r; ++n) if ((i = e[n]).name === t) return i.value;
}
function Gg(e, t, n) {
	for (var r = 0, i = e.length; r < i; ++r) if (e[r].name === t) {
		e[r] = Bg, e = e.slice(0, r).concat(e.slice(r + 1));
		break;
	}
	return n != null && e.push({
		name: t,
		value: n
	}), e;
}
// ../node_modules/d3-selection/dist/d3-selection.mjs
var Kg = "http://www.w3.org/1999/xhtml", qg = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: Kg,
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
function Jg(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), qg.hasOwnProperty(t) ? {
		space: qg[t],
		local: e
	} : e;
}
function Yg(e) {
	return function() {
		var t = this.ownerDocument, n = this.namespaceURI;
		return n === Kg && t.documentElement.namespaceURI === Kg ? t.createElement(e) : t.createElementNS(n, e);
	};
}
function Xg(e) {
	return function() {
		return this.ownerDocument.createElementNS(e.space, e.local);
	};
}
function Zg(e) {
	var t = Jg(e);
	return (t.local ? Xg : Yg)(t);
}
function Qg() {}
function $g(e) {
	return e == null ? Qg : function() {
		return this.querySelector(e);
	};
}
function e_(e) {
	typeof e != "function" && (e = $g(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
	return new H1(r, this._parents);
}
function t_(e) {
	return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function n_() {
	return [];
}
function r_(e) {
	return e == null ? n_ : function() {
		return this.querySelectorAll(e);
	};
}
function i_(e) {
	return function() {
		return t_(e.apply(this, arguments));
	};
}
function a_(e) {
	e = typeof e == "function" ? i_(e) : r_(e);
	for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
	return new H1(r, i);
}
function o_(e) {
	return function() {
		return this.matches(e);
	};
}
function s_(e) {
	return function(t) {
		return t.matches(e);
	};
}
var c_ = Array.prototype.find;
function l_(e) {
	return function() {
		return c_.call(this.children, e);
	};
}
function u_() {
	return this.firstElementChild;
}
function d_(e) {
	return this.select(e == null ? u_ : l_(typeof e == "function" ? e : s_(e)));
}
var f_ = Array.prototype.filter;
function p_() {
	return Array.from(this.children);
}
function m_(e) {
	return function() {
		return f_.call(this.children, e);
	};
}
function h_(e) {
	return this.selectAll(e == null ? p_ : m_(typeof e == "function" ? e : s_(e)));
}
function g_(e) {
	typeof e != "function" && (e = o_(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new H1(r, this._parents);
}
function __(e) {
	return Array(e.length);
}
function v_() {
	return new H1(this._enter || this._groups.map(__), this._parents);
}
function y_(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
y_.prototype = {
	constructor: y_,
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
function b_(e) {
	return function() {
		return e;
	};
}
function x_(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new y_(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function S_(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new y_(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function C_(e) {
	return e.__data__;
}
function w_(e, t) {
	if (!arguments.length) return Array.from(this, C_);
	var n = t ? S_ : x_, r = this._parents, i = this._groups;
	typeof e != "function" && (e = b_(e));
	for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
		var u = r[l], d = i[l], f = d.length, p = T_(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
		n(u, d, h, g, c[l] = Array(f), p, t);
		for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
			for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
			y._next = b || null;
		}
	}
	return o = new H1(o, r), o._enter = s, o._exit = c, o;
}
function T_(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function E_() {
	return new H1(this._exit || this._groups.map(__), this._parents);
}
function D_(e, t, n) {
	var r = this.enter(), i = this, a = this.exit();
	return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
}
function O_(e) {
	for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
	for (; c < i; ++c) s[c] = n[c];
	return new H1(s, this._parents);
}
function k_() {
	for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
	return this;
}
function A_(e) {
	e ||= j_;
	function t(t, n) {
		return t && n ? e(t.__data__, n.__data__) : !t - !n;
	}
	for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
		for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
		c.sort(t);
	}
	return new H1(i, this._parents).order();
}
function j_(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function M_() {
	var e = arguments[0];
	return arguments[0] = this, e.apply(null, arguments), this;
}
function N_() {
	return Array.from(this);
}
function P_() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
		var o = r[i];
		if (o) return o;
	}
	return null;
}
function F_() {
	let e = 0;
	for (let t of this) ++e;
	return e;
}
function I_() {
	return !this.node();
}
function L_(e) {
	for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
	return this;
}
function R_(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function z_(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function B_(e, t) {
	return function() {
		this.setAttribute(e, t);
	};
}
function V_(e, t) {
	return function() {
		this.setAttributeNS(e.space, e.local, t);
	};
}
function H_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
	};
}
function U_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
	};
}
function W_(e, t) {
	var n = Jg(e);
	if (arguments.length < 2) {
		var r = this.node();
		return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
	}
	return this.each((t == null ? n.local ? z_ : R_ : typeof t == "function" ? n.local ? U_ : H_ : n.local ? V_ : B_)(n, t));
}
function G_(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function K_(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function q_(e, t, n) {
	return function() {
		this.style.setProperty(e, t, n);
	};
}
function J_(e, t, n) {
	return function() {
		var r = t.apply(this, arguments);
		r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
	};
}
function Y_(e, t, n) {
	return arguments.length > 1 ? this.each((t == null ? K_ : typeof t == "function" ? J_ : q_)(e, t, n ?? "")) : X_(this.node(), e);
}
function X_(e, t) {
	return e.style.getPropertyValue(t) || G_(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Z_(e) {
	return function() {
		delete this[e];
	};
}
function Q_(e, t) {
	return function() {
		this[e] = t;
	};
}
function $_(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? delete this[e] : this[e] = n;
	};
}
function e1(e, t) {
	return arguments.length > 1 ? this.each((t == null ? Z_ : typeof t == "function" ? $_ : Q_)(e, t)) : this.node()[e];
}
function t1(e) {
	return e.trim().split(/^|\s+/);
}
function n1(e) {
	return e.classList || new r1(e);
}
function r1(e) {
	this._node = e, this._names = t1(e.getAttribute("class") || "");
}
r1.prototype = {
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
function i1(e, t) {
	for (var n = n1(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function a1(e, t) {
	for (var n = n1(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function o1(e) {
	return function() {
		i1(this, e);
	};
}
function s1(e) {
	return function() {
		a1(this, e);
	};
}
function c1(e, t) {
	return function() {
		(t.apply(this, arguments) ? i1 : a1)(this, e);
	};
}
function l1(e, t) {
	var n = t1(e + "");
	if (arguments.length < 2) {
		for (var r = n1(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
		return !0;
	}
	return this.each((typeof t == "function" ? c1 : t ? o1 : s1)(n, t));
}
function u1() {
	this.textContent = "";
}
function d1(e) {
	return function() {
		this.textContent = e;
	};
}
function f1(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.textContent = t ?? "";
	};
}
function p1(e) {
	return arguments.length ? this.each(e == null ? u1 : (typeof e == "function" ? f1 : d1)(e)) : this.node().textContent;
}
function m1() {
	this.innerHTML = "";
}
function h1(e) {
	return function() {
		this.innerHTML = e;
	};
}
function g1(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.innerHTML = t ?? "";
	};
}
function _1(e) {
	return arguments.length ? this.each(e == null ? m1 : (typeof e == "function" ? g1 : h1)(e)) : this.node().innerHTML;
}
function v1() {
	this.nextSibling && this.parentNode.appendChild(this);
}
function y1() {
	return this.each(v1);
}
function b1() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function x1() {
	return this.each(b1);
}
function S1(e) {
	var t = typeof e == "function" ? e : Zg(e);
	return this.select(function() {
		return this.appendChild(t.apply(this, arguments));
	});
}
function C1() {
	return null;
}
function w1(e, t) {
	var n = typeof e == "function" ? e : Zg(e), r = t == null ? C1 : typeof t == "function" ? t : $g(t);
	return this.select(function() {
		return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
	});
}
function T1() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
function E1() {
	return this.each(T1);
}
function D1() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function O1() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function k1(e) {
	return this.select(e ? O1 : D1);
}
function A1(e) {
	return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function j1(e) {
	return function(t) {
		e.call(this, t, this.__data__);
	};
}
function M1(e) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var t = "", n = e.indexOf(".");
		return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
			type: e,
			name: t
		};
	});
}
function N1(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function P1(e, t, n) {
	return function() {
		var r = this.__on, i, a = j1(t);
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
function F1(e, t, n) {
	var r = M1(e + ""), i, a = r.length, o;
	if (arguments.length < 2) {
		var s = this.node().__on;
		if (s) {
			for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
		}
	} else {
		for (s = t ? P1 : N1, i = 0; i < a; ++i) this.each(s(r[i], t, n));
		return this;
	}
}
function I1(e, t, n) {
	var r = G_(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function L1(e, t) {
	return function() {
		return I1(this, e, t);
	};
}
function R1(e, t) {
	return function() {
		return I1(this, e, t.apply(this, arguments));
	};
}
function z1(e, t) {
	return this.each((typeof t == "function" ? R1 : L1)(e, t));
}
function* B1() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
}
var V1 = [null];
function H1(e, t) {
	this._groups = e, this._parents = t;
}
function U1() {
	return new H1([[document.documentElement]], V1);
}
function W1() {
	return this;
}
H1.prototype = U1.prototype = {
	constructor: H1,
	select: e_,
	selectAll: a_,
	selectChild: d_,
	selectChildren: h_,
	filter: g_,
	data: w_,
	enter: v_,
	exit: E_,
	join: D_,
	merge: O_,
	selection: W1,
	order: k_,
	sort: A_,
	call: M_,
	nodes: N_,
	node: P_,
	size: F_,
	empty: I_,
	each: L_,
	attr: W_,
	style: Y_,
	property: e1,
	classed: l1,
	text: p1,
	html: _1,
	raise: y1,
	lower: x1,
	append: S1,
	insert: w1,
	remove: E1,
	clone: k1,
	datum: A1,
	on: F1,
	dispatch: z1,
	[Symbol.iterator]: B1
};
function G1(e) {
	return typeof e == "string" ? new H1([[document.querySelector(e)]], [document.documentElement]) : new H1([[e]], V1);
}
var K1 = 0;
function q1() {
	return new J1();
}
function J1() {
	this._ = "@" + (++K1).toString(36);
}
J1.prototype = q1.prototype = {
	constructor: J1,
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
function Y1(e) {
	let t;
	for (; t = e.sourceEvent;) e = t;
	return e;
}
function X1(e, t) {
	if (e = Y1(e), t === void 0 && (t = e.currentTarget), t) {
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
var Z1 = { passive: !1 }, Q1 = {
	capture: !0,
	passive: !1
};
function $1(e) {
	e.stopImmediatePropagation();
}
function e0(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function t0(e) {
	var t = e.document.documentElement, n = G1(e).on("dragstart.drag", e0, Q1);
	"onselectstart" in t ? n.on("selectstart.drag", e0, Q1) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function n0(e, t) {
	var n = e.document.documentElement, r = G1(e).on("dragstart.drag", null);
	t && (r.on("click.drag", e0, Q1), setTimeout(function() {
		r.on("click.drag", null);
	}, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
var r0 = (e) => () => e;
function i0(e, { sourceEvent: t, subject: n, target: r, identifier: i, active: a, x: o, y: s, dx: c, dy: l, dispatch: u }) {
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
i0.prototype.on = function() {
	var e = this._.on.apply(this._, arguments);
	return e === this._ ? this : e;
};
function a0(e) {
	return !e.ctrlKey && !e.button;
}
function o0() {
	return this.parentNode;
}
function s0(e, t) {
	return t ?? {
		x: e.x,
		y: e.y
	};
}
function c0() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function l0() {
	var e = a0, t = o0, n = s0, r = c0, i = {}, a = Vg("start", "drag", "end"), o = 0, s, c, l, u, d = 0;
	function f(e) {
		e.on("mousedown.drag", p).filter(r).on("touchstart.drag", g).on("touchmove.drag", _, Z1).on("touchend.drag touchcancel.drag", v).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	function p(n, r) {
		if (!u && e.call(this, n, r)) {
			var i = y(this, t.call(this, n, r), n, r, "mouse");
			i && (G1(n.view).on("mousemove.drag", m, Q1).on("mouseup.drag", h, Q1), t0(n.view), $1(n), l = !1, s = n.clientX, c = n.clientY, i("start", n));
		}
	}
	function m(e) {
		if (e0(e), !l) {
			var t = e.clientX - s, n = e.clientY - c;
			l = t * t + n * n > d;
		}
		i.mouse("drag", e);
	}
	function h(e) {
		G1(e.view).on("mousemove.drag mouseup.drag", null), n0(e.view, l), e0(e), i.mouse("end", e);
	}
	function g(n, r) {
		if (e.call(this, n, r)) for (var i = n.changedTouches, a = t.call(this, n, r), o = i.length, s = 0, c; s < o; ++s) (c = y(this, a, n, r, i[s].identifier, i[s])) && ($1(n), c("start", n, i[s]));
	}
	function _(e) {
		for (var t = e.changedTouches, n = t.length, r = 0, a; r < n; ++r) (a = i[t[r].identifier]) && (e0(e), a("drag", e, t[r]));
	}
	function v(e) {
		var t = e.changedTouches, n = t.length, r, a;
		for (u && clearTimeout(u), u = setTimeout(function() {
			u = null;
		}, 500), r = 0; r < n; ++r) (a = i[t[r].identifier]) && ($1(e), a("end", e, t[r]));
	}
	function y(e, t, r, s, c, l) {
		var u = a.copy(), d = X1(l || r, t), p, m, h;
		if ((h = n.call(e, new i0("beforestart", {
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
				case "drag": d = X1(l || a, t), _ = o;
			}
			u.call(r, e, new i0(r, {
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
		return arguments.length ? (e = typeof t == "function" ? t : r0(!!t), f) : e;
	}, f.container = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : r0(e), f) : t;
	}, f.subject = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : r0(e), f) : n;
	}, f.touchable = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : r0(!!e), f) : r;
	}, f.on = function() {
		var e = a.on.apply(a, arguments);
		return e === a ? f : e;
	}, f.clickDistance = function(e) {
		return arguments.length ? (d = (e = +e) * e, f) : Math.sqrt(d);
	}, f;
}
// ../node_modules/d3-color/dist/d3-color.mjs
function u0(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function d0(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
function f0() {}
var p0 = .7, m0 = 1 / p0, h0 = "\\s*([+-]?\\d+)\\s*", g0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", _0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", v0 = /^#([0-9a-f]{3,8})$/, y0 = RegExp(`^rgb\\(${h0},${h0},${h0}\\)$`), b0 = RegExp(`^rgb\\(${_0},${_0},${_0}\\)$`), x0 = RegExp(`^rgba\\(${h0},${h0},${h0},${g0}\\)$`), S0 = RegExp(`^rgba\\(${_0},${_0},${_0},${g0}\\)$`), C0 = RegExp(`^hsl\\(${g0},${_0},${_0}\\)$`), w0 = RegExp(`^hsla\\(${g0},${_0},${_0},${g0}\\)$`), T0 = {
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
u0(f0, A0, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: E0,
	formatHex: E0,
	formatHex8: D0,
	formatHsl: O0,
	formatRgb: k0,
	toString: k0
});
function E0() {
	return this.rgb().formatHex();
}
function D0() {
	return this.rgb().formatHex8();
}
function O0() {
	return U0(this).formatHsl();
}
function k0() {
	return this.rgb().formatRgb();
}
function A0(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = v0.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? j0(t) : n === 3 ? new F0(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? M0(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? M0(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = y0.exec(e)) ? new F0(t[1], t[2], t[3], 1) : (t = b0.exec(e)) ? new F0(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = x0.exec(e)) ? M0(t[1], t[2], t[3], t[4]) : (t = S0.exec(e)) ? M0(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = C0.exec(e)) ? H0(t[1], t[2] / 100, t[3] / 100, 1) : (t = w0.exec(e)) ? H0(t[1], t[2] / 100, t[3] / 100, t[4]) : T0.hasOwnProperty(e) ? j0(T0[e]) : e === "transparent" ? new F0(NaN, NaN, NaN, 0) : null;
}
function j0(e) {
	return new F0(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function M0(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new F0(e, t, n, r);
}
function N0(e) {
	return e instanceof f0 || (e = A0(e)), e ? (e = e.rgb(), new F0(e.r, e.g, e.b, e.opacity)) : new F0();
}
function P0(e, t, n, r) {
	return arguments.length === 1 ? N0(e) : new F0(e, t, n, r ?? 1);
}
function F0(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
u0(F0, P0, d0(f0, {
	brighter(e) {
		return e = e == null ? m0 : m0 ** +e, new F0(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? p0 : p0 ** +e, new F0(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new F0(B0(this.r), B0(this.g), B0(this.b), z0(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: I0,
	formatHex: I0,
	formatHex8: L0,
	formatRgb: R0,
	toString: R0
}));
function I0() {
	return `#${V0(this.r)}${V0(this.g)}${V0(this.b)}`;
}
function L0() {
	return `#${V0(this.r)}${V0(this.g)}${V0(this.b)}${V0((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function R0() {
	let e = z0(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${B0(this.r)}, ${B0(this.g)}, ${B0(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function z0(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function B0(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function V0(e) {
	return e = B0(e), (e < 16 ? "0" : "") + e.toString(16);
}
function H0(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new G0(e, t, n, r);
}
function U0(e) {
	if (e instanceof G0) return new G0(e.h, e.s, e.l, e.opacity);
	if (e instanceof f0 || (e = A0(e)), !e) return new G0();
	if (e instanceof G0) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new G0(o, s, c, e.opacity);
}
function W0(e, t, n, r) {
	return arguments.length === 1 ? U0(e) : new G0(e, t, n, r ?? 1);
}
function G0(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
u0(G0, W0, d0(f0, {
	brighter(e) {
		return e = e == null ? m0 : m0 ** +e, new G0(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? p0 : p0 ** +e, new G0(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new F0(J0(e >= 240 ? e - 240 : e + 120, i, r), J0(e, i, r), J0(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new G0(K0(this.h), q0(this.s), q0(this.l), z0(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = z0(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${K0(this.h)}, ${q0(this.s) * 100}%, ${q0(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function K0(e) {
	return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function q0(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function J0(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
var Y0 = Math.PI / 180, X0 = 180 / Math.PI, Z0 = 18, Q0 = .96422, $0 = 1, ev = .82521, tv = 4 / 29, nv = 6 / 29, rv = 3 * nv * nv, iv = nv * nv * nv;
function av(e) {
	if (e instanceof sv) return new sv(e.l, e.a, e.b, e.opacity);
	if (e instanceof mv) return hv(e);
	e instanceof F0 || (e = N0(e));
	var t = dv(e.r), n = dv(e.g), r = dv(e.b), i = cv((.2225045 * t + .7168786 * n + .0606169 * r) / $0), a, o;
	return t === n && n === r ? a = o = i : (a = cv((.4360747 * t + .3850649 * n + .1430804 * r) / Q0), o = cv((.0139322 * t + .0971045 * n + .7141733 * r) / ev)), new sv(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity);
}
function ov(e, t, n, r) {
	return arguments.length === 1 ? av(e) : new sv(e, t, n, r ?? 1);
}
function sv(e, t, n, r) {
	this.l = +e, this.a = +t, this.b = +n, this.opacity = +r;
}
u0(sv, ov, d0(f0, {
	brighter(e) {
		return new sv(this.l + Z0 * (e ?? 1), this.a, this.b, this.opacity);
	},
	darker(e) {
		return new sv(this.l - Z0 * (e ?? 1), this.a, this.b, this.opacity);
	},
	rgb() {
		var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, n = isNaN(this.b) ? e : e - this.b / 200;
		return t = Q0 * lv(t), e = $0 * lv(e), n = ev * lv(n), new F0(uv(3.1338561 * t - 1.6168667 * e - .4906146 * n), uv(-.9787684 * t + 1.9161415 * e + .033454 * n), uv(.0719453 * t - .2289914 * e + 1.4052427 * n), this.opacity);
	}
}));
function cv(e) {
	return e > iv ? e ** (1 / 3) : e / rv + tv;
}
function lv(e) {
	return e > nv ? e * e * e : rv * (e - tv);
}
function uv(e) {
	return 255 * (e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055);
}
function dv(e) {
	return (e /= 255) <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function fv(e) {
	if (e instanceof mv) return new mv(e.h, e.c, e.l, e.opacity);
	if (e instanceof sv || (e = av(e)), e.a === 0 && e.b === 0) return new mv(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
	var t = Math.atan2(e.b, e.a) * X0;
	return new mv(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function pv(e, t, n, r) {
	return arguments.length === 1 ? fv(e) : new mv(e, t, n, r ?? 1);
}
function mv(e, t, n, r) {
	this.h = +e, this.c = +t, this.l = +n, this.opacity = +r;
}
function hv(e) {
	if (isNaN(e.h)) return new sv(e.l, 0, 0, e.opacity);
	var t = e.h * Y0;
	return new sv(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
u0(mv, pv, d0(f0, {
	brighter(e) {
		return new mv(this.h, this.c, this.l + Z0 * (e ?? 1), this.opacity);
	},
	darker(e) {
		return new mv(this.h, this.c, this.l - Z0 * (e ?? 1), this.opacity);
	},
	rgb() {
		return hv(this).rgb();
	}
}));
var gv = -.14861, _v = 1.78277, vv = -.29227, yv = -.90649, bv = 1.97294, xv = bv * yv, Sv = bv * _v, Cv = _v * vv - yv * gv;
function wv(e) {
	if (e instanceof Ev) return new Ev(e.h, e.s, e.l, e.opacity);
	e instanceof F0 || (e = N0(e));
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = (Cv * r + xv * t - Sv * n) / (Cv + xv - Sv), a = r - i, o = (bv * (n - i) - vv * a) / yv, s = Math.sqrt(o * o + a * a) / (bv * i * (1 - i)), c = s ? Math.atan2(o, a) * X0 - 120 : NaN;
	return new Ev(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function Tv(e, t, n, r) {
	return arguments.length === 1 ? wv(e) : new Ev(e, t, n, r ?? 1);
}
function Ev(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
u0(Ev, Tv, d0(f0, {
	brighter(e) {
		return e = e == null ? m0 : m0 ** +e, new Ev(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? p0 : p0 ** +e, new Ev(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = isNaN(this.h) ? 0 : (this.h + 120) * Y0, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e), i = Math.sin(e);
		return new F0(255 * (t + n * (gv * r + _v * i)), 255 * (t + n * (vv * r + yv * i)), 255 * (t + bv * r * n), this.opacity);
	}
}));
var Dv = (e) => () => e;
function Ov(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function kv(e, t, n) {
	return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
		return (e + r * t) ** +n;
	};
}
function Av(e, t) {
	var n = t - e;
	return n ? Ov(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : Dv(isNaN(e) ? t : e);
}
function jv(e) {
	return (e = +e) == 1 ? Mv : function(t, n) {
		return n - t ? kv(t, n, e) : Dv(isNaN(t) ? n : t);
	};
}
function Mv(e, t) {
	var n = t - e;
	return n ? Ov(e, n) : Dv(isNaN(e) ? t : e);
}
var Nv = (function e(t) {
	var n = jv(t);
	function r(e, t) {
		var r = n((e = P0(e)).r, (t = P0(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = Mv(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
function Pv(e, t) {
	t ||= [];
	var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), i;
	return function(a) {
		for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
		return r;
	};
}
function Fv(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Iv(e, t) {
	for (var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, i = Array(r), a = Array(n), o = 0; o < r; ++o) i[o] = Gv(e[o], t[o]);
	for (; o < n; ++o) a[o] = t[o];
	return function(e) {
		for (o = 0; o < r; ++o) a[o] = i[o](e);
		return a;
	};
}
function Lv(e, t) {
	var n = /* @__PURE__ */ new Date();
	return e = +e, t = +t, function(r) {
		return n.setTime(e * (1 - r) + t * r), n;
	};
}
function Rv(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
function zv(e, t) {
	var n = {}, r = {}, i;
	for (i in typeof e == "object" && e || (e = {}), typeof t == "object" && t || (t = {}), t) i in e ? n[i] = Gv(e[i], t[i]) : r[i] = t[i];
	return function(e) {
		for (i in n) r[i] = n[i](e);
		return r;
	};
}
var Bv = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Vv = new RegExp(Bv.source, "g");
function Hv(e) {
	return function() {
		return e;
	};
}
function Uv(e) {
	return function(t) {
		return e(t) + "";
	};
}
function Wv(e, t) {
	var n = Bv.lastIndex = Vv.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = Bv.exec(e)) && (i = Vv.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: Rv(r, i)
	})), n = Vv.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? Uv(c[0].x) : Hv(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
function Gv(e, t) {
	var n = typeof t, r;
	return t == null || n === "boolean" ? Dv(t) : (n === "number" ? Rv : n === "string" ? (r = A0(t)) ? (t = r, Nv) : Wv : t instanceof A0 ? Nv : t instanceof Date ? Lv : Fv(t) ? Pv : Array.isArray(t) ? Iv : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? zv : Rv)(e, t);
}
var Kv = 180 / Math.PI, qv = {
	translateX: 0,
	translateY: 0,
	rotate: 0,
	skewX: 0,
	scaleX: 1,
	scaleY: 1
};
function Jv(e, t, n, r, i, a) {
	var o, s, c;
	return (o = Math.sqrt(e * e + t * t)) && (e /= o, t /= o), (c = e * n + t * r) && (n -= e * c, r -= t * c), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, c /= s), e * r < t * n && (e = -e, t = -t, c = -c, o = -o), {
		translateX: i,
		translateY: a,
		rotate: Math.atan2(t, e) * Kv,
		skewX: Math.atan(c) * Kv,
		scaleX: o,
		scaleY: s
	};
}
var Yv;
function Xv(e) {
	let t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
	return t.isIdentity ? qv : Jv(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Zv(e) {
	return e == null || (Yv ||= document.createElementNS("http://www.w3.org/2000/svg", "g"), Yv.setAttribute("transform", e), !(e = Yv.transform.baseVal.consolidate())) ? qv : (e = e.matrix, Jv(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Qv(e, t, n, r) {
	function i(e) {
		return e.length ? e.pop() + " " : "";
	}
	function a(e, r, i, a, o, s) {
		if (e !== i || r !== a) {
			var c = o.push("translate(", null, t, null, n);
			s.push({
				i: c - 4,
				x: Rv(e, i)
			}, {
				i: c - 2,
				x: Rv(r, a)
			});
		} else (i || a) && o.push("translate(" + i + t + a + n);
	}
	function o(e, t, n, a) {
		e === t ? t && n.push(i(n) + "rotate(" + t + r) : (e - t > 180 ? t += 360 : t - e > 180 && (e += 360), a.push({
			i: n.push(i(n) + "rotate(", null, r) - 2,
			x: Rv(e, t)
		}));
	}
	function s(e, t, n, a) {
		e === t ? t && n.push(i(n) + "skewX(" + t + r) : a.push({
			i: n.push(i(n) + "skewX(", null, r) - 2,
			x: Rv(e, t)
		});
	}
	function c(e, t, n, r, a, o) {
		if (e !== n || t !== r) {
			var s = a.push(i(a) + "scale(", null, ",", null, ")");
			o.push({
				i: s - 4,
				x: Rv(e, n)
			}, {
				i: s - 2,
				x: Rv(t, r)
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
var $v = Qv(Xv, "px, ", "px)", "deg)"), ey = Qv(Zv, ", ", ")", ")"), ty = 1e-12;
function ny(e) {
	return ((e = Math.exp(e)) + 1 / e) / 2;
}
function ry(e) {
	return ((e = Math.exp(e)) - 1 / e) / 2;
}
function iy(e) {
	return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var ay = (function e(t, n, r) {
	function i(e, i) {
		var a = e[0], o = e[1], s = e[2], c = i[0], l = i[1], u = i[2], d = c - a, f = l - o, p = d * d + f * f, m, h;
		if (p < ty) h = Math.log(u / s) / t, m = function(e) {
			return [
				a + e * d,
				o + e * f,
				s * Math.exp(t * e * h)
			];
		};
		else {
			var g = Math.sqrt(p), _ = (u * u - s * s + r * p) / (2 * s * n * g), v = (u * u - s * s - r * p) / (2 * u * n * g), y = Math.log(Math.sqrt(_ * _ + 1) - _);
			h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t, m = function(e) {
				var r = e * h, i = ny(y), c = s / (n * g) * (i * iy(t * r + y) - ry(y));
				return [
					a + c * d,
					o + c * f,
					s * i / ny(t * r + y)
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
function oy(e) {
	return (function t(n) {
		n = +n;
		function r(t, r) {
			var i = e((t = Tv(t)).h, (r = Tv(r)).h), a = Mv(t.s, r.s), o = Mv(t.l, r.l), s = Mv(t.opacity, r.opacity);
			return function(e) {
				return t.h = i(e), t.s = a(e), t.l = o(e ** +n), t.opacity = s(e), t + "";
			};
		}
		return r.gamma = t, r;
	})(1);
}
oy(Av), oy(Mv);
// ../node_modules/d3-timer/dist/d3-timer.mjs
var sy = 0, cy = 0, ly = 0, uy = 1e3, dy, fy, py = 0, my = 0, hy = 0, gy = typeof performance == "object" && performance.now ? performance : Date, _y = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
	setTimeout(e, 17);
};
function vy() {
	return my ||= (_y(yy), gy.now() + hy);
}
function yy() {
	my = 0;
}
function by() {
	this._call = this._time = this._next = null;
}
by.prototype = xy.prototype = {
	constructor: by,
	restart: function(e, t, n) {
		if (typeof e != "function") throw TypeError("callback is not a function");
		n = (n == null ? vy() : +n) + (t == null ? 0 : +t), !this._next && fy !== this && (fy ? fy._next = this : dy = this, fy = this), this._call = e, this._time = n, Ey();
	},
	stop: function() {
		this._call && (this._call = null, this._time = 1e400, Ey());
	}
};
function xy(e, t, n) {
	var r = new by();
	return r.restart(e, t, n), r;
}
function Sy() {
	vy(), ++sy;
	for (var e = dy, t; e;) (t = my - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
	--sy;
}
function Cy() {
	my = (py = gy.now()) + hy, sy = cy = 0;
	try {
		Sy();
	} finally {
		sy = 0, Ty(), my = 0;
	}
}
function wy() {
	var e = gy.now(), t = e - py;
	t > uy && (hy -= t, py = e);
}
function Ty() {
	for (var e, t = dy, n, r = 1e400; t;) t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : dy = n);
	fy = e, Ey(r);
}
function Ey(e) {
	sy || (cy &&= clearTimeout(cy), e - my > 24 ? (e < 1e400 && (cy = setTimeout(Cy, Math.ceil(e - gy.now() - hy) + 1)), ly &&= clearInterval(ly)) : (ly ||= (py = gy.now(), setInterval(wy, uy)), sy = 1, _y(Cy)));
}
function Dy(e, t, n) {
	var r = new by();
	return t = t == null ? 0 : +t, r.restart((n) => {
		r.stop(), e(n + t);
	}, t, n), r;
}
// ../node_modules/d3-ease/dist/d3-ease.mjs
function Oy(e) {
	return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var ky = 3;
(function e(t) {
	t = +t;
	function n(e) {
		return e ** +t;
	}
	return n.exponent = e, n;
})(ky), (function e(t) {
	t = +t;
	function n(e) {
		return 1 - (1 - e) ** t;
	}
	return n.exponent = e, n;
})(ky), (function e(t) {
	t = +t;
	function n(e) {
		return ((e *= 2) <= 1 ? e ** +t : 2 - (2 - e) ** t) / 2;
	}
	return n.exponent = e, n;
})(ky);
function Ay(e) {
	return (2 ** (-10 * e) - .0009765625) * 1.0009775171065494;
}
var jy = 4 / 11;
1 / jy / jy;
var My = 1.70158;
(function e(t) {
	t = +t;
	function n(e) {
		return (e = +e) * e * (t * (e - 1) + e);
	}
	return n.overshoot = e, n;
})(My), (function e(t) {
	t = +t;
	function n(e) {
		return --e * e * ((e + 1) * t + e) + 1;
	}
	return n.overshoot = e, n;
})(My), (function e(t) {
	t = +t;
	function n(e) {
		return ((e *= 2) < 1 ? e * e * ((t + 1) * e - t) : (e -= 2) * e * ((t + 1) * e + t) + 2) / 2;
	}
	return n.overshoot = e, n;
})(My);
var Ny = 2 * Math.PI, Py = 1, Fy = .3;
(function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= Ny);
	function i(e) {
		return t * Ay(- --e) * Math.sin((r - e) / n);
	}
	return i.amplitude = function(t) {
		return e(t, n * Ny);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Py, Fy), (function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= Ny);
	function i(e) {
		return 1 - t * Ay(e = +e) * Math.sin((e + r) / n);
	}
	return i.amplitude = function(t) {
		return e(t, n * Ny);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Py, Fy), (function e(t, n) {
	var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= Ny);
	function i(e) {
		return ((e = e * 2 - 1) < 0 ? t * Ay(-e) * Math.sin((r - e) / n) : 2 - t * Ay(e) * Math.sin((r + e) / n)) / 2;
	}
	return i.amplitude = function(t) {
		return e(t, n * Ny);
	}, i.period = function(n) {
		return e(t, n);
	}, i;
})(Py, Fy);
// ../node_modules/d3-transition/dist/d3-transition.mjs
var Iy = Vg("start", "end", "cancel", "interrupt"), Ly = [], Ry = 0, zy = 1, By = 2, Vy = 3, Hy = 4, Uy = 5, Wy = 6;
function Gy(e, t, n, r, i, a) {
	var o = e.__transition;
	if (!o) e.__transition = {};
	else if (n in o) return;
	Yy(e, n, {
		name: t,
		index: r,
		group: i,
		on: Iy,
		tween: Ly,
		time: a.time,
		delay: a.delay,
		duration: a.duration,
		ease: a.ease,
		timer: null,
		state: Ry
	});
}
function Ky(e, t) {
	var n = Jy(e, t);
	if (n.state > Ry) throw Error("too late; already scheduled");
	return n;
}
function qy(e, t) {
	var n = Jy(e, t);
	if (n.state > Vy) throw Error("too late; already running");
	return n;
}
function Jy(e, t) {
	var n = e.__transition;
	if (!n || !(n = n[t])) throw Error("transition not found");
	return n;
}
function Yy(e, t, n) {
	var r = e.__transition, i;
	r[t] = n, n.timer = xy(a, 0, n.time);
	function a(e) {
		n.state = zy, n.timer.restart(o, n.delay, n.time), n.delay <= e && o(e - n.delay);
	}
	function o(a) {
		var l, u, d, f;
		if (n.state !== zy) return c();
		for (l in r) if (f = r[l], f.name === n.name) {
			if (f.state === Vy) return Dy(o);
			f.state === Hy ? (f.state = Wy, f.timer.stop(), f.on.call("interrupt", e, e.__data__, f.index, f.group), delete r[l]) : +l < t && (f.state = Wy, f.timer.stop(), f.on.call("cancel", e, e.__data__, f.index, f.group), delete r[l]);
		}
		if (Dy(function() {
			n.state === Vy && (n.state = Hy, n.timer.restart(s, n.delay, n.time), s(a));
		}), n.state = By, n.on.call("start", e, e.__data__, n.index, n.group), n.state === By) {
			for (n.state = Vy, i = Array(d = n.tween.length), l = 0, u = -1; l < d; ++l) (f = n.tween[l].value.call(e, e.__data__, n.index, n.group)) && (i[++u] = f);
			i.length = u + 1;
		}
	}
	function s(t) {
		for (var r = t < n.duration ? n.ease.call(null, t / n.duration) : (n.timer.restart(c), n.state = Uy, 1), a = -1, o = i.length; ++a < o;) i[a].call(e, r);
		n.state === Uy && (n.on.call("end", e, e.__data__, n.index, n.group), c());
	}
	function c() {
		for (var i in n.state = Wy, n.timer.stop(), delete r[t], r) return;
		delete e.__transition;
	}
}
function Xy(e, t) {
	var n = e.__transition, r, i, a = !0, o;
	if (n) {
		for (o in t = t == null ? null : t + "", n) (r = n[o]).name === t ? (i = r.state > By && r.state < Uy, r.state = Wy, r.timer.stop(), r.on.call(i ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[o]) : a = !1;
		a && delete e.__transition;
	}
}
function Zy(e, t) {
	var n, r;
	return function() {
		var i = qy(this, e), a = i.tween;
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
function Qy(e, t, n) {
	var r, i;
	if (typeof n != "function") throw Error();
	return function() {
		var a = qy(this, e), o = a.tween;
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
function $y(e, t) {
	var n = this._id;
	if (e += "", arguments.length < 2) {
		for (var r = Jy(this.node(), n).tween, i = 0, a = r.length, o; i < a; ++i) if ((o = r[i]).name === e) return o.value;
		return null;
	}
	return this.each((t == null ? Zy : Qy)(n, e, t));
}
function e2(e, t, n) {
	var r = e._id;
	return e.each(function() {
		var e = qy(this, r);
		(e.value ||= {})[t] = n.apply(this, arguments);
	}), function(e) {
		return Jy(e, r).value[t];
	};
}
function t2(e, t) {
	var n;
	return (typeof t == "number" ? Rv : t instanceof A0 ? Nv : (n = A0(t)) ? (t = n, Nv) : Wv)(e, t);
}
function n2(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function r2(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function i2(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttribute(e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function a2(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttributeNS(e.space, e.local);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function o2(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttribute(e) : (o = this.getAttribute(e), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function s2(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttributeNS(e.space, e.local) : (o = this.getAttributeNS(e.space, e.local), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function c2(e, t) {
	var n = Jg(e), r = n === "transform" ? ey : t2;
	return this.attrTween(e, typeof t == "function" ? (n.local ? s2 : o2)(n, r, e2(this, "attr." + e, t)) : t == null ? (n.local ? r2 : n2)(n) : (n.local ? a2 : i2)(n, r, t));
}
function l2(e, t) {
	return function(n) {
		this.setAttribute(e, t.call(this, n));
	};
}
function u2(e, t) {
	return function(n) {
		this.setAttributeNS(e.space, e.local, t.call(this, n));
	};
}
function d2(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && u2(e, i)), n;
	}
	return i._value = t, i;
}
function f2(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && l2(e, i)), n;
	}
	return i._value = t, i;
}
function p2(e, t) {
	var n = "attr." + e;
	if (arguments.length < 2) return (n = this.tween(n)) && n._value;
	if (t == null) return this.tween(n, null);
	if (typeof t != "function") throw Error();
	var r = Jg(e);
	return this.tween(n, (r.local ? d2 : f2)(r, t));
}
function m2(e, t) {
	return function() {
		Ky(this, e).delay = +t.apply(this, arguments);
	};
}
function h2(e, t) {
	return t = +t, function() {
		Ky(this, e).delay = t;
	};
}
function g2(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? m2 : h2)(t, e)) : Jy(this.node(), t).delay;
}
function _2(e, t) {
	return function() {
		qy(this, e).duration = +t.apply(this, arguments);
	};
}
function v2(e, t) {
	return t = +t, function() {
		qy(this, e).duration = t;
	};
}
function y2(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? _2 : v2)(t, e)) : Jy(this.node(), t).duration;
}
function b2(e, t) {
	if (typeof t != "function") throw Error();
	return function() {
		qy(this, e).ease = t;
	};
}
function x2(e) {
	var t = this._id;
	return arguments.length ? this.each(b2(t, e)) : Jy(this.node(), t).ease;
}
function S2(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		if (typeof n != "function") throw Error();
		qy(this, e).ease = n;
	};
}
function C2(e) {
	if (typeof e != "function") throw Error();
	return this.each(S2(this._id, e));
}
function w2(e) {
	typeof e != "function" && (e = o_(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new $2(r, this._parents, this._name, this._id);
}
function T2(e) {
	if (e._id !== this._id) throw Error();
	for (var t = this._groups, n = e._groups, r = t.length, i = n.length, a = Math.min(r, i), o = Array(r), s = 0; s < a; ++s) for (var c = t[s], l = n[s], u = c.length, d = o[s] = Array(u), f, p = 0; p < u; ++p) (f = c[p] || l[p]) && (d[p] = f);
	for (; s < r; ++s) o[s] = t[s];
	return new $2(o, this._parents, this._name, this._id);
}
function E2(e) {
	return (e + "").trim().split(/^|\s+/).every(function(e) {
		var t = e.indexOf(".");
		return t >= 0 && (e = e.slice(0, t)), !e || e === "start";
	});
}
function D2(e, t, n) {
	var r, i, a = E2(t) ? Ky : qy;
	return function() {
		var o = a(this, e), s = o.on;
		s !== r && (i = (r = s).copy()).on(t, n), o.on = i;
	};
}
function O2(e, t) {
	var n = this._id;
	return arguments.length < 2 ? Jy(this.node(), n).on.on(e) : this.each(D2(n, e, t));
}
function k2(e) {
	return function() {
		var t = this.parentNode;
		for (var n in this.__transition) if (+n !== e) return;
		t && t.removeChild(this);
	};
}
function A2() {
	return this.on("end.remove", k2(this._id));
}
function j2(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = $g(e));
	for (var r = this._groups, i = r.length, a = Array(i), o = 0; o < i; ++o) for (var s = r[o], c = s.length, l = a[o] = Array(c), u, d, f = 0; f < c; ++f) (u = s[f]) && (d = e.call(u, u.__data__, f, s)) && ("__data__" in u && (d.__data__ = u.__data__), l[f] = d, Gy(l[f], t, n, f, l, Jy(u, n)));
	return new $2(a, this._parents, t, n);
}
function M2(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = r_(e));
	for (var r = this._groups, i = r.length, a = [], o = [], s = 0; s < i; ++s) for (var c = r[s], l = c.length, u, d = 0; d < l; ++d) if (u = c[d]) {
		for (var f = e.call(u, u.__data__, d, c), p, m = Jy(u, n), h = 0, g = f.length; h < g; ++h) (p = f[h]) && Gy(p, t, n, h, f, m);
		a.push(f), o.push(u);
	}
	return new $2(a, o, t, n);
}
var N2 = U1.prototype.constructor;
function P2() {
	return new N2(this._groups, this._parents);
}
function F2(e, t) {
	var n, r, i;
	return function() {
		var a = X_(this, e), o = (this.style.removeProperty(e), X_(this, e));
		return a === o ? null : a === n && o === r ? i : i = t(n = a, r = o);
	};
}
function I2(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function L2(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = X_(this, e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function R2(e, t, n) {
	var r, i, a;
	return function() {
		var o = X_(this, e), s = n(this), c = s + "";
		return s ?? (c = s = (this.style.removeProperty(e), X_(this, e))), o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s));
	};
}
function z2(e, t) {
	var n, r, i, a = "style." + t, o = "end." + a, s;
	return function() {
		var c = qy(this, e), l = c.on, u = c.value[a] == null ? s ||= I2(t) : void 0;
		(l !== n || i !== u) && (r = (n = l).copy()).on(o, i = u), c.on = r;
	};
}
function B2(e, t, n) {
	var r = (e += "") == "transform" ? $v : t2;
	return t == null ? this.styleTween(e, F2(e, r)).on("end.style." + e, I2(e)) : typeof t == "function" ? this.styleTween(e, R2(e, r, e2(this, "style." + e, t))).each(z2(this._id, e)) : this.styleTween(e, L2(e, r, t), n).on("end.style." + e, null);
}
function V2(e, t, n) {
	return function(r) {
		this.style.setProperty(e, t.call(this, r), n);
	};
}
function H2(e, t, n) {
	var r, i;
	function a() {
		var a = t.apply(this, arguments);
		return a !== i && (r = (i = a) && V2(e, a, n)), r;
	}
	return a._value = t, a;
}
function U2(e, t, n) {
	var r = "style." + (e += "");
	if (arguments.length < 2) return (r = this.tween(r)) && r._value;
	if (t == null) return this.tween(r, null);
	if (typeof t != "function") throw Error();
	return this.tween(r, H2(e, t, n ?? ""));
}
function W2(e) {
	return function() {
		this.textContent = e;
	};
}
function G2(e) {
	return function() {
		var t = e(this);
		this.textContent = t ?? "";
	};
}
function K2(e) {
	return this.tween("text", typeof e == "function" ? G2(e2(this, "text", e)) : W2(e == null ? "" : e + ""));
}
function q2(e) {
	return function(t) {
		this.textContent = e.call(this, t);
	};
}
function J2(e) {
	var t, n;
	function r() {
		var r = e.apply(this, arguments);
		return r !== n && (t = (n = r) && q2(r)), t;
	}
	return r._value = e, r;
}
function Y2(e) {
	var t = "text";
	if (arguments.length < 1) return (t = this.tween(t)) && t._value;
	if (e == null) return this.tween(t, null);
	if (typeof e != "function") throw Error();
	return this.tween(t, J2(e));
}
function X2() {
	for (var e = this._name, t = this._id, n = e4(), r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) if (c = o[l]) {
		var u = Jy(c, t);
		Gy(c, e, n, l, o, {
			time: u.time + u.delay + u.duration,
			delay: 0,
			duration: u.duration,
			ease: u.ease
		});
	}
	return new $2(r, this._parents, e, n);
}
function Z2() {
	var e, t, n = this, r = n._id, i = n.size();
	return new Promise(function(a, o) {
		var s = { value: o }, c = { value: function() {
			--i === 0 && a();
		} };
		n.each(function() {
			var n = qy(this, r), i = n.on;
			i !== e && (t = (e = i).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(c)), n.on = t;
		}), i === 0 && a();
	});
}
var Q2 = 0;
function $2(e, t, n, r) {
	this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function e4() {
	return ++Q2;
}
var t4 = U1.prototype;
$2.prototype = {
	constructor: $2,
	select: j2,
	selectAll: M2,
	selectChild: t4.selectChild,
	selectChildren: t4.selectChildren,
	filter: w2,
	merge: T2,
	selection: P2,
	transition: X2,
	call: t4.call,
	nodes: t4.nodes,
	node: t4.node,
	size: t4.size,
	empty: t4.empty,
	each: t4.each,
	on: O2,
	attr: c2,
	attrTween: p2,
	style: B2,
	styleTween: U2,
	text: K2,
	textTween: Y2,
	remove: A2,
	tween: $y,
	delay: g2,
	duration: y2,
	ease: x2,
	easeVarying: C2,
	end: Z2,
	[Symbol.iterator]: t4[Symbol.iterator]
};
var n4 = {
	time: null,
	delay: 0,
	duration: 250,
	ease: Oy
};
function r4(e, t) {
	for (var n; !(n = e.__transition) || !(n = n[t]);) if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
	return n;
}
U1.prototype.interrupt = function(e) {
	return this.each(function() {
		Xy(this, e);
	});
}, U1.prototype.transition = function(e) {
	var t, n;
	e instanceof $2 ? (t = e._id, e = e._name) : (t = e4(), (n = n4).time = vy(), e = e == null ? null : e + "");
	for (var r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && Gy(c, e, t, l, o, n || r4(c, t));
	return new $2(r, this._parents, e, t);
};
// ../node_modules/d3-zoom/dist/d3-zoom.mjs
var i4 = (e) => () => e;
function a4(e, { sourceEvent: t, target: n, transform: r, dispatch: i }) {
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
function o4(e, t, n) {
	this.k = e, this.x = t, this.y = n;
}
o4.prototype = {
	constructor: o4,
	scale: function(e) {
		return e === 1 ? this : new o4(this.k * e, this.x, this.y);
	},
	translate: function(e, t) {
		return e === 0 & t === 0 ? this : new o4(this.k, this.x + this.k * e, this.y + this.k * t);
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
var s4 = new o4(1, 0, 0);
c4.prototype = o4.prototype;
function c4(e) {
	for (; !e.__zoom;) if (!(e = e.parentNode)) return s4;
	return e.__zoom;
}
function l4(e) {
	e.stopImmediatePropagation();
}
function u4(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function d4(e) {
	return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function f4() {
	var e = this;
	return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function p4() {
	return this.__zoom || s4;
}
function m4(e) {
	return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * (e.ctrlKey ? 10 : 1);
}
function h4() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function g4(e, t, n) {
	var r = e.invertX(t[0][0]) - n[0][0], i = e.invertX(t[1][0]) - n[1][0], a = e.invertY(t[0][1]) - n[0][1], o = e.invertY(t[1][1]) - n[1][1];
	return e.translate(i > r ? (r + i) / 2 : Math.min(0, r) || Math.max(0, i), o > a ? (a + o) / 2 : Math.min(0, a) || Math.max(0, o));
}
function _4() {
	var e = d4, t = f4, n = g4, r = m4, i = h4, a = [0, 1e400], o = [[-1e400, -1e400], [1e400, 1e400]], s = 250, c = ay, l = Vg("start", "zoom", "end"), u, d, f, p = 500, m = 150, h = 0, g = 10;
	function _(e) {
		e.property("__zoom", p4).on("wheel.zoom", w, { passive: !1 }).on("mousedown.zoom", T).on("dblclick.zoom", E).filter(i).on("touchstart.zoom", D).on("touchmove.zoom", O).on("touchend.zoom touchcancel.zoom", k).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	_.transform = function(e, t, n, r) {
		var i = e.selection ? e.selection() : e;
		i.property("__zoom", p4), e === i ? i.interrupt().each(function() {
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
			return n(s4.translate(c[0], c[1]).scale(s.k).translate(typeof r == "function" ? -r.apply(this, arguments) : -r, typeof i == "function" ? -i.apply(this, arguments) : -i), e, o);
		}, a, s);
	};
	function v(e, t) {
		return t = Math.max(a[0], Math.min(a[1], t)), t === e.k ? e : new o4(t, e.x, e.y);
	}
	function y(e, t, n) {
		var r = t[0] - n[0] * e.k, i = t[1] - n[1] * e.k;
		return r === e.x && i === e.y ? e : new o4(e.k, r, i);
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
					e = new o4(n, l[0] - t[0] * n, l[1] - t[1] * n);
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
			var t = G1(this.that).datum();
			l.call(e, this.that, new a4(e, {
				sourceEvent: this.sourceEvent,
				target: _,
				transform: this.that.__zoom,
				dispatch: l
			}), t);
		}
	};
	function w(t, ...i) {
		if (!e.apply(this, arguments)) return;
		var s = S(this, i).event(t), c = this.__zoom, l = Math.max(a[0], Math.min(a[1], c.k * 2 ** r.apply(this, arguments))), u = X1(t);
		if (s.wheel) (s.mouse[0][0] !== u[0] || s.mouse[0][1] !== u[1]) && (s.mouse[1] = c.invert(s.mouse[0] = u)), clearTimeout(s.wheel);
		else if (c.k === l) return;
		else s.mouse = [u, c.invert(u)], Xy(this), s.start();
		u4(t), s.wheel = setTimeout(d, m), s.zoom("mouse", n(y(v(c, l), s.mouse[0], s.mouse[1]), s.extent, o));
		function d() {
			s.wheel = null, s.end();
		}
	}
	function T(t, ...r) {
		if (f || !e.apply(this, arguments)) return;
		var i = t.currentTarget, a = S(this, r, !0).event(t), s = G1(t.view).on("mousemove.zoom", d, !0).on("mouseup.zoom", p, !0), c = X1(t, i), l = t.clientX, u = t.clientY;
		t0(t.view), l4(t), a.mouse = [c, this.__zoom.invert(c)], Xy(this), a.start();
		function d(e) {
			if (u4(e), !a.moved) {
				var t = e.clientX - l, r = e.clientY - u;
				a.moved = t * t + r * r > h;
			}
			a.event(e).zoom("mouse", n(y(a.that.__zoom, a.mouse[0] = X1(e, i), a.mouse[1]), a.extent, o));
		}
		function p(e) {
			s.on("mousemove.zoom mouseup.zoom", null), n0(e.view, a.moved), u4(e), a.event(e).end();
		}
	}
	function E(r, ...i) {
		if (e.apply(this, arguments)) {
			var a = this.__zoom, c = X1(r.changedTouches ? r.changedTouches[0] : r, this), l = a.invert(c), u = a.k * (r.shiftKey ? .5 : 2), d = n(y(v(a, u), c, l), t.apply(this, i), o);
			u4(r), s > 0 ? G1(this).transition().duration(s).call(x, d, c, r) : G1(this).call(_.transform, d, c, r);
		}
	}
	function D(t, ...n) {
		if (e.apply(this, arguments)) {
			var r = t.touches, i = r.length, a = S(this, n, t.changedTouches.length === i).event(t), o, s, c, l;
			for (l4(t), s = 0; s < i; ++s) c = r[s], l = X1(c, this), l = [
				l,
				this.__zoom.invert(l),
				c.identifier
			], a.touch0 ? !a.touch1 && a.touch0[2] !== l[2] && (a.touch1 = l, a.taps = 0) : (a.touch0 = l, o = !0, a.taps = 1 + !!u);
			u &&= clearTimeout(u), o && (a.taps < 2 && (d = l[0], u = setTimeout(function() {
				u = null;
			}, p)), Xy(this), a.start());
		}
	}
	function O(e, ...t) {
		if (this.__zooming) {
			var r = S(this, t).event(e), i = e.changedTouches, a = i.length, s, c, l, u;
			for (u4(e), s = 0; s < a; ++s) c = i[s], l = X1(c, this), r.touch0 && r.touch0[2] === c.identifier ? r.touch0[0] = l : r.touch1 && r.touch1[2] === c.identifier && (r.touch1[0] = l);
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
			for (l4(e), f && clearTimeout(f), f = setTimeout(function() {
				f = null;
			}, p), a = 0; a < i; ++a) o = r[a], n.touch0 && n.touch0[2] === o.identifier ? delete n.touch0 : n.touch1 && n.touch1[2] === o.identifier && delete n.touch1;
			if (n.touch1 && !n.touch0 && (n.touch0 = n.touch1, delete n.touch1), n.touch0) n.touch0[1] = this.__zoom.invert(n.touch0[0]);
			else if (n.end(), n.taps === 2 && (o = X1(o, this), Math.hypot(d[0] - o[0], d[1] - o[1]) < g)) {
				var s = G1(this).on("dblclick.zoom");
				s && s.apply(this, arguments);
			}
		}
	}
	return _.wheelDelta = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : i4(+e), _) : r;
	}, _.filter = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : i4(!!t), _) : e;
	}, _.touchable = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : i4(!!e), _) : i;
	}, _.extent = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : i4([[+e[0][0], +e[0][1]], [+e[1][0], +e[1][1]]]), _) : t;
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
var v4 = {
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
}, y4 = [[-1e400, -1e400], [1e400, 1e400]], b4 = [
	"Enter",
	" ",
	"Escape"
], x4 = {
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
}, S4;
(function(e) {
	e.Strict = "strict", e.Loose = "loose";
})(S4 ||= {});
var C4;
(function(e) {
	e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(C4 ||= {});
var w4;
(function(e) {
	e.Partial = "partial", e.Full = "full";
})(w4 ||= {});
var T4 = {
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
}, E4;
(function(e) {
	e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(E4 ||= {});
var D4;
(function(e) {
	e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(D4 ||= {});
var $;
(function(e) {
	e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})($ ||= {});
var O4 = {
	[$.Left]: $.Right,
	[$.Right]: $.Left,
	[$.Top]: $.Bottom,
	[$.Bottom]: $.Top
}, k4 = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, A4 = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), j4 = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), M4 = (e, t = [0, 0]) => {
	let { width: n, height: r } = f3(e), i = e.origin ?? t, a = n * i[0], o = r * i[1];
	return {
		x: e.position.x - a,
		y: e.position.y - o
	};
}, N4 = (e, t = { nodeOrigin: [0, 0] }) => {
	if (e.length === 0) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	let n = !1, r = e.reduce((e, r) => {
		let i = typeof r == "string", a = !t.nodeLookup && !i ? r : void 0;
		return t.nodeLookup && (a = i ? t.nodeLookup.get(r) : j4(r) ? r : t.nodeLookup.get(r.id)), a ? (n = !0, K4(e, X4(a, t.nodeOrigin))) : e;
	}, {
		x: 1e400,
		y: 1e400,
		x2: -1e400,
		y2: -1e400
	});
	return n ? J4(r) : {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
}, P4 = (e, t = {}) => {
	let n = {
		x: 1e400,
		y: 1e400,
		x2: -1e400,
		y2: -1e400
	}, r = !1;
	return e.forEach((e) => {
		(t.filter === void 0 || t.filter(e)) && (n = K4(n, X4(e)), r = !0);
	}), r ? J4(n) : {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
}, F4 = (e, t, [n, r, i] = [
	0,
	0,
	1
], a = !1, o = !1) => {
	let s = (t.x - n) / i, c = (t.y - r) / i, l = t.width / i, u = t.height / i, d = [];
	for (let t of e.values()) {
		let { measured: e, selectable: n = !0, hidden: r = !1 } = t;
		if (o && !n || r) continue;
		let i = e.width ?? t.width ?? t.initialWidth ?? 0, f = e.height ?? t.height ?? t.initialHeight ?? 0, { x: p, y: m } = t.internals.positionAbsolute, h = Q4(s, c, l, u, p, m, i, f), g = i * f, _ = a && h > 0;
		(!t.internals.handleBounds || _ || h >= g || t.dragging) && d.push(t);
	}
	return d;
}, I4 = (e, t) => {
	let n = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		n.add(e.id);
	}), t.filter((e) => n.has(e.source) || n.has(e.target));
};
function L4(e, t) {
	let n = /* @__PURE__ */ new Map(), r = t?.nodes ? new Set(t.nodes.map((e) => e.id)) : null;
	return e.forEach((e) => {
		let i;
		if (t?.includeHiddenNodes) {
			let { width: t, height: n } = f3(e);
			i = t > 0 && n > 0;
		} else i = !!(e.measured.width && e.measured.height && !e.hidden);
		i && (!r || r.has(e.id)) && n.set(e.id, e);
	}), n;
}
async function R4({ nodes: e, width: t, height: n, panZoom: r, minZoom: i, maxZoom: a }, o) {
	if (e.size === 0) return !0;
	let s = l3(P4(L4(e, o)), t, n, o?.minZoom ?? i, o?.maxZoom ?? a, o?.padding ?? .1);
	return await r.setViewport(s, {
		duration: o?.duration,
		ease: o?.ease,
		interpolate: o?.interpolate
	}), !0;
}
function z4({ nodeId: e, nextPosition: t, nodeLookup: n, nodeOrigin: r = [0, 0], nodeExtent: i, onError: a }) {
	let o = n.get(e), s = o.parentId ? n.get(o.parentId) : void 0, { x: c, y: l } = s ? s.internals.positionAbsolute : {
		x: 0,
		y: 0
	}, u = o.origin ?? r, d = o.extent || i;
	if (o.extent === "parent" && !o.expandParent) {
		if (!s) a?.("005", v4.error005());
		else {
			let { width: e, height: t } = f3(s);
			e && t && (d = [[c, l], [c + e, l + t]]);
		}
	} else s && d3(o.extent) && (d = [[o.extent[0][0] + c, o.extent[0][1] + l], [o.extent[1][0] + c, o.extent[1][1] + l]]);
	let f = d3(d) ? H4(t, d, o.measured) : t;
	return (o.measured.width === void 0 || o.measured.height === void 0) && a?.("015", v4.error015()), {
		position: {
			x: f.x - c + (o.measured.width ?? 0) * u[0],
			y: f.y - l + (o.measured.height ?? 0) * u[1]
		},
		positionAbsolute: f
	};
}
async function B4({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: n, edges: r, onBeforeDelete: i }) {
	let a = new Set(e.map((e) => e.id)), o = [];
	for (let e of n) {
		if (e.deletable === !1) continue;
		let t = a.has(e.id), n = !t && e.parentId && o.find((t) => t.id === e.parentId);
		(t || n) && o.push(e);
	}
	let s = new Set(t.map((e) => e.id)), c = r.filter((e) => e.deletable !== !1), l = I4(o, c);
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
var V4 = (e, t = 0, n = 1) => Math.min(Math.max(e, t), n), H4 = (e = {
	x: 0,
	y: 0
}, t, n) => ({
	x: V4(e.x, t[0][0], t[1][0] - (n?.width ?? 0)),
	y: V4(e.y, t[0][1], t[1][1] - (n?.height ?? 0))
});
function U4(e, t, n) {
	let { width: r, height: i } = f3(n), { x: a, y: o } = n.internals.positionAbsolute;
	return H4(e, [[a, o], [a + r, o + i]], t);
}
var W4 = (e, t, n) => e < t ? V4(Math.abs(e - t), 1, t) / t : e > n ? -V4(Math.abs(e - n), 1, t) / t : 0, G4 = (e, t, n = 15, r = 40) => [W4(e.x, r, t.width - r) * n, W4(e.y, r, t.height - r) * n], K4 = (e, t) => ({
	x: Math.min(e.x, t.x),
	y: Math.min(e.y, t.y),
	x2: Math.max(e.x2, t.x2),
	y2: Math.max(e.y2, t.y2)
}), q4 = ({ x: e, y: t, width: n, height: r }) => ({
	x: e,
	y: t,
	x2: e + n,
	y2: t + r
}), J4 = ({ x: e, y: t, x2: n, y2: r }) => ({
	x: e,
	y: t,
	width: n - e,
	height: r - t
}), Y4 = (e, t = [0, 0]) => {
	let { x: n, y: r } = j4(e) ? e.internals.positionAbsolute : M4(e, t);
	return {
		x: n,
		y: r,
		width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
		height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
	};
}, X4 = (e, t = [0, 0]) => {
	let { x: n, y: r } = j4(e) ? e.internals.positionAbsolute : M4(e, t);
	return {
		x: n,
		y: r,
		x2: n + (e.measured?.width ?? e.width ?? e.initialWidth ?? 0),
		y2: r + (e.measured?.height ?? e.height ?? e.initialHeight ?? 0)
	};
}, Z4 = (e, t) => J4(K4(q4(e), q4(t))), Q4 = (e, t, n, r, i, a, o, s) => {
	let c = Math.max(0, Math.min(e + n, i + o) - Math.max(e, i)), l = Math.max(0, Math.min(t + r, a + s) - Math.max(t, a));
	return Math.ceil(c * l);
}, $4 = (e, t) => Q4(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), e3 = (e) => t3(e.width) && t3(e.height) && t3(e.x) && t3(e.y), t3 = (e) => !isNaN(e) && isFinite(e), n3 = (e, t) => (e, t) => {}, r3 = (e, t = [1, 1]) => ({
	x: t[0] * Math.round(e.x / t[0]),
	y: t[1] * Math.round(e.y / t[1])
}), i3 = ({ x: e, y: t }, [n, r, i], a = !1, o = [1, 1]) => {
	let s = {
		x: (e - n) / i,
		y: (t - r) / i
	};
	return a ? r3(s, o) : s;
}, a3 = ({ x: e, y: t }, [n, r, i]) => ({
	x: e * i + n,
	y: t * i + r
});
function o3(e, t) {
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
function s3(e, t, n) {
	if (typeof e == "string" || typeof e == "number") {
		let r = o3(e, n), i = o3(e, t);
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
		let r = o3(e.top ?? e.y ?? 0, n), i = o3(e.bottom ?? e.y ?? 0, n), a = o3(e.left ?? e.x ?? 0, t), o = o3(e.right ?? e.x ?? 0, t);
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
function c3(e, t, n, r, i, a) {
	let { x: o, y: s } = a3(e, [
		t,
		n,
		r
	]), { x: c, y: l } = a3({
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
var l3 = (e, t, n, r, i, a) => {
	let o = s3(a, t, n), s = (t - o.x) / e.width, c = (n - o.y) / e.height, l = V4(Math.min(s, c), r, i), u = e.x + e.width / 2, d = e.y + e.height / 2, f = t / 2 - u * l, p = n / 2 - d * l, m = c3(e, f, p, l, t, n), h = {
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
}, u3 = () => typeof navigator < "u" && navigator?.userAgent?.indexOf("Mac") >= 0;
function d3(e) {
	return e != null && e !== "parent";
}
function f3(e) {
	return {
		width: e.measured?.width ?? e.width ?? e.initialWidth ?? 0,
		height: e.measured?.height ?? e.height ?? e.initialHeight ?? 0
	};
}
function p3(e) {
	return (e.measured?.width ?? e.width ?? e.initialWidth) !== void 0 && (e.measured?.height ?? e.height ?? e.initialHeight) !== void 0;
}
function m3(e, t = {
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
function h3(e, t) {
	if (e.size !== t.size) return !1;
	for (let n of e) if (!t.has(n)) return !1;
	return !0;
}
function g3() {
	let e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function _3(e) {
	return {
		...x4,
		...e || {}
	};
}
function v3(e) {
	return e === null ? null : e ? "valid" : "invalid";
}
function y3(e, { snapGrid: t = [0, 0], snapToGrid: n = !1, transform: r, containerBounds: i }) {
	let { x: a, y: o } = T3(e), s = i3({
		x: a - (i?.left ?? 0),
		y: o - (i?.top ?? 0)
	}, r), { x: c, y: l } = n ? r3(s, t) : s;
	return {
		xSnapped: c,
		ySnapped: l,
		...s
	};
}
var b3 = (e) => ({
	width: e.offsetWidth,
	height: e.offsetHeight
}), x3 = (e) => e?.getRootNode?.() || window?.document, S3 = [
	"INPUT",
	"SELECT",
	"TEXTAREA"
];
function C3(e) {
	let t = e.composedPath?.()?.[0] || e.target;
	return t?.nodeType === 1 ? S3.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey") : !1;
}
var w3 = (e) => "clientX" in e, T3 = (e, t) => {
	let n = w3(e), r = n ? e.clientX : e.touches?.[0].clientX, i = n ? e.clientY : e.touches?.[0].clientY;
	return {
		x: r - (t?.left ?? 0),
		y: i - (t?.top ?? 0)
	};
}, E3 = (e, t, n, r, i) => {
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
			...b3(t)
		};
	});
};
function D3({ sourceX: e, sourceY: t, targetX: n, targetY: r, sourceControlX: i, sourceControlY: a, targetControlX: o, targetControlY: s }) {
	let c = e * .125 + i * .375 + o * .375 + n * .125, l = t * .125 + a * .375 + s * .375 + r * .125;
	return [
		c,
		l,
		Math.abs(c - e),
		Math.abs(l - t)
	];
}
function O3(e, t) {
	return e >= 0 ? .5 * e : t * 25 * Math.sqrt(-e);
}
function k3({ pos: e, x1: t, y1: n, x2: r, y2: i, c: a }) {
	switch (e) {
		case $.Left: return [t - O3(t - r, a), n];
		case $.Right: return [t + O3(r - t, a), n];
		case $.Top: return [t, n - O3(n - i, a)];
		case $.Bottom: return [t, n + O3(i - n, a)];
	}
}
function A3({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top, curvature: o = .25 }) {
	let [s, c] = k3({
		pos: n,
		x1: e,
		y1: t,
		x2: r,
		y2: i,
		c: o
	}), [l, u] = k3({
		pos: a,
		x1: r,
		y1: i,
		x2: e,
		y2: t,
		c: o
	}), [d, f, p, m] = D3({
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
function j3({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
	let i = Math.abs(n - e) / 2, a = n < e ? n + i : n - i, o = Math.abs(r - t) / 2;
	return [
		a,
		r < t ? r + o : r - o,
		i,
		o
	];
}
function M3({ sourceNode: e, targetNode: t, selected: n = !1, zIndex: r = 0, elevateOnSelect: i = !1, zIndexMode: a = "basic" }) {
	return a === "manual" ? r : (i && n ? r + 1e3 : r) + Math.max(e.parentId || i && e.selected ? e.internals.z : 0, t.parentId || i && t.selected ? t.internals.z : 0);
}
function N3({ sourceNode: e, targetNode: t, width: n, height: r, transform: i }) {
	let a = K4(X4(e), X4(t));
	return a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1), $4({
		x: -i[0] / i[2],
		y: -i[1] / i[2],
		width: n / i[2],
		height: r / i[2]
	}, J4(a)) > 0;
}
var P3 = ({ source: e, sourceHandle: t, target: n, targetHandle: r }) => `xy-edge__${e}${t || ""}-${n}${r || ""}`, F3 = (e, t) => t.some((t) => t.source === e.source && t.target === e.target && (t.sourceHandle === e.sourceHandle || !t.sourceHandle && !e.sourceHandle) && (t.targetHandle === e.targetHandle || !t.targetHandle && !e.targetHandle)), I3 = (e, t, n = {}) => {
	if (!e.source || !e.target) return n.onError?.("006", v4.error006()), t;
	let r = n.getEdgeId || P3, i;
	return i = k4(e) ? { ...e } : {
		...e,
		id: r(e)
	}, F3(i, t) ? t : (i.sourceHandle === null && delete i.sourceHandle, i.targetHandle === null && delete i.targetHandle, t.concat(i));
};
function L3({ sourceX: e, sourceY: t, targetX: n, targetY: r }) {
	let [i, a, o, s] = j3({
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
var R3 = {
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
}, z3 = ({ source: e, sourcePosition: t = $.Bottom, target: n }) => t === $.Left || t === $.Right ? e.x < n.x ? {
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
}, B3 = (e, t) => Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2), V3 = (e, t, n) => e.x === t.x && t.x === n.x && (t.y - e.y) * (n.y - t.y) >= 0 || e.y === t.y && t.y === n.y && (t.x - e.x) * (n.x - t.x) >= 0;
function H3({ source: e, sourcePosition: t = $.Bottom, target: n, targetPosition: r = $.Top, center: i, offset: a, stepPosition: o }) {
	let s = R3[t], c = R3[r], l = {
		x: e.x + s.x * a,
		y: e.y + s.y * a
	}, u = {
		x: n.x + c.x * a,
		y: n.y + c.y * a
	}, d = z3({
		source: l,
		sourcePosition: t,
		target: u
	}), f = d.x === 0 ? "y" : "x", p = d[f], m = [], h, g, _ = {
		x: 0,
		y: 0
	}, v = {
		x: 0,
		y: 0
	}, [, , y, b] = j3({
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
		n && V3(e, n, t) && C.pop(), C.push(t);
	}
	return [
		C,
		h,
		g,
		y,
		b
	];
}
function U3(e, t, n, r) {
	let i = Math.min(B3(e, t) / 2, B3(t, n) / 2, r), { x: a, y: o } = t;
	if (e.x === a && a === n.x || e.y === o && o === n.y) return `L${a} ${o}`;
	if (e.y === o) {
		let t = e.x < n.x ? -1 : 1, r = e.y < n.y ? 1 : -1;
		return `L ${a + i * t},${o}Q ${a},${o} ${a},${o + i * r}`;
	}
	let s = e.x < n.x ? 1 : -1;
	return `L ${a},${o + i * (e.y < n.y ? -1 : 1)}Q ${a},${o} ${a + i * s},${o}`;
}
function W3({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top, borderRadius: o = 5, centerX: s, centerY: c, offset: l = 20, stepPosition: u = .5 }) {
	let [d, f, p, m, h] = H3({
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
	for (let e = 1; e < d.length - 1; e++) g += U3(d[e - 1], d[e], d[e + 1], o);
	return g += `L${d[d.length - 1].x} ${d[d.length - 1].y}`, [
		g,
		f,
		p,
		m,
		h
	];
}
function G3(e) {
	return e && !!(e.internals.handleBounds || e.handles?.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function K3(e) {
	let { sourceNode: t, targetNode: n } = e;
	if (!G3(t) || !G3(n)) return null;
	let r = t.internals.handleBounds || q3(t.handles), i = n.internals.handleBounds || q3(n.handles), a = Y3(r?.source ?? [], e.sourceHandle), o = Y3(e.connectionMode === S4.Strict ? i?.target ?? [] : (i?.target ?? []).concat(i?.source ?? []), e.targetHandle);
	if (!a || !o) return e.onError?.("008", v4.error008(a ? "target" : "source", {
		id: e.id,
		sourceHandle: e.sourceHandle,
		targetHandle: e.targetHandle
	})), null;
	let s = a?.position || $.Bottom, c = o?.position || $.Top, l = J3(t, a, s), u = J3(n, o, c);
	return {
		sourceX: l.x,
		sourceY: l.y,
		targetX: u.x,
		targetY: u.y,
		sourcePosition: s,
		targetPosition: c
	};
}
function q3(e) {
	if (!e) return null;
	let t = [], n = [];
	for (let r of e) r.width = r.width ?? 1, r.height = r.height ?? 1, r.type === "source" ? t.push(r) : r.type === "target" && n.push(r);
	return {
		source: t,
		target: n
	};
}
function J3(e, t, n = $.Left, r = !1) {
	let i = (t?.x ?? 0) + e.internals.positionAbsolute.x, a = (t?.y ?? 0) + e.internals.positionAbsolute.y, { width: o, height: s } = t ?? f3(e);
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
function Y3(e, t) {
	return e && (t ? e.find((e) => e.id === t) : e[0]) || null;
}
function X3(e, t) {
	return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((t) => `${t}=${e[t]}`).join("&")}` : "";
}
function Z3(e, { id: t, defaultColor: n, defaultMarkerStart: r, defaultMarkerEnd: i }) {
	let a = /* @__PURE__ */ new Set();
	return e.reduce((e, o) => ([o.markerStart || r, o.markerEnd || i].forEach((r) => {
		if (r && typeof r == "object") {
			let i = X3(r, t);
			a.has(i) || (e.push({
				id: i,
				color: r.color || n,
				...r
			}), a.add(i));
		}
	}), e), []).sort((e, t) => e.id.localeCompare(t.id));
}
var Q3 = 1e3, $3 = 10, e6 = {
	nodeOrigin: [0, 0],
	nodeExtent: y4,
	elevateNodesOnSelect: !0,
	zIndexMode: "basic",
	defaults: {}
}, t6 = {
	...e6,
	checkEquality: !0
};
function n6(e, t) {
	let n = { ...e };
	for (let e in t) t[e] !== void 0 && (n[e] = t[e]);
	return n;
}
function r6(e, t, n) {
	let r = n6(e6, n);
	for (let n of e.values()) if (n.parentId) c6(n, e, t, r);
	else {
		let e = H4(M4(n, r.nodeOrigin), d3(n.extent) ? n.extent : r.nodeExtent, f3(n));
		n.internals.positionAbsolute = e;
	}
}
function i6(e, t) {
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
function a6(e) {
	return e === "manual";
}
function o6(e, t, n, r = {}) {
	let i = n6(t6, r), a = { i: 0 }, o = new Map(t), s = i?.elevateNodesOnSelect && !a6(i.zIndexMode) ? Q3 : 0, c = e.length > 0, l = !1;
	t.clear(), n.clear();
	for (let u of e) {
		let e = o.get(u.id);
		if (i.checkEquality && u === e?.internals.userNode) t.set(u.id, e);
		else {
			let n = H4(M4(u, i.nodeOrigin), d3(u.extent) ? u.extent : i.nodeExtent, f3(u));
			e = {
				...i.defaults,
				...u,
				measured: {
					width: u.measured?.width,
					height: u.measured?.height
				},
				internals: {
					positionAbsolute: n,
					handleBounds: i6(u, e),
					z: l6(u, s, i.zIndexMode),
					userNode: u
				}
			}, t.set(u.id, e);
		}
		e.measured !== void 0 && e.measured.width !== void 0 && e.measured.height !== void 0 || e.hidden || (c = !1), u.parentId && c6(e, t, n, r, a), l ||= u.selected ?? !1;
	}
	return {
		nodesInitialized: c,
		hasSelectedNodes: l
	};
}
function s6(e, t) {
	if (!e.parentId) return;
	let n = t.get(e.parentId);
	n ? n.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function c6(e, t, n, r, i) {
	let { elevateNodesOnSelect: a, nodeOrigin: o, nodeExtent: s, zIndexMode: c } = n6(e6, r), l = e.parentId, u = t.get(l);
	if (!u) {
		console.warn(`Parent node ${l} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
		return;
	}
	s6(e, n), i && !u.parentId && u.internals.rootParentIndex === void 0 && c === "auto" && (u.internals.rootParentIndex = ++i.i, u.internals.z = u.internals.z + i.i * $3), i && u.internals.rootParentIndex !== void 0 && (i.i = u.internals.rootParentIndex);
	let { x: d, y: f, z: p } = u6(e, u, o, s, a && !a6(c) ? Q3 : 0, c), { positionAbsolute: m } = e.internals, h = d !== m.x || f !== m.y;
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
function l6(e, t, n) {
	let r = t3(e.zIndex) ? e.zIndex : 0;
	return a6(n) ? r : r + (e.selected ? t : 0);
}
function u6(e, t, n, r, i, a) {
	let { x: o, y: s } = t.internals.positionAbsolute, c = f3(e), l = M4(e, n), u = d3(e.extent) ? H4(l, e.extent, c) : l, d = H4({
		x: o + u.x,
		y: s + u.y
	}, r, c);
	e.extent === "parent" && (d = U4(d, c, t));
	let f = l6(e, i, a), p = t.internals.z ?? 0;
	return {
		x: d.x,
		y: d.y,
		z: p >= f ? p + 1 : f
	};
}
function d6(e, t, n, r = [0, 0]) {
	let i = [], a = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.parentId);
		if (!e) continue;
		let r = Z4(a.get(n.parentId)?.expandedRect ?? Y4(e), n.rect);
		a.set(n.parentId, {
			expandedRect: r,
			parent: e
		});
	}
	return a.size > 0 && a.forEach(({ expandedRect: t, parent: a }, o) => {
		let s = a.internals.positionAbsolute, c = f3(a), l = a.origin ?? r, u = t.x < s.x ? Math.round(Math.abs(s.x - t.x)) : 0, d = t.y < s.y ? Math.round(Math.abs(s.y - t.y)) : 0, f = Math.max(c.width, Math.round(t.width)), p = Math.max(c.height, Math.round(t.height)), m = (f - c.width) * l[0], h = (p - c.height) * l[1];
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
function f6(e, t, n, r, i, a, o) {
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
		let s = b3(r.nodeElement), u = e.measured.width !== s.width || e.measured.height !== s.height;
		if (s.width && s.height && (u || !e.internals.handleBounds || r.force)) {
			let p = r.nodeElement.getBoundingClientRect(), m = d3(e.extent) ? e.extent : a, { positionAbsolute: h } = e.internals;
			if (e.parentId && e.extent === "parent") {
				let n = t.get(e.parentId);
				n && (h = U4(h, s, n));
			} else m && (h = H4(h, m, s));
			let g = {
				...e,
				measured: s,
				internals: {
					...e.internals,
					positionAbsolute: h,
					handleBounds: {
						source: E3("source", r.nodeElement, p, d, e.id),
						target: E3("target", r.nodeElement, p, d, e.id)
					}
				}
			};
			t.set(e.id, g), e.parentId && c6(g, t, n, {
				nodeOrigin: i,
				zIndexMode: o
			}), c = !0, u && (l.push({
				id: e.id,
				type: "dimensions",
				dimensions: s
			}), e.expandParent && e.parentId && f.push({
				id: e.id,
				parentId: e.parentId,
				rect: Y4(g, i)
			}));
		}
	}
	if (f.length > 0) {
		let e = d6(f, t, n, i);
		l.push(...e);
	}
	return {
		changes: l,
		updatedInternals: c
	};
}
async function p6({ delta: e, panZoom: t, transform: n, translateExtent: r, width: i, height: a }) {
	if (!t || !e.x && !e.y) return !1;
	let o = await t.setViewportConstrained({
		x: n[0] + e.x,
		y: n[1] + e.y,
		zoom: n[2]
	}, [[0, 0], [i, a]], r);
	return !!o && (o.x !== n[0] || o.y !== n[1] || o.k !== n[2]);
}
function m6(e, t, n, r, i, a) {
	let o = i, s = r.get(o) || /* @__PURE__ */ new Map();
	r.set(o, s.set(n, t)), o = `${i}-${e}`;
	let c = r.get(o) || /* @__PURE__ */ new Map();
	if (r.set(o, c.set(n, t)), a) {
		o = `${i}-${e}-${a}`;
		let s = r.get(o) || /* @__PURE__ */ new Map();
		r.set(o, s.set(n, t));
	}
}
function h6(e, t, n) {
	e.clear(), t.clear();
	for (let r of n) {
		let { source: n, target: i, sourceHandle: a = null, targetHandle: o = null } = r, s = {
			edgeId: r.id,
			source: n,
			target: i,
			sourceHandle: a,
			targetHandle: o
		}, c = `${n}-${a}--${i}-${o}`;
		m6("source", s, `${i}-${o}--${n}-${a}`, e, n, a), m6("target", s, c, e, i, o), t.set(r.id, r);
	}
}
function g6(e, t) {
	if (!e.parentId) return !1;
	let n = t.get(e.parentId);
	return n ? n.selected ? !0 : g6(n, t) : !1;
}
function _6(e, t, n) {
	let r = e;
	do {
		if (r?.matches?.(t)) return !0;
		if (r === n) return !1;
		r = r?.parentElement;
	} while (r);
	return !1;
}
function v6(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map();
	for (let [o, s] of e) if ((i ? s.id === r : s.selected || s.id === r) && (i || !s.parentId || !g6(s, e)) && (s.draggable || t && s.draggable === void 0)) {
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
function y6({ nodeId: e, dragItems: t, nodeLookup: n, dragging: r = !0 }) {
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
function b6({ dragItems: e, snapGrid: t, x: n, y: r }) {
	let i = e.values().next().value;
	if (!i) return null;
	let a = {
		x: n - i.distance.x,
		y: r - i.distance.y
	}, o = r3(a, t);
	return {
		x: o.x - a.x,
		y: o.y - a.y
	};
}
function x6({ onNodeMouseDown: e, getStoreItems: t, onDragStart: n, onDrag: r, onDragStop: i }) {
	let a = {
		x: null,
		y: null
	}, o = 0, s = /* @__PURE__ */ new Map(), c = !1, l = {
		x: 0,
		y: 0
	}, u = null, d = !1, f = null, p = !1, m = !1, h = null;
	function g({ noDragClassName: g, handleSelector: _, domNode: v, isSelectable: y, nodeId: b, nodeClickDistance: x = 0 }) {
		f = G1(v);
		function S({ x: e, y: n }) {
			let { nodeLookup: i, nodeExtent: o, snapGrid: c, snapToGrid: l, nodeOrigin: u, onNodeDrag: d, onSelectionDrag: f, onError: p, updateNodePositions: g } = t();
			a = {
				x: e,
				y: n
			};
			let _ = !1, v = s.size > 1, y = v && o ? q4(P4(s)) : null, x = v && l ? b6({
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
				} : r3(a, c));
				let s = null;
				if (v && o && !r.extent && y) {
					let { positionAbsolute: e } = r.internals, t = e.x - y.x + o[0][0], n = e.x + r.measured.width - y.x2 + o[1][0], i = e.y - y.y + o[0][1], a = e.y + r.measured.height - y.y2 + o[1][1];
					s = [[t, i], [n, a]];
				}
				let { position: d, positionAbsolute: f } = z4({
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
				let [e, t] = y6({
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
			let [s, d] = G4(l, u, r);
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
			let x = y3(r.sourceEvent, {
				transform: l,
				snapGrid: f,
				snapToGrid: p,
				containerBounds: u
			});
			if (a = x, s = v6(i, c, x, b, v), s.size > 0 && (n || h || !b && g)) {
				let [e, t] = y6({
					nodeId: b,
					dragItems: s,
					nodeLookup: i
				});
				n?.(r.sourceEvent, s, e, t), h?.(r.sourceEvent, e, t), b || g?.(r.sourceEvent, t);
			}
		}
		let T = l0().clickDistance(x).on("start", (e) => {
			let { domNode: n, nodeDragThreshold: r, transform: i, snapGrid: o, snapToGrid: s } = t();
			u = n?.getBoundingClientRect() || null, p = !1, m = !1, h = e.sourceEvent, r === 0 && w(e), a = y3(e.sourceEvent, {
				transform: i,
				snapGrid: o,
				snapToGrid: s,
				containerBounds: u
			}), l = T3(e.sourceEvent, u);
		}).on("drag", (e) => {
			let { autoPanOnNodeDrag: n, transform: r, snapGrid: i, snapToGrid: o, nodeDragThreshold: f, nodeLookup: m } = t(), g = y3(e.sourceEvent, {
				transform: r,
				snapGrid: i,
				snapToGrid: o,
				containerBounds: u
			});
			if (h = e.sourceEvent, (e.sourceEvent.type === "touchmove" && e.sourceEvent.touches.length > 1 || b && !m.has(b)) && (p = !0), !p) {
				if (!c && n && d && (c = !0, C()), !d) {
					let t = T3(e.sourceEvent, u), n = t.x - l.x, r = t.y - l.y;
					Math.sqrt(n * n + r * r) > f && w(e);
				}
				(a.x !== g.xSnapped || a.y !== g.ySnapped) && s && d && (l = T3(e.sourceEvent, u), S(g));
			}
		}).on("end", (e) => {
			if (!d || p) p && s.size > 0 && t().updateNodePositions(s, !1);
			else if (c = !1, d = !1, cancelAnimationFrame(o), s.size > 0) {
				let { nodeLookup: n, updateNodePositions: r, onNodeDragStop: a, onSelectionDragStop: o } = t();
				if (m &&= (r(s, !1), !1), i || a || !b && o) {
					let [t, r] = y6({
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
			return !e.button && (!g || !_6(t, `.${g}`, v)) && (!_ || _6(t, _, v));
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
function S6(e, t, n) {
	let r = [], i = {
		x: e.x - n,
		y: e.y - n,
		width: n * 2,
		height: n * 2
	};
	for (let e of t.values()) $4(i, Y4(e)) > 0 && r.push(e);
	return r;
}
var C6 = 250;
function w6(e, t, n, r) {
	let i = [], a = 1e400, o = S6(e, n, t + C6);
	for (let n of o) {
		let o = [...n.internals.handleBounds?.source ?? [], ...n.internals.handleBounds?.target ?? []];
		for (let s of o) {
			if (r.nodeId === s.nodeId && r.type === s.type && r.id === s.id) continue;
			let { x: o, y: c } = J3(n, s, s.position, !0), l = Math.sqrt((o - e.x) ** 2 + (c - e.y) ** 2);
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
function T6(e, t, n, r, i, a = !1) {
	let o = r.get(e);
	if (!o) return null;
	let s = i === "strict" ? o.internals.handleBounds?.[t] : [...o.internals.handleBounds?.source ?? [], ...o.internals.handleBounds?.target ?? []], c = (n ? s?.find((e) => e.id === n) : s?.[0]) ?? null;
	return c && a ? {
		...c,
		...J3(o, c, c.position, !0)
	} : c;
}
function E6(e, t) {
	return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function D6(e, t) {
	let n = null;
	return t ? n = !0 : e && !t && (n = !1), n;
}
var O6 = () => !0;
function k6(e, { connectionMode: t, connectionRadius: n, handleId: r, nodeId: i, edgeUpdaterType: a, isTarget: o, domNode: s, nodeLookup: c, lib: l, autoPanOnConnect: u, flowId: d, panBy: f, cancelConnection: p, onConnectStart: m, onConnect: h, onConnectEnd: g, isValidConnection: _ = O6, onReconnectEnd: v, updateConnection: y, getTransform: b, getFromHandle: x, autoPanSpeed: S, dragThreshold: C = 1, handleDomNode: w }) {
	let T = x3(e.target), E = 0, D, { x: O, y: k } = T3(e), A = E6(a, w), j = s?.getBoundingClientRect(), M = !1;
	if (!j || !A) return;
	let N = T6(i, A, r, c, t);
	if (!N) return;
	let P = T3(e, j), F = !1, ee = null, I = !1, te = null;
	function L() {
		if (!u || !j) return;
		let [e, t] = G4(P, j, S);
		f({
			x: e,
			y: t
		}), E = requestAnimationFrame(L);
	}
	let R = {
		...N,
		nodeId: i,
		type: A,
		position: N.position
	}, z = c.get(i), ne = {
		inProgress: !0,
		isValid: null,
		from: J3(z, R, $.Left, !0),
		fromHandle: R,
		fromPosition: R.position,
		fromNode: z,
		to: P,
		toHandle: null,
		toPosition: O4[R.position],
		toNode: null,
		pointer: P
	};
	function re() {
		M = !0, y(ne), m?.(e, {
			nodeId: i,
			handleId: r,
			handleType: A
		});
	}
	C === 0 && re();
	function ie(e) {
		if (!M) {
			let { x: t, y: n } = T3(e), r = t - O, i = n - k;
			if (!(r * r + i * i > C * C)) return;
			re();
		}
		if (!x() || !R) {
			B(e);
			return;
		}
		let a = b();
		P = T3(e, j), D = w6(i3(P, a, !1, [1, 1]), n, c, R), F ||= (L(), !0);
		let s = A6(e, {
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
		te = s.handleDomNode, ee = s.connection, I = D6(!!D, s.isValid);
		let u = c.get(i), f = u ? J3(u, R, $.Left, !0) : ne.from, p = {
			...ne,
			from: f,
			isValid: I,
			to: s.toHandle && I ? a3({
				x: s.toHandle.x,
				y: s.toHandle.y
			}, a) : P,
			toHandle: s.toHandle,
			toPosition: I && s.toHandle ? s.toHandle.position : O4[R.position],
			toNode: s.toHandle ? c.get(s.toHandle.nodeId) : null,
			pointer: P
		};
		y(p), ne = p;
	}
	function B(e) {
		if (!("touches" in e && e.touches.length > 0)) {
			if (M) {
				(D || te) && ee && I && h?.(ee);
				let { inProgress: t, ...n } = ne, r = {
					...n,
					toPosition: ne.toHandle ? ne.toPosition : null
				};
				g?.(e, r), a && v?.(e, r);
			}
			p(), cancelAnimationFrame(E), F = !1, I = !1, ee = null, te = null, T.removeEventListener("mousemove", ie), T.removeEventListener("mouseup", B), T.removeEventListener("touchmove", ie), T.removeEventListener("touchend", B);
		}
	}
	T.addEventListener("mousemove", ie), T.addEventListener("mouseup", B), T.addEventListener("touchmove", ie), T.addEventListener("touchend", B);
}
function A6(e, { handle: t, connectionMode: n, fromNodeId: r, fromHandleId: i, fromType: a, doc: o, lib: s, flowId: c, isValidConnection: l = O6, nodeLookup: u }) {
	let d = a === "target", f = t ? o.querySelector(`.${s}-flow__handle[data-id="${c}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: p, y: m } = T3(e), h = o.elementFromPoint(p, m), g = h?.classList.contains(`${s}-flow__handle`) ? h : f, _ = {
		handleDomNode: g,
		isValid: !1,
		connection: null,
		toHandle: null
	};
	if (g) {
		let e = E6(void 0, g), t = g.getAttribute("data-nodeid"), a = g.getAttribute("data-handleid"), o = g.classList.contains("connectable"), s = g.classList.contains("connectableend");
		if (!t || !e) return _;
		let c = {
			source: d ? t : r,
			sourceHandle: d ? a : i,
			target: d ? r : t,
			targetHandle: d ? i : a
		};
		_.connection = c, _.isValid = o && s && (n === S4.Strict ? d && e === "source" || !d && e === "target" : t !== r || a !== i) && l(c), _.toHandle = T6(t, e, a, u, n, !0);
	}
	return _;
}
var j6 = {
	onPointerDown: k6,
	isValid: A6
};
function M6({ domNode: e, panZoom: t, getTransform: n, getViewScale: r }) {
	let i = G1(e);
	function a({ translateExtent: e, width: a, height: o, zoomStep: s = 1, pannable: c = !0, zoomable: l = !0, inversePan: u = !1 }) {
		let d = (e) => {
			if (e.sourceEvent.type !== "wheel" || !t) return;
			let r = n(), i = e.sourceEvent.ctrlKey && u3() ? 10 : 1, a = -e.sourceEvent.deltaY * (e.sourceEvent.deltaMode === 1 ? .05 : e.sourceEvent.deltaMode ? 1 : .002) * s, o = r[2] * 2 ** (a * i);
			t.scaleTo(o);
		}, f = [0, 0], p = _4().on("start", (e) => {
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
		pointer: X1
	};
}
var N6 = (e) => ({
	x: e.x,
	y: e.y,
	zoom: e.k
}), P6 = ({ x: e, y: t, zoom: n }) => s4.translate(e, t).scale(n), F6 = (e, t) => e.target.closest(`.${t}`), I6 = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), L6 = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, R6 = (e, t = 0, n = L6, r = () => {}) => {
	let i = typeof t == "number" && t > 0;
	return i || r(), i ? e.transition().duration(t).ease(n).on("end", r) : e;
}, z6 = (e) => {
	let t = e.ctrlKey && u3() ? 10 : 1;
	return -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * t;
};
function B6({ zoomPanValues: e, noWheelClassName: t, d3Selection: n, d3Zoom: r, panOnScrollMode: i, panOnScrollSpeed: a, zoomOnPinch: o, onPanZoomStart: s, onPanZoom: c, onPanZoomEnd: l }) {
	return (u) => {
		if (F6(u, t)) return u.ctrlKey && u.preventDefault(), !1;
		u.preventDefault(), u.stopImmediatePropagation();
		let d = n.property("__zoom").k || 1;
		if (u.ctrlKey && o) {
			let e = X1(u), t = d * 2 ** z6(u);
			r.scaleTo(n, t, e, u);
			return;
		}
		let f = u.deltaMode === 1 ? 20 : 1, p = i === C4.Vertical ? 0 : u.deltaX * f, m = i === C4.Horizontal ? 0 : u.deltaY * f;
		!u3() && u.shiftKey && i !== C4.Vertical && (p = u.deltaY * f, m = 0), r.translateBy(n, -(p / d) * a, -(m / d) * a, { internal: !0 });
		let h = N6(n.property("__zoom"));
		clearTimeout(e.panScrollTimeout), e.isPanScrolling ? c?.(u, h) : (e.isPanScrolling = !0, s?.(u, h)), e.panScrollTimeout = setTimeout(() => {
			l?.(u, h), e.isPanScrolling = !1;
		}, 150);
	};
}
function V6({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: n }) {
	return function(r, i) {
		let a = r.type === "wheel", o = !t && a && !r.ctrlKey, s = F6(r, e);
		if (r.ctrlKey && a && s && r.preventDefault(), o || s) return null;
		r.preventDefault(), n.call(this, r, i);
	};
}
function H6({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: n }) {
	return (r) => {
		if (r.sourceEvent?.internal) return;
		let i = N6(r.transform);
		e.mouseButton = r.sourceEvent?.button || 0, e.isZoomingOrPanning = !0, e.prevViewport = i, r.sourceEvent?.type === "mousedown" && t(!0), n && n?.(r.sourceEvent, i);
	};
}
function U6({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: n, onTransformChange: r, onPanZoom: i }) {
	return (a) => {
		e.usedRightMouseButton = !!(n && I6(t, e.mouseButton ?? 0)), a.sourceEvent?.sync || r([
			a.transform.x,
			a.transform.y,
			a.transform.k
		]), i && !a.sourceEvent?.internal && i?.(a.sourceEvent, N6(a.transform));
	};
}
function W6({ zoomPanValues: e, panOnDrag: t, panOnScroll: n, onDraggingChange: r, onPanZoomEnd: i, onPaneContextMenu: a }) {
	return (o) => {
		if (!o.sourceEvent?.internal && (e.isZoomingOrPanning = !1, a && I6(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && o.sourceEvent && a(o.sourceEvent), e.usedRightMouseButton = !1, r(!1), i)) {
			let t = N6(o.transform);
			e.prevViewport = t, clearTimeout(e.timerId), e.timerId = setTimeout(() => {
				i?.(o.sourceEvent, t);
			}, n ? 150 : 0);
		}
	};
}
function G6({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: n, zoomOnPinch: r, panOnDrag: i, panOnScroll: a, zoomOnDoubleClick: o, userSelectionActive: s, noWheelClassName: c, noPanClassName: l, lib: u, connectionInProgress: d }) {
	return (f) => {
		let p = t || n, m = r && f.ctrlKey, h = f.type === "wheel";
		if (f.button === 1 && f.type === "mousedown" && (F6(f, `${u}-flow__node`) || F6(f, `${u}-flow__edge`) || F6(f, `${u}-flow__selection`) || F6(f, `${u}-flow__nodesselection`))) return !0;
		if (!i && !p && !a && !o && !r || s || d && !h || F6(f, c) && h || F6(f, l) && (!h || a && h && !t) || !r && f.ctrlKey && h) return !1;
		if (!r && f.type === "touchstart" && f.touches?.length > 1) return f.preventDefault(), !1;
		if (!p && !a && !m && h || !i && (f.type === "mousedown" || f.type === "touchstart") || Array.isArray(i) && !i.includes(f.button) && f.type === "mousedown") return !1;
		let g = Array.isArray(i) && i.includes(f.button) || !f.button || f.button <= 1;
		return (!f.ctrlKey || h || e) && g;
	};
}
function K6({ domNode: e, minZoom: t, maxZoom: n, translateExtent: r, viewport: i, onPanZoom: a, onPanZoomStart: o, onPanZoomEnd: s, onDraggingChange: c }) {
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
	let p = _4().extent(() => d).scaleExtent([t, n]).translateExtent(r), m = G1(e).call(p);
	b({
		x: i.x,
		y: i.y,
		zoom: V4(i.zoom, t, n)
	}, [[0, 0], [u.width, u.height]], r);
	let h = m.on("wheel.zoom"), g = m.on("dblclick.zoom");
	p.wheelDelta(z6);
	async function _(e, t) {
		return m ? new Promise((n) => {
			p?.interpolate(t?.interpolate === "linear" ? Gv : ay).transform(R6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	function v({ noWheelClassName: e, noPanClassName: t, onPaneContextMenu: n, userSelectionActive: r, panOnScroll: i, panOnDrag: u, panOnScrollMode: d, panOnScrollSpeed: f, preventScrolling: _, zoomOnPinch: v, zoomOnScroll: y, zoomOnDoubleClick: b, panActivationKeyPressed: x = !1, zoomActivationKeyPressed: S, lib: C, onTransformChange: w, connectionInProgress: T, paneClickDistance: E, selectionOnDrag: D }) {
		r && !l.isZoomingOrPanning && p.on("zoom", null);
		let O = i && !S && !r;
		p.clickDistance(D ? 1e400 : !t3(E) || E < 0 ? 0 : E);
		let k = O ? B6({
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
		}) : V6({
			noWheelClassName: e,
			preventScrolling: _,
			d3ZoomHandler: h
		});
		m.on("wheel.zoom", k, { passive: !1 });
		let A = H6({
			zoomPanValues: l,
			onDraggingChange: c,
			onPanZoomStart: o
		});
		p.on("start", A);
		let j = U6({
			zoomPanValues: l,
			panOnDrag: u,
			onPaneContextMenu: !!n,
			onPanZoom: a,
			onTransformChange: w
		});
		p.on("zoom", j);
		let M = W6({
			zoomPanValues: l,
			panOnDrag: u,
			panOnScroll: i,
			onPaneContextMenu: n,
			onPanZoomEnd: s,
			onDraggingChange: c
		});
		p.on("end", M);
		let N = G6({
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
		let r = P6(e), i = p?.constrain()(r, t, n);
		return i && await _(i), i;
	}
	async function x(e, t) {
		let n = P6(e);
		return await _(n, t), n;
	}
	function S(e) {
		if (m) {
			let t = P6(e), n = m.property("__zoom");
			(n.k !== e.zoom || n.x !== e.x || n.y !== e.y) && p?.transform(m, t, null, { sync: !0 });
		}
	}
	function C() {
		let e = m ? c4(m.node()) : {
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
			p?.interpolate(t?.interpolate === "linear" ? Gv : ay).scaleTo(R6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	async function T(e, t) {
		return m ? new Promise((n) => {
			p?.interpolate(t?.interpolate === "linear" ? Gv : ay).scaleBy(R6(m, t?.duration, t?.ease, () => n(!0)), e);
		}) : !1;
	}
	function E(e) {
		p?.scaleExtent(e);
	}
	function D(e) {
		p?.translateExtent(e);
	}
	function O(e) {
		let t = !t3(e) || e < 0 ? 0 : e;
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
var q6;
(function(e) {
	e.Line = "line", e.Handle = "handle";
})(q6 ||= {});
function J6({ width: e, prevWidth: t, height: n, prevHeight: r, affectsX: i, affectsY: a }) {
	let o = e - t, s = n - r, c = [o > 0 ? 1 : o < 0 ? -1 : 0, s > 0 ? 1 : s < 0 ? -1 : 0];
	return o && i && (c[0] *= -1), s && a && (c[1] *= -1), c;
}
function Y6(e) {
	return {
		isHorizontal: e.includes("right") || e.includes("left"),
		isVertical: e.includes("bottom") || e.includes("top"),
		affectsX: e.includes("left"),
		affectsY: e.includes("top")
	};
}
function X6(e, t) {
	return Math.max(0, t - e);
}
function Z6(e, t) {
	return Math.max(0, e - t);
}
function Q6(e, t, n) {
	return Math.max(0, t - e, e - n);
}
function $6(e, t) {
	return e ? !t : t;
}
function eb(e, t, n, r, i, a, o, s) {
	let { affectsX: c, affectsY: l } = t, { isHorizontal: u, isVertical: d } = t, f = u && d, { xSnapped: p, ySnapped: m } = n, { minWidth: h, maxWidth: g, minHeight: _, maxHeight: v } = r, { x: y, y: b, width: x, height: S, aspectRatio: C } = e, w = Math.floor(u ? p - e.pointerX : 0), T = Math.floor(d ? m - e.pointerY : 0), E = x + (c ? -w : w), D = S + (l ? -T : T), O = -a[0] * x, k = -a[1] * S, A = Q6(E, h, g), j = Q6(D, _, v);
	if (o) {
		let e = 0, t = 0;
		c && w < 0 ? e = X6(y + w + O, o[0][0]) : !c && w > 0 && (e = Z6(y + E + O, o[1][0])), l && T < 0 ? t = X6(b + T + k, o[0][1]) : !l && T > 0 && (t = Z6(b + D + k, o[1][1])), A = Math.max(A, e), j = Math.max(j, t);
	}
	if (s) {
		let e = 0, t = 0;
		c && w > 0 ? e = Z6(y + w, s[0][0]) : !c && w < 0 && (e = X6(y + E, s[1][0])), l && T > 0 ? t = Z6(b + T, s[0][1]) : !l && T < 0 && (t = X6(b + D, s[1][1])), A = Math.max(A, e), j = Math.max(j, t);
	}
	if (i) {
		if (u) {
			let e = Q6(E / C, _, v) * C;
			if (A = Math.max(A, e), o) {
				let e = 0;
				e = !c && !l || c && !l && f ? Z6(b + k + E / C, o[1][1]) * C : X6(b + k + (c ? w : -w) / C, o[0][1]) * C, A = Math.max(A, e);
			}
			if (s) {
				let e = 0;
				e = !c && !l || c && !l && f ? X6(b + E / C, s[1][1]) * C : Z6(b + (c ? w : -w) / C, s[0][1]) * C, A = Math.max(A, e);
			}
		}
		if (d) {
			let e = Q6(D * C, h, g) / C;
			if (j = Math.max(j, e), o) {
				let e = 0;
				e = !c && !l || l && !c && f ? Z6(y + D * C + O, o[1][0]) / C : X6(y + (l ? T : -T) * C + O, o[0][0]) / C, j = Math.max(j, e);
			}
			if (s) {
				let e = 0;
				e = !c && !l || l && !c && f ? X6(y + D * C, s[1][0]) / C : Z6(y + (l ? T : -T) * C, s[0][0]) / C, j = Math.max(j, e);
			}
		}
	}
	T += T < 0 ? j : -j, w += w < 0 ? A : -A, i && (f ? E > D * C ? T = ($6(c, l) ? -w : w) / C : w = ($6(c, l) ? -T : T) * C : u ? (T = w / C, l = c) : (w = T * C, c = l));
	let M = c ? y + w : y, N = l ? b + T : b;
	return {
		width: x + (c ? -w : w),
		height: S + (l ? -T : T),
		x: a[0] * w * (c ? -1 : 1) + M,
		y: a[1] * T * (l ? -1 : 1) + N
	};
}
var tb = {
	width: 0,
	height: 0,
	x: 0,
	y: 0
}, nb = {
	...tb,
	pointerX: 0,
	pointerY: 0,
	aspectRatio: 1
};
function rb(e, t, n) {
	let r = t.position.x + e.position.x, i = t.position.y + e.position.y, a = e.measured.width ?? 0, o = e.measured.height ?? 0, s = n[0] * a, c = n[1] * o;
	return [[r - s, i - c], [r + a - s, i + o - c]];
}
function ib({ domNode: e, nodeId: t, getStoreItems: n, onChange: r, onEnd: i }) {
	let a = G1(e), o = {
		controlDirection: Y6("bottom-right"),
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
		let m = { ...tb }, h = { ...nb };
		o = {
			boundaries: s,
			resizeDirection: l,
			keepAspectRatio: c,
			controlDirection: Y6(e)
		};
		let g, _ = null, v = [], y, b, x, S = l0().on("start", (e) => {
			let { nodeLookup: r, transform: i, snapGrid: a, snapToGrid: o, nodeOrigin: s, paneDomNode: c } = n();
			if (g = r.get(t), !g) return;
			_ = c?.getBoundingClientRect() ?? null;
			let { xSnapped: l, ySnapped: d } = y3(e.sourceEvent, {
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
			}, y = void 0, b = d3(g.extent) ? g.extent : void 0, g.parentId && (g.extent === "parent" || g.expandParent) && (y = r.get(g.parentId)), y && g.extent === "parent" && (b = [[0, 0], [y.measured.width, y.measured.height]]), v = [], x = void 0;
			for (let [e, n] of r) if (n.parentId === t && (v.push({
				id: e,
				position: { ...n.position },
				extent: n.extent
			}), n.extent === "parent" || n.expandParent)) {
				let e = rb(n, g, n.origin ?? s);
				x = x ? [[Math.min(e[0][0], x[0][0]), Math.min(e[0][1], x[0][1])], [Math.max(e[1][0], x[1][0]), Math.max(e[1][1], x[1][1])]] : e;
			}
			u?.(e, { ...m });
		}).on("drag", (e) => {
			let { transform: t, snapGrid: i, snapToGrid: a, nodeOrigin: s } = n(), c = y3(e.sourceEvent, {
				transform: t,
				snapGrid: i,
				snapToGrid: a,
				containerBounds: _
			}), l = [];
			if (!g) return;
			let { x: u, y: f, width: S, height: C } = m, w = {}, T = g.origin ?? s, { width: E, height: D, x: O, y: k } = eb(h, o.controlDirection, c, o.boundaries, o.keepAspectRatio, T, b, x), A = E !== S, j = D !== C, M = O !== u && A, N = k !== f && j;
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
			let F = J6({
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
var ab = /* @__PURE__ */ en(((t, n) => {
	n.exports = Object.prototype.hasOwnProperty.call(e, "module.exports") ? e["module.exports"] : { ...e };
})), ob = /* @__PURE__ */ en(((e) => {
	var t = ab();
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
})), sb = /* @__PURE__ */ en(((e, t) => {
	t.exports = ob();
})), cb = /* @__PURE__ */ en(((e) => {
	var t = ab(), n = sb();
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
})), lb = /* @__PURE__ */ nn((/* @__PURE__ */ en(((e, t) => {
	t.exports = cb();
})))(), 1), ub = (e) => {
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
}, db = (e) => e ? ub(e) : ub, { useDebugValue: fb } = m, { useSyncExternalStoreWithSelector: pb } = lb.default, mb = (e) => e;
function hb(e, t = mb, n) {
	let r = pb(e.subscribe, e.getState, e.getServerState || e.getInitialState, t, n);
	return fb(r), r;
}
var gb = (e, t) => {
	let n = db(e), r = (e, r = t) => hb(n, e, r);
	return Object.assign(r, n), r;
}, _b = (e, t) => e ? gb(e, t) : gb;
// ../node_modules/zustand/esm/shallow.mjs
function vb(e, t) {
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
var yb = t(null), bb = yb.Provider, xb = v4.error001("react");
function Sb(e, t) {
	let n = o(yb);
	if (n === null) throw Error(xb);
	return hb(n, e, t);
}
function Cb() {
	let e = o(yb);
	if (e === null) throw Error(xb);
	return u(() => ({
		getState: e.getState,
		setState: e.setState,
		subscribe: e.subscribe
	}), [e]);
}
var wb = { display: "none" }, Tb = {
	position: "absolute",
	width: 1,
	height: 1,
	margin: -1,
	border: 0,
	padding: 0,
	overflow: "hidden",
	clip: "rect(0px, 0px, 0px, 0px)",
	clipPath: "inset(100%)"
}, Eb = "react-flow__node-desc", Db = "react-flow__edge-desc", Ob = "react-flow__aria-live", kb = (e) => e.ariaLiveMessage, Ab = (e) => e.ariaLabelConfig;
function jb({ rfId: e }) {
	let t = Sb(kb);
	return K("div", {
		id: `${Ob}-${e}`,
		"aria-live": "assertive",
		"aria-atomic": "true",
		style: Tb,
		children: t
	});
}
function Mb({ rfId: e, disableKeyboardA11y: t }) {
	let n = Sb(Ab);
	return q(ct, { children: [
		K("div", {
			id: `${Eb}-${e}`,
			style: wb,
			children: t ? n["node.a11yDescription.default"] : n["node.a11yDescription.keyboardDisabled"]
		}),
		K("div", {
			id: `${Db}-${e}`,
			style: wb,
			children: n["edge.a11yDescription.default"]
		}),
		!t && K(jb, { rfId: e })
	] });
}
var Nb = r(({ position: e = "top-left", children: t, className: n, style: r, ...i }, a) => {
	let o = `${e}`.split("-");
	return K("div", {
		className: zg([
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
Nb.displayName = "Panel";
var Pb = "https://reactflow.dev?utm_source=attribution";
function Fb({ proOptions: e, position: t = "bottom-right" }) {
	return s(() => {}, []), e?.hideAttribution ? null : K(Nb, {
		position: t,
		className: "react-flow__attribution",
		"data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${Pb}`,
		children: K("a", {
			href: Pb,
			target: "_blank",
			rel: "noopener noreferrer",
			"aria-label": "React Flow attribution",
			children: "React Flow"
		})
	});
}
var Ib = (e) => {
	let t = [], n = [];
	for (let [, n] of e.nodeLookup) n.selected && t.push(n.internals.userNode);
	for (let [, t] of e.edgeLookup) t.selected && n.push(t);
	return {
		selectedNodes: t,
		selectedEdges: n
	};
}, Lb = (e) => e.id;
function Rb(e, t) {
	return vb(e.selectedNodes.map(Lb), t.selectedNodes.map(Lb)) && vb(e.selectedEdges.map(Lb), t.selectedEdges.map(Lb));
}
function zb({ onSelectionChange: e }) {
	let t = Cb(), { selectedNodes: n, selectedEdges: r } = Sb(Ib, Rb);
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
var Bb = (e) => !!e.onSelectionChangeHandlers;
function Vb({ onSelectionChange: e }) {
	let t = Sb(Bb);
	return e || t ? K(zb, { onSelectionChange: e }) : null;
}
var Hb = [0, 0], Ub = {
	x: 0,
	y: 0,
	zoom: 1
}, Wb = [.../* @__PURE__ */ "nodes.edges.defaultNodes.defaultEdges.onConnect.onConnectStart.onConnectEnd.onClickConnectStart.onClickConnectEnd.nodesDraggable.autoPanOnNodeFocus.nodesConnectable.nodesFocusable.edgesFocusable.edgesReconnectable.elevateNodesOnSelect.elevateEdgesOnSelect.minZoom.maxZoom.nodeExtent.onNodesChange.onEdgesChange.elementsSelectable.connectionMode.snapGrid.snapToGrid.translateExtent.connectOnClick.defaultEdgeOptions.fitView.fitViewOptions.onNodesDelete.onEdgesDelete.onDelete.onNodeDrag.onNodeDragStart.onNodeDragStop.onSelectionDrag.onSelectionDragStart.onSelectionDragStop.onMoveStart.onMove.onMoveEnd.noPanClassName.nodeOrigin.autoPanOnConnect.autoPanOnNodeDrag.onError.connectionRadius.isValidConnection.selectNodesOnDrag.nodeDragThreshold.connectionDragThreshold.onBeforeDelete.debug.autoPanSpeed.ariaLabelConfig.zIndexMode".split("."), "rfId"], Gb = (e) => ({
	setNodes: e.setNodes,
	setEdges: e.setEdges,
	setMinZoom: e.setMinZoom,
	setMaxZoom: e.setMaxZoom,
	setTranslateExtent: e.setTranslateExtent,
	setNodeExtent: e.setNodeExtent,
	reset: e.reset,
	setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), Kb = {
	translateExtent: y4,
	nodeOrigin: Hb,
	minZoom: .5,
	maxZoom: 2,
	elementsSelectable: !0,
	noPanClassName: "nopan",
	rfId: "1"
};
function qb(e) {
	let { setNodes: t, setEdges: n, setMinZoom: r, setMaxZoom: i, setTranslateExtent: a, setNodeExtent: o, reset: c, setDefaultNodesAndEdges: l } = Sb(Gb, vb), u = Cb();
	s(() => (l(e.defaultNodes, e.defaultEdges), () => {
		d.current = Kb, c();
	}), []);
	let d = f(Kb);
	return s(() => {
		for (let s of Wb) {
			let c = e[s];
			c !== d.current[s] && e[s] !== void 0 && (s === "nodes" ? t(c) : s === "edges" ? n(c) : s === "minZoom" ? r(c) : s === "maxZoom" ? i(c) : s === "translateExtent" ? a(c) : s === "nodeExtent" ? o(c) : s === "ariaLabelConfig" ? u.setState({ ariaLabelConfig: _3(c) }) : s === "fitView" ? u.setState({ fitViewQueued: c }) : s === "fitViewOptions" ? u.setState({ fitViewOptions: c }) : u.setState({ [s]: c }));
		}
		d.current = e;
	}, Wb.map((t) => e[t])), null;
}
function Jb() {
	return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function Yb(e) {
	let [t, n] = p(e === "system" ? null : e);
	return s(() => {
		if (e !== "system") {
			n(e);
			return;
		}
		let t = Jb(), r = () => n(t?.matches ? "dark" : "light");
		return r(), t?.addEventListener("change", r), () => {
			t?.removeEventListener("change", r);
		};
	}, [e]), t === null ? Jb()?.matches ? "dark" : "light" : t;
}
var Xb = typeof document < "u" ? document : null;
function Zb(e = null, t = {
	target: Xb,
	actInsideInputWithModifier: !0
}) {
	let [n, r] = p(!1), i = f(!1), a = f(/* @__PURE__ */ new Set([])), [o, c] = u(() => {
		if (e !== null) {
			let t = (Array.isArray(e) ? e : [e]).filter((e) => typeof e == "string").map((e) => e.replace(/\+/g, "\n").replace("\n\n", "\n+").split("\n"));
			return [t, t.reduce((e, t) => e.concat(...t), [])];
		}
		return [[], []];
	}, [e]);
	return s(() => {
		let n = t?.target ?? Xb, s = t?.actInsideInputWithModifier ?? !0;
		if (e !== null) {
			let e = (e) => {
				if (i.current = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey, (!i.current || i.current && !s) && C3(e)) return !1;
				let n = $b(e.code, c);
				if (a.current.add(e[n]), Qb(o, a.current, !1)) {
					let n = e.composedPath?.()?.[0] || e.target, a = n?.nodeName === "BUTTON" || n?.nodeName === "A";
					t.preventDefault !== !1 && (i.current || !a) && e.preventDefault(), r(!0);
				}
			}, l = (e) => {
				let t = $b(e.code, c);
				Qb(o, a.current, !0) ? (r(!1), a.current.clear()) : a.current.delete(e[t]), e.key === "Meta" && a.current.clear(), i.current = !1;
			}, u = () => {
				a.current.clear(), r(!1);
			};
			return n?.addEventListener("keydown", e), n?.addEventListener("keyup", l), window.addEventListener("blur", u), window.addEventListener("contextmenu", u), () => {
				n?.removeEventListener("keydown", e), n?.removeEventListener("keyup", l), window.removeEventListener("blur", u), window.removeEventListener("contextmenu", u);
			};
		}
	}, [e, r]), n;
}
function Qb(e, t, n) {
	return e.filter((e) => n || e.length === t.size).some((e) => e.every((e) => t.has(e)));
}
function $b(e, t) {
	return t.includes(e) ? "code" : "key";
}
var e8 = () => {
	let e = Cb();
	return u(() => ({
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
			let { width: r, height: i, minZoom: a, maxZoom: o, panZoom: s } = e.getState(), c = l3(t, r, i, a, o, n?.padding ?? .1);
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
			return i3(l, r, n.snapToGrid ?? a, u);
		},
		flowToScreenPosition: (t) => {
			let { transform: n, domNode: r } = e.getState();
			if (!r) return t;
			let { x: i, y: a } = r.getBoundingClientRect(), o = a3(t, n);
			return {
				x: o.x + i,
				y: o.y + a
			};
		}
	}), []);
};
function t8(e, t) {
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
		for (let e of t) n8(e, i);
		n.push(i);
	}
	return i.length && i.forEach((e) => {
		e.index === void 0 ? n.push({ ...e.item }) : n.splice(e.index, 0, { ...e.item });
	}), n;
}
function n8(e, t) {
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
function r8(e, t) {
	return t8(e, t);
}
function i8(e, t) {
	return t8(e, t);
}
function a8(e, t) {
	return {
		id: e,
		type: "select",
		selected: t
	};
}
function o8(e, t = /* @__PURE__ */ new Set()) {
	let n = [];
	for (let [r, i] of e) {
		let e = t.has(r);
		(i.selected !== void 0 || e) && i.selected !== e && n.push(a8(i.id, e));
	}
	return n;
}
function s8({ items: e = [], lookup: t }) {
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
function c8(e) {
	return {
		id: e.id,
		type: "remove"
	};
}
var l8 = n3("React Flow", "https://reactflow.dev/");
function u8(e, t, n = {}) {
	return I3(e, t, {
		...n,
		onError: n.onError ?? l8
	});
}
var d8 = (e) => A4(e), f8 = (e) => k4(e);
function p8(e) {
	return r(e);
}
var m8 = typeof window < "u" ? l : s;
function h8(e) {
	let [t, n] = p(BigInt(0)), [r] = p(() => g8(() => n((e) => e + BigInt(1))));
	return m8(() => {
		let t = r.get();
		t.length && (e(t), r.reset());
	}, [t]), r;
}
function g8(e) {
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
var _8 = t(null);
function v8({ children: e }) {
	let t = Cb(), n = h8(a((e) => {
		let { nodes: n = [], setNodes: r, hasDefaultNodes: i, onNodesChange: a, nodeLookup: o, fitViewQueued: s, onNodesChangeMiddlewareMap: c } = t.getState(), l = n;
		for (let t of e) l = typeof t == "function" ? t(l) : t;
		let u = s8({
			items: l,
			lookup: o
		});
		for (let e of c.values()) u = e(u);
		i && r(l), u.length > 0 ? a?.(u) : s && window.requestAnimationFrame(() => {
			let { fitViewQueued: e, nodes: n, setNodes: r } = t.getState();
			e && r(n);
		});
	}, [])), r = h8(a((e) => {
		let { edges: n = [], setEdges: r, hasDefaultEdges: i, onEdgesChange: a, edgeLookup: o } = t.getState(), s = n;
		for (let t of e) s = typeof t == "function" ? t(s) : t;
		i ? r(s) : a && a(s8({
			items: s,
			lookup: o
		}));
	}, [])), i = u(() => ({
		nodeQueue: n,
		edgeQueue: r
	}), []);
	return K(_8.Provider, {
		value: i,
		children: e
	});
}
function y8() {
	let e = o(_8);
	if (!e) throw Error("useBatchContext must be used within a BatchProvider");
	return e;
}
var b8 = (e) => !!e.panZoom;
function x8() {
	let e = e8(), t = Cb(), n = y8(), r = Sb(b8), i = u(() => {
		let e = (e) => t.getState().nodeLookup.get(e), r = (e) => {
			n.nodeQueue.push(e);
		}, i = (e) => {
			n.edgeQueue.push(e);
		}, a = (e) => {
			let { nodeLookup: n, nodeOrigin: r } = t.getState(), i = d8(e) ? e : n.get(e.id), a = i.parentId ? m3(i.position, i.measured, i.parentId, n, r) : i.position;
			return Y4({
				...i,
				position: a,
				width: i.measured?.width ?? i.width,
				height: i.measured?.height ?? i.height
			}, i.parentId ? void 0 : r);
		}, o = (e, t, n = { replace: !1 }) => {
			r((r) => r.map((r) => {
				if (r.id === e) {
					let e = typeof t == "function" ? t(r) : t;
					return n.replace && d8(e) ? e : {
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
					return n.replace && f8(e) ? e : {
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
				let { nodes: r, edges: i, onNodesDelete: a, onEdgesDelete: o, triggerNodeChanges: s, triggerEdgeChanges: c, onDelete: l, onBeforeDelete: u } = t.getState(), { nodes: d, edges: f } = await B4({
					nodesToRemove: e,
					edgesToRemove: n,
					nodes: r,
					edges: i,
					onBeforeDelete: u
				}), p = f.length > 0, m = d.length > 0;
				if (p) {
					let e = f.map(c8);
					o?.(f), c(e);
				}
				if (m) {
					let e = d.map(c8);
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
				let i = e3(e), o = i ? e : a(e), s = r !== void 0;
				if (!o) return [];
				let { nodeOrigin: c } = t.getState();
				return (r || t.getState().nodes).filter((r) => {
					let a = t.getState().nodeLookup.get(r.id);
					if (a && !i && (r.id === e.id || !a.internals.positionAbsolute)) return !1;
					let l = Y4(s ? r : a, c), u = $4(l, o);
					return n && u > 0 || u >= l.width * l.height || u >= o.width * o.height;
				});
			},
			isNodeIntersecting: (e, t, n = !0) => {
				let r = e3(e) ? e : a(e);
				if (!r) return !1;
				let i = $4(r, t);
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
				return N4(e, {
					nodeLookup: n,
					nodeOrigin: r
				});
			},
			getHandleConnections: ({ type: e, id: n, nodeId: r }) => Array.from(t.getState().connectionLookup.get(`${r}-${e}${n ? `-${n}` : ""}`)?.values() ?? []),
			getNodeConnections: ({ type: e, handleId: n, nodeId: r }) => Array.from(t.getState().connectionLookup.get(`${r}${e ? n ? `-${e}-${n}` : `-${e}` : ""}`)?.values() ?? []),
			fitView: async (e) => {
				let r = t.getState().fitViewResolver ?? g3();
				return t.setState({
					fitViewQueued: !0,
					fitViewOptions: e,
					fitViewResolver: r
				}), n.nodeQueue.push((e) => [...e]), r.promise;
			}
		};
	}, []);
	return u(() => ({
		...i,
		...e,
		viewportInitialized: r
	}), [r]);
}
var S8 = (e) => e.selected, C8 = typeof window < "u" ? window : void 0;
function w8({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
	let n = Cb(), { deleteElements: r } = x8(), i = Zb(e, { actInsideInputWithModifier: !1 }), a = Zb(t, { target: C8 });
	s(() => {
		if (i) {
			let { edges: e, nodes: t } = n.getState();
			r({
				nodes: t.filter(S8),
				edges: e.filter(S8)
			}), n.setState({ nodesSelectionActive: !1 });
		}
	}, [i]), s(() => {
		n.setState({ multiSelectionActive: a });
	}, [a]);
}
function T8(e) {
	let t = Cb();
	s(() => {
		let n = () => {
			if (!e.current || !(e.current.checkVisibility?.() ?? !0)) return !1;
			let n = b3(e.current);
			(n.height === 0 || n.width === 0) && t.getState().onError?.("004", v4.error004()), t.setState({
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
var E8 = {
	position: "absolute",
	width: "100%",
	height: "100%",
	top: 0,
	left: 0
}, D8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	lib: e.lib,
	connectionInProgress: e.connection.inProgress
});
function O8({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: n = !0, panOnScroll: r = !1, panActivationKeyPressed: i, panOnScrollSpeed: o = .5, panOnScrollMode: c = C4.Free, zoomOnDoubleClick: l = !0, panOnDrag: u = !0, defaultViewport: d, translateExtent: p, minZoom: m, maxZoom: h, zoomActivationKeyCode: g, preventScrolling: _ = !0, children: v, noWheelClassName: y, noPanClassName: b, onViewportChange: x, isControlledViewport: S, paneClickDistance: C, selectionOnDrag: w }) {
	let T = Cb(), E = f(null), { userSelectionActive: D, lib: O, connectionInProgress: k } = Sb(D8, vb), A = Zb(g), j = f();
	T8(E);
	let M = a((e) => {
		x?.({
			x: e[0],
			y: e[1],
			zoom: e[2]
		}), S || T.setState({ transform: e });
	}, [x, S]);
	return s(() => {
		if (E.current) {
			j.current = K6({
				domNode: E.current,
				minZoom: m,
				maxZoom: h,
				translateExtent: p,
				viewport: d,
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
		style: E8,
		children: v
	});
}
var k8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	userSelectionRect: e.userSelectionRect
});
function A8() {
	let { userSelectionActive: e, userSelectionRect: t } = Sb(k8, vb);
	return e && t ? K("div", {
		className: "react-flow__selection react-flow__container",
		style: {
			width: t.width,
			height: t.height,
			transform: `translate(${t.x}px, ${t.y}px)`
		}
	}) : null;
}
var j8 = (e, t) => (n) => {
	n.target === t.current && e?.(n);
}, M8 = (e) => ({
	userSelectionActive: e.userSelectionActive,
	elementsSelectable: e.elementsSelectable,
	dragging: e.paneDragging,
	panBy: e.panBy,
	autoPanSpeed: e.autoPanSpeed
});
function N8({ isSelecting: e, selectionKeyPressed: t, selectionMode: n = w4.Full, panOnDrag: r, autoPanOnSelection: i, paneClickDistance: a, selectionOnDrag: o, onSelectionStart: c, onSelectionEnd: l, onPaneClick: u, onPaneContextMenu: d, onPaneScroll: p, onPaneMouseEnter: m, onPaneMouseMove: h, onPaneMouseLeave: g, children: _ }) {
	let v = f(0), y = Cb(), { userSelectionActive: b, elementsSelectable: x, dragging: S, panBy: C, autoPanSpeed: w } = Sb(M8, vb), T = x && (e || b), E = f(null), D = f(), O = f(/* @__PURE__ */ new Set()), k = f(/* @__PURE__ */ new Set()), A = f(!1), j = f(!1), M = f({
		x: 0,
		y: 0
	}), N = f(!1), P = (e) => {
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
		Array.isArray(r) && r?.includes(2) ? e.preventDefault() : d?.(e);
	}, ee = p ? (e) => p(e) : void 0, I = (e) => {
		j.current &&= (e.stopPropagation(), !1);
	}, te = (n) => {
		if (n.pointerType === "touch" && r !== !1 && !t) return;
		let { domNode: i, transform: a } = y.getState();
		if (D.current = i?.getBoundingClientRect(), !D.current) return;
		let s = n.target === E.current;
		if (!s && n.target.closest(".nokey") || !e || !(o && s || t) || n.button !== 0 || !n.isPrimary) return;
		n.target?.setPointerCapture?.(n.pointerId), j.current = !1;
		let { x: c, y: l } = T3(n.nativeEvent, D.current), u = i3({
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
	function L(e, t) {
		let { userSelectionRect: r } = y.getState();
		if (!r) return;
		let { transform: i, nodeLookup: a, edgeLookup: o, connectionLookup: s, triggerNodeChanges: c, triggerEdgeChanges: l, defaultEdgeOptions: u } = y.getState(), d = {
			x: r.startX,
			y: r.startY
		}, { x: f, y: p } = a3(d, i), m = {
			startX: d.x,
			startY: d.y,
			x: e < f ? e : f,
			y: t < p ? t : p,
			width: Math.abs(e - f),
			height: Math.abs(t - p)
		}, h = O.current, g = k.current;
		O.current = new Set(F4(a, m, i, n === w4.Partial, !0).map((e) => e.id)), k.current = /* @__PURE__ */ new Set();
		let _ = u?.selectable ?? !0;
		for (let e of O.current) {
			let t = s.get(e);
			if (t) for (let { edgeId: e } of t.values()) {
				let t = o.get(e);
				t && (t.selectable ?? _) && k.current.add(e);
			}
		}
		h3(h, O.current) || c(o8(a, O.current)), h3(g, k.current) || l(o8(o, k.current)), y.setState({
			userSelectionRect: m,
			userSelectionActive: !0,
			nodesSelectionActive: !1
		});
	}
	function R() {
		if (!i || !D.current) return;
		let [e, t] = G4(M.current, D.current, w);
		C({
			x: e,
			y: t
		}).then((e) => {
			if (!j.current || !e) {
				v.current = requestAnimationFrame(R);
				return;
			}
			let { x: t, y: n } = M.current;
			L(t, n), v.current = requestAnimationFrame(R);
		});
	}
	let z = () => {
		cancelAnimationFrame(v.current), v.current = 0, N.current = !1;
	};
	s(() => () => z(), []);
	let ne = (e) => {
		let { userSelectionRect: n, transform: r, resetSelectedElements: i } = y.getState();
		if (!D.current || !n) return;
		let { x: o, y: s } = T3(e.nativeEvent, D.current);
		M.current = {
			x: o,
			y: s
		};
		let l = a3({
			x: n.startX,
			y: n.startY
		}, r);
		if (!j.current) {
			let n = t ? 0 : a;
			if (Math.hypot(o - l.x, s - l.y) <= n) return;
			i(), c?.(e);
		}
		j.current = !0, N.current ||= (R(), !0), L(o, s);
	}, re = (e) => {
		T ? e.button === 0 && (e.target?.releasePointerCapture?.(e.pointerId), !b && e.target === E.current && y.getState().userSelectionRect && P?.(e), y.setState({
			userSelectionActive: !1,
			userSelectionRect: null
		}), j.current && (l?.(e), y.setState({ nodesSelectionActive: O.current.size > 0 })), z()) : e.target === E.current && y.getState().connection.inProgress && (A.current = !0);
	}, ie = (e) => {
		e.target?.releasePointerCapture?.(e.pointerId), z();
	}, B = r === !0 || Array.isArray(r) && r.includes(0);
	return q("div", {
		className: zg(["react-flow__pane", {
			draggable: B,
			dragging: S,
			selection: e
		}]),
		onClick: T ? void 0 : j8(P, E),
		onContextMenu: j8(F, E),
		onWheel: j8(ee, E),
		onPointerEnter: T ? void 0 : m,
		onPointerMove: T ? ne : h,
		onPointerUp: re,
		onPointerCancel: T ? ie : void 0,
		onPointerDownCapture: T ? te : void 0,
		onClickCapture: T ? I : void 0,
		onPointerLeave: g,
		ref: E,
		style: E8,
		children: [_, K(A8, {})]
	});
}
function P8({ id: e, store: t, unselect: n = !1, nodeRef: r }) {
	let { addSelectedNodes: i, unselectNodesAndEdges: a, multiSelectionActive: o, nodeLookup: s, onError: c } = t.getState(), l = s.get(e);
	l ? (t.setState({ nodesSelectionActive: !1 }), l.selected ? (n || l.selected && o) && (a({
		nodes: [l],
		edges: []
	}), requestAnimationFrame(() => r?.current?.blur())) : i([e])) : c?.("012", v4.error012(e));
}
function F8({ nodeRef: e, disabled: t = !1, noDragClassName: n, handleSelector: r, nodeId: i, isSelectable: a, nodeClickDistance: o }) {
	let c = Cb(), [l, u] = p(!1), d = f();
	return s(() => {
		if (!t) return d.current = x6({
			getStoreItems: () => c.getState(),
			onNodeMouseDown: (t) => {
				P8({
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
			d.current?.destroy(), d.current = void 0;
		};
	}, [
		t,
		c,
		e
	]), s(() => {
		!t && e.current && d.current && d.current.update({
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
var I8 = (e) => (t) => t.selected && (t.draggable || e && t.draggable === void 0);
function L8() {
	let e = Cb();
	return a((t) => {
		let { nodeExtent: n, snapToGrid: r, snapGrid: i, nodesDraggable: a, onError: o, updateNodePositions: s, nodeLookup: c, nodeOrigin: l } = e.getState(), u = /* @__PURE__ */ new Map(), d = I8(a), f = r ? i[0] : 5, p = r ? i[1] : 5, m = t.direction.x * f * t.factor, h = t.direction.y * p * t.factor;
		for (let [, e] of c) {
			if (!d(e)) continue;
			let t = {
				x: e.internals.positionAbsolute.x + m,
				y: e.internals.positionAbsolute.y + h
			};
			r && (t = r3(t, i));
			let { position: a, positionAbsolute: s } = z4({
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
var R8 = t(null), z8 = R8.Provider;
R8.Consumer;
var B8 = () => o(R8), V8 = (e) => ({
	connectOnClick: e.connectOnClick,
	noPanClassName: e.noPanClassName,
	rfId: e.rfId
}), H8 = t(null);
function U8({ children: e }) {
	let t = Sb(V8, vb);
	return K(H8.Provider, {
		value: t,
		children: e
	});
}
function W8() {
	let e = o(H8);
	if (!e) throw Error("useHandleConfig must be used within a HandleConfigProvider");
	return e;
}
var G8 = {
	connectingFrom: !1,
	connectingTo: !1,
	clickConnecting: !1,
	isPossibleEndHandle: !0,
	connectionInProcess: !1,
	clickConnectionInProcess: !1,
	valid: !1
}, K8 = (e, t, n) => (r) => {
	let { connectionClickStartHandle: i, connectionMode: a, connection: o } = r, { fromHandle: s, toHandle: c, isValid: l } = o;
	if (!s && !i) return G8;
	let u = c?.nodeId === e && c?.id === t && c?.type === n;
	return {
		connectingFrom: s?.nodeId === e && s?.id === t && s?.type === n,
		connectingTo: u,
		clickConnecting: i?.nodeId === e && i?.id === t && i?.type === n,
		isPossibleEndHandle: a === S4.Strict ? s?.type !== n : e !== s?.nodeId || t !== s?.id,
		connectionInProcess: !!s,
		clickConnectionInProcess: !!i,
		valid: u && l
	};
};
function q8({ type: e = "source", position: t = $.Top, isValidConnection: n, isConnectable: r = !0, isConnectableStart: i = !0, isConnectableEnd: a = !0, id: o, onConnect: s, children: c, className: l, onMouseDown: u, onTouchStart: d, ...f }, p) {
	let m = o || null, h = e === "target", g = Cb(), _ = B8(), { connectOnClick: v, noPanClassName: y, rfId: b } = W8(), { connectingFrom: x, connectingTo: S, clickConnecting: C, isPossibleEndHandle: w, connectionInProcess: T, clickConnectionInProcess: E, valid: D } = Sb(K8(_, m, e), vb);
	_ || g.getState().onError?.("010", v4.error010());
	let O = (e) => {
		let { defaultEdgeOptions: t, onConnect: n, hasDefaultEdges: r } = g.getState(), i = {
			...t,
			...e
		};
		if (r) {
			let { edges: e, setEdges: t, onError: n } = g.getState();
			t(u8(i, e, { onError: n }));
		}
		n?.(i), s?.(i);
	}, k = (e) => {
		if (!_) return;
		let t = w3(e.nativeEvent);
		if (i && (t && e.button === 0 || !t)) {
			let t = g.getState();
			j6.onPointerDown(e.nativeEvent, {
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
		className: zg([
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
			let p = x3(t.target), h = n || c, { connection: v, isValid: y } = j6.isValid(t.nativeEvent, {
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
var J8 = i(p8(q8));
function Y8({ data: e, isConnectable: t, sourcePosition: n = $.Bottom }) {
	return q(ct, { children: [e?.label, K(J8, {
		type: "source",
		position: n,
		isConnectable: t
	})] });
}
function X8({ data: e, isConnectable: t, targetPosition: n = $.Top, sourcePosition: r = $.Bottom }) {
	return q(ct, { children: [
		K(J8, {
			type: "target",
			position: n,
			isConnectable: t
		}),
		e?.label,
		K(J8, {
			type: "source",
			position: r,
			isConnectable: t
		})
	] });
}
function Z8() {
	return null;
}
function Q8({ data: e, isConnectable: t, targetPosition: n = $.Top }) {
	return q(ct, { children: [K(J8, {
		type: "target",
		position: n,
		isConnectable: t
	}), e?.label] });
}
var $8 = {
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
}, ex = {
	input: Y8,
	default: X8,
	output: Q8,
	group: Z8
};
function tx(e) {
	return e.internals.handleBounds === void 0 ? {
		width: e.width ?? e.initialWidth ?? e.style?.width,
		height: e.height ?? e.initialHeight ?? e.style?.height
	} : {
		width: e.width ?? e.style?.width,
		height: e.height ?? e.style?.height
	};
}
var nx = (e) => {
	let { width: t, height: n, x: r, y: i } = P4(e.nodeLookup, { filter: (e) => !!e.selected });
	return {
		width: t3(t) ? t : null,
		height: t3(n) ? n : null,
		userSelectionActive: e.userSelectionActive,
		transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${i}px)`
	};
};
function rx({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: n }) {
	let r = Cb(), { width: i, height: a, transformString: o, userSelectionActive: c } = Sb(nx, vb), l = L8(), u = f(null);
	s(() => {
		n || u.current?.focus({ preventScroll: !0 });
	}, [n]);
	let d = !c && i !== null && a !== null;
	if (F8({
		nodeRef: u,
		disabled: !d
	}), !d) return null;
	let p = e ? (t) => {
		e(t, r.getState().nodes.filter((e) => e.selected));
	} : void 0;
	return K("div", {
		className: zg([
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
				Object.prototype.hasOwnProperty.call($8, e.key) && (e.preventDefault(), l({
					direction: $8[e.key],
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
var ix = typeof window < "u" ? window : void 0, ax = (e) => ({
	nodesSelectionActive: e.nodesSelectionActive,
	userSelectionActive: e.userSelectionActive
});
function ox({ children: e, onPaneClick: t, onPaneMouseEnter: n, onPaneMouseMove: r, onPaneMouseLeave: i, onPaneContextMenu: a, onPaneScroll: o, paneClickDistance: s, deleteKeyCode: c, selectionKeyCode: l, selectionOnDrag: u, selectionMode: d, onSelectionStart: f, onSelectionEnd: p, multiSelectionKeyCode: m, panActivationKeyCode: h, zoomActivationKeyCode: g, elementsSelectable: _, zoomOnScroll: v, zoomOnPinch: y, panOnScroll: b, panOnScrollSpeed: x, panOnScrollMode: S, zoomOnDoubleClick: C, panOnDrag: w, autoPanOnSelection: T, defaultViewport: E, translateExtent: D, minZoom: O, maxZoom: k, preventScrolling: A, onSelectionContextMenu: j, noWheelClassName: M, noPanClassName: N, disableKeyboardA11y: P, onViewportChange: F, isControlledViewport: ee }) {
	let { nodesSelectionActive: I, userSelectionActive: te } = Sb(ax, vb), L = Zb(l, { target: ix }), R = Zb(h, { target: ix }), z = R || w, ne = R || b, re = u && z !== !0, ie = L || te || re;
	return w8({
		deleteKeyCode: c,
		multiSelectionKeyCode: m
	}), K(O8, {
		onPaneContextMenu: a,
		elementsSelectable: _,
		zoomOnScroll: v,
		zoomOnPinch: y,
		panOnScroll: ne,
		panActivationKeyPressed: R,
		panOnScrollSpeed: x,
		panOnScrollMode: S,
		zoomOnDoubleClick: C,
		panOnDrag: !L && z,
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
		selectionOnDrag: re,
		children: q(N8, {
			onSelectionStart: f,
			onSelectionEnd: p,
			onPaneClick: t,
			onPaneMouseEnter: n,
			onPaneMouseMove: r,
			onPaneMouseLeave: i,
			onPaneContextMenu: a,
			onPaneScroll: o,
			panOnDrag: z,
			autoPanOnSelection: T,
			isSelecting: !!ie,
			selectionMode: d,
			selectionKeyPressed: L,
			paneClickDistance: s,
			selectionOnDrag: re,
			children: [e, I && K(rx, {
				onSelectionContextMenu: j,
				noPanClassName: N,
				disableKeyboardA11y: P
			})]
		})
	});
}
ox.displayName = "FlowRenderer";
var sx = i(ox), cx = (e) => (t) => e ? F4(t.nodeLookup, {
	x: 0,
	y: 0,
	width: t.width,
	height: t.height
}, t.transform, !0).map((e) => e.id) : Array.from(t.nodeLookup.keys());
function lx(e) {
	return Sb(a(cx(e), [e]), vb);
}
var ux = (e) => e.updateNodeInternals;
function dx() {
	let e = Sb(ux), [t] = p(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((t) => {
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
function fx({ node: e, nodeType: t, hasDimensions: n, resizeObserver: r }) {
	let i = Cb(), a = f(null), o = f(null), c = f(e.sourcePosition), l = f(e.targetPosition), u = f(t), d = n && !!e.internals.handleBounds;
	return s(() => {
		!a.current || e.hidden || d && o.current === a.current || (o.current && r?.unobserve(o.current), r?.observe(a.current), o.current = a.current);
	}, [d, e.hidden]), s(() => () => {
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
function px({ id: e, onClick: t, onMouseEnter: n, onMouseMove: r, onMouseLeave: i, onContextMenu: a, onDoubleClick: o, nodesDraggable: s, elementsSelectable: c, nodesConnectable: l, nodesFocusable: u, resizeObserver: d, noDragClassName: f, noPanClassName: p, disableKeyboardA11y: m, rfId: h, nodeTypes: g, nodeClickDistance: _, onError: v }) {
	let { node: y, internals: b, isParent: x } = Sb((t) => {
		let n = t.nodeLookup.get(e), r = t.parentLookup.has(e);
		return {
			node: n,
			internals: n.internals,
			isParent: r
		};
	}, vb), S = y.type || "default", C = g?.[S] || ex[S];
	C === void 0 && (v?.("003", v4.error003(S)), S = "default", C = g?.default || ex.default);
	let w = !!(y.draggable || s && y.draggable === void 0), T = !!(y.selectable || c && y.selectable === void 0), E = !!(y.connectable || l && y.connectable === void 0), D = !!(y.focusable || u && y.focusable === void 0), O = Cb(), k = p3(y), A = fx({
		node: y,
		nodeType: S,
		hasDimensions: k,
		resizeObserver: d
	}), j = F8({
		nodeRef: A,
		disabled: y.hidden || !w,
		noDragClassName: f,
		handleSelector: y.dragHandle,
		nodeId: e,
		isSelectable: T,
		nodeClickDistance: _
	}), M = L8();
	if (y.hidden) return null;
	let N = f3(y), P = tx(y), F = T || w || t || n || r || i, ee = n ? (e) => n(e, { ...b.userNode }) : void 0, I = r ? (e) => r(e, { ...b.userNode }) : void 0, te = i ? (e) => i(e, { ...b.userNode }) : void 0, L = a ? (e) => a(e, { ...b.userNode }) : void 0, R = o ? (e) => o(e, { ...b.userNode }) : void 0, z = (n) => {
		let { selectNodesOnDrag: r, nodeDragThreshold: i } = O.getState();
		T && (!r || !w || i > 0) && P8({
			id: e,
			store: O,
			nodeRef: A
		}), t && t(n, { ...b.userNode });
	}, ne = (t) => {
		if (!(C3(t.nativeEvent) || m)) {
			if (b4.includes(t.key) && T) {
				let n = t.key === "Escape";
				P8({
					id: e,
					store: O,
					unselect: n,
					nodeRef: A
				});
			} else if (w && y.selected && Object.prototype.hasOwnProperty.call($8, t.key)) {
				t.preventDefault();
				let { ariaLabelConfig: e } = O.getState();
				O.setState({ ariaLiveMessage: e["node.a11yDescription.ariaLiveMessage"]({
					direction: t.key.replace("Arrow", "").toLowerCase(),
					x: ~~b.positionAbsolute.x,
					y: ~~b.positionAbsolute.y
				}) }), M({
					direction: $8[t.key],
					factor: t.shiftKey ? 4 : 1
				});
			}
		}
	}, re = () => {
		if (m || !A.current?.matches(":focus-visible")) return;
		let { transform: t, width: n, height: r, autoPanOnNodeFocus: i, setCenter: a } = O.getState();
		i && (F4(/* @__PURE__ */ new Map([[e, y]]), {
			x: 0,
			y: 0,
			width: n,
			height: r
		}, t, !0).length > 0 || a(y.position.x + N.width / 2, y.position.y + N.height / 2, { zoom: t[2] }));
	};
	return K("div", {
		className: zg([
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
		onMouseMove: I,
		onMouseLeave: te,
		onContextMenu: L,
		onClick: z,
		onDoubleClick: R,
		onKeyDown: D ? ne : void 0,
		tabIndex: D ? 0 : void 0,
		onFocus: D ? re : void 0,
		role: y.ariaRole ?? (D ? "group" : void 0),
		"aria-roledescription": "node",
		"aria-describedby": m ? void 0 : `${Eb}-${h}`,
		"aria-label": y.ariaLabel,
		...y.domAttributes,
		children: K(z8, {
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
var mx = i(px), hx = (e) => ({
	nodesConnectable: e.nodesConnectable,
	nodesFocusable: e.nodesFocusable,
	elementsSelectable: e.elementsSelectable,
	onError: e.onError
});
function gx(e) {
	let { nodesConnectable: t, nodesFocusable: n, elementsSelectable: r, onError: i } = Sb(hx, vb), a = lx(e.onlyRenderVisibleElements), o = dx();
	return K("div", {
		className: "react-flow__nodes",
		style: E8,
		children: a.map((a) => K(mx, {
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
gx.displayName = "NodeRenderer";
var _x = i(gx);
function vx(e) {
	return Sb(a((t) => {
		if (!e) return t.edges.map((e) => e.id);
		let n = [];
		if (t.width && t.height) for (let e of t.edges) {
			let r = t.nodeLookup.get(e.source), i = t.nodeLookup.get(e.target);
			r && i && N3({
				sourceNode: r,
				targetNode: i,
				width: t.width,
				height: t.height,
				transform: t.transform
			}) && n.push(e.id);
		}
		return n;
	}, [e]), vb);
}
var yx = ({ color: e = "none", strokeWidth: t = 1 }) => {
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
}, bx = ({ color: e = "none", strokeWidth: t = 1 }) => {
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
}, xx = {
	[D4.Arrow]: yx,
	[D4.ArrowClosed]: bx
};
function Sx(e) {
	let t = Cb();
	return u(() => Object.prototype.hasOwnProperty.call(xx, e) ? xx[e] : (t.getState().onError?.("009", v4.error009(e)), null), [e]);
}
var Cx = ({ id: e, type: t, color: n, width: r = 12.5, height: i = 12.5, markerUnits: a = "strokeWidth", strokeWidth: o, orient: s = "auto-start-reverse" }) => {
	let c = Sx(t);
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
}, wx = ({ defaultColor: e, rfId: t }) => {
	let n = Sb((e) => e.edges), r = Sb((e) => e.defaultEdgeOptions), i = u(() => Z3(n, {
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
		children: K("defs", { children: i.map((e) => K(Cx, {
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
wx.displayName = "MarkerDefinitions";
var Tx = i(wx);
function Ex({ x: e, y: t, label: n, labelStyle: r, labelShowBg: i = !0, labelBgStyle: a, labelBgPadding: o = [2, 4], labelBgBorderRadius: c = 2, children: l, className: u, ...d }) {
	let [m, h] = p({
		x: 1,
		y: 0,
		width: 0,
		height: 0
	}), g = zg(["react-flow__edge-textwrapper", u]), _ = f(null);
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
		...d,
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
Ex.displayName = "EdgeText";
var Dx = i(Ex);
function Ox({ path: e, labelX: t, labelY: n, label: r, labelStyle: i, labelShowBg: a, labelBgStyle: o, labelBgPadding: s, labelBgBorderRadius: c, interactionWidth: l = 20, ...u }) {
	return q(ct, { children: [
		K("path", {
			...u,
			d: e,
			fill: "none",
			className: zg(["react-flow__edge-path", u.className])
		}),
		l ? K("path", {
			d: e,
			fill: "none",
			strokeOpacity: 0,
			strokeWidth: l,
			className: "react-flow__edge-interaction"
		}) : null,
		r && t3(t) && t3(n) ? K(Dx, {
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
function kx({ pos: e, x1: t, y1: n, x2: r, y2: i }) {
	return e === $.Left || e === $.Right ? [.5 * (t + r), n] : [t, .5 * (n + i)];
}
function Ax({ sourceX: e, sourceY: t, sourcePosition: n = $.Bottom, targetX: r, targetY: i, targetPosition: a = $.Top }) {
	let [o, s] = kx({
		pos: n,
		x1: e,
		y1: t,
		x2: r,
		y2: i
	}), [c, l] = kx({
		pos: a,
		x1: r,
		y1: i,
		x2: e,
		y2: t
	}), [u, d, f, p] = D3({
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
function jx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, sourcePosition: o, targetPosition: s, label: c, labelStyle: l, labelShowBg: u, labelBgStyle: d, labelBgPadding: f, labelBgBorderRadius: p, style: m, markerEnd: h, markerStart: g, interactionWidth: _ }) => {
		let [v, y, b] = Ax({
			sourceX: n,
			sourceY: r,
			sourcePosition: o,
			targetX: i,
			targetY: a,
			targetPosition: s
		}), x = e.isInternal ? void 0 : t;
		return K(Ox, {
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
var Mx = jx({ isInternal: !1 }), Nx = jx({ isInternal: !0 });
Mx.displayName = "SimpleBezierEdge", Nx.displayName = "SimpleBezierEdgeInternal";
function Px(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, label: o, labelStyle: s, labelShowBg: c, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: d, style: f, sourcePosition: p = $.Bottom, targetPosition: m = $.Top, markerEnd: h, markerStart: g, pathOptions: _, interactionWidth: v }) => {
		let [y, b, x] = W3({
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
		return K(Ox, {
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
var Fx = Px({ isInternal: !1 }), Ix = Px({ isInternal: !0 });
Fx.displayName = "SmoothStepEdge", Ix.displayName = "SmoothStepEdgeInternal";
function Lx(e) {
	return i(({ id: t, ...n }) => {
		let r = e.isInternal ? void 0 : t;
		return K(Fx, {
			...n,
			id: r,
			pathOptions: u(() => ({
				borderRadius: 0,
				offset: n.pathOptions?.offset
			}), [n.pathOptions?.offset])
		});
	});
}
var Rx = Lx({ isInternal: !1 }), zx = Lx({ isInternal: !0 });
Rx.displayName = "StepEdge", zx.displayName = "StepEdgeInternal";
function Bx(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, label: o, labelStyle: s, labelShowBg: c, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: d, style: f, markerEnd: p, markerStart: m, interactionWidth: h }) => {
		let [g, _, v] = L3({
			sourceX: n,
			sourceY: r,
			targetX: i,
			targetY: a
		}), y = e.isInternal ? void 0 : t;
		return K(Ox, {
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
var Vx = Bx({ isInternal: !1 }), Hx = Bx({ isInternal: !0 });
Vx.displayName = "StraightEdge", Hx.displayName = "StraightEdgeInternal";
function Ux(e) {
	return i(({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, sourcePosition: o = $.Bottom, targetPosition: s = $.Top, label: c, labelStyle: l, labelShowBg: u, labelBgStyle: d, labelBgPadding: f, labelBgBorderRadius: p, style: m, markerEnd: h, markerStart: g, pathOptions: _, interactionWidth: v }) => {
		let [y, b, x] = A3({
			sourceX: n,
			sourceY: r,
			sourcePosition: o,
			targetX: i,
			targetY: a,
			targetPosition: s,
			curvature: _?.curvature
		}), S = e.isInternal ? void 0 : t;
		return K(Ox, {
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
var Wx = Ux({ isInternal: !1 }), Gx = Ux({ isInternal: !0 });
Wx.displayName = "BezierEdge", Gx.displayName = "BezierEdgeInternal";
var Kx = {
	default: Gx,
	straight: Hx,
	step: zx,
	smoothstep: Ix,
	simplebezier: Nx
}, qx = {
	sourceX: null,
	sourceY: null,
	targetX: null,
	targetY: null,
	sourcePosition: null,
	targetPosition: null,
	zIndex: void 0
}, Jx = (e, t, n) => n === $.Left ? e - t : n === $.Right ? e + t : e, Yx = (e, t, n) => n === $.Top ? e - t : n === $.Bottom ? e + t : e, Xx = "react-flow__edgeupdater";
function Zx({ position: e, centerX: t, centerY: n, radius: r = 10, onMouseDown: i, onMouseEnter: a, onMouseOut: o, type: s }) {
	return K("circle", {
		onMouseDown: i,
		onMouseEnter: a,
		onMouseOut: o,
		className: zg([Xx, `${Xx}-${s}`]),
		cx: Jx(t, r, e),
		cy: Yx(n, r, e),
		r,
		stroke: "transparent",
		fill: "transparent"
	});
}
function Qx({ isReconnectable: e, reconnectRadius: t, edge: n, sourceX: r, sourceY: i, targetX: a, targetY: o, sourcePosition: s, targetPosition: c, onReconnect: l, onReconnectStart: u, onReconnectEnd: d, setReconnecting: f, setUpdateHover: p }) {
	let m = Cb(), h = (e, t) => {
		if (e.button !== 0) return;
		let { autoPanOnConnect: r, domNode: i, connectionMode: a, connectionRadius: o, lib: s, onConnectStart: c, cancelConnection: p, nodeLookup: h, rfId: g, panBy: _, updateConnection: v } = m.getState(), y = t.type === "target";
		j6.onPointerDown(e.nativeEvent, {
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
	return q(ct, { children: [(e === !0 || e === "source") && K(Zx, {
		position: s,
		centerX: r,
		centerY: i,
		radius: t,
		onMouseDown: g,
		onMouseEnter: v,
		onMouseOut: y,
		type: "source"
	}), (e === !0 || e === "target") && K(Zx, {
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
function $x({ id: e, edgesFocusable: t, edgesReconnectable: n, elementsSelectable: r, onClick: i, onDoubleClick: o, onContextMenu: s, onMouseEnter: c, onMouseMove: l, onMouseLeave: d, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: _, rfId: v, edgeTypes: y, noPanClassName: b, onError: x, disableKeyboardA11y: S }) {
	let C = Sb((t) => t.edgeLookup.get(e)), w = Sb((e) => e.defaultEdgeOptions);
	C = w ? {
		...w,
		...C
	} : C;
	let T = C.type || "default", E = y?.[T] || Kx[T];
	E === void 0 && (x?.("011", v4.error011(T)), T = "default", E = y?.default || Kx.default);
	let D = !!(C.focusable || t && C.focusable === void 0), O = h !== void 0 && (C.reconnectable || n && C.reconnectable === void 0), k = !!(C.selectable || r && C.selectable === void 0), A = f(null), [j, M] = p(!1), [N, P] = p(!1), F = Cb(), { zIndex: ee = C.zIndex, sourceX: I, sourceY: te, targetX: L, targetY: R, sourcePosition: z, targetPosition: ne } = Sb(a((t) => {
		let n = t.nodeLookup.get(C.source), r = t.nodeLookup.get(C.target);
		if (!n || !r) return qx;
		let i = K3({
			id: e,
			sourceNode: n,
			targetNode: r,
			sourceHandle: C.sourceHandle || null,
			targetHandle: C.targetHandle || null,
			connectionMode: t.connectionMode,
			onError: x
		}), a = M3({
			selected: C.selected,
			zIndex: C.zIndex,
			sourceNode: n,
			targetNode: r,
			elevateOnSelect: t.elevateEdgesOnSelect,
			zIndexMode: t.zIndexMode
		});
		return {
			...i || qx,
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
	]), vb), re = u(() => C.markerStart ? `url('#${X3(C.markerStart, v)}')` : void 0, [C.markerStart, v]), ie = u(() => C.markerEnd ? `url('#${X3(C.markerEnd, v)}')` : void 0, [C.markerEnd, v]);
	if (C.hidden || I === null || te === null || L === null || R === null) return null;
	let B = (t) => {
		let { addSelectedEdges: n, unselectNodesAndEdges: r, multiSelectionActive: a } = F.getState();
		k && (F.setState({ nodesSelectionActive: !1 }), C.selected && a ? (r({
			nodes: [],
			edges: [C]
		}), A.current?.blur()) : n([e])), i && i(t, C);
	}, ae = o ? (e) => {
		o(e, { ...C });
	} : void 0, oe = s ? (e) => {
		s(e, { ...C });
	} : void 0, se = c ? (e) => {
		c(e, { ...C });
	} : void 0, ce = l ? (e) => {
		l(e, { ...C });
	} : void 0, le = d ? (e) => {
		d(e, { ...C });
	} : void 0;
	return K("svg", {
		style: { zIndex: ee },
		children: q("g", {
			className: zg([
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
			onClick: B,
			onDoubleClick: ae,
			onContextMenu: oe,
			onMouseEnter: se,
			onMouseMove: ce,
			onMouseLeave: le,
			onKeyDown: D ? (t) => {
				if (!S && b4.includes(t.key) && k) {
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
			"aria-describedby": D ? `${Db}-${v}` : void 0,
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
				sourceX: I,
				sourceY: te,
				targetX: L,
				targetY: R,
				sourcePosition: z,
				targetPosition: ne,
				data: C.data,
				style: C.style,
				sourceHandleId: C.sourceHandle,
				targetHandleId: C.targetHandle,
				markerStart: re,
				markerEnd: ie,
				pathOptions: "pathOptions" in C ? C.pathOptions : void 0,
				interactionWidth: C.interactionWidth
			}), O && K(Qx, {
				edge: C,
				isReconnectable: O,
				reconnectRadius: m,
				onReconnect: h,
				onReconnectStart: g,
				onReconnectEnd: _,
				sourceX: I,
				sourceY: te,
				targetX: L,
				targetY: R,
				sourcePosition: z,
				targetPosition: ne,
				setUpdateHover: M,
				setReconnecting: P
			})]
		})
	});
}
var e5 = i($x), t5 = (e) => ({
	edgesFocusable: e.edgesFocusable,
	edgesReconnectable: e.edgesReconnectable,
	elementsSelectable: e.elementsSelectable,
	connectionMode: e.connectionMode,
	onError: e.onError
});
function n5({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: n, edgeTypes: r, noPanClassName: i, onReconnect: a, onEdgeContextMenu: o, onEdgeMouseEnter: s, onEdgeMouseMove: c, onEdgeMouseLeave: l, onEdgeClick: u, reconnectRadius: d, onEdgeDoubleClick: f, onReconnectStart: p, onReconnectEnd: m, disableKeyboardA11y: h }) {
	let { edgesFocusable: g, edgesReconnectable: _, elementsSelectable: v, onError: y } = Sb(t5, vb), b = vx(t);
	return q("div", {
		className: "react-flow__edges",
		children: [K(Tx, {
			defaultColor: e,
			rfId: n
		}), b.map((e) => K(e5, {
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
n5.displayName = "EdgeRenderer";
var r5 = i(n5), i5 = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function a5({ children: e }) {
	let t = Cb(), n = f(null), [r] = p(() => t.getState().transform);
	return m8(() => {
		let e = null, r = () => {
			let r = t.getState().transform;
			e && r[0] === e[0] && r[1] === e[1] && r[2] === e[2] || (e = r, n.current && (n.current.style.transform = i5(r)));
		};
		return r(), t.subscribe(r);
	}, [t]), K("div", {
		ref: n,
		className: "react-flow__viewport xyflow__viewport react-flow__container",
		style: { transform: i5(r) },
		children: e
	});
}
function o5(e) {
	let t = x8(), n = f(!1);
	s(() => {
		!n.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), n.current = !0);
	}, [e, t.viewportInitialized]);
}
var s5 = (e) => e.panZoom?.syncViewport;
function c5(e) {
	let t = Sb(s5), n = Cb();
	return s(() => {
		e && (t?.(e), n.setState({ transform: [
			e.x,
			e.y,
			e.zoom
		] }));
	}, [e, t]), null;
}
function l5(e) {
	return e.connection.inProgress ? {
		...e.connection,
		to: i3(e.connection.to, e.transform)
	} : { ...e.connection };
}
function u5(e) {
	return e ? (t) => e(l5(t)) : l5;
}
function d5(e) {
	return Sb(u5(e), vb);
}
var f5 = (e) => ({
	nodesConnectable: e.nodesConnectable,
	isValid: e.connection.isValid,
	inProgress: e.connection.inProgress,
	width: e.width,
	height: e.height
});
function p5({ containerStyle: e, style: t, type: n, component: r }) {
	let { nodesConnectable: i, width: a, height: o, isValid: s, inProgress: c } = Sb(f5, vb);
	return a && i && c ? K("svg", {
		style: e,
		width: a,
		height: o,
		className: "react-flow__connectionline react-flow__container",
		children: K("g", {
			className: zg(["react-flow__connection", v3(s)]),
			children: K(m5, {
				style: t,
				type: n,
				CustomComponent: r,
				isValid: s
			})
		})
	}) : null;
}
var m5 = ({ style: e, type: t = E4.Bezier, CustomComponent: n, isValid: r }) => {
	let { inProgress: i, from: a, fromNode: o, fromHandle: s, fromPosition: c, to: l, toNode: u, toHandle: d, toPosition: f, pointer: p } = d5();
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
		connectionStatus: v3(r),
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
		case E4.Bezier:
			[m] = A3(h);
			break;
		case E4.SimpleBezier:
			[m] = Ax(h);
			break;
		case E4.Step:
			[m] = W3({
				...h,
				borderRadius: 0
			});
			break;
		case E4.SmoothStep:
			[m] = W3(h);
			break;
		default: [m] = L3(h);
	}
	return K("path", {
		d: m,
		fill: "none",
		className: "react-flow__connection-path",
		style: e
	});
};
m5.displayName = "ConnectionLine";
var h5 = {};
function g5(e = h5) {
	f(e), Cb(), s(() => {}, [e]);
}
function _5() {
	Cb(), f(!1), s(() => {}, []);
}
function v5({ nodeTypes: e, edgeTypes: t, onInit: n, onNodeClick: r, onEdgeClick: i, onNodeDoubleClick: a, onEdgeDoubleClick: o, onNodeMouseEnter: s, onNodeMouseMove: c, onNodeMouseLeave: l, onNodeContextMenu: u, onSelectionContextMenu: d, onSelectionStart: f, onSelectionEnd: p, connectionLineType: m, connectionLineStyle: h, connectionLineComponent: g, connectionLineContainerStyle: _, selectionKeyCode: v, selectionOnDrag: y, selectionMode: b, multiSelectionKeyCode: x, panActivationKeyCode: S, zoomActivationKeyCode: C, deleteKeyCode: w, onlyRenderVisibleElements: T, elementsSelectable: E, defaultViewport: D, translateExtent: O, minZoom: k, maxZoom: A, preventScrolling: j, defaultMarkerColor: M, zoomOnScroll: N, zoomOnPinch: P, panOnScroll: F, panOnScrollSpeed: ee, panOnScrollMode: I, zoomOnDoubleClick: te, panOnDrag: L, autoPanOnSelection: R, onPaneClick: z, onPaneMouseEnter: ne, onPaneMouseMove: re, onPaneMouseLeave: ie, onPaneScroll: B, onPaneContextMenu: ae, paneClickDistance: oe, nodeClickDistance: se, onEdgeContextMenu: ce, onEdgeMouseEnter: le, onEdgeMouseMove: ue, onEdgeMouseLeave: de, reconnectRadius: fe, onReconnect: pe, onReconnectStart: me, onReconnectEnd: he, noDragClassName: ge, noWheelClassName: _e, noPanClassName: V, disableKeyboardA11y: ve, nodeExtent: ye, rfId: be, viewport: xe, onViewportChange: H, nodesDraggable: Se }) {
	return g5(e), g5(t), _5(), o5(n), c5(xe), K(sx, {
		onPaneClick: z,
		onPaneMouseEnter: ne,
		onPaneMouseMove: re,
		onPaneMouseLeave: ie,
		onPaneContextMenu: ae,
		onPaneScroll: B,
		paneClickDistance: oe,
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
		zoomOnDoubleClick: te,
		panOnScroll: F,
		panOnScrollSpeed: ee,
		panOnScrollMode: I,
		panOnDrag: L,
		autoPanOnSelection: R,
		defaultViewport: D,
		translateExtent: O,
		minZoom: k,
		maxZoom: A,
		onSelectionContextMenu: d,
		preventScrolling: j,
		noDragClassName: ge,
		noWheelClassName: _e,
		noPanClassName: V,
		disableKeyboardA11y: ve,
		onViewportChange: H,
		isControlledViewport: !!xe,
		children: q(a5, { children: [
			K(r5, {
				edgeTypes: t,
				onEdgeClick: i,
				onEdgeDoubleClick: o,
				onReconnect: pe,
				onReconnectStart: me,
				onReconnectEnd: he,
				onlyRenderVisibleElements: T,
				onEdgeContextMenu: ce,
				onEdgeMouseEnter: le,
				onEdgeMouseMove: ue,
				onEdgeMouseLeave: de,
				reconnectRadius: fe,
				defaultMarkerColor: M,
				noPanClassName: V,
				disableKeyboardA11y: ve,
				rfId: be
			}),
			K(p5, {
				style: h,
				type: m,
				component: g,
				containerStyle: _
			}),
			K("div", { className: "react-flow__edgelabel-renderer" }),
			K(_x, {
				nodeTypes: e,
				onNodeClick: r,
				onNodeDoubleClick: a,
				onNodeMouseEnter: s,
				onNodeMouseMove: c,
				onNodeMouseLeave: l,
				onNodeContextMenu: u,
				nodeClickDistance: se,
				onlyRenderVisibleElements: T,
				noPanClassName: V,
				noDragClassName: ge,
				disableKeyboardA11y: ve,
				nodeExtent: ye,
				rfId: be,
				nodesDraggable: Se
			}),
			K("div", { className: "react-flow__viewport-portal" })
		] })
	});
}
v5.displayName = "GraphView";
var y5 = i(v5), b5 = n3("React Flow", "https://reactflow.dev/"), x5 = ({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, width: i, height: a, fitView: o, fitViewOptions: s, minZoom: c = .5, maxZoom: l = 2, nodeOrigin: u, nodeExtent: d, zIndexMode: f = "basic" } = {}) => {
	let p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = r ?? t ?? [], v = n ?? e ?? [], y = u ?? [0, 0], b = d ?? y4;
	h6(h, g, _);
	let { nodesInitialized: x } = o6(v, p, m, {
		nodeOrigin: y,
		nodeExtent: b,
		zIndexMode: f
	}), S = [
		0,
		0,
		1
	];
	if (o && i && a) {
		let { x: e, y: t, zoom: n } = l3(P4(p, { filter: (e) => !(!e.width && !e.initialWidth || !e.height && !e.initialHeight) }), i, a, c, l, s?.padding ?? .1);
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
		translateExtent: y4,
		nodeExtent: b,
		nodesSelectionActive: !1,
		userSelectionActive: !1,
		userSelectionRect: null,
		connectionMode: S4.Strict,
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
		connection: { ...T4 },
		connectionClickStartHandle: null,
		connectOnClick: !0,
		ariaLiveMessage: "",
		autoPanOnConnect: !0,
		autoPanOnNodeDrag: !0,
		autoPanOnNodeFocus: !0,
		autoPanSpeed: 15,
		connectionRadius: 20,
		onError: b5,
		isValidConnection: void 0,
		onSelectionChangeHandlers: [],
		lib: "react",
		debug: !1,
		ariaLabelConfig: x4,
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
}, S5 = ({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, width: i, height: a, fitView: o, fitViewOptions: s, minZoom: c, maxZoom: l, nodeOrigin: u, nodeExtent: d, zIndexMode: f }) => _b((p, m) => {
	async function h() {
		let { nodeLookup: e, panZoom: t, fitViewOptions: n, fitViewResolver: r, width: i, height: a, minZoom: o, maxZoom: s } = m();
		t && (await R4({
			nodes: e,
			width: i,
			height: a,
			panZoom: t,
			minZoom: o,
			maxZoom: s
		}, n), r?.resolve(!0), p({ fitViewResolver: null }));
	}
	return {
		...x5({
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
			let { nodeLookup: t, parentLookup: n, nodeOrigin: r, nodeExtent: i, elevateNodesOnSelect: a, fitViewQueued: o, zIndexMode: s, nodesSelectionActive: c } = m(), { nodesInitialized: l, hasSelectedNodes: u } = o6(e, t, n, {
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
			h6(t, n, e), p({ edges: e });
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
			let { triggerNodeChanges: t, nodeLookup: n, parentLookup: r, domNode: i, nodeOrigin: a, nodeExtent: o, debug: s, fitViewQueued: c, zIndexMode: l } = m(), { changes: u, updatedInternals: d } = f6(e, n, r, i, a, o, l);
			d && (r6(n, r, {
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
					let t = J3(e, o.fromHandle, $.Left, !0);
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
				let { parentLookup: e, nodeOrigin: t } = m(), a = d6(n, i, e, t);
				r.push(...a);
			}
			for (let e of c.values()) r = e(r);
			a(r);
		},
		triggerNodeChanges: (e) => {
			let { onNodesChange: t, setNodes: n, nodes: r, hasDefaultNodes: i, debug: a } = m();
			e?.length && (i && n(r8(e, r)), a && console.log("React Flow: trigger node changes", e), t?.(e));
		},
		triggerEdgeChanges: (e) => {
			let { onEdgesChange: t, setEdges: n, edges: r, hasDefaultEdges: i, debug: a } = m();
			e?.length && (i && n(i8(e, r)), a && console.log("React Flow: trigger edge changes", e), t?.(e));
		},
		addSelectedNodes: (e) => {
			let { multiSelectionActive: t, edgeLookup: n, nodeLookup: r, triggerNodeChanges: i, triggerEdgeChanges: a } = m();
			t ? i(e.map((e) => a8(e, !0))) : (i(o8(r, /* @__PURE__ */ new Set([...e]))), a(o8(n)));
		},
		addSelectedEdges: (e) => {
			let { multiSelectionActive: t, edgeLookup: n, nodeLookup: r, triggerNodeChanges: i, triggerEdgeChanges: a } = m();
			t ? a(e.map((e) => a8(e, !0))) : (a(o8(n, /* @__PURE__ */ new Set([...e]))), i(o8(r, /* @__PURE__ */ new Set())));
		},
		unselectNodesAndEdges: ({ nodes: e, edges: t } = {}) => {
			let { edges: n, nodes: r, nodeLookup: i, triggerNodeChanges: a, triggerEdgeChanges: o } = m(), s = e || r, c = t || n, l = [];
			for (let e of s) e.selected && l.push(a8(e.id, !1));
			let u = [];
			for (let e of c) e.selected && u.push(a8(e.id, !1));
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
			let a = t.reduce((e, t) => t.selected ? [...e, a8(t.id, !1)] : e, []), o = e.reduce((e, t) => t.selected ? [...e, a8(t.id, !1)] : e, []);
			n(a), r(o);
		},
		setNodeExtent: (e) => {
			let { nodes: t, nodeLookup: n, parentLookup: r, nodeOrigin: i, elevateNodesOnSelect: a, nodeExtent: o, zIndexMode: s } = m();
			(e[0][0] !== o[0][0] || e[0][1] !== o[0][1] || e[1][0] !== o[1][0] || e[1][1] !== o[1][1]) && (o6(t, n, r, {
				nodeOrigin: i,
				nodeExtent: e,
				elevateNodesOnSelect: a,
				checkEquality: !1,
				zIndexMode: s
			}), p({ nodeExtent: e }));
		},
		panBy: (e) => {
			let { transform: t, width: n, height: r, panZoom: i, translateExtent: a } = m();
			return p6({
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
			p({ connection: { ...T4 } });
		},
		updateConnection: (e) => {
			p({ connection: e });
		},
		reset: () => p({ ...x5() })
	};
}, Object.is);
function C5({ initialNodes: e, initialEdges: t, defaultNodes: n, defaultEdges: r, initialWidth: i, initialHeight: a, initialMinZoom: o, initialMaxZoom: s, initialFitViewOptions: c, fitView: l, nodeOrigin: u, nodeExtent: d, zIndexMode: f, children: m }) {
	let [h] = p(() => S5({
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
		zIndexMode: f
	}));
	return K(bb, {
		value: h,
		children: K(v8, { children: K(U8, { children: m }) })
	});
}
function w5({ children: e, nodes: t, edges: n, defaultNodes: r, defaultEdges: i, width: a, height: s, fitView: c, fitViewOptions: l, minZoom: u, maxZoom: d, nodeOrigin: f, nodeExtent: p, zIndexMode: m }) {
	return o(yb) ? K(ct, { children: e }) : K(C5, {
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
var T5 = {
	width: "100%",
	height: "100%",
	overflow: "hidden",
	position: "relative",
	zIndex: 0
};
function E5({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, className: i, nodeTypes: o, edgeTypes: s, onNodeClick: c, onEdgeClick: l, onInit: u, onMove: d, onMoveStart: f, onMoveEnd: p, onConnect: m, onConnectStart: h, onConnectEnd: g, onClickConnectStart: _, onClickConnectEnd: v, onNodeMouseEnter: y, onNodeMouseMove: b, onNodeMouseLeave: x, onNodeContextMenu: S, onNodeDoubleClick: C, onNodeDragStart: w, onNodeDrag: T, onNodeDragStop: E, onNodesDelete: D, onEdgesDelete: O, onDelete: k, onSelectionChange: A, onSelectionDragStart: j, onSelectionDrag: M, onSelectionDragStop: N, onSelectionContextMenu: P, onSelectionStart: F, onSelectionEnd: ee, onBeforeDelete: I, connectionMode: te, connectionLineType: L = E4.Bezier, connectionLineStyle: R, connectionLineComponent: z, connectionLineContainerStyle: ne, deleteKeyCode: re = "Backspace", selectionKeyCode: ie = "Shift", selectionOnDrag: B = !1, selectionMode: ae = w4.Full, panActivationKeyCode: oe = "Space", multiSelectionKeyCode: se = u3() ? "Meta" : "Control", zoomActivationKeyCode: ce = u3() ? "Meta" : "Control", snapToGrid: le, snapGrid: ue, onlyRenderVisibleElements: de = !1, selectNodesOnDrag: fe, nodesDraggable: pe, autoPanOnNodeFocus: me, nodesConnectable: he, nodesFocusable: ge, nodeOrigin: _e = Hb, edgesFocusable: V, edgesReconnectable: ve, elementsSelectable: ye = !0, defaultViewport: be = Ub, minZoom: xe = .5, maxZoom: H = 2, translateExtent: Se = y4, preventScrolling: Ce = !0, nodeExtent: we, defaultMarkerColor: Te = "#b1b1b7", zoomOnScroll: Ee = !0, zoomOnPinch: De = !0, panOnScroll: Oe = !1, panOnScrollSpeed: ke = .5, panOnScrollMode: Ae = C4.Free, zoomOnDoubleClick: U = !0, panOnDrag: je = !0, onPaneClick: Me, onPaneMouseEnter: Ne, onPaneMouseMove: Pe, onPaneMouseLeave: Fe, onPaneScroll: Ie, onPaneContextMenu: Le, paneClickDistance: W = 1, nodeClickDistance: G = 0, children: Re, onReconnect: ze, onReconnectStart: Be, onReconnectEnd: Ve, onEdgeContextMenu: He, onEdgeDoubleClick: Ue, onEdgeMouseEnter: We, onEdgeMouseMove: Ge, onEdgeMouseLeave: Ke, reconnectRadius: qe = 10, onNodesChange: Je, onEdgesChange: Ye, noDragClassName: Xe = "nodrag", noWheelClassName: Ze = "nowheel", noPanClassName: Qe = "nopan", fitView: $e, fitViewOptions: et, connectOnClick: tt, attributionPosition: nt, proOptions: rt, defaultEdgeOptions: it, elevateNodesOnSelect: at = !0, elevateEdgesOnSelect: ot = !1, disableKeyboardA11y: st = !1, autoPanOnConnect: ct, autoPanOnNodeDrag: lt, autoPanOnSelection: ut = !0, autoPanSpeed: dt, connectionRadius: ft, isValidConnection: pt, onError: mt, style: ht, id: gt, nodeDragThreshold: _t, connectionDragThreshold: vt, viewport: yt, onViewportChange: bt, width: xt, height: St, colorMode: Ct = "light", debug: wt, onScroll: Tt, ariaLabelConfig: Et, zIndexMode: Dt = "basic", ...Ot }, kt) {
	let At = gt || "1", jt = Yb(Ct), Mt = a((e) => {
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
			...T5
		},
		ref: kt,
		className: zg([
			"react-flow",
			i,
			jt
		]),
		id: gt,
		role: "application",
		children: q(w5, {
			nodes: e,
			edges: t,
			width: xt,
			height: St,
			fitView: $e,
			fitViewOptions: et,
			minZoom: xe,
			maxZoom: H,
			nodeOrigin: _e,
			nodeExtent: we,
			zIndexMode: Dt,
			children: [
				K(qb, {
					nodes: e,
					edges: t,
					defaultNodes: n,
					defaultEdges: r,
					onConnect: m,
					onConnectStart: h,
					onConnectEnd: g,
					onClickConnectStart: _,
					onClickConnectEnd: v,
					nodesDraggable: pe,
					autoPanOnNodeFocus: me,
					nodesConnectable: he,
					nodesFocusable: ge,
					edgesFocusable: V,
					edgesReconnectable: ve,
					elementsSelectable: ye,
					elevateNodesOnSelect: at,
					elevateEdgesOnSelect: ot,
					minZoom: xe,
					maxZoom: H,
					nodeExtent: we,
					onNodesChange: Je,
					onEdgesChange: Ye,
					snapToGrid: le,
					snapGrid: ue,
					connectionMode: te,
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
					nodeOrigin: _e,
					rfId: At,
					autoPanOnConnect: ct,
					autoPanOnNodeDrag: lt,
					autoPanSpeed: dt,
					onError: mt,
					connectionRadius: ft,
					isValidConnection: pt,
					selectNodesOnDrag: fe,
					nodeDragThreshold: _t,
					connectionDragThreshold: vt,
					onBeforeDelete: I,
					debug: wt,
					ariaLabelConfig: Et,
					zIndexMode: Dt
				}),
				K(y5, {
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
					connectionLineType: L,
					connectionLineStyle: R,
					connectionLineComponent: z,
					connectionLineContainerStyle: ne,
					selectionKeyCode: ie,
					selectionOnDrag: B,
					selectionMode: ae,
					deleteKeyCode: re,
					multiSelectionKeyCode: se,
					panActivationKeyCode: oe,
					zoomActivationKeyCode: ce,
					onlyRenderVisibleElements: de,
					defaultViewport: be,
					translateExtent: Se,
					minZoom: xe,
					maxZoom: H,
					preventScrolling: Ce,
					zoomOnScroll: Ee,
					zoomOnPinch: De,
					zoomOnDoubleClick: U,
					panOnScroll: Oe,
					panOnScrollSpeed: ke,
					panOnScrollMode: Ae,
					panOnDrag: je,
					autoPanOnSelection: ut,
					onPaneClick: Me,
					onPaneMouseEnter: Ne,
					onPaneMouseMove: Pe,
					onPaneMouseLeave: Fe,
					onPaneScroll: Ie,
					onPaneContextMenu: Le,
					paneClickDistance: W,
					nodeClickDistance: G,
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
					nodesDraggable: pe
				}),
				K(Vb, { onSelectionChange: A }),
				Re,
				K(Fb, {
					proOptions: rt,
					position: nt
				}),
				K(Mb, {
					rfId: At,
					disableKeyboardA11y: st
				})
			]
		})
	});
}
var D5 = p8(E5);
v4.error014();
function O5({ dimensions: e, lineWidth: t, variant: n, className: r }) {
	return K("path", {
		strokeWidth: t,
		d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`,
		className: zg([
			"react-flow__background-pattern",
			n,
			r
		])
	});
}
function k5({ radius: e, className: t }) {
	return K("circle", {
		cx: e,
		cy: e,
		r: e,
		className: zg([
			"react-flow__background-pattern",
			"dots",
			t
		])
	});
}
var A5;
(function(e) {
	e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(A5 ||= {});
var j5 = {
	[A5.Dots]: 1,
	[A5.Lines]: 1,
	[A5.Cross]: 6
}, M5 = (e) => ({
	transform: e.transform,
	patternId: `pattern-${e.rfId}`
});
function N5({ id: e, variant: t = A5.Dots, gap: n = 20, size: r, lineWidth: i = 1, offset: a = 0, color: o, bgColor: s, style: c, className: l, patternClassName: u }) {
	let d = f(null), { transform: p, patternId: m } = Sb(M5, vb), h = r || j5[t], g = t === A5.Dots, _ = t === A5.Cross, v = Array.isArray(n) ? n : [n, n], y = [v[0] * p[2] || 1, v[1] * p[2] || 1], b = h * p[2], x = Array.isArray(a) ? a : [a, a], S = _ ? [b, b] : y, C = [x[0] * p[2] + S[0] / 2, x[1] * p[2] + S[1] / 2], w = `${m}${e || ""}`;
	return q("svg", {
		className: zg(["react-flow__background", l]),
		style: {
			...c,
			...E8,
			"--xy-background-color-props": s,
			"--xy-background-pattern-color-props": o
		},
		ref: d,
		"data-testid": "rf__background",
		children: [K("pattern", {
			id: w,
			x: p[0] % y[0],
			y: p[1] % y[1],
			width: y[0],
			height: y[1],
			patternUnits: "userSpaceOnUse",
			patternTransform: `translate(-${C[0]},-${C[1]})`,
			children: g ? K(k5, {
				radius: b / 2,
				className: u
			}) : K(O5, {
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
N5.displayName = "Background";
var P5 = i(N5);
function F5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		children: K("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" })
	});
}
function I5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 5",
		children: K("path", { d: "M0 0h32v4.2H0z" })
	});
}
function L5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 30",
		children: K("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" })
	});
}
function R5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 25 32",
		children: K("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" })
	});
}
function z5() {
	return K("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 25 32",
		children: K("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" })
	});
}
function B5({ children: e, className: t, ...n }) {
	return K("button", {
		type: "button",
		className: zg(["react-flow__controls-button", t]),
		...n,
		children: e
	});
}
var V5 = (e) => ({
	isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
	minZoomReached: e.transform[2] <= e.minZoom,
	maxZoomReached: e.transform[2] >= e.maxZoom,
	ariaLabelConfig: e.ariaLabelConfig
});
function H5({ style: e, showZoom: t = !0, showFitView: n = !0, showInteractive: r = !0, fitViewOptions: i, onZoomIn: a, onZoomOut: o, onFitView: s, onInteractiveChange: c, className: l, children: u, position: d = "bottom-left", orientation: f = "vertical", "aria-label": p }) {
	let m = Cb(), { isInteractive: h, minZoomReached: g, maxZoomReached: _, ariaLabelConfig: v } = Sb(V5, vb), { zoomIn: y, zoomOut: b, fitView: x } = x8();
	return q(Nb, {
		className: zg([
			"react-flow__controls",
			f === "horizontal" ? "horizontal" : "vertical",
			l
		]),
		position: d,
		style: e,
		"data-testid": "rf__controls",
		"aria-label": p ?? v["controls.ariaLabel"],
		children: [
			t && q(ct, { children: [K(B5, {
				onClick: () => {
					y(), a?.();
				},
				className: "react-flow__controls-zoomin",
				title: v["controls.zoomIn.ariaLabel"],
				"aria-label": v["controls.zoomIn.ariaLabel"],
				disabled: _,
				children: K(F5, {})
			}), K(B5, {
				onClick: () => {
					b(), o?.();
				},
				className: "react-flow__controls-zoomout",
				title: v["controls.zoomOut.ariaLabel"],
				"aria-label": v["controls.zoomOut.ariaLabel"],
				disabled: g,
				children: K(I5, {})
			})] }),
			n && K(B5, {
				className: "react-flow__controls-fitview",
				onClick: () => {
					x(i), s?.();
				},
				title: v["controls.fitView.ariaLabel"],
				"aria-label": v["controls.fitView.ariaLabel"],
				children: K(L5, {})
			}),
			r && K(B5, {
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
				children: K(h ? z5 : R5, {})
			}),
			u
		]
	});
}
H5.displayName = "Controls", i(H5);
function U5({ id: e, x: t, y: n, width: r, height: i, style: a, color: o, strokeColor: s, strokeWidth: c, className: l, borderRadius: u, shapeRendering: d, selected: f, onClick: p }) {
	let { background: m, backgroundColor: h } = a || {}, g = o || m || h;
	return K("rect", {
		className: zg([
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
var W5 = i(U5), G5 = (e) => e.nodes.map((e) => e.id), K5 = (e) => e instanceof Function ? e : () => e;
function q5({ nodeStrokeColor: e, nodeColor: t, nodeClassName: n = "", nodeBorderRadius: r = 5, nodeStrokeWidth: i, nodeComponent: a = W5, onClick: o }) {
	let s = Sb(G5, vb), c = K5(t), l = K5(e), u = K5(n), d = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
	return K(ct, { children: s.map((e) => K(Y5, {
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
function J5({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: n, nodeClassNameFunc: r, nodeBorderRadius: i, nodeStrokeWidth: a, shapeRendering: o, NodeComponent: s, onClick: c }) {
	let { node: l, x: u, y: d, width: f, height: p } = Sb((t) => {
		let n = t.nodeLookup.get(e);
		if (!n) return {
			node: void 0,
			x: 0,
			y: 0,
			width: 0,
			height: 0
		};
		let r = n.internals.userNode, { x: i, y: a } = n.internals.positionAbsolute, { width: o, height: s } = f3(r);
		return {
			node: r,
			x: i,
			y: a,
			width: o,
			height: s
		};
	}, vb);
	return !l || l.hidden || !p3(l) ? null : K(s, {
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
var Y5 = i(J5), X5 = i(q5), Z5 = 200, Q5 = 150, $5 = (e) => !e.hidden, e7 = (e) => {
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
		boundingRect: n ? Z4(P4(e.nodeLookup, { filter: $5 }), t) : t,
		rfId: e.rfId,
		panZoom: e.panZoom,
		translateExtent: e.translateExtent,
		flowWidth: e.width,
		flowHeight: e.height,
		ariaLabelConfig: e.ariaLabelConfig
	};
}, t7 = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, n7 = (e, t) => t7(e.viewBB, t.viewBB) && t7(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, r7 = "react-flow__minimap-desc";
function i7({ style: e, className: t, nodeStrokeColor: n, nodeColor: r, nodeClassName: i = "", nodeBorderRadius: o = 5, nodeStrokeWidth: c, nodeComponent: l, bgColor: u, maskColor: d, maskStrokeColor: p, maskStrokeWidth: m, position: h = "bottom-right", onClick: g, onNodeClick: _, pannable: v = !1, zoomable: y = !1, ariaLabel: b, inversePan: x, zoomStep: S = 1, offsetScale: C = 5 }) {
	let w = Cb(), T = f(null), { boundingRect: E, panZoom: D, viewBB: O, rfId: k, translateExtent: A, flowWidth: j, flowHeight: M, ariaLabelConfig: N } = Sb(e7, n7), P = e?.width ?? Z5, F = e?.height ?? Q5, ee = E.width / P, I = E.height / F, te = Math.max(ee, I), L = te * P, R = te * F, z = C * te, ne = E.x - (L - E.width) / 2 - z, re = E.y - (R - E.height) / 2 - z, ie = L + z * 2, B = R + z * 2, ae = `${r7}-${k}`, oe = f(0), se = f();
	oe.current = te, s(() => {
		let e = w.getState().panZoom;
		if (T.current && e) return se.current = M6({
			domNode: T.current,
			panZoom: e,
			getTransform: () => w.getState().transform,
			getViewScale: () => oe.current
		}), () => {
			se.current?.destroy();
		};
	}, [D]), s(() => {
		se.current?.update({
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
	let ce = g ? (e) => {
		let [t, n] = se.current?.pointer(e) || [0, 0];
		g(e, {
			x: t,
			y: n
		});
	} : void 0, le = a((e, t) => {
		let n = w.getState().nodeLookup.get(t).internals.userNode;
		_?.(e, n);
	}, [_]), ue = _ ? le : void 0, de = b ?? N["minimap.ariaLabel"];
	return K(Nb, {
		position: h,
		style: {
			...e,
			"--xy-minimap-background-color-props": typeof u == "string" ? u : void 0,
			"--xy-minimap-mask-background-color-props": typeof d == "string" ? d : void 0,
			"--xy-minimap-mask-stroke-color-props": typeof p == "string" ? p : void 0,
			"--xy-minimap-mask-stroke-width-props": typeof m == "number" ? m * te : void 0,
			"--xy-minimap-node-background-color-props": typeof r == "string" ? r : void 0,
			"--xy-minimap-node-stroke-color-props": typeof n == "string" ? n : void 0,
			"--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
		},
		className: zg(["react-flow__minimap", t]),
		"data-testid": "rf__minimap",
		children: q("svg", {
			width: P,
			height: F,
			viewBox: `${ne} ${re} ${ie} ${B}`,
			className: "react-flow__minimap-svg",
			role: "img",
			"aria-labelledby": ae,
			ref: T,
			onClick: ce,
			children: [
				de && K("title", {
					id: ae,
					children: de
				}),
				K(X5, {
					onClick: ue,
					nodeColor: r,
					nodeStrokeColor: n,
					nodeBorderRadius: o,
					nodeClassName: i,
					nodeStrokeWidth: c,
					nodeComponent: l
				}),
				K("path", {
					className: "react-flow__minimap-mask",
					d: `M${ne - z},${re - z}h${ie + z * 2}v${B + z * 2}h${-ie - z * 2}z
        M${O.x},${O.y}h${O.width}v${O.height}h${-O.width}z`,
					fillRule: "evenodd",
					pointerEvents: "none"
				})
			]
		})
	});
}
i7.displayName = "MiniMap", i(i7);
var a7 = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, o7 = {
	[q6.Line]: "right",
	[q6.Handle]: "bottom-right"
};
function s7({ nodeId: e, position: t, variant: n = q6.Handle, className: r, style: i = void 0, children: o, color: c, minWidth: l = 10, minHeight: u = 10, maxWidth: d = Number.MAX_VALUE, maxHeight: p = Number.MAX_VALUE, keepAspectRatio: m = !1, resizeDirection: h, autoScale: g = !0, shouldResize: _, onResizeStart: v, onResize: y, onResizeEnd: b }) {
	let x = B8(), S = typeof e == "string" ? e : x, C = Cb(), w = f(null), T = n === q6.Handle, E = Sb(a(a7(T && g), [T, g]), vb), D = f(null), O = t ?? o7[n];
	s(() => {
		if (w.current && S) return D.current ||= ib({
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
					let t = c.origin ?? a, n = e.width ?? c.measured.width ?? 0, l = e.height ?? c.measured.height ?? 0, u = d6([{
						id: c.id,
						parentId: c.parentId,
						rect: {
							width: n,
							height: l,
							...m3({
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
				maxWidth: d,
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
		d,
		p,
		m,
		v,
		y,
		b,
		_
	]);
	let k = O.split("-");
	return K("div", {
		className: zg([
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
i(s7);
// src/components/projectTools/workflowFlowHandle.js
function c7(e) {
	return m.createElement(J8, {
		isConnectable: !0,
		isConnectableStart: e.type === "source",
		isConnectableEnd: e.type === "target",
		...e
	});
}
var l7 = W({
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
}), u7 = i(({ data: e, selected: t }) => {
	let n = Me(), { formatMessage: r } = G(), i = e, a = am(i.color), o = t || i.selected ? n.palette.primary.main : n.palette.divider, s = zu(i.actionType) ? Hu(i.actionType, r) : null, c = {
		width: 20,
		height: 20,
		border: `3px solid ${n.palette.background.paper}`,
		background: n.palette.primary.main,
		boxShadow: n.shadows[2]
	};
	return /* @__PURE__ */ q(ct, { children: [
		/* @__PURE__ */ K(c7, {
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
					i.allowAddPackage ? /* @__PURE__ */ K(P, {
						label: r(l7.allowAddPackage),
						size: "medium",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					s ? /* @__PURE__ */ K(P, {
						label: s,
						size: "medium",
						color: "primary",
						variant: "outlined",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					i.hasResponsibleRoles ? /* @__PURE__ */ K(P, {
						label: r(l7.responsibleRoles),
						size: "medium",
						variant: "outlined",
						sx: {
							height: 28,
							fontSize: "0.8rem"
						}
					}) : null,
					i.hasContentRules ? /* @__PURE__ */ K(P, {
						label: r(l7.contentRules),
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
		/* @__PURE__ */ K(c7, {
			type: "source",
			position: $.Right,
			id: "source",
			style: c
		})
	] });
}), d7 = "crafterwf-react-flow-styles", f7 = "crafterwf-react-flow-critical";
function p7(e, t, n, r) {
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
function m7(e) {
	let t = "/studio/static-assets/plugins/de/xima/craftercms/plugin/crafterwf/apps/crafterwf/react-flow.css";
	return e ? `${t}?siteId=${encodeURIComponent(e)}` : t;
}
function h7(e) {
	let t = Me();
	s(() => {
		let n = t.palette.background.default, r = t.palette.background.paper, i = t.palette.background.paper, a = t.palette.primary.main, o = document.getElementById(f7);
		o || (o = document.createElement("style"), o.id = f7, document.head.appendChild(o)), o.textContent = p7(n, r, i, a);
		let s = d7, c = m7(e), l = document.getElementById(s);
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
var g7 = "transition::", _7 = {
	type: D4.ArrowClosed,
	width: 14,
	height: 14
};
function v7(e, t) {
	return `${g7}${y7(e, t)}`;
}
function y7(e, t) {
	return `${e}::${t}`;
}
function b7(e) {
	return e.startsWith("transition::") ? x7(e.slice(12)) : null;
}
function x7(e) {
	let t = e.indexOf("::");
	if (t <= 0) return null;
	let n = e.slice(0, t), r = e.slice(t + 2);
	return !n || !r ? null : {
		sourceKey: n,
		targetKey: r
	};
}
function S7(e, t, n, r) {
	return {
		x: (e + n) / 2,
		y: (t + r) / 2
	};
}
function C7(e, t, n, r) {
	let i = n - e, a = r - t, o = Math.hypot(i, a) || 1;
	return {
		x: -a / o,
		y: i / o
	};
}
function w7(e, t, n, r, i) {
	let { x: a, y: o } = C7(e, t, n, r), s = (Math.hypot(n - e, r - t) || 1) * (i ? .22 : .12), c = i ? -1 : 1;
	return {
		offsetX: a * s * c,
		offsetY: o * s * c
	};
}
function T7(e, t, n, r, i) {
	let { x: a, y: o } = C7(e, t, n, r), s = (Math.hypot(n - e, r - t) || 1) * (i - .25) * .55;
	return {
		offsetX: a * s,
		offsetY: o * s
	};
}
function E7(e, t, n, r, i, a) {
	let { x: o, y: s } = S7(e, t, n, r);
	return {
		offsetX: i - o,
		offsetY: a - s
	};
}
function D7(e, t, n) {
	return e?.[y7(t, n)];
}
function O7(e, t, n, r, i, a) {
	return e && typeof e.offsetX == "number" && typeof e.offsetY == "number" ? {
		offsetX: e.offsetX,
		offsetY: e.offsetY
	} : e && typeof e.curvature == "number" && Number.isFinite(e.curvature) ? T7(t, n, r, i, Math.max(.05, Math.min(.9, e.curvature))) : w7(t, n, r, i, a);
}
function k7(e, t, n, r, i) {
	let { x: a, y: o } = S7(e, t, n, r), s = a + i.offsetX, c = o + i.offsetY, l = 2 * s - a, u = 2 * c - o, d = `M ${e},${t} Q ${l},${u} ${n},${r}`, f = .5;
	return {
		path: d,
		handleX: s,
		handleY: c,
		labelX: .25 * e + f * l + f * f * n,
		labelY: .25 * t + f * u + f * f * r
	};
}
function A7(e, t) {
	if (!e) return {};
	let n = new Map(t.filter((e) => e.id).map((e) => [e.id, e.clientKey])), r = {};
	return Object.entries(e).forEach(([e, i]) => {
		let a = x7(e);
		if (!a || !i || typeof i != "object") return;
		let o = n.get(a.sourceKey) ?? a.sourceKey, s = n.get(a.targetKey) ?? a.targetKey;
		t.some((e) => e.clientKey === o) && t.some((e) => e.clientKey === s) && (r[y7(o, s)] = i);
	}), r;
}
function j7(e, t) {
	let n = new Map(t.filter((e) => e.id).map((e) => [e.clientKey, e.id])), r = {};
	return Object.entries(e).forEach(([e, t]) => {
		let i = x7(e);
		if (!i) return;
		let a = n.get(i.sourceKey) ?? i.sourceKey, o = n.get(i.targetKey) ?? i.targetKey;
		r[y7(a, o)] = t;
	}), r;
}
function M7(e, t) {
	let n = {};
	return Object.entries(e).forEach(([e, r]) => {
		let i = x7(e);
		i && i.sourceKey !== t && i.targetKey !== t && (n[e] = r);
	}), n;
}
// src/components/projectTools/WorkflowMoveEdge.tsx
var N7 = e.createContext(null);
function P7(e, t, n, r, i) {
	return e && typeof e.offsetX == "number" && typeof e.offsetY == "number" ? {
		offsetX: e.offsetX,
		offsetY: e.offsetY
	} : O7(e, t, n, r, i, !!e?.backward);
}
var F7 = i(({ id: e, sourceX: t, sourceY: n, targetX: r, targetY: i, markerEnd: c, style: l, selected: u, label: d, labelStyle: p, labelBgStyle: m, labelBgPadding: h, labelBgBorderRadius: g, data: _ }) => {
	let v = Me(), { screenToFlowPosition: y } = x8(), b = o(N7), x = _, S = f(P7(x, t, n, r, i)), C = f(null), w = P7(x, t, n, r, i);
	S.current = w, s(() => () => {
		C.current?.(), C.current = null;
	}, []);
	let { path: T, handleX: E, handleY: D, labelX: O, labelY: k } = k7(t, n, r, i, w), A = a((a) => {
		a.stopPropagation(), a.preventDefault(), C.current?.();
		let o = !1, s = (a, o) => {
			let s = E7(t, n, r, i, a, o);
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
	return /* @__PURE__ */ q(ct, { children: [/* @__PURE__ */ K(Ox, {
		id: e,
		path: T,
		markerEnd: c,
		style: l,
		label: d,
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
}), I7 = { workflowStep: u7 }, L7 = { workflowMove: F7 }, R7 = 24, z7 = {
	x: 32,
	y: 48
}, B7 = W({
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
function V7(e) {
	let t = {};
	return e.forEach((e, n) => {
		t[e.clientKey] = H7(n);
	}), t;
}
function H7(e) {
	return {
		x: z7.x + e * (340 + R7),
		y: z7.y
	};
}
function U7(e, t) {
	let n = e.map((e) => t[e.clientKey]).filter((e) => !!e);
	if (n.length === 0) return H7(e.length);
	let r = n.reduce((e, t) => t.x > e.x ? t : e);
	return {
		x: r.x + 340 + R7,
		y: r.y
	};
}
function W7(e, t) {
	if (!Bu(e.actionType)) return null;
	let n = e.actionSuccessStepClientKey || e.actionSuccessStepId;
	return !n || n === "__none__" ? null : t.find((e) => e.clientKey === n || e.id === n) ?? null;
}
function G7(e, t, n) {
	return {
		label: e.name?.trim() || n(Q.untitledStep),
		color: e.color || "",
		allowAddPackage: !!e.allowAddPackage,
		selected: t === e.clientKey,
		actionType: e.actionType,
		hasResponsibleRoles: td(e.responsibleRoles),
		hasContentRules: ad(e.contentRule)
	};
}
function K7(e, t, n, r) {
	return e.map((e, i) => {
		let a = t[e.clientKey] ?? H7(i);
		return {
			id: e.clientKey,
			type: "workflowStep",
			position: a,
			width: 340,
			height: 140,
			data: G7(e, n, r),
			draggable: !0,
			selectable: !0,
			connectable: !0
		};
	});
}
function q7(e, t) {
	return e.findIndex((e) => e.clientKey === t);
}
function J7(e, t, n) {
	let r = q7(e, t), i = q7(e, n);
	return r < 0 || i < 0 ? !1 : i < r;
}
function Y7(e, t, n, r, i, a, o, s) {
	let c = [], l = new Map(e.map((e) => [e.clientKey, e]));
	return e.forEach((u) => {
		(u.transitionStepClientKeys ?? []).forEach((r) => {
			if (!l.has(r) || r === u.clientKey) return;
			let d = J7(e, u.clientKey, r);
			if (d && !a) return;
			let f = d ? i : n, p = D7(t, u.clientKey, r);
			c.push({
				id: v7(u.clientKey, r),
				source: u.clientKey,
				target: r,
				sourceHandle: "source",
				targetHandle: "target",
				type: "workflowMove",
				selectable: !0,
				deletable: !0,
				focusable: !0,
				interactionWidth: 40,
				label: s(d ? B7.moveBackEdgeLabel : B7.moveEdgeLabel),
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
					..._7,
					color: f
				},
				zIndex: d ? 8 : 10
			});
		});
		let d = W7(u, e), f = Hu(u.actionType, s);
		d && f && !Vu(u.actionType) && c.push({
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
				..._7,
				color: r
			},
			zIndex: 1
		});
	}), c;
}
function X7(e) {
	let t = {};
	return e.forEach((e) => {
		t[e.id] = {
			x: e.position.x,
			y: e.position.y
		};
	}), t;
}
function Z7({ onResetRowLayout: e, onFlowViewportChange: t }) {
	let { zoomIn: n, zoomOut: r, setViewport: i, getViewport: a } = x8(), { formatMessage: o } = G(), s = (e) => {
		e.stopPropagation();
	};
	return /* @__PURE__ */ K(Nb, {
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
				/* @__PURE__ */ K(Ae, {
					title: o(B7.zoomIn),
					children: /* @__PURE__ */ K(O, {
						size: "small",
						variant: "outlined",
						"aria-label": o(B7.zoomIn),
						onClick: () => {
							n({ duration: 150 }).then(() => t?.(a()));
						},
						children: "+"
					})
				}),
				/* @__PURE__ */ K(Ae, {
					title: o(B7.zoomOut),
					children: /* @__PURE__ */ K(O, {
						size: "small",
						variant: "outlined",
						"aria-label": o(B7.zoomOut),
						onClick: () => {
							r({ duration: 150 }).then(() => t?.(a()));
						},
						children: "−"
					})
				}),
				/* @__PURE__ */ K(Ae, {
					title: o(B7.resetZoom),
					children: /* @__PURE__ */ K(O, {
						size: "small",
						variant: "outlined",
						"aria-label": o(B7.resetZoom),
						onClick: () => {
							i(Gd, { duration: 150 }).then(() => t?.(a()));
						},
						children: "100%"
					})
				}),
				/* @__PURE__ */ K(Ae, {
					title: o(B7.alignRowTooltip),
					children: /* @__PURE__ */ K(O, {
						size: "small",
						variant: "contained",
						"aria-label": o(B7.alignRowAriaLabel),
						onClick: e,
						children: o(B7.alignRow)
					})
				})
			]
		})
	});
}
function Q7({ showBackwardArrows: e, onShowBackwardArrowsChange: t }) {
	let { formatMessage: n } = G(), r = (e) => {
		e.stopPropagation();
	};
	return /* @__PURE__ */ K(Nb, {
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
			children: /* @__PURE__ */ K(Ae, {
				title: n(B7.backwardArrowsTooltip),
				children: /* @__PURE__ */ K(re, {
					control: /* @__PURE__ */ K(ve, {
						size: "small",
						checked: e,
						onChange: (e, n) => t(n),
						inputProps: { "aria-label": n(B7.showBackwardArrows) }
					}),
					label: /* @__PURE__ */ K(U, {
						variant: "body2",
						sx: { whiteSpace: "nowrap" },
						children: n(B7.backwardArrows)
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
function $7({ initialFlowViewport: e }) {
	let { setViewport: t } = x8(), n = JSON.stringify(e ?? null), r = f(null);
	return s(() => {
		r.current !== n && (r.current = n, t(e ?? Gd, { duration: 0 }));
	}, [
		n,
		e,
		t
	]), null;
}
function e9({ steps: t, flowLayout: n, flowEdgeLayout: r, initialFlowViewport: i, selectedClientKey: o, onSelectStep: c, onFlowLayoutChange: l, onFlowEdgeLayoutChange: d, onFlowViewportChange: p, onTransitionChange: m, onAddStep: h }) {
	h7(fu());
	let g = Me(), { formatMessage: _ } = G(), v = g.palette.text.secondary, y = g.palette.primary.main, b = g.palette.warning.dark, x = g.palette.background.paper, S = g.palette.mode === "dark" ? g.palette.grey[700] : g.palette.grey[300], C = f(!1), [w, T] = e.useState(!1), E = u(() => t.map((e) => e.clientKey).join("|"), [t]), k = u(() => JSON.stringify(n), [n]), A = u(() => t.map((e) => [
		e.clientKey,
		e.name,
		e.color,
		e.actionType ?? "",
		e.allowAddPackage,
		td(e.responsibleRoles),
		ad(e.contentRule)
	].join(":")).join("|"), [t]), [j, M] = e.useState(() => K7(t, n, o, _)), N = u(() => Y7(t, r, v, y, b, w, x, _), [
		t,
		r,
		v,
		y,
		b,
		w,
		x,
		_
	]), P = u(() => t.map((e) => `${e.clientKey}:${(e.transitionStepClientKeys ?? []).join(",")}:${e.actionType ?? ""}:${e.actionSuccessStepClientKey ?? e.actionSuccessStepId ?? ""}`).join("|") + `|backward=${w}`, [t, w]), F = u(() => JSON.stringify(r), [r]), [ee, I] = e.useState(N);
	s(() => {
		I((e) => {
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
		C.current || M(K7(t, n, o, _));
	}, [
		E,
		k,
		t,
		n,
		_
	]), s(() => {
		C.current || M((e) => e.map((e) => ({
			...e,
			selected: e.id === o,
			data: G7(t.find((t) => t.clientKey === e.id) ?? {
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
	let te = a((e) => {
		M((t) => r8(e, t));
	}, []), L = a(() => {
		C.current = !0;
	}, []), R = a(() => {
		C.current = !1, M((e) => (l(X7(e)), e));
	}, [l]), z = a(() => {
		l(V7(t));
	}, [l, t]), ne = a((e, t) => {
		p?.(t);
	}, [p]), re = a((e) => {
		let n = e.source, r = e.target;
		if (!n || !r || n === r) return;
		let i = t.find((e) => e.clientKey === n);
		if (!i) return;
		let a = i.transitionStepClientKeys ?? [];
		a.includes(r) || m(n, [...a, r]);
	}, [m, t]), ie = a((e) => {
		I((t) => i8(e, t)), e.forEach((e) => {
			if (e.type !== "remove") return;
			let n = b7(e.id);
			if (!n) return;
			let r = t.find((e) => e.clientKey === n.sourceKey);
			if (!r) return;
			let i = (r.transitionStepClientKeys ?? []).filter((e) => e !== n.targetKey);
			m(n.sourceKey, i);
		});
	}, [m, t]), B = a((e, t) => {
		I((n) => n.map((n) => n.id === e ? {
			...n,
			data: {
				...n.data,
				offsetX: t.offsetX,
				offsetY: t.offsetY
			}
		} : n));
	}, []), ae = a((e, t) => {
		let n = b7(e);
		n && d({
			...r,
			[y7(n.sourceKey, n.targetKey)]: {
				offsetX: t.offsetX,
				offsetY: t.offsetY
			}
		});
	}, [r, d]), oe = u(() => ({
		onControlOffsetDrag: B,
		onControlOffsetDragEnd: ae
	}), [B, ae]);
	return /* @__PURE__ */ K(N7.Provider, {
		value: oe,
		children: /* @__PURE__ */ q(D, {
			sx: {
				border: 1,
				borderColor: "divider",
				borderRadius: 1.5,
				bgcolor: "background.default",
				overflow: "hidden"
			},
			children: [/* @__PURE__ */ K(D, {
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
				children: /* @__PURE__ */ q(D5, {
					nodes: j,
					edges: ee,
					nodeTypes: I7,
					edgeTypes: L7,
					onNodesChange: te,
					onEdgesChange: ie,
					onNodeClick: (e, t) => c(t.id),
					onNodeDragStart: L,
					onNodeDragStop: R,
					onConnect: re,
					onMoveEnd: ne,
					nodesConnectable: !0,
					nodesDraggable: !0,
					elementsSelectable: !0,
					edgesFocusable: !0,
					selectNodesOnDrag: !1,
					panOnDrag: !0,
					panOnScroll: !0,
					panOnScrollMode: C4.Free,
					panOnScrollSpeed: .75,
					panActivationKeyCode: "Space",
					zoomOnScroll: !1,
					zoomOnPinch: !0,
					connectionMode: S4.Loose,
					connectionLineType: E4.Bezier,
					connectionRadius: 48,
					deleteKeyCode: ["Backspace", "Delete"],
					defaultViewport: i ?? Gd,
					minZoom: .5,
					maxZoom: 1.75,
					proOptions: { hideAttribution: !0 },
					children: [
						/* @__PURE__ */ K(P5, {
							gap: 24,
							size: 1.5,
							color: S,
							bgColor: g.palette.background.default
						}),
						/* @__PURE__ */ K($7, { initialFlowViewport: i }),
						/* @__PURE__ */ K(Z7, {
							onResetRowLayout: z,
							onFlowViewportChange: p
						}),
						/* @__PURE__ */ K(Q7, {
							showBackwardArrows: w,
							onShowBackwardArrowsChange: T
						})
					]
				})
			}), /* @__PURE__ */ q(D, {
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
					children: _(B7.canvasHint)
				}), /* @__PURE__ */ K(O, {
					size: "small",
					startIcon: /* @__PURE__ */ K(Bt, {}),
					onClick: h,
					children: _(B7.addStep)
				})]
			})]
		})
	});
}
var t9 = (e) => /* @__PURE__ */ K(C5, { children: /* @__PURE__ */ K(e9, { ...e }) }), n9 = !1, r9 = W({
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
function i9(e, t) {
	if (!e) return {};
	let n = new Map(t.filter((e) => e.id).map((e) => [e.id, e.clientKey])), r = {};
	return Object.entries(e).forEach(([e, i]) => {
		let a = n.get(e) ?? e;
		t.some((e) => e.clientKey === a) && (r[a] = i);
	}), r;
}
function a9(e, t) {
	let n = new Map(t.filter((e) => e.id).map((e) => [e.clientKey, e.id])), r = {};
	return Object.entries(e).forEach(([e, t]) => {
		let i = n.get(e) ?? e;
		r[i] = t;
	}), r;
}
function o9(e) {
	let t = (e || []).map((e, t) => ({
		...e,
		clientKey: e.id || `existing-${t}`,
		color: om(e.color),
		allowAddPackage: e.allowAddPackage === !0,
		actionType: Ru(e.actionType)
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
var s9 = ({ open: e, detail: t, onClose: n, onSaved: r }) => {
	let i = fu(), { formatMessage: a } = G(), [o, c] = p(""), [l, d] = p([]), [m, h] = p({}), [g, _] = p({}), [v, w] = p(Gd), [T, E] = p(null), [k, A] = p(null), [j, M] = p(!1), [N, P] = p(!1), [F, I] = p(), [L, R] = p(null), [z, ae] = p(null), se = wg(), [ce, le] = p([]), [ue, fe] = p([]), pe = f(null), me = u(() => k ? l.findIndex((e) => e.clientKey === k) : -1, [k, l]);
	s(() => {
		if (e && t) {
			c(t.workflow.name || "");
			let e = o9(t.steps || []);
			d(e);
			let n = i9(t.workflow.flowLayout, e);
			h({
				...V7(e),
				...n
			}), _(A7(t.workflow.flowEdgeLayout, e));
			let r = Kd(t.workflow.flowViewport) ?? Gd;
			w(r), E(r), A(e[0]?.clientKey ?? null), le(Ag(t.createListeners ?? t.workflow.createListeners)), fe(Ag(t.editListeners ?? t.workflow.editListeners)), I(void 0), R(null);
		}
	}, [e, t]), s(() => {
		e && i && tf(i).subscribe({
			next(e) {
				M(e.stagingEnabled);
			},
			error(e) {
				M(!1), I({
					code: e.code,
					message: Ju(e, a)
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
			pe.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		});
	}, ye = (e) => {
		h(e);
	}, be = (e) => {
		w(e);
	}, xe = (e) => {
		_(e);
	}, H = (e, t) => {
		d((n) => n.map((n) => n.clientKey === e ? {
			...n,
			transitionStepClientKeys: t
		} : n)), _((n) => {
			let r = new Set(t.map((t) => y7(e, t))), i = {};
			return Object.entries(n).forEach(([t, n]) => {
				let a = x7(t);
				a && (a.sourceKey !== e || r.has(t)) && (i[t] = n);
			}), i;
		});
	}, Se = () => {
		let e = `new-${Date.now()}-${Math.random()}`;
		h((t) => ({
			...t,
			[e]: U7(l, t)
		})), d([...l, {
			clientKey: e,
			name: a(r9.newStepName),
			color: tm[0].id,
			allowAddPackage: !1,
			actionType: Au
		}]), ve(e);
	}, Ce = (e) => {
		if (l.length <= 1) {
			R(a(r9.minimumOneStep));
			return;
		}
		R(null);
		let t = l[e].clientKey, n = l.filter((t, n) => n !== e).map((e) => ({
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
		}), _((e) => M7(e, t)), d(n), k === t && A(n[Math.min(e, n.length - 1)]?.clientKey ?? null);
	}, we = (e, t) => {
		d(l.map((n, r) => r === e ? {
			...n,
			...t
		} : n));
	}, Te = (e, t) => {
		let n = { actionType: t };
		if (t === "none") n.actionSuccessStepClientKey = void 0, n.actionSuccessStepId = void 0;
		else if (t === "remove_package") n.actionSuccessStepClientKey = void 0, n.actionSuccessStepId = void 0;
		else {
			let t = l[e];
			if (!t.actionSuccessStepClientKey && !t.actionSuccessStepId) {
				let t = l[e + 1];
				t && (n.actionSuccessStepClientKey = t.clientKey);
			}
		}
		we(e, n);
	}, Ee = () => {
		o.trim() ? l.some((e) => !e.name?.trim()) ? R(a(r9.stepNameRequired)) : l.some((e) => (e.name?.trim().length ?? 0) > 80) ? R(a(r9.stepNameTooLong, { maxLength: 80 })) : i ? [...ce, ...ue].find((e) => !e.packageNamePrefix?.trim() || !e.stepId) ? R(a(r9.invalidEventListener)) : (R(null), P(!0), I(void 0), ef(i, t.workflow.id, {
			workflow: {
				...t.workflow,
				name: o.trim(),
				flowLayout: a9(m, l),
				flowEdgeLayout: j7(g, l),
				flowViewport: v
			},
			createListeners: ce.map((e) => ({
				id: e.id,
				contentType: e.contentType?.trim() || "",
				pathRegex: e.pathRegex?.trim() || "",
				packageNamePrefix: e.packageNamePrefix.trim(),
				stepId: e.stepId
			})),
			editListeners: ue.map((e) => ({
				id: e.id,
				contentType: e.contentType?.trim() || "",
				pathRegex: e.pathRegex?.trim() || "",
				packageNamePrefix: e.packageNamePrefix.trim(),
				stepId: e.stepId
			})),
			steps: l.map((e, t) => ({
				id: e.id,
				clientKey: e.clientKey,
				name: e.name.trim(),
				color: om(e.color),
				allowAddPackage: !!e.allowAddPackage,
				actionType: !e.actionType || e.actionType === "none" ? Au : e.actionType,
				actionSuccessStepId: e.actionSuccessStepId,
				actionSuccessStepClientKey: e.actionSuccessStepClientKey,
				transitionStepClientKeys: e.transitionStepClientKeys ?? [],
				responsibleRoles: e.responsibleRoles ?? [],
				contentRule: e.contentRule,
				position: (t + 1) * 1e3
			}))
		}).subscribe({
			next: () => {
				P(!1), r();
			},
			error(e) {
				console.error(e), P(!1), I({
					code: e.code,
					message: Ju(e, a)
				});
			}
		})) : R(a(r9.noActiveSite)) : R(a(r9.workflowNameRequired));
	}, De = me >= 0 ? l[me] : null;
	return /* @__PURE__ */ q(ee, {
		fullScreen: !0,
		open: e,
		onClose: n,
		scroll: "paper",
		PaperProps: { sx: {
			display: "flex",
			flexDirection: "column"
		} },
		children: [
			/* @__PURE__ */ K(C, {
				sx: {
					position: "sticky",
					top: 0,
					zIndex: (e) => e.zIndex.appBar + 1
				},
				color: "default",
				elevation: 1,
				children: /* @__PURE__ */ q(ke, { children: [
					/* @__PURE__ */ K(B, {
						edge: "start",
						"aria-label": a(r9.closeEditor),
						onClick: n,
						disabled: N,
						children: /* @__PURE__ */ K(wt, {})
					}),
					/* @__PURE__ */ K(U, {
						sx: {
							flex: 1,
							ml: 1
						},
						variant: "h6",
						component: "div",
						noWrap: !0,
						children: a(r9.dialogTitle, { name: o.trim() || a(r9.untitledWorkflow) })
					}),
					/* @__PURE__ */ K(O, {
						onClick: n,
						disabled: N,
						sx: { mr: 1 },
						children: a(Q.cancel)
					}),
					/* @__PURE__ */ K(O, {
						variant: "contained",
						onClick: Ee,
						disabled: N,
						children: a(N ? r9.saving : r9.saveWorkflow)
					})
				] })
			}),
			/* @__PURE__ */ q(te, {
				sx: {
					flex: 1,
					p: 0,
					overflow: "auto"
				},
				children: [
					/* @__PURE__ */ K(D, {
						sx: {
							px: 3,
							py: 1.5,
							borderBottom: 1,
							borderColor: "divider"
						},
						children: /* @__PURE__ */ K(Oe, {
							label: a(r9.workflowName),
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
					/* @__PURE__ */ q(D, {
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
								children: a(r9.workflowFlow)
							}),
							/* @__PURE__ */ K(U, {
								variant: "body2",
								color: "text.secondary",
								sx: { mb: 1 },
								children: a(r9.workflowFlowHint)
							}),
							/* @__PURE__ */ K(t9, {
								steps: l,
								flowLayout: m,
								flowEdgeLayout: g,
								initialFlowViewport: T,
								selectedClientKey: k,
								onSelectStep: ve,
								onFlowLayoutChange: ye,
								onFlowEdgeLayoutChange: xe,
								onFlowViewportChange: be,
								onTransitionChange: H,
								onAddStep: Se
							})
						]
					}),
					/* @__PURE__ */ K(D, {
						sx: {
							px: 3,
							py: 2,
							pb: 4
						},
						children: /* @__PURE__ */ q(V, {
							spacing: 2,
							children: [
								L && /* @__PURE__ */ K(S, {
									severity: "warning",
									onClose: () => R(null),
									children: L
								}),
								F && /* @__PURE__ */ K(Re, { error: F }),
								De && me >= 0 ? /* @__PURE__ */ K(D, {
									ref: pe,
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
													children: a(r9.stepSettingsTitle, { stepName: De.name?.trim() || a(Q.untitledStep) })
												}), /* @__PURE__ */ q(V, {
													direction: "row",
													spacing: 1,
													children: [/* @__PURE__ */ K(O, {
														size: "small",
														variant: "outlined",
														startIcon: /* @__PURE__ */ K(Ht, {}),
														onClick: () => {
															ae(me), se.onOpen();
														},
														children: a(r9.rules)
													}), /* @__PURE__ */ K(O, {
														size: "small",
														color: "error",
														variant: "outlined",
														startIcon: /* @__PURE__ */ K(et, {}),
														onClick: () => Ce(me),
														children: a(r9.removeStep)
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
													/* @__PURE__ */ K(Oe, {
														label: a(r9.stepName),
														value: De.name,
														onChange: (e) => we(me, { name: e.target.value }),
														size: "small",
														inputProps: { maxLength: 80 },
														sx: { width: {
															xs: "100%",
															sm: 260
														} }
													}),
													/* @__PURE__ */ K(Dg, {
														label: a(r9.color),
														swatches: tm,
														value: om(De.color),
														onChange: (e) => we(me, { color: e }),
														size: 22
													}),
													n9
												]
											}),
											/* @__PURE__ */ q(ge, {
												value: De.actionType || "none",
												onChange: (e) => Te(me, e.target.value),
												children: [
													/* @__PURE__ */ K(re, {
														value: Au,
														control: /* @__PURE__ */ K(he, { size: "small" }),
														label: a(r9.noAction)
													}),
													/* @__PURE__ */ q(ne, {
														component: "fieldset",
														variant: "standard",
														sx: { mt: .5 },
														children: [/* @__PURE__ */ K(ie, {
															component: "legend",
															sx: {
																typography: "caption",
																color: "text.secondary"
															},
															children: a(r9.publishActionLegend)
														}), /* @__PURE__ */ K(D, {
															sx: {
																display: "flex",
																flexWrap: "wrap",
																gap: .5,
																pl: .5,
																pt: .25
															},
															children: Pu.map((e) => /* @__PURE__ */ K(re, {
																value: e.value,
																control: /* @__PURE__ */ K(he, { size: "small" }),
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
														children: [/* @__PURE__ */ K(ie, {
															component: "legend",
															sx: {
																typography: "caption",
																color: "text.secondary"
															},
															children: a(r9.otherActionsLegend)
														}), /* @__PURE__ */ K(D, {
															sx: {
																display: "flex",
																flexWrap: "wrap",
																gap: .5,
																pl: .5,
																pt: .25
															},
															children: Fu.map((e) => /* @__PURE__ */ K(re, {
																value: e.value,
																control: /* @__PURE__ */ K(he, { size: "small" }),
																label: a(e.label),
																sx: { mr: 1.5 }
															}, e.value))
														})]
													})
												]
											}),
											Vu(De.actionType) ? /* @__PURE__ */ K(U, {
												variant: "body2",
												color: "text.secondary",
												sx: { maxWidth: 420 },
												children: a(r9.removeActionHint)
											}) : /* @__PURE__ */ q(ne, {
												size: "small",
												sx: { maxWidth: 360 },
												disabled: !De.actionType || De.actionType === "none",
												children: [/* @__PURE__ */ K(oe, {
													id: `success-step-label-${De.clientKey}`,
													children: a(r9.successStep)
												}), /* @__PURE__ */ q(_e, {
													labelId: `success-step-label-${De.clientKey}`,
													label: a(r9.successStep),
													value: De.actionSuccessStepClientKey || De.actionSuccessStepId || "__none__",
													onChange: (e) => {
														let t = e.target.value;
														t === "__none__" ? we(me, {
															actionSuccessStepClientKey: void 0,
															actionSuccessStepId: void 0
														}) : we(me, {
															actionSuccessStepClientKey: t,
															actionSuccessStepId: void 0
														});
													},
													children: [/* @__PURE__ */ K(de, {
														value: Mu,
														children: a(r9.noSuccessStep)
													}), l.filter((e) => e.clientKey !== De.clientKey).map((e) => /* @__PURE__ */ K(de, {
														value: e.clientKey,
														children: e.name?.trim() || a(Q.untitledStep)
													}, e.clientKey))]
												})]
											})
										]
									})
								}) : /* @__PURE__ */ K(U, {
									variant: "body2",
									color: "text.secondary",
									children: a(r9.selectStepHint)
								}),
								/* @__PURE__ */ q(y, {
									disableGutters: !0,
									elevation: 0,
									sx: {
										border: 1,
										borderColor: "divider",
										borderRadius: 1
									},
									children: [/* @__PURE__ */ K(x, {
										expandIcon: /* @__PURE__ */ K(Et, {}),
										children: /* @__PURE__ */ K(U, {
											variant: "subtitle1",
											fontWeight: 600,
											children: a(r9.eventListeners)
										})
									}), /* @__PURE__ */ K(b, { children: /* @__PURE__ */ K(Fg, {
										steps: l,
										createListeners: ce,
										editListeners: ue,
										onCreateListenersChange: le,
										onEditListenersChange: fe
									}) })]
								})
							]
						})
					})
				]
			}),
			z != null && l[z] && /* @__PURE__ */ K(Lg, {
				open: se.open,
				stepName: l[z].name?.trim() || a(Q.step),
				responsibleRoles: l[z].responsibleRoles ?? [],
				contentRule: l[z].contentRule ?? Xu(),
				onClose: se.onClose,
				onClosed: () => ae(null),
				onSave: (e, t) => we(z, {
					responsibleRoles: e,
					contentRule: t
				})
			})
		]
	});
}, c9 = W({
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
}), l9 = ({ schemaReady: e }) => {
	let t = fu(), { formatMessage: n } = G(), [r, i] = p(!1), [o, c] = p([]), [l, u] = p(), [d, f] = p(!1), [m, h] = p(!1), [g, v] = p(null), [y, b] = p(null), [x, S] = p(null), C = a(() => {
		e && t && (i(!0), u(void 0), Yd(t).subscribe({
			next: (e) => {
				c(e.workflows), i(!1);
			},
			error(e) {
				console.error(e), u({
					code: e.code,
					message: Ju(e, n)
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
		v(e), f(!0);
	}, T = () => {
		h(!0), Qd(t, n(c9.newWorkflowName)).subscribe({
			next: (e) => {
				h(!1), w(e), C();
			},
			error(e) {
				console.error(e), h(!1), u({
					code: e.code,
					message: Ju(e, n)
				});
			}
		});
	}, E = (e) => {
		h(!0), Xd(t, e).subscribe({
			next: (e) => {
				h(!1), w(e);
			},
			error(e) {
				console.error(e), h(!1), u({
					code: e.code,
					message: Ju(e, n)
				});
			}
		});
	}, k = (e) => {
		e.packageCount > 0 ? S(n(c9.deleteBlocked, { packageCount: e.packageCount })) : b(e);
	};
	return e ? /* @__PURE__ */ q(D, {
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
					children: n(c9.heading)
				}), /* @__PURE__ */ q(V, {
					direction: "row",
					spacing: 1,
					children: [/* @__PURE__ */ K(Ae, {
						title: n(Q.refresh),
						children: /* @__PURE__ */ K(B, {
							onClick: C,
							"aria-label": n(c9.refreshWorkflows),
							children: /* @__PURE__ */ K(_, {})
						})
					}), /* @__PURE__ */ K(O, {
						variant: "contained",
						startIcon: /* @__PURE__ */ K(Bt, {}),
						onClick: T,
						disabled: m,
						children: n(c9.addWorkflow)
					})]
				})]
			}),
			l && /* @__PURE__ */ K(Re, { error: l }),
			r ? /* @__PURE__ */ q(V, {
				direction: "row",
				spacing: 1,
				alignItems: "center",
				children: [/* @__PURE__ */ K(F, { size: 20 }), /* @__PURE__ */ K(U, {
					variant: "body2",
					children: n(c9.loading)
				})]
			}) : /* @__PURE__ */ K(Se, {
				component: fe,
				variant: "outlined",
				sx: {
					flex: 1,
					minHeight: 0
				},
				children: /* @__PURE__ */ q(be, {
					size: "small",
					stickyHeader: !0,
					children: [/* @__PURE__ */ K(Ce, { children: /* @__PURE__ */ q(Te, { children: [
						/* @__PURE__ */ K(H, { children: n(c9.name) }),
						/* @__PURE__ */ K(H, {
							align: "right",
							children: n(c9.steps)
						}),
						/* @__PURE__ */ K(H, {
							align: "right",
							children: n(c9.packages)
						}),
						/* @__PURE__ */ K(H, {
							align: "right",
							children: n(c9.actions)
						})
					] }) }), /* @__PURE__ */ K(xe, { children: o.length === 0 ? /* @__PURE__ */ K(Te, { children: /* @__PURE__ */ K(H, {
						colSpan: 4,
						children: /* @__PURE__ */ K(U, {
							variant: "body2",
							color: "text.secondary",
							children: n(c9.empty)
						})
					}) }) : o.map((e) => /* @__PURE__ */ q(Te, {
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
								children: [/* @__PURE__ */ K(Ae, {
									title: n(c9.editWorkflow),
									children: /* @__PURE__ */ K(B, {
										size: "small",
										onClick: () => E(e.id),
										"aria-label": n(c9.edit),
										children: /* @__PURE__ */ K(Vt, { fontSize: "small" })
									})
								}), /* @__PURE__ */ K(Ae, {
									title: n(c9.deleteWorkflow),
									children: /* @__PURE__ */ K(B, {
										size: "small",
										onClick: () => k(e),
										"aria-label": n(Q.delete),
										children: /* @__PURE__ */ K(et, { fontSize: "small" })
									})
								})]
							})
						]
					}, e.id)) })]
				})
			}),
			/* @__PURE__ */ K(pt, {
				open: y !== null,
				title: n(c9.confirmDelete, { name: y?.name ?? "" }),
				body: n(c9.confirmDeleteBody),
				okButtonText: n(Q.delete),
				onOk: () => {
					let e = y;
					b(null), e && $d(t, e.id).subscribe({
						next: () => C(),
						error(e) {
							S(Ju(e, n)), C();
						}
					});
				},
				onCancel: () => b(null)
			}),
			/* @__PURE__ */ K(pt, {
				open: x !== null,
				title: n(c9.deleteFailedTitle),
				body: x,
				okButtonText: n(Q.close),
				onOk: () => S(null)
			}),
			g && /* @__PURE__ */ K(s9, {
				open: d,
				detail: g,
				onClose: () => {
					f(!1), v(null);
				},
				onSaved: () => {
					f(!1), v(null), C(), Pd(n(c9.saved));
				}
			})
		]
	}) : /* @__PURE__ */ K(D, {
		sx: { p: 2 },
		children: /* @__PURE__ */ K(U, {
			variant: "body2",
			color: "text.secondary",
			children: n(c9.schemaMissing)
		})
	});
}, u9 = W({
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
}), d9 = [
	{
		value: "",
		label: u9.allTargetTypes
	},
	{
		value: "package",
		label: u9.targetTypePackage
	},
	{
		value: "workflow",
		label: Q.workflow
	}
], f9 = [
	{
		value: "",
		label: u9.allOperations
	},
	{
		value: "package_created",
		label: u9.operationPackageCreated
	},
	{
		value: "package_step_changed",
		label: u9.operationPackageStepChanged
	},
	{
		value: "package_step_action",
		label: u9.operationPackageStepAction
	},
	{
		value: "package_modified",
		label: u9.operationPackageModified
	}
];
function p9(e, t) {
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
function m9(e, t, n) {
	let r = e.find((e) => e.value && e.value === t);
	return r ? n(r.label) : t.replace(/_/g, " ");
}
var h9 = ({ schemaReady: e }) => {
	let t = fu(), { formatMessage: n, formatDate: r } = G(), [i, o] = p(!1), [c, l] = p([]), [u, d] = p(0), [f, m] = p(0), [h, g] = p(25), [v, y] = p(), [b, x] = p({
		username: "",
		operation: "",
		targetType: "",
		targetId: "",
		q: ""
	}), S = a(() => {
		e && t && (o(!0), y(void 0), Mp(t, {
			...b,
			username: b.username || void 0,
			operation: b.operation || void 0,
			targetType: b.targetType || void 0,
			targetId: b.targetId || void 0,
			q: b.q || void 0,
			page: f + 1,
			pageSize: h
		}).subscribe({
			next: (e) => {
				l(e.entries), d(e.total), o(!1);
			},
			error(e) {
				console.error(e), y({
					code: e.code,
					message: Ju(e, n)
				}), o(!1);
			}
		}));
	}, [
		e,
		t,
		b,
		f,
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
	return /* @__PURE__ */ q(D, {
		sx: { p: 2 },
		children: [/* @__PURE__ */ q(V, {
			direction: "row",
			alignItems: "center",
			justifyContent: "space-between",
			sx: { mb: 2 },
			children: [/* @__PURE__ */ K(U, {
				variant: "subtitle1",
				children: n(u9.heading)
			}), /* @__PURE__ */ K(Ae, {
				title: n(Q.refresh),
				children: /* @__PURE__ */ K("span", { children: /* @__PURE__ */ K(B, {
					onClick: S,
					disabled: i || !e,
					size: "small",
					children: /* @__PURE__ */ K(_, {})
				}) })
			})]
		}), e ? /* @__PURE__ */ q(ct, { children: [
			/* @__PURE__ */ q(V, {
				direction: {
					xs: "column",
					md: "row"
				},
				spacing: 2,
				sx: { mb: 2 },
				children: [
					/* @__PURE__ */ K(Oe, {
						label: n(Q.user),
						size: "small",
						value: b.username || "",
						onChange: (e) => C("username", e.target.value),
						sx: { minWidth: 160 }
					}),
					/* @__PURE__ */ q(ne, {
						size: "small",
						sx: { minWidth: 180 },
						children: [/* @__PURE__ */ K(oe, { children: n(u9.operation) }), /* @__PURE__ */ K(_e, {
							label: n(u9.operation),
							value: b.operation || "",
							onChange: (e) => C("operation", e.target.value),
							children: f9.map((e) => /* @__PURE__ */ K(de, {
								value: e.value,
								children: n(e.label)
							}, e.value || "all"))
						})]
					}),
					/* @__PURE__ */ q(ne, {
						size: "small",
						sx: { minWidth: 160 },
						children: [/* @__PURE__ */ K(oe, { children: n(u9.targetType) }), /* @__PURE__ */ K(_e, {
							label: n(u9.targetType),
							value: b.targetType || "",
							onChange: (e) => C("targetType", e.target.value),
							children: d9.map((e) => /* @__PURE__ */ K(de, {
								value: e.value,
								children: n(e.label)
							}, e.value || "all"))
						})]
					}),
					/* @__PURE__ */ K(Oe, {
						label: n(u9.targetId),
						size: "small",
						value: b.targetId || "",
						onChange: (e) => C("targetId", e.target.value),
						sx: { minWidth: 220 }
					}),
					/* @__PURE__ */ K(Oe, {
						label: n(u9.searchNote),
						size: "small",
						value: b.q || "",
						onChange: (e) => C("q", e.target.value),
						sx: {
							flex: 1,
							minWidth: 200
						}
					}),
					/* @__PURE__ */ K(O, {
						variant: "outlined",
						onClick: S,
						disabled: i,
						children: n(u9.apply)
					})
				]
			}),
			v && /* @__PURE__ */ K(U, {
				color: "error",
				sx: { mb: 2 },
				children: v.message
			}),
			/* @__PURE__ */ q(fe, {
				variant: "outlined",
				children: [/* @__PURE__ */ K(Se, { children: /* @__PURE__ */ q(be, {
					size: "small",
					children: [/* @__PURE__ */ K(Ce, { children: /* @__PURE__ */ q(Te, { children: [
						/* @__PURE__ */ K(H, { children: n(u9.date) }),
						/* @__PURE__ */ K(H, { children: n(Q.user) }),
						/* @__PURE__ */ K(H, { children: n(u9.operation) }),
						/* @__PURE__ */ K(H, { children: n(u9.targetType) }),
						/* @__PURE__ */ K(H, { children: n(u9.targetId) }),
						/* @__PURE__ */ K(H, { children: n(u9.note) })
					] }) }), /* @__PURE__ */ K(xe, { children: i ? /* @__PURE__ */ K(Te, { children: /* @__PURE__ */ K(H, {
						colSpan: 6,
						align: "center",
						sx: { py: 4 },
						children: /* @__PURE__ */ K(F, { size: 24 })
					}) }) : c.length === 0 ? /* @__PURE__ */ K(Te, { children: /* @__PURE__ */ K(H, {
						colSpan: 6,
						align: "center",
						sx: { py: 4 },
						children: /* @__PURE__ */ K(U, {
							color: "text.secondary",
							children: n(u9.empty)
						})
					}) }) : c.map((e) => /* @__PURE__ */ q(Te, {
						hover: !0,
						children: [
							/* @__PURE__ */ K(H, {
								sx: { whiteSpace: "nowrap" },
								children: p9(r, e.createdOn)
							}),
							/* @__PURE__ */ K(H, { children: e.user ? /* @__PURE__ */ K(_p, {
								user: e.user,
								label: gp(e.user),
								size: 22,
								typographyVariant: "body2"
							}) : n(Q.unknownUser) }),
							/* @__PURE__ */ K(H, { children: m9(f9, e.operation, n) }),
							/* @__PURE__ */ K(H, { children: m9(d9, e.targetType, n) }),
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
				}) }), /* @__PURE__ */ K(we, {
					component: "div",
					count: u,
					page: f,
					onPageChange: (e, t) => m(t),
					rowsPerPage: h,
					onRowsPerPageChange: (e) => {
						g(parseInt(e.target.value, 10)), m(0);
					},
					rowsPerPageOptions: [
						10,
						25,
						50,
						100
					],
					labelRowsPerPage: n(Q.rowsPerPage),
					labelDisplayedRows: ({ from: e, to: t, count: r }) => n(Q.displayedRows, {
						from: e,
						to: t,
						count: r
					})
				})]
			})
		] }) : /* @__PURE__ */ K(U, {
			color: "text.secondary",
			children: n(u9.schemaMissing)
		})]
	});
}, g9 = W({ projectToolsTitle: {
	id: "de.xima.craftercms.plugin.crafterwf.projectTools.title",
	defaultMessage: "Crafter Workflow"
} }), _9 = W({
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
function v9(e) {
	return typeof e.onMinimize == "function" || e.mountMode === "page";
}
function y9() {
	let e = fu(), { formatMessage: t } = G(), [n, r] = p("workflows"), [i, o] = p(!1), [c, l] = p();
	s(() => {
		if (!e) return;
		l(void 0);
		let n = qd(e).subscribe({
			next: (e) => {
				o(e.upToDate), e.upToDate || r("admin");
			},
			error(e) {
				console.error(e), l({
					code: e.code,
					message: Ju(e, t)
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
	return /* @__PURE__ */ q(D, {
		sx: {
			display: "flex",
			flexDirection: "column",
			minHeight: 0,
			flex: 1,
			height: "100%"
		},
		children: [/* @__PURE__ */ q(D, {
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
				children: t(g9.projectToolsTitle)
			}), /* @__PURE__ */ q(De, {
				value: n,
				onChange: u,
				variant: "scrollable",
				scrollButtons: "auto",
				children: [
					/* @__PURE__ */ K(ye, {
						label: t(_9.workflowsTab),
						value: "workflows",
						disabled: !i
					}),
					/* @__PURE__ */ K(ye, {
						label: t(_9.auditLogTab),
						value: "audit",
						disabled: !i
					}),
					/* @__PURE__ */ K(ye, {
						label: t(_9.adminTab),
						value: "admin"
					})
				]
			})]
		}), /* @__PURE__ */ q(D, {
			sx: {
				flex: 1,
				minHeight: 0,
				overflow: "auto"
			},
			children: [
				c && /* @__PURE__ */ K(D, {
					sx: {
						px: 2,
						pt: 2
					},
					children: /* @__PURE__ */ K(Re, { error: c })
				}),
				n === "admin" && /* @__PURE__ */ K(bg, { onSchemaReady: d }),
				n === "workflows" && /* @__PURE__ */ K(l9, { schemaReady: i }),
				n === "audit" && /* @__PURE__ */ K(h9, { schemaReady: i })
			]
		})]
	});
}
function b9(e) {
	return v9(e) ? /* @__PURE__ */ K(y9, {}) : /* @__PURE__ */ K(D, {
		sx: { p: 2 },
		children: /* @__PURE__ */ K(y9, {})
	});
}
// src/i18n/translations/de.json
var x9 = {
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
	"de.xima.craftercms.plugin.crafterwf.boardCard.createdBy": "Erstellt von {name}",
	"de.xima.craftercms.plugin.crafterwf.cardActions.actions": "Aktionen",
	"de.xima.craftercms.plugin.crafterwf.cardActions.confirmRemovePackage": "Paket „{name}“ entfernen?",
	"de.xima.craftercms.plugin.crafterwf.cardActions.confirmRemovePackageBody": "Das Paket wird mit seinen Kommentaren endgültig gelöscht und lässt sich nicht wiederherstellen.",
	"de.xima.craftercms.plugin.crafterwf.cardActions.existingContent": "Vorhandener Inhalt",
	"de.xima.craftercms.plugin.crafterwf.cardActions.newComponent": "Neue Komponente",
	"de.xima.craftercms.plugin.crafterwf.cardActions.newPage": "Neue Seite",
	"de.xima.craftercms.plugin.crafterwf.cardActions.packageActions": "Paketaktionen",
	"de.xima.craftercms.plugin.crafterwf.cardActions.removePackage": "Paket entfernen",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.addDescription": "Beschreibung hinzufügen…",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.commentsTab": "Kommentare ({count})",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.creator": "Ersteller",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.documentsAndAssets": "Dokumente & Dateien",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.dueDate": "Fälligkeitsdatum",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.dueOn": "Fällig am {dueOn}",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.historyTab": "Verlauf",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.noFileAttachments": "Keine Dateianhänge.",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.noLinkedContentItems": "Keine verknüpften Inhaltselemente.",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.otherContentType": "Sonstige",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.packageDescription": "Paketbeschreibung",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.packageMetadata": "Details",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.packageTitle": "Paketname",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.relatedContent": "Zugehörige Inhalte",
	"de.xima.craftercms.plugin.crafterwf.cardDetails.removeAttachment": "Anhang entfernen",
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
	"de.xima.craftercms.plugin.crafterwf.common.unknownUser": "Unbekannt",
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
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.date": "Datum",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.noEntries": "Keine Audit-Einträge für dieses Paket.",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.note": "Notiz",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.operation": "Vorgang",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.packageAuditTrail": "Audit-Log des Pakets",
	"de.xima.craftercms.plugin.crafterwf.packageAuditTrailSection.rowsPerPage": "Zeilen:",
	"de.xima.craftercms.plugin.crafterwf.packageDetailsDialog.discardChanges": "Ohne Speichern schließen?",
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
}, S9 = {
	locales: {
		en: { [g9.projectToolsTitle.id]: g9.projectToolsTitle.defaultMessage },
		de: x9
	},
	scripts: void 0,
	stylesheets: ["react-flow.css"],
	id: "de.xima.craftercms.plugin.crafterwf",
	widgets: {
		"de.xima.craftercms.plugin.crafterwf.openBoardButton": Um,
		"de.xima.craftercms.plugin.crafterwf.board": Bm,
		"de.xima.craftercms.plugin.crafterwf.contentCommentsToolbarButton": oh,
		"de.xima.craftercms.plugin.crafterwf.contentCommentsPanel": $m,
		"de.xima.craftercms.plugin.crafterwf.notificationsToolbarButton": Dh,
		"de.xima.craftercms.plugin.crafterwf.notificationsPanel": wh,
		"de.xima.craftercms.plugin.crafterwf.activeWorkflowsToolbarButton": kh,
		"de.xima.craftercms.plugin.crafterwf.recycleBinToolbarButton": ag,
		"de.xima.craftercms.plugin.crafterwf.recycleBinDialog": Zh,
		"de.xima.craftercms.plugin.crafterwf.workflowBypassGuard": mg,
		[Vp]: b9
	}
};
gg();
export { kh as ActiveWorkflowsToolbarButton, Bm as Board, $m as ContentCommentsPanel, oh as ContentCommentsToolbarButton, wh as NotificationsPanel, Dh as NotificationsToolbarButton, Um as OpenBoardDialogPanelButton, b9 as ProjectToolsConfiguration, Zh as RecycleBinDialog, ag as RecycleBinToolbarButton, pg as WorkflowBypassGuard, S9 as default, Vp as projectToolsConfigurationWidgetId };
