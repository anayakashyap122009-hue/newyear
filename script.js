const message = `Babbyyy, Happy New Yearrr my sweetest Lakshitaaa! 💗

I wish I could explain just how much happiness it gives me to welcome another year knowing that I get to make more memories, share more smiles, and experience so many more beautiful moments with youuu. A new year has begun, and one of my biggest wishes is that it brings you endless happiness, peaceful days, beautiful opportunities, and everything your heart has ever wished forrr.

My jaanuuu, I want you to enter this year knowing how incredibly special you are to me. You are not just someone I love; you are someone whose happiness genuinely matters to me, someone whose smile can make an ordinary day feel magical, and someone I want to keep appreciating in all the little ways. I hope this year gives you a thousand reasons to smile, makes your dreams come closer, and reminds you every day of how wonderful you are.

I know that every year comes with its own surprises. Some days might be perfect, some might be difficult, and some might not go exactly as we imagined. But I hope we keep finding reasons to smile together, keep understanding each other, and keep making memories that we can look back at with the biggest smiles. I want us to collect beautiful little moments, silly jokes, random conversations, unexpected laughs, sweet surprises, and memories that become our favourite stories.

Lakshitaaa, please never forget that you deserve so much love, kindness, patience, respect, and happiness. I hope you always feel proud of yourself, believe in your dreams, and never stop being the beautiful person you are. I want this year to be gentle with you. I want your worries to become lighter, your happiest moments to become more frequent, and your heart to feel peaceful.

And babbyyy, as this new year begins, I want you to know that aapka Rishuuu is wishing for nothing but the most beautiful things for you. I want to celebrate your achievements, encourage you when things feel difficult, listen to your little stories, laugh with you over the silliest things, and remind you how loved you are.

Thank you for being a part of my story, sweethearttt. Thank you for the memories, the smiles, the little moments, and all those feelings that words sometimes cannot explain. I hope we make this year even more special with new memories, more laughter, more affection, and countless moments worth remembering.

Happy New Yearrr once again, my babbyyy. May 2027 be beautiful to you in every possible way. Keep smiling, keep shining, keep dreaming, and always remember that you are someone very, very special to your Rishuuu.

I LOVEEE YOUUU SOOO MUCHHH, LAKSHITAAA SHARMAAA! 💗`;

const openButton = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");
const letterSection = document.getElementById("letterSection");
const letterText = document.getElementById("letterText");
let opened = false;

openButton.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  openButton.style.display = "none";
  setTimeout(() => {
    letterSection.style.display = "block";
    typeLetter();
    letterSection.scrollIntoView({behavior:"smooth",block:"start"});
  }, 900);
});

function typeLetter() {
  let index = 0;
  function type() {
    if (index < message.length) {
      letterText.textContent += message.charAt(index++);
      if (index % 4 === 0) setTimeout(type, 16);
      else requestAnimationFrame(type);
    }
  }
  type();
}

const stars = document.getElementById("stars");
for (let i=0;i<65;i++) {
  const star=document.createElement("span");
  star.className="star";star.textContent="✦";
  star.style.left=Math.random()*100+"%";
  star.style.top=Math.random()*100+"%";
  star.style.fontSize=(Math.random()*9+4)+"px";
  star.style.setProperty("--duration",(Math.random()*3+2)+"s");
  star.style.animationDelay=Math.random()*4+"s";
  stars.appendChild(star);
}

function createParticle(containerId,className,choices,minSize,maxSize,minDuration,maxDuration) {
  const el=document.createElement("span");
  el.className=className;
  el.textContent=choices[Math.floor(Math.random()*choices.length)];
  el.style.left=Math.random()*100+"%";
  el.style.fontSize=(Math.random()*(maxSize-minSize)+minSize)+"px";
  el.style.setProperty("--duration",(Math.random()*(maxDuration-minDuration)+minDuration)+"s");
  document.getElementById(containerId).appendChild(el);
  setTimeout(()=>el.remove(),(maxDuration+1)*1000);
}
setInterval(()=>createParticle("hearts","floating-heart",["💗","♡","💕","♥"],12,29,7,12),500);
setInterval(()=>createParticle("petals","petal",["🌸","🌷","✿"],12,25,6,11),1100);