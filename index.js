let imageElement = document.getElementById("image");
let imageWidthEl = document.getElementById("imageWidth");
let warningMessageEl = document.getElementById("warningMessage");


let defaultImageWidth = 200;
let maxImageWidth = 300;
let minImageWidth = 100;
imageElement.style.width = defaultImageWidth;


function increment() {
    if (defaultImageWidth >= maxImageWidth) {
        warningMessageEl.textContent = "Too big. Decrease the size of the image.";
    } 
    else {
        defaultImageWidth = defaultImageWidth + 5;
        let updateImageWidth = defaultImageWidth + "px";
        
        warningMessageEl.textContent = "";
        imageElement.style.width = updateImageWidth;
        imageWidthEl.textContent = updateImageWidth;
    }
}
function decrement() {
    if (defaultImageWidth <= minImageWidth){
        warningMessageEl.textContent = "Cant't Visible. Increase the size of the Image.";
    }
    else {
        defaultImageWidth = defaultImageWidth - 5;
        let updateImageWidth = defaultImageWidth + "px";
        
        warningMessageEl.textContent = "";
        imageElement.style.width = updateImageWidth;
        imageWidthEl.textContent = updateImageWidth;
        
    }
}