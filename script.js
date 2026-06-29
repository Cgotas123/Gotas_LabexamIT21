document.addEventListener("DOMContentLoaded", () => {
    // DOM Element selections
    const fullNameInput = document.getElementById("fullName");
    const yearLevelInput = document.getElementById("yearLevel");
    const courseInput = document.getElementById("course");
    const cipherKeyInput = document.getElementById("cipherKey");
    
    const encryptBtn = document.getElementById("encryptBtn");
    const decryptBtn = document.getElementById("decryptBtn");
    const clearBtn = document.getElementById("clearBtn");
    
    const errorMessage = document.getElementById("errorMessage");
    const combinedPlaintext = document.getElementById("combinedPlaintext");
    const cipherOutput = document.getElementById("cipherOutput");

    /**
     * Standard Caesar Cipher core algorithm 
     * Handles wrapping safely without eval or unsafe injections
     */
    function caesarCipher(text, shift, isDecrypt = false) {
        // Adjust shift for decryption processing: (26 - shift) matches equivalent reverse modulo paths
        const finalShift = isDecrypt ? (26 - (shift % 26)) % 26 : shift % 26;
        
        return text.split('').map(char => {
            const code = char.charCodeAt(0);
            
            // Uppercase Letters handling (ASCII 65-90)
            if (code >= 65 && code <= 90) {
                return String.fromCharCode(((code - 65 + finalShift) % 26) + 65);
            }
            // Lowercase Letters handling (ASCII 97-122)
            else if (code >= 97 && code <= 122) {
                return String.fromCharCode(((code - 97 + finalShift) % 26) + 97);
            }
            // Non-alphabetical text components remain perfectly invariant
            return char;
        }).join('');
    }

    /**
     * Validates inputs and returns combined identity string if clean
     */
    function getIdentityString() {
        errorMessage.textContent = ""; // Reset validation message
        
        const name = fullNameInput.value.trim();
        const year = yearLevelInput.value.trim();
        const course = courseInput.value.trim();
        const key = parseInt(cipherKeyInput.value, 10);

        // Validation Rules Checklist
        if (!name || !year || !course) {
            errorMessage.textContent = "Error: All identity fields must be filled out.";
            return null;
        }

        if (isNaN(key) || key < 1 || key > 25) {
            errorMessage.textContent = "Error: Key (N) must be an integer between 1 and 25.";
            return null;
        }

        // Returns perfectly structured Identity representation
        return `${name} | ${year} | ${course}`;
    }

    // Action execution for standard Forward Encryption
    encryptBtn.addEventListener("click", () => {
        const plainStr = getIdentityString();
        if (plainStr === null) return;

        const key = parseInt(cipherKeyInput.value, 10);
        combinedPlaintext.value = plainStr;
        cipherOutput.value = caesarCipher(plainStr, key, false);
    });

    // Action execution for Reverse Decryption
    decryptBtn.addEventListener("click", () => {
        const plainStr = getIdentityString();
        if (plainStr === null) return;

        const key = parseInt(cipherKeyInput.value, 10);
        
        // Show current structural identity configuration
        combinedPlaintext.value = plainStr;
        
        // Decrypt whatever sequence is currently in the output area back to human readable text
        const structuralCiphertext = cipherOutput.value || caesarCipher(plainStr, key, false);
        cipherOutput.value = caesarCipher(structuralCiphertext, key, true);
    });

    // Reset layout fields state cleanly
    clearBtn.addEventListener("click", () => {
        fullNameInput.value = "";
        yearLevelInput.value = "";
        courseInput.value = "";
        cipherKeyInput.value = "3";
        combinedPlaintext.value = "";
        cipherOutput.value = "";
        errorMessage.textContent = "";
    });
});