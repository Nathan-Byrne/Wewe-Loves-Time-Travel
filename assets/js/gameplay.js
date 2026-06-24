console.log("gameplay File Running");

/* Current TO-TO List:

	Add "if statements" inside the switch for boxMovement()
	Add loops for box movement in the player movement
	Create function for moving boxes to remove repeated code
	Create function inside boxMovement() for updating "initiallyPushed[]" variables as it's repeated a lot
	Change t_direction to playerDirection in boxCollision()
*/

// ===============================================================================

// 						Declared Varables

// Display Example Movement Grid on Canvas (Variables)
let gridX = 0;
let gridY = 0;
const gridWidth = 50;
const gridHeight = 50;
// Variables to Help with Box Collision
let savedIndex = [-1, -1, -1]; // Stores the Indexes of Moveable Blocks
let initiallyPushed = [-1, -1, -1, -1, -1, -1, -1, -1]; // Stores the last Player/ Object to the next tested Object for Pushing
let singleGridLength = 0;
//let loopSize = -1; // Finds which GameObject has more Objects is inside it and used that length for "for loops" to avoid Index Errors
// Variables to Help with Commands
let levelWin = false; // Bool to check if the Player has beaten the current Level

let rewindTimeCooldown = 5; // Cooldown for Rewinding Time
let rewindPositions = [0,0,0,0,0,0,0,0,0,0]; // Storing Past Positions
let rewindBarWidth = 0;
let redoStatus = false; // Checks if the Gameplay can be Restarted

let pauseGameStatus = false; // Checks if the Gameplay has been Paused
let pauseGameCooldown = false; // Cooldown that prevents spam Inputs

let healStatus = false; // Tells the program when the player can heal
let mainMenuCooldown = false;

let dPadGameOver = false;

// Variable to Store the current Object the Player is Controlling (Defaulted to the main character)
let controlledObject = "wewe";

// ===============================================================================
// 							Keyboard Input from Player

let playerInput = new PlayerInput("None"); // Player input is defaulted to "None"
//let dPadInput = new DPadInput("None");

function PlayerInput(input)
{
	this.action = input; // Holds the Player's input
}

function DPadInput(input)
{
	this.action = input;
}

// Checks what Key was Pressed
function input(event)
{
	console.log("Key Event: " + event.type);
	if (event.type === "keydown")
	{
		switch(event.key) // PlayerInput gets a new Action (change to if statments)
		{
		// WASD are Movement Keys for the Player
		case "W":
			playerInput = new PlayerInput("W");
			console.log("Key Pressed: W");
			break;
			
		case "A":
			playerInput = new PlayerInput("A");
			console.log("Key Pressed: A");
			break;
			
		case "S":
			playerInput = new PlayerInput("S");
			console.log("Key Pressed: S");
			break;
			
		case "D":
			playerInput = new PlayerInput("D");
			console.log("Key Pressed: D");
			break;
			
		case "w":
			playerInput = new PlayerInput("W");
			console.log("Key Pressed: W");
			break;
			
		case "a":
			playerInput = new PlayerInput("A");
			console.log("Key Pressed: A");
			break;
			
		case "s":
			playerInput = new PlayerInput("S");
			console.log("Key Pressed: S");
			break;
			
		case "d":
			playerInput = new PlayerInput("D");
			console.log("Key Pressed: D");
			break;
			
			// Other Moves
			
		case " ":
			playerInput = new PlayerInput("Space");
			console.log("Key Pressed: Space");
			break;
			
		case "R":
			playerInput = new PlayerInput("R");
			console.log("Key Pressed: R")
			break;
			
		case "r":
			playerInput = new PlayerInput("R");
			console.log("Key Pressed: R")
			break;
			
			// Pause Only
			
		case "Escape":
			playerInput = new PlayerInput("Esc");
			console.log("Key Pressed: Escape");
			break;
			
		case "Enter":
			playerInput = new PlayerInput("Enter");
			console.log("Key Pressed: Enter");
			break;
			
		default:
			playerInput = new PlayerInput("None"); // Default to "None"
			console.log("Key not Recognised");
			break;
		}
	}
	else
	{
		mainPlayer.playerDirection = "None";
		playerInput = new PlayerInput("None"); // Triggers on Key Release
		pauseGameCooldown = false;
		redoStatus = false;
		mainMenuCooldown = false;; 
	}
}

// ===============================================================================
//									D-Pad Functionality

let keyPress = "None";

let yellowButton = document.getElementsByClassName("yellow")[0];
let blueButton = document.getElementsByClassName("blue")[0];
let redButton = document.getElementsByClassName("red")[0];
let greenButton = document.getElementsByClassName("green")[0];
let undoButton = document.getElementsByClassName("undo")[0];
let restartButton = document.getElementsByClassName("restart")[0];
let pauseButton = document.getElementsByClassName("pause")[0];

yellowButton.addEventListener("touchstart", clickDpadYellow);
blueButton.addEventListener("touchstart", clickDpadBlue);
redButton.addEventListener("touchstart", clickDpadRed);
greenButton.addEventListener("touchstart", clickDpadGreen);
undoButton.addEventListener("touchstart", clickDpadOrangeU);
restartButton.addEventListener("touchstart", clickDpadOrangeR);
pauseButton.addEventListener("touchstart", clickDpadOrangeEsc);


function clickableDpadReleased() 
{
    console.log(event);
	keyPress = "Release";
	dPadPress();
}

function clickDpadYellow()
{
    console.log(event);
	keyPress = "Yellow";
	dPadPress();
}

function clickDpadBlue()
{
    console.log(event);
	keyPress = "Blue";
	dPadPress();
}

function clickDpadRed()
{
    console.log(event);
	keyPress = "Red";
	dPadPress();
}

function clickDpadGreen()
{
    console.log(event);
	keyPress = "Green";
	dPadPress();
}

function clickDpadOrangeU()
{
	console.log(event);
	keyPress = "Undo";
	dPadPress();
}

function clickDpadOrangeR()
{
	console.log(event);
	keyPress = "Restart";
	dPadPress();
}

function clickDpadOrangeEsc()
{
	console.log(event);
	keyPress = "Esc";
	dPadPress();
}

// Check for D-Pad Press
function dPadPress()
{
	console.log(keyPress);
	switch(keyPress)
	{
	case "Yellow":
		playerInput = new PlayerInput("W");
		break;
	case "Blue":
		playerInput = new PlayerInput("A");
		break;
	case "Red":
		playerInput = new PlayerInput("D");
		break;
	case "Green":
		playerInput = new PlayerInput("S");
		break;
	case "Undo":
		if (levelPicker == -1 || dPadGameOver == true || pauseGameStatus == true)
			playerInput = new PlayerInput("Enter");
		else
			playerInput = new PlayerInput("Space");
		break;
	case "Restart":
		if (levelPicker != -1)
			playerInput = new PlayerInput("R");
		break;
	case "Esc":
		playerInput = new PlayerInput("Esc");
		break;
	default:
		playerInput = new PlayerInput("None");
		// Remove Cooldowns
		mainMenuCooldown = false;
		pauseGameCooldown = false;
		redoStatus = false;
		if (gameOverStatus == false)
			dPadGameOver = false;
		break;
    } 
}

// ===============================================================================
//									boxCollision Function

