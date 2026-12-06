const openCard = document.getElementById("openCard");
const invite = document.getElementById("invite");
const birthday = document.getElementById("birthday");

openCard.addEventListener("click", () => {
  invite.classList.add("hidden");
  birthday.classList.remove("hidden");
  birthday.setAttribute("aria-hidden", "false");

  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {});
  }
});
