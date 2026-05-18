const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const newGameBtn = document.querySelector("#new-btn");
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");
const statusText = document.querySelector("#status");
const themeSwitch = document.querySelector("#theme-switch");

let turnO = true;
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

const savedTheme = localStorage.getItem("ticTacToeTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  themeSwitch.checked = true;
}

const updateStatus = () => {
  statusText.innerText = `Player ${turnO ? "O" : "X"}'s turn`;
};

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  updateStatus();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      box.classList.add("o-style");
      turnO = false;
    } else {
      box.innerText = "X";
      box.classList.add("x-style");
      turnO = true;
    }

    box.disabled = true;
    count++;
    checkWinner();
  });
});

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("o-style");
    box.classList.remove("x-style");
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratulations, winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const showDraw = () => {
  msg.innerText = "It's a draw!";
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return;
      }
    }
  }

  if (count === 9) {
    showDraw();
    return;
  }

  updateStatus();
};

themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark-theme", themeSwitch.checked);
  localStorage.setItem("ticTacToeTheme", themeSwitch.checked ? "dark" : "light");
});

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
updateStatus();
