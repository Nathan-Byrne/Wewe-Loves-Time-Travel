console.log("dataStorage File Running");

let genNewLevel = false;

if (typeof(Storage) !== "undefined")
{
	// Data Storage 
	let level = localStorage.getItem("level"); //Current Level
	
	if (level != null) // Player is not inside a level, which mean there is not valid past Data
	{
		level++; // Increment it by one for the modal
		const player = localStorage.getItem("playerName"); // Username
		const hp = localStorage.getItem("hp"); //Player HP
		const maxHP = localStorage.getItem("maxHP"); //Player Max HP
		const optMusic = ("true" == localStorage.getItem("optMusic")); //Option Music
		const optSFX = ("true" == localStorage.getItem("optSFX")); //Option SFX
		const optDebug = ("true" == localStorage.getItem("optDebug")); //Option Debug
		
		// Display the Modal for past save data
		let modal = document.getElementById("modal");
		let modalInfo = modal.children[0].children[2];
		modal.style.display = "block";
		modalInfo.innerHTML = 	"Player: " + player + "<br>" +
								"Current Level: " + level + "<br>" +
									"Health Remaining: " + hp + "/" + maxHP;
		let acceptButton = document.getElementsByClassName("dataAccept")[0];
		let refuseButton = document.getElementsByClassName("dataReject")[0];
		
		acceptButton.onclick = function() // Use Saved Data
		{
			console.log("Accept");
			// Remove Modal and Assign Saved Data
			modal.style.display = "none";
			level--; // Decrement value after modal
			levelPicker = level;
			playerCurrentHP = hp;
			playerMaxHP = maxHP;
			musicStatus = optMusic;
			sfxStatus = optSFX;
			debugStatus = optDebug;
			
			genNewLevel = true;
		}
		refuseButton.onclick = function() // Delete Saved Data
		{
			console.log("Reject");
			// Remove Modal and Delete Local Storage
			modal.style.display = "none";
			gameCanvas.style.display = "none";
			mainForm.style.display = "block";
			localStorage.clear();
		}
	}
	else
	{
		console.log("No data to Restore");
		// Save Default Option Settings
		localStorage.setItem("optMusic", musicStatus);
		localStorage.setItem("optSFX", sfxStatus);
		localStorage.setItem("optDebug", debugStatus);
	}
}
else
{
	console.log("Local Data is not supported")
}

function formTrigger()
{
	var data = document.forms["nameForm"]["name"].value;
	if (data == "")
	{
		return false;
	}
	localStorage.setItem("playerName", data);
	mainForm.style.display = "block";
	gameCanvas.style.display = "block";
	return true;
}