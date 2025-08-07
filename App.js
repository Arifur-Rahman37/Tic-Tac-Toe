let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset-btn");
let newBtn = document.querySelector(".new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");
let undoBtn = document.querySelector(".undo-btn");
let turnX = true;//playerX, playerO
let count = 0;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turnX = true;
    count = 0;
    enableBox();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnX) {//player X
            turnX = false;
            box.innerText = "X";
            box.style.color = "#F4A261";
        }else {//player O
            turnX = true;
            box.innerText = "O";
            box.style.color = "#988F2A";
        }
        box.disabled = true;
        count++;

        let isWinner = checkwinner();

        if(count === 9 && !isWinner) {
            checkDraw();
        }
        
    });
});

const undoElement = () => {
    
}

const disableBox = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
}

const enableBox = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

let checkDraw = () => {
    msg.innerText = "Match Draw";
    msgContainer.classList.remove("hide");
    disableBox();
    
};

const showwinner = (winner) => {
    msg.innerText = `Congatulations, Win ${winner}`;
    msgContainer.classList.remove("hide");
    disableBox();
};

const checkwinner = () => {
    for(let pattern of winPatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != "") {
            if(pos1val===pos2val && pos2val===pos3val) {
                showwinner(pos1val);
                return true;
            }
        }
    }
};

newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);