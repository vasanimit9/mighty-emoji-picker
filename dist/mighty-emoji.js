import { a as e, c as t, l as n, n as r, o as i, s as a, t as o } from "./jsxRuntime.module-DgXGWBQV.js";
//#region src/EmojiWrapper.tsx
var s = (i) => {
	let { mightyEmojiElement: a } = i, [s, c] = t({ unified: a.getAttribute("unified") || "1f423" }), [l, u] = t(Date.now());
	return n(() => {
		for (let e of a.attributes) c((t) => ({ ...r[e.nodeName](t, "", e.nodeValue || "") }));
	}, [a]), n(() => {
		let e = function() {
			let { detail: e } = arguments[0];
			c((t) => r[e[0]]?.(t, e[1], e[2]) || t);
		};
		return a.addEventListener("attributechange", e), () => {
			a.removeEventListener("attributechange", e);
		};
	}, []), n(() => {
		let e = () => {
			c({ getEmojiUrl: a.getEmojiUrl || void 0 }), u(Date.now());
		};
		return a.addEventListener("configchange", e), () => {
			a.removeEventListener("configchange", e);
		};
	}, []), /* @__PURE__ */ o(e, {
		unified: "1f423",
		...s
	}, l);
}, c = class extends HTMLElement {
	reactAppRoot;
	#e;
	constructor() {
		super(), this.reactAppRoot = i.createRoot(this);
	}
	static get observedAttributes() {
		return Object.keys(r);
	}
	attributeChangedCallback() {
		let e = new CustomEvent("attributechange", { detail: arguments });
		this.dispatchEvent(e);
	}
	dispatchConfigChangeEvent() {
		let e = new CustomEvent("configchange");
		this.dispatchEvent(e);
	}
	set getEmojiUrl(e) {
		this.#e = e, this.dispatchConfigChangeEvent();
	}
	get getEmojiUrl() {
		return this.#e || null;
	}
	mountReactApp = () => {
		this.reactAppRoot.render(/* @__PURE__ */ o(a.StrictMode, { children: /* @__PURE__ */ o(s, { mightyEmojiElement: this }) }));
	};
	unmountReactApp = () => {
		this.reactAppRoot.unmount();
	};
	connectedCallback() {
		this.mountReactApp();
	}
	disconnectedCallback() {
		this.unmountReactApp();
	}
};
customElements.get("mighty-emoji") || customElements.define("mighty-emoji", c);
//#endregion
export { c as MightyEmoji };