function boxCollision(t_direction) // Current Box Push Limit: 3
{
	switch(t_direction) // Depending on the Direction Moved, Change Variables to fit that Direction
	{
	case 1: // W
		singleGridLength = -50;
		initiallyPushed[0] = mainPlayer.playerPosY;
		initiallyPushed[1] = mainPlayer.playerPosX;
		break;
		
	case 2: // A
		singleGridLength = -50;
		initiallyPushed[0] = mainPlayer.playerPosX;
		initiallyPushed[1] = mainPlayer.playerPosY;
		break;
		
	case 3: // S
		singleGridLength = 50;
		initiallyPushed[0] = mainPlayer.playerPosY;
		initiallyPushed[1] = mainPlayer.playerPosX;
		break;
		
	case 4: // D
		singleGridLength = 50;
		initiallyPushed[0] = mainPlayer.playerPosX;
		initiallyPushed[1] = mainPlayer.playerPosY;
		break;
	}
	
	for (let i=0;i<loopSize;i++)
	{
		// Store the Boxes Positions that appears in the "if statement" first
		if (t_direction == 1 || t_direction == 3)
		{
			
			if (i < interactableObjArray.length)
			{
				// Update the Possible Interactable Pushed
				initiallyPushed[4] = interactableObjArray[i].interactablePosY;
				initiallyPushed[5] = interactableObjArray[i].interactablePosX;
			}
			
			if (i < statementObjArray.length)
			{
				// Update the Possible Statement Pushed
				initiallyPushed[6] = statementObjArray[i].statementPosY;
				initiallyPushed[7] = statementObjArray[i].statementPosX;
			}
		}
		else
		{
			
			if (i < interactableObjArray.length)
			{
				// Update the Possible Interactable Pushed
				initiallyPushed[4] = interactableObjArray[i].interactablePosX;
				initiallyPushed[5] = interactableObjArray[i].interactablePosY;
			}
			
			if (i < statementObjArray.length)
			{
				// Update the Possible Statement Pushed
				initiallyPushed[6] = statementObjArray[i].statementPosX;
				initiallyPushed[7] = statementObjArray[i].statementPosY;
			}
		}
		
		if (savedIndex[0] == -1) // Only for First Instance (Player and 1st Block)
		{
			if (((initiallyPushed[4] == initiallyPushed[0] + singleGridLength) && (initiallyPushed[5] == initiallyPushed[1]) && (i < interactableObjArray.length)) 
				|| ((initiallyPushed[6] == initiallyPushed[0] + singleGridLength) && (initiallyPushed[7] == initiallyPushed[1])) && (i < statementObjArray.length)) // Check for 1st Object Collision
			{
				if ((initiallyPushed[4] == initiallyPushed[0] + singleGridLength) && (initiallyPushed[5] == initiallyPushed[1]) && (i < interactableObjArray.length)) // Player Pushed a Interactable
				{	
					if ((mainPlayer.playerMelt == true || mainPlayer.playerHot == true) && 
						(interactableObjArray[i].interactableMelt == true || interactableObjArray[i].interactableHot == true)) // Check if the Melt and Hot Commands are Active
					{
						if (mainPlayer.playerMelt != interactableObjArray[i].interactableMelt) // Check if the Player and Interactable are both Melt or Hot, stop IF statement if so 
						{
							// Find the Target that has melt
							if (mainPlayer.playerMelt == true)
							{
								// Player Melts
								console.log("Player Melts");
								gameOverStatus = true; // Player has died
								dPadGameOver = true;
								// gameOverPopup("Player Melted after Touching a Hot Object"); // Game Over Function Here
							}
							else
							{
								// Interactable Melts
								console.log("Interactable Melts");
								//interactableObjArray.splice(i);
							}
							continue;
						}
					}
				
					// Check if the Interactable has Collision, if it doesn't, ignore it Completely
					if (interactableObjArray[i].interactableCollision == false)
					{
						console.log("At least one of the possible blocks that was to be pushed has their collision off.");
						continue; // Stop Loop
					}
					
					if(interactableObjArray[i].interactablePush == true) // Check for 1st Box Pushing
					{
						// Check if it will go Outside of the Canvas
						if ((playerInput.action == "D" && interactableObjArray[i].interactablePosX >= canvasWidth - 25) 
							|| (playerInput.action == "A"  && interactableObjArray[i].interactablePosX <= 25)
							|| (playerInput.action == "S"  && interactableObjArray[i].interactablePosY >= canvasHeight - 25) 
							|| (playerInput.action == "W" && interactableObjArray[i].interactablePosY <= 25))
						{
							console.log("Push 0 Blocks"); // Do not move the Player
							mainPlayer.playerCanMove = false; // Player is Unable to Move because of a Non-Pushable Block
							break; // Stop Loop
						}
						
						savedIndex[0] = i; // Save Index of First Object
						
						if (t_direction == 1 || t_direction == 3)
						{
							initiallyPushed[2] = interactableObjArray[savedIndex[0]].interactablePosY;
							initiallyPushed[3] = interactableObjArray[savedIndex[0]].interactablePosX;
						}
						else
						{
							initiallyPushed[2] = interactableObjArray[savedIndex[0]].interactablePosX;
							initiallyPushed[3] = interactableObjArray[savedIndex[0]].interactablePosY;
						}
					}
					else
					{
						console.log("Push 0 Blocks"); // Do not move the Player
						mainPlayer.playerCanMove = false; // Player is Unable to Move because of a Non-Pushable Block
					}
				}
				else // Player Pushed a Statement, Not a Interactable
				{
					// Statements can always be Pushed (unless they are blocked by something else)
					
					// Check if it will go Outside of the Canvas
					if ((playerInput.action == "D" && statementObjArray[i].statementPosX >= canvasWidth - 25)
						|| (playerInput.action == "A" && statementObjArray[i].statementPosX <= 25)
						|| (playerInput.action == "S" && statementObjArray[i].statementPosY >= canvasHeight - 25)
						|| (playerInput.action == "W" && statementObjArray[i].statementPosY <= 25))
					{
						console.log("Push 0 Blocks"); // Do not move the Player
						mainPlayer.playerCanMove = false; // Player is Unable to Move because of a Non-Pushable Block
						break; // Stop Loop
					}
					
					savedIndex[0] = i + interactableObjArray.length;
					
					if (t_direction == 1 || t_direction == 3)
					{
						initiallyPushed[2] = statementObjArray[i].statementPosY;
						initiallyPushed[3] = statementObjArray[i].statementPosX;
					}
					else
					{
						initiallyPushed[2] = statementObjArray[i].statementPosX;
						initiallyPushed[3] = statementObjArray[i].statementPosY;
					}
				}
				break; // Only Trigger Once
			}
		}
		else // For all other Instances (1st Block and 2nd Block + 2nd Block and 3rd Block)
		{		
			if (((initiallyPushed[4] == initiallyPushed[2] + singleGridLength) && (initiallyPushed[5] == initiallyPushed[3]) && (i < interactableObjArray.length))
				|| ((initiallyPushed[6] == initiallyPushed[2] + singleGridLength) && (initiallyPushed[7] == initiallyPushed[3])) && (i <statementObjArray.length) ) // Check for 2nd/ 3rd Object Collision
			{
				// Check if Push Limit is Reached
				if (savedIndex[2] != -1)
				{
					// Checking Last Melting Process 
					if ((initiallyPushed[4] == initiallyPushed[2] + singleGridLength) && (initiallyPushed[5] == initiallyPushed[3]) && (i < interactableObjArray.length)) // Check if the 4th Object is a Interactable
					{
						if (interactableObjArray[i].interactableMelt == true || interactableObjArray[i].interactableHot == true) // Check if the Melt or Hot Commands Are Active on one of the Interactables
						{
							if (savedIndex[2] <= interactableObjArray.length) // Check if the savedIndex is not a saved Statement Index
							{
								if ((interactableObjArray[savedIndex[2]].interactableMelt == true || interactableObjArray[savedIndex[2]].interactableHot == true)
									&& (interactableObjArray[savedIndex[2]].interactableMelt != interactableObjArray[i].interactableMelt 
									|| interactableObjArray[savedIndex[2]].interactableHot != interactableObjArray[i].interactableHot)) // Check if the Moved Interactable has Melt or Hot Enabled
								{
									// Do Melting Here
									if (interactableObjArray[savedIndex[2]].interactableMelt == true)
									{
										// Third Block Melts
										console.log("Third (2) Block Melts XXXXXXXXXXXXXXXXXXXXXXXXXXX");
									}
									else
									{
										// Fourth Block Melts
										console.log("Fourth Block Melts XXXXXXXXXXXXXXXXXXXXXXXXXXX");
									}
								}
							}
						}
					}
					if ((initiallyPushed[4] == initiallyPushed[2] + singleGridLength) && (initiallyPushed[5] == initiallyPushed[3]) && (i < interactableObjArray.length)) // Check if the next box has collision and is also an Interactable
					{
						if (interactableObjArray[i].interactableCollision == false) // Check if this block has Collision, if no do not disable Movement
						{
							break; // End IF Statement Early
						}
					}
					mainPlayer.playerCanMove = false; // Limit Reached, Can not Move
					break; // End Function
				}
				
				if ((initiallyPushed[4] == initiallyPushed[2] + singleGridLength) && (initiallyPushed[5] == initiallyPushed[3]) && (i < interactableObjArray.length)) // Check if the Player Pushed a Interactable
				{
					// Melting Process
					if (interactableObjArray[i].interactableMelt == true || interactableObjArray[i].interactableHot == true) // Check if the Melt and Hot Commands are Active
					{	
						if (savedIndex[1] == -1) // Check if Collision is between 1 - 2 or 2 - 3
						{
							// 1 - 2
							if (savedIndex[0] <= interactableObjArray.length) // Check if the savedIndex is not a saved Statement Index
							{
								if ((interactableObjArray[savedIndex[0]].interactableMelt == true || interactableObjArray[savedIndex[0]].interactableHot == true)
									&& (interactableObjArray[savedIndex[0]].interactableMelt != interactableObjArray[i].interactableMelt 
									|| interactableObjArray[savedIndex[0]].interactableHot != interactableObjArray[i].interactableHot)) // Check if the Moved Interactable has Melt or Hot Enabled
								{
									// Do Melting Here
									if (interactableObjArray[savedIndex[0]].interactableMelt == true)
									{
										// First Block Melts
										console.log("First Block Melts XXXXXXXXXXXXXXXXXXXXXXXXXXX");
									}
									else
									{
										// Second Block Melts
										console.log("Second Block Melts XXXXXXXXXXXXXXXXXXXXXXXXXXX");
									}
								}
							}
						}
						else
						{
							// 2 - 3
							if (savedIndex[1] <= interactableObjArray.length) // Check if the savedIndex is not a saved Statement Index
							{
								if (interactableObjArray[savedIndex[1]]) // Check if the Moved Interactable has Melt or Hot Enabled
								{
									if ((interactableObjArray[savedIndex[1]].interactableMelt == true || interactableObjArray[savedIndex[1]].interactableHot == true)
										&& (interactableObjArray[savedIndex[1]].interactableMelt != interactableObjArray[i].interactableMelt
										|| interactableObjArray[savedIndex[1]].interactableHot != interactableObjArray[i].interactableHot)) // Check if the Moved Interactable has Melt or Hot Enabled
									{
										// Do Melting Here
										if (interactableObjArray[savedIndex[1]].interactableMelt == true)
										{
											// First Block Melts
											console.log("Second (2) Block Melts YYYYYYYYYYYYYYYYYYYYYYYYYYY");
										}
										else
										{
											// Second Block Melts
											console.log("Third Block Melts YYYYYYYYYYYYYYYYYYYYYYYYYYY");
										}
									}
								}
							}
						}
					}
					
					// Check if the Interactable has Collision, if it doesn't, ignore it Completely
					if (interactableObjArray[i].interactableCollision == false)
					{
						console.log("At least one of the possible blocks that was to be pushed has their collision off.");
						continue; // Stop Loop
					}
					
					if (interactableObjArray[i].interactablePush == true) // Check for 2nd/ 3rd Box Pushing
					{
						// Check if it will go Outside of the Canvas
						if ((playerInput.action == "D" && interactableObjArray[i].interactablePosX >= canvasWidth - 25)
							|| (playerInput.action == "A" && interactableObjArray[i].interactablePosX <= 25)
							|| (playerInput.action == "S" && interactableObjArray[i].interactablePosY >= canvasHeight - 25)
							|| (playerInput.action == "W" && interactableObjArray[i].interactablePosY <= 25))
						{
							
							// Reset Saved Indexes Early
							for (let i=0;i<savedIndex.length;i++)
							{
								savedIndex[i] = -1;
							}
						
							console.log("Push 0 Blocks"); // Do not move the Player
							mainPlayer.playerCanMove = false; // Player is Unable to Move because of a Non-Pushable Block
							break; // Stop Loop
						}
						
						if (savedIndex[1] == -1) // Second Object
						{
							savedIndex[1] = i; // Save Index of Second Object
						}
						else // Third
						{
							savedIndex[2] = i; // Save Index of Third Object
						}
						
						if (t_direction == 1 || t_direction == 3)
						{
							initiallyPushed[2] = interactableObjArray[i].interactablePosY;
							initiallyPushed[3] = interactableObjArray[i].interactablePosX;
						}
						else
						{
							initiallyPushed[2] = interactableObjArray[i].interactablePosX;
							initiallyPushed[3] = interactableObjArray[i].interactablePosY;
						}
					}
					else
					{
						console.log("Push 0 Blocks"); // Do not move the Player
						mainPlayer.playerCanMove = false; // Player is Unable to Move because of a Non-Pushable Block
					}
					
				}
				else // Player Pushed a Statement, Not a Interactable
				{
					// Statements can always be Pushed (unless they are blocked by something else)
					
					// Check if it will go Outside of the Canvas
					if ((playerInput.action == "D" && statementObjArray[i].statementPosX >= canvasWidth - 25)
						|| (playerInput.action == "A" && statementObjArray[i].statementPosX <= 25)
						|| (playerInput.action == "S" && statementObjArray[i].statementPosY >= canvasHeight - 25)
						|| (playerInput.action == "W" && statementObjArray[i].statementPosY <= 25))
					{
						
						// Reset Saved Indexes Early
						for (let i=0;i<savedIndex.length;i++)
						{
							savedIndex[i] = -1;
						}
						
						console.log("Push 0 Blocks"); // Do not move the Player
						mainPlayer.playerCanMove = false; // Player is Unable to Move because of a Non-Pushable Block
						break; // Stop Loop
					}
					
					if (savedIndex[1] == -1)
					{
						savedIndex[1] = i + interactableObjArray.length;
					}
					else
					{
						savedIndex[2] = i + interactableObjArray.length;
					}
					
					if (t_direction == 1 || t_direction == 3)
					{
						initiallyPushed[2] = statementObjArray[i].statementPosY;
						initiallyPushed[3] = statementObjArray[i].statementPosX;
					}
					else
					{
						initiallyPushed[2] = statementObjArray[i].statementPosX;
						initiallyPushed[3] = statementObjArray[i].statementPosY;
					}
				}
				break; // Only Trigger Once
			}
		}
	}
}

