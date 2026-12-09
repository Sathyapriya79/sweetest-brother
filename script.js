
function startSurprise() {
    document.getElementById("messages").scrollIntoView({
        behavior: "smooth"
    });
}
function checkRMM(isComing) {
    let result = document.getElementById("result");
    if (isComing === true) {
        result.innerHTML = `
            <h2>Then It's A PLAN! ❤️</h2>
            <p>Lots of talking, spending time together,
            taking countless pictures and creating
            beautiful memories!</p>
            <p>And please, don't say you're busy! 😂</p>
        `;
    } else {
        result.innerHTML = `
            <h2>Well, Until Then... 🥹</h2>
            <p>Let's meet after a few years,
            with more stories to share,
            more memories to create
            and lots of pictures to take!</p>
            <p>Some meetings are worth waiting for. ❤️</p>
        `;
    }
    result.scrollIntoView({ behavior: "smooth" });
}
