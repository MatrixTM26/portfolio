<script>
    import { onMount } from "svelte";
    import { fly } from "svelte/transition";
    import Site from "../Config/Site.json";
    import { Parallax, Reveal } from "../Library/Motion.js";

    const { Owner, Socials } = Site;
    const Words = Owner.Name.split(" ");
    let RoleIndex = $state(0);

    onMount(() => {
        const Timer = setInterval(
            () => (RoleIndex = (RoleIndex + 1) % Owner.Roles.length),
            Owner.RoleInterval
        );
        return () => clearInterval(Timer);
    });
</script>

<section id="Home" class="Section Hero">
    <div class="Facet FacetLarge" {@attach Parallax(0.22)} aria-hidden="true"></div>
    <div class="Facet FacetSmall" {@attach Parallax(-0.18)} aria-hidden="true"></div>
    <div class="Scraps" {@attach Parallax(-0.35)} aria-hidden="true">
        {#each { length: 7 } as Unused, Position}<i style:--Order={Position}></i>{/each}
    </div>
    <div class="Watermark" {@attach Parallax(0.45)} aria-hidden="true">{Owner.Handle}</div>
    <div class="Container HeroGrid">
        <div {@attach Reveal("Unfold")}>
            <h1 aria-label={Owner.Name}>
                {#each Words as Word, WordPosition}
                <span class="Word" aria-hidden="true">
                    {#each Word as Letter, Position}<span style:--Order={WordPosition * 5 + Position}>
                        {Letter}
                    </span>{/each}
                </span>{" "}
                {/each}
            </h1>
            {#key RoleIndex}
            <p class="Role" in:fly={{ y: 24 }}>{Owner.Roles[RoleIndex]}</p>
            {/key}
            <p class="Lead">{Owner.Description}</p>
            <div class="Actions">
                <a class="Button Primary" href="#Projects">
                    <i class="fa-solid fa-code-branch"></i> Projects
                </a>
                <a class="Button" href="#Contact">Contact</a>
            </div>
            <div class="Actions">
                {#each Socials as Social}
                <a class="Button Icon" href={Social.Link} target="_blank" rel="noopener noreferrer"
                    aria-label={Social.Label}>
                    <i class={Social.Icon}></i>
                </a>
                {/each}
            </div>
        </div>
        <div class="Avatar" {@attach Parallax(-0.12)}>
            <img src={Owner.Avatar} alt={Owner.Name} width="340" height="340" fetchpriority="high" />
        </div>
    </div>
</section>
