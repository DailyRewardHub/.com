let counter = 38;
const liveText = document.getElementById("liveText");
function updateCounter() {
  counter += Math.floor(Math.random() * 3) - 1;
  if (counter < 20) counter = 20;
  if (counter > 90) counter = 90;
  liveText.textContent = `🔄 ${counter} people are earning right now...`;
}
setInterval(updateCounter, 2000);