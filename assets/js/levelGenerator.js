console.log("levelGenerator File Running");

// Variables for Placing and Drawing Objects
let xPos;
let yPos;
let tag;
let ssPosX;
let ssPosY;

// Game Over boolean
let gameOverStatus = false;

// Player Position (Center Pos) + Other Player Variables
function GameObjectPlayer(spritesheet, x ,y ,size, dir, cooldown)
{
	this.spritesheet = spritesheet;
	this.playerPosX = x;
	this.playerPosY = y;
	this.playerSize = size;
	this.playerDirection = dir;
	this.playerMovementCooldown = cooldown;
	this.playerCanMove = true; // By default this is true
	this.playerWin = false; // By default this is false
	this.playerHot = false; // By default this is false
	this.playerMelt = false; // By default this is false
}

let mainPlayer;
// let mainPlayer = new GameObjectPlayer(playerSprites, 25, 25, 50, "None", -1);

// Game Object for "Interactables"
function GameObjectInteractable(spritesheet, x, y, size, ssPosX, ssPosY, tag)
{
	this.interactableSpritesheet = spritesheet;
	this.interactablePosX = x;
	this.interactablePosY = y;
	this.interactableSize = size;
	this.interactablePush = false; // By Default this is false
	this.interactableSSPosX = ssPosX; // 0, 192 (Not finished)
	this.interactableSSPosY = ssPosY; // 0, 64, 128, 192, (Not finished)
	this.interactableTag = tag;
	this.interactableCollision = false; // By Default this is false
	this.interactableWin = false; // By Default this is false
	this.interactableHot = false; // By Default this is false
	this.interactableMelt = false; // By Default this is false
}

let interactableObjArray = [];

// Game Object for "Statements"
function GameObjectStatement(spritesheet, x, y, size, tag, ssPosX, ssPosY)
{
	this.statementSpritesheet = spritesheet;
	this.statementPosX = x;
	this.statementPosY = y;
	this.statementSize = size;
	// Statements can always be pushed unless there is something Non-Pushable in front of it
	this.statementTag = tag; // What commands this statement can access
	this.statementSSPosX = ssPosX; // 0, 192, 384, 576,
	this.statementSSPosY = ssPosY; // 0, 64, 128, 192, 
	this.statementWin = false; // By Default this is False
}

let statementObjArray = [];

levelGen(); // Call Straight Away

