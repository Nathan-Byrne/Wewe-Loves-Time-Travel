console.log("pauseMenu File Running");

// Variables for Pause Menu
let choiceYPos = 200;

function pauseMenuDisplay()
{
	// Display Pause Menu Background
	context.fillStyle = "rgba(0, 0, 0, 0.7)";
	context.fillRect(0, 0, canvasWidth, canvasHeight);
	
	// Display Small Pause Menu
	context.fillStyle = "black";
	context.fillRect(300, 100, 600, 500);
	context.fillStyle = "rgba(211, 211, 211, 0.7)";
	context.fillRect(325, choiceYPos, 550, 75);
	
	// Display Pause Text
	context.fillStyle = "white";
	context.fillText("Paused", 525, 150);
	if (musicStatus == true)
		context.fillText("Music:           Enabled", 375, 250);
	else
		context.fillText("Music:           Disabled", 375, 250);
	if (sfxStatus == true)
		context.fillText("SFX:             Enabled", 375, 350);
	else
		context.fillText("SFX:             Disabled", 375, 350);
	if (debugStatus == true)
		context.fillText("Debug:          Enabled", 375, 450);
	else
		context.fillText("Debug:          Disabled", 375, 450);
}

function pauseMenu()
{
	// Add / Remove Pause Menu
	if (playerInput.action == "Esc" && pauseGameCooldown == false)
	{
		if (pauseGameStatus == false)
		{
			console.log("Game has been Paused");
			pauseGameStatus = true; // Pause Menu Enabled
		}
		else
		{
			console.log("Game has been Unpaused");
			pauseGameStatus = false; // Pause Menu Disable
		}
		pauseGameCooldown = true; // Escape will not trigger again 
	}
	
	// Pause Menu Controls
	switch(playerInput.action)
	{
	case "W": // Move Up
		console.log("Pause Move Up");
		if (choiceYPos < 201)
			choiceYPos = 400; // Reset to Bottom Option
		else
			choiceYPos -= 100; // Move up one Option
		break;
		
	case "S": // Move Down
		console.log("Pause Move Down");
		if (choiceYPos > 399)
			choiceYPos = 200; // Reset to Top Option
		else
			choiceYPos += 100; // Move down one Option
		break;
				
	case "Enter": // Select Choice
		console.log("Pause Enter");
		if (choiceYPos == 200)
		{
			if (musicStatus == true)
				musicStatus = false;
			else
			{
				musicStatus = true;
				optionToggle.play();
			}
			localStorage.setItem("optMusic", musicStatus);
		}
		else if (choiceYPos == 300)
		{
			if (sfxStatus == true)
				sfxStatus = false;
			else
			{
				sfxStatus = true;
				optionToggle.play();
			}
			localStorage.setItem("optSFX", sfxStatus);
		}
		else
		{
			if (debugStatus == true)
				debugStatus = false;
			else
				debugStatus = true;
			localStorage.setItem("optDebug", debugStatus);
		}
		break;
	}
}