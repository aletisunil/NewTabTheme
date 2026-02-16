// Get DOM elements
const uploadBtn = document.getElementById('upload-btn');
const imageUpload = document.getElementById('image-upload');
const backgroundContainer = document.getElementById('background-container');

// Load saved background image on page load
chrome.storage.local.get(['backgroundImage'], function (result) {
    if (result.backgroundImage) {
        // Image exists, load it immediately
        setBackground(result.backgroundImage);
    } else {
        // No image, show the gradient
        document.body.classList.add('show-gradient');
    }
});

// Upload button click handler
uploadBtn.addEventListener('click', function () {
    imageUpload.click();
});

// Image upload handler
imageUpload.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();

        reader.onload = function (event) {
            const imageData = event.target.result;

            // Save to Chrome storage (automatically overrides existing image)
            chrome.storage.local.set({ backgroundImage: imageData }, function () {
                setBackground(imageData);
            });
        };

        reader.readAsDataURL(file);
    }
});

// Set background image
function setBackground(imageData) {
    backgroundContainer.style.backgroundImage = `url(${imageData})`;
    backgroundContainer.classList.add('has-image');
    document.body.classList.add('has-custom-bg');
    document.body.classList.remove('show-gradient');
}
