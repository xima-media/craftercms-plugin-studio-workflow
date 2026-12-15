const { createRoot: e } = craftercms.libs.ReactDOMClient, { CrafterCMSNextBridge: t } = craftercms.components, n = craftercms.libs.React, { useEffect: r, useState: i } = craftercms.libs.React, { useDispatch: a, useSelector: o } = craftercms.libs.ReactRedux, { Box: s, Container: c, Stack: l, Typography: u } = craftercms.libs.MaterialUI, { createAction: d } = craftercms.libs.ReduxToolkit, { isImage: f } = craftercms.utils.content, { fetchSandboxItem: p } = craftercms.services.content, { jsx: m, jsxs: h } = craftercms.libs.reactJsxRuntime;
// node_modules/@remix-run/router/dist/router.js
function g() {
	return g = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, g.apply(null, arguments);
}
var _;
(function(e) {
	e.Pop = "POP", e.Push = "PUSH", e.Replace = "REPLACE";
})(_ ||= {});
var v = "popstate";
function y(e) {
	e === void 0 && (e = {});
	function t(e, t) {
		let { pathname: n = "/", search: r = "", hash: i = "" } = E(e.location.hash.substr(1));
		return !n.startsWith("/") && !n.startsWith(".") && (n = "/" + n), w("", {
			pathname: n,
			search: r,
			hash: i
		}, t.state && t.state.usr || null, t.state && t.state.key || "default");
	}
	function n(e, t) {
		let n = e.document.querySelector("base"), r = "";
		if (n && n.getAttribute("href")) {
			let t = e.location.href, n = t.indexOf("#");
			r = n === -1 ? t : t.slice(0, n);
		}
		return r + "#" + (typeof t == "string" ? t : T(t));
	}
	function r(e, t) {
		x(e.pathname.charAt(0) === "/", "relative pathnames are not supported in hash history.push(" + JSON.stringify(t) + ")");
	}
	return ee(t, n, r, e);
}
function b(e, t) {
	if (e === !1 || e == null) throw Error(t);
}
function x(e, t) {
	if (!e) {
		typeof console < "u" && console.warn(t);
		try {
			throw Error(t);
		} catch {}
	}
}
function S() {
	return Math.random().toString(36).substr(2, 8);
}
function C(e, t) {
	return {
		usr: e.state,
		key: e.key,
		idx: t
	};
}
function w(e, t, n, r) {
	return n === void 0 && (n = null), g({
		pathname: typeof e == "string" ? e : e.pathname,
		search: "",
		hash: ""
	}, typeof t == "string" ? E(t) : t, {
		state: n,
		key: t && t.key || r || S()
	});
}
function T(e) {
	let { pathname: t = "/", search: n = "", hash: r = "" } = e;
	return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n), r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r), t;
}
function E(e) {
	let t = {};
	if (e) {
		let n = e.indexOf("#");
		n >= 0 && (t.hash = e.substr(n), e = e.substr(0, n));
		let r = e.indexOf("?");
		r >= 0 && (t.search = e.substr(r), e = e.substr(0, r)), e && (t.pathname = e);
	}
	return t;
}
function ee(e, t, n, r) {
	r === void 0 && (r = {});
	let { window: i = document.defaultView, v5Compat: a = !1 } = r, o = i.history, s = _.Pop, c = null, l = u();
	l ?? (l = 0, o.replaceState(g({}, o.state, { idx: l }), ""));
	function u() {
		return (o.state || { idx: null }).idx;
	}
	function d() {
		s = _.Pop;
		let e = u(), t = e == null ? null : e - l;
		l = e, c && c({
			action: s,
			location: h.location,
			delta: t
		});
	}
	function f(e, t) {
		s = _.Push;
		let r = w(h.location, e, t);
		n && n(r, e), l = u() + 1;
		let d = C(r, l), f = h.createHref(r);
		try {
			o.pushState(d, "", f);
		} catch (e) {
			if (e instanceof DOMException && e.name === "DataCloneError") throw e;
			i.location.assign(f);
		}
		a && c && c({
			action: s,
			location: h.location,
			delta: 1
		});
	}
	function p(e, t) {
		s = _.Replace;
		let r = w(h.location, e, t);
		n && n(r, e), l = u();
		let i = C(r, l), d = h.createHref(r);
		o.replaceState(i, "", d), a && c && c({
			action: s,
			location: h.location,
			delta: 0
		});
	}
	function m(e) {
		let t = i.location.origin === "null" ? i.location.href : i.location.origin, n = typeof e == "string" ? e : T(e);
		return n = n.replace(/ $/, "%20"), b(t, "No window.location.(origin|href) available to create URL for href: " + n), new URL(n, t);
	}
	let h = {
		get action() {
			return s;
		},
		get location() {
			return e(i, o);
		},
		listen(e) {
			if (c) throw Error("A history only accepts one active listener");
			return i.addEventListener(v, d), c = e, () => {
				i.removeEventListener(v, d), c = null;
			};
		},
		createHref(e) {
			return t(i, e);
		},
		createURL: m,
		encodeLocation(e) {
			let t = m(e);
			return {
				pathname: t.pathname,
				search: t.search,
				hash: t.hash
			};
		},
		push: f,
		replace: p,
		go(e) {
			return o.go(e);
		}
	};
	return h;
}
var te;
(function(e) {
	e.data = "data", e.deferred = "deferred", e.redirect = "redirect", e.error = "error";
})(te ||= {});
function ne(e, t, n) {
	return n === void 0 && (n = "/"), re(e, t, n, !1);
}
function re(e, t, n, r) {
	let i = j((typeof t == "string" ? E(t) : t).pathname || "/", n);
	if (i == null) return null;
	let a = D(e);
	ie(a);
	let o = null, s = he(i);
	for (let e = 0; o == null && e < a.length; ++e) o = pe(a[e], s, r);
	return o;
}
function D(e, t, n, r) {
	t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
	let i = (e, i, a) => {
		let o = {
			relativePath: a === void 0 ? e.path || "" : a,
			caseSensitive: e.caseSensitive === !0,
			childrenIndex: i,
			route: e
		};
		o.relativePath.startsWith("/") && (b(o.relativePath.startsWith(r), "Absolute route path \"" + o.relativePath + "\" nested under path \"" + r + "\" is not valid. An absolute child route path must start with the combined path of all its parent routes."), o.relativePath = o.relativePath.slice(r.length));
		let s = M([r, o.relativePath]), c = n.concat(o);
		e.children && e.children.length > 0 && (b(e.index !== !0, "Index routes must not have child routes. Please remove all child routes from route path \"" + s + "\"."), D(e.children, t, c, s)), (e.path != null || e.index) && t.push({
			path: s,
			score: de(s, e.index),
			routesMeta: c
		});
	};
	return e.forEach((e, t) => {
		var n;
		if (e.path === "" || !((n = e.path) != null && n.includes("?"))) i(e, t);
		else for (let n of O(e.path)) i(e, t, n);
	}), t;
}
function O(e) {
	let t = e.split("/");
	if (t.length === 0) return [];
	let [n, ...r] = t, i = n.endsWith("?"), a = n.replace(/\?$/, "");
	if (r.length === 0) return i ? [a, ""] : [a];
	let o = O(r.join("/")), s = [];
	return s.push(...o.map((e) => e === "" ? a : [a, e].join("/"))), i && s.push(...o), s.map((t) => e.startsWith("/") && t === "" ? "/" : t);
}
function ie(e) {
	e.sort((e, t) => e.score === t.score ? fe(e.routesMeta.map((e) => e.childrenIndex), t.routesMeta.map((e) => e.childrenIndex)) : t.score - e.score);
}
var ae = /^:[\w-]+$/, oe = 3, se = 2, ce = 1, le = 10, ue = -2, k = (e) => e === "*";
function de(e, t) {
	let n = e.split("/"), r = n.length;
	return n.some(k) && (r += ue), t && (r += se), n.filter((e) => !k(e)).reduce((e, t) => e + (ae.test(t) ? oe : t === "" ? ce : le), r);
}
function fe(e, t) {
	return e.length === t.length && e.slice(0, -1).every((e, n) => e === t[n]) ? e[e.length - 1] - t[t.length - 1] : 0;
}
function pe(e, t, n) {
	n === void 0 && (n = !1);
	let { routesMeta: r } = e, i = {}, a = "/", o = [];
	for (let e = 0; e < r.length; ++e) {
		let s = r[e], c = e === r.length - 1, l = a === "/" ? t : t.slice(a.length) || "/", u = A({
			path: s.relativePath,
			caseSensitive: s.caseSensitive,
			end: c
		}, l), d = s.route;
		if (!u && c && n && !r[r.length - 1].route.index && (u = A({
			path: s.relativePath,
			caseSensitive: s.caseSensitive,
			end: !1
		}, l)), !u) return null;
		Object.assign(i, u.params), o.push({
			params: i,
			pathname: M([a, u.pathname]),
			pathnameBase: N(M([a, u.pathnameBase])),
			route: d
		}), u.pathnameBase !== "/" && (a = M([a, u.pathnameBase]));
	}
	return o;
}
function A(e, t) {
	typeof e == "string" && (e = {
		path: e,
		caseSensitive: !1,
		end: !0
	});
	let [n, r] = me(e.path, e.caseSensitive, e.end), i = t.match(n);
	if (!i) return null;
	let a = i[0], o = a.replace(/(.)\/+$/, "$1"), s = i.slice(1);
	return {
		params: r.reduce((e, t, n) => {
			let { paramName: r, isOptional: i } = t;
			if (r === "*") {
				let e = s[n] || "";
				o = a.slice(0, a.length - e.length).replace(/(.)\/+$/, "$1");
			}
			let c = s[n];
			return e[r] = i && !c ? void 0 : (c || "").replace(/%2F/g, "/"), e;
		}, {}),
		pathname: a,
		pathnameBase: o,
		pattern: e
	};
}
function me(e, t, n) {
	t === void 0 && (t = !1), n === void 0 && (n = !0), x(e === "*" || !e.endsWith("*") || e.endsWith("/*"), "Route path \"" + e + "\" will be treated as if it were \"" + e.replace(/\*$/, "/*") + "\" because the `*` character must always follow a `/` in the pattern. To get rid of this warning, please change the route path to \"" + e.replace(/\*$/, "/*") + "\".");
	let r = [], i = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (e, t, n) => (r.push({
		paramName: t,
		isOptional: n != null
	}), n ? "/?([^\\/]+)?" : "/([^\\/]+)"));
	return e.endsWith("*") ? (r.push({ paramName: "*" }), i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? i += "\\/*$" : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"), [new RegExp(i, t ? void 0 : "i"), r];
}
function he(e) {
	try {
		return e.split("/").map((e) => decodeURIComponent(e).replace(/\//g, "%2F")).join("/");
	} catch (t) {
		return x(!1, "The URL path \"" + e + "\" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent encoding (" + t + ")."), e;
	}
}
function j(e, t) {
	if (t === "/") return e;
	if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
	let n = t.endsWith("/") ? t.length - 1 : t.length, r = e.charAt(n);
	return r && r !== "/" ? null : e.slice(n) || "/";
}
var ge = (e) => e.replace(/\/\/+/g, "/"), M = (e) => ge(e.join("/")), N = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/");
function P(e) {
	return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e;
}
var F = [
	"post",
	"put",
	"patch",
	"delete"
];
new Set(F);
var I = ["get", ...F];
new Set(I);
// node_modules/react-router-dom/node_modules/react-router/dist/index.js
function L() {
	return L = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, L.apply(null, arguments);
}
var _e = /*#__PURE__*/ n.createContext(null), ve = /*#__PURE__*/ n.createContext(null), R = /*#__PURE__*/ n.createContext(null), z = /*#__PURE__*/ n.createContext(null), B = /*#__PURE__*/ n.createContext({
	outlet: null,
	matches: [],
	isDataRoute: !1
}), V = /*#__PURE__*/ n.createContext(null);
function H() {
	return n.useContext(z) != null;
}
function U() {
	return !H() && b(!1), n.useContext(z).location;
}
function ye(e, t) {
	return be(e, t);
}
function be(e, t, r, i) {
	!H() && b(!1);
	let { navigator: a } = n.useContext(R), { matches: o } = n.useContext(B), s = o[o.length - 1], c = s ? s.params : {};
	s && s.pathname;
	let l = s ? s.pathnameBase : "/";
	s && s.route;
	let u = U(), d;
	if (t) {
		var f;
		let e = typeof t == "string" ? E(t) : t;
		!(l === "/" || (f = e.pathname) != null && f.startsWith(l)) && b(!1), d = e;
	} else d = u;
	let p = d.pathname || "/", m = p;
	if (l !== "/") {
		let e = l.replace(/^\//, "").split("/");
		m = "/" + p.replace(/^\//, "").split("/").slice(e.length).join("/");
	}
	let h = ne(e, { pathname: m }), g = Te(h && h.map((e) => Object.assign({}, e, {
		params: Object.assign({}, c, e.params),
		pathname: M([l, a.encodeLocation ? a.encodeLocation(e.pathname).pathname : e.pathname]),
		pathnameBase: e.pathnameBase === "/" ? l : M([l, a.encodeLocation ? a.encodeLocation(e.pathnameBase).pathname : e.pathnameBase])
	})), o, r, i);
	return t && g ? /*#__PURE__*/ n.createElement(z.Provider, { value: {
		location: L({
			pathname: "/",
			search: "",
			hash: "",
			state: null,
			key: "default"
		}, d),
		navigationType: _.Pop
	} }, g) : g;
}
function xe() {
	let e = ke(), t = P(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e), r = e instanceof Error ? e.stack : null;
	return /*#__PURE__*/ n.createElement(n.Fragment, null, /*#__PURE__*/ n.createElement("h2", null, "Unexpected Application Error!"), /*#__PURE__*/ n.createElement("h3", { style: { fontStyle: "italic" } }, t), r ? /*#__PURE__*/ n.createElement("pre", { style: {
		padding: "0.5rem",
		backgroundColor: "rgba(200,200,200, 0.5)"
	} }, r) : null, null);
}
var Se = /*#__PURE__*/ n.createElement(xe, null), Ce = class extends n.Component {
	constructor(e) {
		super(e), this.state = {
			location: e.location,
			revalidation: e.revalidation,
			error: e.error
		};
	}
	static getDerivedStateFromError(e) {
		return { error: e };
	}
	static getDerivedStateFromProps(e, t) {
		return t.location !== e.location || t.revalidation !== "idle" && e.revalidation === "idle" ? {
			error: e.error,
			location: e.location,
			revalidation: e.revalidation
		} : {
			error: e.error === void 0 ? t.error : e.error,
			location: t.location,
			revalidation: e.revalidation || t.revalidation
		};
	}
	componentDidCatch(e, t) {
		console.error("React Router caught the following error during render", e, t);
	}
	render() {
		return this.state.error === void 0 ? this.props.children : /*#__PURE__*/ n.createElement(B.Provider, { value: this.props.routeContext }, /*#__PURE__*/ n.createElement(V.Provider, {
			value: this.state.error,
			children: this.props.component
		}));
	}
};
function we(e) {
	let { routeContext: t, match: r, children: i } = e, a = n.useContext(_e);
	return a && a.static && a.staticContext && (r.route.errorElement || r.route.ErrorBoundary) && (a.staticContext._deepestRenderedBoundaryId = r.route.id), /*#__PURE__*/ n.createElement(B.Provider, { value: t }, i);
}
function Te(e, t, r, i) {
	if (t === void 0 && (t = []), r === void 0 && (r = null), i === void 0 && (i = null), e == null) {
		var a;
		if (!r) return null;
		if (r.errors) e = r.matches;
		else if ((a = i) != null && a.v7_partialHydration && t.length === 0 && !r.initialized && r.matches.length > 0) e = r.matches;
		else return null;
	}
	let o = e, s = r?.errors;
	if (s != null) {
		let e = o.findIndex((e) => e.route.id && s?.[e.route.id] !== void 0);
		!(e >= 0) && b(!1), o = o.slice(0, Math.min(o.length, e + 1));
	}
	let c = !1, l = -1;
	if (r && i && i.v7_partialHydration) for (let e = 0; e < o.length; e++) {
		let t = o[e];
		if ((t.route.HydrateFallback || t.route.hydrateFallbackElement) && (l = e), t.route.id) {
			let { loaderData: e, errors: n } = r, i = t.route.loader && e[t.route.id] === void 0 && (!n || n[t.route.id] === void 0);
			if (t.route.lazy || i) {
				c = !0, o = l >= 0 ? o.slice(0, l + 1) : [o[0]];
				break;
			}
		}
	}
	return o.reduceRight((e, i, a) => {
		let u, d = !1, f = null, p = null;
		r && (u = s && i.route.id ? s[i.route.id] : void 0, f = i.route.errorElement || Se, c && (l < 0 && a === 0 ? (Ae("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"), d = !0, p = null) : l === a && (d = !0, p = i.route.hydrateFallbackElement || null)));
		let m = t.concat(o.slice(0, a + 1)), h = () => {
			let t;
			return t = u ? f : d ? p : i.route.Component ? /*#__PURE__*/ n.createElement(i.route.Component, null) : i.route.element ? i.route.element : e, /*#__PURE__*/ n.createElement(we, {
				match: i,
				routeContext: {
					outlet: e,
					matches: m,
					isDataRoute: r != null
				},
				children: t
			});
		};
		return r && (i.route.ErrorBoundary || i.route.errorElement || a === 0) ? /*#__PURE__*/ n.createElement(Ce, {
			location: r.location,
			revalidation: r.revalidation,
			component: f,
			error: u,
			children: h(),
			routeContext: {
				outlet: null,
				matches: m,
				isDataRoute: !0
			}
		}) : h();
	}, null);
}
var W = /*#__PURE__*/ function(e) {
	return e.UseBlocker = "useBlocker", e.UseLoaderData = "useLoaderData", e.UseActionData = "useActionData", e.UseRouteError = "useRouteError", e.UseNavigation = "useNavigation", e.UseRouteLoaderData = "useRouteLoaderData", e.UseMatches = "useMatches", e.UseRevalidator = "useRevalidator", e.UseNavigateStable = "useNavigate", e.UseRouteId = "useRouteId", e;
}(W || {});
function Ee(e) {
	let t = n.useContext(ve);
	return !t && b(!1), t;
}
function De(e) {
	let t = n.useContext(B);
	return !t && b(!1), t;
}
function Oe(e) {
	let t = De(e), n = t.matches[t.matches.length - 1];
	return !n.route.id && b(!1), n.route.id;
}
function ke() {
	let e = n.useContext(V), t = Ee(W.UseRouteError), r = Oe(W.UseRouteError);
	return e === void 0 ? t.errors?.[r] : e;
}
var G = {};
function Ae(e, t, n) {
	!t && !G[e] && (G[e] = !0);
}
var K = (e, t, n) => ("" + t + e + n, void 0);
function je(e, t) {
	e?.v7_startTransition === void 0 && K("v7_startTransition", "React Router will begin wrapping state updates in `React.startTransition` in v7", "https://reactrouter.com/v6/upgrading/future#v7_starttransition"), e?.v7_relativeSplatPath !== void 0 || t && t.v7_relativeSplatPath !== void 0 || K("v7_relativeSplatPath", "Relative route resolution within Splat routes is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_relativesplatpath"), t && (t.v7_fetcherPersist === void 0 && K("v7_fetcherPersist", "The persistence behavior of fetchers is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_fetcherpersist"), t.v7_normalizeFormMethod === void 0 && K("v7_normalizeFormMethod", "Casing of `formMethod` fields is being normalized to uppercase in v7", "https://reactrouter.com/v6/upgrading/future#v7_normalizeformmethod"), t.v7_partialHydration === void 0 && K("v7_partialHydration", "`RouterProvider` hydration behavior is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_partialhydration"), t.v7_skipActionErrorRevalidation === void 0 && K("v7_skipActionErrorRevalidation", "The revalidation behavior after 4xx/5xx `action` responses is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_skipactionerrorrevalidation"));
}
function q(e) {
	b(!1);
}
function Me(e) {
	let { basename: t = "/", children: r = null, location: i, navigationType: a = _.Pop, navigator: o, static: s = !1, future: c } = e;
	H() && b(!1);
	let l = t.replace(/^\/*/, "/"), u = n.useMemo(() => ({
		basename: l,
		navigator: o,
		static: s,
		future: L({ v7_relativeSplatPath: !1 }, c)
	}), [
		l,
		c,
		o,
		s
	]);
	typeof i == "string" && (i = E(i));
	let { pathname: d = "/", search: f = "", hash: p = "", state: m = null, key: h = "default" } = i, g = n.useMemo(() => {
		let e = j(d, l);
		return e == null ? null : {
			location: {
				pathname: e,
				search: f,
				hash: p,
				state: m,
				key: h
			},
			navigationType: a
		};
	}, [
		l,
		d,
		f,
		p,
		m,
		h,
		a
	]);
	return g == null ? null : /*#__PURE__*/ n.createElement(R.Provider, { value: u }, /*#__PURE__*/ n.createElement(z.Provider, {
		children: r,
		value: g
	}));
}
function Ne(e) {
	let { children: t, location: n } = e;
	return ye(J(t), n);
}
var Pe = /*#__PURE__*/ function(e) {
	return e[e.pending = 0] = "pending", e[e.success = 1] = "success", e[e.error = 2] = "error", e;
}(Pe || {});
new Promise(() => {}), n.Component;
function J(e, t) {
	t === void 0 && (t = []);
	let r = [];
	return n.Children.forEach(e, (e, i) => {
		if (!/*#__PURE__*/ n.isValidElement(e)) return;
		let a = [...t, i];
		if (e.type === n.Fragment) {
			r.push.apply(r, J(e.props.children, a));
			return;
		}
		e.type !== q && b(!1), e.props.index && e.props.children && b(!1);
		let o = {
			id: e.props.id || a.join("-"),
			caseSensitive: e.props.caseSensitive,
			element: e.props.element,
			Component: e.props.Component,
			index: e.props.index,
			path: e.props.path,
			loader: e.props.loader,
			action: e.props.action,
			errorElement: e.props.errorElement,
			ErrorBoundary: e.props.ErrorBoundary,
			hasErrorBoundary: e.props.ErrorBoundary != null || e.props.errorElement != null,
			shouldRevalidate: e.props.shouldRevalidate,
			handle: e.props.handle,
			lazy: e.props.lazy
		};
		e.props.children && (o.children = J(e.props.children, a)), r.push(o);
	}), r;
}
// node_modules/react-router-dom/dist/index.js
var Fe = "6";
try {
	window.__reactRouterVersion = Fe;
} catch {}
var Y = n.startTransition;
function Ie(e) {
	let { basename: t, children: r, future: i, window: a } = e, o = n.useRef();
	o.current ??= y({
		window: a,
		v5Compat: !0
	});
	let s = o.current, [c, l] = n.useState({
		action: s.action,
		location: s.location
	}), { v7_startTransition: u } = i || {}, d = n.useCallback((e) => {
		u && Y ? Y(() => l(e)) : l(e);
	}, [l, u]);
	return n.useLayoutEffect(() => s.listen(d), [s, d]), n.useEffect(() => je(i), [i]), /*#__PURE__*/ n.createElement(Me, {
		basename: t,
		children: r,
		location: c.location,
		navigationType: c.action,
		navigator: s,
		future: i
	});
}
typeof window < "u" && window.document !== void 0 && window.document.createElement;
var Le;
(function(e) {
	e.UseScrollRestoration = "useScrollRestoration", e.UseSubmit = "useSubmit", e.UseSubmitFetcher = "useSubmitFetcher", e.UseFetcher = "useFetcher", e.useViewTransitionState = "useViewTransitionState";
})(Le ||= {});
var X;
(function(e) {
	e.UseFetcher = "useFetcher", e.UseFetchers = "useFetchers", e.UseScrollRestoration = "useScrollRestoration";
})(X ||= {});
// node_modules/@craftercms/studio-ui/state/actions/dialogs.js
var Re = /*#__PURE__*/ d("SHOW_EDIT_DIALOG"), Z = /*#__PURE__*/ d("SHOW_PREVIEW_DIALOG"), ze = (e, t) => o(e, t);
// crafterwf-preview-link/components/App.tsx
function Be(e, { siteId: t, contentId: n, authoringBase: r, setStatusMessage: i, dispatch: a }) {
	if (e.systemType === "page") {
		let e = n.replace("/site/website/", "").replace("index.xml", "").replace(".xml", ".html");
		window.location.href = "/studio/preview#/?page=" + e + "&site=" + t;
	} else e.systemType === "component" || e.systemType === "levelDescriptor" ? a(Re({
		site: t,
		path: n,
		authoringBase: r,
		readonly: !0
	})) : e.systemType === "asset" ? f(e) ? a(Z({
		site: t,
		type: "image",
		url: n,
		authoringBase: r
	})) : n.endsWith(".mp4") ? a(Z({
		site: t,
		type: "video",
		url: n,
		authoringBase: r
	})) : a(Z({
		site: t,
		type: "editor",
		url: n,
		authoringBase: r
	})) : i("Oops, we don't know how to preview this type of content item.");
}
function Q(e) {
	return /* @__PURE__ */ m(c, {
		maxWidth: "sm",
		sx: {
			py: 6,
			px: 2
		},
		children: /* @__PURE__ */ h(l, {
			spacing: 2,
			alignItems: "center",
			textAlign: "center",
			children: [
				/* @__PURE__ */ m(s, {
					component: "img",
					src: "/studio/static-assets/images/content_creation.svg",
					alt: "",
					sx: {
						width: "min(240px, 80%)",
						opacity: .95
					}
				}),
				/* @__PURE__ */ m(u, {
					variant: "h5",
					component: "h1",
					fontWeight: 600,
					children: "Crafter Workflow"
				}),
				/* @__PURE__ */ m(u, {
					variant: "body1",
					color: "text.secondary",
					children: e.message
				})
			]
		})
	});
}
function Ve() {
	let { search: e } = U(), t = new URLSearchParams(e), n = t.get("contentId"), o = t.get("siteId"), s = a(), c = ze((e) => e.env.authoringBase), [l, u] = i("We are processing your request :)");
	return r(() => {
		if (!o || !n) {
			u("siteId and contentId are required parameters for preview.");
			return;
		}
		let e = {
			siteId: o,
			contentId: n,
			authoringBase: c,
			setStatusMessage: u,
			dispatch: s
		};
		p(o, n, { castAsDetailedItem: !0 }).subscribe({
			next(t) {
				Be(t, e);
			},
			error() {
				u("Oops! We can't find the content you are looking for.");
			}
		});
	}, [
		o,
		n,
		c,
		s
	]), /* @__PURE__ */ m(Q, { message: l });
}
function He() {
	return /* @__PURE__ */ m(Q, { message: "We don't recognize that URL. Open the board from the Tools panel or use a valid preview link." });
}
function Ue() {
	return /* @__PURE__ */ m(Ie, { children: /* @__PURE__ */ h(Ne, { children: [/* @__PURE__ */ m(q, {
		path: "/preview/:arg1?",
		element: /* @__PURE__ */ m(Ve, {})
	}), /* @__PURE__ */ m(q, {
		path: "/",
		element: /* @__PURE__ */ m(He, {})
	})] }) });
}
// crafterwf-preview-link/index.tsx
var $ = document.createElement("div"), We = e($);
document.body.appendChild($), We.render(/* @__PURE__ */ m(t, { children: /* @__PURE__ */ m(Ue, {}) }));
