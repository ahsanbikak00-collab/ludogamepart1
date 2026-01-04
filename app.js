

function ludogame(player) {
    var gameStart = Math.floor(Math.random() * 6 + 1); 
    var result = document.getElementById(player); 

    
    var diceImages = [
        "", 
        "https://cdn.dukegames.com.tw/comm/upimage/p_220721_09875.jpg",
        "https://cdn.dukegames.com.tw/comm/upimage/p_220721_09900.jpg",
        "https://play-lh.googleusercontent.com/ucz18QCjzNjN3z0DbI95DaLhVhmrR9sA0KqIXCv6sPxKzVojG1xVGv4Zw1UdSij-1g=w600-h300-pc0xffffff-pd",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF1kyRKzrPYTtXKIMXOMMQcTWe1V6klaUriQ&s",
        "https://toutpourlejeu.com/3036-large_default/de-a-jouer-avec-points-123-de-16mm-de-cote.jpg",
        "https://thumbs.dreamstime.com/z/rolling-throw-white-dice-number-four-game-bet-casino-animation-rolling-throw-white-dice-number-four-game-bet-casino-animation-211933829.jpg"
    ];

    result.src = diceImages[gameStart - 1]; 
}