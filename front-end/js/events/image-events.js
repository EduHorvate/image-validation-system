import { imageInput, cancelButton } from "../dom/elements.js";
import { displayImagePreview, clearImagePreview } from "../services/image-preview.js";

export function registerImageEvents() {
    imageInput.addEventListener("change", (event) => {
        const selectedFile = event.target.files[0];

        if (!selectedFile) {
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            displayImagePreview(reader.result);
        };

        reader.readAsDataURL(selectedFile);
    });
}

cancelButton.addEventListener("click", () => {
    clearImagePreview();
});