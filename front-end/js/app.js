const imageInput = document.getElementById("image-input");  
const imagePreview = document.getElementById("image-preview");
const previewPlaceholder = document.getElementById("preview-placeholder");

imagePreview.hidden = true;
previewPlaceholder.hidden = false;

imageInput.addEventListener("change", (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) {
        return;
    }

    const reader = new FileReader();

    reader.onload = () => { 
        imagePreview.src = reader.result;
        imagePreview.hidden = false;
        previewPlaceholder.hidden = true;
    }

    reader.readAsDataURL(selectedFile); 
});  