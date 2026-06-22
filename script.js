let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
let currentCard = null;

const words = {

    en: [
    {word:"friend",translation:"друг"},
    {word:"family",translation:"семья"},
    {word:"school",translation:"школа"},
    {word:"city",translation:"город"},
    {word:"country",translation:"страна"},
    {word:"work",translation:"работа"},
    {word:"money",translation:"деньги"},
    {word:"food",translation:"еда"},
    {word:"water",translation:"вода"},
    {word:"time",translation:"время"},
    {word:"day",translation:"день"},
    {word:"night",translation:"ночь"},
    {word:"morning",translation:"утро"},
    {word:"evening",translation:"вечер"},
    {word:"happy",translation:"счастливый"},
    {word:"sad",translation:"грустный"},
    {word:"big",translation:"большой"},
    {word:"small",translation:"маленький"},
    {word:"new",translation:"новый"},
    {word:"old",translation:"старый"},
    {word:"beautiful",translation:"красивый"},
    {word:"important",translation:"важный"},
    {word:"easy",translation:"лёгкий"},
    {word:"difficult",translation:"сложный"},
    {word:"question",translation:"вопрос"},
    {word:"answer",translation:"ответ"},
    {word:"language",translation:"язык"},
    {word:"travel",translation:"путешествовать"},
    {word:"learn",translation:"учить"},
    {word:"write",translation:"писать"},
    {word:"read",translation:"читать"},
    {word:"speak",translation:"говорить"},
    {word:"listen",translation:"слушать"},
    {word:"open",translation:"открывать"},
    {word:"close",translation:"закрывать"},
    {word:"run",translation:"бежать"},
    {word:"walk",translation:"идти"},
    {word:"think",translation:"думать"},
    {word:"understand",translation:"понимать"},
    {word:"love",translation:"любовь"},
    {word:"music",translation:"музыка"},
    {word:"movie",translation:"фильм"},
    {word:"weather",translation:"погода"},
    {word:"sun",translation:"солнце"},
    {word:"rain",translation:"дождь"},
    {word:"snow",translation:"снег"},
    {word:"car",translation:"машина"},
    {word:"bus",translation:"автобус"},
    {word:"train",translation:"поезд"},
    {word:"plane",translation:"самолёт"},
    {word:"computer",translation:"компьютер"},
    {word:"phone",translation:"телефон"},
    {word:"house",translation:"дом"},
    {word:"room",translation:"комната"},
    {word:"table",translation:"стол"},
    {word:"chair",translation:"стул"},
    {word:"window",translation:"окно"},
    {word:"door",translation:"дверь"},
    {word:"teacher",translation:"учитель"},
    {word:"student",translation:"студент"}
    ],
    
    fr: [
    {word:"ami",translation:"друг"},
    {word:"famille",translation:"семья"},
    {word:"école",translation:"школа"},
    {word:"ville",translation:"город"},
    {word:"pays",translation:"страна"},
    {word:"travail",translation:"работа"},
    {word:"argent",translation:"деньги"},
    {word:"nourriture",translation:"еда"},
    {word:"eau",translation:"вода"},
    {word:"temps",translation:"время"},
    {word:"jour",translation:"день"},
    {word:"nuit",translation:"ночь"},
    {word:"matin",translation:"утро"},
    {word:"soir",translation:"вечер"},
    {word:"heureux",translation:"счастливый"},
    {word:"triste",translation:"грустный"},
    {word:"grand",translation:"большой"},
    {word:"petit",translation:"маленький"},
    {word:"nouveau",translation:"новый"},
    {word:"vieux",translation:"старый"},
    {word:"beau",translation:"красивый"},
    {word:"important",translation:"важный"},
    {word:"facile",translation:"лёгкий"},
    {word:"difficile",translation:"сложный"},
    {word:"question",translation:"вопрос"},
    {word:"réponse",translation:"ответ"},
    {word:"langue",translation:"язык"},
    {word:"voyager",translation:"путешествовать"},
    {word:"apprendre",translation:"учить"},
    {word:"écrire",translation:"писать"},
    {word:"lire",translation:"читать"},
    {word:"parler",translation:"говорить"},
    {word:"écouter",translation:"слушать"},
    {word:"ouvrir",translation:"открывать"},
    {word:"fermer",translation:"закрывать"},
    {word:"courir",translation:"бежать"},
    {word:"marcher",translation:"идти"},
    {word:"penser",translation:"думать"},
    {word:"comprendre",translation:"понимать"},
    {word:"amour",translation:"любовь"},
    {word:"musique",translation:"музыка"},
    {word:"film",translation:"фильм"},
    {word:"soleil",translation:"солнце"},
    {word:"pluie",translation:"дождь"},
    {word:"neige",translation:"снег"},
    {word:"voiture",translation:"машина"},
    {word:"train",translation:"поезд"},
    {word:"avion",translation:"самолёт"},
    {word:"ordinateur",translation:"компьютер"},
    {word:"téléphone",translation:"телефон"},
    {word:"maison",translation:"дом"},
    {word:"table",translation:"стол"},
    {word:"chaise",translation:"стул"},
    {word:"fenêtre",translation:"окно"},
    {word:"porte",translation:"дверь"},
    {word:"professeur",translation:"учитель"},
    {word:"étudiant",translation:"студент"}
    ],
    
    cn: [
    {word:"你好",translation:"привет"},
    {word:"谢谢",translation:"спасибо"},
    {word:"朋友",translation:"друг"},
    {word:"家庭",translation:"семья"},
    {word:"学校",translation:"школа"},
    {word:"城市",translation:"город"},
    {word:"国家",translation:"страна"},
    {word:"工作",translation:"работа"},
    {word:"钱",translation:"деньги"},
    {word:"食物",translation:"еда"},
    {word:"水",translation:"вода"},
    {word:"时间",translation:"время"},
    {word:"天",translation:"день"},
    {word:"夜",translation:"ночь"},
    {word:"早上",translation:"утро"},
    {word:"晚上",translation:"вечер"},
    {word:"快乐",translation:"счастливый"},
    {word:"悲伤",translation:"грустный"},
    {word:"大",translation:"большой"},
    {word:"小",translation:"маленький"},
    {word:"新",translation:"новый"},
    {word:"老",translation:"старый"},
    {word:"美丽",translation:"красивый"},
    {word:"重要",translation:"важный"},
    {word:"容易",translation:"лёгкий"},
    {word:"困难",translation:"сложный"},
    {word:"问题",translation:"вопрос"},
    {word:"回答",translation:"ответ"},
    {word:"语言",translation:"язык"},
    {word:"旅行",translation:"путешествовать"},
    {word:"学习",translation:"учить"},
    {word:"写",translation:"писать"},
    {word:"读",translation:"читать"},
    {word:"说",translation:"говорить"},
    {word:"听",translation:"слушать"},
    {word:"打开",translation:"открывать"},
    {word:"关闭",translation:"закрывать"},
    {word:"跑",translation:"бежать"},
    {word:"走",translation:"идти"},
    {word:"想",translation:"думать"},
    {word:"理解",translation:"понимать"},
    {word:"爱",translation:"любовь"},
    {word:"音乐",translation:"музыка"},
    {word:"电影",translation:"фильм"},
    {word:"太阳",translation:"солнце"},
    {word:"雨",translation:"дождь"},
    {word:"雪",translation:"снег"},
    {word:"汽车",translation:"машина"},
    {word:"火车",translation:"поезд"},
    {word:"飞机",translation:"самолёт"},
    {word:"电脑",translation:"компьютер"},
    {word:"电话",translation:"телефон"},
    {word:"房子",translation:"дом"},
    {word:"桌子",translation:"стол"},
    {word:"椅子",translation:"стул"},
    {word:"窗户",translation:"окно"},
    {word:"门",translation:"дверь"},
    {word:"老师",translation:"учитель"},
    {word:"学生",translation:"студент"}
    ]
    
    };

