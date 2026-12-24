import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "http://localhost/" });
for (const key of ["window", "self", "document", "navigator", "HTMLElement", "HTMLInputElement", "File", "FormData", "Event", "MouseEvent"]) {
  Object.defineProperty(globalThis, key, { value: dom.window[key as keyof typeof dom.window], configurable: true, writable: true });
}
Object.defineProperty(globalThis, "IS_REACT_ACT_ENVIRONMENT", { value: true, configurable: true, writable: true });
