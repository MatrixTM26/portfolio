<script>
    import Site from "../Config/Site.json";
    import { Reveal } from "../Library/Motion.js";

    let Notice = $state("");

    function Send(Submission) {
        Submission.preventDefault();
        const { Name, Email, Subject, Message } = Object.fromEntries(new FormData(Submission.currentTarget));
        const Title = encodeURIComponent(Subject || `Message from ${Name}`);
        const Body = encodeURIComponent(`Name: ${Name}\nEmail: ${Email}\n\n${Message}`);
        location.href = `mailto:${Site.Owner.Email}?subject=${Title}&body=${Body}`;
        Notice = "Your email app should open with the message ready to send.";
    }
</script>

<section id="Contact" class="Section Contact">
    <div class="Container">
        <header {@attach Reveal("Unfold")}>
            <h2>{Site.Headings.Contact.Title}</h2>
            <p class="Lead">{Site.Headings.Contact.Lead}</p>
        </header>
        <div class="ContactGrid">
            <div class="Channels">
                {#each Site.Socials as Social, Position}
                <a class="Channel" href={Social.Link} target="_blank" rel="noopener noreferrer" {@attach Reveal("Slide",
                    Position * 90)}>
                    <i class="{Social.Icon} Glyph"></i>
                    <span><strong>{Social.Label}</strong><small>{Social.Value}</small></span>
                </a>
                {/each}
            </div>
            <form class="Letter" onsubmit={Send} {@attach Reveal("Toss")}>
                <div class="Pair">
                    <label>Name<input name="Name" autocomplete="name" required /></label>
                    <label>Email<input name="Email" type="email" autocomplete="email" required /></label>
                </div>
                <label>Subject<input name="Subject" /></label>
                <label>Message<textarea name="Message" rows="5" required></textarea></label>
                <button class="Button Primary"><i class="fa-solid fa-paper-plane"></i> Send Message</button>
                <p class="Muted" role="status">{Notice}</p>
            </form>
        </div>
    </div>
</section>