// ===============================================================================
// 								checkStatements Function

function checkStatements()
{
	// First: Check if a Statement is beside another Statement (Down or Right Only)
	// Second: If First Process passes, store that Index of the First Satement. Check if the 2nd Statement is Beside another Staement
	// Third: If Second Process passes, store the Index of the Second and Third Statements.
	// Fourth: Check if the three Statements have valid Tags that can change the Game.
	// Fifth: If Fourth Process is vaild, make the changes.
	
	// Reset Saved Indexes
	for (let i=0;i<savedIndex.length;i++)
	{
		savedIndex[i] = -1;
	}
	
	// Here: Reset all Statement Commands 
	controlledObject = ""; // Reset Object the Player is Controlling
	mainPlayer.playerWin = false; // Reset the Win Condition for the Player
	mainPlayer.playerHot = false; // Reset the Hot Command for the Player
	mainPlayer.playerMelt = false; // Reset the Melt Command for the Player
	for (let i=0;i<interactableObjArray.length;i++)
	{
		interactableObjArray[i].interactableCollision = false; // Reset Collision Statements
		interactableObjArray[i].interactablePush = false;  // Reset Push Statements
		interactableObjArray[i].interactableWin = false; // Reset Win Condition for all Interactables
		interactableObjArray[i].interactableMelt = false; // Reset Melt Statements
		interactableObjArray[i].interactableHot = false; // Reset Hot Statement
	}
	
	for (let firstCompare=0;firstCompare<statementObjArray.length;firstCompare++) // First Statement
	{
		for (let secondCompare=0;secondCompare<statementObjArray.length;secondCompare++) // Second Statement
		{
			if (firstCompare == secondCompare)
				continue; // Same Object being compared, Skip
			
			if ((statementObjArray[firstCompare].statementPosY + 50 == statementObjArray[secondCompare].statementPosY && statementObjArray[firstCompare].statementPosX == statementObjArray[secondCompare].statementPosX)
				|| (statementObjArray[firstCompare].statementPosX + 50 == statementObjArray[secondCompare].statementPosX && statementObjArray[firstCompare].statementPosY == statementObjArray[secondCompare].statementPosY)) 
				// Check if a Statement is beside another Statement (Down or Right Only)
			{
				savedIndex[0] = firstCompare;// Save Index of First Statement
				savedIndex[1] = secondCompare; // Save Index of Second Statement in case there is a Third one
				
				for (let thirdCompare=0;thirdCompare<statementObjArray.length;thirdCompare++) // Third Statement
				{
					// Find if the Statement is going Down or Right
					if (statementObjArray[savedIndex[0]].statementPosY + 50 == statementObjArray[savedIndex[1]].statementPosY && statementObjArray[savedIndex[0]].statementPosX == statementObjArray[savedIndex[1]].statementPosX) // Going Down
					{
						if (statementObjArray[savedIndex[1]].statementPosY + 50 == statementObjArray[thirdCompare].statementPosY && statementObjArray[savedIndex[1]].statementPosX == statementObjArray[thirdCompare].statementPosX)
							// Check if the Second Statement is beside the Third Statement (Down Only)
						{
							savedIndex[2] = thirdCompare;
						}
					}
					else // Going Right
					{
						if (statementObjArray[savedIndex[1]].statementPosX + 50 == statementObjArray[thirdCompare].statementPosX && statementObjArray[savedIndex[1]].statementPosY == statementObjArray[thirdCompare].statementPosY) 
							// Check if the Second Statement is beside the Third Statement (Right Only)
						{
							savedIndex[2] = thirdCompare;
						}
					}
				}
			
				// Check if all Three Statement have been Found
				if (savedIndex[2] != -1)
				{
					// Check if the found Statements are vaild to change the Game (Add more Tags as they are added in the game)
					if (statementObjArray[savedIndex[0]].statementTag == "wewe" || statementObjArray[savedIndex[0]].statementTag == "wall" || statementObjArray[savedIndex[0]].statementTag == "ice" 
						|| statementObjArray[savedIndex[0]].statementTag == "steel" || statementObjArray[savedIndex[0]].statementTag == "lava" || statementObjArray[savedIndex[0]].statementTag == "smile" 
						/* || */) // Check First Statement Tag
					{
						if (statementObjArray[savedIndex[1]].statementTag == "is" /* || */) // Check Second Statement Tag if First Statement is valid
						{
							if (statementObjArray[savedIndex[2]].statementTag == "you" || statementObjArray[savedIndex[2]].statementTag == "push" || statementObjArray[savedIndex[2]].statementTag == "stop" 
								|| statementObjArray[savedIndex[2]].statementTag == "melt" || statementObjArray[savedIndex[2]].statementTag == "hot" || statementObjArray[savedIndex[2]].statementTag == "win"
								|| statementObjArray[savedIndex[2]].statementTag == "heal" || statementObjArray[savedIndex[2]].statementTag == "healthy") // Check Third Statement Tag if Second Statement is vaild
							{
								console.log("The Statements have Passed and can change the Game"); // Display Message saying the Statements are able to change the Game
								statementCommands(); // Make Game changes in Here
								for (let i=0;i<savedIndex.length;i++) // Reset savedIndex's
									savedIndex[i] = -1;
								continue; // End index after finding one
							}
							else
							{
								console.log("The Statements do not have a Valid Order"); // Display Message saying the Statements were not vaild
							}
						}
						else
						{
							console.log("The Statements do not have a Valid Order"); // Display Message saying the Statements were not vaild
						}
					}
					else
					{
						console.log("The Statements do not have a Valid Order"); // Display Message saying the Statements were not vaild
					}
					
				}
				else // Three Statements were not Found, End Function Call
				{
					console.log("No Statements are near each other to make an Order"); // Display Message saying no Statements were found near each other
				}
				savedIndex[2] = -1; // Always Reset savedIndex[2] to prevent this function from Triggering Twice
			}
		}
	}
}

