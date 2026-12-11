let img1 = "https://assets.renoise.ai/static/seo/face-generator-photoreal.webp";
let img2 = "https://media2.s-nbcnews.com/i/streams/2013/April/130423/6C7058857-tdy-130418-sneezing-stock-1.jpg";
let img3 = "https://www.head-agenda.com/wp-content/uploads/2023/05/Trying-too-hard.jpg";
let img4 = "https://www.whitehouse.gov/wp-content/uploads/2025/01/Donald-J-Trump.jpg";
let img5 = "https://content.imageresizer.com/images/memes/black-kid-disappearing-meme-1.jpg";
const noMusic = new Audio("nopower.mp3")
const sneezeMusic = new Audio("sneeze.mp3")
const teleportMusic = new Audio("teleport.mp3")
const wantMusic = new Audio("want.mp3")
const invisibleMusic = new Audio("invisible.mp3")
function getResults() {
	const panda = document.getElementById('panda');
    const eagle = document.getElementById("eagle");
    const pidgeon = document.getElementById('pidgeon');
    const salmon = document.getElementById("salmon");
	const winter = document.getElementById('winter');
    const summer = document.getElementById("summer");
    const fall = document.getElementById('fall');
    const spring = document.getElementById("spring");
	const mac = document.getElementById('mac');
    const frenchFries = document.getElementById("french-fries");
    const chipsAndGuac = document.getElementById('chips-and-guac');
    const mashedPotatoes = document.getElementById("mashed-potato");
	const babies = document.getElementById('babies');
    const clowns = document.getElementById("clowns");
    const disabled = document.getElementById('disabled');
    const boring = document.getElementById("boring");
	const mexico = document.getElementById('mexico');
    const japan = document.getElementById("japan");
    const ski = document.getElementById('ski');
    const home = document.getElementById("home");
    let result = document.getElementById("result");
    let none = 0;
    let sneeze = 0;
    let teleport = 0;
    let want = 0;

   
	if(panda.checked) { // if filled in
		none += 2;
	}
	if(eagle.checked) { // if filled in
		want += 2;
	}
	if(salmon.checked) { // if filled in
		sneeze += 2;
	}
	if(pidgeon.checked) { // if filled in
		teleport += 2;
	}
	if(winter.checked) { // if filled in
		teleport += 1;
	}
	if(summer.checked) { // if filled in
		none += 1;
	}
	if(fall.checked) { // if filled in
		sneeze += 1;
	}
	if(spring.checked) { // if filled in
		want += 1;
	}
	if(frenchFries.checked) { // if filled in
		none += 1;
	}
	if(chipsAndGuac.checked) { // if filled in
		sneeze += 1;
	}
	if(mashedPotatoes.checked) { // if filled in
		want += 1;
	}
	if(mac.checked) { // if filled in
		teleport += 1;
	}
	if(babies.checked) { // if filled in
		sneeze += 3;
	}
	if(clowns.checked) { // if filled in
		want += 3;
	}
	if(disabled.checked) { // if filled in
		teleport += 3;
	}
	if(boring.checked) { // if filled in
		none += 3;
	}
	if(mexico.checked) { // if filled in
		sneeze += 2;
	}
	if(ski.checked) { // if filled in
		teleport += 2;
	}
	if(japan.checked) { // if filled in
		want += 2;
	}
	if(home.checked) { // if filled in
		none += 2;
	}
    if (none > sneeze && none > teleport && none > want) {
        document.getElementById("result").style.display = "block";
        document.getElementById("header").textContent = "NONE!!!";
        document.getElementById("image").src = img1;
        document.getElementById("description").textContent = "You have no power, you are too basic!";
        result.style.backgroundColor = "grey";
        noMusic.play();
        invisibleMusic.pause();
        wantMusic.pause();
        teleportMusic.pause();
        sneezeMusic.pause();
    } else if (sneeze > none && sneeze > teleport && sneeze > want) {
        document.getElementById("result").style.display = "block";
        document.getElementById("header").textContent = "SNEEZE!!!";
        document.getElementById("image").src = img2;
        document.getElementById("description").textContent = "You are very annoying and can make other people almost sneeze. have fun with this power.";
        result.style.backgroundColor = "green";
        sneezeMusic.play();
        noMusic.pause();
        invisibleMusic.pause();
        wantMusic.pause();
        teleportMusic.pause();
    } else if (teleport > none && teleport > sneeze && teleport > want) {
        document.getElementById("result").style.display = "block";
        document.getElementById("header").textContent = "TELEPORT!!!";
        document.getElementById("image").src = img3;
        document.getElementById("description").textContent = "You are able to teleport. #bestpower. but only if you think really really hard (if you cant teleport then you arent thinking hard enough).";
        result.style.backgroundColor = "blue";
        teleportMusic.play();
        sneezeMusic.pause();
        noMusic.pause();
        invisibleMusic.pause();
        wantMusic.pause();
    } else if (want > none && want > teleport && want > sneeze) {
        document.getElementById("result").style.display = "block";
        document.getElementById("header").textContent = "CONTROL!!!";
        document.getElementById("image").src = img4;
        document.getElementById("description").textContent = "You can make others do what you want; as long as you chose the right words. (say the right things at the right times and you can rule the world, good luck figuring out the words).";
        result.style.backgroundColor = "red";
        wantMusic.play();
        teleportMusic.pause();
        sneezeMusic.pause();
        noMusic.pause();
        invisibleMusic.pause();
    } else {
        document.getElementById("result").style.display = "block";
        document.getElementById("header").textContent = "INVISIBLE!!!";
        document.getElementById("image").src = img5;
        document.getElementById("description").textContent = "There is a tie between some of your power ups so you get option 5, you can turn invisible when you are alone but when another animal is around, you are visable again.";
        result.style.backgroundColor = "purple";
        invisibleMusic.play();
        wantMusic.pause();
        teleportMusic.pause();
        sneezeMusic.pause();
        noMusic.pause();
    }

	
}