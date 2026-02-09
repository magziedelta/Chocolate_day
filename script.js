function createChocolates(emoji) {
    const chocolateCount = 50; 

    for (let i = 0; i < chocolateCount; i++) {
        let span = document.createElement("span");
        span.innerHTML = emoji;
        span.className = "chocolate";

        // Random horizontal position
        span.style.left = Math.random() * 100 + "vw";

        // Randomize speed (between 2s and 7s)
        span.style.animationDuration = (2 + Math.random() * 5) + "s";

        // Randomize delay
        span.style.animationDelay = (Math.random() * 2) + "s";

        // Random size for "Depth of Field"
        let size = (15 + Math.random() * 30);
        span.style.fontSize = size + "px";
        
        // Blur smaller items
        if(size < 25) {
            span.style.filter = "blur(1px)";
            span.style.opacity = "0.5";
        }

        document.body.appendChild(span);

        // Remove element after animation finishes to keep DOM clean
        setTimeout(() => {
            span.remove();
        }, 8000); 
    }
}

function showChocolate() {
    let name = document.getElementById("nameSelect").value;
    let msg = document.getElementById("message");

    // Clear previous items
    msg.innerText = "";
    msg.style.opacity = "0"; 
    document.querySelectorAll(".chocolate").forEach(e => e.remove());

    if (name === "") {
        alert("Please select a name first! 🍫");
        return;
    }

    setTimeout(() => {
        msg.style.transition = "opacity 1s ease";
        msg.style.opacity = "1";
        
        if (name === "Pariss") {
            msg.innerText = "Happie white chocolate day Pariss babyy 🤍🍫";
            createChocolates("🤍");
        } 
        else if (name === "Sky") {
            msg.innerText = "Happiiee Pink chocolate day chotu baby Sky 💖🍫";
            createChocolates("💖");
        } 
        else if (name === "Triss") {
            msg.innerText = "Happy chocolate day my noni poni shoniii trich baby 🍫❤️";
            createChocolates("🍫");
        }
    }, 100);
}