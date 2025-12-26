function searchChicken() {

  let input = document.getElementById("searchBox").value.toLowerCase();
  let cards = document.getElementsByClassName("chicken-card");

  for (let i = 0; i < cards.length; i++) {
    let name = cards[i].getElementsByClassName("chicken-card")[0]
      .innerText.toLowerCase();

    if (name.includes(input)) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}