// ===============================================================================
// 								statementCommands Function

function statementCommands()
{
	if (statementObjArray[savedIndex[1]].statementTag == "is") // "is" Modifys Behaviour
	{
		if (statementObjArray[savedIndex[2]].statementTag == "you") // First Statement is now the Player
		{
			if (healStatus == false) // Check if the game is healing
			{
				controlledObject = statementObjArray[savedIndex[0]].statementTag; // The first statement now is controlled
			}
		}
		else if (statementObjArray[savedIndex[2]].statementTag == "push") // First Statement can now be Pushed (does not work on the character the player controls)
		{	
			for (let i=0;i<interactableObjArray.length;i++)
			{
				if (interactableObjArray[i].interactableCollision == true) // Checks if this is repeated or blocked by the Stop Command (May be Broken, Can't Test Currently)
				{
					console.log("Object has either already been assigned the push command or is blocked by the stop command");
				}
				else if (interactableObjArray[i].interactableTag == statementObjArray[savedIndex[0]].statementTag) // Check if the First Statement matches the Object 
				{
					interactableObjArray[i].interactableCollision = true; // Enable the Collision
					interactableObjArray[i].interactablePush = true; // Turn all of the First Statements that have Matching Tags to be Pushable
				}
			}
		}
		else if (statementObjArray[savedIndex[2]].statementTag == "stop") // First Statement cannot be Moved under any Condition (Override Push)
		{
			for (let i=0;i<interactableObjArray.length;i++)
			{
				if (interactableObjArray[i].interactableTag == statementObjArray[savedIndex[0]].statementTag) // Check if the First Statement matches the Object 
				{
					if (interactableObjArray[i].interactablePush == true)
					{
						interactableObjArray[i].interactablePush = false;
						console.log("Disabled Push Command");
					}
					else
						interactableObjArray[i].interactableCollision = true; // Only Enable Collision
				}
			}
		}
		else if (statementObjArray[savedIndex[2]].statementTag == "melt") // First Statement will be destroyed if it Collides with a "Hot" Interactable
		{
			console.log("NEW STATEMENT TRIGGERED (melt)");
			
			if (statementObjArray[savedIndex[0]].statementTag == "wewe") // Check if Player has Melt Command
			{
				mainPlayer.playerMelt = true; // Player can now Melt
			}
			else
			{
				for (let i=0;i<interactableObjArray.length;i++)
				{
					if (interactableObjArray[i].interactableTag == statementObjArray[savedIndex[0]].statementTag) // Check if the First Statement matches the Object 
					{
						interactableObjArray[i].interactableMelt = true; // Object can now Melt
					}
				}
			}
		}
		else if (statementObjArray[savedIndex[2]].statementTag == "hot") // First Statement will destroy anything if it has a "melt" Trigger
		{
			console.log("NEW STATEMENT TRIGGERED (hot)");
			
			if (statementObjArray[savedIndex[0]].statementTag == "wewe") // Check if Player has Melt Command
			{
				mainPlayer.playerHot = true;
			}
			else
			{
				for (let i=0;i<interactableObjArray.length;i++)
				{
					if (interactableObjArray[i].interactableTag == statementObjArray[savedIndex[0]].statementTag) // Check if the First Statement matches the Object 
					{
						interactableObjArray[i].interactableHot = true; // Object can now Melt other Objects
					}
				}
			}
		}
		else if (statementObjArray[savedIndex[2]].statementTag == "win") // First Statement is now the Win Condition
		{
			for (let i=0;i<interactableObjArray.length;i++)
			{
				if (interactableObjArray[i].interactableTag == statementObjArray[savedIndex[0]].statementTag) // Check if the First Statement matches the Object (Interactable Only)
				{
					interactableObjArray[i].interactableWin = true; // Assign the Win Condition to that Object
				}
			}
			if (statementObjArray[savedIndex[0]].statementTag == "wewe") // Check if the First Statement matches the Player Only
			{
				mainPlayer.playerWin = true; // Assign the Win Condition to the Player
			}
		}
		else if (statementObjArray[savedIndex[2]].statementTag == "kill") // First Statement will destroy the Player if they collide with an object with this tag
		{
			// Will Complete if I have spare time after finishing the project
		}
		else if (statementObjArray[savedIndex[2]].statementTag == "heal" || statementObjArray[savedIndex[2]].statementTag == "healthy") // Player is healed/ given max HP if this is valid at the end of the stage
		{
			if (statementObjArray[savedIndex[0]].statementTag == "wewe" && healStatus == true) // Check if the "wewe" is connected and the player has beaten the level
			{
				playerCurrentHP++; // Heal the Player
				if (statementObjArray[savedIndex[2]].statementTag == "healthy") // Check if max HP needs to Increase
					playerMaxHP++; // Increase Players Max HP
			}
		}
	}
}

