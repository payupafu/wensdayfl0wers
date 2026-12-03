let sequence = [
    "I don't think so, you know why?", 
    'Why is that?', 
    "We aren't anything to each other.",
    "That's not true.",
    'But it is, you see me as an object and likewise.',
    "Do you really think that? You really mean everything to me, I want you to believe that.",
    'What even is "everything" to you? You have made it clear nothing means anything ever.',
    "I'm serious, I'm really serious. I don't know how else I can spell it out to you.",
    "I don't want your shit. You say this but you don't want me to go anywhere or do anything. I'm like a pet.",
    "Please don't take it out on me if you're upset, I give you my all.",
    "Shut the fuck up. I don't even know why I tried to talk to you about this. I'm sick of this routine."


];

let messagelist = 0

document.getElementById("blurb").onclick = function(){
  document.getElementById("blurb").innerHTML = sequence[messagelist];
  messagelist = messagelist + 1

  if (messagelist >= 12){window.location.href = 'odelepost2.html'
}};