function saveUser(){
let index=users.findIndex(u=>u.id===currentUser.id);
users[index]=currentUser;
localStorage.setItem("users",JSON.stringify(users));
localStorage.setItem("currentUser",JSON.stringify(currentUser));
}

function login(){
let user=users.find(u=>u.email===loginEmail.value && u.pass===loginPass.value);
if(!user){alert("Ошибка входа");return;}
localStorage.setItem("currentUser",JSON.stringify(user));
window.location.href="language.html";
}

function register(){
let user={id:Date.now(),name:regName.value,email:regEmail.value,pass:regPass.value};
users.push(user);
localStorage.setItem("users",JSON.stringify(users));
localStorage.setItem("currentUser",JSON.stringify(user));
window.location.href="language.html";
}

function selectLanguage(lang){
currentUser=JSON.parse(localStorage.getItem("currentUser"));
currentUser.language=lang;
currentUser.cards=words[lang].map(c=>({...c,interval:1,repetitions:0,nextReview:Date.now()}));
currentUser.learned=0;
saveUser();
window.location.href="app.html";
}

window.onload=function(){
if(window.location.pathname.includes("app.html")){
currentUser=JSON.parse(localStorage.getItem("currentUser"));
if(!currentUser){window.location.href="login.html";return;}
userName.innerText=currentUser.name;
currentLang.innerText=currentUser.language;
renderCards();
updateStats();
}
};

