let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");

let turnO = true;

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;

        checkWinner();
    });
});

const checkWinner = () => {
    let box1 = boxes[0].innerText;
    let box2 = boxes[1].innerText;
    let box3 = boxes[2].innerText;
    let box4 = boxes[3].innerText;
    let box5 = boxes[4].innerText;
    let box6 = boxes[5].innerText;
    let box7 = boxes[6].innerText;
    let box8 = boxes[7].innerText;
    let box9 = boxes[8].innerText;

    if (box1 === box2 && box2 === box3 && box1 !== "") {
        alert(`${box1} 🎉wins!`);
    } else if (box4 === box5 && box5 === box6 && box4 !== "") {
        alert(`${box4} 🎉wins!`);
    } else if (box7 === box8 && box8 === box9 && box7 !== "") {
        alert(`${box7} 🎉wins!`);
    } else if (box1 === box4 && box4 === box7 && box1 !== "") {
        alert(`${box1} 🎉wins!`);
    } else if (box2 === box5 && box5 === box8 && box2 !== "") {
        alert(`${box2} 🎉wins!`);
    } else if (box3 === box6 && box6 === box9 && box3 !== "") {
        alert(`${box3} 🎉wins!`);
    } else if (box1 === box5 && box5 === box9 && box1 !== "") {
        alert(`${box1} 🎉wins!`);
    } else if (box3 === box5 && box5 === box7 && box3 !== "") {
        alert(`${box3} 🎉wins!`);
    }
};

const resetGame = () => {
    turnO = true;

    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
};

resetBtn.addEventListener("click", resetGame);