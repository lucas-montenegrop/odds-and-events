// HI LIZ :) 
// spent a chunk of hours working on this by rewatching the class recording
// and trying to reference other files from the course.
// i also used gpt to help move forward when i got stuck.
//
// i am keeping the section titles because i am still having a hard time
// remembering and understanding what each part of the file is responsible for.
//
// i think this is exciting, but my brain is still adjusting to this
// kind of three-dimensional thinking — how data is stored,
// and how chains of actions are triggered and executed.


=========================================================
// ✅ APP: Odds & Evens — Vanilla JS + State + Re-render
// Tag key:
// [STATE]        = variables that store your data
// [STATE LOGIC]  = functions that change state (arrays) + then call render()
// [COMPONENT]    = functions that create DOM elements and return them
// [RENDER]       = builds the page skeleton + mounts components into placeholders
// =========================================================

// -------------------------
// [STATE] App state arrays
// -------------------------
let numberBank = [];
let oddNumbers = [];
let evenNumbers = [];

// (Optional seed list — not used right now, safe to keep)
const numbers = [1, 2, 3, 4, 5];

// ---------------------------------------
// [STATE LOGIC] Add a number to the bank
// ---------------------------------------
function addNumber(value) {
  numberBank.push(Number(value));
  render();
}

// -----------------------------------------------------
// [STATE LOGIC] Sort ONE number from bank -> odd/even
// -----------------------------------------------------
function sortOne() {
  const first = numberBank.shift();
  if (first === undefined) return;

  if (first % 2 === 0) evenNumbers.push(first);
  else oddNumbers.push(first);

  render();
}

// ⭐ [STATE LOGIC] Sort ALL numbers from bank -> odd/even
function sortAll() {
  while (numberBank.length > 0) {
    const first = numberBank.shift();
    if (first % 2 === 0) evenNumbers.push(first);
    else oddNumbers.push(first);
  }
  render();
}

// ---------------------------------------
// [COMPONENT] Display the Even Numbers
// ---------------------------------------
function EvenNumbers() {
  const $div = document.createElement("div");
  $div.id = "EvenNumbers";
  $div.textContent = evenNumbers.join(", ");
  return $div;
}

// --------------------------------------
// [COMPONENT] Display the Odd Numbers
// --------------------------------------
function OddNumbers() {
  const $div = document.createElement("div");
  $div.id = "OddNumbers";
  $div.textContent = oddNumbers.join(", ");
  return $div;
}

// ⭐ [COMPONENT] Buttons: Sort 1 and Sort All (DOM only)
function SortControls() {
  const $div = document.createElement("div");
  $div.id = "controls";

  const $sortOneBtn = document.createElement("button");
  $sortOneBtn.type = "button";
  $sortOneBtn.textContent = "Sort 1";
  $sortOneBtn.addEventListener("click", sortOne);

  const $sortAllBtn = document.createElement("button");
  $sortAllBtn.type = "button";
  $sortAllBtn.textContent = "Sort All";
  $sortAllBtn.addEventListener("click", sortAll);

  $div.append($sortOneBtn, $sortAllBtn);
  return $div;
}

// --------------------------------------
// [COMPONENT] Form: user adds a number
// --------------------------------------
function NumberBankForm() {
  const $form = document.createElement("form");
  $form.id = "form"; // so it can replace the placeholder with the same id

  $form.innerHTML = `
    <label>
      Add a Number to the Bank!
      <input name="number" />
    </label>
    <button type="submit">+</button>
  `;

  // Event listener changes STATE, then render() happens via addNumber()
  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = $form.elements.number.value;
    addNumber(value);
    $form.reset();
  });

  return $form;
}

// ----------------------------
// ⭐ [RENDER] Mount the whole UI
// ----------------------------
function render() {
  const $app = document.querySelector("#app");

  // Skeleton (placeholders)
  $app.innerHTML = `
    <h1>Organizing Numbers</h1>

    <div id="form"></div>
    <div id="controls"></div>

    <h2>Number Bank</h2>
    <div id="bank"></div>

    <h2>Odd Numbers</h2>
    <div id="OddNumbers"></div>

    <h2>Even Numbers</h2>
    <div id="EvenNumbers"></div>
  `;

  // Mount components into placeholders
  $app.querySelector("#form").replaceWith(NumberBankForm());
  $app.querySelector("#controls").replaceWith(SortControls());

  // Bank display (simple text for now)
  $app.querySelector("#bank").textContent = numberBank.join(", ");

  // Mount odd/even displays
  $app.querySelector("#OddNumbers").replaceWith(OddNumbers());
  $app.querySelector("#EvenNumbers").replaceWith(EvenNumbers());
}

// ⭐ Initial render (so you see the UI immediately)
render();


//******* LOGIC FOR UNDO LAST STEP BUTTON AND ALSO LOGIC FOR RESET*****

// // =========================================================
// // ODDS & EVENS — Vanilla JS App
// // Architecture: State → Logic → Components → Render
// // =========================================================


// // ---------------------------------------------------------
// // [STATE] — These variables hold the app's data
// // ---------------------------------------------------------
// let numberBank = [];     // Numbers waiting to be sorted
// let oddNumbers = [];     // Sorted odd numbers
// let evenNumbers = [];   // Sorted even numbers