function levelGen()
{
	interactLoopSize = interactableObjArray.length;
	stateLoopSize = statementObjArray.length;
	// Delete Previous Objects
	for (let i=0;i<interactLoopSize;i++)
	{
		interactableObjArray.pop();
	}
	for (let i=0;i<stateLoopSize;i++)
	{
		statementObjArray.pop();
	}
	
	// Make Level Depending on what is Picked
switch (levelPicker)
{
case 0: // Small Tutorial Level 
	mainPlayer = new GameObjectPlayer(playerSprites, 425, 375, 50, "None", -1); // Make Player
	
	// Make Interactables
	xPos = 225;
	yPos = 225;
	for (let i=0;i<38;i++)
	{
		// Make Walls
		if (i<36)
		{
			if (i<11)
				xPos += 50;
			else if (i<17 || i == 33 || i == 35)
				yPos += 50;
			else if (i<27)
				xPos -= 50;
			else if (i<32)
				yPos -= 50;
			else if (i == 32)
			{
				xPos = 575;
				yPos = 275;
			}
			else
				yPos += 100;
			
			// Additional Information
			additionalInfo("wall", 0, 0)
		}
		else if (i == 36) // Make Steel Block
		{
			yPos -= 100;
			// Additional Information
			additionalInfo("steel", 0, 128)
		}
		else // Make Smile Face 
		{
			xPos += 100;	
			// Additional Information
			additionalInfo("smile", 192, 0)
		}
		interactableObjArray[i] = new GameObjectInteractable(interactableSprites, xPos, yPos, 50, ssPosX, ssPosY, tag);
	}
	
	// Make Statements
	for (let i=0;i<9;i++)
	{
		// Make "is" Statements
		if (i<3)
		{
			if (i == 0)
			{
				xPos = 425;
				yPos = 275;
			}
			else if (i == 1)
			{
				xPos = 225;
				yPos = 375;
			}
			else
			{
				xPos = 725;
			}
			// Additional Information
			additionalInfo("is", 576, 0)
		}
		else if (i == 3) // Make "smile" Statement
		{
			yPos -= 50;
			additionalInfo("smile", 576, 192)
		}
		else if (i == 4) // Make "win" Statement
		{
			yPos += 100;
			additionalInfo("win", 192, 128)
		}
		else if (i == 5) // Make "stop" Statement
		{
			xPos -= 500;
			additionalInfo("stop", 576, 64)
		}
		else if (i == 6)
		{
			yPos -= 100;
			additionalInfo("steel", 192, 192)
		}
		else if (i == 7)
		{
			xPos += 150;
			yPos -= 50;
			additionalInfo("wewe", 0, 128)
		}
		else 
		{
			xPos += 100;
			additionalInfo("you", 384, 128)
		}
		
		statementObjArray[i] = new GameObjectStatement(statementSprites, xPos, yPos, 50, tag, ssPosX, ssPosY);
	}
	break;

case 1: // Hot and Cold Maze
	mainPlayer = new GameObjectPlayer(playerSprites, 325, 475, 50, "None", -1); // Make Player
	
	// Make Interactables
	xPos = 175;
	yPos = 125;
	for (let i=0;i<107;i++)
	{
		if (i<52)
		{
			if (i<16)
			{
				if (i == 1)
				{
					xPos += 50;
				}
				xPos += 50;
			}
			else if (i<24 || i == 48 || i == 51)
			{
				if (i == 18 || i == 51)
				{
					yPos += 50;
				}
				else if (i == 48)
				{
					yPos += 150;
				}
				yPos += 50;
			}
			else if (i<40)
			{
				xPos -= 50;
			}
			else if (i<47)
			{
				yPos -= 50;
			}
			else if (i == 47)
			{
				xPos = 1075;
				yPos = 125;
			}
			else if (i == 49)
			{
				xPos += 100;
				yPos -= 50;
			}
			else if (i == 50)
			{
				xPos = 975;
				yPos = 225;
			}
			additionalInfo("wall", 0, 0);
		}
		else if (i == 52) // Make Smile Interactable
		{
			xPos = 975;
			yPos = 525;
			additionalInfo("smile", 192, 0);
		}
		else if (i == 53) // Make Lava Interactable
		{
			xPos = 75;
			yPos = 175;
			additionalInfo("lava", 0, 192);
		}
		else if (i < 81) // Make Ice Blocks
		{
			if (i == 54)
			{
				xPos = 325;
				yPos = 175;
			}
			else if ((i > 54 && i < 61) 
						|| (i > 61 && i < 68) 
						|| ( i > 68 && i < 75) || i > 75)
				xPos += 100;
			else
			{
				xPos -= 600;
				yPos += 100;
				if (i == 75)
					xPos += 100;
			}
			additionalInfo("ice", 0, 64);
		}
		else // Make Steel Blocks
		{
			if (i == 81)
			{
				xPos = 325;
				yPos = 225;
			}
			else if ((i > 81 && i < 88) 
						|| (i > 88 && i < 95) 
						|| (i > 95 && i < 101)
						|| (i > 101 && i < 107))
				xPos += 100;
			else
			{
				xPos -= 500;
				yPos += 100;
				if (i == 88)
					xPos -= 100;
			}
			additionalInfo("steel", 0, 128);
		}
		interactableObjArray[i] = new GameObjectInteractable(interactableSprites, xPos, yPos, 50, ssPosX, ssPosY, tag);
	}
	// Make Statements
	for (let i=0;i<1;i++)
	{
		
	}
	
	// Rough Work
	statementObjArray[0] = new GameObjectStatement(statementSprites, 225, 175, 50, "win", 192, 128);
	statementObjArray[1] = new GameObjectStatement(statementSprites, 175, 125, 50, "is", 576, 0);
	statementObjArray[2] = new GameObjectStatement(statementSprites, 175, 75, 50, "smile", 576, 192);
	statementObjArray[3] = new GameObjectStatement(statementSprites, 175, 175, 50, "hot", 384, 0);
	statementObjArray[4] = new GameObjectStatement(statementSprites, 125, 125, 50, "is", 576, 0);
	statementObjArray[5] = new GameObjectStatement(statementSprites, 125, 75, 50, "ice", 0, 192);
	statementObjArray[6] = new GameObjectStatement(statementSprites, 275, 175, 50, "hot", 384, 0);
	statementObjArray[7] = new GameObjectStatement(statementSprites, 275, 125, 50, "is", 576, 0);
	statementObjArray[8] = new GameObjectStatement(statementSprites, 275, 75, 50, "steel", 192, 192);
	statementObjArray[9] = new GameObjectStatement(statementSprites, 1075, 175, 50, "lava", 384, 192);
	statementObjArray[10] = new GameObjectStatement(statementSprites, 1075, 225, 50, "is", 576, 0);
	statementObjArray[11] = new GameObjectStatement(statementSprites, 1075, 275, 50, "stop", 576, 64);
	statementObjArray[12] = new GameObjectStatement(statementSprites, 25, 575, 50, "wewe", 0, 128);
	statementObjArray[13] = new GameObjectStatement(statementSprites, 75, 575, 50, "is", 576, 0);
	statementObjArray[14] = new GameObjectStatement(statementSprites, 125, 575, 50, "you", 384, 128);
	statementObjArray[15] = new GameObjectStatement(statementSprites, 1025, 275, 50, "is", 576, 0);
	statementObjArray[16] = new GameObjectStatement(statementSprites, 975, 275, 50, "wall", 576, 128);
	statementObjArray[17] = new GameObjectStatement(statementSprites, 625, 625, 50, "healthy", 192, 0);
	statementObjArray[18] = new GameObjectStatement(statementSprites, 25, 625, 50, "is", 576, 0);
	statementObjArray[19] = new GameObjectStatement(statementSprites, 25, 675, 50, "melt", 192, 64);
	statementObjArray[20] = new GameObjectStatement(statementSprites, 1125, 225, 50, "wewe", 0, 128);
	break;

case 2: // Push Level
	mainPlayer = new GameObjectPlayer(playerSprites, 75, 375, 50, "None", -1); // Make Player
	
	// Make Interactables
	xPos = -25;
	yPos = 225; 
	
	for (let i=0;i<72;i++)
	{
		if (i<25) // Make Wall Interactables
		{
			if (i<10)
				xPos += 50;
			else if (i<16)
				yPos += 50;
			else
				xPos -= 50;
			additionalInfo("wall", 0, 0);
		}
		else if (i<58) // Make Ice Interactables
		{
			if (i<37)
			{
				if (i==25)
				{
					yPos -= 400;
					xPos -= 50;
				}
				xPos += 50;
			}
			else if (i<47)
				yPos += 50;
			else
				xPos -= 50;
			additionalInfo("ice", 0, 64);
		}
		else
		{
			if (i == 58)
			{
				xPos = 825;
				yPos = 25;
			}
			else
				yPos += 50;
			additionalInfo("steel", 0, 128);
		}
		interactableObjArray[i] = new GameObjectInteractable(interactableSprites, xPos, yPos, 50, ssPosX, ssPosY, tag);
	}
	
	// Make Statements
	for (let i=0;i<statementObjArray.length;i++)
	{
	}
	
	// Rough Work
	statementObjArray[0] = new GameObjectStatement(statementSprites, 1075, 575, 50, "wewe", 0, 128);
	statementObjArray[1] = new GameObjectStatement(statementSprites, 1125, 575, 50, "is", 576, 0);
	statementObjArray[2] = new GameObjectStatement(statementSprites, 1175, 575, 50, "you", 384, 128);
	statementObjArray[3] = new GameObjectStatement(statementSprites, 325, 375, 50, "wall", 576, 128);
	statementObjArray[4] = new GameObjectStatement(statementSprites, 225, 375, 50, "is", 576, 0);
	statementObjArray[5] = new GameObjectStatement(statementSprites, 125, 375, 50, "push", 384, 64);
	statementObjArray[6] = new GameObjectStatement(statementSprites, 625, 425, 50, "hot", 384, 0);
	statementObjArray[7] = new GameObjectStatement(statementSprites, 625, 375, 50, "is", 576, 0);
	statementObjArray[8] = new GameObjectStatement(statementSprites, 625, 325, 50, "ice", 0, 192);
	statementObjArray[9] = new GameObjectStatement(statementSprites, 1075, 625, 50, "is", 576, 0);
	statementObjArray[10] = new GameObjectStatement(statementSprites, 1075, 675, 50, "melt", 192, 64);
	statementObjArray[11] = new GameObjectStatement(statementSprites, 975, 425, 50, "stop", 576, 64);
	statementObjArray[12] = new GameObjectStatement(statementSprites, 875, 375, 50, "is", 576, 0);
	statementObjArray[13] = new GameObjectStatement(statementSprites, 875, 325, 50, "steel", 192, 192);
	statementObjArray[14] = new GameObjectStatement(statementSprites, 925, 325, 50, "is", 576, 0);
	statementObjArray[15] = new GameObjectStatement(statementSprites, 975, 325, 50, "melt", 192, 64);
	statementObjArray[16] = new GameObjectStatement(statementSprites, 425, 375, 50, "is", 576, 0);
	statementObjArray[17] = new GameObjectStatement(statementSprites, 1025, 375, 50, "smile", 576, 192);
	statementObjArray[18] = new GameObjectStatement(statementSprites, 1075, 375, 50, "is", 576, 0);
	statementObjArray[19] = new GameObjectStatement(statementSprites, 1125, 375, 50, "win", 192, 128);
	break;
	
case 3: // Game Completed Level
	mainPlayer = new GameObjectPlayer(playerSprites, 175, 125, 50, "None", -1); // Make Player
	
	// Make Interactables
	xPos = 75;
	yPos = 75; 
	
	for (let i=0;i<72;i++)
	{
		// Make Walls Interactables
		if (i<51)
		{
			if (i<4 || (i>11 && i<14) || (i>14 && i<21) 
				|| (i>34 && i<41))
				yPos += 50;
			else if (i<8 || (i>=21 && i<25) || (i>=41 && i<45))
				xPos += 50;
			else if (i<11 || (i>=25 && i<31) || (i>=45 && i<51))
				yPos -= 50;
			else if ((i>=31 && i<34))
				xPos -= 50;
			else if (i==11)
			{
				xPos -= 100;
				yPos += 200;
			}
			else if (i==14)
			{
				xPos += 200;
				yPos -= 300;
			}
			else
				xPos += 250;
			
			additionalInfo("wall", 0, 0);
		}
		else // Make Steel Interactables
		{
			if (i==51)
			{
				xPos = 525;
				yPos = 525;
			}
			else if (i==52 || (i>53 && i<55) || (i>55 && i<57)
				|| (i>57 && i<60) || (i>60 && i<63) || (i>63 && i<66))
				yPos += 50;
			else if (i==53 || i==55 || i==57 || i==60 || i==63)
			{
				xPos += 100;
				yPos -= 50;
				if (i>57)
					yPos -= 50;
			}
			else if (i==66)
			{
				xPos = 975;
				yPos = 525;
			}
			else
				if (i==67)
				{
					xPos = 525;
					yPos += 100;
				}
				else
					xPos += 50;
					
			additionalInfo("steel", 0, 128);
		}
		interactableObjArray[i] = new GameObjectInteractable(interactableSprites, xPos, yPos, 50, ssPosX, ssPosY, tag);
	}
	
	// Make Statements
	statementObjArray[0] = new GameObjectStatement(statementSprites, 125, 225, 50, "wewe", 0, 128);
	statementObjArray[1] = new GameObjectStatement(statementSprites, 175, 225, 50, "is", 576, 0);
	statementObjArray[2] = new GameObjectStatement(statementSprites, 225, 225, 50, "you", 384, 128);
	statementObjArray[3] = new GameObjectStatement(statementSprites, 475, 275, 50, "win", 192, 128);
	statementObjArray[4] = new GameObjectStatement(statementSprites, 725, 275, 50, "wall", 576, 128);
	statementObjArray[5] = new GameObjectStatement(statementSprites, 775, 275, 50, "is", 576, 0);
	statementObjArray[6] = new GameObjectStatement(statementSprites, 825, 275, 50, "stop", 576, 64);
	statementObjArray[7] = new GameObjectStatement(statementSprites, 825, 325, 50, "push", 384, 64);
	break;
default:
	mainPlayer = new GameObjectPlayer(playerSprites, 25, 25, 50, "None", -1); // Make Default Player
	break;
}

// Continue Variables for Collision
if (interactableObjArray.length >= statementObjArray.length)
{
	loopSize = interactableObjArray.length;
}
else
{
	loopSize = statementObjArray.length;
}

	
}

