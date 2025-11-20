const steps = [
  "(If you haven't already) Create a GitHub.com account and a repository that you will use for this class.",
  "(If you haven't already) Follow the Development Setup Video instructions to set up GitHub Pages.",
  "Create a folder in your repository to hold your solution (e.g., module4-solution).",
  "Download the starter files and copy them into your solution folder.",
  "Make sure you have the latest starter code by using git clone or git pull.",
  "Once the repository is updated, choose HARDER or EASIER starter code.",
  "Copy the contents of the chosen folder into your solution folder.",
  "The starter code will NOT run until you complete the instructions in script.js.",
  "Open the solution folder in a code editor and follow the steps in script.js.",
  "Use Browser Sync to preview your work while developing.",
  "Keep Chrome Developer Tools → Console open to see errors.",
  "Fix errors as you implement the steps.",
  "If stuck, ask questions on the Discussion forum."
];

const container = document.getElementById("steps");

steps.forEach((step, index) => {
    const div = document.createElement("div");
    div.className = "step";
    div.textContent = `${index + 1}. ${step}`;
    container.appendChild(div);
});
