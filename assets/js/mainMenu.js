console.log("mainMenu File Running");

// Console Log the Screen Size
console.log("Screen Width: " + window.innerWidth + "\nScreen Height: " + window.innerHeight)

/*
// Get the Context of the Canvas (also get other important variables for canvas)
let gameCanvas = document.getElementById("gameCanvasScreen");
let context = gameCanvas.getContext("2d");
let canvasWidth = 1200;
let canvasHeight = 700;
*/

let choiceMenuXPos = 50;
let tutorialStatus = false;
let tutorialPageNum = 0;

context.font = "25px Arial";

// ===================================================================================

function updateMainMenu()
{
	// Play Sound
	if (musicStatus == true && localStorage.getItem("playerName") != undefined)
	{
		//mainMenuMusic.play();
	}
	
	if (mainMenuCooldown == false && playerInput.action != "None")
	{
		// Main Menu
		switch(playerInput.action)
		{
		case "A":
			if (tutorialStatus == false)
			{
					if (choiceMenuXPos <= 50)
					choiceMenuXPos = 650; // Loops to the Right Side
				else
					choiceMenuXPos -= 600;
			}
			else
			{
				if (tutorialPageNum != 0)
					tutorialPageNum--; // Go back one Page
			}
			break;
			
		case "D":
			if (tutorialStatus == false)
			{
				if (choiceMenuXPos >= 600)
					choiceMenuXPos = 50; // Loops to the left side
				else
					choiceMenuXPos += 600;
			}
			else
			{
				if (tutorialPageNum != 4)
					tutorialPageNum++; // Go ahead one Page
			}
			break;
			
		case "Enter":
			if (choiceMenuXPos == 50) // Start Game
			{
				levelPicker++; // Temp, only increase levelPicker by 1
				levelGen(); // Make First Level
				// Save Players new Save
				localStorage.setItem("level", levelPicker); 
				localStorage.setItem("hp", playerCurrentHP);
				localStorage.setItem("maxHP", playerMaxHP);
			}
			else // Open Tutorial
				tutorialStatus = true;
			break;
			
		case "Esc":
			if (tutorialStatus == true)
			{
				tutorialStatus = false; // Disable Tutorial Screen
				tutorialPageNum = 0;
			}
		default:
			break;
		}
		
		mainMenuCooldown = true; // Disable Key Inputs
	}
}

function drawMainMenu()
{
	// Main Menu Title
	context.fillText("Main Menu", 300, 200);
	context.fillText("Start Game", 100, 100);
	context.fillText("Delete Saved Game", 100, 100);
}

