const Layers = new Map();
let Frame = 0;
const IsReduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function Render() {
    Frame = 0;
    for (const [Node, Speed] of Layers) {
        const Box = Node.parentElement.getBoundingClientRect();
        if (Box.bottom < -innerHeight || Box.top > innerHeight * 2) continue;
        Node.style.translate = `0 ${((Box.top + Box.height / 2 - innerHeight / 2) * Speed).toFixed(1)}px`;
    }
}

function Schedule() {
    Frame ||= requestAnimationFrame(Render);
}

export function Parallax(Speed) {
    return Node => {
        if (IsReduced()) return;
        Layers.set(Node, Speed);
        addEventListener("scroll", Schedule, { passive: true });
        addEventListener("resize", Schedule);
        Schedule();
        return () => Layers.delete(Node);
    };
}

export function Reveal(Effect, Delay = 0) {
    return Node => {
        if (IsReduced()) return;
        Node.setAttribute("data-reveal", Effect);
        Node.style.setProperty("--Delay", `${Delay}ms`);
        const Observer = new IntersectionObserver(
            ([Entry]) => {
                if (!Entry.isIntersecting)
                    Node.setAttribute(
                        "data-from",
                        Entry.boundingClientRect.top < 0 ? "Above" : "Below"
                    );
                Node.toggleAttribute("data-shown", Entry.isIntersecting);
            },
            { rootMargin: "-4% 0px" }
        );
        Observer.observe(Node);
        return () => Observer.disconnect();
    };
}

export function Tilt(Node) {
    if (IsReduced()) return;
    const Move = Pointer => {
        const Box = Node.getBoundingClientRect();
        const Horizontal = (Pointer.clientX - Box.left) / Box.width - 0.5;
        const Vertical = (Pointer.clientY - Box.top) / Box.height - 0.5;
        Node.style.setProperty("--PointerX", `${(Horizontal + 0.5) * 100}%`);
        Node.style.setProperty("--PointerY", `${(Vertical + 0.5) * 100}%`);
        if (Pointer.pointerType === "mouse")
            Node.style.rotate = `${-Vertical} ${Horizontal} 0 ${Math.hypot(Horizontal, Vertical) * 14}deg`;
    };
    const Leave = () => (Node.style.rotate = "");
    Node.addEventListener("pointermove", Move);
    Node.addEventListener("pointerleave", Leave);
    return () => {
        Node.removeEventListener("pointermove", Move);
        Node.removeEventListener("pointerleave", Leave);
    };
}
