import { imagePreview, previewPlaceholder, cancelButton, uploadButton, imageInput } from "../dom/elements.js";

export function displayImagePreview(imageData) {
    imagePreview.src = imageData;
    imagePreview.hidden = false;
    previewPlaceholder.hidden = true;
    uploadButton.disabled = false;
    cancelButton.disabled = false;
}

export function clearImagePreview() {
    imageInput.value = "";
    imagePreview.src = "";
    imagePreview.hidden = true;
    previewPlaceholder.hidden = false;
    uploadButton.disabled = true;
    cancelButton.disabled = true;
}