function additionalInfo(t_tag, t_xPos, t_yPos)
{
	tag = t_tag;
	ssPosX = t_xPos;
	ssPosY = t_yPos;
}

function gameOverPopup()
{
	console.log("GAME OVER");
	
	// Play Sound
	if (sfxStatus == true)
	{
		if (playerCurrentHP - 1 > 0)
		{
			if (Math.floor(Math.random() * 2) == 0)
				hurtSFX.play();
			else
				hurt2SFX.play();
		}
	}
	if (musicStatus == true)
	{
		if (playerCurrentHP - 1 <= 0)
			gameOverMusic.play()
	}
	
	// Save Data
	if (localStorage.getItem("hp") == playerCurrentHP)
	{
		localStorage.setItem("hp", playerCurrentHP - 1);
	}
	if (localStorage.getItem("maxHP") != playerMaxHP)
	{
		localStorage.setItem("maxHP", playerMaxHP);
	}
	
	if (playerInput.action == "Enter")
	{
		if (playerCurrentHP - 1 > 0) // Retry
		{
			playerCurrentHP--; // Lose one Life
			levelGen(); // Restart Level 
		}
		else // Back to Main Menu
		{
			localStorage.clear();
			levelPicker = -1; // Return back to Main Menu
			// Reset HP
			playerCurrentHP = 4;
			playerMaxHP = 4;
		}
		gameOverStatus = false; // Disable Game Over Screen
		mainMenuCooldown = true; // Disable Key Inputs
		rewindTimeCooldown = 5; // Reset Rewind Move
	}
}