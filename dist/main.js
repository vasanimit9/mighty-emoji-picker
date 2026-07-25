import { c as e, i as t, l as n, o as r, r as i, s as a, t as o, u as s } from "./jsxRuntime.module-DgXGWBQV.js";
//#region src/EmojiPickerWrapper.tsx
var c = (r) => {
	let { mightyEmojiPickerElement: a } = r, [c, l] = e({}), [u, d] = e(Date.now());
	return n(() => {
		for (let e of a.attributes) l((t) => ({ ...i[e.nodeName](t, "", e.nodeValue || "") }));
	}, [a]), n(() => {
		let e = function() {
			let { detail: e } = arguments[0];
			l((t) => i[e[0]]?.(t, e[1], e[2]) || t);
		};
		return a.addEventListener("attributechange", e), () => {
			a.removeEventListener("attributechange", e);
		};
	}, []), n(() => {
		let e = () => {
			l({
				reactions: a.reactions || void 0,
				categories: a.categories || void 0,
				customEmojis: a.customEmojis || void 0,
				style: a.constainerStyle || void 0,
				getEmojiUrl: a.getEmojiUrl || void 0
			}), d(Date.now());
		};
		return a.addEventListener("configchange", e), () => {
			a.removeEventListener("configchange", e);
		};
	}, []), /* @__PURE__ */ o(t, {
		onEmojiClick: s(function() {
			let e = new CustomEvent("emojiclick", { detail: arguments });
			a.dispatchEvent(e);
		}, [a]),
		onReactionClick: s(function() {
			let e = new CustomEvent("reactionclick", { detail: arguments });
			a.dispatchEvent(e);
		}, [a]),
		onSkinToneChange: s(function() {
			let e = new CustomEvent("skintonechange", { detail: arguments });
			a.dispatchEvent(e);
		}, [a]),
		...c
	}, u);
}, l = class extends HTMLElement {
	reactAppRoot;
	renderRoot;
	#e;
	#t;
	#n;
	#r;
	#i;
	constructor() {
		super(), this.renderRoot = this.attachShadow({ mode: "open" }), this.reactAppRoot = r.createRoot(this.renderRoot);
	}
	static get observedAttributes() {
		return Object.keys(i);
	}
	dispatchConfigChangeEvent() {
		let e = new CustomEvent("configchange");
		this.dispatchEvent(e);
	}
	set onEmojiClick(e) {
		this.addEventListener("emojiclick", e);
	}
	set onReactionClick(e) {
		this.addEventListener("reactionclick", e);
	}
	set onSkinToneChange(e) {
		this.addEventListener("skintonechange", e);
	}
	set containerStyle(e) {
		this.#e = e, this.dispatchConfigChangeEvent();
	}
	get constainerStyle() {
		return this.#e;
	}
	set getEmojiUrl(e) {
		this.#t = e, this.dispatchConfigChangeEvent();
	}
	get getEmojiUrl() {
		return this.#t || null;
	}
	set categories(e) {
		this.#n = e, this.dispatchConfigChangeEvent();
	}
	get categories() {
		return this.#n || null;
	}
	set customEmojis(e) {
		this.#r = e, this.dispatchConfigChangeEvent();
	}
	get customEmojis() {
		return this.#r || null;
	}
	set reactions(e) {
		this.#i = e;
	}
	get reactions() {
		return this.#i || null;
	}
	attributeChangedCallback() {
		let e = new CustomEvent("attributechange", { detail: arguments });
		this.dispatchEvent(e);
	}
	mountReactApp = () => {
		this.reactAppRoot.render(/* @__PURE__ */ o(a.StrictMode, { children: /* @__PURE__ */ o(c, { mightyEmojiPickerElement: this }) }));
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
customElements.get("mighty-emoji-picker") || customElements.define("mighty-emoji-picker", l);
//#endregion
export { l as MightyEmojiPicker };
