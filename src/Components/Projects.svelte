<script>
    import { onMount } from "svelte";
    import Site from "../Config/Site.json";
    import { Reveal, Tilt } from "../Library/Motion.js";

    const { Profile, Endpoint, Timeout, InitialCount } = Site.GitHub;
    let Repositories = $state([]);
    let Status = $state("Loading");
    let Expanded = $state(false);
    let Displayed = $derived(Expanded ? Repositories : Repositories.slice(0, InitialCount));

    function PickIcon({ name, language }) {
        const Lowered = name.toLowerCase();
        const Rule = Site.IconRules.find((Entry) =>
            Entry.Keywords.some((Keyword) => Lowered.includes(Keyword))
        );
        return Rule?.Icon ?? Site.LanguageIcons[language] ?? "fa-solid fa-code";
    }

    onMount(async () => {
        try {
            const Reply = await fetch(Endpoint, { signal: AbortSignal.timeout(Timeout) });
            if (!Reply.ok) throw new Error(`GitHub API ${Reply.status}`);
            const Payload = await Reply.json();
            Repositories = Payload.filter(
                (Repository) => !Repository.fork && Repository.name !== Site.Owner.Handle
            );
            Status = "Ready";
        } catch (Failure) {
            console.warn(`[WARN] ${Failure.message}`);
            Status = "Failed";
        }
    });
</script>

<section id="Projects" class="Section Projects">
    <div class="Container">
        <header class="Split" {@attach Reveal("Slide")}>
            <h2>{Site.Headings.Projects.Title} <small>{Repositories.length || ""}</small></h2>
            <a class="Button" href={Profile} target="_blank" rel="noopener noreferrer">
                <i class="fa-brands fa-github"></i> View Profile
            </a>
        </header>
        {#if Status === "Loading"}
        <p class="Lead">Fetching repositories...</p>
        {:else if Status === "Failed"}
        <p class="Lead">
            Repositories could not be loaded. Try again shortly or open the GitHub profile.
        </p>
        {/if}
        <div class="Grid">
            {#each Displayed as Repository, Position (Repository.id)}
            <article class="Sheet Folder" {@attach Reveal("Toss", (Position % 3) * 110)} {@attach Tilt}>
                <div class="Split">
                    <i class="{PickIcon(Repository)} Glyph"></i>
                    <div class="Actions Compact">
                        <a href={Repository.html_url} target="_blank" rel="noopener noreferrer" aria-label="Repository">
                            <i class="fa-brands fa-github"></i>
                        </a>
                        {#if Repository.homepage}
                        <a href={Repository.homepage} target="_blank" rel="noopener noreferrer" aria-label="Live site">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </a>
                        {/if}
                    </div>
                </div>
                <h3>{Repository.name}</h3>
                <p class="Muted">{Repository.description || "No description provided."}</p>
                <p class="Meta">
                    {#if Repository.language}
                    <span>
                        <b style:background={Site.LanguageColors[Repository.language] ?? "#8b949e"
                            }></b>{Repository.language}
                    </span>
                    {/if}
                    <span><i class="fa-solid fa-star"></i> {Repository.stargazers_count}</span>
                    <span><i class="fa-solid fa-code-fork"></i> {Repository.forks_count}</span>
                </p>
                <div class="Tags">
                    {#each (Repository.topics ?? []).slice(0, 4) as Topic}<span>{Topic}</span>{/each}
                </div>
            </article>
            {/each}
        </div>
        {#if Repositories.length > InitialCount}
        <button class="Button More" onclick={()=> (Expanded = !Expanded)}>
            {Expanded ? "Show Less" : `Show All ${Repositories.length} Repos`}
        </button>
        {/if}
    </div>
</section>
