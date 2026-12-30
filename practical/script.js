// Legend: '#' = wall, ' ' = open path, 'S' = start, 'M' = monster (5 total)
let maze = [
  "#################",
  "#S  #       #   #",
  "# # # ### # # # #",
  "# #   #   #   #M#",
  "# ##### ### ### #",
  "#     #   #     #",
  "### # ### # ### #",
  "#M  #     #   # #",
  "# ### ##### # # #",
  "#   #   #M  #   #",
  "# # ### # ##### #",
  "# #     #     # #",
  "# ### ####### # #",
  "#   #   #M  #  M#",
  "# # ### # # ### #",
  "# #     # #     #",
  "#################"
];

const CELL_SIZE = 3;
let scene, camera, playerRig;
let hudMonsters, hudStatus, hudTime;
let blocks = [];
let monsters = [];
let shots = [];
let timeLeft = 120;
let gameOver = false;

window.addEventListener("DOMContentLoaded", function () {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  playerRig = document.querySelector("#player");

  hudMonsters = document.querySelector("#hud-monsters");
  hudStatus = document.querySelector("#hud-status");
  hudTime = document.querySelector("#hud-time");

  buildMaze();
  updateMonsterCounter();

  window.addEventListener("click", function () {
    if (gameOver) return;
    shots.push(new Shot());
  });

  countdown();
  loop();
});

function buildMaze() {
  for (let r = 0; r < maze.length; r++) {
    let row = maze[r];
    for (let c = 0; c < row.length; c++) {
      let ch = row[c];
      let worldX = c * CELL_SIZE;
      let worldZ = r * CELL_SIZE;

      if (ch === "#") {
        blocks.push(new Block(worldX, 0, worldZ, CELL_SIZE, "#4a5759"));
      } else if (ch === "S") {
        playerRig.setAttribute("position", { x: worldX, y: 0, z: worldZ });
      } else if (ch === "M") {
        monsters.push(new Monster(worldX, worldZ, CELL_SIZE));
      }
    }
  }
}

function updateMonsterCounter() {
  let aliveCount = monsters.filter((m) => m.alive).length;
  hudMonsters.setAttribute("value", `Monsters: ${aliveCount}`);

  if (aliveCount === 0 && !gameOver) {
    gameOver = true;
    hudStatus.setAttribute("value", "ALL MONSTERS DEFEATED! YOU WIN!");
    hudStatus.setAttribute("color", "#80ed99");
  }
}

function preventWallCollision() {
  let pos = playerRig.object3D.position;
  let playerRadius = 0.65;
  let halfWall = CELL_SIZE / 2;

  for (let block of blocks) {
    let minX = block.x - halfWall - playerRadius;
    let maxX = block.x + halfWall + playerRadius;
    let minZ = block.z - halfWall - playerRadius;
    let maxZ = block.z + halfWall + playerRadius;

    if (pos.x > minX && pos.x < maxX && pos.z > minZ && pos.z < maxZ) {
      let overlapLeft = Math.abs(pos.x - minX);
      let overlapRight = Math.abs(maxX - pos.x);
      let overlapTop = Math.abs(pos.z - minZ);
      let overlapBottom = Math.abs(maxZ - pos.z);

      let minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

      if (minOverlap === overlapLeft) pos.x = minX;
      else if (minOverlap === overlapRight) pos.x = maxX;
      else if (minOverlap === overlapTop) pos.z = minZ;
      else pos.z = maxZ;
    }
  }
}

function countdown() {
  if (gameOver) return;

  hudTime.setAttribute("value", `Time: ${timeLeft}`);

  if (timeLeft <= 0) {
    gameOver = true;
    hudStatus.setAttribute("value", "TIME UP! TRY AGAIN");
    hudStatus.setAttribute("color", "#ff595e");
    return;
  }

  timeLeft--;
  setTimeout(countdown, 1000);
}

function loop() {
  if (!gameOver) {
    preventWallCollision();

    for (let i = shots.length - 1; i >= 0; i--) {
      let shot = shots[i];
      shot.fly();

      let hitSomething = false;

      for (let monster of monsters) {
        if (monster.alive && distance(shot.obj, monster.obj) < 1.25) {
          monster.defeat();
          hitSomething = true;
          break;
        }
      }

      if (!hitSomething) {
        let sPos = shot.obj.object3D.position;
        let halfWall = CELL_SIZE / 2;
        for (let block of blocks) {
          if (
            Math.abs(sPos.x - block.x) < halfWall &&
            Math.abs(sPos.z - block.z) < halfWall &&
            sPos.y < CELL_SIZE * 1.2
          ) {
            hitSomething = true;
            break;
          }
        }
      }

      if (hitSomething || shot.life <= 0) {
        shot.remove();
        shots.splice(i, 1);
      }
    }
  }

  window.requestAnimationFrame(loop);
}

function distance(obj1, obj2) {
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  return Math.sqrt(
    Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2) + Math.pow(z1 - z2, 2)
  );
}