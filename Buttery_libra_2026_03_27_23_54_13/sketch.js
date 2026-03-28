const platformHeight = 150;
let i = 1;
let floorTexture;
let wallTexture;
let ceilingTexture;
let font;
let armAngleCurrent = -60;
var song;
let isPlaying = false;
let isPaused = false;

let playBtn, pauseBtn;

// 3D кнопки
const playBtn3D = {x: -110, y: -10, z: 250, w: 140, h: 30, d: 30};
const pauseBtn3D = {x: 80, y: -10, z: 250, w: 120, h: 30, d: 30};

function preload() {
  font = loadFont('font.ttf');
  floorTexture = loadImage('ground.jpg');
  wallTexture = loadImage('backdrop.jpg');
  ceilingTexture = loadImage('ceiling.jpg')

  song = loadSound('sinatra.mp3',
    () => console.log("song loaded"),
    () => console.log("ERROR: mp3 not found")
  );
}

function setup() {
  createCanvas(window.innerWidth, window.innerHeight, WEBGL);
  setAttributes('antialias', true);
  textFont(font);
  camera(600, -300, 700, 0, 0, 0, 0, 1, 0);

  // HTML кнопки
  playBtn = createButton('PLAY / STOP');
  playBtn.position(20, 20);
  playBtn.mousePressed(playStop);

  pauseBtn = createButton('PAUSE');
  pauseBtn.position(20, 50);
  pauseBtn.mousePressed(pauseSong);
}



function draw() {
  orbitControl(1, 1, 0.5);
  angleMode(DEGREES);

  if (isPlaying && !isPaused) {
    i -= 0.8;
  }

  background(255);
  noStroke();

  translate(0, 250, -300);
  directionalLight(255, 255, 255, 300, 200, -100);
  pointLight(197, 182, 182, -400, -200, 400);
  pointLight(155, 95, 155, 200, -200, 1000);
  pointLight(40, 40, 40, mouseX - width / 2, height / 2 - mouseY, 30);

  // ground
  push();
  ambientLight(40);
  texture(floorTexture);
  translate(-width, 0, -180);
  rotateX(90);
  rect(0, 0, width * 2, height * 1.5);
  pop();

  // backdrop 
  push();
  texture(wallTexture);
  translate(-width, -height * 1.5, -180);
  rect(0, 0, width * 2, height * 1.5);
  pop();
  
   push();
  texture(wallTexture);
  translate(-width, -height * 1.5, -180);
  rotateY(270);
  rect(0, 0, width * 0.8, height * 1.5);
  pop();
  push();
 push();
  texture(ceilingTexture);
  translate(-width, -height * 1.5, -180);
  rotateX(90);
  rect(0, 0, width * 2, height * 1.5);
  pop();
  
  push();
  translate(0, -52, 250);
  push();
  fill(110, 70, 40);
  box(500, 100, 500);
  pop();
  push();
  translate(0, -52, 0);
  push();
  fill(110, 70, 40);
  box(500, 100, 500);
  pop();

  // верхняя панель
  push();
  fill(140, 90, 55);
  translate(0, -25, 0);
  box(480, 80, 480);
  pop();

  draw3DButtons();

  // платтер
  push();
  translate(0, -70, 0);
  fill(100);
  cylinder(200, 10);
  pop();

  // пластинка
  push();
  translate(0, -80, 0);
  rotateY(i);
  fill(20);
  cylinder(185, 8);
  push();
  fill(200, 60, 60);
  cylinder(65, 10);
  pop();
  pop();

  // штифт
  push();
  translate(0, -92, 0);
  fill(180);
  cylinder(6, 25);
  pop();
  
  // плавное движение тонарма
  let armTarget = isPlaying ? -60 : 0;
  armAngleCurrent = lerp(armAngleCurrent, armTarget, 0.07); 

  // тонарм 
  push(); 
  translate(200, -70, -160); 
  fill(70); 
  cylinder(25, 40); 
  pop(); 

  push(); 
  translate(190, -130, -130);
  rotateZ(armAngleCurrent); 
  rotateY(15);
  rotateX(-30); 
  fill(190); 
  box(12, 180, 12); 
  push(); 
  translate(0, -90, 8); 
  fill(40); 
  box(30, 15, 30); 
  pop(); 
  pop();

push();

// положение легенды
translate(-width/2 + 90, -height/2 + 40, 0);

fill(80, 50, 30);  
noStroke();
rect(0, 0, 400, 150, 10); 

// текст заголовка
push();
translate(20, 30, 1);
fill(255);
textSize(20);
textStyle(BOLD);
text("Fly me to the moon", 0, 0);
pop();

// текст подзаголовка
push();
translate(20, 60, 1);
fill(255);
textSize(14);
textStyle(NORMAL);
text(
  "Послушать одну из самых известных композиций Фрэнка Синатры можно, нажав на кнопки в верхнем левом углу, или с помощью кнопок на проигрывателе \n Наслаждайтесь!",
  0, 0, 360, 120 
);
pop();

pop();

  // крышка 
  push(); 
  translate(0, -240, -130); 
  rotateX(-30); 
  fill(200, 220, 255, 60); 
  stroke(200); 
  strokeWeight(1); 
  box(490, 400, 10); 
  noStroke(); 
  pop();
}

// функции для 3D кнопок
function draw3DButtons() {
  let hoverPlay = isMouseOver3DBox(playBtn3D);
  let hoverPause = isMouseOver3DBox(pauseBtn3D);

  // PLAY/STOP
  push();
  translate(playBtn3D.x, playBtn3D.y, playBtn3D.z);
  fill(hoverPlay ? 70 : 30);
  box(playBtn3D.w, playBtn3D.h, playBtn3D.d);
  push();
  translate(-40, 5, 16);
  fill(255);
  textSize(16);
  text("PLAY/STOP", -7, 0);
  pop();
  pop();

  // PAUSE
  push();
  translate(pauseBtn3D.x, pauseBtn3D.y, pauseBtn3D.z);
  fill(hoverPause ? 70 : 30);
  box(pauseBtn3D.w, pauseBtn3D.h, pauseBtn3D.d);
  push();
  translate(-30, 5, 16);
  fill(255);
  textSize(16);
  text("PAUSE", 0, 0);
  pop();
  pop();
}

// проверка наведения мыши
function isMouseOver3DBox(btn) {
  let sx = width/2 + btn.x;
  let sy = height/2 + btn.y;
  return mouseX > sx - btn.w/2 && mouseX < sx + btn.w/2 &&
         mouseY > sy - btn.h/2 && mouseY < sy + btn.h/2;
}

// обработка клика мыши по кнопкам
function mousePressed() {
  if (isMouseOver3DBox(playBtn3D)) playStop();
  if (isMouseOver3DBox(pauseBtn3D)) pauseSong();
}

// музыка
function playStop() {
  userStartAudio();
  if (!song.isPlaying() && !isPaused) {
    song.stop();
    song.play();
    song.setVolume(0.7);
    isPlaying = true;
    isPaused = false;
  } else if (song.isPlaying()) {
    song.stop();
    isPlaying = false;
    isPaused = false;
    i = 1;
  } else if (isPaused) {
    song.stop();
    song.play();
    isPaused = false;
    isPlaying = true;
  }
}

function pauseSong() {
  userStartAudio();
  if (isPlaying && !isPaused) {
    song.pause();
    isPaused = true;
  } else if (isPaused) {
    song.play();
    isPaused = false;
  }
}