// ===============================================================================
// 									boxMovement Function

function boxMovement()
{
	for (let i=0;i<3;i++)
	{
		if (savedIndex[i] == -1)
		{
			break; // No more Boxes Moved, End Loop
		}
		else 
		{
			if (savedIndex[i] < interactableObjArray.length)
			{
				// Find Direction Moved
				if (playerInput.action == "W")
				{
					interactableObjArray[savedIndex[i]].interactablePosY -= 50;
				}
				else if (playerInput.action == "A")
				{
					interactableObjArray[savedIndex[i]].interactablePosX -= 50;
				}
				else if (playerInput.action == "S")
				{
					interactableObjArray[savedIndex[i]].interactablePosY += 50;
				}
				else // D
				{
					interactableObjArray[savedIndex[i]].interactablePosX += 50;
				}
			}
			else
			{
				// Find Direction Moved
				if (playerInput.action == "W")
				{
					statementObjArray[savedIndex[i] - interactableObjArray.length].statementPosY -= 50;
				}
				else if (playerInput.action == "A")
				{
					statementObjArray[savedIndex[i] - interactableObjArray.length].statementPosX -= 50;
				}
				else if (playerInput.action == "S")
				{
					statementObjArray[savedIndex[i] - interactableObjArray.length].statementPosY += 50;
				}
				else // D
				{
					statementObjArray[savedIndex[i] - interactableObjArray.length].statementPosX += 50;
				}
			}
		}
	}
}

// ===============================================================================
// 								Update + Draw Functions

