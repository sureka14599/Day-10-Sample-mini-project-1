const dragImage = document.getElementById("dragImage");
const dropArea = document.getElementById("dropArea");

dragImage.addEventListener("dragstart", function (event) {
    event.dataTransfer.setData("text", event.target.id);
});

dropArea.addEventListener("dragover", function (event) {
    event.preventDefault();
    dropArea.classList.add("hover");
});

dropArea.addEventListener("dragleave", function () {
    dropArea.classList.remove("hover");
});

dropArea.addEventListener("drop", function (event) {
    event.preventDefault();
    const data = event.dataTransfer.getData("text");
    const draggedImg = document.getElementById(data);
    dropArea.innerHTML = "";
    dropArea.appendChild(draggedImg);
    dropArea.classList.remove("hover");
});