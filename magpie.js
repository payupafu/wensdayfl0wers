document.getElementById("magpie").onclick = function(){
    $("#magpie").attr("src","images/magpie3.png");
    $('body').css("background-image", "url(images/black.png")
    
    setTimeout(function() {
    window.location.href = 'odelepost1.html'
    }, 5000);

}