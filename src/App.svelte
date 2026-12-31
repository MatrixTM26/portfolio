<script>
    import { onMount } from "svelte";
    import { fade } from "svelte/transition";
    import Site from "./Config/Site.json";
    import Dock from "./Components/Dock.svelte";
    import Hero from "./Components/Hero.svelte";
    import Skills from "./Components/Skills.svelte";
    import Projects from "./Components/Projects.svelte";
    import Gallery from "./Components/Gallery.svelte";
    import Contact from "./Components/Contact.svelte";

    let Theme = $state(document.documentElement.dataset.theme);
    let Loading = $state(true);
    let Progress = $state(0);

    function Measure() {
        Progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    }

    const Wait = (Duration) => new Promise((Resolve) => setTimeout(Resolve, Duration));

    onMount(async () => {
        await Promise.race([
            Promise.all([document.fonts.ready, Wait(Site.Loader.Minimum)]),
            Wait(Site.Loader.Maximum)
        ]);
        Loading = false;
    });

    function Apply() {
        Theme = Theme === "Dark" ? "Light" : "Dark";
        document.documentElement.dataset.theme = Theme;
        try {
            localStorage.setItem(Site.StorageKey, Theme);
        } catch (Failure) {
            console.warn(`[WARN] ${Failure.message}`);
        }
    }

    function Toggle() {
        if (document.startViewTransition) document.startViewTransition(Apply);
        else Apply();
    }
</script>

{#if Loading}
<div class="Loader" out:fade><img src={Site.Loader.Image} alt="Loading" width="100" height="100" /></div>
{/if}
<svelte:window onscroll={Measure} />
<div class="Progress" style:scale="{Progress} 1"></div>
<Dock {Theme} {Toggle} />
<main>
    <Hero />
    <Skills />
    <Projects />
    <Gallery />
    <Contact />
</main>
<footer class="Footer">
    <p>© {new Date().getFullYear()} {Site.Owner.Handle}. All rights reserved.</p>
    <nav>
        {#each Site.Socials as Social}
        <a href={Social.Link} target="_blank" rel="noopener noreferrer">
            <i class={Social.Icon}></i>
            {Social.Label}
        </a>
        {/each}
    </nav>
</footer>
