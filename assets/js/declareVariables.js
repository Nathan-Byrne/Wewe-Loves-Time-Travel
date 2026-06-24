console.log("declareVariables File Running");

//localStorage.clear();

// Get the Context of the Canvas (also get other important variables for canvas)
let gameCanvas = document.getElementById("gameCanvasScreen");
let mainForm = document.forms["nameForm"];
if (localStorage.getItem("playerName") == undefined)
{
	gameCanvas.style.display = "none";
	mainForm.style.display = "block";
}
else
{
	gameCanvas.style.display = "block";
	mainForm.style.display = "none";
}
let context = gameCanvas.getContext("2d");
let canvasWidth = 1200;
let canvasHeight = 700;

// Variables for Local Storage
let levelPicker = -1; // Tells the Program what level the Player is on (-1 means Main Menu)
// Declare Health Values outside the GameObjectPlayer() as it prevents multiple healths being made
let playerCurrentHP = 4; // Health
let playerMaxHP = 4; // Max Health
let musicStatus = true;
let sfxStatus = true;
let debugStatus = false;

let loopSize = -1; // Finds which GameObject has more Objects is inside it and used that length for "for loops" to avoid Index Errors
let interactLoopSize = 0;
let stateLoopSize = 0;

// Audio
let gameOverMusic = new Audio("assets/audio/GameOver(037).ogg"); //
let hurtSFX = new Audio("assets/audio/Hurt(033).ogg"); //
let hurt2SFX = new Audio("assets/audio/Hurt(010).ogg"); //
let gameplayMusic = new Audio("assets/audio/Intro(129).ogg"); //
let gameplay2Music = new Audio("assets/audio/Intro(131).ogg"); //
let levelCompleteSFX = new Audio("assets/audio/LevelComplete(130).ogg"); //
let mainMenuMusic = new Audio("assets/audio/MainMenu(138).ogg");
let movementSFX = new Audio("assets/audio/Move(045).ogg"); //
let movement2SFX = new Audio("assets/audio/Move(047).ogg"); //
let optionToggle = new Audio("assets/audio/OptionSound(142).ogg"); //
let rewindSFX = new Audio("assets/audio/Rewind(042).ogg"); 
let rewind2SFX = new Audio("assets/audio/Rewind(132).ogg"); 
let undoSFX = new Audio("assets/audio/Undo(022).ogg"); //
let undo2SFX = new Audio("assets/audio/Undo(035).ogg"); //