let cards = document.querySelector(".cards");
let loaderBlock = document.querySelector("#loader-block");
let input = document.querySelector("input");
let letterSelect = document.querySelector("#az");

async function getData() {
  loaderBlock.style.display = "flex";
  try {
    let res = await fetch("https://randomuser.me/api/?results=100");
    let data = await res.json();
    let allData = data.results;

    renderData(allData);

    input.addEventListener("input", function (e) {
      e.preventDefault();
      let searched = data.results.filter((card) =>
        `${card.name.first} ${card.name.last}`
          .toLowerCase()
          .trim("")
          .includes(input.value.toLowerCase().trim(""))
      );

      if (searched.length == 0) {
        cards.innerHTML = `<h1>Country not found</h1>`;
      } else {
        cards.innerHTML = null;
        renderData(searched);
      }
    });

    let ageSort = () => {
      let sorted = allData.sort((a, b) => a.dob.age - b.dob.age);
      getData(sorted);
    };

    function sortZA() {
      let sorted = allData.sort((a, b) =>
        b.name.first.localeCompare(a.name.first)
      );
      cards.innerHTML = null;
      renderData(sorted);
    }

    function sortAZ() {
      let sorted = allData.sort((a, b) =>
        a.name.first.localeCompare(b.name.first)
      );
      cards.innerHTML = null;
      renderData(sorted);
    }

    let emailSort = () => {
      let sorteed = allData.sort((a, b) => a.email.localeCompare(b.email));
      getData(sorteed);
    };

    letterSelect.addEventListener("change", function (e) {
      console.log(e.target.value);

      if (e.target.value === "a-z") {
        sortAZ();
      } else if (e.target.value === "z-a") {
        sortZA();
      } else if (e.target.value === "age") {
        ageSort();
      } else if (e.target.value === "email") {
        emailSort();
      }
    });
  } catch (err) {
    console.log(err);
  } finally {
    loaderBlock.style.display = "none";
  }
}

getData();

function renderData(data) {
  data.map((card) => {
    console.log(card);
    let div = document.createElement("div");
    div.classList.add("card-block");

    div.innerHTML = `
        <img src=${card.picture.large} alt="">
        <h2>${card.name.first} ${card.name.last}</h2>
        <p><b>Yosh:</b>${card.dob.age}</p>
        <p><b>Telefon:</b>${card.phone}</p>
        <p><b>Email:</b>${card.email}</p>
        <p><b>Manzil:</b>${card.location.city} ${card.location.country}</p>
        `;

    cards.append(div);
  });
}
