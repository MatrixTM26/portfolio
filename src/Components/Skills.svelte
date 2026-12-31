<script>
    import Site from "../Config/Site.json";
    import { Reveal } from "../Library/Motion.js";

    const RowSize = Math.ceil(Site.Skills.length / 3);
    const Rows = [0, 1, 2].map((Row) => Site.Skills.slice(Row * RowSize, (Row + 1) * RowSize));
</script>

<section id="Skills" class="Section Skills">
    <div class="Container">
        <header class="Centered" {@attach Reveal("Unfold")}>
            <h2>{Site.Headings.Skills.Title}</h2>
            <p class="Lead">{Site.Headings.Skills.Lead}</p>
        </header>
    </div>
    <div class="Belts" {@attach Reveal("Slide")}>
        {#each Rows as Row, Position}
        <div class="Ribbon">
            <div class={["Belt", { Backward: Position===1 }]}>
                {#each [...Row, ...Row] as Skill}
                <span class="Chip">
                    {#if Skill.Image}
                    <img class={{ Invert: Skill.Invert }} src={Skill.Image} alt="" width="22" height="22"
                        loading="lazy" />
                    {:else}
                    <i class={Skill.Icon}></i>
                    {/if}
                    {Skill.Name}
                </span>
                {/each}
            </div>
        </div>
        {/each}
    </div>
    <div class="Container Grid">
        {#each Site.Categories as Category, Position}
        <article class="Sheet Category" {@attach Reveal("Flip", Position * 110)}>
            <i class="{Category.Icon} Glyph"></i>
            <h3>{Category.Name}</h3>
            <div class="Tags">
                {#each Category.Tags as Tag}<span>{Tag}</span>{/each}
            </div>
        </article>
        {/each}
    </div>
</section>
