<script>
    import Site from "../Config/Site.json";
    import { Reveal } from "../Library/Motion.js";

    const { ImageCount, Folder, Video } = Site.Gallery;
    const Slides = [
        ...Array.from({ length: ImageCount }, (Unused, Position) => ({
            Source: `${Folder}${Position + 1}.jpg`,
            IsVideo: false
        })),
        { Source: Video, IsVideo: true }
    ];

    let Current = $state(0);
    let Direction = $state(1);
    let Expanded = $state(false);
    let Stage = $state();
    let Viewer = $state();
    let Player = $state();
    let Strip = $state();
    let StartPoint = 0;

    $effect(() => {
        const Chosen = Strip.children[Current];
        Strip.scrollTo({
            left: Chosen.offsetLeft - (Strip.clientWidth - Chosen.clientWidth) / 2,
            behavior: "smooth"
        });
    });

    function Autoplay(Node) {
        Node.play().catch((Failure) => console.warn(`[WARN] ${Failure.message}`));
    }

    function Show(Target, Way = Target > Current ? 1 : -1) {
        Direction = Way;
        Current = (Target + Slides.length) % Slides.length;
    }

    function Expand() {
        Player?.pause();
        Expanded = true;
        Viewer.showModal();
    }

    function Navigate(Press) {
        const Box = Stage.getBoundingClientRect();
        if (
            Expanded ||
            Box.bottom < 0 ||
            Box.top > innerHeight ||
            Press.target.closest("input, textarea, video")
        )
            return;
        if (Press.key === "ArrowLeft") Show(Current - 1, -1);
        if (Press.key === "ArrowRight") Show(Current + 1, 1);
    }

    function Swipe(Release) {
        if (Release.target.closest("video")) return;
        const Distance = Release.clientX - StartPoint;
        if (Math.abs(Distance) > 50) Show(Current - Math.sign(Distance), -Math.sign(Distance));
    }

    function Unfold(Node, Way) {
        return {
            duration: 600,
            css: (Progress, Remaining) =>
                `transform-origin: ${Way > 0 ? "left" : "right"}; transform: perspective(1400px) rotateY(${Remaining ** 2 * 80 * Way}deg); opacity: ${Progress}`
        };
    }
</script>

<svelte:window onkeydown={Navigate} />

<section id="Gallery" class="Section Gallery">
    <div class="Container Narrow">
        <header class="Centered Tape" {@attach Reveal("Unfold")}>
            <h2>{Site.Headings.Gallery.Title}</h2>
        </header>
        <div class="Print" {@attach Reveal("Wipe")}>
            <div class="Stage" role="group" aria-label="Gallery slider" bind:this={Stage} onpointerdown={(Press)=>
                (StartPoint = Press.clientX)}
                onpointerup={Swipe}
                >
                {#key Current}
                <div class="Slide" in:Unfold={Direction}>
                    {#if Slides[Current].IsVideo}
                    <video bind:this={Player} src={Slides[Current].Source} controls playsinline preload="metadata">
                        <track kind="captions" />
                    </video>
                    {:else}
                    <img class="Backdrop" src={Slides[Current].Source} alt="" />
                    <img src={Slides[Current].Source} alt="Gallery {Current + 1}" draggable="false" />
                    {/if}
                </div>
                {/key}
            </div>
            <div class="Controls">
                <button class="Button Icon" onclick={()=> Show(Current - 1, -1)} aria-label="Previous slide">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <span>{Current + 1} / {Slides.length}</span>
                <button class="Button Icon" onclick={Expand} aria-label="Fullscreen">
                    <i class="fa-solid fa-expand"></i>
                </button>
                <button class="Button Icon" onclick={()=> Show(Current + 1, 1)} aria-label="Next slide">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
            </div>
            <div class="Meter" style:--Fill="{((Current + 1) / Slides.length) * 100}%"></div>
        </div>
        <div class="Thumbnails" bind:this={Strip}>
            {#each Slides as Slide, Position}
            <button class={{ Active: Position===Current }} onclick={()=> Show(Position)}
                aria-label="Slide {Position + 1}"
                >
                {#if Slide.IsVideo}<i class="fa-solid fa-play"></i>{:else}<img src={Slide.Source} alt=""
                    loading="lazy" />{/if}
            </button>
            {/each}
        </div>
    </div>
    <dialog class="Viewer" bind:this={Viewer} onclose={()=> (Expanded = false)}>
        {#if Expanded}
        <button class="Button Icon" onclick={()=> Viewer.close()} aria-label="Close">
            <i class="fa-solid fa-xmark"></i>
        </button>
        {#if Slides[Current].IsVideo}
        <video src={Slides[Current].Source} {@attach Autoplay} controls playsinline>
            <track kind="captions" />
        </video>
        {:else}
        <img src={Slides[Current].Source} alt="Gallery {Current + 1}" />
        {/if}
        {/if}
    </dialog>
</section>