function showSection(id){
document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
document.getElementById(id).classList.remove("hidden");
if(id==="study")startStudy();
}

function renderCards(){
cardList.innerHTML="";
currentUser.cards.forEach(c=>{
let card=document.createElement("div");
card.className="flip-card";
card.innerHTML=`
<div class="flip-inner">
<div class="flip-front">${c.word}</div>
<div class="flip-back">${c.translation}</div>
</div>`;
card.onclick=function(){card.classList.toggle("flipped");}
cardList.appendChild(card);
});
}

function startStudy(){
let due=currentUser.cards.filter(c=>c.nextReview<=Date.now());
if(due.length===0){studyFront.innerText="Нет слов";return;}
currentCard=due[Math.floor(Math.random()*due.length)];
studyFront.innerText=currentCard.word;
studyBack.innerText=currentCard.translation;
studyCard.classList.remove("flipped");
studyCard.onclick=function(){studyCard.classList.toggle("flipped");}
}

function rateCard(correct){
if(correct){
currentCard.repetitions++;
currentCard.interval*=2;
currentUser.learned++;
}else{
currentCard.repetitions=0;
currentCard.interval=1;
}
currentCard.nextReview=Date.now()+currentCard.interval*86400000;
saveUser();
updateStats();
startStudy();
}

function addWord(){
currentUser.cards.push({
word:newWord.value,
translation:newTranslation.value,
interval:1,
repetitions:0,
nextReview:Date.now()
});
saveUser();
renderCards();
updateStats();
}

function updateStats(){
totalWords.innerText=currentUser.cards.length;
learnedWords.innerText=currentUser.learned;
statTotal.innerText=currentUser.cards.length;
statLearned.innerText=currentUser.learned;
let percent=Math.round((currentUser.learned/currentUser.cards.length)*100);
progressFill.style.width=percent+"%";
}

function openLanguageSelector(){
    document.getElementById("languageOverlay").classList.remove("hidden");
}

function closeLanguageSelector(){
    document.getElementById("languageOverlay").classList.add("hidden");
}

function changeLanguage(lang){
currentUser.language=lang;
currentUser.cards=words[lang].map(c=>({...c,interval:1,repetitions:0,nextReview:Date.now()}));
currentUser.learned=0;
saveUser();
renderCards();
updateStats();
closeLanguageSelector();
}

function logout(){
localStorage.removeItem("currentUser");
window.location.href="login.html";
}