document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const dropZone = document.getElementById('dropZone');
    const imageInput = document.getElementById('imageInput');
    const dropZonePrompt = document.getElementById('dropZonePrompt');
    const previewContainer = document.getElementById('previewContainer');
    const previewImage = document.getElementById('previewImage');
    const removeBtn = document.getElementById('removeBtn');
    const classifyBtn = document.getElementById('classifyBtn');
    
    // Result panels
    const resultsIdle = document.getElementById('resultsIdle');
    const resultsLoading = document.getElementById('resultsLoading');
    const resultsContainer = document.getElementById('resultsContainer');
    const classCard = document.getElementById('classCard');
    const animalIcon = document.getElementById('animalIcon');
    const resultLabel = document.getElementById('resultLabel');
    const resultConfidence = document.getElementById('resultConfidence');
    const confidenceBar = document.getElementById('confidenceBar');
    const insightText = document.getElementById('insightText');
    const scanOverlay = document.getElementById('scanOverlay');
    
    let selectedFile = null;

    // Trigger file browser on click
    dropZone.addEventListener('click', (e) => {
        // Prevent click if we are clicking the remove button or inside preview
        if (e.target.closest('#removeBtn') || e.target.closest('#previewContainer')) {
            return;
        }
        imageInput.click();
    });

    // Handle file input change
    imageInput.addEventListener('change', () => {
        handleFileSelect(imageInput.files[0]);
    });

    // Drag and Drop Events
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (previewContainer.classList.contains('hidden')) {
                dropZone.classList.add('dragover');
            }
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.remove('dragover');
        }, false);
    });

    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const file = dt.files[0];
        handleFileSelect(file);
    });

    // Process selected image file
    function handleFileSelect(file) {
        if (!file) return;

        // Verify it is indeed an image file
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file (PNG, JPG, or JPEG).');
            return;
        }

        selectedFile = file;

        // Read image file and set preview
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImage.src = e.target.result;
            dropZonePrompt.classList.add('hidden');
            previewContainer.classList.remove('hidden');
            classifyBtn.removeAttribute('disabled');
            
            // Revert state of analysis details
            resetAnalysisPanel();
        };
        reader.readAsDataURL(file);
    }

    // Remove image selection
    removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedFile = null;
        imageInput.value = '';
        previewImage.src = '';
        previewContainer.classList.add('hidden');
        dropZonePrompt.classList.remove('hidden');
        classifyBtn.setAttribute('disabled', 'true');
        resetAnalysisPanel();
    });

    function resetAnalysisPanel() {
        resultsIdle.classList.remove('hidden');
        resultsLoading.classList.add('hidden');
        resultsContainer.classList.add('hidden');
        scanOverlay.classList.add('hidden');
    }

    // Classify Button Action
    classifyBtn.addEventListener('click', async () => {
        if (!selectedFile) return;

        // Update UI states to trigger scanning
        scanOverlay.classList.remove('hidden');
        classifyBtn.setAttribute('disabled', 'true');
        removeBtn.setAttribute('disabled', 'true');
        
        resultsIdle.classList.add('hidden');
        resultsContainer.classList.add('hidden');
        resultsLoading.classList.remove('hidden');

        const formData = new FormData();
        formData.append('image', selectedFile);

        try {
            // Give the user a simulated experience of full scanning
            const startTime = Date.now();
            
            const response = await fetch('/predict', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();
            
            // Introduce a brief artificial delay if network is too fast, to show off scanning visual layers
            const elapsed = Date.now() - startTime;
            const remaining = Math.max(0, 1200 - elapsed);
            
            setTimeout(() => {
                scanOverlay.classList.add('hidden');
                classifyBtn.removeAttribute('disabled');
                removeBtn.removeAttribute('disabled');
                
                if (data.success) {
                    displayResults(data.label, data.confidence);
                } else {
                    alert(`Error running classification: ${data.error || 'Unknown error'}`);
                    resetAnalysisPanel();
                }
            }, remaining);

        } catch (error) {
            console.error('Classification error:', error);
            alert('Failed to connect to the prediction server. Please make sure flask is running.');
            scanOverlay.classList.add('hidden');
            classifyBtn.removeAttribute('disabled');
            removeBtn.removeAttribute('disabled');
            resetAnalysisPanel();
        }
    });

    function displayResults(label, confidence) {
        resultsLoading.classList.add('hidden');
        resultsContainer.classList.remove('hidden');
        
        // Reset classes
        classCard.classList.remove('dog-theme', 'cat-theme');
        
        const pctString = (confidence * 100).toFixed(2) + '%';
        resultConfidence.textContent = pctString;
        confidenceBar.style.width = pctString;
        
        if (label === 'Dog') {
            classCard.classList.add('dog-theme');
            resultLabel.textContent = 'DOG';
            
            // Set dog icon
            animalIcon.className = 'fa-solid fa-dog';
            
            // Insight notes
            insightText.innerHTML = `The Convolutional Neural Network extracted distinct canine-like facial structures, ear alignment and contour signatures with a match probability of <strong>${pctString}</strong>.`;
        } else {
            classCard.classList.add('cat-theme');
            resultLabel.textContent = 'CAT';
            
            // Set cat icon
            animalIcon.className = 'fa-solid fa-cat';
            
            // Insight notes
            insightText.innerHTML = `Feline feature descriptors, including snout scale patterns, shape edges, and eye aspect ratios, were detected by convolutional filters with <strong>${pctString}</strong> confidence.`;
        }
    }
});