function update()
{
	if (levelPicker == -1) // Update Main Menu
	{
		updateMainMenu();
	}
	else // Gameplay
	{
	// Movement for the Player
	if (playerInput.action != "None" && gameOverStatus == false)
	{
		mainPlayer.playerMovementCooldown++; // Increase Movement Cooldown
		if (mainPlayer.playerMovementCooldown == 0 && (playerInput.action == "Esc" || pauseGameStatus == true)) // Pause Game
		{	
			pauseMenu();
		}
		else if (rewindTimeCooldown == 0 && playerInput.action == "Space") // Use Undo Time Powers
		{
			if (pauseGameStatus != true)
			{
				// Deal Slight Damage
				console.log("Undo Time");
			
				// Set Rewinded Position
				mainPlayer.playerPosX = rewindPositions[0];
				mainPlayer.playerPosY = rewindPositions[1];
				// Play Sound
				if (sfxStatus == true)
				{
					if (Math.floor(Math.random() * 2) == 0)
						undoSFX.play();
					else
						undo2SFX.play();
				}
				// Undo All Past Positions
				for (let i=0;i<10;i++)
					rewindPositions[i] = 0;
				// Undo Rewind Cooldown
				rewindTimeCooldown = 5;
			}
		}
		else if (redoStatus == false && playerInput.action == "R") // Rewind the Whole Level
		{
			if (pauseGameStatus != true)
			{
				playerCurrentHP--;
				localStorage.setItem("hp", playerCurrentHP); // Save New HP
				rewindTimeCooldown = 5; // Redo Rewind Cooldown
				if (playerCurrentHP == 0)
					gameOverStatus = true; // Player has died
				else
					levelGen(); // Rebuild the Current Level
				redoStatus = true;
				
				// Play Sound
				if (sfxStatus == true)
				{
					if (Math.floor(Math.random() * 2) == 0)
						rewindSFX.play();
					else
						rewind2SFX.play();
				}
			}
		}
		else if (mainPlayer.playerMovementCooldown == 0 && playerInput.action != "Space" && playerInput.action != "Enter" && playerInput.action != "R" && pauseGameStatus == false) // Frame that the Player can Move in
		{
			console.log("\t\t\t\tMove Player");
			
				// Run Movement + Boundary Checking + Box Moving
				switch (playerInput.action)
				{
				case "W":
				
					// Change Direction the Sprite looks 
					if (controlledObject == "wewe")
					{
						playerLookDir = 0;
					}
					
					if (mainPlayer.playerPosY <= 25) // W
					{
						console.log("Top of Canvas Hit");
					}
					else // Move
					{
						if (controlledObject != "")
						{
							// Check for Pushable Objects
							boxCollision(1); // Checking if Player Collides with 1st Block
							if (savedIndex[0] != -1)
							{
								boxCollision(1); // Check if 1st Block Collides with 2nd Block
								if(savedIndex[1] != -1)
								{
									boxCollision(1); // Check if 2nd Block Collides with 3rd Block
									if (savedIndex[2] != -1)
									{
										boxCollision(1);// Pushing Limit Reached, Call Function to stop Player if there is another block
									}
								}
							}
						}
						
						// Move Player + Objects
						
						if (mainPlayer.playerCanMove == true)
						{
							// Move Player Normally
							if (controlledObject == "wewe")
							{
								boxMovement(); // Move Objects
								mainPlayer.playerDirection = "Up";
								mainPlayer.playerPosY -= 50;
							}						
							
							// After Movement, Check if the Game changes
							checkStatements();
						}
						else
						{
							mainPlayer.playerCanMove = true; // Reset Move Bool
						}
						
						// Reset Saved Indexes and Second Indexes
						for (let i=0;i<savedIndex.length;i++)
						{
							savedIndex[i] = -1;
						}
					}
					break;
					
				case "A":
					
					// Change Direction the Sprite looks 
					if (controlledObject == "wewe")
					{
						playerLookDir = 2;
					}
					
					if (mainPlayer.playerPosX <= 25) // A
					{
						console.log("Left of Canvas Hit");
					}
					else // Move
					{
						
						if (controlledObject != "")
						{
							// Check for Pushable Objects
							boxCollision(2); // Checking if Player Collides with 1st Block
							if (savedIndex[0] != -1)
							{
								boxCollision(2); // Check if 1st Block Collides with 2nd Block
								if(savedIndex[1] != -1)
								{
									boxCollision(2); // Check if 2nd Block Collides with 3rd Block
									if (savedIndex[2] != -1)
									{
										boxCollision(2);// Pushing Limit Reached, Call Function to stop Player if there is another block
									}
								}
							}
						}
						
						// Move Player + Objects
						if (mainPlayer.playerCanMove == true)
						{
							// Move Player Normally
							if (controlledObject == "wewe")
							{
								boxMovement(); // Move Objects
								mainPlayer.playerDirection = "Left";
								mainPlayer.playerPosX -= 50;	
							}
							
							// After Movement, Check if the Game changes
							checkStatements();
						}
						else
						{
							mainPlayer.playerCanMove = true; // Reset Move Bool
						}
						
						// Reset Saved Indexes and Second Indexes
						for (let i=0;i<savedIndex.length;i++)
						{
							savedIndex[i] = -1;
						}
					}
					break;
					
				case "S":
				
					// Change Direction the Sprite looks 
					if (controlledObject == "wewe")
					{
						playerLookDir = 1;
					}
					
					if (mainPlayer.playerPosY >= canvasHeight - 25) // S
					{
						console.log("Bottom of Canvas Hit");
					}
					else 
					{
						if (controlledObject != "")
						{
							// Check for Pushable Objects
							boxCollision(3); // Checking if Player Collides with 1st Block
							if (savedIndex[0] != -1)
							{
								boxCollision(3); // Check if 1st Block Collides with 2nd Block
								if(savedIndex[1] != -1)
								{
									boxCollision(3); // Check if 2nd Block Collides with 3rd Block
									if (savedIndex[2] != -1)
									{
										boxCollision(3);// Pushing Limit Reached, Call Function to stop Player if there is another block
									}
								}
							}
						}
						
						// Move Player + Objects
						if (mainPlayer.playerCanMove == true)
						{
							// Move Player Normally
							if (controlledObject == "wewe")
							{
								boxMovement(); // Move Objects
								mainPlayer.playerDirection = "Down";
								mainPlayer.playerPosY += 50;
							}
							
							// After Movement, Check if the Game changes
							checkStatements();
						}
						else
						{
							mainPlayer.playerCanMove = true; // Reset Move Bool
						}
						
						// Reset Saved Indexes
						for (let i=0;i<savedIndex.length;i++)
						{
							savedIndex[i] = -1;
						}
					}
					break;
					
				case "D":
					
					// Change Direction the Sprite looks 
					if (controlledObject == "wewe")
					{
						playerLookDir = 3;
					}
					
					if (mainPlayer.playerPosX >= canvasWidth - 25) // D
					{
						console.log("Right of Canvas Hit");
					}
					else // Move
					{
						if (controlledObject != "")
						{
							// Check for Pushable Objects
							boxCollision(4); // Checking if Player Collides with 1st Block
							if (savedIndex[0] != -1)
							{
								boxCollision(4); // Check if 1st Block Collides with 2nd Block
								if(savedIndex[1] != -1)
								{
									boxCollision(4); // Check if 2nd Block Collides with 3rd Block
									if (savedIndex[2] != -1)
									{
										boxCollision(4);// Pushing Limit Reached, Call Function to stop Player if there is another block
									}
								}
							}
						}
						
						// Move Player + Objects
						if (mainPlayer.playerCanMove == true)
						{
							// Move Player Normally
							if (controlledObject == "wewe")
							{
								boxMovement(); // Move Objects
								mainPlayer.playerDirection = "Right";
								mainPlayer.playerPosX += 50;
							}	
							
							// After Movement, Check if the Game changes
							checkStatements();
						}
						else
						{
							mainPlayer.playerCanMove = true; // Reset Move Bool
						}
						
						// Reset Saved Indexes and Second Indexes
						for (let i=0;i<savedIndex.length;i++)
						{
							savedIndex[i] = -1;
						}
					}
					break;
					
				default:
					break;
				}
				
				// Play Sound File each time the Player Moves
				console.log("Play Movement Sound");
				
				// Decrease Rewind Cooldown by 1
				if (rewindTimeCooldown >0)
					rewindTimeCooldown--;
				
				// Save Past Positions
				for (let i=2;i<10;i+=2)
				{
					rewindPositions[i-2] = rewindPositions[i]; // X Positions
					rewindPositions[i-1] = rewindPositions[i+1]; // Y Positions
				}
				// Save Current Positions
				rewindPositions[8] = mainPlayer.playerPosX; 
				rewindPositions[9] = mainPlayer.playerPosY;
				
				// Play Movement Sound
				if (sfxStatus == true)
				{
					if (Math.floor(Math.random() * 2) == 0)
						movementSFX.play();
					else
						movement2SFX.play();
				}
			
		}
		if (mainPlayer.playerMovementCooldown >= 10)
			mainPlayer.playerMovementCooldown = -1; // Reset Movement Cooldown
	}
	else if (mainPlayer.playerMovementCooldown != -1)
	{
		console.log("\t\t\t\tMovement Cooldown Reset");
		mainPlayer.playerMovementCooldown = -1; // Reset Movement Cooldown
	}	
	
	// Game Over Screen
	if (gameOverStatus == true)
	{
		dPadGameOver = true;
		gameOverPopup();
	}
	
	// Play Game Music
	// Play New or Same Music
	if (musicStatus == true && levelPicker != -1)
	{
		if (Math.floor(Math.random() * 2) == 0)
			gameplayMusic.play();
		else
			gameplay2Music.play();
	}
	
	// Win Conditions
	if ((controlledObject == "wewe" && mainPlayer.playerWin == true)) // Check if the Player is controlling the Character which is the Win Condition
	{
		controlledObject = ""; // Player has Completed the Level so remove their controls
		console.log("LEVEL COMPLETED! (via Player)"); // Level Completed
		// Play Win Sound
		if (sfxStatus == true)
			levelCompleteSFX.play();
		healStatus = true; // Enable Healing
		checkStatements();
		healStatus = false; // Disable Healing
		levelPicker++; // Make New Level
		if (levelPicker == 4)
			levelPicker = -1;
		levelGen();
		// Save Player's Current Status
		if (levelPicker != 4)
		{
			localStorage.setItem("hp", playerCurrentHP);
			localStorage.setItem("maxHP", playerMaxHP);
			localStorage.setItem("level", levelPicker);
		}
		else 
		{
			let temp = localStorage.getItem("playerName")
			localStorage.clear();
			localStorage.setItem("playerName", temp);
		}
		mainPlayer.playerWin = false;
		
		// Reset All Past Positions
		for (let i=0;i<10;i++)
			rewindPositions[i] = 0;
		// Reset Rewind Cooldown
		rewindTimeCooldown = 5;	
	}
	else
	{
		for (let i=0;i<interactableObjArray.length;i++)
		{
			if (interactableObjArray[i].interactableWin == true) // Check if an Object has a Win Condition
			{
				if (mainPlayer.playerPosX == interactableObjArray[i].interactablePosX &&
					mainPlayer.playerPosY == interactableObjArray[i].interactablePosY) // Check if the Player is on the same grid as the Win Condition
				{
					controlledObject = ""; // Player has Completed the Level so remove their controls
					for (let i=0;i<interactableObjArray.length;i++)
					{
						interactableObjArray[i].interactableWin = false; // Remove all Win Conditions in order to Prevent the IF statement from triggering multiple times
					}
					controlledObject = ""; // Player has Completed the Level so remove their controls
					console.log("LEVEL COMPLETED! (via Object)"); // Level Completed
					// Play Win Sound
					if (sfxStatus == true)
						levelCompleteSFX.play();
					healStatus = true; // Enable Healing
					checkStatements();
					healStatus = false; // Disable Healing
					levelPicker++; // Make New Level
					if (levelPicker == 4)
						levelPicker = -1;
					levelGen();
					// Save Player's Current Status
					if (levelPicker != 4)
					{
						localStorage.setItem("hp", playerCurrentHP);
						localStorage.setItem("maxHP", playerMaxHP);
						localStorage.setItem("level", levelPicker);
					}
					else 
					{
						let temp = localStorage.getItem("playerName")
						localStorage.clear();
						localStorage.setItem("playerName", temp);
					}
					mainPlayer.playerWin = false;
					
					// Reset All Past Positions
					for (let i=0;i<10;i++)
						rewindPositions[i] = 0;
					// Reset Rewind Cooldown
					rewindTimeCooldown = 5;	
				}
			}
		}
	}
	}
	// Saved Level
	if (genNewLevel == true)
	{
		levelGen();
		genNewLevel = false;
	}
}

