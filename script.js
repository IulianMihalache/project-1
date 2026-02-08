const btn = document.getElementById("dont_press");

function moveButton() {
    btn.style.position = "absolute";
    
    btn.style.left = Math.floor(Math.random() * 90 + 5) + "%";
    btn.style.top = Math.floor(Math.random() * 90 + 5) + "%";
}
btn.addEventListener("mouseover",moveButton);
btn.addEventListener("touchstart",function(e){
    e.preventDefault();
    moveButton();
});


