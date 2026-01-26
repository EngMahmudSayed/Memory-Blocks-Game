document.querySelector('#start-button').onclick = function () {
    let userName = prompt("Please enter your name:");
    if (userName === null || userName.trim() === "") {
        userName = "Unknown";
    }
    document.querySelector(".info .name span").textContent = userName;
    document.querySelector(".controls").remove();
}
let duration = 1000;
let blocksContainer = document.querySelector(".game-container");
let blocks = Array.from(blocksContainer.children);
let orderRange = [...Array(blocks.length).keys()];
shuffle(orderRange);

blocks.forEach((block, index) => {
    block.style.order = orderRange[index];
    block.addEventListener("click", function () {
        flipBlock(block);
    });
})


function shuffle(array) {
    let current = array.length,
        temporary,
        random;
    while (current > 0) {
        random = Math.floor(Math.random() * current);
        current--;
        temporary = array[current];
        array[current] = array[random];
        array[random] = temporary;
    }
}
function flipBlock(selectedBlock) {
    selectedBlock.classList.add("flipped");
    let allFippedBlocks = blocks.filter(file => file.classList.contains("flipped"));
    if (allFippedBlocks.length === 2) {
        stopClicking();
        checkMatchedBlocks(allFippedBlocks[0], allFippedBlocks[1]);
    }
}
function stopClicking() {
    blocksContainer.classList.add("no-clicking");
    setTimeout(() => {
        blocksContainer.classList.remove("no-clicking");
    }, duration);
}

function checkMatchedBlocks(firstBlock, secondBlock) {
    let triesElement = document.querySelector(".info .points span");
    if (firstBlock.dataset.technology === secondBlock.dataset.technology) {
        firstBlock.classList.remove("flipped");
        secondBlock.classList.remove("flipped");
        firstBlock.classList.add("matched");
        secondBlock.classList.add("matched");
        // document.getElementById("success").play();
    } else {
        triesElement.textContent = parseInt(triesElement.textContent) + 1;
        setTimeout(() => {
            firstBlock.classList.remove("flipped");
            secondBlock.classList.remove("flipped");
        }, duration);
        // document.getElementById("fail").play();
    }
}