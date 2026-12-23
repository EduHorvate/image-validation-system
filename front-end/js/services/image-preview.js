import {imageInput, imagePreview, previewPlaceholder} from "../dom/elements.js";

export function displayImagePreview(imageData) {
    imagePreview.src = imageData;
    imagePreview.hidden = false;
    previewPlaceholder.hidden = true;
}