const quizzes = {

python:[
{
question:"Apa fungsi print() pada Python?",
answers:["Mencetak output","Menghapus data","Input data","Menyimpan file"],
correct:0
},
{
question:"Tipe data untuk angka desimal?",
answers:["int","float","string","bool"],
correct:1
},
{
question:"Keyword untuk perulangan?",
answers:["if","for","break","return"],
correct:1
},
{
question:"Simbol komentar Python?",
answers:["//","#","/* */","<!-- -->"],
correct:1
},
{
question:"Fungsi input digunakan untuk?",
answers:["Output","Perulangan","Input pengguna","Menghapus data"],
correct:2
},

{
question:"Fungsi len() digunakan untuk?",
answers:["Menghitung panjang data","Menghapus data","Mengubah angka","Membuat list"],
correct:0
},
{
question:"Python termasuk bahasa?",
answers:["Compiled","Machine","Interpreted","Binary"],
correct:2
},
{
question:"Tipe data True/False?",
answers:["string","float","bool","int"],
correct:2
},
{
question:"Keyword percabangan?",
answers:["loop","if","scan","void"],
correct:1
},
{
question:"List Python menggunakan simbol?",
answers:["()","{}","[]","<>"],
correct:2
}
],

cpp:[
{
question:"Siapa pembuat C++?",
answers:["James Gosling","Bjarne Stroustrup","Guido van Rossum","Dennis Ritchie"],
correct:1
},
{
question:"Library standar input output?",
answers:["stdio","iostream","math","stdlib"],
correct:1
},
{
question:"Perintah output?",
answers:["cin","print","cout","scanf"],
correct:2
},
{
question:"Perintah input?",
answers:["cin","cout","print","echo"],
correct:0
},
{
question:"Ekstensi file C++?",
answers:[".py",".cpp",".java",".html"],
correct:1
},

{
question:"Simbol komentar satu baris C++?",
answers:["#","//","<!--","**"],
correct:1
},
{
question:"Fungsi utama C++?",
answers:["main()","run()","start()","program()"],
correct:0
},
{
question:"Operator penjumlahan?",
answers:["-","+","*","/"],
correct:1
},
{
question:"Tipe data bilangan bulat?",
answers:["float","char","int","bool"],
correct:2
},
{
question:"C++ termasuk bahasa?",
answers:["Markup","Pemrograman","Database","Desain"],
correct:1
}
],

java:[
{
question:"Java dibuat oleh?",
answers:["Sun Microsystems","Google","Microsoft","IBM"],
correct:0
},
{
question:"Ekstensi file Java?",
answers:[".cpp",".java",".py",".php"],
correct:1
},
{
question:"Method utama Java?",
answers:["run()","main()","start()","execute()"],
correct:1
},
{
question:"Keyword membuat class?",
answers:["function","class","def","new"],
correct:1
},
{
question:"Output di Java?",
answers:["cout","print()","System.out.println()","echo"],
correct:2
},

{
question:"Java menggunakan konsep?",
answers:["OOP","HTML","Database","CSS"],
correct:0
},
{
question:"Keyword pewarisan Java?",
answers:["extends","inherits","using","include"],
correct:0
},
{
question:"Java dijalankan di?",
answers:["JVM","CPU","BIOS","RAM"],
correct:0
},
{
question:"Tipe data teks Java?",
answers:["float","String","bool","char[]"],
correct:1
},
{
question:"Keyword membuat objek?",
answers:["make","create","new","build"],
correct:2
}
]

};

let currentQuiz = [];
let currentQuizName = "";
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let selectedAnswer = null;

let timer;
let timeLeft = 15;

const clickSound = document.getElementById("clickSound");
const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");

function playClick(){

const sound = document.getElementById("clickSound");

sound.pause();
sound.currentTime = 0;

sound.play().catch(()=>{});

}

function hideAll(){
document.querySelectorAll(".container").forEach(el=>{
el.classList.add("hidden");
});
}

function goHome(){
playClick();
hideAll();
document.getElementById("homePage").classList.remove("hidden");
}

function showAbout(){
playClick();
hideAll();
document.getElementById("aboutPage").classList.remove("hidden");
}

function showQuizMenu(){
playClick();
hideAll();
document.getElementById("quizMenu").classList.remove("hidden");
}

function exitGame(){
playClick();
alert("Terima kasih telah bermain!");
window.close();
}

function startQuiz(type){

playClick();

currentQuizName = type;
currentQuiz = quizzes[type];
currentQuestion = 0;
score = 0;
correctAnswers = 0;
wrongAnswers = 0;

hideAll();

document.getElementById("quizPage")
.classList.remove("hidden");

document.getElementById("quizTitle")
.innerText = "Kuis " + type.toUpperCase();

const quizLogo =
document.getElementById("quizLogo");

if(type === "python"){

  
  quizLogo.src =
  "https://cdn-icons-png.flaticon.com/512/5968/5968350.png";
 
}

else if(type === "cpp"){

   quizLogo.src =
  "https://cdn-icons-png.flaticon.com/512/6132/6132222.png";


}

else if(type === "java"){

  quizLogo.src =
  "https://cdn-icons-png.flaticon.com/512/226/226777.png";

}

loadQuestion();
}

