import { mount } from "svelte";
import App from "./App.svelte";
import Site from "./Config/Site.json";
import "./Styles/Theme.css";
import "./Styles/Sections.css";

let Theme = Site.DefaultTheme;
try {
    Theme = localStorage.getItem(Site.StorageKey) || Theme;
} catch (Failure) {
    console.warn(`[WARN] ${Failure.message}`);
}
document.documentElement.dataset.theme = Theme;
mount(App, { target: document.getElementById("Root") });