function draw()
{
	context.clearRect(0 ,0 ,canvasWidth, canvasHeight); // Clear Canvas
	
	// Background
	context.drawImage(background, 0, 0, canvasWidth, canvasHeight);
	
	if (tutorialStatus == true) // Update Tutorial Pages
	{
		context.fillStyle = "gray";
		
		switch (tutorialPageNum)
		{
		case 0:
			context.fillText("Statements:", 600, 50);
			context.fillText("Statements are pushable blocks in-game which can", 600, 80);
			context.fillText("alter the behaviour of other objects once 3 of them", 600, 110);
			context.fillText("are together and make a valid order.", 600, 140)
			break;
			
		case 1:
			context.fillText("Statements Orders:", 600, 50);
			context.fillText("In order for a order to be valid 3 rules must be obeyed", 600, 80);
			context.fillText("1. The first Statement must be a word with no", 600, 110);
			context.fillText("coloured box around it.", 600, 140);
			context.fillText("2. The second Statement can only be a 'is'.", 600, 170);
			context.fillText("3. The third Statement must be a word with a", 600, 200);
			context.fillText("coloured box around it.", 600, 230);
			context.fillText("Statements only work from Left to Right and", 600, 260);
			context.fillText("Top to Bottom.", 600, 290);
			break;
			
		case 2:
			context.fillText("Win Condition:", 600, 50);
			context.fillText("In order to win, the player must reach the object that", 600, 80);
			context.fillText("is attached to the 'Win Statement'. The player can", 600, 110);
			context.fillText("also win if the Statement 'Wewe is win' is made.", 600, 140);
			break;
			
		case 3:
			context.fillText("Rewind and Restart Abilities:", 600, 50);
			context.fillText("The Rewind ability allows you to go back four moves", 600, 80);
			context.fillText("in the past without undoing anything else.", 600, 110);
			context.fillText("Has a 5 move cooldown indicated by the bar at the", 600, 140);
			context.fillText("top right of the screen.", 600, 170);
			context.fillText("The Restart ability allows you to completely restart", 600, 200);
			context.fillText("the level at the cost of 1 HP with no cooldown.", 600, 230);
			break;
			
		case 4:
			context.fillText("Controls:", 600, 50);
			context.fillText("WASD = Movement Keys", 600, 80);
			context.fillText("Space Bar = Use Rewind Ability", 600, 110);
			context.fillText("R = Restart Level", 600, 140);
			context.fillText("Esc = Open/Close Pause Menu + Close Tutorial", 600, 170);
			break;
		}
	}
	// Display Debug Stuff
	else if (debugStatus == true)
	{
		// Draw Example Movement Grid on Canvas
		// Add Greenscreen
		context.fillStyle = "lime";
		context.fillRect(gridX, gridY, canvasWidth, canvasHeight);
		// Make Orange Boxes
		context.fillStyle = "orange";
		for (let i=0; i<169; i++) // 12 per row
		{
			context.fillRect(gridX, gridY, gridWidth, gridHeight); // Draw Individual Box
		
			gridX += 100;
			if ((i != 0) && (i % 12 == 0))
			{
				if (i <= 83)
					gridX = 0; // Total 85
				else
					gridX = 50; // Total 85
			
				if (i == 84)
					gridY = 50;
				else
					gridY += 100;
			}
		}
		// Reset gridX and gridY Values
		gridX = 0;
		gridY = 0;
		// Put a Shader over the Colours (too bright)
		context.fillStyle = "rgba(0,0,0,0.5)";
		context.fillRect(gridX, gridY, canvasWidth, canvasHeight);
		
		// Draw Example "Interactable" Boxes
		context.fillStyle = "rgba(255, 255, 0, 0.7)"; // Yellow
		for (let i=0;i<interactableObjArray.length;i++)
		{						
			context.fillRect(interactableObjArray[i].interactablePosX - 25, 
								interactableObjArray[i].interactablePosY - 25, 
								interactableObjArray[i].interactableSize, 
								interactableObjArray[i].interactableSize); // Debug Position
		}
		
		// Draw Example "Statement" Boxes
		context.fillStyle = "rgba(255, 0, 0, 0.7)"; // Red
		for (let i=0;i<statementObjArray.length;i++)
		{
			context.fillRect(statementObjArray[i].statementPosX - 25,
								statementObjArray[i].statementPosY - 25,
								statementObjArray[i].statementSize,
								statementObjArray[i].statementSize); // Debug Position
		}
	
	
		// Draw Player Location
		context.fillStyle = "rgba(0, 0, 255, 0.7)"; // Blue
		context.fillRect(mainPlayer.playerPosX - 25, mainPlayer.playerPosY - 25, mainPlayer.playerSize, mainPlayer.playerSize); // Debug Position	
		
		context.fillText("Health: " + playerCurrentHP + "/" + playerMaxHP, 75, 75); // Display Health Text (test)
		context.fillText("Rewind Cooldown: " + rewindTimeCooldown, 575, 75); // Display Health Text (test)
	}
	
	if (levelPicker != -1) // Prevents Overlap
		context.drawImage(healthHeart, 10, 10); // Display Health Heart
	
	animate(); // Change picture on Spritesheets
	
	if (pauseGameStatus == true)
		pauseMenuDisplay();
}

