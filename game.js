const gameData = {
    p1: {
        activeTokens: 12,
    },
    p2: {
        activeTokens: 12,
    }
}
function selectToken(){
    
    
    
    return tokenSelected;
}
    

function moveToken(tokenSelected){
    let token = document.getElementById(`${tokenSelected}`);
    token.setAttribute("class","E5");
    
}


p1t1.addEventListener("click", () => {
    console.log("Token Clicked");
});