function loadQuestion(){

selectedAnswer = null;

const q = currentQuiz[currentQuestion];

document.getElementById("questionText")
.innerText =
(currentQuestion + 1) + ". " + q.question;

document.getElementById("questionNumber")
.innerText =
(currentQuestion + 1) +
" dari " +
currentQuiz.length;

const answersDiv = document.getElementById("answers");

answersDiv.innerHTML = "";

q.answers.forEach((answer,index)=>{

const btn = document.createElement("button");

btn.innerText =
String.fromCharCode(65 + index) + ". " + answer;

btn.classList.add("answerBtn");

btn.onclick = ()=>selectAnswer(index,btn);

answersDiv.appendChild(btn);

});

updateProgress();
startTimer();
}

function selectAnswer(index,button){

selectedAnswer = index;

document.querySelectorAll(".answerBtn").forEach(btn=>{
btn.classList.remove("selected");
});

button.classList.add("selected");
playClick();
}

function nextQuestion(){

playClick();

if(selectedAnswer === currentQuiz[currentQuestion].correct){

score += 20;

correctAnswers++;

correctSound.currentTime = 0;
correctSound.play();

}else{

wrongAnswers++;

wrongSound.currentTime = 0;
wrongSound.play();

}

currentQuestion++;

clearInterval(timer);

if(currentQuestion < currentQuiz.length){

loadQuestion();

}else{

showFinishDashboard();
}

}

function showResult(){

playClick();

hideAll();

document.getElementById("resultPage")
.classList.remove("hidden");

document.getElementById("scoreText")
.innerText = "Skor Anda : " + score;

}

function restartQuiz(){

playClick();

startQuiz(currentQuizName);

}

function backToFinishMenu(){

playClick();

hideAll();

document.getElementById("finishMenu")
.classList.remove("hidden");

}

function updateProgress(){

let progress =
((currentQuestion) / currentQuiz.length) * 100;

document.getElementById("progressBar")
.style.width = progress + "%";

}

function startTimer(){

  clearInterval(timer);

  timeLeft = 15;

  const timerText =
  document.getElementById("timer");

  timerText.innerText =
  "Waktu : " + timeLeft;

  timer = setInterval(()=>{

    timeLeft--;

    timerText.innerText =
    "Waktu : " + timeLeft;

    // WAKTU HABIS
    if(timeLeft <= 0){

      clearInterval(timer);

      wrongSound.currentTime = 0;
      wrongSound.play();

      wrongAnswers++;

      currentQuestion++;

      if(currentQuestion < currentQuiz.length){

        loadQuestion();

      }else{

        showFinishDashboard();

      }

    }

  },1000);

}

// AKTIFKAN MUSIC SETELAH USER INTERAKSI
document.body.addEventListener("click", ()=>{

  if(!audioStarted){

    audioStarted = true;

    const codingSound =
    document.getElementById("codingSound");

    const cyberSound =
    document.getElementById("cyberSound");

    const roomAmbience =
    document.getElementById("roomAmbience");

    // volume keyboard
    codingSound.volume = 0.15;

    // volume musik cyber
    cyberSound.volume = 0.2;

    // volume ambience
    roomAmbience.volume = 0.25;

    codingSound.play().catch(()=>{});

    cyberSound.play().catch(()=>{});

    roomAmbience.play().catch(()=>{});

  }

}, { once:true });

// MATRIX EFFECT

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
"アァイィウヴエカキクケコサシスセソタチツテトナニヌネノABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

const fontSize = 16;

const columns = canvas.width / fontSize;

const drops = [];

for(let i = 0; i < columns; i++){
  drops[i] = 1;
}

function drawMatrix(){

  ctx.fillStyle = "rgba(0,0,0,0.05)";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  ctx.fillStyle = "#00ff88";
  ctx.font = fontSize + "px monospace";

  for(let i = 0; i < drops.length; i++){

    const text =
    letters.charAt(
      Math.floor(Math.random() * letters.length)
    );

    ctx.fillText(
      text,
      i * fontSize,
      drops[i] * fontSize
    );

    if(
      drops[i] * fontSize > canvas.height &&
      Math.random() > 0.975
    ){
      drops[i] = 0;
    }

    drops[i]++;

  }

}

setInterval(drawMatrix,33);

window.addEventListener("resize",()=>{

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

});

// PROGRAMMER SOUND EFFECT

let audioStarted = false;

document.body.addEventListener("click", ()=>{

  if(!audioStarted){

    audioStarted = true;

    const codingSound =
    document.getElementById("codingSound");

    const cyberSound =
    document.getElementById("cyberSound");

    // volume keyboard
    codingSound.volume = 0.15;

    // volume musik cyber
    cyberSound.volume = 0.2;

    codingSound.play().catch(()=>{});

    cyberSound.play().catch(()=>{});

  }

}, { once:true });

function showFinishDashboard(){

  hideAll();

  document.getElementById("finishMenu")
  .classList.remove("hidden");

  // tampilkan hasil
  document.getElementById("correctText")
  .innerText = correctAnswers;

  document.getElementById("wrongText")
  .innerText = wrongAnswers;

  document.getElementById("scoreText")
  .innerText = score;

  // logo bahasa
  const logo =
  document.getElementById("finishLogo");

  if(currentQuizName === "python"){

    logo.src =
    "https://cdn-icons-png.flaticon.com/512/5968/5968350.png";

  }

  else if(currentQuizName === "cpp"){

    logo.src =
    "https://cdn-icons-png.flaticon.com/512/6132/6132222.png";

  }

  else if(currentQuizName === "java"){

    logo.src =
    "https://cdn-icons-png.flaticon.com/512/226/226777.png";

  }

}