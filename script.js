"use strict";

let count = 0;
const MAX_COUNT = 3;

const colors = ["lightblue", "lightgreen", "lightcoral"];
let colorIndex = 0;

const input = document.getElementById("inputText");
const displayBtn = document.getElementById("displayBtn");
const error = document.getElementById("error");
const displayArea = document.getElementById("displayArea");

const colorBtn = document.getElementById("colorBtn");
const highlightBtn = document.getElementById("highlightBtn");

const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");
const countText = document.getElementById("countText");

const loopBtn = document.getElementById("loopBtn");

displayBtn.addEventListener("click", () => {
  const text = input.value.trim();

  if (!text) {
    error.textContent = "入力値が空です。";
    displayArea.textContent = "";
    return;
  }

  error.textContent = "";
  displayArea.textContent = text;
});

colorBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = colors[colorIndex];
  colorIndex = (colorIndex + 1) % colors.length;
});

highlightBtn.addEventListener("click", () => {
  displayArea.classList.toggle("highlight");
});

addBtn.addEventListener("click", () => {
  if (count >= MAX_COUNT) return;

  const text = input.value.trim();
  if (!text) {
    error.textContent = "追加するには入力してください。";
    return;
  }

  error.textContent = "";

  const tr = document.createElement("tr");

  const tdText = document.createElement("td");
  tdText.textContent = text;

  const tdBtn = document.createElement("td");
  const delBtn = document.createElement("button");
  delBtn.textContent = "削除";

  // 削除処理
  delBtn.addEventListener("click", () => {
    tr.remove();
    count--;
    updateUI();
  });

  tdBtn.appendChild(delBtn);
  tr.appendChild(tdText);
  tr.appendChild(tdBtn);
  tableBody.appendChild(tr);

  count++;
  updateUI();
});

function updateUI() {
  countText.textContent = `追加回数: ${count}`;

  displayBtn.style.display = count >= MAX_COUNT ? "none" : "inline-block";
}

loopBtn.addEventListener("click", () => {
  console.log("1〜5のループ出力");
  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }
});