// ===============================================================================
//								Animation Functions

function animate()
{
	// All Sprites follow the same rule where they cycle between 3 images then return back to the first Image
	
	frameCounter++; // Increase the counter tracking the frames
	
	if (frameCounter >= frameLimit) // When the counter reaches the limit, change to the next image
	{
		frameCounter = 0; // Reset counter
		imageFrame++;
		if (imageFrame >= imageLimit) // Image Limit on Spritesheet
			imageFrame = 0;
	}
	
	if (levelPicker == -1) // Animate Title Screen
	{
		if (tutorialStatus == false)
		{
			// Title
			drawMainMenuFrame(titleScreenSprites, 0, 64 * imageFrame, 350, 200, 150);
			
			// Options
			drawMenuOptionsFrame(titleScreenOptionsSprites, 192 * imageFrame, 0, choiceMenuXPos, 450, 150);
			drawMenuOptionsFrame(titleScreenOptionsSprites, 192 * imageFrame, 64, 50, 450, 150);
			drawMenuOptionsFrame(titleScreenOptionsSprites, 192 * imageFrame, 128, 650, 450, 150);
		}
	}
	else
	{
		// Draw the Images for the Interactable Sprites
		for (let i=0;i<interactableObjArray.length;i++)
		{
			drawFrame(interactableObjArray[i].interactableSpritesheet, interactableObjArray[i].interactableSSPosX,
						interactableObjArray[i].interactableSSPosY, interactableObjArray[i].interactablePosX - 25,
						interactableObjArray[i].interactablePosY - 25, interactableObjArray[i].interactableSize);
		}
		
		// Draw the Images for the Statement Sprites
		for (let i=0;i<statementObjArray.length;i++)
		{
			drawFrame(statementObjArray[i].statementSpritesheet, statementObjArray[i].statementSSPosX + (ssLength * imageFrame),
						statementObjArray[i].statementSSPosY, statementObjArray[i].statementPosX - 25,
						statementObjArray[i].statementPosY - 25, statementObjArray[i].statementSize);
		}
		
		// Draw the Images for the Player character
		drawFrame(mainPlayer.spritesheet, 64*imageFrame, 64*playerLookDir, mainPlayer.playerPosX - 25,
		mainPlayer.playerPosY - 25, mainPlayer.playerSize);
		
		// Draw the Players Health
		drawFrame(healthNumbers, 64 * imageFrame, (64 * playerCurrentHP) - 64, 70, 10, 64);
		drawFrame(healthNumbers, (64 * imageFrame) + 192, (64 * playerMaxHP) - 64, 130, 10, 64);
		
		if (debugStatus == false)
		{
			// Draw Rewind Bar (Still)
			context.fillStyle = "black";
			context.fillRect(790, 10, 400, 70);
			context.fillStyle = "green";
			// Calculate the Width of the Bar
			rewindBarWidth = (-380 + (76 * rewindTimeCooldown)) * -1;
			
			context.fillRect(800, 20, rewindBarWidth, 50);
		}
		
		if (gameOverStatus == true)
		{
			// Display Game Over Background (Still)
			context.fillStyle = "rgba(0, 0, 0, 0.7)";
			context.fillRect(0, 0, canvasWidth, canvasHeight);
			
			// Draw Game Over Text
			drawMenuOptionsFrame(gameOverSprites, 192 * imageFrame, 0, 100, 100, 150);
			drawMenuOptionsFrame(gameOverSprites, 192 * imageFrame, 64, 600, 100, 150);
			if (playerCurrentHP - 1 > 0)
				drawMenuOptionsFrame(gameOverSprites, 192 * imageFrame, 128, 100, 300, 150);
			else
				drawMenuOptionsFrame(gameOverSprites, 192 * imageFrame, 192, 100, 500, 150);
		}
	}
}

function drawFrame(ssImage, ssPosX, ssPosY, canvasX, canvasY, scaled)
{
	context.drawImage(ssImage, ssPosX, ssPosY, ssLength, ssLength,
						canvasX, canvasY, scaled, scaled);
}

function drawMainMenuFrame (ssImage, ssPosX, ssPosY, canvasX, canvasY, scaled)
{
	context.drawImage(ssImage, ssPosX, ssPosY, 256, ssLength,
						canvasX, canvasY, scaled * 3.5, scaled);
}

function drawMenuOptionsFrame (ssImage, ssPosX, ssPosY, canvasX, canvasY, scaled)
{
	context.drawImage(ssImage, ssPosX, ssPosY, 192, ssLength,
						canvasX, canvasY, scaled * 3.5, scaled);
}

// ===============================================================================
// 									Main Game Loop

function gameLoop() // May include timestamp for FPS
{
	update();
	draw();
	window.requestAnimationFrame(gameLoop);
}
window.requestAnimationFrame(gameLoop);

// ===============================================================================
// 									Event Listeners

window.addEventListener("keydown", input); // Checks Keyboard Input
window.addEventListener("keyup", input); // Checks Key Released