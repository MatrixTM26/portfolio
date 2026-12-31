<script>
    import Site from "../Config/Site.json";

    let { Theme, Toggle } = $props();
    let Active = $state(Site.Sections[0].Name);
    let Open = $state(false);

    function Track() {
        const Passed = Site.Sections.filter(
            (Section) =>
                document.getElementById(Section.Name)?.getBoundingClientRect().top <= innerHeight * 0.4
        );
        const AtBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
        Active = (AtBottom ? Site.Sections.at(-1) : (Passed.at(-1) ?? Site.Sections[0])).Name;
    }
</script>

<svelte:window onscroll={Track} onkeydown={(Press)=> Press.key === "Escape" && (Open = false)} />

    {#snippet Items()}
    {#each Site.Sections as Section}
    <a class={["Item", { Active: Active===Section.Name }]} href="#{Section.Name}" onclick={()=> (Open = false)}
        >
        <i class={Section.Icon}></i><span>{Section.Name}</span>
    </a>
    {/each}
    <span class="Divider"></span>
    <button class="Item" onclick={Toggle} aria-label="Toggle theme">
        <i class="fa-solid {Theme === 'Dark' ? 'fa-moon' : 'fa-sun'}"></i><span class="ThemeName">
            {Theme}
        </span>
    </button>
    {/snippet}

    <nav class="Dock Desktop" aria-label="Main navigation">{@render Items()}</nav>
    <button class={["MenuButton", { Open }]} onclick={()=> (Open = !Open)}
        aria-label="Menu"
        aria-expanded={Open}
        >
        <span></span><span></span><span></span>
    </button>
    {#if Open}
    <button class="Overlay" onclick={()=> (Open = false)} aria-label="Close menu"></button>
    {/if}
    <nav class={["Dock Mobile", { Open }]} inert={!Open} aria-label="Mobile navigation">{@render Items()}</nav>

    <style>
        .Dock,
        .MenuButton {
            position: fixed;
            z-index: 30;
            background: color-mix(in srgb, var(--Sheet) 72%, transparent);
            backdrop-filter: blur(24px) saturate(1.5);
            border: 1px solid var(--Line);
            box-shadow: 0 8px 30px var(--Shadow);
        }

        .Dock {
            left: 50%;
            display: flex;
            align-items: center;
            gap: 2px;
            padding: 7px 10px;
            white-space: nowrap;
        }

        .Desktop {
            top: 20px;
            translate: -50% 0;
            border-radius: 100px;
        }

        .Item {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            padding: 7px 13px;
            border: 0;
            border-radius: 100px;
            background: none;
            color: var(--Muted);
            font: 500 0.8rem var(--BodyFont);
            text-decoration: none;
            cursor: pointer;
            transition: 0.25s;
        }

        .Item:hover,
        .Item.Active {
            background: var(--Fold);
            color: var(--Ink);
        }

        .Item.Active i {
            color: var(--Accent);
        }

        .Divider {
            width: 1px;
            height: 22px;
            background: var(--Line);
            margin: 0 4px;
        }

        .Desktop .ThemeName {
            display: none;
        }

        .Mobile,
        .MenuButton,
        .Overlay {
            display: none;
        }

        @media (max-width: 768px) {
            .Desktop {
                display: none;
            }

            .MenuButton {
                display: grid;
                place-content: center;
                gap: 4px;
                top: calc(14px + env(safe-area-inset-top));
                right: 16px;
                width: 44px;
                height: 44px;
                border-radius: 10px;
            }

            .MenuButton span {
                width: 20px;
                height: 2px;
                background: var(--Ink);
                transition: 0.3s;
            }

            .MenuButton.Open span:nth-child(1) {
                transform: translateY(6px) rotate(45deg);
            }

            .MenuButton.Open span:nth-child(2) {
                opacity: 0;
            }

            .MenuButton.Open span:nth-child(3) {
                transform: translateY(-6px) rotate(-45deg);
            }

            .Overlay {
                display: block;
                position: fixed;
                inset: 0;
                z-index: 20;
                border: 0;
                background: rgb(0 0 0 / 0.6);
            }

            .Mobile {
                display: flex;
                bottom: calc(18px + env(safe-area-inset-bottom));
                width: min(95vw, 430px);
                padding: 8px;
                border-radius: 28px;
                translate: -50% 160%;
                opacity: 0;
                transition: 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
            }

            .Mobile.Open {
                translate: -50% 0;
                opacity: 1;
            }

            .Mobile .Item {
                flex: 1;
                flex-direction: column;
                gap: 4px;
                padding: 8px 0;
                border-radius: 18px;
                font-size: 0.6rem;
            }

            .Mobile .Item i {
                font-size: 1rem;
            }
        }
    </style>
