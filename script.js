
const hashInput = document.getElementById("hashInput");
const identifyBtn = document.getElementById("identifyBtn");
const clearBtn = document.getElementById("clearBtn");
const status = document.getElementById("status");
const results = document.getElementById("results");

// Possible formats based on hexadecimal length.
const hashTypes = {
  32: ["MD5", "NTLM"],
  40: ["SHA-1"],
  56: ["SHA-224"],
  64: ["SHA-256", "SHA3-256", "BLAKE2s-256"],
  96: ["SHA-384"],
  128: ["SHA-512", "SHA3-512", "BLAKE2b-512"]
};

identifyBtn.addEventListener("click", () => {
  const hash = hashInput.value.trim();

  results.innerHTML = "";

  if (!hash) {
    status.textContent = "Please enter a hash.";
    return;
  }

  // Check whether input contains only hexadecimal characters.
  if (!/^[a-fA-F0-9]+$/.test(hash)) {
    status.textContent = "Invalid input: use hexadecimal characters only.";
    return;
  }

  const possibleTypes = hashTypes[hash.length];

  if (!possibleTypes) {
    status.textContent =
      `No supported format found for ${hash.length} characters.`;
    return;
  }

  status.textContent =
    `Found ${possibleTypes.length} possible algorithm match(es):`;

  possibleTypes.forEach(type => {
    const li = document.createElement("li");
    li.textContent = type;
    results.appendChild(li);
  });
});

clearBtn.addEventListener("click", () => {
  hashInput.value = "";
  results.innerHTML = "";
  status.textContent = "Your results will appear here.";
});
