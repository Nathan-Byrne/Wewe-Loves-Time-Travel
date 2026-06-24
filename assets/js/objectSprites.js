console.log("objectSprites File Running");

// Images
let emptyImage = new Image();
let undefinedSprite = new Image();
undefinedSprite.src = "assets/img/UndefinedSprite.jpg";

// Make Spritesheets
let playerSprites = new Image();
playerSprites.src = "assets/img/playerSpritesheet.png";

let interactableSprites = new Image();
interactableSprites.src = "assets/img/interactableSpritesheet.png";

let statementSprites = new Image();
statementSprites.src = "assets/img/statementSpritesheet.png";

let healthHeart = new Image();
healthHeart.src = "assets/img/hpHeart.png";

let healthNumbers = new Image();
healthNumbers.src = "assets/img/healthDisplaySpritsheet.png";

let background = new Image();
background.src = "assets/img/gameBG.jpg";

let titleScreenSprites = new Image();
titleScreenSprites.src = "assets/img/titleSpritesheet.png";

let titleScreenOptionsSprites = new Image();
titleScreenOptionsSprites.src = "assets/img/mainMenuOptionsSpritesheet.png";

let gameOverSprites = new Image();
gameOverSprites.src = "assets/img/gameOverSpritesheet.png";

// Spritesheet Variables
const ssLength = 64;
let frameCounter = 0;
const frameLimit = 9; // How Frequently the Images Change
let imageFrame = 0;
const imageLimit = 3;
let playerLookDir = 3;