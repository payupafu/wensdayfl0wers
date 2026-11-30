document.getElementById("sun").onclick=function(){
    this.remove();
    document.body.style.backgroundImage= "url('images/scarysun2.png')";
    document.body.style.backgroundSize = "10%";
    document.body.style.color = "white";
    document.getElementById("blurb").append("I'll take you hand in hand and you'll be mine. You'll never have to grow, you'll never have to go anywhere. Stay the same forever, my pocket of sunshine")
}

document.getElementById("blurb").onclick = function(){
    window.location.href = 'main.html';
}