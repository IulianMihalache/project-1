//creare inimi fundal

function createHearts() {
    const hearts = document.createElement("div");
    hearts.className = "heart";
    hearts.innerHTML="❤"
    hearts.style.left = Math.random() * 100 + "vw";
    hearts.style.animationDuration = (Math.random() *5+7) + "s";
    document.getElementById("hearts").appendChild(hearts);
}


createHearts();
setInterval(createHearts,300);