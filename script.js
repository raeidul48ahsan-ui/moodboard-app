// ==========================================
// 1. SETUP: Grab elements from our HTML Canvas
// ==========================================
const addBtn = document.getElementById("add-btn");
const input = document.getElementById("inspiration-input");
const imageInput = document.getElementById("image-input");
const grid = document.getElementById("board-grid");

// ==========================================
// 2. ACTION: Clicking the "Add Card" Button manually
// ==========================================
addBtn.addEventListener("click", function() {
    const text = input.value;
    const imageURL = imageInput.value;
    let errorMsg = document.querySelector(".error-text");

    // UX Validation: If BOTH fields are empty, stop and show error
    if (text === "" && imageURL === "") {
        if (!errorMsg) {
            errorMsg = document.createElement("p");
            errorMsg.className = "error-text";
            errorMsg.style.color = "red";
            errorMsg.style.fontWeight = "bold";
            errorMsg.style.textAlign = "center";
            
            grid.parentNode.insertBefore(errorMsg, grid);
        }

        errorMsg.textContent = "Please enter some text or an image URL!";

        setTimeout(() => {
            if (errorMsg) errorMsg.remove();
        }, 2000);

        return; // Guard statement: stop execution immediately
    }

    // Create the Card Element
    const card = document.createElement("div");
    card.className = "mood-card";

    // Set the Card Content (Using your excellent default fallback image logic!)
    card.innerHTML = `
        ${imageURL ? `<img src="${imageURL}" alt="Inspiration Image" class="card-image">` : `<img src="default-image.jpg" alt="Default Image" class="card-image">`}
        <p>${text}</p>
        <div class="card-actions">
            <button class="card-btn color-btn">🎨 Paint</button>
            <button class="card-btn delete-btn">🗑️ Delete</button>
        </div>
    `; 

    // Attach Delete Logic specifically for this card
    const deleteBtn = card.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
        card.remove();
    });

    // Attach Color Logic specifically for this card
    const colorBtn = card.querySelector(".color-btn");
    const colors = ["#FFDE03", "#00FF00", "#00F3FF", "#FF00FF"];
    let colorIndex = 0;

    colorBtn.addEventListener("click", () => {
        card.style.backgroundColor = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
    });

    // Append to Grid & Wipe inputs clean
    grid.appendChild(card);
    input.value = "";
    imageInput.value = "";
}); // <--- THIS is the missing bracket that closes the addBtn logic!


// ==========================================
// 3. ACTION: Drag & Drop Event Handlers
// ==========================================
window.addEventListener("dragover", (e) => {
    e.preventDefault(); // Allows dropping on our page
});

window.addEventListener("drop", (e) => {
    e.preventDefault(); 
    const files = e.dataTransfer.files;

    if (files.length > 0 && files[0].type.startsWith("image/")) {
        createCardFromFile(files[0]);
    }
});


// ==========================================
// 4. ACTION: Clipboard / Paste Event Handlers
// ==========================================
window.addEventListener("paste", (e) => {
    const items = e.clipboardData.items;

    for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
            const file = items[i].getAsFile();
            createCardFromFile(file);
        }
    }
});


// ==========================================
// 5. REUSABLE ENGINE: Creating a Card from a raw file
// ==========================================
function createCardFromFile(file) {
    const reader = new FileReader();

    reader.onload = function(event) {
        const imageSrcString = event.target.result;

        const card = document.createElement("div");
        card.className = "mood-card";

        // Build file drop layout with the live caption text field inside!
        card.innerHTML = `
            <img src="${imageSrcString}" alt="Dropped Inspiration" class="card-image">
            <input type="text" class="card-caption-input" placeholder="Type a caption...">
            <div class="card-actions">
                <button class="card-btn color-btn">🎨 Paint</button>
                <button class="card-btn delete-btn">🗑️ Delete</button>
            </div>
        `;

        const deleteBtn = card.querySelector(".delete-btn");
        deleteBtn.addEventListener("click", () => card.remove());

        const colorBtn = card.querySelector(".color-btn");
        const colors = ["#FFDE03", "#00FF00", "#00F3FF", "#FF00FF"];
        let colorIndex = 0;
        colorBtn.addEventListener("click", () => {
            card.style.backgroundColor = colors[colorIndex];
            colorIndex = (colorIndex + 1) % colors.length;
        });

        grid.appendChild(card);
    };

    reader.readAsDataURL(file);
}