// let history = [];        // Stores previous states for Undo


// // ---------------------------------------------------------
// // [STATE HELPERS] — Save / restore previous state (Undo)
// // ---------------------------------------------------------
// function saveHistory() {
//   history.push({
//     numberBank: [...numberBank],
//     oddNumbers: [...oddNumbers],
//     evenNumbers: [...evenNumbers],
//   });
// }

// function undoLastStep() {
//   const previous = history.pop();
//   if (!previous) return;

//   numberBank = previous.numberBank;
//   oddNumbers = previous.oddNumbers;
//   evenNumbers = previous.evenNumbers;

//   render();
// }

// function resetAll() {
//   saveHistory(); // allow reset to be undone
//   numberBank = [];
//   oddNumbers = [];
//   evenNumbers = [];
//   history = [];
//   render();
// }


// // ---------------------------------------------------------
// // [STATE LOGIC] — Functions that change state
// // ---------------------------------------------------------
// function addNumber(value) {
//   saveHistory();
//   numberBank.push(Number(value));
//   render();
// }

// function sortOne() {
//   if (numberBank.length === 0) return;

//   saveHistory();
//   const first = numberBank.shift();

//   if (first % 2 === 0) {
//     evenNumbers.push(first);
//   } else {
//     oddNumbers.push(first);
//   }

//   render();
// }

// function sortAll() {
//   if (numberBank.length === 0) return;

//   saveHistory();
//   while (numberBank.length > 0) {
//     const first = numberBank.shift();
//     if (first % 2 === 0) {
//       evenNumbers.push(first);
//     } else {
//       oddNumbers.push(first);
//     }
//   }

//   render();
// }


// // ---------------------------------------------------------
// // [COMPONENT] — Form to add numbers to the bank
// // ---------------------------------------------------------
// function NumberBankForm() {
//   const $form = document.createElement("form");
//   $form.id = "form";

//   $form.innerHTML = `
//     <label>
//       Add a Number to the Bank:
//       <input name="number" />
//     </label>
//     <button type="submit">+</button>
//   `;

//   // Event listener modifies STATE only
//   $form.addEventListener("submit", (event) => {
//     event.preventDefault();
//     const value = $form.elements.number.value;
//     addNumber(value);
//     $form.reset();
//   });

//   return $form;
// }


// // ---------------------------------------------------------
// // [COMPONENT] — Buttons that trigger sorting & reset actions
// // ---------------------------------------------------------
// function SortControls() {
//   const $div = document.createElement("div");
//   $div.id = "controls";

//   const $sortOneBtn = document.createElement("button");
//   $sortOneBtn.type = "button";
//   $sortOneBtn.textContent = "Sort 1";
//   $sortOneBtn.addEventListener("click", sortOne);

//   const $sortAllBtn = document.createElement("button");
//   $sortAllBtn.type = "button";
//   $sortAllBtn.textContent = "Sort All";
//   $sortAllBtn.addEventListener("click", sortAll);

//   const $undoBtn = document.createElement("button");
//   $undoBtn.type = "button";
//   $undoBtn.textContent = "Undo";
//   $undoBtn.addEventListener("click", undoLastStep);

//   const $resetBtn = document.createElement("button");
//   $resetBtn.type = "button";
//   $resetBtn.textContent = "Reset";
//   $resetBtn.addEventListener("click", resetAll);

//   $div.append($sortOneBtn, $sortAllBtn, $undoBtn, $resetBtn);
//   return $div;
// }


// // ---------------------------------------------------------
// // [COMPONENT] — Display Odd Numbers
// // ---------------------------------------------------------
// function OddNumbers() {
//   const $div = document.createElement("div");
//   $div.id = "OddNumbers";
//   $div.textContent = oddNumbers.join(", ");
//   return $div;
// }


// // ---------------------------------------------------------
// // [COMPONENT] — Display Even Numbers
// // ---------------------------------------------------------
// function EvenNumbers() {
//   const $div = document.createElement("div");
//   $div.id = "EvenNumbers";
//   $div.textContent = evenNumbers.join(", ");
//   return $div;
// }


// // ---------------------------------------------------------
// // [RENDER] — Build page shell and mount components
// // ---------------------------------------------------------
// function render() {
//   const $app = document.querySelector("#app");

//   // Page skeleton (placeholders only)
//   $app.innerHTML = `
//     <h1>Organizing Numbers</h1>

//     <div id="form"></div>
//     <div id="controls"></div>

//     <h2>Number Bank</h2>
//     <div id="bank"></div>

//     <h2>Odd Numbers</h2>
//     <div id="OddNumbers"></div>

//     <h2>Even Numbers</h2>
//     <div id="EvenNumbers"></div>
//   `;

//   // Mount components into placeholders
//   $app.querySelector("#form").replaceWith(NumberBankForm());
//   $app.querySelector("#controls").replaceWith(SortControls());

//   // Render number bank
//   $app.querySelector("#bank").textContent = numberBank.join(", ");

//   // Render odd / even lists
//   $app.querySelector("#OddNumbers").replaceWith(OddNumbers());
//   $app.querySelector("#EvenNumbers").replaceWith(EvenNumbers());
// }


// // ---------------------------------------------------------
// // [BOOTSTRAP] — Initial render
// // ---------------------------------------------------------
// render();
